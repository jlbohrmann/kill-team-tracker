/* rules/effects: Active effects of an operative, colour-coded by the kind of rule they come from; totals of APL and Move */
/* kind of source: [name, colour, how long it lasts, examples]. The letter is shown with the colour, so nobody has to rely on the colour alone. */
const SRC = {
  S: ['Strategy Ploy', '#f2b53c', 'Until the end of the Turning Point, unless the ploy says otherwise.', 'Combat Doctrine, Contagion, Fervent Brawl'],
  F: ['Firefight Ploy', '#ff86ad', 'As the ploy says: one roll, one action or the rest of the activation.', 'Shock Assault, Sickening Resilience, Rosarius'],
  R: ['Faction rule', '#b99bff', 'Always on, or until a token is removed or a level is spent.', 'Chapter Tactics, Poison, Gore Tank, SERMON, Blaze'],
  A: ['Operative ability', '#86d672', "Always on for that operative, or as long as its unique action (1AP) says. Some affect operatives near it.", 'Camo Cloak, Optics, Incentivise, Null Skull'],
  E: ['Equipment', '#69b7ff', 'The whole battle, once per Turning Point, or a limited number of uses.', 'Plague Bells, Purity Seals, Stun Grenade'],
  W: ['Weapon rule', '#e2d3a0', 'The attack with that weapon. Stun lasts longer.', 'Severe, Piercing 1, Lethal 5+, Stun'],
  C: ['Core rule or terrain', '#bfc4b8', 'As long as the situation lasts.', 'Injured, order, cover, obscured, Vantage, assisting'],
  M: ['Mission or Nemesis rule', '#4fd6c3', 'As the mission or datacard says.', 'Ambush Advantage, Extra Defence, Sickening Emissions'],
};
const srcB = c => `<i class="srcb" style="--s:${SRC[c][1]}" title="${SRC[c][0]}">${c}</i>`;
/* kind of source of a rule by its name, for the lists of the dice helper */
let SRCN = null;
function srcOf(label) {
  if (!SRCN) {
    SRCN = {};
    const put = (n, c) => (SRCN[n.replace(/ \(\d?AP\)$/, '')] = c);
    WR.forEach(r => put(r[1], 'W'));
    ['Extra Defence', 'Xenotech Shielding', 'Ambush Advantage', 'Lightning Reflexes', 'Small'].concat(NTR.map(x => x[1]), Object.values(NALG).map(x => x[1]), NBOX.map(b => b.n)).forEach(n => put(n, 'M'));
    Object.values(TD).forEach(t => {
      t.ops.forEach(o => o.ab.forEach(x => put(x[0], 'A')));
      t.fac.forEach(x => put(x[0], 'R'));
      t.eq.forEach(x => put(x[0], 'E'));
      t.ploys.forEach(x => put(x[0], x[1]));
    });
    Object.keys(CTX).concat(['Sermon']).forEach(n => put(n, 'R'));
    put('Spread the Word of the God-Emperor', 'A');
  }
  if (/\((Chapter Tactic|Sanguavitae)\)/.test(label)) return 'R';
  return SRCN[label] || SRCN[label.split(' + ')[0].replace(/ \d\+?$/, '')] || 'C';
}
/* APL −1 until the end of the operative's next activation: key -> [name, kind of source] */
const APE = { stun: ['Stun', 'W'], sgr: ['Stun Grenade', 'E'], nurg: ['Nurglings', 'S'] };
function apeAdd(o, k) {
  if (!o || o.inc || o.nem) return;
  o.ape = o.ape || {};
  if (!o.ape[k]) log(o.name + ': APL −1 (' + APE[k][0] + ') until the end of its next activation');
  o.ape[k] = { n: 1 };
}
/* all changes to the APL stat: [kind of source, name, value, duration] */
function aplFx(a, o) {
  const L = [];
  if (frOn() && o.mania) L.push(['R', 'Mania', 1, 'until the start of its next activation']);
  if (abOn() && o.incv) L.push(['A', 'Incentivise', 1, 'until the end of its next activation']);
  if (frOn() && a && a.blzA) L.push(['R', 'Blaze', -1, 'until the end of this activation']);
  Object.keys(o.ape || {}).forEach(k => L.push([APE[k][1], APE[k][0], -1, 'until the end of its next activation']));
  return L;
}
/* Move stat right now; never less than 4" */
const moveNow = (s, o, mv) => (isInj(o) && !moveIgnored(s, o) ? Math.min(mv, Math.max(4, mv - 2)) : mv);
/* strategy ploys that act on the opponent's operatives; Nurglings is tracked with the APL buttons */
const SPFOE = { Contagion: 1, Nurglings: 0 };
/* firefight ploys that still matter after the moment they are used */
const FPLAST = ['Shock Assault', 'Wrath of Vengeance', 'Unbridled Aggression', 'Gorethirst', 'Lacerate Flesh', 'Sickening Resilience'];
/* effects on this one operative right now: {c kind, n name, t text, bad = to its disadvantage, k key of the info pop-up} */
function fxOwn(s, o) {
  const G = g(),
    a = G.act && G.act.s === s && G.act.id == o.id ? G.act : null,
    L = [];
  if (o.inc && !isLast(o)) return L;
  if (isInj(o)) {
    const ig = o.nem ? '' : injIgn(s);
    if (ig) L.push({ c: srcOf(ig), n: ig, t: 'injured, but the changes to its stats are ignored', sh: 'injury ignored', inj: 1 });
    else L.push({ c: 'C', n: 'Injured', t: 'Move −2" (minimum 4"), Hit of its weapons worsened by 1' + (o.nem ? ' (note exceptions from traits)' : ''), sh: '', bad: 1, k: 'kw|inj', inj: 1 });
  }
  const ap = o.nem ? [] : aplFx(a, o),
    res = ap.length && ctO(s, o, 'Resolute');
  ap.forEach(([c, n, v, d]) => L.push({ c, n, t: `APL ${v > 0 ? '+1' : '−1'} ${d}`, sh: `APL ${v > 0 ? '+1' : '−1'}`, bad: v < 0 }));
  if (res) L.push({ c: 'R', n: 'Resolute', t: 'changes to its APL stat are ignored', sh: 'APL changes ignored', k: 'ctx|Resolute' });
  L.push(...tokFx(s, o));
  if (abOn() && o.optics) L.push({ c: 'A', n: 'Optics', t: 'when it shoots, enemy operatives cannot be obscured, until the start of its next activation', sh: '' });
  if (abOn() && o.gf) L.push({ c: 'A', n: 'Gore-Fuel', t: 'its fleshskewer has Severe until it is used', sh: '' });
  if (o.ammoTP === G.tp) L.push({ c: 'E', n: 'Ammo Resupply', t: 'one attack dice can be re-rolled whenever it shoots with a weapon of its datacard, until the next Turning Point', sh: '', k: 'eq|ammo' });
  if (nAmb(s, o)) L.push({ c: 'M', n: 'Ambush Advantage', t: 'set up this Turning Point: its weapons have Accurate 1', sh: 'Accurate 1' });
  if (a && a.fury) L.push({ c: 'R', n: 'Fury', t: 'two Fight actions this activation, the second one is free', sh: '' });
  if (a && a.rage) L.push({ c: 'R', n: 'Rage', t: '+1 Atk for its melee weapons for this Fight action', sh: '+1 Atk' });
  if (a)
    (a.fp || []).forEach(([ps, n]) =>
      L.push({ c: 'F', n, t: (ps === s ? '' : esc(pname(ps)) + ': ') + ((plx(ps, n) || {}).k || 'used this activation'), sh: '', bad: ps !== s, k: 'p|' + ps + '|' + n }),
    );
  return L;
}
/* strategy ploys in use that can affect this operative */
function fxPloys(s, o) {
  const G = g(),
    L = [];
  [0, 1].forEach(ps => {
    if (o.nem || o.beh || o.dc ? ps === s : false) return;
    if ((ps === 1 && pve()) || !S.cfg.p[ps]) return;
    (S.cfg.p[ps].ploys || [])
      .filter(x => x.t === 'S' && G.used[ps][x.id])
      .forEach(x => {
        const X = plx(ps, x.n) || {},
          foe = SPFOE[x.n],
          ch = pch(ps, x.n);
        if (X.du === 'Immediately.' || foe === 0 || (foe ? ps === s : ps !== s)) return;
        const c = ((X.ch || []).find(z => z[0] === ch) || [])[1];
        L.push({ c: 'S', n: x.n + (ch ? ': ' + ch : ''), t: x.n === 'Adaptive Tactics' && ch ? 'secondary Chapter Tactic this Turning Point' : c ? c + ': Balanced' : plk(ps, x), bad: !!foe, k: 'p|' + ps + '|' + x.n });
      });
  });
  return L;
}
/* rules that are on for the whole battle */
function fxAlways(s, o) {
  const L = [],
    td = tdOf(s),
    t = tplOf(s, o),
    p = S.cfg.p[s];
  if (o.nem || o.beh || o.dc || !td || !t) return L;
  if (frOn()) {
    if (isT(s, 'angel-of-death')) Object.keys(CTX).filter(k => ctO(s, o, k)).forEach(k => L.push({ c: 'R', n: k, k: 'ctx|' + k }));
    td.fac.filter(x => x[0] !== 'Chapter Tactics').forEach(x => L.push({ c: 'R', n: x[0], k: 'xfr|' + s }));
  }
  if (abOn()) (t.ab || []).forEach((x, i) => L.push({ c: 'A', n: x[0], k: 'xab|' + s + '|' + o.id + '|' + i }));
  td.eq.filter(e => eqHas(s, e[0])).forEach(e => L.push({ c: 'E', n: e[0] + (onceUsed(s, e[0]) ? ' (used)' : ''), k: 'fe|' + p.team + '|' + e[0] }));
  return L;
}
/* short chips on an operative card; tokens are drawn beside the health bar instead */
const fxChips = (s, o, f) =>
  fxOwn(s, o)
    .filter(e => !e.tk && (!f || f(e)))
    .map(e => `<span class="fxc${e.bad ? ' bad' : ''}" style="--s:${SRC[e.c][1]}" title="${esc(SRC[e.c][0] + ': ' + e.n + ', ' + e.t)}">${srcB(e.c)}<span>${esc(e.n)}${e.sh ? ' <b>' + esc(e.sh) + '</b>' : ''}</span></span>`)
    .join('');
const fxRow = e =>
  `<li class="fxl${e.bad ? ' bad' : ''}" style="--s:${SRC[e.c][1]}">${srcB(e.c)}<span><b>${esc(e.n)}</b>${e.k ? ib(e.k, e.n + ' explain') : ''} ${e.bad ? '<span class="fxm">disadvantage</span> ' : ''}${esc(e.t)}</span></li>`;
/* the whole overview behind the Effects button: totals, effects now, tokens, APL changes, rules that are always on */
function fxPanel(s, o) {
  const G = g(),
    t = tplOf(s, o),
    a = G.act && G.act.s === s && G.act.id == o.id ? G.act : null,
    tot = [];
  if (!o.nem) {
    const n = frApl(a || { s, acts: [] }, o),
      fx = ctO(s, o, 'Resolute') ? [] : aplFx(a, o),
      cut = fx.reduce((x, y) => x + y[2], 0);
    tot.push(
      `<span>APL <b>${n}</b>${fx.length ? ` = ${o.apl} ${fx.map(([c, m, v]) => `<span class="fxt" style="--s:${SRC[c][1]}">${v > 0 ? '+' : '−'}1 ${esc(m)}</span>`).join(' ')}${Math.abs(cut) > 1 ? ' (never more than 1 above or below)' : ''}` : ''}</span>`,
    );
  }
  if (t && t.mv) {
    const m = moveNow(s, o, t.mv);
    tot.push(`<span>Move <b>${m}"</b>${m !== t.mv ? ` = ${t.mv}" <span class="fxt" style="--s:${SRC.C[1]}">−${t.mv - m}" Injured</span>` : ''}</span>`);
  }
  if (t && t.sv) tot.push(`<span>Save <b>${t.sv}+</b></span>`);
  if (isInj(o) && !o.nem && !injIgn(s)) tot.push(`<span>Hit <span class="fxt" style="--s:${SRC.C[1]}">1 worse, Injured</span></span>`);
  const inf = { stun: 'kw|stun', sgr: 'eq|stun', nurg: 'tp|plague-marines|Nurglings' };
  const b = (k, n) => `<span class="nw"><button class="mini${o.ape && o.ape[k] ? ' on' : ''}" data-a="f:ape" data-s="${s}" data-id="${esc(o.id)}" data-k="${k}">${srcB(APE[k][1])} ${n}</button>${ib(inf[k], n + ' reveal')}</span>`;
  const nur = [0, 1].some(x => x !== s && !(x === 1 && pve()) && isT(x, 'plague-marines'));
  return `<div class="fxp"><div class="fxtot">${tot.join('')}</div>${fxList(s, o) || '<p class="hint">No temporary effects.</p>'}${tokCtl(s, o)}${
    o.nem ? '' : `<div class="row fxa"><span class="sm mut">APL −1 until the end of its next activation:</span>${b('stun', 'Stun')}${b('sgr', 'Stun Grenade')}${nur ? b('nurg', 'Nurglings') : ''}</div>`
  }${fxOn(s, o)}</div>`;
}
/* effects that apply now */
function fxList(s, o) {
  const L = fxOwn(s, o).concat(fxPloys(s, o));
  return L.length ? `<ul class="fxu">${L.map(fxRow).join('')}</ul>` : '';
}
/* rules that are always on, folded into one line */
function fxOn(s, o) {
  const al = fxAlways(s, o);
  return al.length
    ? `<details class="fxd" data-k="fxd" ${OPEN.has('fxd') ? 'open' : ''}><summary>Always on: ${al.length} rule${al.length > 1 ? 's' : ''}</summary><div class="fxr">${al.map(e => `<button type="button" class="fxc" style="--s:${SRC[e.c][1]}" data-a="info" data-k="${esc(e.k)}">${srcB(e.c)}<span>${esc(e.n)}</span></button>`).join('')}</div></details>`
    : '';
}
/* below the card of the active operative. Stats are on the card, tokens and APL changes behind its Effects button */
function fxBox(s, o) {
  const l = fxList(s, o);
  return (l ? `<div class="fxb"><h4>Active effects${ib('src', 'What the colours mean')}</h4>${l}</div>` : '') + fxOn(s, o);
}
function fxInfo(k) {
  if (k === 'src')
    return {
      t: 'Where effects come from',
      s: 'Colours of the active effects',
      h: `<p>Every effect on an operative comes from one of these kinds of rules. The letter and colour are the same on the operative cards, in the active effects and in the dice helper.</p><dl class="srcl">${Object.entries(SRC)
        .map(([c, x]) => `<dt>${srcB(c)} ${x[0]}</dt><dd>${esc(x[2])} <span class="mut">For example: ${esc(x[3])}.</span></dd>`)
        .join('')}</dl><p class="hint">A dashed outline marks an effect to the operative's disadvantage. The tracker does not know distances: check conditions such as “within 3"” on the table.</p>`,
    };
  const r = k.split('|'),
    G = g(),
    o = G && G.ops[+r[1]] && G.ops[+r[1]].find(x => String(x.id) === r[2]);
  return o ? { t: o.name, s: 'Active effects', h: fxPanel(+r[1], o) + `<p class="hint">${ib('src', 'What the colours mean')} What the colours mean</p>` } : null;
}

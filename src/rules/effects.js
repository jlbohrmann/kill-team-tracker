/* rules/effects: Active effects of an operative, colour-coded by the kind of rule they come from; totals of APL and Move */
/* kind of source: [name, colour, how long it lasts, examples]. The letter is shown with the colour, so nobody has to rely on the colour alone. */
const SRC = {
  S: ['Strategy Ploy', '#f2b53c', 'Until the end of the Turning Point, unless the ploy says otherwise.', 'Combat Doctrine, Contagion, Fervent Brawl'],
  F: ['Firefight Ploy', '#ff86ad', 'As the ploy says: one roll, one action or the rest of the activation.', 'Shock Assault, Sickening Resilience, Rosarius'],
  R: ['Faction rule', '#b99bff', 'Until a token is removed or as the rule says.', 'Poison, Blaze, SERMON, Mania'],
  A: ['Operative ability', '#86d672', 'As long as its unique action (1AP) or the ability says. Some affect operatives near it.', 'Optics, Incentivise, Gore-Fuel, Null Skull'],
  E: ['Equipment', '#69b7ff', 'Once it has been used on or by the operative. Equipment that is only carried is no effect.', 'Stun Grenade, Ammo Cache, Plague Bells while injured'],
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
const APE = { stun: ['Stun', 'W'], sgr: ['Stun Grenade', 'E'], nurg: ['Nurglings', 'S'], relay: ['Relay Orders', 'A'], medic: ['Medic!', 'A'] };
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
  if (a && a.gas) L.push(['E', 'Gas Bombardment', -1, 'while it is within 3" of the Gas marker']);
  if (abOn() && o.incv) L.push(['A', o.incvN || 'Incentivise', 1, 'until the end of its next activation']);
  if (frOn() && a && a.blzA) L.push(['R', 'Blaze', -1, 'until the end of this activation']);
  Object.keys(o.ape || {}).forEach(k => L.push([APE[k][1], APE[k][0], -1, 'until the end of its next activation']));
  return L;
}
/* Move stat right now; never less than 4" */
const rvSlow = (s, o) => {
  const a = g().act;
  return !!(a && a.bur === 'up' && a.s === s && a.id == o.id);
};
const moveNow = (s, o, mv) => Math.min(mv, Math.max(4, mv - (isInj(o) && !moveIgnored(s, o) ? 2 : 0) - (rvSlow(s, o) ? 2 : 0)));
/* strategy ploys that act on the opponent's operatives; Nurglings is tracked with the APL buttons */
const SPFOE = { Contagion: 1, Nurglings: 0 };
/* firefight ploys that still matter after the moment they are used */
const FPLAST = ['Shock Assault', 'Wrath of Vengeance', 'Unbridled Aggression', 'Gorethirst', 'Lacerate Flesh', 'Slithering Evasion', 'In Life, Shame'];
/* only until the end of the attack they are used in. Sickening Resilience belongs to the operative that is hit: G.act.sick */
const FPATK = ['Shock Assault', 'Unbridled Aggression'];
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
  if (rvSlow(s, o)) L.push({ c: 'R', n: 'Burrow', t: 'Move −2" after it was set up on the Tunnel, until the end of this activation or counteraction', sh: '', bad: 1 });
  if (a && a.fury) L.push({ c: 'R', n: 'Fury', t: 'two Fight actions this activation, the second one is free', sh: '' });
  if (a && a.rage) L.push({ c: 'R', n: 'Rage', t: '+1 Atk for its melee weapons for this Fight action', sh: '+1 Atk' });
  const at = G.act && G.act.atk,
    fp = (ps, n) => L.push({ c: 'F', n, t: (plx(ps, n) || {}).k || 'used this activation', sh: '', k: 'p|' + ps + '|' + n });
  if (a) (a.fp || []).filter(([ps, n]) => ps === (a.ctrl != null ? a.ctrl : s) && (!FPATK.includes(n) || at)).forEach(([ps, n]) => fp(ps, n));
  ((G.act && G.act.sick) || []).filter(x => x.s === s && x.id == o.id).forEach(() => fp(s, 'Sickening Resilience'));
  return L;
}
/* What a strategy ploy needs to do something for this operative. '' = active, a text = depends on what the tracker cannot see (shown apart, as a condition),
   null = it does nothing for it right now, so it is not listed. Ploys without an entry are active on every operative of the player */
const SPCOND = {
  /* while it is injured the ploy is listed with the injury */
  'And They Shall Know No Fear': (s, o) => (isInj(o) ? null : 'it is injured'),
  Contagion: (s, o, ps) => (o.tok && o.tok.poison ? 'within 3" of a Plague Marine' : alive(ps).some(x => x.tpl === 'icon') ? 'within 3" of the Icon Bearer' : null),
  'Cloud of Flies': () => 'wholly within 1" of the marker and the shooter is more than 3" away',
  'Lumbering Death': (s, o) => {
    const a = g().act && g().act.s === s && g().act.id == o.id ? g().act : null;
    return a && a.ca ? 'when it retaliates' : 'moved no more than 3" this activation, or when it retaliates';
  },
  'Combat Doctrine': (s, o, ps, ch) => ({ Devastator: 'shooting a target more than 6" away', Tactical: 'shooting a target within 6"', Assault: 'fighting or retaliating' })[ch] || null,
  'Enhanced Violence': (s, o) => (frOn() && o.gore === 0 ? null : ''),
  'Augmented Endurance': (s, o) => (frOn() && o.gore === 0 ? null : ''),
  'Zealous Persecution': (s, o) => {
    const a = g().act;
    return a && a.s === s && a.id == o.id && !a.ca && didAct(a, 'chg') ? '' : 'it fights after a Charge in the same activation';
  },
  'The Emperor Protects': (s, o) => fxSerm(s, o),
  'Fervent Brawl': (s, o) => fxSerm(s, o),
  /* Raveners: nothing works on an operative that is underground */
  'Death From Below': (s, o) => {
    const a = g().act;
    return o.ug ? null : a && a.s === s && a.id == o.id && a.bur ? '' : 'it fights on your Tunnel, or after Burrow in the same activation';
  },
  'Whipcord Emergence': (s, o) => (o.ug ? null : o.burTP === g().tp ? '' : 'it is on your Tunnel'),
  'Tunnel Lurkers': (s, o) => (o.ug ? null : 'it is on your Tunnel and more than 2" away from the active operative'),
  /* Death Korps */
  'Take Cover': () => 'it is shot at and can retain a cover save',
};
/* what these ploys do, without the condition that is shown before it */
const SPTXT = {
  'Zealous Persecution': 'its melee weapons have Lethal 5+',
  'And They Shall Know No Fear': 'the changes to its stats are ignored',
  Contagion: 'Move −2", Hit of its weapons worsened by 1 (not cumulative with injured)',
  'Cloud of Flies': 'it is obscured',
  'Lumbering Death': 'its weapons have Ceaseless',
  'Combat Doctrine': 'its weapons have Balanced',
  'The Emperor Protects': 're-roll any defence dice of one result',
  'Fervent Brawl': 'its melee weapons have Ceaseless',
  'Death From Below': 'its melee weapons have Ceaseless on your Tunnel and Balanced after Burrow',
  'Whipcord Emergence': 're-roll one defence dice after Burrow in this Turning Point, any dice of one result on your Tunnel',
  'Tunnel Lurkers': 'it is in cover (Light terrain)',
  'Take Cover': 'Save improved by 1',
};
/* the SERMON reaches the ORATOR itself (and a holy relic) for certain, others only close to it */
const fxSerm = (s, o) => {
  if (!frOn()) return 'benefits from the SERMON';
  const r = frOrator(s);
  return sermSelf(s, o) ? '' : !r ? 'within 3" of the ORATOR' : `within ${r.tpl === 'conf' ? 6 : 3}" of ${r.name} (ORATOR)`;
};
/* strategy ploys in use that affect this operative; cond = only while this condition is met */
function fxPloys(s, o) {
  const G = g(),
    L = [];
  if (o.inc && !isLast(o)) return L;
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
        const cond = X.k && SPCOND[x.n] ? SPCOND[x.n](s, o, ps, ch) : '';
        if (cond == null) return;
        L.push({ c: 'S', n: x.n + (ch ? ': ' + ch : ''), t: x.n === 'Adaptive Tactics' && ch ? 'secondary Chapter Tactic this Turning Point' : (X.k && SPTXT[x.n]) || plk(ps, x), bad: !!foe, k: 'p|' + ps + '|' + x.n, cond });
      });
  });
  return L;
}
/* short chips on an operative card; tokens are drawn beside the health bar instead */
const fxChips = (s, o, f) =>
  fxOwn(s, o)
    .filter(e => !e.tk && (!f || f(e)))
    .map(e => `<span class="fxc${e.bad ? ' bad' : ''}" style="--s:${SRC[e.c][1]}" title="${esc(SRC[e.c][0] + ': ' + e.n + ', ' + e.t)}">${srcB(e.c)}<span>${esc(e.n)}${e.sh ? ' <b>' + esc(e.sh) + '</b>' : ''}</span></span>`)
    .join('');
const fxRow = e =>
  `<li class="fxl${e.bad ? ' bad' : ''}" style="--s:${SRC[e.c][1]}">${srcB(e.c)}<span><b>${esc(e.n)}</b>${e.k ? ib(e.k, e.n + ' explain') : ''} ${e.bad ? '<span class="fxm">disadvantage</span> ' : ''}${e.cond ? `<span class="mut">Only if ${esc(e.cond)}:</span> ` : ''}${esc(e.t)}</span></li>`;
/* the whole overview behind the Effects button: totals, effects now, tokens, APL changes */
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
  return `<div class="fxp"><div class="fxtot">${tot.join('')}</div>${fxList(s, o) || '<p class="hint">No active effects.</p>'}${tokCtl(s, o)}${
    o.nem ? '' : `<div class="row fxa"><span class="sm mut">APL −1 until the end of its next activation:</span>${b('stun', 'Stun')}${b('sgr', 'Stun Grenade')}${nur ? b('nurg', 'Nurglings') : ''}</div>`
  }</div>`;
}
/* Effects that apply now, then those that depend on distances. What an operative merely has (abilities, equipment, faction rules) is no effect:
   it stands on its datacard, in the score card and in the Ploys & Equipment tab */
function fxList(s, o) {
  const L = fxOwn(s, o).concat(fxPloys(s, o)),
    ul = l => (l.length ? `<ul class="fxu">${l.map(fxRow).join('')}</ul>` : ''),
    c = L.filter(e => e.cond);
  return ul(L.filter(e => !e.cond)) + (c.length ? `<h4 class="fxh">Depends on the situation</h4>${ul(c)}` : '');
}
/* below the card of the active operative. Stats are on the card, tokens and APL changes behind its Effects button */
function fxBox(s, o) {
  const l = fxList(s, o);
  return l ? `<div class="fxb"><h4>Active effects${ib('src', 'What the colours mean')}</h4>${l}</div>` : '';
}
/* below the datacard: what the operative has from its kill team. These are possibilities, not active effects (rules/effects) */
function dcMore(s, o) {
  const td = tdOf(s),
    row = (n, L) => (L.length ? `<p class="sm"><b>${n}:</b> ${L.map(esc).join(', ')}</p>` : '');
  if (!td) return '';
  return (
    (frOn() ? row('Chapter Tactics', isT(s, 'angel-of-death') ? Object.keys(CTX).filter(k => ctO(s, o, k)) : []) : '') +
    row('Faction equipment of the kill team', td.eq.filter(e => eqHas(s, e[0])).map(e => e[0] + (onceUsed(s, e[0]) ? ' (used)' : '')))
  );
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

/* dice/team-helpers: Team data in setup and dice roller */
/* ================= TEAM INTEGRATION ================= */
const XR = {
  Poison: 'The target gains a Poison token. Plague Marines: with any success that inflicts damage, 1 damage whenever it is activated. Raveners: only with a critical success, D3 damage.',
  Toxic: '+1 to both Dmg stats against an enemy operative that had one of your Poison tokens at the start of the action.',
  Blaze: 'If you inflict damage with any critical successes, the target gains a Blaze token (D3 damage whenever it is activated).',
  Psychic: 'Psychic weapon.',
  Twin: 'Shoot at up to two different valid targets, one after the other. Roll separately for each.',
  Ritual: 'The first time you inflict damage in the sequence, you can increase this operative\'s Gore Tank.',
  Drag: 'Before damage, move the target up to 2" per unblocked success towards this operative, as close as possible.',
};
/* what a weapon rule of a kill team does, also from the list of keywords (rules/keywords) */
const xrTxt = x => (/^Range/.test(x) ? 'Only targets within ' + x.slice(6) + '.' : XR[x.split(' ')[0]] || (KW.find(e => e[4] && new RegExp('^(?:' + e[1] + ')$').test(x)) || [])[4] || 'Team rule, see team page.');
function inPlay(k) {
  const a = S.cfg.p.map((p, i) => (i == 1 && pve() ? '' : p.team)).filter(x => TD[x]);
  return !a.length || a.includes(k);
}
function eqName(k) {
  if (k.startsWith('f:')) return k.slice(2);
  if (k.includes('+')) return k.split('+').map(eqName).join(' and ');
  const e = EQUIP.find(x => x[0] == k);
  return e ? e[1] : k;
}
/* A kill team always has all of its ploys (Core Rules, Ploys), so there is nothing to select. Teams with stored data get the full list;
   ids stay, so ploys used in a running game remain used. Also repairs saved games and rosters in which ploys were removed or changed. */
function ploySync(i) {
  const p = S.cfg.p[i],
    td = TD[p.team];
  if (!td) return;
  const old = p.ploys || [],
    used = (S.g && S.g.used && S.g.used[i]) || {},
    std = td.ploys.map(([n, t, d]) => ({ id: (old.find(x => x.n === n) || {}).id || uid(), n, t, c: 1, d }));
  p.ploys = std.concat(old.filter(x => used[x.id] && !std.some(y => y.id === x.id)));
}
/* Teams without stored data: the players enter the ploys of their team themselves, in the Ploys tab */
function ployEdit(i) {
  const p = S.cfg.p[i];
  if (!p.team || TD[p.team] || (i === 1 && pve())) return '';
  return `<details class="box" data-k="pe-${i}" ${OPEN.has('pe-' + i) ? 'open' : ''}><summary><b>Enter the ploys of ${esc(tname(i))}</b></summary><p class="hint">No ploys are stored for this team. Enter them once from your team rules.${p.team === 'custom' ? '' : ' They are remembered on this device.'} Command Re-roll is included automatically.</p><div class="ros">${p.ploys.map((r, j) => `<div class="r p"><div class="pin"><input data-f="pn" data-i="${i}" data-j="${j}" value="${esc(r.n)}" placeholder="Ploy name" aria-label="Ploy"></div><select data-f="pt" data-i="${i}" data-j="${j}" aria-label="Type"><option value="S" ${r.t === 'S' ? 'selected' : ''}>Strategy</option><option value="F" ${r.t === 'F' ? 'selected' : ''}>Firefight</option></select><input type="number" min="0" max="3" data-f="pc" data-i="${i}" data-j="${j}" value="${r.c}" aria-label="CP"><button data-a="pdel" data-i="${i}" data-j="${j}" aria-label="Remove">✕</button></div>`).join('')}</div>
 <div class="row"><button data-a="padd" data-i="${i}" data-t="S">+ Strategy Ploy</button><button data-a="padd" data-i="${i}" data-t="F">+ Firefight Ploy</button></div></details>`;
}
function setTeam(i, v) {
  const p = S.cfg.p[i];
  p.team = v;
  OPEN.delete('tl-' + i);
  const td = TD[v];
  if (LIB[v] && ((LIB[v].roster || []).length || (LIB[v].ploys || []).length)) {
    p.roster = JSON.parse(JSON.stringify(LIB[v].roster || []));
    p.ploys = JSON.parse(JSON.stringify(LIB[v].ploys || []));
    p.free0 = (LIB[v].free0 || []).slice();
  } else {
    if (td || !v) p.roster = [];
    p.ploys = [];
    delete p.free0;
  }
  ploySync(i);
  Object.keys(p.equip).forEach(k => {
    if (k.startsWith('f:')) delete p.equip[k];
  });
  saveLib(i);
}
function tdRoster(i) {
  const p = S.cfg.p[i],
    td = TD[p.team];
  if (!td) return '';
  const lead = p.roster.filter(r => {
    const o = td.ops.find(x => x.k === r.tpl);
    return o && o.lead;
  }).length;
  const n = nSel(i),
    cap = nCap(i),
    full = nFull(i),
    nm = nem() && nemOn(i);
  const info =
    `Selected: <b style="color:${n === (cap || td.size) ? 'var(--ok)' : 'var(--ink)'}">${n}/${cap || td.size}</b>${nm ? ` alongside a ${NSZN[nemGet(i).sz]} Nemesis. The other selection rules still apply, but you choose who is left out (even the leader).` : ''}${lead > 1 ? ' · <span style="color:#ffb4ad">more than one leader</span>' : ''}${lead === 0 && n && !nm ? ' · <span style="color:#ffb4ad">no leader</span>' : ''}`;
  return `<div class="tdbox"><p class="sm">${info}</p>
 <div class="acts opl">${td.ops
   .map(o => {
     const c = p.roster.filter(r => r.tpl === o.k).length;
     const max = o.multi ? (o.multi > 1 ? o.multi : 99) : o.slots || 1;
     const one = max === 1 && c;
     return `<span class="pm"><button data-a="radt" data-i="${i}" data-k="${o.k}" ${one ? 'data-d="1"' : ''} class="${o.lead ? 'lead' : ''}${c ? ' sel' : ''}" ${(c >= max || full) && !one ? 'disabled' : ''} title="APL ${o.apl} · Move ${o.mv}&quot; · Save ${o.sv}+ · ${o.w} W">${esc(o.n)}${o.lead ? '\u00a0★' : ''}<i>${o.w}W${one ? ' ✓' : ''}</i></button>${one ? '' : minusBtn(c, `data-a="radt" data-i="${i}" data-k="${o.k}"`, o.n)}${ib('dct|' + p.team + '|' + o.k, 'Datacard of ' + o.n)}</span>`;
   })
   .join('')}</div>${loHtml(i)}${p0Html(i)}${legalHtml(i)}
 </div>`;
}
function tdEquip(i) {
  const p = S.cfg.p[i],
    td = TD[p.team];
  if (!td) return '';
  return `<h3>Faction equipment</h3><div class="eq">${td.eq.map(e => `<label title="${esc(e[1])}"><input type="checkbox" data-f="eq" data-i="${i}" data-k="f:${esc(e[0])}" ${p.equip['f:' + e[0]] ? 'checked' : ''}><span class="eqn">${esc(e[0])}</span>${ib('fe|' + p.team + '|' + e[0], e[0] + ' reveal')}</label>`).join('')}</div>`;
}
function wpTable(t) {
  return `<table class="wt"><thead><tr><th>Weapon</th><th></th><th>Atk</th><th>Hit</th><th>Dmg</th><th>Rules</th></tr></thead><tbody>${t.wp.map(w => `<tr><td>${esc(w[0])}</td><td><abbr title="${w[1] === 'R' ? 'Ranged' : 'Melee'}">${w[1]}</abbr></td><td>${w[2]}</td><td>${w[3]}+</td><td>${w[4]}/${w[5]}</td><td class="mut">${esc(w[6])}</td></tr>`).join('')}</tbody></table>`;
}
function teamRulesHtml() {
  const on = `<p class="hint">${frOn() ? 'Faction rules are on: the tracker applies them.' : 'Faction rules are off (quick game). Turn them on in the setup.'}</p>`;
  let h = '';
  [0, 1].forEach(s => {
    const t = tdOf(s);
    if (!t) return;
    const p = S.cfg.p[s];
    h += `<h3>Faction rules: ${esc(TEAM[p.team])}</h3>${on}<ul>${t.fac.map(f => `<li><b>${esc(f[0])}</b>${f[0] === 'Chapter Tactics' ? ib('cts|' + s, 'Explain Chapter Tactics') : ''}: ${esc(f[1])}${f[0] === 'Chapter Tactics' ? esc(frCtTxt(s)) + ctDet(ctAct(s)) : ''}</li>`).join('')}</ul><p class="sm">${GWPDF[p.team] ? xlnk(GWPDF[p.team], 'Official team rules (PDF)') + ' · ' : ''}${lnk('kill-teams/' + p.team, 'Full text on Wahapedia')} · as of ${esc(t.upd)}</p>`;
  });
  return h;
}
/* dice helpers for teams */
function dOptE(w) {
  const O = Object.assign({}, dOpt(w));
  if (!frOn()) ['pois', 'red4', 'dr', 'cap8'].forEach(k => delete O[k]);
  if (!abOn()) ['ih', 'stw', 'rts', 'cvf', 'sch'].forEach(k => delete O[k]);
  return O;
}
function dOpt(w) {
  const d = D();
  if (!d.opt) d.opt = [{}, {}];
  return d.opt[w];
}
function autoOpt(w) {
  const d = D();
  dOpt(w);
  const s = w ? d.ds : d.as,
    o = G_op(w ? 'd' : 'a'),
    td = noFac(w) ? null : tdOf(s),
    t = tplOf(s, o);
  d.opt[w] = Object.assign({}, (frOn() && td && td.def) || {}, (abOn() && t && t.def) || {});
  if (o && frOn()) d.opt[w].pois = !!(o.tok && o.tok.poison);
  /* an operative is always within range of itself: these boxes start ticked for the operative with the rule, for nobody else */
  if (o && isT(s, 'sanctifiers') && isTeamOp(o) && !noFac(w)) {
    if (frOn() && sermSelf(s, o)) d.opt[w].red4 = true;
    if (abOn() && o.tpl === 'drill') d.opt[w].sch = true;
  }
}
/* the weapons of an operative right now, rows as in the team data: its datacard, changed by equipment, and what gearWps adds */
function wpsOf(s, o) {
  const t = tplOf(s, o);
  let L = t ? t.wp : [];
  if (!o || !isTeamOp(o)) return L;
  L = loWeapons(t, o, L);
  if (isT(s, 'plague-marines') && eqHas(s, 'Plague Rounds'))
    L = L.map(x => (/^bolt(gun| pistol)$/i.test(x[0]) ? x.slice(0, 6).concat([...new Set((x[6] || '').split(', ').concat('Severe', 'Poison'))].filter(Boolean).join(', ')) : x));
  return t && t.solo ? L : L.concat(gearWps(s, t));
}
/* Weapons that come from equipment, only while uses are left. The 8th field of a row = what it uses up (rules/used-up), {} = nothing.
   Grenades: the fifth field in EQUIP, xw of the team. Own ones that are never counted (Grenadier): gren of the operative.
   thr of faction equipment: melee weapons that can be thrown once per Turning Point (Wrist Chains) */
function gearWps(s, t) {
  const td = tdOf(s),
    G = g(),
    own = (t && t.gren) || [],
    L = [];
  EQUIP.filter(e => e[4])
    .map(e => [e[0], e[4]])
    .concat(Object.entries((td && td.xw) || {}))
    .forEach(([k, w]) => {
      if (own.includes(k)) L.push(w.concat({}));
      /* an eighth field in the data ({}) = no limit */
      else if (w[7] ? eqHas(s, k.slice(2)) : G && G.eq && G.eq[s] && G.eq[s][k] > 0) L.push(w[7] ? w : w.concat({ k: 'eq', n: k }));
    });
  if (t && td)
    td.eq
      .filter(e => (e[2] || {}).thr && onceLeft(s, e[0]))
      .forEach(e =>
        t.wp
          .filter(w => e[2].thr.includes(w[0]))
          .forEach(w => L.push([w[0], 'R', ...w.slice(2, 6), ['Range 2"'].concat((w[6] || '').split(', ').filter(x => x && x !== 'Brutal')).join(', '), { k: 'tp', n: e[0], thr: 1 }])),
      );
  return L;
}
function loadTplWeapon(w) {
  const d = D(),
    s = w ? d.ds : d.as,
    o = G_op(w ? 'd' : 'a'),
    t = tplOf(s, o);
  if (!t) return;
  const ty = w ? 'M' : d.mode === 'shoot' ? 'R' : 'M';
  const a = w ? null : frActOf();
  const L = wpsOf(s, o),
    x = L.find(q => q[1] === ty && !wpNo(a, s, o, q)) || L.find(q => q[1] === ty);
  if (x) d[w ? 'dw' : 'aw'] = wpObj(x);
}
function wpPick(w) {
  const d = D(),
    s = w ? d.ds : d.as,
    o = G_op(w ? 'd' : 'a'),
    t = tplOf(s, o),
    n = (t && t.n) || (o && o.name) || 'this operative';
  const ty = w ? 'M' : d.mode === 'shoot' ? 'R' : 'M';
  const list = wpsOf(s, o).filter(x => x[1] === ty && (w || !(atkNow() || {}).only || x[0] === atkNow().only));
  const cur = d[w ? 'dw' : 'aw'].n,
    act = w ? null : frActOf(),
    no = list.map(x => [x[0], wpNo(act, s, o, x)]).filter(x => x[1]),
    left = x => (useOf(s, o, x) || {}).left,
    note = x => (l => (l.length ? `<i>${l.join(' · ')}</i>` : ''))([left(x) && left(x) + ' left', act && ty === 'R' && shotMore(act, o, x) && '+1AP'].filter(Boolean));
  if (!t && !list.length) return '';
  return list.length
    ? `<div class="wpick"><span class="sm mut">Weapons of ${esc(n)}:</span><div class="acts">${list.map(x => `<button data-a="d-wp" data-w="${w ? 'dw' : 'aw'}" data-n="${esc(x[0])}" class="${cur === x[0] ? 'on' : ''}" ${no.some(y => y[0] === x[0]) ? 'disabled' : ''}>${esc(x[0])}<i>${x[2]}× ${x[3]}+ ${x[4]}/${x[5]}</i>${note(x)}</button>`).join('')}</div>${no.length ? `<p class="hint">Not possible now: ${no.map(y => esc(y[0] + ' (' + y[1] + ')')).join(' · ')}.</p>` : ''}</div>`
    : `<p class="hint">${esc(n)} has no ${ty === 'R' ? 'ranged' : 'Melee'} weapon.</p>`;
}
/* a thrown melee weapon has the same name as the weapon itself: the type decides */
function findWp(w, name) {
  const d = D(),
    df = w === 'dw',
    L = wpsOf(df ? d.ds : d.as, G_op(df ? 'd' : 'a')).filter(x => x[0] === name);
  return L.find(x => x[1] === (!df && d.mode === 'shoot' ? 'R' : 'M')) || L[0] || null;
}
function effDmg(p, tw) {
  const d = D(),
    w = d[p];
  let nd = +w.nd || 0,
    cd = +w.cd || 0;
  const L = [];
  const O = dOptE(tw);
  if (nOn(1 - tw, 'mob')) {
    nd++;
    cd++;
    L.push(['Mob', 'Dmg +1 → ' + nd + '/' + cd]);
  }
  if (((w.x || []).includes('Toxic') || abBlight(p) || fm(1 - tw, 'tox')) && O.pois) {
    nd++;
    cd++;
    L.push(['Toxic', 'Target has Poison: Dmg +1 → ' + nd + '/' + cd]);
  }
  if (O.red4) {
    const a = nd,
      b = cd;
    if (nd >= 4) nd--;
    if (cd >= 4) cd--;
    if (a !== nd || b !== cd) L.push(['Sermon', 'Dmg of 4+ reduced by 1: ' + a + '/' + b + ' → ' + nd + '/' + cd]);
  }
  [
    ['rvwr', 4, 'Reinforced Carapace', 'Dmg of 4+ inflicts 1 less: ', 1],
    ['dkve', 3, 'Bionics', 'Normal Dmg of 3+ inflicts 1 less: ', 0],
  ].forEach(([k, v, n, t, c]) => {
    if (!abO(tw, k) || !(nd >= v || (c && cd >= v))) return;
    const old = nd + '/' + cd;
    if (nd >= v) nd--;
    if (c && cd >= v) cd--;
    L.push([n, t + old + ' → ' + nd + '/' + cd]);
  });
  if (tw && nXeno() && (nd >= 4 || cd >= 4)) {
    const a = nd,
      b = cd;
    if (nd >= 4) nd--;
    if (cd >= 4) cd--;
    L.push(['Xenotech Shielding', 'Dmg of 4+ inflicts 1 less: ' + a + '/' + b + ' → ' + nd + '/' + cd]);
  }
  if (abBrut(tw) && cd > nd) {
    L.push(['Brutish', 'Critical Dmg inflicted as Normal Dmg: ' + cd + ' → ' + nd]);
    cd = nd;
  }
  return { nd, cd, L };
}
function optHtml(w) {
  const O = dOpt(w),
    shoot = D().mode === 'shoot';
  const F = frOn() && !noFac(w),
    sw = w ? D().ds : D().as,
    so = w ? D().as : D().ds;
  const c5 = w && shoot ? autoCrit5() : '';
  const it = [
    frOn() && !noFac(1 - w) && isT(so, 'plague-marines') ? ['pois', `Toxic: has a Poison token ${ib('kw|tox', 'Toxic explain')}`] : null,
    shoot && w ? ['dcrit5', 'Critical save on 5+' + (c5 ? ` <span class="mut">· set automatically: ${esc(c5)}</span>` : ''), c5] : null,
    F && isT(sw, 'sanctifiers') ? ['red4', 'Sermon active: Dmg of 4+ reduced by 1'] : null,
    F && isT(sw, 'plague-marines') ? ['dr', 'Disgustingly Resilient (D6 per attack dice with 3+ damage)'] : null,
    shoot && w && F && isT(sw, 'goremonger') ? ['cap8', 'Runes of Khorne: max. 8 damage per shot'] : null,
  ].filter(Boolean);
  return (
    `<div class="row" style="margin-top:6px">${it.map(([k, l, auto]) => `<label class="ckl"><input type="checkbox" data-df="opt.${w}.${k}" ${auto || O[k] ? 'checked' : ''} ${auto ? 'disabled' : ''}> ${l}</label>`).join('')}</div>` +
    frOptHtml(w)
  );
}
function xRules(w) {
  return w.x && w.x.length
    ? `<ul class="sm rl">${w.x
        .map(x => {
          const k = x.split(' ')[0];
          return `<li><b>${esc(x)}:</b> ${esc(xrTxt(x))}${!frOn() && /^(Poison|Toxic|Blaze)$/.test(k) ? ' <i class="mut">Faction rules off: not applied.</i>' : ''}</li>`;
        })
        .join('')}</ul>`
    : '';
}

/* nemesis/mission: Mission rules that act on the game: map sides, team size limit, reserve, mission actions, dice */
const nNemG = () => nem() && !!g() && !!g().nm;
/* ---------- number of operatives next to the Nemesis ---------- */
function nNorm(s) {
  const C = nC(),
    td = TD[C.p[s].team];
  return td && td.size ? td.size : C.nnorm[s] || 10;
}
/* most operatives this side may select (without the Nemesis), null = no limit known */
function nCap(s) {
  if (!nem() || (s === 1 && njo())) return null;
  if (nemOn(s)) return NTAB[Math.max(5, Math.min(14, nNorm(s)))][['S', 'M', 'L'].indexOf(nemGet(s).sz)];
  const td = TD[nC().p[s].team];
  return td && td.size ? td.size : null;
}
const nFull = s => nCap(s) != null && nC().p[s].roster.length >= nCap(s);
const NSZN = { S: 'small', M: 'medium', L: 'large' };
/* ---------- which side of the map belongs to whom ---------- */
/* the orange side of the printed map: Player A / the player(s), or the role named there. null = not chosen yet */
function nOrange() {
  const id = nmId(),
    live = nNemG() && S.view === 'game',
    V = live ? g().mv : null;
  if (njo()) return id === 'jo4' && (live ? V.role : nC().nrole) === 'def' ? 1 : 0;
  const r = live ? V.roles : nRoles(id);
  if (r) return r.indexOf({ no2: 'Manoeuvring', no3: 'Manoeuvring', no4: 'Holding' }[id]);
  if (live && V.dz != null) return V.dz;
  return id === 'no1' ? 0 : null;
}
const NSC = [
  ['224,72,62', 'red'],
  ['65,169,201', 'blue'],
  ['156,194,91', 'green'],
];
/* strength of the map colours: drop zone, territory (same colour, weaker), drop zone drawn on top of the territory */
const ZNA = { dz: 0.5, terr: 0.2, dzOn: 0.375 };
const znPal = (a, b) => ({ P: `rgba(${a},${ZNA.dz})`, p: `rgba(${a},${ZNA.terr})`, N: `rgba(${b},${ZNA.dz})`, n: `rgba(${b},${ZNA.terr})` });
const nSideCol = s => NSC[s === 1 && njo() ? 2 : s];
/* zone colours of the map in the colours of their owners, null = colours of the printed map */
function nemZn() {
  if (!nem()) return null;
  const o = nOrange();
  if (o == null) return null;
  const a = nSideCol(o)[0],
    b = nSideCol(1 - o)[0];
  return znPal(a, b);
}
/* names of the killzone edges (l, r, t, b) and their colours (c) */
function nemEl(L) {
  if (!nem() || !L || !L.zn) return null;
  const id = nmId(),
    o = nOrange(),
    x = !(L.dz && L.dz.ax === 'y'),
    G = g(),
    V = nNemG() && S.view === 'game' ? G.mv : null,
    r = V ? V.roles : njo() ? null : nRoles(id);
  const nm = s => {
    if (s == null) return '';
    if (njo()) {
      const ro = id === 'jo4' ? (s === o ? ' · OFFENCE' : ' · DEFENCE') : '';
      return (s ? (id === 'amb1' ? 'SENTRY NPO SIDE' : 'NPO SIDE') : 'YOUR SIDE') + ro;
    }
    return pname(s).toUpperCase() + (r ? ' · ' + r[s].toUpperCase() : '');
  };
  const e = { c: {} },
    kA = x ? 'l' : 'b',
    kB = x ? 'r' : 't',
    n1 = x ? 't' : 'l',
    n2 = x ? 'b' : 'r';
  e[kA] = o == null ? 'DROP ZONE A' : nm(o);
  e[kB] = o == null ? 'DROP ZONE B' : nm(1 - o);
  if (o != null) {
    e.c[kA] = nSideCol(o)[0];
    e.c[kB] = nSideCol(1 - o)[0];
  }
  /* neutral edges are only named when the mission uses them (left/right as seen from the player's edge) */
  const esc3 = V && id === 'jo3' && V.edge ? { left: n1, NPO: kB, right: n2 }[V.edge.split(' ')[0]] : '';
  if (esc3) {
    e[esc3] = (e[esc3] ? e[esc3] + ' · ' : '') + 'ESCAPE EDGE';
    e.c[esc3] = '233,215,122';
  }
  if (V && id === 'jo2' && V.flank) {
    e[V.flank] = 'OUTFLANK EDGE';
    e.c[V.flank] = '233,215,122';
  }
  return e;
}
function nemLeg() {
  const o = nOrange();
  return o == null
    ? ' · ' + SSL.dzTbd
    : ' · ' + [0, 1].map(s => nSideCol(s)[1] + ': ' + (njo() ? (s ? 'NPO side' : 'your side') : pname(s))).join(' · ');
}
/* objective marker taken off the map by Outflank */
const nMkGone = i => nNemG() && S.view === 'game' && g().nm === 'jo2' && g().mv.rm === i;
/* Player A and B of the map, where the mission lets the players choose */
function nSideBox() {
  const G = g(),
    id = G.nm;
  if (njo() || G.mv.roles) return '';
  const o = nOrange(),
    w = G.setupWin;
  if (id !== 'no1' && w == null) return '';
  return `<div class="box"><h3>Who has which side of the map?</h3><p class="sm">${
    id === 'no1' ? 'Assign Player A and Player B of the mission map.' : `<b>${esc(pname(w))}</b> has initiative and selects one drop zone. The opponent has the other.`
  }</p><div class="seg">${[0, 1]
    .map(s => `<button data-a="n:dz" data-v="${s}" class="${o === s ? 'on' : ''}">Drop zone A: ${esc(pname(s))}</button>`)
    .join('')}</div><p class="hint">The map in the Killzone tab then shows both sides in the players' colours.</p></div>`;
}
/* ---------- reserve and outflanking ---------- */
const NRESK = { jo2: 'half', no2: 'half', no3: 'all', jo4: 'any', no4: 'any' };
/* side whose operatives can start in reserve, -1 = none */
function nResSide() {
  const G = g(),
    id = G.nm,
    r = G.mv.roles;
  if (id === 'jo2') return 0;
  if (id === 'jo4') return G.mv.role === 'off' ? 0 : 1;
  if (id === 'no2' || id === 'no3') return r.indexOf('Manoeuvring');
  if (id === 'no4') return r.indexOf('Advancing');
  return -1;
}
const nResWord = () => (NRESK[g().nm] === 'half' ? 'outflanking' : 'in reserve');
function nResWhy() {
  const s = nResSide();
  if (s < 0) return '';
  const L = g().ops[s].filter(o => !o.inc),
    n = L.filter(o => o.res).length,
    k = NRESK[g().nm];
  if (k === 'half' && n !== Math.floor(L.length / 2) && n !== Math.ceil(L.length / 2))
    return `Select the half of ${pname(s)}'s operatives that outflanks: ${n} of ${Math.floor(L.length / 2)} selected.`;
  if (k === 'all' && n < L.length) return `${pname(s)} cannot set up any operatives in the killzone: all must be in reserve.`;
  return '';
}
function nResBox() {
  const s = nResSide();
  if (s < 0) return '';
  const G = g(),
    L = G.ops[s],
    w = nResWord(),
    k = NRESK[G.nm],
    n = L.filter(o => o.res).length;
  return `<div class="box" style="border-color:${col(s)}"><h3>Who is ${w}? <span class="sm mut">${n} of ${L.length}</span></h3><p class="sm">${esc((NMIS[G.nm].rules.find(x => x[0] === 'Reserve') || ['', ''])[1])}</p><p class="sm"><b style="color:${col(s)}">${esc(pname(s))}</b>: ${
    { half: 'tap the half that outflanks', any: 'tap each operative you set up in reserve', all: 'all operatives start in reserve' }[k]
  }.</p><div class="acts wide">${L.map(o => `<button data-a="n:res2" data-s="${s}" data-id="${o.id}" class="${o.res ? 'sel' : ''}" ${k === 'all' && o.res ? 'disabled' : ''}>${esc(o.name)}<i>${o.res ? w + ' ✓' : 'set up'}</i></button>`).join('')}</div></div>`;
}
/* text for an operative in reserve that can be activated now */
function nResNote(o) {
  const G = g(),
    id = G.nm;
  if (!o.res) return '';
  if (NRESK[id] === 'half' && G.tp === 1) return 'Outflanking: if activated in the first Turning Point, it is expended.';
  if (id === 'no4') return 'In reserve: set it up (counts as a Dash) or expend it.';
  return (NRESK[id] === 'half' ? 'Outflanking' : 'In reserve') + ': it is set up when activated.';
}
function nResWhere(o) {
  const G = g(),
    id = G.nm;
  return {
    jo2: `wholly within player territory with its base touching the outflank edge${G.mv.flank ? ' (' + (G.mv.flank === 'l' ? 'left' : 'right') + ' edge)' : ''}`,
    jo4: 'wholly within the Offence drop zone',
    no2: 'wholly within Manoeuvring player territory with its base touching a neutral killzone edge',
    no3: `wholly within Manoeuvring player territory with its base touching ${o.nem ? 'the Manoeuvring player killzone edge' : 'a killzone edge'}`,
    no4: 'wholly within Advancing player territory with its base touching a killzone edge',
  }[id];
}
/* called right after an operative was activated */
function nResStart() {
  const G = g(),
    a = G.act;
  if (!a || a.s === 2 || !NRESK[G.nm]) return;
  const o = G.ops[a.s].find(x => x.id == a.id);
  if (!o || !o.res) return;
  if (NRESK[G.nm] === 'half' && G.tp === 1) {
    nResExpend(o, 'is outflanking and is expended in the first Turning Point');
    return;
  }
  if (G.nm === 'no4') {
    a.wait = 1;
    return;
  }
  o.res = 0;
  a.bk.res = 1;
  a.setup = 1;
  log(o.name + ' is set up from ' + (NRESK[G.nm] === 'half' ? 'outflanking' : 'reserve'));
}
function nResExpend(o, t) {
  const G = g();
  o.st = 'X';
  if (o.nem) o.na = 2;
  G.act = null;
  log(o.name + ' ' + t);
  nAdvance();
}
/* box at the top of an activation */
function nResAct(a, o) {
  if (a.wait)
    return `<div class="box" style="border-color:var(--tp)"><h3>In reserve: choose one</h3><p class="sm">Set it up with an order of your choice ${nResWhere(o)}. This is treated as performing the Dash action (1AP), then the activation continues as normal. Or expend it.</p><div class="row"><button class="pri" data-a="n:resup">Set up (Dash, 1AP)</button><button data-a="n:resx">Expend</button></div></div>`;
  return a.setup
    ? `<p class="sm"><span class="wtag">Set up now</span> With an order of your choice, ${nResWhere(o)}. Then continue the activation as normal.</p>`
    : '';
}
/* jo2: the player's gambit in TP 2 */
function nFlankHtml() {
  const G = g(),
    V = G.mv;
  if (G.nm !== 'jo2' || G.tp !== 2) return '';
  const mine = !gbG().end && gbG().t === 0;
  return `<div class="box" style="border-color:${col(0)}"><h3>Your STRATEGIC GAMBIT: Outflank</h3><p class="sm">${esc(NMIS.jo2.rules.find(x => x[0] === 'Outflank')[1])}</p><div class="seg">${[
    ['l', 'Left edge'],
    ['r', 'Right edge'],
  ]
    .map(([k, n]) => `<button data-a="n:flank" data-v="${k}" class="${V.flank === k ? 'on' : ''}" ${V.flank || mine ? '' : 'disabled'}>${n}</button>`)
    .join('')}</div><p class="hint">${
    V.flank
      ? `Outflank edge: ${V.flank === 'l' ? 'left' : 'right'}. Objective ${V.rm + 1} is removed from the map. Tap the edge again to take it back.`
      : mine
        ? 'Left and right as seen from your killzone edge. The nearest marker in your territory is removed automatically.'
        : 'Possible when it is your turn to use a gambit.'
  }</p></div>`;
}
function nFlank(v) {
  const V = g().mv;
  if (V.flank) {
    const same = V.flank === v;
    V.flank = '';
    V.rm = null;
    log('Outflank taken back');
    gbBack(0);
    if (same) return;
  }
  const L = curLay(),
    x0 = v === 'l' ? 0 : 30;
  const m = (L.mk || []).map((q, i) => [Math.abs(q.x - x0), i, q.y]).filter(q => q[2] < 11);
  m.sort((a, b) => a[0] - b[0]);
  V.flank = v;
  V.rm = m.length ? m[0][1] : null;
  log('Outflank: ' + (v === 'l' ? 'left' : 'right') + ' neutral killzone edge' + (V.rm != null ? ', objective marker ' + (V.rm + 1) + ' removed' : ''));
  gbUsed(0);
}
/* ---------- mission actions ---------- */
/* mission action [name, AP, text] this operative can perform in this mission, null = none (the button is not shown) */
function nMisAct(s, o) {
  const G = g(),
    M = NMIS[G.nm];
  if (!M.act || s > 1 || (s === 1 && njo()) || o.nem || o.beh) return null;
  if (G.nm === 'no4' && G.mv.roles[s] !== 'Advancing') return null;
  return M.act[0];
}
const nMkN = () => (curLay().mk || []).length || 3;
function nMisWhy(a) {
  const G = g(),
    V = G.mv,
    id = G.nm;
  if (a.acts.some(x => x[0] === 'mis')) return '';
  if (G.tp === 1) return 'not during the first Turning Point';
  if (a.cr === 1) return 'an enemy operative is within control range';
  if (id === 'jo3' && V.extr) return 'already performed during the battle';
  if (id === 'jo1' && V.sabTP >= nMkN()) return 'all markers already sabotaged this Turning Point';
  if (id === 'amb2' && V.siph[0] + V.siph[1] >= nMkN()) return 'all markers already siphoned this Turning Point';
  if (id === 'amb1' && V.elim >= V.objN) return 'no objective marker left';
  if (id === 'no4' && !V.left) return 'no objective marker left';
  return '';
}
/* the result of a mission action is entered at once; a.mb = state before, for taking the action back */
function nMisDo() {
  const G = g(),
    a = G.act,
    id = G.nm,
    V = G.mv,
    s = a.s;
  a.mb = JSON.stringify({
    mv: V,
    nvp: G.nvp,
    mks: G.mks || null,
    intr: G.dk.intr || null,
    o3: G.ops[2].map(o => [o.id, o.res, o.st, o.order]),
  });
  if (id === 'jo1') nSab();
  else if (id === 'jo3') nExtr();
  else if (id === 'amb1') nElim();
  else if (id === 'amb2') nSiph(s);
  else if (id === 'no4') {
    const r = Array.from({ length: a.dem || 1 }, d6),
      hit = r.some(x => x >= 3);
    a.demR = r;
    if (hit) V.left = Math.max(0, V.left - 1);
    log('Demolish: D6 ' + r.join(', ') + (hit ? ', objective marker removed' : ', no effect'));
  }
}
function nMisUndo() {
  const G = g(),
    a = G.act;
  if (!a.mb) return;
  const b = JSON.parse(a.mb);
  G.mv = b.mv;
  G.nvp = b.nvp;
  G.mks = b.mks || {};
  if (b.intr) G.dk.intr = b.intr;
  b.o3.forEach(([i, res, st, ord]) => {
    const o = G.ops[2].find(x => x.id == i);
    if (o) Object.assign(o, { res, st, order: ord });
  });
  ['mb', 'demR', 'sec'].forEach(k => delete a[k]);
  log('Mission action taken back');
}
/* selection before (Demolish) or after (Secure) the action, and its result */
function nMisHtml(a, o) {
  const G = g(),
    m = nMisAct(a.s, o),
    did = a.acts.some(x => x[0] === 'mis');
  if (!m) return '';
  let h = `<p class="hint">Mission action: <b>${esc(m[0])}</b> (${m[1]})${ib('nm|' + G.nm, m[0] + ' reveal')} ${esc(m[2])}</p>`;
  if (G.nm === 'no4' && !did && !nMisWhy(a))
    h += `<div class="row"><span class="sm">Demolish: spend</span><div class="seg">${[1, 2, 3].map(n => `<button data-a="n:dem" data-v="${n}" class="${(a.dem || 1) === n ? 'on' : ''}">${n}AP</button>`).join('')}</div></div>`;
  if (did && a.demR) h += `<p class="sm">Demolish rolled <b>${a.demR.join(', ')}</b>: ${a.demR.some(x => x >= 3) ? 'one objective marker is removed.' : 'no 3+, nothing happens.'}</p>`;
  if (did && m[0] === 'Secure')
    h += `<div class="box"><h3>Which objective marker is secured?</h3><div class="seg">${(curLay().mk || []).map((x, i) => `<button data-a="n:sec" data-i="${i}" class="${a.sec === i ? 'on' : ''}">Objective ${i + 1}</button>`).join('')}</div><p class="hint">The map shows it in ${esc(pname(a.s))}'s colour, and it counts for the VP at the end of the Turning Point.</p></div>`;
  if (did && G.mv.intr && G.dk.intr) h += `<p class="sm">Intruder card <b>${G.mv.intr.c}</b>: ${esc(G.mv.intr.t)}</p>`;
  if (did && G.nm === 'jo3') h += `<p class="sm">Escape edge: <b>${esc(G.mv.edge)}</b></p>`;
  return h;
}
function nSecure(i) {
  const G = g(),
    a = G.act,
    b = JSON.parse(a.mb).mks || {};
  if (a.sec != null) {
    if (b[a.sec]) G.mks[a.sec] = b[a.sec];
    else delete G.mks[a.sec];
  }
  if (a.sec === i) {
    delete a.sec;
    return;
  }
  a.sec = i;
  G.mks = G.mks || {};
  G.mks[i] = { o: a.s, st: 'sec' };
  log(pname(a.s) + ' secures objective marker ' + (i + 1));
}
const nSecN = s => Object.values(g().mks || {}).filter(m => m && m.st === 'sec' && m.o === s).length;
function nSab() {
  const G = g(),
    V = G.mv;
  G.nvp[0][G.tp - 1]++;
  V.sabTP++;
  log('Sabotage Nexus (' + V.sabTP + '. this TP)');
  if (V.sabTP === 3) {
    V.sabPts++;
    log('Third sabotage this TP: +1 Sabotage point');
  }
}
function nExtr() {
  const V = g().mv,
    E = ['left neutral killzone edge', 'NPO killzone edge', 'right neutral killzone edge'];
  V.edge = E[Math.floor(Math.random() * 3)];
  V.extr = true;
  log('Coordinate Extraction: the escape edge is the ' + V.edge);
}
function nElim() {
  const G = g();
  G.mv.elim++;
  G.nvp[0][G.tp - 1]++;
  log('Eliminate Assets: objective marker removed');
  nIntr('act', 1);
}
function nSiph(s) {
  const G = g(),
    vp = G.mv.siph[s] < 2;
  G.mv.siph[s]++;
  if (vp) G.nvp[s][G.tp - 1]++;
  log(pname(s) + ': Siphon Power' + (vp ? ' (+1VP)' : ' (no VP, already 2VP this TP)'));
  nIntr('act', 1);
}
/* ---------- which actions are shown ---------- */
/* an NPO only performs the actions of its behaviour */
const behKeys = k => behOf(k).acts.map(x => Object.keys(ACTN).find(y => x.startsWith(ACTN[y])));
function actShown(a, o, k) {
  const player = a.ctrl != null || (o.nem && o.nem.player);
  if (o.beh && !player) return behKeys(o.beh).includes(k);
  if (!nNemG()) return k !== 'mis' || !cpve() || (jmOn() && a.s === 0);
  if (k === 'mis') return !!nMisAct(a.s, o);
  return !(o.fix === 'archivist' && g().nm === 'arc2' && /^(pick|place)$/.test(k));
}
const actName = (a, o, k, n) => (k !== 'mis' ? n : nNemG() && nMisAct(a.s, o) ? nMisAct(a.s, o)[0] : jmOn() ? 'Sabotage' : n);
/* ---------- dice ---------- */
/* Ambush Advantage (Joint Ops 03): NPO set up this Turning Point */
const nAmb = (s, o) => nNemG() && g().nm === 'jo3' && s === 1 && !!o && o.setTP === g().tp;
/* only while it shoots or performs the Fight action, not when retaliating */
const nAmbDice = side => !side && nAmb(D().as, dOp(0));
const nemHas = (o, t) => !!(o && o.nem && (o.nem.tr || []).includes(t));
const nXeno = () => D().mode === 'shoot' && (dOp(1) || {}).fix === 'archivist';
function nXdef() {
  const o = dOp(1);
  return D().mode === 'shoot' && o && o.nem && (!isInj(o) || o.fix === 'archivist') ? 1 : 0;
}
const nArm = () => D().mode === 'shoot' && nemHas(dOp(1), 'armoured') && +D().aw.nd <= 3;
/* damage reduced by a D6 per attack dice: [name, from this damage, on this roll] */
const drRule = side => (dOptE(side).dr ? ['Disgustingly Resilient', 3, drSick(side) ? 1 : 4] : nemHas(dOp(side), 'tough') ? ['Tough', 4, 5] : null);
/* Sickening Resilience: 1 damage less without a roll, until the end of this activation */
const drSick = side => {
  const o = dOp(side);
  return !!o && ((g() && g().act && g().act.sick) || []).some(k => k.id == o.id && k.s === (side ? D().ds : D().as));
};
/* Sickening Emissions (Ambull 02) */
const nSick = side => nNemG() && g().nm === 'amb2' && (side ? D().ds : D().as) < 2 && !!D().cond[side ? 'sickD' : 'sickA'];
function nDiceHtml() {
  if (!nNemG()) return '';
  const d = D(),
    c = d.cond,
    a = dOp(0),
    t = dOp(1),
    L = [];
  if (nAmbDice(0)) L.push(['Ambush Advantage', a.name + ' was set up this Turning Point: Accurate 1']);
  if (nXdef()) L.push(['Extra Defence', '1 additional defence dice for ' + t.name]);
  if (nArm()) L.push(['Armoured', 'Normal Dmg 3 or less: Save improved by 1']);
  if (nXeno()) L.push(['Xenotech Shielding', 'Piercing is ignored, Dmg of 4 or more inflicts 1 less']);
  if (drRule(1) && drRule(1)[0] === 'Tough') L.push(['Tough', 'D6 per attack dice with 4+ damage: on a 5+, 1 less']);
  const k = (key, s, n) =>
    s < 2
      ? `<label class="ckl"><input type="checkbox" data-df="cond.${key}" ${c[key] ? 'checked' : ''}> ${n} has an objective marker within its control range: no re-rolls</label>`
      : '';
  const sick = g().nm === 'amb2' ? k('sickA', d.as, 'Attacker') + k('sickD', d.ds, d.mode === 'shoot' ? 'Target' : 'Defender') : '';
  if (!L.length && !sick) return '';
  return `<div class="pbox" style="--c:var(--tp)"><h3>Mission and Nemesis rules</h3>${L.length ? effList(L) : ''}${sick ? `<p class="sm" style="margin:4px 0"><b>Sickening Emissions</b></p><div class="row">${sick}</div>` : ''}</div>`;
}

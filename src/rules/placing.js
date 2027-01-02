/* rules/placing: What stands on the map besides the terrain: equipment, markers of ploys, gambits and mission actions. What exists when, the official
   conditions, heights of the terrain, places for ladders, a suggested place. Asking and placing: ui/placing, map/killzone3d */
/* Fields of a thing, also for the team markers TMKT in rules/tokens (new marker = new entry, see EXTENDING.md):
   k key, n name, sh short name for the map, t what it does, sym symbol (TSYM) or two letters, col its colour, info key of the full rule
   b     [width, depth, height] of a terrain feature in inches; without it the thing is a round marker with the radius R (20 mm),
         or with oval: 1 and d: [length, width] an oval one, h0 = its height
   wall  stands upright against a wall;  r = distance its rule uses, drawn as a circle;  tp = removed in the next Ready step
   rg    [inches, text]: distance of its rule, only shown while it is being placed or selected (plRg; rg: 0 = a marker without any distance)
   pick  can be picked up: 1 by the operatives of its player, 2 by all;  lost = picking it up destroys it;  by = operative that carries it from the start
   c     conditions of its place, words of PLCT with their distance in inches;  no = keys that do not count for them;  h = condition that is not on the map
   set   placed before the battle;  x2 = operative whose kill team sets up a second one (Well Stocked);  brk = opens thin walls close to it (plBreach) */
const PLR = 0.4,
  PLM = 0.79;
/* Sizes of the plastic pieces, no official numbers exist. Herbert's list (25 Dec 2026), the same within 1-4 mm in the listing of a maker of copies
   (crossfiregames.co): ladder 20 x 95 x 4 mm, razor wire 72 x 10 x 36, heavy barricade 40 wide x 45 high, portable barricade 20 wide x 44 high x 16 with its feet.
   Herbert's list only: light barricade 50 x 10 x 25 high, ammo cache 25 x 13, mines 30 x 13, smoke 36 x 18.
   Estimated from the photos: depth of the heavy barricade 13 mm, heights of ammo cache and mines; Comms Device = a 20 mm marker */
const PLEQ = {
  ammo: { n: 'Ammo Cache', sym: 'crate', oval: 1, d: [0.98, 0.51], h0: 0.4, col: '#c9a15a', x2: 'rtsm', c: 'own', rg: [1, 'Control range: an operative this close can use the Ammo Cache'] },
  comms: { n: 'Comms Device', sh: 'Comms', sym: 'radio', col: '#6fc3b0', c: 'own', rg: [1, 'Control range: an operative this close can control the Comms Device'] },
  mines: { n: 'Mines', sym: 'mine', oval: 1, d: [1.18, 0.51], h0: 0.16, col: '#e08a3c', c: 'own gap2 door2', rg: [1, 'Control range: the first operative this close sets the Mines off'], on: s => mineOn(s) },
  razor: { n: 'Razor Wire', sh: 'Wire', sym: 'wire', b: [2.83, 0.4, 1.42], c: 'own floor eq2 door2', rg: [1, 'Crossing the wire this close to it counts as 1" more'] },
  lbar: { n: 'Light Barricade', sh: 'Light bar.', x: 2, sym: 'wall', b: [1.97, 0.4, 0.98], c: 'own floor eq2 door2' },
  hbar: { n: 'Heavy Barricade', sh: 'Heavy bar.', sym: 'bricks', b: [1.57, 0.5, 1.77], c: 'dz4 floor eq2 door2' },
  pbar: { n: 'Portable Barricade', sh: 'Portable', sym: 'cart', b: [0.79, 0.63, 1.73], c: 'own floor eq2 door2', mv: 'floor eq2 door2' },
  ladder: { n: 'Ladder', x: 2, sym: 'ladder', b: [0.79, 0.16, 3.74], wall: 1, c: 'own eq2 door1', rg: [1, 'Control range: an operative has to be this close to use the ladder'] },
};
/* what mission actions (key = action), gambits (gam:) and incapacitated enemies (inc:) of the ops leave behind; x = how many */
const PLOV = {
  Sabotage: { n: 'Sabotage Marker', sh: 'Sabotage', sym: 'flame', c: 'foe', h: 'within control range of the operative and within 1" of Heavy terrain, not the terrain feature of your other one' },
  'Place Device': { n: 'Device Marker', sh: 'Device', sym: 'radio', pick: 2, lost: 1, h: 'within control range of the operative' },
  'Scan Enemies': { n: 'Scanner', sym: 'voice', r: 4, c: 'same6', h: 'within control range of the operative' },
  'Plant Banner': { n: 'Banner', sym: 'flag', pick: 2, c: 'foe side5', h: 'within control range of the operative' },
  'Extract Key': { n: 'Key Marker', sh: 'Key', sym: 'key', pick: 1, by: 1 },
  'Intercept Enemy Plans': { n: 'Plan Marker', sh: 'Plans', sym: 'file', by: 1 },
  Retrieve: { n: 'Retrieval Marker', sh: 'Retrieval', sym: 'file', pick: 1, by: 1 },
  'Plant Beacon': { n: 'Beacon', sym: 'voice', c: 'dzgap4 same6', h: 'within control range of the operative, no part underneath Vantage terrain' },
  Wiretap: { n: 'Wiretap Marker', sh: 'Wiretap', sym: 'radio', r: 2, h: 'within control range of the operative' },
  'Recover Items': { n: 'Item Marker', sh: 'Item', x: 3, sym: 'file', pick: 1, c: ['line gap2', 'terr2 gap2', 'terrgap6 gap2'], h: 'the opponent places markers 1 and 2, you place marker 3' },
  'gam:Flare Signal': { n: 'Flare Site', sh: 'Flare', x: 2, sym: 'star', c: 'foe mid2 side2 same3' },
  'gam:Blood Rites': { n: 'Ceremony Marker', sh: 'Ceremony', x: 3, sym: 'star', r: 3, c: 'same4' },
  'gam:Ritual': { n: 'Ritual Site', sh: 'Ritual', sym: 'star', c: 'foe side5' },
  'inc:Trophies': { n: 'Trophy Marker', sh: 'Trophy', sym: 'skull', h: 'within control range of the incapacitated operative' },
  'inc:Confirm Kill': { n: 'Confirm Kill Marker', sh: 'Confirm Kill', sym: 'skull', h: 'within control range of the incapacitated operative' },
  'inc:Steal Intelligence': { n: 'Intelligence Marker', sh: 'Intel', sym: 'file', pick: 1, h: 'within control range of the incapacitated operative' },
};
/* actions and incapacitations that concern one of several markers: l = the markers in question, st = its state afterwards ('' = it is removed) */
const PLWH = {
  Flare: { w: 'gam:Flare Signal', t: 'Which flare site is fired?', st: 'fired', not: ['fired'] },
  'Claim Trophy': { w: 'inc:Trophies', t: 'Which trophy marker is claimed?', st: '' },
  'inc:Blood Rites': { w: 'gam:Blood Rites', t: 'Which ceremony marker becomes blooded? It has to be within 3" of the incapacitated operative.', st: 'blooded', not: ['blooded', 'anointed'] },
  'Blood Ritual': { w: 'gam:Blood Rites', t: 'Which blooded ceremony marker becomes anointed?', st: 'anointed', only: 'blooded' },
};
const PLCOL = '#e3c27a';
/* ---------- which things exist now ---------- */
const plMap = () => !!effLay() && !curLay().empty;
/* equipment is set up in the step Set up, it exists from then on */
const plSetOn = () => !/^pre-(setup|select)$/.test(g().step);
const plEvKey = e => (e.k === 'gam' || e.k === 'inc' ? e.k + ':' + e.n : e.k);
/* one entry of a table that brings x things */
const plMany = (D, k, x) => {
  const n = D.x || 1;
  return Array.from({ length: n }, (_, i) => Object.assign({ col: PLCOL }, D, Array.isArray(D.c) ? { c: D.c[i] } : {}, { k: k + (n > 1 ? i + 1 : ''), n: D.n + (n > 1 ? ' ' + (i + 1) : ''), sh: (D.sh || D.n) + (n > 1 ? ' ' + (i + 1) : '') }, x));
};
/* how many of an equipment that is placed: number, and uses of one that is used later */
const eqTwo = (s, k) => ((PLEQ[k] || {}).x2 && isT(s, 'ratlings') && ((g() || {}).ops || [])[s] && g().ops[s].some(o => o.tpl === PLEQ[k].x2) ? 1 : 0);
const eqMax = (s, k) => eqUses(k, S.cfg.p[s].equip || {}) + eqTwo(s, k);
function plEq(s) {
  if ((s && pve()) || (g().step === 'pre-deploy' && (hookS('reveal') || opRecDue() != null))) return [];
  const q = (g().eq || [])[s] || {};
  return Object.keys(PLEQ)
    .filter(k => k in q && (!PLEQ[k].on || PLEQ[k].on(s)))
    .flatMap(k => plMany(eqTwo(s, k) ? { ...PLEQ[k], x: 2 } : PLEQ[k], k, { set: 1, eq: k, info: 'eq|' + k }));
}
function plOps(s) {
  const G = g(),
    out = [];
  if (!opOn()) return out;
  const scan = opScan(s, G.tp).map(e => e.e),
    n = {};
  (G.ov || []).forEach(e => {
    const K = plEvKey(e),
      D = e.s === s && PLOV[K];
    if (!D || (e.k === 'inc' && !e.v)) return;
    if (K === 'Scan Enemies' && !scan.includes(e.e)) return;
    if (K === 'Sabotage' && S.cfg.crit === K) return; // Crit Op of 2024: no marker
    if (K === 'Wiretap' && e.tp !== G.tp) return;
    if (K === 'inc:Confirm Kill' && !opCfk(s, opEnd(G.tp) ? G.tp + 1 : G.tp).includes(e)) return;
    if (K === 'Intercept Enemy Plans' && (e.tp !== G.tp || opEnd(e.tp))) return;
    plMany(D, 'ov' + e.e, { ev: K, info: opKey(e.k === 'gam' || e.k === 'inc' ? e.n : opOfAct(e.k, s)), by: D.by ? e.id : null }).forEach(M => {
      n[K] = (n[K] || 0) + 1;
      M.i = n[K];
      out.push(M);
    });
  });
  /* several of one kind are numbered */
  out.forEach(M => {
    if (n[M.ev] < 2) return;
    M.n = PLOV[M.ev].n + ' ' + M.i;
    M.sh = (PLOV[M.ev].sh || PLOV[M.ev].n) + ' ' + M.i;
  });
  return out.filter(M => plState(s, M) !== '');
}
/* name of the op an action belongs to */
const opOfAct = (k, s) => (((opCrit() || {}).act || []).some(d => d.k === k) ? S.cfg.crit : tacName(s));
/* own markers without a rule behind them (ops that are not stored, own teams) */
const plFreeM = k => ({ k, n: 'Marker ' + k.slice(4), sym: 'dot', col: PLCOL, pick: 2, free: 1 });
const plFree = s => ((g() && g().tmk) || []).filter(m => m.s === s && /^free/.test(m.k)).map(m => plFreeM(m.k));
/* all things of a player; s = -1: objective markers that are not where the map shows them, or that the players may move */
function tmkDefs(s) {
  if (!g()) return [];
  if (s < 0) return plObj();
  if (!S.cfg.p[s]) return [];
  return plTeam(s).concat(plSetOn() ? plEq(s) : [], smkMarks(s), plOps(s), plFree(s));
}
const plDef = (s, k, bs) => (k.startsWith(POSK) ? posDef(s, k, bs) : tmkDefs(s).find(M => M.k === k) || (/^free\d+$/.test(k) && s >= 0 ? plFreeM(k) : undefined));
const PLS = [0, 1, -1];
const plName = (s, M) => (s < 0 ? M.n : `${M.n} (${pname(s)})`);
/* ---------- state: G.tmk = [{k, s, x, y, z height, r turned by degrees, c operative that carries it, no = it stays off the map, mv = has to be moved now, gone}] ---------- */
const tmkGet = (s, k) => (k.startsWith(POSK) ? posGet(s, k) : ((g() && g().tmk) || []).find(m => m.s === s && m.k === k));
/* entry of a thing; one that is carried from the start needs none */
const plEnt = (s, M) => tmkGet(s, M.k) || (M.by ? { k: M.k, s, c: M.by } : null);
/* the operative carrying it: only while it is in play and carries a marker, otherwise the thing has to be placed */
function plCarrier(m) {
  if (!m || m.c == null) return null;
  const o = g().ops.flat().find(x => x.id == m.c);
  return o && !o.inc && (o.tok || {}).carry ? o : null;
}
const plStands = m => !!m && m.x != null && m.c == null && !m.gone;
/* everything standing on the map: [{m: entry, M: thing}] */
function tmkOn() {
  const l = ((g() && g().tmk) || []).filter(plStands);
  if (!l.length) return [];
  const D = {};
  return l.map(m => ({ m, M: (D[m.s] = D[m.s] || tmkDefs(m.s)).find(x => x.k === m.k) })).filter(x => x.M);
}
/* Breach marker: the walls of the closest terrain feature that are at most 1" thick and within 1" of the marker (Accessible while an operative is within 1" of it).
   [[from, to, height of the ground, height up to which it is drawn]], from and to = points on the board in the middle of the wall. Lines of sight stay as they are */
function plBreach(m) {
  const z = m.z || 0,
    L = (curLay().p || [])
      .filter(q => !q.h && VPC[q.id])
      .flatMap(q =>
        VPC[q.id].parts
          .filter(p => p.k === 'w' && p.a[1] - p.a[0] <= 1)
          .map(p => {
            const [u, v] = vpBack(q, m.x, m.y),
              X = p.ax === 'x',
              us = p.o.map(e => e[0]),
              zs = p.o.map(e => e[1] + (q.z || 0)),
              [c, a] = X ? [u, v] : [v, u],
              off = Math.max(0, p.a[0] - a, a - p.a[1]) - PLR,
              lo = Math.min(...us),
              hi = Math.max(...us),
              gap = Math.max(0, Math.hypot(Math.max(0, off), Math.max(0, lo - c, c - hi) - (off > 0 ? 0 : PLR))),
              half = Math.sqrt(Math.max(0, (1 + PLR) ** 2 - (off + PLR) ** 2)),
              am = (p.a[0] + p.a[1]) / 2,
              at = e => (X ? vpAt(q, e, am) : vpAt(q, am, e)),
              z0 = Math.max(z, Math.min(...zs));
            return { q, gap, l: [at(Math.max(lo, c - half)), at(Math.min(hi, c + half)), z0, Math.min(Math.max(...zs), z0 + 2)], ok: gap <= 1 && Math.min(hi, c + half) - Math.max(lo, c - half) > 0.1 && Math.max(...zs) > z + 0.3 && Math.min(...zs) < z + 1 };
          }),
      )
      .filter(x => x.ok)
      .sort((a, b) => a.gap - b.gap);
  return L.filter(x => x.q === L[0].q).map(x => x.l);
}
/* a team marker without set, eq or ploy: the app does not know when it is created, so it is only offered in the Killzone tab */
/* the distance its rule uses: [inches, text]. A marker without one of its own has the control range; rg: 0 = it has none */
const plRg = M => (M.r ? [M.r, 'distance of its rule'] : M.rg || (M.b || M.op || M.rg === 0 ? null : [1, M.obj != null ? 'Control range: operatives this close contest it' : 'Control range: an operative this close can use, control or pick it up']));
const plRgHtml = M => (r => (r ? `<p class="sm plrg"><i></i>${r[0]}": ${esc(r[1])}</p>` : ''))(plRg(M));
const plQuiet = (s, M) => !M.eq && !M.ploy && !M.ask && (TMKT[teamOf(s)] || []).some(x => x.k === M.k);
/* additional equipment from the Scouting step (Approved Ops 2024), it is set up in that step */
const plXeq = (s, M) => [M.eq, 'f:' + M.eq].includes(((g().xeq || [])[s] || '').split('+')[0]);
/* what has to be placed or moved now: [{s, M}] */
function plDue() {
  const G = g();
  if (!G || G.plOff || G.over || !plMap()) return [];
  return PLS.flatMap(s =>
    tmkDefs(s)
      .filter(M => {
        const m = plEnt(s, M);
        if (m && (m.no || m.gone)) return false;
        if (m && m.mv) return true;
        if (m && m.c != null) return !plCarrier(m);
        if (m && m.x != null) return false;
        return M.set ? s >= 0 && (G.step === 'pre-deploy' || (G.step === 'pre-scout' && plXeq(s, M))) : !plQuiet(s, M);
      })
      .map(M => ({ s, M })),
  );
}
/* one entry is replaced: no other fields survive. Operatives keep it themselves (rules/positions) */
function plSet(s, k, x, bs) {
  const G = g();
  if (k.startsWith(POSK)) return posSet(s, k, x, bs);
  G.tmk = (G.tmk || []).filter(m => !(m.s === s && m.k === k));
  if (x) G.tmk.push(Object.assign({ k, s }, x));
}
const plR2 = v => Math.round(v * 100) / 100;
/* bs = size of the base that was chosen for an operative */
function tmkPut(s, k, x, y, z, r, bs) {
  const M = plDef(s, k),
    old = tmkGet(s, k);
  if (!M) return;
  push();
  const e = { x: plR2(x), y: plR2(y) };
  if (z) e.z = plR2(z);
  if (r) e.r = Math.round(r) % 360;
  plSet(s, k, e, bs);
  if (!M.op) log(plName(s, M) + (old && old.x != null ? ' moved' : ' placed'));
}
/* off the map; it can be placed again in the Killzone tab. Own markers and moved objective markers lose their entry */
function tmkDel(s, k) {
  const M = plDef(s, k),
    m = tmkGet(s, k);
  if (!m) return;
  push();
  plSet(s, k, M && (M.free || M.op || s < 0) ? null : { no: 1 });
  if (!M || !M.op) log((M ? plName(s, M) : 'Marker') + ' taken off the map');
}
/* it is not asked for again: it stays off the map, or where it is if it should have been moved */
function plSkip(s, k) {
  const m = tmkGet(s, k);
  if (k.startsWith(POSK)) return tmkDel(s, k);
  if (m && m.x != null && !m.mv) return tmkDel(s, k);
  push();
  if (m && m.mv) delete m.mv;
  else plSet(s, k, { no: 1 });
}
/* the operative picks it up (called by an action that has already saved the state) */
function plTake(v, o) {
  const [s, k] = v.split('|'),
    M = plDef(+s, k);
  plSet(+s, k, M && M.lost ? { gone: 1 } : { c: o.id });
  if (M && M.lost) tokCarry(sideOf(o), o, 0);
}
const sideOf = o => g().ops.findIndex(l => l.includes(o));
/* what operatives of player s can pick up: [{v: 's|k', n}] */
const plPick = s =>
  tmkOn()
    .filter(({ m, M }) => M.pick === 2 || (M.pick && m.s === s))
    .filter(({ M }) => M.ev !== 'Recover Items' || g().tp > 1)
    .map(({ m, M }) => ({ v: m.s + '|' + m.k, n: plName(m.s, M) }))
    .concat(plMkPick() ? mkNow().filter(m => !m.off).map(m => ({ v: '-1|obj' + m.i, n: opMkName(m.i) })) : []);
/* an action of the active operative changes a thing: the old entry stands in field 10 of the action, so that it can be taken back.
   Its new entry: {c} carried, {c: 0} has to be placed, {mv: 1} has to be moved */
function plAct(x, s, k, f) {
  const m = tmkGet(s, k);
  (x[10] = x[10] || []).push([s, k, m ? { ...m } : null]);
  f(m);
}
const plBack = x => (x[10] || []).forEach(([s, k, m]) => plSet(s, k, m));
/* Pick Up Marker: the only marker in question, or the question which one (G.act.pq) */
function plPickUp(a, o) {
  const l = plMap() && !g().plOff ? plPick(a.s) : [];
  a.pq = l.length > 1 ? 'pick' : 0;
  if (l.length === 1) plPicked(a, o, l[0].v);
}
function plPicked(a, o, v) {
  const [s, k] = v.split('|');
  plAct(a.acts[a.acts.length - 1], +s, k, () => plTake(v, o));
}
/* Place Marker: one of two it carries (Archivist's Bargain), the other one stays with it */
function plPutDown(a, o) {
  const l = plHeld(o);
  a.pq = l.length > 1 ? 'place' : 0;
  if (l.length > 1) tokCarry(a.s, o, 1);
  else if (l.length) plDrop(a, l[0].s + '|' + l[0].k);
}
function plDrop(a, v) {
  const [s, k] = v.split('|');
  plAct(a.acts[a.acts.length - 1], +s, k, m => plSet(+s, k, Object.assign({}, m, { c: 0 })));
}
/* what this operative carries, as far as it was placed on the map: [{s, k, M}] */
const plHeld = o => PLS.flatMap(s => tmkDefs(s).filter(M => (plCarrier(plEnt(s, M)) || {}).id === o.id).map(M => ({ s, k: M.k, M })));
/* ---------- one of several markers: e.w = 's|k' of the marker the event is about ---------- */
function plState(s, M) {
  const e = (g().ov || []).filter(x => x.w === s + '|' + M.k).pop();
  return e ? PLWH[plEvKey(e)].st : null;
}
/* the open questions: [{e: event, or 'pick' / 'place' for an action, s, t, o: [['s|k', name]], no: other answer}] */
function plWhich() {
  const G = g(),
    a = G && G.act,
    o = a && a.pq && G.ops[a.s].find(x => x.id == a.id);
  if (!G || G.plOff || !plMap()) return [];
  if (o)
    return [
      a.pq === 'pick'
        ? { e: 'pick', s: a.s, t: `Which marker does ${o.name} pick up?`, o: plPick(a.s).map(x => [x.v, x.n]), no: 'Another one' }
        : { e: 'place', s: a.s, t: `Which marker does ${o.name} place?`, o: plHeld(o).map(x => [x.s + '|' + x.k, x.M.n]) },
    ];
  if (plGone().length < plGoneN()) {
    const l = mkNow().filter(m => !m.off);
    return l.length ? [{ e: 'gone', s: -1, t: 'Which objective marker is removed?', o: l.map(m => ['-1|obj' + m.i, opMkName(m.i)]) }] : [];
  }
  if (!opOn()) return [];
  return (G.ov || [])
    .filter(e => PLWH[plEvKey(e)] && !e.w && (e.k !== 'inc' || e.v))
    .map(e => ({ e: e.e, s: e.s, t: PLWH[plEvKey(e)].t, o: plWhichOf(e) }))
    .filter(q => q.o.length);
}
function plWhichOf(e) {
  const W = PLWH[plEvKey(e)];
  return tmkOn()
    .filter(({ m, M }) => m.s === e.s && M.ev === W.w)
    .filter(({ m, M }) => {
      const st = plState(m.s, M);
      return W.only ? st === W.only : !(W.not || []).includes(st);
    })
    .map(({ m, M }) => [m.s + '|' + m.k, M.n]);
}
/* the answer; '-' = none of them */
function plWhichSet(e, v) {
  const a = g().act;
  if (e === 'gone') plSet(-1, v === '-' ? 'x' + uid() : v.split('|')[1], { gone: 1 });
  else if (e === 'pick' || e === 'place') {
    const o = a && g().ops[a.s].find(x => x.id == a.id);
    if (!o) return;
    a.pq = 0;
    if (v === '-') return;
    if (e === 'pick') plPicked(a, o, v);
    else plDrop(a, v);
  } else (g().ov.find(x => String(x.e) === e) || {}).w = v;
}
/* only one marker is possible: no question */
function plAuto(e) {
  if (!PLWH[plEvKey(e)] || (e.k === 'inc' && !e.v) || !plMap()) return;
  const l = plWhichOf(e);
  if (l.length === 1 && !g().plOff) e.w = l[0][0];
}
/* ---------- objective markers ---------- */
/* Objective markers stand where the map shows them, nobody is asked to place them. In these Nemesis missions the rules let the players set them up
   (the map is only an example): there a marker can be moved after a tap on it.
   c(i, w) = conditions of marker i; w = its owner on the map, 2 = centre, null = the map does not tell */
const PLMK = {
  no1: (i, w) => (w === 2 ? 'line edge6' : 'own dzgap3 edge3 same3'),
  no3: () => 'cross edge3 own',
  no4: i => (i ? 'own dzgap2' : 'dz0') + ' edge2 same4',
};
const plMkSet = () => {
  const G = g();
  return !G ? null : nem() ? PLMK[G.nm] : null;
};
/* missions whose objective markers can be picked up with the normal action (Energy Cells has its own mission action) */
const plMkPick = () => nemOnMap('arc1') || nemOnMap('arc2');
const nemOnMap = id => nem() && !!g() && g().nm === id;
/* missions that take objective markers off the map one by one: how many are gone, and which ones the players have named */
const plGoneN = () => (nemOnMap('amb1') ? g().mv.elim : nemOnMap('no4') ? 3 - g().mv.left : 0);
const plGone = () => ((g() && g().tmk) || []).filter(m => m.s === -1 && m.gone).slice(0, plGoneN());
/* the action was taken back */
function plGoneTrim() {
  const G = g(),
    l = plGone();
  if (G.tmk) G.tmk = G.tmk.filter(m => m.s !== -1 || !m.gone || l.includes(m));
}
/* Strongpoint Assault: two markers, each at the location 1, 2 or 3 of its route; the map shows the locations as numbered circles */
const plRoute = () =>
  [0, 1]
    .map(i => {
      const q = (curLay().ov || []).filter(o => o[0] === 'c' && o[3] === String(g().mv.mk[i]))[i];
      return q && { i, x: q[1], y: q[2], z: 0, off: '', n: 'Marker ' + 'AB'[i] };
    })
    .filter(Boolean);
/* a Borewyrm leaves a marker when it is incapacitated (Ambull mission 2) */
const plWyrm = () =>
  nemOnMap('amb2')
    ? g()
        .ops[2].filter(o => o.fix === 'borewyrm' && o.inc)
        .map((o, i) => ({ k: 'bw' + o.id, n: 'Borewyrm Marker ' + (i + 1), sh: 'Wyrm ' + (i + 1), sym: 'skull', col: '#b9a4e0', pick: 2, h: 'under the centre of its base', info: 'nm|amb2' }))
    : [];
/* owner of an objective marker by the side of the map it stands on: 0, 1, 2 = centre */
function plMkOwn(i) {
  const L = curLay(),
    m = (L.mk || [])[i];
  if (!m) return null;
  const d = L.dz.ax === 'y' ? m.y - (L.bh || 22) / 2 : m.x - (L.bw || 30) / 2,
    lo = plLow();
  return lo == null ? null : Math.abs(d) < 0.6 ? 2 : d < 0 ? lo : 1 - lo;
}
function plObj() {
  const own = plMkSet();
  return (curLay().mk || [])
    .map((m, i) => {
      const w = own ? plMkOwn(i) : null,
        me = nem() && g().nm === 'no4' ? nOrange() : w;
      return { k: 'obj' + i, n: 'Objective ' + (i + 1), sh: 'M' + (i + 1), sym: 'dot', col: '#e9d77a', R: PLM, obj: i, set: own ? 1 : 0, own: me === 0 || me === 1 ? me : null, c: own ? own(i, w) : '', info: own && nem() ? 'nm|' + g().nm : 'kw|mk' };
    })
    .filter(M => M.set || tmkGet(-1, M.k))
    .concat(plWyrm());
}
/* the objective markers as they stand now: [{i, x, y, z, o, off: '' | 'removed' | 'carried' | 'to be placed', c: operative}] */
function mkNow() {
  if (nemOnMap('jo4')) return plRoute();
  const gone = plGone().map(m => m.k);
  return (curLay().mk || []).map((m, i) => {
    const e = tmkGet(-1, 'obj' + i),
      c = plCarrier(e),
      r = { i, n: 'Objective ' + (i + 1), x: m.x, y: m.y, z: 0, o: m.o, off: nMkGone(i) || gone.includes('obj' + i) ? 'removed' : c ? 'carried' : e && e.c != null ? 'to be placed' : e && e.no ? 'not on the map' : '' };
    if (c) r.c = c;
    return e && e.x != null ? Object.assign(r, { x: e.x, y: e.y, z: e.z || 0, moved: 1 }) : r;
  });
}
/* ---------- the terrain: walls, surfaces, doors; worked out once per map ---------- */
let PLG = { key: '' };
const plBB = P => [Math.min(...P.map(p => p[0])), Math.min(...P.map(p => p[1])), Math.max(...P.map(p => p[0])), Math.max(...P.map(p => p[1]))];
const plRect = (x0, y0, x1, y1) => [[x0, y0], [x1, y0], [x1, y1], [x0, y1]];
function plGeo() {
  const L = curLay(),
    key = JSON.stringify([L.p, L.bw, L.bh]);
  if (PLG.key === key) return PLG;
  const W = [],
    F = [],
    D = [];
  L.p
    .filter(q => !q.h && VPC[q.id])
    .forEach(q =>
      vpSolids(q, q.z || 0).forEach(b => {
        const add = (l, P, z0, z1) => l.push({ P, B: plBB(P), z0, z1, id: q.id });
        if (b.m === 'slab' || b.m === 'fire' || b.m === 'rub' || b.m === 'lrub') add(F, b.T, b.m === 'slab' ? b.z1 - 0.1 : b.z0, b.z1);
        else
          (b.T ? [[b.T]] : b.R.map(r => [plRect(r[0], r[1], r[2], r[3]), r[4]])).forEach(([P, m]) => (m === 'gate' ? add(D, P, 0, 2.3) : add(W, P, b.z0, b.z1)));
      }),
    );
  return (PLG = { key, w: L.bw || 30, h: L.bh || 22, W, F, D });
}
/* heights a marker can have at a place: the floor and the surfaces above it, lowest first */
function plLevels(x, y) {
  const F = plGeo().F.filter(f => vpIn(x, y, f.P)),
    z = [0].concat(F.map(f => f.z1)).filter(z => !F.some(f => f.z0 < z + 0.15 && f.z1 > z + 0.02));
  return [...new Set(z.map(plR2))].sort((a, b) => a - b);
}
/* ---------- footprints and distances: a marker or round base is {c: centre, r}, everything else {P: corners}; z0-z1 = its height ---------- */
const plEll = (w, d) => Array.from({ length: 24 }, (_, i) => [w * Math.cos((i * Math.PI) / 12), d * Math.sin((i * Math.PI) / 12)]);
function plFoot(M, p) {
  const z = p.z || 0,
    B = M.b || (M.oval && [...M.d, 0.1]);
  if (!B) return { c: [p.x, p.y], r: M.R || PLR, z0: z, z1: z + 0.1 };
  const a = ((p.r || 0) * Math.PI) / 180,
    c = Math.cos(a),
    s = Math.sin(a),
    [w, d] = [B[0] / 2, B[1] / 2];
  return { P: (M.b ? plRect(-w, -d, w, d) : plEll(w, d)).map(([u, v]) => [p.x + u * c - v * s, p.y + u * s + v * c]), z0: z, z1: z + B[2] };
}
function plSegD(p, a, b) {
  const x = b[0] - a[0],
    y = b[1] - a[1],
    t = Math.max(0, Math.min(1, ((p[0] - a[0]) * x + (p[1] - a[1]) * y) / (x * x + y * y || 1)));
  return Math.hypot(p[0] - a[0] - x * t, p[1] - a[1] - y * t);
}
const plEdges = P => P.map((a, i) => [a, P[(i + 1) % P.length]]);
const plPolyD = (p, P) => (vpIn(p[0], p[1], P) ? 0 : Math.min(...plEdges(P).map(([a, b]) => plSegD(p, a, b))));
const plTurnOf = (a, b, c) => (b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0]);
const plCross = (a, b, c, d) => plTurnOf(a, b, c) * plTurnOf(a, b, d) < 0 && plTurnOf(c, d, a) * plTurnOf(c, d, b) < 0;
function plGap(A, B) {
  let d;
  if (A.c && B.c) d = Math.hypot(A.c[0] - B.c[0], A.c[1] - B.c[1]) - A.r - B.r;
  else if (A.c || B.c) d = A.c ? plPolyD(A.c, B.P) - A.r : plPolyD(B.c, A.P) - B.r;
  else if (plEdges(A.P).some(([a, b]) => plEdges(B.P).some(([c, e]) => plCross(a, b, c, e)))) d = 0;
  else d = Math.min(...A.P.map(p => plPolyD(p, B.P)), ...B.P.map(p => plPolyD(p, A.P)));
  return Math.hypot(Math.max(0, d), Math.max(0, B.z0 - A.z1, A.z0 - B.z1));
}
/* a slightly smaller footprint: touching is not standing in something */
const plShrink = (A, k = 0.04) => {
  if (A.c) return Object.assign({}, A, { r: A.r - k });
  const x = A.P.reduce((t, p) => t + p[0], 0) / A.P.length,
    y = A.P.reduce((t, p) => t + p[1], 0) / A.P.length;
  return Object.assign({}, A, { P: A.P.map(p => [p[0] - Math.sign(p[0] - x) * k, p[1] - Math.sign(p[1] - y) * k]) });
};
const plBox = A => (A.c ? [A.c[0] - A.r, A.c[1] - A.r, A.c[0] + A.r, A.c[1] + A.r] : plBB(A.P));
const plNear = (a, b) => a[0] < b[2] && a[2] > b[0] && a[1] < b[3] && a[3] > b[1];
/* does it stand in one of these solids? */
function plHits(A, l) {
  const S1 = plShrink(A),
    b = plBox(S1);
  return l.some(q => q.z0 < A.z1 && q.z1 > A.z0 + 0.12 && plNear(b, q.B) && plGap(S1, { P: q.P, z0: A.z0, z1: A.z1 }) === 0);
}
/* points of the outline, for "wholly within" */
const plOut = A =>
  A.c
    ? Array.from({ length: 16 }, (_, i) => [A.c[0] + Math.cos((i * Math.PI) / 8) * A.r, A.c[1] + Math.sin((i * Math.PI) / 8) * A.r])
    : plEdges(A.P).flatMap(([a, b]) => [0, 0.25, 0.5, 0.75].map(t => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t]));
/* ---------- zones of a player as rectangles, null = not decided yet ---------- */
const plLow = () => (curLay().empty ? null : curLay().zn ? nOrange() : lowSide(curLay(), dzNow()));
function plZone(s, dz) {
  const L = curLay(),
    w = L.bw || 30,
    h = L.bh || 22;
  if (L.zn) {
    const o = nOrange();
    return o == null ? null : L.zn.filter(q => (s === o ? 'Pp' : 'Nn').indexOf(q[4]) === 0 || (!dz && 'pn'[s === o ? 0 : 1] === q[4])).map(q => q.slice(0, 4));
  }
  const lo = plLow();
  if (lo == null) return null;
  const y = L.dz.ax === 'y',
    N = y ? h : w,
    d = dz ? +L.dz.d || 3 : N / 2,
    [a, b] = s === lo ? [0, d] : [N - d, N];
  return [y ? [0, a, w, b] : [a, 0, b, h]];
}
const plRectD = (p, l) => Math.min(...l.map(([a, b, c, d]) => Math.hypot(Math.max(a - p[0], 0, p[0] - c), Math.max(b - p[1], 0, p[1] - d))));
const plWithin = (A, l, n) => plOut(A).every(p => plRectD(p, l) <= n + 0.005);
/* ---------- conditions: word => [text, check]; a check gives true, false or null (cannot be checked) and the distance it depends on ---------- */
const plOwner = (s, M) => (s < 0 ? (M.own == null ? null : M.own) : s);
const plWho = s => (s == null ? 'the' : poss(pname(s)));
const PLCT = {
  own: { t: (n, s) => `wholly within ${plWho(s)} territory`, f: (A, n, s) => plIs(plZone(s), z => plWithin(A, z, 0)) },
  foe: { t: (n, s) => `wholly within ${plWho(1 - s)} territory`, f: (A, n, s) => plIs(plZone(1 - s), z => plWithin(A, z, 0)) },
  dz: { t: (n, s) => (n ? `wholly within ${n}" of ` : 'wholly within ') + `${plWho(s)} drop zone`, f: (A, n, s) => plIs(plZone(s, 1), z => plWithin(A, z, n)) },
  terr: { t: (n, s) => `within ${n}" of ${plWho(s)} territory`, f: (A, n, s) => plIs(plZone(s), z => Math.min(...plOut(A).map(p => plRectD(p, z))) <= n + 0.005) },
  terrgap: { t: (n, s) => `more than ${n}" from ${plWho(s)} territory`, d: (A, s) => plIs(plZone(s), z => Math.min(...plOut(A).map(p => plRectD(p, z)))) },
  floor: { t: () => 'on the killzone floor', f: (A, n, s, X) => !(A.z0 > 0.05) && !plHits(A, plGeo().F.filter(f => f.z0 < 0.1)) },
  gap: { t: n => `more than ${n}" from other markers`, l: (s, X) => plOthers(s, X).filter(o => !o.M.b) },
  eq: { t: n => `more than ${n}" from other equipment terrain`, l: (s, X) => plOthers(s, X).filter(o => o.M.b) },
  door: { t: n => `more than ${n}" from doors`, l: () => plGeo().D.map(A => ({ A, n: 'the door' })) },
  same: { t: n => `more than ${n}" from the other ones`, l: (s, X) => plOthers(s, X).filter(o => o.s === X.s && (X.M.obj != null ? o.M.obj != null : o.M.ev === X.M.ev)) },
  /* the next Tunnel marker: wholly within so many inches of the one before it */
  tun: { t: n => `wholly within ${n}" of the preceding Tunnel marker`, f: (A, n, s, X) => plTunnel(A, n, s, X.M.k) },
  brim: { t: (n, s) => `touching the killzone edge of ${plWho(s)}`, f: (A, n, s) => plIs(plZone(s, 1), () => plEdgeD(A, 1) < 0.06) },
  mid: { t: n => `more than ${n}" from the centreline`, d: A => plLineD(A, 0) },
  side: { t: n => `more than ${n}" from the neutral killzone edges`, d: A => plEdgeD(A, 0) },
  edge: { t: n => `more than ${n}" from the killzone edges`, d: A => plEdgeD(A, 1) },
  near: { t: n => `within ${n}" of the centreline`, f: (A, n) => plLineD(A, 0) <= n + 0.005 },
  line: { t: () => 'on the centreline', f: A => plLineD({ c: A.c, r: 0 }, 0) < 0.06 },
  cross: { t: () => 'centre on the objective line', f: A => plLineD({ c: A.c, r: 0 }, 1) < 0.06 },
  base: { t: () => 'not on another base', f: (A, n, s, X) => !posOn().some(o => !(o.m.s === X.s && o.m.k === X.M.k) && plGap(plShrink(A), plFoot(o.M, o.m)) === 0) },
  dzgap: { t: (n, s) => `more than ${n}" from ${plWho(s)} drop zone`, d: (A, s) => plIs(plZone(s, 1), z => Math.min(...plOut(A).map(p => plRectD(p, z)))) },
  dzfoe: { t: (n, s) => `more than ${n}" from ${plWho(1 - s)} drop zone`, d: (A, s) => plIs(plZone(1 - s, 1), z => Math.min(...plOut(A).map(p => plRectD(p, z)))) },
};
function plTunnel(A, n, s, k) {
  const m = tmkGet(s, 'tun' + (+k.slice(3) - 1));
  return !plStands(m) ? null : A.c ? Math.hypot(A.c[0] - m.x, A.c[1] - m.y) + A.r <= n + PLR + 0.005 : null;
}
const plIs = (z, f) => (z ? f(z) : null);
/* distance from the centreline (0) or the line across it (1), from the neutral (0) or all killzone edges (1) */
const plLineD = (A, x) => {
  const L = curLay(),
    y = (L.dz.ax === 'y') !== !!x,
    b = plBox(A),
    m = y ? (L.bh || 22) / 2 : (L.bw || 30) / 2;
  return Math.max(0, y ? b[1] - m : b[0] - m, y ? m - b[3] : m - b[2]);
};
const plEdgeD = (A, all) => {
  const { w, h } = plGeo(),
    b = plBox(A),
    y = curLay().dz.ax === 'y';
  return Math.min(...(all || y ? [b[0], w - b[2]] : []), ...(all || !y ? [b[1], h - b[3]] : []));
};
/* everything else on the map with its footprint: X = {s, k, M} the thing in question */
const plOthers = (s, X) =>
  tmkOn()
    .filter(({ m, M }) => !(m.s === X.s && m.k === X.M.k) && !(m.s === X.s && (X.M.no || []).includes(m.k)) && M.obj == null)
    .map(({ m, M }) => ({ s: m.s, M, A: plFoot(M, m), n: M.n }))
    .concat(
      mkNow()
        .filter(m => !m.off && X.M.obj !== m.i)
        .map(m => ({ s: -1, M: { obj: m.i }, A: plFoot({ R: PLM }, m), n: 'objective ' + (m.i + 1) })),
    );
/* barricades and razor wire on the map: no operative stands in them */
const plBars = () =>
  tmkOn()
    .filter(({ M }) => M.b && !M.wall)
    .map(({ m, M }) => plFoot(M, m))
    .map(A => Object.assign(A, { B: plBB(A.P) }));
/* the conditions of a thing at a place: [{k, ok: true | false | null, t: text, d: closest distance, n: to what}] */
function plCheck(s, M, p) {
  const A = plFoot(M, p),
    w = plOwner(s, M),
    X = { s, M },
    m = tmkGet(s, M.k),
    out = ((m && m.mv && M.mv != null ? M.mv : M.c) || '')
      .split(' ')
      .filter(Boolean)
      .map(x => {
        const [, k, v] = x.match(/^([a-z]+)([\d.]*)$/),
          C = PLCT[k],
          n = +v || 0,
          r = { k, t: C.t(n, w) };
        if (C.f) r.ok = C.f(A, n, w, X);
        else if (C.d) {
          r.d = C.d(A, w);
          r.ok = r.d == null ? null : r.d > n;
        } else {
          const l = C.l(s, X).map(o => [plGap(A, o.A), o.n]).sort((a, b) => a[0] - b[0]);
          r.ok = !l.length || l[0][0] > n;
          if (l.length) [r.d, r.n] = l[0];
        }
        return r;
      });
  if (!M.wall) out.push({ k: 'free', t: 'not inside a wall' + (M.op ? ' or barricade' : ''), ok: !plHits(A, M.op ? plGeo().W.concat(plBars()) : plGeo().W) });
  return out;
}
/* ---------- ladders: every place along walls, pillars and floor edges that rise at least 2" above the ground in front of them.
   A rail = one stretch: {id: piece, z: height of the ladder's foot, p: [{x, y, r}, ...] every 0.1"}; r = 0: the wall is behind it to the north */
const PLUP = 2;
function plRails() {
  const G = plGeo();
  if (G.rails) return G.rails;
  const out = [],
    LD = PLEQ.ladder.b;
  const free = (x, y, z, r) => {
    const A = plFoot({ b: [LD[0], LD[1], 3] }, { x, y, z, r }),
      b = plBB(A.P);
    if (b[0] < 0 || b[1] < 0 || b[2] > G.w || b[3] > G.h) return false;
    const pts = A.P.concat([[x, y]]);
    if (z > 0 && !pts.every(p => G.F.some(f => Math.abs(f.z1 - z) < 0.05 && plPolyD(p, f.P) < 0.03))) return false;
    if (G.F.some(f => f.z1 > z + 1 && f.z0 < z + LD[2] && plNear(b, f.B) && pts.some(p => vpIn(p[0], p[1], f.P)))) return false;
    return !plHits(A, G.W);
  };
  const run = (id, z, l) => {
    let c = null;
    l.forEach(p => {
      if (!p || !free(p.x, p.y, z, p.r)) return void (c = null);
      if (!c) out.push((c = { id, z: plR2(z), p: [] }));
      c.p.push({ x: plR2(p.x), y: plR2(p.y), r: Math.round(p.r) % 360 });
    });
  };
  const steps = (a, b, f) => (b < a ? [] : Array.from({ length: Math.floor((b - a) / 0.1 + 1.001) }, (_, i) => f(a + i * 0.1)));
  const top = (o, u) =>
    Math.max(
      -1,
      ...plEdges(o)
        .filter(([a, b]) => a[0] !== b[0] && u >= Math.min(a[0], b[0]) && u <= Math.max(a[0], b[0]))
        .map(([a, b]) => a[1] + ((b[1] - a[1]) * (u - a[0])) / (b[0] - a[0])),
    );
  curLay()
    .p.filter(q => !q.h && VPC[q.id])
    .forEach(q => {
      const V = VPC[q.id],
        dz = q.z || 0,
        slabs = V.parts.filter(p => p.fl).map(p => p.z[1]),
        off = LD[1] / 2 + 0.02;
      const at = (x, y, r) => {
        const [a, b] = vpAt(q, x, y);
        return { x: a, y: b, r: (r + (q.r || 0) + 360) % 360 };
      };
      /* one side of an upright part: u along it, v = its face, s = side the ladder stands on (-1 or 1), X = u runs along x */
      const side = (X, v, s, r, u0, u1, good) => [0].concat(slabs).forEach(z => run(q.id, z + dz, steps(u0, u1, u => (good(u, z) ? (X ? at(u, v + s * off, r) : at(v + s * off, u, r)) : null))));
      V.parts.forEach(p => {
        if (p.k === 'w') {
          const us = p.o.map(a => a[0]),
            z0 = Math.min(...p.o.map(a => a[1])),
            u0 = Math.min(...us),
            u1 = Math.max(...us),
            X = p.ax === 'x',
            good = (u, z) => z0 <= z + 0.1 && !(p.gate && z < p.gate[3] && u + 0.4 > p.gate[0] && u - 0.4 < p.gate[2]) && [-0.38, -0.2, 0, 0.2, 0.38].every(d => top(p.o, u + d) >= z + PLUP);
          side(X, p.a[0], -1, X ? 0 : 270, u0 + 0.4, u1 - 0.4, good);
          side(X, p.a[1], 1, X ? 180 : 90, u0 + 0.4, u1 - 0.4, good);
        } else if (p.m === 'dark') {
          const [x0, y0, x1, y1] = plBB(p.b),
            good = (u, z) => p.z[0] <= z + 0.1 && p.z[1] >= z + PLUP;
          side(true, y0, -1, 0, x0 + 0.2, x1 - 0.2, good);
          side(true, y1, 1, 180, x0 + 0.2, x1 - 0.2, good);
          side(false, x0, -1, 270, y0 + 0.2, y1 - 0.2, good);
          side(false, x1, 1, 90, y0 + 0.2, y1 - 0.2, good);
        } else if (p.fl) plEdge(p, z => run(q.id, z[0] + dz, z[1].map(a => a && at(...a))), [0].concat(slabs));
      });
    });
  /* the open edge of a floor: the ladder leans against the two foremost points under its width */
  function plEdge(p, add, zs) {
    const P = p.t,
      E = plEdges(P).map(([a, b]) => [a, b, Math.hypot(b[0] - a[0], b[1] - a[1])]),
      N = E.reduce((t, e) => t + e[2], 0),
      ccw = E.reduce((t, [a, b]) => t + a[0] * b[1] - b[0] * a[1], 0) > 0 ? 1 : -1;
    const pt = t => {
      t = ((t % N) + N) % N;
      for (const [a, b, l] of E) {
        if (t <= l) return [a[0] + ((b[0] - a[0]) * t) / l, a[1] + ((b[1] - a[1]) * t) / l];
        t -= l;
      }
      return P[0];
    };
    const l = steps(0, N - 0.1, t => {
      const a = pt(t - 0.45),
        b = pt(t + 0.45),
        d = Math.hypot(b[0] - a[0], b[1] - a[1]);
      if (d < 0.75) return null;
      const n = [(ccw * (b[1] - a[1])) / d, (-ccw * (b[0] - a[0])) / d],
        c = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2],
        k = [-5, -4, -3, -2, -1, 0, 1, 2, 3, 4, 5].map(i => pt(t + i / 10)).map(q => (q[0] - c[0]) * n[0] + (q[1] - c[1]) * n[1]),
        m = Math.max(...k);
      if (m - Math.min(...k) > 0.4) return null;
      const f = m + LD[1] / 2 + 0.02;
      return [c[0] + n[0] * f, c[1] + n[1] * f, (Math.atan2(n[0], -n[1]) * 180) / Math.PI];
    });
    zs.filter(z => p.z[1] >= z + PLUP).forEach(z => add([z, l]));
  }
  return (G.rails = out);
}
/* a place on a rail, t = 0..1 */
const plOnRail = (R, t) => Object.assign({ z: R.z }, R.p[Math.round(t * (R.p.length - 1))]);
/* the nearest place for a ladder; z = height of its foot, omitted = any; cost(p) = own measure (3D view) */
function plSnap(x, y, z, cost) {
  let b = null,
    d = Infinity;
  plRails().forEach(R => {
    if (z != null && Math.abs(R.z - z) > 0.3) return;
    R.p.forEach((p, j) => {
      const e = cost ? cost(p, R) : Math.hypot(p.x - x, p.y - y);
      if (e < d) {
        d = e;
        b = { x: p.x, y: p.y, z: R.z, r: p.r, R, j };
      }
    });
  });
  return b;
}
/* one step with an arrow button: v = direction on the map (length 1), n inches. A ladder slides along its wall or jumps to the next one in this direction */
function plStep(M, p, v, n) {
  const { w, h } = plGeo();
  if (!M.wall) {
    const q = Object.assign({}, p, { x: Math.max(0, Math.min(w, p.x + v[0] * n)), y: Math.max(0, Math.min(h, p.y + v[1] * n)) });
    return Object.assign(q, { z: plLevel(q.x, q.y, p.z, M) });
  }
  const c = plSnap(p.x, p.y, p.z),
    a = (c.r * Math.PI) / 180,
    k = Math.cos(a) * v[0] + Math.sin(a) * v[1];
  if (Math.abs(k) > 0.5) {
    /* which way along the rail? */
    const l = c.R.p,
      q = l[Math.min(l.length - 1, c.j + 1)],
      o = l[Math.max(0, c.j - 1)],
      s = ((q.x - o.x) * v[0] + (q.y - o.y) * v[1] >= 0 ? 1 : -1) * Math.max(1, Math.round(n * 10)),
      j = Math.max(0, Math.min(l.length - 1, c.j + s));
    if (j !== c.j) return { x: l[j].x, y: l[j].y, z: c.z, r: l[j].r };
  }
  const t = plSnap(0, 0, p.z, (q, R) => {
    const x = q.x - p.x,
      y = q.y - p.y,
      f = x * v[0] + y * v[1],
      s = Math.abs(x * v[1] - y * v[0]);
    return R === c.R || f < 0.05 ? Infinity : f + 2 * s;
  });
  return t ? { x: t.x, y: t.y, z: t.z, r: t.r } : p;
}
/* the height of a thing at a new place: as before if possible, otherwise the closest one; things for the killzone floor stay there */
function plLevel(x, y, z, M) {
  if (M && M.b) return 0;
  const l = plLevels(x, y);
  return l.reduce((a, b) => (Math.abs(b - (z || 0)) < Math.abs(a - (z || 0)) ? b : a), l[0]);
}
/* ---------- a suggested place that keeps to the conditions, close to the middle of the zone in question; null = none found ---------- */
/* a barricade is parallel to the centreline, its inner side towards its player */
const plTurn = s => {
  const y = curLay().dz.ax === 'y',
    lo = plLow() === s;
  return y ? (lo ? 0 : 180) : lo ? 270 : 90;
};
function plStart(s, M) {
  const { w, h } = plGeo(),
    o = plOwner(s, M),
    c = M.c || '',
    Z = M.op ? (s < 2 ? plZone(s, 1) : null) : /\bfoe\b/.test(c) ? plZone(1 - o) : /\bdz/.test(c) ? plZone(o, 1) : /\bown\b/.test(c) ? plZone(o) : null,
    b = Z && Z.length ? [Math.min(...Z.map(z => z[0])), Math.min(...Z.map(z => z[1])), Math.max(...Z.map(z => z[2])), Math.max(...Z.map(z => z[3]))] : [0, 0, w, h],
    m = [(b[0] + b[2]) / 2, (b[1] + b[3]) / 2],
    O = plOthers(s, { s, k: M.k, M })
      .map(o => o.A)
      .concat(M.op ? posOn().filter(o => o.m.s !== s || o.m.k !== M.k).map(o => plFoot(o.M, o.m)) : []),
    /* not on top of something else, even if the rules allow it */
    room = p => O.every(A => plGap(plFoot(M, p), A) > (M.op ? 0.25 : 0.7)),
    good = p => plCheck(s, M, p).every(x => x.ok !== false) && room(p);
  if (M.wall) {
    const l = plRails()
      .flatMap(R => [0, 0.25, 0.5, 0.75, 1].map(t => Object.assign(plOnRail(R, t), { d: 0 }, { f: VPC[R.id].floors ? 0 : 30 })))
      .map(p => Object.assign(p, { d: Math.hypot(p.x - m[0], p.y - m[1]) + p.f + (p.z ? 40 : 0) }))
      .sort((a, b) => a.d - b.d);
    const p = l.find(good) || l[0];
    return p ? { x: p.x, y: p.y, z: p.z, r: p.r } : null;
  }
  const l = [];
  for (let x = 0.5; x < w; x += 0.5) for (let y = 0.5; y < h; y += 0.5) l.push([x, y, Math.hypot(x - m[0], y - m[1])]);
  if (/\b(line|cross)\b/.test(c)) for (let i = 1; i < 60; i++) l.push([(i * w) / 60, h / 2, 0.01 * Math.abs(i - 30)], [w / 2, (i * h) / 60, 0.01 * Math.abs(i - 30)]);
  l.sort((a, b) => a[2] - b[2]);
  const r = M.b ? plTurn(o == null ? 0 : o) : 0;
  for (const t of M.b ? [r, (r + 90) % 360] : [0])
    for (const [x, y] of l) {
      const p = { x, y, z: M.b ? 0 : plLevels(x, y)[0], r: t };
      if (p.z < 0.05 && good(p)) return p;
    }
  return { x: m[0], y: m[1], z: 0, r };
}

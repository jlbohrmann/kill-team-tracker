/* rules/ops: Crit Ops and Tac Ops as data: mission actions, gambits, required choices, questions at the end of the Turning Point, VP */
/* What happened is stored as a list of events, G.ov = [{e: id, k: kind or action, s: player, tp, m: marker, v: choice, id: operative, ids}].
   The state of the markers and the VP are always worked out from it, so taking back an action removes its event and everything fits again.
   G.oq[tp] = {a: answers of the end of that Turning Point, ok: who has confirmed}; G.rd[tp] = answers of its Ready step.
   An op without an entry here (own Tac Ops) keeps the general "Mission action" and VP entered by hand.

   entry: act    mission actions {k: name, ap: number or (tp) => number, tp: first Turning Point (2), cr: 0 = also within control range,
                 no(s, a, o) = reason against it, mk(i, s, a, o) = marker is selected, reason against marker i ('' = possible), ask(e, a, o) = {t, o: [[value, label]]}, car: carries a marker afterwards}
          gam    Strategic Gambit of a Tac Op {no(s, tp) = reason against it, pick: own3, en3 (the opponent selects two of three) or own1, not: operatives that are not possible, t: what to do}
          start  choices that are due at the start of the Gambit step (ui/ops)
          surge  1 = one player selects a marker as a gambit in every Turning Point from the second one (ui/ops)
          inc    an operative is incapacitated {own: 1 = own one, no(s) = does not apply, ask(o, s) = {t, o}, auto(o) = no question (log: text for the log),
                 tp: first Turning Point, rev: 1 = the Tac Op was revealed before, no question while it is secret}
          ctl    (tp) => markers whose control is asked at the end of the Turning Point
          q      (s, tp) => further questions [{k, t, o, multi, auto: answer that the app knows, can be changed}]
          vp     (s, tp, end) => [[VP, reason]]; end = the questions of this Turning Point are open or answered;   max = most VP per Turning Point
          mks    (i, tp) => {t: text on the map, o: player} */
const opOn = () => !!g() && !pve() && !nem();
const opEv = (k, s, tp) => (g().ov || []).filter(e => e.k === k && (s == null || e.s === s) && (tp == null || e.tp === tp));
const opLast = (l, f) => l.filter(f || (() => 1)).slice(-1)[0];
const opAns = (tp, k) => ((((g().oq || {})[tp] || {}).a || {})[k]);
const opEnd = tp => !!(g().oq || {})[tp];
/* ---------- objective markers ---------- */
const opMkN = () => (curLay().mk || []).length || 3;
const opAll = () => Array.from({ length: opMkN() }, (_, i) => i);
/* whose objective marker it is: 0, 1, 2 = centre, null = the map does not tell */
function opMkOwn(i) {
  const L = curLay(),
    G = g(),
    D = L.dz;
  if (!L.mk || L.mk.length !== 3 || !D || L.zn || G.dzo == null) return null;
  const side = m => {
    const d = D.ax === 'y' ? m.y - (L.bh || 22) / 2 : m.x - (L.bw || 30) / 2,
      low = lowSide(L, G.dzo);
    return Math.abs(d) < 0.6 ? 2 : d < 0 ? low : 1 - low;
  };
  const l = L.mk.map(side);
  return new Set(l).size === 3 ? l[i] : null;
}
const opMkName = i => {
  const w = opMkOwn(i);
  return 'Objective ' + (i + 1) + (w == null ? '' : w === 2 ? ' (centre)' : ` (${poss(pname(w))})`);
};
const poss = n => n + (/s$/i.test(n) ? '’' : '’s');
const opOwnMk = s => opAll().find(i => opMkOwn(i) === s);
const opNotOwn = (i, s) => opMkOwn(i) !== s; // the centre or the marker of the opponent; unknown maps: every marker
/* control at the end of a Turning Point: 0, 1 or 2 = nobody */
const opCtl = (i, tp) => opAns(tp, 'ctl' + i);
const opHas = (s, tp, l) => (l || opAll()).filter(i => opCtl(i, tp) === s);
/* does player s contest marker i? The player that controls it does, otherwise it is asked */
const opCon = (i, s, tp) => opCtl(i, tp) === s || opAns(tp, `con${s}|${i}`) === 1;
const opConQ = (i, s, tp) => (opCtl(i, tp) === s ? [] : [{ k: `con${s}|${i}`, t: `Does an operative of ${pname(s)} contest ${opMkName(i)}?`, o: YN }]);
const YN = [
  [1, 'Yes'],
  [0, 'No'],
];
const opNum = (a, b) => Array.from({ length: b - a + 1 }, (_, i) => [a + i, String(a + i)]);
const opFinal = tp => tp >= Math.min(4, lastTP());
const opPl = (n, w) => n + ' ' + w + (n === 1 ? '' : 's');
const opMore = (s, tp, l, w) => (opHas(s, tp, l).length > opHas(1 - s, tp, l).length ? [[1, w || 'more objective markers controlled than the opponent']] : []);
const opMe = s => g().ops[s].filter(o => !o.inc);
const opMan = (s, id) => g().ops[s].find(o => o.id == id);
const opBy = (k, tp, i) => opLast(opEv(k), e => e.m === i && e.tp <= tp);

/* ---------- state of the markers, worked out from the events ---------- */

/* ---------- Tac Ops ---------- */
const opGam = (n, s, tp) => opEv('gam', s, tp).filter(e => e.n === n);
const opInc = (n, s, tp) => opEv('inc', s, tp).filter(e => e.n === n && e.v !== 0);
const noTp1 = (s, tp) => (tp < 2 ? 'from the second Turning Point' : '');
const onlyTp2 = (s, tp) => (tp !== 2 ? 'only in the second Turning Point' : '');
const opNames = (s, l) => l.map(id => (opMan(s, id) || {}).name).join(' and ');
const opMkOpts = () =>
  opAll()
    .map(i => [i + 1, opMkName(i)])
    .concat([[0, 'None']]);
/* everybody that can be an answer: living operatives */
const opOpts = l => l.map(o => [o.id, o.name]);
/* ---------- the ops of this game ---------- */
const opCrit = () => (opOn() && (PK().crit || []).some(c => c[0] === S.cfg.crit) && OPSC[S.cfg.crit]) || null;
const opTac = s => (opOn() && PK().tac && S.cfg.p[s].tac !== '__c' && findTac(tacName(s)) && OPST[tacName(s)]) || null;
/* does the tracker know everything about the ops of this game? */
const opFull = () => !!opCrit() && (!PK().tac || (!!opTac(0) && !!opTac(1)));
/* text beside an objective marker: {t, o} */
function opMk(i) {
  const G = g(),
    D = opCrit();
  if (!opOn() || G.over) return null;
  const l = [];
  const c = D && D.mks && D.mks(i, G.tp);
  if (c) l.push(c);
  [0, 1].forEach(s => {
    const T = G.tacRev[s] && opTac(s),
      x = T && T.mks && T.mks(i, G.tp, s);
    if (x) l.push(x);
  });
  if (!l.length) return null;
  const o = l.find(x => x.o != null);
  return { t: l.map(x => x.t + (x.o != null && !x.t.includes(pname(x.o)) ? ' by ' + pname(x.o) : '')).join(', '), o: o ? o.o : null };
}
/* VP of one op in one Turning Point: [[VP, reason]], limited to its maximum */
function opVPs(k, s, tp) {
  const D = k === 'c' ? opCrit() : opTac(s),
    G = g();
  if (!D || tp > G.tp || (k === 't' && !G.tacRev[s] && !G.over)) return [];
  let left = D.max || 99;
  return D.vp(s, tp, opEnd(tp))
    .map(([n, t]) => {
      const v = Math.min(left, n);
      left -= v;
      return [v, t + (v < n ? ` (maximum of ${D.max}VP)` : '')];
    })
    .filter(x => x[1]);
}
/* writes the VP into the score; what the players corrected by hand stays */
function opSync() {
  const G = g();
  if (!opOn() || G.over) return;
  const z = () => [
    [0, 0, 0, 0],
    [0, 0, 0, 0],
  ];
  G.oz = G.oz || { c: z(), t: z() };
  ['c', 't'].forEach(k =>
    [0, 1].forEach(s => {
      for (let i = 0; i < 4; i++) {
        const n = sum(opVPs(k, s, i + 1).map(x => x[0])),
          d = n - G.oz[k][s][i];
        if (!d) continue;
        G.oz[k][s][i] = n;
        G.vp[k][s][i] = Math.max(0, G.vp[k][s][i] + d);
      }
    }),
  );
}
function opAdd(e) {
  const G = g();
  const x = Object.assign({ e: uid(), tp: G.tp }, e);
  (G.ov = G.ov || []).push(x);
  plAuto(x);
  return x.e;
}
const opDel = f => {
  const G = g();
  if (G.ov) G.ov = G.ov.filter(e => !f(e));
};
function opReveal(s) {
  const G = g();
  if (G.tacRev[s]) return;
  G.tacRev[s] = true;
  log(pname(s) + ' reveals Tac Op: ' + tacName(s));
}
/* what an action would be blocked by, '' = possible; d = entry of act */
function opActWhy(d, a, o) {
  const G = g();
  const f = d.tp || 2;
  if (G.tp < f) return f === 2 ? 'not during the first Turning Point' : 'from Turning Point ' + f;
  if (a.cr === 1 && d.cr !== 0 && !a.misCr) return CRWHY;
  const w = d.no && d.no(a.s, a, o);
  if (w) return w;
  if (d.mk) {
    const l = opAll().map(i => d.mk(i, a.s, a, o));
    if (l.every(Boolean)) return l[0];
  }
  if (d.ask && !d.mk && !d.ask({ s: a.s }, a, o).o.length) return 'no suitable enemy operative';
  return '';
}
/* all mission actions of a player: [{d, tac}] */
const opActs = s =>
  ((opCrit() || {}).act || []).map(d => ({ d })).concat(g().tacRev[s] || g().over ? ((opTac(s) || {}).act || []).map(d => ({ d, tac: 1 })) : []);
const opActAP = d => (typeof d.ap === 'function' ? d.ap(g().tp) : d.ap || 1);
const opActBy = k => {
  const G = g(),
    s = G.act.s;
  return ((opCrit() || {}).act || []).map(d => ({ d })).concat(((opTac(s) || {}).act || []).map(d => ({ d, tac: 1 }))).find(x => x.d.k === k);
};
/* carries the enemy key: no Dash */
const opKeyHold = (a, o) => opOn() && S.cfg.crit === 'Key Extraction' && !!(o.tok || {}).carry && opEv('Extract Key', a.s).some(e => e.id === o.id);
/* carries the extraction marker: no Charge, no Dash, the Hit stat of its weapons is 1 worse */
const opLoad = o => {
  const e = opOn() && S.cfg.crit === 'Extraction' && !!o && (o.tok || {}).carry && opLast(opEv('Pick up objective marker'));
  return !!e && e.id === o.id;
};
/* two intelligence markers can be carried */
const opTwo = s => opOn() && g().tacRev[s] && tacName(s) === 'Steal Intelligence' && !!opTac(s);

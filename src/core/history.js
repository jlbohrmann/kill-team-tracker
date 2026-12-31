/* core/history: Undo (every step of the game) and redo (last 15 steps) */
/* S.hist: the newest entry is a complete snapshot (text), older entries only hold what differs from the entry after them,
   so a whole game fits into the browser's storage. Entry = {top-level key: [equal start, equal end, old text between]} or {key: 0} (key did not exist). */
const REDO_MAX = 15;
const snap = () => JSON.stringify(Object.assign({}, S.g, { _d: S.dice || null }));
function snapDiff(old, neu) {
  const a = JSON.parse(old),
    b = JSON.parse(neu),
    r = {};
  new Set([...Object.keys(a), ...Object.keys(b)]).forEach(k => {
    if (!(k in a)) return void (r[k] = 0);
    const x = JSON.stringify(a[k]),
      y = k in b ? JSON.stringify(b[k]) : '';
    if (x === y) return;
    const m = Math.min(x.length, y.length);
    let i = 0,
      j = 0;
    while (i < m && x[i] === y[i]) i++;
    while (j < m - i && x[x.length - 1 - j] === y[y.length - 1 - j]) j++;
    r[k] = [i, j, x.slice(i, x.length - j)];
  });
  return r;
}
function snapApply(d, neu) {
  const b = JSON.parse(neu);
  Object.entries(d).forEach(([k, v]) => {
    if (v === 0) return void delete b[k];
    const y = k in b ? JSON.stringify(b[k]) : '';
    b[k] = JSON.parse(y.slice(0, v[0]) + v[2] + y.slice(y.length - v[1]));
  });
  return JSON.stringify(b);
}
function histAdd() {
  const h = S.hist,
    s = snap(),
    n = h.length - 1;
  if (n >= 0 && typeof h[n] === 'string') h[n] = snapDiff(h[n], s);
  h.push(s);
}
/* a new game: also without the name of the last save (Menu of the app) */
function histClear() {
  S.sname = '';
  S.hist = [];
  S.redo = [];
}
function snapLoad(s) {
  const o = JSON.parse(s);
  if ('_d' in o) {
    if (o._d) S.dice = o._d;
    delete o._d;
  }
  S.g = o;
}
function undo() {
  const h = S.hist;
  if (!h.length || !S.g) return;
  S.redo = (S.redo || []).concat(snap()).slice(-REDO_MAX);
  const s = h.pop(),
    n = h.length - 1;
  if (n >= 0 && typeof h[n] !== 'string') h[n] = snapApply(h[n], s);
  snapLoad(s);
}
function redo() {
  if (!S.redo || !S.redo.length || !S.g) return;
  histAdd();
  snapLoad(S.redo.pop());
}
/* taking back single selections (the change itself is one more step that undo can revert) */
function unPloy(s, id) {
  const G = g(),
    x = id === 'cr' ? { n: 'Command Re-roll', c: 1, id } : S.cfg.p[s].ploys.find(y => y.id == id);
  if (!x || !G.used[s][id]) return;
  const pd = (G.paid && G.paid[s][id]) || { c: +x.c || 0 };
  if (id === 'cr' && G.used[s].cr > 1) G.used[s].cr--;
  else {
    delete G.used[s][id];
    if (G.paid) delete G.paid[s][id];
  }
  G.cp[s] += pd.c;
  tmRun('paid', s, x, pd.c, 1);
  if (pd.w) wayMark(s, x, pd.w, 0);
  if (pd.sc) G.freeP[s] = true;
  if (G.act && G.act.fp) G.act.fp = G.act.fp.filter(y => !(y[0] === s && y[1] === x.n));
  pickFx(s, x.n, pch(s, x.n), 1);
  if (G.pch) delete G.pch[s][x.n];
  if (x.n === 'Adaptive Tactics' && G.ctTmp) delete G.ctTmp[s];
  if (x.n === 'Gorethirst') G.gth = null;
  if (x.n === 'Wrath of Vengeance' && G.act) delete G.act.wr;
  if (G.step === 'gambit' && x.t === 'S') gbBack(s);
  if (x.t === 'F') ployFx(s, x.n, 1);
  else tmRun('ploy', s, x.n, 1);
  log(pname(s) + ' takes back ' + x.n + (pd.c ? ' (' + pd.c + 'CP refunded)' : ''));
}
/* an activation without any action yet can be cancelled, unless a question that came with its start (Grandfather's Blessing) is answered */
function canUnact() {
  const a = g() && g().act;
  return !!(a && !a.int && !a.amb && !a.vet && !(g().dko) && !a.acts.length && !a.blz && !a.sgv && !a.lac && ((a.bk && a.bk.pend) || []).every(id => (g().pend || []).some(p => p.id === id)));
}
function unAct() {
  const G = g(),
    a = G.act,
    o = G.ops[a.s].find(x => x.id == a.id),
    b = a.bk || {};
  ['order', 'mania', 'optics', 'incv', 'ape', 'mir'].forEach(k => (b[k] === undefined ? delete o[k] : (o[k] = b[k])));
  delete o.incvA;
  if (b.res) o.res = 1;
  tmRun('unact', a, o);
  if (b.hurt) o.w = Math.min(o.mw, o.w + b.hurt);
  if (b.skip != null) G.skip = b.skip;
  if (b.pend) G.pend = (G.pend || []).filter(p => !b.pend.includes(p.id));
  if (b.heal) o.w = Math.max(1, o.w - b.heal);
  if (a.fc) G.force = a.fc;
  if (a.vb) Object.assign(o, { tok: a.vb });
  if (b.bid) G.mv.neg[b.bid[0]] += b.bid[1];
  if (a.gth) G.gth = { s: a.s, tp: G.tp };
  G.act = pairOf(a);
  log(o.name + ': ' + (a.ca ? 'counteraction' : 'activation') + ' cancelled');
}
/* which performed actions can be removed again; rolled results (Flail, Medikit ..) only with Undo */
/* fields 3 and 9 of an entry of G.act.acts: it came with a rule (set up from reserve), a rule has inflicted damage after it */
const undoable = x => !x[3] && !x[9] && !x[0].startsWith('no:') && (!/^ua:/.test(x[0]) || /^ua:(opt|gfu|tas|ammo|smoke)$/.test(x[0]));
function unDo(i) {
  const a = g().act,
    x = a.acts[i],
    o = g().ops[a.s].find(y => y.id == a.id);
  if (!x || !undoable(x)) return;
  actDrop(i);
  opUndo(x, a.s, o);
  if (EQACT[x[0].slice(3)]) eaBack(a, o, x[0].slice(3));
  if (x[0] === 'ua:opt') delete o.optics;
  if (x[0] === 'ua:gfu') {
    o.gore++;
    delete o.gf;
  }
  if (x[0] === 'ua:tas') o.order = o.order === 'E' ? 'C' : 'E';
  if (x[0] === 'fgt') {
    const f = a.acts.filter(y => y[0] === 'fgt');
    if (f.length === 1) f[0][1] = Math.max(1, f[0][1]);
    delete a.fgx;
  }
  if (x[0] === 'pick' || x[0] === 'place') {
    tokCarry(a.s, o, x[0] === 'pick' ? 0 : 1);
    a.pq = 0;
  }
  plBack(x);
  if (x[0] === 'mis' && nNemG()) nMisUndo();
  else if (x[0] === 'mis' && jmOn()) jmUndo(a);
  if (x[0] === 'sht') {
    const l = a.acts.filter(y => y[0] === 'sht');
    if (l.length) l[0][1] = 1;
    else delete a.hv;
  }
}
/* number of uses of an equipment option per battle or Turning Point; q = everything the player selected.
   Both grenades of a pair are one option with two uses in total */
const GRPAIR = { smoke: 'stun', stun: 'smoke', frag: 'krak', krak: 'frag' };
function eqUses(k, q) {
  if (q[GRPAIR[k]]) return 1;
  const e = EQUIP.find(x => x[0] == k);
  return e && e[2] ? e[2] : /Grenades/.test(k) ? 2 : 0;
}

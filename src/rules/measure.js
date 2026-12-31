/* rules/measure: Distances and lines of sight between operatives that stand on the map: the app answers "within 6 inches?" and "visible?" itself.
   Only for places that are up to date: who has moved since (o.at.mv) or does not stand on the map is asked about as before. Every answer can be changed by hand */
/* A place: { o operative, s player, A footprint (rules/placing), z, h height of the model }, or a marker { m, n name, A, z, R } */
const mUp = o => !!(o && o.at && !o.at.mv && inKz(o));
const mPl = o => {
  if (!mUp(o)) return null;
  const s = sideOf(o),
    M = s < 0 ? null : posM(s, { o, i: 0 });
  return M && { o, s, A: Object.assign(plFoot(M, o.at), { z1: o.at.z || 0 }), z: o.at.z || 0, h: M.tall, R: M.R };
};
/* everything the answers depend on */
let MCA = { k: '' };
function mCache() {
  const G = g(),
    k = G ? JSON.stringify([G.id, S.cfg.layout, G.nm, G.tp, G.dzo, (G.tmk || []).length, G.tmk, G.ops.map(l => l.map(o => (inKz(o) ? [o.id, o.at, o.bs] : 0)))]) : '';
  if (MCA.k !== k) MCA = { k, v: {} };
  return MCA.v;
}
const mMemo = (k, f) => {
  const c = mCache();
  return k in c ? c[k] : (c[k] = f());
};
const mOn = () => !!g() && !FRM && plMap() && posCan();
/* ---------- distance ---------- */
const mGap = (P, Q) => plGap(P.A, Q.A);
/* in inches from base to base, null = one of them has no place that is up to date */
const mDist = (a, b) => {
  const P = mPl(a),
    Q = mPl(b);
  return P && Q ? mGap(P, Q) : null;
};
const mNum = d => (Math.round(d * 10) / 10).toFixed(1) + '"';
/* ---------- visible: from the head of one to any part of the other, bases do not count ---------- */
const mPieces = () => mMemo('pcs', () => curLay().p.filter(q => !q.h && VPC[q.id]).map(q => ({ id: q.id, x: q.x, y: q.y, r: q.r || 0, z: q.z || 0 })));
/* barricades: { P corners, z0, z1, t light | heavy, k, port } */
const MBAR = { lbar: 'light', hbar: 'heavy', pbar: 'light' };
const mBars = () => mMemo('bars', () => tmkOn().filter(({ M }) => MBAR[M.eq] && M.b).map(({ m, M }) => Object.assign(plFoot(M, m), { t: MBAR[M.eq], id: m.s + M.k, port: M.eq === 'pbar' ? 1 : 0 })));
/* the parts t0-t1 of the line p-q (0..1) inside the outline P */
function mIn(p, q, P) {
  const dx = q[0] - p[0],
    dy = q[1] - p[1],
    T = [0, 1];
  plEdges(P).forEach(([a, b]) => {
    const ex = b[0] - a[0],
      ey = b[1] - a[1],
      k = dx * ey - dy * ex;
    if (Math.abs(k) < 1e-9) return;
    const t = ((a[0] - p[0]) * ey - (a[1] - p[1]) * ex) / k,
      u = ((a[0] - p[0]) * dy - (a[1] - p[1]) * dx) / k;
    if (t > 0 && t < 1 && u >= 0 && u <= 1) T.push(t);
  });
  T.sort((a, b) => a - b);
  const out = [];
  for (let i = 1; i < T.length; i++) {
    const m = (T[i - 1] + T[i]) / 2;
    if (T[i] - T[i - 1] > 1e-6 && vpIn(p[0] + dx * m, p[1] + dy * m, P)) out.push([T[i - 1], T[i]]);
  }
  return out;
}
const mBarHit = (a, b, bars) =>
  bars.some(B => mIn(a, b, B.P).some(([t0, t1]) => {
    const z = [t0, t1].map(t => a[2] + (b[2] - a[2]) * t);
    return Math.min(...z) < B.z1 && Math.max(...z) > B.z0;
  }));
/* points of the target: its body, or the surface of a marker */
const mPts = Q =>
  Q.h
    ? [[0.95, 0.3], [0.6, 0.6], [0.3, 0.55]].flatMap(([f, r]) => [[0, 0]].concat(Array.from({ length: 10 }, (_, i) => [Math.cos((i * Math.PI) / 5), Math.sin((i * Math.PI) / 5)])).map(([u, v]) => [Q.o.at.x + u * r * Q.R, Q.o.at.y + v * r * Q.R, Q.z + 0.14 + (Q.h - 0.14) * f]))
    : plOut(Q.A).map(p => [...p, Q.z + 0.1]).concat([[...plBox(Q.A).slice(0, 2).map((v, i) => (v + plBox(Q.A)[i + 2]) / 2), Q.z + 0.1]]);
/* true, false, or null = so little can be seen that it has to be checked on the table; ctl = for control range (doors do not count) */
function mSee(P, Q, ctl) {
  if (P.o && P.o === Q.o) return true;
  const e = [P.o.at.x, P.o.at.y, P.z + P.h - 0.1],
    pcs = mPieces(),
    bars = mBars();
  let n = 0;
  for (const q of mPts(Q))
    if (!mBarHit(e, q, bars) && !vpBlocked(pcs, e, q, ctl) && ++n > 2) return true;
  return n ? null : false;
}
const mVis = (a, b) => {
  const P = mPl(a),
    Q = mPl(b);
  return P && Q ? mMemo(`v${a.id}|${b.id}`, () => mSee(P, Q)) : null;
};
/* within control range: 1" and visible to one of the two */
const mCtl = (P, Q) => {
  if (mGap(P, Q) > 1.005) return false;
  const v = mMemo(`c${P.o.id}|${Q.o ? Q.o.id : Q.m}`, () => mSee(P, Q, 1));
  return v || !Q.o ? v : mSee(Q, P, 1) || v;
};
/* ---------- cover and obscured: targeting lines from the point of its base that suits the shooter best to the facing side of the target ---------- */
/* what a Volkus part counts as; fire steps never give cover. The parapet on top of a large ruin is Light */
const MLIGHT = /[IJK]/,
  MNONE = /[LMN]/;
const mSolids = () =>
  mMemo('sol', () => {
    const G = plGeo(),
      par = f => /[CD]/.test(f.id) && G.F.some(s => s.id === f.id && s.z1 > 1 && f.z0 > s.z1 - 0.15);
    return [...G.W, ...G.D, ...G.F]
      .filter(f => !MNONE.test(f.id))
      .map(f => ({ P: f.P, B: f.B, z0: f.z0, z1: f.z1, id: f.id, t: MLIGHT.test(f.id) || par(f) ? 'light' : 'heavy' }))
      .concat(mBars().map(b => Object.assign({ B: plBB(b.P) }, b)));
  });
const mPtD = (x, y, z, P) => plGap({ c: [x, y], r: 0, z0: z, z1: z }, P.A);
/* what one targeting line crosses: into C (cover: feature -> type) and O (features that obscure) */
function mLine(p, q, P, Q, near, C, O) {
  const flat = Math.abs(p[2] - q[2]) < 0.8,
    lo = Math.min(p[2], q[2]),
    bb = [Math.min(p[0], q[0]) - 0.01, Math.min(p[1], q[1]) - 0.01, Math.max(p[0], q[0]) + 0.01, Math.max(p[1], q[1]) + 0.01];
  near.forEach(f => {
    if (!plNear(bb, f.B)) return;
    if (flat && (f.z0 > lo + 1.2 || f.z1 < lo + 0.15)) return;
    mIn(p, q, f.P).forEach(([a, b]) => {
      if (!flat) {
        const dz = q[2] - p[2],
          u = [(f.z0 - p[2]) / dz, (f.z1 - p[2]) / dz].sort((x, y) => x - y);
        a = Math.max(a, u[0]);
        b = Math.min(b, u[1]);
        if (b - a < 1e-4) return;
      }
      const at = t => [0, 1, 2].map(i => p[i] + (q[i] - p[i]) * t);
      /* cover: the part closest to the target is within its control range; a portable barricade only covers who is connected to it */
      const e = at(b);
      if (mPtD(...e, Q) <= (f.port ? 0.15 : 1.005) && C[f.id] !== 'heavy') C[f.id] = f.t;
      if (f.t === 'heavy' && !O[f.id]) for (let i = 0; i <= 6; i++) {
        const m = at(a + ((b - a) * i) / 6);
        if (mPtD(...m, P) > 1.005 && mPtD(...m, Q) > 1.005) {
          O[f.id] = 1;
          break;
        }
      }
    });
  });
}
/* { cover, obs, one: 1 = cover and obscured come from the same terrain feature, only one of them counts } */
function mCover(a, b) {
  const P = mPl(a),
    Q = mPl(b);
  if (!P || !Q) return null;
  return mMemo(`k${a.id}|${b.id}`, () => {
    const c = [Q.o.at.x, Q.o.at.y],
      out = plOut(Q.A),
      B = [plBox(P.A), plBox(Q.A)],
      box = [Math.min(B[0][0], B[1][0]), Math.min(B[0][1], B[1][1]), Math.max(B[0][2], B[1][2]), Math.max(B[0][3], B[1][3])],
      near = mSolids().filter(f => plNear(box, f.B));
    let best = null;
    for (const [x, y] of [[P.o.at.x, P.o.at.y], ...plOut(P.A)]) {
      const C = {},
        O = {},
        /* the side of the base that faces this point */
        T = out.filter(([u, v]) => (u - c[0]) * (x - c[0]) + (v - c[1]) * (y - c[1]) >= -0.02 * Q.R).map(([u, v]) => [c[0] + (u - c[0]) * 0.97, c[1] + (v - c[1]) * 0.97]);
      T.forEach(t => mLine([x, y, P.z + 0.05], [...t, Q.z + 0.05], P, Q, near, C, O));
      const cv = Object.values(C),
        ob = Object.keys(O),
        cover = cv.includes('heavy') ? 'heavy' : cv.length ? 'light' : 'none',
        one = cv.length && ob.length && !Object.keys(C).some(i => ob.some(j => j !== i)) ? 1 : 0,
        r = { cover, obs: ob.length > 0, one, w: (cover === 'none' ? 0 : cover === 'light' ? 2 : 2.5) + (ob.length ? 1 : 0) - (one ? 1 : 0) };
      if (!best || r.w < best.w) best = r;
      if (!r.w) break;
    }
    return best;
  });
}
/* ---------- the conditions of a shot ---------- */
/* boxes that the files of the teams draw themselves (dOpt): [team, key, attack s / f / '' = both, side 0 roller of the attack dice / 1 / 2 = both, condition in words or as a function (own operative, the other one, context)];
   a team with ! in front is the team of the opponent of this side */
const mTpl = (s, k) => alive(s).filter(o => o.tpl === k && inKz(o));
const mNear = (l, o, n) => mAny(l.filter(x => x !== o).map(x => (mUp(x) ? mDist(x, o) <= n + 0.005 : null)));
const mNot = v => (v == null ? null : !v);
const MHAND = [
  ['death-korps', 'terr', 'f', 0, 'it is wholly within your territory'],
  ['death-korps', 'prm', '', 2, (o, x, c) => mNear(mTpl(c.s, 'dkze'), o, 3)],
  ['death-korps', 'spt', 's', 0, (o, x, c) => mNear(mTpl(c.s, 'dksp'), o, 3)],
  ['vespid-stingwings', 'oc1', 's', 0, (o, x) => (o.at.z || 0) - (x.at.z || 0) >= 0.95],
  ['vespid-stingwings', 'gr6', 's', 1, (o, x) => mDist(o, x) <= 6.005],
  ['vespid-stingwings', 'aeg', 's', 0, (o, x, c) => mAny(mTpl(c.s, 'vsdr').map(q => (mUp(q) ? mAll([mDist(q, o) <= 6.005, mVis(q, o), mVis(q, x), mNot(mAny(foeOps(c.s).map(y => (mUp(y) ? mCtl(mPl(q), mPl(y)) : null))))]) : null)))],
  ['!raveners', 'crest', '', 2, (o, x, c) => mNear(mTpl(sideOf(x), 'rvpr'), o, 3)],
  ['xv26-stealth-battlesuits', 'xv3', 's', 1, (o, x) => mDist(o, x) <= 3.005],
  ['sanctifiers', 'stw', '', 2, (o, x, c) => mNot(mNear(alive(c.s).filter(inKz), o, 6))],
  ['sanctifiers', 'cvf', 's', 1, (o, x, c) => mAll([mDist(o, x) > 6.005, o.tpl === 'salv' || mNear(mTpl(c.s, 'salv'), o, 6)])],
  ['sanctifiers', 'sch', '', 2, (o, x, c) => o.tpl === 'drill' || mNear(mTpl(c.s, 'drill'), o, 6)],
  ['!plague-marines', 'cont', '', 2, (o, x) => mNear(alive(sideOf(x)).filter(y => inKz(y) && isTeamOp(y) && ((o.tok || {}).poison || y.tpl === 'icon')), o, 3)],
];
function mHand(w) {
  const d = D(),
    c = rCtx(w),
    o = dOp(w),
    x = dOp(1 - w);
  MHAND.forEach(([t, k, m, sd, f]) => {
    const foe = t[0] === '!';
    if (teamOf(sideOf(foe ? x : o)) !== t.slice(foe ? 1 : 0) || (m && m !== d.mode[0]) || (sd < 2 && sd !== w)) return;
    const v = typeof f === 'string' ? (mSay(f, c) || { ok: null }).ok : f(o, x, c);
    if (v != null) dOpt(w)[k] = v;
  });
}
/* filled in once for each target and each change on the map; what the player changes afterwards stays */
function mFill() {
  const d = D(),
    c = d.cond,
    a = dOp(0),
    b = dOp(1);
  if (!mOn() || !mUp(a) || !mUp(b)) return;
  const k = [d.mode, a.id, b.id, JSON.stringify([a.at, b.at, (g().tmk || []).filter(m => /bar/.test(m.k))])].join('|');
  if (c.mq === k) return;
  c.mq = k;
  /* boxes ticked for another target are measured again */
  [0, 1].forEach(w => {
    const T = RULES[teamOf(w ? d.ds : d.as)] || [],
      x = rCtx(w);
    rList(w, 1).forEach(e => !e.vars && rAsk(e, x) && mSay(rAsk(e, x), x) && delete dOpt(w)[rKey(T, e)]);
  });
  mHand(0);
  mHand(1);
  if (d.mode !== 'shoot') return;
  const v = mCover(a, b),
    h = (a.at.z || 0) - (b.at.z || 0);
  Object.assign(c, { cq: 1, cover: v.cover, obs: v.obs && !v.one, near2: mDist(a, b) <= 2.005, van: h >= 3.95 ? 2 : h >= 1.95 ? 1 : 0 });
}
/* Range of a weapon, 0 = no limit */
const mRng = w => +((/^Range (\d+)/.exec((w.x || []).find(x => /^Range /.test(x)) || '') || [])[1] || (w.r || {}).rng || 0);
/* what the map says about the target, above the conditions */
function mShotHtml() {
  const a = dOp(0),
    b = dOp(1);
  if (!mOn() || !a || !b || (!a.at && !b.at)) return '';
  const old = [a, b].filter(o => !mUp(o));
  if (old.length) return `<p class="hint">${old.map(o => esc(o.name) + (o.at ? ' has moved since it was placed' : ' is not on the map')).join(', ')}: the map cannot answer.</p>${mAgain(old[0])}`;
  const v = mVis(a, b),
    c = mCover(a, b),
    r = mRng(D().aw),
    n = mDist(a, b);
  return `<p class="sm mpl"><b>From the map:</b> ${mNum(n)} away${r ? (n > r + 0.005 ? `, <b class="mno">out of Range ${r}"</b>` : `, within Range ${r}"`) : ''}, ${v ? 'visible' : v === false ? '<b class="mno">not visible</b>' : 'hardly visible, check it on the table'}. Cover, obscured and Vantage are filled in below; you can change them.${c.one ? ' The same terrain feature gives cover and obscures: the defender can choose obscured instead.' : ''}</p>`;
}
const mAgain = o => `<button type="button" class="mini" data-a="pl-go" data-v="${esc(sideOf(o) + '|' + POSK + o.id)}">Place ${esc(o.name)} on the map</button>`;
/* short text behind a name in a list of operatives: the distance to the active one (or to `from`) */
function mTag(o, from) {
  const a = from || (mOn() && g().act ? actOp() : null);
  if (!mOn() || !a || a === o) return '';
  const d = mDist(a, o);
  return d == null ? '' : ` · ${mNum(d)}${mVis(a, o) === false ? ', not visible' : ''}`;
}
/* ---------- conditions in words: "the target is within 6\"", "it is visible to and within 3\" of the Icon Bearer" ---------- */
/* markers of player s by name; objective: the objective markers */
const mMk = (m, n, R, k) => ({ m: k, n, A: plFoot(R ? { R } : { R: PLR }, m), z: m.z || 0 });
const mObj = () => mkNow().filter(m => !m.off).map(m => mMk(m, m.n, PLM, 'obj' + m.i));
const mOwnMk = (s, ok) => tmkOn().filter(({ m, M }) => m.s === s && !M.b && ok(M)).map(({ m, M }) => Object.assign(mMk(m, M.n, 0, s + m.k), { A: plFoot(M, m) }));
/* yes, no or null of several answers */
const mAny = l => (l.includes(true) ? true : l.includes(null) ? null : false);
const mAll = l => (l.includes(false) ? false : l.includes(null) ? null : true);
/* what a name in a condition means: { l places, miss: 1 = somebody it could mean has no place }, null = not understood */
function mRef(t, c) {
  const S0 = l => ({ l: l.map(mPl).filter(Boolean), miss: l.some(o => !mUp(o)) }),
    own = alive(c.s).filter(inKz);
  if (/^(it|its position)$/.test(t)) return c.o ? S0([c.o]) : null;
  if (t === 'the target') return S0([dOp(1)].filter(Boolean));
  if (t === 'the shooter' || t === 'the operative that shoots') return S0([dOp(0)].filter(Boolean));
  if (t === 'the enemy operative') return c.x ? S0([c.x]) : null;
  if (/^(your other operatives|another operative|one of your other operatives)$/.test(t)) return S0(own.filter(o => o !== c.o));
  if (t === 'one of your operatives') return S0(own);
  if (/^(all |an )?enemy operatives?$/.test(t)) return S0(foeOps(c.s));
  if (t === 'an objective marker') return { l: mObj() };
  if (t === 'an objective/mission marker') return { l: mObj().concat(mOwnMk(c.s, M => !!M.ev)) };
  /* the marker that a ploy has selected (rules/control) */
  if (t === 'the selected marker') {
    const l = mObj().filter(q => ctlL(c.s).some(e => e.sel && ctlSel(c.s, e, q)));
    return l.length ? { l } : null;
  }
  if (t === 'another operative (no drone)') return S0(own.filter(o => o !== c.o && !isDrone(c.s, o)));
  if (/^(all |the )?enemy operatives it is visible to$/.test(t)) return S0(foeOps(c.s).filter(o => !mUp(o) || mVis(o, c.o) !== false));
  const mk = /^(?:the|your|a) (?:selected )?(.+) marker$/.exec(t);
  if (mk) {
    const l = mOwnMk(c.s, M => M.n.toLowerCase().replace(/ marker.*$/, '') === mk[1]);
    return l.length ? { l } : null;
  }
  const n = /^(?:the |an? friendly |another friendly |one of your |your |an? )?([^"(),]+?)( operatives)?$/.exec(t);
  if (!n) return null;
  const w = n[1].replace(/s$/, ''),
    l = own.filter(o => (/^another/.test(t) ? o !== c.o : true) && [(tplOf(c.s, o) || {}).n || '', o.name].some(x => new RegExp('(^|[ -])' + w.replace(/[^a-z -]/g, '.') + '($|[ -])').test(x.toLowerCase())));
  return l.length ? S0(l) : null;
}
/* one plain condition: { ok, d: the distance it depends on }, null = the map cannot tell */
function mOne(t, c) {
  let m;
  if ((m = /^(it|the target|the enemy operative) contests (an objective marker|an objective\/mission marker)$/.exec(t))) {
    const A = mRef(m[1], c),
      B = mRef(m[2], c);
    return A && B && !A.miss && A.l.length ? { ok: mAny(B.l.map(q => mCtl(A.l[0], q))) } : null;
  }
  if ((m = /^(it|the target|the enemy operative) is (?:wholly within|in) (your territory|the territory of your opponent|(?:the )?opponent's territory|enemy territory)$/.exec(t))) {
    const A = mRef(m[1], c),
      z = c.s < 2 && plZone(m[2] === 'your territory' ? c.s : 1 - c.s);
    return A && !A.miss && A.l.length && z ? { ok: plWithin(A.l[0].A, z, 0) } : null;
  }
  if ((m = /^(it|the enemy operative) is at least (\d+)" (higher|lower) than (the killzone floor|it)$/.exec(t))) {
    const A = mRef(m[1], c),
      B = m[4] === 'it' ? mRef('it', c) : { l: [{ z: 0 }] };
    if (!A || !B || A.miss || B.miss || !A.l.length || !B.l.length) return null;
    const h = (A.l[0].z - B.l[0].z) * (m[3] === 'lower' ? -1 : 1);
    return { ok: h >= m[2] - 0.05 };
  }
  if (/^(it is|the target is) in cover from the perspective of the target$/.test(t)) {
    const v = dOp(1) && mCover(dOp(1), c.o);
    return v ? { ok: v.cover !== 'none' && mDist(dOp(1), c.o) > 2.005 } : null;
  }
  if (/^light or heavy terrain is within control range of it$/.test(t)) {
    const A = mPl(c.o);
    return A ? { ok: mSolids().some(f => plGap(A.A, f) <= 1.005) } : null;
  }
  if (/^a part of the base of the target is underneath vantage terrain$/.test(t)) {
    const A = dOp(1) && mPl(dOp(1));
    return A ? { ok: plGeo().F.some(f => f.z0 > A.z + 1 && plOut(A.A).some(p => vpIn(p[0], p[1], f.P))) } : null;
  }
  if (!(m = /^(.+?) is (visible to and )?(within|more than) (?:(\d+)"|control range)(?: (?:of|from) (.+)| away)?$/.exec(t))) return null;
  const A = mRef(m[1], c),
    one = /^(it|the target|the shooter|the enemy operative)$/.test(m[1]),
    /* without a second name: to the other operative of the attack */
    B = m[5] ? mRef(m[5], c) : c.o && c.x ? mRef(one && m[1] !== 'it' ? (mRef(m[1], c) || { l: [] }).l.some(p => p.o === c.o) ? 'the enemy operative' : 'it' : one ? 'the enemy operative' : 'it', c) : null;
  if (!A || !B || !A.l.length || A.miss) return null;
  const P = A.l[0],
    n = +m[4] || 1,
    more = m[3] === 'more than',
    L = B.l.map(Q => {
      const d = P.o && P.o === Q.o ? 0 : mGap(P, Q);
      if (more) return [d > n + 0.005, d];
      if (!m[4]) return [P.o ? mCtl(P, Q) : Q.o ? mCtl(Q, P) : null, d];
      return [d <= n + 0.005 && (!m[2] || (Q.o ? mSeeM(Q, P) : null)), d];
    }),
    ok = more ? mAll(L.map(x => x[0]).concat(B.miss ? null : [])) : mAny(L.map(x => x[0]).concat(B.miss ? null : []));
  if (!L.length) return B.miss ? null : { ok: more };
  /* the closest one, or the closest one that fulfils it */
  const s = L.filter(x => x[0] === ok).sort((x, y) => x[1] - y[1])[0];
  return ok == null || !s ? null : { ok, d: s[1], n };
}
const mSeeM = (Q, P) => mMemo(`v${Q.o.id}|${P.o ? P.o.id : P.m}`, () => mSee(Q, P));
/* a condition as the rules lists write it (ask); c = rCtx(side). "a or b": the second half can leave out the subject */
function mSay(txt, c) {
  if (!mOn() || !c.o) return null;
  const t = txt
    .toLowerCase()
    .replace(/ \((ceaseless|injured has no effect|5 tokens: seek|cover save)\)$/, '')
    .replace(/an objective marker or (your|one of your) mission markers?/, 'an objective/mission marker')
    .replace('within its control range', 'within control range of it');
  if (/, |^use|once per/.test(t)) return null;
  return mMemo(`t${c.o.id}|${c.x ? c.x.id : ''}|${c.side}|${dOp(0) ? dOp(0).id : ''}|${t}`, () => {
    const all = mOne(t, c);
    if (all || !/ or | and /.test(t)) return all;
    const both = / and (?!within)/.test(t.replace(/visible to and /g, '')),
      p = t.split(both ? / and (?!within)/ : ' or '),
      sj = /^(it|the target|the enemy operative|the shooter) (is|contests)/.exec(p[0]) || /^(it|the target)$/.exec(p[0]);
    if (p.length !== 2 || !sj) return null;
    const verb = /^.+? contests .+$/.exec(p[1]) ? p[1].replace(/^.+? contests/, 'contests') : '',
      a = sj[2] ? p[0] : verb && `${p[0]} ${verb}`,
      b = /^(it|the target|the enemy operative|the shooter) /.test(p[1]) ? p[1] : /^(within|more than|wholly|in |visible)/.test(p[1]) ? `${sj[1]} is ${p[1]}` : sj[2] === 'contests' ? `${sj[1]} contests ${p[1]}` : p[0].replace(/ (of|from) .+$/, (_, w) => ` ${w} ${p[1]}`);
    if (!a) return null;
    const R = [mOne(a, c), mOne(b, c)],
      ok = (both ? mAll : mAny)(R.map(r => (r ? r.ok : null)));
    return ok == null ? null : Object.assign({}, R.find(r => r && r.ok === ok), { ok });
  });
}
/* ---------- boxes ---------- */
/* is the box of this condition ticked? What the player taps wins over the map; v = value of the box, undefined = not touched */
const mTick = (v, txt, c) => (v != null ? !!v : ((txt && mSay(txt, c)) || {}).ok === true);
const mWhy = r => (r && r.d != null ? `${mNum(r.d)}${Math.abs(r.d - r.n) < 0.15 ? ', close: check it on the table' : ''}` : r ? 'from the map' : '');
/* L = [{ k name of the field, v value, n rule, t condition, i its info button }]: open boxes for what applies or cannot be measured, one folded line for the rest */
function mBoxes(L, c) {
  const h = [],
    no = [];
  L.forEach(e => {
    const r = mSay(e.t, c),
      x = `<label class="ckl"><input type="checkbox" data-df="${e.k}" ${mTick(e.v, e.t, c) ? 'checked' : ''}> ${esc(e.n)}: ${esc(e.t)}${r ? ` <span class="mpt">${mWhy(r)}</span>` : ''} ${e.i || ''}</label>`;
    (r && !r.ok && !e.v ? no : h).push(x);
  });
  return h.join('') + (no.length ? `<details class="mnd" data-k="mno" ${OPEN.has('mno') ? 'open' : ''}><summary>${no.length} rule${no.length > 1 ? 's do' : ' does'} not apply according to the map</summary>${no.join('')}</details>` : '');
}

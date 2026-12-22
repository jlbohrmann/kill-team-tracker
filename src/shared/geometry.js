/* v17: door openings in ruin walls widened to 1.75" (a 40mm base fits), 1-2 cell slits in wall lines closed,
   hatchway / breach clusters found for labels. rects: [x0,y0,x1,y1,type,piece] in inches on a 0.25" grid. */
function doorFix(rects, widen) {
  const Q = 4,
    C = new Map(),
    key = (i, j) => i + ',' + j,
    doors = [];
  let id = null;
  {
    const H = rects.filter(r => r[4] === 'D' || r[4] === 'B'),
      grp = [];
    H.forEach(r => {
      const g = grp.find(
        G => G.t === r[4] && G.r.some(q => r[0] <= q[2] + 0.05 && q[0] <= r[2] + 0.05 && r[1] <= q[3] + 0.05 && q[1] <= r[3] + 0.05),
      );
      if (g) g.r.push(r);
      else grp.push({ t: r[4], r: [r] });
    });
    grp.forEach(G => {
      const x0 = Math.min(...G.r.map(r => r[0])),
        y0 = Math.min(...G.r.map(r => r[1])),
        x1 = Math.max(...G.r.map(r => r[2])),
        y1 = Math.max(...G.r.map(r => r[3]));
      doors.push({ x: (x0 + x1) / 2, y: (y0 + y1) / 2, k: G.t === 'D' ? 'h' : 'b', w: Math.max(x1 - x0, y1 - y0) });
    });
  }
  if (!rects.length || rects.some(r => [0, 1, 2, 3].some(k => Math.abs(r[k] * Q - Math.round(r[k] * Q)) > 1e-6)))
    return { r: rects, d: doors };
  rects.forEach(r => {
    id = r[5];
    for (let i = Math.round(r[0] * Q); i < Math.round(r[2] * Q); i++)
      for (let j = Math.round(r[1] * Q); j < Math.round(r[3] * Q); j++) C.set(key(i, j), r[4]);
  });
  if (!widen) return { r: rects, d: doors };
  let ch = false;
  for (const vert of [0, 1]) {
    const A = (u, v) => (vert ? C.get(key(v, u)) : C.get(key(u, v))),
      Wv = (u, v) => A(u, v) === 'W';
    const set = (u, v, t) => {
      const k = vert ? key(v, u) : key(u, v);
      if (t) C.set(k, t);
      else C.delete(k);
      ch = true;
    };
    let u0 = 1e9,
      u1 = -1e9,
      v0 = 1e9,
      v1 = -1e9;
    C.forEach((t, k) => {
      const [i, j] = k.split(',').map(Number);
      const u = vert ? j : i,
        v = vert ? i : j;
      if (u < u0) u0 = u;
      if (u > u1) u1 = u;
      if (v < v0) v0 = v;
      if (v > v1) v1 = v;
    });
    for (let v = v0; v <= v1; v++)
      for (let u = u0 + 1; u <= u1; u++) {
        if (!Wv(u - 1, v) || Wv(u, v)) continue;
        let e = u;
        while (e <= u1 && !Wv(e, v) && e - u < 5) e++;
        if (e > u1 || !Wv(e, v)) continue;
        const n = e - u;
        if (n > 4) continue;
        if (!(Wv(u - 2, v) || Wv(e + 1, v))) continue;
        let ok = true;
        for (let w = u; w < e; w++) if (Wv(w, v - 1) || Wv(w, v + 1)) ok = false;
        if (!ok) continue;
        const T = [];
        for (let w = u; w < e; w++) T.push(A(w, v));
        if (T.every(t => t == null)) {
          const take = c => Wv(c, v) && !Wv(c, v - 1) && !Wv(c, v + 1);
          let cl = 0,
            cr = 0;
          for (let w = u - 1; take(w) && Wv(w - 1, v); w--) cl++;
          for (let w = e; take(w) && Wv(w + 1, v); w++) cr++;
          const need = Math.max(0, 7 - n);
          let l = Math.min(Math.floor(need / 2), cl),
            r = Math.min(need - l, cr);
          l = Math.min(need - r, cl);
          for (let w = 1; w <= l; w++) set(u - w, v, null);
          for (let w = 0; w < r; w++) set(e + w, v, null);
          const a = u - l,
            b = e + r,
            uc = (a + b) / 2 / Q,
            vc = (v + 0.5) / Q;
          doors.push({ x: vert ? vc : uc, y: vert ? uc : vc, k: 'd', w: (b - a) / Q, vert });
          u = b;
        } else if (n <= 2 && T.every(t => t === 'T' || t === 'V')) {
          for (let w = u; w < e; w++) set(w, v, 'W');
        }
      }
  }
  if (!ch) return { r: rects, d: doors };
  const out = [],
    rows = new Map(),
    runs = [],
    ix = new Set(),
    used = new Set();
  C.forEach((t, k) => {
    const [i, j] = k.split(',').map(Number);
    if (!rows.has(j)) rows.set(j, []);
    rows.get(j).push([i, t]);
  });
  rows.forEach((L, j) => {
    L.sort((p, q) => p[0] - q[0]);
    let s = null;
    const fl = () => {
      if (s) {
        runs.push([s.i, s.e, s.t, j]);
        ix.add(s.i + ',' + s.e + ',' + s.t + ',' + j);
      }
    };
    L.forEach(([i, t]) => {
      if (s && s.t === t && s.e === i) s.e++;
      else {
        fl();
        s = { i, e: i + 1, t };
      }
    });
    fl();
  });
  runs.sort((a, b) => a[3] - b[3] || a[0] - b[0]);
  runs.forEach(([i, e, t, j]) => {
    const k0 = i + ',' + e + ',' + t + ',';
    if (used.has(k0 + j)) return;
    let k = j + 1;
    while (ix.has(k0 + k) && !used.has(k0 + k)) {
      used.add(k0 + k);
      k++;
    }
    out.push([i / Q, j / Q, e / Q, k / Q, t, id]);
  });
  return { r: out, d: doors };
}

/* v17: back-to-front order per object (box) instead of per face: objects separated along an axis are ordered by
   which side the eye is on, so faces no longer swap order (flicker) while rotating. Faces carry ob={a:[x0,y0,z0,x1,y1,z1]}. */
function dSort(F, E) {
  const obs = [],
    idx = new Map();
  for (const f of F) {
    const o = f.ob || f;
    let q = idx.get(o);
    if (q === undefined) {
      q = obs.length;
      idx.set(o, q);
      obs.push({ a: f.ob ? f.ob.a : null, f: [], r: [1e9, 1e9, -1e9, -1e9], d: -1e9 });
    }
    const O = obs[q];
    O.f.push(f);
    if (f.d > O.d) O.d = f.d;
    for (const p of f.P) {
      if (p[0] < O.r[0]) O.r[0] = p[0];
      if (p[1] < O.r[1]) O.r[1] = p[1];
      if (p[0] > O.r[2]) O.r[2] = p[0];
      if (p[1] > O.r[3]) O.r[3] = p[1];
    }
  }
  const n = obs.length,
    ind = new Int32Array(n),
    nx = obs.map(() => []),
    ep = 1e-3;
  const rel = (A, B) => {
    if (!A || !B) return 0;
    for (let k = 0; k < 3; k++) {
      if (A[k + 3] <= B[k] + ep) {
        if (E[k] >= B[k] - ep) return 1;
        if (E[k] <= A[k + 3] + ep) return -1;
      }
      if (B[k + 3] <= A[k] + ep) {
        if (E[k] >= A[k] - ep) return -1;
        if (E[k] <= B[k + 3] + ep) return 1;
      }
    }
    return 0;
  };
  for (let i = 0; i < n; i++) {
    const ri = obs[i].r;
    for (let j = i + 1; j < n; j++) {
      const rj = obs[j].r;
      if (ri[2] < rj[0] || rj[2] < ri[0] || ri[3] < rj[1] || rj[3] < ri[1]) continue;
      const r = rel(obs[i].a, obs[j].a);
      if (r === 1) {
        nx[i].push(j);
        ind[j]++;
      } else if (r === -1) {
        nx[j].push(i);
        ind[i]++;
      }
    }
  }
  const done = new Uint8Array(n),
    out = [];
  for (let c = 0; c < n; c++) {
    let b = -1;
    for (let i = 0; i < n; i++) if (!done[i] && !ind[i] && (b < 0 || obs[i].d > obs[b].d)) b = i;
    if (b < 0) for (let i = 0; i < n; i++) if (!done[i] && (b < 0 || obs[i].d > obs[b].d)) b = i;
    done[b] = 1;
    nx[b].forEach(j => ind[j]--);
    const O = obs[b];
    if (O.f.length > 1) O.f.sort((p, q) => q.d - p.d);
    for (const f of O.f) out.push(f);
  }
  return out;
}
const obTag = (F, n0, a) => {
  const o = { a };
  for (let k = n0; k < F.length; k++) F[k].ob = o;
};

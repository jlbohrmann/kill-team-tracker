/* shared/sight: Does a straight line hit a Volkus piece? The shapes with their windows, gaps and broken edges come from volkus-pieces.js. Used by the map (rules/measure) and by tools/los.cjs */
/* board point -> point of the piece */
const vpBack = (q, x, y) => {
  const [w, d] = VPC[q.id].sz,
    a = x - q.x,
    b = y - q.y,
    k = (((Math.round((q.r || 0) / 90) % 4) + 4) % 4);
  const [u, v] = [[a, b], [b, -a], [-a, -b], [-b, a]][k];
  return [u + w / 2, v + d / 2];
};
/* does the line a-b (points of the piece, [x, y, z]) hit part p? for control range doors do not hide anybody (x = 1), nor do parts of a stronghold that are less than 2" high (x = 2) */
function vpHit(p, a, b, x) {
  if (x > 1 && !p.fl && (p.k === 'w' ? Math.max(...p.o.map(v => v[1])) : p.z[1]) < 2) return false;
  const X = p.k === 'w' ? (p.ax === 'x' ? 0 : 1) : -1;
  const lo = X < 0 ? [0, 0, p.z[0]] : null,
    clip = (k, l, h, t) => {
      const d = b[k] - a[k];
      if (Math.abs(d) < 1e-9) return a[k] > l && a[k] < h ? t : null;
      let u = (l - a[k]) / d,
        v = (h - a[k]) / d;
      if (u > v) [u, v] = [v, u];
      const r = [Math.max(t[0], u), Math.min(t[1], v)];
      return r[0] < r[1] ? r : null;
    };
  const t = X < 0 ? clip(2, lo[2], p.z[1], [0, 1]) : clip(1 - X, p.a[0], p.a[1], [0, 1]);
  if (!t) return false;
  const len = Math.hypot(b[0] - a[0], b[1] - a[1], b[2] - a[2]) * (t[1] - t[0]),
    n = Math.max(3, Math.min(200, Math.ceil(len / 0.04)));
  for (let i = 0; i <= n; i++) {
    const s = t[0] + ((t[1] - t[0]) * i) / n,
      c = [0, 1, 2].map(k => a[k] + (b[k] - a[k]) * s);
    if (X < 0) {
      const f = (c[2] - p.z[0]) / (p.z[1] - p.z[0]);
      if (vpIn(c[0], c[1], p.b.map((v, j) => [v[0] + (p.t[j][0] - v[0]) * f, v[1] + (p.t[j][1] - v[1]) * f]))) return true;
    } else {
      const u = c[X],
        z = c[2];
      if (x && p.gate && u > p.gate[0] && u < p.gate[2] && z < p.gate[3]) continue;
      if (vpIn(u, z, p.o) && !p.h.some(h => vpIn(u, z, h))) return true;
      if (Math.abs(c[1 - X] - (p.a[0] + p.a[1]) / 2) < 0.04 && p.b.some(r => u > r[0] && u < r[2] && z > r[1] && z < r[3])) return true;
    }
  }
  return false;
}
/* the letter of the first placed piece that the line a-b crosses, null = free. P = [{id, x, y, r, z}] */
function vpBlocked(P, a, b, x) {
  for (const q of P) {
    const A = [...vpBack(q, a[0], a[1]), a[2] - q.z],
      B = [...vpBack(q, b[0], b[1]), b[2] - q.z],
      [w, d] = VPC[q.id].sz;
    if (Math.max(A[0], B[0]) < -0.1 || Math.min(A[0], B[0]) > w + 0.1 || Math.max(A[1], B[1]) < -0.1 || Math.min(A[1], B[1]) > d + 0.1) continue;
    if (VPC[q.id].parts.some(p => vpHit(p, A, B, x && (/[AB]/.test(q.id) ? 2 : 1)))) return q.id;
  }
  return null;
}

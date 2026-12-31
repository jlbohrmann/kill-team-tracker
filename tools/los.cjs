#!/usr/bin/env node
/* Lines of sight through the Volkus pieces (src/shared/volkus-pieces.js).
   node tools/los.cjs --check                        parts of one piece must not overlap and must stay inside its footprint
   node tools/los.cjs MAP x,y[,z] x,y[,z] [head]     how much of a model at the second point a model at the first one sees on a map
   As module: {pieces(map), blocked(P, a, b), visible(P, a, b)}; a and b = {x, y, z (floor height), h (model height, 1.8), r (base radius, 0.79)} */
const fs = require('fs'),
  path = require('path'),
  SRC = path.join(__dirname, '..', 'src');
const src = f => fs.readFileSync(path.join(SRC, 'shared', f + '.js'), 'utf8');
const { VPC, vpBlocked: blocked } = new Function(['volkus-pieces', 'volkus-detail', 'sight'].map(src).join('\n') + ';return {VPC,vpBlocked}')();
const OFF = {};
for (const m of fs.readFileSync(path.join(SRC, 'killzones/volkus.js'), 'utf8').matchAll(/^\s*OFFL2?\['([^']+)'\] = (\{.*\});$/gm)) OFF[m[1]] = new Function('return ' + m[2])();
const pieces = m => (Array.isArray(m) ? m : OFF[m].p).map(([id, x, y, r, z]) => ({ id, x, y, r: r || 0, z: z || 0 }));
/* share of the target (points on its body and base) seen from the head of the other model */
function visible(P, a, b) {
  const e = [a.x, a.y, (a.z || 0) + (a.h || 1.8) - 0.05],
    h = b.h || 1.8,
    R = b.r || 0.79,
    by = {};
  let n = 0,
    s = 0;
  for (const [f, r] of [[0.05, 1], [0.3, 0.6], [0.6, 0.65], [0.95, 0.35]])
    for (let k = 0; k < 12; k++) {
      const w = (k * Math.PI) / 6;
      const t = blocked(P, e, [b.x + R * r * Math.cos(w), b.y + R * r * Math.sin(w), (b.z || 0) + h * f]);
      n++;
      if (t) by[t] = (by[t] || 0) + 1;
      else s++;
    }
  return { seen: s / n, by };
}
function check() {
  let bad = 0;
  for (const id in VPC) {
    const V = VPC[id],
      B = V.parts.map(p => {
        const P = p.k === 'w' ? p.o : p.b.concat(p.t),
          u = P.map(e => e[0]),
          v = P.map(e => e[1]),
          r = [Math.min(...u), Math.min(...v), Math.max(...u), Math.max(...v)];
        return p.k !== 'w' ? [r[0], r[1], p.z[0], r[2], r[3], p.fl ? p.z[0] : p.z[1]] : p.ax === 'x' ? [r[0], p.a[0], r[1], r[2], p.a[1], r[3]] : [p.a[0], r[0], r[1], p.a[1], r[2], r[3]];
      });
    B.forEach((a, i) => {
      if (a[0] < -0.03 || a[1] < -0.03 || a[3] > V.sz[0] + 0.06 || a[4] > V.sz[1] + 0.06) bad++, console.log(id, 'outside the footprint', i, a.map(v => +v.toFixed(2)).join());
      B.slice(i + 1).forEach((b, j) => {
        if ([0, 1, 2].every(k => a[k + 3] > b[k] + 1e-3 && b[k + 3] > a[k] + 1e-3)) bad++, console.log(id, 'overlap', i, i + 1 + j, a.map(v => +v.toFixed(2)).join(), '|', b.map(v => +v.toFixed(2)).join());
      });
    });
  }
  console.log(bad ? bad + ' problems' : 'OK: ' + Object.values(VPC).reduce((n, v) => n + v.parts.length, 0) + ' parts, no overlaps');
  return bad;
}
module.exports = { VPC, OFF, pieces, blocked, visible, check };
if (require.main === module) {
  const [m, a, b] = process.argv.slice(2);
  if (m === '--check') process.exit(check() ? 1 : 0);
  const pt = s => (([x, y, z]) => ({ x, y, z: z || 0 }))(s.split(',').map(Number));
  const r = visible(pieces(m), pt(a), pt(b));
  console.log(Math.round(r.seen * 100) + '% visible', JSON.stringify(r.by));
}

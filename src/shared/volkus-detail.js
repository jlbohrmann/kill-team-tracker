/* shared/volkus-detail: Surface detail of the 14 Volkus pieces: seams, rivets, pipes, hatches, door wheels, floor plates, loose stones */
/* Only drawing: nothing here changes the outline, height or gaps of a piece, so cover, movement and lines of sight stay as in volkus-pieces.js.
   Placed by hand after Herbert's reference models. Coordinates in inches of the piece: walls [u, z] (u along the wall), floors [x, y],
   pillars and tanks [s, z] with s = 0..1 across the side.
   Paint item: {t: kind, w: width, s: point lists}; kinds: l dark line, h light line, p pipe, e ribbed hose, r rivets (w = radius), f fill (c = colour).
   vpWallPaint / vpSolidPaint give the items of one side, already cut at the edges and windows; vpPaint draws them. */
const VPTONE = ['rgba(12,10,8,.24)', 'rgba(255,248,228,.13)', 'rgba(12,10,8,.5)', 'rgba(120,70,44,.55)', 'rgba(226,216,190,.5)'];
function vpRnd(s) {
  return () => {
    s = (s * 16807) % 2147483647;
    return s / 2147483647;
  };
}
const vpIn = (u, z, P) => {
  let c = false;
  for (let i = 0, j = P.length - 1; i < P.length; j = i++)
    if (P[i][1] > z !== P[j][1] > z && u < ((P[j][0] - P[i][0]) * (z - P[i][1])) / (P[j][1] - P[i][1]) + P[i][0]) c = !c;
  return c;
};
/* collects paint items inside the outline O without the holes H */
function vpPen(O, H = []) {
  const D = [],
    by = {},
    ok = (u, z) => vpIn(u, z, O) && !H.some(h => vpIn(u, z, h)),
    edges = [O, ...H].flatMap(L => L.map((a, i) => [a, L[(i + 1) % L.length]]));
  const put = (t, w, c) => {
    const k = t + w + (c == null ? '' : 'c' + c);
    if (!by[k]) D.push((by[k] = { t, w, c, s: [] }));
    return by[k].s;
  };
  /* the parts of a line that lie on the surface */
  const cut = P => {
    const out = [];
    let run = null;
    P.slice(1).forEach((q, i) => {
      const p = P[i],
        dx = q[0] - p[0],
        dy = q[1] - p[1],
        T = [0, 1];
      edges.forEach(([a, b]) => {
        const ex = b[0] - a[0],
          ey = b[1] - a[1],
          d = dx * ey - dy * ex;
        if (Math.abs(d) < 1e-9) return;
        const t = ((a[0] - p[0]) * ey - (a[1] - p[1]) * ex) / d,
          v = ((a[0] - p[0]) * dy - (a[1] - p[1]) * dx) / d;
        if (t > 0 && t < 1 && v >= 0 && v <= 1) T.push(t);
      });
      T.sort((a, b) => a - b);
      T.slice(1).forEach((t, j) => {
        const s = T[j],
          m = (s + t) / 2,
          at = k => [p[0] + dx * k, p[1] + dy * k];
        if (t - s < 1e-6) return;
        if (!ok(...at(m))) return void (run = null);
        if (!run) out.push((run = [at(s)]));
        run.push(at(t));
      });
    });
    return out;
  };
  const line = (t, w, P) => cut(P).forEach(s => put(t, w).push(s));
  const oval = (u, z, r, n = 16, rz = r) => Array.from({ length: n }, (_, k) => [u + Math.cos((k * 2 * Math.PI) / n) * r, z + Math.sin((k * 2 * Math.PI) / n) * rz]);
  const shut = P => [...P, P[0]];
  const cham = (u0, z0, u1, z1, c) => [[u0 + c, z0], [u1 - c, z0], [u1, z0 + c], [u1, z1 - c], [u1 - c, z1], [u0 + c, z1], [u0, z1 - c], [u0, z0 + c]];
  const pen = {
    D,
    l: (w, ...P) => line('l', w, P),
    h: (w, ...P) => line('h', w, P),
    p: (w, ...P) => line('p', w, P),
    e: (w, ...P) => line('e', w, P),
    r: (w, ...P) => P.forEach(q => ok(...q) && put('r', w).push([q])),
    f: (c, P) => P.every(q => ok(...q)) && put('f', 0, c).push(P),
    /* seam: groove with a light lower edge */
    seam: (...P) => {
      line('l', 0.035, P);
      line('h', 0.02, P.map(([u, z]) => [u + (P[0][0] === P[1][0] ? 0.028 : 0), z - (P[0][0] === P[1][0] ? 0 : 0.028)]));
    },
    row: (u0, u1, z, d, w = 0.022) => {
      const n = Math.max(1, Math.round((u1 - u0) / d));
      for (let i = 0; i <= n; i++) pen.r(w, [u0 + ((u1 - u0) * i) / n, z]);
    },
    col: (u, z0, z1, d, w = 0.022) => {
      const n = Math.max(1, Math.round((z1 - z0) / d));
      for (let i = 0; i <= n; i++) pen.r(w, [u, z0 + ((z1 - z0) * i) / n]);
    },
    ring: (w, u, z, r, n) => line('l', w, shut(oval(u, z, r, n))),
    rivring: (u, z, r, n) => pen.r(0.022, ...oval(u, z, r, n)),
    box: (u0, z0, u1, z1, c = 1, ch = 0) => {
      const P = cham(u0, z0, u1, z1, ch);
      pen.f(c, P);
      line('l', 0.016, shut(P));
    },
    cham: (u0, z0, u1, z1, c) => line('l', 0.013, shut(cham(u0, z0, u1, z1, c))),
    /* raised frame with rivets round a window (also round what is left of a broken one) */
    win: (u0, z0, u1, z1) => {
      line('h', 0.05, shut(cham(u0 - 0.035, z0 - 0.035, u1 + 0.035, z1 + 0.035, 0.12)));
      line('l', 0.018, shut(cham(u0 - 0.07, z0 - 0.07, u1 + 0.07, z1 + 0.07, 0.15)));
      [z0 - 0.05, z1 + 0.05].forEach(z => pen.row(u0 + 0.16, u1 - 0.16, z, 0.3));
      [u0 - 0.05, u1 + 0.05].forEach(u => pen.col(u, z0 + 0.16, z1 - 0.16, 0.3));
    },
    /* domed hatch */
    dome: (u, z, r, inner) => {
      const O = oval(u, z, r, 20);
      pen.f(0, oval(u + 0.03, z - 0.04, r, 20));
      pen.f(1, O);
      pen.f(1, oval(u - 0.08, z + 0.09, r * 0.62, 14));
      pen.f(1, oval(u - 0.1, z + 0.12, r * 0.35, 12));
      line('l', 0.02, shut(O));
      if (inner) pen.f(1, oval(u, z, 0.17, 12));
      pen.ring(0.025, u, z, inner ? 0.17 : 0.13, 12);
      if (!inner) {
        line('l', 0.02, [[u - 0.12, z], [u + 0.12, z]]);
        line('l', 0.02, [[u, z - 0.12], [u, z + 0.12]]);
      }
      pen.rivring(u, z, r + 0.12, 12);
    },
    /* fan behind a round frame */
    fan: (u, z, r) => {
      const O = oval(u, z, r, 24);
      O.forEach((p, i) => i % 2 === 0 && pen.f(i % 4 ? 1 : 0, [[u, z], p, O[i + 1], O[(i + 2) % 24]]));
      for (let i = 0; i < 24; i += 2) line('l', 0.012, [[u, z], O[i]]);
      line('l', 0.03, shut(O));
      line('h', 0.03, shut(oval(u, z, r + 0.045, 24)));
      pen.ring(0.02, u, z, 0.07, 8);
      pen.rivring(u, z, r + 0.05, 12);
    },
    /* cog frieze below a floor edge */
    cogs: (u0, u1, z) => {
      pen.f(0, [[u0, z], [u1, z], [u1, z + 0.2], [u0, z + 0.2]]);
      line('l', 0.02, [[u0, z], [u1, z]]);
      line('l', 0.03, [[u0, z + 0.2], [u1, z + 0.2]]);
      const n = Math.max(1, Math.round((u1 - u0) / 0.265));
      for (let i = 0; i < n; i++) {
        const u = u0 + ((i + 0.5) * (u1 - u0)) / n;
        pen.ring(0.025, u, z + 0.1, 0.065, 8);
        if (i) line('h', 0.03, [[u - (u1 - u0) / n / 2, z], [u - (u1 - u0) / n / 2, z + 0.2]]);
      }
    },
    /* oval door with a hand wheel, hinges and the lamp above it; the hose hangs on the side given */
    oval: (u, z0, z1, wz, hs) => {
      const P = cham(u - 0.6, z0, u + 0.6, z1, 0.38);
      line('l', 0.03, shut(P));
      line('h', 0.02, shut(cham(u - 0.56, z0 + 0.04, u + 0.56, z1 - 0.04, 0.36)));
      line('l', 0.014, shut(cham(u - 0.3, z0 + 0.2, u + 0.3, z1 - 0.2, 0.16)));
      [-0.46, 0.46].forEach(d => pen.col(u + d, z0 + 0.45, z1 - 0.45, 0.24));
      [z0 + 0.1, z1 - 0.1].forEach(z => pen.row(u - 0.2, u + 0.2, z, 0.2));
      hs.forEach(z => [-0.38, 0.38].forEach(d => pen.box(u + d - 0.06, z - 0.045, u + d + 0.06, z + 0.045, 2)));
      pen.f(0, oval(u, wz, 0.2, 14));
      line('p', 0.06, shut(oval(u, wz, 0.18, 14)));
      line('p', 0.035, [[u - 0.12, wz - 0.12], [u + 0.12, wz + 0.12]]);
      line('p', 0.035, [[u - 0.12, wz + 0.12], [u + 0.12, wz - 0.12]]);
    },
    lamp: (u, z, dir, low) => {
      line('p', 0.17, [[u - 0.36, z], [u + 0.36, z]]);
      [-0.3, -0.1, 0.1, 0.3].forEach(d => line('l', 0.02, [[u + d, z - 0.085], [u + d, z + 0.085]]));
      line('p', 0.05, [[u + dir * 0.36, z], [u + dir * 0.55, z - 0.06], [u + dir * 0.68, z - 0.3], [u + dir * 0.74, z - 0.8], [u + dir * 0.75, low]]);
    },
    grille: (u0, z0, u1, z1) => {
      pen.box(u0, z0, u1, z1, 1);
      for (let z = z0 + 0.09; z < z1 - 0.05; z += 0.075) line('l', 0.022, [[u0 + 0.05, z], [u1 - 0.05, z]]);
    },
    /* switch box with bolts */
    unit: (u0, z0, u1, z1) => {
      pen.box(u0, z0, u1, z1, 1);
      line('h', 0.02, [[u0, z1 - 0.01], [u1, z1 - 0.01]]);
      pen.r(0.02, [u0 + 0.04, z0 + 0.04], [u1 - 0.04, z0 + 0.04], [u0 + 0.04, z1 - 0.04], [u1 - 0.04, z1 - 0.04]);
    },
    arch: (u0, u1, z) => {
      const m = (u0 + u1) / 2,
        P = [[u0, 0], [u0, z - 0.42], [u0 + 0.05, z - 0.22], [m, z], [u1 - 0.05, z - 0.22], [u1, z - 0.42], [u1, 0]];
      pen.f(1, P.map(([a, b]) => [a, Math.max(b, 0.01)]));
      line('l', 0.03, P);
      line('h', 0.02, P.map(([a, b]) => [m + (a - m) * 1.1, b + 0.02]));
    },
    scar: (u, z, r = 0.12) => {
      line('l', 0.03, [[u - r, z - r * 0.2], [u, z], [u + r, z + r * 0.15]]);
      line('l', 0.03, [[u + r * 0.2, z - r], [u, z], [u - r * 0.25, z + r]]);
    },
  };
  return pen;
}
/* ---------- walls ---------- */
const VPWALL = (() => {
  /* strongholds: riveted plates between the buttresses. pan = panels [u0, u1], out = outer side */
  const hold = (p, pan, out, top = 7.5) => {
    pan.forEach(([a, b]) => {
      [1.25, 2.5, 4.25, 5.5].forEach(z => z < top && p.seam([a, z], [b, z]));
      [0.28, 1.17, 1.55, 2.42, 3.28, 5.45].forEach(z => p.row(a + 0.12, b - 0.12, z, 0.29));
      [a + 0.12, b - 0.12].forEach(u => {
        p.col(u, 0.5, 0.98, 0.24);
        p.col(u, 1.78, 2.2, 0.21);
        p.col(u, 3.6, 5.2, 0.29);
      });
      p.cham(a + 0.22, 0.36, b - 0.22, 1.1, 0.16);
      p.cham(a + 0.22, 1.62, b - 0.22, 2.34, 0.16);
      if (out) p.cogs(a + 0.12, b - 0.12, 2.77);
      else {
        p.l(0.02, [a, 2.88], [b, 2.88]);
        p.row(a + 0.12, b - 0.12, 2.7, 0.29);
      }
    });
  };
  /* ruins: large plates with a seam at 1.5" and 3" */
  const ruin = (p, u1, out, cog = []) => {
    [1.49, 3].forEach(z => p.seam([-0.1, z], [u1, z]));
    p.l(0.013, [-0.1, 3.23], [u1, 3.23]);
    p.l(0.013, [-0.1, 3.47], [u1, 3.47]);
    [0.28, 1.36, 1.6, 2.9, 3.16, 3.74].forEach(z => p.row(0.2, u1 - 0.2, z, 0.29));
    for (let u = 0.78; u < u1; u += 0.585) p.col(u, 0.57, 1.1, 0.27), p.col(u, 2.05, 2.65, 0.3);
    if (out) cog.forEach(([a, b]) => p.cogs(a, b, 3.23));
  };
  const A = [[0.78, 2.55], [3.12, 4.92], [5.5, 7.25]],
    Ay = [[0.7, 2.62], [3.2, 5.12]],
    B = [[0.7, 2.52], [3.1, 4.95], [5.5, 7.32]];
  /* key: piece, axis, 0 = wall near the zero edge / 1 = the opposite one; s = side seen (-1 or 1) */
  return {
    Ax0(p, s) {
      hold(p, A, s < 0, 3);
      [1.65, 4].forEach(u => {
        if (s > 0) {
          p.f(2, [[u - 0.1, 0.68], [u + 0.1, 0.68], [u + 0.14, 0.82], [u + 0.1, 0.96], [u - 0.1, 0.96], [u - 0.14, 0.82]]);
          [-0.08, 0, 0.08].forEach(d => p.h(0.03, [u + d, 0.7], [u + d, 0.94]));
        } else p.fan(u, 0.82, 0.17);
        p.ring(0.05, u, 0.82, 0.17, 12);
        p.rivring(u, 0.82, 0.24, 8);
      });
      if (s < 0) {
        p.p(0.09, [5.65, 1.93], [5.85, 1.93], [5.92, 1.86], [5.92, 0.4]);
        p.p(0.07, [5.65, 0.8], [5.66, 0.7], [6.95, 0.7]);
        p.p(0.07, [5.75, 0.46], [7.12, 0.46]);
        p.p(0.16, [6.2, 0.7], [6.68, 0.7]);
        p.p(0.16, [6.2, 0.46], [6.68, 0.46]);
        p.p(0.05, ...[0, 1, 2, 3, 4, 5, 6, 7, 8].map(k => [5.92 + 0.12 * Math.cos((k * Math.PI) / 4), 1.02 + 0.12 * Math.sin((k * Math.PI) / 4)]));
      }
    },
    Ax1(p, s) {
      hold(p, A, s > 0);
      p.win(1.18, 3.58, 2.3, 5.4);
      p.win(3.42, 3.58, 4.55, 5.4);
    },
    Ay0(p, s, gate) {
      if (gate) return p.oval(4.17, 0.15, 2.12, 1.17, [0.82, 1.1, 1.48]);
      hold(p, Ay, s < 0);
      p.win(1.05, 3.58, 2.2, 5.4);
      p.win(3.6, 3.58, 4.72, 5.4);
      p.lamp(4.1, 2.55, s > 0 ? -1 : 1, 1.3);
      if (s < 0) {
        p.unit(1.73, 0.82, 2.12, 1.12);
        p.scar(2, 0.98, 0.07);
        [1.8, 1.92, 2.05].forEach(u => p.p(0.04, [u, 0.8], [u, 0.52]));
        p.p(0.08, [1.7, 0.48], [2.16, 0.48]);
      }
    },
    Ay1(p, s) {
      hold(p, Ay, s > 0, 3);
      p.dome(1.65, 0.7, 0.39, s < 0);
      p.l(0.02, [3.86, 0.35], [3.86, 1.1]);
      p.l(0.02, [4.42, 0.35], [4.42, 1.1]);
      [1.35, 1.47].forEach(z => [[0.8, 2.5], [3.3, 5]].forEach(([a, b]) => p.row(a, b, z, 0.16, 0.016)));
    },
    Bx0(p, s) {
      hold(p, B, s < 0, 3);
      [[1.03, 2.2], [5.87, 7.02]].forEach(([a, b]) => p.win(a, 1.03, b, 2.4));
      p.fan(1.62, 0.68, 0.5);
      p.fan(6.44, 0.68, 0.5);
      if (s > 0) {
        p.arch(3.5, 3.95, 1.8);
        p.arch(4.1, 4.5, 1.8);
        p.box(3.54, 0.66, 3.9, 0.88, 0);
        p.box(3.54, 0.4, 3.9, 0.6, 0);
        p.box(3.72, 0.98, 3.9, 1.32, 1);
        p.unit(4.13, 0.82, 4.47, 1.06);
        p.e(0.09, [3.3, 1.85], [3.27, 1.05], [3.4, 0.95]);
        p.e(0.09, [3.38, 0.8], [3.25, 0.7], [3.24, 0]);
        p.e(0.09, [4.76, 1.65], [4.78, 0.75], [4.62, 0.56]);
        p.unit(2.2, 0.5, 2.45, 0.72);
        p.unit(7, 0.62, 7.25, 0.86);
      } else {
        [3.3, 3.65, 4, 4.35].forEach(u => p.l(0.02, [u, 0.42], [u, 1.08]));
        p.p(0.07, [4.7, 1.66], [4.7, 0.62], [4.76, 0.56], [4.95, 0.56]);
        [0.78, 1.05].forEach(z => p.ring(0.035, 4.7, z, 0.09, 10));
        p.unit(0.75, 0.62, 1.02, 0.86);
        p.unit(5.6, 0.5, 5.8, 0.82);
      }
    },
    Bx1(p, s, gate) {
      if (gate) {
        p.l(0.03, [3.42, 0], [3.42, 2.3], [3.52, 2.38], [4.48, 2.38], [4.58, 2.3], [4.58, 0]);
        p.h(0.02, [3.46, 0], [3.46, 2.28], [4.54, 2.28], [4.54, 0]);
        [3.5, 4.5].forEach(u => p.col(u, 0.12, 2.2, 0.26));
        p.row(3.6, 4.4, 2.33, 0.2);
        const Z = [[4.12, 0], [4.12, 0.42], [3.9, 0.55], [3.9, 0.72], [4.12, 0.9], [4.12, 1.05], [3.9, 1.2], [3.9, 1.4], [4.12, 1.52], [4.12, 1.7], [3.88, 1.82], [4.12, 1.95], [4.12, 2.28]];
        p.l(0.035, ...Z);
        p.h(0.02, ...Z.map(([u, z]) => [u + 0.03, z]));
        p.unit(4.28, 0.84, 4.46, 1.02);
        return;
      }
      hold(p, B, s > 0);
      p.win(1, 3.52, 2.2, 4.92);
      p.win(5.85, 3.52, 7, 5);
      if (s > 0) p.cogs(0.82, 2.4, 5.77);
      else p.row(0.8, 2.4, 5.95, 0.29);
      p.row(0.8, 2.2, 6.28, 0.29);
      p.row(0.8, 1.7, 6.9, 0.29);
      p.dome(1.6, 0.7, 0.46, s < 0);
      p.dome(6.4, 0.7, 0.46, s < 0);
      if (s > 0) {
        p.e(0.1, [5.57, 3.98], [5.6, 3.35]);
        p.e(0.1, [5.7, 3.92], [5.74, 3.35]);
      } else {
        p.unit(0.8, 6.55, 1.14, 6.85);
        p.p(0.06, [0.95, 6.85], [0.98, 7.02], [1.1, 7.06], [1.75, 7]);
        p.p(0.06, [1.08, 6.85], [1.2, 6.95], [1.5, 6.93], [1.85, 6.85]);
        p.unit(5.9, 3, 6.25, 3.36);
        p.unit(3.18, 3.75, 3.4, 4.2);
      }
    },
    By0(p, s) {
      hold(p, B, s < 0);
      p.win(5.85, 1.63, 7, 2.38);
      p.win(5.85, 3.52, 7, 4.93);
      p.dome(4, 0.7, 0.4, s > 0);
      p.win(1.1, 0.38, 2.2, 1.12);
      p.box(1.02, 0.3, 2.28, 1.2, 0, 0.14);
      [0.86, 0.58].forEach((z, i) => p.h(0.035, [1.05, z], [1.35, z], [1.5, z - (i ? 0.1 : -0.0) - 0.05], [1.9, z - (i ? 0.1 : 0) - 0.05], [2.02, z], [2.26, z]));
      [0.8, 0.5].forEach((z, i) => p.l(0.03, [1.05, z], [1.35, z], [1.5, z - 0.08], [1.9, z - 0.08], [2.02, z], [2.26, z]));
      if (s < 0) {
        p.cogs(6.1, 7.2, 5.77);
        p.grille(6.4, 0.42, 6.88, 1.06);
      } else {
        p.unit(5.6, 0.85, 5.88, 1.3);
        p.e(0.09, [5.5, 2.75], [5.6, 2.68], [5.63, 2.2], [5.66, 1.32]);
        [0.95, 1.05].forEach(z => p.p(0.06, [5.9, z], [7.32, z]));
        p.unit(5.62, 0.36, 5.86, 0.8);
        p.p(0.06, [5.88, 0.6], [6.4, 0.6], [6.55, 0.5], [6.58, 0]);
        p.unit(5.85, 3, 6.2, 3.36);
      }
    },
    By1(p, s) {
      hold(p, B, s > 0);
      p.win(5.85, 1.63, 7, 2.38);
      p.win(5.85, 3.9, 7, 5);
      if (s > 0) p.dome(4, 0.7, 0.4);
      p.cham(0.98, 0.26, 2.3, 1.2, 0.16);
      p.box(1.05, 0.32, 2.23, 1.14, 1, 0.14);
      p.col(1.02, 0.4, 1.06, 0.3);
      p.col(2.26, 0.4, 1.06, 0.3);
      p.row(1.2, 2.1, 0.29, 0.22);
      p.l(0.035, [1.6, 1.14], [1.75, 1.02], [1.75, 0.86], [1.5, 0.68], [1.5, 0.45], [1.6, 0.32]);
      if (s > 0) {
        p.p(0.07, [2.42, 1.3], [2.42, 0]);
        p.p(0.05, [2.35, 1.2], [2.33, 0.75], [2.26, 0.7]);
        p.grille(6.42, 0.42, 6.86, 1.08);
      } else {
        p.p(0.06, [5.5, 3.5], [6.4, 3.52]);
        p.unit(6.4, 3.44, 6.64, 3.76);
        p.e(0.09, [5.5, 2.75], [5.6, 2.68], [5.63, 2.2], [5.66, 1.32]);
        p.unit(5.6, 0.85, 5.88, 1.3);
        [0.95, 1.05].forEach(z => p.p(0.06, [5.9, z], [7.32, z]));
        p.unit(5.62, 0.36, 5.86, 0.8);
        p.p(0.06, [5.88, 0.6], [6.4, 0.6], [6.55, 0.5], [6.58, 0]);
      }
    },
    Cx0(p, s) {
      ruin(p, 6.5, s < 0, [[0.55, 0.95], [1.75, 3.4], [4.18, 5.8]]);
      p.win(4.42, 1.02, 5.6, 2.75);
      p.win(-0.5, 1, 0.72, 2.75);
      if (s > 0) {
        p.arch(2.05, 2.52, 1.9);
        p.arch(2.62, 3.14, 1.9);
        p.box(2.08, 0.62, 2.26, 0.84, 0);
        p.box(2.3, 0.62, 2.49, 0.84, 0);
        [0.55, 0.42, 0.28, 0.14].forEach(z => p.l(0.03, [2.06, z], [2.5, z]));
        p.box(2.12, 1, 2.26, 1.45, 0);
        p.box(2.32, 0.94, 2.48, 1.32, 1);
        p.unit(2.68, 0.82, 3.02, 1.06);
        p.e(0.1, [1.68, 2.36], [1.82, 2.28], [1.88, 2.1], [1.86, 1.05], [1.98, 0.92]);
        p.e(0.1, [2, 0.78], [1.86, 0.68], [1.84, 0]);
        p.e(0.1, [3.5, 1.85], [3.36, 1.78], [3.34, 0.75], [3.18, 0.56]);
        p.p(0.09, [4.25, 0.82], [4.7, 0.82]);
        p.p(0.09, [5.22, 0.82], [5.66, 0.82]);
        p.p(0.09, [4.4, 0.5], [4.7, 0.5]);
        p.p(0.09, [5.22, 0.5], [5.5, 0.5]);
        p.l(0.05, [4.68, 0.35], [5.22, 0.35]);
      } else {
        p.p(0.05, [3.5, 2.66], [3.27, 2.66], [3.24, 2.62], [3.24, 0.82], [3.28, 0.76], [3.5, 0.76]);
        [0.98, 1.27].forEach(z => p.ring(0.035, 3.24, z, 0.09, 10));
        p.unit(0.82, 2, 1.02, 2.42);
        [0.85, 0.94].forEach(u => p.p(0.05, [u, 2], [u, 0]));
        p.p(0.05, [0.85, 0.6], [0.2, 0.58]);
        p.p(0.06, [3.34, 3.45], [3.32, 4.2]);
        p.p(0.06, [4.8, 3.45], [4.8, 3.95], [4.92, 4.05], [5.5, 4.05]);
        p.unit(5.5, 3.8, 5.8, 4.3);
      }
    },
    Cy1(p, s, gate) {
      if (gate) return p.oval(1.5, 0.08, 2.3, 1.2, [0.73, 1.02, 1.42, 1.7]);
      ruin(p, 4.5, s > 0, [[0.72, 2.3], [3.12, 3.3]]);
      p.win(3.4, 1, 4.7, 2.75);
      p.lamp(1.5, 2.56, s > 0 ? -1 : 1, 1.25);
      if (s > 0) {
        p.p(0.09, [1, 3.94], [2.1, 3.94]);
        p.box(1.28, 3.8, 1.82, 4.06, 1);
        p.p(0.09, [0.82, 4.28], [1.1, 4.28]);
      } else {
        [3.13, 3.21].forEach(u => p.p(0.05, [u, 1.85], [u, 0]));
        p.p(0.05, [3.21, 0.58], [3.72, 0.58]);
        p.unit(3.72, 0.46, 3.92, 0.7);
        p.ring(0.03, 0.98, 3.95, 0.12, 12);
      }
    },
    Dx0(p, s) {
      ruin(p, 3.75, s < 0, [[0.2, 0.65], [1.42, 2.95]]);
      p.win(1.67, 1.02, 2.85, 2.75);
      p.win(-0.77, 1, 0.42, 2.75);
      p.fan(2.26, 0.7, 0.5);
      if (s > 0) {
        p.p(0.09, [1.6, 3.94], [2.75, 3.94]);
        p.box(1.95, 3.8, 2.48, 4.1, 1);
        p.unit(2.86, 0.6, 3.1, 0.84);
        p.p(0.05, [3.05, 0.6], [2.98, 0.42], [2.8, 0.45]);
        p.p(0.09, [0.2, 0.82], [0.5, 0.82]);
        p.p(0.09, [0.12, 0.5], [0.32, 0.5]);
      } else {
        p.unit(1.4, 0.5, 1.7, 0.78);
        p.ring(0.035, 2.65, 3.95, 0.13, 12);
      }
    },
    Dy1(p, s, gate) {
      if (gate) return p.oval(1.5, 0.08, 2.3, 1.2, [0.73, 1.02, 1.42, 1.7]);
      ruin(p, 5.75, s > 0, [[0.72, 2.3], [3.12, 4.72]]);
      p.lamp(1.5, 2.54, s > 0 ? 1 : -1, 1.25);
      if (s > 0) {
        [1.02, 0.9, 0.76, 0.62].forEach(z => p.p(0.1, [3.5, z], [z > 1 ? 4.2 : 4.5, z]));
        p.f(4, [[3.46, 0.42], [3.66, 0.86], [4.6, 0.48], [4.4, 0.03]]);
        p.l(0.02, [3.46, 0.42], [3.66, 0.86], [4.6, 0.48], [4.4, 0.03], [3.46, 0.42]);
        p.p(0.09, [3.4, 3.94], [4.5, 3.94]);
        p.box(3.7, 3.8, 4.2, 4.2, 1);
        p.p(0.06, [1.55, 3.45], [1.6, 3.85]);
        p.p(0.06, [1.68, 3.45], [1.66, 3.85]);
      } else {
        p.p(0.06, [0.65, 4.14], [2.3, 4.12]);
        p.p(0.05, [2.3, 4.05], [1.2, 4.05], [1.07, 3.92], [1.06, 3.45]);
        p.box(4, 3.92, 4.6, 4.12, 0);
        p.unit(4.12, 0.92, 4.52, 1.22);
        p.p(0.07, [4.1, 0.56], [4.55, 0.56]);
        p.ring(0.035, 3.45, 3.95, 0.12, 12);
      }
    },
    Ex0(p, s) {
      ruin(p, 5.5, 0);
      p.win(0.98, 1.03, 2.1, 2.75);
      p.win(3.43, 1.03, 4.62, 2.75);
      p.f(2, Array.from({ length: 24 }, (_, k) => [4 + 0.45 * Math.cos((k * Math.PI) / 12), 0.72 + 0.45 * Math.sin((k * Math.PI) / 12)]));
      p.ring(0.03, 4, 0.72, 0.46, 24);
      p.rivring(4, 0.72, 0.52, 12);
      if (s > 0) {
        p.e(0.09, [4.76, 2.7], [4.7, 1.4], [4.68, 0.55]);
        p.e(0.09, [4.82, 2.5], [4.84, 1.4], [4.8, 0.55]);
        p.p(0.07, [0.72, 0.75], [0.72, 0]);
        p.p(0.05, [0.75, 0.6], [1.35, 0.6]);
        p.unit(1.3, 0.46, 1.48, 0.72);
      } else {
        p.p(0.05, [1.95, 0.8], [1.95, 0.65], [2.2, 0.65], [2.2, 0.8]);
        p.p(0.05, [2.07, 0.65], [2.05, 0.42]);
        p.unit(4.64, 0.6, 4.88, 0.96);
        p.p(0.06, [4.78, 0.58], [4.72, 0.45], [4.5, 0.42]);
      }
    },
    Ey1(p, s) {
      ruin(p, 2.85, 0);
      p.win(0.98, 1.03, 2.2, 2.75);
      if (s > 0) {
        p.unit(1.32, 0.42, 1.8, 0.86);
        p.grille(1.4, 0.5, 1.72, 0.78);
      } else {
        p.p(0.09, [0.6, 0.62], [0.9, 0.62]);
        p.p(0.09, [0.6, 0.75], [0.9, 0.75]);
        p.ring(0.05, 0.9, 0.68, 0.08, 10);
        p.box(0.75, 0.35, 0.95, 0.55, 0);
      }
    },
    Fx0(p, s) {
      ruin(p, 4.5, 0);
      p.ring(0.03, 1.53, 0.73, 0.5, 24);
      p.rivring(1.53, 0.73, 0.54, 12);
      p.win(0.98, 1.03, 2.1, 2.75);
      p.win(3.43, 1.03, 4.6, 2.75);
      if (s > 0) {
        p.p(0.08, [3.22, 1.1], [3.22, 0]);
        p.p(0.05, [3.26, 0.6], [3.85, 0.6]);
        p.unit(3.8, 0.46, 3.98, 0.7);
      } else {
        p.box(0.68, 0.45, 0.98, 0.6, 1);
        [0.76, 0.9].forEach(u => p.p(0.05, [u, 0.45], [u, 0]));
        p.ring(0.035, 2.25, 0.58, 0.12, 12);
      }
    },
    Fy0(p, s) {
      ruin(p, 1.5, 0);
      if (s > 0) {
        p.box(0.75, 0.32, 1.05, 0.9, 1);
        [0.46, 0.75].forEach(z => p.ring(0.035, 0.9, z, 0.12, 12));
      } else {
        p.p(0.06, [0.8, 1.7], [0.8, 0.8]);
        p.unit(0.68, 0.48, 0.92, 0.8);
      }
    },
    /* rubble plates; the last digit tells the plates of a piece apart */
    G1(p, s) {
      if (s < 0) {
        p.seam([1.98, 1.36], [2.75, 1.5]);
        p.seam([2.05, 0.75], [2.9, 0.89]);
        p.row(2.1, 2.65, 1.45, 0.27);
        p.row(2.2, 2.75, 0.86, 0.27);
        p.f(2, [[2.23, 1.02], [2.29, 1.03], [2.28, 1.08], [2.23, 1.07]]);
        p.f(2, [[2.41, 0.71], [2.47, 0.72], [2.46, 0.77], [2.4, 0.76]]);
        p.l(0.02, [1.8, 1.7], [1.85, 1.55]);
      } else {
        p.e(0.09, [1.42, 1.4], [1.38, 0.9], [1.32, 0.42]);
        p.seam([0.5, 1.1], [1.4, 1.25]);
        p.seam([0.6, 0.5], [1.4, 0.62]);
        p.seam([1.97, 1.36], [2.75, 1.5]);
        p.l(0.025, [1.78, 1.7], [2.03, 0.42]);
        p.col(1.86, 0.6, 1.5, 0.28);
        p.row(2.05, 2.6, 1.46, 0.27);
        p.row(0.65, 1.2, 1.22, 0.27);
        p.p(0.09, [0.8, 1.62], [0.88, 1.6], [1.55, 1.68]);
        p.ring(0.04, 1.02, 1.62, 0.08, 10);
        p.f(2, [[2.2, 1.0], [2.29, 1.02], [2.27, 1.09], [2.21, 1.07]]);
        p.f(2, [[2.38, 0.7], [2.48, 0.72], [2.46, 0.79], [2.38, 0.77]]);
      }
    },
    G2(p, s) {
      if (s > 0) return;
      p.seam([0.4, 0.92], [1.62, 1.12], [1.8, 1.2], [1.9, 1.36]);
      p.seam([0.5, 1.36], [1.55, 1.54], [1.75, 1.52], [1.88, 1.4]);
      p.row(0.65, 1.55, 1.44, 0.3);
      p.row(0.72, 1.6, 0.97, 0.3);
      p.l(0.02, [1.6, 1], [1.85, 0.95], [2, 0.8], [1.95, 0.62], [1.75, 0.48]);
      p.box(0.92, 1.05, 1.18, 1.4, 1, 0.05);
      p.r(0.03, [0.98, 1.12], [1.1, 1.14], [0.97, 1.32], [1.1, 1.34]);
      p.unit(0.58, 0.57, 0.77, 0.8);
      p.box(0.8, 0.45, 1.02, 0.6, 0);
      p.box(0.8, 0.64, 1.02, 0.84, 0);
      p.l(0.05, [1.05, 0.44], [1.02, 0.86]);
      p.unit(1.1, 0.7, 1.46, 0.88);
      p.p(0.07, [1.34, 0.58], [1.46, 0.59]);
      p.l(0.015, [1.1, 0.66], [1.62, 0.74]);
      p.e(0.09, [1.2, 1.6], [0.95, 1.58], [0.72, 1.52]);
    },
    H1(p) {
      vpSkulls(p, 0.33, 0.48, 0.42, 1.62, 6);
    },
    H2(p) {
      vpSkulls(p, 2.52, 0.48, 2.1, 1.5, 6);
    },
    H3(p, s) {
      p.l(0.03, [0.65, 0.5], [0.72, 1], [0.8, 1.4]);
      p.l(0.012, [0.7, 1.32], [2, 1.02]);
      p.l(0.025, [1.95, 0.6], [1.75, 1.6]);
      if (s > 0) {
        p.h(0.09, [0.55, 0.75], [1.05, 0.42]);
        p.h(0.09, [1.3, 0.42], [1.95, 0.95]);
        p.h(0.05, [0.75, 0.55], [1.25, 1.05]);
        p.h(0.05, [1.3, 1.08], [1.75, 0.65]);
        p.h(0.05, [1.15, 0.6], [1.55, 1]);
        p.r(0.03, [0.72, 0.64], [0.88, 0.52], [1.45, 0.54], [1.6, 0.67], [1.78, 0.82], [1, 0.8], [1.5, 0.9], [1.22, 0.7]);
      } else for (let i = 0; i < 7; i++) p.l(0.008, [0.75, 0.55 + i * 0.13], [1.95, 0.42 + i * 0.13]);
    },
    J1(p, s) {
      p.l(0.02, [0.95, 1.42], [1.12, 1.2]);
      p.h(0.05, [1.45, 1.35], [0.85, 0.97], [0.75, 0.9], [0.72, 0.75], [1.05, 0.36]);
      p.r(0.028, [1.28, 1.27], [1.12, 1.17], [0.96, 1.07], [0.82, 0.96], [0.76, 0.76], [0.9, 0.55]);
      p.l(0.02, [1.02, 0.4], [1.08, 0.75], [1.15, 1]);
      p.scar(1.83, 0.69, 0.17);
      [[1.62, 0.92, 1.63, 1.1], [1.75, 0.9, 1.88, 1.1], [1.57, 0.55, 1.6, 0.72], [2.03, 0.5, 2.03, 0.65], [1.95, 0.95, 2.1, 0.8]].forEach(([a, b, c, d]) => p.l(0.025, [a, b], [c, d]));
      if (s > 0) {
        [[1.1, 0.85, 1.75, 0.4], [1.25, 1.2, 2, 0.62], [1.2, 0.45, 2, 1.05], [1, 0.62, 1.65, 1.22]].forEach(([a, b, c, d]) => p.h(0.04, [a, b], [c, d]));
        p.r(0.028, [1.15, 0.82], [1.45, 1.02], [1.63, 0.76], [1.33, 0.56], [1.8, 0.5], [1.9, 0.95]);
      }
    },
    K1(p, s) {
      p.f(2, [[0.52, 1.13], [0.57, 1.13], [0.57, 1.18], [0.52, 1.18]]);
      p.f(2, [[1.57, 1.13], [1.62, 1.13], [1.62, 1.18], [1.57, 1.18]]);
      if (s < 0) {
        for (let i = 0; i < 13; i++) p.l(0.007, [0.22 + i * 0.13, 0.34], [0.22 + i * 0.13, 1.1]);
        for (let i = 0; i < 6; i++) p.l(0.007, [0.22, 0.42 + i * 0.13], [1.93, 0.42 + i * 0.13]);
        p.l(0.012, [0.22, 1.1], [1.93, 1.1]);
        p.e(0.1, [0.42, 0.33], [0.43, 1.14]);
        p.e(0.1, [1.56, 0.33], [1.42, 1.4]);
      } else {
        p.e(0.1, [0.96, 0.33], [1.21, 1.35]);
        p.scar(1.5, 0.8, 0.17);
        [[1.38, 0.95, 1.4, 1.15], [1.7, 0.72, 1.74, 0.88], [1.52, 1.1, 1.78, 0.98], [0.65, 0.78, 0.82, 0.83], [0.67, 0.72, 0.8, 0.71], [0.72, 0.98, 0.86, 0.92], [0.32, 0.45, 0.4, 0.65], [0.22, 0.68, 0.33, 0.74]].forEach(([a, b, c, d]) => p.l(0.022, [a, b], [c, d]));
      }
    },
  };
})();
/* row of small skulls from [u0, z0] to [u1, z1] */
function vpSkulls(p, u0, z0, u1, z1, n) {
  for (let i = 0; i < n; i++) {
    const u = u0 + ((u1 - u0) * i) / (n - 1),
      z = z0 + ((z1 - z0) * i) / (n - 1);
    p.f(4, [[u - 0.08, z + 0.02], [u - 0.05, z - 0.03], [u - 0.03, z - 0.08], [u + 0.04, z - 0.08], [u + 0.05, z - 0.03], [u + 0.08, z + 0.02], [u + 0.05, z + 0.08], [u - 0.04, z + 0.08]]);
    p.f(2, [[u - 0.05, z], [u - 0.015, z], [u - 0.02, z + 0.03], [u - 0.05, z + 0.03]]);
    p.f(2, [[u + 0.015, z], [u + 0.05, z], [u + 0.05, z + 0.03], [u + 0.02, z + 0.03]]);
  }
}
function vpWallPaint(id, i, p, s, gate) {
  const k = 'G' <= id ? id + i : id + p.ax + (p.a[0] < 1 ? 0 : 1),
    f = VPWALL[k];
  if (!f) return null;
  const g = p.gate,
    pen = gate ? vpPen([[g[0], g[1]], [g[2], g[1]], [g[2], g[3]], [g[0], g[3]]]) : vpPen(p.o, g ? [...p.h, [[g[0], g[1] - 0.1], [g[2], g[1] - 0.1], [g[2], g[3]], [g[0], g[3]]]] : p.h);
  f(pen, s, gate);
  return pen.D;
}
/* ---------- floors: joints between the plates (x and y), damage ---------- */
const VPFLOOR = {
  A3: { x: [1.73, 2.97, 4.2], y: [1.63, 2.88, 4.1], hatch: [1.85, 3.2, 2.85, 4] },
  B3: { x: [1.6, 2.8, 4, 5.17, 6.38], y: [5.17, 6.4], hatch: [4.15, 6.55, 5.02, 7.35] },
  B6: { x: [1.57, 2.75], y: [6.43], hatch: [0.62, 6.6, 1.45, 7.4] },
  C3: { x: [1.2, 2.45, 3.7, 4.93], y: [1.55, 2.78], hole: [3.08, 2.75, 0.6], hits: [[4.65, 2.1], [4.5, 1.4], [4.7, 1.12]], unit: [4.18, 1.95, 4.42, 2.35] },
  D3: { x: [0.95, 2.2], y: [1.55, 2.8, 4.05], hole: [1.08, 3.12, 0.42], hits: [[1.68, 1.82], [2.35, 1.98], [2.62, 1.76]], unit: [1.38, 2.05, 1.75, 2.28] },
};
function vpFloorPaint(id, p) {
  const F = VPFLOOR[id + Math.floor(p.z[1])],
    pen = vpPen(p.t),
    rnd = vpRnd(77 + id.charCodeAt(0));
  if (!F) return pen.D;
  const X = [-0.2, ...F.x, 8.2],
    Y = [-0.2, ...F.y, 8.2];
  /* plates in slightly different tones */
  F.x.forEach(x => pen.seam([x, 0], [x, 8]));
  F.y.forEach(y => pen.seam([0, y], [8, y]));
  X.slice(1).forEach((x1, i) =>
    Y.slice(1).forEach((y1, j) => {
      const x0 = X[i],
        y0 = Y[j],
        w = Math.min(x1 - x0, 1.2),
        a = x1 > 8 ? x0 : x1 - w,
        h = Math.min(y1 - y0, 1.2),
        b = y1 > 8 ? y0 : y1 - h;
      [[a + 0.1, b + 0.1], [a + w - 0.1, b + 0.1], [a + 0.1, b + h - 0.1], [a + w - 0.1, b + h - 0.1], [a + w / 2, b + 0.1], [a + w / 2, b + h - 0.1], [a + 0.1, b + h / 2], [a + w - 0.1, b + h / 2]].forEach(q => pen.r(0.022, q));
      if ((i + j) % 2) pen.f(0, [[a + 0.05, b + 0.05], [a + w - 0.05, b + 0.05], [a + w - 0.05, b + h - 0.05], [a + 0.05, b + h - 0.05]]);
      for (let k = 0; k < 2; k++) {
        const x = a + 0.2 + rnd() * (w - 0.4),
          y = b + 0.2 + rnd() * (h - 0.4),
          t = rnd() * 6;
        pen.l(0.012, [x, y], [x + 0.18 * Math.cos(t), y + 0.18 * Math.sin(t)], [x + 0.3 * Math.cos(t + 0.5), y + 0.3 * Math.sin(t + 0.5)]);
      }
    }),
  );
  if (F.hatch) {
    const [a, b, c, d] = F.hatch;
    pen.cham(a, b, c, d, 0.1);
    [[a + 0.25, b + 0.12], [c - 0.45, b + 0.12], [a + 0.25, d - 0.22], [c - 0.45, d - 0.22]].forEach(([x, y]) => pen.box(x, y, x + 0.16, y + 0.1, 0));
  }
  if (F.unit) pen.unit(...F.unit);
  /* broken plate: the rough layer below shows */
  const rag = (x, y, r, n) => Array.from({ length: n }, (_, k) => {
    const q = r * (0.75 + 0.4 * rnd());
    return [x + Math.cos((k * 2 * Math.PI) / n) * q, y + Math.sin((k * 2 * Math.PI) / n) * q];
  });
  (F.hits || []).forEach(([x, y]) => pen.f(2, rag(x, y, 0.08, 7)));
  if (F.hole) {
    const [x, y, r] = F.hole,
      H = rag(x, y, r, 14);
    pen.f(2, H);
    H.forEach((h, k) => {
      const g = H[(k + 1) % 14],
        m = [x + (rnd() - 0.5) * r * 0.5, y + (rnd() - 0.5) * r * 0.5];
      pen.f(k % 3 === 0 ? 4 : 1, [h, g, m]);
      pen.l(0.015, h, m);
    });
    pen.l(0.03, ...H, H[0]);
  }
  /* bright broken rim */
  pen.h(0.05, ...p.t.map(([a, b], k) => [a, b]), p.t[0]);
  return pen.D;
}
/* ---------- pillars, tanks, crates, fire steps ---------- */
function vpSolidPaint(id, p, i) {
  const [z0, z1] = p.z,
    top = i < 0,
    rnd = vpRnd(Math.round(1000 * (p.b[0][0] * 7 + p.b[0][1] * 13 + z1)) + 11);
  if (p.fl) return top ? vpFloorPaint(id, p) : null;
  if (p.rock != null) return null;
  if (top) {
    const pen = vpPen(p.t),
      n = p.t.length,
      c = [0, 1].map(k => p.t.reduce((a, q) => a + q[k], 0) / n),
      w = Math.hypot(p.t[0][0] - c[0], p.t[0][1] - c[1]),
      sh = (q, f = 0.995) => [c[0] + (q[0] - c[0]) * f, c[1] + (q[1] - c[1]) * f];
    if (p.m === 'dark') {
      /* broken concrete: facets around a point */
      const m = [c[0] + (rnd() - 0.5) * w * 0.6, c[1] + (rnd() - 0.5) * w * 0.6];
      p.t.forEach((q, k) => {
        const g = p.t[(k + 1) % n],
          h = [(q[0] + g[0]) / 2, (q[1] + g[1]) / 2];
        pen.f([4, 1, 0, 2][(rnd() * 4) | 0] % 3, [sh(q), sh(h), m]);
        pen.f((rnd() * 2) | 0, [sh(h), sh(g), m]);
      });
      pen.h(0.03, ...p.t.map(q => sh(q, 0.97)), sh(p.t[0], 0.97));
    } else if (p.m === 'fire' && id === 'N') {
      const x = p.t.map(q => q[0]),
        y = p.t.map(q => q[1]),
        [a, b, d, e] = [Math.min(...x), Math.min(...y), Math.max(...x), Math.max(...y)];
      pen.cham(a + 0.03, b + 0.03, d - 0.03, e - 0.03, 0);
      if (d - a > 0.8) [1, 2].forEach(k => pen.seam([a + ((d - a) * k) / 3, b], [a + ((d - a) * k) / 3, e]));
      else [1, 2, 3].forEach(k => pen.seam([a, b + ((e - b) * k) / 4], [d, b + ((e - b) * k) / 4]));
      [a, d - 0.12].forEach(u => [b, e - 0.12].forEach(v => pen.f(2, [[u + 0.02, v + 0.02], [u + 0.1, v + 0.02], [u + 0.1, v + 0.1], [u + 0.02, v + 0.1]])));
    } else if (p.m === 'fire') {
      /* floor grating */
      const plain = id === 'L' && c[0] < 1.5;
      if (plain) {
        pen.box(0.42, 0.24, 0.62, 1.55, 1);
        pen.col(0.48, 0.3, 1.5, 0.2);
        pen.l(0.02, [1.05, 0.2], [1.05, 1.7]);
        pen.l(0.013, [0.7, 0.9], [0.95, 1.05], [1.2, 1]);
      } else {
        const [gx, gy, sx] = id === 'L' ? [1.7, 0.6, 2.82] : [0.72, 0.36, 1.78];
        for (let x = gx; x < 3.2; x += 0.188) for (let y = gy; y < 1.6; y += 0.188) if (Math.abs(x + 0.045 - sx) > 0.09) pen.f(2, [[x, y], [x + 0.09, y], [x + 0.09, y + 0.09], [x, y + 0.09]]);
        pen.seam([sx, 0], [sx, 2]);
        if (id === 'M') {
          pen.seam([0.55, 0.2], [0.55, 1.4]);
          pen.l(0.02, [0.22, 1.1], [0.5, 0.35]);
        }
      }
    } else if (p.m === 'metal') {
      if (z1 > 1) pen.rivring(c[0], c[1], w * 0.6, 8);
      else {
        pen.ring(0.02, c[0], c[1], w * 0.97, 16);
        for (let k = 0; k < 8; k++) {
          const a = (k * Math.PI) / 4,
            q = (r, d) => [c[0] + Math.cos(a + d) * r * w, c[1] + Math.sin(a + d) * r * w];
          pen.f(4, [q(0.97, -0.16), q(0.97, 0.16), q(0.8, 0.16), q(0.8, -0.16)]);
        }
      }
    } else if (p.m === 'rust' && w > 0.2) {
      [0.9, 0.55].forEach(k => pen.ring(0.025, c[0], c[1], w * k, 12));
      pen.rivring(c[0], c[1], w * 0.72, 12);
    }
    return pen.D;
  }
  const g = [p.b[i], p.b[(i + 1) % p.b.length]],
    w = Math.hypot(g[1][0] - g[0][0], g[1][1] - g[0][1]);
  if (w < 0.12) return null;
  const pen = vpPen([[0, z0], [1, z0], [1, z1], [0, z1]]);
  const quad = (c, s0, a, s1, b) => {
    a = Math.max(a, z0 + 0.01);
    b = Math.min(b, z1 - 0.01);
    if (b > a) pen.f(c, [[s0, a], [s1, a], [s1, b], [s0, b]]);
  };
  if (p.m === 'dark' && p.b.length === 4) {
    /* buttress: bands with bolts, a recess with pipes between them */
    [[0, 0.27], [1.27, 1.5], [2.52, 3.27], [4.27, 4.5], [5.52, 6.28]].forEach(([a, b]) => {
      quad(1, 0.01, a, 0.99, b);
      [a, b].forEach(z => z && pen.l(0.022, [0, z], [1, z]));
      [a + 0.11, b - 0.1].forEach(z => pen.r(0.036, [0.12, z], [0.88, z]));
    });
    [[0.27, 1.27], [1.5, 2.52], [3.27, 4.27], [4.5, 5.52], [6.28, 7.3]].forEach(([a, b], k) => {
      quad(2, 0.27, a, 0.73, b);
      pen.l(0.02, [0.14, a], [0.14, b]);
      pen.l(0.02, [0.86, a], [0.86, b]);
      const v = ((rnd() * 3) | 0) + (k % 2);
      if (v !== 1) pen.p(0.065, [0.42, a], [0.42, b]);
      if (v > 0) pen.p(0.065, [0.6, a], [0.6, (a + b) / 2], [v > 1 ? 0.6 : 0.5, (a + b) / 2 + 0.08], [v > 1 ? 0.6 : 0.5, b]);
      pen.p(0.1, [0.38, a + 0.3], [0.47, a + 0.3]);
      if (v === 0) {
        quad(4, 0.44, a + 0.55, 0.58, a + 0.8);
        pen.l(0.015, [0.44, a + 0.55], [0.58, a + 0.55]);
      }
    });
  } else if (p.m === 'dark') {
    /* octagonal pillar: every second side has a channel, the others bolts */
    [1.49, 3].forEach(z => pen.l(0.035, [0, z], [1, z]));
    [0.25, 1.28, 1.72, 2.78, 3.2, 3.45, 3.68, 4.7].forEach(z => pen.l(0.013, [0, z], [1, z]));
    if (i % 2) {
      [[0.27, 1.27], [1.74, 2.76], [3.7, 4.68]].forEach(([a, b]) => {
        quad(2, 0.3, a, 0.7, b);
        pen.h(0.02, [0.74, a], [0.74, b]);
      });
      pen.r(0.036, ...[0.14, 1.4, 1.6, 2.9, 3.1, 3.57].map(z => [0.5, z]));
    } else {
      pen.l(0.013, [0.5, 0], [0.5, 9]);
      pen.r(0.036, ...[0.34, 1.4, 1.82, 2.91, 3.79, 4.85].map(z => [0.5, z]));
    }
  } else if (p.m === 'rust') {
    if (z1 < 2.1 && w > 0.4) {
      quad(0, 0, 0, 1, 0.12);
      quad(1, 0, 0.42, 1, 0.54);
      quad(1, 0, 1.06, 1, 1.18);
      quad(0, 0, 1.3, 1, 1.42);
      quad(1, 0, 1.46, 1, 1.65);
      [0.42, 0.54, 1.06, 1.18, 1.3, 1.46, 1.64].forEach(z => pen.l(0.02, [0, z], [1, z]));
      [0.48, 1.12, 1.55].forEach(z => pen.r(0.022, [0.17, z], [0.5, z], [0.83, z]));
      if (i % 2) pen.unit(0.32, 0.72, 0.68, 0.98);
      else pen.h(0.09, [0.4, 0.6], [0.4, 1]);
    }
  } else if (p.m === 'fire' && id === 'N') {
    pen.l(0.02, [0, 0.36], [1, 0.36]);
    pen.l(0.02, [0, 0.03], [1, 0.03]);
    const n = Math.max(2, Math.round(w / 0.28));
    for (let k = 0; k <= n; k++) quad(1, Math.max(0.01, k / n - 0.03 / w), 0, Math.min(0.99, k / n + 0.03 / w), 0.5), pen.l(0.012, [k / n + 0.03 / w, 0], [k / n + 0.03 / w, 0.5]);
    if (n > 2) [1, n - 1].forEach(k => pen.p(0.05, [(k - 0.25) / n, 0.37], [(k + 0.25) / n, 0.37]));
  } else if (p.m === 'metal') {
    pen.l(0.02, [0, z0 + 0.05], [1, z0 + 0.05]);
    if (z1 < 1) pen.r(0.03, [0.5, z0 + 0.025]);
  }
  return pen.D;
}
/* ---------- rubble heaps: facets and loose stones inside the measured outline ---------- */
/* list of triangles {p, n, m, K: stones lying on it} in piece coordinates */
function vpRock(p) {
  const rnd = vpRnd(p.rock * 977 + 5),
    [z0, z1] = p.z,
    N = p.b.length,
    L = [0, 0.5, 1],
    out = [];
  const nrm = v => {
    const l = Math.hypot(...v) || 1;
    return v.map(e => e / l);
  };
  const c = [0, 1].map(k => p.t.reduce((a, q) => a + q[k], 0) / N);
  const rings = L.map((f, r) =>
    p.b.map((b, i) => {
      const t = p.t[i],
        /* the heap bulges in the middle, like the originals */
        g = r !== 1 ? f : f * f * (0.75 + rnd() * 0.35) + (1 - f) * 0.05,
        x = b[0] + (t[0] - b[0]) * g,
        y = b[1] + (t[1] - b[1]) * g;
      return [x, y, z0 + (z1 - z0) * (r !== 1 ? f : f + (rnd() - 0.5) * 0.16)];
    }),
  );
  const tri = (a, b, d, m) => {
    const u = [0, 1, 2].map(k => b[k] - a[k]),
      v = [0, 1, 2].map(k => d[k] - a[k]),
      n = nrm([u[1] * v[2] - u[2] * v[1], u[2] * v[0] - u[0] * v[2], u[0] * v[1] - u[1] * v[0]]),
      f = { p: [a, b, d], n, s: nrm(n.map(e => e + (rnd() - 0.5) * 0.35)), m, K: [] };
    out.push(f);
    return f;
  };
  /* stone: irregular block lying on the triangle */
  const stone = (f, r, h, m, q) => {
    const [w1, w2] = q || [0.25 + rnd() * 0.3, 0.25 + rnd() * 0.3],
      o = [0, 1, 2].map(k => f.p[0][k] * (1 - w1 - w2) + f.p[1][k] * w1 + f.p[2][k] * w2),
      n = f.n,
      e1 = nrm(Math.abs(n[2]) > 0.95 ? [1, 0, 0] : [-n[1], n[0], 0]),
      e2 = [n[1] * e1[2] - n[2] * e1[1], n[2] * e1[0] - n[0] * e1[2], n[0] * e1[1] - n[1] * e1[0]],
      k = 4 + ((rnd() * 2) | 0),
      a0 = rnd() * 6,
      pt = (a, q, d) => {
        const v = [0, 1, 2].map(j => o[j] + (e1[j] * Math.cos(a) + e2[j] * Math.sin(a)) * q + n[j] * d);
        v[2] = Math.max(v[2], 0);
        return v;
      },
      B = [],
      T = [],
      sx = (rnd() - 0.5) * 0.5,
      R = [];
    for (let i = 0; i < k; i++) {
      const a = a0 + ((i + rnd() * 0.5) * 2 * Math.PI) / k,
        q = r * (0.8 + rnd() * 0.5);
      B.push(pt(a, q, 0));
      T.push(pt(a + sx * 0.4, q * (0.5 + rnd() * 0.25), h * (0.7 + rnd() * 0.5)));
    }
    const face = P => {
      const u = [0, 1, 2].map(j => P[1][j] - P[0][j]),
        v = [0, 1, 2].map(j => P[P.length - 1][j] - P[0][j]);
      R.push({ p: P, n: nrm([u[1] * v[2] - u[2] * v[1], u[2] * v[0] - u[0] * v[2], u[0] * v[1] - u[1] * v[0]]), m });
    };
    B.forEach((b, i) => face([b, B[(i + 1) % k], T[(i + 1) % k], T[i]]));
    face(T);
    f.K.push(...R);
  };
  for (let r = 0; r < 2; r++)
    for (let i = 0; i < N; i++) {
      const j = (i + 1) % N,
        a = rings[r][i],
        b = rings[r][j],
        d = rings[r + 1][j],
        e = rings[r + 1][i];
      const F = rnd() < 0.5 ? [tri(a, b, d, p.m), tri(a, d, e, p.m)] : [tri(a, b, e, p.m), tri(b, d, e, p.m)];
      const l = Math.hypot(b[0] - a[0], b[1] - a[1]);
      if (l < 0.18) continue;
      if (r === 0 && rnd() < 0.8) stone(F[0], 0.075 + rnd() * 0.07, 0.05 + rnd() * 0.05, 'chip');
      else if (r === 1 && rnd() < 0.7) stone(F[1], 0.045 + rnd() * 0.06, 0.04 + rnd() * 0.035, rnd() < 0.8 ? 'chip' : p.m);
    }
  /* large broken plates on the slope: [x, y, size, material] */
  (p.plates || []).forEach(([x, y, r, m]) => {
    const f = out.reduce((a, g) => {
      const d = Math.hypot((g.p[0][0] + g.p[1][0] + g.p[2][0]) / 3 - x, (g.p[0][1] + g.p[1][1] + g.p[2][1]) / 3 - y);
      return d < a[0] ? [d, g] : a;
    }, [9])[1];
    stone(f, r, 0.05, m, [1 / 3, 1 / 3]);
  });
  const Z = rings[2];
  Z.forEach((a, i) => {
    const b = Z[(i + 1) % N],
      f = tri(a, b, [c[0] + (a[0] - c[0]) * 0.15, c[1] + (a[1] - c[1]) * 0.15, z1], p.m);
    if (rnd() < 0.4) stone(f, 0.05 + rnd() * 0.05, 0.03, 'chip');
  });
  return out;
}
/* draws sorted faces: one(face) for each, facets of rubble with the same colour in one go */
function vpDraw(cx, faces, one) {
  for (let i = 0; i < faces.length; i++) {
    const f = faces[i];
    if (!f.q) {
      one(f);
      continue;
    }
    cx.beginPath();
    let j = i;
    for (; j < faces.length && faces[j].q && faces[j].col === f.col && faces[j].ob === f.ob; j++) {
      const P = faces[j].P;
      cx.moveTo(P[0][0], P[0][1]);
      for (let k = 1; k < P.length; k++) cx.lineTo(P[k][0], P[k][1]);
      cx.closePath();
    }
    i = j - 1;
    cx.fillStyle = cx.strokeStyle = f.col;
    cx.lineWidth = 0.8;
    cx.fill();
    cx.stroke();
  }
}
/* on a slow device the view is drawn coarser (no fine lines, half resolution) while it moves and in full as soon as it rests.
   vpSpeed() gives a function (time, moving) for the drawing loop: true = quality changed, call resize() and draw again */
const VPLOD = { min: 0 };
function vpSpeed() {
  let last = 0,
    avg = 14,
    end = 0,
    mine = 0,
    slow = false;
  return (ts, moving) => {
    if (moving && last && ts - last < 250) avg += (ts - last - avg) * 0.12;
    last = moving ? ts : 0;
    if (moving) end = ts + 150;
    if (avg > 24) slow = true;
    const m = slow && ts < end ? 0.9 : 0,
      change = m !== mine;
    /* the killzone tab and the example game each have their own state */
    VPLOD.min = mine = m;
    return change;
  };
}
/* draws the paint of one face of colour col; F = size in pixels of one inch at distance 1 */
function vpPaint(cx, D, proj, F, col) {
  const k = F / Math.max(0.5, proj(D[0].s[0][0])[2]),
    lit = col.match(/\d+/g).map(v => Math.min(235, v * 1.2 + 22) | 0);
  D.forEach(d => {
    const w = d.w * k;
    if (VPLOD.min && (d.t === 'f' ? d.c !== 2 && d.c !== 4 : w < VPLOD.min)) return;
    if (d.t !== 'f' && w < (d.t === 'r' ? 0.45 : 0.22)) return;
    /* a part of it is behind the eye */
    if (d.s.some(s => s.some(p => proj(p)[2] < 0.15))) return;
    cx.beginPath();
    if (d.t === 'r') {
      const Q = d.s.map(s => proj(s[0]));
      const q = w * 0.9;
      Q.forEach(p => cx.rect(p[0] - q * 0.7, p[1] - q * 0.5, q * 2, q * 2));
      cx.fillStyle = 'rgba(12,10,8,.5)';
      cx.fill();
      cx.beginPath();
      Q.forEach(p => cx.rect(p[0] - q, p[1] - q, q * 1.7, q * 1.7));
      cx.fillStyle = 'rgba(226,218,196,.6)';
      cx.fill();
      return;
    }
    d.s.forEach(s => {
      s.forEach((p, i) => {
        const q = proj(p);
        i ? cx.lineTo(q[0], q[1]) : cx.moveTo(q[0], q[1]);
      });
      if (d.t === 'f') cx.closePath();
    });
    if (d.t === 'f') {
      cx.fillStyle = VPTONE[d.c];
      cx.fill();
      return;
    }
    cx.lineWidth = Math.max(0.5, w);
    if (d.t === 'h') cx.strokeStyle = 'rgba(255,248,228,.2)';
    else if (d.t === 'l') cx.strokeStyle = `rgba(12,10,8,${Math.min(0.62, 0.3 + w * 0.25)})`;
    else {
      cx.strokeStyle = 'rgba(20,17,13,.8)';
      cx.stroke();
      cx.lineWidth = Math.max(0.4, w * 0.68);
      cx.strokeStyle = `rgb(${lit})`;
      if (d.t === 'e' && w > 1.6) cx.setLineDash([w * 0.42, w * 0.2]);
      cx.stroke();
      cx.setLineDash([]);
      if (w > 2) {
        cx.lineWidth = w * 0.2;
        cx.strokeStyle = 'rgba(255,250,232,.4)';
        cx.stroke();
      }
      return;
    }
    cx.stroke();
  });
}

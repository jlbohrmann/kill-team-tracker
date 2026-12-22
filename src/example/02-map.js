/* example/02-map: Killzone data, terrain geometry, camera, drawing helpers */
/* ---------- killzone: AO 2025 Volkus map 1 (same data as the killzone tab) ---------- */
const LAY = {
  p: [
    ['A', 10.96, 17.27],
    ['B', 7.46, 4.63],
    ['C', 22.23, 16.1],
    ['D', 16.6, 6.94],
    ['E', 23.35, 9.4],
    ['F', 5.56, 15.65],
    ['G', 6.48, 7.52],
    ['H', 19.48, 12.5],
    ['I', 14.71, 11.02],
    ['J', 19.35, 3.25],
    ['K', 13.6, 17.02],
    ['L', 4.19, 9.02],
    ['M', 15.85, 18.48],
    ['N', 10.1, 9.52],
  ],
  g: [
    76, 8, 79, 18, 0, 9, 12, 12, 27, 13, 1, 1, 27, 12, 28, 13, 0, 1, 28, 12, 30, 13, 1, 1, 30, 12, 31, 13, 0, 1, 31, 12, 33, 13, 1, 1, 33,
    12, 34, 13, 0, 1, 34, 12, 44, 13, 1, 1, 60, 12, 61, 25, 1, 3, 61, 12, 62, 13, 0, 3, 12, 13, 13, 35, 1, 1, 13, 13, 35, 22, 0, 1, 35, 13,
    43, 22, 2, 1, 43, 13, 44, 38, 1, 1, 61, 13, 63, 14, 0, 3, 61, 14, 64, 15, 0, 3, 61, 15, 63, 18, 0, 3, 61, 18, 65, 19, 0, 3, 95, 18, 96,
    39, 1, 4, 61, 19, 68, 21, 0, 3, 71, 20, 73, 21, 0, 3, 61, 21, 74, 25, 0, 3, 13, 22, 43, 23, 0, 1, 13, 23, 27, 24, 0, 1, 32, 23, 43, 24,
    0, 1, 13, 24, 20, 27, 0, 1, 20, 24, 28, 25, 0, 6, 33, 24, 43, 25, 0, 1, 20, 25, 23, 26, 0, 6, 24, 25, 28, 36, 0, 6, 34, 25, 43, 26, 0,
    1, 60, 25, 73, 26, 0, 3, 20, 26, 21, 27, 0, 6, 35, 26, 43, 27, 0, 1, 60, 26, 61, 28, 1, 3, 61, 26, 72, 27, 0, 3, 61, 27, 73, 28, 0, 3,
    60, 28, 73, 29, 0, 3, 13, 29, 21, 43, 0, 11, 60, 29, 61, 31, 1, 3, 61, 29, 74, 31, 0, 3, 60, 31, 74, 32, 0, 3, 60, 32, 61, 34, 1, 3, 61,
    32, 74, 34, 0, 3, 38, 33, 43, 43, 0, 13, 60, 34, 75, 35, 1, 3, 92, 36, 95, 39, 0, 4, 84, 39, 96, 40, 1, 4, 52, 40, 66, 48, 0, 8, 12, 41,
    13, 43, 1, 5, 12, 43, 37, 44, 1, 5, 76, 44, 80, 56, 0, 7, 95, 50, 96, 52, 1, 4, 81, 52, 86, 53, 0, 2, 89, 52, 95, 53, 0, 2, 95, 52, 96,
    75, 1, 2, 81, 53, 95, 55, 0, 2, 82, 55, 95, 56, 0, 2, 36, 56, 64, 57, 1, 0, 66, 56, 68, 57, 1, 2, 81, 56, 95, 57, 0, 2, 36, 57, 37, 73,
    1, 0, 37, 57, 46, 61, 0, 0, 67, 57, 68, 75, 1, 2, 80, 57, 95, 60, 0, 2, 19, 60, 25, 61, 1, 5, 81, 60, 95, 61, 0, 2, 21, 61, 24, 64, 0,
    5, 24, 61, 25, 79, 1, 5, 37, 61, 47, 62, 0, 0, 82, 61, 95, 62, 0, 2, 37, 62, 48, 63, 0, 0, 81, 62, 95, 66, 0, 2, 37, 63, 49, 64, 0, 0,
    37, 64, 50, 69, 0, 0, 53, 64, 56, 72, 0, 10, 82, 66, 95, 69, 0, 2, 37, 69, 51, 71, 0, 0, 60, 69, 67, 79, 0, 12, 83, 69, 95, 71, 0, 2,
    37, 71, 52, 72, 0, 0, 82, 71, 95, 75, 0, 2, 37, 72, 53, 73, 0, 0, 36, 73, 57, 74, 0, 0, 36, 74, 37, 76, 1, 0, 37, 74, 58, 76, 0, 0, 78,
    75, 87, 76, 1, 2, 87, 75, 88, 76, 0, 2, 88, 75, 90, 76, 1, 2, 90, 75, 91, 76, 0, 2, 91, 75, 93, 76, 1, 2, 93, 75, 94, 76, 0, 2, 94, 75,
    96, 76, 1, 2, 36, 76, 58, 77, 0, 0, 36, 77, 37, 79, 1, 0, 37, 77, 58, 79, 0, 0, 36, 79, 65, 80, 1, 0,
  ],
  mk: [
    [18.17, 3.79, 'or'],
    [14.96, 16.04, 'k'],
    [11.77, 10.21, 'g'],
  ],
  dz: ['x', 6, 1],
};
const BW = 30,
  BH = 22;
const OTY = {
  A: 'stronghold',
  B: 'strongholdB',
  C: 'large',
  D: 'large',
  E: 'small',
  F: 'small',
  G: 'heavy',
  H: 'heavy',
  I: 'light',
  J: 'light',
  K: 'light',
  L: 'sterr',
  M: 'sterr',
  N: 'sterr',
};
const RZ = {
  stronghold: { T: [2.2, 2.45, 'slab'], W: [0, 3.1, 'stone'] },
  strongholdB: { T: [2.2, 2.45, 'slab'], W: [0, 3.1, 'stone'], V: [2.2, 4.55, 'stone'] },
  large: { T: [2.6, 2.85, 'slab'], W: [0, 4.6, 'stone'] },
  small: { W: [0, 2.5, 'stone'] },
  heavy: { T: [0, 1.4, 'rub'] },
  light: { T: [0, 0.5, 'lrub'] },
  sterr: { T: [0, 1, 'dark'] },
};
const MAT = {
  stone: [138, 132, 116],
  dark: [95, 90, 79],
  slab: [168, 160, 140],
  rub: [110, 104, 90],
  lrub: [124, 118, 98],
  metal: [104, 110, 118],
  wood: [120, 92, 60],
  lad: [226, 180, 60],
  ladd: [150, 110, 30],
  dead: [92, 92, 88],
  flies: [184, 214, 74],
  b0: [52, 120, 196],
  b0d: [30, 70, 120],
  b1: [96, 138, 58],
  b1d: [60, 86, 36],
  skin: [200, 184, 150],
  base: [40, 40, 38],
  shield: [150, 156, 164],
  mine: [70, 60, 50],
  flag0: [52, 120, 196],
  gold: [214, 180, 90],
};
const OLET = 'ABCDEFGHIJKLMN';
const SIDE = [
  { c: '#3d8fe0', cd: 'rgba(61,143,224,.30)', n: 'Angels of Death', s: 'AoD' },
  { c: '#7fb03f', cd: 'rgba(127,176,63,.30)', n: 'Plague Marines', s: 'PM' },
];
const MKC = { g: [163, 168, 174], k: [52, 52, 52], or: [232, 137, 79] };
/* ---------- terrain geometry (same method as the killzone tab) ---------- */
function terrain() {
  const G0 = [];
  for (let i = 0; i < LAY.g.length; i += 6)
    G0.push([LAY.g[i] / 4, LAY.g[i + 1] / 4, LAY.g[i + 2] / 4, LAY.g[i + 3] / 4, 'TWV'[LAY.g[i + 4]], OLET[LAY.g[i + 5]]]);
  const G = [];
  DOORS = [];
  LAY.p.forEach(([id]) => {
    const f = doorFix(
      G0.filter(r => r[5] === id),
      /^(stronghold|strongholdB|large|small)$/.test(OTY[id]),
    );
    f.r.forEach(r => G.push(r));
    f.d.forEach(d => DOORS.push(Object.assign({ p: id }, d)));
  });
  FIXG = G;
  return LAY.p.map(([id, x, y]) => {
    const t = OTY[id],
      z = RZ[t],
      mine = G.filter(r => r[5] === id),
      key = new Set(),
      R4 = v => Math.round(v * 4);
    mine.forEach(r => {
      for (let i = R4(r[0]); i < R4(r[2]); i++) for (let j = R4(r[1]); j < R4(r[3]); j++) key.add(r[4] + i + ',' + j);
    });
    const full = (c, i0, i1, j0, j1) => {
      if (i1 <= i0 || j1 <= j0) return false;
      for (let i = i0; i < i1; i++) for (let j = j0; j < j1; j++) if (!key.has(c + i + ',' + j)) return false;
      return true;
    };
    const boxes = [];
    mine.forEach(r => {
      const s = z[r[4]];
      if (!s) return;
      const [x0, y0, x1, y1, c] = r,
        I0 = R4(x0),
        I1 = R4(x1),
        J0 = R4(y0),
        J1 = R4(y1);
      boxes.push({
        C: [
          [x0, y0],
          [x1, y0],
          [x1, y1],
          [x0, y1],
        ],
        z0: s[0],
        z1: s[1],
        m: s[2],
        sk: [full(c, I0, I1, J0 - 1, J0), full(c, I0, I1, J1, J1 + 1), full(c, I0 - 1, I0, J0, J1), full(c, I1, I1 + 1, J0, J1)],
      });
    });
    const all = boxes.flatMap(b => b.C);
    return {
      id,
      t,
      x,
      y,
      boxes,
      top: Math.max(...boxes.map(b => b.z1)),
      bb: [
        Math.min(...all.map(p => p[0])),
        Math.min(...all.map(p => p[1])),
        Math.max(...all.map(p => p[0])),
        Math.max(...all.map(p => p[1])),
      ],
    };
  });
}
let PIECES = null;
/* ---------- the game script lives in KX (filled below) ---------- */
const KX = {};
/* ---------- math ---------- */
const sub = (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]],
  dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2],
  cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]],
  norm = a => {
    const l = Math.hypot(...a) || 1;
    return [a[0] / l, a[1] / l, a[2] / l];
  };
const LV = norm([-0.45, -0.7, 0.85]);
/* ---------- view state ---------- */
let cv,
  cx,
  W = 600,
  H = 420,
  dpr = 1,
  yaw = -0.25,
  pitch = 0.85,
  dist = 36,
  tg = [15, 11, 0],
  tYaw = yaw,
  tPitch = pitch,
  tDist = dist,
  tTg = tg.slice(),
  ortho = false,
  C0 = null,
  faces = [],
  tags = [],
  dirty = true,
  raf = 0,
  openF = false;
let cur = 0,
  ST = [],
  sel = null;
function cam() {
  const cp = Math.cos(pitch);
  const e = [tg[0] + dist * cp * Math.sin(yaw), tg[1] - dist * cp * Math.cos(yaw), tg[2] + dist * Math.sin(pitch)];
  const f = norm(sub(tg, e));
  const r = norm(cross(f, [0, 0, 1]));
  const u = cross(r, f);
  return { e, f, r, u };
}
const FOC = () => Math.min(W, H * 1.45) * 1.05;
const OM = () => {
  const m = 24,
    sc = Math.min((W - 2 * m) / BW, (H - 2 * m) / BH);
  return { sc, ox: (W - BW * sc) / 2, oy: (H + BH * sc) / 2 };
};
let OMc = null;
function proj(p) {
  if (ortho) {
    const o = OMc;
    return [o.ox + p[0] * o.sc, o.oy - p[1] * o.sc, 1000 - (p[2] || 0)];
  }
  const d = sub(p, C0.e);
  const z = dot(d, C0.f);
  const F = FOC();
  return [W / 2 + (dot(d, C0.r) * F) / z, H / 2 - (dot(d, C0.u) * F) / z, z];
}
function shade(m, n, hi) {
  const c = MAT[m] || MAT.stone;
  let k = ortho ? 0.86 : 0.5 + 0.5 * Math.max(0, dot(n, LV));
  let r = c[0] * k,
    g = c[1] * k,
    b = c[2] * k;
  if (hi) {
    r = r * 0.55 + 255 * 0.45;
    g = g * 0.55 + 214 * 0.45;
    b = b * 0.55 + 120 * 0.45;
  }
  return `rgb(${Math.min(255, r) | 0},${Math.min(255, g) | 0},${Math.min(255, b) | 0})`;
}
let CUROB = null;
function pushFace(pts, n, m, pick, hi, extra) {
  extra = Object.assign({ ob: CUROB }, extra || {});
  const ce = [0, 1, 2].map(i => pts.reduce((a, p) => a + p[i], 0) / pts.length);
  if (!ortho && dot(n, sub(C0.e, ce)) <= 0) return;
  const P = pts.map(proj);
  if (!ortho && P.some(p => p[2] <= 0.1)) return;
  faces.push(
    Object.assign(
      {
        P,
        d: ortho ? 1000 - Math.max(...pts.map(p => p[2])) : Math.hypot(...sub(ce, C0.e)),
        col: typeof m === 'string' && m[0] === 'r' ? m : shade(m, n, hi),
        pick,
      },
      extra || {},
    ),
  );
}
function boxFaces(b, pick, hi) {
  const { C, z0, z1, m } = b;
  const P3 = (i, z) => [C[i][0], C[i][1], z];
  if (ortho) {
    pushFace(
      [0, 1, 2, 3].map(i => P3(i, z1)),
      [0, 0, 1],
      m,
      pick,
      hi,
      { d: 1000 - z1, ns: 1 },
    );
    return;
  }
  const L = [
    [
      [P3(0, z1), P3(1, z1), P3(2, z1), P3(3, z1)],
      [0, 0, 1],
    ],
    [
      [P3(0, z0), P3(1, z0), P3(1, z1), P3(0, z1)],
      [0, -1, 0],
    ],
    [
      [P3(2, z0), P3(3, z0), P3(3, z1), P3(2, z1)],
      [0, 1, 0],
    ],
    [
      [P3(3, z0), P3(0, z0), P3(0, z1), P3(3, z1)],
      [-1, 0, 0],
    ],
    [
      [P3(1, z0), P3(2, z0), P3(2, z1), P3(1, z1)],
      [1, 0, 0],
    ],
  ];
  L.forEach(([pts, n], k) => {
    if (k && b.sk && b.sk[k - 1]) return;
    pushFace(pts, n, m, pick, hi, { ns: !k });
  });
}
function prism(x, y, z0, z1, r, nseg, m, pick, hi, rot) {
  const pts = [];
  for (let k = 0; k < nseg; k++) {
    const an = (rot || 0) + (k / nseg) * Math.PI * 2;
    pts.push([x + Math.cos(an) * r, y + Math.sin(an) * r]);
  }
  if (!ortho)
    for (let k = 0; k < nseg; k++) {
      const p = pts[k],
        q = pts[(k + 1) % nseg];
      const n = norm([(p[0] + q[0]) / 2 - x, (p[1] + q[1]) / 2 - y, 0]);
      pushFace(
        [
          [p[0], p[1], z0],
          [q[0], q[1], z0],
          [q[0], q[1], z1],
          [p[0], p[1], z1],
        ],
        n,
        m,
        pick,
        hi,
        { ns: 1 },
      );
    }
  pushFace(
    pts.map(p => [p[0], p[1], z1]),
    [0, 0, 1],
    m,
    pick,
    hi,
    { ns: 1 },
  );
}
function obox(x0, y0, x1, y1, z0, z1, m, pick, hi) {
  boxFaces(
    {
      C: [
        [x0, y0],
        [x1, y0],
        [x1, y1],
        [x0, y1],
      ],
      z0,
      z1,
      m,
    },
    pick,
    hi,
  );
}
function poly(P, fill, stroke, w) {
  cx.beginPath();
  cx.moveTo(P[0][0], P[0][1]);
  for (let i = 1; i < P.length; i++) cx.lineTo(P[i][0], P[i][1]);
  cx.closePath();
  if (fill) {
    cx.fillStyle = fill;
    cx.fill();
  }
  if (stroke) {
    cx.strokeStyle = stroke;
    cx.lineWidth = w || 1;
    cx.stroke();
  }
}
function seg(a, b, c, w, dash) {
  const A = proj(a),
    B = proj(b);
  cx.strokeStyle = c;
  cx.lineWidth = w || 1.5;
  cx.setLineDash(dash || []);
  cx.beginPath();
  cx.moveTo(A[0], A[1]);
  cx.lineTo(B[0], B[1]);
  cx.stroke();
  cx.setLineDash([]);
}
function ring3(x, y, r, c, w, dash, z, fill) {
  const P = [];
  for (let k = 0; k <= 48; k++) {
    const an = (k / 48) * Math.PI * 2;
    P.push(proj([x + Math.cos(an) * r, y + Math.sin(an) * r, z || 0.04]));
  }
  cx.setLineDash(dash || []);
  poly(P, fill || null, c, w || 1.5);
  cx.setLineDash([]);
}
function label(p, s, fg, bg, font) {
  const q = proj(p);
  cx.font = font || '600 12px Barlow,sans-serif';
  cx.textAlign = 'center';
  const w = cx.measureText(s).width + 10;
  cx.fillStyle = bg || 'rgba(18,20,17,.82)';
  cx.fillRect(q[0] - w / 2, q[1] - 9, w, 18);
  cx.fillStyle = fg || '#ece6d6';
  cx.fillText(s, q[0], q[1] + 4);
  return [q[0] - w / 2, q[1] - 9, w, 18];
}
function arrowHead(a, b, c, z) {
  const A = proj([a[0], a[1], z]),
    B = proj([b[0], b[1], z]);
  const an = Math.atan2(B[1] - A[1], B[0] - A[0]),
    L = 11;
  cx.fillStyle = c;
  cx.beginPath();
  cx.moveTo(B[0], B[1]);
  cx.lineTo(B[0] - L * Math.cos(an - 0.45), B[1] - L * Math.sin(an - 0.45));
  cx.lineTo(B[0] - L * Math.cos(an + 0.45), B[1] - L * Math.sin(an + 0.45));
  cx.closePath();
  cx.fill();
}

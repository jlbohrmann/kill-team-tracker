/* example/02-map: Killzone data, terrain geometry, camera, drawing helpers */
/* ---------- killzone: AO 2025 Volkus map 1: [piece, centre x, y, rotation] as in src/killzones/volkus.js ---------- */
let LAY = {
  p: [
    ['A', 13.0, 17.0, 0],
    ['B', 7.0, 7.0, 180],
    ['C', 21.75, 15.75, 90],
    ['D', 16.875, 5.875, 180],
    ['E', 22.5, 7.25, 90],
    ['F', 5.5, 17.375, 90],
    ['G', 6.5, 7.5, 90],
    ['H', 19.5, 12.625, 90],
    ['I', 14.75, 11.0, 0],
    ['J', 19.375, 3.25, 90],
    ['K', 13.625, 17.0, 90],
    ['L', 4.25, 9.0, 90],
    ['M', 15.875, 18.5, 90],
    ['N', 10.125, 9.5, 90],
  ],
  mk: [
    [18.17, 3.79, 'or'],
    [14.96, 16.04, 'k'],
    [11.77, 10.21, 'g'],
  ],
  dz: ['x', 6, 1],
  zn: [
    [0, 0, 15, 22, 0, 't'],
    [15, 0, 30, 22, 1, 't'],
    [0, 0, 6, 22, 0, 'd'],
    [24, 0, 30, 22, 1, 'd'],
  ],
  cl: [15, 0, 15, 22],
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
const MAT = {
  stone: [138, 132, 116],
  dark: [95, 90, 79],
  slab: [168, 160, 140],
  rub: [110, 104, 90],
  lrub: [124, 118, 98],
  chip: [158, 151, 134],
  metal: [104, 110, 118],
  rust: [132, 78, 52],
  fire: [150, 110, 70],
  gate: [172, 106, 52],
  wood: [120, 92, 60],
  lad: [226, 180, 60],
  ladd: [150, 110, 30],
  dead: [92, 92, 88],
  flies: [184, 214, 74],
  /* operatives in the colour of their side: Player 1, Player 2, NPOs */
  p0: [214, 88, 76],
  p0d: [132, 48, 42],
  p1: [56, 146, 176],
  p1d: [32, 88, 108],
  npo: [134, 168, 78],
  npod: [82, 106, 46],
  bone: [214, 204, 178],
  skin: [200, 184, 150],
  base: [40, 40, 38],
  shield: [150, 156, 164],
  mine: [70, 60, 50],
  gold: [214, 180, 90],
};
/* the two sides of an example: Player 1 red and Player 2 blue as in the real game (--p0, --p1, --npo in style.css), NPOs green.
   [name, short name] each; the second side can be NPOs, or they are the third side (Adversary Ops) */
const SCOL = { p0: ['#f2756b', '224,72,62'], p1: ['#41a9c9', '65,169,201'], npo: ['#9cc25b', '156,194,91'] };
const sides = (a, b, npo, third) =>
  [a, b].concat(third ? [third] : []).map(([n, s], i) => {
    const green = i === 2 || (i && npo),
      m = i ? (green ? 'npo' : 'p1') : 'p0',
      [c, z] = SCOL[m];
    /* c = lines and names, z = zones on the map (as in nemesis/mission.js), bg = background of a label */
    return { c, z, cd: `rgba(${z},.44)`, bg: `rgba(${z.split(',').map(v => Math.round(v * 0.6))},.95)`, n, s, m, npo: green ? 1 : 0 };
  });
let SIDE = sides(['Angels of Death', 'AoD'], ['Plague Marines', 'PM']);
/* the colour of a side as text: lighter, so that it is easy to read on the dark background */
const SIDET = s => `color-mix(in srgb,${SIDE[s].c} 68%,#fff)`;
const MKC = { g: [163, 168, 174], k: [52, 52, 52], or: [232, 137, 79], sab: [120, 60, 50] };
/* ---------- terrain: the shared shapes of volkus-pieces.js ---------- */
function terrain() {
  DOORS = [];
  FIXG = [];
  return LAY.p.map(([id, x, y, r]) => {
    const q = { id, x, y, r },
      V = VPC[id],
      rect = (x0, y0, x1, y1) => {
        const a = vpAt(q, x0, y0),
          b = vpAt(q, x1, y1);
        return [Math.min(a[0], b[0]), Math.min(a[1], b[1]), Math.max(a[0], b[0]), Math.max(a[1], b[1])];
      };
    (V.doors || []).forEach(([dx, dy, w]) => {
      const [a, b] = vpAt(q, dx, dy);
      DOORS.push({ p: id, x: a, y: b, k: 'd', w });
    });
    const boxes = vpSolids(q);
    /* what stands on the ground stops movement; doors are Accessible */
    boxes.forEach(b => {
      if (b.z0 === 0) b.R.forEach(([a, b, c, d, m]) => m !== 'gate' && FIXG.push([a, b, c, d, id]));
    });
    return { id, t: OTY[id], x, y, boxes, top: Math.max(...boxes.map(b => b.z1)), bb: rect(0, 0, V.sz[0], V.sz[1]) };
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
const MV = mapView(
  () => [W, H],
  () => [BW, BH],
  () => (SW.dims ? [44, 44] : [24, 24]),
);
let OMc = null;
function proj(p) {
  if (ortho) {
    const [x, y] = MV.to(OMc, p[0], p[1]);
    return [x, y, 1000 - (p[2] || 0), p];
  }
  const E = C0.e,
    A = C0.f,
    R = C0.r,
    U = C0.u,
    x = p[0] - E[0],
    y = p[1] - E[1],
    h = p[2] - E[2],
    z = x * A[0] + y * A[1] + h * A[2],
    F = FOC() / z;
  return [W / 2 + (x * R[0] + y * R[1] + h * R[2]) * F, H / 2 - (x * U[0] + y * U[1] + h * U[2]) * F, z, p];
}
/* the point of the floor under a pixel */
function floorAt(sx, sy) {
  if (ortho) return MV.from(MV.calc(), sx, sy);
  C0 = cam();
  const F = FOC(),
    d = [0, 1, 2].map(i => C0.f[i] + (C0.r[i] * (sx - W / 2)) / F - (C0.u[i] * (sy - H / 2)) / F);
  if (d[2] >= 0) return null;
  const t = -C0.e[2] / d[2];
  return [C0.e[0] + t * d[0], C0.e[1] + t * d[1]];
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
  faces.push(
    Object.assign(
      {
        P,
        d: ortho ? 1000 - Math.max(...pts.map(p => p[2])) : Math.hypot(...sub(ce, C0.e)),
        col: /^rgb/.test(m) ? m : /^r?#/.test(m) ? m.replace('r#', '#') : shade(m, n, hi),
        pick,
      },
      extra || {},
    ),
  );
}
function boxFaces(b, pick, hi) {
  const { C, z0, z1, m } = b;
  const P3 = (i, z) => [C[i][0], C[i][1], z];
  if (b.f) {
    if (ortho) {
      const top = (Q, m) => pushFace(Q.map(p => [p[0], p[1], z1]), [0, 0, 1], hi ? m : vpMapCol(m, z1), pick, hi, { d: 1000 - (m === 'gate' ? 9 : z1), ns: m === 'slab' });
      if (b.T) top(b.T, m);
      else b.R.forEach(([x0, y0, x1, y1, w]) => top([[x0, y0], [x1, y0], [x1, y1], [x0, y1]], w));
    } else
      vpFaces(b, C0.e, (f, d) => {
        const P = f.p.map(proj);
        faces.push({ P, H: f.h && f.h.length ? f.h.map(h => h.map(proj)) : null, d, col: shade(f.m, f.s || f.n, hi), D: f.D, q: f.q, pick, ns: f.top || f.q, ob: CUROB });
      });
    return;
  }
  if (ortho) {
    pushFace(
      [0, 1, 2, 3].map(i => P3(i, z1)),
      [0, 0, 1],
      hi ? m : vpMapCol(m, z1),
      pick,
      hi,
      { d: 1000 - (m === 'gate' ? 9 : z1), ns: m === 'slab' },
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
function poly(P, fill, stroke, w, H) {
  P = vpCut(P, proj);
  if (P.length < 3) return;
  if (H) H = H.map(h => vpCut(h, proj)).filter(h => h.length > 2);
  cx.beginPath();
  (H ? [P, ...H] : [P]).forEach(Q => {
    cx.moveTo(Q[0][0], Q[0][1]);
    for (let i = 1; i < Q.length; i++) cx.lineTo(Q[i][0], Q[i][1]);
    cx.closePath();
  });
  if (fill) {
    cx.fillStyle = fill;
    cx.fill('evenodd');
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
  vpLine(cx, [A, B], proj);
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
/* place of a label: as close as possible to where it belongs without covering another one (list labs in shared/map-view).
   Returns [x, y], null = no room within so many rows; a label at the edge of the picture moves inside */
function labPut(x, y, w, h, rows) {
  if (x + w > 0 && x < W) x = Math.max(2, Math.min(W - w - 2, x));
  let best = null;
  for (let r = 0; r <= rows * 2; r++)
    for (const v of r ? [-r, r] : [0])
      for (const u of [0, -1, 1, -2, 2]) {
        const dx = u * (w * 0.3 + 6),
          dy = (v / 2) * (h + 2),
          d = Math.hypot(dx * 1.2, dy);
        if ((!best || d < best[2]) && labFree(x + dx - 1, y + dy - 1, w + 2, h + 2)) best = [x + dx, y + dy, d];
      }
  if (best) labs.push([best[0], best[1], w, h]);
  return best;
}
/* thin line from a label that had to move to its place */
function labLine(q, x, y, w, h, c) {
  const a = [Math.max(x, Math.min(x + w, q[0])), Math.max(y, Math.min(y + h, q[1]))];
  if (Math.hypot(a[0] - q[0], a[1] - q[1]) < 9) return;
  LL.push([a, q, c]);
}
/* the labels of a picture are written after everything else, the most important ones choose their place first:
   0 operatives, 1 distances and other overlays, 2 objective markers, 3 equipment, 4 doors, 5 letters of the terrain (4 and 5 are left out without room) */
let LQ = [], // [importance, function that finds the place and hands over the painting with labP]
  LL = [], // lines
  LP = []; // painting
const labQ = (pr, f) => LQ.push([pr, f]);
const labP = f => LP.push(f);
function labAll() {
  LL = [];
  LP = [];
  LQ.sort((a, b) => a[0] - b[0]).forEach(x => x[1]());
  LL.forEach(([a, b, c]) => {
    cx.strokeStyle = c;
    cx.lineWidth = 1.5;
    cx.beginPath();
    cx.moveTo(...a);
    cx.lineTo(b[0], b[1]);
    cx.stroke();
  });
  LP.forEach(f => f());
}
function label(p, s, fg, bg, font, opt) {
  const q = proj(p);
  cx.font = font || '600 12px Barlow,sans-serif';
  cx.textAlign = 'center';
  const w = cx.measureText(s).width + 10,
    l = labPut(q[0] - w / 2, q[1] - 9, w, 18, opt ? 1 : 4) || (opt ? null : [q[0] - w / 2, q[1] - 9]);
  if (!l) return;
  const [x, y] = l;
  if (!opt) labLine(q, x, y, w, 18, bg);
  labP(() => {
    cx.font = font || '600 12px Barlow,sans-serif';
    cx.textAlign = 'center';
    cx.fillStyle = bg || 'rgba(18,20,17,.82)';
    cx.fillRect(x, y, w, 18);
    cx.fillStyle = fg || '#ece6d6';
    cx.fillText(s, x + w / 2, y + 13);
  });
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

/* shared/map-view: zoom, turn and move for the top-down map, used by the killzone tab and the example game.
   mapView(size, board, pad): functions that return [width, height] of the canvas, [width, height] of the board in inches and
   the space kept free beside the board in pixels [left/right, top/bottom]. The start view shows the whole board, edge A at the bottom.
   z = zoom (1 = whole board, smaller = space around it, so that buttons and labels at the edge cover nothing), a = clockwise turn in radians, x and y = shift of the view's centre in inches. */
/* share of the way to the goal covered in dt milliseconds: k per 1/60 s, so slow devices do not lag behind the finger */
const ease = (k, dt) => 1 - Math.pow(1 - k, Math.max(8, dt) / 16.7);
function mapView(size, board, pad) {
  const ZMIN = 0.5,
    ZMAX = 6,
    HALF = Math.PI / 2,
    now = { z: 1, a: 0, x: 0, y: 0 },
    goal = { z: 1, a: 0, x: 0, y: 0 },
    lim = (v, a, b) => Math.max(a, Math.min(b, v));
  let two = null;
  /* pixels per inch that show the whole board at this angle */
  const fit = a => {
    const [w, h] = size(),
      [bw, bh] = board(),
      [px, py] = pad(),
      c = Math.abs(Math.cos(a)),
      s = Math.abs(Math.sin(a));
    return Math.max(1, Math.min((w - 2 * (px * c + py * s)) / (bw * c + bh * s), (h - 2 * (px * s + py * c)) / (bw * s + bh * c)));
  };
  const calc = v => {
    const [w, h] = size(),
      [bw, bh] = board();
    return { sc: fit(v.a) * v.z, a: v.a, c: Math.cos(v.a), s: Math.sin(v.a), w2: w / 2, h2: h / 2, mx: bw / 2 + v.x, my: bh / 2 + v.y };
  };
  /* board inches to pixels and back */
  const to = (o, x, y) => {
    const dx = (x - o.mx) * o.sc,
      dy = (y - o.my) * o.sc;
    return [o.w2 + dx * o.c + dy * o.s, o.h2 + dx * o.s - dy * o.c];
  };
  const from = (o, px, py) => {
    const u = (px - o.w2) / o.sc,
      v = (py - o.h2) / o.sc;
    return [o.mx + u * o.c + v * o.s, o.my + u * o.s - v * o.c];
  };
  /* shifts the view so that board point q lies under pixel (px, py) */
  const hold = (q, px, py) => {
    const p = from(calc(goal), px, py),
      [bw, bh] = board();
    goal.x = lim(goal.x + q[0] - p[0], -bw / 2, bw / 2);
    goal.y = lim(goal.y + q[1] - p[1], -bh / 2, bh / 2);
  };
  const zoom = (f, px, py) => {
    const [w, h] = size(),
      x = px == null ? w / 2 : px,
      y = py == null ? h / 2 : py,
      q = from(calc(goal), x, y);
    goal.z = lim(goal.z * f, ZMIN, ZMAX);
    hold(q, x, y);
  };
  const move = (dx, dy) => {
    const [w, h] = size();
    hold(from(calc(goal), w / 2, h / 2), w / 2 + dx, h / 2 + dy);
  };
  return {
    calc: () => calc(now),
    to,
    from,
    zoom,
    move,
    turn: d => (goal.a += d),
    quarter: () => (goal.a = (Math.round(goal.a / HALF) + 1) * HALF),
    /* two fingers at pixels A and B: zoom, turn and move together; small twists while zooming do not turn the map */
    fingers(A, B) {
      const n = { d: Math.hypot(B[0] - A[0], B[1] - A[1]) || 1, t: Math.atan2(B[1] - A[1], B[0] - A[0]), x: (A[0] + B[0]) / 2, y: (A[1] + B[1]) / 2 };
      if (two) {
        let da = n.t - two.t;
        da -= Math.round(da / (2 * Math.PI)) * 2 * Math.PI;
        n.tw = two.tw + da;
        n.on = two.on || Math.abs(n.tw) > 0.12;
        const o = calc(goal),
          q = from(o, two.x, two.y);
        if (n.on) goal.a += da;
        goal.z = lim((o.sc * n.d) / two.d / fit(goal.a), ZMIN, ZMAX);
        hold(q, n.x, n.y);
      } else {
        n.tw = 0;
        n.on = false;
      }
      two = n;
    },
    /* end of a two-finger or turning gesture: an almost straight map becomes straight */
    end() {
      two = null;
      const r = Math.round(goal.a / HALF) * HALF;
      if (Math.abs(goal.a - r) < 0.14) goal.a = r;
    },
    /* back to the start view, by the shorter way round */
    reset(jump) {
      const full = 2 * Math.PI;
      now.a -= Math.round(now.a / full) * full;
      Object.assign(goal, { z: 1, a: 0, x: 0, y: 0 });
      if (jump) Object.assign(now, goal);
    },
    /* the view as data; with v = shows this one at once (ui/resume) */
    view(v) {
      if (v) ['z', 'a', 'x', 'y'].forEach(p => Number.isFinite(v[p]) && (now[p] = goal[p] = v[p]));
      return Object.assign({}, goal);
    },
    /* one animation step towards the goal; true while the view is still changing */
    step(k) {
      let on = false;
      ['z', 'a', 'x', 'y'].forEach(p => {
        const d = goal[p] - now[p];
        if (!d) return;
        now[p] = Math.abs(d) < 1e-3 ? goal[p] : now[p] + d * k;
        on = true;
      });
      return on;
    },
  };
}
/* labels on the maps do not cover each other: labNew() at the start of a drawing, then labY(x, y, w, h) for each label.
   Returns the top edge: y, or the nearest free place above or below it, at most two rows away. Without one it covers others at y, but never
   an entry with a fifth field (keep: base or number of an operative, objective marker): null = there is no room for it */
let labs = [];
const labNew = () => (labs = []);
const labHit = (x, y, w, h, keep) => labs.some(b => (b[4] || !keep) && x + w > b[0] && b[0] + b[2] > x && y + h > b[1] && b[1] + b[3] > y);
const labFree = (x, y, w, h) => !labHit(x, y, w, h);
const labRow = (x, y, w, h) => [0, -0.5, 0.5, -1, 1, -1.5, 1.5, -2, 2].map(k => y + k * (h + 1)).find(v => labFree(x, v, w, h));
function labY(x, y, w, h, keep) {
  const v = labRow(x, y, w, h) ?? (labHit(x, y, w, h, 1) ? null : y);
  if (v != null) labs.push([x, v, w, h, keep]);
  return v;
}

/* shared/map-rulers: scale and dimensions, measuring between two points and the range of a marker: the same on the map of the killzone tab and of the example missions */
/* unit of the map: inches or centimetres, kept for the next time */
const MU = {
  u: (() => {
    try {
      return localStorage.getItem('kt-unit') === 'cm' ? 'cm' : 'in';
    } catch (e) {
      return 'in';
    }
  })(),
  cm: () => MU.u === 'cm',
  swap() {
    MU.u = MU.cm() ? 'in' : 'cm';
    try {
      localStorage.setItem('kt-unit', MU.u);
    } catch (e) {}
  },
  in: v => (Math.round(v * 10) / 10).toFixed(1).replace('.0', '').replace('.', ',') + '"',
  /* a length, a number of the scale */
  len(v) {
    if (!MU.cm()) return MU.in(v);
    const c = Math.round(v * 25.4) / 10;
    return (c >= 100 ? String(Math.round(c)) : c.toFixed(1).replace('.0', '')).replace('.', ',') + ' cm';
  },
  tick: v => (MU.cm() ? String(Math.round(v * 2.54)) : MU.in(v)),
  name: () => 'Unit: ' + (MU.cm() ? 'cm' : 'inches'),
};
/* drawing with the functions of the map: d = { bw, bh: size of the board, ortho, seg(a, b, colour, width, dash), tag(point, text, colour, background), ring(x, y, r, colour, width, dash) } */
function rulScale({ bw, bh, ortho, seg, tag }) {
  const cm = MU.cm(),
    stp = cm ? 10 / 2.54 : 6,
    /* the last number is left out where it would touch the length of the edge */
    list = (a, l) => {
      const r = [];
      for (let v = a; v <= l + 0.01; v += stp) r.push(v);
      if (Math.abs(r[r.length - 1] - l) > ((0.5 * stp) / 6) * (cm ? 1.6 : 1)) r.push(l);
      return r;
    };
  list(0, bw).forEach(x => {
    seg([x, 0, 0], [x, -0.5, 0], '#d9d3c0');
    tag([x, ortho ? -0.9 : -1.2, 0], MU.tick(x));
  });
  list(stp, bh).forEach(y => {
    seg([0, y, 0], [-0.5, y, 0], '#d9d3c0');
    tag([ortho ? -1.1 : -1.4, y, 0], MU.tick(y));
  });
}
/* size of a terrain piece (bb = its box seen from above, top = its height) and its distance to the nearest edges */
function rulPiece({ bw, bh, ortho, seg, tag }, [x0, y0, x1, y1], top) {
  const hc = '#ff8f86',
    bg = 'rgba(150,40,34,.9)',
    len = MU.len;
  seg([x0, y0 - 0.6, 0.05], [x1, y0 - 0.6, 0.05], hc, 2);
  seg([x0, y0 - 0.9, 0.05], [x0, y0 - 0.3, 0.05], hc, 2);
  seg([x1, y0 - 0.9, 0.05], [x1, y0 - 0.3, 0.05], hc, 2);
  tag([(x0 + x1) / 2, y0 - 1.2, 0.05], len(x1 - x0), '#fff', bg);
  seg([x1 + 0.6, y0, 0.05], [x1 + 0.6, y1, 0.05], hc, 2);
  seg([x1 + 0.3, y0, 0.05], [x1 + 0.9, y0, 0.05], hc, 2);
  seg([x1 + 0.3, y1, 0.05], [x1 + 0.9, y1, 0.05], hc, 2);
  tag([x1 + 1.4, (y0 + y1) / 2, 0.05], len(y1 - y0), '#fff', bg);
  if (!ortho) {
    seg([x1, y0, 0], [x1, y0, top], hc, 2);
    tag([x1, y0, top / 2], 'H ' + len(top), '#fff', bg);
  }
  const mx = (x0 + x1) / 2,
    my = (y0 + y1) / 2;
  [
    x0 < bw - x1 ? [[0, my], [x0, my], x0, [x0 / 2, my]] : [[x1, my], [bw, my], bw - x1, [(x1 + bw) / 2, my]],
    y0 < bh - y1 ? [[mx, 0], [mx, y0], y0, [mx, y0 / 2]] : [[mx, y1], [mx, bh], bh - y1, [mx, (y1 + bh) / 2]],
  ].forEach(([a, b, v, t]) => {
    seg([...a, 0.05], [...b, 0.05], '#e9d77a', 1.5, [5, 4]);
    tag([...t, 0.05], len(v), '#1a1c19', 'rgba(233,215,122,.95)');
  });
}
/* point A with its rings, and the line to point B */
function rulMeasure({ seg, tag, ring }, A, B) {
  if (!A) return;
  [1, 2, 3, 6].forEach(r => ring(A[0], A[1], r, 'rgba(65,169,201,.55)', 1, [4, 4]));
  [1, 2, 3, 6].forEach(r => tag([A[0] + r, A[1], 0.05], r + '"', '#cfeaf3', 'rgba(18,20,17,.7)'));
  ring(A[0], A[1], 0.25, '#41a9c9', 3);
  if (!B) return;
  ring(B[0], B[1], 0.25, '#41a9c9', 3);
  seg([A[0], A[1], 0.06], [B[0], B[1], 0.06], '#41a9c9', 3);
  tag([(A[0] + B[0]) / 2, (A[1] + B[1]) / 2, 0.06], MU.len(Math.hypot(B[0] - A[0], B[1] - A[1])), '#fff', 'rgba(30,110,140,.95)');
}
/* the result in words */
function rulText(A, B) {
  const dd = A && B ? Math.hypot(B[0] - A[0], B[1] - A[1]) : null;
  if (dd == null) return A ? '<p class="sm">Point A set. Now tap point B.</p>' : '';
  return `<p class="rul">${MU.len(dd)}</p>${MU.cm() ? `<p class="hint">= ${MU.in(dd)} · rules distances stay in inches</p>` : ''}<div class="row">${[
    [1, 'Control range'],
    [2, ''],
    [3, 'Dash'],
    [6, ''],
  ]
    .map(([v, l]) => `<span class="chip" style="${dd <= v ? 'border-color:var(--ok);color:var(--ok)' : ''}">${dd <= v ? '✓' : '✗'} ≤${v}" ${l}</span>`)
    .join('')}</div>`;
}
/* the line at the distance k around the outline P: round at the corners, as it is measured */
const plRound = (P, k) =>
  Array.from({ length: 72 }, (_, i) => {
    const a = (i * Math.PI) / 36,
      u = [Math.cos(a), Math.sin(a)],
      q = P.reduce((b, p) => (p[0] * u[0] + p[1] * u[1] > b[0] * u[0] + b[1] * u[1] + 1e-9 ? p : b));
    return [q[0] + u[0] * k, q[1] + u[1] * k];
  });
/* the distance r around the outline P of what is selected: a ring on top of everything with its number; W = width of the picture. Returns the ring in pixels */
function rangeRing(cx, proj, W, P, r, z) {
  const Q = vpCut(plRound(P, r).map(p => proj([...p, z + 0.04])), proj);
  if (Q.length < 3) return null;
  cx.beginPath();
  Q.forEach((p, i) => cx[i ? 'lineTo' : 'moveTo'](p[0], p[1]));
  cx.closePath();
  cx.fillStyle = 'rgba(255,255,255,.13)';
  cx.fill();
  [
    ['rgba(20,18,14,.75)', 4, []],
    ['#fff', 2, [6, 4]],
  ].forEach(([c, w, d]) => {
    cx.strokeStyle = c;
    cx.lineWidth = w;
    cx.setLineDash(d);
    cx.stroke();
  });
  cx.setLineDash([]);
  const q = Q.reduce((a, b) => (b[0] > a[0] ? b : a)),
    x = Math.min(q[0] + 3, W - 22);
  cx.fillStyle = 'rgba(18,20,17,.92)';
  cx.fillRect(x, q[1] - 8, 20, 16);
  cx.fillStyle = '#fff';
  cx.font = '700 12px Barlow,sans-serif';
  cx.textAlign = 'center';
  cx.fillText(r + '"', x + 10, q[1] + 4);
  labs.push([x, q[1] - 8, 20, 16, 1]);
  return Q;
}

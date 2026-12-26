/* shared/fingers: keeps the list of fingers on a map correct, so that zoom and move never get stuck; used by the killzone tab and the example game.
   pts = Map(pointer id -> [x, y]) of the caller, lost() = the caller forgets the gesture in progress.
   The iPhone sometimes takes a touch away (edge swipe, notification, app switch) without telling the page: the finger that is gone
   would then count for ever and every later gesture would be read as two or three fingers. */
function fingerGuard(cv, pts, lost) {
  const clear = () => {
    if (!pts.size) return;
    pts.clear();
    lost();
  };
  /* the first finger of a new touch: nothing else can be on the map */
  cv.addEventListener('pointerdown', e => {
    if (e.isPrimary) clear();
    try {
      cv.setPointerCapture(e.pointerId);
    } catch (x) {
      /* the finger is already gone; the map still works without capture */
    }
  });
  const left = e => {
    if (!e.touches.length) clear();
  };
  cv.addEventListener('touchend', left);
  cv.addEventListener('touchcancel', left);
  cv.addEventListener('touchstart', e => {
    if (pts.size <= e.touches.length) return;
    const keep = [...pts].slice(-e.touches.length);
    lost();
    pts.clear();
    keep.forEach(([k, v]) => pts.set(k, v));
  }, { passive: true });
  /* the page itself must not scroll or zoom under the map */
  const stay = e => e.cancelable && e.preventDefault();
  ['touchmove', 'gesturestart', 'gesturechange'].forEach(t => cv.addEventListener(t, stay, { passive: false }));
  window.addEventListener('blur', clear);
  document.addEventListener('visibilitychange', () => document.hidden && clear());
}
/* two fingers in the 3D view, one step per call with their places A and B in pixels: f(zoom, clockwise turn, tilt, middle, shift of the middle).
   What they do first decides: moving up or down side by side tilts the view, everything else zooms, turns and moves it. end() = the fingers are gone */
function twoFingers(f) {
  let o = null;
  return {
    end: () => (o = null),
    step(A, B) {
      const n = { d: Math.hypot(B[0] - A[0], B[1] - A[1]) || 1, t: Math.atan2(B[1] - A[1], B[0] - A[0]), x: (A[0] + B[0]) / 2, y: (A[1] + B[1]) / 2 };
      if (!o) return void (o = Object.assign({ s: n, k: '' }, n));
      const turn = (a, b) => a - b - Math.round((a - b) / (2 * Math.PI)) * 2 * Math.PI,
        s = o.s,
        w = Math.abs(turn(n.t, s.t));
      let k = o.k;
      if (!k) {
        if (Math.abs(Math.log(n.d / s.d)) > 0.1 || w > 0.12 || Math.abs(n.x - s.x) > 12) k = 'map';
        else if (Math.abs(n.y - s.y) > 12) k = 'tilt';
        else return;
      }
      if (k === 'tilt') f(1, 0, n.y - o.y, [n.x, n.y], [0, 0]);
      else f(n.d / o.d, turn(n.t, o.t), 0, [n.x, n.y], [n.x - o.x, n.y - o.y]);
      o = Object.assign({ s, k }, n);
    },
  };
}
/* what a tap means: l = [[x, y, id, weight], ...] in pixels, label and place of each door, marker and operative; a finger needs about 44 pixels.
   The nearest one wins. Weight above 1 = it only wins when the tap is clearly nearer to it (printed on the map, while the others stand on it) */
function tapNear(l, x, y) {
  let r = null,
    m = Infinity;
  l.forEach(([a, b, id, w = 1]) => {
    const d = Math.max(Math.abs(x - a) / 24, Math.abs(y - b) / 20);
    if (d <= 1 && d * w <= m) {
      m = d * w;
      r = id;
    }
  });
  return r;
}

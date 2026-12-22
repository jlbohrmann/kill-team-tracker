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
/* the door meant by a tap: l = [[x, y, id], ...] in pixels, label and opening of each door; a finger needs about 44 pixels */
function doorNear(l, x, y) {
  let r = null,
    m = 1;
  l.forEach(([a, b, id]) => {
    const d = Math.max(Math.abs(x - a) / 24, Math.abs(y - b) / 20);
    if (d <= m) {
      m = d;
      r = id;
    }
  });
  return r;
}

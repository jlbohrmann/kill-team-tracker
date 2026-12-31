/* ui/hold: The page does not jump after a tap: what was tapped (or the nearest thing that is still there) stays at the same height of the screen */
/* Safari does not do this by itself. toTop() and the other places that move the page on purpose switch it off for this tap with noHold() */
let HOLDOFF = 0;
const noHold = () => {
  HOLDOFF++;
  document.body.style.minHeight = '';
};
const HOLDFAR = 120;
const HOLDSEL = '[data-a],[data-tab],[data-kz],[data-f],summary,h2,h3,h4';
/* things that can be found again after the page was drawn anew: kind, data and position among equal ones */
const HOLDBOX = '#score,#left,#side';
function holdMap() {
  const n = {},
    m = new Map();
  document.querySelectorAll(HOLDBOX).forEach(b =>
    b.querySelectorAll(HOLDSEL).forEach(e => {
      const k = b.id + e.tagName + JSON.stringify(e.dataset) + (/^(H\d|SUMMARY)$/.test(e.tagName) ? e.textContent : '');
      n[k] = (n[k] || 0) + 1;
      m.set(k + n[k], e);
    }),
  );
  return m;
}
function holdStart(e) {
  const t = e.target;
  if (!t.closest || t.closest('#kx,#info,.pkh') || innerWidth > 980) return; // two columns: the right one scrolls by itself
  const r0 = t.getBoundingClientRect();
  if (r0.bottom < 0 || r0.top > innerHeight) return; // not tapped by a finger
  const tap = t.closest(HOLDSEL) || t,
    y = (t.closest(HOLDBOX) ? tap.getBoundingClientRect().top : innerHeight / 2) + 1,
    l = [];
  holdMap().forEach((x, k) => {
    const r = x.getBoundingClientRect();
    if (r.height && r.bottom > 0 && r.top <= y) l.push([k, r.top, x]);
  });
  /* the tapped thing first, then what stands above it. What stands below does not count: it moves when a list gets shorter */
  const far = q => (q[2] === tap ? -1 : y - q[1]);
  l.sort((a, b) => far(a) - far(b));
  const h = { l, t, tap, top: t.getBoundingClientRect().top, y: scrollY, in: !!t.closest(HOLDBOX), step: !!t.closest('#step'), off: HOLDOFF };
  requestAnimationFrame(() => holdEnd(h));
}
function holdEnd(h) {
  if (h.off !== HOLDOFF) return;
  kwRun(); // marks keywords, which can change the height of a line
  const B = document.body,
    vis = x => x.isConnected && x.getBoundingClientRect().height > 0;
  let y = h.y;
  if (h.in && vis(h.t)) y = scrollY + h.t.getBoundingClientRect().top - h.top;
  else {
    const m = holdMap(),
      to = ([k, top]) => scrollY + m.get(k).getBoundingClientRect().top - top,
      same = q => m.has(q[0]) && vis(m.get(q[0])),
      tap = h.l[0] && h.l[0][2] === h.tap && same(h.l[0]) ? h.l[0] : null,
      /* a neighbour that moved far: something new stands above it, which has to stay in view */
      f = tap || h.l.find(q => same(q) && Math.abs(to(q) - y) <= HOLDFAR);
    if (f) y = to(f);
  }
  /* the step became so short that nothing of it would be left on the screen: its beginning */
  const s = $('step').getBoundingClientRect();
  if (h.step && s.height && s.bottom + scrollY - y < 160) y = s.top + scrollY - 56;
  y = Math.max(0, y);
  /* the page became too short for this position: free space at its end */
  B.style.minHeight = '';
  if (B.offsetTop + B.offsetHeight < y + innerHeight - 1 && y > 0) B.style.minHeight = y + innerHeight + 'px';
  if (Math.abs(scrollY - y) >= 1) scrollTo(0, y);
}
/* the free space goes away as soon as the page is scrolled up */
addEventListener('scroll', () => {
  const B = document.body,
    n = scrollY + innerHeight;
  if (B.style.minHeight && n < parseFloat(B.style.minHeight) - 1) B.style.minHeight = n + 'px';
}, { passive: true });
addEventListener('click', holdStart, true);
addEventListener('change', holdStart, true);

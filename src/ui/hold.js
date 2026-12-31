/* ui/hold: The page does not jump after a tap: what was tapped (or the nearest thing that is still there) stays at the same height of the screen */
/* Safari does not do this by itself. toTop() and the other places that move the page on purpose switch it off for this tap with noHold() */
let HOLDOFF = 0;
const noHold = () => {
  HOLDOFF++;
  document.body.style.minHeight = '';
};
const HOLDFAR = 120;
const HOLDSEL = '[data-a],[data-tab],[data-kz],[data-f],summary,h2,h3,h4';
/* things that can be found again after the page was drawn anew: kind, data, text of a heading and position among equal ones */
const HOLDBOX = '#score,#left,#side';
const holdText = e => (/^(H\d|SUMMARY)$/.test(e.tagName) ? e.textContent : null);
/* all things in the box b that look like this one */
const holdLike = ({ b, q, x }) => [...$(b).querySelectorAll(q)].filter(e => x === null || e.textContent === x);
function holdKey(e, b) {
  const k = { b: b.id, x: holdText(e), q: e.tagName };
  for (const a of e.attributes) if (a.name.startsWith('data-')) k.q += `[${a.name}="${CSS.escape(a.value)}"]`;
  k.n = holdLike(k).indexOf(e);
  return k;
}
/* A field that is still being typed in, when a button is tapped. On an iPhone the tap does not end the entry: the button would work with the old value.
   Elsewhere the entry ends too early: the page is drawn anew under the finger and the tap is lost. So the entry ends here, then the button is pressed */
const typing = e => {
  const a = document.activeElement,
    b = e.target.closest && e.target.closest('button,[data-a]');
  return b && a !== b && a.matches('input:not([type=checkbox],[type=radio],[type=file]),textarea') ? [a, b] : null;
};
addEventListener('mousedown', e => typing(e) && e.preventDefault(), true);
addEventListener('click', e => {
  const [a, b] = typing(e) || [];
  if (!a) return;
  const k = holdKey(b, b.parentElement.closest('[id]') || document.body);
  a.blur();
  if (b.isConnected) return;
  e.stopImmediatePropagation();
  const n = k.b && holdLike(k)[k.n];
  if (n) n.click();
}, true);
function holdStart(e) {
  const t = e.target;
  if (!t.closest || t.closest('#kx,#info,.pkh') || innerWidth > 980) return; // two columns: the right one scrolls by itself
  const r0 = t.getBoundingClientRect();
  if (r0.bottom < 0 || r0.top > innerHeight) return; // not tapped by a finger
  const tap = t.closest(HOLDSEL) || t,
    y = (t.closest(HOLDBOX) ? tap.getBoundingClientRect().top : innerHeight / 2) + 1,
    l = [];
  document.querySelectorAll(HOLDBOX).forEach(b =>
    b.querySelectorAll(HOLDSEL).forEach(x => {
      const r = x.getBoundingClientRect();
      if (r.height && r.bottom > 0 && r.top <= y) l.push([holdKey(x, b), r.top, x]);
    }),
  );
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
    const now = q => (q[3] = q[3] || holdLike(q[0])[q[0].n]),
      to = q => scrollY + now(q).getBoundingClientRect().top - q[1],
      same = q => !!now(q) && vis(now(q)),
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
/* keyboard: the focus stays on what was pressed, also when the page was drawn anew; Space and Enter tick a line of the checklist, arrows change the tab */
addEventListener('click', e => {
  if (e.detail || !e.isTrusted) return; // finger or mouse
  const t = e.target.closest && e.target.closest(HOLDSEL),
    b = t && t.closest(HOLDBOX);
  if (b) keyHold(holdKey(t, b));
}, true);
function keyHold(k) {
  requestAnimationFrame(() => {
    const a = document.activeElement,
      n = (!a || a === document.body) && $('info').hidden && holdLike(k)[k.n];
    if (n) n.focus({ preventScroll: true });
  });
}
addEventListener('keydown', e => {
  const t = e.target;
  if (!t || !t.matches) return;
  if (t.matches('[role=checkbox]') && (e.key === ' ' || e.key === 'Enter')) {
    e.preventDefault();
    const k = holdKey(t, t.closest(HOLDBOX));
    t.click();
    keyHold(k);
  }
  const d = { ArrowLeft: -1, ArrowRight: 1 }[e.key];
  if (d && t.matches('.tabs [role=tab]')) {
    const l = [...t.parentNode.children],
      n = l[(l.indexOf(t) + d + l.length) % l.length];
    e.preventDefault();
    n.click();
    n.focus();
  }
});
addEventListener('click', holdStart, true);
addEventListener('change', holdStart, true);

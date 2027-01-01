/* ui/resume: The app opens again exactly where it was left. A phone throws the page away when the app was in the background for a while; the game itself is kept in S (core/state) */
/* Here: everything that is only on the screen (tool, place on the page, open boxes, view of the map, open text, example game), kept under its own key, never in S.
   Written shortly after each tap or scroll and when the app goes to the background; read once in start() (core/boot).
   Not kept: what is behind a cover (secret selections, SS_OPEN), a secret Tac Op and questions before something is deleted. */
const RK = 'kt-place-v1';
/* boxes that must not open by themselves */
const RSNOT = /^(mytac|reset|newstart|rr)(\||$)/;
let RSON = false, // the old place is shown, from now on the new one is kept
  RST = 0;
/* place in a box that scrolls: the heading or button at its top and how far it is from the top, else pixels (a font can make lines longer) */
function rsAnchor() {
  const top = ($('top').getBoundingClientRect().bottom || 0) + 1;
  let b = null;
  document.querySelectorAll(HOLDBOX).forEach(x =>
    x.querySelectorAll(HOLDSEL).forEach(e => {
      const r = e.getBoundingClientRect();
      if (r.height && r.top >= top && r.top < innerHeight && (!b || r.top < b[2])) b = [e, x, r.top];
    }),
  );
  return b && [holdKey(b[0], b[1]), b[2]];
}
function rsNow() {
  const sec = SS_OPEN !== null,
    y = sec ? 0 : Math.round(scrollY),
    i = !$('info').hidden && INFO_CUR,
    info = i && !sec && ![i, ...INFO_ST].some(k => RSNOT.test(k));
  return {
    y,
    at: y ? rsAnchor() : null,
    side: $('side').scrollTop,
    tool: TOOL ? 1 : 0,
    bar: BARY,
    open: [...OPEN],
    rq: RQ,
    mcq: MCQ,
    mt: MAPTAB,
    plb: PLBACK,
    map: K.view(),
    info: info ? [i, INFO_ST, INFO_SRC, document.querySelector('#info .icard').scrollTop] : null,
    ex: window.KTEX ? KTEX.place() : null,
  };
}
function rsSave() {
  clearTimeout(RST);
  RST = 0;
  if (!RSON) return;
  try {
    localStorage.setItem(RK, JSON.stringify(rsNow()));
  } catch (e) {} // save() tells when the storage is full
}
const rsSoon = () => {
  clearTimeout(RST); // not in the middle of scrolling
  RST = setTimeout(rsSave, 300);
};
['click', 'change', 'input', 'scroll', 'toggle', 'pointerup', 'wheel', 'keyup'].forEach(t => addEventListener(t, rsSoon, { passive: true, capture: true }));
document.addEventListener('visibilitychange', () => document.hidden && rsSave());
addEventListener('pagehide', rsSave);

/* before the first drawing */
function rsRead() {
  let p = null;
  try {
    p = ls.get(RK);
    if (!p || typeof p !== 'object') return null;
    /* n = how often this place was opened without anything after it: one that stops the app is not tried for ever */
    if (p.n >= 2) return null;
    localStorage.setItem(RK, JSON.stringify(Object.assign({}, p, { n: (p.n || 0) + 1 })));
    (Array.isArray(p.open) ? p.open : []).forEach(k => OPEN.add(k));
    TOOL = !!p.tool && narrow();
    Object.assign(BARY, p.bar);
    RQ = String(p.rq || '');
    MCQ = p.mcq || {};
    MAPTAB = p.mt || '';
    PLBACK = +p.plb || 0;
  } catch (e) {
    console.warn(e);
  }
  return p;
}
/* after the first drawing */
function rsShow(p) {
  const done = () => (RSON = true);
  if (!p) return done();
  const part = f => {
    try {
      f();
    } catch (e) {
      console.warn(e);
    }
  };
  let mine = true; // until somebody touches the page
  ['pointerdown', 'touchstart', 'wheel', 'keydown'].forEach(t => addEventListener(t, () => (mine = false), { passive: true, capture: true, once: true }));
  const scroll = () => {
    if (!mine) return;
    kwRun(); // marks keywords, which can change the height of a line
    const e = p.at && holdLike(p.at[0])[p.at[0].n],
      r = e && e.getBoundingClientRect(),
      y = Math.max(0, r && r.height ? scrollY + r.top - p.at[1] : +p.y || 0);
    scrollTo(0, y);
    $('side').scrollTop = +p.side || 0;
  };
  barDraw();
  part(() => K.view(p.map));
  part(() => {
    if (!p.info) return;
    INFO_ST = p.info[1];
    showInfo(p.info[0], true);
    INFO_SRC = p.info[2];
    if (INFO_SRC) showInfo(p.info[0], true);
    document.querySelector('#info .icard').scrollTop = p.info[3];
  });
  part(scroll);
  if (document.fonts) document.fonts.ready.then(() => part(scroll));
  /* the script of the example games comes after this one */
  const ex = () => {
    part(() => p.ex && KTEX.resume(p.ex));
    done();
  };
  window.KTEX ? ex() : document.addEventListener('DOMContentLoaded', ex);
}
/* the browser does not scroll by itself after loading */
try {
  history.scrollRestoration = 'manual';
} catch (e) {}

/* ui/tab-bar: Phone and narrow tablet: the fixed bar at the bottom. It shows either the game (score, step) or one of the tools (tabs of #side), each at the place where it was left */
/* Wide screens show both side by side and the row of tabs, the bar is hidden there (style.css, max-width 980px) */
const narrow = () => innerWidth <= 980;
const BARS = [
  ['', 'Game', '<path d="M5 21V4M5 5h13l-3 4 3 4H5"/>'],
  ['kz', 'Map', '<path d="M3 6l6-2 6 2 6-2v14l-6 2-6-2-6 2zM9 4v14M15 6v14"/>'],
  ['ops', 'Operatives', '<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20c0-4 3-6.5 6.5-6.5s6.5 2.5 6.5 6.5M15.5 4.8a3.5 3.5 0 0 1 0 6.4M18 14c2.3 1 3.5 3.2 3.5 6"/>'],
  ['dice', 'Dice', '<rect x="4" y="4" width="16" height="16" rx="3"/><path d="M8.5 8.5h.01M15.5 8.5h.01M12 12h.01M8.5 15.5h.01M15.5 15.5h.01" stroke-width="2.6"/>'],
  ['vp', 'Scoring', '<path d="M7 4h10v5a5 5 0 0 1-10 0zM7 6H3.5c0 3 1.5 5 4 5M17 6h3.5c0 3-1.5 5-4 5M12 14v4M8 20.5h8"/>'],
  ['ploy', 'Ploys', '<rect x="8" y="3" width="12" height="16" rx="2"/><path d="M8 6.5l-3.5 1 3 13.5 9-2M14 7.5l2.5 3.5-2.5 3.5-2.5-3.5z"/>'],
  ['rules', 'Rules', '<path d="M12 6c-2-1.7-5-2-8-2v14c3 0 6 .3 8 2 2-1.7 5-2 8-2V4c-3 0-6 .3-8 2zM12 6v14"/>'],
];
let TOOL = false; // a tool is on the screen, not the game
const BARY = {}; // where the page was, per entry of the bar
const barKey = () => (TOOL ? S.tab : '');
/* shows a tool (S.tab) or the game; y = place on the page, else where it was left */
function showTool(on, y) {
  if (!narrow()) return;
  noHold();
  if (TOOL !== !!on) BARY[barKey()] = scrollY;
  TOOL = !!on;
  barDraw();
  scrollTo(0, y != null ? y : BARY[barKey()] || 0);
  if (TOOL) renderTab(); // sizes are only known now
  upSoon();
}
function barDraw() {
  document.body.classList.toggle('tool', TOOL);
  const k = barKey();
  $('bar').querySelectorAll('button').forEach(b => {
    const on = b.dataset.bar === k;
    b.classList.toggle('on', on);
    on ? b.setAttribute('aria-current', 'page') : b.removeAttribute('aria-current');
  });
}
$('bar').innerHTML = BARS.map(([k, n, p]) => `<button type="button" data-bar="${k}"><svg viewBox="0 0 24 24" aria-hidden="true">${p}</svg><span>${n}</span></button>`).join('');
barDraw();
$('bar').addEventListener('click', e => {
  const b = e.target.closest('[data-bar]');
  if (!b) return;
  const k = b.dataset.bar;
  if (k === barKey()) {
    /* a second tap: back to the top */
    noHold();
    return scrollTo({ top: 0, behavior: 'smooth' });
  }
  BARY[barKey()] = scrollY;
  if (k) {
    S.tab = k;
    TOOL = true;
    save();
  }
  showTool(!!k, BARY[k] || 0);
});

/* ui/ops-free: Free mode of the Operatives tab: put any kill team together with the official selection rules, without touching the game or its setup */
/* S.ofree = { on, p: player like S.cfg.p[0], lib: the selections of this mode for each team }.
   The boxes are those of the setup (teamSel, rosterHtml ...). Everything inside .ofrm is drawn and tapped within ofDo(): there S.cfg, S.g and LIB are those of the free mode. */
let OFM = false,
  OFDRAW = false; // something has changed, the page must be drawn
const ofS = () => S.ofree || (S.ofree = { on: 0, p: defP(0), lib: {} });
const ofIs = () => !!(S.ofree && S.ofree.on);
const ofEl = t => !OFM && !!(t.closest && t.closest('.ofrm'));
function ofDo(f) {
  const F = ofS(),
    keep = [S.g, S.cfg, LIB];
  S.g = null;
  S.cfg = Object.assign({}, keep[1], { mode: 'pvp', nem: undefined, p: [F.p, defP(1)] });
  LIB = F.lib;
  OFM = true;
  try {
    return f();
  } finally {
    [S.g, S.cfg, LIB] = keep;
    OFM = false;
  }
}
/* a tap or input in the boxes of the free mode: the usual handler, then draw with the real game again */
function ofRun(e, f) {
  if (!ofEl(e.target)) return false;
  OFDRAW = false;
  ofDo(() => f(e));
  if (OFDRAW) render();
  else save();
  return true;
}
const ofSw = () =>
  `<div class="row frsw"><div class="seg" role="group" aria-label="Mode of the operatives"><button data-a="of-on" data-v="0" class="${ofIs() ? '' : 'on'}" aria-pressed="${!ofIs()}">With the game</button><button data-a="of-on" data-v="1" class="${ofIs() ? 'on' : ''}" aria-pressed="${ofIs()}">Free mode</button></div>${ib('ofree', 'Explain the free mode')}</div>`;
const ofInfo = () => ({
  t: 'Free mode',
  s: 'Operatives tab',
  h: '<p>Put together any kill team at any time. The selection rules are the official ones, as in the setup.</p><ul class="rl"><li>The running game and its kill teams do not change.</li><li>Your selection for each team is kept here until you start a new game.</li></ul>',
});
/* datacards of what is selected: equal operatives with equal weapons once */
function ofCards() {
  const p = S.cfg.p[0],
    td = TD[p.team],
    L = [];
  p.roster.forEach(r => {
    const t = td && td.ops.find(x => x.k === r.tpl);
    if (!t) return;
    const c = loTpl(t, r),
      k = JSON.stringify([t.k, c.wp]),
      x = L.find(y => y.k === k);
    if (x) x.n++;
    else L.push({ k, n: 1, t: c });
  });
  if (!L.length) return '';
  return `<details class="fold" data-k="ofc" ${OPEN.has('ofc') ? 'open' : ''}><summary>Datacards of the selection</summary>${L.map(x => `<div class="ofc"><h3>${x.n > 1 ? x.n + ' × ' : ''}${esc(x.t.n)}</h3>${dcBody(Object.assign({}, x.t, { lo: null }))}</div>`).join('')}</details>`;
}
const ofHtml = () =>
  ofDo(() => {
    const p = S.cfg.p[0];
    return `<div class="pbox ofrm" style="--c:var(--mut)">${teamSel(0)}${p.team === 'custom' ? `<label class="f">Team name<input data-f="custom" data-i="0" value="${esc(p.custom)}"></label>` : ''}${p.team ? `${ctSel(0)}${rosterHtml(0)}${equipHtml(0)}${tdEquip(0)}${ofCards()}` : ''}</div>`;
  });

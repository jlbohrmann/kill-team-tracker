/* ui/score: Header and score cards */
/* ================= RENDER: HEADER & SCORE ================= */
const PHN = {
  'pre-scout': 'Preparation',
  'pre-setup': 'Preparation',
  'pre-select': 'Preparation',
  'pre-deploy': 'Preparation',
  init: 'Strategy phase',
  ready: 'Strategy phase',
  gambit: 'Strategy phase',
  fire: 'Firefight phase',
  endtp: 'End of the Turning Point',
  end: 'End of the battle',
};
function renderTop() {
  const G = g();
  $('tps').innerHTML = (G && (nem() || cpve()) ? nDots() : [1, 2, 3, 4])
    .map(
      i =>
        `<i class="${G && G.step !== 'pre-setup' && G.step !== 'pre-select' && G.step !== 'pre-deploy' ? (i < G.tp || G.over ? 'done' : i == G.tp ? 'on' : '') : ''}"></i>`,
    )
    .join('');
  $('phase').textContent = tutS().on
    ? 'Tutorial'
    : !G || S.view === 'setup'
      ? 'Setup'
      : G.over
        ? 'End of the battle'
        : G.step.startsWith('pre')
          ? 'Preparation'
          : G.step === 'endtp'
            ? 'End of TP ' + G.tp
            : 'TP ' + G.tp + ' · ' + PHN[G.step];
  $('b-undo').disabled = !S.hist.length || S.view !== 'game';
  $('b-redo').disabled = !(S.redo || []).length || S.view !== 'game';
  $('b-setup').textContent = S.view === 'game' ? 'Setup' : 'Go to game';
  $('b-setup').disabled = S.view === 'setup' && !G;
}
function renderScore() {
  const G = g();
  const el = $('score');
  if (!G) {
    el.innerHTML = '';
    el.hidden = true;
    return;
  }
  el.hidden = false;
  const P = s => {
    const npo = s == 1 && pve();
    const cardBtns = PK().cards && !npo ? cardsHtml(s) : '';
    return `<div class="pl" style="--c:${col(s)}"><div class="nm">${esc(pname(s))}</div>
  <div class="big vpb">${total(s)}<small>VP</small></div>
  ${npo ? `<div class="big cpv">${alive(1).length}<small>NPOs</small></div>` : `<div class="big cpv">${G.cp[s]}<small>CP</small></div>`}
  <div class="tm">${esc(tname(s))} ${G.init === s ? '<span class="ini">· Initiative</span>' : ''}</div>
  ${npo ? '' : `<div class="cpb"><button data-a="cp" data-s="${s}" data-d="-1" aria-label="CP minus">−</button><button data-a="cp" data-s="${s}" data-d="1" aria-label="CP plus">+</button><span class="sm mut">CP</span></div>`}
  ${cardBtns}</div>`;
  };
  el.innerHTML =
    P(0) +
    `<div id="tpbig"><span>Turning Point</span><b>${G.step.startsWith('pre') ? '–' : G.tp}</b><span>${nem() || cpve() ? nMaxTxt() : 'of 4'}</span></div>` +
    P(1);
}
function cardsHtml(s) {
  const c = g().cards[s];
  const keys = Object.keys(c);
  if (!keys.length) return '';
  const lab = { rr: 'Re-roll', c1: '±1', c2: '±2', c3: '±3' };
  return `<div class="cards"><span class="sm mut">Initiative cards:</span>${keys.map(k => `<button data-a="card" data-s="${s}" data-k="${k}" class="${c[k] ? 'used' : ''}" title="Tap when used">${lab[k]}</button>`).join('')}</div>`;
}

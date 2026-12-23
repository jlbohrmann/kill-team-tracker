/* ui/datacards: Order symbols, operative cards (Activate, active operative) and one-line operatives that open when tapped */
const ORDN = { E: 'Engage', C: 'Conceal' };
/* own drawings: orange crosshair = Engage, blue shield = Conceal */
const ordSym = v =>
  v === 'E'
    ? `<svg class="osym oE" viewBox="0 0 24 24" role="img" aria-label="Engage"><title>Engage</title><circle cx="12" cy="12" r="6.5"/><path d="M12 1.5v6M12 16.5v6M1.5 12h6M16.5 12h6"/></svg>`
    : `<svg class="osym oC" viewBox="0 0 24 24" role="img" aria-label="Conceal"><title>Conceal</title><path d="M12 2l8.5 3v6.5c0 5-3.5 8.5-8.5 10.5-5-2-8.5-5.5-8.5-10.5V5z"/><path d="M7.5 12h9"/></svg>`;
const isInj = o => !o.inc && o.w < o.mw / 2;
/* an injured operative moves 2" less unless a rule ignores that */
const moveIgnored = (s, o) => !!(o.nem && ((o.nem.tr || []).includes('tenacious') || o.nem.alg === 'TYRANID')) || !!injIgn(s);
const noFear = s =>
  isT(s, 'angel-of-death') && S.cfg.p[s].ploys.some(x => x.n === 'And They Shall Know No Fear' && g().used[s][x.id]);
/* rule of this team that ignores the changes from being injured, '' if none */
const injIgn = s =>
  noFear(s) ? 'And They Shall Know No Fear' : isT(s, 'plague-marines') && S.cfg.p[s].equip['f:Plague Bells'] ? 'Plague Bells' : '';
const hpBar = o =>
  `<div class="hp${isInj(o) ? ' inj' : ''}" role="img" aria-label="${o.w} of ${o.mw} wounds"><i style="width:${Math.max(0, (o.w / o.mw) * 100)}%"></i><b>${o.w}/${o.mw}</b></div>`;
/* operatives already shown as a card in this step; the overview below leaves them out */
let FC_SHOWN = new Set();
function opState(o) {
  return o.inc ? 'incapacitated' : o.esc ? 'escaped' : o.res ? 'in reserve' : o.st === 'X' ? 'expended' : 'ready';
}
/* APL, Move, Save and behaviour as they are now */
function opStats(s, o) {
  const t = tplOf(s, o),
    a = g().act,
    mv = t && t.mv ? (isInj(o) && !moveIgnored(s, o) ? `<b class="bad">${moveNow(s, o, t.mv)}"</b>` : t.mv + '"') : '';
  return [o.nem ? 'Control ' + o.nem.ctl : 'APL ' + frApl(a && a.id == o.id ? a : { s, acts: [] }, o), mv ? 'Move ' + mv : '', t && t.sv ? 'Save ' + t.sv + '+' : '', o.beh ? esc(behOf(o.beh).n) : '', o.ca ? 'Counteract used' : '']
    .filter(Boolean)
    .map(x => `<span>${x}</span>`)
    .join('');
}
const wBtn = (s, o, d) =>
  `<button data-a="w" data-s="${s}" data-id="${o.id}" data-d="${d}" aria-label="${d < 0 ? `${-d} damage to ${esc(o.name)}` : `${esc(o.name)} regains ${d} wound`}">${d < 0 ? '−' + -d : '+' + d}</button>`;
const cardBtns = (s, o) =>
  (tplOf(s, o) ? `<button data-a="info" data-k="xdc|${s}|${esc(o.id)}">Datacard</button>` : '') +
  (o.inc ? '' : `<button data-a="info" data-k="fx|${s}|${esc(o.id)}">Effects</button>`);
/* large card. btn = html of the main button (Activate ..), '' for the active operative: its effects are listed below the card */
function ffCard(s, o, btn, note) {
  FC_SHOWN.add(o.id);
  return `<div class="fc ${o.inc ? 'dead' : o.st === 'X' ? 'x' : ''}" style="--c:${col(s)}"><div class="fch">${o.inc ? '' : ordSym(o.order)}<b>${esc(o.name)}</b><span class="sm mut">${opState(o)}</span></div>${hpRow(s, o)}<div class="fcs sm">${opStats(s, o)}${btn === '' ? '' : fxChips(s, o)}</div>${note ? `<p class="hint">${note}</p>` : ''}<div class="fca">${wBtn(s, o, -1)}${wBtn(s, o, 1)}${cardBtns(s, o)}${btn || ''}</div></div>`;
}
/* one line per operative: order, name, state, tokens, health bar. Tapping opens stats and buttons.
   full = Operatives tab, where order and state can be changed by hand */
function opLine(s, o, full) {
  const k = (full ? 'ol-' : 'oq-') + s + '-' + o.id,
    d = `data-s="${s}" data-id="${o.id}"`,
    st = opState(o),
    /* effects stay visible on the closed line; being injured is already shown by the red bar */
    fx = fxChips(s, o, e => !e.inj);
  return `<details class="ol${o.inc ? ' dead' : o.st === 'X' ? ' x' : ''}" style="--c:${col(s)}" data-k="${esc(k)}" ${OPEN.has(k) ? 'open' : ''}><summary>${o.inc ? '' : ordSym(o.order)}<b>${esc(o.name)}</b>${st === 'ready' ? '' : `<span class="sm mut">${st}</span>`}${hpRow(s, o)}${fx ? `<span class="olf">${fx}</span>` : ''}</summary><div class="olb"><div class="fcs sm">${opStats(s, o)}${fxChips(s, o, e => e.inj)}</div><div class="fca">${full ? wBtn(s, o, -3) : ''}${wBtn(s, o, -1)}${wBtn(s, o, 1)}${
    full
      ? `<button data-a="ord" ${d}>Order ↔</button><button data-a="st" ${d}>${o.st === 'R' ? '→ expended' : '→ ready'}</button><button data-a="kill" ${d}>${o.inc ? 'Back' : 'Incapacitate'}</button>`
      : ''
  }${cardBtns(s, o)}</div>${full && nem() ? nOpExtra(s, o) : ''}</div></details>`;
}
const actBtn = (s, o, a, lab, x) => `<button class="pri" data-a="${a}" data-s="${s}" data-id="${o.id}" ${x || ''}>${lab}</button>`;
/* all operatives that are not shown above, wounds can be changed here at any time */
function hpQuick() {
  const G = g();
  const sides = (G.ops[2] && G.ops[2].length ? [0, 1, 2] : [0, 1]).map(s => [s, G.ops[s].filter(o => !FC_SHOWN.has(o.id))]);
  const shown = sides.filter(x => x[1].length);
  if (!shown.length) return '';
  return `<div class="box"><h3>${FC_SHOWN.size ? 'Other operatives' : 'Operatives'}</h3><div class="${shown.length > 1 ? 'opgrid' : ''}">${shown
    .map(
      ([s, l]) =>
        `<div><p class="sm" style="color:${col(s)};font-weight:600;margin:0 0 4px">${esc(pname(s))}</p><div>${l
            .slice()
            .sort((a, b) => !!a.inc - !!b.inc)
            .map(o => opLine(s, o))
            .join('')}</div></div>`,
    )
    .join('')}</div></div>`;
}
/* ---------- condensed status line, visible as soon as the score cards are scrolled out of view ---------- */
function renderBan() {
  const G = g(),
    el = $('ban');
  if (!el) return;
  const on = !!G && S.view === 'game' && !tutS().on;
  el.dataset.on = on ? 1 : '';
  if (on) {
    const P = s =>
      `<span class="bp" style="--c:${col(s)}"><b>${esc(pname(s))}</b><span>${s === 1 && pve() ? alive(1).length + ' left' : G.cp[s] + 'CP'}</span>${pve() && !nem() ? '' : `<span>${total(s)}VP</span>`}</span>`;
    el.innerHTML = P(0) + `<span class="bt">${G.step.startsWith('pre') ? 'Setup' : G.over ? 'End' : 'TP ' + G.tp}</span>` + P(1);
  }
  banShow();
}
function banShow() {
  const el = $('ban'),
    sc = $('score');
  if (!el) return;
  const top = getComputedStyle($('top')).position === 'sticky' ? $('top').offsetHeight : 0,
    show = !!el.dataset.on && sc.getBoundingClientRect().bottom < top + 8;
  el.style.top = top + 'px';
  el.hidden = !show;
  document.body.classList.toggle('ban-on', show);
}
addEventListener('scroll', banShow, { passive: true });
addEventListener('resize', banShow);

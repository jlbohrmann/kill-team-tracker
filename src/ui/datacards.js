/* ui/datacards: Order symbols, operative cards (Activate, active operative) and one-line operatives that open when tapped */
const ORDN = { E: 'Engage', C: 'Conceal' };
/* own drawings: orange crosshair = Engage, blue shield = Conceal */
const ordSym = v =>
  v === 'E'
    ? `<svg class="osym oE" viewBox="0 0 24 24" role="img" aria-label="Engage"><title>Engage</title><circle cx="12" cy="12" r="6.5"/><path d="M12 1.5v6M12 16.5v6M1.5 12h6M16.5 12h6"/></svg>`
    : `<svg class="osym oC" viewBox="0 0 24 24" role="img" aria-label="Conceal"><title>Conceal</title><path d="M12 2l8.5 3v6.5c0 5-3.5 8.5-8.5 10.5-5-2-8.5-5.5-8.5-10.5V5z"/><path d="M7.5 12h9"/></svg>`;
const isInj = o => (!o.inc || isLast(o)) && o.w < o.mw / 2 && !hook1('uninj', o);
/* an injured operative moves 2" less unless a rule ignores that */
const moveIgnored = (s, o) => (isTeamOp(o) && !!hook1('noMove', s, o)) || !!(o.nem && ((o.nem.tr || []).includes('tenacious') || o.nem.alg === 'TYRANID')) || (isTeamOp(o) && !!injIgn(s, o));
const noFear = s => ployOn(s, 'And They Shall Know No Fear');
/* rule of this team that ignores the changes from being injured, '' if none */
const injIgn = (s, o) =>
  (o && hook1('injIgn', s, o)) ||
  (  noFear(s) ? 'And They Shall Know No Fear' : isT(s, 'plague-marines') && eqHas(s, 'Plague Bells') ? 'Plague Bells' : '');
const hpBar = o =>
  `<div class="hp${isInj(o) ? ' inj' : ''}" role="img" aria-label="${o.w} of ${o.mw} wounds"><i style="width:${Math.max(0, (o.w / o.mw) * 100)}%"></i><b>${o.w}/${o.mw}</b></div>`;
function opState(o) {
  return o.inc ? 'incapacitated' : o.esc ? 'escaped' : o.res ? 'in reserve' : o.ug ? 'underground' + (o.st === 'X' ? ', expended' : '') : o.abv ? 'above' + (o.st === 'X' ? ', expended' : '') : o.away ? o.away + (o.st === 'X' ? ', expended' : '') : o.st === 'X' ? 'expended' : 'ready';
}
/* APL, Move, Save and behaviour as they are now */
function opStats(s, o) {
  const t = tplOf(s, o),
    a = g().act,
    m = t && t.mv ? moveNow(s, o, t.mv) : 0,
    mv = m ? (m === t.mv ? m + '"' : `<b class="${m < t.mv ? 'bad' : ''}">${m}"</b>`) : '';
  return [o.nem ? 'Control ' + o.nem.ctl : 'APL ' + frApl(a && a.id == o.id ? a : { s, acts: [] }, o), mv ? 'Move ' + mv : '', t && t.sv ? 'Save ' + t.sv + '+' : '', o.beh ? esc(behOf(o.beh).n) : '', o.beh && o.lo ? esc(o.lo.join(', ')) : '', o.ca ? 'Counteract used' : '']
    .filter(Boolean)
    .map(x => `<span>${x}</span>`)
    .join('');
}
const wBtn = (s, o, d) =>
  `<button data-a="w" data-s="${s}" data-id="${o.id}" data-d="${d}" aria-label="${d < 0 ? `${-d} damage to ${esc(o.name)}` : `${esc(o.name)} regains ${d} wound`}">${d < 0 ? '−' : '+'}</button>`;
const cardBtns = (s, o) =>
  (tplOf(s, o) ? `<button data-a="info" data-k="xdc|${s}|${esc(o.id)}">Datacard</button>` : '') +
  (o.inc ? '' : `<button data-a="info" data-k="fx|${s}|${esc(o.id)}">Effects</button>`);
/* large card. btn = html of the main button (Activate ..), '' for the active operative: its effects are listed below the card */
function ffCard(s, o, btn, note) {
  OPEN.forEach(k => k.startsWith('ff-') && OPEN.delete(k)); // the next list starts closed
  const gone = o.inc && !isLast(o);
  return `<div class="fc ${gone ? 'dead' : o.st === 'X' ? 'x' : ''}" style="--c:${col(s)}"><div class="fch">${gone ? '' : ordSym(o.order)}<b>${esc(o.name)}</b><span class="sm mut">${opState(o)}</span></div>${hpRow(s, o, 1)}<div class="fcs sm">${opStats(s, o)}${btn === '' ? '' : fxChips(s, o)}</div>${note ? `<p class="hint">${note}</p>` : ''}<div class="fca">${wBtn(s, o, -1)}${wBtn(s, o, 1)}${lvBtns(s, o)}${cardBtns(s, o)}${btn || ''}</div></div>`;
}
/* one line per operative that can be selected (Activate, Counteract): order, name, stats, effects, wounds. Tapping opens its buttons, one operative at a time.
   btn = html of the main button, one = the only one in the list: already open */
function ffLine(s, o, btn, note, one) {
  const k = 'ff-' + s + '-' + o.id,
    fx = fxChips(s, o);
  return `<details class="ol ffl" name="ff-${s}" style="--c:${col(s)}" data-k="${esc(k)}" ${one || OPEN.has(k) ? 'open' : ''}><summary>${ordSym(o.order)}<b>${esc(o.name)}</b>${hpRow(s, o)}<span class="olf fcs sm">${opStats(s, o)}${fx}</span></summary><div class="olb">${note ? `<p class="hint">${note}</p>` : ''}<div class="fca">${btn || ''}${wBtn(s, o, -1)}${wBtn(s, o, 1)}${lvBtns(s, o)}${cardBtns(s, o)}</div></div></details>`;
}
/* one line per operative: order, name, state, tokens, health bar. Tapping opens stats and buttons,
   order, state and wounds can be changed by hand (Operatives tab) */
function opLine(s, o) {
  const k = 'ol-' + s + '-' + o.id,
    d = `data-s="${s}" data-id="${o.id}"`,
    st = opState(o),
    /* effects stay visible on the closed line; being injured is already shown by the red bar */
    fx = fxChips(s, o, e => !e.inj);
  return `<details class="ol${o.inc ? ' dead' : o.st === 'X' ? ' x' : ''}" style="--c:${col(s)}" data-k="${esc(k)}" ${OPEN.has(k) ? 'open' : ''}><summary>${o.inc ? '' : ordSym(o.order)}<b>${esc(o.name)}</b>${st === 'ready' ? '' : `<span class="sm mut">${st}</span>`}${hpRow(s, o)}${fx ? `<span class="olf">${fx}</span>` : ''}${mcChip(o) ? `<span class="olf">${mcChip(o)}</span>` : ''}</summary><div class="olb"><div class="fcs sm">${opStats(s, o)}${fxChips(s, o, e => e.inj)}</div>${mcLine(o)}<div class="fca">${wBtn(s, o, -1)}${wBtn(s, o, 1)}${lvBtns(s, o)}<button data-a="ord" ${d}>Order ↔</button><button data-a="st" ${d}>${o.st === 'R' ? '→ expended' : '→ ready'}</button><button data-a="kill" ${d}>${o.inc ? 'Back' : 'Incapacitate'}</button>${cardBtns(s, o)}</div>${pve() || nem() ? nOpExtra(s, o) : ''}</div></details>`;
}
/* a rule that keeps it from being activated now (hook pickWhy) is shown instead of the button */
const actBtn = (s, o, a, lab, x) => (a !== 'ca' && hook1('pickWhy', s, o) ? `<span class="hint">${esc(hook1('pickWhy', s, o))}</span>` : `<button class="pri" data-a="${a}" data-s="${s}" data-id="${o.id}" ${x || ''}>${lab}</button>`);
/* ---------- condensed status line, visible as soon as the score cards are scrolled out of view ---------- */
function renderBan() {
  const G = g(),
    el = $('ban');
  if (!el) return;
  const on = !!G && S.view === 'game' && !tutS().on && !smOn();
  el.dataset.on = on ? 1 : '';
  if (on) {
    const P = s =>
      `<span class="bp" style="--c:${col(s)}"><b>${esc(pname(s))}</b><span>${s === 1 && pve() ? alive(1).length + ' left' : G.cp[s] + 'CP'}</span>${pve() && !nem() ? '' : `<span>${total(s)}VP</span>`}</span>`;
    const ur = (a, n, t) => `<button type="button" data-a="${a}" aria-label="${n}" title="${t}" ${$('b-' + a).disabled ? 'disabled' : ''}>${a === 'undo' ? '↶' : '↷'}</button>`;
    el.innerHTML = ur('undo', 'Undo', 'Undo the last step') + P(0) + `<span class="bt">${G.step.startsWith('pre') ? 'Setup' : G.over ? 'End' : 'TP ' + G.tp}</span>` + P(1) + ur('redo', 'Redo', 'Redo the last undone step');
  } else el.hidden = true;
}
function banShow() {
  const el = $('ban'),
    sc = $('score');
  if (!el) return;
  /* a tool on the phone: the line takes the place of the header */
  const tool = TOOL && narrow(),
    top = !tool && getComputedStyle($('top')).position === 'sticky' ? $('top').offsetHeight : 0,
    show = !!el.dataset.on && (tool || sc.getBoundingClientRect().bottom < top + 8);
  el.style.top = top + 'px';
  el.hidden = !show;
  document.body.classList.toggle('ban-on', show);
}

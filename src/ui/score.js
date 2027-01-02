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
  $('tps').title = G && (nem() || cpve()) ? 'Turning Points: ' + nMaxTxt() : 'Turning Points: of 4';
  $('phase').textContent = tutS().on
    ? 'Tutorial'
    : smOn()
      ? 'Simple score'
    : !G || S.view === 'setup'
      ? 'Setup'
      : G.over
        ? 'End of the battle'
        : G.step.startsWith('pre')
          ? 'Preparation'
          : G.step === 'endtp'
            ? 'End of TP ' + G.tp
            : 'TP ' + G.tp + ' · ' + PHN[G.step];
  $('b-undo').disabled = !S.hist.length || S.view !== 'game' || smOn();
  $('b-redo').disabled = !(S.redo || []).length || S.view !== 'game' || smOn();
  $('b-setup').textContent = S.view === 'game' ? 'Setup' : 'Go to game';
  $('b-setup').disabled = S.view === 'setup' && !G;
  if (smOn()) $('b-setup').disabled = false, ($('b-setup').textContent = G ? 'Go to game' : 'Setup');
}
/* operatives in the game / those the side started with (or has set up since) */
const opLeft = s => `${g().ops[s].filter(o => !o.inc).length}/${g().ops[s].length}`;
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
    const iniCards = PK().cards && !npo ? cardsHtml(s) : '';
    return `<div class="pl" style="--c:${col(s)}"><div class="nm">${esc(pname(s))}</div>
  <div class="big vpb">${total(s)}<small>VP</small></div>
  ${npo ? `<div class="big cpv">${opLeft(1)}<small>NPOs</small></div>` : `<div class="cpv"><button data-a="cp" data-s="${s}" data-d="-1" aria-label="CP minus">−</button><div class="big">${G.cp[s]}<small>CP</small></div><button data-a="cp" data-s="${s}" data-d="1" aria-label="CP plus">+</button></div>`}
  <div class="tm">${esc(tname(s))} ${G.init === s ? '<span class="ini">Initiative</span>' : ''}${npo || !G.ops[s].length ? '' : `<span class="opn">Operatives <b>${opLeft(s)}</b></span>`}</div>
  ${iniCards}</div>`;
  };
  /* explained once, when the score cards appear for the first time */
  const note = G.step === 'pre-setup' ? `<p class="hint scn">VP and CP are counted here. ${pve() ? 'You start with <b>2CP</b>, the NPOs have none' : 'Each player starts with <b>2CP</b>'}: the app adds them in the next step.</p>` : '';
  el.innerHTML = P(0) + P(1) + opsRow() + note;
}
/* row below the score cards, in every step: the Crit Op and the Tac Ops, in the other modes the mission. Each button opens the text.
   A Tac Op that is not revealed yet asks first (myTacInfo); looking it up changes nothing in the game */
const opsBtn = (k, lab, n) => `<button type="button" data-a="info" data-k="${esc(k)}"><i>${lab}</i> ${esc(n)}</button>`,
  opsTacLab = (c, n) => `Tac Op <b style="color:${c}">${esc(n)}</b>`,
  opsBox = L => (L.length ? `<div class="ops-row">${L.join('')}</div>` : '');
function opsRow() {
  const G = g(),
    b = opsBtn,
    L = [];
  if (nem()) {
    if (G.nm && NMIS[G.nm]) L.push(b('nm|' + G.nm, 'Mission', NMIS[G.nm].n));
  } else if (cpve()) {
    if (MISSIONS[S.cfg.mission]) L.push(b('ms|' + S.cfg.mission, 'Mission', MISSIONS[S.cfg.mission][0]));
  } else {
    if (S.cfg.crit) L.push(b(opKey(S.cfg.crit), 'Crit Op', S.cfg.crit));
    if (PK().tac)
      [0, 1].forEach(s => {
        if (!tacName(s)) return;
        const open = G.tacRev[s] || G.over;
        L.push(b(open && findTac(tacName(s)) ? opKey(tacName(s)) : 'mytac|' + s, opsTacLab(col(s), pname(s)), open ? tacName(s) : 'hidden'));
      });
  }
  return opsBox(L);
}
/* the same row in the example missions. x: pack, crit, tac = [[name, colour, Tac Op, 1 = revealed]], or ms / nm = key of the mission */
function exOpsRow(x) {
  if (x.nm) return opsBox([opsBtn('nm|' + x.nm, 'Mission', NMIS[x.nm].n)]);
  if (x.ms) return opsBox([opsBtn('ms|' + x.ms, 'Mission', MISSIONS[x.ms][0])]);
  return opsBox(
    [opsBtn(`o|${x.pack}|${x.crit}`, 'Crit Op', x.crit)].concat((x.tac || []).map(([n, c, t, open]) => opsBtn(`${open ? 'o' : 'extac'}|${x.pack}|${t}`, opsTacLab(c, n), open ? t : 'hidden'))),
  );
}
/* a Tac Op of an example mission that is not revealed yet: no secret for the reader, so it opens at once and says what the app does in a game */
function exTacInfo(r) {
  const c = opInfo(r[1], r.slice(2).join('|'));
  return c && Object.assign(c, { h: `<p class="hint">Still secret in this step. In your own game the app first asks that only its player looks at the screen.</p>${c.h}` });
}
/* r = ['mytac', player, 1 = show an op with a name of its own] */
function myTacInfo(r) {
  const s = +r[1],
    t = g() && tacName(s);
  if (!t) return null;
  if (r[2] || g().tacRev[s] || g().over) return { t, s: 'Tac Op', h: '<p>This op is not stored in the tracker. You find its text on your card.</p>' };
  return {
    t: `Only ${pname(s)} looks at the screen now`,
    s: 'Tac Op',
    h: `<p>Your Tac Op stays secret in the game.</p><div class="row"><button type="button" class="pri" data-a="info" data-k="${findTac(t) ? esc(opKey(t)) : `mytac|${s}|1`}">Show my Tac Op</button></div>`,
  };
}
function cardsHtml(s) {
  const c = g().cards[s];
  const keys = Object.keys(c);
  if (!keys.length) return '';
  const lab = { rr: 'Re-roll', c1: '±1', c2: '±2', c3: '±3' };
  return `<div class="cards"><span class="sm mut">Initiative cards:</span>${keys.map(k => `<button data-a="card" data-s="${s}" data-k="${k}" class="${c[k] ? 'used' : ''}" title="Tap when used">${lab[k]}</button>`).join('')}</div>`;
}

/* ui/gambit: Gambit step: whose turn it is, use a gambit or pass, until both pass in succession */
/* G.gb = {t: side to act, p: passes in succession, u: [gambits and passes of each player], end, w: ploy whose selection is still open} */
const gbNpo = s => s === 2 || (s === 1 && pve());
function gbG() {
  const G = g();
  if (!G.gb) {
    const first = G.init === 2 && G.mv && G.mv.order ? G.mv.order.find(x => x < 2) : G.init || 0;
    G.gb = { t: first, p: 0, end: false, w: null };
    gbAuto();
  }
  return G.gb;
}
/* the NPOs only have the gambits of their mission; otherwise they pass by themselves */
function gbNpoHas() {
  const G = g();
  if (njo()) return !!(NMIS[G.nm].gam && G.tp >= 2 && (G.mv.gamTP !== G.tp || G.mv.rein));
  return reinfDue() && G.reinfTP !== G.tp;
}
function gbAuto() {
  const b = g().gb;
  if (b.end || !gbNpo(b.t) || gbNpoHas()) return;
  b.p++;
  b.t = 0;
  if (b.p >= 2) b.end = true;
}
function gbUsed(s) {
  const G = g();
  if (G.step !== 'gambit') return;
  const b = gbG();
  b.u = b.u || [0, 0];
  b.u[s]++;
  b.p = 0;
  b.end = false;
  b.w = null;
  b.t = 1 - s;
  gbAuto();
}
function gbPass() {
  const b = gbG();
  log(pname(b.t) + ' passes (gambit)');
  b.u = b.u || [0, 0];
  tmRun('gbPass', b.t, !b.u[b.t]);
  b.u[b.t]++;
  b.p++;
  if (b.p >= 2) b.end = true;
  else {
    b.t = 1 - b.t;
    gbAuto();
  }
}
/* a gambit was taken back: that player is to act again */
function gbBack(s) {
  const u = ((g().gb || {}).u || [0, 0]).slice();
  u[s] = Math.max(0, u[s] - 1);
  g().gb = { t: s, p: 0, end: false, w: null, u };
}
/* gambits that the tracker does not know: teams entered by hand, ops without stored rules */
const gbOther = s => !TD[S.cfg.p[s].team] || (opOn() && (!opCrit() || (!!PK().tac && !opTac(s))));
/* Outmanoeuvre, Turning Point 2: without an edge the outflanking operatives could not be set up */
const flankDue = s => s === 0 && nem() && g().nm === 'jo2' && g().tp === 2 && !g().mv.flank && g().ops[0].some(o => o.res && !o.inc);
const primMissing = s => g().tp === 1 && !!PK().prim && !gbNpo(s) && !g().prim[s];
/* the choice itself, open in the box of the player whose turn it is; it is hidden as soon as it is made */
const primAsk = s =>
  `<div class="box prim"><h3>Choose your Primary Op${ib('g|prim', 'Explain Primary Op')}</h3><p class="sm">Required once in the first Turning Point, before you can pass. Choose in secret: ${esc(pname(1 - s))} should not look at the screen now.</p><div class="primb">${PRIMS.map(
    ([k, l]) => `<button data-a="prim" data-s="${s}" data-k="${k}">${l}</button>`,
  ).join('')}</div><p class="hint">Your choice is hidden right away and it is ${esc(pname(1 - s))}'s turn.</p></div>`;
/* reason why the step can't be left yet */
function gbWhy() {
  const b = gbG();
  if (g().act) return 'First finish the free action.';
  if (!b.end && gbNpo(b.t)) return 'The NPOs have to bring their reinforcements first.';
  if (!b.end && flankDue(b.t)) return pname(0) + ' has to select the outflank edge.';
  if (opStart()) return S.cfg.crit + ': both players have to make their choice first.';
  if (g().dko) return 'First finish the Guardsman Order.';
  if (b.w) return 'First make the selection for ' + b.w.n + '.';
  if (!b.end && primMissing(b.t)) return pname(b.t) + ' must still choose a Primary Op: tap Crit Op, Tac Op or Kill Op above.';
  return b.end ? '' : 'Alternate using gambits until both players pass in succession.';
}
const NOCP = 'Not enough CP';
/* reason why a ploy can't be used right now, '' = possible; w = a way to use it that comes from an ability (rules/ploy-price) */
function ployWhy(s, x, w) {
  const G = g();
  if (x.t === 'S' && w && w.k === 'hl') {
    if (G.step !== 'fire') return 'When an operative is activated';
  } else if (x.t === 'S') {
    if (G.step !== 'gambit') return 'Strategy Ploys are used in the Gambit step';
    if (G.tp === 1 && (plx(s, x.n) || {}).no1) return 'Cannot be used in TP 1';
    const b = gbG();
    if (opStart()) return 'First the choice for ' + S.cfg.crit;
    if (b.w) return 'First make the selection for ' + b.w.n;
    if (b.end) return 'Both players have passed';
    if (b.t !== s) return 'It is ' + pname(b.t) + "'s turn";
  } else {
    if (G.step !== 'fire' && !(G.step === 'endtp' && (momOf(s, x.n) || {}).at === 'any')) return 'Firefight Ploys are used in the Firefight phase';
    const r = ployWhen(s, x);
    if (r) return r;
  }
  if (tmPloyNo(s, x)) return tmPloyNo(s, x);
  return G.cp[s] < (w ? w.c + ployUp(s, x) : ployC(s, x)) ? NOCP : '';
}
const spent = (s, x) => !!g().used[s][x.id] && x.id !== 'cr';
function ployBtns(s, type, only, head) {
  const G = g();
  if (s == 1 && pve()) return '';
  const list = S.cfg.p[s].ploys.filter(x => x.t === type);
  const all = (type === 'F' ? [{ id: 'cr', n: 'Command Re-roll', c: 1, t: 'F' }] : []).concat(list).filter(x => !only || only(x));
  if (!list.length && type === 'S')
    return `<p class="hint">${esc(pname(s))}: no Strategy Ploys stored for this team. Enter them in the Ploys &amp; Equipment tab.</p>`;
  /* why not: the same reason for all once above the buttons, otherwise on the button */
  const open = all.filter(x => !spent(s, x)).map(x => ployWhy(s, x)),
    same = open.length > 1 && open[0] && open[0] !== NOCP && open.every(w => w === open[0]) ? open[0] : '',
    no = w => (w && w !== same && w !== NOCP ? `<i class="why">${esc(w)}</i>` : '');
  return `<div style="margin:6px 0"><span class="sm mut">${head || `CP available: ${G.cp[s]}`}${same ? ` · ${esc(same)}` : ''}</span><div class="acts" style="margin-top:4px">${all
    .map(x => {
      const cr = x.id === 'cr',
        n = G.used[s][x.id] || 0,
        why = ployWhy(s, x),
        info = ib(cr ? 'cr' : 'p|' + s + '|' + x.n, x.n + ' reveal');
      if (spent(s, x))
        return `<span class="pw"><button data-a="unploy" data-s="${s}" data-id="${esc(x.id)}" class="done" title="Used. Tap to take it back.">${esc(x.n)}<i>✓</i></button>${info}</span>`;
      return `<span class="pw"><button data-a="ploy" data-s="${s}" data-id="${esc(x.id)}" title="${esc(why || (cr ? 'Re-roll one attack or defence dice' : plk(s, x)))}" ${why ? 'disabled' : ''}>${esc(x.n)}<i>${why === NOCP ? 'needs ' : ''}${ployC(s, x)}CP</i>${no(why)}</button>${info}</span>${wayBtns(s, x)}${
        cr && n ? `<button data-a="unploy" data-s="${s}" data-id="cr">Command Re-roll used ${n}×<i>take back 1</i></button>` : ''
      }`;
    })
    .join('')}</div></div>`;
}
/* what was selected with a ploy, as text: a doctrine, or the name of an operative (pick in PLOYX) */
const pchTx = (s, n) => {
  const v = pch(s, n);
  return v && (plx(s, n) || {}).pick ? (g().ops.flat().find(o => o.id == v) || {}).name || '' : v || '';
};
/* Strategy Ploys with a selected operative (pick in PLOYX: its key here): foe = an enemy operative, otherwise an own one;
   fx = what happens to it, or no longer when another one is selected or the ploy is taken back (off) */
const PICK = {};
function pickFx(s, n, v, off) {
  const k = (plx(s, n) || {}).pick,
    o = k && v && g().ops.flat().find(x => x.id == v);
  if (o) PICK[k].fx(o, off);
}
/* used ploys that still need or allow a selection, such as the doctrine of Combat Doctrine */
function ployChoices(s, type, name) {
  const G = g();
  if (gbNpo(s)) return '';
  return S.cfg.p[s].ploys
    .filter(x => x.t === type && G.used[s][x.id] && (name ? x.n === name : !wayFixed(s, x)))
    .map(x => {
      const X = plx(s, x.n) || {};
      let h = '';
      if (X.ch)
        h += `<div class="wr">${X.ch
          .filter(([v]) => !(x.n === 'Adaptive Tactics' && v === S.cfg.p[s].ct1))
          .map(
            ([v, d]) =>
              `<button data-a="pch" data-s="${s}" data-n="${esc(x.n)}" data-v="${esc(v)}" class="${pch(s, x.n) === v ? 'on' : ''}" title="${esc(d)}">${esc(v)}</button>${ib('ch|' + s + '|' + x.n + '|' + v, v + ' reveal')}`,
          )
          .join('')}</div>`;
      if (X.pick && G.step === 'gambit')
        h += `<p class="sm">${esc(X.e[0])}</p><div class="acts">${(PICK[X.pick].foe ? foeSides(s) : [s])
          .flatMap(f => G.ops[f].filter(o => (inKz(o) || pch(s, x.n) == o.id) && !o.nem))
          .map(o => `<button data-a="pch" data-s="${s}" data-n="${esc(x.n)}" data-v="${esc(o.id)}" class="${pch(s, x.n) == o.id ? 'on' : ''}">${esc(o.name)}<i>${o.w}/${o.mw} W</i></button>`)
          .join('')}</div>${PICK[X.pick].more ? PICK[X.pick].more(s, pch(s, x.n)) : ''}`;
      return h ? `<div class="box" style="border-color:${col(s)}"><p class="sm" style="margin:0 0 6px"><b>${esc(x.n)}</b>: select</p>${h}</div>` : '';
    })
    .join('');
}
/* the whole step; npoHtml = box with the gambits of the NPOs */
function gambitHtml(npoHtml) {
  const G = g(),
    b = gbG(),
    P = PK(),
    t = b.t;
  let h = `<p>Starting with the initiative, the players alternate: use <b>one</b> STRATEGIC GAMBIT or pass. The step ends when both pass in succession. Each gambit only once per TP.${pve() ? ' NPOs only use the gambits of their mission and otherwise pass.' : ''}</p>`;
  if (G.tp === 1 && G.freeP && (G.freeP[0] || G.freeP[1]))
    h += `<p class="hint"><b>Scouting ploy:</b> ${[0, 1]
      .filter(x => G.freeP[x])
      .map(x => esc(pname(x)))
      .join(' and ')} can use one Strategy Ploy for 0CP in this Strategy phase.</p>`;
  /* free action of a gambit (Wroughtlock Negotiation): Firefight Ploys and Command Re-rolls do not exist in this phase */
  if (G.act) return h + actBox();
  if (G.pend && G.pend.length) return h + abPendHtml();
  if (opStart()) return h + opStartHtml();
  h += opStartInfo();
  if (b.end) h += `<div class="box gbx" style="border-color:var(--ok)"><h3>Both passed: Gambit step complete</h3><p class="sm">Continue with the Firefight phase.</p></div>`;
  else if (gbNpo(t))
    h += `<div class="box gbx" style="border-color:${col(1)}"><h3 style="color:${col(1)}">${esc(pname(1))}: gambit</h3>${npoHtml || ''}</div>`;
  else {
    const pm = primMissing(t);
    h += `<div class="box gbx" style="border-color:${col(t)}"><h3 style="color:${col(t)}">${esc(pname(t))}: use one gambit or pass</h3>${b.p ? `<p class="sm">${esc(pname(1 - t))} has passed. If ${esc(pname(t))} passes too, the step ends.</p>` : ''}`;
    if (b.op) h += opGamHtml();
    else if (G.dko && G.dko.s === t) h += dkoHtml(); // an open Guardsman Order comes before everything else
    else if (b.w) h += `<p class="sm">Make the selection for <b>${esc(b.w.n)}</b> below, then it is ${esc(pname(1 - t))}'s turn.</p>`;
    else
      h += `${pm ? primAsk(t) : ''}${ployBtns(t, 'S')}${opSurgeBtn(t)}${opGamBtn(t)}${frGambit(t)}<div class="row" style="margin-top:8px"><button class="pri" data-a="gb-pass" ${pm || flankDue(t) || opSurgeDue(t) ? 'disabled' : ''}>Pass</button>${opSurgeDue(t) ? '<span class="hint">First select the surged marker.</span>' : ''}${flankDue(t) ? '<span class="hint">First select the outflank edge below.</span>' : ''}${gbOther(t) ? `<button data-a="gb-other" title="A gambit the tracker doesn't list, for example from a Tac Op or a team rule">Other gambit used</button>` : ''}</div>${pm ? `<p class="hint">${esc(pname(t))} can pass after choosing a Primary Op at the top of this box.</p>` : ''}`;
    h += '</div>';
  }
  h += [0, 1].map(s => ployChoices(s, 'S')).join('');
  const used = [0, 1].filter(s => !gbNpo(s) && (opGamUsed(s) || S.cfg.p[s].ploys.some(x => x.t === 'S' && G.used[s][x.id])));
  if (used.length)
    h += `<div class="box"><h3>Used this Turning Point</h3>${used
      .map(
        s =>
          `<div class="row" style="margin:4px 0"><b class="sm" style="color:${col(s)}">${esc(pname(s))}</b>${S.cfg.p[s].ploys
            .filter(x => x.t === 'S' && G.used[s][x.id])
            .map(
              x =>
                `<span class="chip on">${esc(x.n)}${pchTx(s, x.n) ? ': ' + esc(pchTx(s, x.n)) : ''}${ib('p|' + s + '|' + x.n, x.n + ' reveal')}<button class="chx" data-a="unploy" data-s="${s}" data-id="${esc(x.id)}" aria-label="Take back ${esc(x.n)}">✕</button></span>`,
            )
            .join('')}${opGamUsed(s)}</div>`,
      )
      .join('')}</div>`;
  if (G.tp === 1 && P.prim) {
    const l = [0, 1].filter(s => !gbNpo(s) && G.prim[s]);
    if (l.length) h += `<div class="box"><h3>Primary Op selected (in secret)</h3>${l.map(s => primPick(s)).join('')}</div>`;
  }
  return h;
}

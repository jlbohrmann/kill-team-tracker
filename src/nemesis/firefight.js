/* nemesis/firefight: Nemesis firefight steps and mission box */
/* ---------- Firefight ---------- */
function nfireHtml() {
  const G = g();
  let h = nRotHtml();
  if (nAllGone())
    h += `<div class="box" style="border-color:var(--red)"><p><b>None of your operatives are left in the killzone.</b> The battle ends.</p><div class="row"><button class="pri" data-a="n:end">End battle</button></div></div>`;
  if (G.act) return h + nActBox() + nMisBox() + hpQuick();
  if (G.cur && G.cur.w) return h + nDeckHtml(G.cur.w) + nMisBox() + hpQuick();
  const t = G.turn;
  if (t == null || nDone())
    return (
      h +
      `<p><b>All operatives are activated.</b> The Firefight phase is over.</p>` +
      ck(['Check ongoing Guard effects', 'Continue to the end of the TP and score']) +
      nMisBox() +
      hpQuick()
    );
  const ty = nSlot(t);
  if (ty === 'deck') h += nDeckHtml('main');
  else if (ty === 'deck3') h += nDeckHtml('third');
  else if (ty === 'pick' && njo() && t === 1) {
    h +=
      `<p><b style="color:${col(1)}">Sentries</b> are up: activate a ready sentry NPO. They don't counteract.</p>` +
      nThreatBox() +
      `<div class="fcg">${ready(1)
        .map(o => nOpBtn(1, o, 'act'))
        .join('')}</div>`;
  } else if (ty === 'pick') {
    const L = G.ops[t].filter(o => !gone(o) && (o.nem ? (o.na || 0) < 2 : o.st === 'R'));
    const oth = G.ops[t].some(o => !gone(o) && !o.nem && o.st === 'R');
    h += `<p><b style="color:${col(t)}">${esc(pname(t))}</b> ${pname(t) === 'NPOs' ? 'are' : 'is'} up: activate an operative.</p><div class="fcg">${L.map(o => {
      const lock = o.nem && (o.na || 0) >= 1 && oth;
      return lock
        ? ffCard(t, o, '<button disabled>Activate</button>', '2nd activation only once all others are expended')
        : nOpBtn(t, o, 'act');
    }).join('')}</div>`;
    if (L.some(o => o.nem))
      h += `<p class="hint">${nvs() ? 'The Nemesis must activate twice per TP' : 'Your Nemesis activates twice per TP'}, the second time only once all other friendly operatives are expended. No more than 5AP and 12" of movement per TP in total.</p>`;
  } else if (ty === 'ca') {
    const ok = caOK(t);
    h += `<p><b style="color:${col(t)}">${esc(pname(t))}</b> has no ready operatives left, but the other side does. <b>Counteract:</b> an expended operative with an Engage order performs a 1AP action for free (not Guard, max. 2" of movement, once per TP).${njo() ? " NPOs don't counteract." : ''}</p><div class="fcg">${ok.map(o => ffCard(t, o, actBtn(t, o, 'ca', 'Counteract'))).join('')}</div><div class="row" style="margin-top:8px"><button data-a="passca">Pass</button></div>`;
  }
  h += `<details class="sm" style="margin-top:8px"><summary>Special case</summary><p class="hint">If the sequence gets stuck, you can end the Firefight phase. All remaining operatives then count as expended.</p><button class="warn" data-a="n:fend">End Firefight phase</button></details>`;
  return h + nMisBox() + hpQuick();
}
function nRotHtml() {
  const G = g();
  if (!G.rot || G.step !== 'fire') return '';
  return `<p class="sm nrot">Order: ${G.rot.map((sl, i) => `<span class="chip" style="${i === G.ri ? 'border-color:' + col(sl) + ';color:' + col(sl) + ';font-weight:600' : ''}">${esc(pname(sl))}</span>`).join(' → ')}</p>`;
}
const nAllGone = () => {
  const G = g();
  return ['jo3', 'amb1'].includes(G.nm) && G.ops[0].length && G.ops[0].every(gone);
};
function nActBox() {
  const G = g(),
    a = G.act,
    o = G.ops[a.s].find(x => x.id == a.id);
  if (!o) return '';
  const N = o.nem,
    npo = !!o.beh && a.ctrl == null && !(N && N.player),
    ap = actAP();
  const apl = a.ca ? caAP(a) : a.apl != null ? a.apl : N && N.player ? Math.max(0, 5 - (o.apu || 0)) : o.beh || o.dc ? o.apl : frApl(a, o);
  const inj = o.w < o.mw / 2;
  const t = tplOf(a.s, o);
  let h = `<div class="box" style="border-color:${col(a.s)}"><div class="row" style="justify-content:space-between"><h3 style="color:${col(a.s)}">${a.ca ? 'Counteraction' : 'Activation'}</h3>${cancelBtn(a)}</div>${ffCard(a.s, o, '')}`;
  if (a.ctrl != null)
    h += `<p class="sm"><b style="color:${col(a.ctrl)}">${esc(pname(a.ctrl))}</b> controls him during this activation as their own operative.</p>`;
  if (N)
    h += `<p class="sm"><span class="wtag">Nemesis</span> Control ${N.ctl} · activation ${(o.na || 0) + 1}/2${N.player ? ' · ' + (o.apu || 0) + ' of 5AP used this TP' : ''} · ${N.core
      .map(k => {
        const c = NCORE.find(x => x[0] === k);
        return c ? c[1] + ib('nr|' + k, c[1] + ' reveal') : '';
      })
      .join(
        ' · ',
      )}</p><div class="row"><span class="sm">Moved this TP:</span><button data-a="n:mv" data-d="-1" aria-label="less">−</button><b>${o.mv || 0}"</b><button data-a="n:mv" data-d="1" aria-label="more">+</button><span class="sm mut">of ${o.fix === 'archivist' && G.nm === 'arc1' && !N.player ? 9 : 12}"</span></div>`;
  if (inj)
    h += `<p class="hint"><span class="wtag">Injured</span> −2" Move, weapons' Hit worsened by 1${N && N.tr && (N.tr.includes('implacable') || N.alg === 'TYRANID') ? ' (note exceptions from traits)' : ''}.</p>`;
  if (a.fx) h += `<p class="hint"><span class="wtag">Card</span> ${esc(a.fx)}</p>`;
  if (nAmb(a.s, o))
    h += `<p class="hint"><span class="wtag">Ambush Advantage</span> Set up this Turning Point: its weapons have Accurate 1 when shooting and fighting. The dice helper applies it.</p>`;
  if (o.arc && N && N.player)
    h += `<p class="hint">The Archivist must move along the Archivist's path towards the vault; you decide everything else.</p>`;
  h += nResAct(a, o);
  if (a.wait) return h + '</div>';
  if (!a.ca) h += orderHtml(a, o, N && N.tower);
  if (npo && !a.ca) {
    const B = behOf(o.beh);
    h +=
      `<p class="sm"><b>${esc(B.n)}${ib('nr|beh-' + o.beh, B.n + ' reveal')}:</b> ${esc(B.ord)}</p><p class="sm" style="margin:4px 0">Perform the first action that is possible:</p><ol class="flow">${B.acts.map(x => `<li>${esc(x)}</li>`).join('')}</ol><p class="hint">${esc(B.tgt)} If it can't do anything, it is expended.${G.nm === 'jo4' ? " Mission: contesting an objective marker the NPOs don't control has high priority." : G.nm === 'arc1' && o.fix === 'archivist' ? ' Mission: getting closer to the objective marker has high priority.' : ''}</p>` +
      nMTP();
  }
  if (t && ((t.ab && t.ab.length) || t.wp))
    h += `<details class="sm"><summary>Weapons and rules</summary>${wpTable(t)}${t.ab && t.ab.length ? `<ul class="rl">${t.ab.map(x => `<li><b>${esc(x[0])}:</b> ${esc(x[1])}</li>`).join('')}</ul>` : ''}</details>`;
  h += `<p class="sm" style="margin:10px 0 0">${a.ca ? 'Free action (1AP)' : '2. Actions (' + (N && N.player ? '' + apl + 'AP left this TP' : 'APL ' + apl) + ')'}</p><div class="apbar">${Array.from({ length: Math.max(1, apl) }, (_, i) => `<span class="${i < ap ? 'u' : ''}"></span>`).join('')}</div>`;
  const pl = !o.dc && !o.beh && !N;
  h += actsHtml(
    a,
    o,
    apl,
    (k, c) => (k === 'mis' && G.nm === 'no4' ? a.dem || 1 : pl ? frCost(a, o, k, c) : c),
    k => !a.ca && (a.acts.filter(x => x[0] === k).length < nTwice(o, k) || (pl && frTwice(a, k))),
    k => (k === 'mis' ? nMisWhy(a) : ''),
  );
  h += nMisHtml(a, o);
  h += `<p class="hint">No action twice per activation${o.dc && nTwice(o, 'sht') + nTwice(o, 'fgt') > 2 ? ' (exception as per datacard)' : ''}. Reposition, Charge, Shoot and Pick Up aren't possible within enemy control range.</p>`;
  if (!o.dc && !o.beh && !N) h += frActHtml(a, o);
  h += doneHtml(a) + d3Act(a) + ffPloys();
  return (
    h +
    `<div class="row" style="margin-top:10px"><button class="pri" data-a="endact">${a.ca ? 'End counteraction' : 'End activation'}</button></div></div>`
  );
}
function nTwice(o, k) {
  if (!o.dc) {
    if (o.fix === 'ambull' && g().act && g().act.v3 && k === 'fgt') return 2;
    return 1;
  }
  const ab = (NPOD[o.dc][11] || []).map(x => x[0]);
  if (ab.some(x => /Astartes|Nobz/.test(x))) return 2;
  if (k === 'fgt' && ab.some(x => /Lychguard|Aberrant/.test(x))) return 2;
  if (k === 'sht' && ab.includes('Brôkhyr')) return 2;
  return 1;
}
/* ---------- Missionsbox ---------- */
function nStep3(s, k, d, lab, v) {
  return `<span class="row" style="gap:4px;flex-wrap:nowrap"><span class="sm">${lab}</span><button data-a="n:mvp" data-k="${k}" data-s="${s}" data-d="-1" aria-label="minus">−</button><b style="min-width:20px;text-align:center">${v}</b><button data-a="n:mvp" data-k="${k}" data-s="${s}" data-d="1" aria-label="plus">+</button></span>`;
}
function nMisBox() {
  const G = g(),
    id = G.nm,
    M = NMIS[id],
    V = G.mv;
  let h = `<div class="box"><h3>Mission: ${esc(M.n)}${ib('nm|' + id, M.n + ' reveal')}</h3>`;
  const vp0 = sum(G.nvp[0]),
    fix = b => `<details class="sm"><summary>Correct by hand</summary><div class="row">${b}</div></details>`;
  switch (id) {
    case 'jo1':
      h += `<p class="sm">Sabotage Nexus: <b>${vp0} VP</b> · this TP ${V.sabTP}× · sabotage points: <b>${V.sabPts}</b></p><p class="hint">Counted automatically when an operative performs the action. The third time in a Turning Point grants 1 Sabotage point.</p>${fix(`<button data-a="n:sab1" ${G.tp === 1 ? 'disabled' : ''}>+1 sabotage</button><button data-a="n:sab0">−1 sabotage</button>`)}`;
      break;
    case 'jo2':
      h += `<p class="sm">${G.tp >= 4 ? 'You can end the battle at the end of this TP.' : 'From the end of TP 4 you can end the battle.'}${G.tp === 2 ? ' TP 2: select the flank edge (Outflank).' : ''}</p>`;
      break;
    case 'jo3': {
      const e = G.ops[0].filter(o => o.esc).length;
      h += `<p class="sm">Escape edge: <b>${esc(V.edge || 'not yet determined')}</b> · escaped: <b>${e}</b> of ${G.start[0]}</p><p class="hint">${V.extr ? 'Mark escaped operatives in the Operatives tab.' : 'The escape edge is rolled when an operative performs Coordinate Extraction. It is then marked on the map.'}</p>${V.extr ? '' : fix(`<button data-a="n:extr" ${G.tp === 1 ? 'disabled' : ''}>Roll for the escape edge</button>`)}`;
      break;
    }
    case 'jo4':
      h += `<p class="sm">You are <b>${V.role === 'off' ? 'Offence' : 'Defence'}</b>.</p><div class="row">${nStep3(0, 'mk0', 0, 'Marker A on position', V.mk[0])}${nStep3(0, 'mk1', 0, 'Marker B on position', V.mk[1])}</div><p class="hint">At the end of each Turning Point, the Offence can move each marker it controls to the next location, the Defence each marker it controls to the previous one.</p>`;
      break;
    case 'amb1': {
      const e = G.ops[0].filter(o => o.esc).length;
      h +=
        `<p class="sm">Removed objective markers: <b>${V.elim}</b> of ${V.objN} · escaped: ${e} of ${G.start[0]}</p>${fix(`<button data-a="n:elim" ${G.tp === 1 ? 'disabled' : ''}>+1 marker removed</button><button data-a="n:elim0">−1 marker removed</button>`)}` +
        nIntrHtml();
      break;
    }
    case 'arc1':
      h += `<p class="sm">The Archivist is ${V.betr ? '<b>now an NPO</b> and the enemy of all.' : 'still <b>your operative</b>.'}</p><label class="ckl"><input type="checkbox" data-nf="carry" ${V.carry ? 'checked' : ''}> A player operative is carrying the objective marker</label>`;
      break;
    case 'amb2':
      h +=
        `<p class="sm">Siphon Power this TP: ${esc(pname(0))} ${V.siph[0]}, ${esc(pname(1))} ${V.siph[1]} (max. 2VP each per TP). Counted when an operative performs the action.</p>${fix([0, 1].map(s => `<button data-a="n:siph" data-s="${s}" ${G.tp === 1 ? 'disabled' : ''}>+1 for ${esc(pname(s))}</button>`).join(''))}<div class="row">${[0, 1].map(s => `<button data-a="n:kill3" data-s="${s}" data-v="2">${esc(pname(s))} incapacitates the Ambull (+2VP)</button>`).join('')}</div>` +
        nIntrHtml();
      break;
    case 'arc2':
      h += `<div class="row">${nStep3(0, 'neg', 0, esc(pname(0)) + ': negotiation points', V.neg[0])}${nStep3(1, 'neg', 0, esc(pname(1)) + ': negotiation points', V.neg[1])}</div><div class="row">${[0, 1].map(s => `<button data-a="n:kill3" data-s="${s}" data-v="1">${esc(pname(s))} incapacitates the Archivist (+1VP)</button>`).join('')}</div>`;
      break;
    default:
      h += `<p class="sm">${esc(M.vic)}</p>`;
  }
  return h + '</div>';
}
function nIntrHtml() {
  const G = g(),
    D = G.dk.intr;
  if (!D) return '';
  const V = G.mv;
  return `<p class="sm">Intruder deck: ${D.pile.length} cards left${V.intr ? ` · last <b>${V.intr.c}</b>: ${esc(V.intr.t)}` : ''}</p><div class="row"><button data-a="n:intr" data-v="act" ${D.pile.length ? '' : 'disabled'}>Draw an extra card</button></div>`;
}
function nIntr(why, np) {
  const G = g(),
    D = G.dk.intr;
  if (!D || !D.pile.length) {
    if (!np) toast('The intruder deck is empty.');
    return;
  }
  if (!np) push();
  const c = D.pile.shift();
  D.disc.push(c);
  const r = NINTR.find(x => c >= x[0] && c <= x[1]);
  let t = 'No effect.';
  if (r[2] !== 'none') {
    const o = G.ops[2].find(x => x.res && (r[2] === 'ambup' ? x.fix === 'ambull' : x.fix === 'borewyrm'));
    if (o) {
      o.res = 0;
      o.st = 'R';
      o.order = 'C';
      t =
        o.name +
        ' appears, ready with a Conceal order: ' +
        (why === 'act'
          ? 'within control range of the active operative.'
          : 'with a random objective marker within control range, ideally also within control range of enemy operatives.');
    } else t = 'Nobody left in reserve: no effect.';
  }
  G.mv.intr = { c, t };
  if (why === 'end') G.mv.intrTP = G.tp;
  log('Intruder card ' + c + ': ' + t);
}

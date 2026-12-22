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
      `<div class="olist">${ready(1)
        .map(o => nOpBtn(1, o, 'act'))
        .join('')}</div>`;
  } else if (ty === 'pick') {
    const L = G.ops[t].filter(o => !gone(o) && (o.nem ? (o.na || 0) < 2 : o.st === 'R'));
    const oth = G.ops[t].some(o => !gone(o) && !o.nem && o.st === 'R');
    h += `<p><b style="color:${col(t)}">${esc(pname(t))}</b> is up: activate an operative.</p><div class="olist">${L.map(o => {
      const lock = o.nem && (o.na || 0) >= 1 && oth;
      return lock
        ? `<button style="--c:${col(t)}" disabled><span>${esc(o.name)}</span><span class="sm mut">2nd activation only once all others are expended</span></button>`
        : nOpBtn(t, o, 'act');
    }).join('')}</div>`;
    if (L.some(o => o.nem))
      h += `<p class="hint">${nvs() ? 'The Nemesis must activate twice per TP' : 'Your Nemesis activates twice per TP'}, the second time only once all other friendly operatives are expended. No more than 5AP and 12" of movement per TP in total.</p>`;
    if (L.some(o => o.res)) h += `<p class="hint">Operatives in reserve activate as normal; ${esc(nResTxt())}</p>`;
  } else if (ty === 'ca') {
    const ok = caOK(t);
    h += `<p><b style="color:${col(t)}">${esc(pname(t))}</b> has no ready operatives left, but the other side does. <b>Counteract:</b> an expended operative with an Engage order performs a 1AP action for free (not Guard, max. 2" of movement, once per TP).${njo() ? " NPOs don't counteract." : ''}</p><div class="olist">${ok.map(o => `<button style="--c:${col(t)}" data-a="ca" data-s="${t}" data-id="${o.id}"><span>${esc(o.name)}</span><span class="sm mut">Counteract</span></button>`).join('')}</div><div class="row" style="margin-top:8px"><button data-a="passca">Pass</button></div>`;
  }
  h += `<details class="sm" style="margin-top:8px"><summary>Special case</summary><p class="hint">If the sequence gets stuck, you can end the Firefight phase. All remaining operatives then count as expended.</p><button class="warn" data-a="n:fend">End Firefight phase</button></details>`;
  return h + nMisBox() + hpQuick();
}
function nResTxt() {
  const id = g().nm;
  return (
    {
      jo2: 'outflanking operatives are immediately expended in TP 1; from TP 2 they enter at the flank edge.',
      jo4: 'set them up wholly within the offence drop zone.',
      no2: 'in TP 1 outflanking operatives are expended; in TP 2 they enter at a neutral killzone edge.',
      no3: 'set them up wholly within your own territory at an edge (NEMESIS at your own edge).',
      no4: 'set up at an edge within your own territory (counts as a Dash) or expend.',
    }[id] || 'set them up as per the mission.'
  );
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
  const apl = a.ca ? 1 : a.apl != null ? a.apl : N && N.player ? Math.max(0, 5 - (o.apu || 0)) : o.beh || o.dc ? o.apl : frApl(a, o);
  const inj = o.w < o.mw / 2;
  const t = tplOf(a.s, o);
  let h = `<div class="box" style="border-color:${col(a.s)}"><div class="row" style="justify-content:space-between"><h3 style="color:${col(a.s)}">${esc(o.name)}${a.ca ? ' · Counteract' : ''}</h3><span class="chip">${o.w}/${o.mw} W${inj ? ' · injured' : ''}</span></div>`;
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
  if (G.nm === 'jo3' && a.s === 1 && o.setTP === G.tp)
    h += `<p class="hint"><span class="wtag">Ambush Advantage</span> Set up this TP: Accurate 1 when shooting and fighting.</p>`;
  if (o.arc && N && N.player)
    h += `<p class="hint">The Archivist must move along the Archivist's path towards the vault; you decide everything else.</p>`;
  if (!a.ca) {
    const noC = N && N.tower;
    h += `<p class="sm" style="margin:8px 0 4px">1. Select order</p><div class="seg"><button data-a="order" data-v="E" class="${o.order === 'E' ? 'on' : ''}">Engage</button><button data-a="order" data-v="C" class="${o.order === 'C' ? 'on' : ''}" ${noC ? 'disabled' : ''}>Conceal</button></div>${noC ? '<p class="hint">Towering Size: no Conceal order.</p>' : ''}`;
  }
  if (npo && !a.ca) {
    const B = behOf(o.beh);
    h +=
      `<p class="sm"><b>${esc(B.n)}${ib('nr|beh-' + o.beh, B.n + ' reveal')}:</b> ${esc(B.ord)}</p><p class="sm" style="margin:4px 0">Perform the first action that is possible:</p><ol class="flow">${B.acts.map(x => `<li>${esc(x)}</li>`).join('')}</ol><p class="hint">${esc(B.tgt)} If it can't do anything, it is expended.${G.nm === 'jo4' ? " Mission: contesting an objective marker the NPOs don't control has high priority." : G.nm === 'arc1' && o.fix === 'archivist' ? ' Mission: getting closer to the objective marker has high priority.' : ''}</p>` +
      nMTP();
  }
  if (t && ((t.ab && t.ab.length) || t.wp))
    h += `<details class="sm"><summary>Weapons and rules</summary>${wpTable(t)}${t.ab && t.ab.length ? `<ul class="rl">${t.ab.map(x => `<li><b>${esc(x[0])}:</b> ${esc(x[1])}</li>`).join('')}</ul>` : ''}</details>`;
  h += `<p class="sm" style="margin:10px 0 0">${a.ca ? 'Free action (1AP)' : '2. Actions (' + (N && N.player ? '' + apl + 'AP left this TP' : 'APL ' + apl) + ')'}</p><div class="apbar">${Array.from({ length: Math.max(1, apl) }, (_, i) => `<span class="${i < ap ? 'u' : ''}"></span>`).join('')}</div>`;
  h += `<div class="acts">${actList()
    .map(([k, n, c0]) => {
      const pl = !o.dc && !o.beh && !N,
        c = pl ? frCost(a, o, k, c0) : c0;
      const done =
        a.acts.some(x => x[0] === k) &&
        !(/^(sht|fgt)$/.test(k) && a.acts.filter(x => x[0] === k).length < nTwice(o, k)) &&
        !(pl && frTwice(a, k));
      const blocked = (o.order === 'C' && (k === 'sht' || k === 'chg')) || (a.ca && (k === 'guard' || c > 1)) || (k === 'mis' && N);
      const dis = done || blocked || ap + c > apl;
      return `<button data-a="do" data-k="${k}" data-c="${c}" class="${done ? 'done' : ''}" ${dis ? 'disabled' : ''}>${esc(n)}<i>${c}AP</i></button>`;
    })
    .join('')}<button data-a="do" data-k="free" data-c="0">Free action<i>0AP</i></button></div>`;
  const M = NMIS[G.nm];
  if (M.act && !N)
    h += `<p class="hint">Mission action: ${M.act.map(x => `<b>${esc(x[0])}</b> (${x[1]})${ib('nm|' + G.nm, x[0] + ' reveal')}`).join(', ')}</p>`;
  h += `<p class="hint">No action twice per activation${o.dc && nTwice(o, 'sht') + nTwice(o, 'fgt') > 2 ? ' (exception as per datacard)' : ''}. Reposition, Charge, Shoot and Pick Up aren't possible within enemy control range.</p>`;
  if (!o.dc && !o.beh && !N) h += frActHtml(a, o);
  if (a.acts.length)
    h += `<p class="sm">Performed: ${a.acts.map(x => esc(x[2])).join(' → ')} <button data-a="undoact" style="min-height:32px;padding:0 8px;font-size:13px">remove last</button></p>`;
  const ps = [0, 1].filter(s => !(s === 1 && njo()));
  h += `<div class="box" style="margin-bottom:0"><h3>Firefight Ploys</h3>${ps.map(s => ployBtns(s, 'F') + stratRules(s, 'f', 'F')).join('')}<p class="hint">Command Re-roll (1CP): re-roll one of your attack or defence dice.</p></div>`;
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
  const vp0 = sum(G.nvp[0]);
  switch (id) {
    case 'jo1':
      h += `<p class="sm">Sabotage Nexus: <b>${vp0} VP</b> · this TP ${V.sabTP}× · sabotage points: <b>${V.sabPts}</b></p><div class="row"><button data-a="n:sab1" ${G.tp === 1 ? 'disabled' : ''}>Sabotage Nexus performed (+1VP)</button><button data-a="n:sab0" aria-label="Undo sabotage">−1</button></div><p class="hint">Not in TP 1. The third time per TP automatically grants a sabotage point.</p>`;
      break;
    case 'jo2':
      h += `<p class="sm">${G.tp >= 4 ? 'You can end the battle at the end of this TP.' : 'From the end of TP 4 you can end the battle.'}${G.tp === 2 ? ' TP 2: select the flank edge (Outflank).' : ''}</p>`;
      break;
    case 'jo3': {
      const e = G.ops[0].filter(o => o.esc).length;
      h += `<p class="sm">Escape edge: <b>${esc(V.edge || 'not yet determined')}</b> · escaped: <b>${e}</b> of ${G.start[0]}</p>${V.extr ? '' : `<div class="row"><button data-a="n:extr" ${G.tp === 1 ? 'disabled' : ''}>Coordinate Extraction performed: roll for the edge</button></div>`}<p class="hint">Mark escaped operatives on the operative card.</p>`;
      break;
    }
    case 'jo4':
      h += `<p class="sm">You are <b>${V.role === 'off' ? 'Offence' : 'Defence'}</b>.</p><div class="row">${nStep3(0, 'mk0', 0, 'Marker A on position', V.mk[0])}${nStep3(0, 'mk1', 0, 'Marker B on position', V.mk[1])}</div><p class="hint">At the end of each TP, Offence moves a marker it controls one position forward, Defence moves one back.</p>`;
      break;
    case 'amb1': {
      const e = G.ops[0].filter(o => o.esc).length;
      h +=
        `<p class="sm">Removed objective markers: <b>${V.elim}</b> of ${V.objN} · escaped: ${e} of ${G.start[0]}</p><div class="row"><button data-a="n:elim" ${G.tp === 1 ? 'disabled' : ''}>Eliminate Assets performed</button><button data-a="n:elim0" aria-label="undo">−1</button></div>` +
        nIntrHtml();
      break;
    }
    case 'arc1':
      h += `<p class="sm">The Archivist is ${V.betr ? '<b>now an NPO</b> and the enemy of all.' : 'still <b>your operative</b>.'}</p><label class="ckl"><input type="checkbox" data-nf="carry" ${V.carry ? 'checked' : ''}> A player operative is carrying the objective marker</label>`;
      break;
    case 'amb2':
      h +=
        `<div class="row">${[0, 1].map(s => `<button data-a="n:siph" data-s="${s}" ${G.tp === 1 || V.siph[s] >= 2 ? 'disabled' : ''}>${esc(pname(s))}: Siphon Power</button>`).join('')}</div><p class="sm">This TP: ${esc(pname(0))} ${V.siph[0]}, ${esc(pname(1))} ${V.siph[1]} (no more than 2VP per TP).</p><div class="row">${[0, 1].map(s => `<button data-a="n:kill3" data-s="${s}" data-v="2">${esc(pname(s))} incapacitates the Ambull (+2VP)</button>`).join('')}</div>` +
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
  return `<p class="sm">Intruder deck: ${D.pile.length} cards left${V.intr ? ` · last <b>${V.intr.c}</b>: ${esc(V.intr.t)}` : ''}</p><div class="row"><button data-a="n:intr" data-v="act" ${D.pile.length ? '' : 'disabled'}>Intruder card after a mission action</button></div>`;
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

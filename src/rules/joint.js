/* rules/joint: Games against NPOs: guided turn of an NPO, end of the battle, mission actions and escape of the Joint Ops */
/* ---------- guided turn of an NPO: the first possible action of its behaviour ----------
   a.no = {n: number of actions so far, l: [numbers in the list that the players answered with "no"]}; the answers count until the next action */
const npoSelf = (a, o) => !!(a && o && o.beh) && a.ctrl == null && !(o.nem && o.nem.player);
function npoList(a, o) {
  const B = behOf(o.beh),
    K = behKeys(o.beh),
    now = actsNow(a, o),
    no = a.no && a.no.n === a.acts.length ? a.no.l : [];
  return nloOrder(o, B.acts.length).map(i => {
    const t = B.acts[i],
      x = now.find(y => y.k === K[i]);
    return { i, t, k: K[i], x, w: x ? x.w : 'not possible', no: no.includes(i) };
  });
}
/* the action the app asks about now, undefined = nothing on the list is possible (any more) */
const npoNext = (a, o) => npoList(a, o).find(r => !r.w && !r.no);
function npoOrderHtml(a, o) {
  const B = behOf(o.beh),
    b = (v, l, t) => `<button data-a="order" data-v="${v}"><b>${l}</b><span>${ordSym(v)} ${t}</span></button>`;
  return `<h4 class="ask">Can ${esc(o.name)} ${B.can} during this activation?</h4><div class="fch2">${b('E', 'Yes', 'It gets an Engage order.')}${b('C', 'No', 'It gets a Conceal order.')}</div><p class="hint">Think of the whole activation: it may move first.</p>`;
}
function npoHtml(a, o) {
  const L = npoList(a, o),
    B = behOf(o.beh),
    q = npoNext(a, o),
    last = a.ca ? 'It passes.' : 'It is expended.';
  let h;
  if (q)
    h = `<h4 class="ask">Can ${esc(o.name)} do this now?</h4><p><b>${esc(q.t)}</b></p>${/^(sht|fgt)$/.test(q.k) ? `<p class="hint">${esc(B.tgt)}</p>` : ''}<div class="fch2"><button data-a="do" data-k="${q.k}" data-c="${q.x.c}"><b>Yes</b><span>It has to do it: ${esc(q.x.n)}, ${q.x.c}AP.</span></button><button data-a="at-no" data-i="${q.i}"><b>No</b><span>Go on with its list.</span></button></div>`;
  else h = `<p><b>${a.acts.length ? 'Nothing else' : 'Nothing'} on its list is possible.</b> ${last}</p>`;
  return (
    h +
    `<details class="sm fold" data-k="npol" ${OPEN.has('npol') ? 'open' : ''}><summary>Its behaviour: ${esc(B.n)}</summary><ol class="flow">${L.map(r => `<li>${esc(r.t)}${q && r.i === q.i ? ' <b>(asked now)</b>' : r.w ? `: ${esc(r.w)}` : r.no ? ': you said no' : ''}</li>`).join('')}</ol><p class="hint">It always performs the first action that is possible. If in doubt, use what is worst for the players.</p></details>` +
    `<details class="sm fold" data-k="npof" ${OPEN.has('npof') ? 'open' : ''}><summary>Choose another action</summary>${actsHtml(a, o)}${q ? '<div class="row" style="margin-top:8px"><button data-a="endact">End activation</button></div>' : ''}</details>`
  );
}
/* ---------- Joint Ops of the Core Book: G.jm = sabotaged objective markers, o.esc = escaped ---------- */
const jmOn = () => cpve() && S.cfg.mission === 'sabotage';
const jmN = () => (curLay().mk || []).length || 3;
const jmL = () => g().jm || [];
/* reason why the Sabotage action is impossible, '' = possible */
function jmWhy(a) {
  if (g().tp === 1) return 'not during the first Turning Point';
  if (a.cr === 1 && !a.misCr) return CRWHY;
  return jmL().length >= jmN() ? 'all markers are already sabotaged' : '';
}
const jmAsk = o =>
  `<div class="box"><h3>Sabotage</h3><h4 class="ask">Which objective marker does ${esc(o.name)} control?</h4><div class="acts">${Array.from({ length: jmN() }, (_, i) => i)
    .filter(i => !jmL().includes(i))
    .map(i => `<button data-a="o:jm" data-i="${i}">Objective ${i + 1}</button>`)
    .join('')}</div><div class="row" style="margin-top:8px"><button data-a="o:jmx">Cancel this action</button></div></div>`;
function jmUndo(a) {
  if (a.jm != null) g().jm = jmL().filter(i => i !== a.jm);
  delete a.jm;
  a.jq = 0;
}
/* ---------- escape over a killzone edge: Escape (Core Book), Ambush, The Hidden Enemy ---------- */
function escEdge() {
  const G = g();
  if (cpve()) return S.cfg.mission === 'escape' ? "NPOs' killzone edge" : '';
  if (!G || !G.nm) return '';
  return G.nm === 'amb1' ? 'player killzone edge' : G.nm === 'jo3' && G.mv.extr ? G.mv.edge : '';
}
const escN = () => g().ops[0].filter(o => o.esc && !noKO(0, o)).length;
/* offered to the active operative once it has moved */
const escHtml = (a, o) =>
  a.s === 0 && escEdge() && a.acts.some(x => /^(rep|dash|fb|chg|free|ua:)/.test(x[0]))
    ? `<div class="row" style="margin:8px 0"><button data-a="o:esc">${esc(o.name)} has escaped over the ${esc(escEdge())}</button></div>`
    : '';
/* ---------- how the mission stands ---------- */
function jmHtml() {
  if (!cpve()) return '';
  const G = g(),
    m = S.cfg.mission,
    n0 = G.ops[1].filter(o => !o.inc).length,
    t = { breach: `NPOs left: <b>${n0}</b> of ${G.start[1]}.`, sabotage: `Sabotaged objective markers: <b>${jmL().length}</b> of ${jmN()}.`, escape: `Escaped: <b>${escN()}</b> of ${G.start[0]}. For a victory you need ${Math.floor(G.start[0] / 2) + 1}. An operative escapes when it moves completely over the ${escEdge()}.` }[m];
  if (!t) return '';
  return `<div class="box"><h3>Mission: ${esc(MISSIONS[m][0])}${ib('ms|' + m, MISSIONS[m][0] + ' reveal')}</h3><p class="sm">${t} The app says when the battle is over.</p><details class="sm fold" data-k="jmf" ${OPEN.has('jmf') ? 'open' : ''}><summary>Correct by hand</summary>${
    m === 'sabotage'
      ? `<div class="row">${Array.from({ length: jmN() }, (_, i) => `<button data-a="o:jmt" data-i="${i}" class="${jmL().includes(i) ? 'on' : ''}">Objective ${i + 1}${jmL().includes(i) ? ' sabotaged' : ''}</button>`).join('')}</div>`
      : ''
  }<p class="hint">Wounds${m === 'escape' ? ' and escaped operatives' : ''}: Operatives tab. Or end the battle yourselves:</p><div class="row"><button data-a="pveend" data-r="win">Mission won</button><button data-a="pveend" data-r="lose">Mission lost</button></div></details></div>`;
}
/* ---------- the battle is over: {r: win, lose or '', t: reason}, null = it goes on. Nothing is decided during an attack or an open question ---------- */
function battleDue() {
  const G = g();
  if (!G || G.over || !pve() || G.step.startsWith('pre') || (G.act && G.act.atk) || (G.pend || []).length) return null;
  const own = G.ops[0],
    none = own.length > 0 && own.every(o => o.inc || o.esc);
  if (nem()) return none && /^(jo3|amb1)$/.test(G.nm) ? { r: '', t: 'None of your operatives are left in the killzone.' } : null;
  const m = S.cfg.mission;
  if (m === 'breach' && G.ops[1].length && G.ops[1].every(o => o.inc)) return { r: 'win', t: 'All NPOs are incapacitated.' };
  if (m === 'sabotage' && jmL().length >= jmN()) return { r: 'win', t: 'All objective markers are sabotaged.' };
  if (!none) return null;
  if (m === 'escape') return { r: escN() > G.start[0] / 2 ? 'win' : 'lose', t: `None of your operatives are left in the killzone. ${escN()} of ${G.start[0]} have escaped.` };
  return { r: 'lose', t: 'All your operatives are incapacitated.' };
}
const dueName = d => (d.r === 'win' ? 'Victory' : d.r === 'lose' ? 'Defeat' : 'The battle is over');
const dueHtml = d =>
  `<div class="box" style="border-color:${d.r === 'lose' ? 'var(--red)' : 'var(--ok)'}"><p><b>${esc(d.t)}</b> ${d.r === 'win' ? 'You have won, the battle ends at once.' : d.r === 'lose' ? 'You have lost, the battle ends at once.' : 'The battle ends at once.'}</p><div class="row"><button class="pri" data-a="o:over">End the battle</button></div></div><p class="hint">Not right? Undo the last step, or correct the operatives in the Operatives tab. Then the battle goes on.</p>`;
/* ---------- taps; true = something changed, null = not one of these buttons ---------- */
function onJointClick(k, t) {
  const G = g(),
    a = G && G.act,
    i = +t.dataset.i;
  switch (k) {
    case 'over': {
      const d = battleDue();
      if (!d) return false;
      push();
      log(dueName(d) + ': ' + d.t);
      if (nem()) {
        G.mv.end = true;
        G.cur = null;
      } else G.result = d.r;
      G.act = null;
      enter('end');
      toTop();
      return true;
    }
    case 'jm':
      if (!a || !a.jq) return false;
      push();
      G.jm = jmL().concat(i);
      a.jm = i;
      a.jq = 0;
      log(actOp().name + ' sabotages objective marker ' + (i + 1));
      return true;
    case 'jmx':
      push();
      unDo(a.acts.map(x => x[0]).lastIndexOf('mis'));
      return true;
    case 'jmt':
      push();
      G.jm = jmL().includes(i) ? jmL().filter(x => x !== i) : jmL().concat(i);
      log('Objective marker ' + (i + 1) + (jmL().includes(i) ? ' sabotaged' : ' not sabotaged') + ' (corrected by hand)');
      return true;
    case 'esc': {
      if (!a) return false;
      push();
      const o = actOp();
      o.esc = true;
      log(o.name + ' has escaped over the ' + escEdge());
      endAct();
      return true;
    }
  }
  return null;
}

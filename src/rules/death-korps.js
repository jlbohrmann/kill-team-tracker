/* rules/death-korps: Death Korps: Guardsmen Orders, activations one after the other, Medic!, Spotter, Sapper and what else the tracker does for this kill team */
/* The orders are tokens of the operatives (rules/tokens): aim, fix, dig, mov. G.dko = order that is being issued:
   {s: player, by: id of the operative that issues it, src: 'gam' gambit or 'ploy', k: order, ids: who receives it, one: Comm-Beads, vox: question of the Vox-operator} */
const isDk = s => frOn() && isT(s, 'death-korps');
const DKO = { aim: 'Take Aim!', fix: 'Fix Bayonets!', dig: 'Dig In!', mov: 'Move! Move! Move!' };
const dkOps = s => alive(s).filter(o => inKz(o) && isTeamOp(o));
const dkHas = (o, k) => !!(o && (o.tok || {})[k]);
const dkAll = o => Object.keys(DKO).every(k => dkHas(o, k));
/* only the most recent order counts, except for an operative that has received all of them (In Life, Shame) */
function dkGive(o, k) {
  o.tok = o.tok || {};
  if (dkAll(o)) return;
  Object.keys(DKO).forEach(x => delete o.tok[x]);
  o.tok[k] = 1;
}
/* who can issue an order as a STRATEGIC GAMBIT: the Watchmaster, after its loss the Confidant (Second in Command) */
const dkLeader = s => {
  const L = dkOps(s);
  return L.find(o => o.tpl === 'dkwm') || (abOn() && g().ops[s].some(o => o.tpl === 'dkwm' && o.inc) && L.find(o => o.tpl === 'dkco')) || null;
};
function dkIssue(s, by, src) {
  g().dko = { s, by, src, k: null, ids: null };
}
function dkoHtml() {
  const G = g(),
    q = G.dko,
    o = q && opAt(q.s, q.by);
  if (!q || !o) return '';
  const box = h => `<div class="box" style="border-color:${col(q.s)}"><h3 style="color:${col(q.s)}">Guardsman Order of ${esc(o.name)}${nib('Guardsmen Orders', q.s)}</h3>${h}</div>`,
    L = dkOps(q.s),
    no = q.src === 'gam' ? '<button data-a="f:dko" data-v="x">Cancel</button>' : '';
  if (q.vox)
    return box(
      `<h4 class="ask">Does ${esc(opAt(q.s, q.vox).name)} relay ${esc(DKO[q.k])}?</h4><p class="sm">Then all friendly Death Korps operatives in the killzone receive it, and its own APL stat is 1 lower until the end of its next activation. Not while it is within control range of an enemy operative.</p><div class="row"><button class="pri" data-a="f:dko" data-v="vy">Relay the order</button><button data-a="f:dko" data-v="vn">No</button></div>`,
    );
  if (!q.k) return box(`<h4 class="ask">Which order?</h4><div class="acts">${Object.entries(DKO).map(([k, n]) => `<span class="pw"><button data-a="f:dko" data-v="k:${k}">${n}</button>${nib(n, q.s)}</span>`).join('')}</div>${no ? `<div class="row">${no}</div>` : ''}`);
  const b = x => `<button data-a="f:dko" data-v="i:${esc(x.id)}" class="${q.ids.includes(x.id) ? 'on' : ''}" aria-pressed="${q.ids.includes(x.id)}">${esc(x.name)}<i>${q.ids.includes(x.id) ? '✓ receives it' : 'no'}</i></button>`;
  return box(
    `<h4 class="ask">${esc(DKO[q.k])} ${q.one ? 'Which operative receives it?' : `Who is within 6" of ${esc(o.name)}?`}</h4><p class="sm">${q.one ? 'Comm-Beads: one operative of your choice, at any distance.' : 'Everybody is marked. Tap the operatives that are further away.'}</p><div class="acts">${L.map(b).join('')}</div><div class="row" style="margin-top:8px"><button class="pri" data-a="f:dko" data-v="ok" ${q.ids.length ? '' : 'disabled'}>Issue the order</button>${eqHas(q.s, 'Comm-Beads') ? `<button data-a="f:dko" data-v="one">${q.one ? 'All within 6" instead' : 'Comm-Beads: only one operative'}</button>` : ''}<button data-a="f:dko" data-v="b">Another order</button>${no}</div>`,
  );
}
function dkoTap(v) {
  const G = g(),
    q = G.dko;
  if (!q) return false;
  const L = dkOps(q.s);
  push();
  if (v === 'x') G.dko = null;
  else if (v === 'b') Object.assign(q, { k: null, one: 0 });
  else if (v.startsWith('k:')) Object.assign(q, { k: v.slice(2), ids: L.map(o => o.id), one: 0 });
  else if (v === 'one') {
    q.one = q.one ? 0 : 1;
    q.ids = q.one ? [] : L.map(o => o.id);
  } else if (v.startsWith('i:')) {
    const o = L.find(x => String(x.id) === v.slice(2));
    if (!o) return true;
    q.ids = q.one ? [o.id] : q.ids.includes(o.id) ? q.ids.filter(x => x !== o.id) : q.ids.concat(o.id);
  } else if (v === 'ok' && q.k && q.ids.length) {
    const to = L.filter(o => q.ids.includes(o.id)),
      vox = abOn() && to.find(o => o.tpl === 'dkvo' && !tokUsed(o, 'relay'));
    to.forEach(o => dkGive(o, q.k));
    log(`${opAt(q.s, q.by).name}: ${DKO[q.k]} for ${to.length === L.length ? 'everybody' : to.map(o => o.name).join(', ')}`);
    if (vox && to.length < L.length) q.vox = vox.id;
    else dkoEnd();
  } else if (v === 'vy') {
    const x = opAt(q.s, q.vox);
    L.forEach(o => dkGive(o, q.k));
    tokUse(x, 'relay');
    apeAdd(x, 'relay');
    if (actOp() === x && x.ape && !g().act.ca) x.ape.relay.a = g().act.acts.length ? 0 : 1;
    log(`${x.name}: Relay Orders, ${DKO[q.k]} for everybody`);
    dkoEnd();
  } else if (v === 'vn') dkoEnd();
  return true;
}
function dkoEnd() {
  const G = g(),
    q = G.dko;
  G.dko = null;
  if (q.src !== 'gam') return;
  if (opAt(q.s, q.by).tpl === 'dkco') (G.sic = G.sic || [0, 0])[q.s] = 1;
  gmUse(q.s, 'ord');
}
/* ---------- STRATEGIC GAMBITS ---------- */
const dkGas = s => (((g() && g().gasTP) || [])[s] || 0) === g().tp && g().tp > 0;
/* the enemy operative of Bring it Down!; it stays selected until the gambit is used again */
const dkBring = o => ((g() && g().btd) || []).some((id, s) => id && id == o.id && isDk(s) && abOn());
function dkGambit(s) {
  const G = g(),
    ld = dkLeader(s),
    wm = abOn() && dkOps(s).find(o => o.tpl === 'dkwm'),
    used = '<p class="sm">Used in this Turning Point.</p>',
    box = (n, h) => `<div class="box"><h3>${esc(n)}${nib(n, s)}</h3>${h}</div>`;
  if (G.dko && G.dko.s === s) return dkoHtml();
  let h = '';
  if (ld) h += box('Guardsmen Orders', gmUsed(s, 'ord') ? used : `<p class="sm">${esc(ld.name)} issues one order to friendly operatives within 6", until the end of the Turning Point.</p><div class="row"><button data-a="f:dkg" data-s="${s}">Issue an order</button></div>`);
  if (wm)
    h += box(
      'Bring it Down!',
      gmUsed(s, 'btd')
        ? used
        : `<p class="sm">Select one enemy operative: your weapons have Punishing against it.${(G.btd || [])[s] ? ' It replaces the one selected before.' : ''}</p><div class="acts">${foeSides(s)
            .flatMap(f => G.ops[f].filter(inKz))
            .map(o => `<button data-a="f:btd" data-s="${s}" data-id="${esc(o.id)}">${esc(o.name)}<i>${o.w}/${o.mw} W</i></button>`)
            .join('')}</div>`,
    );
  if (eqHas(s, 'Chronometer') && !(G.chr || [])[s] && G.tp < 3)
    h += box('Chronometer', dkRegr(s) ? '<p class="sm">Not in the same Turning Point as Regroup.</p>' : `<p class="sm">Once per battle: operatives wholly within your territory perform a free Dash towards the enemy.</p><div class="row"><button data-a="f:chr" data-s="${s}">Use the Chronometer</button></div>`);
  if (eqHas(s, 'Gas Bombardment') && !(G.gasTP || [])[s])
    h += box('Gas Bombardment', `<p class="sm">Once per battle: place the Gas marker, not underneath Vantage terrain. Operatives within 3" of it have APL −1.</p><div class="row"><button data-a="f:gasm" data-s="${s}">Gas marker placed</button></div>`);
  return h;
}
const dkRegr = s => ployOn(s, 'Regroup');
/* ---------- an activation begins, goes on and ends ---------- */
/* who has to be activated next, before the opponent: G.force = {s, id} (Directive) or {s, tpl} (Group Activation) */
const dkForce = s => {
  const F = g() && g().force;
  if (!F || F.s !== s) return null;
  const l = ready(s).filter(o => (F.id ? o.id == F.id : o.tpl === F.tpl));
  return l.length ? l : null;
};
const readyNow = s => dkForce(s) || ready(s);
const forceHtml = s => {
  const F = g().force;
  return dkForce(s) ? `<p class="hint"><b>${F.id ? 'Directive' : 'Group Activation'}:</b> ${F.id ? 'this operative' : 'another Trooper'} is activated before the opponent.</p>` : '';
};
/* the activation a of the operative o has ended: true = the same player goes on */
function dkNext(a, o) {
  const G = g(),
    was = a.grp;
  G.force = null;
  if (a.ca || a.amb || !abOn() || !isDk(a.s) || !isTeamOp(o)) return false;
  if (a.dir) G.force = { s: a.s, id: a.dir };
  else if (o.tpl === 'dktr' && !o.inc && !was) G.force = { s: a.s, tpl: 'dktr' };
  if (!dkForce(a.s)) G.force = null;
  return !!G.force;
}
function dkActHtml(a, o) {
  const s = a.s;
  let h = '';
  if (!isDk(s) || !isTeamOp(o) || a.int) return h;
  if (abOn() && !a.ca && o.tpl === 'dkco' && !(g().sic || [])[s] && !a.acts.length) {
    const L = ready(s).filter(x => x.id != o.id && inKz(x) && isTeamOp(x));
    if (L.length)
      h += `<div class="box"><h3>Directive${nib('Directive', s)}</h3><p class="sm">Select one ready operative visible to and within 6" of it. It is activated right after this one.</p><div class="acts">${L.map(x => `<button data-a="f:dir" data-id="${esc(x.id)}" class="${a.dir == x.id ? 'on' : ''}">${esc(x.name)}</button>`).join('')}</div></div>`;
  } else if (a.dir && opAt(s, a.dir)) h += `<p class="hint"><b>Directive:</b> ${esc(opAt(s, a.dir).name)} is activated next.</p>`;
  if (abOn() && !a.ca && o.tpl === 'dkve' && !a.acts.length && !a.vet)
    h += `<div class="box"><h3>Veteran Guardsman${nib('Veteran Guardsman', s)}</h3><p class="sm">It can receive one Guardsman Order now.</p><div class="acts">${Object.entries(DKO).map(([k, n]) => `<button data-a="f:vet" data-k="${k}">${n}</button>`).join('')}</div></div>`;
  if (abOn() && !a.ca && o.tpl === 'dktr') h += `<p class="hint"><b>Group Activation:</b> ${a.grp ? 'the second one in succession, then it is the opponent\'s turn.' : 'afterwards another ready Trooper is activated.'}</p>`;
  return h;
}
/* the Gas marker of any player: the active operative stands within 3" of it */
const gasHtml = a =>
  !a.ca && [0, 1].some(s => isDk(s) && dkGas(s)) ? `<div class="row nwr" style="margin:8px 0"><button data-a="f:gas" class="${a.gas ? 'on' : ''}" aria-pressed="${!!a.gas}">${a.gas ? '✓ Within' : 'Within'} 3" of the Gas marker: APL −1</button>${ib('fe|death-korps|Gas Bombardment', 'Gas Bombardment explain')}</div>` : '';
/* ---------- Medic!: asked before an incapacitated operative is removed ---------- */
function dkMedic(s, o) {
  const m = isDk(s) && abOn() && isTeamOp(o) && !o.mdNo && o.tpl !== 'dkmd' && dkOps(s).find(x => x.tpl === 'dkmd' && !tokUsed(x, 'medic'));
  if (!m) return false;
  abPend('dkm', s, 'Medic!', `${o.name} would be incapacitated. Is it visible to and within 3" of ${m.name}, is neither of them within control range of an enemy operative, and was ${m.name} no target of this attack? Then it stays in play with 1 wound and performs a free Dash into the control range of ${m.name}. Both have APL −1 until the end of their next activations.`, { op: o.id, by: m.id });
  return true;
}
function dkMedicDo(p) {
  const G = g(),
    o = opAt(p.s, p.op),
    m = opAt(p.s, p.by),
    a = G.act;
  Object.assign(o, { inc: false, w: 1, mdTP: G.tp });
  delete o.iq;
  tokUse(m, 'medic');
  apeAdd(o, 'medic');
  apeAdd(m, 'medic');
  posMove(o);
  log(`${o.name}: Medic!, stays in play with 1 wound`);
  if (a && a.s === p.s && a.id == o.id && !a.int) {
    log(o.name + ': the activation ends');
    if (a.atk) atkEnd();
    if (a.ca) o.ca = true;
    else o.st = 'X';
    actGone();
  }
}
/* ---------- weapons ---------- */
/* the Mine marker is still carried by the Sapper */
function dkCarried(s, o) {
  const M = plMap() && !g().plOff && tmkDefs(s).find(x => x.k === 'dkmine'),
    e = M && plEnt(s, M);
  return M ? !!plCarrier(e) || (e && e.gone) : !!(o.tok || {}).carry;
}
function dkWpWhy(a, o, x) {
  const r = x[6] || '';
  if (/\bDetonate\b/.test(r) && dkCarried(a.s, o)) return 'the Mine marker is not in the killzone';
  if (/\bConcealed Position\b/.test(r) && (o.shB || a.acts.some((y, i) => y[0] === 'sht' && !(a.atk && a.atk.i === i)))) return 'only for the first Shoot action of the battle';
  return '';
}
const isDeto = x => /\bDetonate\b/.test(x[6] || '');
const detoOn = () => D().mode === 'shoot' && (D().aw.x || []).includes('Detonate');
/* after the action the Mine marker is removed */
function dkDeto(s) {
  if (detoOn() && plMap() && tmkDefs(s).some(M => M.k === 'dkmine')) plSet(s, 'dkmine', { gone: 1 });
}
const dkOn = side => !FRM && isDk(side ? D().ds : D().as) && !noFac(side);
/* the target can retain cover saves */
const dkCov = () => {
  const c = rvCover(condNow());
  return D().mode === 'shoot' && c.cover !== 'none' && !c.near2 && !rl(D().aw, 'sat');
};
const dkTakeCover = () => (FRM ? !!fm(1, 'tcov') : dkOn(1) && ployDice(1, 'death-korps', 'Take Cover')) && dkCov();
/* the shooter is within 3" of the Spotter that has selected the target */
const dkSpot = () => D().mode === 'shoot' && !FRM && abOn() && dkOn(0) && dkHas(dOp(1), 'spot') && ((dOp(0) || {}).tpl === 'dksp' || !!dOpt(0).spt);
const dkPrimer = side => abOn() && dkOn(side) && dkOps(side ? D().ds : D().as).some(o => o.tpl === 'dkze') && ((dOp(side) || {}).tpl === 'dkze' || !!dOpt(side).prm);
function dkWhyRl(side, o, k, w) {
  const d = D(),
    f = d.mode === 'fight';
  if (!dkOn(side)) return '';
  if (k === 'cea') {
    if (f && dkHas(o, 'fix')) return DKO.fix;
    if (!f && !side && dkHas(o, 'aim') && !/mortar barrage|remote detonator/i.test(w.n || '')) return DKO.aim;
  }
  if (!f && !side && k === 'sat' && ployDice(0, 'death-korps', 'Siege Warfare')) return 'Siege Warfare';
  if (f && ployDice(side, 'death-korps', 'Clear the Line') && k === 'sev' && (side || dOpt(0).terr)) return 'Clear the Line';
  if (!abOn()) return '';
  if (k === 'pun' && (f || !side) && dOp(1 - side) && dkBring(dOp(1 - side))) return 'Bring it Down!';
  if (k === 'sev' && (f || !side) && dkPrimer(side)) return 'Uplifting Primer';
  if (k === 'seekl' && !side && dkSpot()) return 'Spot';
  return '';
}
/* Accurate 1 from a Strategy Ploy (nAcc) */
const dkAcc = side =>
  !dkOn(side) ? [] : ['Siege Warfare', 'Clear the Line'].filter((n, i) => (i ? D().mode === 'fight' : D().mode === 'shoot' && !side) && ployDice(side, 'death-korps', n));
const dkRl = (side, o, k, w) => (dkWhyRl(side, o, k, w) ? 1 : 0);
function dkNotes(side, o, w) {
  const by = {};
  dkAcc(side).forEach(n => (by[n] = [rname('acc', 1)]));
  ['cea', 'sat', 'sev', 'pun', 'seekl'].forEach(k => {
    const n = !w.r[k] && dkWhyRl(side, o, k, w);
    if (n) (by[n] = by[n] || []).push(rname(k, 1));
  });
  if (!side && dkSpot() && obsNow()) (by.Spot = by.Spot || []).push('the target cannot be obscured');
  return Object.entries(by).map(([n, l]) => [n, l.join(', ')]);
}
function dkRr(grp, add, side, s, o) {
  if (grp !== 'd' || !isDk(s) || !o) return;
  if (dkHas(o, 'dig') && dkCov()) add('dig', DKO.dig, 'val', 'Guardsman Order. Any defence dice of one result.');
  if (abOn() && o.tpl === 'dkze') add('zeal', 'The Emperor Protects', 'any', 'Ability of the Zealot.');
}
/* the target was shot by another Death Korps operative in this Turning Point: o.shb = {tp, ids} */
function dkShot(o, s, id) {
  if (!isDk(s) || !id) return;
  const q = o.shb && o.shb.tp === g().tp ? o.shb.ids : [];
  o.shb = { tp: g().tp, ids: q.includes(id) ? q : q.concat(id) };
}
const dkCombined = () => {
  const x = dOp(1);
  return !!(x && x.shb && x.shb.tp === g().tp && x.shb.ids.some(i => i != D().aop));
};
function dkOptHtml(w) {
  const d = D(),
    s = w ? d.ds : d.as,
    f = d.mode === 'fight',
    o = dOp(w),
    L = [],
    b = (k, n, t) => L.push(`<label class="ckl"><input type="checkbox" data-df="opt.${w}.${k}" ${dOpt(w)[k] ? 'checked' : ''}> ${n}: ${t} ${nib(n, s)}</label>`);
  if (!dkOn(w)) return '';
  if (f && !w && ployDice(0, 'death-korps', 'Clear the Line')) b('terr', 'Clear the Line', 'wholly within your territory (Severe)');
  if (abOn() && (f || !w) && (!o || o.tpl !== 'dkze') && dkOps(s).some(x => x.tpl === 'dkze')) b('prm', 'Uplifting Primer', 'within 3" of the Zealot (Severe)');
  if (abOn() && !f && !w && dkHas(dOp(1), 'spot') && (!o || o.tpl !== 'dksp')) b('spt', 'Spot', 'within 3" of the Spotter (Seek Light, target not obscured)');
  const n = f && abOn() && o && o.tpl === 'dkbr' && !tokUsed(o, 'bruis') && !atkNow();
  if (n) b('bru', 'Bruiser', 'ignore the damage of one normal success (once per Turning Point)');
  return L.length ? `<div class="row" style="margin-top:6px">${L.join('')}</div>` : '';
}
/* the damage of this normal success is ignored */
const dkBruiser = (F, side) => {
  const o = dOp(side);
  return !FRM && abOn() && !!o && o.tpl === 'dkbr' && !tokUsed(o, 'bruis') && !!dOpt(side).bru && !(F.bru && F.bru[side]);
};

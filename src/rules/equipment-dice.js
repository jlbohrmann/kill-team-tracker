/* rules/equipment-dice: Faction equipment in the dice helper: what can be used once per Turning Point and is used up, buttons below the dice, boxes */
/* Once per Turning Point = marked with { tp: 1 } in the data of the team. Used up = G.used[player]['q:' + name]; the Ready step empties G.used.
   On for the dice on the table = D().res.eq[key + side of the user] (0 attacker, 1 defender).
   Auspex is a box in the conditions of a shot (D().cond.ausp), see below. */
/* the equipment that works like Purity Seals or a Chaos Sigil has another name in some teams: { seal: 1 } or { sig: 1 } in their data */
const eqkN = (k, s) => (((tdOf(s) || {}).eq || []).find(e => (e[2] || {})[k]) || [])[0] || (k === 'seal' && hook1('sealX', s)) || EQK[k];
const EQK = { seal: 'Purity Seals', tilt: 'Tilting Shields', sig: 'Chaos Sigil', sym: 'Imperial Cult Symbols' };
const onceEq = (s, n) => !!teamOf(s) && eqHas(s, n) && tdOf(s).eq.some(e => e[0] === n && (e[2] || {}).tp);
const onceUsed = (s, n) => !!(g() && g().used[s]['q:' + n]);
/* can this player still use it in this Turning Point? */
const onceLeft = (s, n) => onceEq(s, n) && !onceUsed(s, n);
function onceSet(s, n, on) {
  const G = g();
  if (!G || onceUsed(s, n) === !!on) return;
  if (on) G.used[s]['q:' + n] = 1;
  else delete G.used[s]['q:' + n];
  log(pname(s) + (on ? ' uses ' : ' takes back ') + n);
}
/* ---------- buttons below the dice ---------- */
const eqDice = (k, side) => !!fm(side, k) || !!((D().res || {}).eq || {})[k + side];
/* the equipment that would change something for the dice of a group now (a attack dice, b dice of the defender in a fight, d defence dice):
   {k key, u side of its user, n name, t what it does, on} */
function eqOffers(grp) {
  const d = D(),
    R = d.res,
    shoot = d.mode === 'shoot',
    L = [];
  if (!g() || !R || R.f) return L;
  const add = (k, u, can, t) => {
    const o = dOp(u),
      on = eqDice(k, u),
      n = eqkN(k, u ? d.ds : d.as);
    if (on || (can && !hook1('eqNo', k, o, u) && (!o || isTeamOp(o)) && (onceLeft(u ? d.ds : d.as, n) || (k === 'seal' && hook1('sealX', u ? d.ds : d.as, u))))) L.push({ k, u, n, t, on });
  };
  if (grp === 'd') {
    const A = evalAtk(0, R.a);
    /* start of the Roll Defence Dice step */
    add('sig', 1, shoot && defPlan(A).pr > 0, 'Piercing 1 lower');
    add('sym', 1, shoot && A.C > 0 && dOpt(1).red4, 'one critical success becomes normal');
  } else {
    const me = grp === 'b' ? 1 : 0,
      w = me ? d.dw : d.aw,
      A = evalAtk(me, R[grp]);
    /* Sanctifiers: not when retaliating */
    add('seal', me, sealFits(A.F, A.rot) && !(me && isT(d.ds, 'sanctifiers')), 'discard one fail, another becomes a normal success');
    /* after the opponent has rolled, before any re-roll */
    add('tilt', 1 - me, !shoot && ['leth', 'ren', 'sev'].some(k => rl(w, k)) && !R[grp].some(x => x.rr), 'only results of 6 are critical');
  }
  return L;
}
/* in the guided attack only while the dice can still change */
function eqBar(grp) {
  const t = atkNow(),
    L = t && !(grp === 'd' ? t.st === 'atk' : atkOpenGrp(grp)) ? [] : eqOffers(grp),
    d = D();
  return L.map(x => {
    const s = x.u ? d.ds : d.as;
    return `<div class="rrb eqb"><button data-a="d-eq" data-g="${grp}" data-k="${x.k}" class="${x.on ? 'on' : ''}" aria-pressed="${x.on}">${x.on ? '✓ ' : ''}${srcB('E')} <b style="color:${col(s)}">${esc(x.n)}:</b> ${esc(x.t)}</button>${ib('fe|' + S.cfg.p[s].team + '|' + x.n, x.n + ' reveal')}</div>`;
  }).join('');
}
function eqTap(grp, k) {
  const d = D(),
    x = eqOffers(grp).find(y => y.k === k);
  if (!x) return false;
  push();
  delete d.res.rs;
  d.res.eq = Object.assign({}, d.res.eq, { [k + x.u]: x.on ? 0 : 1 });
  if (!hook1('sealDo', x.u ? d.ds : d.as, !x.on)) onceSet(x.u ? d.ds : d.as, x.n, !x.on);
  return true;
}
/* a re-roll comes first: equipment that is used on the final dice is free again */
function eqBack(grp) {
  const d = D();
  (grp === 'a' ? ['seal0', 'sig1', 'sym1'] : grp === 'b' ? ['seal1'] : []).forEach(q => {
    if (!(d.res.eq || {})[q]) return;
    d.res.eq[q] = 0;
    if (!hook1('sealDo', +q.slice(-1) ? d.ds : d.as, 0)) onceSet(+q.slice(-1) ? d.ds : d.as, eqkN(q.slice(0, -1), +q.slice(-1) ? d.ds : d.as), 0);
  });
}
/* ---------- Auspex ---------- */
/* G.used[player]['q:Auspex'] = 1 the box is ticked, 2 a shot was made with it: now the use is spent, and it lasts until the end of that activation (G.act.ausp) */
const auspUse = s => ((g() && g().used[s]) || {})['q:Auspex'] || 0;
/* can the player who shoots use it for this target? */
const auspOk = () => {
  const a = frActOf(),
    o = dOp(0),
    u = auspUse(D().as);
  return !!g() && (!o || isTeamOp(o)) && onceEq(D().as, 'Auspex') && (!u || !!(a && a.ausp) || (D().cond.ausp && (u === 1 || !a)));
};
const auspHtml = () =>
  obsNow() && !abOptics() && !dkSpot() && auspOk()
    ? `<div class="row"><label class="ckl"><input type="checkbox" data-df="cond.ausp" ${D().cond.ausp ? 'checked' : ''}> ${srcB('E')} Auspex: the target is within 8", so it cannot be obscured</label></div>`
    : '';
/* the player ticked the box (on) or took it back; a use that is spent stays spent */
function auspSet(on) {
  if (auspUse(D().as) !== 2) onceSet(D().as, 'Auspex', on);
}
/* the tracker clears the box: a use that no shot needed is given back, whoever ticked it (step = as an undo step of its own) */
function auspClear(step) {
  const d = D(),
    L = d.cond.ausp ? [0, 1].filter(s => auspUse(s) === 1) : [];
  if (L.length && step) push();
  L.forEach(s => onceSet(s, 'Auspex', 0));
  d.cond.ausp = false;
}
/* a shot is made: with a ticked box the use is spent */
function auspShot() {
  const a = frActOf();
  if (FRM || !obsNow() || noObs() !== 'Auspex') return;
  g().used[D().as]['q:Auspex'] = 2;
  if (a) a.ausp = 1;
}
/* the rule that keeps the target from being obscured: its name, or '' */
const noObs = () => rName(0, 'noobs') || (abOptics() ? 'Optics' : dkSpot() ? 'Spot' : D().mode === 'shoot' && D().cond.ausp && auspOk() ? 'Auspex' : '');
/* ---------- Gory Totem ---------- */
/* the enemy team has a Gory Totem that this operative can be close to */
const totemAsk = side => {
  const d = D(),
    s = side ? d.ds : d.as,
    e = side ? d.as : d.ds;
  return s !== e && !(side && d.mode === 'shoot') && !!g() && !!teamOf(e) && isT(e, 'goremonger') && eqHas(e, 'Gory Totem');
};
const totemOn = side => !!dOpt(side).totem && totemAsk(side);

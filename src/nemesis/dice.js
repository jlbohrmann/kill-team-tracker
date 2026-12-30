/* nemesis/dice: Rules of Nemesis operatives, NPOs and their missions that change the dice: boxes for what the tracker cannot see, and the hooks of the dice helper */
/* does the operative have this ability on its datacard (NPOs, Ambull, Borewyrm Infestation, Archivist)? / this trait? / its allegiance */
const nAb = (o, n) => !!(o && o.tpx && (o.tpx.ab || []).some(x => x[0] === n));
const nemHas = (o, t) => !!(o && o.nem && (o.nem.tr || []).includes(t));
const nAlg = o => (o && o.nem && o.nem.alg) || '';
/* Boxes in the free dice helper and in the guided attack. A new rule = one line here and its effect in one of the hooks below.
   k   key in D().opt[side];  s, f = sides that see it when shooting or fighting ('0' attacker, '1' target or defender)
   if  does this operative have the rule?  n = its name;  t = what the box says
   tg  depends on the target: cleared when another one is selected
   ask the players are asked when they know the damage, so there is no box in the guided attack (ABRX in ui/activation)
   keep stays ticked for this operative for the whole battle (o.nbx) */
const NBOX = [
  { k: 'crl', s: '0', tg: 1, if: o => nemHas(o, 'crl'), n: 'Close-range Lethality', t: 'the target is the closest valid one and within 8" (Lethal 5+, or Severe if the weapon already has that)' },
  { k: 'foc', s: '0', if: o => nemHas(o, 'focused') && !frActOf(), n: 'Focused Targeting', t: 'does not apply, it has already performed another action in this activation' },
  { k: 'tau', s: '0', if: o => nAlg(o) === 'TAU', n: 'Supporting Fire', t: 'it is within 3" of another friendly T\'AU EMPIRE operative (Accurate 1)' },
  { k: 'unr', s: '0', tg: 1, if: o => nAb(o, 'Unrelenting'), n: 'Unrelenting', t: 'the target is the closest valid one (Accurate 1)' },
  { k: 'mob', s: '0', f: '01', if: o => nAb(o, 'Mob'), n: 'Mob', t: 'it is within 3" of another CULTIST NPO (both Dmg +1 and Accurate 1)' },
  { k: 'blz', f: '0', if: o => nemHas(o, 'blitz') && !frActOf(), n: 'Blitz', t: 'it performed the Charge action in this activation (Severe and Shock)' },
  { k: 'shr', s: '1', if: o => nemHas(o, 'shrouded'), n: 'Shrouded', t: 'the shooter is more than 8" away (attack dice cannot be re-rolled)' },
  { k: 'doi', s: '1', if: o => nAlg(o) === 'IMPERIUM', n: NALG.IMPERIUM[1], t: 'it is wholly within its own territory (one defence dice is a normal success without rolling)' },
  { k: 'shd', s: '1', f: '01', ask: 1, if: o => nemHas(o, 'shielded') && !o.shdU, n: 'Shielded', t: 'ignore the damage of one attack dice (once per battle)' },
  { k: 'sf3', s: '1', if: o => nAb(o, 'Stealth Field') && o.order === 'C' && !atkFar(), n: 'Stealth Field', t: 'the shooter is within 3" (from further away it is not visible while it has a Conceal order)' },
  { k: 'wsc', s: '1', keep: 1, if: o => nAb(o, 'Shield') && !o.lo && rl(D().aw, 'prc') === 1, n: 'Shield', t: 'it carries a warscythe instead, so Piercing 1 works as usual' },
];
const nBoxFits = (b, side, o) => ((D().mode === 'shoot' ? b.s : b.f) || '').includes(side) && b.if(o);
const nBoxV = (b, side, o) => !!(b.keep ? o.nbx || {} : dOpt(side))[b.k];
/* is the box ticked, and does it still apply? */
function nOn(side, k) {
  if (FRM) return !!fm(side, k);
  const o = nNemG() && dOp(side),
    b = NBOX.find(x => x.k === k);
  return !!o && nBoxV(b, side, o) && nBoxFits(b, side, o);
}
function nOptHtml(side) {
  const o = nNemG() && dOp(side),
    L = o ? NBOX.filter(b => !(b.ask && atkNow()) && nBoxFits(b, side, o)) : [];
  return L.length
    ? `<div class="row" style="margin-top:6px">${L.map(b => `<label class="ckl"><input type="checkbox" data-df="opt.${side}.${b.k}" ${nBoxV(b, side, o) ? 'checked' : ''}> ${srcB('M')} ${esc(b.n)}: ${esc(b.t)}</label>`).join('')}</div>`
    : '';
}
/* a box was ticked or cleared (keep), a new target was selected (tg) */
function nBoxSet(side, k, v) {
  const o = dOp(side);
  if (!o || !NBOX.some(b => b.k === k && b.keep)) return;
  push();
  o.nbx = Object.assign({}, o.nbx, { [k]: v ? 1 : 0 });
}
const nBoxTg = () => NBOX.forEach(b => b.tg && delete dOpt(0)[b.k]);
/* ---------- what the rules do ---------- */
/* Ambush Advantage (Joint Ops 03): NPO set up this Turning Point; only while it shoots or performs the Fight action, not when retaliating */
const nAmb = (s, o) => nNemG() && g().nm === 'jo3' && s === 1 && !!o && o.setTP === g().tp;
const nAmbDice = side => !side && nAmb(D().as, dOp(0));
/* Blitz: a Charge in this activation. Focused Targeting: no other action before in this activation */
function nBlitz(side) {
  const a = frActOf();
  return !side && D().mode === 'fight' && nemHas(dOp(0), 'blitz') && (a ? !a.ca && didAct(a, 'chg') : !!dOpt(0).blz);
}
function nFocus(side) {
  const a = frActOf();
  return !side && D().mode === 'shoot' && nemHas(dOp(0), 'focused') && (a ? !a.ca && a.acts.every(x => /^(sht|no:.*)$/.test(x[0])) : !dOpt(0).foc);
}
/* weapon rules that the weapon w gains */
function nRl(w, k) {
  const d = D(),
    side = w === d.aw ? 0 : 1;
  if (!/^(sev|sho|pun|leth)$/.test(k) || !nNemG() || (side && w !== d.dw)) return 0;
  if (k === 'pun') return nFocus(side) ? 1 : 0;
  if (k !== 'leth' && nBlitz(side)) return 1;
  if (k === 'sho' || !nOn(side, 'crl')) return 0;
  return k === 'leth' ? 5 : w.r.leth === 5 || strgLethal(w) ? 1 : 0;
}
/* rules that give Accurate 1 besides the weapon and Vantage terrain */
/* rules that give Accurate, beside the weapon: [name, x] */
const nAcc = side => [nAmbDice(side) && 'Ambush Advantage', nOn(side, 'tau') && 'Supporting Fire', nOn(side, 'unr') && 'Unrelenting', nOn(side, 'mob') && 'Mob', ...dkAcc(side), ...rAcc(side)].filter(Boolean).map(x => (Array.isArray(x) ? x : [x, 1]));
/* Lightning Reflexes: the enemy retaliates with a Hit stat 1 worse, not worse than 5+ */
const nReflex = side => (!!side && !!fm(0, 'reflex') && +D().dw.hit < 5) || (!!side && D().mode === 'fight' && nNemG() && nAb(dOp(0), 'Lightning Reflexes') && +D().dw.hit < 5);
/* what changes the successes of the attacker or defender, for the list of the dice helper */
function nNotes(side) {
  const L = [],
    w = side ? D().dw : D().aw;
  if (nBlitz(side)) L.push(['Blitz', 'Severe and Shock after the Charge']);
  if (nFocus(side) && !w.r.pun) L.push(['Focused Targeting', 'Punishing, no other action before in this activation']);
  if (nOn(side, 'crl') && nRl(w, 'sev') && !w.r.sev) L.push(['Close-range Lethality', 'The weapon already has Lethal 5+: Severe']);
  return L;
}
const nXeno = () => D().mode === 'shoot' && (dOp(1) || {}).fix === 'archivist';
function nXdef() {
  if (FRM) return fm(1, 'xdef');
  const o = dOp(1);
  return D().mode === 'shoot' && o && o.nem && (!isInj(o) || o.fix === 'archivist') ? 1 : 0;
}
const nArm = () => D().mode === 'shoot' && (nemHas(dOp(1), 'armoured') || !!fm(1, 'arm')) && +D().aw.nd <= 3;
/* Lychguard with its shield: Piercing 1 counts as Piercing Crits 1; each block with it cancels two successes */
const nShield = () => !!rVal(1, 'shl') || (D().mode === 'shoot' && nNemG() && nAb(dOp(1), 'Shield') && !nOn(1, 'wsc'));
const nBlock2 = side => !!rVal(side, 'bl2') || (nNemG() && nAb(dOp(side), 'Shield') && /shield/i.test((side ? D().dw : D().aw).n || ''));
/* the target cannot be selected, whatever the weapon can do: [rule, reason], or null */
function nHide() {
  const c = condNow(),
    o = dOp(1);
  if (D().mode !== 'shoot' || c.tord !== 'C' || !o || c.near2 || wrthOn() || !nNemG()) return null;
  if (nAb(o, 'Stealth Field') && !nOn(1, 'sf3')) return ['Stealth Field', 'With a Conceal order it is not visible to enemy operatives more than 3" away'];
  return nAb(o, 'Small') && c.cover !== 'none' ? ['Small', 'With a Conceal order and in cover it cannot be selected as a valid target (except within 2")'] : null;
}
/* damage reduced by a D6 per attack dice: [name, from this damage, on this roll, 'n' = only Normal Dmg] */
const drRule = side => (dOpt(side).dr ? ['Disgustingly Resilient', 3, drSick(side) ? 1 : 4] : nemHas(dOp(side), 'tough') || fm(side, 'tough') ? ['Tough', 4, 5] : rVal(side, 'drn') || null);
const drOn = (dr, v, crit) => !!dr && v >= dr[1] && !(crit && dr[3]);
/* Sickening Resilience: 1 damage less without a roll, until the end of this activation */
const drSick = side => {
  if (FRM) return !!fm(side, 'sick');
  const o = dOp(side);
  return !!o && ((g() && g().act && g().act.sick) || []).some(k => k.id == o.id && k.s === (side ? D().ds : D().as));
};
/* Sickening Emissions (Ambull 02) */
const nSick = side => nNemG() && g().nm === 'amb2' && (side ? D().ds : D().as) < 2 && !!D().cond[side ? 'sickD' : 'sickA'];
/* ---------- what applies by itself, listed before the dice are rolled ---------- */
function nDiceHtml() {
  if (!nNemG()) return '';
  const d = D(),
    c = d.cond,
    a = dOp(0),
    t = dOp(1),
    shoot = d.mode === 'shoot',
    L = nNotes(0),
    add = (on, n, x) => on && L.push([n, x]);
  add(nAmbDice(0), 'Ambush Advantage', (a || {}).name + ' was set up this Turning Point: Accurate 1');
  add(nReflex(1), 'Lightning Reflexes', 'Hit of the enemy 1 worse');
  [a, t].forEach((o, i) => {
    add(!shoot && nemHas(o, 'duellist'), 'Duellist', o && o.name + ' can block with one success before the normal order');
    add(!shoot && nBlock2(i), 'Shield', o && 'Each block of ' + o.name + ' cancels two successes');
    add((!shoot || i) && nemHas(o, 'tough'), 'Tough', 'D6 per attack dice with 4+ damage: on a 5+, 1 less');
  });
  add(nXdef(), 'Extra Defence', '1 additional defence dice for ' + (t || {}).name);
  add(nArm(), 'Armoured', 'Normal Dmg 3 or less: Save improved by 1');
  add(nXeno(), 'Xenotech Shielding', 'Piercing is ignored, Dmg of 4 or more inflicts 1 less');
  add(nShield() && rl(d.aw, 'prc') === 1, 'Shield', 'Piercing 1 counts as Piercing Crits 1');
  const h = nHide();
  if (h) L.push(h);
  const k = (key, s, n) =>
    s < 2
      ? `<label class="ckl"><input type="checkbox" data-df="cond.${key}" ${c[key] ? 'checked' : ''}> ${n} has an objective marker within its control range: no re-rolls</label>`
      : '';
  const sick = g().nm === 'amb2' ? k('sickA', d.as, 'Attacker') + k('sickD', d.ds, shoot ? 'Target' : 'Defender') : '';
  if (!L.length && !sick) return '';
  return `<div class="pbox" style="--c:var(--tp)"><h3>Mission and Nemesis rules</h3>${L.length ? effList(L) : ''}${sick ? `<p class="sm" style="margin:4px 0"><b>Sickening Emissions</b></p><div class="row">${sick}</div>` : ''}</div>`;
}

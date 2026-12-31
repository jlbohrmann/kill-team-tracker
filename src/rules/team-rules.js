/* rules/team-rules: What the rules of a kill team do, written as lists instead of code: changes to the dice, gambits, buttons and reminders in an activation, unique actions */
/* Lists that a team can bring (addTeam, src/teams). s = player, o = operative, a = activation (G.act), c = the attack seen from the side that has the rule:
   { side 0 attacker / 1 target, s, o, x the other operative, xs its player, w own weapon, xw weapon of the other one, a (only the active operative), d, shoot }
   rules   one entry for each effect on the dice: { n name of the rule, m 's' shooting 'f' fighting, r 'a' attacker 'd' target or defender, then the conditions
             op [keys of the operatives], wp own weapon (regular expression), ploy: 1 Strategy Ploy in use, eq: 1 equipment of the kill team,
             fp: 'atk' or 'act' Firefight Ploy used in this attack or activation, act: 1 not when counteracting, if(c), ask 'text' or ask(c) = box for what
             depends on distances (self: [keys] = never asked for these operatives), and fx what it does:
             wr { weapon rule: value }, hit, atk (max = highest Atk with it), dmg [normal, critical] more, less [from this Dmg, less normal, less critical],
             noinj, nohit (changes of the Hit stat are ignored), nostat (lower Atk and Dmg stats, too: DMGSTAT), only6 (of the enemy only results of 6 are critical), nc1 (one normal save if there is no cover save), fsl (Light terrain does not protect it with a Conceal order), rr [key, one | val | any | every (all or none)], sv better Save (-1 = worse), ddn more defence dice, crit5, cov additional cover save (2: or a critical one instead), nosat, obs, noobs,
             n2c so many normal successes become critical ones, f2s one fail becomes a normal success (2, 3 = only with so many fails, a second one is discarded), f2m so many fails become normal successes, noblast the weapon loses Blast, blast1 its Blast is 1" larger, ign6 so many D6 for each dice with damage: a 6 ignores it, once per attack (igT: another result, 5 = 5+), f2c with three successes a fail is discarded and a normal success becomes critical, no3 the enemy cannot retain results of 3, n3 one save of 3 counts (4: one of 4, 'any': one fail), d2c one normal save becomes critical, blk1 one save blocks like a better one (shooting), fwr { weapon rule: value } for the weapon of the enemy, nosho Shock has no effect on it, c2n the critical successes of the attacker become normal ones (shooting, what they caused stays),
             f1n one failed save becomes a normal one with no more than one rolled success, hf1 one dice of the enemy inflicts half damage (minimum 2), ls1 one success of the enemy inflicts 1 less damage, rip a block with a critical success also inflicts the Critical Dmg, cnt1 each normal success that the enemy resolves in a fight inflicts 1 damage on the enemy, fan6 like fan, but only with a successful D6 (rules/operative-abilities: abFanat), noprc, prcm Piercing 1 lower, shl Piercing 1 as Piercing Crits 1, bl2 blocks cancel two successes, duel, bs block before the normal order,
             l1 one normal success of the enemy inflicts 1 less damage (value: only from this Normal Dmg), nohot the weapon loses Hot, drn [name, from this Normal Dmg, D6 needed, 'n'] 1 damage less on a D6, fc1 the first critical strike +1 (fn1 normal one), as1 one defence dice is retained without rolling it, in addition to a cover save (2: as a critical success; asn with as1: so many normal ones), fs first strike of the attacker +1 (max. 7; 3 = +3 without a limit),
             first the defender resolves first, once then none of its other successes, norr1 the enemy cannot re-roll attack dice with a result of 1, f2n one failed save becomes a normal one if any save is critical, fan strike before it is removed, dbl second strike at once ('c' = after its first critical strike), agn another dice right after the first one, dodge, noass; for the enemy: fhit, fatk, norr no re-rolls of its attack dice, norrd of any dice, f6 its attack dice with a 6 are re-rolled once (f6d: its defence dice); nosl the weapon loses Seek Light; noblk it cannot block in a fight (noblkE: the enemy cannot), hol the attacker discards one success (not cumulative with obscured), noobd no success is discarded for an obscured target, cut1 each fail of the enemy inflicts 1 damage on the enemy in a fight, hdy critical successes of the enemy inflict Normal Dmg }, t text instead of the automatic one }
             key: entries of the team with the same key share one box, kn = the name in it
             per 'tp' | 'battle' | 'act' with k: used up as soon as such an attack begins (tp with x: so many times);   vars [[value, label, fx, if(c)]] instead of fx: one of them is selected (or none), on(c, value) when the attack begins
             Without its own entry in FREEFX the free mode takes fx from here; x = name of the variant there.
   gambits { k, n, op or if(s), tp [turning points], per 'tp' | 'battle', t text, lab, pick(s) = [[value, name, small text, info key]], do(s, v) }
             die: 3 | 6 = then this dice is rolled, or entered from real dice: do(s, v, r);   cost = CP
   btns    buttons in an activation: { k, n, op, if(a, o), t, lab, pick(a, o), do(a, o, v, s, r) = text, die, per 'act' | 'tp' | 'battle' | 'op' (operative, battle), foe: 1 on the enemy's operatives, trap: 1 with it = a marker that goes off: part of the question after a move }
   OPSQ    question with several operatives: name of the ploy that asks it by itself (own: 1 = the hook ploy of the team asks), or key for opsAsk : { t text, max, d3: 1 (up to D3) or all: 1 (any number), who 'foe', 'any' or own ones, if(s, o, p), do(s, o, p, v) = text; p = the question {max, did}, opts(s, o) = [[value, text]] a second question about each of them, v its answer }
   hints   reminders in an activation: { n, op, if(a, o, s), t }; foe: 1 = shown while an enemy operative is active
   UAX     what a unique action does: key: { to(a, o) = operatives to choose from, do(a, o, x) = text, why(a, o) = reason against it, on(s, o) = condition for having it at all, near: 1 = also with an enemy operative within control range, again: 1 = several times in one activation } */
/*         tog: 1 = the button is switched on and off for this activation (a[k]), without do; or tog: { on(a, o, s), set(a, o, s, v) } for something that lasts longer
   react   (hook) questions in the middle of an attack: [{ s player, n name, h html with buttons f:... }], asked before the Firefight Ploys of that stage */
const RULES = {},
  GAMB = {},
  ABTN = {},
  HINT = {},
  UAX = {},
  OPSQ = {};
/* operatives by their key: ignores one Normal Dmg dice once per battle (IHP: another period, as text); can strike before it is removed; better Hit with grenades (1 = every weapon with this word, or a regular expression) */
const IHN = { cap: 'Iron Halo', her: 'Impending Apotheosis' },
  IHP = {},
  GRENS = { aig: 1, bomb: 1, aqgr: 1 };
/* ---------- effects on the dice ---------- */
function rCtx(side) {
  const d = D(),
    a = side ? null : frActOf();
  return { side, s: side ? d.ds : d.as, xs: side ? d.as : d.ds, o: dOp(side), x: dOp(1 - side), w: side ? d.dw : d.aw, xw: side ? d.aw : d.dw, a, d, shoot: d.mode === 'shoot' };
}
const rTxt = (t, ...a) => (typeof t === 'function' ? t(...a) : t) || '';
const rFpKey = (side, n) => `p:${side}:${n}`;
function rFits(e, c) {
  const G = g();
  if (!e.m.includes(c.shoot ? 's' : 'f') || !e.r.includes(c.side ? 'd' : 'a')) return false;
  if (e.op && !(c.o && e.op.includes(c.o.tpl) && c.o.chas !== e.n)) return false;
  if (e.ploy && !ployOn(c.s, e.n)) return false;
  if (e.eq && !eqHas(c.s, e.n)) return false;
  if (e.act && !c.side && caNow()) return false;
  if (e.fp === 'atk' && !dFx(rFpKey(c.side, e.n))) return false;
  if (e.fp === 'act' && !(!c.side && G.act && (G.act.fp || []).some(([s, n]) => s === c.s && n === e.n))) return false;
  if (e.per && !rNow(e, c.side) && usedUp(e, c.s, G && G.act, c.o || {})) return false;
  if (e.wp && !new RegExp(e.wp, 'i').test(c.w.n || '')) return false;
  if (!e.if) return true;
  try {
    return !!e.if(c);
  } catch (x) {
    /* no operative or target selected yet: a condition that looks at it is not met */
    if (c.o && c.x) throw x;
    return false;
  }
}
/* the entries that apply to this side as far as the tracker can see; asked = with those that wait for their box */
function rList(side, asked) {
  const d = D(),
    s = side ? d.ds : d.as,
    T = !FRM && g() && RULES[teamOf(s)];
  if (!T || noFac(side)) return [];
  const c = rCtx(side);
  return T.filter(e => rFits(e, c) && (asked || (e.vars ? dOpt(side)[rKey(T, e)] : !rAsk(e, c) || mTick(dOpt(side)[rKey(T, e)], rAsk(e, c), c))));
}
/* the enemy operative already has a worse Hit stat from being injured (for rules that are not cumulative with it); not if it ignores that */
let hurtXon = 0; // the rules of the enemy can ask the same
const hurtX = c => {
  if (!isInj(c.x || {})) return false;
  if (hurtXon) return true;
  hurtXon = 1;
  try {
    return !noInj(1 - c.side);
  } finally {
    hurtXon = 0;
  }
};
/* the weapon of the enemy has one of these rules, printed or given by another rule (such as a ploy with Piercing 1) */
let xHasOn = 0;
const xHas = (c, ...k) => {
  if (k.some(y => c.xw.r[y]) || xHasOn) return k.some(y => c.xw.r[y]);
  xHasOn = 1; // the rules of the enemy can ask the same about this weapon
  try {
    return k.some(y => rl(c.xw, y));
  } finally {
    xHasOn = 0;
  }
};
/* entries with the same key share one box (kn = its name) */
const rKey = (T, e) => e.key || 'r' + T.indexOf(e);
const rAsk = (e, c) => (e.ask && !(e.self && c.o && e.self.includes(c.o.tpl)) ? rTxt(e.ask, c) : '');
/* a rule with a limited number of uses that is used in the attack going on */
const rNow = (e, side) => ((g() && g().act && g().act.atk && g().act.atk.rn) || []).includes(side + e.k);
const rVar = (e, side) => (e.vars.find(v => v[0] === dOpt(side)[rKey(RULES[teamOf(side ? D().ds : D().as)], e)]) || [])[2];
const rFx = (e, side) => (e.vars ? rVar(e, side) : typeof e.fx === 'function' ? e.fx(rCtx(side)) : e.fx) || {};
/* all effects of the kind k: [[name of the rule, value]]; in the free mode the selected ones */
const rAll = (side, k) => (FRM ? fmL(side, k).map(e => [e.n, e.p[k]]) : rList(side).map(e => [e.n, rFx(e, side)[k]]).filter(x => x[1] != null && x[1] !== 0));
const rVal = (side, k) => (rAll(side, k)[0] || [0, 0])[1];
const rName = (side, k) => (rAll(side, k)[0] || [''])[0];
/* [name, value] of the best source of the weapon rule k. Accurate adds up: rAcc */
function rWr(side, k) {
  const L = k === 'acc' || FRM ? [] : rAll(side, 'wr').filter(x => x[1][k]).map(([n, w]) => [n, w[k]]);
  return L.sort((p, q) => (k === 'leth' ? p[1] - q[1] : q[1] - p[1]))[0] || null;
}
const rAcc = side => (FRM ? [] : rAll(side, 'wr').filter(x => x[1].acc).map(([n, w]) => [n, w.acc]));
/* the lines of the dice helper */
function rNotes(side, o, w) {
  const L = [];
  if (FRM) return L;
  rList(side).forEach(e => {
    const f = rFx(e, side),
      by = [];
    if (e.t) return L.push([e.n, rTxt(e.t, rCtx(side))]);
    const wr = Object.entries(f.wr || {}).filter(([k, v]) => !w.r[k] || (k === 'leth' && v < w.r[k]));
    if (wr.length) by.push('Weapon has ' + wr.map(([k, v]) => rname(k, v)).join(' and '));
    if (f.atk) by.push(`${f.atk > 0 ? '+' : '−'}${Math.abs(f.atk)} Atk`);
    if (f.dmg) by.push(`Normal Dmg +${f.dmg[0]}, Critical Dmg +${f.dmg[1]}`);
    if (f.noobs && obsNow()) by.push('Target cannot be obscured');
    if (f.duel) by.push('Normal successes can block critical ones');
    if (f.bl2) by.push('Each block cancels two successes');
    if (f.noass) by.push('Enemy operatives cannot assist');
    if (f.drn) by.push(`Normal Dmg of ${f.drn[1]} or more: 1 less on a D6 of ${f.drn[2]}+`);
    if (f.fn1) by.push('The first normal strike inflicts 1 more damage');
    if (f.as1) by.push(`One defence dice is a ${f.as1 > 1 ? 'critical' : 'normal'} success without rolling it`);
    if (f.fc1) by.push('The first critical strike inflicts 1 more damage');
    if (f.fs) by.push(f.fs > 1 ? `The first strike inflicts ${f.fs} more damage` : 'The first strike inflicts 1 more damage, up to 7');
    if (f.first) by.push('It resolves the first attack dice' + (f.once ? ', then none of its other ones' : ''));
    if (f.norr1) by.push('The enemy cannot re-roll attack dice with a result of 1');
    if (f.f2s) by.push(f.f2s > 1 ? `With ${f.f2s === 2 ? 'two' : 'three'} or more fails, one is discarded and another one becomes a normal success` : 'One fail becomes a normal success');
    if (f.fwr) by.push('The weapon of the enemy has ' + Object.entries(f.fwr).map(([k, v]) => rname(k, v)).join(' and '));
    if (f.no3) by.push('Results of 3 are fails for the enemy');
    if (f.n3) by.push(f.n3 === 'any' ? 'One failed save becomes a normal success' : `One defence dice with a ${f.n3 > 1 ? f.n3 : 3} is a normal success`);
    if (f.ddn) by.push(`+${f.ddn} defence dice`);
    if (f.blk1) by.push('One save blocks more: a normal one can block a critical success, a critical one two successes');
    if (f.d2c) by.push('One normal save becomes critical');
    if (f.f2c) by.push('With three or more successes, one fail is discarded and a normal success becomes critical');
    if (f.ign6) by.push(`${f.ign6 > 1 ? f.ign6 + ' D6' : 'A D6'} for each attack dice that inflicts damage: a ${f.igT ? f.igT + '+' : 6} ignores the damage of one`);
    if (f.nosho) by.push('Not affected by Shock');
    if (f.c2n) by.push('The critical successes of the attacker become normal ones');
    if (f.f1n) by.push('With no more than one rolled success, one failed save becomes a normal success');
    if (f.hf1) by.push('The first attack dice that inflicts damage is halved (rounding up, minimum 2)');
    if (f.rip) by.push('A block with a critical success also inflicts Critical Dmg');
    if (f.cnt1) by.push('Each normal success that the enemy resolves inflicts 1 damage on the enemy operative');
    if (f.fan6) by.push('Incapacitated with successes left: a successful D6 allows one more strike');
    if (f.ls1) by.push('One success inflicts 1 less damage on it');
    if (f.f2n) by.push('With a critical save, one failed save becomes a normal success');
    if (f.l1) by.push('One normal success inflicts 1 less damage on it');
    if (f.f6d) by.push('The enemy has re-rolled its results of 6 once');
    if (f.f6) by.push('The enemy has re-rolled its results of 6 once');
    if (f.noblk) by.push('It cannot block');
    if (f.noblkE) by.push('The enemy cannot block');
    if (f.hol && !obsHit()) by.push('The attacker discards one normal success, or a critical one if there is none');
    if (f.noobd && obsHit()) by.push('No success is discarded because of the obscured target');
    if (f.cut1) by.push('Each fail of the enemy inflicts 1 damage on the enemy operative');
    if (f.hdy) by.push('Critical successes of the enemy can inflict Normal Dmg');
    if (f.nosl) by.push('The weapon does not have Seek Light');
    if (f.nohot && w.r.hot) by.push('The weapon does not have Hot');
    if (f.norr) by.push('The enemy cannot re-roll its attack dice');
    if (f.fatk) by.push(`Atk of the enemy weapon ${f.fatk > 0 ? '+' : '−'}${Math.abs(f.fatk)}`);
    if (f.fsl) by.push('With a Conceal order it cannot use Light terrain for cover; its cover save stays');
    if (f.norrd) by.push('The enemy operative cannot re-roll its dice');
    if (f.agn) by.push('After your first dice you resolve another one at once');
    if (by.length) L.push([e.n, by.join(', ')]);
  });
  return L;
}
/* changes of the Hit stat: own ones, and those that the enemy causes */
function rHit(side) {
  if (rVal(side, 'nohit')) return [];
  return rAll(side, 'hit')
    .concat(rAll(1 - side, 'fhit'))
    .map(([n, v]) => [v, n, `Hit ${v < 0 ? 'improved' : 'worsened'} by ${Math.abs(v)}`]);
}
function rAtk(side, w) {
  const f = rVal(side, 'nostat') ? [] : rAll(1 - side, 'fatk').map(x => x[1]);
  if (FRM) return f;
  rList(side).forEach(e => {
    const x = rFx(e, side);
    if (x.atk) f.push(x.max ? Math.max(0, Math.min(x.atk, x.max - (+w.atk || 0))) : x.atk);
  });
  return f;
}
/* changes of the Dmg stats of the weapon against the target tw: they come before everything that inflicts less damage (rDmg) */
/* rules that lower a Dmg stat of the enemy weapon (all others: the weapon "inflicts less damage"); fx nostat ignores them */
const DMGSTAT = ['Souldrain', 'Debilitating Irradiation', 'Balefire'];
const rDmgUp = tw => rAll(1 - tw, 'dmg').map(([n, [a, b]]) => [n, -a, -b]);
/* less damage for the target tw */
function rDmg(p, tw, nd, cd) {
  const L = [];
  rAll(tw, 'less').forEach(([n, [m, a, b]]) => {
    const x = [n, nd >= m ? a : 0, cd >= m ? b || 0 : 0];
    if (x[1] || x[2]) L.push(x);
  });
  if (cd > nd) rAll(tw, 'hdy').forEach(([n]) => L.length || L.push([n, 0, cd - nd]));
  return L;
}
/* boxes for what the tracker cannot see (late: only those of Firefight Ploys that are used after the target was selected) */
function rOptHtml(w, late) {
  const T = RULES[teamOf(w ? D().ds : D().as)],
    c = rCtx(w),
    seen = {};
  const all = rList(w, 1).filter(e => !late || e.fp),
    L = all.filter(e => !e.vars && rAsk(e, c)),
    more = !!(atkNow() && atkNow().more),
    sel = all
      .filter(e => e.vars)
      .map(e => {
        const k = rKey(T, e),
          v = dOpt(w)[k] || '';
        return `<label class="ckl">${esc(e.n)}: <select data-df="opt.${w}.${k}" ${more ? 'disabled' : ''}><option value="">not used</option>${e.vars.filter(x => !x[3] || x[3](c)).map(x => `<option value="${esc(x[0])}" ${x[0] === v ? 'selected' : ''}>${esc(x[1])}</option>`).join('')}</select> ${nib(e.n, c.s)}</label>`;
      })
      .join('');
  if (!L.length && !sel) return '';
  return `<div class="row" style="margin-top:6px">${sel}${mBoxes(
    L.filter(e => {
      const t = e.key || e.n + rAsk(e, c);
      return seen[t] ? false : (seen[t] = 1);
    }).map(e => ({ k: `opt.${w}.${rKey(T, e)}`, v: dOpt(w)[rKey(T, e)], n: e.kn || e.n, t: rAsk(e, c), i: nib(e.kn || e.n, c.s) })),
    c,
  )}</div>`;
}
/* what the list of Strategy Ploys says about a ploy with entries here, '' = there are none */
function rPloy(n, side) {
  const T = (g() && RULES[teamOf(side ? D().ds : D().as)]) || [],
    l = T.filter(e => e.ploy && e.n === n);
  if (!l.length) return '';
  const dn = (plx(side ? D().ds : D().as, n) || {}).dn || '';
  if (rList(side).some(e => l.includes(e))) return dn + ' The tracker does this.';
  return rList(side, 1).some(e => l.includes(e)) ? dn + ' Tick the box below if it applies.' : dn + ' It does not apply to this attack.';
}
/* Firefight Ploys with entries here: how long they last */
const rFp = (s, n) => ((RULES[teamOf(s)] || []).find(e => e.fp && e.n === n) || {}).fp || '';
/* ---------- once per activation, Turning Point, battle ---------- */
/* G.once[s][k] = Turning Point of the use */
const onceTP = (s, k) => (((g() || {}).once || [])[s] || {})[k] || 0;
function onceDo(s, k) {
  const G = g();
  G.once = G.once || [{}, {}];
  G.once[s][k] = G.tp;
}
const usedUp = (e, s, a, o) => (e.per === 'battle' ? !!onceTP(s, e.k) : e.per === 'tp' ? (e.x ? tpN(s, e.k) >= e.x : onceTP(s, e.k) === g().tp) : e.per === 'op' ? !!(o.did || {})[e.k] : e.per === 'act' ? !!(a && (a.did || {})[e.k]) : false);
function useUp(e, s, a, o) {
  if (e.x) tpAdd(s, e.k);
  else if (e.per === 'battle' || e.per === 'tp') onceDo(s, e.k);
  if (e.per === 'op') o.did = Object.assign({}, o.did, { [e.k]: 1 });
  if (e.per === 'act') a.did = Object.assign({}, a.did, { [e.k]: 1 });
}
/* rules that can be used several times per Turning Point: uses so far. G.tpu[s][k] = [Turning Point, uses] */
const tpN = (s, k) => {
  const x = (((g() || {}).tpu || [])[s] || {})[k];
  return x && x[0] === g().tp ? x[1] : 0;
};
function tpAdd(s, k) {
  const G = g();
  (G.tpu = G.tpu || [{}, {}])[s] = Object.assign({}, G.tpu[s], { [k]: [G.tp, tpN(s, k) + 1] });
}
/* Save stat of any operative */
const foeSv = (s, o) => +((o.tpx || tplOf(s, o) || {}).sv || 4);
/* the operative of the team in the killzone with this key */
const opTpl = (s, ...k) => alive(s).find(o => isTeamOp(o) && inKz(o) && k.includes(o.tpl)) || null;
/* its operatives in the killzone, and all enemies there */
const ownOps = s => alive(s).filter(o => isTeamOp(o) && inKz(o));
const foeOps = (s, ctrl) => foeSides(s, ctrl).flatMap(f => g().ops[f].filter(inKz));
const opPick = L => L.map(o => [o.id, o.name, `${o.w}/${o.mw} W${mTag(o)}`]);
/* ---------- STRATEGIC GAMBITS ---------- */
const gambL = s => (GAMB[teamOf(s)] || []).filter(e => (!e.op || opTpl(s, ...e.op)) && (!e.tp || e.tp.includes(g().tp)) && (!e.if || e.if(s)));
/* a dice that a rule asks for: G.rq = { k rule, s, v selection, id active operative } */
const rqOn = (k, s) => {
  const G = g(),
    q = G.rq;
  return q && q.k === k && q.s === s && q.tp === G.tp && q.id == (G.act ? G.act.id : null) ? q : null;
};
const rqHtml = (e, s, a, q) =>
  `<div class="box"><h3>${esc(e.n)}${nib(e.n, s)}</h3><div class="d3b"><button class="pri" data-a="f:${a}" data-s="${s}" data-k="${e.k}" data-v="${esc(q.v)}" data-r="r">🎲 Roll ${e.die === 3 ? 'D3' : 'D6'}</button><span class="sm mut">or real dice:</span>${Array.from({ length: e.die }, (_, i) => `<button class="mini" data-a="f:${a}" data-s="${s}" data-k="${e.k}" data-v="${esc(q.v)}" data-r="${i + 1}">${i + 1}</button>`).join('')}</div><div class="row"><button data-a="f:rqx">Cancel</button></div></div>`;
/* true = the dice has to be rolled first; otherwise its result, 0 = the rule needs none */
function rqDie(e, s, t) {
  const G = g(),
    r = t.dataset.r;
  if (!e.die) return 0;
  if (!r) {
    push();
    G.rq = { k: e.k, s, v: t.dataset.v, tp: G.tp, id: G.act ? G.act.id : null };
    return true;
  }
  return r === 'r' ? (e.die === 3 ? d3() : d6()) : +r;
}
/* a button to choose from, with the i of the rule it stands for (q = info key) */
const pwI = (q, n, h) => (q ? `<span class="pw">${h}${ib(q, n + ' explain')}</span>` : h);
function rGambit(s) {
  return gambL(s)
    .map(e => {
      const now = gmUsed(s, e.k),
        gone = !now && e.per === 'battle' && onceTP(s, e.k);
      if (gone) return '';
      if (!now && rqOn(e.k, s)) return rqHtml(e, s, 'gmb', rqOn(e.k, s));
      const P = !now && e.pick ? e.pick(s) : null,
        b = (v, n, i, q) => pwI(q, n, `<button${i && i.length > 30 ? ' class="wide"' : ''} data-a="f:gmb" data-s="${s}" data-k="${e.k}" data-v="${esc(v)}">${esc(n)}${i ? `<i>${esc(i)}</i>` : ''}</button>`);
      return `<div class="box"><h3>${esc(e.n)}${nib(e.n, s)}</h3>${now ? `<p class="sm">${esc(e.did ? rTxt(e.did, s) : 'Used in this Turning Point.')}</p>` : `<p class="sm">${esc((e.per === 'battle' ? 'Once per battle: ' : '') + rTxt(e.t, s))}</p>${P ? `<div class="acts">${P.map(x => b(...x)).join('') || '<span class="hint">Nobody to choose from.</span>'}</div>` : `<div class="row">${b('', e.lab)}</div>`}`}</div>`;
    })
    .join('');
}
/* ---------- buttons and reminders in an activation ---------- */
const btnOk = (e, s, a, o) => (e.foe || !e.op || (e.op.includes(o.tpl) && o.chas !== e.n)) && !usedUp(e, s, a, o) && (!e.if || e.if(a, o, s));
function btnHtml(e, s, a, o) {
  if (rqOn(e.k, s)) return rqHtml(e, s, 'abt', rqOn(e.k, s));
  const P = e.pick ? e.pick(a, o, s) : null,
    b = (v, n, i, q) => pwI(q, n, `<button data-a="f:abt" data-s="${s}" data-k="${e.k}" data-v="${esc(v)}">${esc(n)}${i ? `<i>${esc(i)}</i>` : ''}</button>`);
  if (P && !P.length) return '';
  const on = e.tog && (e.tog.on ? e.tog.on(a, o, s) : a[e.k]);
  if (e.tog) return `<div class="row nwr" style="margin:8px 0"><button data-a="f:abt" data-s="${s}" data-k="${e.k}" class="${on ? 'on' : ''}" aria-pressed="${!!on}">${on ? '✓ ' : ''}${esc(rTxt(e.lab, a, o, s))}</button>${nib(e.n, s)}</div>`;
  return P
    ? `<div class="box"><h3>${esc(e.n)}${nib(e.n, s)}</h3>${e.t ? `<p class="sm">${esc(rTxt(e.t, a, o, s))}</p>` : ''}<div class="acts">${P.map(x => b(...x)).join('')}</div></div>`
    : `<div class="row nwr" style="margin:8px 0">${b('', rTxt(e.lab, a, o, s) || e.n)}${nib(e.n, s)}</div>`;
}
function rActive(a, o) {
  const s = a.s,
    t = teamOf(s);
  if (!isTeamOp(o)) return '';
  const grp = !a.ca && !a.int && !a.noGrp && !a.dir && grpA(s, o) ? `<p class="hint"><b>Group Activation:</b> ${a.grp ? 'the second one in succession, then it is the opponent\'s turn.' : `afterwards another ready ${esc(grpName(s, grpK(s, o)))} is activated.`}</p>` : '';
  const n = (HINT[t] || []).filter(e => !e.foe && (!e.op || e.op.includes(o.tpl)) && (!e.if || e.if(a, o, s))).map(e => `<b>${esc(e.n)}:</b> ${esc(rTxt(e.t, a, o, s))}`);
  return (ABTN[t] || []).filter(e => !e.foe && btnOk(e, s, a, o)).map(e => btnHtml(e, s, a, o)).join('') + grp + (n.length ? `<ul class="sm rl hnt">${n.map(x => `<li>${x}</li>`).join('')}</ul>` : '');
}
/* rows of the question after a move (trapHtml, rules/harm): entries with trap: 1 */
const trapBtns = (a, o) =>
  foeSides(a.s, a.ctrl)
    .filter(s => s < 2)
    .flatMap(s => (ABTN[teamOf(s)] || []).filter(e => e.trap && btnOk(e, s, a, o)).map(e => btnHtml(e, s, a, o)))
    .join('');
const rFoe = (a, o) =>
  foeSides(a.s, a.ctrl)
    .filter(s => s < 2)
    .map(s => {
      const P = x => (momOf(s, x.n) || {}).at === 'foe' && !spent(s, x) && !ployWhen(s, x),
        n = a.int || gbNpo(s) ? [] : (HINT[teamOf(s)] || []).filter(e => e.foe && (!e.if || e.if(a, o, s)));
      return (
        (n.length ? `<ul class="sm rl hnt">${n.map(e => `<li><b>${esc(e.n)}:</b> ${esc(rTxt(e.t, a, o, s))}</li>`).join('')}</ul>` : '') +
        (ABTN[teamOf(s)] || []).filter(e => e.foe && !e.trap && btnOk(e, s, a, o)).map(e => btnHtml(e, s, a, o)).join('') +
        (!gbNpo(s) && S.cfg.p[s].ploys.some(x => x.t === 'F' && P(x)) ? `<div class="box" style="border-color:${col(s)}"><h3 style="color:${col(s)}">${esc(pname(s))}: Firefight Ploy possible now</h3>${ployBtns(s, 'F', P)}</div>` : '')
      );
    })
    .join('');
function rClick(k, t) {
  const G = g(),
    s = +t.dataset.s,
    v = t.dataset.v,
    a = G.act;
  if (k === 'rqx') {
    push();
    G.rq = null;
    return true;
  }
  /* a second activation in succession that is not required */
  if (k === 'frcno') {
    if (!dkForce(s) || !G.force.opt || a) return false;
    push();
    G.force = null;
    G.turn = 1 - s;
    log(`${pname(s)}: no second activation in succession`);
    return true;
  }
  if (k === 'gmb') {
    const e = G.step === 'gambit' && gambL(s).find(x => x.k === t.dataset.k);
    if (!e || gmUsed(s, e.k) || (e.per === 'battle' && onceTP(s, e.k))) return false;
    const r = rqDie(e, s, t);
    if (r === true) return true;
    push();
    G.rq = null;
    log(`${pname(s)}: ${e.n}`);
    if (e.per === 'battle') onceDo(s, e.k);
    const w = e.do && e.do(s, v, r);
    if (typeof w === 'string') log(w);
    gmUse(s, e.k);
    return true;
  }
  if (k !== 'abt' || !a) return false;
  const o = actOp(),
    e = (ABTN[teamOf(s)] || []).find(x => x.k === t.dataset.k);
  if (!e || !btnOk(e, s, a, o)) return false;
  if (e.tog) {
    push();
    if (e.tog.set) e.tog.set(a, o, s, !e.tog.on(a, o, s));
    else a[e.k] = a[e.k] ? 0 : 1;
    return true;
  }
  const r = rqDie(e, s, t);
  if (r === true) return true;
  push();
  G.rq = null;
  useUp(e, s, a, o);
  const m = e.do(a, o, v, s, r);
  log(`${o.name}: ${e.n}${m ? ', ' + m : ''}`);
  if (m && g().act) g().act.uaM = `${e.n}: ${m}`;
  return true;
}
/* ---------- small things that several teams do ---------- */
/* it regains up to n lost wounds: how many it was */
function heal(o, n) {
  const w0 = o.w;
  o.w = Math.min(o.mw, o.w + n);
  return o.w - w0;
}
/* +1 APL until the end of its next activation */
function aplUp(o, n) {
  o.incv = 1;
  o.incvN = n;
  if (g().act && actOp() === o) o.incvA = 1;
}
/* a free action of the active operative that does not count as its own of this kind */
const freeAct = (a, k, n) => {
  actAdd(k, 0, n);
  a.acts[a.acts.length - 1][3] = 1;
};
/* Omni-scramblers: o.scr = number of activations its side still has to complete before it can be activated; the last ready operative always can */
const scrWhy = (s, o) => (o.scr > 0 && o.st === 'R' && g().ops[s].some(x => x !== o && !x.inc && !x.esc && x.st === 'R' && !(x.scr > 0)) ? `${o.scrN || 'Omni-scrambler'}: after ${o.scr} more activation${o.scr > 1 ? 's' : ''}` : '');
const scrSet = (o, n, by) => {
  o.scr = n;
  o.scrN = by || '';
  return `${by || 'Omni-scrambler'}: ${o.name} cannot be activated until ${n} other operative${n === 1 ? ' has' : 's have'} been activated.`;
};
/* a question of the Ready step with a dice (hook rd): { k, n, info, die, t, say(r), do(r), no = text of the button for not using it } */
const rdDie = (s, e) => ({
  k: e.k + s,
  s,
  n: e.n,
  info: e.info,
  h: B => `<h4 class="ask">${askBy(s)}: ${esc(e.n)}</h4><p class="sm">${esc(e.t)}</p><div class="acts">${B('r', `🎲 Roll ${e.die === 3 ? 'D3' : 'D6'}`)}${Array.from({ length: e.die }, (_, i) => B(i + 1, String(i + 1))).join('')}</div>${e.no ? `<div class="row">${B('no', e.no)}</div>` : ''}`,
  val: v => (v === 'no' ? 'not used' : e.say(v)),
  do: v => {
    if (v === 'no') return v;
    const r = v === 'r' ? (e.die === 3 ? d3() : d6()) : +v;
    e.do(r);
    log(`${pname(s)}: ${e.n}, ${e.say(r)}`);
    return r;
  },
});
/* more than four options of equipment: eqMore of a datacard */
const eqMaxN = i => 4 + sum((S.cfg.p[i].roster || []).map(r => (((TD[S.cfg.p[i].team] || { ops: [] }).ops.find(o => o.k === r.tpl) || {}).eqMore || 0))) + (hook1('eqMore', i) || 0);
/* tokens for something the whole kill team has: shown on its first operative; eqTok = equipment that is used up for this Turning Point */
const teamTok = (s, o) => alive(s).find(isTeamOp) === o;
const eqTok = (k, n, sym, col) => ({ k, n, t: 'Used in this Turning Point.', sym, col, on: 'own', used: 1, c: 'E', get: (s, o) => onceUsed(s, n) && teamTok(s, o) });
/* the APL stat of any operative now */
const aplOf = (s, o) => (o.nem ? o.nem.ctl : frApl(g().act && g().act.id == o.id ? g().act : { s, acts: [] }, o));
/* the player gives up the activation that would come now */
function passTurn(s) {
  log(`${pname(s)} skips the activation`);
  g().turn = 1 - s;
}
/* a fight is over (hook fired): the operatives of teams in the game that have incapacitated somebody in it: [player, operative, side of the other one, the other one] */
function fgtKills(a, d, t) {
  const raw = (s, id) => (g().ops[s] || []).find(o => o.id == id),
    A = a && [a.s, raw(a.s, a.id)],
    B = [d.ds, raw(d.ds, d.dop)];
  return a && t.k === 'fgt' ? [A.concat(B), B.concat(A)].filter(([s, o, , x]) => s < 2 && !gbNpo(s) && o && isTeamOp(o) && x && x.inc) : [];
}
/* button of an enemy rule that can stop a Fall Back action with any result of 4+: two D6, or one if the operative that wants to leave has a higher Wounds stat.
   L(s) = the operatives that can use it, ok(a, s) = it worked */
const fbStop = (k, n, L, ok, x) =>
  Object.assign(
    {
      k,
      n,
      foe: 1,
      per: 'act',
      t: (a, o) => `${o.name} performs Fall Back within control range of ${rTxt((x || {}).who) || 'one of your operatives'}, and no other enemy operative is there:`,
      pick: (a, o, s) =>
        [
          o.mw <= Math.max(...L(s).map(y => y.mw)) && ['2', '🎲 Roll 2D6', 'its Wounds stat is not higher'],
          o.mw > Math.min(...L(s).map(y => y.mw)) && ['1', '🎲 Roll 1D6', 'its Wounds stat is higher'],
          ['y', 'Real dice: any 4+'],
          ['n', 'Real dice: no 4+'],
        ].filter(Boolean),
      do: (a, o, v, s) => {
        const r = /\d/.test(v) ? Array.from({ length: +v }, () => d6()) : null,
          y = r ? r.some(z => z > 3) : v === 'y';
        if (y) ok(a, s);
        return `${r ? 'D6 = ' + r.join(', ') + ', ' : ''}${y ? 'it cannot perform Fall Back in this activation, no AP spent' : 'no effect'}`;
      },
    },
    { if: (a, o, s) => L(s).length > 0 && a.cr !== 0 && !didAct(a, 'fb') && !a.int && x.if(a, s) },
  );
/* Boons of Damnation for a shot: [name, damage that is ignored] while its target is the operative that has used it */
const rBoon = side => {
  const b = (dFx('boon') || [])[side],
    o = dOp(side);
  return b && o && b[2] == o.id ? b : null;
};
/* one dice whose damage is lowered: [name, 'n' a Normal Dmg dice inflicts 1 | 'z' it inflicts nothing | 'c' a critical success inflicts Normal Dmg], for the operative that has used it */
const rCut = side => {
  if (FRM) return rVal(side, 'dust') ? [rName(side, 'dust'), 'n'] : rVal(side, 'flare') ? [rName(side, 'flare'), 'z'] : rVal(side, 'robe') ? [rName(side, 'robe'), 'c'] : null;
  const b = (dFx('cut') || [])[side],
    o = dOp(side);
  return b && o && b[2] == o.id ? b : null;
};
/* a rule lowers one dice of the damage that is resolved now; back = it is taken back */
function cutDo(n, k, back) {
  const i = atkVictimSide(),
    F = (D().res || {}).f,
    f = (D().fx = D().fx || {});
  if (F) return void (back ? delete F.ct : (F.ct = [n, k]));
  f.cut = f.cut || [null, null];
  f.cut[i] = back ? null : [n, k, dOp(i).id];
}
/* the enemy operatives that were incapacitated since this activation began */
const downNow = a => foeSides(a.s, a.ctrl).flatMap(f => g().ops[f].filter(o => o.inc && !(a.inc0 || []).includes(o.id)));
/* faction keyword of an operative: IMPERIUM, CHAOS, ... '' = not known */
function facOf(s, o) {
  if (!o) return '';
  if (o.nem) return o.nem.alg || '';
  if (o.dc || o.card || o.beh) return ((NPOD[o.dc || o.card] || [])[0] || '').toUpperCase();
  const f = TEAMS.find(x => x[1].some(y => y[1] === teamOf(s)));
  return f ? f[0].toUpperCase() : '';
}
/* choices for single operatives in the setup, kept in the roster: r.x = { key: value } and o.x in the game */
const opX = (o, k) => ((o && o.x) || {})[k] || '';
/* rules that are selected in the setup or during a game, each with its text: OPTX[team][name] = [kind, text]; pop-up "opt|team|name" */
const OPTX = {};
const optKey = (t, n) => ((OPTX[t] || {})[n] ? `opt|${t}|${n}` : '');
function optInfo(r) {
  const x = (OPTX[r[1]] || {})[r[2]];
  return x ? { t: r[2], s: esc(x[0]) + ' · ' + esc(TEAM[r[1]] || r[1]), h: `<p>${esc(x[1])}</p>${srcLinks(r[1])}` } : null;
}
/* One of several rules is selected: a fold-out list with an i on every row (ui/pick-list). L = [[value, info button]], at = data of the field (data-fr ...),
   lab = name of the list, inf = its own info button. A tap on the selected one takes it back */
const ruleSel = (L, cur, at, lab, inf) => {
  const k = pkKeyOf(at),
    c = L.find(x => x[0] === cur);
  return `<details class="tl pks" data-k="${k}" ${OPEN.has(k) ? 'open' : ''}><summary><span class="tlh">${lab}${inf || ''}</span><b>${c ? esc(c[0]) + c[1] : '<span class="lomiss">select one</span>'}</b><span class="tlx">${c ? 'Change' : 'Select'}</span></summary><div class="tlg pkl">${L.map(([v, i]) => `<div class="tlw"><button type="button" class="tlr${v === cur ? ' on' : ''}" data-a="frp" ${at} data-v="${esc(v)}" aria-pressed="${v === cur}"><span class="tln">${esc(v)}</span></button>${i}</div>`).join('')}</div></details>`;
};
/* inf(value) = the info button of one rule */
function xSel(i, k, n, L, tpl, info, inf) {
  const R = S.cfg.p[i].roster.map((r, j) => [r, j]).filter(([r]) => !tpl || tpl.includes(r.tpl));
  return R.length
    ? `<h3>${esc(n)}${ib(info, n + ' explain')}</h3>${R.map(([r, j]) => ruleSel((typeof L === 'function' ? L(r) : L).map(x => [x, inf ? inf(x) : nib(x, i)]), opX(r, k), `data-fr="x:${k}" data-i="${i}" data-j="${j}"`, esc(r.name))).join('')}`
    : '';
}
/* ---------- a question with several operatives, one after the other: G.pend {k: 'tm', tq: 'ops', key, max, did [[id, text]]} ---------- */
const opsAsk = (s, key, x) => abPend('tm', s, key, '', Object.assign({ tq: 'ops', key, did: [], max: OPSQ[teamOf(s)][key].max || (OPSQ[teamOf(s)][key].all ? 99 : 0) }, x));
function opsHtml(p, i) {
  const E = OPSQ[teamOf(p.s)][p.key],
    b = (v, t, c) => `<button ${c ? `class="${c}"` : ''} data-a="f:pend" data-i="${i}" data-v="${v}">${t}</button>`,
    h = `<h3 style="color:${col(p.s)}">${esc(pname(p.s))}: ${esc(p.key)}${nib(p.key, p.s)}</h3><p class="sm">${esc(rTxt(E.t, p.s))}</p>${p.did.length ? `<ul class="sm rl">${p.did.map(x => `<li>${esc(x[1])}</li>`).join('')}</ul>` : ''}`;
  if (!p.max) return `${h}<div class="d3b">${b('r', '🎲 Roll D3', 'pri')}<span class="sm mut">or real dice:</span>${[1, 2, 3].map(n => b(n, n, 'mini')).join('')}</div>`;
  const c = p.cur && g().ops.flat().find(x => x.id == p.cur);
  if (c) return `${h}<h4 class="ask">${esc(c.name)}: what does it do?</h4><div class="acts">${E.opts(p.s, c).map(([v, t]) => b(esc(v), esc(t))).join('')}</div>`;
  const L = (E.who === 'foe' ? foeOps(p.s) : E.who === 'any' ? foeOps(p.s).concat(ownOps(p.s)) : ownOps(p.s)).filter(o => !p.did.some(x => x[0] === o.id) && (!E.if || E.if(p.s, o, p)));
  return `${h}<h4 class="ask">Which operatives?${E.all ? '' : ` ${p.max - p.did.length} left`}</h4><div class="acts">${L.map(o => b(esc(o.id), `${esc(o.name)}<i>${ORDN[o.order]}${esc(mTag(o, p.op && opAt(p.s, p.op)))}</i>`)).join('') || '<span class="hint">Nobody to choose from.</span>'}</div><div class="row"><button ${p.did.length ? 'class="pri"' : ''} data-a="f:pendx" data-i="${i}">Done</button></div>`;
}
/* the button was tapped; the question is already taken out of G.pend and comes back while something is left */
function opsDo(p, v) {
  const E = OPSQ[teamOf(p.s)][p.key],
    G = g();
  if (!p.max) {
    p.max = v === 'r' ? d3() : +v;
    log(`${pname(p.s)}: ${p.key}, up to ${p.max}`);
  } else {
    if (E.opts && !p.cur) {
      p.cur = v;
      return void G.pend.unshift(p);
    }
    const o = G.ops.flat().find(x => x.id == (p.cur || v)),
      t = `${o.name}: ${E.do(p.s, o, p, v)}`;
    delete p.cur;
    p.did.push([o.id, t]);
    log(`${p.key}, ${t}`);
  }
  if (p.did.length < p.max) G.pend.unshift(p);
}
/* ---------- tokens that last until the next activation of their operative: act: 1 in the table of tokens ---------- */
const actToks = (s, o) => (isTeamOp(o) ? (TOKT[teamOf(s)] || []).filter(D => D.act) : []);
/* registered like the hooks of a team: the lists apply to every team that brings them */
function rRegister(slug, T) {
  if (T.rules)
    T.rules.forEach(e => {
      if (e.vars) {
        if (!(e.n in (T.FREEFX || {}))) (RFREE[e.n] = RFREE[e.n] || {})[slug] = Object.fromEntries(e.vars.map(v => [v[1], Object.keys(v[2]).length ? [[e.m, e.r, v[2]]] : 0]));
        return;
      }
      if (typeof e.fx === 'function' || !Object.keys(e.fx).length || (e.n in (T.FREEFX || {}))) return;
      const k = e.n,
        p = [e.m, e.r, e.fx];
      if (!RFREE[k]) RFREE[k] = {};
      const F = (RFREE[k][slug] = RFREE[k][slug] || (e.x ? {} : []));
      if (Array.isArray(F)) F.push(p);
      else (F[e.x || 'always'] = F[e.x || 'always'] || []).push(p);
    });
}
/* free mode: what the lists above say about a rule, by its name and team */
const RFREE = {};
/* Medikit of several teams (key mdk): 2D3 lost wounds for one operative that was not saved by Medic! in this Turning Point */
UAX.mdk = {
  to: a => ownOps(a.s).filter(x => x.mdTP !== g().tp && x.w < x.mw && x.tpl !== 'bbpa' && !isDrone(a.s, x)),
  do: (a, o, x) => {
    d3Add(a, { k: 'mdk', id: x.id, n: 2, lab: `Medikit: ${x.name} regains 2D3 wounds` });
    return x.name;
  },
};
UACT.hsmd = [['mdk', 'Medikit']];
UACT.bbmd = [['mdk', 'Medikit']];
UTX.mdk = 'One of your operatives within its control range regains up to 2D3 lost wounds, but not one that was saved by Medic! in this Turning Point. Not within control range of an enemy operative.';
/* weapon rules that a rule of the enemy gives to a weapon (fwr). The conditions of those rules can ask for weapon rules themselves: then without fwr */
let rFwrOn = 0;
const rFwr = (side, k) => {
  if (rFwrOn) return null;
  rFwrOn = 1;
  try {
    return rAll(side, 'fwr').find(x => x[1][k]) || null;
  } finally {
    rFwrOn = 0;
  }
};
/* hooks that ask the lists */
Object.entries({
  rule: (side, o, k) => (rWr(side, k) || [0, 0])[1] || (rFwr(1 - side, k) || [0, {}])[1][k],
  ruleWhy: (side, o, k) => (rWr(side, k) || rFwr(1 - side, k) || [''])[0],
  notes: rNotes,
  options: rOptHtml,
  hit: side => (FRM ? [] : rHit(side)),
  atk: (side, w) => rAtk(side, w),
  dmg: rDmg,
  reroll: (grp, add, side) => {
    if (FRM) return;
    rAll(side, 'rr').forEach(([n, r]) => (grp === 'd') === (D().mode === 'shoot' && side === 1) && add(r[0], n, r[1], rTxt((plx(side ? D().ds : D().as, n) || {}).dn) || 'Rule of the kill team.'));
  },
  cond: c => (D().mode === 'shoot' && !c.obs && !areaOn() && rVal(1, 'obs') ? Object.assign({}, c, { obs: true }) : null),
  noPrc: () => rName(1, 'noprc'),
  dodge: () => rName(1, 'dodge'),
  d3: (a, o, q, r) => {
    if (q.k !== 'mdk') return false;
    const x = opAt(a.s, q.id),
      n = heal(x, r);
    a.uaM = `Medikit: ${x.name} regains ${n} wound${n === 1 ? '' : 's'}`;
    log(a.uaM);
    return true;
  },
  saves: (cs, cc, n, vimp) => {
    const r = rName(1, 'cov');
    if (!r) return null;
    if (vimp) return { cs, cc, l: [r, 'Not cumulative with improved cover saves from Vantage terrain'] };
    if (rVal(1, 'cov') === 2 && D().cond.stl === 'crit' && cs) return { cs: cs - 1, cc: cc + 1, l: [r, '1 cover save retained as a critical success'] };
    return cs + cc < n ? { cs: cs + 1, cc, l: [r, '1 additional cover save'] } : null;
  },
  again: (F, s) => {
    const any = rName(s, 'agn');
    if (any && !(F.dbl || [])[s]) {
      (F.dbl = F.dbl || [0, 0])[s] = 1;
      F.log.push(any + ': it resolves another dice at once.');
      return true;
    }
    const r = rName(s, 'dbl'),
      l = F.log[F.log.length - 1];
    if (!r || (F.dbl || [])[s] || !l || l.s !== s || !(rVal(s, 'dbl') === 'c' ? /^c$/ : /^[cn]$/).test(l.k)) return false;
    (F.dbl = F.dbl || [0, 0])[s] = 1;
    F.must = s;
    F.log.push(r + ': it strikes a second time at once.');
    return true;
  },
  /* the attack begins: rules with a limited number of uses are used now */
  aim: (a, t) => {
    if (t.more) return;
    [0, 1].forEach(side => {
      const c = rCtx(side);
      rList(side).forEach(e => {
        if (!e.per && !e.on) return;
        if (e.per) {
          (t.rn = t.rn || []).push(side + e.k);
          useUp(e, c.s, a, c.o || {});
        }
        if (e.on) e.on(c, e.vars ? dOpt(side)[rKey(RULES[teamOf(c.s)], e)] : 1, t);
        log(`${pname(c.s)}: ${e.n}`);
      });
    });
  },
  pend: (p, i) => (p.tq === 'ops' ? opsHtml(p, i) : ''),
  pendDo: (p, t) => {
    if (p.tq !== 'ops') return false;
    opsDo(p, t.dataset.v);
    return true;
  },
  unact: (a, o) => Object.assign(o, a.unT || {}),
  start: (a, o) => {
    if (!a.ca) {
      const L = actToks(a.s, o);
      if (L.length) a.unT = Object.assign({ tok: Object.assign({}, o.tok) }, ...L.filter(D => D.f).map(D => ({ [D.f]: o[D.f] })));
      L.forEach(D => (D.f ? delete o[D.f] : delete (o.tok || {})[D.k]));
    }
    a.inc0 = g().ops.flat().filter(x => x.inc).map(x => x.id);
    const A = a.ca && !a.int && isTeamOp(o) && astAny(a.s, o) && tdOf(a.s).ast;
    if (A && (typeof A.ca === 'function' ? A.ca(a.s, o) : A.ca)) Object.assign(a, { wr: 1, wrN: A.n, wrB: ['sht', 'fgt'] });
  },
  acted: o => {
    const l = g().ops[sideOf(o)] || [];
    delete o.scr;
    l.forEach(x => x.scr > 0 && --x.scr);
  },
  endtp: () => g().ops.flat().forEach(o => delete o.scr),
  pickWhy: scrWhy,
  gambit: rGambit,
  active: rActive,
  foe: rFoe,
  click: rClick,
  ploy: (s, n, back, a) => {
    const q = (OPSQ[teamOf(s)] || {})[n];
    if (!back && q && !q.own) opsAsk(s, n); // own: the team asks in its hook, with values of its own
    if (!a || !a.atk || rFp(s, n) !== 'atk') return;
    const f = (D().fx = D().fx || {}),
      k = rFpKey(a.s === s ? 0 : 1, n);
    if (back) delete f[k];
    else f[k] = 1;
  },
  actWhy: (a, o, k) => {
    const X = k.startsWith('ua:') && UAX[k.slice(3)];
    return (X && ((X.why && X.why(a, o)) || (X.to && !X.to(a, o).length && 'no suitable operative'))) || '';
  },
  ua: (a, o, k) => {
    const X = UAX[k];
    if (!X || X.to) return false;
    a.uaM = X.do(a, o) || '';
    return true;
  },
  uaT: (a, o, k) => (UAX[k] && UAX[k].to ? UAX[k].to(a, o) : []),
  tg: (a, o, k, x) => (UAX[k] ? UAX[k].do(a, o, x) : ''),
}).forEach(([k, f]) => (TMH[k] = TMH[k] || []).push(f));

/* dice/attack: The guided attack inside an activation: target, attack dice, defence dice, damage (or a fight, one success at a time), one stage after the other */
/* G.act.atk = {k: 'sht' | 'fgt', st: stage, i: index of the action, hand: resolved by hand in the Dice tab, rx / rx1: ploys declined for the attack / for this moment,
   hit: operatives already shot (Blast, Torrent), only: weapon that must be used, hh: Hit stat for Hot, sh: stage last scrolled into view,
   more: a further target, imp: the primary target had the improved cover save of Vantage terrain}
   Stages of a shot: aim, target, atk, def, res, more, hot. Of a fight: aim, target, roll, roll2, fight, strike. swap = new target (Unwavering Devotion).
   The dice themselves are the state D() of the dice helper. */
const atkNow = () => {
  const G = g(),
    t = G && G.act && G.act.atk;
  return t && !t.hand ? t : null;
};
/* dice that may be changed or re-rolled in this stage; the free dice helper always allows all */
const atkOpenGrp = grp => {
  const t = atkNow();
  return !t || { atk: 'a', def: 'd', roll: 'ab' }[t.st] === grp || (t.st === 'roll' && grp !== 'd');
};
/* a further target of Blast: it is not selected as a valid target, so a Conceal order does not protect it, and it is in cover and obscured if the primary target was */
const atkFar = () => {
  const t = atkNow();
  return !!(t && t.k === 'sht' && t.more && rl(D().aw, 'blast'));
};
/* nothing is known about the target yet */
const CONDNEW = { cover: 'none', obs: false, van: 0, near2: false, vimp: 'extra', stl: 'extra', strg: false, ausp: false, smk: '', mq: '', cq: 0 };
/* starts neutral: nothing is left over from the attack before */
function atkStart(k, only) {
  const G = g(),
    a = G.act;
  diceFromAct(k);
  const d = D();
  Object.assign(d.cond, CONDNEW, { assA: 0, assD: 0, injD: false });
  d.fx = {};
  d.tap = 'rr';
  a.atk = { k, st: 'aim', i: a.acts.length - 1, hit: [], only: only || '' };
  if (only) {
    const x = findWp('aw', only);
    if (x) d.aw = wpObj(x);
  }
  const L = atkTargets();
  if (L.length === 1) atkAim(L[0]);
}
const atkField = (df, value) => onDiceField({ dataset: { df }, type: 'x', value });
/* selects an operative as the target, [side, operative] */
function atkAim([s, o]) {
  const d = D();
  if (d.ds !== s) atkField('ds', s);
  d.ds = s;
  atkField('dop', o.id);
}
/* possible targets: enemy operatives in the killzone, also those of a third side; Blast also hits friendly ones, Wreathed from the start */
function atkTargets() {
  const G = g(),
    a = G.act,
    t = a.atk,
    en = foeSides(a.s, a.ctrl),
    sides = t && ((rl(D().aw, 'blast') && (t.st === 'more' || t.more)) || (atkTwinX() === 'Burn' && (t.st === 'more' || t.more)) || areaOn()) ? en.concat([0, 1, 2].filter(s => !en.includes(s))) : en;
  const only = hook1('only', a);
  if (only) return [[only[0], opAt(...only)]].filter(([, o]) => o && !(t && t.hit.includes(o.id)));
  return rvAmbOnly(sides.flatMap(s => (G.ops[s] || []).filter(o => inKz(o) && !(s === a.s && o.id == a.id) && !(t && t.hit.includes(o.id))).map(o => [s, o])));
}
/* numbers of the current dice for the conditions of the ploys */
function atkNum(k) {
  const d = D(),
    R = d.res,
    t = g().act.atk;
  if (!R) return 0;
  if (k === 'threes') return (d.mode === 'fight' ? R.b : R.d).filter(x => !x.auto && x.v === 3).length;
  const A = evalAtk(0, R.a);
  if (d.mode === 'fight') {
    if (t.st !== 'strike') return 0;
    const F = R.f,
      x = F.tok[F.turn][F.pick],
      { dm } = strikeDm(F, F.turn, x);
    if (k === 'normal') return x.k === 'n' && dm > 0 ? 1 : 0;
    if (k === 'any') return dm > 0 ? 1 : 0;
    if (k === 'three') return dm > 2 ? 1 : 0;
    if (k === 'crit') return x.k === 'c' && dm > 0 ? 1 : 0;
    return drOn(drRule(1 - F.turn), dm, x.k === 'c') ? 1 : 0;
  }
  const P = defPlan(A),
    X = resolveShot(A, R.d.slice(0, P.roll), P);
  if (k === 'crit') return X.best.remC;
  if (k === 'dn') return X.k.filter(x => x === 'n').length;
  if (k === 'normal') return X.best.remN > X.ih && X.E.nd ? 1 : 0;
  if (k === 'three') return (X.hitC && X.E.cd > 2) || (X.hitN && X.E.nd > 2) ? 1 : 0;
  if (k === 'any') return X.best.remC + X.best.remN > X.ih + X.sh ? 1 : 0;
  return (X.best.remN && drOn(X.dr, X.E.nd)) || (X.best.remC && drOn(X.dr, X.E.cd, 1)) ? 1 : 0;
}
/* side that suffers the damage right now: player, and 0 = attacker or 1 = defender */
const atkVictimSide = () => {
  const F = (D().res || {}).f;
  return F ? 1 - F.turn : 1;
};
const atkVictim = () => (atkVictimSide() ? D().ds : D().as);
function atkDevotion() {
  const d = D(),
    o = dOp(1),
    r = frOrator(d.ds);
  if (!o) return 'No target selected';
  if (!(o.tpl === 'mira' || (r && r.id == o.id))) return 'Only for the ORATOR or the Miraculist';
  if (d.mode === 'shoot' && (rl(d.aw, 'blast') || rl(d.aw, 'tor'))) return 'Not against Blast or Torrent';
  return atkSwap('Unwavering Devotion').length ? '' : 'No other Sanctifier left';
}
/* ploys with which another operative takes the attack: name -> { t the condition, l(s) = the operatives of this player that can do it }; more of them come from the teams */
const SWAP = {
  'Unwavering Devotion': {
    t: 'Another Sanctifier visible to and within 3" of',
    l: s => {
      const r = frOrator(s);
      return alive(s).filter(o => !o.res && !/^(conf|mira)$/.test(o.tpl) && !(r && r.id == o.id));
    },
  },
};
const atkSwN = () => g().act.atk.sw || 'Unwavering Devotion';
const atkSwap = n => SWAP[n || atkSwN()].l(D().ds).filter(o => o.id != D().dop);
/* reason why the attack can't begin yet */
function atkWhy() {
  const d = D();
  if (!atkTargets().some(([s, o]) => s === d.ds && o.id == d.dop)) return d.mode === 'fight' ? 'Select the enemy operative.' : 'Select the target.';
  const x = !g().act.atk.more && findWp('aw', d.aw.n), // further targets belong to the same use of the weapon
    w = x && wpNo(g().act, d.as, dOp(0), x);
  if (w) return d.aw.n + ': ' + w + '.';
  if (hook1('aimWhy')) return hook1('aimWhy');
  if (d.mode === 'shoot' && !g().act.atk.swap && !atkFar() && !areaOn() && cvDue()) return 'Is the target in cover?';
  if (d.mode === 'shoot' && !g().act.atk.swap && !atkFar()) {
    const P = defPlan({ crit: false });
    if (!P.valid) return 'Not a valid target: ' + P.why + '.';
  }
  return '';
}
/* moves on by itself where nothing has to be decided */
function atkFlow() {
  const G = g(),
    a = G && G.act,
    t = atkNow();
  if (!t) return;
  for (let n = 0; n < 6; n++) {
    if (rxList().length) break;
    if (t.st === 'target') {
      atkRoll();
      continue;
    }
    if (t.st === 'roll2') {
      onDiceClick('d-fstart', { dataset: {}, quiet: 1 });
      t.st = 'fight';
      t.rx1 = {};
      continue;
    }
    if (t.st === 'strike') {
      const sd = D().res.f.turn;
      onDiceClick('d-strike', { dataset: {}, quiet: 1 });
      tmRun('struck', D().res.f, sd);
      t.st = 'fight';
      t.rx1 = {};
      continue;
    }
    if (t.st === 'more' && !atkTargets().length) {
      atkHot();
      continue;
    }
    break;
  }
  if (a.atk && t.st !== t.sh) {
    t.sh = t.st;
    if (D().res) delete D().res.rs;
    atkShow();
  }
}
/* the attack dice of a shot, or the dice of both sides in a fight */
function atkRoll() {
  const d = D(),
    t = g().act.atk;
  diceRoll();
  if (d.mode === 'shoot') d.res.d = [];
  t.st = d.mode === 'shoot' ? 'atk' : 'roll';
}
function atkDefRoll() {
  const d = D(),
    P = defPlan(evalAtk(0, d.res.a));
  d.res.d = Array.from({ length: P.roll }, () => ({ v: d6(), fresh: 1 }));
  defSix();
}
/* Twin Torrent, Salvo: one more target of the player's choice, no secondary targets (a Salvo with Blast goes on like Blast). Spray, Burn: any number of targets */
const TWINRE = /^(Twin Torrent|Salvo|Spray|Burn)$/;
const atkTwinX = () => (rl(D().aw, 'blast') ? '' : (D().aw.x || []).find(x => TWINRE.test(x)) || '');
const atkTwin = () => !!atkTwinX();
const atkTwinN = () => (/^(Spray|Burn)$/.test(atkTwinX()) ? 99 : 2);
/* damage was applied: next target, Hot, or the end of the action. Also called from the free dice helper */
function atkApplied(dead) {
  const a = g() && g().act,
    t = a && a.atk;
  if (!t) return;
  if (t.hand) return atkEnd();
  const d = D();
  if (t.k === 'fgt') {
    if (dead) a.cr = null;
    return atkEnd();
  }
  if (atkTwin() ? t.hit.length < atkTwinN() : detoOn() || skyOn() || rl(d.aw, 'blast') || (rl(d.aw, 'tor') && !torZero(d.aw))) t.st = 'more';
  else atkHot();
}
/* Hot applies to the weapon that was used */
const hotOn = () => !!rl(D().aw, 'hot') && !rVal(0, 'nohot');
function atkHot() {
  const t = g().act.atk;
  if (hotOn()) t.st = 'hot';
  else atkEnd();
}
function atkEnd() {
  const a = g().act,
    d = D(),
    t = a && a.atk;
  /* the weapon was used: Distend Dorsal Sac is over, the Mine marker is gone */
  if (t && t.k === 'sht' && (t.hit.length || t.hand || t.done)) {
    if (rvVenom(d.aw)) delete actOp().dds;
    detoEnd(a.s);
  }
  if (a) a.atk = null;
  if (t) tmRun('fired', a, d, t);
  d.res = null;
  d.fx = {};
  d.dop = '';
}
/* the page stays where it is; only when nothing of the next stage is on the screen it moves there */
function atkShow() {
  setTimeout(() => {
    const e = $('atk'),
      r = e && e.getBoundingClientRect();
    if (r && (r.bottom < 120 || r.top > innerHeight - 60)) e.scrollIntoView({ behavior: 'smooth', block: r.bottom < 120 ? 'start' : 'nearest' });
  }, 60);
}
function onAtkClick(k, t, a) {
  const d = D(),
    A = a.atk,
    dv = t.dataset;
  switch (k) {
    case 'hand':
      push();
      A.hand = 1;
      S.tab = 'dice';
      setTimeout(() => showTool(true, 0), 0);
      return true;
    case 'cv':
      Object.assign(d.cond, { cover: dv.v, cq: 1 });
      if (dv.v !== 'none') d.cond.near2 = false;
      return true;
    case 'done':
      push();
      useAtk(); // resolved with real dice
      auspShot();
      A.done = 1;
      if (a.amb) a.amb.ok = 1;
      atkEnd();
      return true;
    case 'cancel':
      push();
      auspClear();
      actDrop(A.i);
      delete a.uaM;
      atkEnd();
      return true;
    case 'tg': {
      push();
      const s = +dv.s,
        o = g().ops[s].find(x => x.id == dv.id),
        keep = JSON.stringify(d.cond);
      if (!o) return false;
      if (A.st === 'more') {
        A.st = 'aim';
        A.more = 1;
        if (rl(d.aw, 'blast')) d.cond.strg = false; // Condensed Stronghold depends on where each target stands; everything else as for the primary target
        else Object.assign(d.cond, CONDNEW);
        A.rx = A.rx1 = null;
      }
      atkAim([s, o]);
      if (A.st === 'swap') {
        const c = JSON.parse(keep);
        Object.assign(d.cond, { cover: c.cover, obs: c.obs, smk: c.smk, van: c.van, near2: c.near2 });
        A.swap = 1;
        A.st = 'target';
        log(o.name + ' takes the attack instead');
      }
      return true;
    }
    case 'next':
      if (rxList().length || (A.st === 'aim' && atkWhy())) return false;
      push();
      if (d.res) delete d.res.rs;
      A.rx1 = {};
      if (A.st === 'aim') {
        tmRun('aim', a, A);
        A.st = 'target';
        A.hh = effHit(0).h;
        if (!A.more) A.imp = d.mode === 'shoot' && defPlan({ crit: false }).vimp ? 1 : 0;
      } else if (A.st === 'atk') {
        const E = evalAtk(0, d.res.a);
        if (E.C + E.N) atkDefRoll();
        A.st = E.C + E.N && d.res.d.length ? 'def' : 'res';
      } else if (A.st === 'def') A.st = 'res';
      else if (A.st === 'res') {
        A.hit.push(d.dop);
        onDiceClick('d-apply', { dataset: {}, quiet: 1 });
      } else if (A.st === 'roll') A.st = 'roll2';
      else if (A.st === 'more') atkHot();
      return true;
    case 'hot': {
      push();
      const r = +dv.v || d6(),
        o = dOp(0);
      if (r < A.hh) hurt(o, r * 2, 'Hot (D6 = ' + r + ')');
      else log(o.name + ': Hot, D6 = ' + r + ', no damage');
      a.uaM = 'Hot: D6 = ' + r + (r < A.hh ? ', ' + r * 2 + ' damage' : ', no damage');
      atkEnd();
      return true;
    }
  }
  return false;
}
/* ---------- display ---------- */
const ATKST = { aim: 0, target: 0, swap: 0, atk: 1, def: 2, res: 3, more: 3, hot: 3, roll: 1, roll2: 1, fight: 2, strike: 2 };
function atkHtml(a, o) {
  const t = a.atk,
    d = D(),
    fight = t.k === 'fgt';
  if (t.hand)
    return `<div class="box" id="atk"><h3>${fight ? 'Fight' : 'Shoot'}: resolved by hand</h3><p class="sm">Use the Dice tab, or real dice and the wounds on the cards.</p><div class="row"><button class="pri" data-a="at-done">Attack finished</button><button data-tab="dice">Go to the Dice tab</button></div>${opImpHand()}</div>`;
  syncDice();
  if (t.st === 'aim' && !atkFar()) mFill();
  const L = fight ? ['Target', 'Roll', 'Resolve'] : ['Target', 'Attack', 'Defence', 'Damage'],
    x = dOp(1);
  let h = `<div class="box atk" id="atk"><div class="row" style="justify-content:space-between"><h3>${fight ? 'Fight' : 'Shoot'}</h3>${t.st === 'aim' && !t.more ? '<button class="mini" data-a="at-cancel">Cancel action</button>' : ''}</div><ol class="stg">${L.map((n, i) => `<li class="${i < ATKST[t.st] ? 'was' : i === ATKST[t.st] ? 'on' : ''}">${n}</li>`).join('')}</ol>`;
  if (t.st !== 'aim' && t.st !== 'more' && x) h += `<p class="sm"><b style="color:${col(d.as)}">${esc(o.name)}</b>, ${esc(d.aw.n || 'own weapon')}, against <b style="color:${col(d.ds)}">${esc(x.name)}</b>${fight && d.dw.n ? ', ' + esc(d.dw.n) : ''}</p>`;
  h += atkFxHtml() + (/^(aim|swap|more|hot)$/.test(t.st) ? '' : afBox()) + atkStage(t, d, fight) + fpFree(a);
  return h + (/^(aim|atk|def|res|roll)$/.test(t.st) ? '<p class="hint atkh">Something special that is not covered here? <button class="mini" data-a="at-hand">Resolve by hand</button></p>' : '') + '</div>';
}
/* Firefight Ploys of single teams used in this attack: key in D().fx -> name. over, ven: the value is the D3 that was rolled, or entered from real dice */
const FXP = { oce: 'Ocelli', over: 'Neutron Overload', ven: 'Vicious Venom' };
const overN = s => (isT(s, 'phobos-strike-team') ? 'Critical Shot' : FXP.over);
const fxD3 = (k, v) => `<span class="mut">Real dice:</span> ${[1, 2, 3].map(n => `<button class="mini${n === v ? ' on' : ''}" data-a="f:fxd" data-k="${k}" data-v="${n}">${n}</button>`).join('')}`;
/* ploys used in this attack: [[name, side, text]] */
function atkFxL() {
  const f = D().fx || {},
    L = [];
  const add = (n, s, t) => L.push([n, s, t || esc((plx(s, n) || {}).dn || '')]);
  if (f.trans) add('Transhuman Physiology', D().ds);
  if (f.curse) add('Curse of Rot', D().as);
  if (f.sev) add('Unbridled Aggression', D().as);
  if (f.sho) add('Shock Assault', D().as);
  if (f.subh) add('Subterranean Horror', D().ds);
  Object.keys(f).forEach(k => /^p:/.test(k) && add(k.slice(4), k[2] === '1' ? D().ds : D().as));
  Object.entries(f).forEach(([k, v]) => FXP[k] && add(k === 'over' ? overN(D().as) : FXP[k], k === 'oce' || k === 'over' || k === 'ven' ? D().as : D().ds, v > 0 && k !== 'oce' ? `D3 = ${v}, +${v} damage. ${fxD3(k, v)}` : ''));
  (f.ros || []).forEach((x, i) => x && add(rosNm(), i ? D().ds : D().as));
  (((g() || {}).act || {}).sick || []).forEach(k => add('Sickening Resilience', k.s));
  return L;
}
/* the same with what they do */
function atkFxHtml() {
  const G = g(),
    L = atkFxL();
  return (L.length ? `<ul class="sm rl">${L.map(([n, s, t]) => `<li><b style="color:${col(s)}">${esc(n)}</b> ${t}</li>`).join('')}</ul>` : '') + (['aim', 'end'].includes(G.act.atk.st) ? '' : rOptHtml(0, 1) + rOptHtml(1, 1));
}
/* the button to the next stage; open questions about ploys come first */
const atkBtn = (lab, why) => rxHtml() || `<div class="row" style="margin-top:10px"><button class="pri big" data-a="at-next" ${why ? 'disabled' : ''}>${lab}</button></div>${why ? `<p class="hint">${esc(why)}</p>` : ''}`;
const atkTgHtml = l =>
  `<div class="acts wide">${l.map(([s, o]) => `<button data-a="at-tg" data-s="${s}" data-id="${esc(o.id)}" class="${o.id == D().dop && s === D().ds ? 'sel' : ''}" aria-pressed="${o.id == D().dop}"><span ${l.some(x => x[0] !== s) ? `style="color:${col(s)}"` : ''}>${ordSym(o.order)} ${esc(o.name)}</span><i>${o.w}/${o.mw} W${esc(mTag(o, D().ds === s && g().act.atk.st === 'swap' ? dOp(1) : 0))}</i></button>`).join('')}</div>`;
function atkStage(t, d, fight) {
  const x = dOp(1),
    nm = x ? esc(x.name) : '';
  if (t.st === 'aim') {
    const L = atkTargets(),
      why = atkWhy();
    let h = `<h4 class="ask">${t.more ? 'Next target' : fight ? 'Which enemy operative within control range?' : detoOn() ? 'Who is within 2" of the marker, friend or foe?' : skyOn() ? 'Who is in the torch zone, friend or foe? The furthest one first.' : wrthOn() ? `Who is visible and within ${esc(rl(d.aw, 'blast'))}, friend or foe?` : 'Which target?'}</h4>${t.more ? `<p class="sm"><b>${nm}</b></p>` : L.length ? atkTgHtml(L) : '<p class="hint">No enemy operative is left. Resolve this action by hand or cancel it.</p>'}`;
    if (!t.more) h += `<h4 class="ask">Weapon</h4>${wpPick(0)}${weapFold('aw', 0)}`;
    h += activeRules('aw') + xRules(d.aw);
    if (skyOn() && !t.more) h += '<div class="row"><button data-a="f:skn">Nobody is in the torch zone</button></div>';
    if (!x) return h + atkBtn(fight ? 'Roll the dice' : 'Roll attack dice', why);
    h += fight ? optHtml(0) : frOptHtml(0);
    if (fight) h += `<h4 class="ask">${nm} fights back with</h4>${wpPick(1)}${weapFold('dw', 1)}${activeRules('dw')}${xRules(d.dw)}${optHtml(1)}${assHtml('A', dOp(0).name)}${assHtml('D', x.name)}${strgHtml()}`;
    else h += condHtml() + optHtml(1);
    return h + stratDice(d, !fight) + nDiceHtml() + pvHtml() + afBox() + atkBtn(fight ? 'Roll the dice of both sides' : 'Roll attack dice', why);
  }
  if (t.st === 'swap') return `<h4 class="ask">${esc(atkSwN())}: who takes the attack?</h4><p class="sm">${esc(SWAP[atkSwN()].t)} ${nm}.</p>${atkTgHtml(atkSwap().map(o => [d.ds, o]))}`;
  if (t.st === 'more')
    return `<h4 class="ask">${atkTwin() ? atkTwinX() + (atkTwinN() > 2 ? ': shoot another target?' : ': shoot a second target?') : (detoOn() ? 'Detonate' : skyOn() ? 'Skytorch' : rl(d.aw, 'blast') ? 'Blast' : 'Torrent') + ': another operative hit?'}</h4><p class="sm">${esc(atkTwin() ? xrTxt(atkTwinX()) : skyOn() ? xrTxt('Skytorch') : detoOn() ? xrTxt('Detonate') : wrthOn() ? xrTxt('Wreathed') : rl(d.aw, 'blast') ? wrSay('blast', rl(d.aw, 'blast')) : wrSay('tor', rl(d.aw, 'tor')))}</p>${atkTgHtml(atkTargets())}<div class="row" style="margin-top:10px"><button class="pri" data-a="at-next">No other target</button></div>`;
  if (t.st === 'hot')
    return `<h4 class="ask">Hot: roll a D6 for ${esc(dOp(0).name)}</h4><p class="sm">Below ${t.hh}: it suffers twice the result as damage.</p><div class="d3b"><button class="pri" data-a="at-hot">🎲 Roll D6</button><span class="sm mut">or real dice:</span>${[1, 2, 3, 4, 5, 6].map(v => `<button class="mini" data-a="at-hot" data-v="${v}">${v}</button>`).join('')}</div>`;
  if (fight) {
    if (t.st === 'target') return rxHtml();
    const P = fightParts();
    if (t.st === 'roll2') return P.a + P.b + rxHtml();
    if (t.st === 'strike') return P.stat + rxHtml();
    if (t.st === 'roll') return tapBar() + P.a + P.b + (rrRules('a').length && rrRules('b').length ? `<p class="hint">If both players want to re-roll, they alternate, starting with ${esc(pname(g().init || 0))}.</p>` : '') + atkBtn('Dice final: resolve the fight');
    return P.f;
  }
  if (t.st === 'target') return rxHtml();
  const P = shotParts();
  if (t.st === 'atk') {
    const E = evalAtk(0, d.res.a),
      n = E.C + E.N ? defPlan(E).roll : 0;
    return tapBar() + P.a + eqBar('d') + atkBtn(n ? `Attack dice final: ${nm} rolls ${n} defence dice` : 'Attack dice final: show the result');
  }
  if (t.st === 'def') return P.a + tapBar() + P.d + atkBtn('Defence dice final: show the result');
  return P.a + P.d + P.out + atkBtn(P.dmg ? `Apply ${P.dmg} damage to ${nm}` : 'No damage: continue');
}

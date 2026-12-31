/* ui/activation: The fixed steps of an activation (start effects, order, control range, action, end), the moment of each Firefight Ploy, and what happens after every tap */
/* G.act = {s, id, acts: [[key, AP, name, came with a rule, control range before, uses (rules/used-up), weapon (rules/action-limits),
   event of the op, marker picked up (both ui/ops), a rule has inflicted damage after it (rules/harm)]], ca: counteraction,
   ok: order given, cr: enemy within control range (null = not asked yet, 0, 1), atk: attack being resolved (dice/attack.js), endQ: "end with unused AP?" is open,
   int: no activation, but the free action of an incapacitated operative that interrupts one (rules/last-action)} */
/* ---------- costs and limits of the active operative, the same for normal and Nemesis games ---------- */
function actCtx(a, o) {
  const G = g(),
    nm = nem(),
    N = o.nem,
    pl = nm ? !o.dc && !o.beh && !N : !o.beh;
  return {
    pl,
    apl: a.int ? 1 : a.ca ? caAP(a) : nm && a.apl != null ? a.apl : nm && N && N.player ? Math.max(0, 5 - (o.apu || 0)) : frApl(a, o),
    cost: (k, c) => (a.int ? apOf(a, c) : nm && k === 'mis' && G.nm === 'no4' ? a.dem || 1 : pl ? frCost(a, o, k, c) : k === 'sht' && didAct(a, k) && (shot2(a.s, o) || {}).plus ? c + 1 : c),
    twice: k => !a.ca && (((nm || o.card) && a.acts.filter(x => sameAct(x[0], k)).length < nTwice(o, k === 'door' ? 'fgt' : k)) || (pl && frTwice(a, k))),
    extra: k => (k !== 'mis' ? '' : nm ? nMisWhy(a) : jmOn() ? jmWhy(a) : ''),
  };
}
/* unique actions that are possible within control range of an enemy operative; all others are not */
const UACR = ['fla', 'bur', 'lun', 'dds'];
/* control range (1"): the players answer once, moves and fights update the answer */
const CRWHY = 'an enemy operative is within control range';
function crWhy(a, o, k) {
  if (a.cr === 1) {
    if (hook1('crOk', a, o, k) || (k === 'sht' && hook1('shtCr', a, o))) return '';
    if (k === 'sht' && (grdNow(a) || wpsOf(a.s, o).some(isWrth))) return ''; // only with this weapon, see wpWhy; on guard (rules/guard)
    if (k === 'pick' && a.misCr === 2) return ''; // Mutant Appendage
    if (/^(rep|dash|sht|pick|door)$/.test(k) || (k === 'chg' && !ctO(a.s, o, 'Mobile') && !a.sli)) return CRWHY;
  } else if (a.cr === 0 && /^(fb|fgt)$/.test(k)) return 'no enemy operative is within control range';
  return '';
}
const CRAFTER = { rep: 0, dash: 0, fb: 0, 'ua:das': 0, 'ua:sky': 0, chg: 1, free: null };
/* what the answer v (0 = no, 1 = yes) allows, taken from the real limits: order, weapons, AP, rules of the team */
function crCan(a, o, v) {
  const L = actsNow(Object.assign({}, a, { cr: v }), o),
    can = k => L.some(x => x.k === k && !x.w),
    conc = k => L.some(x => x.k === k && /^Conceal/.test(x.w)),
    and = (l, w) => (l.length > 1 ? l.slice(0, -1).join(', ') + ` ${w} ` : '') + l[l.length - 1],
    yes = [(can('rep') || can('dash')) && 'move', can('fgt') && 'fight', can('fb') && 'fall back', can('chg') && 'charge', can('sht') && 'shoot' + (o.order === 'C' ? ' (only Silent weapons)' : '')].filter(Boolean),
    no = v ? [] : [conc('chg') && 'charge', conc('sht') && 'shoot'].filter(Boolean);
  return (yes.length ? `It can ${and(yes, v ? 'or' : 'and')}` : 'It cannot ' + (v ? 'fight or fall back' : 'move, charge or shoot') + ' now') + (yes.length && no.length ? `, but not ${and(no, 'or')} (${ORDN[o.order]} order)` : '') + '.';
}
const crAsk = (a, o) =>
  `<div class="crq"><h4 class="ask">Is an enemy operative within control range (1") of ${esc(o.name)}?</h4><div class="fch2"><button data-a="at-cr" data-v="0"><b>No</b><span>${crCan(a, o, 0)}</span></button><button data-a="at-cr" data-v="1"><b>Yes</b><span>${crCan(a, o, 1)}</span></button></div></div>`;
/* what an operative still has to do before its next action: '' = nothing */
function actOpen(a, o) {
  const G = g();
  if (G.pend && G.pend.length) return 'First answer the question above.';
  if (G.dko) return 'First finish the Guardsman Order.';
  if (a.wait) return 'First choose what happens with the operative in reserve.';
  if (blazeDue(a, o)) return 'First roll the Blaze damage.';
  const tm = tmAsk(a, o);
  if (tm && (tm.pre || !a.atk)) return tm.w;
  if ((!a.ca || a.int) && !a.ok) return 'First choose the order.';
  if (a.atk) return 'First finish the attack.';
  if (a.d3s && a.d3s.length) return 'First roll the dice above.';
  if (a.uaPick) return 'First select the target above.';
  if (a.opp || a.opt) return 'First finish the mission action above.';
  if (a.jq) return 'First select the objective marker above.';
  if (a.tst) return 'First finish the tests above.';
  if (a.adj) return 'First select the new doctrine.';
  if (a.dcl) return 'First select the action that was stopped.';
  return '';
}
const blazeDue = (a, o) => !a.ca && !!(o.tok && o.tok.blaze) && !a.blz;
const actOp = () => {
  const a = g() && g().act;
  return a && g().ops[a.s].find(x => x.id == a.id);
};
/* everything below the card of the active operative; mid = Nemesis texts shown with the actions */
function actBody(a, o, npoTxt, mid) {
  const G = g(),
    X = actCtx(a, o),
    ap = actAP();
  if (G.pend && G.pend.length) return abPendHtml();
  if (G.dko) return dkoHtml();
  let h = '';
  if (blazeDue(a, o)) return `<h4 class="ask">Blaze token: roll the damage first</h4>${d3Html('Blaze damage', 'blaze')}`;
  const tq = tmAsk(a, o);
  if (tq && tq.pre) return a.d3s && a.d3s.length ? d3Act(a) : (a.rpM ? `<p class="sm">${esc(a.rpM)}</p>` : '') + tq.h;
  if (a.blz) h += `<p class="sm"><span class="wtag">Blaze</span> D3 = ${a.blz} damage deducted.</p>`;
  if (!a.ca && o.tok && o.tok.poison && a.bk && a.bk.hurt) h += '<p class="hint"><span class="wtag">Poison</span> 1 damage on activation was deducted automatically.</p>';
  if (X.pl && !a.acts.length) h += frBlazeHtml(a, o);
  if (!a.ca || a.int) {
    h += a.int ? lastHtml(a, o) : npoTxt || '';
    h += orderHtml(a, o);
    if (!a.ok) return h;
  } else h += `<p class="sm">One free action for 1AP${a.wr ? ', and a second, different one (' + (a.wrN || 'Wrath of Vengeance') + ')' : ''}. It moves no more than <b>2"</b> in total.${grdAny() ? ' No Guard action.' : ''}${a.gth ? ' Gorethirst: only Charge, Shoot or Fight.' : ''}</p>${rvOrder(a, o)}`;
  h += `<p class="sm asum"><span>${a.int ? 'Free action' : a.ca ? 'Counteraction' : X.apl === 1 ? 'Action point' : 'Action points'}: <b>${Math.max(0, X.apl - ap)}</b> of ${X.apl} left</span></p><div class="apbar">${Array.from({ length: Math.max(1, X.apl) }, (_, i) => `<span class="${i < ap ? 'u' : ''}"></span>`).join('')}</div>`;
  if (a.atk) return h + atkHtml(a, o);
  h += doneHtml(a);
  if (a.d3s && a.d3s.length) return h + hookS('d3pre', a, o) + d3Act(a);
  if (tq) return h + tq.h;
  if (a.uaPick) return h + uaPickHtml(a, o);
  if (a.opp || a.opt) return h + opActHtml(a, o);
  if (a.jq) return h + jmAsk(o);
  if (a.tst) return h + tstHtml(a);
  if (a.adj) return h + `<div class="box"><h3>Adjust Doctrine</h3><p class="sm">Select the new doctrine. It applies to your whole team at once.</p>${ployChoices(a.s, 'S', 'Combat Doctrine')}</div>`;
  if (a.dcl) return h + stopHtml(a, o);
  if (a.uaM || a.sgvl || a.abM) h += [a.uaM, a.sgvl, a.abM].filter(Boolean).map(x => `<p class="sm"><b>${esc(x)}</b></p>`).join('');
  h += plAsk();
  if (a.endQ) return h + endAsk(a, o, X.apl - ap);
  if (a.int && ap) return h + lastBtn(o, 1);
  if (a.cr == null) h += crAsk(a, o);
  else {
    h += `<p class="sm asum"><span>Enemy within control range (1"): <b>${a.cr ? 'yes' : 'no'}</b></span><button class="mini" data-a="at-cr">Change</button></p>${npoSelf(a, o) ? '' : `<h4 class="ask">${a.acts.length ? 'Next action' : 'First action'} of ${esc(o.name)}</h4>`}`;
    h += (npoSelf(a, o) ? npoHtml(a, o) : actsHtml(a, o)) + mineHtml(a, o) + escHtml(a, o) + (mid || '');
    if (X.pl) h += frActHtml(a, o);
    h += foeActHtml(a, o) + hookS('foe', a, o) + gasHtml(a) + rvAmbush(a, o);
    h += ffPloys(a);
  }
  if (a.cr != null && npoSelf(a, o) && npoNext(a, o)) return h;
  if (a.int) return h + lastBtn(o);
  const none = a.ca && !a.acts.length && !a.pord;
  return h + `<div class="row" style="margin-top:10px"><button ${actCan(a, o) ? '' : 'class="pri"'} data-a="endact">${none ? 'Pass, no counteraction' : a.ca ? 'End counteraction' : 'End activation'}</button></div>`;
}
/* is any action left that costs nothing or can be paid? */
const actCan = (a, o) => (npoSelf(a, o) ? a.cr != null && !!npoNext(a, o) : actsNow(a, o).some(x => !x.w));
const endAsk = (a, o, n) =>
  `<div class="box" style="border-color:var(--tp)"><h4 class="ask">${esc(o.name)} still has ${n}AP. End the activation anyway?</h4><div class="row"><button class="pri" data-a="endact">End activation</button><button data-a="at-endx">Back to the actions</button></div></div>`;
/* target of a unique action or a ploy */
function uaPickHtml(a, o) {
  const G = g(),
    k = a.uaPick,
    L = uaTargets(a, o, k),
    n = k === 'vir' ? 'Virulent Poison' : (uaOf(a.s, o).find(x => x[0] === k) || [0, ''])[1];
  return `<div class="box"><h3>${esc(n)}</h3><p class="sm">${esc(k === 'vir' ? 'One enemy operative within 3" of it, or visible within 7" of it, gains a Poison token.' : UTX[k] || '')}</p><h4 class="ask">Which operative?</h4><div class="acts">${
    L.map(x => `<button data-a="f:tg" data-s="${G.ops.findIndex(l => l.includes(x))}" data-id="${x.id}">${esc(x.name)} <i>${x.w}/${x.mw} W</i></button>`).join('') || '<span class="hint">No suitable operative.</span>'
  }</div><div class="row"><button data-a="at-uax">${k === 'vir' ? 'No operative in range' : 'Cancel this action'}</button></div></div>`;
}
/* ---------- moment of each Firefight Ploy (own short versions of the official conditions) ----------
   at  moment: act = before or after an own action, start = before the first one, ca = when the player would counteract, pick = when the player would activate an operative, inc = own operative incapacitated,
       kill = own operative has incapacitated an enemy operative, after = asked by the hooks of the team with abPend('ploy', ...);
       foe = between two actions of an enemy operative;
       in an attack (dice/attack.js): target, atk, def, res (damage of a shot), roll, roll2 (all dice final), strike (damage of a fight)
   by  a = the attacker uses it, d = the player whose operative is attacked; without by: both
   out in res and strike the side that inflicts the damage uses it, otherwise the one that suffers it
   'act target', 'act atk' ... = before or after an own action, or at this moment of an attack
   keep  1 = noted for the rest of the activation (fpOn(a, name), rules/shared-kits)
   m   s = only when shooting, f = only when fighting;   if(a, o) = reason against it, '' = possible
   A ploy that is not listed (teams entered by hand) can be used at any time in the Ploys tab.
   A reaction of a killzone, such as Guard after an enemy action in close quarters, would be one more moment here. */
const MOM = {};
const momOf = (s, n) => (MOM[(S.cfg.p[s] || {}).team] || {})[n];
/* A ploy for an attack names the faction keyword: the operative it is for must belong to the kill team (no Nemesis, no NPO) */
const momFor = (M, s) => {
  const o = dOp(M.by === 'a' ? 0 : M.by === 'd' ? 1 : M.by === 'e' ? (g().act.s === s ? 0 : 1) : atkVictimSide());
  return !o || isTeamOp(o);
};
const caPloy = (s, x) => (momOf(s, x.n) || {}).at === 'ca';
/* pc in MOM: also instead of a counteraction */
const pickPloys = (s, ca) => {
  const f = x => (momOf(s, x.n) || {}).at === 'pick' && (!ca || !!momOf(s, x.n).pc);
  return !gbNpo(s) && S.cfg.p[s].ploys.some(x => f(x) && !spent(s, x)) ? `<div class="box"><h3>Firefight Ploys</h3>${ployBtns(s, 'F', f)}</div>` : '';
};
/* ploys with the moment 'any': shown to their player during every activation, while an operative is selected and at the end of the Turning Point */
const anyPloys = () =>
  [0, 1]
    .filter(s => !gbNpo(s) && S.cfg.p[s] && S.cfg.p[s].ploys.some(x => (momOf(s, x.n) || {}).at === 'any' && !spent(s, x) && !ployWhen(s, x)))
    .map(s => `<div class="box" style="border-color:${col(s)}"><h3 style="color:${col(s)}">${esc(pname(s))}: Firefight Ploy possible now</h3>${ployBtns(s, 'F', x => (momOf(s, x.n) || {}).at === 'any')}</div>`)
    .join('');
/* reason why a Firefight Ploy does not fit this moment, '' = it does */
function ployWhen(s, x) {
  const G = g(),
    a = G.act,
    M = momOf(s, x.n);
  if (!M) return '';
  const w = (plx(s, x.n) || {}).w || '';
  if (M.at === 'ca') return !a && G.turn === s && !ready(s).length ? '' : 'When you would counteract';
  if (M.at === 'foe') return a && !a.atk && !a.int && (a.ctrl != null ? a.ctrl : a.s) !== s ? (M.if ? M.if(a, actOp()) : '') : w || 'During the activation of an enemy operative';
  if (M.at === 'any') return G.step === 'fire' || G.step === 'endtp' ? (M.if ? M.if(s) : '') : w;
  if (M.at === 'pick') return !a && G.turn === s && !nem() && G.step === 'fire' && (fireMode() === 'pick' || (M.pc && fireMode() === 'ca' && caOK(s).length)) ? (M.if ? M.if(s) : '') : w || 'When it is your turn to activate an operative';
  if (M.at === 'inc' || M.at === 'kill' || M.at === 'after') return (G.pend || []).some(p => p.k === 'ploy' && p.s === s && p.n === x.n) ? '' : w || (M.at === 'inc' ? 'When one of your operatives is incapacitated' : 'When one of your operatives incapacitates an enemy operative');
  if (!a) return w || 'During an activation';
  const o = actOp(),
    own = (a.ctrl != null ? a.ctrl : a.s) === s;
  if (M.at === 'act' || M.at === 'start' || (/^act /.test(M.at) && !(a.atk && !a.atk.hand))) {
    if (!own || !isTeamOp(o)) return 'During the activation of your own operative';
    if (M.ca && (!a.ca || a.int)) return 'When your operative counteracts';
    if (M.at === 'start' && a.acts.length) return 'Only before its first action';
    if (a.atk && !a.atk.hand) return 'Before or after an action';
    return M.if ? M.if(a, o) : '';
  }
  const t = a.atk;
  if (!t || (M.by === 'a' && !own) || (M.by === 'd' && (own || D().ds !== s)) || (M.by === 'e' && !own && (D().ds !== s || t.k !== 'fgt')) || (M.m && M.m !== (t.k === 'fgt' ? 'f' : 's'))) return w || 'During an attack';
  if (!momFor(M, s)) return 'Not for a Nemesis';
  /* resolved by hand in the Dice tab: the stage is not known */
  if (t.hand) return /^roll2$/.test(M.at) && M.if ? M.if(a, o) : '';
  if (!M.at.split(' ').includes(t.st)) return w || 'At another moment of the attack';
  return M.if ? M.if(a, o, s) : '';
}
/* ---------- question "use it or pass?" at the right moment of an attack; one at a time ---------- */
/* abilities that ignore the damage of one attack dice, once per battle: k = their box in the free dice helper (D().opt[side]),
   if = does the operative still have it, num = damage it can ignore (atkNum), f = where a fight notes that it was used */
const ABRX = [
  { k: 'ih', n: side => abIh(side), if: o => !!IHN[o.tpl] && !o.ihU, num: 'normal', f: 'ihs' },
  { k: 'bru', n: side => bruName(side), if: o => !!BRUS[o.tpl] && !tokUsed(o, BRUS[o.tpl][1]) && D().mode === 'fight', num: 'normal', f: 'bru', per: 'Turning Point' },
  { k: 'shd', n: () => 'Shielded', if: o => nemHas(o, 'shielded') && !o.shdU, num: 'any', f: 'shd' },
];
function abRx(t) {
  const F = (D().res || {}).f,
    i = /^(res|strike)$/.test(t.st) ? atkVictimSide() : -1,
    o = i >= 0 && dOp(i),
    s = i >= 0 && atkVictim();
  return o ? ABRX.filter(b => b.if(o) && !dOpt(i)[b.k] && !(F && F[b.f] && F[b.f][i]) && !(t.rx || {})[s + b.n(i)] && !(t.rx1 || {})[s + b.n(i)] && atkNum(b.num)).map(b => ({ s, ab: b.k, n: b.n(i), i, o, per: b.per || IHP[o.tpl] })) : [];
}
function rxList() {
  const G = g(),
    t = G.act && G.act.atk;
  if (!t || t.hand) return [];
  const own = hookL('react', t).filter(q => !(t.rx || {})[q.s + q.n] && !(t.rx1 || {})[q.s + q.n]);
  return own.concat(abRx(t)).concat(rxPloys(G, t));
}
function rxPloys(G, t) {
  return (G.act.s ? [0, 1] : [1, 0])
    .filter(s => S.cfg.p[s] && !gbNpo(s))
    .flatMap(s =>
      S.cfg.p[s].ploys
        .filter(x => x.t === 'F' && momOf(s, x.n) && !momOf(s, x.n).bar && !G.used[s][x.id] && !(t.rx || {})[s + x.n] && !(t.rx1 || {})[s + x.n] && ployOpen(s, x) && rxFits(s, x.n))
        .map(x => ({ s, x })),
    );
}
/* the damage prompts only make sense for the side that suffers it */
const rxFits = (s, n) => momFor(momOf(s, n), s) && (!/res|strike/.test(momOf(s, n).at) || (s === atkVictim()) !== !!momOf(s, n).out);
function rxHtml() {
  const q = rxList()[0];
  if (!q) return '';
  const { s, x } = q,
    G = g(),
    more = G.act.atk.st === 'strike',
    no = n => `<button data-a="at-pass" data-s="${s}" data-n="${esc(n)}">${more ? 'Not now' : 'Pass'}</button>${more ? `<button data-a="at-pass" data-s="${s}" data-n="${esc(n)}" data-v="1">Not in this fight</button>` : ''}`;
  if (q.h) return `<div class="box react" style="--c:${col(s)}">${q.h}<div class="row">${no(q.n)}</div></div>`;
  if (q.ab)
    return `<div class="box react" style="--c:${col(s)}"><h3>${esc(pname(s))}: use ${esc(q.n)}?</h3><p class="sm">${esc(q.o.name)} ignores the damage of ${more ? 'this strike' : q.ab === 'ih' ? 'one Normal Dmg attack dice' : 'one attack dice'}, once per ${q.per || 'battle'}.</p><div class="row"><button class="pri" data-a="at-ab" data-k="${q.ab}" data-i="${q.i}">Use ${esc(q.n)}</button>${no(q.n)}</div></div>`;
  const X = plx(s, x.n) || {};
  return `<div class="box react" style="--c:${col(s)}"><h3>${esc(pname(s))}: use ${esc(x.n)}?${ib('p|' + s + '|' + x.n, x.n + ' reveal')}</h3><p class="sm">${esc(X.k || x.d || '')}</p>${X.w ? `<p class="hint">Only allowed: ${esc(X.w)}</p>` : ''}<div class="row"><button class="pri" data-a="ploy" data-s="${s}" data-id="${esc(x.id)}" ${ployWhy(s, x) ? 'disabled' : ''}>Use for ${ployC(s, x)}CP</button>${wayBtns(s, x)}${no(x.n)}</div><p class="hint">${esc(pname(s))} has ${G.cp[s]}CP.</p></div>`;
}
/* ---------- own ploys between two actions; ploys without a stored moment stay available for both players ---------- */
function ffPloys(a) {
  const own = a.ctrl != null ? a.ctrl : a.s;
  let h = '';
  if (own < 2 && !gbNpo(own)) {
    const f = x => x.id !== 'cr' && momOf(own, x.n) && !spent(own, x) && ployOpen(own, x);
    if (S.cfg.p[own].ploys.some(x => x.t === 'F' && f(x))) h += `<div class="box"><h3>Firefight Ploys possible now</h3>${ployBtns(own, 'F', f)}</div>`;
  }
  return h + fpFree(a);
}
/* ploys the players entered themselves: their moment is not known */
function fpFree(a) {
  const own = a.ctrl != null ? a.ctrl : a.s,
    free = s => x => x.id !== 'cr' && !momOf(s, x.n) && !spent(s, x);
  let h = '';
  [own, 1 - own]
    .filter(s => (s === 0 || s === 1) && !gbNpo(s) && S.cfg.p[s] && S.cfg.p[s].ploys.some(x => x.t === 'F' && x.n && free(s)(x)))
    .forEach(s => (h += `<details class="sm fold" data-k="fp-${s}" ${OPEN.has('fp-' + s) ? 'open' : ''}><summary>Firefight Ploys of ${esc(pname(s))}</summary>${ployBtns(s, 'F', free(s))}</details>`));
  return h;
}
/* what a ploy does as soon as it is used; back = it is taken back */
function ployFx(s, n, back) {
  const G = g(),
    a = G.act,
    d = D(),
    fx = (d.fx = d.fx || {}),
    put = (k, v) => (back ? delete fx[k] : (fx[k] = v)),
    side = a && a.s === s ? 0 : 1;
  if (a && a.atk) {
    if (n === 'Transhuman Physiology') put('trans', 1);
    if (n === 'Curse of Rot') put('curse', 1);
    if (n === 'Unbridled Aggression') put('sev', 1);
    if (n === 'Shock Assault') put('sho', 1);
    if (n === 'Subterranean Horror') put('subh', 1);
    if (n === 'Rosarius') {
      fx.ros = fx.ros || [0, 0];
      fx.ros[side] = back ? 0 : 1;
    }
    if (n === 'Sickening Resilience') {
      a.sick = (a.sick || []).filter(k => k.s !== s);
      if (!back) a.sick.push({ s, id: (dOp(side) || {}).id });
    }
    if (SWAP[n] && !a.atk.hand) {
      a.atk.sw = n;
      a.atk.st = back ? 'target' : 'swap';
    }
  }
  const o = actOp();
  if (o && n === 'Virulent Poison') a.uaPick = back ? null : 'vir';
  if (o && n === 'Adjust Doctrine') a.adj = back ? 0 : 1;
  if (o && n === 'Lacerate Flesh') {
    o.gore = back ? 0 : 1;
    a.lac = back ? 0 : 1;
    if (!back) log(o.name + ': Lacerate Flesh, Gore Tank half');
  }
  if (o && n === 'Slithering Evasion') a.sli = back ? 0 : 1;
  if (o && n === 'Inspirational Leadership') back ? (G.dko = null) : dkIssue(s, o.id, 'ploy');
  if (o && n === 'In Life, Shame') {
    if (back) o.tok = a.vb || {};
    else {
      a.vb = Object.assign({}, o.tok);
      o.tok = Object.assign({}, o.tok, { aim: 1, fix: 1, dig: 1, mov: 1 });
    }
  }
  if (o && n === 'Burrowing Strike' && !back) {
    a.bstr = 1;
    harmAsk('bstr', s, o);
  }
  tmRun('ploy', s, n, back, a, o);
  /* the ploy has started a free action: its question does not come back afterwards */
  if (!back && G.act && G.act.int && G.act.int.pend) G.act.int.pend = G.act.int.pend.filter(q => !(q.k === 'ploy' && q.s === s && q.n === n));
  const p = (G.pend || []).find(q => q.k === 'ploy' && q.s === s && q.n === n);
  if (p && !back && n === 'In Death, Atonement') {
    G.pend.splice(G.pend.indexOf(p), 1);
    return lastStart({ s, n, op: p.op, own: lastOwn(s, opAt(s, p.op)) });
  }
  if (p && !back) harmOf(n) ? Object.assign(p, { k: 'harm', h: harmOf(n), did: [] }) : G.pend.splice(G.pend.indexOf(p), 1);
}
/* ---------- an operative was incapacitated: questions before it is removed ---------- */
function incScan() {
  const G = g(),
    q = [],
    kc = []; // they only count as incapacitated for the opponent (o.kc)
  G.ops.forEach((l, s) =>
    l.forEach(o => {
      if (!o.inc && o.kc && !o.kq) {
        o.kq = 1;
        if (G.iqv) kc.push([s, o]);
      }
      if (!o.inc) {
        if (o.iq) {
          opUninc(o);
          tmRun('uninc', s, o);
        }
        return void delete o.iq;
      }
      if (o.iq) return;
      if (G.iqv && (G.step === 'fire' || G.act) && medAsk(s, o)) return void (o.iq = 1);
      o.iq = 1;
      if (G.iqv) q.push([s, o]);
    }),
  );
  G.iqv = 1; // games saved before this version: nobody is asked about earlier losses
  q.forEach(([s, o]) => lstGone(o));
  if (G.step !== 'fire' && !G.act) return q.concat(kc).forEach(([s, o]) => tmRun('inc', s, o));
  q.forEach(([s, o]) => {
    if (s < 2 && !gbNpo(s)) lastScan(s, o);
    if (o.tok && o.tok.carry) abPend('carry', s, o.id, `${o.name} is incapacitated and carried a marker. ${pname(s)} places the marker within its control range before the operative is removed.`);
    if (nemHas(o, 'violent')) harmAsk('blow', s, o, { txt: o.name + ' is incapacitated.' });
    if (s > 1 || gbNpo(s) || !isTeamOp(o) || G.step !== 'fire') return;
    S.cfg.p[s].ploys.forEach(x => {
      const M = momOf(s, x.n);
      if (!M || M.at !== 'inc' || x.t !== 'F' || G.used[s][x.id] || G.cp[s] < ployC(s, x) || (M.op && !M.op(o, s)) || tmPloyNo(s, x) || (G.pend || []).some(p => p.n === x.n)) return;
      abPend('ploy', s, x.n, `${o.name} is incapacitated.`, { op: o.id, lv: o.gore || 0 });
    });
  });
  const q1 = q.filter(([, o]) => !o.kq).concat(kc);
  q1.forEach(([s, o]) => tmRun('inc', s, o));
  q1.forEach(([s, o]) => killAsk(s, o));
  q1.forEach(([s, o]) => opIncAsk(s, o));
  const a = G.act;
  if (a && q.some(([s, o]) => s === a.s && o.id == a.id)) {
    log(actOp().name + ': the activation ends');
    actGone();
  }
}
/* o was incapacitated in the attack that is over or going on: the operative of the kill team that did it, null = none */
function killer(s, o) {
  const a = g().act,
    d = D(),
    x = a && a.acts[a.acts.length - 1];
  if (!x || !/^(sht|fgt)$/.test(x[0]) || a.s === s && a.id != o.id) return null;
  const me = a.s === s ? [d.ds, dOp(1)] : [a.s, actOp()];
  return me[1] && me[0] < 2 && me[0] !== s && isTeamOp(me[1]) ? me : null;
}
/* Firefight Ploys of the side that has incapacitated it (at: 'kill') */
function killAsk(s, o) {
  const G = g(),
    [f, x] = killer(s, o) || [];
  if (!x || gbNpo(f)) return;
  S.cfg.p[f].ploys.forEach(y => {
    const M = momOf(f, y.n);
    if (!M || M.at !== 'kill' || G.used[f][y.id] || G.cp[f] < (freeP(f, y) ? 0 : +y.c) || (M.op && !M.op(x, f, o)) || (G.pend || []).some(p => p.n === y.n)) return;
    abPend('ploy', f, y.n, `${x.name} has incapacitated ${o.name}.`, { op: x.id, vic: o.id });
  });
}
/* damage outside of an attack */
function hurt(o, n, why) {
  o.w = abMir(o, o.w - n);
  log(o.name + ' suffers ' + n + ' damage from ' + why);
  if (o.w <= 0) {
    o.w = 0;
    o.inc = true;
    log(o.name + ' incapacitated');
  }
}
/* ---------- counteracting is skipped when nobody can do it ---------- */
const caCan = s =>
  caOK(s).length > 0 ||
  !!hookS('caH', s) ||
  (!gbNpo(s) && S.cfg.p[s].ploys.some(x => caPloy(s, x) && !g().used[s][x.id] && !ployWhy(s, x)) && g().ops[s].some(o => !o.inc && o.st === 'X' && !o.ca));
function caSkip() {
  const G = g();
  if (nem() || G.step !== 'fire' || G.act || (G.pend && G.pend.length) || fireMode() !== 'ca') return;
  const t = curSide();
  if (caCan(t)) return;
  log(pname(t) + ': nobody can counteract');
  G.turn = 1 - t;
  G.skip = t;
}
/* why the same side is up again */
const skipHtml = t =>
  g().skip === 1 - t ? `<p class="hint">${esc(pname(1 - t))} has no operative that can counteract, so ${esc(pname(t))} continue${pname(t) === 'NPOs' ? '' : 's'}.</p>` : '';
/* the end of an activation or counteraction, called by the button */
function actEnd() {
  const G = g(),
    a = G.act,
    o = actOp(),
    X = actCtx(a, o);
  if (actOpen(a, o)) return;
  if (a.int) {
    push();
    log(o.name + ': ' + (a.acts.filter(x => x[1]).map(x => x[2]).join(', ') || 'no action') + (lastOut(o) ? ', then it is removed' : ', end of the free action'));
    return lastEnd();
  }
  if (a.ca && !a.acts.length && !a.pord) {
    push();
    log(o.name + ' does not counteract');
    if (a.gth) o.order = 'C';
    if (a.amb) return rvAmbEnd();
    G.act = null;
    if (nem()) nAdvance();
    else G.turn = 1 - a.s;
    return;
  }
  if (!a.ca && !a.endQ && actAP() < X.apl && (a.cr == null || actCan(a, o))) {
    push();
    a.endQ = 1;
    return;
  }
  /* Lacerate Flesh: empty the tank again, or suffer D3 damage */
  if (a.lac === 1) {
    push();
    a.lac = 2;
    if (o.gore) {
      o.gore--;
      log(o.name + ': Lacerate Flesh, Gore Tank decreases');
    } else {
      a.endQ = 0;
      return d3Add(a, { k: 'lac', lab: 'Lacerate Flesh: the tank is empty, D3 damage' });
    }
  }
  else push();
  /* a rule of the team asks something first; then the activation goes on until the button is tapped again */
  if (hook1('ending', a, o)) return void (a.endQ = 0);
  log(o.name + ': ' + (a.acts.map(x => x[2]).join(', ') || 'no action'));
  endAct();
}
/* runs after every tap, before the page is drawn again */
function flowTick() {
  const G = g();
  if (!G || G.over || S.view !== 'game') return;
  atkFlow();
  incScan();
  caSkip();
  opSync();
}
/* buttons of the activation and of the guided attack; true = something changed */
function onActClick(k, t) {
  const G = g(),
    a = G && G.act,
    v = t.dataset.v;
  if (!a) return false;
  const o = actOp();
  switch (k) {
    case 'ord':
      if (ordKeep(a)) return false;
      push();
      a.ok = 0;
      return true;
    case 'cr':
      push();
      a.cr = v == null ? null : +v;
      return true;
    case 'no':
      push();
      a.no = { n: a.acts.length, l: (a.no && a.no.n === a.acts.length ? a.no.l : []).concat(+t.dataset.i) };
      return true;
    case 'endx':
      push();
      a.endQ = 0;
      return true;
    case 'uax':
      push();
      if (a.uaPick !== 'vir') actDrop(a.acts.length - 1);
      a.uaPick = a.tst = null;
      return true;
    case 'ab':
      push();
      dOpt(+t.dataset.i)[t.dataset.k] = 1;
      return true;
    case 'pass': {
      push();
      const q = a.atk && (a.atk[v ? 'rx' : 'rx1'] = a.atk[v ? 'rx' : 'rx1'] || {});
      if (q) q[t.dataset.s + t.dataset.n] = 1;
      return true;
    }
  }
  return a.atk ? onAtkClick(k, t, a, o) : false;
}
/* removes an action together with what it changed about the control range */
function actDrop(i) {
  const a = g().act,
    x = a.acts[i];
  if (!x) return;
  a.cr = i === a.acts.length - 1 && x[4] !== undefined ? x[4] : null;
  (x[5] || []).forEach(u => useSet(u, 1));
  a.acts.splice(i, 1);
  if (POSMV.includes(x[0])) posMove(actOp(), -1);
  if (x[0] === 'fb') delete actOp().fbTP;
  tmRun('undid', a, actOp(), x);
}
/* a new action is entered: what it does to the control range */
function actAdd(k, c, n) {
  const a = g().act;
  a.acts.push([k, c, n, 0, a.cr]);
  if (k in CRAFTER) a.cr = CRAFTER[k];
  if (k === 'fb') actOp().fbTP = g().tp;
  a.endQ = 0;
  a.uaM = a.sgvl = '';
  if (POSMV.includes(k)) posMove(actOp());
  tmRun('did', a, actOp(), k, a.acts[a.acts.length - 1]);
}

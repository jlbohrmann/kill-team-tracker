/* rules/team-hooks: The moments at which the engine asks the rules of single kill teams (hooks in src/teams/*.js). New team with rules of this kind = hooks in its own file, nothing here */
/* hooks: cost(a, k) = [AP] of a unique action, without it 1;
   rule(side, o, k, w) = value of the weapon rule k that weapon w gains;   ruleWhy(same) = name of the rule that gives it (re-rolls);
   notes(side, o, w) = lines for the dice helper [[name, text]];   reroll(grp, add, side, s, o) = further re-rolls (dice/reroll);   options(w) = boxes below the dice;
   d3(a, o, q, r) = true if it takes the result of this D3;   ployNo(s, ploy) = reason against a ploy beyond its moment and price;
   gambit(s) = box in the Gambit step;   active(a, o) = box in the activation;   deploy() = the battle begins;   start(a, o) = an activation or counteraction begins;
   click(k, button) = true if the button data-a="f:k" belongs to the team.
   Set up and steps: reveal() = question as soon as the equipment is revealed, before anything is set up (alone in the step Set up);   setup() = box in the step Set up, setupWhy() = what is still missing there;   ini(s) = [name, hint] of a rule that re-rolls the own initiative dice once per battle; or [name, hint, [[key, text, d => new result]], use(key)] with several ways;
   ready() = the Ready step begins;   tick(all) = an activation is completed (all: the Turning Point ends);   rd(s) = its questions [{k, s, n name, info, h(button) html, val(v) text, do(v) = the answer that is stored}];   endtp(), end() = the end of a Turning Point, of the battle;
   Activation: ask(a, o) = {w: reason, h: html, pre} a question before the next action (pre: even before the order);   foe(a, o) = buttons for the active operative of any team;   trap(a, o) = markers that go off, in the question after a move;
   ended(a, o) = an activation or counteraction ends;   dead(o, w, x) = [wounds left] of an operative that has no wounds left, if a rule keeps it in play (x = result of the shot or fight);   fdead(F, i) = 'y' or 'n': a rule decides whether side i is out of the fight;
   ordFix(a, o) = its order cannot be changed;   crOk(a, o, k) = this action is possible although an enemy operative is within its control range;   shtCr(a, o) = it can shoot although an enemy operative is within its control range;
   actWhy(a, o, k) = reason against an action (k as in G.act.acts);   less(a, o, k, c) = [AP] of an action that costs another number;   twice(a, o, k) = it can be performed a second time;   more(a, o, k, n) = also after n times;
   did(a, o, k, x), undid(a, o, x) = an action was entered (x = its entry in G.act.acts) or taken back;   unact(a, o) = the activation is cancelled;   acted(o) = an activation is over;
   ua(a, o, k) = true if it performs this unique action;   uaT(a, o, k) = its possible targets;   tg(a, o, k, x) = text when x was selected;
   freed(a) = a free action that a rule has allowed is over (tmFree);   ploy(s, n, back, a, o) = a ploy is used or taken back;   ways(s, x), way(s, x, w, on) = further ways to use a ploy (rules/ploy-price);   freeP(s, x) = this ploy costs 0CP now;   ployUp(s, x) = additional CP for it;   paid(s, x, cp, back) = a ploy was paid (back: the CP are refunded);   gbPass(s, first) = the player passes in the Gambit step, first = without any gambit before;
   d3pre(a, o) = html above a D3 that has to be rolled;   chgC(a, o) = it can Charge with a Conceal order (rule);   a.misCr = mission actions within control range of an enemy operative (2 = Pick Up Marker, too);
   inc(s, o), uninc(s, o) = an operative was incapacitated (after the questions that keep it in play), or is back in play by hand;   mvDn(s, o) = [[name, inches]] less Move, never below 4";
   uninj(o) = this operative cannot be injured;
   injIgn(s, o) = name of a rule that ignores the changes from being injured for this operative;   mvUp(s, o) = inches added to its Move stat;
   pickH(t) = html while player t selects the next operative to activate (buttons of either player);
   pickQ(t) = the same in every mode, for a question that comes before the selection;
   pickWhy(s, o) = reason why it cannot be activated now;   aplB(s, o) = its APL stat before any changes, if a rule gives it another one;
   ending(a, o) = true if a rule asks something at the end of an activation or counteraction (the button has to be tapped again afterwards);
   Dice: aim(a, t) = the target is confirmed;   aimWhy() = reason against this target;   wpWhy(a, o, x) = reason against a weapon;   only(a) = [side, id] of the only possible target;
   two(w) = weapon with up to two targets;   atk(side, w, o) = more attack dice;   hit(side, o, w) = [[change, name, text]];   dmg(p, tw, nd, cd) = [[name, less Normal Dmg, less Critical Dmg]];
   cond(c) = changed conditions of a shot;   hide() = [rule, reason] why it is no valid target;   noPrc() = rule that ignores Piercing;   saves(cs, cc, n) = {cs, cc, l} changed cover saves;
   dodge() = rule that ignores one Normal Dmg dice on a 5+;   block2(F, s) = rule with which a block cancels a second success;   again(F, s) = this side resolves another dice;
   fight(F, s) = html above the choice;   shot(att, o, as, ds, A, X, t, w0) = the damage of a shot was applied (w0 = wounds before it);   fired(a, d, t) = an attack is over;   rrDone(k, grp, s, o) = a re-roll was used;   rrGot(k, grp, s, l) = l are its new dice;   hot(r, h) = [changed result of the Hot test];   tested(a, k, o, r) = o rolled an r in the test of the equipment action k;
   apl(a, o) = [[kind, name, change, how long]];   noApl(a, o) = changes that lower the APL stat are ignored, noAplUp(a, o) those that raise it;   aplMax(a, o) = [most AP in this activation];   fx(s, o) = effects for the list;   noMove(s, o) = rule that ignores the lower Move of injured ones;
   struck(F, side) = a strike of this side was resolved (F.done = 1 ends the fight);   fought(F, A0, D0) = the damage of a fight was applied;   sealX(s, side) = name of a rule that works like Purity Seals, if it can be used now, sealDo(s, on) = true if it notes the use itself;
   eqNo(k, o, side) = the once per Turning Point equipment k (rules/equipment-dice) is not for this operative;   caAny(s, o) = text: this operative can counteract although it has a Conceal order;   caNo(s, o) = true: it can never counteract;   caH(s) = box with something else to do instead of a counteraction;   caOrd(a, o) = condition for changing the order first when counteracting (text);
   wps(s, o) = further weapons right now, rows as in the datacard;   uas(s, o) = further unique actions right now: [[key, name]];
   coverAs() = [name, true | false]: the cover save of the target is determined by another rule;   eqMore(i) = more options of equipment;
   silent(a, o, x) = the weapon x is Silent now;   heavy(a, o, x) = the Heavy weapon x allows another action now ('dash', 'rep');   mine(s, o) = 2 D3 for the Mines of player s, or 'no' if they ignore the operative o;
   say(a, o) = lines in the box of the activation;   why(a, o) = [{k, n, c, p, w}] impossible actions of the team, for “Why not?”;   optTop(w) = lines above the boxes below the dice;   box(w, o, s) = [[key, text]] boxes there, boxSay(w, o, s) = lines there;
   tick(s, w, shoot) = [[key, text]] boxes for side w, foeTick(s, w) = boxes that the rules of its opponent s give it;   ticked(s, o, O) = boxes O that start ticked;   wpUp(s, L) = weapons L changed by equipment;
   hitBy(o, s, w) = player s has used the weapon w against o;   slain(k, v, s) = k has fought or shot v, which may be incapacitated now;
   pend(p, i), pendDo(p, button), pendNo(p) = question of a team in G.pend {k: 'tm'} */
/* unique actions of a whole kill team, and all unique actions of an operative: [[key, name]] */
const UACTT = {};
const uaOf = (s, o) => ((isTeamOp(o) && UACTT[teamOf(s)]) || []).concat(UACT[o.tpl] || [], hookL('uas', s, o)).filter(([k]) => !UAX[k] || !UAX[k].on || UAX[k].on(s, o));
const uaCost = (a, k) => (hook1('cost', a, k) || [k in UAC ? UAC[k] : 1])[0];
const tmRl = (side, o, k, w) => hook1('rule', side, o, k, w) || 0;
const tmWhy = (side, o, k, w) => hook1('ruleWhy', side, o, k, w);
const tmNotes = (side, o, w) => hookL('notes', side, o, w);
const tmRr = (grp, add, side, s, o) => (TMH.reroll || []).forEach(f => f(grp, add, side, s, o));
const tmOptHtml = w => hookS('options', w);
const tmD3 = (a, o, q, r) => !!hook1('d3', a, o, q, r);
const tmPloyNo = (s, x) => hook1('ployNo', s, x);
const tmGambit = s => hookS('gambit', s);
const tmRun = (k, ...a) => (TMH[k] || []).forEach(f => f(...a));
const tmAsk = (a, o) => hook1('ask', a, o);
const tmActWhy = (a, o, k) => hook1('actWhy', a, o, k);
/* a rule of the opponent can stop this ploy (hook ployAsk = true: it has asked its question and uses the ploy afterwards, if it is not stopped) */
const tmPloyAsk = (s, x, cost, wid) => hook1('ployAsk', s, x, cost, wid);
/* AP of an action after the rules of its team */
const tmCost = (a, o, k, c) => (TMH.less || []).reduce((n, f) => (f(a, o, k, n) || [n])[0], c);
/* a rule of the team that re-rolls the own dice of the initiative roll-off, once per battle and before any initiative card. G.hs[s] = used */
function iniRr() {
  const G = g(),
    d = (G.ro && G.ro.d) || [];
  if (G.step !== 'init' || d[0] == null || d[1] == null || G.ro.cd) return '';
  return [0, 1]
    .map(s => [s, !gbNpo(s) && !(G.hs || [])[s] && hook1('ini', s)])
    .filter(x => x[1])
    .map(([s, [n, t, L]]) => `<div class="row nwr" style="margin:8px 0">${(L || [['', 're-roll']]).map(([k, w]) => `<button data-a="f:hs" data-s="${s}" data-v="${k}">${esc(pname(s))}: ${esc(n)}, ${w} ${w === 're-roll' ? 'the' : 'to the'} ${d[s]}</button>`).join('')}${nib(n, s)}</div>${t ? `<p class="hint">${t}</p>` : ''}`)
    .join('');
}
function iniRrDo(s, w) {
  const G = g(),
    x = iniRr() && !(G.hs || [])[s] && hook1('ini', s);
  const e = x && x[2] && x[2].find(y => y[0] === w);
  if (!x || (x[2] && !e)) return false;
  push();
  const v = G.ro.d[s];
  if (e) x[3](w);
  else (G.hs = G.hs || [0, 0])[s] = 1;
  G.ro.d[s] = e ? e[2](v) : d6();
  log(`${pname(s)}: ${x[0]}, ${v} ${e && e[1] !== 're-roll' ? e[1] : 're-rolled'} → ${G.ro.d[s]}`);
  if (G.rollWin != null) setRollWin(null);
  G.ro.c = null;
  roApply();
  return true;
}
/* An action of its own that interrupts what is going on, started by the rule n of LASTACT (rules/last-action): x = more fields of int */
function tmFree(s, o, n, x) {
  lastStart({ s, n, op: o.id, own: [] });
  Object.assign(g().act.int, x);
  g().act.ok = 1;
}
const tmActHtml = (a, o) => hookS('active', a, o);
/* an activation or counteraction begins */
function tmStart(a, o) {
  const G = g();
  if (!a.ca && G.force) {
    a.grp = !G.force.id && dkForce(a.s) ? 1 : 0;
    if (G.force.id && G.force.id == a.id) a.grp = 1;
    a.fc = G.force;
    G.force = null;
  }
  (TMH.start || []).forEach(f => f(a, o));
}
/* it ends: noted for the rest of the battle */
function tmEnd(a, o) {
  if (a.acts.some(x => x[0] === 'sht')) o.shB = 1;
  tmRun('ended', a, o);
}
const tmDeploy = () => (TMH.deploy || []).forEach(f => f());
const tmClick = (k, t) => (k === 'hs' ? iniRrDo(+t.dataset.s, t.dataset.v) : !!hook1('click', k, t));
/* gambits of a team that can be used once per Turning Point, or once per battle (its own code decides) */
const gmUsed = (s, k) => (((g().gm || [])[s] || {})[k] || 0) === g().tp;
function gmUse(s, k) {
  const G = g();
  G.gm = G.gm || [{}, {}];
  G.gm[s][k] = G.tp;
  gbUsed(s);
}

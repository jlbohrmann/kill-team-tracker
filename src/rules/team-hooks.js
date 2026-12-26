/* rules/team-hooks: The moments at which the engine asks the rules of single kill teams (hooks in src/teams/*.js). New team with rules of this kind = hooks in its own file, nothing here */
/* hooks: cost(a, k) = [AP] of a unique action, without it 1;
   rule(side, o, k, w) = value of the weapon rule k that weapon w gains;   ruleWhy(same) = name of the rule that gives it (re-rolls);
   notes(side, o, w) = lines for the dice helper [[name, text]];   reroll(grp, add, side, s, o) = further re-rolls (dice/reroll);   options(w) = boxes below the dice;
   d3(a, o, q, r) = true if it takes the result of this D3;   ployNo(s, ploy) = reason against a ploy beyond its moment and price;
   gambit(s) = box in the Gambit step;   active(a, o) = box in the activation;   deploy() = the battle begins;   start(a, o) = an activation or counteraction begins;
   click(k, button) = true if the button data-a="f:k" belongs to the team */
/* unique actions of a whole kill team, and all unique actions of an operative: [[key, name]] */
const UACTT = {};
const uaOf = (s, o) => ((frOn() && isTeamOp(o) && UACTT[teamOf(s)]) || []).concat((abOn() && UACT[o.tpl]) || []);
const uaCost = (a, k) => (hook1('cost', a, k) || [1])[0];
const tmRl = (side, o, k, w) => hook1('rule', side, o, k, w) || 0;
const tmWhy = (side, o, k, w) => hook1('ruleWhy', side, o, k, w);
const tmNotes = (side, o, w) => hookL('notes', side, o, w);
const tmRr = (grp, add, side, s, o) => (TMH.reroll || []).forEach(f => f(grp, add, side, s, o));
const tmOptHtml = w => hookS('options', w);
const tmD3 = (a, o, q, r) => !!hook1('d3', a, o, q, r);
const tmPloyNo = (s, x) => hook1('ployNo', s, x);
const tmGambit = s => hookS('gambit', s);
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
}
const tmDeploy = () => (TMH.deploy || []).forEach(f => f());
const tmClick = (k, t) => !!hook1('click', k, t);
/* gambits of a team that can be used once per Turning Point, or once per battle (its own code decides) */
const gmUsed = (s, k) => (((g().gm || [])[s] || {})[k] || 0) === g().tp;
function gmUse(s, k) {
  const G = g();
  G.gm = G.gm || [{}, {}];
  G.gm[s][k] = G.tp;
  gbUsed(s);
}

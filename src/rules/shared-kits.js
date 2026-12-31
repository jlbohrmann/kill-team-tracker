/* rules/shared-kits: Small parts that several kill teams use in their lists (rules/team-rules): conditions for the dice, vox actions, two Shoot actions without moving, own actions that are free after another one */
/* ---------- conditions for the entries in rules (c = the attack, see rCtx) ---------- */
/* the target is in cover / the weapon of the attacker has Blast or Torrent (no sweeping profile) / it is a weapon of the datacard, not of the equipment */
function inCover(c) {
  return (c.d.cond || {}).cover !== 'none';
}
function isBlast(c) {
  const w = c.side ? c.xw : c.w;
  return !!(w.r.blast || w.r.tor) && !/sweep/i.test(w.n || '');
}
function onCard(c) {
  return !!c.o && ((tplOf(c.s, c.o) || {}).wp || []).some(x => x[0] === c.w.n);
}
/* it has performed an action with a move in this activation */
const movedIn = a => ['rep', 'dash', 'fb', 'chg'].some(k => didAct(a, k));
/* it charged in this activation / it fights (not retaliates) in its own activation after a Charge */
const chgIn = c => !!c.a && !c.a.ca && didAct(c.a, 'chg');
/* ---------- tokens ---------- */
const tokGive = (o, k, v = 1) => (o.tok = Object.assign({}, o.tok, { [k]: v }));
const tokOn = (o, k, t) => (tokGive(o, k), t);
const hasTok = (o, k) => !!((o || {}).tok || {})[k];
/* Adaptive Equipment: a grenade action that some operatives have together once per Turning Point: used, shown on the first of them */
const eaTok = (s, o, tpl, k) => (o.tpl === tpl && g().ops[s].find(x => x.tpl === tpl && !x.inc) === o && onceTP(s, 'ea' + k) === g().tp ? 1 : 0);
/* ---------- unique action: +1 APL for another operative, up to n times in one activation (vox); f = who can be selected ---------- */
const commsUa = (n, f, name) => ({
  again: n > 1,
  why: a => (a.uaCn >= n ? `no more than ${n > 1 ? 'twice' : 'once'} in one activation` : ''),
  to: (a, o) => ownOps(a.s).filter(x => x !== o && aplOf(a.s, x) < 3 && (!f || f(x, a, o))),
  do: (a, o, x) => {
    a.uaCn = (a.uaCn || 0) + 1;
    aplUp(x, name || 'Battle Comms');
    return `${x.name}: +1 APL`;
  },
});
/* ---------- two Shoot actions in an activation without a move, both with weapons re. Hooks of the team ---------- */
const twoShots = (is, re, n, t) => ({
  twice: (a, o, k) => k === 'sht' && is(a.s, o) && isTeamOp(o) && !a.ca && !a.int && !movedIn(a) && wpIs(re, shot1(a, o) || ['']),
  wpWhy: (a, o, x) => (is(a.s, o) && isTeamOp(o) && !a.ca && !a.int && shot1(a, o) && !wpIs(re, x) ? `${n}: only with ${t}` : ''),
  actWhy: (a, o, k) => (/^(rep|dash|fb|chg)$/.test(k) && is(a.s, o) && isTeamOp(o) && !a.ca && a.acts.filter(x => x[0] === 'sht').length > 1 ? `${n}: no move after two Shoot actions` : ''),
});
/* ---------- the last action was x, so y is free now (Melta Mine: Place Marker, then a free Dash) ---------- */
const freeAfter = (a, x, y) => !a.ca && !a.int && (a.acts[a.acts.length - 1] || [''])[0] === x && !a.acts.some((q, i) => q[0] === y && i > a.acts.length - 1);

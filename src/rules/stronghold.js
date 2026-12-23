/* rules/stronghold: Condensed and Garrisoned Stronghold (Volkus) in the dice helper: the players tick who stands in a stronghold */
/* D().cond.strg = the box is ticked. For a shot: the target is in a stronghold (its rule: weapons with Blast, Torrent or Devastating with a
   distance also have Lethal 5+). For a fight: only the defender is in a stronghold (it resolves first). */
const STRG = { shoot: 'Condensed Stronghold', fight: 'Garrisoned Stronghold' };
/* key of the rule box, '' when the killzone of this battle does not have the rule */
const kzRuleKey = n => {
  const z = S.cfg && KZ[S.cfg.kz],
    i = z ? (z.rules || []).findIndex(r => r[0] === n) : -1;
  return i < 0 ? '' : 'kz|' + z.n + '|' + i;
};
const strgWeapon = w => !!(rl(w, 'blast') || rl(w, 'tor') || (w.x || []).some(x => /^\d+" Devastating/.test(x)));
/* the rule that this attack can bring into play: its name, or '' */
function strgRule() {
  const d = D(),
    n = STRG[d.mode];
  return kzRuleKey(n) && (d.mode === 'fight' || strgWeapon(d.aw)) ? n : '';
}
const strgOn = () => (D().cond.strg ? strgRule() : '');
/* the weapon of the attacker gains Lethal 5+ */
const strgLethal = w => D().mode === 'shoot' && w === D().aw && !!strgOn();
function strgHtml() {
  const d = D(),
    n = strgRule(),
    o = dOp(1),
    nm = o ? esc(o.name) : '';
  if (!n) return '';
  const t = d.mode === 'fight' ? `only ${nm || 'the defender'} is wholly within a stronghold and resolves first` : `${nm || 'the target'} is wholly within a stronghold, on the killzone floor or a fire step`;
  return `<div class="row" style="margin-top:8px"><label class="ckl"><input type="checkbox" data-df="cond.strg" ${d.cond.strg ? 'checked' : ''}> ${n}: ${t}</label></div>`;
}

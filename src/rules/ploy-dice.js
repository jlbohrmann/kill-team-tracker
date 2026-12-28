/* rules/ploy-dice: Strategy Ploys that the dice helper applies by itself, and boxes for what depends on distances */
/* is this Strategy Ploy of the player in use this Turning Point? */
const ployOn = (s, n) => {
  const x = g() && ployBy(s, n);
  return !!(x && teamOf(s) && g().used[s][x.id]);
};
/* the same for the side of an attack (0 attacker, 1 defender) and an operative of this kill team */
const ployDice = (side, team, n) => {
  if (FRM) return !!fm(side, 'ploy:' + n);
  const s = side ? D().ds : D().as,
    o = dOp(side);
  return isT(s, team) && (!o || isTeamOp(o)) && ployOn(s, n);
};
/* the target: two or more fails, one of them becomes a normal success */
const indomOn = () => ployDice(1, 'angel-of-death', 'Indomitus');
/* the first strike against this side in a fight is halved */
const goryOn = side => ployDice(side, 'goremonger', 'Gory Tenacity');
/* fighting after a Charge in this activation */
const zealOn = () => {
  const a = frActOf();
  return !!a && !a.ca && D().mode === 'fight' && didAct(a, 'chg') && ployDice(0, 'sanctifiers', 'Zealous Persecution');
};
/* Contagion against the operative that rolls: '' = no, 'fight' = certainly, because it is within control range, otherwise the condition */
function contAsk(side) {
  const d = D(),
    s = side ? d.ds : d.as,
    e = side ? d.as : d.ds,
    o = dOp(side),
    x = dOp(1 - side);
  if (s === e || (side && d.mode === 'shoot') || !isT(e, 'plague-marines') || !ployOn(e, 'Contagion')) return '';
  const pois = !!(o && o.tok && o.tok.poison),
    icon = alive(e).some(y => y.tpl === 'icon');
  if (d.mode === 'fight' && x && isTeamOp(x) && (pois || x.tpl === 'icon')) return 'fight';
  return pois ? 'has a Poison token and is within 3" of a Plague Marine' : icon ? 'is within 3" of the Icon Bearer' : '';
}
const contOn = side => {
  if (FRM) return !!fm(1 - side, 'cont');
  const q = contAsk(side);
  return q === 'fight' || !!(q && dOpt(side).cont);
};
/* a ploy that only helps the attacker during an activation (act in PLOYX), and the operative counteracts */
const ployNoCa = (side, n) => !side && caNow() && !!(plx(D().as, n) || {}).act;
/* What the list of active Strategy Ploys says about a ploy that needs no "Set" button, '' = the players apply it themselves.
   side = the one that has the ploy */
function ployAuto(n, side) {
  const q = n === 'Contagion' ? contAsk(1 - side) : '';
  if (ployNoCa(side, n)) return 'It does not apply now: counteracting is no activation.';
  if (rPloy(n, side)) return rPloy(n, side);
  const o = dOp(side),
    dn = (plx(side ? D().ds : D().as, n) || {}).dn;
  if (n === 'Death From Below') return rvRl(0, o, 'bal', D().aw) || rvTun(0) ? dn + ' The tracker does this.' : 'No Burrow in this activation. Tick the box if it is on your Tunnel.';
  if (n === 'Whipcord Emergence') return dn + ' The buttons are below the dice.';
  if (n === 'Tunnel Lurkers') return rvTun(1) ? 'In cover (Light terrain), unless within 2" of the shooter. The tracker does this.' : 'Tick the box if it is on your Tunnel.';
  if (n === 'Eye Above') return dn + ' The tracker blocks two successes; the re-roll button is below the dice.';
  if (/^(Siege Warfare|Clear the Line|Take Cover|Sudden Offensive|Maintain Momentum|Hardened Exoskeleton|Aerial Agility|Airborne Predators|Sting)$/.test(n)) return dn + ' The tracker does this.';
  return (
    {
      Indomitus: 'With two or more fails one is discarded and another becomes a normal success. The tracker does this.',
      'Gory Tenacity': 'The first enemy strike is halved (rounding up, minimum 2). The tracker does this.',
      Contagion: q === 'fight' ? 'The enemy operative is in range: Hit 1 worse, not cumulative with injured. The tracker does this.' : q ? 'Tick the box “Contagion” if the enemy operative is in range.' : 'It does not affect this enemy operative.',
      'Zealous Persecution': !frActOf() ? '' : zealOn() ? 'Lethal 5+ after the Charge. The tracker does this.' : 'No Charge in this activation, so no Lethal 5+.',
    }[n] || ''
  );
}
/* boxes for the operative that rolls (0 attacker, 1 defender in a fight): what depends on distances */
function rangeHtml(side) {
  const O = dOpt(side),
    o = dOp(side),
    s = side ? D().as : D().ds, // both rules belong to the enemy
    nm = o ? esc(o.name) : side ? 'the defender' : 'the attacker',
    c = contAsk(side),
    b = (k, n, t) => `<label class="ckl"><input type="checkbox" data-df="opt.${side}.${k}" ${O[k] ? 'checked' : ''}> ${n}: ${nm} ${t} ${nib(n, s)}</label>`,
    L = [c && c !== 'fight' ? b('cont', 'Contagion', c + ', Hit 1 worse') : '', totemAsk(side) ? b('totem', 'Gory Totem', 'is within 3" of the marker, no re-rolls of its attack dice') : ''].filter(Boolean);
  return L.length ? `<div class="row" style="margin-top:6px">${L.join('')}</div>` : '';
}

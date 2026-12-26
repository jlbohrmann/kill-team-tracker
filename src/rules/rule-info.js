const CDX = {
  Devastator: 'Whenever a friendly Angels of Death operative is shooting an operative more than 6" from it, its weapons have Balanced.',
  Tactical: 'Whenever a friendly Angels of Death operative is shooting an operative within 6" of it, its weapons have Balanced.',
  Assault: 'Whenever a friendly Angels of Death operative is fighting or retaliating, its weapons have Balanced.',
};
const CTX = {
  Aggressive:
    "This operative's melee weapons have Rending: if you retain any critical successes, you can retain one of your normal successes as a critical success instead.",
  Dueller:
    'Whenever this operative is fighting or retaliating, each of your normal successes can block one unresolved critical success (unless the enemy operative\'s weapon has Brutal).',
  Resolute: "You can ignore any changes to this operative's APL stat, and it isn't affected by the Shock weapon rule of enemy operatives.",
  Stealthy:
    'Whenever an operative is shooting this operative, if you can retain any cover saves, you can do one of these: retain one additional cover save, or retain one cover save as a critical success instead. Not cumulative with improved cover saves from Vantage terrain.',
  Mobile: 'This operative can perform the Fall Back action for 1 less AP. It can also perform the Charge action while within control range of an enemy operative, and can leave that control range to do so; the normal requirements for the move then apply.',
  Hardy: 'Whenever an operative is shooting this operative, defence dice results of 5+ are critical successes.',
  Sharpshooter:
    'Whenever this operative is shooting during an activation in which it hasn\'t performed the Charge, Fall Back or Reposition action, its bolt weapons have Accurate 1 and Severe. Not when counteracting: that is no activation.',
  'Siege Specialist': "This operative's ranged weapons have Saturate. Whenever it is fighting or retaliating, enemy operatives cannot assist.",
};
function ctDet(list) {
  list = (list && list.length ? list : Object.keys(CTX)).filter(k => CTX[k]);
  return `<div class="ctds">${list.map(k => `<details class="ctd"><summary>${esc(k)}</summary><p>${esc(CTX[k])}</p></details>`).join('')}</div>`;
}

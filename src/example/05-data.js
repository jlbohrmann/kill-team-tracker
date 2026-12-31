/* example/05-data: Datacards, faction rules, equipment, terrain and marker texts */
/* ---------- datacards: always those of the tracker (KT_UI in ui/example-look), here only the selected weapons and what equipment adds ---------- */
const WP = (n, a, h, d, r) => ({ n, a, h, d, r: r || '' });
const AODC = (k, o) => KT_UI.card('angel-of-death', k, o),
  PLM = (k, o) => KT_UI.card('plague-marines', k, o);
/* Plague Rounds and Blight Grenades as in the examples */
const PLR = 'Poison, Severe';
const DC = {
  sgt: AODC('isg', { wp: ['Bolt rifle', 'Chainsword'] }),
  grn: AODC('aig', { add: [['Frag grenade', 'R', 4, 3, 2, 4, 'Range 6", Blast 2", Saturate'], ['Krak grenade', 'R', 4, 3, 4, 5, 'Range 6", Piercing 1, Saturate']] }),
  snp: AODC('es'),
  hvy: AODC('hig'),
  gun: AODC('ig', { wp: ['Bolt rifle', 'Aux. grenade launcher (frag)', 'Aux. grenade launcher (krak)', 'Fists'] }),
  war: AODC('aiw'),
  cha: PLM('champ'),
  bom: PLM('bomb', { mod: { Boltgun: PLR }, add: [['Blight grenade', 'R', 4, 3, 2, 4, 'Range 6", Blast 2", Saturate, Severe, Poison, Toxic']] }),
  ftr: PLM('fight', { mod: { 'Bolt pistol': PLR } }),
  hg: PLM('hg', { mod: { 'Bolt pistol': PLR } }),
  icn: PLM('icon', { mod: { 'Bolt pistol': PLR } }),
  mpc: PLM('mp'),
};
/* tokens of an operative: explanation. Symbol, name and colour come from the tracker (TOK in ui/example-look) */
const TOKS = {
  poison: 'Poison token: suffers 1 damage at the start of each of its activations.',
  g2: 'Gore Tank full.',
  g1: 'Gore Tank half.',
  g0: 'Gore Tank empty: no Sanguavitae rule can be used until it is increased again.',
  bleed: 'Bleeding token (Inciter): a Goremonger within 8" can remove it during its activation or counteraction to increase its Gore Tank.',
  blaze: 'Blaze token: whenever it is activated it suffers D3 damage, then either rolls a D6 (removed on 3+) or takes −1 APL for that activation to remove it.',
  doused: 'Doused token: Sanctifier Blaze weapons shooting it have Seek; removed after such a weapon is used against it.',
  apl: '+1 APL until the rule that gave it ends (Mania, Incentivise).',
  stun: 'Stunned: −1 APL until the end of its next activation.',
  ince: 'Incentivise (Cherub): +1 APL until the end of its next activation.',
  nurg: 'Nurglings: −1 APL until the end of its next activation.',
  bwm: 'Carries a Borewyrm marker: 1VP at the end of the battle.',
  cad: 'Carries the Bloody Cadaver marker (Pick Up Marker).',
  orator: 'ORATOR: Sanctifiers within 3" (6" for the Confessor) benefit from the SERMON: Normal and Critical Dmg of 4 or more inflicts 1 less damage on them.',
};
/* faction rules of a team as in the tracker; tactics = [name, note] of the selected Chapter Tactics */
const facs = (team, tactics, note) =>
  KT_UI.facs(team).map(([n, t]) => (n === 'Chapter Tactics' && tactics ? [n, `${note || ''} Selected here:${CTD(tactics.map(x => x[0]), Object.fromEntries(tactics))}`] : [n, t]));
let FAC = [
  facs('angel-of-death', [['Aggressive', 'primary'], ['Sharpshooter', 'secondary'], ['Hardy', 'Sergeant only'], ['Stealthy', 'Sniper only (Camo Cloak)']], 'All operatives have the primary and the secondary one; a Chapter Veteran has one more.'),
  facs('plague-marines'),
];
const EQD = {
  pbar: [
    'Portable Barricade',
    'Universal equipment · Angels of Death',
    'Light terrain with two extra traits. <b>Protective:</b> an operative in cover from it improves its save by 1 (3+ becomes 2+). <b>Portable:</b> it only gives cover to an operative connected to it, with the shield between him and the shooter. It can be carried along with the action Move with Barricade (1AP).',
  ],
  mine: [
    'Mines',
    'Universal equipment · Plague Marines',
    'Set up wholly within your own territory. The first operative of either side that comes within its control range (1") suffers D3+3 damage, then the mines are removed. That is why the Plague Marines steer their own operatives around it.',
  ],
  ladder: [
    'Ladders',
    'Universal equipment · Plague Marines',
    'Insignificant and Exposed terrain. Set up wholly within your territory, upright against terrain at least 2" tall, more than 2" from other equipment terrain and more than 1" from doors and access points. Operatives can move through a ladder as if it were not there (but not end on it) or climb it: once per action, climbing the terrain the ladder stands against counts as 1" vertical distance if the ladder stays within the operative\'s control range for the whole climb.',
  ],
  banner: [
    'Banner (Plant Banner)',
    'Tac Op marker · Angels of Death',
    'Placed with the Plant Banner action (1AP) wholly within enemy territory and more than 5" from the neutral edges (top and bottom). From TP2: 1VP at the end of each TP if the Angels of Death control it, 2VP if no enemy contests it either.',
  ],
  flies: [
    'Cloud of Flies',
    'Strategy Ploy marker · Plague Marines',
    'A Plague Marine wholly within 1" of this marker is obscured if the shooter is more than 3" away. Removed in the next Ready step.',
  ],
};
const TRD = {
  stronghold: ['Stronghold', 'Upper floor: Vantage (and Ceiling). Door: Accessible. Walls: Heavy.'],
  strongholdB: ['Stronghold B', 'Like the other stronghold, plus a higher top level. Upper floors: Vantage. Walls: Heavy.'],
  large: ['Large ruin', 'Upper floor: Vantage. Walls: Heavy.'],
  small: ['Small ruin', 'Heavy.'],
  heavy: ['Heavy rubble', 'Heavy: gives cover, and can make targets behind it obscured.'],
  light: ['Light rubble', 'Light: gives cover to an operative right behind it, but never obscures.'],
  sterr: ['Fire step', 'Low platform inside a stronghold: Vantage, Insignificant and Exposed. It never gives cover or obscures.'],
};
const VOLKUS =
  '<b>Volkus rules:</b> Condensed Stronghold (Blast, Torrent and Devastating weapons gain Lethal 5+ against targets wholly within a stronghold), Garrisoned Stronghold (an operative wholly within a stronghold resolves first when it retaliates against an attacker outside), Door Fight (fight through a door against an enemy within 2" on the other side).';
let MKD = {
  g: [
    'Angels of Death home marker',
    'Wholly within the Angels of Death\'s territory (left half), so it is their marker. For Sweep & Clear it is the "enemy objective" of the Plague Marines.',
  ],
  k: ['Centre marker', 'On the centreline inside stronghold A: reachable through its door in the west or over the broken east wall. Both teams want it.'],
  or: ['Plague Marines home marker', "Wholly within the Plague Marines' territory (right half), next to ruin D."],
};
const SECURE =
  '<b>Crit Op Secure:</b> Secure (1AP) on a marker you control, not in TP1 and not within control range of an enemy: the marker stays secured by you until the opponent secures it. You control a marker if the total APL of your operatives within 1" of it is higher than the enemy\'s. From TP2, at the end of each TP: 1VP if you have secured at least one marker, +1VP if you have secured more than your opponent.';

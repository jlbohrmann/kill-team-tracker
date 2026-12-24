/* example/05-data: Datacards, faction rules, equipment, terrain and marker texts */
/* ---------- datacards (own summaries of the official team rules) ---------- */
const WP = (n, a, h, d, r) => ({ n, a, h, d, r: r || '' });
const DC = {
  sgt: {
    n: 'Intercessor Sergeant',
    base: '32 mm',
    apl: 3,
    mv: 6,
    sv: 3,
    w: 15,
    wp: [WP('Bolt rifle', 4, 3, '3/4', 'Piercing Crits 1'), WP('Chainsword', 4, 3, '4/5')],
    ab: [
      ['Doctrine Warfare', 'Once per battle each: Combat Doctrine with Assault or with Tactical costs 0CP while he is in the killzone.'],
      ['Chapter Veteran', 'He gets one extra Chapter Tactic. Here: Hardy (defence results of 5+ are critical saves).'],
    ],
  },
  grn: {
    n: 'Assault Intercessor Grenadier',
    base: '32 mm',
    apl: 3,
    mv: 6,
    sv: 3,
    w: 14,
    wp: [
      WP('Heavy bolt pistol', 4, 3, '3/4', 'Range 8", Piercing Crits 1'),
      WP('Chainsword', 5, 3, '4/5'),
      WP('Frag grenade', 4, 3, '2/4', 'Range 6", Blast 2", Saturate'),
      WP('Krak grenade', 4, 3, '4/5', 'Range 6", Piercing 1, Saturate'),
    ],
    ab: [['Grenadier', "His frag and krak grenades do not use up the team's grenades, and he hits with them 1 better (3+ instead of 4+)."]],
  },
  snp: {
    n: 'Eliminator Sniper',
    base: '40 mm',
    apl: 3,
    mv: 7,
    sv: 3,
    w: 12,
    wp: [
      WP('Bolt sniper rifle (executioner)', 4, 2, '3/4', 'Heavy (Dash only), Saturate, Seek Light, Silent'),
      WP('Bolt sniper rifle (mortis)', 4, 2, '3/3', 'Devastating 3, Heavy (Dash only), Piercing 1, Silent'),
      WP('Bolt pistol', 4, 3, '3/4', 'Range 8"'),
    ],
    ab: [
      ['Camo Cloak', 'Whenever an operative is shooting him, ignore the Saturate weapon rule. He has the Stealthy Chapter Tactic.'],
      ['Optics (1AP)', 'Until his next activation, enemies he shoots at are not obscured.'],
    ],
  },
  hvy: {
    n: 'Heavy Intercessor Gunner',
    base: '40 mm',
    apl: 3,
    mv: 5,
    sv: 3,
    w: 18,
    wp: [
      WP('Heavy bolter (focused)', 5, 3, '4/5', 'Piercing Crits 1'),
      WP('Heavy bolter (sweeping)', 4, 3, '4/5', 'Piercing Crits 1, Torrent 1"'),
      WP('Bolt pistol', 4, 3, '3/4', 'Range 8"'),
    ],
    ab: [],
  },
  gun: {
    n: 'Intercessor Gunner',
    base: '32 mm',
    apl: 3,
    mv: 6,
    sv: 3,
    w: 14,
    wp: [
      WP('Bolt rifle', 4, 3, '3/4', 'Piercing Crits 1'),
      WP('Aux. grenade launcher (frag)', 4, 3, '2/4', 'Blast 2"'),
      WP('Aux. grenade launcher (krak)', 4, 3, '4/5', 'Piercing 1'),
      WP('Fists', 4, 3, '3/4'),
    ],
    ab: [],
  },
  war: {
    n: 'Assault Intercessor Warrior',
    base: '32 mm',
    apl: 3,
    mv: 6,
    sv: 3,
    w: 14,
    wp: [WP('Heavy bolt pistol', 4, 3, '3/4', 'Range 8", Piercing Crits 1'), WP('Chainsword', 5, 3, '4/5')],
    ab: [],
  },
  cha: {
    n: 'Plague Marine Champion',
    base: '32 mm',
    apl: 3,
    mv: 5,
    sv: 3,
    w: 15,
    wp: [WP('Plasma pistol', 4, 3, '3/5', 'Range 8", Piercing 1'), WP('Plague sword', 5, 3, '4/5', 'Severe, Poison, Toxic')],
    ab: [
      [
        "Grandfather's Blessing",
        'When an enemy with a Poison token within 7" of him loses wounds, he regains just as many (max. 3 per TP).',
      ],
    ],
  },
  bom: {
    n: 'Plague Marine Bombardier',
    base: '32 mm',
    apl: 3,
    mv: 5,
    sv: 3,
    w: 14,
    wp: [
      WP('Boltgun', 4, 3, '3/4', 'Poison, Severe (Plague Rounds)'),
      WP('Blight grenade', 4, 3, '2/4', 'Range 6", Blast 2", Saturate, Severe, Poison, Toxic'),
      WP('Fists', 4, 3, '3/4'),
    ],
    ab: [['Grenadier', "His blight grenades do not use up the team's two blight grenades; he hits 1 better and they gain Toxic."]],
  },
  ftr: {
    n: 'Plague Marine Fighter',
    base: '32 mm',
    apl: 3,
    mv: 5,
    sv: 3,
    w: 14,
    wp: [
      WP('Bolt pistol', 4, 3, '3/4', 'Range 8", Poison, Severe (Plague Rounds)'),
      WP('Flail of Corruption', 5, 3, '4/5', 'Brutal, Severe, Shock, Poison'),
    ],
    ab: [['Flail (1AP)', 'Inflicts D3+2 damage on each other operative visible to and within 2", rolled separately. On a D3 result of 3, an enemy operative also gains a Poison token. Counts as a Fight action.']],
  },
  hg: {
    n: 'Plague Marine Heavy Gunner',
    base: '32 mm',
    apl: 3,
    mv: 5,
    sv: 3,
    w: 14,
    wp: [
      WP('Plague spewer', 5, 2, '3/3', 'Range 7", Saturate, Severe, Torrent 2", Poison'),
      WP('Bolt pistol', 4, 3, '3/4', 'Range 8", Poison, Severe'),
    ],
    ab: [],
  },
  icn: {
    n: 'Plague Marine Icon Bearer',
    base: '32 mm',
    apl: 3,
    mv: 5,
    sv: 3,
    w: 14,
    wp: [WP('Bolt pistol', 4, 3, '3/4', 'Range 8", Poison, Severe'), WP('Plague knife', 5, 3, '3/4', 'Severe, Poison')],
    ab: [
      ['Icon Bearer', 'When determining control of a marker, treat his APL stat as 1 higher.'],
      ['Icon of Contagion', 'The Contagion ploy costs 0CP while he is in enemy territory.'],
    ],
  },
  mpc: {
    n: 'Malignant Plaguecaster',
    base: '32 mm',
    apl: 3,
    mv: 5,
    sv: 3,
    w: 14,
    wp: [
      WP('Entropy', 4, 3, '3/7', 'Psychic, Range 7", Saturate, Severe, Poison'),
      WP('Plague wind', 6, 3, '2/3', 'Psychic, Saturate, Severe, Torrent 1", Poison'),
      WP('Corrupted staff', 4, 3, '3/4', 'Psychic, Severe, Shock, Stun, Poison'),
    ],
    ab: [
      ['Poisonous Miasma (1AP)', 'One visible enemy within 7" gains a Poison token; if it already has one, it suffers 3 damage instead.'],
      [
        'Putrescent Vitality (1AP)',
        'A friendly operative within 3" regains wounds: roll 2D6, exactly 7 heals 7, otherwise the higher die. Once per TP.',
      ],
    ],
  },
};
/* tokens beside an operative's name: symbol and explanation */
const TOKS = {
  poison: ['☣', 'Poison token: suffers 1 damage at the start of each of its activations.'],
  banner: ['⚑', ''],
  g2: ['●●', 'Gore Tank full.'],
  g1: ['●○', 'Gore Tank half.'],
  g0: ['○○', 'Gore Tank empty: no Sanguavitae rule can be used until it is increased again.'],
  bleed: ['♦', 'Bleeding token (Inciter): a Goremonger within 8" can remove it during its activation or counteraction to increase its Gore Tank.'],
  blaze: ['♨', 'Blaze token: whenever it is activated it suffers D3 damage, then either rolls a D6 (removed on 3+) or takes −1 APL for that activation to remove it.'],
  doused: ['≈', 'Doused token: Sanctifier Blaze weapons shooting it have Seek; removed after such a weapon is used against it.'],
  apl: ['▲', '+1 APL until the rule that gave it ends (Mania, Incentivise).'],
  stun: ['✷', 'Stunned: −1 APL until the end of its next activation.'],
  cad: ['✚', 'Carries the Bloody Cadaver marker (Pick Up Marker).'],
  orator: ['✠', 'ORATOR: Sanctifiers within 3" (6" for the Confessor) benefit from the SERMON: Normal and Critical Dmg of 4 or more inflicts 1 less damage on them.'],
};
const tokStr = o => (o.tok || []).map(t => (TOKS[t] ? TOKS[t][0] : '')).join('');
let FAC = [
  [
    [
      'Astartes',
      'Two Shoot or two Fight actions in one activation (one of two shots must be a bolt weapon; a second heavy bolter or sniper shot costs 1 AP more). Can counteract whatever their order.',
    ],
    [
      'Chapter Tactics',
      'Primary: Aggressive. Secondary: Sharpshooter. The Sergeant (Chapter Veteran) also has Hardy; the Eliminator Sniper (Camo Cloak) has Stealthy. Tap a tactic to see what it does:' +
        CTD(['Aggressive', 'Sharpshooter', 'Hardy', 'Stealthy'], {
          Aggressive: 'primary',
          Sharpshooter: 'secondary',
          Hardy: 'Sergeant only',
          Stealthy: 'Sniper only',
        }),
    ],
  ],
  [
    ['Astartes', 'Two Shoot or two Fight actions in one activation; can counteract whatever their order.'],
    [
      'Poison',
      'Weapons with Poison give the target a Poison token when they damage it. A poisoned operative suffers 1 damage each time it is activated.',
    ],
    ['Toxic', '+1 to both Dmg stats against an enemy operative that had a Poison token at the start of the action.'],
    ['Disgustingly Resilient', 'Each attack dice that would inflict 3 or more damage: roll a D6, on 4+ the damage is reduced by 1.'],
  ],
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
    'Insignificant and Exposed terrain. Set up wholly within your territory, upright against terrain at least 2" tall, more than 2" from other equipment terrain and more than 1" from doors and access points. Operatives can move through a ladder as if it were not there (but not end on it) or climb it: once per action, climbing the terrain the ladder stands against counts as 1" vertical distance if the ladder stays within the operative\'s control range for the whole climb. In this example a ladder climb counts as 1" in total; all other conditions of the ladder and climbing rules still apply.',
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

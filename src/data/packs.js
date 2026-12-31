/* data/packs: Approved Ops packs (Crit/Tac/Kill Ops), Core Book missions, NPO cards, universal equipment, basic actions */
const KT_A = [
  [1, 2, 3, 4, 5],
  [1, 2, 4, 5, 6],
  [1, 3, 4, 6, 7],
  [2, 3, 5, 6, 8],
  [2, 4, 5, 7, 9],
  [2, 4, 6, 8, 10],
  [2, 4, 7, 9, 11],
  [2, 5, 7, 10, 12],
  [3, 5, 8, 10, 13],
  [3, 6, 8, 11, 14],
];
const KT_B = KT_A.map((r, i) => (i == 1 ? [1, 2, 3, 5, 6] : r));
const ARCH = ['Infiltration', 'Recon', 'Security', 'Seek & Destroy'];
const MISSIONS = {
  breach: ['Breach', 90, 'Victory if all NPOs are incapacitated. Defeat if all your operatives are incapacitated.', false, ['Incapacitate every NPO.', 'There is no mission action, the objective markers have no function, and the NPOs get no reinforcements.', 'You win as soon as all NPOs are incapacitated, and lose when all your operatives are.']],
  sabotage: ['Sabotage', 90, 'Victory if all objective markers are sabotaged. Defeat if all your operatives are incapacitated.', true, ['Sabotage every objective marker.', 'An operative that controls a marker performs the Sabotage action (1AP). Not in the first Turning Point, not within control range of an enemy operative, and once per marker. When half of the NPOs are incapacitated, reinforcements arrive in every Strategy phase.', 'You win as soon as all markers are sabotaged, and lose when all your operatives are incapacitated.']],
  escape: [
    'Escape',
    77,
    'The battle ends when none of your operatives are left in the killzone. Victory if more than half have escaped.',
    true,
    [
      'Get more than half of your operatives out of the killzone.',
      'An operative escapes when it moves completely over the killzone edge of the NPOs, the far edge behind their drop zone. Any move does it, no special action or AP is needed. Take the model off the table and tap “has escaped” in its activation. When half of the NPOs are incapacitated, reinforcements arrive in every Strategy phase.',
      'The battle ends when none of your operatives are left in the killzone. You win if more than half have escaped.',
    ],
  ],
};
const NPOC = {
  tb: ['Trooper, Brawler', 2, 6, '5+', 7, 'B'],
  tm: ['Trooper, Marksman', 2, 6, '5+', 7, 'M'],
  ub: ['Tough, Brawler', 2, 6, '4+', 10, 'B'],
  wm: ['Warrior, Marksman', 2, 6, '4+', 8, 'M'],
  hb: ['Heavy, Brawler', 3, 6, '3+', 14, 'B'],
  hm: ['Heavy, Marksman', 3, 6, '3+', 14, 'M'],
};
/* their weapons and rules (Core Book, Joint Ops): {wp: as in TD, x: note, two: action that is possible twice per activation, lo: loadouts (ui/npo-loadouts)} */
const NPOW = {
  tb: { wp: [['Blades', 'M', 4, 4, 3, 4, 'Ceaseless']] },
  tm: {
    wp: [
      ['Firearm', 'R', 4, 4, 2, 3, ''],
      ['Special weapon', 'R', 4, 4, 4, 5, 'Piercing 1'],
      ['Knife', 'M', 3, 4, 2, 3, ''],
    ],
    x: 'Only 1 in 3 Troopers (Marksman) can have the Special weapon.',
    lo: [
      ['Firearm + Knife', 0],
      ['Special weapon + Knife', 3, 'a special weapon'],
    ],
  },
  ub: { wp: [['Blades', 'M', 4, 4, 4, 5, 'Ceaseless']] },
  wm: {
    wp: [
      ['Firearm', 'R', 4, 4, 3, 4, ''],
      ['Knife', 'M', 3, 4, 2, 3, ''],
    ],
  },
  hb: { wp: [['Blades', 'M', 5, 3, 4, 5, 'Ceaseless']], x: 'Can perform two Fight actions during its activation.', two: 'fgt' },
  hm: {
    wp: [
      ['Firearm', 'R', 4, 3, 3, 4, ''],
      ['Knife', 'M', 4, 3, 3, 4, ''],
    ],
    x: 'Can perform two Shoot actions during its activation.',
    two: 'sht',
  },
};
/* the same datacard in the form of an operative of a kill team (TD), for the dice helper and the cards */
const npoTpl = (k, lo) => {
  const c = NPOC[k],
    w = NPOW[k];
  return c ? { k: 'npo', n: c[0], apl: c[1], mv: c[2], sv: parseInt(c[3], 10), w: c[4], wp: lo ? nloWps(k, lo.join(' + '), w.wp) : w.wp, opt: lo ? '' : w.x || '', ab: [] } : null;
};
const BEH = {
  B: {
    n: 'Brawler',
    can: 'fight or charge',
    ord: 'Engage if it can fight or charge during this activation, otherwise Conceal.',
    acts: [
      'Fight',
      'Charge the closest enemy operative, shortest route',
      'Reposition towards the closest enemy operative, seek cover',
      'Dash towards the closest enemy operative, seek cover',
    ],
    tgt: 'Fight target: wounded → holding an objective within control range → ready.',
  },
  M: {
    n: 'Marksman',
    can: 'shoot',
    ord: 'Engage if it can shoot, otherwise Conceal.',
    acts: [
      'Fall Back into cover, ideally with a valid target or line of sight to an objective',
      'Shoot',
      'Reposition into cover',
      'Dash into cover',
    ],
    tgt: 'Shoot target: not obscured → not in cover → holding an objective → closest → wounded → ready.',
  },
};
/* which example mission the "Play example game" buttons open: one per game mode, for player vs player one per mission pack,
   for Nemesis and Adversary Ops the one that belongs to the selected mission (nvs: each player has a Nemesis, nvsamb: a third party attacks both) */
const exScn = (mode, pack) => {
  const m = ML(mode);
  if (m === 'nvs') return NMIS[nmId()].set === 'no' ? 'nvs' : 'nvsamb';
  if (m !== 'pvp') return m;
  return { prelim: 'prelim', ao24: 'ao24', ao26: 'ao26' }[pack] || 'pvp';
};
const EQUIP = [
  [
    'ammo',
    'Ammo Cache',
    1,
    'Marker in your territory. Ammo Resupply (0AP): until the next Turning Point, this operative can re-roll one attack dice when shooting. Once per Turning Point.',
  ],
  ['razor', 'Razor Wire', 0, 'Exposed, Obstructing terrain in your territory. Crossing it costs an additional 1".'],
  [
    'comms',
    'Comms Device',
    0,
    'Marker in your territory. While a friendly operative controls it, that operative\'s SUPPORT rules reach 3" further for friendly operatives.',
  ],
  [
    'mines',
    'Mines',
    1,
    'Marker in your territory. The first operative (either side) that comes within its control range suffers D3+3 damage.',
  ],
  ['lbar', 'Light Barricades (2x)', 0, 'Light terrain in your territory.'],
  ['hbar', 'Heavy Barricade', 0, 'Heavy terrain within 4" of your drop zone.'],
  ['ladder', 'Ladders (2x)', 0, 'Against terrain at least 2" tall. Once per action, climbing it counts as 1".'],
  ['pbar', 'Portable Barricade', 0, 'Portable Light cover, +1 to the save (max. 2+). Moving it along costs 1AP.'],
  ['smoke', 'Utility: Smoke Grenade', 2, '1AP action, creates a smoke area.'],
  [
    'stun',
    'Utility: Stun Grenade',
    2,
    '1AP action: enemy operatives within 6" and all within 1" of them take a stun test; on a 3+ (2+ against valid targets) APL −1.',
  ],
  /* the fifth field is the weapon that every operative of the team can use while uses are left */
  ['frag', 'Explosive: Frag Grenade', 2, 'Ranged 6", Blast 2", Saturate, 4 dice 4+, damage 2/4.', ['Frag grenade', 'R', 4, 4, 2, 4, 'Range 6", Blast 2", Saturate']],
  ['krak', 'Explosive: Krak Grenade', 2, 'Ranged 6", Piercing 1, Saturate, 4 dice 4+, damage 4/5.', ['Krak grenade', 'R', 4, 4, 4, 5, 'Range 6", Piercing 1, Saturate']],
  [
    'breach',
    'Breaching Charge',
    1,
    'Once per battle: Breach action costs 1 less AP (minimum 1AP), even without a breach marker on the datacard.',
  ],
];
const BASEACT = [
  ['rep', 'Reposition', 1],
  ['dash', 'Dash', 1],
  ['fb', 'Fall Back', 2],
  ['chg', 'Charge', 1],
  ['sht', 'Shoot', 1],
  ['fgt', 'Fight', 1],
  ['pick', 'Pick Up Marker', 1],
  ['place', 'Place Marker', 1],
  ['mis', 'Mission action', 1],
];

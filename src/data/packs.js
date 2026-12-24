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
const PACKS = {
  ao24: {
    n: 'Approved Ops 2024',
    url: 'the-rules/the-missions',
    kill: KT_A,
    prim: true,
    cards: false,
    scout: true,
    crit: [
      ['Secure', 'From TP2: 1VP if you have secured markers, +1VP if you have secured more than your opponent.'],
      ['Loot', 'VP for Loot actions, max. 2VP per Turning Point.'],
      ['Transmission', 'Initiate Transmission on markers; VP for controlled transmitting markers, +1VP if more than your opponent.'],
      ['Upload', 'Place your upload points on markers and remove enemy ones; from TP2, VP once from a marker with your points.'],
      ['Intel', 'Compile Intel adds intel points (can be picked up from TP2); at the end, VP equal to the intel on controlled markers.'],
      [
        'Extraction',
        'Search markers; the last one searched becomes the extraction marker. Searches score 1 or 2VP; controlling the extraction marker scores 1VP per Turning Point (2VP at the end of TP4).',
      ],
      [
        'Sabotage',
        'Sabotage an objective wholly within enemy territory: 1VP; at the end of the Turning Point, VP for controlling your centreline objective, max. 2.',
      ],
      [
        'Power Surge',
        'From TP2, alternate “surging” objectives; 1VP each for diverting, for controlling the surge objective and for the majority, max. 2 per Turning Point.',
      ],
      [
        'Coordinates',
        'Input Coordinates places your points; at the end, VP per marker with your points, 2VP on the enemy one, 1VP per marker with more points than your opponent.',
      ],
    ],
    tac: {
      Infiltration: [
        [
          'Surveillance',
          'see card',
          '1VP for surveilling a valid target wholly within enemy territory, 1VP for surviving the Turning Point with a Conceal order.',
        ],
        [
          'Implant',
          'see card',
          'Give up a damage die to implant an enemy operative: 1VP, plus 1VP at the end of the Turning Point if the implanting operative is alive.',
        ],
        [
          'Wiretap',
          'First Wiretap action',
          '1VP for enemy operatives that start or end within 2" of your Wiretap marker, 1VP for enemy operatives tied up there at the end of the Turning Point.',
        ],
      ],
      Recon: [
        [
          'Confirm Kill',
          'First incapacitated enemy operative',
          'Confirm Kill markers where enemy operatives fall; from TP2, VP per controlled marker (2VP for enemy operatives with 12+ wounds), max. 2VP per Turning Point.',
        ],
        [
          'Recover Items',
          'At the start of Set Up Operatives',
          'Your opponent places two of your item markers, you place one; VP for picked-up and controlled markers.',
        ],
        [
          'Plant Beacons',
          'First Plant Beacon action',
          'VP per Turning Point for beacons in your own territory (1VP) or enemy territory (2VP).',
        ],
      ],
      Security: [
        [
          'Contain',
          'First VP from this op',
          'From TP2, 1VP if no enemy operatives are within 6" of your drop zone, +1VP if none are in your territory.',
        ],
        [
          'Take Ground',
          'First VP from this op',
          'From TP2, VP for controlling terrain in enemy territory (on Volkus: strongholds and ruins).',
        ],
        [
          'Secure Centre',
          'First VP from this op',
          'From TP2, 1VP for more APL near the centre, 1VP for more APL on the centreline away from the centre.',
        ],
      ],
      'Seek & Destroy': [
        [
          'Overrun',
          'see card',
          '1VP if an operative incapacitates an enemy operative in its territory, +1VP if at least 3 APL of those operatives survive to the end of the Turning Point.',
        ],
        [
          'Storm Objectives',
          'see card',
          '1VP for storming an objective, 1VP for controlling a stormed objective at the end of the Turning Point.',
        ],
        ['Champion', 'Selected as a Strategic Gambit', 'Select a champion; 1VP per enemy operative it incapacitates, max. 2.'],
      ],
    },
  },
  ao26: {
    n: 'Approved Ops 2026',
    url: 'the-rules/approved-ops-2026',
    kill: KT_B,
    prim: true,
    cards: true,
    crit: [
      ['Secure', 'From TP2, at the end of each Turning Point: 1VP if you have secured any markers, +1VP if you have secured more than your opponent.'],
      ['Loot', '1VP per Loot action by your operatives, max. 2VP per Turning Point.'],
      ['Transmission', 'From TP2, at the end of each Turning Point: 1VP if you control any transmitting markers, +1VP if you control more of them than your opponent.'],
      ['Align Data-Spirits', '1VP per marker aligned to you this Turning Point, max. 2VP per Turning Point.'],
      ['Sacred Ground', 'At the end of each Turning Point: 1VP for each marker you control that you consecrated. 1VP per Desecrate action.'],
      ['Key Extraction', 'From TP2, at the end of each Turning Point: 1VP if you control more markers than your opponent. 1VP for Extract Key. At the end of the battle: 1VP if you contest your key marker, 2VP if you control it.'],
      ['Signal Pulse', '1–2VP per Direct Signal action (depending on controlled markers), +1VP per Turning Point for activated markers.'],
      [
        'Unlock Archeotech',
        '1VP per Turning Point for more markers, 1–2VP for the first Input Code, 2–3VP at the end for your unlock token.',
      ],
      ['Sequence Code', 'At the end, VP for the longest run of consecutive, different numbers in your code sequence.'],
    ],
    tac: {
      Infiltration: [
        [
          'Sabotage',
          'First Sabotage action',
          "From TP2, at the end of each Turning Point: 1VP for each of your sabotage markers (enemy territory, within 1\" of Heavy terrain) that isn't deactivated.",
        ],
        ['Place Devices', 'First Place Device action', 'From TP2, at the end of each Turning Point: 1VP per device marker within 4" of an enemy operative that contests an objective marker (a different one for each device).'],
        ['Intercept Enemy Plans', 'First Intercept action', 'At the end of each Turning Point: 1VP for each of your plan markers your operatives control. Then all are removed.'],
      ],
      Recon: [
        [
          'Scout Ahead',
          'First use of the gambit',
          'From TP2, at the end of each Turning Point: 1VP if both scouts are wholly within enemy territory, +1VP per scout within 4" of the enemy drop zone (not within enemy control range, more than 6" from each other). Max. 2VP per Turning Point.',
        ],
        ['Flare Signal', 'First use of the gambit', '1VP per fired flare marker, max. 2VP per Turning Point.'],
        ['Scan Enemy Position', 'First Scan Enemies action', 'From TP2, at the end of each Turning Point, remove scanner markers you control: 1VP for 6 or more scan points in total, 2VP for 8 or more.'],
      ],
      Security: [
        ['Seekers', 'First use of the gambit', 'At the end of each Turning Point: 1VP for each objective marker contested by a Seeker that isn\'t within enemy control range.'],
        ['Secure Perimeter', 'Reveal in TP2', 'From TP2, at the end of each Turning Point: 1VP if no enemy operatives are wholly within your territory, 1VP if your total APL within 1" of the centreline is greater than your opponent\'s.'],
        ['Ritual', 'First use of the gambit', 'From TP2, at the end of each Turning Point: 1VP if you control your ritual site marker, +1VP if no enemy operatives contest it.'],
      ],
      'Seek & Destroy': [
        ['Targeted for Elimination', 'First use of the gambit', '1VP per incapacitated marked target.'],
        ['Blood Rites', 'First use of the gambit', 'At the end of the battle: 1VP per blooded ceremony marker, +1VP for each that is also anointed.'],
        ['Trophies', 'First trophy placement', '1VP per Claim Trophy action, max. 2VP per Turning Point.'],
      ],
    },
  },
  ao25: {
    n: 'Approved Ops 2025',
    url: 'the-rules/approved-ops-2025',
    kill: KT_A,
    prim: true,
    cards: true,
    crit: [
      ['Secure', 'From TP2: 1VP if you have secured markers, +1VP if you have secured more than your opponent.'],
      ['Loot', '1VP per Loot action, max. 2VP per Turning Point.'],
      ['Transmission', 'From TP2, at the end of each Turning Point: 1VP if you control any transmitting markers, +1VP if you control more of them than your opponent.'],
      ['Orb', 'From TP2: 1VP per controlled marker without an orb token.'],
      ['Stake Claim', 'From TP2, at the end of each Turning Point: 1VP if you control more markers than your opponent, 1VP if your claim is true.'],
      ['Energy Cells', 'From TP2, at the end of each Turning Point: 1VP if you control more markers than your opponent. At the end of the battle: 1VP per marker your operatives are carrying.'],
      ['Download', "From TP2, at the end of each Turning Point: 1VP if you control more markers than your opponent (downloaded ones don't count). Download action: 1VP in TP3, 2VP in TP4."],
      ['Data', 'End of TP2 and TP3: 1VP if you performed more Compile Data actions this Turning Point than your opponent. Send Data (TP4): VP equal to the data points removed.'],
      ['Reboot', "From TP2: 1VP per controlled marker; inert markers don't count."],
    ],
    tac: {
      Infiltration: [
        [
          'Track Enemy',
          'see card',
          'Enemy operatives within 6" of an operative with a Conceal order are tracked; from TP2, 1VP per tracked enemy operative, bonus in TP4.',
        ],
        [
          'Plant Devices',
          'First Plant Device action',
          'Devices on controlled objectives; VP for devices on enemy and contested objectives, max. 2VP per Turning Point.',
        ],
        [
          'Steal Intelligence',
          'First incapacitated enemy operative',
          'From TP2, 1VP if you are carrying intelligence markers; at the end, 1VP per carried marker.',
        ],
      ],
      Recon: [
        [
          'Flank',
          'see card',
          'Divide the killzone into two flanks; from TP2, 1VP per flank in enemy territory you control with more APL (TP4 up to 2VP).',
        ],
        [
          'Retrieval',
          'see card',
          'Retrieve action (1AP) once per objective creates carried markers; 1VP per Retrieve, 1VP per carried marker at the end.',
        ],
        [
          'Scout Enemy Movement',
          'see card',
          'Operatives with a Conceal order observe visible, ready enemy operatives more than 6" away; from TP2, VP for observed enemy operatives, max. 2VP.',
        ],
      ],
      Security: [
        ['Envoy', 'see card', 'From TP2, select an operative: 1VP if it ends wholly within enemy territory, +1VP if it is unwounded.'],
        [
          'Plant Banner',
          'see card',
          'Once, place a banner (1AP) in enemy territory; from TP2, 1VP if it is there, +1VP if it is not contested.',
        ],
        [
          'Martyrs',
          'First friendly operative incapacitated on an objective',
          'Martyr tokens on contested markers from TP2 for 1VP (2VP if you control the marker), max. 2VP per Turning Point.',
        ],
      ],
      'Seek & Destroy': [
        [
          'Dominate',
          'First enemy operative you incapacitate',
          'Redeem Dominate tokens at the end of TP3 and TP4 for 1VP each, max. 3VP per Turning Point (errata Nov. 2026: two tokens for enemy operatives with 13+ wounds).',
        ],
        [
          'Sweep & Clear',
          'First enemy operative incapacitated on an objective or first Clear action',
          'From TP2, VP for cleared and swept markers, max. 2VP per Turning Point.',
        ],
        [
          'Rout',
          'First VP from this op',
          '1VP if you incapacitate an enemy operative near its drop zone (2VP if it has 12+ wounds), max. 2VP per Turning Point.',
        ],
      ],
    },
  },
  prelim: {
    n: 'Preliminary Ops (Core Book)',
    url: 'the-rules/the-missions',
    kill: KT_A,
    prim: false,
    cards: false,
    crit: [
      ['Secure', 'From TP2, at the end of each Turning Point: 1VP if you have secured any markers, +1VP if you have secured more than your opponent.'],
      ['Loot', '1VP per Loot action by your operatives, max. 2VP per Turning Point.'],
      ['Transmission', 'From TP2, at the end of each Turning Point: 1VP if you control any transmitting markers, +1VP if you control more of them than your opponent.'],
    ],
    tac: null,
  },
  joint: { n: 'Joint Ops (co-op against NPOs)', url: 'the-rules/the-missions', kill: KT_A, prim: false, cards: false, crit: [], tac: null },
};
const MISSIONS = {
  breach: ['Breach', 90, 'Victory if all NPOs are incapacitated. Defeat if all your operatives are incapacitated.', false],
  sabotage: ['Sabotage', 90, 'Victory if all objective markers are sabotaged. Defeat if all your operatives are incapacitated.', true],
  escape: [
    'Escape',
    77,
    'The battle ends when none of your operatives are left in the killzone. Victory if more than half have escaped.',
    true,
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
/* their weapons and rules (Core Book, Joint Ops): {wp: as in TD, x: note, two: action that is possible twice per activation} */
const NPOW = {
  tb: { wp: [['Blades', 'M', 4, 4, 3, 4, 'Ceaseless']] },
  tm: {
    wp: [
      ['Firearm', 'R', 4, 4, 2, 3, ''],
      ['Special weapon', 'R', 4, 4, 4, 5, 'Piercing 1'],
      ['Knife', 'M', 3, 4, 2, 3, ''],
    ],
    x: 'Only 1 in 3 Troopers (Marksman) can have the Special weapon.',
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
const npoTpl = k => {
  const c = NPOC[k],
    w = NPOW[k];
  return c ? { k: 'npo', n: c[0], apl: c[1], mv: c[2], sv: parseInt(c[3], 10), w: c[4], wp: w.wp, opt: w.x || '', ab: [] } : null;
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
/* which example mission the "Play example game" buttons open: one per game mode, for player vs player one per mission pack */
const exScn = (mode, pack) => {
  const m = ML(mode);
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

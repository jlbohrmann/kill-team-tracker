/* packs/ao24: Approved Ops 2024: short texts of the ops; mission action and VP are entered by hand */
addPack('ao24', {
  sh: 'AO 2024',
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
});

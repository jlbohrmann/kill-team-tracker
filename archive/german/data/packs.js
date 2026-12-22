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
      ['Secure', 'Ab TP2: 1 VP, wenn ihr gesicherte Marker habt, +1 VP, wenn ihr mehr gesichert habt als der Gegner.'],
      ['Loot', 'VP für Loot-Aktionen, max. 2 VP pro TP.'],
      ['Transmission', 'Initiate Transmission auf Markern; VP für kontrollierte sendende Marker, +1 VP bei mehr als der Gegner.'],
      ['Upload', 'Eigene Upload-Punkte auf Marker setzen und gegnerische entfernen; ab TP2 einmal VP von einem Marker mit euren Punkten.'],
      ['Intel', 'Compile Intel fügt Intel-Punkte hinzu (ab TP2 aufnehmbar); am Ende VP gleich dem Intel auf kontrollierten Markern.'],
      [
        'Extraction',
        'Marker durchsuchen, der zuletzt durchsuchte wird Extraction-Marker; Suchen bringen 1 bzw. 2 VP, Kontrolle des Extraction-Markers 1 VP pro TP (2 VP am Ende von TP4).',
      ],
      ['Sabotage', 'Ein Ziel ganz im gegnerischen Gebiet sabotieren: 1 VP; am TP-Ende VP für Kontrolle eures Mittellinien-Ziels, max. 2.'],
      [
        'Power Surge',
        'Ab TP2 abwechselnd Ziele „surgen“; je 1 VP fürs Umleiten, für Kontrolle des Surge-Ziels und für die Mehrheit, max. 2 pro TP.',
      ],
      [
        'Coordinates',
        'Input Coordinates setzt eure Punkte; am Ende VP pro Marker mit euren Punkten, 2 VP auf dem gegnerischen, 1 VP pro Marker mit mehr Punkten als der Gegner.',
      ],
    ],
    tac: {
      Infiltration: [
        [
          'Surveillance',
          'siehe Karte',
          '1 VP für Überwachung eines gültigen Ziels ganz im gegnerischen Gebiet, 1 VP fürs Überleben des TP mit Conceal-Order.',
        ],
        [
          'Implant',
          'siehe Karte',
          'Einen Schadenswürfel aufgeben, um einen Gegner zu implantieren: 1 VP, dazu 1 VP am TP-Ende, wenn der implantierende Operator lebt.',
        ],
        [
          'Wiretap',
          'Erste Wiretap-Aktion',
          '1 VP für Gegner, die bis 2" von eurem Wiretap-Marker starten oder enden, 1 VP für gebundene Gegner dort am TP-Ende.',
        ],
      ],
      Recon: [
        [
          'Confirm Kill',
          'Erster ausgeschalteter Gegner',
          'Confirm-Kill-Marker, wo Gegner fallen; ab TP2 VP pro kontrolliertem Marker (2 VP bei Gegnern ab 12 W), max. 2 VP pro TP.',
        ],
        [
          'Recover Items',
          'Zu Beginn von Set Up Operatives',
          'Der Gegner platziert zwei eurer Item-Marker, ihr einen; VP für aufgenommene und kontrollierte Marker.',
        ],
        ['Plant Beacons', 'Erste Plant-Beacon-Aktion', 'VP pro TP für Beacons im eigenen (1 VP) oder gegnerischen Gebiet (2 VP).'],
      ],
      Security: [
        [
          'Contain',
          'Erste VP aus dieser Op',
          'Ab TP2 1 VP, wenn keine Gegner bis 6" von eurer Drop Zone stehen, +1 VP, wenn keine in eurem Gebiet sind.',
        ],
        [
          'Take Ground',
          'Erste VP aus dieser Op',
          'Ab TP2 VP für Kontrolle von Gelände im gegnerischen Gebiet (auf Volkus Strongholds und Ruinen).',
        ],
        [
          'Secure Centre',
          'Erste VP aus dieser Op',
          'Ab TP2 1 VP für mehr APL nahe der Mitte, 1 VP für mehr APL an der Mittellinie abseits der Mitte.',
        ],
      ],
      'Seek & Destroy': [
        [
          'Overrun',
          'siehe Karte',
          '1 VP, wenn ein Operator einen Gegner in dessen Gebiet ausschaltet, +1 VP, wenn mindestens 3 APL dieser Operatoren das TP-Ende erleben.',
        ],
        ['Storm Objectives', 'siehe Karte', '1 VP fürs Stürmen eines Ziels, 1 VP für Kontrolle eines gestürmten Ziels am TP-Ende.'],
        ['Champion', 'Bestimmung als Strategic Gambit', 'Champion bestimmen; 1 VP pro Gegner, den er ausschaltet, max. 2.'],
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
      ['Secure', 'Ab TP2: VP, wenn ihr gesicherte Marker habt, +1 VP, wenn ihr mehr gesichert habt als der Gegner.'],
      ['Loot', '1 VP pro Loot-Aktion eurer Operatoren, max. 2 VP pro TP.'],
      ['Transmission', 'Ab TP2: VP für kontrollierte sendende Marker, +1 VP, wenn ihr mehr kontrolliert als der Gegner.'],
      ['Align Data-Spirits', '1 VP pro Marker, der in diesem TP auf euch ausgerichtet ist, max. 2 VP pro TP.'],
      ['Sacred Ground', 'VP für kontrollierte geweihte Marker und 1 VP pro Desecrate-Aktion.'],
      ['Key Extraction', '1 VP für mehr kontrollierte Marker, 1 VP pro Extract-Key-Aktion, 1–2 VP am Ende für den Key-Marker.'],
      ['Signal Pulse', '1–2 VP pro Direct-Signal-Aktion (je nach kontrollierten Markern), +1 VP pro TP für aktivierte Marker.'],
      ['Unlock Archeotech', '1 VP pro TP für mehr Marker, 1–2 VP für den ersten Input Code, 2–3 VP am Ende für euren Unlock-Token.'],
      ['Sequence Code', 'Am Ende VP für die längste Folge aufeinanderfolgender, verschiedener Zahlen in eurer Code-Sequenz.'],
    ],
    tac: {
      Infiltration: [
        [
          'Sabotage',
          'Erste Sabotage-Aktion',
          'Sabotage-Marker nahe Heavy-Terrain im gegnerischen Gebiet; 1 VP pro TP je Marker, der nicht deaktiviert wurde.',
        ],
        ['Place Devices', 'Erste Place-Device-Aktion', 'VP für Geräte nahe umkämpfter gegnerischer Ziele.'],
        ['Intercept Enemy Plans', 'Erste Intercept-Aktion', 'Plan-Marker bringen am Ende jedes TP VP, wenn ihr sie kontrolliert.'],
      ],
      Recon: [
        [
          'Scout Ahead',
          'Erster Einsatz des Gambits',
          'VP für Scouts im gegnerischen Gebiet oder nahe der gegnerischen Drop Zone, max. 2 VP pro TP.',
        ],
        ['Flare Signal', 'Erster Einsatz des Gambits', '1 VP pro abgefeuertem Flare-Marker, max. 2 VP pro TP.'],
        ['Scan Enemy Position', 'Erste Scan-Enemies-Aktion', '1–2 VP für Scan-Punkte auf Scanner-Markern, die ihr entfernt.'],
      ],
      Security: [
        ['Seekers', 'Erster Einsatz des Gambits', 'VP für Ziele, die eure Seekers umkämpfen.'],
        ['Secure Perimeter', 'Aufdecken in TP2', 'VP, wenn keine Gegner in eurem Gebiet stehen, und für Präsenz an der Mittellinie.'],
        ['Ritual', 'Erster Einsatz des Gambits', 'VP für kontrollierte, nicht umkämpfte Ritual-Site-Marker.'],
      ],
      'Seek & Destroy': [
        ['Targeted for Elimination', 'Erster Einsatz des Gambits', '1 VP pro ausgeschaltetem markierten Ziel.'],
        ['Blood Rites', 'Erster Einsatz des Gambits', 'Am Ende VP für Ceremony-Marker, die „blooded“ und „anointed“ sind.'],
        ['Trophies', 'Erste Trophäen-Platzierung', '1 VP pro Claim-Trophy-Aktion, max. 2 VP pro TP.'],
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
      ['Secure', 'Ab TP2: 1 VP, wenn ihr gesicherte Marker habt, +1 VP, wenn ihr mehr gesichert habt als der Gegner.'],
      ['Loot', '1 VP pro Loot-Aktion, max. 2 VP pro TP.'],
      ['Transmission', 'VP für kontrollierte sendende Marker, +1 VP bei mehr als der Gegner.'],
      ['Orb', 'Ab TP2: 1 VP pro kontrolliertem Marker ohne Orb-Token.'],
      ['Stake Claim', 'Ab TP2: VP für mehr Marker als der Gegner, +1 VP, wenn eure angesagte Claim zutrifft.'],
      ['Energy Cells', 'VP für mehr Marker pro TP, +1 VP pro getragenem Marker am Ende.'],
      ['Download', 'VP für mehr Marker (heruntergeladene zählen nicht) plus VP fürs Herunterladen in TP3 und TP4.'],
      ['Data', 'VP aus Compile-Data- gegen Send-Data-Aktionen plus VP gleich den entfernten Data-Punkten.'],
      ['Reboot', 'Ab TP2: 1 VP pro kontrolliertem Marker, inerte Marker zählen nicht.'],
    ],
    tac: {
      Infiltration: [
        [
          'Track Enemy',
          'siehe Karte',
          'Gegner bis 6" von einem Conceal-Operator werden getrackt; ab TP2 1 VP pro getracktem Gegner, Bonus in TP4.',
        ],
        [
          'Plant Devices',
          'Erste Plant-Device-Aktion',
          'Geräte auf kontrollierten Zielen; VP für Geräte auf gegnerischen und umkämpften Zielen, max. 2 VP pro TP.',
        ],
        [
          'Steal Intelligence',
          'Erster ausgeschalteter Gegner',
          'Ab TP2 1 VP, wenn ihr Intelligence-Marker tragt; am Ende 1 VP pro getragenem Marker.',
        ],
      ],
      Recon: [
        [
          'Flank',
          'siehe Karte',
          'Spielfeld in zwei Flanken teilen; ab TP2 1 VP pro Flanke, die ihr im gegnerischen Gebiet mit mehr APL kontrolliert (TP4 bis 2 VP).',
        ],
        [
          'Retrieval',
          'siehe Karte',
          'Retrieve-Aktion (1AP) einmal pro Ziel erzeugt getragene Marker; 1 VP pro Retrieve, 1 VP pro getragenem Marker am Ende.',
        ],
        [
          'Scout Enemy Movement',
          'siehe Karte',
          'Conceal-Operatoren beobachten sichtbare, bereite Gegner über 6"; ab TP2 VP für beobachtete Gegner, max. 2 VP.',
        ],
      ],
      Security: [
        [
          'Envoy',
          'siehe Karte',
          'Ab TP2 einen Operator bestimmen: 1 VP, wenn er ganz im gegnerischen Gebiet endet, +1 VP, wenn er unverwundet ist.',
        ],
        [
          'Plant Banner',
          'siehe Karte',
          'Einmal ein Banner (1AP) im gegnerischen Gebiet setzen; ab TP2 1 VP, wenn es dort steht, +1 VP, wenn es nicht umkämpft ist.',
        ],
        [
          'Martyrs',
          'Erster eigener Ausfall auf einem Ziel',
          'Martyr-Tokens auf umkämpften Markern ab TP2 für 1 VP (2 VP, wenn ihr den Marker kontrolliert), max. 2 VP pro TP.',
        ],
      ],
      'Seek & Destroy': [
        [
          'Dominate',
          'Erster Gegner, den ihr ausschaltet',
          'Dominate-Tokens am Ende von TP3 und TP4 für je 1 VP einlösen, max. 3 VP pro TP (Errata Nov. 2026: zwei Tokens für Gegner mit 13+ Wunden).',
        ],
        [
          'Sweep & Clear',
          'Erster Gegner auf einem Ziel ausgeschaltet oder erste Clear-Aktion',
          'Ab TP2 VP für geräumte und gesäuberte Marker, max. 2 VP pro TP.',
        ],
        [
          'Rout',
          'Erste VP aus dieser Op',
          '1 VP, wenn ihr einen Gegner nahe seiner Drop Zone ausschaltet (2 VP ab 12 Wunden), max. 2 VP pro TP.',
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
      ['Secure', 'VP für gesicherte Marker und dafür, mehr gesichert zu haben als der Gegner.'],
      ['Loot', 'VP für Loot-Aktionen.'],
      ['Transmission', 'VP für kontrollierte sendende Marker.'],
    ],
    tac: null,
  },
  joint: { n: 'Joint Ops (Koop gegen NPOs)', url: 'the-rules/the-missions', kill: KT_A, prim: false, cards: false, crit: [], tac: null },
};
const MISSIONS = {
  breach: ['Breach', 90, 'Sieg, wenn alle NPOs ausgeschaltet sind. Niederlage, wenn alle eure Operatoren ausgeschaltet sind.', false],
  sabotage: ['Sabotage', 90, 'Sieg, wenn alle Ziel-Marker sabotiert sind. Niederlage, wenn alle eure Operatoren ausgeschaltet sind.', true],
  escape: [
    'Escape',
    77,
    'Die Schlacht endet, wenn keine eurer Operatoren mehr in der Killzone sind. Sieg, wenn mehr als die Hälfte entkommen ist.',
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
const BEH = {
  B: {
    n: 'Brawler',
    ord: 'Engage, wenn es in dieser Aktivierung kämpfen oder chargen kann, sonst Conceal.',
    acts: [
      'Fight',
      'Charge auf den nächsten Gegner, kürzester Weg',
      'Reposition zum nächsten Gegner, Deckung suchen',
      'Dash zum nächsten Gegner, Deckung suchen',
    ],
    tgt: 'Fight-Ziel: verwundet → hält ein Ziel in Kontrollreichweite → bereit.',
  },
  M: {
    n: 'Marksman',
    ord: 'Engage, wenn es schießen kann, sonst Conceal.',
    acts: [
      'Fall Back in Deckung, möglichst mit gültigem Ziel oder Sicht auf ein Ziel',
      'Shoot',
      'Reposition in Deckung',
      'Dash in Deckung',
    ],
    tgt: 'Shoot-Ziel: nicht obscured → nicht in Deckung → hält ein Ziel → am nächsten → verwundet → bereit.',
  },
};
const EQUIP = [
  [
    'ammo',
    'Ammo Cache',
    1,
    'Marker im eigenen Gebiet. Ammo Resupply (0AP): Bis zum nächsten TP darf dieser Operator beim Schießen einen Angriffswürfel neu würfeln. Einmal pro TP.',
  ],
  ['razor', 'Razor Wire', 0, 'Exposed-, Obstructing-Terrain im eigenen Gebiet. Überqueren kostet 1" extra.'],
  [
    'comms',
    'Comms Device',
    0,
    'Marker im eigenen Gebiet. Kontrolliert ihn ein eigener Operator, reichen seine SUPPORT-Regeln für eigene Operatoren 3" weiter.',
  ],
  [
    'mines',
    'Mines',
    1,
    'Marker im eigenen Gebiet. Der erste Operator (beider Seiten), in dessen Kontrollreichweite er kommt, nimmt W3+3 Schaden.',
  ],
  ['lbar', 'Light Barricades (2x)', 0, 'Light-Terrain im eigenen Gebiet.'],
  ['hbar', 'Heavy Barricade', 0, 'Heavy-Terrain bis 4" von der eigenen Drop Zone.'],
  ['ladder', 'Ladders (2x)', 0, 'An Terrain ab 2" Höhe. Einmal pro Aktion zählt der Aufstieg als 1".'],
  ['pbar', 'Portable Barricade', 0, 'Tragbare Light-Deckung, +1 auf den Save (max. 2+). Mitbewegen kostet 1AP.'],
  ['smoke', 'Utility: Smoke Grenade', 2, '1AP-Aktion, erzeugt einen Rauchbereich.'],
  [
    'stun',
    'Utility: Stun Grenade',
    2,
    '1AP-Aktion: Gegner bis 6" und alle bis 1" daneben machen einen Stun-Test, ab 3+ (gegen gültige Ziele ab 2+) APL −1.',
  ],
  ['frag', 'Explosive: Frag Grenade', 2, 'Fernkampf 6", Blast 2", Saturate, 4 Würfel 4+, Schaden 2/4.'],
  ['krak', 'Explosive: Krak Grenade', 2, 'Fernkampf 6", Piercing 1, Saturate, 4 Würfel 4+, Schaden 4/5.'],
  [
    'breach',
    'Breaching Charge',
    1,
    'Einmal pro Schlacht: Breach-Aktion für 1AP weniger (mindestens 1AP), auch ohne Breach Marker auf der Datenkarte.',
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
  ['mis', 'Missionsaktion', 1],
];

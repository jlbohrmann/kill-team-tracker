/* example/05-data: Datacards, faction rules, equipment, terrain and marker texts */
/* ---------- datacards (own summaries of the official team rules) ---------- */
const WP = (n, a, h, d, r) => ({ n, a, h, d, r: r || '' });
const DC = {
  sgt: {
    n: 'Intercessor Sergeant',
    apl: 3,
    mv: 6,
    sv: 3,
    w: 15,
    wp: [WP('Bolt rifle', 4, 3, '3/4', 'Piercing Crits 1'), WP('Chainsword', 4, 3, '4/5')],
    ab: [
      ['Doctrine Warfare', 'Je einmal pro Schlacht: Combat Doctrine mit Devastator bzw. mit Tactical kostet 0CP.'],
      ['Chapter Veteran', 'Er bekommt eine zusätzliche Chapter Tactic. Hier: Hardy (Verteidigungswürfe ab 5 sind kritische Saves).'],
    ],
  },
  grn: {
    n: 'Assault Intercessor Grenadier',
    apl: 3,
    mv: 6,
    sv: 3,
    w: 14,
    wp: [
      WP('Heavy bolt pistol', 4, 3, '3/4', 'Range 8", Piercing Crits 1'),
      WP('Chainsword', 5, 3, '4/5'),
      WP('Frag-Granate', 4, 3, '2/4', 'Range 6", Blast 2", Saturate'),
      WP('Krak-Granate', 4, 3, '4/5', 'Range 6", Piercing 1, Saturate'),
    ],
    ab: [
      ['Grenadier', 'Seine Frag- und Krak-Granaten verbrauchen nicht die Granaten des Teams, und er trifft damit 1 besser (3+ statt 4+).'],
    ],
  },
  snp: {
    n: 'Eliminator Sniper',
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
      ['Camo Cloak', 'Saturate wirkt nicht gegen ihn, und er hat die Chapter Tactic Stealthy.'],
      ['Optics (1AP)', 'Bis zu seiner nächsten Aktivierung sind Gegner, auf die er schießt, nicht obscured.'],
    ],
  },
  hvy: {
    n: 'Heavy Intercessor Gunner',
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
    apl: 3,
    mv: 6,
    sv: 3,
    w: 14,
    wp: [WP('Heavy bolt pistol', 4, 3, '3/4', 'Range 8", Piercing Crits 1'), WP('Chainsword', 5, 3, '4/5')],
    ab: [],
  },
  cha: {
    n: 'Plague Marine Champion',
    apl: 3,
    mv: 5,
    sv: 3,
    w: 15,
    wp: [WP('Plasma pistol', 4, 3, '3/5', 'Range 8", Piercing 1'), WP('Plague sword', 5, 3, '4/5', 'Severe, Poison, Toxic')],
    ab: [
      [
        "Grandfather's Blessing",
        'Verliert ein Gegner mit Gift-Token bis 7" von ihm Wunden, erhält er ebenso viele zurück (max. 3 pro TP).',
      ],
    ],
  },
  bom: {
    n: 'Plague Marine Bombardier',
    apl: 3,
    mv: 5,
    sv: 3,
    w: 14,
    wp: [
      WP('Boltgun', 4, 3, '3/4', 'Poison, Severe (Plague Rounds)'),
      WP('Blight-Granate', 4, 3, '2/4', 'Range 6", Blast 2", Saturate, Severe, Poison, Toxic'),
      WP('Fists', 4, 3, '3/4'),
    ],
    ab: [['Grenadier', 'Seine Blight-Granaten verbrauchen nicht die zwei des Teams; er trifft 1 besser und sie haben Toxic.']],
  },
  ftr: {
    n: 'Plague Marine Fighter',
    apl: 3,
    mv: 5,
    sv: 3,
    w: 14,
    wp: [
      WP('Bolt pistol', 4, 3, '3/4', 'Range 8", Poison, Severe (Plague Rounds)'),
      WP('Flail of Corruption', 5, 3, '4/5', 'Brutal, Severe, Shock, Poison'),
    ],
    ab: [['Flail (1AP)', 'Schwingt den Flegel: Schaden an allen anderen sichtbaren Operatoren bis 2".']],
  },
  hg: {
    n: 'Plague Marine Heavy Gunner',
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
    apl: 3,
    mv: 5,
    sv: 3,
    w: 14,
    wp: [WP('Bolt pistol', 4, 3, '3/4', 'Range 8", Poison, Severe'), WP('Plague knife', 5, 3, '3/4', 'Severe, Poison')],
    ab: [
      ['Icon Bearer', 'Zählt als APL +1, wenn ermittelt wird, wer einen Marker kontrolliert.'],
      ['Icon of Contagion', 'Der Ploy Contagion kostet 0CP, solange er im gegnerischen Gebiet ist.'],
    ],
  },
  mpc: {
    n: 'Malignant Plaguecaster',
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
      [
        'Poisonous Miasma (1AP)',
        'Ein sichtbarer Gegner bis 7" erhält einen Gift-Token; hat er schon einen, erleidet er stattdessen 3 Schaden.',
      ],
      [
        'Putrescent Vitality (1AP)',
        'Ein eigener Operator bis 3" heilt: 2W6 würfeln, genau 7 heilt 7, sonst so viel wie der höhere Würfel. Einmal pro TP.',
      ],
    ],
  },
};
const FAC = [
  [
    [
      'Astartes',
      'Zwei Shoot- oder zwei Fight-Aktionen pro Aktivierung (einer von zwei Schüssen mit einer Bolt-Waffe; ein zweiter Schuss mit Heavy bolter oder Scharfschützengewehr kostet 1 AP mehr). Darf mit jeder Order counteracten.',
    ],
    [
      'Chapter Tactics',
      'Primär: Aggressive. Sekundär: Sharpshooter. Der Sergeant (Chapter Veteran) hat zusätzlich Hardy; der Eliminator Sniper (Camo Cloak) hat Stealthy. Tippe eine Tactic an, um zu sehen, was sie bewirkt:' +
        CTD(['Aggressive', 'Sharpshooter', 'Hardy', 'Stealthy'], {
          Aggressive: 'primär',
          Sharpshooter: 'sekundär',
          Hardy: 'nur Sergeant',
          Stealthy: 'nur Sniper',
        }),
    ],
  ],
  [
    ['Astartes', 'Zwei Shoot- oder zwei Fight-Aktionen pro Aktivierung; darf mit jeder Order counteracten.'],
    [
      'Gift (Poison)',
      'Waffen mit Poison geben dem Ziel einen Gift-Token, wenn sie Schaden machen. Ein vergifteter Operator erleidet bei jeder Aktivierung 1 Schaden.',
    ],
    ['Toxic', '+1 auf beide Schadenswerte gegen Ziele mit Gift-Token.'],
    ['Disgustingly Resilient', 'Jeder Angriffswürfel mit 3 oder mehr Schaden: W6 würfeln, ab 4 sinkt der Schaden um 1.'],
  ],
];
const EQD = {
  pbar: [
    'Portable Barricade',
    'Universelle Ausrüstung · Angels of Death',
    'Light-Gelände mit zwei Zusatzmerkmalen. <b>Protective:</b> Wer davon Deckung hat, verbessert seinen Save um 1 (3+ wird 2+). <b>Portable:</b> Deckung gibt sie nur einem Operator, der direkt daran steht, mit dem Schild zwischen ihm und dem Schützen. Mit der Aktion Move with Barricade (1AP) kann man sie mitnehmen.',
  ],
  mine: [
    'Minen (Mines)',
    'Universelle Ausrüstung · Plague Marines',
    'Wird ganz im eigenen Gebiet platziert. Der erste Operator, egal von welcher Seite, der in ihre Kontrollreichweite (1") kommt, erleidet W3+3 Schaden, danach werden die Minen entfernt. Deshalb lenken die Plague Marines ihre eigenen Operatoren darum herum.',
  ],
  ladder: [
    'Leitern (Ladders)',
    'Universelle Ausrüstung · Plague Marines',
    'Insignificant- und Exposed-Gelände. Wird ganz im eigenen Gebiet aufrecht an mindestens 2" hohem Gelände aufgestellt, mehr als 2" von anderem Ausrüstungsgelände und mehr als 1" von Türen und Zugangspunkten. Operatoren können durch eine Leiter hindurchziehen, als wäre sie nicht da (aber nicht darauf enden), oder daran klettern: Einmal pro Aktion zählt das Erklettern des Geländes, an dem die Leiter steht, als 1" Höhe, wenn die Leiter während des ganzen Kletterns in Kontrollreichweite des Operators bleibt. <i>Offiziell nicht geklärt: Die Grundregeln zählen jedes Klettern mindestens als 2". Dieses Beispiel wendet beides an (Leiter-Klettern = 2"); manche Turniere zählen 1".</i>',
  ],
  banner: [
    'Banner (Plant Banner)',
    'Tac-Op-Marker · Angels of Death',
    'Wird mit der Aktion Plant Banner (1AP) ganz im gegnerischen Gebiet und mehr als 5" von den neutralen Kanten (oben und unten) gesetzt. Ab TP2: 1VP am Ende jedes TP, wenn die Angels of Death es kontrollieren, 2VP, wenn es zusätzlich kein Gegner bestreitet.',
  ],
  flies: [
    'Cloud of Flies',
    'Strategy-Ploy-Marker · Plague Marines',
    'Ein Plague Marine ganz bis 1" um diesen Marker ist obscured, wenn der Schütze mehr als 3" entfernt ist. Wird im nächsten Ready-Schritt entfernt.',
  ],
};
const TRD = {
  stronghold: ['Stronghold', 'Obere Ebene: Vantage (und Ceiling). Tür: Accessible. Wände: Heavy.'],
  strongholdB: ['Stronghold B', 'Wie der andere Stronghold, dazu eine höchste Ebene. Obere Ebenen: Vantage. Wände: Heavy.'],
  large: ['Große Ruine', 'Obere Ebene: Vantage. Wände: Heavy.'],
  small: ['Kleine Ruine', 'Heavy.'],
  heavy: ['Heavy Rubble', 'Heavy: gibt Deckung und kann Ziele dahinter obscured machen.'],
  light: ['Light Rubble', 'Light: gibt einem Operator direkt dahinter Deckung, macht aber nie obscured.'],
  sterr: ['Stronghold-Gelände', 'Ein einzelnes Teil aus dem Stronghold-Bausatz. Heavy für Deckung.'],
};
const VOLKUS =
  '<b>Volkus-Regeln:</b> Condensed Stronghold (Blast-, Torrent- und Devastating-Waffen haben Lethal 5+ gegen Ziele ganz im Stronghold), Garrisoned Stronghold (wer ganz im Stronghold steht, löst beim Zurückschlagen gegen einen Angreifer von draußen zuerst auf), Door Fight (Nahkampf durch eine Tür gegen einen Gegner bis 2" auf der anderen Seite).';
const MKD = {
  g: [
    'Heim-Marker der Angels of Death',
    'Liegt ganz im Gebiet der Angels of Death (linke Hälfte), also ist es ihr Marker. Für Sweep & Clear ist er das „gegnerische Ziel“ der Plague Marines.',
  ],
  k: ['Zentraler Marker', 'Auf der Mittellinie im Stronghold A, erreichbar durch dessen Tür. Beide Teams wollen ihn.'],
  or: ['Heim-Marker der Plague Marines', 'Liegt ganz im Gebiet der Plague Marines (rechte Hälfte), neben Ruine D.'],
};
const SECURE =
  '<b>Crit Op Secure:</b> Secure (1AP) an einem Marker, den du kontrollierst, nicht in TP1 und nicht in Kontrollreichweite eines Gegners: Der Marker bleibt von dir gesichert, bis der Gegner ihn sichert. Du kontrollierst einen Marker, wenn die APL deiner Operatoren bis 1" darum höher ist als die gegnerische. Ab TP2 am Ende jedes TP: 1VP, wenn du mindestens einen Marker gesichert hast, +1VP, wenn du mehr gesichert hast als der Gegner.';

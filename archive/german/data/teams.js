/* data/teams: Stored team data TD (operatives, weapons, ploys, equipment) and the weapon rule parser */
/* ================= TEAM DATA (Werte abgeglichen mit den offiziellen Team-Regeln von Warhammer Community, Stand Dez. 2026; Texte eigene Zusammenfassungen) ================= */
const PP = ['Plasma pistol (standard)', 'R', 4, 3, 3, 5, 'Range 8", Piercing 1'],
  PS = ['Plasma pistol (supercharge)', 'R', 4, 3, 4, 5, 'Range 8", Hot, Lethal 5+, Piercing 1'];
const HBP = ['Heavy bolt pistol', 'R', 4, 3, 3, 4, 'Range 8", Piercing Crits 1'],
  BP = ['Bolt pistol', 'R', 4, 3, 3, 4, 'Range 8"'],
  FI = ['Fists', 'M', 4, 3, 3, 4, ''];
const ABR = ['Auto bolt rifle', 'R', 4, 3, 3, 4, 'Torrent 1"'],
  BR = ['Bolt rifle', 'R', 4, 3, 3, 4, 'Piercing Crits 1'],
  SBH = ['Stalker bolt rifle (heavy)', 'R', 4, 3, 3, 5, 'Heavy (Dash only), Lethal 5+, Piercing Crits 1'],
  SBM = ['Stalker bolt rifle (mobile)', 'R', 4, 3, 3, 4, ''];
const AP = ['Autopistol', 'R', 4, 4, 2, 3, 'Range 8"'],
  HF = ['Hand flamer', 'R', 4, 2, 3, 3, 'Range 6", Saturate, Torrent 1", Blaze'],
  GB = ['Gun butt', 'M', 3, 4, 2, 3, ''],
  CS4 = ['Chainsword', 'M', 4, 4, 4, 5, ''];
const TD = {
  'angel-of-death': {
    upd: 'Aug. 2026',
    arch: ['Seek & Destroy', 'Security'],
    size: 6,
    sel: '1 Anführer (Assault Intercessor Sergeant, Intercessor Sergeant oder Space Marine Captain) und 5 aus Assault Intercessor Grenadier, Assault Intercessor Warrior, Eliminator Sniper, Heavy Intercessor Gunner, Intercessor Gunner, Intercessor Warrior. Außer den Warriors jeder nur einmal.',
    ops: [
      {
        k: 'cap',
        n: 'Space Marine Captain',
        apl: 3,
        mv: 6,
        sv: 3,
        w: 15,
        lead: 1,
        wp: [PP, PS, ['Power fist', 'M', 5, 3, 5, 7, 'Brutal']],
        ab: [
          [
            'Heroic Leader',
            'Einmal pro TP eins davon: einen Firefight Ploy für 0CP, wenn er der betroffene Operator ist (nicht Command Re-roll); Combat Doctrine beim Aktivieren eines Angels-of-Death-Operators einsetzen (CP normal zahlen, nicht wenn schon in diesem TP genutzt); oder Adjust Doctrine für 0CP. Die beiden letzten nur, wenn er in der Killzone und nicht in gegnerischer Kontrollreichweite ist.',
          ],
          ['Iron Halo', 'Einmal pro Schlacht den Schaden eines normalen Treffers ignorieren.'],
        ],
      },
      {
        k: 'asg',
        n: 'Assault Intercessor Sergeant',
        apl: 3,
        mv: 6,
        sv: 3,
        w: 15,
        lead: 1,
        opt: 'Hand flamer oder Heavy bolt pistol mit Chainsword, Power fist, Power weapon oder Thunder hammer; oder Plasma pistol mit Chainsword.',
        wp: [
          ['Hand flamer', 'R', 4, 2, 3, 3, 'Range 6", Saturate, Torrent 1"'],
          HBP,
          PP,
          PS,
          ['Chainsword', 'M', 5, 3, 4, 5, ''],
          ['Power fist', 'M', 5, 4, 5, 7, 'Brutal'],
          ['Power weapon', 'M', 5, 3, 4, 6, 'Lethal 5+'],
          ['Thunder hammer', 'M', 5, 4, 5, 6, 'Shock, Stun'],
        ],
        ab: [
          [
            'Doctrine Warfare',
            'Je einmal pro Schlacht, solange er in der Killzone ist: Combat Doctrine mit Assault kostet 0CP, und Combat Doctrine mit Tactical kostet 0CP.',
          ],
          ['Chapter Veteran', 'Wählt einen zusätzlichen Chapter Tactic.'],
        ],
      },
      {
        k: 'isg',
        n: 'Intercessor Sergeant',
        apl: 3,
        mv: 6,
        sv: 3,
        w: 15,
        lead: 1,
        wp: [
          ABR,
          BR,
          SBH,
          SBM,
          ['Chainsword', 'M', 4, 3, 4, 5, ''],
          FI,
          ['Power fist', 'M', 4, 4, 5, 7, 'Brutal'],
          ['Power weapon', 'M', 4, 3, 4, 6, 'Lethal 5+'],
          ['Thunder hammer', 'M', 4, 4, 5, 6, 'Shock, Stun'],
        ],
        ab: [
          [
            'Doctrine Warfare',
            'Je einmal pro Schlacht, solange er in der Killzone ist: Combat Doctrine mit Devastator kostet 0CP, und Combat Doctrine mit Tactical kostet 0CP.',
          ],
          ['Chapter Veteran', 'Wählt einen zusätzlichen Chapter Tactic.'],
        ],
      },
      {
        k: 'aig',
        n: 'Assault Intercessor Grenadier',
        apl: 3,
        mv: 6,
        sv: 3,
        w: 14,
        wp: [HBP, ['Chainsword', 'M', 5, 3, 4, 5, '']],
        ab: [['Grenadier', 'Frag und Krak ohne Verbrauch der Einsätze, Hit dabei 1 besser.']],
      },
      {
        k: 'aiw',
        n: 'Assault Intercessor Warrior',
        apl: 3,
        mv: 6,
        sv: 3,
        w: 14,
        multi: 1,
        wp: [HBP, ['Chainsword', 'M', 5, 3, 4, 5, '']],
        ab: [],
      },
      {
        k: 'hig',
        n: 'Heavy Intercessor Gunner',
        apl: 3,
        mv: 5,
        sv: 3,
        w: 18,
        wp: [
          BP,
          ['Heavy bolter (focused)', 'R', 5, 3, 4, 5, 'Piercing Crits 1'],
          ['Heavy bolter (sweeping)', 'R', 4, 3, 4, 5, 'Piercing Crits 1, Torrent 1"'],
          FI,
        ],
        ab: [],
      },
      {
        k: 'ig',
        n: 'Intercessor Gunner',
        apl: 3,
        mv: 6,
        sv: 3,
        w: 14,
        opt: 'Auxiliary grenade launcher plus Auto bolt rifle, Bolt rifle oder Stalker bolt rifle.',
        wp: [
          ABR,
          ['Aux. grenade launcher (frag)', 'R', 4, 3, 2, 4, 'Blast 2"'],
          ['Aux. grenade launcher (krak)', 'R', 4, 3, 4, 5, 'Piercing 1'],
          BR,
          SBH,
          SBM,
          FI,
        ],
        ab: [],
      },
      { k: 'iw', n: 'Intercessor Warrior', apl: 3, mv: 6, sv: 3, w: 14, multi: 1, wp: [ABR, BR, SBH, SBM, FI], ab: [] },
      {
        k: 'es',
        n: 'Eliminator Sniper',
        apl: 3,
        mv: 7,
        sv: 3,
        w: 12,
        wp: [
          BP,
          ['Bolt sniper rifle (executioner)', 'R', 4, 2, 3, 4, 'Heavy (Dash only), Saturate, Seek Light, Silent'],
          ['Bolt sniper rifle (hyperfrag)', 'R', 4, 2, 2, 4, 'Blast 1", Heavy (Dash only), Silent'],
          ['Bolt sniper rifle (mortis)', 'R', 4, 2, 3, 3, 'Devastating 3, Heavy (Dash only), Piercing 1, Silent'],
          FI,
        ],
        ab: [
          [
            'Camo Cloak',
            'Wird auf ihn geschossen, gilt Saturate nicht. Er hat den Chapter Tactic Stealthy; hast du Stealthy ohnehin gewählt, darf er beide Optionen nutzen (zwei Cover-Saves behalten, einen normal, einen kritisch).',
          ],
          [
            'Optics (1AP)',
            'Bis zum Beginn seiner nächsten Aktivierung sind Gegner, auf die er schießt, nicht obscured. Nicht in gegnerischer Kontrollreichweite.',
          ],
        ],
      },
    ],
    fac: [
      [
        'Chapter Tactics',
        'Primären und sekundären Tactic wählen, z. B. Aggressive (Rending im Nahkampf), Stealthy (zusätzlicher Cover-Save), Hardy (Verteidigung 5+ wird Krit), Sharpshooter (Bolt-Waffen Accurate 1 und Severe).',
      ],
      [
        'Astartes',
        'Zwei Shoot- oder zwei Fight-Aktionen pro Aktivierung. Bei zwei Shoots muss mindestens einmal eine Bolt-Waffe gewählt werden; zweimal Bolt sniper rifle oder Heavy bolter kostet für den zweiten Schuss 1AP mehr. Counteract unabhängig von der Order.',
      ],
    ],
    ploys: [
      ['Combat Doctrine', 'S', 'Devastator, Tactical oder Assault wählen: passende Waffen erhalten Balanced.'],
      ['And They Shall Know No Fear', 'S', 'Stat-Änderungen durch Verletzung ignorieren.'],
      ['Adaptive Tactics', 'S', 'Sekundären Chapter Tactic bis Ende des TP wechseln.'],
      ['Indomitus', 'S', 'Bei 2+ Fehlwürfen in der Verteidigung einen verwerfen, einen anderen als normalen Erfolg behalten.'],
      ['Adjust Doctrine', 'F', 'Combat Doctrine während der Aktivierung wechseln.'],
      ['Transhuman Physiology', 'F', 'Beim Beschuss einen normalen Save als Krit behalten.'],
      ['Shock Assault', 'F', 'Nach einem Charge erhält die Nahkampfwaffe Shock, erster Krit +1 Schaden (max. 7).'],
      ['Wrath of Vengeance', 'F', 'Beim Counteract eine zusätzliche, andere 1AP-Aktion.'],
    ],
    eq: [
      [
        'Purity Seals',
        'Einmal pro TP beim Schießen, Kämpfen oder Zurückschlagen: Bei zwei oder mehr Fehlwürfen einen verwerfen und einen anderen als normalen Erfolg behalten.',
      ],
      ['Chapter Reliquaries', 'Wrath of Vengeance kostet mit Engage-Order 0CP.'],
      [
        'Tilting Shields',
        'Einmal pro TP, wenn er kämpft oder zurückschlägt, nachdem der Gegner seine Angriffswürfel gewürfelt hat (vor Re-rolls): Der Gegner behält in dieser Sequenz nur echte 6en als Krits (kein Lethal, Rending oder Severe).',
      ],
      ['Auspex', 'Einmal pro TP beim Schießen: Gegner bis 8" sind nicht obscured.'],
    ],
  },
  'plague-marines': {
    upd: 'Okt. 2026',
    arch: ['Seek & Destroy', 'Security'],
    size: 6,
    def: { dr: 1 },
    tok: ['poison'],
    sel: '1 Plague Marine Champion und 5 verschiedene aus Bombardier, Fighter, Heavy Gunner, Icon Bearer, Malignant Plaguecaster, Warrior.',
    ops: [
      {
        k: 'champ',
        n: 'Plague Marine Champion',
        apl: 3,
        mv: 5,
        sv: 3,
        w: 15,
        lead: 1,
        wp: [PP, PS, ['Plague sword', 'M', 5, 3, 4, 5, 'Severe, Poison, Toxic']],
        ab: [
          [
            "Grandfather's Blessing",
            'Verliert ein Gegner mit deinem Poison-Token bis 7" von ihm Wunden, heilt er gleich viele (max. 3 pro TP, nur solange er nicht ausgeschaltet ist).',
          ],
        ],
      },
      {
        k: 'bomb',
        n: 'Plague Marine Bombardier',
        apl: 3,
        mv: 5,
        sv: 3,
        w: 14,
        wp: [['Boltgun', 'R', 4, 3, 3, 4, ''], FI],
        ab: [['Grenadier', 'Blight- und Krak-Granaten ohne Verbrauch, Hit 1 besser, Blight erhält Toxic.']],
      },
      {
        k: 'fight',
        n: 'Plague Marine Fighter',
        apl: 3,
        mv: 5,
        sv: 3,
        w: 14,
        wp: [BP, ['Flail of Corruption', 'M', 5, 3, 4, 5, 'Brutal, Severe, Shock, Poison']],
        ab: [['Flail (1AP)', 'Schaden an allen anderen sichtbaren Operatoren bis 2", Gegner können Poison erhalten.']],
      },
      {
        k: 'hg',
        n: 'Plague Marine Heavy Gunner',
        apl: 3,
        mv: 5,
        sv: 3,
        w: 14,
        wp: [BP, ['Plague spewer', 'R', 5, 2, 3, 3, 'Range 7", Saturate, Severe, Torrent 2", Poison'], FI],
        ab: [],
      },
      {
        k: 'icon',
        n: 'Plague Marine Icon Bearer',
        apl: 3,
        mv: 5,
        sv: 3,
        w: 14,
        wp: [BP, ['Plague knife', 'M', 5, 3, 3, 4, 'Severe, Poison']],
        ab: [
          ['Icon Bearer', 'Zählt beim Kontrollieren von Markern mit APL +1.'],
          ['Icon of Contagion', 'Contagion kostet im gegnerischen Gebiet 0CP.'],
        ],
      },
      {
        k: 'mp',
        n: 'Malignant Plaguecaster',
        apl: 3,
        mv: 5,
        sv: 3,
        w: 14,
        wp: [
          ['Entropy', 'R', 4, 3, 3, 7, 'Psychic, Range 7", Saturate, Severe, Poison'],
          ['Plague wind', 'R', 6, 3, 2, 3, 'Psychic, Saturate, Severe, Torrent 1", Poison'],
          ['Corrupted staff', 'M', 4, 3, 3, 4, 'Psychic, Severe, Shock, Stun, Poison'],
        ],
        ab: [
          [
            'Poisonous Miasma (1AP)',
            'PSYCHIC. Ein Gegner sichtbar bis 7" (oder ein gültiges Ziel) erhält Poison; hat er schon einen, nimmt er stattdessen 3 Schaden. Nicht in gegnerischer Kontrollreichweite.',
          ],
          [
            'Putrescent Vitality (1AP)',
            'PSYCHIC. Ein Verbündeter sichtbar bis 3": 2W6 würfeln, bei genau 7 heilt er 7 Wunden, sonst so viele wie der höhere W6. Einmal pro TP, nicht in gegnerischer Kontrollreichweite.',
          ],
        ],
      },
      {
        k: 'war',
        n: 'Plague Marine Warrior',
        apl: 3,
        mv: 5,
        sv: 3,
        w: 14,
        def: { dcrit5: 1 },
        wp: [
          ['Boltgun', 'R', 4, 3, 3, 4, 'Toxic'],
          ['Plague knife', 'M', 4, 3, 3, 4, 'Severe, Poison'],
        ],
        ab: [['Repulsive Fortitude', 'Beim Beschuss sind Verteidigungswürfe ab 5+ Krits.']],
      },
    ],
    fac: [
      [
        'Astartes',
        'Zwei Shoot- oder zwei Fight-Aktionen pro Aktivierung. Bei zwei Shoots muss mindestens einmal Bolt pistol, Boltgun oder eine PSYCHIC-Waffe gewählt werden; dieselbe PSYCHIC-Fernkampfwaffe höchstens einmal pro Aktivierung. Counteract unabhängig von der Order.',
      ],
      ['Poison', 'Operator mit Poison-Token nimmt bei jeder Aktivierung 1 Schaden.'],
      ['Toxic', 'Gegen Ziele mit eurem Poison-Token +1 auf beide Dmg-Werte.'],
      ['Disgustingly Resilient', 'Macht ein Angriffswürfel 3+ Schaden, W6: ab 4+ wird der Schaden um 1 reduziert.'],
    ],
    ploys: [
      ['Contagion', 'S', 'Gegner nahe Poison-Gegnern oder Icon Bearern: weniger Move, schlechterer Hit.'],
      ['Lumbering Death', 'S', 'Waffen erhalten Ceaseless, wenn der Operator sich höchstens 3" bewegt hat.'],
      ['Cloud of Flies', 'S', 'Marker, der Schüsse aus der Distanz auf Plague Marines obscured.'],
      ['Nurglings', 'S', 'APL eines Gegners −1 bis zu seiner nächsten Aktivierung.'],
      ['Virulent Poison', 'F', 'Ein Gegner nahe dem aktiven Operator erhält Poison.'],
      ['Sickening Resilience', 'F', 'Disgustingly Resilient reduziert um 1 mehr (min. 2).'],
      ['Poisonous Demise', 'F', 'Beim Ausschalten erhalten nahe Gegner Poison oder Schaden.'],
      ['Curse of Rot', 'F', 'Im Kampf verursachen die 3en des Gegners Schaden bei ihm.'],
    ],
    eq: [
      ['Plague Bells', 'Plague Marines ignorieren Stat-Änderungen durch Verletzung.'],
      ['Plague Rounds', 'Boltguns und Bolt pistols erhalten Poison und Severe.'],
      ['Blight Grenades', '2× pro Schlacht: Atk 4, Hit 4+, Dmg 2/4, Range 6", Blast 2", Saturate, Severe, Poison.'],
      ['Poison Vents', 'Gegner, die bis 3" aktiviert werden, erhalten bei 3 auf W3 Poison (oder W3 Schaden).'],
    ],
    xw: [['Blight grenade', 'R', 4, 4, 2, 4, 'Range 6", Blast 2", Saturate, Severe, Poison, Limited 2']],
  },
  goremonger: {
    upd: 'Okt. 2026',
    arch: ['Seek & Destroy', 'Recon'],
    size: 8,
    def: { cap8: 1 },
    gore: 1,
    sel: '1 Blood Herald und 7 aus Aspirant, Bloodtaker, Impaler, Inciter, Skullclaimer, Stalker. Außer den Aspirants jeder nur einmal.',
    ops: [
      {
        k: 'her',
        n: 'Blood Herald',
        apl: 2,
        mv: 7,
        sv: 5,
        w: 11,
        lead: 1,
        wp: [
          ['Icon of Khorne', 'R', 4, 2, 4, 4, 'Range 8", Saturate'],
          ['Chainblade', 'M', 4, 3, 4, 5, 'Rending'],
        ],
        ab: [
          ["Khorne's Favour", 'Einmal pro Aktivierung: bei leerem Gore Tank den Tank erhöhen.'],
          ['Impending Apotheosis', 'Einmal pro Schlacht den Schaden eines normalen Treffers ignorieren.'],
        ],
      },
      {
        k: 'asp',
        n: 'Aspirant',
        apl: 2,
        mv: 7,
        sv: 5,
        w: 10,
        multi: 1,
        wp: [AP, ['Chainglaive', 'M', 4, 3, 4, 5, 'Rending']],
        ab: [['Obsessive Bloodlust', 'Einmal pro TP nach einem Kampf ohne Gegner in Kontrollreichweite: freier Charge (max. 2").']],
      },
      {
        k: 'bt',
        n: 'Bloodtaker',
        apl: 2,
        mv: 7,
        sv: 5,
        w: 10,
        wp: [AP, ['Ritual blade', 'M', 4, 3, 3, 5, 'Ritual']],
        ab: [
          ['Ritual', 'Schaden im Kampf kann den Gore Tank erhöhen.'],
          ['Transfusion Ritual (1AP)', 'Gore Tank abgeben, um den eines nahen Goremongers zu erhöhen.'],
        ],
      },
      {
        k: 'imp',
        n: 'Impaler',
        apl: 2,
        mv: 7,
        sv: 5,
        w: 10,
        wp: [
          AP,
          ['Fleshskewer (ranged)', 'R', 4, 3, 4, 5, 'Range 8", Piercing Crits 1, Stun, Drag'],
          ['Fleshskewer (stab)', 'M', 4, 3, 3, 4, ''],
        ],
        ab: [
          [
            'Drag',
            'Zu Beginn des Auflösens (vor dem Schaden): Ziel bis x" so nah wie möglich zu ihm ziehen, x = ungeblockte Erfolge × 2, in geraden Schritten. Danach darfst du ungeblockte Erfolge verwerfen (keinen Schaden machen).',
          ],
          ['Gore-Fuel (1AP)', 'Gore Tank ausgeben: Fleshskewer erhält Severe, bis er genutzt wird.'],
        ],
      },
      {
        k: 'inc',
        n: 'Inciter',
        apl: 2,
        mv: 7,
        sv: 5,
        w: 10,
        wp: [
          ['Dual autopistols (focused)', 'R', 4, 3, 2, 2, 'Range 8", Ceaseless, Devastating 1, Rending'],
          ['Dual autopistols (point-blank)', 'M', 4, 3, 3, 4, 'Ceaseless, Rending'],
        ],
        ab: [
          ['Dash and Spray (1AP)', 'Freier Dash und freier Schuss mit den fokussierten Pistolen.'],
          ['Incite the Hunt', 'Bei einem Kill auf Distanz kann ein naher Goremonger seinen Gore Tank erhöhen.'],
          ['Bleeding', 'Beschädigte Gegner erhalten Bleeding-Tokens, die Goremonger für den Gore Tank nutzen.'],
        ],
      },
      {
        k: 'sk',
        n: 'Skullclaimer',
        apl: 2,
        mv: 7,
        sv: 5,
        w: 10,
        wp: [AP, ['Great chainaxe', 'M', 4, 3, 5, 6, 'Brutal']],
        ab: [
          ['Brutish', 'Kann Krit-Schaden, den er nimmt, als normalen Schaden behandeln.'],
          ['Claim Skull', 'Einmal pro TP: Kill mit der Great chainaxe bringt 1CP.'],
        ],
      },
      {
        k: 'st',
        n: 'Stalker',
        apl: 2,
        mv: 7,
        sv: 5,
        w: 10,
        wp: [AP, ['Pickrippers', 'M', 4, 3, 4, 5, 'Rending']],
        ab: [
          ['Climbing Picks', 'Beim Klettern zählt die Höhe als 2".'],
          ['Rooftop Stalker', 'Nahkampfwaffen erhalten Relentless, wenn er von Vantage aus oder gegen einen Gegner darauf kämpft.'],
        ],
      },
    ],
    fac: [
      ['Runes of Khorne', 'Goremonger verlieren pro Shoot-Aktion höchstens 8 Wunden.'],
      [
        'Gore Tanks',
        'Jeder Operator hat einen Tank (leer, halb, voll), startet halb voll. Steigt beim Ausschalten naher Gegner, sinkt durch Sanguavitae.',
      ],
      [
        'Sanguavitae',
        'Für eine Tank-Stufe: Rejuvenate (W3+1 heilen), Mania (APL +1), Fury (zweiter Fight gratis), Rake (W3 Schaden nach Charge), Surge (+1" Move), Rage (+1 Atk im Nahkampf).',
      ],
    ],
    ploys: [
      ['Enhanced Violence', 'S', 'Nahkampfwaffen erhalten Balanced (halber Tank) oder Relentless (voller Tank).'],
      ['Augmented Endurance', 'S', 'Beim Beschuss einen (halb) oder beliebig viele (voll) Verteidigungswürfel neu würfeln.'],
      ['Gory Tenacity', 'S', 'Den ersten Schaden im Kampf halbieren (min. 2).'],
      ['Hunt for Blood', 'S', 'Ein Conceal-Operator wechselt auf Engage und macht einen freien Charge (max. 3").'],
      ['Unbridled Aggression', 'F', 'Nach einem Charge erhalten Nahkampfwaffen Severe.'],
      ['Gorethirst', 'F', 'Counteract mit einem Conceal-Operator (wird Engage, nur Charge, Shoot oder Fight).'],
      ['Destructive Demise', 'F', 'Beim Ausschalten W3 (leer), W3+1 (halb) oder W3+2 (voll) Schaden an einem nahen Gegner.'],
      ['Lacerate Flesh', 'F', 'Bei leerem Tank: Tank füllen, am Ende leeren oder W3 Schaden nehmen.'],
    ],
    eq: [
      [
        'Gory Totem',
        'Vor der Schlacht einen Totem-Marker ganz im eigenen Gebiet setzen (mehr als 2" von anderen Markern, außer dem Cadaver). Gegner bis 3" vom Marker dürfen beim Schießen, Kämpfen und Zurückschlagen keine Angriffswürfel neu würfeln.',
      ],
      [
        'Bloody Cadaver',
        'Vor der Schlacht einen Cadaver-Marker ganz im eigenen Gebiet setzen; Goremongers können ihn aufnehmen. Im Ready-Schritt jeder Strategy Phase steigt der Gore Tank des Goremongers, der ihn kontrolliert (nicht in gegnerischer Kontrollreichweite).',
      ],
      ['Chaos Sigil', 'Einmal pro TP: Piercing eines Schützen gegen Goremonger um 1 schlechter.'],
      ['Wrist Chains', 'Einmal pro TP: bestimmte Nahkampfwaffen auf 2" Reichweite zum Schießen nutzen.'],
    ],
  },
  sanctifiers: {
    upd: 'Feb. 2026',
    arch: ['Seek & Destroy', 'Security'],
    size: 11,
    tok: ['blaze'],
    sermon: 1,
    sel: '1 Confessor, 1 Cherub und 9 aus Conflagrator, Death Cult Assassin, Drill Abbot, Miraculist, Missionary (2 Plätze), Persecutor, Preacher (bis zu 4), Reliquant, Salvationist. Außer Preachers jeder nur einmal; eine Option mit Brazier of holy fire höchstens einmal.',
    ops: [
      {
        k: 'conf',
        n: 'Sanctifier Confessor',
        apl: 2,
        mv: 6,
        sv: 5,
        w: 10,
        lead: 1,
        wp: [['Mace of Censure', 'M', 4, 3, 5, 5, 'Brutal, Shock']],
        ab: [
          ['Lead the Procession', 'Bewegt er sich als ORATOR, dürfen nahe Sermon-Operatoren sich ebenfalls bewegen.'],
          [
            'Commanding Declamation',
            'Will ein Gegner sichtbar bis 6" eine Aktion ausführen: W6. Ist das Ergebnis höher als seine APL, kann er diese Aktion in dieser Aktivierung nicht ausführen (AP verfallen, ein Counteract endet). Nach dem ersten Erfolg in dieser Schlacht nicht mehr nutzbar.',
          ],
        ],
      },
      {
        k: 'cher',
        n: 'Sanctifier Cherub',
        apl: 2,
        mv: 7,
        sv: 5,
        w: 5,
        wp: [['Incentiviser', 'M', 3, 5, 1, 3, 'Shock']],
        ab: [
          ['Cherub', 'Zählt für Marker mit weniger APL, schwer zu treffen in Deckung mit Conceal.'],
          ['Fly', 'Kann sich bei Charge, Fall Back und Reposition frei versetzen.'],
          [
            'Incentivise (1AP)',
            'SUPPORT. Ein anderer Sanctifier sichtbar bis 2" (nicht Confessor, Death Cult Assassin, Miraculist oder ORATOR) hat APL +1 bis zum Ende seiner nächsten Aktivierung. Nicht in gegnerischer Kontrollreichweite.',
          ],
        ],
      },
      {
        k: 'cfl',
        n: 'Sanctifier Conflagrator',
        apl: 2,
        mv: 6,
        sv: 5,
        w: 7,
        wp: [
          ['Twin hand flamers (focused)', 'R', 4, 2, 3, 3, 'Range 6", Saturate, Torrent 2", Blaze'],
          ['Twin hand flamers (twin torrent)', 'R', 4, 2, 3, 3, 'Range 6", Saturate, Torrent 0", Twin Torrent, Blaze'],
          ['Gun butts', 'M', 4, 4, 2, 3, ''],
        ],
        ab: [
          [
            'Twin Torrent',
            'Bis zu zwei verschiedene gültige Ziele wählen, die nicht in Kontrollreichweite eigener Operatoren sind, und gegen beide nacheinander schießen (getrennt würfeln). Torrent 0": keine sekundären Ziele.',
          ],
          ['Sanctification Rack', 'Sanctification Orb ohne Limit pro TP.'],
        ],
      },
      {
        k: 'dca',
        n: 'Death Cult Assassin',
        apl: 3,
        mv: 6,
        sv: 5,
        w: 8,
        wp: [
          ['Throwing knives', 'R', 4, 3, 2, 5, 'Range 6", Silent'],
          ['Ritual blades', 'M', 4, 2, 4, 6, ''],
        ],
        ab: [
          ['Bladed Stance', 'Kann einen Erfolg vorziehen, muss damit blocken.'],
          ['Trained Assassin (1AP)', 'Wechselt die Order.'],
        ],
      },
      {
        k: 'drill',
        n: 'Drill Abbot',
        apl: 2,
        mv: 6,
        sv: 5,
        w: 7,
        wp: [['Great hammer', 'M', 4, 4, 4, 4, 'Brutal, Shock']],
        ab: [
          ['Schola Progenium Disciplinarian', 'Nahe Sanctifiers ignorieren Verletzungs-Abzüge.'],
          ['Null Skull', 'Gegner bis 4" erhalten keine positiven APL-Änderungen.'],
        ],
      },
      {
        k: 'mira',
        n: 'Miraculist',
        apl: 2,
        mv: 6,
        sv: 4,
        w: 7,
        wp: [
          ['Holy light', 'R', 4, 2, 4, 3, 'Range 8", Devastating 3, Limited 1, Piercing 1, Saturate, Blaze'],
          ['Wreathe in fire', 'R', 4, 2, 4, 4, 'Blast 1", Limited 1, Wreathed, Blaze'],
          ['Burning hands', 'M', 1, 2, 7, 8, 'Brutal, Limited 1, Blaze'],
          ['Fists', 'M', 2, 5, 1, 2, ''],
        ],
        ab: [['Miracle', 'Überlebt die erste Ausschaltung mit 1 Wunde und macht einen freien Dash oder Fall Back.']],
      },
      {
        k: 'miss',
        n: 'Missionary',
        apl: 2,
        mv: 6,
        sv: 5,
        w: 8,
        slots: 2,
        opt: 'Ministorum flamer + Brazier; Ministorum flamer + Gun butt + Holy relic; Meltagun + Chainsword + Holy relic; Plasma gun + Chainsword + Brazier. Brazier nur einmal pro Schlacht.',
        wp: [
          ['Brazier of holy fire', 'R', 4, 2, 4, 4, 'Range 4", Saturate, Torrent 1", Blaze'],
          ['Meltagun', 'R', 4, 4, 6, 3, 'Range 6", Devastating 4, Piercing 2'],
          ['Ministorum flamer', 'R', 4, 2, 4, 4, 'Range 8", Saturate, Torrent 2", Blaze'],
          ['Plasma gun (standard)', 'R', 4, 4, 4, 6, 'Piercing 1'],
          ['Plasma gun (supercharge)', 'R', 4, 4, 5, 6, 'Hot, Lethal 5+, Piercing 1'],
          ['Brazier of holy fire (Nahkampf)', 'M', 4, 4, 4, 4, 'Shock, Blaze'],
          CS4,
          GB,
        ],
        ab: [
          ['Holy Relic', 'Profitiert immer von der Sermon.'],
          ['Spread the Word', 'Waffen erhalten Severe, wenn mehr als 6" von anderen Verbündeten entfernt.'],
        ],
      },
      {
        k: 'pers',
        n: 'Persecutor',
        apl: 2,
        mv: 6,
        sv: 5,
        w: 7,
        wp: [
          ['Hand flamer', 'R', 4, 3, 3, 3, 'Range 6", Saturate, Torrent 1", Blaze'],
          ['Eviscerator', 'M', 4, 4, 5, 6, 'Brutal'],
        ],
        ab: [
          ['Merciless Castigation', 'Nach dem ersten Fight pro Aktivierung ein freier zweiter Fight.'],
          ['Fanatical Retribution', 'Wird er im Kampf ausgeschaltet, schlägt er mit offenen Erfolgen zurück.'],
        ],
      },
      {
        k: 'prea',
        n: 'Preacher',
        apl: 2,
        mv: 6,
        sv: 5,
        w: 7,
        multi: 4,
        wp: [HF, CS4],
        ab: [['Defend the Faith', 'Profitiert von der Sermon, solange er einen Marker kontrolliert.']],
      },
      {
        k: 'reli',
        n: 'Reliquant',
        apl: 2,
        mv: 6,
        sv: 5,
        w: 7,
        wp: [HF, GB],
        ab: [
          ['Cult Icon', 'Verbessert die Markerkontrolle in der Nähe.'],
          ['Imperial Cult Devotion', 'Einmal pro TP: ein naher, ausgeschalteter Verbündeter macht vor dem Entfernen eine freie Aktion.'],
        ],
      },
      {
        k: 'salv',
        n: 'Salvationist',
        apl: 2,
        mv: 6,
        sv: 5,
        w: 7,
        wp: [['Soulstave', 'M', 3, 5, 2, 3, '']],
        ab: [
          ['Conversion Field', 'Verbessert den Save naher Verbündeter gegen Schüsse aus mehr als 6".'],
          ['Medikit (1AP)', 'Heilt einen Sanctifier in Kontrollreichweite um bis zu 2W3.'],
        ],
      },
    ],
    fac: [
      [
        'Blaze',
        'Schaden mit einem Krit gibt dem Ziel einen Blaze-Token. Bei jeder Aktivierung nimmt es W3 Schaden; danach wählt sein Spieler: W6, ab 3+ Token weg, oder APL −1 bis Ende der Aktivierung, um ihn zu entfernen.',
      ],
      [
        'Ministorum Sermon',
        'Strategic Gambit, bestimmt einen ORATOR. Sanctifiers bis 3" (6" beim Confessor) nehmen 1 Schaden weniger von Treffern mit 4+ Dmg.',
      ],
    ],
    ploys: [
      ['The Emperor Protects', 'S', 'Sermon-Operatoren: alle Verteidigungswürfel eines Ergebnisses neu würfeln.'],
      ['Fervent Brawl', 'S', 'Nahkampfwaffen erhalten Ceaseless für Sermon-Operatoren.'],
      ['Zealous Persecution', 'S', 'Nahkampfwaffen erhalten Lethal 5+ nach einem Charge.'],
      ['Rally the Flock', 'S', 'Sermon-Operatoren machen einen freien Dash oder kurzen Fall Back zum ORATOR (nicht in TP1).'],
      ['Rosarius', 'F', 'Den Schaden eines normalen Treffers an einem Sanctifier ignorieren.'],
      ['Ardent Eradication', 'F', 'Angriffswürfel nahe einem ORATOR neu würfeln.'],
      ['Redeemed Through Fire', 'F', 'Wird ein Sanctifier mit Blaze-Waffe ausgeschaltet, erhalten nahe Gegner Blaze.'],
      ['Unwavering Devotion', 'F', 'Ein anderer Sanctifier nimmt den Treffer für ORATOR oder Miraculist.'],
    ],
    eq: [
      ['Sanctification Orbs', 'Einmal pro TP: Orb werfen, nahe Gegner testen auf Doused-Tokens.'],
      ['Purity Seals', 'Einmal pro TP: einen Fehlwurf beim Schießen oder Kämpfen als normalen Erfolg werten.'],
      ['Ecclesiarchy Texts', 'In jeder Strategy Phase 3W6: unter den Wunden des ORATORs 1CP.'],
      ['Imperial Cult Symbols', 'Einmal pro TP: einen Krit eines Schützen gegen einen Sermon-Sanctifier zu normal machen.'],
    ],
  },
};
const tdOf = s => {
  if (!S.cfg || !S.cfg.p[s]) return null;
  if (s == 1 && pve()) return null;
  return TD[S.cfg.p[s].team] || null;
};
const tplOf = (s, o) => {
  if (o && o.tpx) return o.tpx;
  const t = tdOf(s);
  return t && o && o.tpl ? t.ops.find(x => x.k === o.tpl) : null;
};
function parseWR(str) {
  const r = {},
    x = [];
  (str || '')
    .split(',')
    .map(t => t.trim())
    .filter(Boolean)
    .forEach(t => {
      let m;
      if ((m = t.match(/^Accurate (\d)/))) r.acc = +m[1];
      else if ((m = t.match(/^Lethal (\d)\+/))) r.leth = +m[1];
      else if ((m = t.match(/^Devastating (\d)/))) r.dev = +m[1];
      else if ((m = t.match(/^Piercing Crits (\d)/))) r.prcc = +m[1];
      else if ((m = t.match(/^Piercing (\d)/))) r.prc = +m[1];
      else if ((m = t.match(/^Limited (\d)/))) r.lim = +m[1];
      else if ((m = t.match(/^Torrent ([123])"/))) r.tor = m[1] + '"';
      else if ((m = t.match(/^Blast ([123])"/))) r.blast = m[1] + '"';
      else if (/^Heavy/.test(t)) r.heavy = 1;
      else {
        const map = {
          Balanced: 'bal',
          Ceaseless: 'cea',
          Relentless: 'rel',
          Punishing: 'pun',
          Rending: 'ren',
          Severe: 'sev',
          Saturate: 'sat',
          Seek: 'seek',
          'Seek Light': 'seekl',
          Brutal: 'bru',
          Shock: 'sho',
          Stun: 'stun',
          Hot: 'hot',
          Silent: 'sil',
        };
        if (map[t]) r[map[t]] = 1;
        else x.push(t);
      }
    });
  return { r, x };
}
function wpObj(w) {
  const p = parseWR(w[6]);
  return { n: w[0], atk: w[2], hit: w[3], nd: w[4], cd: w[5], r: p.r, x: p.x };
}

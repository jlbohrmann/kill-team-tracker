/* rules/rule-info: Texts of the info pop-ups (own summaries) */
/* ================= RULE INFO (eigene Zusammenfassungen) ================= */
const OPN1 = 'Nicht im ersten TP und nicht in gegnerischer Kontrollreichweite.';
const OPC = {
  Secure: {
    act: [
      [
        'Secure',
        '1AP',
        'Ein Ziel-Marker, den der aktive Operator kontrolliert, ist von deinem Kill Team gesichert, bis der Gegner ihn selbst sichert.',
        OPN1,
      ],
    ],
    vp: [
      'Am Ende jedes TP ab TP2: 1 VP, wenn mindestens ein Marker von dir gesichert ist.',
      'Zusätzlich 1 VP, wenn du mehr Marker gesichert hast als der Gegner.',
    ],
  },
  Loot: {
    act: [
      ['Loot', '1AP', 'Ein Ziel-Marker, den der aktive Operator kontrolliert, wird geplündert.', OPN1 + ' Jeder Marker nur einmal pro TP.'],
    ],
    vp: ['1 VP pro Loot-Aktion deiner Operatoren, höchstens 2 VP pro TP.'],
  },
  Transmission: {
    act: [
      [
        'Initiate Transmission',
        '1AP',
        'Ein Ziel-Marker, den der aktive Operator kontrolliert, sendet bis zum Beginn des nächsten TP.',
        OPN1,
      ],
    ],
    vp: [
      'Am Ende jedes TP ab TP2: 1 VP, wenn du mindestens einen sendenden Marker kontrollierst.',
      'Zusätzlich 1 VP, wenn du mehr sendende Marker kontrollierst als der Gegner.',
    ],
  },
};
const OPX = {
  ao26: {
    Secure: OPC.Secure,
    Loot: OPC.Loot,
    Transmission: OPC.Transmission,
    'Align Data-Spirits': {
      add: [
        'Im Ready-Schritt jedes TP ab TP2 wird jeder Ziel-Marker, den deine Operatoren kontrollieren, für dieses TP auf dein Team ausgerichtet.',
      ],
      act: [
        [
          'Convert Data-Spirit',
          '1AP',
          'Ein kontrollierter Marker, der auf den Gegner ausgerichtet ist, verliert die Ausrichtung. Oder: Ein kontrollierter, nicht ausgerichteter Marker wird für dieses TP auf dein Team ausgerichtet.',
          OPN1,
        ],
      ],
      vp: ['Am Ende jedes TP ab TP2: 1 VP pro Marker, der auf dein Team ausgerichtet ist, höchstens 2 VP pro TP.'],
    },
    'Sacred Ground': {
      add: ['Am Ende jedes TP ab TP2 wird jeder Ziel-Marker, den du kontrollierst und der noch nicht geweiht ist, von dir geweiht.'],
      act: [
        [
          'Desecrate',
          '1AP',
          'Ein kontrollierter Marker, den der Gegner geweiht hat, verliert die Weihe.',
          'Nicht im ersten TP, nicht wenn ein Gegner den Marker umkämpft, nicht in gegnerischer Kontrollreichweite.',
        ],
      ],
      vp: [
        'Am Ende jedes TP, nach dem Weihen: 1 VP pro Marker, den du kontrollierst und selbst geweiht hast.',
        '1 VP pro Desecrate-Aktion deiner Operatoren.',
      ],
    },
    'Key Extraction': {
      act: [
        [
          'Extract Key',
          '1AP',
          'Kontrolliert der aktive Operator das Ziel des Gegners, trägt er danach deinen Key-Marker. Für den Rest der Schlacht dürfen deine Operatoren den Key mit Pick Up Marker aufnehmen.',
          OPN1 + ' Nur einmal pro Schlacht für dein Team.',
        ],
      ],
      add: ['Wer den Key trägt, darf kein Dash ausführen und nicht mehr als 6" entfernt neu aufgestellt werden.'],
      vp: [
        'Am Ende jedes TP ab TP2: 1 VP, wenn du mehr Ziel-Marker kontrollierst als der Gegner.',
        '1 VP für die Extract-Key-Aktion.',
        'Am Ende der Schlacht: 1 VP, wenn du deinen Key umkämpfst (ohne Extract Key: das gegnerische Ziel), 2 VP, wenn du ihn kontrollierst.',
      ],
    },
    'Signal Pulse': {
      act: [
        [
          'Direct Signal',
          '1AP',
          'Ein kontrollierter Ziel-Marker ist für dieses TP aktiviert.',
          OPN1 + ' Nur einmal pro TP für dein Team und nicht auf einem schon aktivierten Marker.',
        ],
      ],
      vp: [
        'Bei jeder Direct-Signal-Aktion: 1 VP, wenn du 2 Ziel-Marker kontrollierst, 2 VP bei 3 Markern.',
        'Am Ende jedes TP ab TP2: 1 VP, wenn du einen aktivierten Marker kontrollierst.',
      ],
    },
    'Unlock Archeotech': {
      add: ['Jedes Spieler-Ziel startet mit dem Unlock-Token dieses Spielers.'],
      act: [
        [
          'Input Code',
          '1AP',
          'Kontrollierst du dein eigenes Ziel, nimmst du deinen Unlock-Token davon und legst ihn auf das Mittel-Ziel oder auf das Ziel des Gegners.',
          OPN1,
        ],
      ],
      vp: [
        'Am Ende jedes TP ab TP2: 1 VP, wenn du mehr Ziel-Marker kontrollierst als der Gegner.',
        'Erste Input-Code-Aktion: 1 VP (Token auf die Mitte) oder 2 VP (Token auf das gegnerische Ziel).',
        'Am Ende der Schlacht: Kontrollierst du den Marker mit deinem Token, 2 VP in der Mitte, 3 VP auf dem gegnerischen Ziel.',
      ],
    },
    'Sequence Code': {
      add: [
        'Im Ready-Schritt jedes TP ab TP2 legt jeder Spieler eine Code-Zahl von 1 bis 6 auf sein eigenes Ziel (Initiative zuerst), danach legt der Spieler mit Initiative eine auf das Mittel-Ziel. Keine Zahl zweimal im selben TP.',
        'Am Ende jedes TP kommen die Zahlen der Marker, die du kontrollierst, in deine Code-Sequenz. Alle übrigen Zahlen werden entfernt.',
      ],
      vp: [
        'Am Ende der Schlacht: Doppelte Zahlen streichen und den Rest sortieren. Du erhältst so viele VP, wie die längste lückenlose Folge lang ist.',
        'Beispiel: 1, 4, 5, 5, 6 ergibt die Folge 4-5-6, also 3 VP.',
      ],
    },
    Sabotage: {
      rev: 'Erste Sabotage-Aktion.',
      add: ['Am Ende jedes TP ist jeder deiner Sabotage-Marker, den Gegner kontrollieren, deaktiviert, bis du ihn wieder kontrollierst.'],
      act: [
        [
          'Sabotage',
          '1AP',
          'Lege einen Sabotage-Marker in die Kontrollreichweite des Operators: ganz im gegnerischen Gebiet und bis 1" von Heavy-Terrain. Nicht am selben Geländestück wie ein anderer deiner Sabotage-Marker (in Close-Quarters-Killzones nicht im selben Raum).',
          OPN1 + ' Höchstens zweimal für dein Team.',
        ],
      ],
      vp: ['Am Ende jedes TP ab TP2: 1 VP pro Sabotage-Marker, der nicht deaktiviert ist.'],
    },
    'Place Devices': {
      rev: 'Erste Place-Device-Aktion.',
      add: ['Alle Operatoren dürfen deine Device-Marker mit Pick Up Marker aufnehmen. Dann wird der Marker zerstört.'],
      act: [
        [
          'Place Device',
          '1AP',
          'Lege einen Device-Marker in die Kontrollreichweite des Operators.',
          OPN1 + ' Nicht, wenn schon zwei deiner Device-Marker liegen oder getragen werden.',
        ],
      ],
      vp: [
        'Am Ende jedes TP ab TP2: 1 VP pro Device-Marker in der Killzone, der bis 4" von einem Gegner liegt, der einen Ziel-Marker umkämpft. Für beide Marker zählt nicht derselbe Gegner.',
      ],
    },
    'Intercept Enemy Plans': {
      rev: 'Erste Intercept-Enemy-Plans-Aktion.',
      act: [
        [
          'Intercept Enemy Plans',
          '1AP',
          'Ein Gegner bis 3", der ein gültiges Ziel für den Operator ist, ist bis zum Ende des TP abgefangen. Der Operator trägt danach einen Plan-Marker.',
          OPN1 +
            ' Nicht, wenn er schon einen Marker trägt, nicht mehr als zweimal pro TP für dein Team und nicht auf einen schon abgefangenen Gegner.',
        ],
      ],
      vp: ['Am Ende jedes TP entfernst du alle Plan-Marker, auch getragene: 1 VP für jeden, den deine Operatoren dabei kontrollieren.'],
    },
    'Scout Ahead': {
      rev: 'Erster Einsatz des Strategic Gambits.',
      add: [
        'Als Strategic Gambit ab TP2: Wähle drei eigene Operatoren (keine, die für die Kill Op ignoriert werden). Der Gegner bestimmt zwei davon als deine Scouts für dieses TP. Sind nur noch ein oder zwei übrig, sind sie automatisch Scouts.',
      ],
      vp: [
        'Am Ende jedes TP ab TP2: 1 VP, wenn beide Scouts ganz im gegnerischen Gebiet stehen, nicht in gegnerischer Kontrollreichweite und mehr als 6" voneinander entfernt.',
        'Zusätzlich 1 VP pro Scout bis 4" von der gegnerischen Drop Zone (gleiche Bedingungen).',
        'Höchstens 2 VP pro TP.',
      ],
    },
    'Flare Signal': {
      rev: 'Erster Einsatz des Strategic Gambits.',
      add: [
        'Als Strategic Gambit ab TP2: Lege zwei Flare-Site-Marker ganz ins gegnerische Gebiet, mehr als 2" von der Mittellinie und von neutralen Kanten und mehr als 3" von deinen anderen Flare-Markern.',
      ],
      act: [
        [
          'Flare',
          '1AP',
          'Ein Flare-Site-Marker, den der Operator umkämpft, wird gezündet.',
          'Nicht in gegnerischer Kontrollreichweite. Jeder Marker nur einmal pro Schlacht.',
        ],
      ],
      vp: ['1 VP pro gezündetem Flare-Marker, höchstens 2 VP pro TP.'],
    },
    'Scan Enemy Position': {
      rev: 'Erste Scan-Enemies-Aktion.',
      act: [
        [
          'Scan Enemies',
          '1AP',
          'Lege einen Scanner-Marker in die Kontrollreichweite. Er erhält Scan-Punkte in Höhe der unveränderten APL aller Gegner bis 4".',
          OPN1 + ' Nicht bis 6" von einem anderen deiner Scanner, höchstens zweimal pro TP.',
        ],
      ],
      vp: [
        'Am Ende jedes TP ab TP2 darfst du beliebige Scanner entfernen, die du kontrollierst. Zusammen 6+ Scan-Punkte: 1 VP, 8+ Punkte: 2 VP.',
      ],
    },
    Seekers: {
      rev: 'Erster Einsatz des Strategic Gambits.',
      add: [
        'Als Strategic Gambit ab TP2: Wähle drei eigene Operatoren (keine, die für die Kill Op ignoriert werden). Der Gegner bestimmt zwei davon als deine Seekers für dieses TP.',
      ],
      vp: [
        'Am Ende jedes TP: 1 VP pro Ziel-Marker, den ein Seeker umkämpft, der nicht in gegnerischer Kontrollreichweite steht. Für 2 VP müssen die Seekers verschiedene Ziele umkämpfen.',
      ],
    },
    'Secure Perimeter': {
      rev: 'Als Strategic Gambit in TP2.',
      vp: [
        'Am Ende jedes TP ab TP2: 1 VP, wenn kein Gegner ganz in deinem Gebiet steht.',
        '1 VP, wenn deine Operatoren bis 1" von der Mittellinie zusammen mehr APL haben als die gegnerischen.',
      ],
    },
    Ritual: {
      rev: 'Erster Einsatz des Strategic Gambits.',
      add: [
        'Als Strategic Gambit in TP2: Lege deinen Ritual-Site-Marker ganz ins gegnerische Gebiet, mehr als 5" von neutralen Kanten.',
        'Für deine Kontrolle dieses Markers zählen eigene Operatoren in gegnerischer Kontrollreichweite nicht (der Gegner zählt normal).',
      ],
      vp: ['Am Ende jedes TP ab TP2: 1 VP, wenn du den Ritual-Site-Marker kontrollierst, 1 VP mehr, wenn kein Gegner ihn umkämpft.'],
    },
    'Targeted for Elimination': {
      rev: 'Erster Einsatz des Strategic Gambits.',
      add: [
        'Als Strategic Gambit ab TP2: Wähle drei Gegner (keine, die für die Kill Op ignoriert werden). Der Gegner bestimmt zwei davon als deine Ziele für dieses TP.',
      ],
      vp: ['1 VP, wann immer ein eigener Operator eines dieser Ziele ausschaltet.'],
    },
    'Blood Rites': {
      rev: 'Erster Einsatz des Strategic Gambits.',
      add: [
        'Als Strategic Gambit in TP2: Lege drei Ceremony-Marker in die Killzone, mehr als 4" voneinander entfernt.',
        'Wird ein Gegner ausgeschaltet (nicht für die Kill Op ignoriert), wählst du einen deiner Ceremony-Marker bis 3" von ihm, der noch nicht blooded ist: Er wird „blooded“.',
      ],
      act: [
        [
          'Blood Ritual',
          '1AP',
          'Ein blooded Ceremony-Marker, den der Operator umkämpft, wird zusätzlich „anointed“.',
          'Nicht in gegnerischer Kontrollreichweite.',
        ],
      ],
      vp: ['Am Ende der Schlacht: 1 VP pro blooded Marker, 1 VP mehr für jeden, der auch anointed ist.'],
    },
    Trophies: {
      rev: 'Erster gelegter Trophy-Marker.',
      add: [
        'Bis zu sechsmal pro Schlacht: Wird ein Gegner ausgeschaltet (nicht für die Kill Op ignoriert), legst du vor dem Entfernen einen Trophy-Marker in seine Kontrollreichweite.',
      ],
      act: [['Claim Trophy', '1AP', 'Entferne einen Trophy-Marker, den der Operator kontrolliert.', OPN1]],
      vp: ['1 VP pro Claim-Trophy-Aktion, höchstens 2 VP pro TP.'],
    },
  },
  ao25: {
    Secure: OPC.Secure,
    Loot: OPC.Loot,
    Transmission: OPC.Transmission,
    Orb: {
      add: ['Zu Beginn der Schlacht liegt der Orb-Token auf dem Mittel-Ziel.'],
      act: [
        [
          'Move Orb',
          '1AP',
          'Kontrolliert der Operator das Ziel mit dem Orb: Vom Mittel-Ziel legst du ihn auf ein Spieler-Ziel deiner Wahl, von einem Spieler-Ziel zurück auf die Mitte.',
          OPN1,
        ],
      ],
      vp: ['Am Ende jedes TP ab TP2: 1 VP pro kontrolliertem Ziel-Marker ohne Orb-Token.'],
    },
    'Stake Claim': {
      rev: 'Zu Beginn des Gambit-Schritts jeder Strategy Phase ab TP2.',
      add: [
        'Zu Beginn des Gambit-Schritts ab TP2 wählt jeder Spieler (Initiative zuerst) einen Ziel-Marker und eine Ansage: Entweder kontrollieren deine Operatoren ihn am Ende des TP, oder kein Gegner umkämpft ihn am Ende des TP.',
        'Jeder Marker muss genau einmal pro Schlacht gewählt werden.',
      ],
      vp: ['Am Ende jedes TP ab TP2: 1 VP, wenn du mehr Ziel-Marker kontrollierst als der Gegner.', '1 VP, wenn deine Ansage zutrifft.'],
      n: 'Mit offizieller Errata vom November 2026.',
    },
    'Energy Cells': {
      add: [
        'Ziel-Marker dürfen mit Pick Up Marker aufgenommen werden: in TP2 für 2AP zusätzlich, in TP3 für 1AP zusätzlich (nicht kostenlos, nicht verbilligt), in TP4 normal.',
        'Wer einen Ziel-Marker trägt, darf nicht mehr als 6" entfernt neu aufgestellt werden.',
      ],
      vp: [
        'Am Ende jedes TP ab TP2: 1 VP, wenn du mehr Ziel-Marker kontrollierst als der Gegner.',
        'Am Ende der Schlacht: 1 VP pro Ziel-Marker, den deine Operatoren tragen.',
      ],
    },
    Download: {
      act: [
        [
          'Download',
          '1AP',
          'Das Mittel-Ziel oder das gegnerische Ziel, das der Operator kontrolliert, wird heruntergeladen.',
          'Nicht in TP1 und TP2, nicht in gegnerischer Kontrollreichweite. Jedes Ziel nur einmal pro Schlacht.',
        ],
      ],
      vp: [
        'Am Ende jedes TP ab TP2: 1 VP, wenn du mehr Ziel-Marker kontrollierst als der Gegner. Heruntergeladene Marker zählen dabei nicht.',
        'Download in TP3: 1 VP. Download in TP4: 2 VP.',
      ],
    },
    Data: {
      act: [
        [
          'Compile Data',
          '1AP',
          'Ein kontrollierter Ziel-Marker erhält 1 Data-Punkt (mit einem Würfel mitzählen).',
          OPN1 + ' Pro Marker nur einmal pro TP.',
        ],
        [
          'Send Data',
          '1AP',
          'Entferne alle Data-Punkte von einem kontrollierten Ziel-Marker.',
          'Erst in TP4, nicht in gegnerischer Kontrollreichweite und nur, wenn der Marker Data-Punkte hat.',
        ],
      ],
      vp: [
        'Am Ende von TP2 und TP3: 1 VP, wenn deine Operatoren in diesem TP mehr Compile-Data-Aktionen gemacht haben als die gegnerischen.',
        'Send Data: VP in Höhe der entfernten Data-Punkte.',
      ],
    },
    Reboot: {
      add: [
        'Beim Aufbau die Ziel-Marker mit 1 bis 3 nummerieren.',
        'Zu Beginn jedes Gambit-Schritts wählen beide Spieler verdeckt eine Nummer (Würfel in der Hand) und decken gleichzeitig auf. Gleiche Wahl: Dieser Marker ist in diesem TP inert. Verschiedene Wahl: Der nicht gewählte Marker ist inert.',
      ],
      act: [['Reboot', '2AP', 'Ein inerter Ziel-Marker, den der Operator kontrolliert, ist nicht mehr inert.', OPN1]],
      vp: ['Am Ende jedes TP ab TP2: 1 VP pro kontrolliertem Ziel-Marker. Inerte Marker zählen nicht.'],
    },
    'Plant Devices': {
      rev: 'Erste Plant-Device-Aktion.',
      act: [
        [
          'Plant Device',
          '1AP',
          'Ein kontrollierter Ziel-Marker erhält einen deiner Device-Tokens.',
          OPN1 + ' Nicht, wenn der Marker schon einen deiner Tokens hat.',
        ],
      ],
      vp: [
        'Am Ende jedes TP ab TP2: 1 VP, wenn das gegnerische Ziel deinen Device-Token hat.',
        '1 VP für jeden anderen Ziel-Marker mit deinem Token, den Gegner umkämpfen.',
        'Höchstens 2 VP pro TP.',
      ],
    },
    'Steal Intelligence': {
      rev: 'Erster ausgeschalteter Gegner.',
      add: [
        'Wird ein Gegner ausgeschaltet, legst du vor dem Entfernen einen Intelligence-Marker in seine Kontrollreichweite.',
        'Deine Operatoren dürfen ihn aufnehmen. Jeder darf zwei Intelligence-Marker tragen, oder einen und einen anderen Marker.',
      ],
      vp: [
        'Am Ende jedes TP ab TP2: 1 VP, wenn deine Operatoren mindestens einen Intelligence-Marker tragen.',
        'Am Ende der Schlacht: 1 VP pro getragenem Intelligence-Marker.',
      ],
    },
    'Track Enemy': {
      rev: 'Erste VP aus dieser Op.',
      add: [
        'Ein Gegner wird getrackt, wenn er ein gültiges Ziel für einen eigenen Operator bis 6" ist. Dieser braucht eine Conceal-Order, darf selbst kein gültiges Ziel für diesen Gegner sein und nicht in gegnerischer Kontrollreichweite stehen.',
      ],
      vp: [
        'Am Ende jedes TP ab TP2: ein getrackter Gegner 1 VP (in TP4 2 VP), zwei oder mehr getrackte Gegner 2 VP.',
        'Höchstens 2 VP pro TP.',
      ],
    },
    Flank: {
      rev: 'Als Strategic Gambit.',
      add: [
        'Teile die Killzone in eine linke und eine rechte Flanke: Die Linie läuft wie die Mittellinie, aber von der Mitte deiner Kante zur Mitte der gegnerischen.',
        'Ein Operator umkämpft eine Flanke, wenn er ganz in ihr und ganz im gegnerischen Gebiet steht. Du kontrollierst sie, wenn deine Operatoren dort mehr APL haben als die gegnerischen.',
      ],
      vp: [
        'Nach dem Aufdecken, am Ende jedes TP ab TP2: 1 VP pro kontrollierter Flanke. In TP4 2 VP für eine Flanke, die du auch am Ende von TP3 kontrolliert hast.',
        'Höchstens 2 VP pro TP.',
      ],
    },
    Retrieval: {
      rev: 'Erste VP aus dieser Op.',
      act: [
        [
          'Retrieve',
          '1AP',
          'Kontrolliert der Operator einen Ziel-Marker, den dein Team noch nicht durchsucht hat, trägt er danach einen Retrieval-Marker, und der Ziel-Marker gilt als durchsucht. Retrieval-Marker dürfen aufgenommen werden.',
          OPN1 + ' Nicht, wenn er schon einen Marker trägt.',
        ],
      ],
      vp: [
        '1 VP, wenn dein Team einen Ziel-Marker zum ersten Mal durchsucht.',
        'Am Ende der Schlacht: 1 VP pro getragenem Retrieval-Marker.',
      ],
    },
    'Scout Enemy Movement': {
      rev: 'Erste Scout-Aktion.',
      act: [
        [
          'Scout',
          '1AP',
          'Ein bereiter Gegner, sichtbar und mehr als 6" entfernt, wird bis zum Ready-Schritt der nächsten Strategy Phase beobachtet.',
          'Nicht mit Engage-Order, nicht im ersten TP, nicht in gegnerischer Kontrollreichweite.',
        ],
      ],
      vp: [
        'Am Ende jedes TP ab TP2: 1 VP pro beobachtetem Gegner, der für deine Operatoren sichtbar ist (egal, wer ihn gescoutet hat).',
        'Höchstens 2 VP pro TP.',
      ],
    },
    'Plant Banner': {
      rev: 'Bei der Plant-Banner-Aktion.',
      act: [
        [
          'Plant Banner',
          '1AP',
          'Lege deinen Banner-Marker in die Kontrollreichweite: ganz im gegnerischen Gebiet und mehr als 5" von neutralen Kanten. Alle Operatoren dürfen ihn aufnehmen.',
          OPN1 + ' Nur einmal pro Schlacht.',
        ],
      ],
      vp: [
        'Am Ende jedes TP ab TP2: 1 VP, wenn das Banner ganz im gegnerischen Gebiet liegt und du es kontrollierst, 2 VP, wenn zusätzlich kein Gegner es umkämpft. Ein getragenes Banner zählt nicht.',
      ],
    },
    Martyrs: {
      rev: 'Erster eigener Operator, der ausgeschaltet wird, während er einen Ziel-Marker umkämpft.',
      add: ['Dann erhält dieser Marker einen Martyr-Token. Das gilt nur beim ersten Ausschalten jedes Operators.'],
      vp: [
        'Am Ende jedes TP ab TP2: Umkämpfst du einen Marker mit Martyr-Tokens, darfst du beliebige davon entfernen. 1 VP pro Token, 2 VP, wenn du den Marker auch kontrollierst.',
        'Höchstens 2 VP pro TP.',
      ],
    },
    Envoy: {
      rev: 'Erste Wahl eines Envoys.',
      add: [
        'Als Strategic Gambit ab TP2: Bestimme einen eigenen Operator als Envoy bis zum nächsten Ready-Schritt. Nie zweimal derselbe und keiner, der für die Kill Op ignoriert wird.',
      ],
      vp: [
        'Am Ende jedes TP ab TP2: 1 VP, wenn der Envoy ganz im gegnerischen Gebiet und nicht in gegnerischer Kontrollreichweite steht. 2 VP, wenn er in diesem TP zudem keine Wunden verloren hat.',
      ],
    },
    Rout: {
      rev: 'Erste VP aus dieser Op.',
      vp: [
        'Schaltet ein eigener Operator bis 6" von der gegnerischen Drop Zone einen Gegner aus: 1 VP, 2 VP, wenn der Gegner einen Wounds-Wert von 12 oder mehr hatte.',
        'Höchstens 2 VP pro TP.',
      ],
    },
    'Sweep & Clear': {
      rev: 'Erster Gegner, der beim Umkämpfen eines Ziels ausgeschaltet wird, oder erste Clear-Aktion.',
      add: ['Wird ein Gegner ausgeschaltet, der einen Ziel-Marker umkämpft, ist dieser Marker bis zum nächsten Ready-Schritt „swept“.'],
      act: [['Clear', '1AP', 'Ein kontrollierter Ziel-Marker ist für dieses TP „cleared“.', OPN1]],
      vp: [
        'Am Ende jedes TP ab TP2: Ist das Mittel- oder das gegnerische Ziel cleared und umkämpft es kein Gegner, 1 VP, 2 VP, wenn es auch swept ist.',
        '1 VP, wenn du einen swept Marker kontrollierst.',
        'Höchstens 2 VP pro TP.',
      ],
    },
    Dominate: {
      rev: 'Erster Gegner, den ein eigener Operator ausschaltet.',
      add: ['Jeder Kill gibt dem eigenen Operator einen Dominate-Token, bei Gegnern mit einem Wounds-Wert von 13 oder mehr zwei.'],
      vp: [
        'Am Ende von TP3 und TP4 darfst du Tokens von eigenen Operatoren in der Killzone entfernen, die nicht ausgeschaltet sind: 1 VP pro Token, höchstens 3 VP pro TP.',
      ],
      n: 'Mit offizieller Errata vom November 2026.',
    },
  },
};
const CDX = {
  Devastator: 'Schießt ein Angels-of-Death-Operator auf einen Gegner, der mehr als 6" entfernt ist, haben seine Waffen Balanced.',
  Tactical: 'Schießt ein Angels-of-Death-Operator auf einen Gegner bis 6", haben seine Waffen Balanced.',
  Assault: 'Kämpft ein Angels-of-Death-Operator oder schlägt er zurück, haben seine Waffen Balanced.',
};
const CTX = {
  Aggressive:
    'Die Nahkampfwaffen des Operators haben Rending: Hast du mindestens einen Krit, darfst du einen normalen Erfolg in einen Krit umwandeln.',
  Dueller:
    'Beim Kämpfen oder Zurückschlagen darf jeder normale Erfolg einen ungelösten kritischen Erfolg blocken, außer die gegnerische Waffe hat Brutal.',
  Resolute: 'Änderungen an der APL des Operators werden ignoriert, und Shock des Gegners wirkt nicht auf ihn.',
  Stealthy:
    'Wird auf den Operator geschossen und er darf Cover-Saves behalten, behält er einen zusätzlichen Cover-Save oder einen Cover-Save als Krit. Nicht kumulativ mit dem verbesserten Cover-Save durch Vantage.',
  Mobile:
    'Fall Back kostet 1AP weniger. Charge ist auch aus gegnerischer Kontrollreichweite heraus erlaubt (für die Bewegung gelten dann die normalen Bedingungen).',
  Hardy: 'Wird auf den Operator geschossen, sind Verteidigungswürfel ab 5+ kritische Erfolge.',
  Sharpshooter:
    'Schießt der Operator in einer Aktivierung ohne Charge, Fall Back und Reposition, haben seine Bolt-Waffen Accurate 1 und Severe.',
  'Siege Specialist':
    'Die Fernkampfwaffen des Operators haben Saturate. Kämpft er oder schlägt er zurück, dürfen Gegner nicht unterstützen.',
};
function ctDet(list) {
  list = (list && list.length ? list : Object.keys(CTX)).filter(k => CTX[k]);
  return `<div class="ctds">${list.map(k => `<details class="ctd"><summary>${esc(k)}</summary><p>${esc(CTX[k])}</p></details>`).join('')}</div>`;
}

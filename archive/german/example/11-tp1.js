/* example/11-tp1: Steps: Turning Point 1 */
/* ---- TP1 ---- */
chap('TP 1');
st({
  ph: PH(1, SP),
  h: 'Initiative und Ready',
  fn: () => {
    S.ini = AOD;
    cp(0, 1);
    cp(1, 1);
  },
  b: () =>
    P(
      'In Approved Ops 2025 wird in jedem TP um die Initiative gewürfelt, auch im ersten: Angels of Death 6, Plague Marines 3. Die Angels of Death nehmen die Initiative und aktivieren zuerst.',
    ) +
    DI([
      ['Angels of Death', 'c6'],
      ['Plague Marines', 'n3'],
    ]) +
    P('Ready-Schritt: Jeder erhält 1CP (jetzt je 3CP). Alle Operatoren sind bereit.') +
    R(
      'Primary Op:',
      'außerdem wählt jeder geheim eine Primary Op. Die Angels of Death nehmen die Crit Op, die Plague Marines die Kill Op. Am Ende bringt die Primary Op die Hälfte ihrer VP noch einmal.',
    ),
  f: { all: 1, d: 36 },
});
st({
  ph: PH(1, SP),
  h: 'Gambits',
  fn: () => {
    cp(0, -1);
    cp(1, -1);
    ply(0, 'S', 'Combat Doctrine: Devastator', 'cd');
    ply(1, 'S', 'Cloud of Flies', 'cof');
    eqAdd({ id: 'flies', t: 'flies', x: 21.4, y: 11.0 });
    ring(21.4, 11.0, 1, '1"', '#a6c25b');
    note(
      'eq:flies',
      'Genau dort platziert, wo der Heavy Gunner stehen will. Ein Plague Marine ganz bis 1" darum ist gegen Schüsse aus mehr als 3" obscured.',
    );
  },
  b: () =>
    P('Beginnend mit der Initiative setzen die Spieler abwechselnd Strategy Ploys ein oder passen:') +
    UL([
      '<b>Angels of Death: Combat Doctrine (1CP), Devastator.</b> Bis zum Ende des TP haben ihre Waffen <b>Balanced</b> (einen Angriffswürfel neu würfeln), wenn sie auf Ziele weiter als 6" schießen.',
      `<b>Plague Marines: Cloud of Flies (1CP).</b> Sie legen den ${LK('eq:flies', 'Cloud-of-Flies-Marker')}. Ein Plague Marine ganz bis 1" darum ist gegen Schützen weiter als 3" obscured.`,
      'Beide passen nacheinander, damit endet der Gambit-Schritt. CP: je 2.',
    ]),
  f: { x: 20, y: 11, d: 24, yaw: -0.4, p: 0.9 },
});
st({
  ph: PH(1, FP),
  who: AOD,
  h: 'Warrior rückt vor',
  fn: () => {
    act('war', 'E');
    mv('war', [[10.6, 12.6]], { max: 6 });
    ex('war');
  },
  b: () =>
    P(
      `Die Aktivierungen wechseln sich ab, je ein Operator. Der ${N('war')} (Assault Intercessor Warrior) beginnt: Er wechselt auf <b>Engage</b> und macht ein <b>Reposition</b> (1AP) bis zu seinem Move von 6", in den Gang zwischen den beiden Strongholds.`,
    ) +
    R(
      'Engage / Conceal:',
      'mit Engage darf ein Operator schießen, chargen und counteracten. Mit Conceal ist er in Deckung kein gültiges Ziel, darf aber selbst nicht schießen oder chargen.',
    ) +
    R(
      'Bewegung messen:',
      'jede gerade Teilstrecke wird auf den nächsten vollen Zoll aufgerundet: 5,9" zählen als 6". Die Zahl an jedem Pfeil ist die Strecke, die zählt.',
    ) +
    P(
      'Er hat APL 3, also bleiben 2AP, aber noch ist nichts in Reichweite. Nach seiner Aktivierung ist er <b>expended</b> (abgedunkeltes Schild).',
    ),
  f: () => fo('war', 22),
});

st({
  ph: PH(1, FP),
  who: PM,
  h: 'Heavy Gunner in die Cloud of Flies',
  fn: () => {
    act('hg', 'E');
    mv('hg', [[21.2, 11.6]], { max: 5 });
    ex('hg');
    ring(21.4, 11.0, 1, '1"', '#a6c25b');
    note(
      'op:hg',
      'Ganz bis 1" an der Cloud of Flies: obscured gegen Schützen weiter als 3". Die Heavy Rubble H neben ihm gibt Deckung gegen Schüsse von Westen.',
    );
  },
  b: () =>
    P(
      `Der ${N('hg')} (Heavy Gunner) geht durch die Lücke zwischen den Ruinen C und E (Engage, Reposition 5") und bleibt ganz bis 1" an der ${LK('eq:flies', 'Cloud of Flies')} stehen.`,
    ) + P('Sein Plague spewer reicht nur 7", schießen kann er noch nicht. In der Wolke ist jeder Schuss aus der Ferne obscured.'),
  f: () => fo('hg', 20, { yaw: 0.4 }),
});
st({
  ph: PH(1, FP),
  who: AOD,
  h: 'Sniper: Optics',
  fn: () => {
    act('snp', 'C');
    note(
      'op:snp',
      'Obere Ebene von Stronghold B, 2,45" über dem Boden: Vantage. Conceal-Order, aber sein Gewehr ist Silent, er darf trotzdem schießen.',
    );
  },
  b: () =>
    P(
      `Der ${N('snp')} aktiviert und behält <b>Conceal</b>: Sein Gewehr ist <b>Silent</b>, er darf trotzdem schießen und bleibt selbst schwer zu treffen.`,
    ) +
    P(
      `1. Aktion, <b>Optics (1AP)</b>: Bis zu seiner nächsten Aktivierung sind seine Ziele nicht obscured. Das hebt die ${LK('eq:flies', 'Cloud of Flies')} um den Heavy Gunner auf.`,
    ) +
    R(
      'Obscured:',
      'ein Ziel ist obscured, wenn Heavy-Gelände (oder ein Effekt wie die Cloud of Flies) es aus der Ferne verdeckt. Der Schütze verliert dann einen Erfolg, und Krits zählen als normale Treffer.',
    ),
  f: () => fo('snp', 18, { yaw: -0.5, p: 0.8 }),
});
st({
  ph: PH(1, FP),
  who: AOD,
  h: 'Sniper schießt auf den Heavy Gunner',
  fn: () => {
    shot('snp', 'hg', 'Executioner');
    dmg('hg', 6);
    ex('snp');
    note('op:hg', '6 Schaden vom Sniper: noch 8/14. Noch nicht verletzt (dafür müssten es weniger als 7 sein).');
  },
  b: () =>
    P('2. Aktion, <b>Shoot</b> mit der Executioner-Munition auf den Heavy Gunner (Atk 4, Hit 2+, Dmg 3/4). Seinen 3. AP nutzt er nicht.') +
    R(
      'Accurate 2:',
      'Vantage (er steht mindestens 2" höher als das Ziel) gibt Accurate 1, Sharpshooter (Bolt-Waffe, nicht bewegt) ein weiteres Accurate 1. Zwei Würfel zählen ohne Wurf als normale Erfolge; die anderen zwei würfelt er.',
    ) +
    DI(
      [
        ['Angriff: 2 automatisch, Würfe 6 und 1. Doktrin Devastator (Ziel weiter als 6"): Balanced, die 1 neu → 4', 'a a c6 r1>n4'],
        ['Verteidigung (Heavy Gunner, Save 3+): kein Cover Save, weil das Gewehr Saturate hat', 'n5 n3 f2', 1],
      ],
      '1 Krit + 3 normale Treffer gegen 2 normale Saves. Der Plague Marine blockt zwei normale Treffer. Übrig: Krit (4) + normal (3). <b>Disgustingly Resilient</b>: W6 für jeden Treffer mit 3+ Schaden: 5 (Krit −1 → 3) und 2 (kein Effekt, 3). <b>6 Schaden</b>: 14 → 8.',
    ),
  f: () => ({ x: 13, y: 8.5, z: 0, d: 30, yaw: -0.55, p: 0.75 }),
});
st({
  ph: PH(1, FP),
  who: PM,
  h: 'Icon Bearer: Reposition',
  fn: () => {
    act('icn', 'E');
    mv(
      'icn',
      [
        [23.2, 11.7],
        [21.0, 13.5],
      ],
      { max: 5 },
    );
  },
  b: () =>
    P(`Auch der ${N('icn')} (Icon Bearer) kommt durch die Lücke zwischen den Ruinen C und E.`) +
    R(
      'Bewegung:',
      'eine Bewegung darf aus mehreren geraden Teilstrecken bestehen, jede wird für sich aufgerundet. Hier geht er um die Ecke von Ruine C: 1,7" + 2,8" zählen als 2" + 3" = 5", sein voller Move.',
    ),
  f: () => fo('icn', 20, { yaw: 0.3 }),
});
st({
  ph: PH(1, FP),
  who: PM,
  h: 'Icon Bearer: Dash hinter den Schutt',
  fn: () => {
    mv('icn', [[20.6, 14.8]], { max: 3 });
    ex('icn');
    note('op:icn', 'In Deckung: Heavy Rubble H liegt zwischen ihm und jedem Schützen im Westen, bis 1" von ihm.');
  },
  b: () =>
    P(
      `2. Aktion, <b>Dash</b> (1AP, bis 3"): 1,4", gezählt als 2". Er steht jetzt nördlich der Heavy Rubble ${LK('tr:H', 'H')}, in Deckung gegen Westen und einen Schritt näher an Stronghold A für den nächsten Zug.`,
    ),
  f: () => fo('icn', 20, { yaw: 0.3 }),
});
st({
  ph: PH(1, FP),
  who: AOD,
  h: 'Heavy bolter gegen Deckung',
  fn: () => {
    act('hvy', 'E');
    shot('hvy', 'icn', 'Heavy bolter');
    dmg('icn', 7);
    ex('hvy');
    note('op:icn', '7 Schaden: noch 7/14. Genau die Hälfte ist noch nicht verletzt; verletzt heißt weniger als die Hälfte.');
    note(
      'tr:H',
      'Heavy Rubble zwischen Heavy Intercessor und Icon Bearer, bis 1" vom Ziel: Der Icon Bearer ist in Deckung. Obscured ist er nicht, weil sie bis 1" am Ziel liegt.',
    );
  },
  b: () =>
    P(
      `Der ${N('hvy')} (Heavy Intercessor Gunner) bewegt sich nicht: So bleibt Sharpshooter aktiv (Accurate 1 und Severe für seinen Heavy bolter). Er schießt den Heavy bolter (focused, Atk 5, Hit 3+, Dmg 4/5, Piercing Crits 1) auf den 19" entfernten Icon Bearer.`,
    ) +
    DI(
      [
        ['Angriff: 1 automatisch, Würfe 6, 5, 2, 1. Balanced (Devastator): die 1 → 3', 'a c6 n5 f2 r1>n3'],
        [
          'Verteidigung: Das Ziel ist in Deckung (Schutt H), also ist ein Würfel ungewürfelt ein Cover Save. Piercing Crits 1: Er hat einen Krit behalten, also nimmt der Verteidiger nur 2 Würfel. Den anderen würfelt er: 6',
          'cv c6',
          1,
        ],
      ],
      '1 Krit + 3 normale Treffer gegen 1 kritischen und 1 normalen Save. Der kritische Save blockt den Krit, der normale einen normalen Treffer. Zwei normale Treffer à 4 bleiben. Disgustingly Resilient: 4 (−1 → 3) und 1 (4). <b>7 Schaden</b>: 14 → 7.',
    ),
  f: () => ({ x: 12, y: 12.5, z: 0, d: 30, yaw: -0.05, p: 0.6 }),
});
st({
  ph: PH(1, FP),
  who: PM,
  h: 'Plaguecaster zur Leiter',
  fn: () => {
    act('mpc', 'E');
    mv('mpc', [[22.9, 11.8]], { max: 5 });
    ex('mpc');
  },
  b: () =>
    P(
      `Der ${N('mpc')} (Plaguecaster) wechselt auf Engage und macht ein <b>Reposition</b>. Er wartet am Fuß der ${LK('eq:lad2', 'Leiter')} an Ruine C, bereit zum Klettern im nächsten Zug.`,
    ),
  f: () => fo('mpc', 18, { yaw: 0.4 }),
});
st({
  ph: PH(1, FP),
  who: AOD,
  h: 'Gunner in den Gang',
  fn: () => {
    act('gun', 'E');
    mv('gun', [[7.0, 13.2]], { max: 6 });
    ex('gun');
  },
  b: () => P(`Der ${N('gun')} (Intercessor Gunner) folgt dem Warrior in Richtung des Gangs zwischen den Strongholds (Engage, Reposition).`),
  f: () => fo('gun', 20, { yaw: -0.3 }),
});
st({
  ph: PH(1, FP),
  who: PM,
  h: 'Fighter nimmt die Nordgasse',
  fn: () => {
    act('ftr', 'E');
    mv('ftr', [[20.1, 20.2]], { max: 5 });
    ex('ftr');
  },
  b: () => P(`Der ${N('ftr')} (Fighter) geht durch die Nordgasse oberhalb von Ruine C nach Westen (Engage, Reposition).`),
  f: () => fo('ftr', 20, { yaw: 0.4 }),
});
st({
  ph: PH(1, FP),
  who: AOD,
  h: 'Grenadier nach Norden',
  fn: () => {
    act('grn', 'E');
    mv('grn', [[10.4, 20.9]], { max: 6 });
    ex('grn');
  },
  b: () =>
    P(
      `Der ${N('grn')} (Grenadier) nimmt die Nordgasse auf seiner Seite, oberhalb von Stronghold A. Er will später für das Banner ins gegnerische Gebiet.`,
    ),
  f: () => fo('grn', 20, { yaw: -0.2 }),
});
st({
  ph: PH(1, FP),
  who: PM,
  h: 'Bombardier zu seinem Marker',
  fn: () => {
    act('bom', 'E');
    mv('bom', [[20.6, 4.0]], { max: 5 });
    ex('bom');
  },
  b: () => P(`Der ${N('bom')} (Bombardier) geht südlich um Ruine E zu seinem eigenen ${LK('mk:or', 'orangen Marker')}.`),
  f: () => fo('bom', 20, { yaw: 0.3 }),
});
st({
  ph: PH(1, FP),
  who: AOD,
  h: 'Sergeant hält auf den grauen Marker zu',
  fn: () => {
    act('sgt', 'E');
    mv('sgt', [[9.0, 11.7]], { max: 6 });
    ex('sgt');
  },
  b: () =>
    P(`Der ${N('sgt')} (Sergeant) bewegt sich zum ${LK('mk:g', 'grauen Marker')} (Engage, Reposition).`) +
    R('Warum noch kein Secure?', 'die Aktion Secure ist in TP1 nicht erlaubt. Alle bringen sich für TP2 in Stellung.'),
  f: () => fo('sgt', 20, { yaw: -0.3 }),
});
st({
  ph: PH(1, FP),
  who: PM,
  h: 'Letzte Aktivierung von TP1',
  fn: () => {
    act('cha', 'E');
    mv('cha', [[21.7, 20.8]], { max: 5 });
    ex('cha');
  },
  b: () =>
    P(`Der ${N('cha')} (Champion) folgt dem Fighter durch die Nordgasse. Alle zwölf Operatoren sind jetzt aktiviert.`) +
    R(
      'Ende von TP1:',
      'Secure, Plant Banner und Sweep & Clear werten erst ab TP2, und noch ist niemand ausgeschaltet, also gibt es keine Punkte. Stand: 0 : 0.',
    ),
  f: () => fo('cha', 22, { yaw: 0.5 }),
});

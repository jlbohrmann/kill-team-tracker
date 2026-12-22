/* example/13-tp3: Steps: Turning Point 3 */
/* ---- TP3 ---- */
chap('TP 3');
st({
  ph: PH(3, SP),
  h: 'Die Initiativkarte',
  fn: () => {
    S.ini = PM;
    cp(1, 1);
    cp(0, 2);
    readyAll();
    cp(1, -1);
    cp(0, -1);
    ply(1, 'S', 'Lumbering Death', 'lum');
    ply(0, 'S', 'Combat Doctrine: Assault', 'cd');
  },
  b: () =>
    P(
      'Wurf um die Initiative: Angels of Death 5, Plague Marines 3. Jetzt spielen die Plague Marines ihre Initiativkarte <b>Re-roll</b>: Sie würfeln ihren Würfel neu und bekommen eine 6. Die Plague Marines nehmen die Initiative.',
    ) +
    DI([
      ['Angels of Death', 'n5'],
      ['Plague Marines', 'r3>c6'],
    ]) +
    UL([
      'Ready: Plague Marines +1CP (2), Angels of Death +2CP (6).',
      '<b>Plague Marines: Lumbering Death (1CP).</b> Ihre Waffen haben <b>Ceaseless</b> (alle Würfel mit einem gewählten Ergebnis neu würfeln), wenn sich der Operator in seiner Aktivierung höchstens 3" bewegt hat, und immer beim Zurückschlagen.',
      '<b>Angels of Death: Combat Doctrine, Assault (1CP).</b> Balanced im Nahkampf. CP: Angels of Death 5, Plague Marines 1.',
    ]),
  f: { all: 1, d: 36 },
});
st({
  ph: PH(3, FP),
  who: PM,
  h: 'Fighter chargt den Gunner',
  fn: () => {
    act('ftr', 'E');
    mv(
      'ftr',
      [
        [17.6, 13.2],
        [14.5, 13.0],
      ],
      { max: 7, charge: 1 },
    );
  },
  b: () =>
    P(
      `Der ${N('ftr')} macht einen <b>Charge</b> (1AP): Move + 2" = 7", Ende in Kontrollreichweite des ${N('gun')} (Intercessor Gunner). Er hat sich mehr als 3" bewegt, Lumbering Death hilft ihm also nicht.`,
    ) +
    R(
      'Charge:',
      'nur mit Engage-Order und nur, wenn der Operator nicht schon in Kontrollreichweite eines Gegners ist. Die Bewegung muss in Kontrollreichweite (1") eines Gegners enden.',
    ),
  f: () => fo('ftr', 16, { yaw: -0.3, p: 0.85 }),
});
st({
  ph: PH(3, FP),
  who: PM,
  h: 'Fighter: Fight',
  fn: () => {
    tok('gun', 'poison');
    dmg('gun', 5);
    dmg('ftr', 3);
    dmg('gun', 4);
    dmg('ftr', 3);
    dmg('gun', 4);
    dmg('gun', 4);
    ex('ftr');
    note('op:ftr', 'Nach dem Kampf noch 8/14.');
  },
  b: () =>
    P(
      '2. Aktion, <b>Fight</b> (1AP). Beide würfeln gleichzeitig ihre Angriffswürfel, dann lösen sie abwechselnd je einen Würfel auf, beginnend mit dem Angreifer.',
    ) +
    DI(
      [
        ['Fighter, Flail of Corruption (Atk 5, Hit 3+, Dmg 4/5, Brutal, Severe, Shock, Poison)', 'c6 n5 n3 n3 f2'],
        ['Gunner schlägt mit den Fäusten zurück (Atk 4, Hit 3+, Dmg 3/4). Doktrin Assault: Balanced, eine 1 neu → 6', 'n5 n4 r1>c6 f1'],
      ],
      '<b>Brutal:</b> Der Gunner darf nur mit Krits blocken. <b>Shock:</b> Wenn der Fighter zum ersten Mal mit einem Krit zuschlägt, wird zusätzlich ein normaler Erfolg des Gunner verworfen.',
    ) +
    UL([
      'Fighter Krit (5): Gunner 14 → 9, Gift-Token. Shock verwirft einen normalen Erfolg des Gunner.',
      'Gunner Krit (4), Disgustingly Resilient 5 → 3: Fighter 14 → 11.',
      'Fighter normal (4): Gunner 9 → 5. Gunner normal (3), Wurf 2: Fighter 11 → 8.',
      'Fighter normal (4): 5 → 1, und normal (4): Der Gunner ist <b>ausgeschaltet</b>. Blocken konnte er nichts: Seinen einzigen Krit hat er zum Zuschlagen genutzt.',
    ]),
  f: () => fo('ftr', 14, { yaw: -0.3, p: 0.85 }),
});
st({
  ph: PH(3, FP),
  who: AOD,
  h: 'Grenadier: Reposition',
  fn: () => {
    act('grn', 'E');
    mv(
      'grn',
      [
        [18.0, 19.8],
        [17.8, 15.8],
      ],
      { max: 6 },
    );
  },
  b: () =>
    P(
      `Der ${N('grn')} macht ein <b>Reposition</b> von 1,9" + 4" (gezählt 2" + 4" = 6") an der Ostseite von Stronghold A entlang, ins Gebiet der Plague Marines. Er bleibt mehr als 1" vom Champion entfernt, wie es ein Reposition verlangt.`,
    ),
  f: () => fo('grn', 18, { yaw: 0.4, p: 0.85 }),
});
st({
  ph: PH(3, FP),
  who: AOD,
  h: 'Grenadier setzt das Banner',
  fn: () => {
    eqAdd({ id: 'banner', t: 'banner', x: 17.8, y: 14.2 });
    S.ov.push({
      k: 'zone',
      P: [
        [15, 5],
        [30, 5],
        [30, 17],
        [15, 17],
      ],
      fill: 'rgba(233,215,122,.07)',
      c: 'rgba(233,215,122,.5)',
      l: 'Banner-Zone',
      lx: 22,
      ly: 5.6,
    });
    note('eq:banner', 'In TP3 vom Grenadier gesetzt: ganz im Gebiet der Plague Marines und mehr als 5" von oberer und unterer Kante.');
  },
  b: () =>
    P(
      `Er deckt die Tac Op <b>Plant Banner</b> auf und führt sie aus (1AP): Er setzt das ${LK('eq:banner', 'Banner')} in seine Kontrollreichweite, ganz im gegnerischen Gebiet und mehr als 5" von den neutralen Kanten (die gelbe Zone).`,
    ),
  f: () => fo('grn', 16, { yaw: 0.4, p: 0.85 }),
});
st({
  ph: PH(3, FP),
  who: AOD,
  h: 'Grenadier: Krak-Granate',
  fn: () => {
    shot('grn', 'mpc', 'Krak-Granate', { nochk: 1 });
    dmg('mpc', 8);
    ex('grn');
  },
  b: () =>
    P(
      '3. Aktion, <b>Shoot</b>: eine Krak-Granate (Range 6", Piercing 1, Saturate) auf den Plaguecaster oben auf Ruine C. Als Grenadier verbraucht er die Granaten des Teams nicht und trifft auf 3+ statt 4+.',
    ) +
    DI(
      [
        [
          'Angriff: 6, 4, 2, 1. <b>Purity Seals</b> (einmal pro TP, bei zwei oder mehr Fehlwürfen): einen Fehlwurf verwerfen und einen anderen als normalen Erfolg behalten',
          'c6 n4 n2 f1',
        ],
        ['Verteidigung: Piercing 1, also nur 2 Würfel', 'n3 f2', 1],
      ],
      '1 Krit + 2 normale gegen 1 normalen Save. Krit (5, Disgustingly Resilient 3: kein Effekt) und normal (4, Wurf 6: → 3) = 8 Schaden. Der Plaguecaster mit 8 Wunden ist <b>ausgeschaltet</b>.',
    ),
  f: () => fo('grn', 18, { yaw: 0.4, p: 0.85 }),
});
st({
  ph: PH(3, FP),
  who: PM,
  h: 'Champion chargt den Grenadier',
  fn: () => {
    act('cha', 'E');
    mv(
      'cha',
      [
        [18.8, 19.2],
        [19.5, 15.5],
      ],
      { max: 7, charge: 1 },
    );
  },
  b: () =>
    P(
      `Der ${N('cha')} macht einen <b>Charge</b> (Move + 2" = 7"): 2,4" + 3,8", gezählt 3" + 4" = 7", um Ruine C herum in die Kontrollreichweite des Grenadiers. Er hat sich mehr als 3" bewegt, Lumbering Death hilft ihm also nicht. Er steht danach auch bis 1" am Banner.`,
    ),
  f: () => fo('cha', 14, { yaw: 0.3, p: 0.8 }),
});
st({
  ph: PH(3, FP),
  who: PM,
  h: 'Champion gegen Grenadier',
  fn: () => {
    dmg('grn', 5);
    tok('grn', 'poison');
    dmg('cha', 4);
    dmg('grn', 5);
    heal('cha', 3);
    dmg('cha', 5);
    dmg('grn', 5);
    ex('cha');
    note('op:cha', 'Nach dem Kampf 9/15. Er steht bis 1" am Banner, also bestreitet er es.');
    note('eq:banner', 'Der Grenadier ist weg und der Champion bestreitet das Banner: Die Angels of Death kontrollieren es gerade nicht.');
  },
  b: () =>
    P('<b>Fight</b> (1AP) mit dem Plague sword (Atk 5, Hit 3+, Dmg 4/5, Severe, Poison, Toxic).') +
    DI(
      [
        ['Champion: 6, 5, 4, 3, 1', 'c6 n5 n4 n3 f1'],
        [
          'Grenadier schlägt zurück, Chainsword (Atk 5, Hit 3+, Dmg 4/5): Balanced würfelt die 1 neu → 4; Aggressive (Rending) macht einen normalen Erfolg kritisch',
          'c6 c6 n3 r1>n4 f2',
        ],
      ],
      'Champion 1 Krit + 3 normale, Grenadier 3 Krits + 1 normal (nach Rending).',
    ) +
    UL([
      'Champion Krit (5): Grenadier 14 → 9 und Gift-Token.',
      'Grenadier Krit (5), Disgustingly Resilient 6 → 4: Champion 15 → 11.',
      'Champion normaler Treffer, jetzt mit <b>Toxic</b> (+1, der Grenadier ist vergiftet): 5. Grenadier 9 → 4. <b>Grandfather\'s Blessing</b>: Ein vergifteter Gegner bis 7" hat Wunden verloren, also erhält der Champion 3 zurück (das Maximum pro TP): 11 → 14.',
      'Grenadier Krit (5), Wurf 1: Champion 14 → 9.',
      'Champion normal (5): Der Grenadier ist <b>ausgeschaltet</b>.',
    ]),
  f: () => fo('cha', 14, { yaw: 0.3, p: 0.8 }),
});
st({
  ph: PH(3, FP),
  who: AOD,
  h: 'Sergeant: erster Schuss',
  fn: () => {
    act('sgt', 'E');
    shot('sgt', 'ftr', 'Bolt rifle');
    dmg('ftr', 4);
  },
  b: () =>
    P(
      `Der ${N('sgt')} bewegt sich nicht (Sharpshooter: Accurate 1 und Severe) und schießt dank Astartes zweimal mit dem Bolt rifle (Atk 4, Hit 3+, Dmg 3/4, Piercing Crits 1) auf den ${N('ftr')}, der hinter der Light Rubble I in Deckung steht.`,
    ) +
    DI(
      [
        ['1. Schuss: 1 automatisch + 6, 4, 1', 'a c6 n4 f1'],
        ['Verteidigung: Cover Save + 1 Würfel (Piercing Crits)', 'cv n5', 1],
      ],
      'Beide normalen Treffer sind geblockt; der Krit macht 4 (Wurf 3: keine Reduktion). Fighter 8 → 4.',
    ),
  f: () => ({ x: 13.1, y: 10.5, z: 0, d: 16, yaw: -0.2, p: 0.85 }),
});
st({
  ph: PH(3, FP),
  who: AOD,
  h: 'Sergeant: zweiter Schuss',
  fn: () => {
    shot('sgt', 'ftr', 'Bolt rifle');
    dmg('ftr', 7);
    ex('sgt');
  },
  b: () =>
    P('Das Bolt rifle ist eine Bolt-Waffe, also kostet die zweite Shoot-Aktion die normalen 1AP.') +
    DI(
      [
        ['2. Schuss: 1 automatisch + 5, 3, 2. Severe macht einen normalen Treffer kritisch', 'a n5 n3 f2'],
        ['Verteidigung: Cover Save + 1 Würfel', 'cv f1', 1],
      ],
      'Ein normaler Treffer geblockt, Krit (4) + normal (3) kommen durch. Der Fighter ist <b>ausgeschaltet</b>: der 4. Kill der Angels of Death.',
    ),
  f: () => ({ x: 13.1, y: 10.5, z: 0, d: 16, yaw: -0.2, p: 0.85 }),
});
st({
  ph: PH(3, FP),
  who: PM,
  h: 'Bombardier verlässt seinen Marker',
  fn: () => {
    act('bom', 'E');
    mv('bom', [[19.9, 9.4]], { max: 5 });
  },
  b: () =>
    P(
      `Der ${N('bom')} verlässt den orangen Marker (er bleibt gesichert) und macht ein <b>Reposition</b> von 4,7" (gezählt 5") an Ruine D vorbei, bis er den Sergeant sieht.`,
    ),
  f: () => fo('bom', 18, { yaw: 0.2, p: 0.85 }),
});
st({
  ph: PH(3, FP),
  who: PM,
  h: 'Bombardier gegen die Barrikade',
  fn: () => {
    shot('bom', 'sgt', 'Boltgun');
    tok('sgt', 'poison');
    dmg('sgt', 3);
    ex('bom');
    note(
      'eq:pbar',
      'Protective in Aktion: Der Sergeant hat auf 2+ statt 3+ gerettet, weil die Barrikade zwischen ihm und dem Bombardier war.',
    );
  },
  b: () =>
    P('<b>Shoot</b> mit dem Boltgun auf den Sergeant. Mit <b>Plague Rounds</b> hat es Poison und Severe.') +
    DI(
      [
        ['Angriff: Boltgun (Atk 4, Hit 3+, Dmg 3/4)', 'c6 n5 n3 f1'],
        [
          'Verteidigung: Die Barrikade ist dazwischen → Cover Save, und <b>Protective</b> verbessert den Save auf 2+. Würfe 5 und 1; <b>Hardy</b> (Chapter Veteran) macht die 5 zu einem kritischen Save',
          'cv c5 f1',
          1,
        ],
      ],
      'Der kritische Save blockt den Krit, der Cover Save einen normalen Treffer. Ein normaler Treffer: 3 Schaden (15 → 12) und ein Gift-Token.',
    ),
  f: () => ({ x: 16, y: 9, z: 0, d: 20, yaw: 0.1, p: 0.85 }),
});
st({
  ph: PH(3, FP),
  who: AOD,
  h: 'Heavy Intercessor zieht um',
  fn: () => {
    act('hvy', 'E');
    mv('hvy', [[6.9, 12.0]], { max: 5 });
  },
  b: () =>
    P(
      `Aus seiner Ecke sieht der ${N('hvy')} den Bombardier nicht. Er macht ein <b>Reposition</b> von 4,9" (gezählt 5"). Weil er sich bewegt hat, ist Sharpshooter in dieser Aktivierung aus.`,
    ),
  f: () => fo('hvy', 18, { yaw: -0.2, p: 0.8 }),
});
st({
  ph: PH(3, FP),
  who: AOD,
  h: 'Heavy Intercessor schießt auf den Bombardier',
  fn: () => {
    shot('hvy', 'bom', 'Heavy bolter');
    dmg('bom', 4);
    ex('hvy');
  },
  b: () =>
    P('<b>Shoot</b> (1AP). Nach Reposition + Shoot bleibt 1AP, zu wenig für einen teuren zweiten Heavy-bolter-Schuss (2AP).') +
    DI(
      [
        ['Angriff', 'c6 n5 n3 f2 f1'],
        ['Verteidigung: keine Deckung; Piercing Crits 1 → 2 Würfel', 'n4 n4', 1],
      ],
      'Zwei Saves blocken die beiden normalen Treffer. Der Krit (5) sinkt auf 4 (Disgustingly Resilient 5). Bombardier 14 → 10.',
    ),
  f: () => ({ x: 13, y: 11, z: 0, d: 28, yaw: -0.1, p: 0.65 }),
});
st({
  ph: PH(3, FP),
  h: 'Counteract?',
  b: () =>
    P(
      'Alle Plague Marines sind jetzt aktiviert, die Angels of Death haben aber noch einen bereiten Operator (den Sniper). Bevor er aktiviert, dürfen die Plague Marines <b>counteracten</b>: Ein aktivierter Operator führt eine kostenlose 1AP-Aktion aus und bewegt sich höchstens 2". Dank Astartes dürfen Plague Marines das mit jeder Order.',
    ) +
    P(
      'Der Champion könnte 2" gehen, würde dann aber das Banner nicht mehr bestreiten. Der Bombardier hat nichts in Reichweite. Die Plague Marines verzichten.',
    ),
  f: { all: 1, d: 34 },
});
st({
  ph: PH(3, FP),
  who: AOD,
  h: 'Sniper schießt auf den Champion',
  fn: () => {
    act('snp', 'C');
    shot('snp', 'cha', 'Executioner');
    cp(0, -1);
    ply(0, 'F', 'Command Re-roll', 'crr');
    dmg('cha', 2);
    ex('snp');
    note('tr:I', 'Light Rubble zwischen Sniper und Champion: Light-Gelände macht nie obscured, Optics war also nicht nötig.');
    note('op:cha', '7/15: unter der Hälfte, also jetzt verletzt (−2" Move, trifft 1 schlechter).');
  },
  b: () =>
    P(
      `Der ${N('snp')} zielt auf den Champion. Diesmal liegt nur die Light Rubble ${LK('tr:I', 'I')} dazwischen, und Light-Gelände macht nie obscured, Optics braucht er also nicht. <b>Shoot</b> (1AP). Vantage + Sharpshooter: Accurate 2.`,
    ) +
    DI(
      [
        ['Angriff: 2 automatisch + 3 und 1. <b>Command Re-roll</b> (1CP): die 1 → 6', 'a a n3 r1>c6'],
        ['Verteidigung (Saturate: kein Cover Save)', 'c6 n5 n3', 1],
      ],
      '1 Krit + 3 normale gegen 1 kritischen + 2 normale Saves. Ein normaler Treffer bleibt: 3, reduziert auf 2 (Disgustingly Resilient 4). Champion 9 → 7: jetzt <b>verletzt</b>.',
    ),
  f: () => ({ x: 12, y: 10, z: 0, d: 30, yaw: -0.45, p: 0.75 }),
});
st({
  ph: PH(3, 'Ende des TP'),
  h: 'Wertung TP3',
  fn: () => {
    vp(0, 1);
    vp(1, 2);
    vp(0, 1);
    vp(1, 1);
  },
  b: () =>
    UL([
      '<b>Secure:</b> unverändert. Angels of Death 1VP, Plague Marines 2VP.',
      '<b>Kill Op:</b> Die Angels of Death haben jetzt 4 Kills → Grade 3 (+1VP). Die Plague Marines 3 Kills → Grade 2 (+1VP).',
      '<b>Plant Banner:</b> Kein Operator der Angels of Death kontrolliert das Banner, und der Champion bestreitet es → 0VP.',
    ]) +
    P(
      'Stand: <b>5 : 6</b>. Die Angels of Death haben noch drei Operatoren (Sergeant, Sniper, Heavy Intercessor), die Plague Marines zwei (Champion, Bombardier).',
    ),
  f: { all: 1, d: 36, p: 1.15, yaw: 0 },
});

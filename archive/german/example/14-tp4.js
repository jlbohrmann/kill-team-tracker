/* example/14-tp4: Steps: Turning Point 4 and result */
/* ---- TP4 ---- */
chap('TP 4');
st({
  ph: PH(4, SP),
  h: 'Letzter Turning Point',
  fn: () => {
    S.ini = PM;
    cp(1, 1);
    cp(0, 2);
    readyAll();
    ply(0, 'S', 'Combat Doctrine: Devastator', 'cd');
  },
  b: () =>
    P(
      'Wurf um die Initiative: Plague Marines 4, Angels of Death 2. Die Plague Marines nehmen die Initiative. Ready: Plague Marines 2CP, Angels of Death 6CP.',
    ) +
    DI([
      ['Plague Marines', 'n4'],
      ['Angels of Death', 'f2'],
    ]) +
    P(
      'Gambits: Die Angels of Death wählen Combat Doctrine Devastator für 0CP (Doctrine Warfare, die zweite freie Nutzung). Danach passen beide.',
    ) +
    R(
      'Worum es geht:',
      'die Plague Marines wollen den zentralen Marker <b>räumen</b> (Sweep & Clear). Die Angels of Death wollen am Ende des TP <b>das Banner kontrollieren</b>.',
    ),
  f: { all: 1, d: 36 },
});
st({
  ph: PH(4, FP),
  who: PM,
  h: 'Champion: Reposition',
  fn: () => {
    act('cha', 'E');
    mv('cha', [[17.95, 14.05]], { max: 3 });
  },
  b: () =>
    P(
      `Der verletzte ${N('cha')} hat nur Move 3". Er macht ein <b>Reposition</b> von 2,1" (gezählt 3") an der Heavy Rubble vorbei auf die Tür von Stronghold A zu.`,
    ),
  f: () => fo('cha', 14, { yaw: 0.4, p: 0.95 }),
});
st({
  ph: PH(4, FP),
  who: PM,
  h: 'Champion: Dash durch die Tür',
  fn: () => {
    mv('cha', [[15.75, 15.1]], { max: 3, nochk: 1 });
  },
  b: () =>
    P('<b>Dash</b> von 2,4" (gezählt 3") in einer geraden Linie durch die Tür. Dash ist immer bis 3", verletzt oder nicht.') +
    P('Hinter den Stronghold-Mauern ist er aus der Sicht von Sniper und Heavy Intercessor.'),
  f: () => fo('cha', 14, { yaw: 0.4, p: 0.95 }),
});
st({
  ph: PH(4, FP),
  who: PM,
  h: 'Champion räumt das Zentrum',
  fn: () => {
    mkf('k', 'cl', 1);
    ex('cha');
    note(
      'mk:k',
      'Vom Champion in TP4 geräumt (Sweep & Clear). Bestreitet ihn am Ende des TP kein Operator der Angels of Death, gibt es Punkte.',
    );
  },
  b: () =>
    P(`<b>Clear</b> (1AP) am ${LK('mk:k', 'zentralen Marker')}, den er kontrolliert.`) +
    R(
      'Sweep & Clear:',
      'jetzt aufgedeckt. Am Ende des TP: 1VP, wenn der zentrale oder der gegnerische Marker geräumt ist und kein Gegner ihn bestreitet, 2VP, wenn er zusätzlich gesweept ist (ein Gegner, der ihn bestritt, wurde in diesem TP ausgeschaltet).',
    ),
  f: () => fo('cha', 14, { yaw: 0.4, p: 0.95 }),
});
st({
  ph: PH(4, FP),
  who: AOD,
  h: 'Keine Sichtlinie',
  fn: () => {
    act('snp', 'C');
    ex('snp');
    S.ov.push({ k: 'sh', a: [4.4, 4.6, 4.35], b: [19.9, 9.4, 1.3], l: 'von Ruine D blockiert' });
  },
  b: () =>
    P(
      `Der ${N('snp')} sucht ein Ziel. Der Champion ist im Stronghold A verborgen, und die Mauern von Ruine ${LK('tr:D', 'D')} verdecken die Linie zum Bombardier. Mit der Heavy-Regel dürfte er nur Dash machen, und auf Stronghold B gibt es in 3" keinen besseren Platz. Er bleibt auf Conceal und tut nichts weiter.`,
    ) +
    R(
      'Sichtbarkeit:',
      'ein Ziel muss sichtbar sein: eine Linie vom Kopf des Schützen zu irgendeinem Teil des Ziels, die nicht durch festes Gelände führt.',
    ),
  f: () => ({ x: 12, y: 7, z: 0, d: 28, yaw: -0.6, p: 0.7 }),
});
st({
  ph: PH(4, FP),
  who: PM,
  h: 'Bombardier geht in Deckung',
  fn: () => {
    act('bom', 'E');
    mv('bom', [[21.2, 11.5]], { max: 5 });
    ex('bom');
    note('op:bom', 'In Deckung hinter Heavy Rubble H. Er bleibt auf Engage, damit er beim Counteract noch schießen kann.');
  },
  b: () =>
    P(
      `Der ${N('bom')} geht 2,5" (gezählt 3") um die Heavy Rubble H herum und stellt sich direkt dahinter. Er überlegt <b>Conceal</b>: Mit Conceal ist ein Operator in Deckung überhaupt <b>kein gültiges Ziel</b>. Dann könnte er aber nicht schießen. Er bleibt auf <b>Engage</b> und verlässt sich nur auf den Cover Save, weil er später noch eine Granate werfen will.`,
    ),
  f: () => fo('bom', 18, { yaw: -0.6, p: 0.8 }),
});
st({
  ph: PH(4, FP),
  who: AOD,
  h: 'Sergeant: Gift und Reposition',
  fn: () => {
    act('sgt', 'E');
    dmg('sgt', 1);
    mv(
      'sgt',
      [
        [12.21, 12.55],
        [13.1, 12.9],
      ],
      { max: 6 },
    );
  },
  b: () =>
    P(`Der ${N('sgt')} ist vergiftet: Zu Beginn seiner Aktivierung erleidet er <b>1 Schaden</b> (12 → 11).`) +
    P(
      'Er verlässt den grauen Marker (er bleibt gesichert) und macht ein <b>Reposition</b>: 4,1" nach Norden an der Light Rubble I vorbei und 1" in den Gang, gezählt 5" + 1" = 6". Er geht um den Schutt herum: Hinaufklettern würde mindestens 2" mehr kosten.',
    ),
  f: () => fo('sgt', 16, { yaw: -0.3, p: 0.9 }),
});
st({
  ph: PH(4, FP),
  who: AOD,
  h: 'Sergeant: Dash zum Banner',
  fn: () => {
    mv('sgt', [[16.1, 12.9]], { max: 3 });
    ring(17.8, 14.2, 1.19, null, '#e9d77a');
    ex('sgt');
    note('op:sgt', '11/15, vergiftet. Bis 1" am Banner, und kein Plague Marine ist in der Nähe: Die Angels of Death kontrollieren es.');
    note('eq:banner', 'Vom Sergeant kontrolliert, und kein Gegner bestreitet es.');
  },
  b: () =>
    P(
      `<b>Dash</b> von 3" an der Südwand von Stronghold A entlang zum ${LK('eq:banner', 'Banner')}. Jetzt ist das Banner in seiner Kontrollreichweite, und kein Plague Marine ist in der Nähe.`,
    ) +
    R(
      'Bestreiten:',
      'der Champion ist nur eine Mauer entfernt, aber nicht sichtbar und nicht bis 1" am Banner, also bestreitet er es nicht.',
    ),
  f: () => fo('sgt', 16, { yaw: -0.3, p: 0.9 }),
});
st({
  ph: PH(4, FP),
  who: PM,
  h: 'Counteract: Blight-Granate',
  fn: () => {
    shot('bom', 'sgt', 'Blight-Granate', { nochk: 1 });
    ring(16.1, 12.9, 2, 'Blast 2"', '#a6c25b');
    note('op:sgt', 'Hat die Blight-Granate dank Hardy überstanden. Weiter 11/15 und am Banner.');
  },
  b: () =>
    P(
      `Alle Plague Marines sind aktiviert, der Heavy Intercessor ist noch bereit: Die Plague Marines <b>counteracten</b> mit dem ${N('bom')}. Ohne sich zu bewegen wirft er eine <b>Blight-Granate</b> (kostenlose 1AP-Aktion) auf den 5,3" entfernten Sergeant. Durch seine Fähigkeit Grenadier verbraucht sie nicht die zwei Blight-Granaten des Teams, er trifft auf 3+, und sie hat Toxic.`,
    ) +
    R('Blast 2":', 'jeder andere Operator bis 2" ums Ziel würde ebenfalls getroffen, Freund wie Feind. Hier ist sonst niemand.') +
    DI(
      [
        [
          'Angriff: Blight-Granate (Atk 4, Hit 3+, Dmg 2/4, +1 Toxic = 3/5). Severe: kein Krit, also wird ein normaler Treffer kritisch',
          'n5 n4 f2 f1',
        ],
        ['Verteidigung: Saturate, also kein Cover Save. Hardy macht die 6 (und jede 5) zu einem kritischen Save', 'c6 n3 f2', 1],
      ],
      'Der kritische Save blockt den Krit, der normale Save den normalen Treffer. <b>Kein Schaden</b>: Der Sergeant hält das Banner.',
    ),
  f: () => ({ x: 18.5, y: 12.4, z: 0, d: 16, yaw: 0.2, p: 0.85 }),
});
st({
  ph: PH(4, FP),
  who: AOD,
  h: 'Die letzte Aktivierung: Reposition',
  fn: () => {
    act('hvy', 'E');
    mv('hvy', [[11.8, 12.6]], { max: 5 });
  },
  b: () =>
    P(
      `Der ${N('hvy')} erreicht den zentralen Marker nicht (er liegt im Stronghold, zu weit weg). Aber der Bombardier ist auf Engage geblieben und damit ein gültiges Ziel, auch in Deckung. Der Heavy Intercessor macht ein <b>Reposition</b>, um freie Sicht zu bekommen.`,
    ),
  f: () => fo('hvy', 18, { yaw: -0.1, p: 0.75 }),
});
st({
  ph: PH(4, FP),
  who: AOD,
  h: 'Der letzte Schuss',
  fn: () => {
    shot('hvy', 'bom', 'Heavy bolter');
    dmg('bom', 8);
    ex('hvy');
    note('op:bom', 'Noch 2/14. Auf Engage war er ein gültiges Ziel.');
  },
  b: () =>
    P('<b>Shoot</b>. Devastator gibt Balanced (Ziel weiter als 6"); er hat sich bewegt, also kein Sharpshooter.') +
    DI(
      [
        ['Angriff: 6, 5, 4, 1, 1. Balanced: eine 1 → 3', 'c6 n5 n4 r1>n3 f1'],
        ['Verteidigung: Cover Save + 1 Würfel (Piercing Crits 1)', 'cv n5', 1],
      ],
      'Zwei normale Treffer geblockt. Krit 5 (Disgustingly Resilient 4 → 4) und normal 4 (Wurf 2: 4) = 8. Bombardier 10 → 2: Er überlebt. Die Schlacht ist vorbei.',
    ),
  f: () => ({ x: 16, y: 12.2, z: 0, d: 26, yaw: -0.1, p: 0.7 }),
});
st({
  ph: PH(4, 'Ende des TP'),
  h: 'Wertung TP4',
  fn: () => {
    vp(0, 1);
    vp(1, 2);
    vp(0, 2);
    vp(1, 1);
  },
  b: () =>
    UL([
      '<b>Secure:</b> Angels of Death 1VP, Plague Marines 2VP.',
      '<b>Plant Banner:</b> Der Sergeant kontrolliert das Banner (1VP) und kein Gegner bestreitet es (+1VP) → 2VP.',
      '<b>Sweep & Clear:</b> Der zentrale Marker ist geräumt und kein Gegner bestreitet ihn → 1VP. Gesweept ist er nicht, also nicht 2VP.',
      '<b>Kill Op:</b> keine neuen Kills.',
    ]) + P('Stand nach vier TP: <b>8 : 9</b>.'),
  f: { all: 1, d: 36, p: 1.15, yaw: 0 },
});
chap('Schlachtende');
st({
  ph: 'Schlachtende',
  h: 'Endwertung',
  fn: () => {
    vp(0, 1);
    vp(0, 2);
    vp(1, 1);
  },
  b: () =>
    UL([
      '<b>Kill Op:</b> Wer den höheren Kill Grade hat, bekommt 1VP mehr. Angels of Death Grade 3, Plague Marines Grade 2 → Angels of Death +1VP (9 : 9).',
      '<b>Primary Ops</b> werden aufgedeckt: Jede bringt die Hälfte ihrer VP noch einmal, aufgerundet.',
      'Die Angels of Death wählten die Crit Op: 3VP aus Secure → +2VP.',
      'Die Plague Marines wählten die Kill Op: 2VP aus Kill Grades → +1VP.',
    ]) +
    P(
      '<b>Endstand: Angels of Death 11, Plague Marines 10.</b> Ein knapper Sieg der Angels of Death, entschieden durch das Banner im letzten TP und die Wahl der Primary Op.',
    ),
  f: { all: 1, d: 36, p: 1.0, yaw: -0.2 },
});
st({
  ph: 'Schlachtende',
  h: 'Was dieses Spiel gezeigt hat',
  b: () =>
    UL([
      'Orders: Engage und Conceal, Silent-Waffen, Counteract, und die Wahl zwischen Conceal (sicher) und Engage (handlungsfähig).',
      'Aktionen: Reposition, Dash, Charge, Shoot, Fight, Secure, Door Fight, Plant Banner, Clear, Optics, Poisonous Miasma; Klettern mit Leiter.',
      'Schießen: Deckung, Obscured, Vantage, Accurate, Balanced, Severe, Saturate, Piercing, Piercing Crits, Torrent, Blast, Astartes-Doppelschüsse.',
      'Nahkampf: Strike und Block, Rending, Brutal, Shock, Ceaseless, Toxic, Garrisoned Stronghold.',
      "Fraktionsregeln: Chapter Tactics, Combat Doctrine, Gift, Disgustingly Resilient, Grandfather's Blessing.",
      'Ausrüstung: Portable Barricade, Purity Seals, Tilting Shields, Granaten, Minen, Leitern, Blight Grenades und Plague Rounds.',
      'Wertung: Secure, Tac Ops, Kill Grades, Primary Op.',
    ]) + P('Bereit für ein eigenes Spiel? Schließe dieses Fenster und geh zur Aufstellung.'),
  f: { all: 1, d: 38, p: 0.9, yaw: -0.3 },
});

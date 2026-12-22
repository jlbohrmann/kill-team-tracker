/* example/12-tp2: Steps: Turning Point 2 */
/* ---- TP2 ---- */
chap('TP 2');
st({
  ph: PH(2, SP),
  h: 'Initiative, Ready, Gambits',
  fn: () => {
    S.ini = PM;
    cp(1, 1);
    cp(0, 2);
    readyAll();
    eqDel('flies');
    cp(1, -1);
    ply(1, 'S', 'Contagion', 'cont');
    ply(0, 'S', 'Combat Doctrine: Tactical', 'cd');
  },
  b: () =>
    P('Wurf um die Initiative: Plague Marines 5, Angels of Death 3. Die Plague Marines nehmen die Initiative.') +
    DI([
      ['Plague Marines', 'n5'],
      ['Angels of Death', 'n3'],
    ]) +
    UL([
      'Ready: Ab TP2 erhält der Spieler mit Initiative 1CP, der andere 2CP. Plague Marines 3CP, Angels of Death 4CP.',
      'Die Cloud of Flies wird in diesem Ready-Schritt entfernt.',
      '<b>Plague Marines: Contagion (1CP).</b> Bis zum Ende des TP haben Gegner mit Gift-Token bis 3" an einem Plague Marine, oder bis 3" am Icon Bearer, −2" Move und treffen 1 schlechter. (Im gegnerischen Gebiet wäre es durch den Icon Bearer kostenlos; dort ist er noch nicht.)',
      '<b>Angels of Death: Combat Doctrine, Tactical (0CP).</b> Die Fähigkeit Doctrine Warfare des Sergeant macht sie einmal pro Schlacht kostenlos. Waffen haben Balanced beim Schießen auf Ziele bis 6".',
      'Beide passen. CP: Angels of Death 4, Plague Marines 2.',
    ]),
  f: { all: 1, d: 36 },
});
st({
  ph: PH(2, FP),
  who: PM,
  h: 'Icon Bearer: Reposition zur Tür',
  fn: () => {
    act('icn', 'E');
    mv(
      'icn',
      [
        [18.75, 15.0],
        [17.1, 13.1],
      ],
      { max: 5 },
    );
  },
  b: () =>
    P(
      `Der ${N('icn')} aktiviert zuerst und wird alle drei Aktionspunkte nutzen. 1. Aktion, <b>Reposition</b> (1AP): 1,9" + 2,5", gezählt als 2" + 3" = 5", am Schutt vorbei zur Tür von Stronghold A. Er bleibt mehr als 1" von den ${LK('eq:mine', 'Minen')} weg, die auch die eigene Seite treffen würden.`,
    ),
  f: () => fo('icn', 16, { yaw: 0.2, p: 0.95 }),
});
st({
  ph: PH(2, FP),
  who: PM,
  h: 'Icon Bearer: Dash durch die Tür',
  fn: () => {
    mv('icn', [[15.75, 15.35]], { max: 3, nochk: 1 });
    tx(16.25, 14.1, 'Tür', 2.6);
    note(
      'tr:A',
      'Der Icon Bearer steht ganz im Stronghold. Wird er von draußen angegriffen, löst er dank Garrisoned Stronghold beim Zurückschlagen zuerst auf.',
    );
  },
  b: () =>
    P(
      '2. Aktion, <b>Dash</b> (1AP): bis 3": 2,6" in einer geraden Linie durch die Tür in den Stronghold, gezählt als 3". Dash ist eine eigene Aktion und darf in derselben Aktivierung auf ein Reposition folgen.',
    ),
  f: () => fo('icn', 14, { yaw: 0.2, p: 0.95 }),
});
st({
  ph: PH(2, FP),
  who: PM,
  h: 'Icon Bearer: Secure',
  fn: () => {
    ex('icn');
    sec('k', PM);
    note('mk:k', 'Von den Plague Marines gesichert. Er bleibt ihrer, bis die Angels of Death ihn selbst sichern.');
  },
  b: () =>
    P(
      `3. Aktion, <b>Secure</b> (1AP): Er kontrolliert den ${LK('mk:k', 'zentralen Marker')}, und kein Gegner ist in seiner Kontrollreichweite, also ist er jetzt von den Plague Marines gesichert. Seine Aktivierung ist vorbei.`,
    ) +
    R(
      'Kontrolle:',
      'einen Marker kontrolliert die Seite mit der höheren APL-Summe bis 1" darum. Der Icon Bearer zählt dafür als APL 4, was im Gedränge um einen Marker hilft.',
    ),
  f: () => fo('icn', 14, { yaw: 0.2, p: 0.95 }),
});
st({
  ph: PH(2, FP),
  who: AOD,
  h: 'Warrior: in die Minen',
  fn: () => {
    act('war', 'E');
    mv('war', [[16.2, 13.2]], { max: 6 });
    ring(15.75, 11.3, 1.45, null, '#ff6a5a', 0.55);
    eqDel('mine');
    dmg('war', 5);
    ex('war');
    note('op:war', 'Auf dem Weg von den Minen erwischt: 5 Schaden (W3+3 mit einer 2). Noch 9/14.');
  },
  b: () =>
    P(
      `Der ${N('war')} will den Icon Bearer. Er macht ein <b>Reposition</b> von 5,6" (zählt als 6", sein voller Move) durch den Gang zur Tür von Stronghold A.`,
    ) +
    P(
      'Unterwegs kommt er am Ende der Light Rubble bis 1" an die <b>Minen</b> der Plague Marines. Sie gehen hoch: W3+3 Schaden, der W3 zeigt 2, also <b>5 Schaden</b> (14 → 9). Danach werden die Minen entfernt. Er beendet seine Bewegung.',
    ) +
    DI([['Minen: W3', 'n2']]),
  f: () => fo('war', 16, { yaw: -0.4, p: 0.85 }),
});
st({
  ph: PH(2, FP),
  who: AOD,
  h: 'Door Fight',
  fn: () => {
    tok('war', 'poison');
    dmg('war', 3);
    dmg('icn', 4);
    dmg('icn', 5);
    cp(1, -1);
    ply(1, 'F', 'Poisonous Demise', 'pdem');
    dmg('war', 1);
    ex('war');
    tx(16.25, 14.1, 'Tür', 2.6);
    note('op:war', 'Noch 5/14 und vergiftet. Ab jetzt erleidet er bei jeder Aktivierung 1 Schaden.');
  },
  b: () =>
    P(
      `Der Warrior berührt die Tür; der Icon Bearer steht auf der anderen Seite, bis 2". Volkus erlaubt die Aktion <b>Door Fight</b> (1AP): ein Nahkampf durch die Tür, als wären beide in Kontrollreichweite.`,
    ) +
    DI(
      [
        [
          'Warrior, Chainsword (Atk 5, Hit 3+, Dmg 4/5). Aggressive gibt Rending: Mit einem Krit wird auch ein normaler Treffer kritisch',
          'c6 c5 n4 f2 f1',
        ],
        [
          'Icon Bearer schlägt zurück, Plague knife (Atk 5, Hit 3+, Dmg 3/4, Severe, Poison). Die Angels of Death setzen <b>Tilting Shields</b> ein: In diesem Kampf darf der Gegner nur unmodifizierte 6en als Krits behalten, Severe bringt also nichts',
          'n5 n3 n3 f2 f1',
        ],
      ],
      'Warrior: 2 Krits + 1 normal. Icon Bearer: 3 normale. Normalerweise beginnt der Angreifer, aber <b>Garrisoned Stronghold</b>: Der Icon Bearer steht ganz im Stronghold, der Warrior draußen, also löst der Icon Bearer zuerst auf.',
    ) +
    UL([
      'Icon Bearer schlägt zu (3): Warrior 9 → 6, und er erhält einen <b>Gift-Token</b>.',
      'Warrior schlägt mit Krit zu (5). Disgustingly Resilient 4: −1. Icon Bearer 7 → 3.',
      'Icon Bearer blockt den normalen Treffer des Warrior mit einem normalen Erfolg. Ein normaler Erfolg kann keinen Krit blocken.',
      'Warrior schlägt mit dem zweiten Krit zu (5). Disgustingly Resilient 2: kein Effekt. Der Icon Bearer ist <b>ausgeschaltet</b>.',
    ]) +
    R(
      'Poisonous Demise (1CP):',
      'als der Icon Bearer fällt, setzen die Plague Marines diesen Firefight Ploy ein: Jeder Gegner bis 3" erhält Gift, oder 1 Schaden, wenn er schon vergiftet ist. Der Warrior ist schon vergiftet: 6 → 5.',
    ) +
    P('Der zentrale Marker bleibt von den Plague Marines gesichert: Gesicherte Marker wechseln nur durch eine neue Secure-Aktion.'),
  f: () => ({ x: 16, y: 14.2, z: 0, d: 14, yaw: -0.6, p: 0.8 }),
});
st({
  ph: PH(2, FP),
  who: PM,
  h: 'Plaguecaster steigt die Leiter hoch',
  fn: () => {
    act('mpc', 'E');
    mv('mpc', [[22.8, 13.9, 2.85]], { max: 5, climb: 1, nochk: 1 });
    note('op:mpc', 'Auf der oberen Ebene von Ruine C: Vantage, 2,85" hoch. Die niedrige Brüstung dort ist Light-Gelände.');
    note('eq:lad2', 'Gerade benutzt: Die 2,85" Kletterhöhe zählte als 1", angehoben auf das Minimum von 2" fürs Klettern.');
  },
  b: () =>
    P(
      `Der ${N('mpc')} (Malignant Plaguecaster) macht ein <b>Reposition</b> zur ${LK('eq:lad2', 'Leiter')} und klettert auf die obere Ebene von Ruine C. Verbrauchte Bewegung: 2,1" quer, aufgerundet 3", plus das Klettern. Die Leiter macht die 2,85" Kletterhöhe zu 1", aber jedes Klettern zählt mindestens 2": 3" + 2" = 5", sein voller Move. Ohne Leiter wären es 3" + 3" = 6", zu weit.`,
    ) +
    R(
      'Klettern, Fallen, Springen:',
      'Klettern braucht Gelände bis 1" waagrecht und 3" senkrecht, die Höhe kommt zur Bewegung dazu (mindestens 2"). Herunterfallen kostet die ersten 2" pro Aktion nichts. Springen geht nur von Vantage-Gelände höher als 2", bis 4" weit in einer geraden Linie. Dash darf fallen und springen, aber nie klettern.',
    ),
  f: () => fo('mpc', 18, { yaw: 0.6, p: 0.8 }),
});
st({
  ph: PH(2, FP),
  who: PM,
  h: 'Plaguecaster: Poisonous Miasma',
  fn: () => {
    dmg('war', 3);
    ex('mpc');
    note('op:war', 'Noch 2/14 und vergiftet.');
  },
  b: () =>
    P(
      `Von oben setzt er <b>Poisonous Miasma</b> (1AP, Psychic) auf den ${N('war')} ein, der bis 7" sichtbar ist. Der Warrior hat schon einen Gift-Token, also erleidet er statt eines zweiten Tokens <b>3 Schaden</b>: 5 → 2.`,
    ),
  f: () => ({ x: 19, y: 13.5, z: 0, d: 16, yaw: 0.5, p: 0.8 }),
});
st({
  ph: PH(2, FP),
  who: AOD,
  h: 'Sniper auf den Plaguecaster',
  fn: () => {
    act('snp', 'C');
    shot('snp', 'mpc', 'Executioner');
    dmg('mpc', 6);
    ex('snp');
    note('op:mpc', 'Noch 8/14 nach dem Schuss des Snipers.');
  },
  b: () =>
    P(
      `Der ${N('snp')} antwortet. Der Plaguecaster steht genauso hoch wie er, diesmal gibt es also keinen Vantage-Bonus; nur Sharpshooter gibt Accurate 1. Die Light-Brüstung würde Deckung geben, aber Saturate ignoriert Cover Saves.`,
    ) +
    DI(
      [
        ['Angriff: 1 automatisch, Würfe 6, 4, 2. Kein Balanced: Die Doktrin Tactical wirkt nur bis 6"', 'a c6 n4 f2'],
        ['Verteidigung (kein Cover Save wegen Saturate)', 'n4 f2 f1', 1],
      ],
      '1 Krit + 2 normale gegen 1 normalen Save: Ein normaler Treffer wird geblockt. Krit 4 (Disgustingly Resilient 5: → 3) + normal 3 (Wurf 2: bleibt 3). <b>6 Schaden</b>: 14 → 8.',
    ),
  f: () => ({ x: 14, y: 9.5, z: 0, d: 30, yaw: -0.5, p: 0.75 }),
});

st({
  ph: PH(2, FP),
  who: PM,
  h: 'Heavy Gunner erledigt den Warrior',
  fn: () => {
    act('hg', 'E');
    shot('hg', 'war', 'Plague spewer');
    dmg('war', 9);
    ex('hg');
  },
  b: () =>
    P(
      `Der ${N('hg')} will den Warrior erledigen. Der Plague spewer reicht nur 7", aber der Warrior ist 5,3" entfernt, er muss sich also nicht bewegen. Die Heavy Rubble H direkt neben ihm verdeckt das Ziel nicht, weil sie bis 1" am Schützen liegt.`,
    ) +
    P('<b>Shoot</b> mit dem Plague spewer (Atk 5, Hit 2+, Dmg 3/3, Saturate, Severe, Torrent 2", Poison).') +
    R('Torrent 2":', 'nach dem ersten Ziel dürfte er auch jedes weitere gültige Ziel bis 2" darum beschießen. Hier ist niemand sonst.') +
    DI(
      [
        ['Angriff', 'c6 n4 n3 n2 f1'],
        ['Verteidigung: Warrior, Save 3+', 'f2 f1 f1', 1],
      ],
      'Keine Saves. Der Warrior mit 2 Wunden ist <b>ausgeschaltet</b>. Erster Kill für die Plague Marines.',
    ),
  f: () => fo('hg', 16, { yaw: -0.2 }),
});
st({
  ph: PH(2, FP),
  who: AOD,
  h: 'Heavy bolter: erster Schuss',
  fn: () => {
    act('hvy', 'E');
    shot('hvy', 'hg', 'Heavy bolter');
    dmg('hg', 5);
  },
  b: () =>
    P(
      `Der ${N('hvy')} bleibt wieder stehen (Sharpshooter) und nutzt <b>Astartes</b>: zwei Shoot-Aktionen in einer Aktivierung. Ein zweiter Schuss mit dem Heavy bolter kostet 1 AP mehr, also 1AP + 2AP = seine ganze APL von 3. Direkt vor dem Heavy Gunner liegt die Heavy Rubble ${LK('tr:H', 'H')}: Deckung, aber nicht obscured, weil sie bis 1" an ihm liegt.`,
    ) +
    DI(
      [
        ['1. Schuss (1AP): 1 automatisch + 6, 4, 2, 1', 'a c6 n4 f2 f1'],
        ['Verteidigung: Cover Save + 1 Würfel (Piercing Crits 1)', 'cv n3', 1],
      ],
      'Zwei normale Saves blocken beide normalen Treffer; der Krit trifft mit 5 (Disgustingly Resilient 2: kein Effekt). 8 → 3.',
    ),
  f: () => ({ x: 10, y: 12, z: 0, d: 30, yaw: -0.1, p: 0.6 }),
});
st({
  ph: PH(2, FP),
  who: AOD,
  h: 'Heavy bolter: zweiter Schuss',
  fn: () => {
    shot('hvy', 'hg', 'Heavy bolter');
    dmg('hg', 9);
    ex('hvy');
    note('tr:H', 'Heavy Rubble bis 1" am Heavy Gunner: Deckung (ein Cover Save), aber nicht obscured.');
  },
  b: () =>
    P('2. Schuss (2AP) auf dasselbe Ziel.') +
    DI(
      [
        ['2. Schuss: 1 automatisch + 5, 4, 1. Severe: kein Krit, also wird ein normaler Treffer kritisch', 'a n5 n4 f1'],
        ['Verteidigung: Cover Save + 1 Würfel (auch der Severe-Krit löst Piercing Crits aus)', 'cv f2', 1],
      ],
      'Der Cover Save blockt einen normalen Treffer, Krit (5) und ein normaler Treffer (4) kommen durch. Der Heavy Gunner ist <b>ausgeschaltet</b>.',
    ),
  f: () => ({ x: 10, y: 12, z: 0, d: 30, yaw: -0.1, p: 0.6 }),
});
st({
  ph: PH(2, FP),
  who: PM,
  h: 'Fighter kommt nach Süden',
  fn: () => {
    act('ftr', 'E');
    mv(
      'ftr',
      [
        [18.5, 19.0],
        [18.5, 16.0],
      ],
      { max: 5 },
    );
    ex('ftr');
  },
  b: () => P(`Im Rest von TP2 geht es um Positionen. Der ${N('ftr')} kommt von Norden auf Stronghold A zu (Reposition).`),
  f: () => fo('ftr', 18, { yaw: 0.3 }),
});
st({
  ph: PH(2, FP),
  who: AOD,
  h: 'Sergeant hinter die Barrikade',
  fn: () => {
    act('sgt', 'E');
    mv(
      'sgt',
      [
        [11.75, 11.5],
        [11.68, 8.5],
      ],
      { max: 6 },
    );
    note('op:sgt', 'Steht direkt an der Portable Barricade: Gegen Schüsse von Osten ist er in Deckung und hat +1 auf den Save (2+).');
  },
  b: () =>
    P(
      `Der ${N('sgt')} macht ein <b>Reposition</b> über den ${LK('mk:g', 'grauen Marker')} hinweg an die ${LK('eq:pbar', 'Portable Barricade')}. Operatoren dürfen über Ziel-Marker gehen und darauf stehen.`,
    ),
  f: () => fo('sgt', 14, { yaw: -0.3, p: 0.9 }),
});
st({
  ph: PH(2, FP),
  who: AOD,
  h: 'Sergeant: Secure',
  fn: () => {
    sec('g', AOD);
    ex('sgt');
    note('mk:g', 'In TP2 von den Angels of Death gesichert.');
  },
  b: () =>
    P(
      `Der Marker ist in seiner Kontrollreichweite (1"), also kontrolliert er ihn. <b>Secure</b> (1AP): Der ${LK('mk:g', 'graue Marker')} ist jetzt von den Angels of Death gesichert.`,
    ),
  f: () => fo('sgt', 14, { yaw: -0.3, p: 0.9 }),
});
st({
  ph: PH(2, FP),
  who: PM,
  h: 'Bombardier am orangen Marker',
  fn: () => {
    act('bom', 'E');
    mv(
      'bom',
      [
        [20.5, 6.0],
        [18.2, 5.0],
      ],
      { max: 5 },
    );
  },
  b: () => P(`Der ${N('bom')} macht ein <b>Reposition</b> zum ${LK('mk:or', 'orangen Marker')}.`),
  f: () => fo('bom', 16, { yaw: 0.3 }),
});
st({
  ph: PH(2, FP),
  who: PM,
  h: 'Bombardier: Secure',
  fn: () => {
    sec('or', PM);
    ex('bom');
    note('mk:or', 'In TP2 von den Plague Marines gesichert.');
  },
  b: () => P(`<b>Secure</b> (1AP) am ${LK('mk:or', 'orangen Marker')}: Die Plague Marines haben jetzt zwei gesicherte Marker.`),
  f: () => fo('bom', 16, { yaw: 0.3 }),
});
st({
  ph: PH(2, FP),
  who: AOD,
  h: 'Gunner rückt vor',
  fn: () => {
    act('gun', 'E');
    mv('gun', [[12.9, 13.0]], { max: 6 });
    ex('gun');
  },
  b: () => P(`Der ${N('gun')} rückt durch den Gang vor (Reposition).`),
  f: () => fo('gun', 18, { yaw: -0.2 }),
});
st({
  ph: PH(2, FP),
  who: PM,
  h: 'Champion wartet nördlich von Ruine C',
  fn: () => {
    act('cha', 'E');
    mv('cha', [[20.6, 20.8]], { max: 5 });
    ex('cha');
  },
  b: () =>
    P(`Der ${N('cha')} geht nur 1,1" (gezählt als 2") und wartet nördlich von Ruine C. Ins Zentrum käme er in diesem Zug ohnehin nicht.`),
  f: () => fo('cha', 18, { yaw: 0.3 }),
});
st({
  ph: PH(2, FP),
  who: AOD,
  h: 'Grenadier zur Ecke von Stronghold A',
  fn: () => {
    act('grn', 'E');
    mv('grn', [[16.4, 20.9]], { max: 6 });
    ex('grn');
  },
  b: () => P(`Der ${N('grn')} folgt der Nordgasse bis zur Ecke von Stronghold A (Reposition). Alle Operatoren sind aktiviert: TP2 endet.`),
  f: () => fo('grn', 18, { yaw: 0.1 }),
});
st({
  ph: PH(2, 'Ende des TP'),
  h: 'Wertung TP2',
  fn: () => {
    vp(0, 1);
    vp(1, 2);
    vp(0, 2);
    vp(1, 1);
  },
  b: () =>
    UL([
      '<b>Secure:</b> Die Angels of Death haben 1 Marker gesichert → 1VP. Die Plague Marines 2 (Zentrum und orange) → 1VP + 1VP für mehr = 2VP.',
      '<b>Kill Op:</b> Bei 6 gegnerischen Operatoren steigt der Kill Grade bei 1, 2, 4, 5 und 6 Kills. Angels of Death: 2 Kills → Grade 2 → 2VP. Plague Marines: 1 Kill → Grade 1 → 1VP.',
      '<b>Tac Ops:</b> noch kein Banner, noch nichts geräumt.',
    ]) + P('Stand: <b>3 : 3</b>.'),
  f: { all: 1, d: 36, p: 1.15, yaw: 0 },
});

/* example/10-setup: Steps: setup */
/* =================== THE GAME =================== */
const AOD = 0,
  PM = 1;
/* ---- Setup ---- */
chap('Vorbereitung');
st({
  ph: 'Vor der Schlacht',
  h: 'Ein Beispielspiel, Schritt für Schritt',
  b: () =>
    P(
      'Hier läuft eine komplette Partie Kill Team Zug für Zug ab: <b>Angels of Death</b> (blau) gegen <b>Plague Marines</b> (grün), im Turnierformat Approved Ops 2025 auf <b>Volkus, Karte 1</b>. Fraktionsregeln und Fähigkeiten der Operatoren sind aktiv, und jede Seite hat vier Ausrüstungsteile.',
    ) +
    UL([
      '<b>Weiter</b> (oder die Taste →) geht einen Schritt vor. Die Kamera folgt dem Geschehen.',
      '<b>Tippe auf alles</b> auf dem Spielfeld: Operator, Marker, Ausrüstung oder Geländeteil. Ein Fenster erklärt es und was es gerade bedeutet.',
      'Pfeile zeigen Bewegungen mit Länge, rot gepunktete Linien Schüsse mit Reichweite. Über jeder Miniatur: Order-Token (E = Engage, C = Conceal), Name und Wundenbalken.',
      'Ziehen dreht, Scrollen oder Zwei-Finger-Zoom zoomt. „Kartenansicht“ zeigt die Killzone von oben.',
    ]) +
    P(
      'Die Würfelergebnisse sind für das Beispiel ausgedacht, aber jeder Wurf wird nach den Regeln abgehandelt. Die Regeln sind in eigenen Worten zusammengefasst; verbindlich sind die offiziellen Regeln von Games Workshop.',
    ),
  f: { all: 1, d: 38, yaw: -0.2, p: 0.9 },
});
st({
  h: 'Mission und Killzone',
  fn: () => {
    ['g', 'k', 'or'].forEach(m => {
      const k = S.mk.find(x => x.id === m);
      ring(k.x, k.y, 2.2, null, '#e9d77a');
    });
  },
  b: () =>
    P(
      'Volkus ist eine zerstörte Makropole: zwei Strongholds (A, B), zwei große Ruinen (C, D), zwei kleine Ruinen (E, F) und Schutt. Das Brett ist 30" × 22" groß. Der blaue Streifen links ist die Drop Zone der Angels of Death, der grüne rechts gehört den Plague Marines. Die gestrichelte Mittellinie teilt die Killzone in die beiden Gebiete.',
    ) +
    P('Die Spieler haben sich auf die Crit Op <b>Secure</b> geeinigt. Sie läuft über die drei Ziel-Marker der Karte:') +
    UL([
      LK('mk:g', 'Grauer Marker') + '<!---->: im Gebiet der Angels of Death',
      LK('mk:k', 'Schwarzer Marker') + '<!---->: der zentrale Marker, im Stronghold A',
      LK('mk:or', 'Oranger Marker') + '<!---->: im Gebiet der Plague Marines',
    ]) +
    R(
      'Secure:',
      'ab TP2 kann ein Operator, der einen Marker kontrolliert, ihn mit 1AP sichern. Er bleibt dann deiner, bis der Gegner ihn sichert. Am Ende jedes TP ab TP2: 1VP für mindestens einen gesicherten Marker, +1VP für mehr als der Gegner.',
    ) +
    P('Tippe einen Marker oder ein Geländeteil an, um seine Regeln zu sehen.'),
  f: { all: 1, d: 36, yaw: 0, p: 1.2 },
});
st({
  h: 'Die beiden Kill Teams',
  fn: () => {
    S.ops.forEach(o => {
      o.off = false;
    });
    S.ops.forEach(o => {
      if (o.s === 0) {
        o.x = -2.4;
      } else {
        o.x = 32.4;
      }
    });
    let a = 0,
      b = 0;
    S.ops.forEach(o => {
      if (o.s === 0) {
        o.y = 3 + a * 3.2;
        a++;
      } else {
        o.y = 3 + b * 3.2;
        b++;
      }
      o.z = 0;
    });
  },
  b: () =>
    P('Beide Spieler stellen sechs Operatoren, hier neben dem Brett. Tippe einen an, um seine Datenkarte zu sehen.') +
    P(
      `<b style="color:${SIDE[0].c}">Angels of Death:</b> ` +
        ['sgt', 'grn', 'snp', 'hvy', 'gun', 'war'].map(id => LK('op:' + id, DC[id].n)).join(', ') +
        '.',
    ) +
    CTD(['Aggressive', 'Sharpshooter', 'Hardy'], {
      Aggressive: 'primär',
      Sharpshooter: 'sekundär',
      Hardy: 'nur Sergeant (Chapter Veteran)',
    }) +
    R(
      'Chapter Tactics:',
      'primär <b>Aggressive</b> (Nahkampfwaffen haben Rending), sekundär <b>Sharpshooter</b> (Bolt-Waffen haben Accurate 1 und Severe, wenn sich der Operator nicht bewegt hat). Der Sergeant ist Chapter Veteran und hat zusätzlich <b>Hardy</b>.',
    ) +
    P(
      `<b style="color:${SIDE[1].c}">Plague Marines:</b> ` +
        ['cha', 'bom', 'ftr', 'hg', 'icn', 'mpc'].map(id => LK('op:' + id, DC[id].n)).join(', ') +
        '.',
    ) +
    R(
      'Fraktionsregeln:',
      '<b>Gift-Tokens</b> (1 Schaden bei jeder Aktivierung), <b>Toxic</b> (+1 Schaden gegen vergiftete Ziele) und <b>Disgustingly Resilient</b> (ab 4 auf W6 sinkt jeder Treffer mit 3+ Schaden um 1).',
    ) +
    R(
      'Astartes:',
      'beide Teams sind Space Marines: Sie dürfen in einer Aktivierung zweimal schießen oder zweimal kämpfen und mit jeder Order counteracten.',
    ),
  f: { all: 1, d: 42, yaw: 0, p: 1.0 },
});
st({
  h: 'Initiative und Drop Zones',
  fn: () => {
    S.ini = AOD;
  },
  b: () =>
    P(
      'Roll-off: Angels of Death 5, Plague Marines 2. Die Angels of Death gewinnen, nehmen die Initiative und wählen die linke Drop Zone.',
    ) +
    DI([
      ['Angels of Death', 'n5'],
      ['Plague Marines', 'f2'],
    ]) +
    R(
      'Approved Ops 2025:',
      'der Spieler ohne Initiative bekommt die Initiativkarte <b>Re-roll</b>. Die Plague Marines heben sie für später auf.',
    ),
  f: { all: 1, d: 40, yaw: 0, p: 1.0 },
});
st({
  h: 'Geheime Auswahl',
  b: () =>
    P('Beide wählen jetzt geheim und decken gemeinsam auf. Jeder startet mit <b>2CP</b>.') +
    P(
      `<b style="color:${SIDE[0].c}">Ausrüstung Angels of Death:</b> Purity Seals und Tilting Shields (Fraktion), Explosive Grenades (1 Frag, 1 Krak) und eine Portable Barricade (universell).`,
    ) +
    P(
      `<b style="color:${SIDE[1].c}">Ausrüstung Plague Marines:</b> Blight Grenades und Plague Rounds (Fraktion), Mines und Ladders (universell).`,
    ) +
    R(
      'Tac Ops (verdeckt):',
      'Die Angels of Death nehmen <b>Plant Banner</b> (Security): ein Banner im gegnerischen Gebiet setzen und halten. Die Plague Marines nehmen <b>Sweep & Clear</b> (Seek & Destroy): den zentralen oder den gegnerischen Marker räumen. Eine Tac Op wird aufgedeckt, wenn ihre Bedingung zum ersten Mal eintritt. Wir zeigen sie schon jetzt, damit du folgen kannst.',
    ) +
    R('Ausrüstungsregel:', 'bis zu vier Optionen, gemischt aus universeller und Fraktionsausrüstung, jede nur einmal.'),
});
st({
  who: AOD,
  h: 'Ausrüstung 1: Portable Barricade',
  fn: () => {
    eqAdd({ id: 'pbar', t: 'pbar', x: 12.6, y: 7.9, r: 0 });
    note(
      'eq:pbar',
      'Auf dem Boden der Killzone, ganz im Gebiet der Angels of Death, 2,3" vom Durchgang der Ruine D und frei von der Light Rubble I. Ein Sergeant direkt dahinter ist von Osten schwer zu verwunden.',
    );
  },
  b: () =>
    P(
      'Ausrüstung, die auf das Spielfeld kommt, wird abwechselnd aufgestellt, eine Option nach der anderen, beginnend mit dem Spieler mit der Initiative.',
    ) +
    P(`Die Angels of Death stellen ihre ${LK('eq:pbar', 'Portable Barricade')} südlich ihres ${LK('mk:g', 'grauen Markers')} auf.`) +
    R(
      'Platzierung:',
      'ganz im eigenen Gebiet, auf dem Boden der Killzone und mehr als 2" von anderem Ausrüstungsgelände, Zugängen (Türen, Durchgänge) und Accessible-Gelände entfernt. Nah an einem Ziel-Marker darf sie stehen: Marker stehen nicht auf dieser Liste.',
    ),
  f: { x: 13, y: 8.5, d: 18, yaw: -0.3, p: 0.95 },
});
st({
  who: PM,
  h: 'Ausrüstung 2: Minen',
  fn: () => {
    eqAdd({ id: 'mine', t: 'mine', x: 15.75, y: 11.3, z: 0.5 });
    ring(15.75, 11.3, 2.45, '2"', '#ff6a5a', 0.55);
    note(
      'eq:mine',
      'Am Ostende der Light Rubble I, ganz im Gebiet der Plague Marines und 2,3" von der Tür von Stronghold A: genau dort, wo die Angels of Death auf dem Weg zu dieser Tür vorbeimüssen.',
    );
  },
  b: () =>
    P(
      `Die Plague Marines antworten mit ihren ${LK('eq:mine', 'Minen')}, am Ostende der Light Rubble ${LK('tr:I', 'I')}, knapp hinter der Mittellinie.`,
    ) +
    R(
      'Platzierung:',
      'ganz im eigenen Gebiet und mehr als 2" von anderen Markern, Zugängen und Accessible-Gelände entfernt. Der rote Kreis zeigt 2" um die Minen: Die Tür von Stronghold A und der zentrale Marker liegen außerhalb. Anders als Barrikaden dürfen Minen auf Schutt liegen.',
    ),
  f: { x: 15.5, y: 12, d: 16, yaw: -0.2, p: 1.0 },
});
st({
  who: PM,
  h: 'Ausrüstung 3: Leitern',
  fn: () => {
    eqAdd({ id: 'lad1', t: 'ladder', x: 16.6, y: 8.85, r: Math.PI / 2, h: 3.1 });
    eqAdd({ id: 'lad2', t: 'ladder', x: 21.8, y: 12.85, r: Math.PI / 2, h: 2.85 });
    note('eq:lad1', 'Aufrecht an der Südwand von Ruine D (4,6" hoch), 2,2" von ihrem Durchgang.');
  },
  b: () =>
    P(
      `Die Angels of Death haben nichts mehr zu platzieren (Granaten, Siegel und Schilde werden nicht aufgestellt), also stellen die Plague Marines ihre letzte Option auf: zwei ${LK('eq:lad1', 'Leitern')}, eine an Ruine ${LK('tr:D', 'D')}, eine an Ruine ${LK('tr:C', 'C')}.`,
    ) +
    R(
      'Platzierung:',
      'ganz im eigenen Gebiet, aufrecht an mindestens 2" hohem Gelände, mehr als 2" von anderem Ausrüstungsgelände und mehr als 1" von Türen und Zugängen entfernt. Beide Leitern lehnen direkt an ihrer Wand.',
    ),
  f: { x: 19, y: 10.5, d: 20, yaw: -0.3, p: 0.9 },
});
st({
  who: AOD,
  h: 'Aufstellen 1: Angels of Death',
  fn: () => {
    put('snp', 4.4, 4.6, 2.45);
    put('hvy', 2.0, 11.5);
  },
  b: () =>
    P(
      'Abwechselnd stellt jeder ein Drittel seines Teams ganz in seiner Drop Zone auf, die Initiative zuerst: je zwei Operatoren. Alle Operatoren beginnen mit der Order <b>Conceal</b> (blaues C).',
    ) +
    P(
      `Die Angels of Death beginnen mit ihrem ${N('snp')} auf der oberen Ebene von Stronghold B: Das ist Vantage-Gelände, von dort überblickt er die Killzone. Dazu der ${N('hvy')} (Heavy Intercessor Gunner).`,
    ),
  f: { x: 5, y: 9, d: 24, yaw: -0.4, p: 0.9 },
});
st({
  who: PM,
  h: 'Aufstellen 2: Plague Marines',
  fn: () => {
    put('hg', 26.0, 10.4);
    put('icn', 24.9, 11.6);
  },
  b: () =>
    P(`Die Plague Marines stellen den ${N('hg')} (Heavy Gunner) und den ${N('icn')} (Icon Bearer) gegenüber in die Mitte ihrer Drop Zone.`),
  f: { x: 25, y: 11, d: 22, yaw: 0.4, p: 0.9 },
});
st({
  who: AOD,
  h: 'Aufstellen 3: Angels of Death',
  fn: () => {
    put('sgt', 3.8, 11.9);
    put('gun', 2.2, 13.6);
  },
  b: () =>
    P(
      `Zweites Drittel: der ${N('sgt')} (Intercessor Sergeant) und der ${N('gun')} (Intercessor Gunner), mit Blick auf den Gang zwischen den Strongholds.`,
    ),
  f: { x: 4, y: 12, d: 22, yaw: -0.4, p: 0.9 },
});
st({
  who: PM,
  h: 'Aufstellen 4: Plague Marines',
  fn: () => {
    put('mpc', 26.8, 12.2);
    put('cha', 26.6, 20.2);
  },
  b: () =>
    P(`Der ${N('mpc')} (Malignant Plaguecaster) kommt zur Gruppe in der Mitte, der ${N('cha')} (Champion) ans Nordende der Drop Zone.`),
  f: { x: 25, y: 15, d: 24, yaw: 0.4, p: 0.9 },
});
st({
  who: AOD,
  h: 'Aufstellen 5: Angels of Death',
  fn: () => {
    put('war', 4.8, 13.4);
    put('grn', 4.6, 20.4);
  },
  b: () =>
    P(
      `Letztes Drittel der Angels of Death: der ${N('war')} (Assault Intercessor Warrior) neben dem Sergeant, der ${N('grn')} (Grenadier) im Norden.`,
    ),
  f: { x: 5, y: 16, d: 24, yaw: -0.4, p: 0.9 },
});
st({
  who: PM,
  h: 'Aufstellen 6: Plague Marines',
  fn: () => {
    put('bom', 25.4, 3.0);
    put('ftr', 25.0, 20.0);
  },
  b: () =>
    P(
      `Zum Schluss der ${N('bom')} (Bombardier) im Süden, nahe dem orangen Marker, und der ${N('ftr')} (Fighter) im Norden neben dem Champion. Beide Teams stehen.`,
    ),
  f: { all: 1, d: 36, yaw: -0.25, p: 0.95 },
});

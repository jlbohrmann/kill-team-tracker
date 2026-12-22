/* data/terrain-traits: KZ registry (filled by src/killzones/*) and terrain traits */
/* Killzones register themselves here: src/killzones/<name>.js, listed in src/order.json.
   Archived killzones: archive/killzones (see the README there). */
const KZ = {};
const LAYMAP = { ao24: {}, ao25: {}, ao26: {} };
const OFFL = {},
  OFFL2 = {};
/* maps with missing information: shown as 'preliminary map' (italic) */
const PRELIM = {};
const TRAITS = [
  ['Heavy', 'Verdeckt Operatoren dahinter (obscuring).'],
  ['Light', 'Keine Zusatzregel, andere Regeln behandeln es aber anders als Heavy.'],
  [
    'Vantage',
    'Erhöhte Fläche. Schuss auf Engage-Ziel ≥2" tiefer: Accurate 1, ≥4" tiefer: Accurate 2. Tiefere Conceal-Ziele bekommen keine Deckung durch Light-Terrain.',
  ],
  ['Accessible', 'Durchqueren kostet 1" extra, nur die Mitte der Base muss durchpassen.'],
  ['Insignificant', 'Zählt beim Klettern und Fallen nicht.'],
  ['Exposed', 'Nie dazwischenliegend für Deckung oder Obscuring.'],
  ['Ceiling', 'Operatoren mit kleiner Base können darunter durch.'],
  ['Blocking', 'Lücken blockieren Sicht, zählen aber als dazwischenliegend.'],
  ['Barred', 'Sicht nur, wenn Schütze oder Ziel innerhalb 1" ist.'],
  ['Door', 'Accessible und Heavy, für Sicht in Kontrollreichweite ignoriert.'],
];

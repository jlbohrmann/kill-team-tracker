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
  ['Heavy', 'Obscures operatives behind it (obscuring).'],
  ['Light', 'No additional rule, but other rules treat it differently from Heavy.'],
  [
    'Vantage',
    'Elevated surface. Shooting an Engage target ≥2" lower: Accurate 1, ≥4" lower: Accurate 2. Lower Conceal targets don\'t get cover from Light terrain.',
  ],
  ['Accessible', 'Moving through it costs an additional 1"; only the centre of the base needs to fit through.'],
  ['Insignificant', 'Ignored when climbing and dropping.'],
  ['Exposed', 'Never intervening for cover or obscuring.'],
  ['Ceiling', 'Operatives with a small base can move underneath.'],
  ['Blocking', 'Gaps block visibility but count as intervening.'],
  ['Barred', 'Visibility only if the shooter or target is within 1".'],
  ['Door', 'Accessible and Heavy, ignored for visibility within control range.'],
];

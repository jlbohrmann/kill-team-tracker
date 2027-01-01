/* data/terrain-traits: KZ registry (filled by src/killzones/*) and terrain traits */
/* Killzones register themselves here: src/killzones/<name>.js, listed in src/order.json.
   Archived killzones: archive/killzones (see the README there). */
const KZ = {};
/* the official maps by their id: pack-killzone-number, or nem-killzone-mission */
const OFFL = {},
  OFFL2 = {};
const TRAITS = [
  ['Heavy', 'Intervening Heavy terrain makes an operative obscured, except the parts within 1" of either operative.'],
  ['Light', 'No additional rule, but other rules treat it differently from Heavy.'],
  [
    'Vantage',
    'Upper level, also Light terrain. Shooting an Engage target at least 2" lower: Accurate 1; at least 4" lower: Accurate 2. Conceal targets at least 2" lower cannot use Light terrain for cover, but keep their cover save (one additional, or one as a critical success).',
  ],
  ['Accessible', 'Moving through it costs an additional 1"; only the centre of the base needs to fit through.'],
  ['Insignificant', 'Ignored when climbing and dropping.'],
  ['Exposed', 'Never intervening for cover or obscuring.'],
  ['Ceiling', 'Operatives with a round base of 50mm or less (or 60×35mm oval) can move underneath, whatever their height.'],
  ['Blocking', 'Visibility cannot be drawn through these gaps; for cover and obscured they are intervening like the terrain around them. That only counts where the targeting line crosses them before it reaches the base of the target (clarified in December 2026).'],
  ['Barred', 'Visibility only if the shooter or target is within 1".'],
  ['Door', 'Accessible and Heavy, ignored for visibility within control range.'],
];

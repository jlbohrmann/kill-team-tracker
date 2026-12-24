/* example/10-setup: Steps: setup */
/* =================== EXAMPLE 1: Approved Ops, Angels of Death vs Plague Marines =================== */
const AOD = 0,
  PM = 1;
scenario('pvp', {
  n: 'Player vs player: Angels of Death vs Plague Marines (Approved Ops, Crit Op Secure)',
  mode: 'pvp',
  lay: LAY,
  side: SIDE,
  ops: [
    ['snp', 0, 'SNP', 4.4, 4.6, 3.1],
    ['hvy', 0, 'HVY', 2.0, 11.5],
    ['sgt', 0, 'SGT', 3.8, 11.9],
    ['gun', 0, 'GUN', 2.2, 13.6],
    ['war', 0, 'WAR', 4.8, 13.4],
    ['grn', 0, 'GRN', 4.6, 20.4],
    ['hg', 1, 'HG', 26.0, 10.4],
    ['icn', 1, 'ICN', 24.9, 11.6],
    ['mpc', 1, 'MPC', 26.8, 11.8],
    ['cha', 1, 'CHA', 26.6, 20.2],
    ['bom', 1, 'BOM', 25.4, 3.0],
    ['ftr', 1, 'FTR', 25.0, 20.0],
  ],
  mk: [
    { id: 'g', c: 'g', x: 11.77, y: 10.21, lb: 'AoD marker' },
    { id: 'k', c: 'k', x: 14.96, y: 16.04, lb: 'Centre' },
    { id: 'or', c: 'or', x: 18.17, y: 3.79, lb: 'PM marker' },
  ],
  fac: FAC,
  mkd: MKD,
  ctl: o => 3 + (o.id === 'icn' ? 1 : 0),
  mkInfo: () =>
    `<p>${SECURE}</p><p class="hint">Sweep & Clear (Plague Marines Tac Op): Clear (1AP) on a controlled marker; when an enemy contesting a marker is incapacitated, that marker is swept. From TP2: 1VP if the centre or the enemy marker is cleared and not contested by an enemy, 2VP if it is also swept; 1VP for controlling a swept marker; max. 2VP per TP.</p>`,
  legend: '☣ Poison',
});
/* ---- Setup ---- */
chap('Setup');
st({
  ph: 'Before the battle',
  h: 'An example game, step by step',
  b: () =>
    P(
      'This is a complete game of Kill Team, played out move by move: <b>Angels of Death</b> (red) against <b>Plague Marines</b> (blue), in the Approved Ops 2025 tournament format on <b>Volkus, map 1</b>. Faction rules and operative abilities are in play, and each side has four pieces of equipment.',
    ) +
    UL([
      '<b>Next</b> (or the → key) moves on by one step. The camera follows the action.',
      '<b>Tap anything</b> on the battlefield: an operative, a marker, a piece of equipment or a terrain piece. A window explains it and what it means right now.',
      'Dashed arrows show moves with their length, dotted lines show shots with the distance, both in the colour of the player. Above each miniature: order token (E = Engage, C = Conceal), name and a wound bar.',
      'Drag to rotate, scroll or pinch to zoom. "Map view" shows the killzone from above.',
    ]) +
    P(
      'The dice results are made up for the example, but every roll is resolved by the rules. The rules are summarised in our own words; the official Games Workshop rules are binding.',
    ),
  f: { all: 1, d: 38, yaw: -0.2, p: 0.9 },
});
st({
  h: 'Mission and killzone',
  fn: () => {
    ['g', 'k', 'or'].forEach(m => {
      const k = S.mk.find(x => x.id === m);
      ring(k.x, k.y, BR + 1, null, '#e9d77a');
    });
  },
  b: () =>
    P(
      'Volkus is a ruined hive city: two strongholds (A, B), two large ruins (C, D), two small ruins (E, F) and rubble. The board is 30" × 22". The red strip on the left is the Angels of Death drop zone, the blue one on the right belongs to the Plague Marines. The dashed centreline splits the killzone into the two territories.',
    ) +
    P('The players agreed on the Crit Op <b>Secure</b>. It is played on the three objective markers of the map:') +
    UL([
      LK('mk:g', 'Grey marker') + ': in Angels of Death territory',
      LK('mk:k', 'Black marker') + ': the centre marker, inside stronghold A',
      LK('mk:or', 'Orange marker') + ': in Plague Marines territory',
    ]) +
    R(
      'Secure:',
      'from TP2, an operative that controls a marker can spend 1AP to secure it. It then stays yours until the opponent secures it. At the end of each TP from TP2: 1VP for having at least one secured marker, +1VP for having more than the opponent.',
    ) +
    P('Tap a marker or a terrain piece to see its rules.'),
  f: { all: 1, d: 36, yaw: 0, p: 1.2 },
});
st({
  h: 'The two kill teams',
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
    P('Both players field six operatives, shown here next to the board. Tap one to see its datacard.') +
    P(
      `<b style="color:${SIDET(0)}">Angels of Death:</b> ` +
        ['sgt', 'grn', 'snp', 'hvy', 'gun', 'war'].map(id => LK('op:' + id, DC[id].n)).join(', ') +
        '.',
    ) +
    CTD(['Aggressive', 'Sharpshooter', 'Hardy'], {
      Aggressive: 'primary',
      Sharpshooter: 'secondary',
      Hardy: 'Sergeant only (Chapter Veteran)',
    }) +
    R(
      'Chapter Tactics:',
      'primary <b>Aggressive</b> (melee weapons gain Rending), secondary <b>Sharpshooter</b> (bolt weapons gain Accurate 1 and Severe when the operative has not moved). The Sergeant is a Chapter Veteran and also has <b>Hardy</b>.',
    ) +
    P(
      `<b style="color:${SIDET(1)}">Plague Marines:</b> ` +
        ['cha', 'bom', 'ftr', 'hg', 'icn', 'mpc'].map(id => LK('op:' + id, DC[id].n)).join(', ') +
        '.',
    ) +
    R(
      'Faction rules:',
      '<b>Poison</b> tokens (1 damage at each activation), <b>Toxic</b> (+1 damage against poisoned targets) and <b>Disgustingly Resilient</b> (4+ on a D6 reduces each hit of 3+ damage by 1).',
    ) +
    R('Astartes:', 'both teams are Space Marines: they can shoot twice or fight twice in one activation, and counteract with any order.'),
  f: { all: 1, d: 42, yaw: 0, p: 1.0 },
});
st({
  h: 'Initiative and drop zones',
  fn: () => {
    S.ini = AOD;
  },
  b: () =>
    P('Roll-off: Angels of Death 5, Plague Marines 2. The Angels of Death win, take the initiative and choose the left drop zone.') +
    DI([
      ['Angels of Death', 'n5'],
      ['Plague Marines', 'f2'],
    ]) +
    R(
      'Approved Ops 2025:',
      'the player without the initiative gets the <b>Re-roll</b> initiative card. The Plague Marines keep it for later.',
    ),
  f: { all: 1, d: 40, yaw: 0, p: 1.0 },
});
st({
  h: 'Secret choices',
  b: () =>
    P('Both players now choose in secret and reveal together. Each starts with <b>2CP</b>.') +
    P(
      `<b style="color:${SIDET(0)}">Angels of Death equipment:</b> Purity Seals and Tilting Shields (faction), Explosive Grenades (1 frag, 1 krak) and a Portable Barricade (universal).`,
    ) +
    P(
      `<b style="color:${SIDET(1)}">Plague Marines equipment:</b> Blight Grenades and Plague Rounds (faction), Mines and Ladders (universal).`,
    ) +
    R(
      'Tac Ops (hidden):',
      'Angels of Death take <b>Plant Banner</b> (Security): place a banner in enemy territory and hold it. Plague Marines take <b>Sweep & Clear</b> (Seek & Destroy): clear the centre or the enemy marker. A Tac Op is revealed when its condition first happens. We show them now so you can follow along.',
    ) +
    R('Equipment rule:', 'up to four options, mixed from universal and faction equipment, each option only once.'),
});
st({
  who: AOD,
  h: 'Equipment 1: Portable Barricade',
  fn: () => {
    eqAdd({ id: 'pbar', t: 'pbar', x: 12.6, y: 7.9, r: 0 });
    note(
      'eq:pbar',
      'On the killzone floor, wholly in Angels of Death territory, 2.3" from the doorway of ruin D and clear of the light rubble I. A Sergeant standing right behind it will be hard to hurt from the east.',
    );
  },
  b: () =>
    P(
      'Equipment that goes on the battlefield is set up alternately, one option at a time, starting with the player who has the initiative.',
    ) +
    P(`The Angels of Death place their ${LK('eq:pbar', 'Portable Barricade')} south of their ${LK('mk:g', 'grey marker')}.`) +
    R(
      'Placement:',
      'wholly within your own territory, on the killzone floor, and more than 2" from other equipment terrain, access points (doors, doorways) and Accessible terrain. It may stand close to an objective marker: markers are not on that list.',
    ),
  f: { x: 13, y: 8.5, d: 18, yaw: -0.3, p: 0.95 },
});
st({
  who: PM,
  h: 'Equipment 2: Mines',
  fn: () => {
    eqAdd({ id: 'mine', t: 'mine', x: 15.75, y: 11.3, z: 0.5 });
    ring(15.75, 11.3, around(2), '2"', '#ff6a5a', 0.55);
    note(
      'eq:mine',
      'At the east end of the light rubble I, wholly in Plague Marine territory and far from any door: right where the Angels of Death will pass on their way to the centre.',
    );
  },
  b: () =>
    P(
      `The Plague Marines answer with their ${LK('eq:mine', 'Mines')}, at the east end of the light rubble ${LK('tr:I', 'I')}, just across the centreline.`,
    ) +
    R(
      'Placement:',
      'wholly within your own territory and more than 2" from other markers, access points and Accessible terrain. The red circle shows 2" around the mines: no door and no marker is inside it. Unlike barricades, mines may lie on rubble.',
    ),
  f: { x: 15.5, y: 12, d: 16, yaw: -0.2, p: 1.0 },
});
st({
  who: PM,
  h: 'Equipment 3: Ladders',
  fn: () => {
    eqAdd({ id: 'lad1', t: 'ladder', x: 17.7, y: 8.9, r: Math.PI / 2, h: 3.1 });
    eqAdd({ id: 'lad2', t: 'ladder', x: 21.8, y: 13.15, r: Math.PI / 2, h: 3.55 });
    note('eq:lad1', 'Upright against the corner of the north wall of ruin D (over 4" tall), more than 2" from its doorway.');
  },
  b: () =>
    P(
      `The Angels of Death have nothing more to place (grenades, seals and shields are not set up), so the Plague Marines place their last option: two ${LK('eq:lad1', 'Ladders')}, one against ruin ${LK('tr:D', 'D')}, one against ruin ${LK('tr:C', 'C')}.`,
    ) +
    R(
      'Placement:',
      'wholly within your own territory, upright against terrain at least 2" tall, more than 2" from other equipment terrain and more than 1" from doors and access points. Both ladders touch their ruin.',
    ),
  f: { x: 19, y: 10.5, d: 20, yaw: -0.3, p: 0.9 },
});
st({
  who: AOD,
  h: 'Deployment 1: Angels of Death',
  fn: () => {
    put('snp', 4.4, 4.6, 3.1);
    put('hvy', 2.0, 11.8);
  },
  b: () =>
    P(
      'Alternately, each player sets up a third of the team wholly within their drop zone, the initiative first: two operatives at a time. All operatives start with a <b>Conceal</b> order (blue C).',
    ) +
    P(
      `The Angels of Death start with their ${N('snp')} on the upper floor of stronghold B: that is Vantage terrain, from where he overlooks the killzone. Next to him the ${N('hvy')} (Heavy Intercessor Gunner).`,
    ),
  f: { x: 5, y: 9, d: 24, yaw: -0.4, p: 0.9 },
});
st({
  who: PM,
  h: 'Deployment 2: Plague Marines',
  fn: () => {
    put('hg', 26.0, 10.4);
    put('icn', 24.9, 11.6);
  },
  b: () =>
    P(`The Plague Marines put the ${N('hg')} (Heavy Gunner) and the ${N('icn')} (Icon Bearer) opposite, in the middle of their drop zone.`),
  f: { x: 25, y: 11, d: 22, yaw: 0.4, p: 0.9 },
});
st({
  who: AOD,
  h: 'Deployment 3: Angels of Death',
  fn: () => {
    put('sgt', 3.8, 11.9);
    put('gun', 2.2, 13.6);
  },
  b: () =>
    P(
      `Second third: the ${N('sgt')} (Intercessor Sergeant) and the ${N('gun')} (Intercessor Gunner), facing the corridor between the strongholds.`,
    ),
  f: { x: 4, y: 12, d: 22, yaw: -0.4, p: 0.9 },
});
st({
  who: PM,
  h: 'Deployment 4: Plague Marines',
  fn: () => {
    put('mpc', 26.8, 11.8);
    put('cha', 26.6, 20.2);
  },
  b: () =>
    P(
      `The ${N('mpc')} (Malignant Plaguecaster) joins the centre group, the ${N('cha')} (Champion) goes to the north end of the drop zone.`,
    ),
  f: { x: 25, y: 15, d: 24, yaw: 0.4, p: 0.9 },
});
st({
  who: AOD,
  h: 'Deployment 5: Angels of Death',
  fn: () => {
    put('war', 4.8, 13.4);
    put('grn', 4.6, 20.4);
  },
  b: () =>
    P(
      `Last third of the Angels of Death: the ${N('war')} (Assault Intercessor Warrior) next to the Sergeant, the ${N('grn')} (Grenadier) in the north.`,
    ),
  f: { x: 5, y: 16, d: 24, yaw: -0.4, p: 0.9 },
});
st({
  who: PM,
  h: 'Deployment 6: Plague Marines',
  fn: () => {
    put('bom', 25.4, 3.0);
    put('ftr', 25.0, 20.0);
  },
  b: () =>
    P(
      `Finally the ${N('bom')} (Bombardier) in the south, close to the orange marker, and the ${N('ftr')} (Fighter) in the north next to the Champion. Both teams are on the board.`,
    ),
  f: { all: 1, d: 36, yaw: -0.25, p: 0.95 },
});

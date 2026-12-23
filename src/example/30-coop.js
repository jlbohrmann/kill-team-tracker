/* example/30-coop: Example 2, Core Book Joint Ops (co-op/solo against NPOs): mission Breach, Angels of Death vs NPOs */
/* ---------- data of this example ---------- */
Object.assign(CTE, {
  Mobile:
    'The operative can perform the Fall Back action for 1 less AP. It can perform the Charge action while within control range of an enemy operative, and can leave that control range to do so (normal requirements for the move then apply).',
  'Siege Specialist':
    "The operative's ranged weapons have the Saturate weapon rule (the target cannot retain cover saves). Whenever it is fighting or retaliating, enemy operatives cannot assist.",
  Dueller:
    "Whenever the operative is fighting or retaliating, each of its normal successes can block one unresolved critical success (not against Brutal weapons).",
});
DC.sgt2 = Object.assign({}, DC.sgt, {
  ab: [
    ['Doctrine Warfare', 'Once per battle each: Combat Doctrine with Assault or with Tactical costs 0CP while he is in the killzone.'],
    ['Chapter Veteran', 'He gets one extra Chapter Tactic. Here: Dueller (his normal successes can block critical successes in melee).'],
  ],
});
const NPOB = [
  'Brawler',
  'Engage if it can Fight or Charge in this activation, otherwise Conceal. Actions in this order of priority: 1. Fight. 2. Charge the closest enemy operative by the shortest route. 3. Reposition towards the closest enemy operative, to cover if possible (a Dash afterwards may complete this). 4. Dash towards the closest enemy operative, to cover if possible.',
];
const NPOM = [
  'Marksman',
  'Engage if it can Shoot in this activation, otherwise Conceal. Actions in this order of priority: 1. Fall Back to cover, ideally to a spot with a valid target that is not obscured. 2. Shoot. 3. Reposition to cover, ideally to a spot with a valid target that is not obscured (a Dash afterwards may complete this). 4. Dash to cover, as for Reposition.',
];
const NPOX = { r: 0.63, m: 'r1' };
DC.hb = {
  n: 'Heavy (Brawler)',
  apl: 3,
  mv: 6,
  sv: 3,
  w: 14,
  base: '40 mm',
  beh: NPOB,
  wp: [WP('Blades', 5, 3, '4/5', 'Ceaseless')],
  ab: [['Two Fight actions', 'This NPO can perform two Fight actions during its activation.']],
  op: { m: 'r1', hs: 1.12 },
};
DC.wm1 = {
  n: 'Warrior (Marksman)',
  apl: 2,
  mv: 6,
  sv: 4,
  w: 8,
  base: '32 mm',
  beh: NPOM,
  wp: [WP('Firearm', 4, 4, '3/4'), WP('Knife', 3, 4, '2/3')],
  ab: [],
  op: NPOX,
};
DC.wm2 = DC.wm1;
DC.tm = {
  n: 'Trooper (Marksman)',
  apl: 2,
  mv: 6,
  sv: 5,
  w: 7,
  base: '32 mm',
  beh: NPOM,
  wp: [WP('Special weapon', 4, 4, '4/5', 'Piercing 1 (only one in three Trooper Marksmen)'), WP('Knife', 3, 4, '2/3')],
  ab: [],
  op: NPOX,
};
DC.tb = {
  n: 'Trooper (Brawler)',
  apl: 2,
  mv: 6,
  sv: 5,
  w: 7,
  base: '32 mm',
  beh: NPOB,
  wp: [WP('Blades', 4, 4, '3/4', 'Ceaseless')],
  ab: [],
  op: NPOX,
};
EXW.push(
  [
    'Shock Assault',
    'sha',
    'Firefight Ploy · Angels of Death · 1CP',
    'Use it when a friendly Angels of Death operative fights in an activation in which it charged, at the start of the Resolve Attack Dice step. Until the end of that action its melee weapon has Shock (the first critical strike also discards one of the enemy\'s unresolved normal successes), and its first strike inflicts 1 extra damage (to a maximum of 7).',
  ],
  [
    'Transhuman Physiology',
    'thp',
    'Firefight Ploy · Angels of Death · 1CP',
    'Use it when an operative is shooting a friendly Angels of Death operative, in the Roll Defence Dice step: you can retain one of your normal successes as a critical success instead.',
  ],
  [
    'Ammo (?:Cache|Resupply)',
    'ammo',
    'Universal equipment · marker and 0AP mission action',
    'Before the battle, set up one Ammo Cache marker wholly within your territory. <b>Ammo Resupply (0AP):</b> the cache the active operative controls is used for this Turning Point. Until the start of the next Turning Point, whenever that operative shoots with a weapon from its datacard, you can re-roll one attack dice. Not within control range of an enemy operative, and each cache only once per Turning Point.',
  ],
);
EQD.ammo = [
  'Ammo Cache',
  'Universal equipment · Angels of Death',
  'Marker wholly within your own territory. <b>Ammo Resupply (0AP):</b> an operative that controls it can re-roll one attack dice whenever it shoots with a weapon from its datacard, until the start of the next Turning Point. Each cache once per Turning Point, not within control range of an enemy operative.',
];
const NPOFAC = [
  ['Joint Ops', 'Solo or co-op: you play one kill team (in co-op you share it and count as one player: 2CP, four equipment options in total). NPOs gain no CP, always pass in the Gambit step and choose to have the initiative whenever they win the roll-off.'],
  ['Behaviour', 'Each NPO does the first action of its behaviour that it can perform. If it can do none, it is expended. NPOs can also counteract, with the first action they can do.'],
  [
    'Threat principle',
    'Every choice for the NPOs (which one activates, where it moves, what it shoots) is the one that is worst for you. Activation priority: 1. an NPO that can Shoot or Fight and is most dangerous, 2. one that is not in cover from your operatives, 3. the one closest to your operatives.',
  ],
];
/* ---------- the scenario ---------- */
const NPO = 1;
scenario('pve', {
  n: 'Co-op/solo against NPOs: Angels of Death in mission Breach (Core Book Joint Ops)',
  mode: 'pve',
  lay: Object.assign({}, LAY, {
    zn: [
      [0, 0, 15, 22, 0, 't'],
      [15, 0, 30, 22, 1, 't'],
      [0, 0, 6, 22, 0, 'd'],
      [21, 0, 30, 22, 1, 'd'],
    ],
  }),
  side: [
    { c: '#3d8fe0', cd: 'rgba(61,143,224,.375)', n: 'Angels of Death', s: 'AoD' },
    { c: '#d0555f', cd: 'rgba(208,85,95,.3)', n: 'NPOs', s: 'NPO', npo: 1, m: 'r1' },
  ],
  ops: [
    ['snp', 0, 'SNP', 4.4, 4.6, 3.1],
    ['hvy', 0, 'HVY', 2.0, 11.5],
    ['sgt2', 0, 'SGT', 3.8, 11.9],
    ['gun', 0, 'GUN', 2.2, 13.6],
    ['war', 0, 'WAR', 4.8, 13.4],
    ['grn', 0, 'GRN', 4.6, 20.4],
    ['hb', 1, 'HB', 24.9, 8.3],
    ['wm1', 1, 'WM1', 24.7, 12.6],
    ['wm2', 1, 'WM2', 24.7, 7.1],
    ['tm', 1, 'TM', 24.7, 15.4],
    ['tb', 1, 'TB', 24.75, 17.77],
  ],
  mk: [],
  fac: [
    [
      FAC[0][0],
      [
        'Chapter Tactics',
        'In this mission: primary Mobile, secondary Siege Specialist. The Sergeant (Chapter Veteran) also has Dueller; the Eliminator Sniper (Camo Cloak) has Stealthy. Tap a tactic to see what it does:' +
          CTD(['Mobile', 'Siege Specialist', 'Dueller', 'Stealthy'], {
            Mobile: 'primary',
            'Siege Specialist': 'secondary',
            Dueller: 'Sergeant only',
            Stealthy: 'Sniper only',
          }),
      ],
    ],
    NPOFAC,
  ],
  mkd: {},
  ctl: () => 0,
  cp: [2, 0],
  sbf: S => {
    const n = S.ops.filter(o => o.s === 1 && !o.inc).length;
    return ['', `<b>${n}</b> NPO${n === 1 ? '' : 's'} left · no CP`];
  },
  legend: '',
});
const NP = id => LK('op:' + id, (O(id) || { sh: id }).sh);
/* ---- Setup ---- */
chap('Setup');
st({
  ph: 'Before the battle',
  h: 'Joint Ops: together against the NPOs',
  b: () =>
    P(
      'This example shows a <b>Joint Ops</b> mission from the Core Book: one kill team, played solo or by several players together, against <b>NPOs</b> (non-player operatives). NPOs are run by fixed behaviour rules, so nobody has to play them. Here the <b>Angels of Death</b> (blue) take on a garrison of NPOs (red) in mission 1, <b>Breach</b>, on the Volkus terrain of map 1.',
    ) +
    UL([
      'In co-op you are still <b>one player</b>: 2CP at the start, four equipment options in total, and you split the operatives between you.',
      'NPOs gain no CP, always pass in the Gambit step and always take the initiative when they win the roll-off.',
      'Every decision for an NPO follows its behaviour, and where there is a choice, the <b>threat principle</b>: the option that is worst for you.',
      '<b>Next</b> (or →) moves on by one step. Tap anything on the map for an explanation; the mission list at the top switches between the examples.',
    ]) +
    P('The dice results are made up for the example, but every roll is resolved by the rules. The rules are summarised in our own words; the official Games Workshop rules are binding.'),
  f: { all: 1, d: 38, yaw: -0.2, p: 0.9 },
});
st({
  h: 'Mission Breach and the killzone',
  fn: () => {
    S.ov.push({ k: 'zone', P: [[0, 0], [6, 0], [6, 22], [0, 22]], fill: 'rgba(61,143,224,.12)', c: '#3d8fe0', l: 'Player drop zone 6"', lx: 3, ly: 1.2 });
    S.ov.push({ k: 'zone', P: [[21, 0], [30, 0], [30, 22], [21, 22]], fill: 'rgba(208,85,95,.12)', c: '#d0555f', l: 'NPO drop zone 9"', lx: 25.5, ly: 1.2 });
  },
  b: () =>
    P(
      'The Breach map for killzones that are not close quarters only marks the drop zones: the players set up 6" from the left edge, the NPOs 9" from the right edge. The centreline divides the two territories. There are no objective markers.',
    ) +
    R('Victory:', 'if all NPOs are incapacitated, the battle ends at once and the players win. If all player operatives are incapacitated, they lose. There is no Turning Point limit.') +
    R(
      'NPOs:',
      'any NPOs with a total Wounds stat of up to 90, set up with a Conceal order wholly within the NPO drop zone, spread out and in cover. For this example we use <b>44 wounds</b>: the rules allow changing this number to make the mission easier or harder, and a shorter battle is easier to follow.',
    ),
  f: { all: 1, d: 38, yaw: 0, p: 1.2 },
});
st({
  h: 'Kill team and NPO datacards',
  b: () =>
    P(
      `<b style="color:${SIDET(0)}">Angels of Death</b> (one kill team, as normal): ` +
        ['sgt2', 'grn', 'snp', 'hvy', 'gun', 'war'].map(id => LK('op:' + id, DC[id].n)).join(', ') +
        '. Chapter Tactics: primary <b>Mobile</b>, secondary <b>Siege Specialist</b>; the Sergeant also has <b>Dueller</b>.',
    ) +
    P(
      `<b style="color:${SIDET(1)}">NPOs</b> from the Core Book datacards, 44 wounds in total: ` +
        UL([
          `${LK('op:hb', 'Heavy (Brawler)')}: 14 wounds, Save 3+, two Fight actions per activation.`,
          `two ${LK('op:wm1', 'Warriors (Marksman)')}: 8 wounds each, Save 4+.`,
          `${LK('op:tm', 'Trooper (Marksman)')} with the special weapon (Piercing 1): 7 wounds, Save 5+.`,
          `${LK('op:tb', 'Trooper (Brawler)')}: 7 wounds, Save 5+.`,
        ]),
    ) +
    R(
      'Why these tactics:',
      'NPOs always try to stand in cover. Siege Specialist gives every ranged weapon Saturate, so the NPOs cannot keep cover saves. Mobile makes Fall Back cheaper and lets the marines charge out of a melee.',
    ),
  f: { all: 1, d: 38 },
});
st({
  h: 'Equipment',
  fn: () => {
    eqAdd({ id: 'ammo', t: 'ammo', x: 8.6, y: 12.2 });
    note('eq:ammo', 'Wholly within the Angels of Death territory, on the route the marines will take along the south wall of stronghold A.');
  },
  b: () =>
    P(
      `The players choose four options in total (not four each): <b>Purity Seals</b> and <b>Auspex</b> (faction), an ${LK('eq:ammo', 'Ammo Cache')} and <b>Utility Grenades</b> (universal). NPOs get no equipment selection; if you like, you can set up barricades for them as feels right.`,
    ) +
    R('Placement:', 'the Ammo Cache marker goes wholly within your own territory before the battle. The grenades and seals are not set up.'),
  f: () => fo([8.6, 12.2], 18, { yaw: -0.3, p: 0.9 }),
});
st({
  h: 'The NPOs set up',
  fn: () => {
    ['hb', 'wm1', 'wm2', 'tm', 'tb'].forEach(id => put(id, O(id).x, O(id).y));
    note('op:wm1', 'Behind the low wall at the south-east corner of ruin C: in cover against shots from the west.');
    note('op:hb', 'Behind the long wall of ruin E: in cover against shots from the west.');
  },
  b: () =>
    P(
      `The NPOs are set up first, all with a <b>Conceal</b> order, wholly within their drop zone, spread out and in cover. Following the threat principle the players pick the spots that are worst for themselves: right behind the east walls of ruins ${LK('tr:C', 'C')} and ${LK('tr:E', 'E')}, where shots from the west cannot reach them.`,
    ) +
    R('Conceal:', 'an operative with a Conceal order is not a valid target while it is in cover. It cannot Shoot or Charge, and normally cannot counteract (Angels of Death can, whatever their order).'),
  f: { x: 23, y: 11, d: 26, yaw: -0.5, p: 0.95 },
});
st({
  h: 'The Angels of Death set up',
  fn: () => {
    ['snp', 'hvy', 'sgt2', 'gun', 'war', 'grn'].forEach(id => put(id, O(id).x, O(id).y, O(id).z));
    note('op:snp', 'Upper floor of stronghold B, 3.1" high: Vantage.');
  },
  b: () =>
    P(
      `All marines start with a <b>Conceal</b> order wholly within their drop zone. The plan: the ${N('grn')} goes along the north edge, the ${N('war')}, ${N('gun')} and ${N('sgt2')} push through the middle between stronghold A and the light rubble ${LK('tr:I', 'I')}, the ${N('hvy')} covers them from the drop zone, and the ${N('snp')} watches from the upper floor of stronghold ${LK('tr:B', 'B')}.`,
    ),
  f: { x: 5, y: 11, d: 26, yaw: -0.2, p: 0.9 },
});
/* ---- TP 1 ---- */
chap('TP 1');
st({
  ph: PH(1, SP),
  h: 'Initiative, CP and gambits',
  fn: () => {
    S.ini = 0;
    cp(0, 1);
    cp(0, -1);
    ply(0, 'S', 'Combat Doctrine: Devastator', 'cd');
  },
  b: () =>
    P('Roll-off for the initiative: Angels of Death 4, NPOs 2. The marines take the initiative.') +
    DI([
      ['Angels of Death', 'n4'],
      ['NPOs', 'f2'],
    ]) +
    UL([
      'Ready: the players gain 1CP (3). NPOs never gain CP.',
      '<b>Combat Doctrine: Devastator (1CP)</b>: ranged weapons have Balanced against targets more than 6" away. The NPOs are far away this Turning Point. 2CP left.',
      'The NPOs always pass in the Gambit step.',
    ]),
  f: { all: 1, d: 36 },
});
st({
  ph: PH(1, FP),
  who: 0,
  h: 'Grenadier along the north edge',
  fn: () => {
    act('grn', 'C');
    mv('grn', [[10.2, 21.1]], { max: 6 });
    mv('grn', [[13.2, 21.1]], { max: 3, a: 'Dash' });
    ex('grn');
    note('op:grn', 'Behind the north wall of stronghold A. From behind ruin C no NPO can see him.');
  },
  b: () =>
    P(
      `The ${N('grn')} keeps his <b>Conceal</b> order. <b>Reposition</b> (1AP): one straight line of 5.6" past the end of ruin ${LK('tr:F', 'F')}, counted 6". Then <b>Dash</b> (1AP): 3" further east. He stays out of sight of every NPO.`,
    ) + R('Moving:', 'a move is made of straight lines only, never curves. Each straight increment is rounded up to the next inch. Reposition goes up to the Move stat (6"), Dash up to 3". Neither may end within control range (1") of an enemy, and Dash cannot climb.'),
  f: () => fo('grn', 20, { yaw: -0.2, p: 0.85 }),
});
st({
  ph: PH(1, FP),
  who: NPO,
  h: 'Which NPO activates? The Trooper Brawler',
  fn: () => {
    act('tb', 'C');
    mv('tb', [[24.82, 20.0], [21.9, 20.5]], { max: 6 });
    mv('tb', [[18.95, 20.75]], { max: 3, a: 'Dash' });
    ex('tb');
    note('op:tb', 'Out in the open north of ruin C: there was no cover within reach on the way to the Grenadier.');
  },
  b: () =>
    P(
      `The players now pick the NPO activation by the <b>activation priority</b>: no NPO can shoot or fight, none is out of cover, so the NPO <b>closest</b> to a marine activates: the ${NP('tb')}, 12" from the Grenadier.`,
    ) +
    P(
      'Its behaviour is <b>Brawler</b>. Fight? No enemy in reach. Charge? The Grenadier is too far. So 3rd priority: <b>Reposition</b> towards the closest enemy, then <b>Dash</b>: around the north-east corner of ruin C, 6" + 3". It cannot fight or charge in this activation, so it gets a <b>Conceal</b> order.',
    ) +
    R('Threat principle:', 'where the behaviour leaves a choice (route, spot), the players choose what is worst for themselves. Here: the fastest way to the Grenadier.'),
  f: () => fo('tb', 22, { yaw: 0.3, p: 0.85 }),
});
st({
  ph: PH(1, FP),
  who: 0,
  h: 'Warrior into the middle',
  fn: () => {
    act('war', 'C');
    mv('war', [[10.7, 13.1]], { max: 6 });
    mv('war', [[13.65, 12.9]], { max: 3, a: 'Dash' });
    ex('war');
  },
  b: () =>
    P(
      `The ${N('war')} (Assault Intercessor Warrior) moves along the south wall of stronghold A: <b>Reposition</b> 5.9" (counted 6"), <b>Dash</b> 3". He stays on <b>Conceal</b>.`,
    ),
  f: () => fo('war', 22, { yaw: 0.2, p: 0.85 }),
});
st({
  ph: PH(1, FP),
  who: NPO,
  h: 'Warrior Marksman shoots, but the target is obscured',
  fn: () => {
    act('wm1', 'E');
    shot('wm1', 'war', 'Firearm', { nochk: 1 });
    ex('wm1');
    note('op:war', 'Not in cover from WM1 (nothing within 1" of him on that line), so he can be shot even with Conceal. The heavy rubble H in between makes him obscured.');
    note('tr:H', 'Heavy rubble between WM1 and the Warrior, more than 1" from both: the Warrior is obscured.');
  },
  b: () =>
    P(
      `Activation priority 1: an NPO that can shoot. The ${NP('wm1')} sees the Warrior past the heavy rubble ${LK('tr:H', 'H')}. The Warrior has a Conceal order, but nothing gives him cover on this line, so he is a valid target. The Warrior Marksman gets an <b>Engage</b> order and <b>shoots</b> (Firearm: 4 dice, hits on 4+, damage 3/4).`,
    ) +
    DI(
      [
        ['Attack: 6, 5, 3, 2. Obscured: one success is discarded and the critical counts as normal', 'c6 n5 f3 f2'],
        ['Defence (3 dice, Save 3+): 4, 2, 1', 'n4 f2 f1', 1],
      ],
      'One normal hit left, blocked by the 4. No damage.',
    ) +
    R('Obscured:', 'Heavy terrain more than 1" from both shooter and target hides the target: the attacker discards one success and critical successes count as normal successes.') +
    P('Its second action would be a Reposition to cover. It already stands in cover with a target in view, so the players leave it in place (moving would only be better for them).'),
  f: () => fo([19, 12.8], 24, { yaw: 0.1, p: 0.85 }),
});
st({
  ph: PH(1, FP),
  who: 0,
  h: 'Heavy Gunner: two shots, one target',
  fn: () => {
    act('hvy', 'E');
    shot('hvy', 'wm1', 'Heavy bolter', { nochk: 1 });
    dmg('wm1', 4);
    dmg('wm1', 8);
    ex('hvy');
    note('op:wm1', 'Shot twice by the Heavy Gunner: incapacitated. In the rules it is removed at once; it stays greyed out on the map until the end of the Turning Point.');
  },
  b: () =>
    P(
      `The Warrior Marksman now has an Engage order, so it is a valid target although it stands in cover. The ${N('hvy')} takes an <b>Engage</b> order and shoots twice with the heavy bolter (focused: 5 dice, 3+, damage 4/5, Piercing Crits 1). Devastator: Balanced. The target is obscured by the rubble H.`,
    ) +
    DI(
      [
        ['1st Shoot (1AP): 6, 5, 4, 3, 1. Balanced: re-roll the 1 → 2. Obscured: 3 normal successes remain', 'c6 n5 n4 n3 r1>f2'],
        ['Defence (Save 4+): 5, 4, 2. No cover save: Siege Specialist gives Saturate', 'n5 n4 f2', 1],
        ['2nd Shoot (2AP): 6, 6, 3, 2, 1. Balanced: the 1 → 1. Obscured: 2 normal successes', 'c6 c6 n3 f2 r1>f1'],
        ['Defence: 3, 1, 1', 'f3 f1 f1', 1],
      ],
      '1st shot: 4 damage (4/8 left). 2nd shot: 8 damage. The Warrior Marksman is incapacitated.',
    ) +
    R(
      'Astartes:',
      'Angels of Death can perform two Shoot actions in one activation, one of them with a bolt weapon. If both use the heavy bolter, the second costs 1AP more: 1 + 2 = 3AP, all he has.',
    ) +
    R('Cover and Saturate:', 'the low wall in front of the Warrior Marksman would give it one automatic save. Saturate takes that away.'),
  f: () => fo([13, 12], 30, { yaw: 0, p: 0.8 }),
});
st({
  ph: PH(1, FP),
  who: NPO,
  h: 'Trooper Marksman takes the free spot',
  fn: () => {
    act('tm', 'E');
    mv('tm', [[24.7, 12.6]], { max: 6 });
    shot('tm', 'war', 'Special weapon', { nochk: 1 });
    dmg('war', 4);
    ex('tm');
    note('op:war', '10/14 after the Trooper Marksman\'s shot.');
  },
  b: () =>
    P(
      `Priority 1 again: the ${NP('tm')} can shoot if it first moves. Marksman behaviour: Fall Back? Only possible within control range of an enemy. Shoot? From behind ruin C it sees nobody. So <b>Reposition</b> to cover with a valid target: 2.8" south, to the spot behind the low wall where the other NPO stood. Then the behaviour starts from the top again: now it can <b>Shoot</b>, so it has an <b>Engage</b> order.`,
    ) +
    P('Target by the threat principle: nobody is unobscured, nobody is in cover, there are no markers, so the <b>closest</b>: the Warrior again.') +
    DI(
      [
        ['Attack (special weapon, 4+, damage 4/5, Piercing 1): 6, 6, 4, 1. Obscured: 2 normal successes', 'c6 c6 n4 f1'],
        ['Defence: Piercing 1 removes one defence dice. 5, 2', 'n5 f2', 1],
      ],
      'One hit gets through: 4 damage, the Warrior has 10/14 left.',
    ),
  f: () => fo([19, 12.8], 24, { yaw: 0.1, p: 0.85 }),
});
st({
  ph: PH(1, FP),
  who: 0,
  h: 'Gunner: Ammo Resupply and a shot',
  fn: () => {
    act('gun', 'E');
    mv('gun', [[8.1, 13.1]], { max: 6 });
    eqGet('ammo').used = 1;
    shot('gun', 'tm', 'Bolt rifle', { nochk: 1 });
    dmg('tm', 3);
    ex('gun');
    note('eq:ammo', 'Used this Turning Point by the Gunner: until the next Turning Point he may re-roll one attack dice when shooting.');
  },
  b: () =>
    P(
      `The ${N('gun')} takes an <b>Engage</b> order. <b>Reposition</b> 5.9" to the ${LK('eq:ammo', 'Ammo Cache')}, then <b>Ammo Resupply</b> (0AP): until the next Turning Point he may re-roll one attack dice. Then <b>Shoot</b> at the Trooper Marksman with his bolt rifle (4 dice, 3+, damage 3/4). Devastator would give Balanced, but a dice can never be re-rolled twice, so he uses one of the two.`,
    ) +
    DI(
      [
        ['Attack: 6, 4, 2, 1. Re-roll the 1 (Ammo Resupply) → 3. Obscured: 2 normal successes', 'c6 n4 f2 r1>n3'],
        ['Defence (Save 5+, no cover save because of Saturate): 6, 2, 1', 'c6 f2 f1', 1],
      ],
      'A critical save blocks a normal hit: 3 damage, the Trooper Marksman has 4/7 left.',
    ),
  f: () => fo('gun', 22, { yaw: 0, p: 0.85 }),
});
st({
  ph: PH(1, FP),
  who: NPO,
  h: 'Heavy Brawler closes in',
  fn: () => {
    act('hb', 'C');
    mv('hb', [[24.8, 11.2], [21.9, 11.3]], { max: 6 });
    mv('hb', [[20.8, 11.4]], { max: 3, a: 'Dash' });
    ex('hb');
    note('op:hb', 'Right behind the heavy rubble H: in cover against the marines in the west.');
  },
  b: () =>
    P(
      `The ${NP('hb')} is the NPO closest to a marine now. Brawler: no Fight, no Charge possible (the Warrior is 12" away). <b>Reposition</b> towards him: north around ruin E and west along its wall, 3" + 3". Then <b>Dash</b> 1.1" (counted 2") into cover behind the heavy rubble ${LK('tr:H', 'H')}. No fight or charge this activation, so it keeps <b>Conceal</b>.`,
    ),
  f: () => fo('hb', 22, { yaw: 0.4, p: 0.85 }),
});
st({
  ph: PH(1, FP),
  who: 0,
  h: 'Sergeant follows',
  fn: () => {
    act('sgt2', 'C');
    mv('sgt2', [[9.7, 12.3]], { max: 6 });
    mv('sgt2', [[12.0, 12.3]], { max: 3, a: 'Dash' });
    ex('sgt2');
  },
  b: () =>
    P(
      `The ${N('sgt2')} keeps <b>Conceal</b>: <b>Reposition</b> 5.9" and <b>Dash</b> 2.3" behind the Warrior. The Ammo Cache was already used this Turning Point, so he cannot resupply there.`,
    ),
  f: () => fo('sgt2', 22, { yaw: 0, p: 0.85 }),
});
st({
  ph: PH(1, FP),
  who: NPO,
  h: 'Warrior Marksman 2 stays put',
  fn: () => {
    act('wm2', 'C');
    ex('wm2');
    note('op:wm2', 'Behind ruin E. No marine is visible from here or from any covered spot it could reach.');
  },
  b: () =>
    P(
      `The last NPO, the ${NP('wm2')}. Fall Back: not possible. Shoot: no marine in view, ruin D blocks the view to the west. Reposition to cover with a valid target: no covered spot within 6" has a target, and there are no objective markers. It already is in cover, so it stays where it is, <b>Conceal</b>, and is expended.`,
    ) + R('Expended without an action:', 'if an NPO can perform none of its actions, it is simply expended.'),
  f: () => fo('wm2', 20, { yaw: 0.6, p: 0.85 }),
});
st({
  ph: PH(1, FP),
  who: 0,
  h: 'Sniper finishes the Trooper Marksman',
  fn: () => {
    act('snp', 'C');
    shot('snp', 'tm', 'Executioner');
    dmg('tm', 9);
    ex('snp');
    note('op:tm', 'Incapacitated by the sniper.');
  },
  b: () =>
    P(
      `The ${N('snp')} keeps <b>Conceal</b>: his rifle is <b>Silent</b>, so he may shoot anyway. From the upper floor of stronghold B he looks past ruin D at the Trooper Marksman, which has an Engage order (executioner round: 4 dice, 2+, damage 3/4).`,
    ) +
    DI(
      [
        ['Attack: 1 automatic (Vantage: Accurate 1), rolls 6, 3, 1. Balanced (Devastator): the 1 → 2', 'a c6 n3 r1>n2'],
        ['Defence (Save 5+, no cover save: Saturate): 6, 4, 1', 'c6 f4 f1', 1],
      ],
      'The critical save blocks the critical hit, three normal hits remain: 9 damage. Incapacitated.',
    ) +
    R('Vantage:', 'he stands on Vantage terrain at least 2" above the target: Accurate 1 (one dice is retained as a normal success without rolling).'),
  f: () => fo([14, 8.5], 30, { yaw: -0.2, p: 0.8 }),
});
st({
  ph: PH(1, 'End of the Turning Point'),
  h: 'End of TP 1',
  b: () =>
    P(
      'All operatives are expended. There are no objective markers, so nothing is scored. Two of five NPOs are incapacitated; the Warrior has taken 4 damage. In the next Ready step the incapacitated NPOs disappear from the map.',
    ),
  f: { all: 1, d: 36 },
});
/* ---- TP 2 ---- */
chap('TP 2');
st({
  ph: PH(2, SP),
  h: 'The NPOs win the initiative',
  fn: () => {
    S.ini = NPO;
    readyAll();
    eqGet('ammo').used = 0;
    cp(0, 2);
    ply(0, 'S', 'Combat Doctrine: Assault', 'cd');
  },
  b: () =>
    P('Roll-off: NPOs 5, Angels of Death 2. When the NPOs win, they always choose to have the initiative.') +
    DI([
      ['NPOs', 'n5'],
      ['Angels of Death', 'f2'],
    ]) +
    UL([
      'Ready: the players gain 2CP because they do not have the initiative (4CP). The Ammo Cache can be used again.',
      '<b>Combat Doctrine: Assault (0CP)</b>: Balanced in melee. Free thanks to the Sergeant\'s Doctrine Warfare. The Heavy Brawler is close: melee is coming.',
      'NPOs pass.',
    ]),
  f: { all: 1, d: 36 },
});
st({
  ph: PH(2, FP),
  who: NPO,
  h: 'Trooper Brawler charges the Grenadier',
  fn: () => {
    act('tb', 'E');
    mv('tb', [[15.0, 21.0]], { max: 6, charge: 1, a: 'Charge' });
    dmg('grn', 6);
    dmg('tb', 9);
    ex('tb');
    note('op:grn', '8/14 after the fight against the Trooper Brawler.');
  },
  b: () =>
    P(
      `Activation priority 1: the ${NP('tb')} can fight this activation. Brawler: <b>Charge</b> the closest enemy, the Grenadier, 3.96" (counted 4"), then <b>Fight</b>. Because it charges, it has an <b>Engage</b> order.`,
    ) +
    DI(
      [
        ['Trooper Brawler · blades: 4 dice, hits on 4+, damage 3 (critical 4). Ceaseless: it re-rolls the 1 and gets a 5', 'n4 n4 f3 r1>n5'],
        ['Grenadier · chainsword: 5 dice, hits on 3+, damage 4 (critical 5). Balanced (Assault doctrine): he re-rolls the 1 and gets a 3', 'c6 n5 n3 f2 r1>n3'],
      ],
    ) +
    R('How a fight works:', 'both roll at the same time. Then they take turns, the attacker first, and each turn uses up one success: to <b>strike</b> (inflict its damage) or to <b>block</b> (cancel one enemy success; a normal one cannot cancel a critical one).') +
    FI(
      ['tb', 7],
      ['grn', 14],
      [
        ['tb', 'n', 3],
        ['grn', 'c', 5],
        ['tb', 'n', 3],
        ['grn', 'n', 4, 'The fight ends at once. Successes that are left over are lost.'],
      ],
    ),
  f: () => fo('grn', 16, { yaw: 0.2, p: 0.8 }),
});
st({
  ph: PH(2, FP),
  who: 0,
  h: 'Warrior steps up to the rubble',
  fn: () => {
    act('war', 'C');
    mv('war', [[17.6, 12.9]], { max: 6 });
    ex('war');
    note('op:war', 'Right next to the heavy rubble H, in cover from the Heavy Brawler behind it.');
  },
  b: () =>
    P(
      `The ${N('war')} moves 3.95" (counted 4") up to the heavy rubble ${LK('tr:H', 'H')} to block the gap north of the light rubble, so that the Heavy Brawler cannot slip past to the Sniper and Heavy Gunner. He stays on <b>Conceal</b>: behind the rubble he is in cover, and he can still fight back if charged.`,
    ),
  f: () => fo('war', 18, { yaw: 0.3, p: 0.85 }),
});
st({
  ph: PH(2, FP),
  who: NPO,
  h: 'Heavy Brawler: Charge and two Fight actions',
  fn: () => {
    act('hb', 'E');
    mv('hb', [[18.15, 11.2]], { max: 6, charge: 1, climb: 1.8, over: 1, a: 'Charge' });
    dmg('war', 9);
    dmg('hb', 4);
    dmg('war', 5);
    ex('hb');
    note('op:war', 'Incapacitated in the second fight against the Heavy Brawler.');
    note('op:hb', '10/14 after the fights.');
  },
  b: () =>
    P(
      `The ${NP('hb')} can charge the Warrior straight over the heavy rubble H: it climbs onto it (1.8" high, but every climb counts at least 2"), crosses and drops down on the other side (the first 2" of a drop in an action cost nothing): 2.7" across, counted 3" + 2" = 5". <b>Engage</b>. As a Heavy Brawler it may <b>fight twice</b> in one activation.`,
    ) +
    DI(
      [
        ['<b>First fight.</b> Heavy Brawler: 5 dice, hits on 3+, damage 4 (critical 5). Ceaseless: it re-rolls both 1s and gets a 5 and a 2', 'c6 n4 f2 r1>n5 r1>f2'],
        ['Warrior · chainsword: 5 dice, hits on 3+, damage 4 (critical 5). Balanced: he re-rolls the 1 and gets a 2', 'n5 n3 f2 f2 r1>f2'],
      ],
    ) +
    FI(
      ['hb', 14],
      ['war', 10],
      [
        ['hb', 'c', 5],
        ['war', 'n', 4],
        ['hb', 'n', 4],
        ['war', 'bn', 0, 'With 1 wound left, the Warrior stops the last strike instead of striking himself.'],
      ],
    ) +
    DI(
      [
        ['<b>Second fight.</b> Heavy Brawler, same weapon. Ceaseless: it re-rolls both 2s and gets a 4 and a 1', 'c6 n3 r2>n4 r2>f1 f1'],
        ['Warrior, now injured: he hits on 4+. Balanced: he re-rolls one 1 and gets a 2', 'n4 f3 f1 f1 r1>f2'],
      ],
    ) +
    FI(['hb', 10], ['war', 1], [['hb', 'c', 5, 'The attacker starts, so the Warrior never gets to use his success.']]) +
    R('Injured:', 'below half its wounds an operative has −2" Move and its weapons hit 1 worse.'),
  f: () => fo('hb', 16, { yaw: 0.4, p: 0.8 }),
});
st({
  ph: PH(2, FP),
  who: 0,
  h: 'Sergeant: Charge with Shock Assault',
  fn: () => {
    act('sgt2', 'E');
    mv('sgt2', [[12.6, 12.9], [16.9, 12.9]], { max: 6, charge: 1, a: 'Charge' });
    cp(0, -1);
    ply(0, 'F', 'Shock Assault', 'sha');
    dmg('hb', 6);
    dmg('sgt2', 5);
    dmg('hb', 4);
    ex('sgt2');
    note('op:sgt2', '10/15 after the fight against the Heavy Brawler.');
  },
  b: () =>
    P(
      `The ${N('sgt2')} avenges the Warrior: <b>Engage</b>, <b>Charge</b> along the south wall of stronghold A, 0.85" + 4.3" = counted 6". Then <b>Fight</b>. Before resolving, the players play <b>Shock Assault</b> (1CP, 3CP left).`,
    ) +
    DI(
      [
        ['Sergeant · chainsword: 4 dice, hits on 3+, damage 4 (critical 5). Balanced (Assault doctrine): he re-rolls the 1 and gets a 4', 'c6 n5 f2 r1>n4'],
        ['Heavy Brawler: 5 dice, hits on 3+, damage 4 (critical 5). Ceaseless: it re-rolls both 2s and gets a 5 and a 1', 'c6 n4 n3 r2>n5 r2>f1'],
      ],
    ) +
    FI(
      ['sgt2', 15],
      ['hb', 10],
      [
        ['sgt2', 'c', 6, '5 critical damage and 1 extra from Shock Assault. <b>Shock</b>: the Heavy Brawler also loses one normal success.'],
        ['hb', 'c', 5],
        ['sgt2', 'n', 4],
      ],
    ) +
    R('Dueller:', 'his normal successes could also block the Brawler\'s critical successes. Here striking first was better: the Brawler was nearly finished.'),
  f: () => fo('sgt2', 16, { yaw: 0.3, p: 0.8 }),
});
st({
  ph: PH(2, FP),
  who: NPO,
  h: 'The last NPO moves out',
  fn: () => {
    act('wm2', 'E');
    mv('wm2', [[24.7, 10.9]], { max: 6 });
    shot('wm2', 'sgt2', 'Firearm', { nochk: 1 });
    dmg('sgt2', 3);
    ex('wm2');
    note('op:sgt2', '7/15: not yet injured (that needs fewer than 7.5).');
  },
  b: () =>
    P(
      `The ${NP('wm2')}: no target from where it stands, so <b>Reposition</b> 3.8" (4") north along ruin E to a covered spot with a valid target, then <b>Shoot</b> (<b>Engage</b>). All marines in view are obscured by the rubble H; none is in cover; there are no markers; so it shoots the closest: the Sergeant.`,
    ) +
    DI(
      [
        ['Attack: 6, 5, 5, 2. Obscured: 2 normal successes', 'c6 n5 n5 f2'],
        ['Defence (Save 3+): 4, 1, 2', 'n4 f1 f2', 1],
      ],
      'One hit blocked, one gets through: 3 damage, the Sergeant has 7/15 left.',
    ),
  f: () => fo([21, 11.5], 22, { yaw: 0.5, p: 0.85 }),
});
st({
  ph: PH(2, FP),
  who: 0,
  h: 'Heavy Gunner ends the battle',
  fn: () => {
    act('hvy', 'E');
    shot('hvy', 'wm2', 'Heavy bolter');
    dmg('wm2', 8);
    ex('hvy');
    note('op:wm2', 'The last NPO: incapacitated.');
  },
  b: () =>
    P(
      `The Warrior Marksman now has an Engage order and stands in the open. The ${N('hvy')} shoots with the focused heavy bolter. The doctrine this Turning Point is Assault, so no Balanced.`,
    ) +
    DI(
      [
        ['Attack: 6, 6, 5, 4, 2. Obscured (rubble H): 3 normal successes', 'c6 c6 n5 n4 f2'],
        ['Defence (Save 4+): 5, 3, 2', 'n5 f3 f2', 1],
      ],
      'Two hits of 4 get through: 8 damage. The last NPO is incapacitated.',
    ),
  f: () => fo([13, 11.5], 30, { yaw: 0, p: 0.8 }),
});
chap('End of the battle');
st({
  ph: 'End of the battle',
  h: 'Victory: the breach is open',
  b: () =>
    P(
      'All NPOs are incapacitated, so the battle ends at once, in the middle of TP 2, and the players win. The Angels of Death lost the Warrior; the Sergeant and the Grenadier are wounded.',
    ) +
    R(
      'Shown in this example:',
      'NPO behaviours (Brawler, Marksman), activation priority and the threat principle, NPO initiative, Conceal and valid targets, cover, obscured, Saturate (Siege Specialist), Vantage, Astartes double Shoot and the heavy bolter surcharge, Ammo Resupply, a dice that is never re-rolled twice, Charge, Fight with strike and block, Ceaseless, Balanced, Shock Assault, two Fight actions per activation, injured.',
    ) +
    P('The other examples in the list at the top show a player vs player game and a Nemesis Joint Ops mission.'),
  f: { all: 1, d: 38 },
});

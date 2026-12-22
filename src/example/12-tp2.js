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
    P('Initiative roll: Plague Marines 5, Angels of Death 3. The Plague Marines take the initiative.') +
    DI([
      ['Plague Marines', 'n5'],
      ['Angels of Death', 'n3'],
    ]) +
    UL([
      'Ready: from TP2 the player with the initiative gains 1CP and the other one 2CP. Plague Marines 3CP, Angels of Death 4CP.',
      'The Cloud of Flies is removed in this Ready step.',
      '<b>Plague Marines: Contagion (1CP).</b> Until the end of the TP, enemies that have a Poison token and are within 3" of a Plague Marine, or within 3" of the Icon Bearer, get −2" Move and hit 1 worse. (In enemy territory the Icon Bearer would make it free; he is not there yet.)',
      '<b>Angels of Death: Combat Doctrine, Tactical (0CP).</b> The Sergeant\'s ability Doctrine Warfare makes it free once per battle. Weapons gain Balanced when shooting at targets within 6".',
      'Both pass. CP: Angels of Death 4, Plague Marines 2.',
    ]),
  f: { all: 1, d: 36 },
});
st({
  ph: PH(2, FP),
  who: PM,
  h: 'Icon Bearer: Dash to the broken wall',
  fn: () => {
    act('icn', 'E');
    mv('icn', [[17.8, 15.7]], { max: 3 });
  },
  b: () =>
    P(
      `The ${N('icn')} activates first and will use all three action points. 1st action, <b>Dash</b> (1AP, up to 3"): 2.9", counted as 3", past the rubble to the broken east wall of stronghold A. The only door of the stronghold is on the far side, in the west, so he will climb over the wall. A Dash may not climb, so he uses it for the approach and keeps his Reposition for the wall.`,
    ),
  f: () => fo('icn', 16, { yaw: 0.2, p: 0.95 }),
});
st({
  ph: PH(2, FP),
  who: PM,
  h: 'Icon Bearer: over the wall',
  fn: () => {
    mv('icn', [[15.6, 15.5]], { max: 5, climb: 2, nochk: 1 });
    note(
      'tr:A',
      'The Icon Bearer stands wholly within the stronghold. If he is attacked from outside, Garrisoned Stronghold lets him resolve first when he strikes back.',
    );
  },
  b: () =>
    P(
      '2nd action, <b>Reposition</b> (1AP): over the broken wall into the stronghold. The wall is at most 2" high here, so the climb counts 2". Across it is 2.2", counted as 3": 3" + 2" = 5", his full Move. Dropping down on the other side is free, because the first 2" of dropping do not count.',
    ) + R('Order of actions:', 'Reposition and Dash are separate actions. Both may be used in one activation, in any order.'),
  f: () => fo('icn', 14, { yaw: 0.2, p: 0.95 }),
});
st({
  ph: PH(2, FP),
  who: PM,
  h: 'Icon Bearer: Secure',
  fn: () => {
    ex('icn');
    sec('k', PM);
    note('mk:k', 'Secured by the Plague Marines. It stays theirs until the Angels of Death secure it themselves.');
  },
  b: () =>
    P(
      `3rd action, <b>Secure</b> (1AP): he controls the ${LK('mk:k', 'centre marker')} and no enemy is within his control range, so it is now secured by the Plague Marines. His activation is over.`,
    ) +
    R(
      'Control:',
      'a marker is controlled by the side with the higher total APL within 1" of it. The Icon Bearer counts as APL 4 for this, which helps in a crowded fight over a marker.',
    ),
  f: () => fo('icn', 14, { yaw: 0.2, p: 0.95 }),
});
st({
  ph: PH(2, FP),
  who: AOD,
  h: 'Warrior: into the mines',
  fn: () => {
    act('war', 'E');
    mv('war', [[16.2, 13.2]], { max: 8, charge: 1 });
    ring(15.75, 11.3, 1.45, null, '#ff6a5a', 0.55);
    eqDel('mine');
    dmg('war', 5);
    ex('war');
    note('op:war', 'Hit by the mines on his way: 5 damage (D3+3 with a roll of 2). 9/14 left.');
  },
  b: () =>
    P(
      `The ${N('war')} wants the Icon Bearer. He makes a <b>Charge</b> (Move + 2" = 8") of 5.6", counted as 6", along the corridor to the low south wall of stronghold A. The Icon Bearer is visible over the wall and within 1", so the Warrior ends within control range, as a Charge must.`,
    ) +
    P(
      'On the way he comes within 1" of the Plague Marines\' <b>Mines</b> at the end of the light rubble. They go off: D3+3 damage, the D3 shows 2, so <b>5 damage</b> (14 → 9). Then the mines are removed. He finishes his move.',
    ) +
    DI([['Mines: D3', 'n2']]),
  f: () => fo('war', 16, { yaw: -0.4, p: 0.85 }),
});
st({
  ph: PH(2, FP),
  who: AOD,
  h: 'Fight over the wall',
  fn: () => {
    tok('war', 'poison');
    dmg('war', 3);
    dmg('icn', 4);
    dmg('icn', 5);
    cp(1, -1);
    ply(1, 'F', 'Poisonous Demise', 'pdem');
    dmg('war', 1);
    ex('war');
    note('op:war', '5/14 left and poisoned. From now on he takes 1 damage whenever he is activated.');
  },
  b: () =>
    P(
      `The Warrior stands outside the low wall, the Icon Bearer inside, visible and within 1": both are in control range, so the Warrior can <b>Fight</b> (1AP) over the wall. Through a door it would work from up to 2" away: that is the Volkus action <b>Door Fight</b>.`,
    ) +
    DI(
      [
        [
          'Warrior, chainsword (Atk 5, Hit 3+, Dmg 4/5). Aggressive gives Rending: with a crit, one normal hit becomes a crit too',
          'c6 c5 n4 f2 f1',
        ],
        [
          'Icon Bearer strikes back, plague knife (Atk 5, Hit 3+, Dmg 3/4, Severe, Poison). The Angels of Death use <b>Tilting Shields</b>: in this fight the enemy may only keep unmodified 6s as crits, so Severe does nothing',
          'n5 n3 n3 f2 f1',
        ],
      ],
      'Warrior: 2 crits + 1 normal. Icon Bearer: 3 normal. Normally the attacker starts, but <b>Garrisoned Stronghold</b>: the Icon Bearer is wholly inside the stronghold and the Warrior outside, so the Icon Bearer resolves first.',
    ) +
    UL([
      'Icon Bearer strikes (3): Warrior 9 → 6, and he gains a <b>Poison</b> token.',
      'Warrior strikes with a crit (5). Disgustingly Resilient 4: −1. Icon Bearer 7 → 3.',
      "Icon Bearer blocks the Warrior's normal hit with a normal success. A normal success cannot block a crit.",
      'Warrior strikes with his second crit (5). Disgustingly Resilient 2: no effect. The Icon Bearer is <b>incapacitated</b>.',
    ]) +
    R(
      'Poisonous Demise (1CP):',
      'as the Icon Bearer falls, the Plague Marines use this Firefight Ploy: each enemy within 3" gains Poison, or suffers 1 damage if it already has it. The Warrior is already poisoned: 6 → 5.',
    ) +
    P('The centre marker stays secured by the Plague Marines: secured markers only change hands with a new Secure action.'),
  f: () => ({ x: 16, y: 14.2, z: 0, d: 14, yaw: -0.6, p: 0.8 }),
});
st({
  ph: PH(2, FP),
  who: PM,
  h: 'Plaguecaster climbs the ladder',
  fn: () => {
    act('mpc', 'E');
    mv('mpc', [[22.8, 14.1, 3.55]], { max: 5, ladder: 1, nochk: 1 });
    note('op:mpc', 'On the upper floor of ruin C: Vantage, 3.55" high.');
    note('eq:lad2', 'Used just now: the whole 3.55" climb counted as 1".');
  },
  b: () =>
    P(
      `The ${N('mpc')} (Malignant Plaguecaster) makes a <b>Reposition</b> to the ${LK('eq:lad2', 'ladder')} and climbs onto the upper floor of ruin C. Move used: 2.3" across, rounded up to 3", plus the climb. With the ladder the whole 3.55" climb counts as 1": 3" + 1" = 4", within his Move of 5". Without the ladder it would be 3" + 4" = 7", too far.`,
    ) +
    R(
      'Climb, drop, jump:',
      'climbing needs terrain within 1" horizontally and 3" vertically, and its height is added to the move (at least 2"; with a ladder the whole climb counts 1" in this example). Dropping down costs nothing for the first 2" in an action. Jumping is only allowed from Vantage terrain more than 2" high, up to 4" across in one straight line. Dash may drop and jump, but never climb.',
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
    note('op:war', '2/14 left and poisoned.');
  },
  b: () =>
    P(
      `From up there he uses <b>Poisonous Miasma</b> (1AP, Psychic) on the ${N('war')}, who is visible within 7". The Warrior already has a Poison token, so instead of a second token he suffers <b>3 damage</b>: 5 → 2.`,
    ),
  f: () => ({ x: 19, y: 13.5, z: 0, d: 16, yaw: 0.5, p: 0.8 }),
});
st({
  ph: PH(2, FP),
  who: AOD,
  h: 'Sniper on the Plaguecaster',
  fn: () => {
    act('snp', 'C');
    shot('snp', 'mpc', 'Executioner');
    dmg('mpc', 6);
    ex('snp');
    note('op:mpc', '8/14 left after the sniper shot.');
  },
  b: () =>
    P(
      `The ${N('snp')} answers. The Plaguecaster stands about as high as he does, so this time there is no Vantage bonus; only Sharpshooter gives Accurate 1. Cover would not help either: Saturate ignores cover saves.`,
    ) +
    DI(
      [
        ['Attack: 1 automatic, rolls 6, 4, 2. No Balanced: the Tactical doctrine only works within 6"', 'a c6 n4 f2'],
        ['Defence (no cover save because of Saturate)', 'n4 f2 f1', 1],
      ],
      '1 crit + 2 normal against 1 normal save: one normal hit is blocked. Crit 4 (Disgustingly Resilient 5: → 3) + normal 3 (roll 2: stays 3). <b>6 damage</b>: 14 → 8.',
    ),
  f: () => ({ x: 14, y: 9.5, z: 0, d: 30, yaw: -0.5, p: 0.75 }),
});

st({
  ph: PH(2, FP),
  who: PM,
  h: 'Heavy Gunner: Dash',
  fn: () => {
    act('hg', 'E');
    mv('hg', [[20.7, 10.8]], { max: 3 });
  },
  b: () =>
    P(
      `The ${N('hg')} wants to finish the Warrior, but the tall rubble ${LK('tr:H', 'H')} blocks his view completely. 1st action, <b>Dash</b> (1AP): 0.9", counted as 1", to the south end of the rubble. From there he can see past it.`,
    ),
  f: () => fo('hg', 16, { yaw: -0.2 }),
});
st({
  ph: PH(2, FP),
  who: PM,
  h: 'Heavy Gunner finishes the Warrior',
  fn: () => {
    shot('hg', 'war', 'Plague spewer');
    dmg('war', 9);
    ex('hg');
  },
  b: () =>
    P(
      `The plague spewer only reaches 7", but the Warrior is well inside that. The heavy rubble H does not obscure the target, because it is within 1" of the shooter.`,
    ) +
    P('2nd action, <b>Shoot</b> with the plague spewer (Atk 5, Hit 2+, Dmg 3/3, Saturate, Severe, Torrent 2", Poison).') +
    R('Torrent 2":', 'after the first target he could also shoot every other valid target within 2" of it. There is nobody else here.') +
    DI(
      [
        ['Attack', 'c6 n4 n3 n2 f1'],
        ['Defence: Warrior, Save 3+', 'f2 f1 f1', 1],
      ],
      'No saves. The Warrior with 2 wounds is <b>incapacitated</b>. First kill for the Plague Marines.',
    ),
  f: () => fo('hg', 16, { yaw: -0.2 }),
});
st({
  ph: PH(2, FP),
  who: AOD,
  h: 'Heavy bolter: first shot',
  fn: () => {
    act('hvy', 'E');
    shot('hvy', 'hg', 'Heavy bolter');
    dmg('hg', 5);
  },
  b: () =>
    P(
      `The ${N('hvy')} stays put again (Sharpshooter) and uses <b>Astartes</b>: two Shoot actions in one activation. A second heavy bolter shot costs 1 AP more, so 1AP + 2AP = his whole APL of 3. The Heavy Gunner has the heavy rubble ${LK('tr:H', 'H')} right in front of him: cover, but not obscured, because it is within 1" of him.`,
    ) +
    DI(
      [
        ['1st shot (1AP): 1 automatic + 6, 4, 2, 1', 'a c6 n4 f2 f1'],
        ['Defence: cover save + 1 die (Piercing Crits 1)', 'cv n3', 1],
      ],
      'Two normal saves block both normal hits; the crit hits for 5 (Disgustingly Resilient 2: no effect). 8 → 3.',
    ),
  f: () => ({ x: 10, y: 12, z: 0, d: 30, yaw: -0.1, p: 0.6 }),
});
st({
  ph: PH(2, FP),
  who: AOD,
  h: 'Heavy bolter: second shot',
  fn: () => {
    shot('hvy', 'hg', 'Heavy bolter');
    dmg('hg', 9);
    ex('hvy');
    note('tr:H', 'Heavy rubble within 1" of the Heavy Gunner: cover (one cover save), but not obscured.');
  },
  b: () =>
    P('2nd shot (2AP) at the same target.') +
    DI(
      [
        ['2nd shot: 1 automatic + 5, 4, 1. Severe: no crit, so one normal hit becomes a crit', 'a n5 n4 f1'],
        ['Defence: cover save + 1 die (the Severe crit also triggers Piercing Crits)', 'cv f2', 1],
      ],
      'The cover save blocks a normal hit, the crit (5) and a normal hit (4) get through. The Heavy Gunner is <b>incapacitated</b>.',
    ),
  f: () => ({ x: 10, y: 12, z: 0, d: 30, yaw: -0.1, p: 0.6 }),
});
st({
  ph: PH(2, FP),
  who: PM,
  h: 'Fighter comes south',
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
  b: () => P(`The rest of TP2 is about positions. The ${N('ftr')} comes down from the north towards stronghold A (Reposition).`),
  f: () => fo('ftr', 18, { yaw: 0.3 }),
});
st({
  ph: PH(2, FP),
  who: AOD,
  h: 'Sergeant behind the barricade',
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
    note('op:sgt', 'Connected to the Portable Barricade: against shots from the east he is in cover and gets +1 on his save (2+).');
  },
  b: () =>
    P(
      `The ${N('sgt')} makes a <b>Reposition</b> across the ${LK('mk:g', 'grey marker')} to the ${LK('eq:pbar', 'Portable Barricade')}. Operatives may move over and stand on objective markers.`,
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
    note('mk:g', 'Secured by the Angels of Death in TP2.');
  },
  b: () =>
    P(
      `The marker is within his control range (1"), so he controls it. <b>Secure</b> (1AP): the ${LK('mk:g', 'grey marker')} is now secured by the Angels of Death.`,
    ),
  f: () => fo('sgt', 14, { yaw: -0.3, p: 0.9 }),
});
st({
  ph: PH(2, FP),
  who: PM,
  h: 'Bombardier on the orange marker',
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
  b: () => P(`The ${N('bom')} makes a <b>Reposition</b> to the ${LK('mk:or', 'orange marker')}.`),
  f: () => fo('bom', 16, { yaw: 0.3 }),
});
st({
  ph: PH(2, FP),
  who: PM,
  h: 'Bombardier: Secure',
  fn: () => {
    sec('or', PM);
    ex('bom');
    note('mk:or', 'Secured by the Plague Marines in TP2.');
  },
  b: () => P(`<b>Secure</b> (1AP) on the ${LK('mk:or', 'orange marker')}: the Plague Marines now have two secured markers.`),
  f: () => fo('bom', 16, { yaw: 0.3 }),
});
st({
  ph: PH(2, FP),
  who: AOD,
  h: 'Gunner moves up',
  fn: () => {
    act('gun', 'E');
    mv('gun', [[12.9, 13.0]], { max: 6 });
    ex('gun');
  },
  b: () => P(`The ${N('gun')} moves up the corridor (Reposition).`),
  f: () => fo('gun', 18, { yaw: -0.2 }),
});
st({
  ph: PH(2, FP),
  who: PM,
  h: 'Champion waits north of ruin C',
  fn: () => {
    act('cha', 'E');
    mv('cha', [[20.6, 20.8]], { max: 5 });
    ex('cha');
  },
  b: () =>
    P(
      `The ${N('cha')} moves only 1.1" (counted as 2") and waits north of ruin C. Any closer and he would block the Angels of Death path into his territory, but he could not reach the centre this turn anyway.`,
    ),
  f: () => fo('cha', 18, { yaw: 0.3 }),
});
st({
  ph: PH(2, FP),
  who: AOD,
  h: 'Grenadier to the corner of stronghold A',
  fn: () => {
    act('grn', 'E');
    mv('grn', [[16.4, 20.9]], { max: 6 });
    ex('grn');
  },
  b: () =>
    P(`The ${N('grn')} follows the northern lane to the corner of stronghold A (Reposition). All operatives are expended: TP2 ends.`),
  f: () => fo('grn', 18, { yaw: 0.1 }),
});
st({
  ph: PH(2, 'End of TP'),
  h: 'Scoring TP2',
  fn: () => {
    vp(0, 1);
    vp(1, 2);
    vp(0, 2);
    vp(1, 1);
  },
  b: () =>
    UL([
      '<b>Secure:</b> Angels of Death have secured 1 marker → 1VP. Plague Marines have 2 (centre and orange) → 1VP + 1VP for more = 2VP.',
      '<b>Kill Op:</b> with 6 enemy operatives, the kill grade goes up at 1, 2, 4, 5 and 6 kills. Angels of Death: 2 kills → grade 2 → 2VP. Plague Marines: 1 kill → grade 1 → 1VP.',
      '<b>Tac Ops:</b> no banner yet, nothing cleared yet.',
    ]) + P('Score: <b>3 : 3</b>.'),
  f: { all: 1, d: 36, p: 1.15, yaw: 0 },
});

/* example/11-tp1: Steps: Turning Point 1 */
/* ---- TP1 ---- */
chap('TP 1');
st({
  ph: PH(1, SP),
  h: 'Initiative and Ready',
  fn: () => {
    S.ini = AOD;
    cp(0, 1);
    cp(1, 1);
  },
  b: () =>
    P(
      'In Approved Ops 2025 the initiative is rolled in every TP, including the first: Angels of Death 6, Plague Marines 3. The Angels of Death take the initiative and will activate first.',
    ) +
    DI([
      ['Angels of Death', 'c6'],
      ['Plague Marines', 'n3'],
    ]) +
    P('Ready step: each player gains 1CP (now 3CP each). All operatives are ready.') +
    R(
      'Initiative cards:',
      'the Plague Marines are losing the roll-off and could play their Re-roll card. They keep it. The <b>loser of the roll-off</b> gains the card with the number of the Turning Point: the Plague Marines get the ±1 card, which can change a later roll by 1.',
    ),
  f: { all: 1, d: 36 },
});
st({
  ph: PH(1, SP),
  h: 'Gambits',
  fn: () => {
    cp(1, -1);
    ply(0, 'S', 'Combat Doctrine: Devastator');
    ply(1, 'S', 'Cloud of Flies');
    eqAdd({ id: 'flies', t: 'flies', x: 21.4, y: 11.0 });
    ring(21.4, 11.0, around(1), '1"', '#a6c25b');
    note(
      'eq:flies',
      'Placed right where the Heavy Gunner wants to stand. A Plague Marine wholly within 1" is obscured against shots from more than 3" away.',
    );
  },
  b: () =>
    P('Starting with the initiative, the players alternate using a <b>Strategic Gambit</b> or passing. Strategy Ploys are the most common ones:') +
    UL([
      '<b>Primary Op:</b> in TP 1 each player selects one of the three ops in secret. The Angels of Death choose the Crit Op, the Plague Marines the Kill Op. At the end it scores half its VP again.',
      '<b>Angels of Death: Combat Doctrine, Devastator (0CP).</b> The Sergeant\'s ability Doctrine Warfare makes it free once per battle. Until the end of the TP, their weapons gain <b>Balanced</b> (re-roll one attack dice) when shooting at targets more than 6" away.',
      `<b>Plague Marines: Cloud of Flies (1CP).</b> They place the ${LK('eq:flies', 'Cloud of Flies marker')}. A Plague Marine wholly within 1" of it is obscured against shooters more than 3" away.`,
      'Both pass in turn, so the Gambit step ends. CP: Angels of Death 3, Plague Marines 2.',
    ]),
  f: { x: 20, y: 11, d: 24, yaw: -0.4, p: 0.9 },
});
st({
  ph: PH(1, FP),
  who: AOD,
  h: 'Warrior advances',
  fn: () => {
    act('war', 'E');
    mv('war', [[10.6, 12.6]], { max: 6 });
    ex('war');
  },
  b: () =>
    P(
      `Activations alternate, one operative at a time. The ${N('war')} (Assault Intercessor Warrior) goes first: he changes his order to <b>Engage</b> and makes a <b>Reposition</b> (1AP) of up to his Move of 6", into the corridor between the two strongholds.`,
    ) +
    R(
      'Engage / Conceal:',
      'with Engage an operative may shoot, charge and counteract. With Conceal it cannot be shot while it is in cover, but it may not shoot or charge itself.',
    ) +
    R(
      'Measuring moves:',
      'each straight part of a move is rounded up to the next full inch: 5.9" counts as 6". The number on each arrow is the distance that counts.',
    ) +
    P('He has APL 3, so 2AP are left, but there is nothing in reach yet. After his activation he is <b>expended</b> (dimmed tag).'),
  f: () => fo('war', 22),
});

st({
  ph: PH(1, FP),
  who: PM,
  h: 'Heavy Gunner into the Cloud of Flies',
  fn: () => {
    act('hg', 'E');
    mv('hg', [[21.2, 11.6]], { max: 5 });
    ex('hg');
    ring(21.4, 11.0, around(1), '1"', '#a6c25b');
    note(
      'op:hg',
      'Wholly within 1" of the Cloud of Flies: obscured against shooters more than 3" away. Heavy rubble H next to him gives cover against shots from the west.',
    );
  },
  b: () =>
    P(
      `The ${N('hg')} (Heavy Gunner) moves through the gap between ruins C and E (Engage, Reposition 5") and stops wholly within 1" of the ${LK('eq:flies', 'Cloud of Flies')}.`,
    ) + P('His plague spewer only reaches 7", so he cannot shoot yet. Standing in the cloud, any shot from far away will be obscured.'),
  f: () => fo('hg', 20, { yaw: 0.4 }),
});
st({
  ph: PH(1, FP),
  who: AOD,
  h: 'Sniper: Optics',
  fn: () => {
    act('snp', 'C');
    note(
      'op:snp',
      'Upper floor of stronghold B, 3.1" above the floor: Vantage. Conceal order, but his rifle is Silent, so he can still shoot.',
    );
  },
  b: () =>
    P(
      `The ${N('snp')} activates and keeps his <b>Conceal</b> order: his rifle is <b>Silent</b>, so he may shoot anyway and stays hard to hit in return.`,
    ) +
    P(
      `1st action, <b>Optics (1AP)</b>: until his next activation, his targets are not obscured. That cancels the ${LK('eq:flies', 'Cloud of Flies')} around the Heavy Gunner.`,
    ) +
    R(
      'Obscured:',
      'a target is obscured if Heavy terrain (or an effect like the Cloud of Flies) hides it from far away. The shooter then loses one success and crits count as normal hits.',
    ),
  f: () => fo('snp', 18, { yaw: -0.5, p: 0.8 }),
});
st({
  ph: PH(1, FP),
  who: AOD,
  h: 'Sniper shoots the Heavy Gunner',
  fn: () => {
    shot('snp', 'hg', 'Executioner');
    dmg('hg', 6);
    ex('snp');
    note('op:hg', 'Took 6 damage from the sniper: 8/14 left. Not injured yet (that needs fewer than 7).');
  },
  b: () =>
    P('2nd action, <b>Shoot</b> with the executioner round at the Heavy Gunner (Atk 4, Hit 2+, Dmg 3/4). He does not use his 3rd AP.') +
    R(
      'Accurate 2:',
      'Vantage (he is at least 2" higher than the target) gives Accurate 1, and Sharpshooter (bolt weapon, he has not moved) another Accurate 1. Two dice count as normal successes without rolling; he rolls the other two.',
    ) +
    AD(
      [
        ['Attack: 2 automatic, rolls 6 and 1. Devastator doctrine (target more than 6" away): Balanced, re-roll the 1 → 4', 'a:Vantage a:Accurate c6 r1>n4'],
        ['Defence (Heavy Gunner, Save 3+): no cover save, because the rifle has Saturate', 'n5 n3 f2', 1],
      ],
      '1 crit + 3 normal hits against 2 normal saves. The Plague Marine blocks two normal hits. Left: crit (4) + normal (3). <b>Disgustingly Resilient</b>: D6 for each hit with 3+ damage: 5 (crit −1 → 3) and 2 (no effect, 3). <b>6 damage</b>: 14 → 8.',
    ),
  f: () => ({ x: 13, y: 8.5, z: 0, d: 30, yaw: -0.55, p: 0.75 }),
});
st({
  ph: PH(1, FP),
  who: PM,
  h: 'Icon Bearer: Reposition',
  fn: () => {
    act('icn', 'E');
    mv(
      'icn',
      [
        [23.2, 11.7],
        [21.0, 13.5],
      ],
      { max: 5 },
    );
  },
  b: () =>
    P(`The ${N('icn')} (Icon Bearer) also comes through the gap between ruins C and E.`) +
    R(
      'Movement:',
      'a move can be split into straight parts, and each part is rounded up on its own. Here he goes around the corner of ruin C: 1.7" + 2.8" count as 2" + 3" = 5", his full Move.',
    ),
  f: () => fo('icn', 20, { yaw: 0.3 }),
});
st({
  ph: PH(1, FP),
  who: PM,
  h: 'Icon Bearer: Dash behind the rubble',
  fn: () => {
    mv('icn', [[20.6, 14.8]], { max: 3 });
    ex('icn');
    note('op:icn', 'In cover: heavy rubble H lies between him and anyone shooting from the west, within 1" of him.');
  },
  b: () =>
    P(
      `2nd action, <b>Dash</b> (1AP, up to 3"): 1.4", counted as 2". He now stands north of the heavy rubble ${LK('tr:H', 'H')}, in cover from the west and a step closer to stronghold A for the next turn.`,
    ),
  f: () => fo('icn', 20, { yaw: 0.3 }),
});
st({
  ph: PH(1, FP),
  who: AOD,
  h: 'Heavy bolter against cover',
  fn: () => {
    act('hvy', 'E');
    shot('hvy', 'icn', 'Heavy bolter', { seen: 1 });
    dmg('icn', 7);
    ex('hvy');
    note('op:icn', 'Took 7 damage: 7/14 left. Exactly half is not injured yet; injured means fewer than half.');
    note(
      'tr:H',
      'Heavy rubble between the Heavy Intercessor and the Icon Bearer, within 1" of the target: the Icon Bearer is in cover. The rubble does not obscure him, because it is within 1" of him.',
    );
    note('tr:A', 'Its south wall crosses part of the line from the Heavy Intercessor to the Icon Bearer, more than 1" from both: the Icon Bearer is obscured.');
  },
  b: () =>
    P(
      `The ${N('hvy')} (Heavy Intercessor Gunner) does not move: that keeps Sharpshooter active (Accurate 1 and Severe for his heavy bolter). He shoots the focused heavy bolter (Atk 5, Hit 3+, Dmg 4/5, Piercing Crits 1) at the Icon Bearer, 17" away.`,
    ) +
    R('Obscured:', 'the south wall of stronghold A hides part of the target and is more than 1" from both operatives. The attacker discards one success, and critical successes count as normal ones, so Piercing Crits 1 and Severe do nothing.') +
    AD(
      [
        ['Attack: 1 automatic, rolls 6, 5, 2, 1. Balanced (Devastator): the 1 → 3. Obscured: one success is discarded and the 6 counts as normal, 3 normal successes remain', 'a:Accurate c6>n:Obscured n5 f2 r1>n3>x:Obscured'],
        [
          'Defence: the target is in cover (rubble H), so one die is a cover save without rolling. He rolls the other two: 2 and 1',
          'cv:Cover_save f2 f1',
          1,
        ],
      ],
      '3 normal hits against 1 normal save. Two normal hits of 4 remain. Disgustingly Resilient: 4 (−1 → 3) and 1 (4). <b>7 damage</b>: 14 → 7.',
    ),
  f: () => ({ x: 12, y: 12.5, z: 0, d: 30, yaw: -0.05, p: 0.6 }),
});
st({
  ph: PH(1, FP),
  who: PM,
  h: 'Plaguecaster to the ladder',
  fn: () => {
    act('mpc', 'E');
    mv('mpc', [[22.9, 11.7]], { max: 5 });
    ex('mpc');
  },
  b: () =>
    P(
      `The ${N('mpc')} (Plaguecaster) changes to Engage and makes a <b>Reposition</b>. He waits at the foot of the ${LK('eq:lad2', 'ladder')} at ruin C, ready to climb next turn.`,
    ),
  f: () => fo('mpc', 18, { yaw: 0.4 }),
});
st({
  ph: PH(1, FP),
  who: AOD,
  h: 'Gunner into the corridor',
  fn: () => {
    act('gun', 'E');
    mv('gun', [[7.0, 13.2]], { max: 6 });
    ex('gun');
  },
  b: () => P(`The ${N('gun')} (Intercessor Gunner) follows the Warrior towards the corridor between the strongholds (Engage, Reposition).`),
  f: () => fo('gun', 20, { yaw: -0.3 }),
});
st({
  ph: PH(1, FP),
  who: PM,
  h: 'Fighter takes the northern lane',
  fn: () => {
    act('ftr', 'E');
    mv('ftr', [[20.1, 20.2]], { max: 5 });
    ex('ftr');
  },
  b: () => P(`The ${N('ftr')} (Fighter) moves west along the northern lane, above ruin C (Engage, Reposition).`),
  f: () => fo('ftr', 20, { yaw: 0.4 }),
});
st({
  ph: PH(1, FP),
  who: AOD,
  h: 'Grenadier to the north',
  fn: () => {
    act('grn', 'E');
    mv('grn', [[10.4, 20.9]], { max: 6 });
    ex('grn');
  },
  b: () =>
    P(
      `The ${N('grn')} (Grenadier) takes the northern lane on his side, above stronghold A. He wants to reach enemy territory for the banner later.`,
    ),
  f: () => fo('grn', 20, { yaw: -0.2 }),
});
st({
  ph: PH(1, FP),
  who: PM,
  h: 'Bombardier to his marker',
  fn: () => {
    act('bom', 'E');
    mv('bom', [[20.6, 4.0]], { max: 5 });
    ex('bom');
  },
  b: () => P(`The ${N('bom')} (Bombardier) goes south around ruin E towards his own ${LK('mk:or', 'orange marker')}.`),
  f: () => fo('bom', 20, { yaw: 0.3 }),
});
st({
  ph: PH(1, FP),
  who: AOD,
  h: 'Sergeant heads for the grey marker',
  fn: () => {
    act('sgt', 'E');
    mv('sgt', [[9.03, 11.77]], { max: 6 });
    ex('sgt');
  },
  b: () =>
    P(`The ${N('sgt')} (Sergeant) moves towards the ${LK('mk:g', 'grey marker')} (Engage, Reposition).`) +
    R('Why no Secure yet?', 'the Secure action is not allowed in TP1. Everybody gets into position for TP2.'),
  f: () => fo('sgt', 20, { yaw: -0.3 }),
});
st({
  ph: PH(1, FP),
  who: PM,
  h: 'Last activation of TP1',
  fn: () => {
    act('cha', 'E');
    mv('cha', [[21.7, 20.8]], { max: 5 });
    ex('cha');
  },
  b: () =>
    P(`The ${N('cha')} (Champion) follows the Fighter along the northern lane. All twelve operatives are now expended.`) +
    R(
      'End of TP1:',
      'Secure, Plant Banner and Sweep & Clear only score from TP2, and nobody is incapacitated yet, so nobody scores. Score: 0 : 0.',
    ),
  f: () => fo('cha', 22, { yaw: 0.5 }),
});

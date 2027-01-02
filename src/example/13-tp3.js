/* example/13-tp3: Steps: Turning Point 3 */
/* ---- TP3 ---- */
chap('TP 3');
st({
  ph: PH(3, SP),
  h: 'The initiative card',
  fn: () => {
    S.ini = PM;
    cp(1, 1);
    cp(0, 2);
    readyAll();
    cp(1, -1);
    ply(1, 'S', 'Lumbering Death');
    cp(0, -1);
    ply(0, 'S', 'Combat Doctrine: Assault');
  },
  b: () =>
    P(
      'Initiative roll: Angels of Death 5, Plague Marines 3. Now the Plague Marines play their <b>Re-roll</b> initiative card: they roll their die again and get a 6.',
    ) +
    DI([
      ['Angels of Death', 'n5'],
      ['Plague Marines', 'r3>c6'],
    ]) +
    R(
      'Why no answer?',
      'the Angels of Death could play their ±2 card: 5 becomes 7. They pass: without the initiative they gain 2CP instead of 1, and their Sniper can wait until all Plague Marines are expended. The Plague Marines take the initiative, the Angels of Death gain the ±3 card as the loser.',
    ) +
    UL([
      'Ready: Plague Marines +1CP (2), Angels of Death +2CP (7).',
      '<b>Plague Marines: Lumbering Death (1CP).</b> Their weapons gain <b>Ceaseless</b> (re-roll any dice showing one chosen result) when the operative has moved no more than 3" in its activation, and always when striking back.',
      '<b>Angels of Death: Combat Doctrine, Assault (1CP).</b> Balanced in melee. Doctrine Warfare of an Intercessor Sergeant only covers Devastator and Tactical. CP: Angels of Death 6, Plague Marines 1.',
    ]),
  f: { all: 1, d: 36 },
});
st({
  ph: PH(3, FP),
  who: PM,
  h: 'Fighter charges the Gunner',
  fn: () => {
    act('ftr', 'E');
    mv(
      'ftr',
      [
        [17.6, 13.2],
        [14.5, 13.0],
      ],
      { max: 7, charge: 1 },
    );
  },
  b: () =>
    P(
      `The ${N('ftr')} makes a <b>Charge</b> (1AP): Move + 2" = 7", ending within control range of the ${N('gun')} (Intercessor Gunner). He moved more than 3", so Lumbering Death will not help him.`,
    ) +
    R(
      'Charge:',
      'only with an Engage order and only if the operative is not already within control range of an enemy. The move must end within control range (1") of an enemy.',
    ),
  f: () => fo('ftr', 16, { yaw: -0.3, p: 0.85 }),
});
st({
  ph: PH(3, FP),
  who: PM,
  h: 'Fighter: Fight',
  fn: () => {
    tok('gun', 'poison');
    ft('ftr', 'gun');
    dmg('gun', 5);
    dmg('ftr', 3);
    dmg('gun', 4);
    dmg('ftr', 3);
    dmg('gun', 4);
    dmg('gun', 4);
    ex('ftr');
    note('op:ftr', '8/14 left after the fight.');
  },
  b: () =>
    P(
      '2nd action, <b>Fight</b> (1AP). Both roll their attack dice at the same time, then take turns resolving one dice each, starting with the attacker.',
    ) +
    AD(
      [
        ['Fighter · Flail of Corruption: 5 dice, hits on 3+, damage 4 (critical 5), Brutal, Severe, Shock, Poison', 'c6 n5 n3 n3 f2'],
        ['Gunner · fists: 4 dice, hits on 3+, damage 3 (critical 4). Balanced (Assault doctrine): he re-rolls the 1 and gets a 6', 'n5 n4 r1>c6 f1'],
      ],
    ) +
    FI(
      ['ftr', 14],
      ['gun', 14],
      [
        ['ftr', 'c', 5, 'The Gunner gains a <b>Poison</b> token. <b>Shock</b>: he also loses one of his normal successes.'],
        ['gun', 'c', 3, 'The critical damage is 4. Disgustingly Resilient: the Fighter rolls a 5 and suffers 1 less.'],
        ['ftr', 'n', 4],
        ['gun', 'n', 3, 'Disgustingly Resilient: the Fighter rolls a 2, no effect. The Gunner has no successes left.'],
        ['ftr', 'n', 4, 'The Gunner can no longer answer, so the Fighter goes on.'],
        ['ftr', 'n', 4],
      ],
    ) +
    R('Brutal:', 'the Gunner could only have blocked with his critical success. He used it to strike.'),
  f: () => fo('ftr', 14, { yaw: -0.3, p: 0.85 }),
});
st({
  ph: PH(3, FP),
  who: AOD,
  h: 'Grenadier: Reposition',
  fn: () => {
    act('grn', 'E');
    mv(
      'grn',
      [
        [18.05, 20.15],
        [17.78, 16.2],
      ],
      { max: 6 },
    );
  },
  b: () =>
    P(
      `The ${N('grn')} makes a <b>Reposition</b> of 2" + 4" (counted 2" + 4" = 6") along the east side of stronghold A, into Plague Marine territory. He stays more than 1" away from the Champion, as a Reposition must.`,
    ),
  f: () => fo('grn', 18, { yaw: 0.4, p: 0.85 }),
});
st({
  ph: PH(3, FP),
  who: AOD,
  h: 'Grenadier plants the banner',
  fn: () => {
    reveal(0);
    eqAdd({ id: 'banner', t: 'banner', x: 18.0, y: 14.5 });
    S.ov.push({
      k: 'zone',
      P: [
        [15, 5],
        [30, 5],
        [30, 17],
        [15, 17],
      ],
      fill: 'rgba(233,215,122,.07)',
      c: 'rgba(233,215,122,.5)',
      l: 'banner zone',
      lx: 22,
      ly: 5.6,
    });
    note('eq:banner', 'Planted in TP3 by the Grenadier: wholly in Plague Marine territory and more than 5" from the top and bottom edges.');
  },
  b: () =>
    P(
      `He reveals the Tac Op <b>Plant Banner</b> and performs it (1AP): he places the ${LK('eq:banner', 'banner')} within his control range, wholly in enemy territory and more than 5" from the neutral edges (the yellow zone).`,
    ),
  f: () => fo('grn', 16, { yaw: 0.4, p: 0.85 }),
});
st({
  ph: PH(3, FP),
  who: AOD,
  h: 'Grenadier: krak grenade',
  fn: () => {
    shot('grn', 'mpc', 'Krak grenade', { nochk: 1 });
    dmg('mpc', 8);
    ex('grn');
  },
  b: () =>
    P(
      '3rd action, <b>Shoot</b>: a krak grenade (Range 6", Piercing 1, Saturate) at the Plaguecaster up on ruin C. As a Grenadier he does not use up the team\'s grenades and hits on 3+ instead of 4+.',
    ) +
    AD(
      [
        [
          'Attack: 6, 4, 2, 1. <b>Purity Seals</b> (once per TP, with two or more fails): discard one fail and keep another as a normal success',
          'c6 n4 f2>n:Purity_Seals f1>x:Purity_Seals',
        ],
        ['Defence: Piercing 1, so only 2 dice', 'n3 f2', 1],
      ],
      '1 crit + 2 normal against 1 normal save. Crit (5, Disgustingly Resilient 3: no effect) and normal (4, roll 6: → 3) = 8 damage. The Plaguecaster with 8 wounds is <b>incapacitated</b>.',
    ),
  f: () => fo('grn', 18, { yaw: 0.4, p: 0.85 }),
});
st({
  ph: PH(3, FP),
  who: PM,
  h: 'Champion charges the Grenadier',
  fn: () => {
    act('cha', 'E');
    mv(
      'cha',
      [
        [18.5, 19.0],
        [19.8, 15.3],
      ],
      { max: 7, charge: 1 },
    );
  },
  b: () =>
    P(
      `The ${N('cha')} makes a <b>Charge</b> (Move + 2" = 7"): 2.8" + 3.9", counted 3" + 4" = 7", around ruin C into control range of the Grenadier. He moved more than 3", so <b>Lumbering Death</b> does not help him. He also ends within 1" of the banner.`,
    ),
  f: () => fo('cha', 14, { yaw: 0.3, p: 0.8 }),
});
st({
  ph: PH(3, FP),
  who: PM,
  h: 'Champion against Grenadier',
  fn: () => {
    ft('cha', 'grn');
    dmg('grn', 5);
    tok('grn', 'poison');
    dmg('cha', 4);
    dmg('grn', 5);
    heal('cha', 3);
    dmg('cha', 4);
    dmg('grn', 5);
    ex('cha');
    note('op:cha', '10/15 after the fight. He is within 1" of the banner, so he contests it.');
    note('eq:banner', 'The Grenadier is gone and the Champion contests the banner: the Angels of Death do not control it right now.');
  },
  b: () =>
    P('<b>Fight</b> (1AP) with the plague sword: Severe, Poison, Toxic.') +
    AD(
      [
        ['Champion · plague sword: 5 dice, hits on 3+, damage 4 (critical 5)', 'c6 n5 n4 n3 f1'],
        [
          'Grenadier · chainsword: 5 dice, hits on 3+, damage 4 (critical 5). Balanced: he re-rolls the 1 and gets a 4. Rending (from Aggressive): one normal success becomes critical, so he has 3 critical and 1 normal',
          'c6 c6 n3>c:Rending r1>n4 f2',
        ],
      ],
    ) +
    FI(
      ['cha', 15],
      ['grn', 14],
      [
        ['cha', 'c', 5, 'The Grenadier also gains a <b>Poison</b> token.'],
        ['grn', 'c', 4, 'The critical damage is 5. Disgustingly Resilient: the Champion rolls a 6 and suffers 1 less.'],
        [
          'cha',
          'n',
          5,
          '<b>Toxic</b>: 1 extra damage, because the Grenadier is poisoned. <b>Grandfather\'s Blessing</b>: a poisoned enemy within 7" lost wounds, so the Champion regains 3 and has 14 again.',
          3,
        ],
        ['grn', 'c', 4, 'Disgustingly Resilient: the Champion rolls a 5 and again suffers 1 less.'],
        ['cha', 'n', 5, 'Toxic adds 1 damage again.'],
      ],
    ),
  f: () => fo('cha', 14, { yaw: 0.3, p: 0.8 }),
});
st({
  ph: PH(3, FP),
  who: AOD,
  h: 'Sergeant: first shot',
  fn: () => {
    act('sgt', 'E');
    shot('sgt', 'ftr', 'Bolt rifle');
    dmg('ftr', 4);
  },
  b: () =>
    P(
      `The ${N('sgt')} does not move (Sharpshooter: Accurate 1 and Severe) and uses Astartes to shoot twice with his bolt rifle (Atk 4, Hit 3+, Dmg 3/4, Piercing Crits 1) at the ${N('ftr')}, who is in cover behind the light rubble I.`,
    ) +
    AD(
      [
        ['1st shot: 1 automatic + 6, 4, 1', 'a:Accurate c6 n4 f1'],
        ['Defence: cover save + 1 die (Piercing Crits)', 'cv:Cover_save n5', 1],
      ],
      'Both normal hits are blocked; the crit does 4 (roll 3: no reduction). Fighter 8 → 4.',
    ),
  f: () => ({ x: 13.1, y: 10.5, z: 0, d: 16, yaw: -0.2, p: 0.85 }),
});
st({
  ph: PH(3, FP),
  who: AOD,
  h: 'Sergeant: second shot',
  fn: () => {
    shot('sgt', 'ftr', 'Bolt rifle');
    dmg('ftr', 7);
    ex('sgt');
  },
  b: () =>
    P('The bolt rifle is a bolt weapon, so the second Shoot action costs the normal 1AP.') +
    AD(
      [
        ['2nd shot: 1 automatic + 5, 3, 2. Severe turns a normal hit into a crit', 'a:Accurate n5>c:Severe n3 f2'],
        ['Defence: cover save + 1 die', 'cv:Cover_save f1', 1],
      ],
      "One normal hit blocked, crit (4) + normal (3) get through. The Fighter is <b>incapacitated</b>: the Angels of Death's 4th kill.",
    ),
  f: () => ({ x: 13.1, y: 10.5, z: 0, d: 16, yaw: -0.2, p: 0.85 }),
});
st({
  ph: PH(3, FP),
  who: PM,
  h: 'Bombardier leaves his marker',
  fn: () => {
    act('bom', 'E');
    mv('bom', [[20.04, 9.42]], { max: 5 });
  },
  b: () =>
    P(
      `The ${N('bom')} leaves the orange marker (it stays secured) and makes a <b>Reposition</b> of 4.8" (counted 5") past ruin D until he can see the Sergeant.`,
    ),
  f: () => fo('bom', 18, { yaw: 0.2, p: 0.85 }),
});
st({
  ph: PH(3, FP),
  who: PM,
  h: 'Bombardier against the barricade',
  fn: () => {
    shot('bom', 'sgt', 'Boltgun');
    tok('sgt', 'poison');
    dmg('sgt', 3);
    ex('bom');
    note(
      'eq:pbar',
      'Protective in action: the Sergeant saved on 2+ instead of 3+ because the barricade was between him and the Bombardier.',
    );
  },
  b: () =>
    P('<b>Shoot</b> with his boltgun at the Sergeant. With <b>Plague Rounds</b> it has Poison and Severe.') +
    AD(
      [
        ['Attack: Boltgun (Atk 4, Hit 3+, Dmg 3/4)', 'c6 n5 n3 f1'],
        [
          'Defence: the barricade is in the way → cover save, and <b>Protective</b> improves the save to 2+. Rolls 5 and 1; <b>Hardy</b> (Chapter Veteran) makes the 5 a critical save',
          'cv:Cover_save n5>c:Hardy f1',
          1,
        ],
      ],
      'The critical save blocks the crit, the cover save one normal hit. One normal hit: 3 damage (15 → 12) and a Poison token.',
    ),
  f: () => ({ x: 16, y: 9, z: 0, d: 20, yaw: 0.1, p: 0.85 }),
});
st({
  ph: PH(3, FP),
  who: AOD,
  h: 'Heavy Intercessor repositions',
  fn: () => {
    act('hvy', 'E');
    mv('hvy', [[6.9, 12.0]], { max: 5 });
  },
  b: () =>
    P(
      `From his corner the ${N('hvy')} cannot see the Bombardier. He makes a <b>Reposition</b> of 4.9" (counted 5"). Because he moved, Sharpshooter is off for this activation.`,
    ),
  f: () => fo('hvy', 18, { yaw: -0.2, p: 0.8 }),
});
st({
  ph: PH(3, FP),
  who: AOD,
  h: 'Heavy Intercessor shoots the Bombardier',
  fn: () => {
    shot('hvy', 'bom', 'Heavy bolter');
    dmg('bom', 4);
    ex('hvy');
  },
  b: () =>
    P('<b>Shoot</b> (1AP). After Reposition + Shoot he has 1AP left, not enough for an expensive second heavy bolter shot (2AP).') +
    AD(
      [
        ['Attack', 'c6 n5 n3 f2 f1'],
        ['Defence: no cover; Piercing Crits 1 → 2 dice', 'n4 n4', 1],
      ],
      'Two saves block the two normal hits. The crit (5) is reduced to 4 (Disgustingly Resilient 5). Bombardier 14 → 10.',
    ),
  f: () => ({ x: 13, y: 11, z: 0, d: 28, yaw: -0.1, p: 0.65 }),
});
st({
  ph: PH(3, FP),
  h: 'Counteract?',
  b: () =>
    P(
      'All Plague Marines are now expended, but the Angels of Death still have a ready operative (the sniper). Before he activates, the Plague Marines may <b>counteract</b>: one expended operative performs a free 1AP action and moves no more than 2". Thanks to Astartes, Plague Marines may do this with any order.',
    ) +
    P(
      'The Champion could step 2", but then he would no longer contest the banner. The Bombardier has nothing in reach. The Plague Marines decline.',
    ),
  f: { all: 1, d: 34 },
});
st({
  ph: PH(3, FP),
  who: AOD,
  h: 'Sniper shoots the Champion',
  fn: () => {
    act('snp', 'C');
    shot('snp', 'cha', 'Executioner');
    cp(0, -1);
    ply(0, 'F', 'Command Re-roll');
    dmg('cha', 2);
    ex('snp');
    note('tr:I', 'Light rubble between the sniper and the Champion: Light terrain never obscures, so no Optics was needed.');
    note('op:cha', '8/15: just above half, so he is not injured.');
  },
  b: () =>
    P(
      `The ${N('snp')} aims at the Champion. This time only the light rubble ${LK('tr:I', 'I')} lies in between, and Light terrain never obscures, so he does not need Optics. <b>Shoot</b> (1AP). Vantage + Sharpshooter: Accurate 2.`,
    ) +
    AD(
      [
        ['Attack: 2 automatic + 3 and 1. <b>Command Re-roll</b> (1CP): the 1 → 6', 'a:Vantage a:Accurate n3 r1>c6'],
        ['Defence (Saturate: no cover save)', 'c6 n5 n3', 1],
      ],
      '1 crit + 3 normal against 1 critical + 2 normal saves. One normal hit remains: 3, reduced to 2 (Disgustingly Resilient 4). Champion 10 → 8: one more wound and he would be <b>injured</b> (below half).',
    ),
  f: () => ({ x: 12, y: 10, z: 0, d: 30, yaw: -0.45, p: 0.75 }),
});
st({
  ph: PH(3, 'End of TP'),
  h: 'Scoring TP3',
  fn: () => {
    vp(0, 1);
    vp(1, 2);
    vp(0, 1);
    vp(1, 1);
  },
  b: () =>
    UL([
      '<b>Secure:</b> unchanged. Angels of Death 1VP, Plague Marines 2VP.',
      '<b>Kill Op:</b> Angels of Death now have 4 kills → grade 3 (+1VP). Plague Marines 3 kills → grade 2 (+1VP).',
      '<b>Plant Banner:</b> no Angels of Death operative controls the banner, and the Champion contests it → 0VP.',
    ]) +
    P(
      'Score: <b>5 : 6</b>. The Angels of Death have three operatives left (Sergeant, sniper, Heavy Intercessor), the Plague Marines two (Champion, Bombardier).',
    ),
  f: { all: 1, d: 36, p: 1.15, yaw: 0 },
});

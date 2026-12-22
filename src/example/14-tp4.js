/* example/14-tp4: Steps: Turning Point 4 and result */
/* ---- TP4 ---- */
chap('TP 4');
st({
  ph: PH(4, SP),
  h: 'Last Turning Point',
  fn: () => {
    S.ini = PM;
    cp(1, 1);
    cp(0, 2);
    readyAll();
    ply(0, 'S', 'Combat Doctrine: Devastator', 'cd');
  },
  b: () =>
    P(
      'Initiative roll: Plague Marines 4, Angels of Death 2. Plague Marines take the initiative. Ready: Plague Marines 2CP, Angels of Death 6CP.',
    ) +
    DI([
      ['Plague Marines', 'n4'],
      ['Angels of Death', 'f2'],
    ]) +
    P(
      'Gambits: the Angels of Death choose Combat Doctrine Devastator for 0CP (Doctrine Warfare, the second free use). Both pass after that.',
    ) +
    R(
      'What is at stake:',
      'the Plague Marines want to <b>clear</b> the centre marker (Sweep & Clear). The Angels of Death want to <b>control the banner</b> at the end of the TP.',
    ),
  f: { all: 1, d: 36 },
});
st({
  ph: PH(4, FP),
  who: PM,
  h: 'Champion: Reposition',
  fn: () => {
    act('cha', 'E');
    mv('cha', [[17.95, 14.05]], { max: 3 });
  },
  b: () =>
    P(
      `The injured ${N('cha')} has only Move 3". He makes a <b>Reposition</b> of 2.1" (counted 3") past the heavy rubble towards the door of stronghold A.`,
    ),
  f: () => fo('cha', 14, { yaw: 0.4, p: 0.95 }),
});
st({
  ph: PH(4, FP),
  who: PM,
  h: 'Champion: Dash through the door',
  fn: () => {
    mv('cha', [[15.75, 15.1]], { max: 3, nochk: 1 });
  },
  b: () =>
    P('<b>Dash</b> of 2.4" (counted 3") in one straight line through the door. Dash is always up to 3", injured or not.') +
    P('Inside the stronghold walls he is out of sight of the sniper and the Heavy Intercessor.'),
  f: () => fo('cha', 14, { yaw: 0.4, p: 0.95 }),
});
st({
  ph: PH(4, FP),
  who: PM,
  h: 'Champion clears the centre',
  fn: () => {
    mkf('k', 'cl', 1);
    ex('cha');
    note(
      'mk:k',
      'Cleared by the Champion in TP4 (Sweep & Clear). If no Angels of Death operative contests it at the end of the TP, it scores.',
    );
  },
  b: () =>
    P(`<b>Clear</b> (1AP) on the ${LK('mk:k', 'centre marker')}, which he controls.`) +
    R(
      'Sweep & Clear:',
      'revealed now. At the end of the TP: 1VP if the centre or the enemy marker is cleared and no enemy contests it, 2VP if it is also swept (an enemy contesting it was incapacitated this TP).',
    ),
  f: () => fo('cha', 14, { yaw: 0.4, p: 0.95 }),
});
st({
  ph: PH(4, FP),
  who: AOD,
  h: 'No line of sight',
  fn: () => {
    act('snp', 'C');
    ex('snp');
    S.ov.push({ k: 'sh', a: [4.4, 4.6, 4.35], b: [19.9, 9.4, 1.3], l: 'blocked by ruin D' });
  },
  b: () =>
    P(
      `The ${N('snp')} looks for a target. The Champion is hidden inside stronghold A, and the walls of ruin ${LK('tr:D', 'D')} block the line to the Bombardier. With the Heavy rule he could only Dash, and from stronghold B there is no better spot within 3". He stays on Conceal and does nothing else.`,
    ) +
    R(
      'Visibility:',
      "a target must be visible: a line from the shooter's head to any part of the target that does not pass through solid terrain.",
    ),
  f: () => ({ x: 12, y: 7, z: 0, d: 28, yaw: -0.6, p: 0.7 }),
});
st({
  ph: PH(4, FP),
  who: PM,
  h: 'Bombardier takes cover',
  fn: () => {
    act('bom', 'E');
    mv('bom', [[21.2, 11.5]], { max: 5 });
    ex('bom');
    note('op:bom', 'In cover behind heavy rubble H. He keeps Engage so that he can still shoot when he counteracts.');
  },
  b: () =>
    P(
      `The ${N('bom')} moves 2.5" (counted 3") around the heavy rubble H and stands right behind it. He thinks about <b>Conceal</b>: with Conceal an operative in cover is <b>not a valid target</b> at all. But then he could not shoot. He keeps <b>Engage</b> and only relies on the cover save, because he wants to throw a grenade later.`,
    ),
  f: () => fo('bom', 18, { yaw: -0.6, p: 0.8 }),
});
st({
  ph: PH(4, FP),
  who: AOD,
  h: 'Sergeant: Poison and Reposition',
  fn: () => {
    act('sgt', 'E');
    dmg('sgt', 1);
    mv(
      'sgt',
      [
        [12.21, 12.55],
        [13.1, 12.9],
      ],
      { max: 6 },
    );
  },
  b: () =>
    P(`The ${N('sgt')} is poisoned: at the start of his activation he suffers <b>1 damage</b> (12 → 11).`) +
    P(
      'He leaves the grey marker (it stays secured) and makes a <b>Reposition</b>: 4.1" north past the light rubble I and 1" into the corridor, counted 5" + 1" = 6". He goes around the rubble: climbing onto it would cost at least 2" more.',
    ),
  f: () => fo('sgt', 16, { yaw: -0.3, p: 0.9 }),
});
st({
  ph: PH(4, FP),
  who: AOD,
  h: 'Sergeant: Dash to the banner',
  fn: () => {
    mv('sgt', [[16.1, 12.9]], { max: 3 });
    ring(17.8, 14.2, 1.19, null, '#e9d77a');
    ex('sgt');
    note('op:sgt', '11/15, poisoned. Within 1" of the banner, and no Plague Marine is near it: the Angels of Death control it.');
    note('eq:banner', 'Controlled by the Sergeant, and no enemy contests it.');
  },
  b: () =>
    P(
      `<b>Dash</b> of 3" along the south wall of stronghold A to the ${LK('eq:banner', 'banner')}. Now the banner is within his control range, and no Plague Marine is anywhere near it.`,
    ) +
    R('Contesting:', 'the Champion is only a wall away, but he is not visible and not within 1" of the banner, so he does not contest it.'),
  f: () => fo('sgt', 16, { yaw: -0.3, p: 0.9 }),
});
st({
  ph: PH(4, FP),
  who: PM,
  h: 'Counteract: blight grenade',
  fn: () => {
    shot('bom', 'sgt', 'Blight grenade', { nochk: 1 });
    ring(16.1, 12.9, 2, 'Blast 2"', '#a6c25b');
    note('op:sgt', 'Survived the blight grenade thanks to Hardy. Still 11/15 and holding the banner.');
  },
  b: () =>
    P(
      `All Plague Marines are expended, the Heavy Intercessor is still ready: the Plague Marines <b>counteract</b> with the ${N('bom')}. Without moving he throws a <b>blight grenade</b> (free 1AP action) at the Sergeant, 5.3" away. His Grenadier ability means it does not use up the team's two blight grenades, he hits on 3+, and it gains Toxic.`,
    ) +
    R('Blast 2":', 'every other operative within 2" of the target would be hit too, friend or foe. Nobody else is there.') +
    DI(
      [
        [
          'Attack: blight grenade (Atk 4, Hit 3+, Dmg 2/4, +1 Toxic = 3/5). Severe: no crit, so one normal hit becomes a crit',
          'n5 n4 f2 f1',
        ],
        ['Defence: Saturate, so no cover save. Hardy makes the 6 (and any 5) a critical save', 'c6 n3 f2', 1],
      ],
      'The critical save blocks the crit, the normal save the normal hit. <b>No damage</b>: the Sergeant keeps the banner.',
    ),
  f: () => ({ x: 18.5, y: 12.4, z: 0, d: 16, yaw: 0.2, p: 0.85 }),
});
st({
  ph: PH(4, FP),
  who: AOD,
  h: 'The last activation: Reposition',
  fn: () => {
    act('hvy', 'E');
    mv('hvy', [[11.8, 12.6]], { max: 5 });
  },
  b: () =>
    P(
      `The ${N('hvy')} cannot reach the centre marker (it is inside the stronghold, too far away). But the Bombardier stayed on Engage, so he is a valid target, even though he is in cover. The Heavy Intercessor makes a <b>Reposition</b> to get a clear line.`,
    ),
  f: () => fo('hvy', 18, { yaw: -0.1, p: 0.75 }),
});
st({
  ph: PH(4, FP),
  who: AOD,
  h: 'The last shot',
  fn: () => {
    shot('hvy', 'bom', 'Heavy bolter');
    dmg('bom', 8);
    ex('hvy');
    note('op:bom', '2/14 left. Being on Engage made him a valid target.');
  },
  b: () =>
    P('<b>Shoot</b>. Devastator gives Balanced (target more than 6" away); he moved, so no Sharpshooter.') +
    DI(
      [
        ['Attack: 6, 5, 4, 1, 1. Balanced: one 1 → 3', 'c6 n5 n4 r1>n3 f1'],
        ['Defence: cover save + 1 die (Piercing Crits 1)', 'cv n5', 1],
      ],
      'Two normal hits blocked. Crit 5 (Disgustingly Resilient 4 → 4) and normal 4 (roll 2: 4) = 8. Bombardier 10 → 2: he survives. The battle is over.',
    ),
  f: () => ({ x: 16, y: 12.2, z: 0, d: 26, yaw: -0.1, p: 0.7 }),
});
st({
  ph: PH(4, 'End of TP'),
  h: 'Scoring TP4',
  fn: () => {
    vp(0, 1);
    vp(1, 2);
    vp(0, 2);
    vp(1, 1);
  },
  b: () =>
    UL([
      '<b>Secure:</b> Angels of Death 1VP, Plague Marines 2VP.',
      '<b>Plant Banner:</b> the Sergeant controls the banner (1VP) and no enemy contests it (+1VP) → 2VP.',
      '<b>Sweep & Clear:</b> the centre marker is cleared and no enemy contests it → 1VP. It is not swept, so not 2VP.',
      '<b>Kill Op:</b> no new kills.',
    ]) + P('Score after four TPs: <b>8 : 9</b>.'),
  f: { all: 1, d: 36, p: 1.15, yaw: 0 },
});
chap('End of the battle');
st({
  ph: 'End of the battle',
  h: 'Final scoring',
  fn: () => {
    vp(0, 1);
    vp(0, 2);
    vp(1, 1);
  },
  b: () =>
    UL([
      '<b>Kill Op:</b> the player with the higher kill grade scores 1VP more. Angels of Death grade 3, Plague Marines grade 2 → Angels of Death +1VP (9 : 9).',
      '<b>Primary Ops</b> are revealed: each scores half its VP again, rounded up.',
      'Angels of Death chose the Crit Op: 3VP from Secure → +2VP.',
      'Plague Marines chose the Kill Op: 2VP from kill grades → +1VP.',
    ]) +
    P(
      '<b>Final score: Angels of Death 11, Plague Marines 10.</b> A narrow win for the Angels of Death, decided by the banner in the last TP and the choice of Primary Op.',
    ),
  f: { all: 1, d: 36, p: 1.0, yaw: -0.2 },
});
st({
  ph: 'End of the battle',
  h: 'What this game showed',
  b: () =>
    UL([
      'Orders: Engage and Conceal, Silent weapons, counteracting, and the choice between Conceal (safe) and Engage (able to act).',
      'Actions: Reposition, Dash, Charge, Shoot, Fight, Secure, Door Fight, Plant Banner, Clear, Optics, Poisonous Miasma; climbing with a ladder.',
      'Shooting: cover, obscured, Vantage, Accurate, Balanced, Severe, Saturate, Piercing, Piercing Crits, Torrent, Blast, Astartes double shots.',
      'Melee: strike and block, Rending, Brutal, Shock, Ceaseless, Toxic, Garrisoned Stronghold.',
      "Faction rules: Chapter Tactics, Combat Doctrine, Poison, Disgustingly Resilient, Grandfather's Blessing.",
      'Equipment: Portable Barricade, Purity Seals, Tilting Shields, Grenades, Mines, Ladders, Blight Grenades and Plague Rounds.',
      'Scoring: Secure, Tac Ops, kill grades, Primary Op.',
    ]) + P('Ready for your own game? Close this window and go to the setup.'),
  f: { all: 1, d: 38, p: 0.9, yaw: -0.3 },
});

/* example/60-ao26: Approved Ops 2026: Sanctifiers vs Plague Marines, Crit Op Sacred Ground, Volkus map 1 of 2026 */
/* ---------- Sanctifiers ---------- */
const SNC = (k, o) => KT_UI.card('sanctifiers', k, o);
DC.sconf = SNC('conf');
DC.scher = SNC('cher');
DC.scfl = SNC('cfl');
DC.sdca = SNC('dca');
DC.sdrill = SNC('drill');
DC.smira = SNC('mira');
DC.smiss = SNC('miss', { wp: ['Ministorum flamer', 'Brazier of holy fire', 'Brazier of holy fire (melee)'] });
DC.spers = SNC('pers');
DC.sprea1 = DC.sprea2 = SNC('prea');
DC.ssalv = SNC('salv');
const SACRED = '<b>Crit Op Sacred Ground:</b> at the end of each Turning Point after the first, each marker your operatives control that is not consecrated becomes consecrated by you. Then 1VP for each marker you control that you consecrated. <b>Desecrate</b> (1AP, not in TP 1) removes the enemy\'s consecration from a marker you control: 1VP.';
scenario('ao26', {
  n: 'Approved Ops 2026: Sanctifiers vs Plague Marines (Sacred Ground)',
  mode: 'pvp',
  pack: 'ao26',
  crit: 'Sacred Ground',
  tac: ['Targeted for Elimination', 'Seekers'],
  teams: ['sanctifiers', 'plague-marines'],
  lay: {
    p: [
      ['A', 6.0, 6.0, 180],
      ['B', 24.0, 12.0, 90],
      ['C', 6.75, 14.25, 0],
      ['D', 15.375, 17.125, 90],
      ['E', 14.75, 7.5, 180],
      ['F', 17.375, 3.75, 0],
      ['G', 14.5, 13.5, 0],
      ['H', 5.375, 18.5, 0],
      ['I', 26.0, 11.0, 0],
      ['J', 25.75, 3.375, 0],
      ['K', 26.0, 18.625, 0],
      ['L', 26.0, 14.75, 0],
      ['M', 2.875, 4.5, 90],
      ['N', 26.5, 8.875, 0],
    ],
    zn: [
      [0, 0, 30, 11, 0, 't'],
      [0, 11, 30, 22, 1, 't'],
      [0, 0, 30, 3, 0, 'd'],
      [0, 19, 30, 22, 1, 'd'],
    ],
    cl: [0, 11, 30, 11],
  },
  side: sides(['Sanctifiers', 'SAN'], ['Plague Marines', 'PM']),
  ops: [
    ['sconf', 0, 'CNF', 14.0, 1.6],
    ['scher', 0, 'CHR', 17.4, 1.6],
    ['scfl', 0, 'CFL', 20.5, 2.0],
    ['sdca', 0, 'DCA', 22.0, 1.4],
    ['sdrill', 0, 'DRL', 10.6, 1.6],
    ['smira', 0, 'MIR', 9.36, 1.74],
    ['smiss', 0, 'MIS', 19.0, 1.5],
    ['spers', 0, 'PER', 11.6, 1.6],
    ['sprea1', 0, 'PR1', 16.0, 1.6],
    ['sprea2', 0, 'PR2', 7.4, 1.5],
    ['ssalv', 0, 'SLV', 12.6, 1.4],
    ['hg', 1, 'HG', 19.5, 20.4],
    ['icn', 1, 'ICN', 11.97, 20.45],
    ['mpc', 1, 'MPC', 10.4, 20.6],
    ['cha', 1, 'CHA', 23.5, 20.5],
    ['bom', 1, 'BOM', 8.19, 20.64],
    ['ftr', 1, 'FTR', 21.5, 20.4],
  ],
  mk: [
    { id: 'n', c: 'or', x: 13.13, y: 14.82, lb: 'North' },
    { id: 'e', c: 'or', x: 23.98, y: 10.99, lb: 'East' },
    { id: 's', c: 'or', x: 12.26, y: 7.15, lb: 'South' },
  ],
  fac: [facs('sanctifiers').concat([['Kill team', '1 Confessor, 1 Cherub and 9 more: Conflagrator, Death Cult Assassin, Drill Abbot, Miraculist, Missionary, Persecutor, 2 Preachers, Salvationist. 11 operatives, so the Plague Marines need 2, 4, 7, 9 and 11 kills.']]), SCN.pvp.fac[1]],
  mkd: { or: ['Objective marker', 'One of the three markers of the 2026 map 1: South in Sanctifier territory, North in Plague Marine territory, East on the centreline inside stronghold B. ' + SACRED] },
  ctl: o => DC[o.id].apl + (o.id === 'icn' ? 1 : 0) - (o.id === 'scher' ? 1 : 0),
  mkInfo: (m, s) => `<p>${s.con ? '<b>Consecrated by ' + esc(SIDE[s.con - 1].n) + '.</b> ' : 'Not consecrated. '}${SACRED}</p>`,
  legend: 'orator blaze poison',
  cp: [2, 2],
});
const G26 = (id, t) => LK('op:' + id, t || (O(id) || { sh: id }).sh);
const SB = s => `<b style="color:${SIDET(s)}">${SIDE[s].n}</b>`;
/* a fight, strike by strike: one plain sentence per strike */
const con = (m, s) => mkf(m, 'con', s + 1);
/* ---- Setup ---- */
chap('Setup');
st({
  ph: 'Before the battle',
  h: 'Approved Ops 2026: Sanctifiers against Plague Marines',
  b: () =>
    P(`This example uses the <b>Approved Ops 2026</b> mission pack. The ${SB(0)} (red), zealots of the Ecclesiarchy with flamers and a fiery preacher, fight the ${SB(1)} (blue) on the 2026 <b>Volkus map 1</b>. The drop zones lie along the long edges: Sanctifiers in the south, Plague Marines in the north.`) +
    UL([
      'The sequence is that of 2025: a roll-off for the initiative in <b>every</b> Turning Point, changed by <b>initiative cards</b>, and a secret Primary Op as a gambit in TP 1. New in 2026 are the Crit Ops and Tac Ops, such as Sacred Ground, Seekers and Targeted for Elimination, and the kill grades against six operatives (1, 2, 3, 5 and 6 kills).',
      'The Sanctifiers bring the <b>Ministorum Sermon</b> and <b>Blaze</b>; the Plague Marines <b>Poison</b> and Disgustingly Resilient (as in the 2025 example).',
      'Dice results are made up, but resolved by the rules. Every activation and every counteraction is told. The official rules are binding.',
    ]),
  f: { all: 1, d: 38, yaw: 0, p: 1.0 },
});
st({
  h: 'Mission: Crit Op Sacred Ground',
  fn: () => {
    tacs();
    S.mk.forEach(k => ring(k.x, k.y, BR + 1, null, '#e9d77a'));
  },
  b: () =>
    P('Three markers: <b>South</b> by the small ruin E (Sanctifier territory), <b>North</b> by the heavy rubble G (Plague Marine territory) and <b>East</b> on the centreline, inside stronghold B. Its only door faces west.') +
    R('Sacred Ground:', 'at the end of each Turning Point after the first, every marker your operatives control that nobody has consecrated becomes consecrated by you. Then 1VP for each marker you control that you consecrated. <b>Desecrate</b> (1AP, from TP 2, not within control range of an enemy, not if an enemy contests the marker) removes the enemy\'s consecration from a marker you control: 1VP.') +
    R('Kill Op:', 'against 11 Sanctifiers the Plague Marines need 2, 4, 7, 9 and 11 kills; against 6 Plague Marines the Sanctifiers need 1, 2, 3, 5 and 6 (2026 table).') +
    R('Tac Ops (secret):', 'Sanctifiers <b>Targeted for Elimination</b> (Seek & Destroy), Plague Marines <b>Seekers</b> (Security). Both work by a gambit from TP 2.'),
  f: { all: 1, d: 38, yaw: 0, p: 1.15 },
});
st({
  h: 'The two kill teams',
  b: () =>
    P(`${SB(0)} (11): ${G26('sconf', 'Confessor')}, ${G26('scher', 'Cherub')}, ${G26('scfl', 'Conflagrator')}, ${G26('sdca', 'Death Cult Assassin')}, ${G26('sdrill', 'Drill Abbot')}, ${G26('smira', 'Miraculist')}, ${G26('smiss', 'Missionary')}, ${G26('spers', 'Persecutor')}, two ${G26('sprea1', 'Preachers')} and ${G26('ssalv', 'Salvationist')}. APL 2, Save 5+, 5-10 wounds: many, cheap and fragile.`) +
    P(`${SB(1)} (6): the team of the 2025 example: Champion, Icon Bearer, Plaguecaster, Heavy Gunner, Bombardier and Fighter. APL 3, Save 3+, 14-15 wounds.`) +
    R('Ministorum Sermon:', 'as a gambit the Confessor becomes the <b>ORATOR</b> (✠). Sanctifiers within 6" of him benefit from the <b>SERMON</b>: Normal and Critical Dmg of 4 or more inflicts 1 less damage on them.') +
    R('Blaze:', 'a critical success with a Blaze weapon gives the target a Blaze token (♨): D3 damage each time it is activated, until its player removes it (D6 3+, or −1 APL for that activation).'),
  f: { all: 1, d: 38 },
});
st({
  h: 'Initiative at setup, equipment, setting up',
  fn: () => {
    S.ops.forEach(o => put(o.id, o.x, o.y));
    note('op:sconf', 'Sanctifiers hold the Re-roll initiative card.');
  },
  b: () =>
    UL([
      'Roll-off before the battle: the Plague Marines win and take the <b>initiative</b>. They pick the northern drop zone. The Sanctifiers get the south and the <b>Re-roll</b> initiative card.',
      `Equipment, chosen in secret: ${SB(0)} Sanctification Orbs, Purity Seals, Ecclesiarchy Texts and Imperial Cult Symbols; ${SB(1)} Blight Grenades, Plague Rounds, Explosive Grenades (1 frag, 1 krak) and Utility Grenades (2 stun). Equipment that is set up before the battle is placed <b>item by item</b>, alternately; here nobody has any.`,
      'The Tac Ops are chosen in secret too. Then the players set up <b>a third of their kill team at a time</b> (rounded up: 4 Sanctifiers, 2 Plague Marines), alternately, starting with the player who has the initiative. All wholly within their drop zone, all with a Conceal order.',
    ]),
  f: { all: 1, d: 38, yaw: 0, p: 1.0 },
});
/* ---- TP 1 ---- */
chap('TP 1');
st({
  ph: PH(1, SP),
  h: 'Roll-off with initiative cards',
  fn: () => {
    S.ini = 0;
    cp(0, 1);
    cp(1, 1);
    tok('sconf', 'orator');
    note('op:sconf', 'ORATOR (✠): Sanctifiers within 6" benefit from the SERMON.');
  },
  b: () =>
    P('There is a roll-off in TP 1 too, and ties are not re-rolled. Plague Marines 4, Sanctifiers 2.') +
    DI([
      ['Plague Marines', 'n4'],
      ['Sanctifiers: Re-roll card, 2 → 5', 'r2>n5'],
    ]) +
    UL([
      'The player who is losing plays first: the Sanctifiers use their <b>Re-roll</b> card and roll a 5. The Plague Marines have no card and pass, the Sanctifiers pass: <b>Sanctifiers win</b> and take the initiative.',
      'The loser of the roll-off gains the initiative card with the number of the Turning Point: the Plague Marines get the <b>±1</b> card.',
      'Ready: 1CP each (3CP each). Ecclesiarchy Texts does nothing yet: it is rolled in the Ready step, but the ORATOR is only chosen in the Gambit step.',
      'Gambits: both choose their <b>Primary Op</b> in secret (required in TP 1). The Sanctifiers use <b>Ministorum Sermon</b>: the Confessor is the ORATOR (✠).',
    ]),
  f: { all: 1, d: 38 },
});
st({
  ph: PH(1, FP),
  who: 0,
  h: 'A Preacher takes the South marker',
  fn: () => {
    act('sprea1', 'C');
    mv('sprea1', [[14.6, 2.6], [13.0, 6.2]], { max: 6 });
    ex('sprea1');
  },
  b: () =>
    P(`The ${G26('sprea1', 'Preacher')} makes a <b>Reposition</b> of 2" + 4" past the west end of ruin F to the South marker and keeps <b>Conceal</b>.`) +
    R('Defend the Faith:', 'while a Preacher controls an objective marker, it benefits from the SERMON wherever the ORATOR is.'),
  f: () => fo('sprea1', 18, { yaw: 0.2, p: 0.8 }),
});
st({
  ph: PH(1, FP),
  who: 1,
  h: 'The Icon Bearer takes the North marker',
  fn: () => {
    act('icn', 'C');
    mv('icn', [[11.64, 18.4], [12.09, 16.57]], { max: 5 });
    ex('icn');
  },
  b: () =>
    P(`The ${G26('icn', 'Icon Bearer')} goes past the west corner of ruin D (3" + 2" = 5", his Move) and stands by the North marker. With the Icon he counts 1 APL more for control: 4.`),
  f: () => fo('icn', 18, { yaw: 2.9, p: 0.85 }),
});
st({
  ph: PH(1, FP),
  who: 0,
  h: 'The Cherub flies',
  fn: () => {
    act('scher', 'C');
    mv('scher', [[20.0, 6.6]], { max: 7, fly: 1 });
    ex('scher');
  },
  b: () =>
    P(`The ${G26('scher', 'Cherub')} makes a <b>Reposition</b> and uses <b>Fly</b>: instead of moving, it is removed and set up again wholly within 7" horizontally. The wall of ruin F in between does not matter.`) +
    R('Why there?', 'from behind ruin F the Cherub can fly into stronghold B next Turning Point, over its south wall, without using the door on the far side.'),
  f: () => fo([19, 5], 18, { yaw: 0.3, p: 0.8 }),
});
st({
  ph: PH(1, FP),
  h: 'The Fighter and the Confessor',
  fn: () => {
    act('ftr', 'C');
    mv('ftr', [[19.2, 16.9]], { max: 5 });
    ex('ftr');
    act('sconf', 'C');
    mv('sconf', [[15.2, 7.2]], { max: 6 });
    ex('sconf');
  },
  b: () => 
    P('The players keep alternating, all with a <b>Conceal</b> order and one <b>Reposition</b> each.') +
    UL([
      `${SB(1)}: the ${G26('ftr', 'Fighter')} moves 4.2" (5") to the north-west corner of stronghold B.`,
      `${SB(0)}: the ${G26('sconf', 'Confessor')} moves 5.7" (6") behind ruin E. From there his 6" SERMON covers the middle of the killzone.`,
    ]),
  f: { all: 1, d: 36 },
});
st({
  ph: PH(1, FP),
  h: 'The Champion and the Persecutor',
  fn: () => {
    act('cha', 'C');
    mv('cha', [[22.6, 17.0]], { max: 5 });
    ex('cha');
    act('spers', 'C');
    mv('spers', [[11.2, 7.4]], { max: 6 });
    ex('spers');
  },
  b: () => 
    UL([
      `${SB(1)}: the ${G26('cha', 'Champion')} moves 3.6" (4") to the north side of stronghold B.`,
      `${SB(0)}: the ${G26('spers', 'Persecutor')} moves 5.8" (6") to the west side of ruin E, within 6" of the Confessor.`,
    ]),
  f: { all: 1, d: 36 },
});
st({
  ph: PH(1, FP),
  h: 'The Heavy Gunner and the Assassin',
  fn: () => {
    act('hg', 'C');
    mv('hg', [[14.6, 19.9]], { max: 5 });
    ex('hg');
    act('sdca', 'C');
    mv('sdca', [[22.0, 7.4]], { max: 6 });
    ex('sdca');
  },
  b: () => 
    UL([
      `${SB(1)}: the ${G26('hg', 'Heavy Gunner')} moves 4.9" (5") behind ruin D.`,
      `${SB(0)}: the ${G26('sdca', 'Death Cult Assassin')} moves 6" to the south wall of stronghold B.`,
    ]),
  f: { all: 1, d: 36 },
});
st({
  ph: PH(1, FP),
  h: 'The Plaguecaster and the Conflagrator',
  fn: () => {
    act('mpc', 'C');
    mv('mpc', [[10.6, 18.0]], { max: 5 });
    ex('mpc');
    act('scfl', 'C');
    mv('scfl', [[20.3, 3.6], [18.6, 6.8]], { max: 6 });
    ex('scfl');
  },
  b: () => 
    UL([
      `${SB(1)}: the ${G26('mpc', 'Plaguecaster')} moves 2.6" (3") and covers the North marker from the west.`,
      `${SB(0)}: the ${G26('scfl', 'Conflagrator')} goes round the east end of ruin F (2" + 4" = 6") and stops between ruin E and stronghold B.`,
    ]),
  f: { all: 1, d: 36 },
});
st({
  ph: PH(1, FP),
  h: 'The Bombardier and the Drill Abbot',
  fn: () => {
    act('bom', 'C');
    mv('bom', [[9.03, 17.78]], { max: 5 });
    ex('bom');
    act('sdrill', 'C');
    mv('sdrill', [[14.0, 4.8]], { max: 6 });
    ex('sdrill');
  },
  b: () => 
    UL([
      `${SB(1)}: the ${G26('bom', 'Bombardier')} moves 3" next to the Plaguecaster. With him, all Plague Marines are expended.`,
      `${SB(0)}: the ${G26('sdrill', 'Drill Abbot')} moves 4.7" (5") to the south side of ruin E.`,
    ]),
  f: { all: 1, d: 36 },
});
st({
  ph: PH(1, FP),
  who: 0,
  h: 'The Sanctifiers finish TP 1',
  fn: () => {
    act('smira', 'C');
    mv('smira', [[11.46, 4.26]], { max: 6 });
    ex('smira');
    act('ssalv', 'C');
    mv('ssalv', [[12.6, 4.6]], { max: 6 });
    ex('ssalv');
    ['smiss', 'sprea2'].forEach(id => {
      act(id, 'C');
      ex(id);
    });
  },
  b: () => 
    P('The Sanctifiers have 11 operatives, the Plague Marines 6. So the last four Sanctifiers activate one after another, all with <b>Conceal</b>:') +
    UL([
      `the ${G26('smira', 'Miraculist')} makes a <b>Reposition</b> of 3.3" (4") towards the Persecutor,`,
      `the ${G26('ssalv', 'Salvationist')} one of 3.2" (4") behind ruin E,`,
      `the ${G26('smiss', 'Missionary')} stays in the drop zone,`,
      `the second ${G26('sprea2', 'Preacher')} too.`,
    ]) +
    R('No counteraction:', 'after each of them but the last, a Plague Marine could <b>counteract</b> (Astartes: with any order). But all of them have Conceal, so they cannot shoot, and nobody needs a step of 2". They pass each time.'),
  f: { all: 1, d: 36 },
});
/* ---- TP 2 ---- */
chap('TP 2');
st({
  ph: PH(2, SP),
  h: 'A tie, and a card for the Sanctifiers',
  fn: () => {
    reveal(0);
    reveal(1);
    readyAll();
    S.ini = 1;
    cp(1, 1);
    cp(0, 2);
    cp(0, 1);
    cp(0, -1);
    ply(0, 'S', 'Zealous Persecution');
    note('op:cha', 'Target of the Sanctifiers this Turning Point (Targeted for Elimination).');
    note('op:hg', 'Target of the Sanctifiers this Turning Point (Targeted for Elimination).');
    note('op:bom', 'Seeker this Turning Point (Plague Marine Tac Op).');
    note('op:ftr', 'Seeker this Turning Point (Plague Marine Tac Op).');
  },
  b: () =>
    P('Roll-off: Sanctifiers 4, Plague Marines 3.') +
    DI([
      ['Sanctifiers', 'n4'],
      ['Plague Marines: ±1 card, 3 → 4', 'n4'],
    ]) +
    UL([
      'The Plague Marines are losing and play their <b>±1</b> card: 3 becomes 4. A tie! In 2026 a tie goes to the player who does <b>not</b> currently have the initiative: the <b>Plague Marines</b> win and take it. The Sanctifiers lost the roll-off and gain the <b>±2</b> card.',
      'Ready: Plague Marines +1CP (4CP), Sanctifiers +2CP (5CP). <b>Ecclesiarchy Texts</b>: 3D6 = 9, less than the 10 wounds of the ORATOR: +1CP (6CP).',
      '<b>Targeted for Elimination</b> (Sanctifier Tac Op, revealed now): they name Icon Bearer, Heavy Gunner and Champion; the Plague Marines choose the two targets: Heavy Gunner and Champion, keeping their Icon Bearer out of it.',
      '<b>Seekers</b> (Plague Marine Tac Op, revealed now): they name Bombardier, Fighter and Champion; the Sanctifiers choose the two seekers: Bombardier and Fighter.',
      '<b>Zealous Persecution</b> (Sanctifiers, 1CP, 5CP left): melee weapons have Lethal 5+ in an activation in which the operative charged.',
    ]),
  f: { all: 1, d: 36 },
});
st({
  ph: PH(2, FP),
  who: 1,
  h: 'The Fighter enters stronghold B',
  fn: () => {
    act('ftr', 'E');
    mv('ftr', [[19.25, 12.0]], { max: 5 });
    mv('ftr', [[21.0, 12.0]], { max: 3, door: 1, a: 'Dash' });
    ex('ftr');
  },
  b: () =>
    P(`The ${G26('ftr', 'Fighter')} gets an <b>Engage</b> order: <b>Reposition</b> 4.9" (5") down the west side of stronghold B, then a <b>Dash</b> through its door: 1.8" (2") + 1" for the door = 3". The East marker is 1.7" away, just beyond his control range: he will claim it next.`),
  f: () => fo([21, 11.5], 16, { yaw: 0.6, p: 0.8 }),
});
st({
  ph: PH(2, FP),
  who: 0,
  h: 'The Persecutor charges the Icon Bearer',
  fn: () => {
    act('spers', 'E');
    mv('spers', [[11.7, 15.3]], { max: 8, charge: 1 });
    ft('spers', 'icn');
    dmg('icn', 6);
    ft('spers', 'icn');
    dmg('spers', 3);
    tok('spers', 'poison');
    dmg('icn', 8);
    ex('spers');
    vp(0, 1);
    note('op:spers', '4/7 and a Poison token.');
  },
  b: () =>
    P(`The ${G26('spers', 'Persecutor')} starts within 6" of the Confessor, so he benefits from the SERMON for this whole activation. He gets an <b>Engage</b> order and <b>charges</b> 7.9" (8") between ruin C and the heavy rubble G into the Icon Bearer. Eviscerator: 4 dice, hits on 4+, damage 5 (critical 6), Brutal: the Icon Bearer can only block with critical successes. <b>Zealous Persecution</b> gives Lethal 5+: 5s count as critical successes.`) +
    AD([
      ['Fight 1 · Persecutor · eviscerator: 4 dice, hits on 4+, damage 5 (critical 6), Brutal. Lethal 5+ makes the 5 a critical too: 2 critical and 1 normal success', 'c6 n5>c:Zealous_Persecution n4 f2'],
      ['Icon Bearer · plague knife: 5 dice, hits on 3+, damage 3 (critical 4), Severe, Poison: 1 critical and 1 normal success', 'c6 n3 f2 f1 f1'],
    ]) +
    FI(
      ['spers', 7],
      ['icn', 14],
      [
        ['spers', 'c', 6, 'Disgustingly Resilient: the Icon Bearer rolls a D6 against damage of 3 or more, a 2: no effect.'],
        ['icn', 'bc', 0, 'Brutal: only a critical success can block.'],
        ['spers', 'n', 5, 'Disgustingly Resilient rolls a 3: no effect.'],
        ['icn', 'n', 3, 'Under 4, so the SERMON does not reduce it. The Persecutor gains a <b>Poison</b> token.'],
      ],
    ) +
    P('<b>Merciless Castigation</b>: nobody was incapacitated, so the Persecutor fights again at once, for free.') +
    AD([
      ['Fight 2 (free) · Persecutor: 2 normal successes', 'n4 n4 f3 f1'],
      ['Icon Bearer: 1 normal success, useless for blocking (Brutal)', 'n5 f2 f2 f1 f1'],
    ]) +
    FI(['spers', 4], ['icn', 3], [['spers', 'n', 5, 'Disgustingly Resilient rolls a 1. The Icon Bearer falls before he can strike back.']]) +
    P('Kill Op: 1 Plague Marine down, kill grade 1 for the Sanctifiers (+1VP). He was not one of their two targets.'),
  f: () => fo([12, 15.5], 16, { yaw: 2.9, p: 0.85 }),
});
st({
  ph: PH(2, FP),
  who: 1,
  h: 'Entropy, and fire in return',
  fn: () => {
    act('mpc', 'E');
    shot('mpc', 'spers', 'Entropy');
    dmg('spers', 4);
    cp(0, -1);
    ply(0, 'F', 'Redeemed Through Fire');
    tok('mpc', 'blaze');
    ex('mpc');
  },
  b: () =>
    P(`The ${G26('mpc', 'Plaguecaster')} gets an <b>Engage</b> order and, without moving, casts <b>Entropy</b> at the Persecutor, 1.8" away: 4 dice, hits on 3+, damage 3 (critical 7), Saturate, Severe, Poison. The Persecutor is 7.7" from the Confessor now: no SERMON.`) +
    AD(
      [
        ['Plaguecaster · Entropy: 4 dice, hits on 3+, damage 3 (critical 7), Saturate, Severe, Poison. He has no critical, so Severe turns the 5 into one', 'n5>c:Severe n4 f2 f1'],
        ['Persecutor · saves on 5+', 'n5 f3 f1', 1],
      ],
      'The 5 blocks the normal hit; the critical hit inflicts 7 on his 4 wounds: <b>incapacitated</b>.',
    ) +
    R('Redeemed Through Fire (1CP, 4CP left):', 'a Sanctifier with a Blaze weapon (his hand flamer) is incapacitated: each enemy visible to and within 2" of him gains a Blaze token. The Plaguecaster, 1.8" away, gets one (♨).'),
  f: () => fo([11.3, 16.5], 14, { yaw: 2.9, p: 0.85 }),
});
st({
  ph: PH(2, FP),
  who: 0,
  h: 'Holy light',
  fn: () => {
    act('smira', 'E');
    mv('smira', [[10.75, 10.12]], { max: 6 });
    shot('smira', 'mpc', 'Holy light');
    dmg('mpc', 9);
    ex('smira');
    note('op:smira', 'Holy light used (Limited 1).');
  },
  b: () =>
    P(`The ${G26('smira', 'Miraculist')} makes a <b>Reposition</b> of 6" west of ruin E and shoots <b>Holy light</b> at the Plaguecaster, 6.8" away: 4 dice, hits on 2+, damage 4 (critical 3), Devastating 3, Piercing 1, Saturate, Blaze, Limited 1 (once per battle).`) +
    AD(
      [
        ['Miraculist · Holy light: 4 dice, hits on 2+, damage 4 (critical 3), Devastating 3, Piercing 1, Saturate', 'c6 n4 n3 f1'],
        ['Plaguecaster · saves on 3+: Piercing 1 leaves him two dice', 'n4 f2', 1],
      ],
      'Devastating 3: the critical success inflicts 3 damage at once. The 4 blocks one normal hit. Then the critical hit (3) and a normal one (4): Disgustingly Resilient rolls 5 for the critical (3 → 2) and 2 for the normal. 3 + 2 + 4 = 9: Plaguecaster 5/14. He already has a Blaze token.',
    ),
  f: () => fo([11, 13.5], 18, { yaw: 3.0, p: 0.85 }),
});
st({
  ph: PH(2, FP),
  who: 1,
  h: 'A miracle',
  fn: () => {
    act('bom', 'E');
    mv('bom', [[11.83, 16.31]], { max: 5 });
    shot('bom', 'smira', 'Boltgun');
    dmg('smira', 6);
    tok('smira', 'poison');
    mv('smira', [[8.6, 10.2]], { max: 3, a: 'Miracle: Dash' });
    ex('bom');
    note('op:smira', '1/7 and Poison. Miracle used.');
  },
  b: () =>
    P(`The ${G26('bom', 'Bombardier')} (a seeker) moves 3.2" (4") to the North marker, where the Icon Bearer fell, and shoots the Miraculist with his boltgun: 4 dice, hits on 3+, damage 3 (critical 4), Poison, Severe.`) +
    AD(
      [
        ['Bombardier · boltgun: 4 dice, hits on 3+, damage 3 (critical 4), Poison, Severe', 'c6 n5 n3 f2'],
        ['Miraculist · saves on 4+', 'f3 f2 f1', 1],
      ],
      'Nothing blocked. She is 4.2" from the Confessor, so the SERMON makes the critical hit 3 instead of 4; with the two normal hits that is 9 damage against her 7 wounds.',
    ) +
    R('Miracle:', 'the first time she would be incapacitated, she is not: 1 wound left, all remaining attack dice are discarded, then a free <b>Dash</b>. She runs 2.2" (3") west, out of sight behind the corner of ruin C. The Poison token stays: it will cost her 1 wound when she is next activated.'),
  f: () => fo([11.5, 12], 20, { yaw: 3.0, p: 0.85 }),
});
st({
  ph: PH(2, FP),
  who: 0,
  h: 'The Cherub flies into stronghold B',
  fn: () => {
    act('scher', 'C');
    mv('scher', [[22.6, 9.9]], { max: 7, fly: 1 });
    ex('scher');
  },
  b: () =>
    P(`The ${G26('scher', 'Cherub')} flies 4.2" over the south wall of stronghold B and lands next to the East marker, more than 1" from the Fighter (it may not be set up within an enemy's control range). It keeps <b>Conceal</b>.`) +
    R('Control:', 'the Cherub counts 1 APL less: 1. The Fighter (APL 3) is not within 1" of the marker. So the Sanctifiers control it, for now.'),
  f: () => fo([22, 10.5], 14, { yaw: 0.4, p: 0.8 }),
});
st({
  ph: PH(2, FP),
  h: 'The Champion and the Confessor wait',
  fn: () => {
    act('cha', 'C');
    ex('cha');
    act('sconf', 'C');
    ex('sconf');
  },
  b: () => 
    UL([
      `${SB(1)}: the ${G26('cha', 'Champion')} is a target of the Sanctifiers. He keeps <b>Conceal</b> north of stronghold B and does nothing.`,
      `${SB(0)}: the ${G26('sconf', 'Confessor')} keeps <b>Conceal</b> too. Behind ruin E no Plague Marine sees him, and his SERMON reaches the South marker.`,
    ]),
  f: { all: 1, d: 36 },
});
st({
  ph: PH(2, FP),
  h: 'The Heavy Gunner and the Assassin',
  fn: () => {
    act('hg', 'C');
    ex('hg');
    act('sdca', 'C');
    mv('sdca', [[20.2, 7.0], [17.6, 9.9]], { max: 6 });
    ex('sdca');
  },
  b: () => 
    UL([
      `${SB(1)}: the ${G26('hg', 'Heavy Gunner')}, the other target, stays behind ruin D with <b>Conceal</b>. Now all Plague Marines are expended.`,
      `${SB(0)}: the ${G26('sdca', 'Death Cult Assassin')} (<b>Conceal</b>) makes a <b>Reposition</b> between stronghold B and ruin E (2" + 4" = 6") to the north-east corner of the ruin.`,
    ]),
  f: { all: 1, d: 36 },
});
st({
  ph: PH(2, FP),
  who: 1,
  h: 'The Fighter counteracts',
  fn: () => {
    ctr('ftr');
    dmg('scher', 3);
  },
  b: () => 
    P(`The Sanctifiers still have ready operatives, the Plague Marines have none: they can <b>counteract</b> with one 1AP action. The ${G26('ftr', 'Fighter')} (<b>Engage</b>) uses <b>Flail</b> (1AP): D3+2 damage on each other operative visible to and within 2" of him. That is only the Cherub, 1.4" away.`) +
    P('The D3 shows 1: 3 damage, Cherub 2/5. Only a 3 would have added a Poison token.') +
    R('Not an attack:', 'Flail rolls no attack dice, so there is no retaliation and no SERMON.'),
  f: () => fo([22, 10.8], 14, { yaw: 0.5, p: 0.8 }),
});
st({
  ph: PH(2, FP),
  who: 0,
  h: 'The Sanctifiers finish TP 2',
  fn: () => {
    act('sprea1', 'C');
    ex('sprea1');
    act('scfl', 'C');
    ex('scfl');
    act('ssalv', 'C');
    ex('ssalv');
    act('smiss', 'C');
    mv('smiss', [[20.4, 2.9], [19.6, 6.4]], { max: 6 });
    ex('smiss');
    act('sdrill', 'C');
    ex('sdrill');
    act('sprea2', 'C');
    ex('sprea2');
  },
  b: () => 
    P('Six Sanctifiers are left. They activate one after another, all with <b>Conceal</b>:') +
    UL([
      `The first ${G26('sprea1', 'Preacher')} holds the South marker.`,
      `The ${G26('scfl', 'Conflagrator')} and the ${G26('ssalv', 'Salvationist')} stay where they are.`,
      `The ${G26('smiss', 'Missionary')} makes a <b>Reposition</b> round the east end of ruin F (2" + 4" = 6") towards stronghold B.`,
      `The ${G26('sdrill', 'Drill Abbot')} and the second ${G26('sprea2', 'Preacher')} wait.`,
    ]) +
    R('No more counteractions:', 'the Fighter has already counteracted in this Turning Point. The Plaguecaster and the Bombardier have an Engage order too, but everybody they can see has Conceal and is in cover. The Champion and the Heavy Gunner have Conceal and cannot shoot.'),
  f: { all: 1, d: 36 },
});
st({
  ph: 'TP 2 · End',
  h: 'Consecration and score after TP 2',
  fn: () => {
    con('s', 0);
    con('e', 0);
    con('n', 1);
    vp(0, 2);
    vp(1, 2);
  },
  b: () =>
    UL([
      '<b>Consecrate</b>: South (Preacher) and East (Cherub) are controlled by the Sanctifiers and become consecrated by them; North (Bombardier) by the Plague Marines.',
      'Sacred Ground: Sanctifiers 2VP, Plague Marines 1VP.',
      '<b>Seekers</b>: the Bombardier contests the North marker and no enemy is within his control range: 1VP. The Fighter contests no marker.',
      'Kill Op: Sanctifiers kill grade 1 (already counted); Plague Marines 1 kill, they need 2 for kill grade 1.',
    ]) + P('Sanctifiers 3VP, Plague Marines 2VP.'),
  f: { all: 1, d: 38 },
});
/* ---- TP 3 and 4 ---- */
chap('TP 3');
st({
  ph: PH(3, SP),
  h: 'Another tie, won by the Sanctifiers',
  fn: () => {
    readyAll();
    S.ini = 0;
    cp(0, 1);
    cp(1, 2);
    note('op:bom', 'Seeker this Turning Point (Plague Marine Tac Op).');
    note('op:hg', 'Seeker this Turning Point (Plague Marine Tac Op).');
    note('op:cha', 'Target of the Sanctifiers this Turning Point (Targeted for Elimination).');
    note('op:mpc', 'Target of the Sanctifiers this Turning Point (Targeted for Elimination).');
  },
  b: () =>
    P('Roll-off: Plague Marines 3, Sanctifiers 1.') +
    DI([
      ['Plague Marines', 'n3'],
      ['Sanctifiers: ±2 card, 1 → 3', 'n3'],
    ]) +
    UL([
      'The Sanctifiers are losing and play their <b>±2</b> card: 1 becomes 3. A tie, and this time the Sanctifiers do not have the initiative: they win and take it. The Plague Marines gain the <b>±3</b> card.',
      'Ready: Sanctifiers +1CP (5CP), Plague Marines +2CP (6CP). <b>Ecclesiarchy Texts</b>: 3D6 = 12, not less than the 10 wounds of the ORATOR: no extra CP.',
      '<b>Targeted for Elimination</b>: they name Champion, Plaguecaster and Fighter; the Plague Marines choose Champion and Plaguecaster as the two targets.',
      '<b>Seekers</b>: they name Bombardier, Heavy Gunner and Fighter; the Sanctifiers choose Bombardier and Heavy Gunner. The Fighter, next to the East marker, scores nothing for it.',
      'Nobody plays a Strategy Ploy.',
    ]),
  f: { all: 1, d: 36 },
});
st({
  ph: PH(3, FP),
  who: 0,
  h: 'The Medikit',
  fn: () => {
    act('ssalv', 'C');
    mv('ssalv', [[11.3, 6.0], [10.5, 9.7]], { max: 6 });
    heal('smira', 4);
    ex('ssalv');
  },
  b: () => 
    P(`The ${G26('ssalv', 'Salvationist')} (<b>Conceal</b>) makes a <b>Reposition</b> between ruins A and E (2" + 4" = 6") until the Miraculist is within its control range, and uses the <b>Medikit</b> (1AP): 2D3 = 4 wounds back, Miraculist 5/7.`),
  f: () => fo([10, 9], 18, { yaw: 0.2, p: 0.8 }),
});
st({
  ph: PH(3, FP),
  who: 1,
  h: 'The Fighter falls upon the Cherub',
  fn: () => {
    act('ftr', 'E');
    shot('ftr', 'scher', 'Bolt pistol');
    mv('ftr', [[21.75, 10.85]], { max: 7, charge: 1, a: 'Charge' });
    ft('ftr', 'scher');
    dmg('scher', 2);
    vp(1, 1);
    ex('ftr');
  },
  b: () => 
    P(`The ${G26('ftr', 'Fighter')} (<b>Engage</b>) uses all three AP. First he <b>shoots</b> the Cherub (2/5) with his bolt pistol. It has Conceal, but there is no cover inside the stronghold.`) +
    AD(
      [
        ['Fighter · bolt pistol: 4 dice, hits on 3+, damage 3 (critical 4)', 'n4 f2 f2 f1'],
        ['Cherub · saves on 5+', 'n5 f3 f1', 1],
      ],
      'The save blocks the only hit.',
    ) +
    P('So he <b>charges</b> 1.4" (2") and <b>fights</b>:') +
    AD([
      ['Fighter · Flail of Corruption: 5 dice, hits on 3+, damage 4 (critical 5), Brutal, Severe, Shock, Poison: 1 critical and 2 normal successes', 'c6 n4 n3 f2 f1'],
      ['Cherub · Incentiviser: 3 dice, injured: hits on 6+: no success', 'f5 f2 f1'],
    ]) +
    FI(['ftr', 14], ['scher', 2], [['ftr', 'c', 5, 'The Cherub falls before it can strike back.']]) +
    P('2 Sanctifiers incapacitated: kill grade 1 for the Plague Marines (+1VP). The East marker is now within his control range and he controls it. For <b>Desecrate</b> he has no AP left.'),
  f: () => fo([22, 10.8], 14, { yaw: 0.5, p: 0.8 }),
});
st({
  ph: PH(3, FP),
  who: 0,
  h: 'Poison',
  fn: () => {
    act('smira', 'C');
    dmg('smira', 1);
    ex('smira');
  },
  b: () => 
    P(`The ${G26('smira', 'Miraculist')} is activated: her <b>Poison</b> token inflicts 1 damage, 4/7. She changes to <b>Conceal</b> and stays behind the corner of ruin C. Holy light and her miracle are both used up.`),
  f: () => fo('smira', 16, { yaw: 0.2, p: 0.8 }),
});
st({
  ph: PH(3, FP),
  who: 1,
  h: 'The Plaguecaster burns and retreats',
  fn: () => {
    act('mpc', 'C');
    dmg('mpc', 2);
    untok('mpc', 'blaze');
    mv('mpc', [[8.9, 20.4]], { max: 3 });
    ex('mpc');
  },
  b: () => 
    P(`The ${G26('mpc', 'Plaguecaster')} is activated with a Blaze token (♨): D3 = 2 damage, 3/14. His player removes the token and accepts −1 APL for this activation. With <b>Conceal</b> he makes a <b>Reposition</b> of 3" away from the front (injured: Move 3").`),
  f: () => fo('mpc', 18, { yaw: 2.9, p: 0.85 }),
});
st({
  ph: PH(3, FP),
  who: 0,
  h: 'The Assassin goes behind the rubble',
  fn: () => {
    act('sdca', 'C');
    mv('sdca', [[15.2, 12.2]], { max: 6 });
    ex('sdca');
  },
  b: () => 
    P(`The ${G26('sdca', 'Death Cult Assassin')} (<b>Conceal</b>) makes a <b>Reposition</b> of 3.3" (4") behind the heavy rubble G. The Bombardier on the North marker is now in reach for the next Turning Point.`),
  f: () => fo('sdca', 18, { yaw: 0.2, p: 0.8 }),
});
st({
  ph: PH(3, FP),
  who: 1,
  h: 'The Champion waits',
  fn: () => {
    act('cha', 'C');
    ex('cha');
  },
  b: () => 
    P(`The ${G26('cha', 'Champion')} is a target once more and keeps <b>Conceal</b> north of stronghold B.`),
  f: () => fo('cha', 20, { yaw: 2.9, p: 0.85 }),
});
st({
  ph: PH(3, FP),
  who: 0,
  h: 'The Conflagrator moves up',
  fn: () => {
    act('scfl', 'C');
    mv('scfl', [[17.8, 9.9]], { max: 6 });
    ex('scfl');
  },
  b: () => 
    P(`The ${G26('scfl', 'Conflagrator')} (<b>Conceal</b>) makes a <b>Reposition</b> of 3.2" (4") to the north-east corner of ruin E.`),
  f: () => fo('scfl', 20, { yaw: 0.2, p: 0.8 }),
});
st({
  ph: PH(3, FP),
  who: 1,
  h: 'Two shots at the Salvationist',
  fn: () => {
    act('bom', 'E');
    shot('bom', 'ssalv', 'Boltgun', { sv: 4, d: [['Conversion Field', 'Save 4+']] });
    dmg('ssalv', 3);
    tok('ssalv', 'poison');
    shot('bom', 'ssalv', 'Boltgun', { sv: 4, d: [['Conversion Field', 'Save 4+']] });
    ex('bom');
  },
  b: () => 
    P(`The ${G26('bom', 'Bombardier')} (<b>Engage</b>) holds the North marker and shoots twice (<b>Astartes</b>: two Shoot actions, at least one with a boltgun). The Salvationist stands in the open between ruins A and E.`) +
    AD(
      [
        ['Shot 1 · Bombardier · boltgun: 4 dice, hits on 3+, damage 3 (critical 4), Poison, Severe. He has no critical, so Severe turns the 5 into one', 'n5>c:Severe n3 f2 f1'],
        ['Salvationist · saves on 4+ (Conversion Field)', 'n4 f3 f1', 1],
      ],
      'The 4 blocks the normal hit. The critical hit inflicts 3 instead of 4 (SERMON, 4.3" from the Confessor): Salvationist 4/7 and a Poison token.',
    ) +
    AD(
      [
        ['Shot 2 · Bombardier · boltgun', 'c6 f2 f2 f1'],
        ['Salvationist · saves on 4+', 'c6 f2 f1', 1],
      ],
      'The critical save blocks the critical hit.',
    ),
  f: () => fo([10.8, 12.5], 20, { yaw: 3.0, p: 0.85 }),
});
st({
  ph: PH(3, FP),
  who: 0,
  h: 'The South marker is held',
  fn: () => {
    act('sprea1', 'C');
    ex('sprea1');
  },
  b: () => 
    P(`The ${G26('sprea1', 'Preacher')} keeps <b>Conceal</b> and holds the South marker. It is consecrated, so there is nothing else to do there.`),
  f: () => fo('sprea1', 18, { yaw: 0.2, p: 0.8 }),
});
st({
  ph: PH(3, FP),
  who: 1,
  h: 'The Heavy Gunner goes east',
  fn: () => {
    act('hg', 'C');
    mv('hg', [[19.3, 19.5]], { max: 5 });
    mv('hg', [[19.3, 17.3]], { max: 3, a: 'Dash' });
    ex('hg');
  },
  b: () => 
    P(`The ${G26('hg', 'Heavy Gunner')} (<b>Conceal</b>) makes a <b>Reposition</b> of 4.7" (5") and a <b>Dash</b> of 2.2" (3") to the north-west corner of stronghold B. With him, all Plague Marines are expended.`),
  f: () => fo('hg', 20, { yaw: 2.9, p: 0.85 }),
});
st({
  ph: PH(3, FP),
  who: 0,
  h: 'Fire through the door',
  fn: () => {
    act('smiss', 'E');
    mv('smiss', [[19.25, 11.9]], { max: 6 });
    shot('smiss', 'ftr', 'Ministorum flamer');
    dmg('ftr', 7);
    tok('ftr', 'blaze');
    ex('smiss');
  },
  b: () => 
    P(`The ${G26('smiss', 'Missionary')} (<b>Engage</b>) makes a <b>Reposition</b> of 5.5" (6") to the door of stronghold B and burns the Fighter with the Ministorum flamer.`) +
    AD(
      [
        ['Missionary · Ministorum flamer: 4 dice, hits on 2+, damage 4 (critical 4), Saturate, Torrent 2", Blaze', 'c6 n4 n2 f1'],
        ['Fighter · saves on 3+, no cover save (Saturate)', 'n4 f2 f1', 1],
      ],
      'One normal hit blocked. 4 + 4, Disgustingly Resilient rolls 5 and 2: 3 + 4 = 7. Fighter 7/14, and the critical success gives him a <b>Blaze</b> token.',
    ),
  f: () => fo([20.5, 11], 15, { yaw: 0.5, p: 0.8 }),
});
st({
  ph: PH(3, FP),
  who: 1,
  h: 'The Fighter counteracts',
  fn: () => {
    ctr('ftr');
    shot('ftr', 'smiss', 'Bolt pistol');
    dmg('smiss', 3);
  },
  b: () => 
    P(`The Sanctifiers still have three ready operatives, so the Plague Marines may <b>counteract</b>. The ${G26('ftr', 'Fighter')} shoots back. 7 of 14 wounds is not yet injured. A counteraction is not an activation: the Blaze token does nothing.`) +
    AD(
      [
        ['Fighter · bolt pistol: 4 dice, hits on 3+', 'n5 n3 f2 f1'],
        ['Missionary · saves on 5+', 'n5 f2 f1', 1],
      ],
      'One hit blocked, one gets through: 3 damage, Missionary 5/8.',
    ),
  f: () => fo([20.5, 11], 15, { yaw: 0.5, p: 0.8 }),
});
st({
  ph: PH(3, FP),
  who: 0,
  h: 'The Drill Abbot advances',
  fn: () => {
    act('sdrill', 'C');
    mv('sdrill', [[11.4, 5.4], [11.3, 8.4]], { max: 7 });
    ex('sdrill');
  },
  b: () => 
    P(`The ${G26('sdrill', 'Drill Abbot')} (<b>Conceal</b>) makes a <b>Reposition</b> round the west side of ruin E (3" + 3" = 6"). The North marker is his goal for the next Turning Point.`),
  f: () => fo('sdrill', 20, { yaw: 0.2, p: 0.8 }),
});
st({
  ph: PH(3, FP),
  who: 1,
  h: 'The Bombardier counteracts',
  fn: () => {
    ctr('bom');
    shot('bom', 'sdrill', 'Boltgun', { sv: 4, d: [['Conversion Field', 'Save 4+']] });
    dmg('sdrill', 3);
    tok('sdrill', 'poison');
  },
  b: () => 
    P(`The ${G26('bom', 'Bombardier')} takes the next counteraction: a shot at the Drill Abbot, who has left his cover.`) +
    AD(
      [
        ['Bombardier · boltgun: 4 dice, hits on 3+. He has no critical, so Severe turns the 4 into one', 'n4>c:Severe f2 f1 f1'],
        ['Drill Abbot · saves on 4+ (Conversion Field of the Salvationist)', 'n4 f2 f1', 1],
      ],
      'One normal save cannot block a critical hit. 4 damage, 3 with the SERMON: Drill Abbot 4/7 and a Poison token.',
    ),
  f: () => fo([11.5, 12], 20, { yaw: 3.0, p: 0.85 }),
});
st({
  ph: PH(3, FP),
  who: 0,
  h: 'The last two Sanctifiers',
  fn: () => {
    act('sconf', 'C');
    ex('sconf');
    act('sprea2', 'C');
    mv('sprea2', [[10.6, 2.9], [11.2, 4.4]], { max: 6 });
    ex('sprea2');
  },
  b: () => 
    UL([
      `The ${G26('sconf', 'Confessor')} keeps <b>Conceal</b> behind ruin E. The Plague Marines could counteract with the Plaguecaster, the Champion or the Heavy Gunner, but all three have Conceal: they pass.`,
      `The second ${G26('sprea2', 'Preacher')} (<b>Conceal</b>) makes a <b>Reposition</b> of 6" towards the South marker. He is the last ready operative, so nobody can counteract after him.`,
    ]),
  f: { all: 1, d: 36 },
});
st({
  ph: 'TP 3 · End',
  h: 'Score after TP 3',
  fn: () => {
    vp(0, 1);
    vp(1, 2);
  },
  b: () =>
    UL([
      'Nothing new is consecrated: every marker already carries a consecration.',
      'Sacred Ground: South is controlled and consecrated by the Sanctifiers: 1VP. North by the Plague Marines: 1VP. East is controlled by the Plague Marines, but consecrated by the Sanctifiers: nobody scores it.',
      '<b>Seekers</b>: the Bombardier contests the North marker without an enemy in his control range: 1VP. The Heavy Gunner contests no marker.',
      '<b>Targeted for Elimination</b>: neither target was incapacitated, no VP.',
    ]) + P('Sanctifiers 4VP, Plague Marines 5VP.'),
  f: { all: 1, d: 38 },
});
chap('TP 4');
st({
  ph: PH(4, SP),
  h: 'The last card decides the roll-off',
  fn: () => {
    readyAll();
    S.ini = 1;
    cp(1, 1);
    cp(0, 2);
    note('op:bom', 'Target of the Sanctifiers this Turning Point (Targeted for Elimination).');
    note('op:hg', 'Target of the Sanctifiers this Turning Point (Targeted for Elimination).');
    note('op:ftr', 'Seeker this Turning Point (Plague Marine Tac Op).');
    note('op:cha', 'Seeker this Turning Point (Plague Marine Tac Op).');
  },
  b: () =>
    P('Roll-off: Sanctifiers 4, Plague Marines 2.') +
    DI([
      ['Sanctifiers', 'n4'],
      ['Plague Marines: ±3 card, 2 → 5', 'n5'],
    ]) +
    UL([
      'The Plague Marines play the <b>±3</b> card: 2 becomes 5. They win and take the initiative. There are no new cards in TP 4.',
      'Ready: Plague Marines +1CP (7CP), Sanctifiers +2CP (7CP). Ecclesiarchy Texts: 3D6 = 11, no extra CP.',
      '<b>Targeted for Elimination</b>: they name Bombardier, Heavy Gunner and Fighter; the Plague Marines protect their Fighter and choose Bombardier and Heavy Gunner.',
      '<b>Seekers</b>: they name Fighter, Champion and Bombardier; the Sanctifiers, who have plans for the Bombardier\'s marker, choose Fighter and Champion.',
      'Nobody plays a Strategy Ploy.',
    ]),
  f: { all: 1, d: 36 },
});
st({
  ph: PH(4, FP),
  who: 1,
  h: 'Desecrate',
  fn: () => {
    act('ftr', 'E');
    dmg('ftr', 3);
    untok('ftr', 'blaze');
    mkf('e', 'con', 0);
    vp(1, 1);
    shot('ftr', 'smiss', 'Bolt pistol');
    dmg('smiss', 3);
    ex('ftr');
  },
  b: () => 
    P(`The ${G26('ftr', 'Fighter')} (7/14) is activated: his <b>Blaze</b> token inflicts D3 = 3, 4/14: injured. The D6 shows a 5: the token is gone.`) +
    UL([
      '<b>Desecrate</b> (1AP) on the East marker: he controls it and no enemy contests it. The consecration of the Sanctifiers is removed: <b>1VP</b>.',
      '<b>Shoot</b> with the bolt pistol at the Missionary in front of the door:',
    ]) +
    AD(
      [
        ['Fighter · bolt pistol: 4 dice, injured: hits on 4+', 'n5 n4 f2 f1'],
        ['Missionary · saves on 5+', 'n5 f3 f2', 1],
      ],
      'One hit blocked: 3 damage, Missionary 2/8.',
    ),
  f: () => fo([20.5, 11], 15, { yaw: 0.5, p: 0.8 }),
});
st({
  ph: PH(4, FP),
  who: 0,
  h: 'The Assassin strikes',
  fn: () => {
    act('sdca', 'E');
    mv('sdca', [[12.5, 12.3], [12.05, 15.1]], { max: 8, charge: 1, a: 'Charge' });
    ft('sdca', 'bom');
    dmg('bom', 14);
    dmg('sdca', 3);
    vp(0, 2);
    ex('sdca');
  },
  b: () => 
    P(`The ${G26('sdca', 'Death Cult Assassin')} (<b>Engage</b>) <b>charges</b> round the rubble G (3" + 3" = 6" of 8") into the Bombardier on the North marker and <b>fights</b>.`) +
    AD([
      ['Death Cult Assassin · ritual blades: 4 dice, hits on 2+, damage 4 (critical 6): 2 critical and 1 normal success', 'c6 c6 n3 f1'],
      ['Bombardier · fists: 4 dice, hits on 3+, damage 3 (critical 4): 1 normal success', 'n4 f2 f2 f1'],
    ]) +
    FI(
      ['sdca', 8],
      ['bom', 14],
      [
        ['sdca', 'c', 6, 'Disgustingly Resilient rolls a 2: no effect.'],
        ['bom', 'n', 3],
        ['sdca', 'c', 5, 'Disgustingly Resilient rolls a 4: 1 less.'],
        ['sdca', 'n', 4, 'Disgustingly Resilient rolls a 1: no effect.'],
      ],
    ) +
    P('The Bombardier is <b>incapacitated</b>. 2 Plague Marines down: kill grade 2 (+1VP). And he was a target: <b>Targeted for Elimination</b>, +1VP.'),
  f: () => fo([12.5, 15], 16, { yaw: 2.9, p: 0.85 }),
});
st({
  ph: PH(4, FP),
  who: 1,
  h: 'The Heavy Gunner clears the door',
  fn: () => {
    act('hg', 'E');
    mv('hg', [[19.25, 14.9]], { max: 5 });
    shot('hg', 'smiss', 'Plague spewer');
    dmg('smiss', 2);
    ex('hg');
  },
  b: () => 
    P(`The ${G26('hg', 'Heavy Gunner')} (<b>Engage</b>) makes a <b>Reposition</b> of 2.4" (3") along the west wall of stronghold B and burns the Missionary (2/8).`) +
    AD(
      [
        ['Heavy Gunner · plague spewer: 5 dice, hits on 2+, damage 3 (critical 3), Range 7", Saturate, Severe, Torrent 2", Poison', 'c6 n5 n4 n2 f1'],
        ['Missionary · saves on 5+, no cover save (Saturate)', 'n5 f2 f1', 1],
      ],
      'Three hits get through: <b>incapacitated</b>.',
    ) +
    P('3 Sanctifiers down: still kill grade 1, grade 2 needs 4.'),
  f: () => fo([19.5, 13], 16, { yaw: 0.6, p: 0.8 }),
});
st({
  ph: PH(4, FP),
  who: 0,
  h: 'The Conflagrator falls back',
  fn: () => {
    act('scfl', 'C');
    mv('scfl', [[18.0, 9.6], [18.3, 7.0]], { max: 6 });
    ex('scfl');
  },
  b: () => 
    P(`The ${G26('scfl', 'Conflagrator')} (<b>Conceal</b>) makes a <b>Reposition</b> of 4" back to the east side of ruin E, out of reach of the plague spewer. One more loss would give the Plague Marines kill grade 2.`),
  f: () => fo('scfl', 20, { yaw: 0.2, p: 0.8 }),
});
st({
  ph: PH(4, FP),
  who: 1,
  h: 'Entropy out of hiding',
  fn: () => {
    act('mpc', 'E');
    mv('mpc', [[10.1, 18.6]], { max: 3 });
    shot('mpc', 'sdca', 'Entropy');
    dmg('sdca', 3);
    tok('sdca', 'poison');
    mv('mpc', [[8.3, 20.0]], { max: 3, a: 'Dash' });
    ex('mpc');
  },
  b: () => 
    P(`The ${G26('mpc', 'Plaguecaster')} (3/14, injured: Move 3") gets an <b>Engage</b> order: <b>Reposition</b> of 2.2" (3"), <b>Entropy</b> at the Assassin, then a <b>Dash</b> of 2.3" (3") back.`) +
    AD(
      [
        ['Plaguecaster · Entropy: 4 dice, injured: hits on 4+, damage 3 (critical 7), Saturate, Severe, Poison. He has no critical, so Severe turns the 5 into one', 'n5>c:Severe n4 f2 f1'],
        ['Death Cult Assassin · saves on 5+', 'c6 f3 f1', 1],
      ],
      'The critical save blocks the critical hit, the normal one inflicts 3: Assassin 2/8 and a Poison token. She survives.',
    ),
  f: () => fo([11, 17], 18, { yaw: 2.9, p: 0.85 }),
});
st({
  ph: PH(4, FP),
  who: 0,
  h: 'The Drill Abbot desecrates the North',
  fn: () => {
    act('sdrill', 'C');
    dmg('sdrill', 1);
    mv('sdrill', [[11.9, 13.1]], { max: 6, inj: 1 });
    mkf('n', 'con', 0);
    vp(0, 1);
    ex('sdrill');
  },
  b: () => 
    P(`The ${G26('sdrill', 'Drill Abbot')} is activated: Poison inflicts 1 damage, 3/7. Injured, but his own <b>Schola Progenium Disciplinarian</b> lets him ignore that: he keeps his Move of 6". With <b>Conceal</b> he makes a <b>Reposition</b> of 4.7" (5") to the North marker. Nobody contests it: <b>Desecrate</b>, <b>1VP</b>.`),
  f: () => fo([12.5, 14], 16, { yaw: 2.9, p: 0.85 }),
});
st({
  ph: PH(4, FP),
  who: 1,
  h: 'The Champion stays out of it',
  fn: () => {
    act('cha', 'C');
    mv('cha', [[21.0, 17.4]], { max: 5 });
    ex('cha');
  },
  b: () => 
    P(`The ${G26('cha', 'Champion')} (<b>Conceal</b>) makes a short <b>Reposition</b> of 1.6" (2") along the north wall. The North marker is too far away for him. All Plague Marines are expended.`),
  f: () => fo('cha', 20, { yaw: 2.9, p: 0.85 }),
});
st({
  ph: PH(4, FP),
  who: 0,
  h: 'The last five Sanctifiers',
  fn: () => {
    act('sprea1', 'C');
    ex('sprea1');
    act('ssalv', 'C');
    dmg('ssalv', 1);
    ex('ssalv');
    act('smira', 'C');
    dmg('smira', 1);
    ex('smira');
    act('sconf', 'C');
    ex('sconf');
    act('sprea2', 'C');
    ex('sprea2');
  },
  b: () => 
    P('They activate one after another, all with <b>Conceal</b>:') +
    UL([
      `The first ${G26('sprea1', 'Preacher')} holds the South marker.`,
      `The ${G26('ssalv', 'Salvationist')} loses 1 wound to Poison (3/7) and stays.`,
      `The ${G26('smira', 'Miraculist')} does too (3/7).`,
      `The ${G26('sconf', 'Confessor')} and the second ${G26('sprea2', 'Preacher')} wait.`,
    ]) +
    R('No counteraction:', 'the Fighter, the Heavy Gunner and the Plaguecaster have an Engage order, but from where they stand there is no valid target any more. The Champion has Conceal.'),
  f: { all: 1, d: 36 },
});
st({
  ph: 'TP 4 · End',
  h: 'Score after TP 4',
  fn: () => {
    con('n', 0);
    con('e', 1);
    vp(0, 2);
    vp(1, 2);
  },
  b: () =>
    UL([
      '<b>Consecrate</b>: North and East carry no consecration any more, so whoever controls them consecrates them: North the Sanctifiers (Drill Abbot and Assassin), East the Plague Marines (Fighter).',
      'Sacred Ground: Sanctifiers 2VP (South, North), Plague Marines 1VP (East).',
      '<b>Seekers</b>: the Fighter contests the East marker, no enemy is within his control range: 1VP. The Champion contests no marker.',
    ]) + P('Sanctifiers 9VP, Plague Marines 8VP.'),
  f: { all: 1, d: 38 },
});
chap('End of the battle');
st({
  ph: 'End of the battle',
  h: 'Primary Ops and result',
  fn: () => {
    vp(0, 1);
    vp(0, 3);
    vp(1, 2);
  },
  b: () =>
    UL([
      'Kill Op at the end: Sanctifiers kill grade 2 (2 kills), Plague Marines kill grade 1 (3 kills): +1VP for the Sanctifiers.',
      'Primary Ops revealed: the Sanctifiers chose the Crit Op (Sacred Ground scored 6VP, the most one op can give): +3VP. The Plague Marines chose their Tac Op (Seekers scored 3VP): +2VP.',
    ]) +
    P('<b>Result: Sanctifiers 13VP, Plague Marines 10VP.</b>') +
    R('What made the difference:', 'the Sanctifiers spread over all three markers, traded their cheap operatives for the Plague Marines\' tough ones, and each consecration counted again every Turning Point.'),
  f: { all: 1, d: 38 },
});

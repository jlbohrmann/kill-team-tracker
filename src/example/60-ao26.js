/* example/60-ao26: Approved Ops 2026: Sanctifiers vs Plague Marines, Crit Op Sacred Ground, Volkus map 1 of 2026 */
/* ---------- Sanctifier datacards (own summaries of the official team rules) ---------- */
const SNHF = WP('Hand flamer', 4, 3, '3/3', 'Range 6", Saturate, Torrent 1", Blaze');
const SN = (n, w, wp, ab, x) => Object.assign({ n: 'Sanctifier ' + n, apl: 2, mv: 6, sv: 5, w, base: '25 mm', wp, ab }, x || {});
DC.sconf = SN('Confessor', 10, [WP('Mace of Censure', 4, 3, '5/5', 'Brutal, Shock')], [
  ['Commanding Declamation', 'Once per battle, when an enemy visible to and within 6" would perform an action: roll a D6; if it is higher than its APL, it cannot perform that action this activation.'],
  ['Lead the Procession', 'From TP 2, as ORATOR: after its Charge, Fall Back or Reposition, Sanctifiers that benefit from the SERMON and see it can make a free move of up to 3".'],
], { base: '32 mm' });
DC.scher = SN('Cherub', 5, [WP('Incentiviser', 3, 5, '1/3', 'Shock')], [
  ['Cherub', 'Counts 1 APL less for controlling markers. With a Conceal order and in cover it cannot be a valid target (except within 2").'],
  ['Fly', 'Instead of moving for Charge, Fall Back or Reposition, remove it and set it up wholly within 7" horizontally (no extra 2" for a Charge); not within control range of an enemy unless it charges.'],
  ['Incentivise (1AP)', 'Another Sanctifier (not Confessor, Death Cult Assassin, Miraculist or ORATOR) visible and within 2" gets +1 APL until the end of its next activation.'],
], { mv: 7 });
DC.scfl = SN('Conflagrator', 7, [WP('Twin hand flamers (focused)', 4, 2, '3/3', 'Range 6", Saturate, Torrent 2", Blaze'), WP('Gun butts', 4, 4, '2/3')], [['Sanctification Rack', 'Can throw a Sanctification Orb even without the equipment, in addition to the once per Turning Point.']]);
DC.sdca = SN('Death Cult Assassin', 8, [WP('Throwing knives', 4, 3, '2/5', 'Range 6", Silent'), WP('Ritual blades', 4, 2, '4/6')], [['Bladed Stance', 'When fighting or retaliating, one success can be resolved first, to block.']], { apl: 3 });
DC.sdrill = SN('Drill Abbot', 7, [WP('Great hammer', 4, 4, '4/4', 'Brutal, Shock')], [['Null Skull', 'Enemies within 4" cannot have their APL increased.']]);
DC.smira = SN('Miraculist', 7, [WP('Holy light', 4, 2, '4/3', 'Range 8", Devastating 3, Limited 1, Piercing 1, Saturate, Blaze'), WP('Fists', 2, 5, '1/2')], [
  ['Miracle', 'The first time she would be incapacitated, she is not: 1 wound left, cannot be incapacitated for the rest of the action, all remaining attack dice are discarded, then a free Dash or Fall Back (max. 3").'],
], { sv: 4 });
DC.smiss = SN('Missionary', 8, [WP('Ministorum flamer', 4, 2, '4/4', 'Range 8", Saturate, Torrent 2", Blaze'), WP('Brazier of holy fire', 4, 2, '4/4', 'Range 4", Saturate, Torrent 1", Blaze')], [['Spread the Word', 'More than 6" from other friendly operatives: its weapons have Severe.']]);
DC.spers = SN('Persecutor', 7, [SNHF, WP('Eviscerator', 4, 4, '5/6', 'Brutal')], [
  ['Merciless Castigation', 'The first Fight action in each activation: if neither it nor the enemy is incapacitated, it can fight again at once for free, against the same enemy.'],
  ['Fanatical Retribution', 'If it is incapacitated in a Fight action, it can strike once more with an unresolved success first.'],
]);
DC.sprea1 = SN('Preacher', 7, [WP('Hand flamer', 4, 2, '3/3', 'Range 6", Saturate, Torrent 1", Blaze'), WP('Chainsword', 4, 4, '4/5')], [['Defend the Faith', 'While it controls an objective marker, it benefits from the SERMON.']]);
DC.sprea2 = DC.sprea1;
DC.ssalv = SN('Salvationist', 7, [WP('Soulstave', 3, 5, '2/3')], [
  ['Medikit (1AP)', 'A friendly Sanctifier within its control range regains up to 2D3 wounds. Not within control range of an enemy.'],
  ['Conversion Field', 'A shooter more than 6" away shooting a Sanctifier within 6" of it: Save 1 better.'],
]);
const SNW = [
  ['Ministorum Sermon', 'sermon', 'Faction rule · Sanctifiers', 'STRATEGIC GAMBIT: one Sanctifier becomes the ORATOR (the Confessor, while he lives). Sanctifiers within 3" of the ORATOR (6" if it is the Confessor), or activated there, benefit from the SERMON: Normal and Critical Dmg of 4 or more inflicts 1 less damage on them.'],
  ['SERMON', 'sermk', 'Faction rule · Sanctifiers', 'Sanctifiers within 3" of the ORATOR (6" for the Confessor): Normal and Critical Dmg of 4 or more inflicts 1 less damage on them.'],
  ['Blaze', 'blaze', 'Weapon rule · Sanctifiers', 'If the weapon inflicts damage with a critical success, the target gains a Blaze token. When an operative with a Blaze token is activated, it suffers D3 damage; then its player either rolls a D6 (token removed on 3+) or takes −1 APL for that activation to remove it.'],
  ['Fly', 'fly', 'Ability · Cherub', 'Instead of moving for Charge, Fall Back or Reposition, the Cherub is removed and set up wholly within 7" horizontally of where it was: walls and terrain do not matter.'],
  ['Miracle', 'mirac', 'Ability · Miraculist', 'The first time she would be incapacitated, she is not: 1 wound left, all remaining attack dice are discarded, then a free Dash or Fall Back (max. 3").'],
  ['Zealous Persecution', 'zealp', 'Strategy Ploy · Sanctifiers · 1CP', 'Until the end of the Turning Point: a Sanctifier that fights in an activation in which it charged has Lethal 5+ on its melee weapons.'],
  ['Merciless Castigation', 'mercc', 'Ability · Persecutor', 'The first Fight action in each activation: if neither side is incapacitated, it fights again at once for free, against the same enemy.'],
  ['Redeemed Through Fire', 'redft', 'Firefight Ploy · Sanctifiers · 1CP', 'When a Sanctifier with a Blaze weapon is incapacitated: each enemy visible to and within 2" of it gains a Blaze token.'],
  ['Ecclesiarchy Texts', 'eccl', 'Faction equipment · Sanctifiers', "In the Ready step of each Strategy phase, roll 3D6: if the result is less than the ORATOR's remaining wounds, gain 1CP. The ORATOR is chosen later, in the Gambit step, so this does nothing in TP 1."],
  ['Purity Seals', 'spur', 'Faction equipment · Sanctifiers', 'Once per Turning Point, when a Sanctifier shoots or fights and you roll two or more fails: discard one of them to retain another as a normal success.'],
  ['Medikit', 'medik', 'Unique action · Salvationist · 1AP', 'A friendly Sanctifier within its control range regains up to 2D3 lost wounds.'],
  ['Defend the Faith', 'deff', 'Ability · Preacher', 'While it controls an objective marker, it benefits from the SERMON.'],
  ['Targeted for Elimination', 'tfe', 'Tac Op · Seek & Destroy · Approved Ops 2026', 'STRATEGIC GAMBIT in each Turning Point after the first: pick three enemy operatives; your opponent picks two of them as your targets. 1VP whenever you incapacitate a target. Revealed the first time you use the gambit.'],
  ['Seekers', 'seek', 'Tac Op · Security · Approved Ops 2026', 'STRATEGIC GAMBIT in each Turning Point after the first: pick three friendly operatives; your opponent picks two of them as your seekers. At the end of each Turning Point, 1VP for each objective marker contested by a seeker that is not within control range of an enemy.'],
  ['Desecrate', 'desec', 'Mission action · Sacred Ground · 1AP', 'A marker the operative controls that the enemy consecrated is no longer consecrated: 1VP. Not in TP 1, not if an enemy contests the marker, not within control range of an enemy.'],
  ['initiative card', 'inic', 'Approved Ops 2026', 'Re-roll, ±1, ±2, ±3. After the roll-off, starting with the player who is losing, players alternate playing a card or passing until both pass. ±x changes your result up or down by x. A tie goes to the player who does not currently have the initiative. The loser of the roll-off gains the card with the number of the Turning Point (not in TP 4).'],
];
const SNFAC = [
  ['Ministorum Sermon', 'Strategic gambit: the Confessor is the ORATOR. Sanctifiers within 6" of him benefit from the SERMON: damage of 4 or more against them is 1 less.'],
  ['Blaze', 'A critical success with a Blaze weapon gives a Blaze token: D3 damage whenever the operative is activated, until removed (D6 3+, or −1 APL).'],
  ['Kill team', '1 Confessor, 1 Cherub and 9 more: Conflagrator, Death Cult Assassin, Drill Abbot, Miraculist, Missionary, Persecutor, 2 Preachers, Salvationist. 11 operatives, so the Plague Marines need 2, 4, 7, 9 and 11 kills.'],
];
const SACRED = '<b>Crit Op Sacred Ground:</b> at the end of each Turning Point after the first, each marker your operatives control that is not consecrated becomes consecrated by you. Then 1VP for each marker you control that you consecrated. <b>Desecrate</b> (1AP, not in TP 1) removes the enemy\'s consecration from a marker you control: 1VP.';
scenario('ao26', {
  n: 'Approved Ops 2026: Sanctifiers vs Plague Marines (Sacred Ground)',
  mode: 'pvp',
  pack: 'ao26',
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
  fac: [SNFAC, SCN.pvp.fac[1]],
  mkd: { or: ['Objective marker', 'One of the three markers of the 2026 map 1: South in Sanctifier territory, North in Plague Marine territory, East on the centreline inside stronghold B. ' + SACRED] },
  ctl: o => DC[o.id].apl + (o.id === 'icn' ? 1 : 0) - (o.id === 'scher' ? 1 : 0),
  mkInfo: (m, s) => `<p>${s.con ? '<b>Consecrated by ' + esc(SIDE[s.con - 1].n) + '.</b> ' : 'Not consecrated. '}${SACRED}</p>`,
  legend: '✠ ORATOR · ♨ Blaze · ☣ Poison',
  cp: [2, 2],
});
exw(...SNW);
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
      'What is new in 2026: a roll-off for the initiative in <b>every</b> Turning Point, changed by <b>initiative cards</b>; the Primary Op as a required secret gambit in TP 1; equipment and operatives are set up alternately.',
      'The Sanctifiers bring the <b>Ministorum Sermon</b> and <b>Blaze</b>; the Plague Marines <b>Poison</b> and Disgustingly Resilient (as in the 2025 example).',
      'Dice results are made up, but resolved by the rules. TP 1 and TP 2 are shown action by action, TP 3 and TP 4 in short. The official rules are binding.',
    ]),
  f: { all: 1, d: 38, yaw: 0, p: 1.0 },
});
st({
  h: 'Mission: Crit Op Sacred Ground',
  fn: () => S.mk.forEach(k => ring(k.x, k.y, BR + 1, null, '#e9d77a')),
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
      `Equipment, chosen in secret: ${SB(0)} Sanctification Orbs, Purity Seals, Ecclesiarchy Texts and Imperial Cult Symbols; ${SB(1)} Blight Grenades, Plague Rounds, Frag Grenade and Krak Grenade. In 2026 equipment that is set up before the battle is placed <b>item by item</b>, alternately; here nobody has any.`,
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
    P('In 2026 there is a roll-off in TP 1 too, and ties are not re-rolled. Plague Marines 4, Sanctifiers 2.') +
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
  h: 'Both teams move up',
  fn: () => {
    act('ftr', 'C');
    mv('ftr', [[19.2, 16.9]], { max: 5 });
    ex('ftr');
    act('sconf', 'C');
    mv('sconf', [[15.2, 7.2]], { max: 6 });
    ex('sconf');
    act('cha', 'C');
    mv('cha', [[22.6, 17.0]], { max: 5 });
    ex('cha');
    act('spers', 'C');
    mv('spers', [[11.2, 7.4]], { max: 6 });
    ex('spers');
    act('hg', 'C');
    mv('hg', [[14.6, 19.9]], { max: 5 });
    ex('hg');
    act('sdca', 'C');
    mv('sdca', [[22.0, 7.4]], { max: 6 });
    ex('sdca');
    act('mpc', 'C');
    mv('mpc', [[10.6, 18.0]], { max: 5 });
    ex('mpc');
    act('scfl', 'C');
    mv('scfl', [[20.3, 3.6], [18.6, 6.8]], { max: 6 });
    ex('scfl');
    act('bom', 'C');
    mv('bom', [[9.03, 17.78]], { max: 5 });
    ex('bom');
    act('sdrill', 'C');
    mv('sdrill', [[14.0, 4.8]], { max: 6 });
    ex('sdrill');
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
    P('The players keep alternating; all with Conceal. In short:') +
    UL([
      `${SB(1)}: the ${G26('ftr', 'Fighter')} and the ${G26('cha', 'Champion')} head for stronghold B, the ${G26('hg', 'Heavy Gunner')} waits behind ruin D, the ${G26('mpc', 'Plaguecaster')} and the ${G26('bom', 'Bombardier')} cover the North marker from the west.`,
      `${SB(0)}: the ${G26('sconf', 'Confessor')} moves up behind ruin E, so that his 6" SERMON covers the middle. The ${G26('spers', 'Persecutor')} waits west of E, the ${G26('sdca', 'Death Cult Assassin')} and the ${G26('scfl', 'Conflagrator')} go east towards B, the ${G26('sdrill', 'Drill Abbot')}, ${G26('smira', 'Miraculist')} and ${G26('ssalv', 'Salvationist')} follow. Missionary and the second Preacher stay in the drop zone.`,
      'Since the Sanctifiers have five more operatives, their last five activate one after another once all Plague Marines are expended.',
    ]),
  f: { all: 1, d: 36 },
});
/* ---- TP 2 ---- */
chap('TP 2');
st({
  ph: PH(2, SP),
  h: 'A tie, and a card for the Sanctifiers',
  fn: () => {
    readyAll();
    S.ini = 1;
    cp(1, 1);
    cp(0, 2);
    cp(0, 1);
    cp(0, -1);
    ply(0, 'S', 'Zealous Persecution', 'zealp');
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
    dmg('icn', 6);
    dmg('spers', 3);
    tok('spers', 'poison');
    dmg('icn', 8);
    ex('spers');
    vp(0, 1);
    note('op:spers', '4/7 and a Poison token.');
  },
  b: () =>
    P(`The ${G26('spers', 'Persecutor')} starts within 6" of the Confessor, so he benefits from the SERMON for this whole activation. He gets an <b>Engage</b> order and <b>charges</b> 7.9" (8") between ruin C and the heavy rubble G into the Icon Bearer. Eviscerator: 4 dice, hits on 4+, damage 5 (critical 6), Brutal: the Icon Bearer can only block with critical successes. <b>Zealous Persecution</b> gives Lethal 5+: 5s count as critical successes.`) +
    DI([
      ['Fight 1 · Persecutor · eviscerator: 4 dice, hits on 4+, damage 5 (critical 6), Brutal. Lethal 5+ makes the 5 a critical too: 2 critical and 1 normal success', 'c6 c5 n4 f2'],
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
    DI([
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
    ply(0, 'F', 'Redeemed Through Fire', 'redft');
    tok('mpc', 'blaze');
    ex('mpc');
  },
  b: () =>
    P(`The ${G26('mpc', 'Plaguecaster')} gets an <b>Engage</b> order and, without moving, casts <b>Entropy</b> at the Persecutor, 1.8" away: 4 dice, hits on 3+, damage 3 (critical 7), Saturate, Severe, Poison. The Persecutor is 7.7" from the Confessor now: no SERMON.`) +
    DI(
      [
        ['Plaguecaster · Entropy: 4 dice, hits on 3+, damage 3 (critical 7), Saturate, Severe, Poison. He has no critical, so Severe turns the 5 into one', 'c5 n4 f2 f1'],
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
    DI(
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
    mv('smira', [[11.16, 7.35]], { max: 3, a: 'Miracle: Dash' });
    ex('bom');
    note('op:smira', '1/7 and Poison. Miracle used.');
  },
  b: () =>
    P(`The ${G26('bom', 'Bombardier')} (a seeker) moves 3.2" (4") to the North marker, where the Icon Bearer fell, and shoots the Miraculist with his boltgun: 4 dice, hits on 3+, damage 3 (critical 4), Poison, Severe.`) +
    DI(
      [
        ['Bombardier · boltgun: 4 dice, hits on 3+, damage 3 (critical 4), Poison, Severe', 'c6 n5 n3 f2'],
        ['Miraculist · saves on 4+', 'f3 f2 f1', 1],
      ],
      'Nothing blocked. She is 4.2" from the Confessor, so the SERMON makes the critical hit 3 instead of 4; with the two normal hits that is 9 damage against her 7 wounds.',
    ) +
    R('Miracle:', 'the first time she would be incapacitated, she is not: 1 wound left, all remaining attack dice are discarded, then a free <b>Dash</b>. She runs back behind ruin E. The Poison token stays: it will cost her 1 wound when she is next activated.'),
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
  h: 'The rest of TP 2',
  fn: () => {
    ['cha', 'hg'].forEach(id => {
      act(id, 'C');
      ex(id);
    });
    ['sconf', 'sdca', 'scfl', 'sdrill', 'ssalv', 'smiss', 'sprea1', 'sprea2'].forEach(id => {
      act(id, 'C');
      ex(id);
    });
  },
  b: () =>
    UL([
      'The Champion and the Heavy Gunner (the Sanctifiers\' targets) stay out of sight with Conceal; their turn comes when the Sanctifiers are closer.',
      'The remaining Sanctifiers hold their positions with Conceal: the Preacher keeps the South marker, the Confessor stays out of the Plague Marines\' line of sight.',
    ]),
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
  h: 'TP 3 in short',
  fn: () => {
    readyAll();
    S.ini = 0;
    cp(0, 1);
    cp(1, 2);
    heal('smira', 4);
    dmg('smira', 1);
    dmg('mpc', 2);
    untok('mpc', 'blaze');
    dmg('scher', 5);
    vp(1, 1);
    tok('ftr', 'blaze');
    dmg('ftr', 7);
    vp(1, 2);
    vp(0, 1);
  },
  b: () =>
    UL([
      'Roll-off: Sanctifiers 1, Plague Marines 3. The Sanctifiers are losing and play the <b>±2</b> card: 3. A tie, and this time the Sanctifiers do not have the initiative: they win. The Plague Marines gain the <b>±3</b> card.',
      'The Salvationist reaches the Miraculist and uses its <b>Medikit</b>: 2D3 = 4 wounds back (5/7). When she is activated, her Poison token costs her 1 wound (4/7); she stays behind ruin E.',
      'The Plaguecaster is activated: Blaze inflicts D3 = 2 (3/14). The Plague Marine player removes the token by taking −1 APL for this activation; he retreats.',
      'The Fighter charges the Cherub on the East marker and kills it. 2 kills: kill grade 1 for the Plague Marines (+1VP). He now controls the marker.',
      'The Missionary comes up to the door of stronghold B and burns the Fighter with his Ministorum flamer (Torrent): a critical success gives him a Blaze token, 7 damage in total (7/14).',
      'End of TP 3: South still Sanctifier (1VP). East is controlled by the Plague Marines but was consecrated by the Sanctifiers: nobody scores it. North: Plague Marines (1VP). Seekers: the Bombardier on North (1VP).',
    ]),
  f: { all: 1, d: 36 },
});
chap('TP 4');
st({
  ph: PH(4, SP),
  h: 'TP 4 in short',
  fn: () => {
    readyAll();
    S.ini = 1;
    dmg('ftr', 3);
    untok('ftr', 'blaze');
    mkf('e', 'con', 0);
    vp(1, 1);
    dmg('bom', 14);
    vp(0, 2);
    mkf('n', 'con', 0);
    vp(0, 1);
    con('n', 0);
    con('e', 1);
    vp(0, 2);
    vp(1, 2);
  },
  b: () =>
    UL([
      'Roll-off: Plague Marines 2, Sanctifiers 4. The Plague Marines play the <b>±3</b> card: 5. They win and take the initiative (no new cards in TP 4).',
      'The Fighter is activated: Blaze inflicts 3 (4/14), the D6 roll of 5 removes the token. He uses <b>Desecrate</b> on the East marker: the Sanctifiers\' consecration is gone, 1VP for the Plague Marines.',
      'Targets for TP 4: the Plague Marines leave the Bombardier and the Heavy Gunner as targets. The Conflagrator burns the Bombardier on the North marker (twin hand flamers, 8 damage), then the Death Cult Assassin finishes him with her ritual blades: 2 Plague Marines down, kill grade 2 (+1VP), and a target (+1VP, Targeted for Elimination).',
      'The Drill Abbot now controls the North marker with nobody contesting it: <b>Desecrate</b>, 1VP.',
      'End of TP 4: North and East are not consecrated, so they become consecrated by whoever controls them: North by the Sanctifiers, East by the Plague Marines. Sacred Ground: Sanctifiers 2VP (South, North), Plague Marines 1VP (East). Seekers: the Fighter on the East marker, no enemy within his control range: 1VP.',
    ]),
  f: { all: 1, d: 36 },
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
      'Kill Op at the end: Sanctifiers kill grade 2, Plague Marines kill grade 1: +1VP for the Sanctifiers.',
      'Primary Ops revealed: the Sanctifiers chose the Crit Op (Sacred Ground scored 6VP, the most one op can give): +3VP. The Plague Marines chose their Tac Op (Seekers scored 3VP): +2VP.',
    ]) +
    P('<b>Result: Sanctifiers 13VP, Plague Marines 10VP.</b>') +
    R('What made the difference:', 'the Sanctifiers spread over all three markers, traded their cheap operatives for the Plague Marines\' tough ones, and each consecration counted again every Turning Point.'),
  f: { all: 1, d: 38 },
});

/* example/70-prelim: Preliminary Ops (Core Book): Sanctifiers vs Goremongers, Crit Op Transmission, on Volkus map 2 of 2025 */
DC.srel = SNC('reli');
const TRANS = '<b>Crit Op Transmission:</b> with <b>Initiate Transmission</b> (1AP, from TP 2, not within control range of an enemy) a marker the operative controls is transmitting until the start of the next Turning Point. At the end of each Turning Point after the first: 1VP if you control any transmitting markers, 1VP more if you control more of them than your opponent. It does not matter who started the transmission.';
scenario('prelim', {
  n: 'Preliminary Ops: Sanctifiers vs Goremongers (Transmission)',
  mode: 'pvp',
  pack: 'prelim',
  crit: 'Transmission',
  teams: ['sanctifiers', 'goremonger'],
  ops2: ['Transmission'],
  lay: {
    /* the terrain of ao25-volkus-2 */
    p: [
      ['A', 20.0, 8.0, 0],
      ['B', 10.0, 16.0, 180],
      ['C', 8.25, 5.25, 270],
      ['D', 22.125, 15.875, 0],
      ['E', 11.5, 5.75, 90],
      ['F', 18.75, 16.375, 270],
      ['G', 10.5, 15.5, 90],
      ['H', 23.5, 1.375, 90],
      ['I', 16.0, 17.0, 0],
      ['J', 14.875, 1.25, 90],
      ['K', 16.375, 21.0, 90],
      ['L', 7.25, 18.0, 90],
      ['M', 22.875, 9.5, 90],
      ['N', 13.125, 18.5, 90],
    ],
    zn: [
      [0, 0, 15, 22, 0, 't'],
      [15, 0, 30, 22, 1, 't'],
      [0, 0, 6, 22, 0, 'd'],
      [24, 0, 30, 22, 1, 'd'],
    ],
    cl: [15, 0, 15, 22],
  },
  side: sides(['Sanctifiers', 'SAN'], ['Goremongers', 'GM']),
  ops: [
    ['sconf', 0, 'CNF', 5.3, 10.4],
    ['scher', 0, 'CHR', 5.4, 11.7],
    ['scfl', 0, 'CFL', 5.4, 9.2],
    ['sdca', 0, 'DCA', 4.2, 12.2],
    ['sdrill', 0, 'DRL', 4.2, 1.3],
    ['smira', 0, 'MIR', 4.2, 11.0],
    ['smiss', 0, 'MIS', 5.4, 20.8],
    ['spers', 0, 'PER', 4.2, 9.8],
    ['sprea1', 0, 'PRE', 5.4, 1.4],
    ['srel', 0, 'REL', 3.0, 9.4],
    ['ssalv', 0, 'SLV', 3.0, 10.5],
    ['gher', 1, 'HER', 24.8, 12.0],
    ['gas1', 1, 'AS1', 24.8, 3.95],
    ['gas2', 1, 'AS2', 26.1, 11.3],
    ['gbt', 1, 'BT', 25.9, 12.6],
    ['gimp', 1, 'IMP', 26.2, 9.9],
    ['ginc', 1, 'INC', 24.8, 20.8],
    ['gskc', 1, 'SKC', 24.8, 14.6],
    ['gstk', 1, 'STK', 24.8, 19.4],
  ],
  mk: [
    { id: 'c', c: 'or', x: 15.0, y: 10.4, lb: 'Centre' },
    { id: 's', c: 'or', x: 14.0, y: 3.6, lb: 'South' },
    { id: 'n', c: 'or', x: 16.4, y: 18.9, lb: 'North' },
  ],
  fac: [
    facs('sanctifiers').concat([['Kill team', '1 Confessor, 1 Cherub and 9 more: Conflagrator, Death Cult Assassin, Drill Abbot, Miraculist, Missionary, Persecutor, Preacher, Reliquant, Salvationist. 11 operatives, so the Goremongers need 2, 4, 7, 9 and 11 kills.']]),
    facs('goremonger').concat([['Kill team', '1 Blood Herald and 7 more operatives: 2 Aspirants, Bloodtaker, Impaler, Inciter, Skullclaimer, Stalker. 8 operatives, so the Sanctifiers need 2, 3, 5, 6 and 8 kills.']]),
  ],
  mkd: { or: ['Objective marker', 'Placed by the players: the first on the centreline, then one in each territory, within 3" of the centreline. ' + TRANS] },
  ctl: o => DC[o.id].apl + (o.tok.includes('apl') ? 1 : 0) - (o.id === 'scher' || o.tok.includes('stun') ? 1 : 0),
  mkInfo: (m, s) => `<p>${s.tx ? '<b>Transmitting</b> until the start of the next Turning Point. ' : 'Not transmitting. '}${TRANS}</p>`,
  legend: 'orator blaze doused g2',
  cp: [2, 2],
});
const GP = (id, t) => LK('op:' + id, t || (O(id) || { sh: id }).sh);
const trm = m => mkf(m, 'tx', 1);
/* ---- Setup ---- */
chap('Setup');
st({
  ph: 'Before the battle',
  h: 'Preliminary Ops: Sanctifiers against Goremongers',
  fn: () => S.ops.forEach(o => o.s === 1 && gt(o.id, 1)),
  b: () =>
    P(`The <b>Preliminary Ops</b> of the Core Book are the simplest way to play a full game: only a <b>Crit Op</b> and the <b>Kill Op</b>, no Tac Op, no Primary Op, no Scouting and no initiative cards. The ${SB(0)} (red), zealots with flamers and a fiery preacher, meet the ${SB(1)} (blue), cultists of Khorne with blood-filled tanks on their backs.`) +
    HOWTO +
    UL([
      'The players pick one of the killzone maps before the battle. Here it is the terrain of <b>Volkus map 2</b> of 2025; the objective markers are placed by the players.',
      'Both teams use nearly all their faction rules and faction equipment. Every coloured term can be tapped.',
      'Dice results are made up, but resolved by the rules. Every activation and every counteraction is told in its order. The official rules are binding.',
    ]),
  f: { all: 1, d: 38, yaw: 0, p: 1.0 },
});
st({
  h: 'Mission: Crit Op Transmission',
  fn: () => {
    S.mk.forEach(k => ring(k.x, k.y, BR + 1, null, '#e9d77a'));
    S.ini = 0;
  },
  b: () =>
    P('Roll-off: Sanctifiers 5, Goremongers 2. The Sanctifiers take the <b>initiative</b>, roll the D3 for the Crit Op (a 3: <b>Transmission</b>) and later pick the western drop zone.') +
    R('Objective markers:', 'the player <b>without</b> the initiative places the first one on the centreline, more than 2" from the neutral edges: the Goremongers put <b>Centre</b> between the strongholds. Then each player places one, initiative first, wholly in different territories, within 3" of the centreline, more than 5" from other markers and more than 2" from the neutral edges: the Sanctifiers <b>South</b>, the Goremongers <b>North</b>.') +
    R('Transmission:', '<b>Initiate Transmission</b> (1AP, from TP 2) on a marker the operative controls, not within control range of an enemy. At the end of each Turning Point after the first: 1VP if you control any transmitting markers, 1VP more if you control more of them than your opponent.') +
    R('Kill Op:', 'against 8 Goremongers the Sanctifiers need 2, 3, 5, 6 and 8 kills, against 11 Sanctifiers the Goremongers need 2, 4, 7, 9 and 11. Each new kill grade scores 1VP, the higher grade at the end 1VP more.'),
  f: { all: 1, d: 38, yaw: 0, p: 1.15 },
});
st({
  h: 'The two kill teams',
  b: () =>
    P(`${SB(0)} (11): ${GP('sconf', 'Confessor')}, ${GP('scher', 'Cherub')}, ${GP('scfl', 'Conflagrator')}, ${GP('sdca', 'Death Cult Assassin')}, ${GP('sdrill', 'Drill Abbot')}, ${GP('smira', 'Miraculist')}, ${GP('smiss', 'Missionary')}, ${GP('spers', 'Persecutor')}, ${GP('sprea1', 'Preacher')}, ${GP('srel', 'Reliquant')} and ${GP('ssalv', 'Salvationist')}. Many and fragile, deadly within 6".`) +
    P(`${SB(1)} (8): ${GP('gher', 'Blood Herald')}, two ${GP('gas1', 'Aspirants')}, ${GP('gbt', 'Bloodtaker')}, ${GP('gimp', 'Impaler')}, ${GP('ginc', 'Inciter')}, ${GP('gskc', 'Skullclaimer')} and ${GP('gstk', 'Stalker')}. Move 7", 10-11 wounds, at their best in melee.`) +
    R('Ministorum Sermon:', 'the Confessor is the <b>ORATOR</b> (✠). Sanctifiers within 6" of him benefit from the <b>SERMON</b>: Normal and Critical Dmg of 4 or more inflicts 1 less damage on them.') +
    R('Blaze:', 'a critical success with a Blaze weapon gives a Blaze token (♨): D3 damage at each activation until it is removed.') +
    R('Gore Tanks:', 'all Goremongers start half full (●○). A kill close by fills the tank by one level, each <b>Sanguavitae</b> rule empties it by one.') +
    R('Runes of Khorne:', 'a Goremonger never loses more than 8 wounds in one Shoot action.'),
  f: { all: 1, d: 38 },
});
st({
  h: 'Equipment and setting up',
  fn: () => {
    S.ops.forEach(o => put(o.id, o.x, o.y));
    eqAdd({ id: 'totem', t: 'mkr', k: 'totem', c: '#8a2a22', l: 'Gory Totem', x: 17.7, y: 12.2 });
    eqAdd({ id: 'cad', t: 'mkr', k: 'cadaver', c: '#6e3b2a', l: 'Bloody Cadaver', x: 27.0, y: 12.6, h: 0.4 });
    ring(17.7, 12.2, around(3), '3"', '#41a9c9');
    note('eq:totem', 'More than 2" from the Centre marker. Sanctifiers within 3" of it cannot re-roll attack dice.');
    note('eq:cad', 'In the drop zone, beside the Bloodtaker, who will pick it up.');
  },
  b: () =>
    P('Both choose four faction equipment options in secret:') +
    UL([
      `${SB(0)}: Sanctification Orbs, Purity Seals, Ecclesiarchy Texts and Imperial Cult Symbols.`,
      `${SB(1)}: ${LK('eq:totem', 'Gory Totem')}, ${LK('eq:cad', 'Bloody Cadaver')}, Chaos Sigil and Wrist Chains. Totem and Cadaver are markers: set up before the battle, wholly within Goremonger territory and more than 2" from other markers. The Totem guards the way to the Centre marker: enemies within 3" of it cannot re-roll their attack dice.`,
    ]) +
    P('Then the players set up a third of their kill team at a time, alternately, initiative first, wholly within their drop zone and with a Conceal order.'),
  f: { all: 1, d: 38, yaw: 0, p: 1.0 },
});
/* ---- TP 1 ---- */
chap('TP 1');
st({
  ph: PH(1, SP),
  h: 'The Sermon begins',
  fn: () => {
    S.ini = 1;
    cp(0, 1);
    cp(1, 1);
    gt('gbt', 2);
    tok('sconf', 'orator');
    note('op:sconf', 'ORATOR (✠): Sanctifiers within 6" benefit from the SERMON.');
    note('op:gbt', 'Gore Tank full: he controls the Bloody Cadaver in the Ready step.');
  },
  b: () =>
    DI([
      ['Goremongers', 'n6'],
      ['Sanctifiers', 'f3'],
    ]) +
    UL([
      'The Goremongers win the roll-off and take the <b>initiative</b>.',
      `Ready: each player gains 1CP (3CP each). <b>Bloody Cadaver</b>: the ${GP('gbt', 'Bloodtaker')} controls it, so his Gore Tank goes up to full (●●). Ecclesiarchy Texts needs an ORATOR in the Ready step, and there is none yet.`,
      'Gambits: the Sanctifiers use <b>Ministorum Sermon</b> (free): the Confessor is the ORATOR (✠). Nobody buys a Strategy Ploy: the teams are still too far apart, and unused CP are kept.',
    ]),
  f: { all: 1, d: 36 },
});
st({
  ph: PH(1, FP),
  who: 1,
  h: 'Blood for the Skullclaimer',
  fn: () => {
    act('gbt', 'C');
    gt('gbt', 1);
    gt('gskc', 2);
    eqDel('cad');
    tok('gbt', 'cad');
    ex('gbt');
    note('op:gbt', 'Carries the Bloody Cadaver (✚): his Gore Tank goes up in every Ready step.');
  },
  b: () =>
    P(`The ${GP('gbt', 'Bloodtaker')} stays where he is: <b>Transfusion Ritual</b> (1AP) empties his Gore Tank to half and fills that of the ${GP('gskc', 'Skullclaimer')}, within 8", to full (●●). Then <b>Pick Up Marker</b> (1AP): he carries the Bloody Cadaver from now on.`) +
    R('Why?', 'every Ready step the Cadaver fills his tank, and every activation he can pass the blood on to the best fighter.'),
  f: () => fo('gbt', 18, { yaw: 0.4, p: 0.8 }),
});
st({
  ph: PH(1, FP),
  who: 0,
  h: 'The Preacher takes the South marker',
  fn: () => {
    act('sprea1', 'C');
    mv('sprea1', [[11.0, 1.4]], { max: 6 });
    mv('sprea1', [[13.6, 2.5]], { max: 3, a: 'Dash' });
    ex('sprea1');
  },
  b: () =>
    P(`The ${GP('sprea1', 'Preacher')} makes a <b>Reposition</b> of 5.6" (6") along the south edge past ruin C and a <b>Dash</b> of 2.8" (3") to the South marker, with a Conceal order. Next Turning Point he can start the transmission without moving.`),
  f: () => fo('sprea1', 20, { yaw: 0.2, p: 0.8 }),
});
st({
  ph: PH(1, FP),
  who: 1,
  h: 'The Inciter takes the North marker',
  fn: () => {
    act('ginc', 'C');
    mv('ginc', [[18.0, 20.2]], { max: 7 });
    ex('ginc');
  },
  b: () =>
    P(`The ${GP('ginc', 'Inciter')} makes a <b>Reposition</b> of 6.8" (7") past the ruins D and F to the North marker and keeps <b>Conceal</b>.`) +
    R('Why there?', 'the light rubble K is within 1" of him, between him and the west. So he is in cover, and with a Conceal order he cannot be chosen as a target from there.'),
  f: () => fo('ginc', 20, { yaw: 0.3, p: 0.8 }),
});
st({
  ph: PH(1, FP),
  who: 0,
  h: 'A Sanctification Orb spoils the hiding place',
  fn: () => {
    act('smiss', 'C');
    mv('smiss', [[11.3, 20.8]], { max: 6 });
    shot('smiss', 'ginc', 'Sanctification Orb', { seen: 1, noatk: 1 });
    tok('ginc', 'doused');
    ex('smiss');
  },
  b: () =>
    P(`The ${GP('smiss', 'Missionary')} goes 5.9" (6") along the north edge and uses <b>Sanctification Orbs</b> (1AP, once per Turning Point) against the Inciter, 5.6" away (at most 6"). An Orb needs no valid target, only a visible enemy.`) +
    DI([['Doused test of the Inciter: doused on 3+', 'n4']]) +
    R('Doused (≈):', 'Blaze weapons that shoot him have <b>Seek</b>: the light rubble no longer hides him. The Missionary has no AP left to shoot, but the token stays. Whoever has the initiative in TP 2 will be ahead here.'),
  f: () => fo([14.8, 20], 20, { yaw: 0.2, p: 0.8 }),
});
st({
  ph: PH(1, FP),
  h: 'The Blood Herald and the Confessor move up',
  fn: () => {
    act('gher', 'C');
    mv('gher', [[19.4, 12.2]], { max: 7 });
    mv('gher', [[19.2, 15.0]], { max: 3, a: 'Dash' });
    ex('gher');
    act('sconf', 'C');
    mv('sconf', [[8.8, 8.8]], { max: 6 });
    ex('sconf');
  },
  b: () =>
    P('The players keep alternating. Nobody has a target yet, so the next activations are only moves, all with a <b>Conceal</b> order:') +
    UL([
      `The ${GP('gher', 'Blood Herald')} makes a <b>Reposition</b> of ${ML(0)} towards the Centre marker and a <b>Dash</b> of ${ML(1)} behind ruin F.`,
      `The ${GP('sconf', 'Confessor')} makes a <b>Reposition</b> of ${ML(2)} to the open corner of ruin C. His SERMON reaches 6", so the others will gather around him. He does not use his second AP.`,
    ]),
  f: { all: 1, d: 34 },
});
st({
  ph: PH(1, FP),
  h: 'The Skullclaimer and the Conflagrator',
  fn: () => {
    act('gskc', 'C');
    mv('gskc', [[19.7, 16.6]], { max: 7, door: 1 });
    ex('gskc');
    act('scfl', 'C');
    mv('scfl', [[8.4, 10.1]], { max: 6 });
    ex('scfl');
  },
  b: () =>
    UL([
      `The ${GP('gskc', 'Skullclaimer')} makes a <b>Reposition</b> through the door of ruin D, ${ML(0)}, and waits beside the Blood Herald. Going through a door costs 1" more.`,
      `The ${GP('scfl', 'Conflagrator')} makes a <b>Reposition</b> of ${ML(1)} and stands beside the Confessor.`,
    ]),
  f: { all: 1, d: 34 },
});
st({
  ph: PH(1, FP),
  h: 'An Aspirant and the Death Cult Assassin',
  fn: () => {
    act('gas1', 'C');
    mv('gas1', [[18.0, 3.95]], { max: 7 });
    ex('gas1');
    act('sdca', 'C');
    mv('sdca', [[9.6, 9.9]], { max: 6 });
    ex('sdca');
  },
  b: () =>
    UL([
      `The first ${GP('gas1', 'Aspirant')} takes the southern lane below stronghold A: <b>Reposition</b> of ${ML(0)}. From there he threatens the South marker.`,
      `The ${GP('sdca', 'Death Cult Assassin')} makes a <b>Reposition</b> of ${ML(1)} and stands in front of the Confessor.`,
    ]),
  f: { all: 1, d: 34 },
});
st({
  ph: PH(1, FP),
  h: 'The second Aspirant and the Miraculist',
  fn: () => {
    act('gas2', 'C');
    mv('gas2', [[21.2, 12.1]], { max: 7 });
    ex('gas2');
    act('smira', 'C');
    mv('smira', [[6.6, 9.2], [7.4, 7.6]], { max: 6 });
    ex('smira');
  },
  b: () =>
    UL([
      `The second ${GP('gas2', 'Aspirant')} moves ${ML(0)} up the central lane and stays behind the others.`,
      `The ${GP('smira', 'Miraculist')} moves ${ML(1)} into ruin C and waits there, out of sight.`,
    ]),
  f: { all: 1, d: 34 },
});
st({
  ph: PH(1, FP),
  h: 'The Impaler and the Persecutor',
  fn: () => {
    act('gimp', 'C');
    mv('gimp', [[23.6, 12.0]], { max: 7 });
    ex('gimp');
    act('spers', 'C');
    mv('spers', [[7.4, 10.6]], { max: 6 });
    ex('spers');
  },
  b: () =>
    UL([
      `The ${GP('gimp', 'Impaler')} moves only ${ML(0)} and stays at the back of the central lane: his fleshskewer needs a target within 8" first.`,
      `The ${GP('spers', 'Persecutor')} moves ${ML(1)} and joins the group around the Confessor.`,
    ]),
  f: { all: 1, d: 34 },
});
st({
  ph: PH(1, FP),
  h: 'The Stalker and the Drill Abbot',
  fn: () => {
    act('gstk', 'C');
    mv('gstk', [[20.4, 19.6]], { max: 7 });
    ex('gstk');
    act('sdrill', 'C');
    mv('sdrill', [[10.1, 1.4]], { max: 6 });
    ex('sdrill');
  },
  b: () =>
    UL([
      `The ${GP('gstk', 'Stalker')} follows the Inciter to the north, ${ML(0)}. He is the last of the 8 Goremongers.`,
      `The ${GP('sdrill', 'Drill Abbot')} follows the Preacher along the south edge, ${ML(1)}.`,
    ]),
  f: { all: 1, d: 34 },
});
st({
  ph: PH(1, FP),
  who: 0,
  h: 'The last three Sanctifiers',
  fn: () => {
    act('srel', 'C');
    mv('srel', [[6.8, 9.4]], { max: 6 });
    ex('srel');
    act('ssalv', 'C');
    mv('ssalv', [[6.2, 10.2]], { max: 6 });
    ex('ssalv');
    act('scher', 'C');
    mv('scher', [[6.4, 11.3]], { max: 7 });
    ex('scher');
  },
  b: () =>
    P('All Goremongers are expended, but three Sanctifiers are still ready. They are activated one after the other:') +
    UL([
      `The ${GP('srel', 'Reliquant')} moves ${ML(0)} and stands behind the Confessor.`,
      `The ${GP('ssalv', 'Salvationist')} moves ${ML(1)} and joins them: its Conversion Field helps everyone within 6".`,
      `The ${GP('scher', 'Cherub')} moves ${ML(2)} and stays close to the Conflagrator.`,
    ]) +
    R('No counteraction:', 'after each of these activations the Goremongers could <b>counteract</b>, but only with an operative that has an Engage order. All of them have Conceal.') +
    P('The group is more than 8" from every enemy: nothing the Goremongers have reaches it this Turning Point.'),
  f: { all: 1, d: 36 },
});
/* ---- TP 2 ---- */
chap('TP 2');
st({
  ph: PH(2, SP),
  h: 'Ready, CP and Strategy Ploys',
  fn: () => {
    readyAll();
    S.ini = 0;
    cp(0, 2);
    cp(1, 2);
    gt('gbt', 2);
    cp(0, -1);
    ply(0, 'S', 'The Emperor Protects');
    cp(1, -2);
    ply(1, 'S', 'Enhanced Violence');
    ply(1, 'S', 'Augmented Endurance');
  },
  b: () =>
    DI([
      ['Sanctifiers', 'n5'],
      ['Goremongers', 'f3'],
    ]) +
    UL([
      'The Sanctifiers win the roll-off and take the initiative: the doused Inciter is within reach.',
      'Ready: Sanctifiers +1CP, and <b>Ecclesiarchy Texts</b>: 3D6 = 9, less than the 10 wounds of the ORATOR, +1CP (5CP). Goremongers +2CP, because they do not have the initiative (5CP). The Cadaver fills the tank of the Bloodtaker again (●●).',
      `${SB(0)}: <b>Ministorum Sermon</b>, then <b>The Emperor Protects</b> (1CP, 4CP left): re-roll defence dice of one result while they benefit from the SERMON.`,
      `${SB(1)}: <b>Enhanced Violence</b> (1CP): Balanced in melee with a half tank, Relentless with a full one. <b>Augmented Endurance</b> (1CP): re-roll one defence dice with a half tank, any with a full one. 3CP left.`,
    ]),
  f: { all: 1, d: 36 },
});
st({
  ph: PH(2, FP),
  who: 0,
  h: 'The Missionary burns the Inciter',
  fn: () => {
    act('smiss', 'E');
    shot('smiss', 'ginc', 'Ministorum flamer', { seen: 1, a: [['Spread the Word', 'Severe'], ['Doused', 'Seek', 0, 'E']] });
    dmg('ginc', 8);
    untok('ginc', 'doused');
    tok('ginc', 'blaze');
    mv('smiss', [[8.4, 20.8]], { max: 3, a: 'Dash' });
    ex('smiss');
  },
  b: () =>
    P(`The ${GP('smiss', 'Missionary')} changes to <b>Engage</b> and shoots the Inciter, 5.6" away. Doused gives his flamer Seek, so the Inciter is a valid target in spite of Conceal and cover.`) +
    R('Spread the Word:', 'no other Sanctifier is within 6" of him: his weapons have Severe. Here he rolls a critical anyway.') +
    AD(
      [
        ['Missionary · Ministorum flamer: 4 dice, hits on 2+, damage 4 (critical 4), Saturate, Torrent 2", Blaze', 'c6 n4 n3 f1'],
        ['Inciter · saves on 5+, no cover save (Saturate); Augmented Endurance re-rolls one dice', 'r1>n5 f3 f2', 1],
      ],
      'One normal hit blocked: 4 + 4 = 8 damage, exactly what <b>Runes of Khorne</b> allows. Inciter 2/10, and a <b>Blaze</b> token for the critical hit.',
    ) +
    P('Then a <b>Dash</b> of 2.9" (3") back, out of the 8" of the autopistols.'),
  f: () => fo([13.5, 20], 22, { yaw: 0.2, p: 0.8 }),
});
st({
  ph: PH(2, FP),
  who: 1,
  h: 'The Inciter holds on',
  fn: () => {
    act('ginc', 'C');
    dmg('ginc', 1);
    untok('ginc', 'blaze');
    gt('ginc', 0);
    heal('ginc', 4);
    trm('n');
    ex('ginc');
  },
  b: () =>
    UL([
      `The ${GP('ginc', 'Inciter')} is activated: <b>Blaze</b> inflicts D3 = 1 (1/10). He rolls a D6 to put out the fire: 4, the token is gone.`,
      '<b>Rejuvenate</b> (Sanguavitae, Gore Tank half → empty): D3+1 = 4 wounds back, 5/10.',
      '<b>Initiate Transmission</b> (1AP) on the North marker: he controls it and no enemy is near. The marker transmits (white ring) until the start of TP 3.',
    ]) + P('He stays behind the rubble with Conceal and gives up his second AP.'),
  f: () => fo('ginc', 18, { yaw: 0.3, p: 0.8 }),
});
st({
  ph: PH(2, FP),
  who: 0,
  h: 'The Preacher transmits and shoots',
  fn: () => {
    act('sprea1', 'E');
    trm('s');
    shot('sprea1', 'gas1', 'Hand flamer');
    dmg('gas1', 6);
    ex('sprea1');
  },
  b: () =>
    P(`The ${GP('sprea1', 'Preacher')} (<b>Engage</b>) uses <b>Initiate Transmission</b> on the South marker, then shoots the southern Aspirant, 3.5" away. The Aspirant has a Conceal order, but there is no terrain within 1" of him: he is not in cover.`) +
    AD(
      [
        ['Preacher · hand flamer: 4 dice, hits on 2+, damage 3 (critical 3), Saturate, Blaze. Purity Seals: one of the two fails is discarded, the other becomes a normal success', 'n5 n3 f1>n:Purity_Seals f1>x:Purity_Seals'],
        ['Aspirant · saves on 5+; Augmented Endurance re-rolls one dice, still a miss', 'n5 r2>f4 f3', 1],
      ],
      'Three normal hits, one blocked: 6 damage, Aspirant 4/10. No critical hit, so no Blaze token.',
    ) +
    R('Purity Seals (Sanctifier equipment):', 'once per Turning Point, with two or more fails when shooting or fighting: discard one of them to keep another as a normal success.'),
  f: () => fo([15.5, 3.5], 18, { yaw: 0.2, p: 0.8 }),
});
st({
  ph: PH(2, FP),
  who: 1,
  h: 'The Aspirant charges the Preacher',
  fn: () => {
    act('gas1', 'E');
    gt('gas1', 0);
    heal('gas1', 3);
    mv('gas1', [[15.0, 3.6]], { max: 9, charge: 1 });
    ft('gas1', 'sprea1');
    dmg('sprea1', 5);
    dmg('gas1', 4);
    dmg('sprea1', 5);
    gt('gas1', 1);
    ex('gas1');
  },
  b: () =>
    P(`The ${GP('gas1')} first uses <b>Rejuvenate</b> (tank half → empty): D3+1 = 3, now 7/10. Then an <b>Engage</b> order and a <b>Charge</b> of 3" (4") into the Preacher, with his chainglaive (Rending). An empty tank gives him nothing from Enhanced Violence.`) +
    R('No SERMON:', 'the Preacher is more than 6" from the Confessor, and <b>Defend the Faith</b> works only while he controls the marker: now both contest it, 2 APL against 2.') +
    AD([
      ['Aspirant · chainglaive: 4 dice, hits on 3+, damage 4 (critical 5), Rending turns one normal success into a critical: 2 critical, 1 normal', 'c6 n4>c:Rending n3 f2'],
      ['Preacher · chainsword: 4 dice, hits on 4+, damage 4 (critical 5): 2 normal successes', 'n5 n4 f3 f1'],
    ]) +
    FI(['gas1', 7], ['sprea1', 7], [['gas1', 'c', 5], ['sprea1', 'n', 4], ['gas1', 'c', 5, 'The Gore Tank goes back up to half.']]) +
    P('The South marker is still transmitting, and now the <b>Goremongers</b> control it: at the end of the Turning Point it would score for them.'),
  f: () => fo([14.3, 3], 15, { yaw: 0.2, p: 0.8 }),
});
st({
  ph: PH(2, FP),
  who: 0,
  h: 'The Drill Abbot takes the marker back',
  fn: () => {
    act('sdrill', 'E');
    mv('sdrill', [[13.4, 2.6]], { max: 8, charge: 1 });
    ft('sdrill', 'gas1');
    dmg('gas1', 4);
    ex('sdrill');
  },
  b: () =>
    P(`The ${GP('sdrill', 'Drill Abbot')} charges 3.5" (4") and swings his great hammer (Brutal, Shock).`) +
    AD([
      ['Drill Abbot · great hammer: 4 dice, hits on 4+, damage 4 (critical 4)', 'n5 n4 f3 f1'],
      ['Aspirant · chainglaive: injured, hits on 4+. Balanced (half tank) re-rolls one miss, still a miss', 'n4 r2>f3 f2 f1'],
    ]) +
    FI(['sdrill', 7], ['gas1', 3], [['sdrill', 'n', 4, 'He falls before he can strike.']]) +
    P('1 Goremonger down (kill grade 1 needs 2). The Drill Abbot controls the South marker, which is still transmitting.'),
  f: () => fo([14, 3], 15, { yaw: 0.2, p: 0.8 }),
});
st({
  ph: PH(2, FP),
  who: 1,
  h: 'The Blood Herald at the Centre marker',
  fn: () => {
    act('gher', 'E');
    tok('gher', 'apl');
    mv('gher', [[19.1, 13.3], [16.7, 12.0]], { max: 7 });
    trm('c');
    shot('gher', 'scfl', 'Icon of Khorne', { sv: 4, d: [['Conversion Field', 'Save 4+']] });
    dmg('scfl', 3);
    ex('gher');
    note('op:gher', 'Mania: APL 3 until his next activation. Gore Tank half → empty → half (Khorne\'s Favour).');
  },
  b: () =>
    P(`The ${GP('gher', 'Blood Herald')} (<b>Engage</b>) uses <b>Mania</b>: tank half → empty, <b>APL 3</b> (▲). With an empty tank, <b>Khorne's Favour</b> fills it up again to half, for free. His three AP:`) +
    UL([
      '<b>Reposition</b> 1.7" + 2.7" (2" + 3" = 5") around the end of ruin F to the Centre marker.',
      '<b>Initiate Transmission</b>: the Centre marker transmits.',
      '<b>Shoot</b> the Conflagrator with the Icon of Khorne, 7.4" away (Range 8").',
    ]) +
    AD(
      [
        ['Blood Herald · Icon of Khorne: 4 dice, hits on 2+, damage 4 (critical 4), Saturate', 'c6 n4 n3 f1'],
        ['Conflagrator · saves on 4+ instead of 5+ (Conversion Field). The Emperor Protects re-rolls the 2', 'n5 r2>n4 f1', 1],
      ],
      'Both normal hits blocked. The critical hit inflicts 4, the SERMON makes it <b>3</b>: Conflagrator 4/7.',
    ) +
    R('Conversion Field:', 'the Salvationist is within 6" of the Conflagrator and the shooter more than 6" from the Salvationist: Save 1 better.'),
  f: () => fo([13, 11.5], 22, { yaw: 0.2, p: 0.8 }),
});
st({
  ph: PH(2, FP),
  who: 0,
  h: 'The Cherub spurs on the Conflagrator',
  fn: () => {
    act('scher', 'C');
    mv('scher', [[9.6, 10.9]], { max: 7, fly: 1 });
    tok('scfl', 'apl');
    ex('scher');
  },
  b: () =>
    P(`The ${GP('scher', 'Cherub')} uses <b>Fly</b> (3.2") past the others and then <b>Incentivise</b> (1AP): the Conflagrator, within 2", has <b>APL 3</b> (▲) until the end of its next activation.`),
  f: () => fo('scher', 15, { yaw: 0.2, p: 0.8 }),
});
st({
  ph: PH(2, FP),
  who: 1,
  h: 'The Impaler drags the Cherub away',
  fn: () => {
    act('gimp', 'E');
    mv('gimp', [[18.1, 11.75]], { max: 7 });
    shot('gimp', 'scher', 'Fleshskewer (ranged)', { sv: 4, d: [['Conversion Field', 'Save 4+']] });
    mv('scher', [[15.5, 11.4]], { max: 6, charge: 1, a: 'Drag' });
    dmg('scher', 10);
    gt('gimp', 2);
    ex('gimp');
    vp(1, 1);
  },
  b: () =>
    P(`The ${GP('gimp', 'Impaler')} (<b>Engage</b>) makes a <b>Reposition</b> of 5.5" (6") beside the Herald and throws his fleshskewer at the Cherub, 7.4" away. The Cherub has a Conceal order, but no cover.`) +
    AD(
      [
        ['Impaler · fleshskewer: 4 dice, hits on 3+, damage 4 (critical 5), Piercing Crits 1, Stun, Drag', 'c6 n4 n3 f2'],
        ['Cherub · saves on 4+ (Conversion Field), only 2 dice (Piercing Crits 1). The Emperor Protects re-rolls the 3, still a miss', 'r3>f1 f2', 1],
      ],
      'Three successes: 4 + 3 + 3 = 10 damage with the SERMON, twice what the Cherub has.',
    ) +
    R('Drag:', 'before the damage, 2" per unblocked success: the Cherub is dragged 5.9" (6") towards the Impaler and dies only 1.5" from him. A kill that is visible and within 2" fills his Gore Tank: full (●●).') +
    P('2 Sanctifiers down: kill grade 1 for the Goremongers (+1VP).'),
  f: () => fo([14, 11.2], 20, { yaw: 0.2, p: 0.8 }),
});
st({
  ph: PH(2, FP),
  who: 0,
  h: 'Twin Torrent',
  fn: () => {
    act('scfl', 'E');
    mv('scfl', [[12.4, 10.2]], { max: 6 });
    shot('scfl', 'gher', 'Twin hand flamers', { w: 'Twin hand flamers (twin torrent)', d: [['Impending Apotheosis', '1 normal damage ignored']] });
    shot('scfl', 'gimp', 'Twin hand flamers', { w: 'Twin hand flamers (twin torrent)' });
    dmg('gher', 6);
    tok('gher', 'blaze');
    dmg('gimp', 3);
    mv('scfl', [[11.0, 11.2]], { max: 3, a: 'Dash' });
    untok('scfl', 'apl');
    ex('scfl');
    note('op:gher', '5/11. Impending Apotheosis used (once per battle).');
  },
  b: () =>
    P(`The ${GP('scfl', 'Conflagrator')} (<b>Engage</b>, 3AP): <b>Reposition</b> 4", <b>Shoot</b>, <b>Dash</b> 1.7" (2") back beside stronghold B. With <b>Twin Torrent</b> it shoots two targets, each with its own dice: the Herald (3.5") and the Impaler (4.8").`) +
    AD(
      [
        ['Against the Herald: 4 dice, hits on 2+, damage 3 (critical 3), Saturate, Blaze', 'c6 n5 n3 n2'],
        ['Blood Herald · saves on 5+; Augmented Endurance re-rolls one dice', 'n5 r1>f3 f2', 1],
      ],
      'Three hits left: critical 3, normal 3 + 3. <b>Impending Apotheosis</b> (once per battle) ignores one Normal Dmg. 6 damage: Herald 5/11, and a <b>Blaze</b> token.',
    ) +
    AD(
      [
        ['Against the Impaler', 'n4 n3 f1 f1'],
        ['Impaler · saves on 5+; full tank: Augmented Endurance re-rolls all misses', 'r1>n5 r2>f4 r3>f3', 1],
      ],
      'One hit left: 3 damage, Impaler 7/10. The Purity Seals are used up for this Turning Point.',
    ),
  f: () => fo([14.5, 11], 18, { yaw: 0.2, p: 0.8 }),
});
st({
  ph: PH(2, FP),
  who: 1,
  h: 'Blood for the Herald',
  fn: () => {
    act('gbt', 'C');
    mv('gbt', [[22.5, 12.0]], { max: 7 });
    gt('gbt', 1);
    gt('gher', 2);
    ex('gbt');
  },
  b: () =>
    P(`The ${GP('gbt', 'Bloodtaker')} makes a <b>Reposition</b> of 3.5" (4") up the central lane and uses <b>Transfusion Ritual</b> on the wounded Herald, 4.5" away: his own tank full → half, the Herald's half → full. When the Herald is shot now, he may re-roll all defence dice, and in melee he has Relentless.`),
  f: () => fo([19, 12], 18, { yaw: 0.3, p: 0.8 }),
});
st({
  ph: PH(2, FP),
  who: 0,
  h: 'The Persecutor fells the Herald',
  fn: () => {
    act('spers', 'E');
    mv('spers', [[14.8, 11.6]], { max: 8, charge: 1 });
    ft('spers', 'gher', '', '', { a: [['Gory Totem', 'no re-rolls', 1]] });
    dmg('gher', 6);
    cp(1, -1);
    ply(1, 'F', 'Destructive Demise');
    dmg('spers', 4);
    ex('spers');
    vp(0, 1);
  },
  b: () =>
    P(`The ${GP('spers', 'Persecutor')} (<b>Engage</b>) charges 7.5" (8") past the corner of stronghold B into the Blood Herald.`) +
    R('Gory Totem:', 'he is within 3" of it: he could not re-roll attack dice, not even with Ardent Eradication.') +
    AD([
      ['Persecutor · eviscerator: 4 dice, hits on 4+, damage 5 (critical 6), Brutal', 'c6 n5 f3 f1'],
      ['Blood Herald · chainblade: injured, hits on 4+. Relentless (full tank), Rending', 'c6 n5>c:Rending r2>n4 r1>f2'],
    ]) +
    FI(['spers', 7], ['gher', 5], [['spers', 'c', 6]]) +
    R('Destructive Demise (1CP, 2CP left):', 'the Herald falls with a full Gore Tank: D3+2 = 4 damage to the Persecutor, 3/7. That does not come from Normal or Critical Dmg, so the SERMON does not help.') +
    P('2 Goremongers down: kill grade 1 for the Sanctifiers (+1VP). The Persecutor now controls the transmitting Centre marker.'),
  f: () => fo([15.5, 11.5], 15, { yaw: 0.2, p: 0.8 }),
});
st({
  ph: PH(2, FP),
  who: 1,
  h: 'The Skullclaimer strikes back',
  fn: () => {
    act('gskc', 'E');
    mv('gskc', [[19.2, 13.6], [16.2, 13.0]], { max: 9, charge: 1 });
    dmg('spers', 2);
    gt('gskc', 1);
    ft('gskc', 'spers', '', '', { d: [['Fanatical Retribution', 'one last strike']] });
    dmg('spers', 4);
    dmg('gskc', 5);
    cp(1, 1);
    cp(0, -1);
    ply(0, 'F', 'Redeemed Through Fire');
    tok('gskc', 'blaze');
    heal('gskc', 4);
    gt('gskc', 1);
    ex('gskc');
    note('op:gskc', '9/10. Gore Tank: full → half (Rake) → full (kill) → half (Rejuvenate).');
  },
  b: () =>
    P(`The ${GP('gskc', 'Skullclaimer')} charges 3" + 3" (4" + 4" = 8") around ruin F.`) +
    R('Rake (Sanguavitae):', 'D3 = 2 damage after the charge: Persecutor 1/7. Tank full → half.') +
    AD([
      ['Skullclaimer · great chainaxe: 4 dice, hits on 3+, damage 5 (critical 6), Brutal; Balanced re-rolls one miss', 'n5 n4 r1>n3 f2'],
      ['Persecutor · eviscerator: injured, hits on 5+', 'c6 f4 f2 f1'],
    ]) +
    FI(
      ['gskc', 10],
      ['spers', 1],
      [
        ['gskc', 'n', 4, 'Damage 5, 1 less because of the SERMON.'],
        ['spers', 'c', 5, '<b>Fanatical Retribution</b>: incapacitated while fighting, he still strikes once. <b>Brutish</b> turns the critical damage (6) into normal damage (5).'],
      ],
    ) +
    UL([
      'The kill fills the Gore Tank to full. <b>Claim Skull</b>: +1CP (3CP).',
      '<b>Redeemed Through Fire</b> (Sanctifiers, 1CP, 3CP left): the Persecutor has a Blaze weapon, so the Skullclaimer within 2" gains a <b>Blaze</b> token.',
      '<b>Rejuvenate</b> (tank full → half): D3+1 = 4 wounds back, 9/10. That is his second Sanguavitae rule, more are not allowed in one activation.',
    ]),
  f: () => fo([15.5, 12.3], 15, { yaw: 0.2, p: 0.8 }),
});
st({
  ph: PH(2, FP),
  who: 0,
  h: 'Holy light',
  fn: () => {
    act('smira', 'E');
    mv('smira', [[11.6, 10.0]], { max: 6 });
    shot('smira', 'gskc', 'Holy light', { seen: 1, dn: 3, d: [['Chaos Sigil', 'Piercing 1 lower']] });
    dmg('gskc', 8);
    ex('smira');
    note('op:smira', 'Holy light used (Limited 1).');
  },
  b: () =>
    P(`The ${GP('smira', 'Miraculist')} (<b>Engage</b>) comes out of ruin C, 4.8" (5"), and shoots <b>Holy light</b> at the Skullclaimer, 4.4" away: damage 4 (critical 3), Devastating 3, Piercing 1, Saturate, Blaze, Limited 1.`) +
    R('Chaos Sigil (Goremonger equipment):', 'once per Turning Point: Piercing gets 1 worse, so Piercing 1 is ignored. He rolls all three defence dice.') +
    AD(
      [
        ['Miraculist · Holy light: 4 dice, hits on 2+', 'c6 n5 n2 f1'],
        ['Skullclaimer · saves on 5+; Augmented Endurance re-rolls one dice', 'n5 r1>f2 f3', 1],
      ],
      'Devastating 3 inflicts 3 at once. One normal hit is blocked, the critical (3) and the other normal hit (4) get through: 10, but <b>Runes of Khorne</b> stops at 8. Skullclaimer 1/10.',
    ),
  f: () => fo([14, 11.5], 18, { yaw: 0.2, p: 0.8 }),
});
st({
  ph: PH(2, FP),
  who: 1,
  h: 'An Aspirant, a miracle and Fury',
  fn: () => {
    act('gas2', 'E');
    mv('gas2', [[15.4, 11.6], [13.3, 11.1]], { max: 9, charge: 1 });
    cp(1, -1);
    ply(1, 'F', 'Unbridled Aggression');
    ft('gas2', 'smira', '', 'Fists', { d: [['Miracle', 'keeps 1 wound']] });
    dmg('smira', 6);
    dmg('gas2', 1);
    mv('smira', [[9.0, 11.2]], { max: 3, back: 1, a: 'Miracle: Fall Back' });
    mv('gas2', [[12.4, 11.3]], { max: 2, charge: 1, a: 'Charge' });
    gt('gas2', 0);
    ft('gas2', 'scfl');
    dmg('scfl', 4);
    gt('gas2', 1);
    ex('gas2');
    vp(1, 1);
    note('op:smira', '1/7. Miracle used (once per battle), Holy light used (Limited 1).');
    note('op:gas2', '9/10. Gore Tank: half → empty (Fury) → half (kill).');
  },
  b: () =>
    P(`The second ${GP('gas2')} charges 5.8" + 2.2" (6" + 3" = 9") right through his own ranks (allowed) into the Miraculist. <b>Unbridled Aggression</b> (1CP, 2CP left): Severe, because he charged.`) +
    AD([
      ['Aspirant · chainglaive: 4 dice, hits on 3+, damage 4 (critical 5). Balanced re-rolls one miss. No critical, so Severe turns the 5 into one', 'n5>c:Severe n4 r1>n3 f2'],
      ['Miraculist · fists: 2 dice, hits on 5+, damage 1 (critical 2)', 'n5 f3'],
    ]) +
    FI(
      ['gas2', 10],
      ['smira', 7],
      [
        ['gas2', 'c', 4, 'Damage 5, 1 less because of the SERMON.'],
        ['smira', 'n', 1],
        ['gas2', 'n', 2, '3 damage would incapacitate her. <b>Miracle</b> (once per battle): she keeps 1 wound and the remaining dice are discarded.'],
      ],
    ) +
    UL([
      '<b>Miracle</b> also gives her a free <b>Fall Back</b> of up to 3": 2.9" (3") behind the Conflagrator.',
      '<b>Obsessive Bloodlust</b>: no enemy is within his control range any more, so he makes a free <b>Charge</b> of 0.9" (1") into the Conflagrator (4/7).',
      '<b>Fury</b> (Gore Tank half → empty): he can fight twice in this activation, the second time for free.',
    ]) +
    AD([
      ['Aspirant · second fight, empty tank: no Balanced. Rending makes the 4 critical too', 'c6 n4>c:Rending f2 f1'],
      ['Conflagrator · gun butts: 4 dice, hits on 4+', 'n4 f3 f2 f1'],
    ]) +
    FI(['gas2', 9], ['scfl', 4], [['gas2', 'c', 4, 'Damage 5, 1 less because of the SERMON. The kill fills his tank to half.']]) +
    P('4 Sanctifiers down: kill grade 2 for the Goremongers (+1VP).'),
  f: () => fo([12, 11], 16, { yaw: 0.2, p: 0.8 }),
});
st({
  ph: PH(2, FP),
  who: 0,
  h: 'The Confessor leads the procession',
  fn: () => {
    act('sconf', 'E');
    mv('sconf', [[11.2, 9.8]], { max: 8, charge: 1 });
    mv('sdca', [[12.3, 9.1]], { max: 3, a: 'Procession' });
    mv('srel', [[9.6, 8.95]], { max: 3, a: 'Procession' });
    mv('ssalv', [[7.8, 11.4]], { max: 3, a: 'Procession' });
    cp(0, -1);
    ply(0, 'F', 'Ardent Eradication');
    ft('sconf', 'gas2');
    dmg('gas2', 5);
    dmg('sconf', 4);
    dmg('gas2', 5);
    ex('sconf');
    vp(0, 1);
  },
  b: () =>
    P(`The ${GP('sconf', 'Confessor')} (<b>Engage</b>) charges 2.6" (3") into the Aspirant.`) +
    R('Lead the Procession:', 'after his move, each Sanctifier that benefits from the SERMON and sees him may make a free Charge, Fall Back or Reposition of up to 3": the Death Cult Assassin, the Reliquant and the Salvationist move up.') +
    R('Ardent Eradication (1CP, 2CP left):', 'the target is within 6" of the ORATOR: he re-rolls his two misses.') +
    AD([
      ['Confessor · Mace of Censure: 4 dice, hits on 3+, damage 5 (critical 5), Brutal, Shock', 'n5 n3 r2>c6 r1>f2'],
      ['Aspirant · chainglaive: Balanced (half tank) re-rolls one miss; Rending makes the 4 critical too: 2 critical successes', 'c6 r2>n4>c:Rending f2 f1'],
    ]) +
    FI(
      ['sconf', 10],
      ['gas2', 9],
      [
        ['sconf', 'c', 5, '<b>Shock</b>: his first critical strike also discards one of the Aspirant\'s successes (a normal one first, otherwise a critical).'],
        ['gas2', 'c', 4, 'Damage 5, 1 less because of the SERMON.'],
        ['sconf', 'n', 5],
      ],
    ) +
    P('3 Goremongers down: kill grade 2 for the Sanctifiers (+1VP).'),
  f: () => fo([11.3, 10], 16, { yaw: 0.2, p: 0.8 }),
});
st({
  ph: PH(2, FP),
  who: 1,
  h: 'The Stalker comes around the ruins',
  fn: () => {
    act('gstk', 'C');
    mv('gstk', [[19.35, 13.5]], { max: 7 });
    mv('gstk', [[17.9, 13.1]], { max: 3, a: 'Dash' });
    ex('gstk');
  },
  b: () =>
    P(`The ${GP('gstk', 'Stalker')} is the last ready Goremonger. The Centre is too far for a charge, so he makes a <b>Reposition</b> of 6.2" (7") between the ruins F and D and a <b>Dash</b> of 1.5" (2"), with a <b>Conceal</b> order.`) +
    R('Keeping an ace:', 'with <b>Hunt for Blood</b> he can charge in the next Strategy phase, before anyone is activated.'),
  f: () => fo([18.5, 15], 20, { yaw: 0.3, p: 0.8 }),
});
st({
  ph: PH(2, FP),
  who: 0,
  h: 'The Death Cult Assassin takes the Centre',
  fn: () => {
    act('sdca', 'E');
    mv('sdca', [[14.9, 12.0]], { max: 8, charge: 1 });
    ft('sdca', 'gskc');
    dmg('gskc', 6);
    shot('sdca', 'gimp', 'Throwing knives');
    dmg('gimp', 2);
    ex('sdca');
  },
  b: () =>
    P(`The ${GP('sdca', 'Death Cult Assassin')} (APL 3, <b>Engage</b>) charges 3.9" (4") into the Skullclaimer (1/10).`) +
    AD([
      ['Death Cult Assassin · ritual blades: 4 dice, hits on 2+, damage 4 (critical 6)', 'c6 n4 n3 n2'],
      ['Skullclaimer · great chainaxe: injured, hits on 4+. Balanced (half tank) re-rolls one miss, still a miss', 'n5 f3 r1>f2 f1'],
    ]) +
    FI(['sdca', 8], ['gskc', 1], [['sdca', 'c', 6]]) +
    P('With no enemy in control range she uses her third AP for her throwing knives (Silent) at the Impaler, 2.1" away:') +
    AD(
      [
        ['Death Cult Assassin · throwing knives: 4 dice, hits on 3+, damage 2 (critical 5)', 'n4 n3 f2 f1'],
        ['Impaler · full tank: Augmented Endurance re-rolls all misses', 'r2>n5 r1>f4 r3>f2', 1],
      ],
      'One hit left: 2 damage, Impaler 5/10.',
    ) +
    P('4 Goremongers down (kill grade 3 needs 5). She contests the Centre marker alone, so the Sanctifiers control it.'),
  f: () => fo([16, 12.2], 16, { yaw: 0.2, p: 0.8 }),
});
st({
  ph: PH(2, FP),
  who: 1,
  h: 'Counteract',
  fn: () => {
    ctr('gimp');
    shot('gimp', 'sdca', 'Fleshskewer (ranged)', { sv: 4, d: [['Conversion Field', 'Save 4+']] });
    dmg('sdca', 3);
  },
  b: () =>
    P(`All Goremongers are expended, but the Sanctifiers still have ready operatives. So the Goremongers can <b>counteract</b> after each of their activations: an expended operative with an Engage order performs one 1AP action for free, once per Turning Point. The ${GP('gimp', 'Impaler')} shoots back.`) +
    AD(
      [
        ['Impaler · fleshskewer: 4 dice, hits on 3+, damage 4 (critical 5)', 'n5 n3 f2 f1'],
        ['Death Cult Assassin · saves on 4+ (Conversion Field)', 'n4 f3 f1', 1],
      ],
      'One hit left, 4 − 1 (SERMON) = 3: she has 5/8. He could drag her 2" closer, but leaves her where she is.',
    ),
  f: () => fo([16.4, 12], 16, { yaw: 0.2, p: 0.8 }),
});
st({
  ph: PH(2, FP),
  who: 0,
  h: 'The Medikit',
  fn: () => {
    act('ssalv', 'C');
    heal('smira', 4);
    ex('ssalv');
  },
  b: () =>
    P(`The ${GP('ssalv', 'Salvationist')} (Conceal) uses the <b>Medikit</b> (1AP) on the Miraculist, within its control range: 2D3 = 4 wounds back, 5/7. It stays beside her and does not use its second AP.`) +
    R('No counteraction:', 'the Impaler has already counteracted in this Turning Point. The Bloodtaker, the Inciter and the Stalker have a Conceal order, and the other Goremongers are incapacitated.'),
  f: () => fo([9.5, 10], 15, { yaw: 0.2, p: 0.8 }),
});
st({
  ph: PH(2, FP),
  who: 0,
  h: 'The Reliquant stays back',
  fn: () => {
    act('srel', 'C');
    ex('srel');
  },
  b: () =>
    P(`The ${GP('srel', 'Reliquant')} is the last ready operative. It is activated with <b>Conceal</b> and performs no action: it already stands near the Confessor, and with every step forward it would be a target. Again no Goremonger can counteract, so the Firefight phase ends.`),
  f: () => fo([10, 9.6], 15, { yaw: 0.2, p: 0.8 }),
});
st({
  ph: 'TP 2 · End',
  h: 'Score after TP 2',
  fn: () => {
    vp(0, 2);
    vp(1, 1);
  },
  b: () =>
    UL([
      'All three markers transmit. <b>South</b> is controlled by the Drill Abbot and <b>Centre</b> by the Death Cult Assassin (the Blood Herald started that transmission, but only control counts). <b>North</b> is controlled by the Inciter.',
      'Transmission: the Sanctifiers control one or more (1VP) and more than their opponent (1VP): 2VP. The Goremongers: 1VP.',
      'Kill Op so far: Sanctifiers 4 kills, kill grade 2; Goremongers 4 kills, kill grade 2 (already counted).',
    ]) + P('<b>Sanctifiers 4VP, Goremongers 3VP.</b>'),
  f: { all: 1, d: 38 },
});
/* ---- TP 3 ---- */
chap('TP 3');
st({
  ph: PH(3, SP),
  h: 'Hunt for Blood',
  fn: () => {
    readyAll();
    S.ini = 1;
    ['c', 's', 'n'].forEach(m => mkf(m, 'tx', 0));
    cp(1, 1);
    cp(0, 2);
    gt('gbt', 2);
    cp(1, -1);
    ply(1, 'S', 'Gory Tenacity');
    cp(0, -1);
    ply(0, 'S', 'The Emperor Protects');
    cp(1, -1);
    ply(1, 'S', 'Hunt for Blood');
    ord('gstk', 'E');
    mv('gstk', [[16.4, 12.8]], { max: 3, charge: 1, a: 'Charge' });
  },
  b: () =>
    DI([
      ['Goremongers', 'n6'],
      ['Sanctifiers', 'f2'],
    ]) +
    UL([
      'The Goremongers take the initiative. The markers stop transmitting.',
      'Ready: Goremongers +1CP (3CP), Sanctifiers +2CP (4CP). <b>Ecclesiarchy Texts</b>: 3D6 = 11, not less than the 6 wounds of the ORATOR: nothing. The Cadaver fills the tank of the Bloodtaker (●●).',
      `${SB(1)}: <b>Gory Tenacity</b> (1CP): the first strike against a Goremonger in each fight is halved.`,
      `${SB(0)}: <b>Ministorum Sermon</b>, then <b>The Emperor Protects</b> (1CP, 3CP left). They keep the rest for Firefight Ploys.`,
      `${SB(1)}: <b>Hunt for Blood</b> (1CP, 1CP left): the ${GP('gstk', 'Stalker')} changes from Conceal to Engage and makes a free <b>Charge</b> of 1.5" (2", at most 3") into the Death Cult Assassin.`,
    ]) + P('With <b>Rally the Flock</b> (1CP) the Sanctifiers could still pull her back towards the Confessor. They pass: she shall hold the Centre, and they want to keep their CP for Rosarius and Unwavering Devotion.'),
  f: () => fo([15.6, 12.2], 18, { yaw: 0.2, p: 0.8 }),
});
st({
  ph: PH(3, FP),
  who: 1,
  h: 'Rage, Mania and a word from the Confessor',
  fn: () => {
    act('gstk', 'E');
    gt('gstk', 0);
    ft('gstk', 'sdca', '', '', { a: [['Rage', '+1 Atk', 0, 'R']], n: [5], d: [['Bladed Stance', 'blocks first']] });
    dmg('sdca', 4);
    dmg('gstk', 2);
    dmg('sdca', 3);
    gt('gstk', 0);
    tok('gstk', 'apl');
    mv('gstk', [[16.4, 11.7]], { max: 7 });
    ex('gstk');
    note('op:sconf', 'ORATOR (✠). Commanding Declamation used (once per battle).');
  },
  b: () =>
    P(`The ${GP('gstk', 'Stalker')} fights with <b>Rage</b> (tank half → empty): 5 dice instead of 4.`) +
    AD([
      ['Stalker · pickrippers: 5 dice, hits on 3+, damage 4 (critical 5). Rending makes one normal success critical: 2 critical, 2 normal', 'c6 n5>c:Rending n4 n3 f2'],
      ['Death Cult Assassin · ritual blades: 4 dice, hits on 2+, damage 4 (critical 6)', 'n5 n2 f1 f1'],
    ]) +
    FI(
      ['gstk', 10],
      ['sdca', 5],
      [
        ['sdca', 'bn', 0, '<b>Bladed Stance</b>: before the normal order, she resolves one success to block.'],
        ['gstk', 'c', 4, 'Damage 5, 1 less because of the SERMON.'],
        ['sdca', 'n', 2, '<b>Gory Tenacity</b> halves the first strike against him: 4 becomes 2.'],
        ['gstk', 'c', 4],
      ],
    ) +
    P('The kill fills his tank to half, and he spends it at once on <b>Mania</b>: APL 3. He moves 1.1" (2") to the Centre marker and wants to start the transmission.') +
    R('Commanding Declamation (once per battle):', 'he is 4.3" from the Confessor (at most 6") and visible. The Sanctifiers roll a D6: 5, more than his APL of 3. He <b>cannot</b> perform Initiate Transmission, and the AP is lost.') +
    P('5 Sanctifiers down (kill grade 3 needs 7). The Reliquant is within 6": <b>Imperial Cult Devotion</b> would allow the fallen Assassin one last free action, but beside the Stalker there is nothing useful she could do.'),
  f: () => fo([15, 11.5], 17, { yaw: 0.2, p: 0.8 }),
});
st({
  ph: PH(3, FP),
  who: 0,
  h: 'The Confessor and his Rosarius',
  fn: () => {
    act('sconf', 'E');
    mv('sconf', [[14.6, 10.4]], { max: 8, charge: 1 });
    mv('smira', [[11.8, 10.5]], { max: 3, a: 'Procession' });
    mv('ssalv', [[10.75, 11.3]], { max: 3, a: 'Procession' });
    mv('srel', [[11.7, 9.2]], { max: 3, a: 'Procession' });
    cp(0, -1);
    ply(0, 'F', 'Rosarius');
    ft('sconf', 'gstk', '', '', { a: [['Gory Totem', 'no re-rolls', 1], ['Rosarius', '1 normal success ignored']] });
    dmg('gstk', 3);
    dmg('gstk', 5);
    cp(1, -1);
    ply(1, 'F', 'Destructive Demise');
    dmg('sconf', 2);
    ex('sconf');
    vp(0, 1);
  },
  b: () =>
    P(`The ${GP('sconf', 'Confessor')} charges 3.5" (4") into the Stalker, and with <b>Lead the Procession</b> the Miraculist, the Salvationist and the Reliquant follow by up to 3" each.`) +
    R('Gory Totem:', 'the Confessor is within 3" of it: no re-rolls. But <b>Purity Seals</b> are not a re-roll: with two fails he discards one and keeps the other as a normal success.') +
    AD([
      ['Confessor · Mace of Censure: 4 dice, hits on 3+, damage 5 (critical 5), Brutal, Shock: 3 normal successes', 'n5 n4 f2>n:Purity_Seals f1>x:Purity_Seals'],
      ['Stalker · pickrippers: 4 dice, hits on 3+', 'n4 f2 f1 f1'],
    ]) +
    FI(
      ['sconf', 6],
      ['gstk', 8],
      [
        ['sconf', 'n', 3, '<b>Gory Tenacity</b>: 5 halved and rounded up.'],
        ['gstk', 'n', 0, '<b>Rosarius</b> (1CP, 2CP left): Normal Dmg against a Sanctifier is ignored.'],
        ['sconf', 'n', 5],
      ],
    ) +
    UL([
      '<b>Destructive Demise</b> (1CP, 0CP left) with an empty Gore Tank: D3 = 2 damage, Confessor 4/10.',
      '5 Goremongers down: kill grade 3 for the Sanctifiers (+1VP).',
    ]),
  f: () => fo([14.5, 10.8], 17, { yaw: 0.2, p: 0.8 }),
});
st({
  ph: PH(3, FP),
  who: 1,
  h: 'Unwavering Devotion',
  fn: () => {
    act('gimp', 'E');
    gt('gimp', 1);
    cp(0, -1);
    ply(0, 'F', 'Unwavering Devotion');
    shot('gimp', 'sconf', 'Fleshskewer (ranged)', { seen: 1, to: 'ssalv', dn: 2, a: [['Gore-Fuel', 'Severe']], d: [['Imperial Cult Symbols', '1 critical becomes normal']] });
    dmg('ssalv', 6);
    tok('ssalv', 'stun');
    ex('gimp');
  },
  b: () =>
    P(`The ${GP('gimp', 'Impaler')} uses <b>Gore-Fuel</b> (1AP, tank full → half): his next fleshskewer attack has Severe. Then he aims at the wounded Confessor, 2.5" away.`) +
    R('Unwavering Devotion (1CP, 1CP left):', 'the Salvationist, visible to and within 3" of the Confessor, throws itself in the way and becomes the target. The corner of stronghold A gives the Confessor cover, and the Salvationist is treated the same way.') +
    AD(
      [
        ['Impaler · fleshskewer: 4 dice, hits on 3+, damage 4 (critical 5). No critical, so Severe turns the 5 into one', 'n5>n:Severe+Imperial_Cult_Symbols n4 n3 f1'],
        ['Salvationist · Piercing Crits 1 leaves two dice: one cover save and one roll, on 5+. The Emperor Protects re-rolls the 2, still a miss', 'cv:Cover_save r2>f3', 1],
      ],
      '<b>Imperial Cult Symbols</b> (once per Turning Point): the critical success becomes a normal one. One is blocked, 4 − 1 (SERMON) = 3 twice: 6 damage, Salvationist <b>1/7</b>. Stun still counts: −1 APL (✷).',
    ) +
    P('The Conversion Field does not help here: the Impaler is within 6" of the Salvationist.'),
  f: () => fo([15, 11], 18, { yaw: 0.2, p: 0.8 }),
});
st({
  ph: PH(3, FP),
  who: 0,
  h: 'Wreathed in fire',
  fn: () => {
    act('smira', 'E');
    mv('smira', [[16.9, 12.7]], { max: 8, charge: 1 });
    ring(16.9, 12.7, O('smira').r + 1, '1"', '#ffb050');
    atq('s', 'smira', 'gimp', 'Wreathe in fire', 0, {});
    dmg('gimp', 4);
    ex('smira');
    note('op:smira', '5/7. Miracle, Holy light and Wreathe in Fire are used up.');
  },
  b: () =>
    P(`The ${GP('smira', 'Miraculist')} charges 5.6" (6") past the Confessor into the Impaler and uses <b>Wreathe in Fire</b> (Shoot, 1AP): the only Sanctifier weapon that may be fired within control range of an enemy. Everyone else within 1" of her burns, she does not. Gory Tenacity helps only in fights.`) +
    AD(
      [
        ['Miraculist · Wreathe in Fire: 4 dice, hits on 2+, damage 4 (critical 4), Blast 1", Blaze', 'c6 n4 n3 f1'],
        ['Impaler · saves on 5+', 'c6 n5 f2', 1],
      ],
      'The critical save blocks the critical hit, the 5 a normal one. 4 damage: Impaler <b>1/10</b>, and no Blaze token.',
    ) +
    P('One wound short. She stands between two Goremongers now.'),
  f: () => fo([16.9, 12.3], 15, { yaw: 0.2, p: 0.8 }),
});
st({
  ph: PH(3, FP),
  who: 1,
  h: 'The Bloodtaker takes his due',
  fn: () => {
    act('gbt', 'E');
    mv('gbt', [[19.8, 12.1], [18.3, 13.3]], { max: 9, charge: 1 });
    dmg('smira', 2);
    gt('gbt', 1);
    ft('gbt', 'smira', '', 'Fists');
    dmg('smira', 4);
    gt('gbt', 2);
    cp(0, -1);
    ply(0, 'F', 'Redeemed Through Fire');
    tok('gbt', 'blaze');
    tok('gimp', 'blaze');
    ex('gbt');
  },
  b: () =>
    P(`The ${GP('gbt', 'Bloodtaker')} charges 2.7" + 1.9" (3" + 2" = 5") into the Miraculist. <b>Rake</b> (tank full → half): 2 damage, she has 3/7.`) +
    AD([
      ['Bloodtaker · ritual blade: 4 dice, hits on 3+, damage 3 (critical 5), Ritual', 'c6 n4 f2 f1'],
      ['Miraculist · fists: 2 dice, injured, hits on 6+', 'f5 f2'],
    ]) +
    FI(['gbt', 10], ['smira', 3], [['gbt', 'c', 4, 'Damage 5, 1 less because of the SERMON. <b>Ritual</b>: his Gore Tank goes up to full.']]) +
    P('Her Miracle is used up: 6 Sanctifiers down.') +
    R('Redeemed Through Fire (1CP, 0CP left):', 'she has weapons with Blaze: the Bloodtaker and the Impaler, both visible and within 2", gain a <b>Blaze</b> token (♨). For the Impaler with his 1 wound that is a death sentence: Blaze inflicts at least 1 damage at his next activation.'),
  f: () => fo([17.5, 12.7], 15, { yaw: 0.2, p: 0.8 }),
});
st({
  ph: PH(3, FP),
  who: 0,
  h: 'The Missionary contests North',
  fn: () => {
    act('smiss', 'E');
    mv('smiss', [[14.4, 20.8]], { max: 6 });
    mv('smiss', [[15.0, 19.4]], { max: 3, a: 'Dash' });
    ex('smiss');
  },
  b: () =>
    P(`The ${GP('smiss', 'Missionary')} makes a <b>Reposition</b> of 6" and a <b>Dash</b> of 1.5" (2") around stronghold B to the North marker. He contests it with 2 APL against the 2 of the Inciter: nobody controls it, so nobody can transmit there.`),
  f: () => fo([15.5, 19.8], 18, { yaw: 0.2, p: 0.8 }),
});
st({
  ph: PH(3, FP),
  who: 1,
  h: 'Dash and Spray',
  fn: () => {
    act('ginc', 'E');
    mv('ginc', [[18.5, 19.4]], { max: 3, a: 'Dash' });
    shot('ginc', 'smiss', 'Dual autopistols (focused)');
    dmg('smiss', 10);
    gt('gimp', 2);
    trm('n');
    ex('ginc');
    vp(1, 1);
  },
  b: () =>
    P(`The ${GP('ginc', 'Inciter')} (<b>Engage</b>) uses <b>Dash and Spray</b> (1AP): a free Dash of 0.9" (1") to a clear line, then a free Shoot with the focused autopistols, 2.4" away.`) +
    AD(
      [
        ['Inciter · dual autopistols: 4 dice, hits on 3+, damage 2 (critical 2), Devastating 1. Ceaseless re-rolls both 1s, Rending makes one normal success critical: 2 critical, 2 normal', 'c6 n4>c:Rending r1>n5 r1>n3'],
        ['Missionary · saves on 5+', 'f4 f3 f1', 1],
      ],
      'Devastating 1 twice: 2. Four hits of 2: 8. Together 10 damage: the Missionary (8) is <b>incapacitated</b>.',
    ) +
    UL([
      '<b>Incite the Hunt</b>: a kill from more than 2" away. A Goremonger within 8" of the victim increases his Gore Tank: the Impaler, full.',
      'Nobody contests North any more: <b>Initiate Transmission</b> with the second AP.',
      '7 Sanctifiers down: kill grade 3 for the Goremongers (+1VP).',
    ]),
  f: () => fo([16.8, 19.4], 16, { yaw: 0.2, p: 0.8 }),
});
st({
  ph: PH(3, FP),
  who: 0,
  h: 'The Reliquant transmits from the Centre',
  fn: () => {
    act('srel', 'E');
    mv('srel', [[13.2, 9.9]], { max: 6 });
    trm('c');
    ex('srel');
  },
  b: () =>
    P('All Goremongers are expended. The Sanctifiers still have three ready operatives: the Reliquant, the Drill Abbot and the Salvationist. They activate them one after the other, and after each of them the Goremongers may counteract.') +
    P(`The ${GP('srel', 'Reliquant')} (<b>Engage</b>) makes a <b>Reposition</b> of ${ML(0)} to the Centre marker and uses <b>Initiate Transmission</b> with the second AP. No enemy is within its control range.`) +
    CT('c'),
  f: () => fo([14.5, 10.8], 18, { yaw: 0.2, p: 0.8 }),
});
st({
  ph: PH(3, FP),
  who: 1,
  h: 'The Bloodtaker counteracts',
  fn: () => {
    ctr('gbt');
    shot('gbt', 'sconf', 'Autopistol', { seen: 1 });
  },
  b: () =>
    P('The Goremongers have three expended operatives with an <b>Engage</b> order: the Bloodtaker, the Impaler and the Inciter. Each may counteract once per Turning Point with one 1AP action, and only one of them after each enemy activation.') +
    P(`First the ${GP('gbt', 'Bloodtaker')}: <b>Shoot</b> with his autopistol at the wounded ${GP('sconf', 'Confessor')} (4/10).`) +
    AD(
      [
        ['Bloodtaker · autopistol: 4 dice, hits on 4+, damage 2 (critical 3)', 'n4 f3 f2 f1'],
        ['Confessor · saves on 5+. The Emperor Protects re-rolls the 2', 'n5 r2>f3 f1', 1],
      ],
      'The only hit is blocked: no damage. A counteraction is no activation, so his Blaze token does nothing yet.',
    ),
  f: () => fo([16.4, 11.8], 17, { yaw: 0.2, p: 0.8 }),
});
st({
  ph: PH(3, FP),
  who: 0,
  h: 'The Drill Abbot transmits from the South',
  fn: () => {
    act('sdrill', 'C');
    trm('s');
    ex('sdrill');
  },
  b: () =>
    P(`The ${GP('sdrill', 'Drill Abbot')} changes to <b>Conceal</b> and uses <b>Initiate Transmission</b> at the South marker, which has been safe since TP 2. He stays there and does not use his second AP.`),
  f: () => fo('sdrill', 18, { yaw: 0.2, p: 0.8 }),
});
st({
  ph: PH(3, FP),
  who: 1,
  h: 'The Impaler counteracts',
  fn: () => {
    ctr('gimp');
    shot('gimp', 'sconf', 'Fleshskewer (ranged)', { seen: 1 });
  },
  b: () =>
    P(`The ${GP('gimp', 'Impaler')} (1/10) is next: <b>Shoot</b> with his fleshskewer at the ${GP('sconf', 'Confessor')}. He has lost more than half of his wounds, so he hits on 4+ only.`) +
    AD(
      [
        ['Impaler · fleshskewer: 4 dice, hits on 4+ (injured), damage 4 (critical 5)', 'n5 f3 f2 f1'],
        ['Confessor · one cover save (corner of stronghold A), two rolls on 5+. The Emperor Protects re-rolls the 2, still a miss', 'cv:Cover_save r2>f4 f1', 1],
      ],
      'The cover save blocks the only hit: no damage. Gore-Fuel helped only his first attack.',
    ),
  f: () => fo([16.4, 11.4], 17, { yaw: 0.2, p: 0.8 }),
});
st({
  ph: PH(3, FP),
  who: 0,
  h: 'The Salvationist waits',
  fn: () => {
    act('ssalv', 'C');
    ex('ssalv');
    untok('ssalv', 'stun');
  },
  b: () =>
    P(`The ${GP('ssalv', 'Salvationist')} (1/7) has only 1AP because of <b>Stun</b>. The Medikit would need the Confessor within its control range, and he is ${fmt(gap('ssalv', 'sconf'))} away. So it does nothing and keeps its <b>Conceal</b> order: from here, within 3" of him, it can use Unwavering Devotion for him again. The Stun token goes at the end of this activation.`) +
    R('The last counteraction:', `only the ${GP('ginc', 'Inciter')} is left. No Sanctifier is within the 8" of his autopistols, and with a move he would leave the North marker. The Goremongers pass.`),
  f: () => fo('ssalv', 18, { yaw: 0.2, p: 0.8 }),
});
st({
  ph: 'TP 3 · End',
  h: 'Score after TP 3',
  fn: () => {
    vp(0, 2);
    vp(1, 1);
  },
  b: () =>
    UL([
      'Transmission: the Sanctifiers control South and Centre, both transmitting: 2VP. The Goremongers control North: 1VP.',
      'Kill Op so far: Sanctifiers 5 kills, Goremongers 7 kills, both kill grade 3 (already counted).',
    ]) + P('<b>Sanctifiers 7VP, Goremongers 5VP.</b>'),
  f: { all: 1, d: 38 },
});
/* ---- TP 4 ---- */
chap('TP 4');
st({
  ph: PH(4, SP),
  h: 'The last Strategy phase',
  fn: () => {
    readyAll();
    S.ini = 1;
    ['c', 's', 'n'].forEach(m => mkf(m, 'tx', 0));
    cp(1, 1);
    cp(0, 2);
    cp(1, -1);
    ply(1, 'S', 'Enhanced Violence');
  },
  b: () =>
    DI([
      ['Goremongers', 'n4'],
      ['Sanctifiers', 'f1'],
    ]) +
    UL([
      'The Goremongers have the initiative again.',
      'Ready: Goremongers +1CP (1CP), Sanctifiers +2CP (2CP). Ecclesiarchy Texts: 3D6 = 8, not less than the 4 wounds of the ORATOR.',
      'The Goremongers use <b>Enhanced Violence</b> (1CP, 0CP left). The Sanctifiers use <b>Ministorum Sermon</b> and keep 2CP for Unwavering Devotion and Rosarius.',
      'Left: 4 Sanctifiers (Confessor 4/10, Salvationist 1/7, Reliquant, Drill Abbot) against 3 Goremongers (Bloodtaker, Impaler 1/10, Inciter 5/10).',
    ]),
  f: { all: 1, d: 36 },
});
st({
  ph: PH(4, FP),
  who: 1,
  h: 'Fury at the Centre',
  fn: () => {
    act('gbt', 'E');
    dmg('gbt', 2);
    untok('gbt', 'blaze');
    mv('gbt', [[16.2, 11.7]], { max: 9, charge: 1 });
    cp(0, -1);
    ply(0, 'F', 'Unwavering Devotion');
    gt('gbt', 1);
    ft('gbt', 'ssalv');
    dmg('ssalv', 4);
    gt('gbt', 2);
    ft('gbt', 'sconf', '', '', { no: ['Unwavering Devotion'] });
    dmg('sconf', 4);
    gt('gbt', 2);
    ex('gbt');
    vp(1, 1);
  },
  b: () =>
    P(`The ${GP('gbt', 'Bloodtaker')} is activated: Blaze inflicts 2 (8/10), then a D6 of 3 puts the fire out. He charges 2.6" (3") into the Confessor and uses <b>Fury</b> (tank full → half): two fights.`) +
    R('Unwavering Devotion (1CP, 1CP left):', 'the Salvationist, within 3", takes the first fight in place of the Confessor.') +
    AD([
      ['Bloodtaker · ritual blade: Balanced (half tank) re-rolls one miss', 'n5 n4 r1>n3 f2'],
      ['Salvationist · soulstave: 3 dice, injured, hits on 6+', 'f5 f3 f1'],
    ]) +
    FI(['gbt', 8], ['ssalv', 1], [['gbt', 'n', 3, '<b>Ritual</b>: his Gore Tank goes up to full.']]) +
    P('The second fight (free), now with a full tank: Relentless.') +
    AD([
      ['Bloodtaker · ritual blade: damage 3 (critical 5)', 'c6 n5 r2>n4 r1>f2'],
      ['Confessor · Mace of Censure: injured, hits on 4+', 'n5 f3 f2 f1'],
    ]) +
    FI(['gbt', 8], ['sconf', 4], [['gbt', 'c', 4, 'Damage 5, 1 less because of the SERMON. Rosarius works only against Normal Dmg.']]) +
    P('9 Sanctifiers down: kill grade 4 for the Goremongers (+1VP). With the Confessor the SERMON ends.'),
  f: () => fo([15, 11], 16, { yaw: 0.2, p: 0.8 }),
});
st({
  ph: PH(4, FP),
  who: 0,
  h: 'The Cult Icon holds the Centre',
  fn: () => {
    act('srel', 'E');
    trm('c');
    shot('srel', 'gbt', 'Hand flamer');
    dmg('gbt', 6);
    ex('srel');
  },
  b: () =>
    P(`The ${GP('srel', 'Reliquant')} and the Bloodtaker both contest the Centre marker, APL 2 against 2.`) +
    R('Cult Icon:', 'the marker is within 4" of the Reliquant and a Sanctifier contests it, so the Sanctifiers count 1 APL more: 3 against 2. They control it.') +
    P('The Bloodtaker is not within its control range, so it can use <b>Initiate Transmission</b> and then shoot him, 2.4" away:') +
    AD(
      [
        ['Reliquant · hand flamer: 4 dice, hits on 2+, damage 3 (critical 3), Saturate, Blaze', 'n5 n4 n2 f1'],
        ['Bloodtaker · saves on 5+', 'n5 f3 f2', 1],
      ],
      'Two hits: 6 damage, Bloodtaker 2/10.',
    ),
  f: () => fo([14.7, 10.6], 16, { yaw: 0.2, p: 0.8 }),
});
st({
  ph: PH(4, FP),
  who: 1,
  h: 'Redeemed through fire',
  fn: () => {
    act('gimp', 'E');
    dmg('gimp', 1);
    ex('gimp');
    vp(0, 1);
  },
  b: () =>
    P(`The Goremongers still have the Impaler and the Inciter, and both must be activated. The ${GP('gimp', 'Impaler')} goes first: <b>Blaze</b> inflicts D3 = 1, and he falls before he can use Rejuvenate. The Miraculist has her revenge.`) +
    P('6 Goremongers down: kill grade 4 for the Sanctifiers (+1VP).'),
  f: () => fo('gimp', 17, { yaw: 0.2, p: 0.8 }),
});
st({
  ph: PH(4, FP),
  who: 0,
  h: 'The Drill Abbot transmits again',
  fn: () => {
    act('sdrill', 'C');
    trm('s');
    ex('sdrill');
  },
  b: () =>
    P(`The ${GP('sdrill', 'Drill Abbot')}, the last ready Sanctifier, uses <b>Initiate Transmission</b> at the South marker. He could not reach the Centre in time to change anything there, so he stays.`),
  f: () => fo('sdrill', 18, { yaw: 0.2, p: 0.8 }),
});
st({
  ph: PH(4, FP),
  who: 1,
  h: 'The Inciter transmits from the North',
  fn: () => {
    act('ginc', 'C');
    trm('n');
    ex('ginc');
  },
  b: () =>
    P(`The ${GP('ginc', 'Inciter')} (5/10) is the last operative of the battle. He uses <b>Initiate Transmission</b> at the North marker and stays with a <b>Conceal</b> order. The next enemy is far beyond the 8" of his autopistols.`) +
    P('Nobody is ready any more, so there are no counteractions either: the Firefight phase ends.'),
  f: () => fo('ginc', 18, { yaw: 0.2, p: 0.8 }),
});
chap('End of the battle');
st({
  ph: 'End of the battle',
  h: 'Result',
  fn: () => {
    vp(0, 2);
    vp(1, 1);
  },
  b: () =>
    UL([
      'Transmission: South and Centre for the Sanctifiers (2VP), North for the Goremongers (1VP).',
      'Kill Op: 6 of 8 Goremongers and 9 of 11 Sanctifiers are down. Both have kill grade 4, so nobody gets the extra 1VP for the higher grade.',
      'There are no other ops to reveal in Preliminary Ops.',
    ]) +
    P('<b>Result: Sanctifiers 10VP, Goremongers 7VP.</b>') +
    R('What made the difference:', 'the Goremongers won most fights, but the Sanctifiers always had someone left to take back the Centre marker. A transmission scores for whoever controls the marker at the end, not for whoever started it.') +
    R('Not seen here:', 'the ploys Fervent Brawl, Rally the Flock and Zealous Persecution, Gorethirst and Lacerate Flesh, the Sanguavitae rule Surge and the Wrist Chains. The datacards and the rules tab of the tracker explain them.'),
  f: { all: 1, d: 38 },
});

/* example/80-fracture: Nemesis Ops, mission 04 Fracture Defences on Volkus: Sanctifiers + Penitent Engine against Plague Marines + Foetid Bloat-Drone.
   Shows what the other examples do not: placing and removing objective markers, control with a Nemesis and with several modifiers, reserve, an extra Turning Point */
/* ---------- data of this example ---------- */
const FSC = (k, o) => KT_UI.card('sanctifiers', k, o);
DC.neng = Object.assign(KT_UI.nemesis({ name: 'Penitent Engine', alg: 'IMPERIUM', sz: 'M', wp: ['hflamer', 'dreadsaw'], mod: {}, tr: ['crushing'] }, 60), { op: { hd: 'p0' } });
DC.ndro = Object.assign(KT_UI.nemesis({ name: 'Foetid Bloat-Drone', alg: 'CHAOS', sz: 'M', wp: ['hflamer', 'fleshmower'], mod: {}, tr: ['violent'] }, 60), { op: { hd: 'p1' } });
Object.assign(DC, { fcon: FSC('conf'), fche: FSC('cher'), frel: FSC('reli'), fpre: FSC('prea'), fdca: FSC('dca'), fcfl: FSC('cfl') });
Object.assign(DC, { fic: PLM('icon', { mod: { 'Bolt pistol': PLR } }), fhg: PLM('hg', { mod: { 'Bolt pistol': PLR } }), fpc: DC.mpc });
/* control value of an operative at a marker: [value, note]; a Nemesis counts its Control stat */
const ctlVal = o => {
  const c = DC[o.id];
  if (c.ctl) return [c.ctl, 'Control'];
  let v = c.apl;
  const t = [];
  const add = (n, d) => ((v += d), t.push(n + (d < 0 ? ' −1' : ' +1')));
  if (o.tok.includes('ince')) add('Incentivise', 1);
  if (o.tok.includes('nurg')) add('Nurglings', -1);
  if (/Icon Bearer/.test(c.n)) add('Icon Bearer', 1);
  if (/Cherub/.test(c.n)) add('Cherub', -1);
  return [v, t.length ? `APL ${c.apl}, ${t.join(', ')}` : ''];
};
/* Reliquant: +1 to the total of the Sanctifiers at a marker within 4" of it, if at least one of them contests it */
const cultIcon = (m, s, S, l) => {
  const r = S.ops.find(o => /Reliquant/.test(DC[o.id].n));
  return s === 0 && l.length && r && !r.inc && !r.off && Math.hypot(r.x - m.x, r.y - m.y) - RR(r) - BR <= 4 ? [['Cult Icon', 1]] : [];
};
/* ---------- the scenario ---------- */
scenario('nvs', {
  n: 'Nemesis Ops: Sanctifiers vs Plague Marines (Fracture Defences)',
  mode: 'nvs',
  nm: 'no4',
  pack: 'nemo',
  teams: ['sanctifiers', 'plague-marines'],
  lay: {
    /* official map of the mission; the Holding player has moved the light rubble J (13.625, 6.25) */
    p: [
      ['A', 24, 16, 90],
      ['B', 6, 16, 270],
      ['C', 4.25, 5.25, 90],
      ['D', 24.875, 5.125, 180],
      ['E', 11.75, 5.75, 270],
      ['F', 17.75, 5.375, 90],
      ['G', 13.5, 11.5, 90],
      ['H', 16.5, 18.625, 90],
      ['I', 18, 11.75, 90],
      ['J', 12.7, 17.2, 90],
      ['L', 4, 13.25, 0],
      ['M', 22.5, 19.125, 0],
      ['N', 3.5, 19.125, 0],
    ],
    zn: [
      [0, 0, 15, 22, 1, 't'],
      [15, 0, 30, 22, 0, 't'],
      [0, 0, 6, 22, 1, 'd'],
      [27, 0, 30, 22, 0, 'd'],
    ],
    cl: [15, 0, 15, 22],
  },
  side: sides(['Sanctifiers + Penitent Engine', 'SAN'], ['Plague Marines + Bloat-Drone', 'PM']),
  ops: [
    ['neng', 0, 'ENG', 28.4, 9.8],
    ['fcon', 0, 'CON', 27.65, 11.45],
    ['fpre', 0, 'PRE', 27.5, 8.38],
    ['frel', 0, 'REL', 27.55, 12.85],
    ['fcfl', 0, 'CFL', 27.5, 7.1],
    ['fdca', 0, 'DCA', 15.5, 0.492, 0, { res: 1 }],
    ['fche', 0, 'CHE', 15.5, 0.492, 0, { res: 1 }],
    ['ndro', 1, 'DRO', 4.8, 10.3],
    ['fic', 1, 'ICN', 1.5, 10.4],
    ['fhg', 1, 'HG', 2.9, 10.9],
    ['fpc', 1, 'PC', 2.9, 9.4],
  ],
  mk: [
    { id: 'm1', c: 'k', x: 4, y: 16, lb: 'Marker 1' },
    { id: 'm2', c: 'k', x: 10.74, y: 10.78, lb: 'Marker 2' },
    { id: 'm3', c: 'k', x: 9.4, y: 4.2, lb: 'Marker 3' },
  ],
  fac: [
    facs('sanctifiers').concat([['Kill team', '11 operatives without a Nemesis, 6 beside a medium one: here Confessor, Cherub, Reliquant, Preacher, Death Cult Assassin, Conflagrator. Equipment: Purity Seals, Ecclesiarchy Texts, Imperial Cult Symbols, Sanctification Orbs. The Penitent Engine is no Sanctifier: it gets no SERMON and no Strategy Ploys of the team.']]),
    facs('plague-marines').concat([['Kill team', '6 operatives without a Nemesis, 3 beside a medium one: here Icon Bearer, Heavy Gunner, Malignant Plaguecaster. Equipment: Plague Rounds, Plague Bells, Blight Grenades. The Bloat-Drone is no Plague Marine: neither Disgustingly Resilient nor Astartes applies to it.']]),
  ],
  mkd: { k: ['Objective marker', 'Set up by the Holding player. At the end of the battle it scores 2VP: for the Plague Marines if it is still in the killzone, for the Sanctifiers if it is not.'] },
  ctl: ctlVal,
  ctlx: cultIcon,
  ctlOn: 1,
  mkInfo: () =>
    '<p>Control: the side with the higher total APL of the operatives that contest the marker (within 1" and visible). A NEMESIS counts its Control stat. <b>Demolish</b> (1 to 3AP, from TP 2): one D6 for each AP, a 3+ removes one marker that the operative controls. Not within control range of an enemy, and never by a NEMESIS.</p>',
  legend: 'orator poison blaze',
});
/* note at the end of a Turning Point: who would score what if the battle ended now */
const FVP = (s, p) => `If the battle ended now: Sanctifiers <b>${s}VP</b>, Plague Marines <b>${p}VP</b>.`;
/* ---- Setup ---- */
chap('Setup');
st({
  ph: 'Before the battle',
  h: 'Nemesis Ops: Sanctifiers against Plague Marines',
  b: () =>
    P('In <b>Nemesis Ops</b> two players meet, and each of them brings a <b>NEMESIS operative</b>: a single huge model with 50 wounds or more, and a smaller kill team beside it.') +
    P(`Here a ${N('neng')} (Penitent Engine) leads the <b>Sanctifiers</b> against <b>Plague Marines</b> with a ${N('ndro')} (Foetid Bloat-Drone). Everything in this mission is about <b>objective markers</b>: how they are placed, who controls them and how they are destroyed.`) +
    P('The label of each marker on the map shows the total of both sides, tap it to see how it is made up. Dice results are made up for the example, but resolved by the rules. The official rules are binding.') +
    P(HOWTO),
  f: { all: 1, d: 38, yaw: 0, p: 1.0 },
});
st({
  h: 'Two strategies decide the mission',
  b: () =>
    P('There is no card deck. Each player secretly chooses one of three strategies, then both reveal them at the same time. The combination is the mission:') +
    UL(['Advance and Hold: <b>04 Fracture Defences</b>', 'Hold and Manoeuvre: 02 Flanking Strike', 'Manoeuvre and Advance: 03 Counterassault', 'Twice the same: 01 Territorial Gains']) +
    P('The Sanctifiers choose <b>Advance</b>, the Plague Marines <b>Hold</b>. So the Sanctifiers must break through a defensive line. In this mission the <b>Advancing player</b> always has the initiative before the battle.'),
  f: { all: 1, d: 38, yaw: 0, p: 1.15 },
});
st({
  h: 'The mission: remove the markers or keep them',
  fn: () => S.mk.forEach(m => ring(m.x, m.y, BR + 1, null, '#e9d77a')),
  b: () =>
    R('Victory:', 'each of the three markers is worth <b>2VP</b> at the end: for the Plague Marines if it is still there, for the Sanctifiers if it has been removed. The enemy Nemesis is worth <b>2VP</b> if it is incapacitated, 1VP if it is only injured. Nothing is scored before the end of the battle.') +
    R('Demolish (1 to 3AP):', 'an Advancing operative that controls a marker rolls one D6 for each AP it spends. If any of them is a 3+, one marker it controls is removed. Not in TP 1, not within control range of an enemy, and not by the Nemesis.') +
    P('So the AP are the chance: <b>1AP 67%, 2AP 89%, 3AP 96%</b>. All three can be spent only by an operative that does not have to move first.'),
  f: { all: 1, d: 38, yaw: 0, p: 1.15 },
});
st({
  who: 1,
  h: 'Defensive terrain: the Holding player moves a piece',
  fn: () => {
    S.ov.push({ k: 'tx', x: 13.6, y: 6.25, l: 'J stood here', z: 0.3 });
    S.ov.push({ k: 'mv', p: [[13.6, 7.0, 0.06], [12.8, 15.9, 0.06]], c: 1, n: ['J'], l: 'J' });
    note('tr:J', 'Moved by the Plague Marines: wholly within their territory and more than 2" from every other terrain feature.');
  },
  b: () =>
    P(`The killzone is set up as on the map of the mission. Then the Holding player may set up terrain that is wholly within their territory in another place: again wholly within their territory and more than 2" from other terrain.`) +
    P(`The Plague Marines take the light rubble ${LK('tr:J', 'J')} away from ruin ${LK('tr:E', 'E')} and put it in front of the door of stronghold ${LK('tr:B', 'B')}. There it slows down everybody who wants to go in, and the south stays open for their own fire.`),
  f: () => fo([12.5, 11.5], 26, { yaw: 0, p: 1.0 }),
});
st({
  who: 1,
  h: 'The Holding player places three markers',
  fn: () => {
    S.mk.forEach(m => ring(m.x, m.y, BR + 4, '4"', '#e9d77a'));
    S.ov.push({ k: 'zone', P: [[6, 0], [8, 0], [8, 22], [6, 22]], l: '2" free', lx: 7, ly: 21 });
    note('mk:m1', 'Wholly within the drop zone. A Nemesis does not fit through the door of the stronghold.');
    note('mk:m2', '3.95" from the drop zone, behind the heavy rubble G.');
    note('mk:m3', '2.6" from the drop zone, behind ruin E. The territory of the Sanctifiers is only 4.8" away.');
  },
  b: () =>
    P('After the terrain the Holding player sets up the objective markers. The markers on the official map are only an example.') +
    UL([
      'One marker wholly within the own drop zone, the other two wholly within the own territory and more than 2" from the drop zone.',
      'All on the killzone floor, more than 2" from the killzone edges and more than 4" from each other.',
    ]) +
    P(`${LK('mk:m1', 'Marker 1')} goes into stronghold B: hard to reach. ${LK('mk:m2', 'Marker 2')} lies in the open centre, where the Bloat-Drone can defend it. ${LK('mk:m3', 'Marker 3')} hides behind ruin E, but it is close to the enemy. That will matter.`),
  f: () => fo([8, 10.5], 27, { yaw: 0, p: 1.15 }),
});
st({
  h: 'Two Nemeses, built with the official rules',
  b: () =>
    P(`Each player builds a NEMESIS with the custom builder. It must share the allegiance of the kill team. Both choose size <b>Medium</b>: <b>Control 5</b>, Move 6", Save 4+, 50 wounds, two weapons and one trait.`) +
    UL([
      `${LK('op:neng', 'Penitent Engine')} (IMPERIUM): heavy flamer, dread saw. <b>Crushing Impact</b>: whoever it charges suffers D3+3 damage at once.`,
      `${LK('op:ndro', 'Foetid Bloat-Drone')} (CHAOS): heavy flamer (its plaguespitter), fleshmower. <b>Violent Demise</b>: when it falls, everybody within 3" suffers D6+1 damage.`,
    ]) +
    P('The larger the Nemesis, the smaller the team: beside a medium one the Sanctifiers have 6 instead of 11 operatives, the Plague Marines 3 instead of 6.') +
    R('Activation:', 'a Nemesis is activated <b>twice</b> in each Turning Point, the second time only when all other friendly operatives are expended. Over both activations together it has no more than <b>5AP and 12"</b>.'),
  f: { all: 1, d: 38 },
});
st({
  h: 'Who controls a marker?',
  b: () =>
    P('An operative <b>contests</b> a marker within its control range: visible and within 1". The side whose operatives have the higher total APL there <b>controls</b> it. A tie means that nobody does. In this game five rules change the sum:') +
    UL([
      'A <b>Nemesis</b> counts its Control stat, here 5. It cannot perform the mission action itself, but it can win the control for an operative beside it.',
      `The ${LK('op:fic', 'Icon Bearer')} counts 1 more: 4.`,
      `The ${LK('op:fche', 'Cherub')} counts 1 less: 1.`,
      `The ${LK('op:frel', 'Reliquant')} adds 1 to the total of the Sanctifiers at every marker within 4" of it, if at least one of them contests it (<b>Cult Icon</b>). It does not have to contest the marker itself.`,
      'Real changes of the APL count too: <b>Incentivise</b> (+1) and <b>Nurglings</b> (−1).',
    ]) +
    P('Control cannot change <b>during</b> an action. It is counted when the action begins.'),
  f: { all: 1, d: 38 },
});
st({
  who: 0,
  h: 'Reserve: two operatives wait outside',
  fn: () => note('mk:m3', 'The Death Cult Assassin in reserve is meant for this marker.'),
  b: () =>
    P('When the Advancing player sets up, any of their operatives can be set up <b>in reserve</b>: placed to one side. When it is activated, one of the two happens:') +
    UL([
      'It is set up wholly within the own territory with its base touching a killzone edge, in any order. That counts as its <b>Dash</b> action, so it costs 1AP, and the activation goes on.',
      'Or it waits: it is expended without being set up.',
    ]) +
    P(`The Sanctifiers keep the ${LK('op:fdca', 'Death Cult Assassin')} back, who has 3AP, and the ${LK('op:fche', 'Cherub')}, who has only 5 wounds. Whoever is still in reserve at the end of the battle counts as incapacitated.`),
  f: { all: 1, d: 38, yaw: 0, p: 1.15 },
});
st({
  h: 'Equipment and setting up',
  fn: () => {
    ['neng', 'ndro', 'fcon', 'fpre', 'frel', 'fcfl', 'fic', 'fhg', 'fpc'].forEach(id => put(id, O(id).x, O(id).y));
    note('op:neng', 'Base 60 mm: it just fits wholly into the drop zone, which is 3" deep.');
  },
  b: () =>
    P('Equipment is chosen in secret, up to four options for each player. Here nothing has to be set up on the map. Sanctifiers: Purity Seals, Ecclesiarchy Texts, Imperial Cult Symbols, Sanctification Orbs. Plague Marines: Plague Rounds, Plague Bells, Blight Grenades.') +
    P('Then the player with the initiative begins: first both <b>Nemeses</b>, then each player in turn half of the other operatives (rounded up). All wholly within their drop zone with a <b>Conceal</b> order.') +
    P(`The drop zone of the Sanctifiers is only 3" deep and 9" behind the centreline. The three Plague Marines stand close together around the ${N('ndro')}: all of them want to go through the gap between stronghold B and ruin C.`),
  f: { all: 1, d: 38, yaw: 0, p: 1.0 },
});
/* ---- TP 1 ---- */
chap('TP 1');
st({
  ph: PH(1, SP),
  h: 'Besieged: the Advancing player re-rolls',
  fn: () => {
    S.ini = 0;
    cp(0, 1);
    cp(1, 1);
    tok('fcon', 'orator');
    note('op:fcon', 'ORATOR: Sanctifiers within 6" of him benefit from the SERMON.');
  },
  b: () =>
    P('In the first Turning Point there is a normal roll-off for the initiative. Sanctifiers 2, Plague Marines 4.') +
    R('Besieged:', 'in every Initiative step the Advancing player can re-roll their dice. The Sanctifiers do: <b>5</b>. They win and take the initiative.') +
    UL([
      'Ready: each player gains 1CP (3CP each).',
      '<b>Ministorum Sermon</b> (free): as long as he lives, the Confessor must be the <b>ORATOR</b>.',
      'Nobody plays a Strategy Ploy: the two sides are still too far apart.',
    ]) +
    P('Demolish is not allowed in TP 1. This Turning Point is about positions.'),
  f: { all: 1, d: 36 },
});
st({
  ph: PH(1, FP),
  who: 0,
  h: 'Penitent Engine, 1st activation',
  fn: () => {
    act('neng', 'E');
    mv('neng', [[22.4, 9.8]], { max: 6 });
    note('op:neng', '6" and 1AP of 12" and 5AP used in this Turning Point.');
  },
  b: () =>
    P(`The ${N('neng')} goes first. In the Firefight phase it cannot select <b>Conceal</b> (Towering Size), so it gets an Engage order. <b>Reposition</b> 6" between the ruins.`) +
    P('It stays <b>ready</b>: its second activation comes when all other Sanctifiers are expended. The Sanctifiers have 8 activations in this Turning Point, the Plague Marines only 5. So the Engine will be the last of all, when nobody can answer any more.'),
  f: () => fo('neng', 24, { yaw: 0, p: 0.85 }),
});
st({
  ph: PH(1, FP),
  who: 1,
  h: 'Bloat-Drone, 1st activation: between two markers',
  fn: () => {
    act('ndro', 'E');
    mv('ndro', [[7.68, 9.68], [8.2, 7.2]], { max: 6 });
    note('op:ndro', 'From here it reaches marker 2 as well as marker 3 with one move.');
  },
  b: () =>
    P(`The ${N('ndro')} has to cover two markers with one body. <b>Reposition</b>: 2.9" to the end of ruin C (3") and 2.5" south (3"), 6" altogether. It contests neither marker now, but it is close enough to both of them.`),
  f: () => fo('ndro', 22, { yaw: 0, p: 0.95 }),
});
st({
  ph: PH(1, FP),
  h: 'Both sides move up',
  fn: () => {
    mv('fcon', [[24.7, 11.4]], { max: 3, a: 'Dash' });
    mv('fcon', [[19.4, 9.3]], { max: 6 });
    mv('fpre', [[24.55, 8.5]], { max: 3, a: 'Dash' });
    mv('fpre', [[18.58, 8.4]], { max: 6 });
    mv('fic', [[6.45, 10.9]], { max: 5 });
    mv('fic', [[8.7, 11.3]], { max: 3, a: 'Dash' });
    mv('fpc', [[6.6, 10.9]], { max: 5 });
    ['fcon', 'fpre', 'fic', 'fpc'].forEach(ex);
  },
  b: () =>
    P(`Four activations in turn, all with a <b>Conceal</b> order: ${N('fcon')}, ${N('fic')}, ${N('fpre')}, ${N('fpc')}. The Sanctifiers use <b>Dash</b> and <b>Reposition</b>, 3" and 6", past the Engine: operatives can move through friendly ones, but not stop there. The ${N('fic')} makes 5" and 3" and is the first at marker 2.`) +
    CT('m2', 'In this Turning Point that is worth nothing yet: only what is still in the killzone at the end counts.'),
  f: () => fo([13, 10], 30, { yaw: 0, p: 1.0 }),
});
st({
  ph: PH(1, FP),
  h: 'The second line',
  fn: () => {
    mv('frel', [[27.49, 11.59], [23.5, 11.45]], { max: 6 });
    mv('frel', [[20.8, 10.3]], { max: 3, a: 'Dash' });
    mv('fcfl', [[27.2, 8.32], [26.22, 8.5]], { max: 3, a: 'Dash' });
    mv('fcfl', [[20.65, 8.6]], { max: 6 });
    mv('fhg', [[7.7, 9.6]], { max: 5 });
    ['frel', 'fcfl', 'fhg', 'ndro'].forEach(ex);
    note('op:ndro', '2nd activation used without an action.');
  },
  b: () =>
    P(`${N('frel')} and ${N('fcfl')} follow, on the other side the ${N('fhg')} takes his place between the two markers. Now all Plague Marines are expended, and the ${N('ndro')} <b>must</b> have its second activation. It stays where it is and spends no AP: that is allowed.`),
  f: () => fo([15, 10], 32, { yaw: 0, p: 1.0 }),
});
st({
  ph: PH(1, FP),
  who: 0,
  h: 'Reserve, option 1: the Cherub waits',
  fn: () => {
    note('mk:m2', 'One of the reasons to wait: with 5 wounds the Cherub would not last long beside this marker.');
  },
  b: () =>
    P(`The ${LK('op:fche', 'Cherub')} is activated while it is in reserve. The Sanctifiers choose to <b>expend</b> it. Nobody can shoot at an operative in reserve, and it still counts as an activation: the Plague Marines have to show their plan first.`) +
    P('They can use this in every Turning Point. Only at the end of the battle nobody may be left outside.'),
  f: { all: 1, d: 36, yaw: 0, p: 1.0 },
});
st({
  ph: PH(1, FP),
  who: 0,
  h: 'Reserve, option 2: the Assassin arrives',
  fn: () => {
    put('fdca', 15.5, 0.492);
    mv('fdca', [[12.2, 2.3]], { max: 6 });
    ex('fdca');
    note('op:fdca', 'Set up at the killzone edge (counts as Dash, 1AP), then Reposition. The walls of ruin E hide her.');
  },
  b: () =>
    P(`The ${N('fdca')} arrives: wholly within the territory of the Sanctifiers, her base touching the bottom edge, with <b>Conceal</b>. That counts as a <b>Dash</b> (1AP). Then <b>Reposition</b> 3.8" (4") to the south side of ruin ${LK('tr:E', 'E')}. The walls are between her and all Plague Marines.`) +
    P(`She could go on to ${LK('mk:m3', 'marker 3')} at once, but Demolish is not allowed in TP 1, and there the ${N('ndro')} could reach her. From here it is only one short move.`),
  f: () => fo([12.5, 4], 20, { yaw: 0, p: 0.85 }),
});
st({
  ph: PH(1, FP),
  who: 0,
  h: 'Penitent Engine, 2nd activation',
  fn: () => {
    mv('neng', [[16.45, 9.05]], { max: 6, over: 1 });
    ex('neng');
    note('op:neng', '12" used: no more is allowed in one Turning Point. Still wholly within its own territory.');
  },
  b: () =>
    P(`All others are expended, so the ${N('neng')} may activate again: <b>Reposition</b> 6" over the edge of the light rubble ${LK('tr:I', 'I')}. Towering Size: it moves through terrain less than 2" tall as if it were not there.`) +
    P(`It stops just before the centreline on purpose. <b>Defenders of the Imperium</b>: while it is wholly within its own territory, one of its defence dice is a normal success without rolling.`),
  f: () => fo([15, 9.5], 24, { yaw: 0, p: 0.85 }),
});
/* ---- TP 2 ---- */
chap('TP 2');
st({
  ph: PH(2, SP),
  h: 'Demolish becomes possible',
  fn: () => {
    readyAll();
    S.ini = 0;
    cp(0, 2);
    cp(1, 2);
    ply(1, 'S', 'Lumbering Death');
    cp(1, -1);
  },
  b: () =>
    UL([
      'Initiative: Sanctifiers 5, Plague Marines 3. No re-roll needed.',
      'Ready: Sanctifiers +1CP, Plague Marines +2CP because they do not have the initiative. <b>Ecclesiarchy Texts</b>: 3D6 = 8, less than the 10 wounds of the ORATOR, so the Sanctifiers gain 1CP more. Both have 5CP.',
      '<b>Plague Marines: Lumbering Death</b> (1CP, 4CP left). Their weapons have Ceaseless if they have moved no more than 3" in the activation.',
    ]) + P('The initiative is worth a lot here: whoever goes first can perform Demolish before the enemy comes close to a marker.'),
  f: { all: 1, d: 34, yaw: 0, p: 1.0 },
});
st({
  ph: PH(2, FP),
  who: 0,
  h: 'Demolish with 2AP: marker 3 is gone',
  fn: () => {
    mv('fdca', [[10, 2.35]], { max: 6 });
    S.mk.forEach(m => m.id === 'm3' && ring(m.x, m.y, 1.2, 'Marker 3 removed', '#ff9a3d', 0.3));
    KX.was = CT('m3');
    unmk('m3');
    ex('fdca');
  },
  b: () =>
    P(`The ${N('fdca')} goes first: <b>Reposition</b> 2.2" (3") to marker 3. She has an APL of 3, so <b>2AP</b> are left for Demolish.`) +
    KX.was.replace(/<a href="#" data-pk="mk:m3"[^>]*>(.*?)<\/a>/, '$1') +
    DI([['Demolish: 2 dice, one of them must be a 3+', 'f1 n4', 1]], 'The 4 is enough: the marker is removed from the killzone. If the battle ended now, it would be worth 2VP to the Sanctifiers.') +
    P('No enemy is within her control range, otherwise the action would not be possible. That no Plague Marine stood beside the marker was the mistake of the last Turning Point.'),
  f: () => fo([9.8, 4], 18, { yaw: 0, p: 0.85 }),
});
st({
  ph: PH(2, FP),
  who: 1,
  h: 'The Bloat-Drone strikes back',
  fn: () => {
    mv('ndro', [[8.9, 3.7]], { max: 8, charge: 1, a: 'Charge' });
    dmg('fdca', 8);
    dmg('ndro', 4);
    note('op:ndro', '4" and 2AP used. Its second activation has to wait until the three Plague Marines are expended.');
  },
  b: () =>
    P(`The ${N('ndro')} <b>charges</b> the ${N('fdca')}, 3.6" (4"). In a fight two hits are enough, with the heavy flamer it would need three.`) +
    DI([
      ['Bloat-Drone · fleshmower (5 dice, 2+, damage 4/5, Brutal): 6, 5, 3, 2, 1', 'c6 n5 n3 n2 f1'],
      ['Death Cult Assassin · ritual blades (4 dice, 2+, damage 4/6): 5, 4, 2, 1', 'n5 n4 n2 f1'],
    ]) +
    FI(
      ['ndro', 50],
      ['fdca', 8],
      [
        ['ndro', 'c', 5],
        ['fdca', 'n', 4, 'Her normal successes cannot block: Brutal allows only critical blocks. So she strikes.'],
        ['ndro', 'n', 4],
      ],
    ) +
    P('She falls, but the marker stays removed. And the Bloat-Drone has paid a price: it is far from the centre now, and its second activation comes only at the very end.'),
  f: () => fo([9.4, 3.6], 16, { yaw: 0.2, p: 0.8 }),
});
st({
  ph: PH(2, FP),
  who: 0,
  h: 'Lead the Procession',
  fn: () => {
    mv('fcon', [[16.4, 9.3], [14.7, 10.6]], { max: 6, nochk: 1 });
    mv('fpre', [[16.1, 7.25]], { max: 3, a: 'Free' });
    mv('frel', [[19.3, 9.2]], { max: 3, a: 'Free' });
    mv('fcfl', [[18.2, 8.6]], { max: 3, a: 'Free' });
    ex('fcon');
    note('op:fcon', 'Conceal, in cover behind the heavy rubble G.');
  },
  b: () =>
    P(`From the second Turning Point the ORATOR pulls the others along: when the ${N('fcon')} moves, every Sanctifier that benefits from the SERMON and is visible to him can move up to 3" for free afterwards.`) +
    P(`He makes a <b>Reposition</b> of 6" behind the rubble ${LK('tr:G', 'G')}. Then ${N('fpre')}, ${N('frel')} and ${N('fcfl')} make a free <b>Reposition</b> of 3" each. All of them are still <b>ready</b>. For the ${N('fpre')} this decides everything: now marker 2 is within one move, and 1AP is left for Demolish.`),
  f: () => fo([15.5, 9], 22, { yaw: 0, p: 0.95 }),
});
st({
  ph: PH(2, FP),
  who: 1,
  h: 'The Plague Marines shoot at the Engine',
  fn: () => {
    ord('fpc', 'E');
    ord('fhg', 'E');
    shot('fpc', 'neng', 'Plague wind');
    shot('fhg', 'neng', 'Plague spewer');
    mv('fhg', [[5.8, 9.4]], { max: 3, a: 'Dash' });
    ['fpc', 'fhg', 'frel'].forEach(ex);
    note('op:fhg', 'Moved back after shooting: more than 2" away from the Icon Bearer, so one Torrent weapon cannot hit both.');
  },
  b: () =>
    P(`The ${N('fpc')} and the ${N('fhg')} fire at the only target they see: the ${N('neng')}. As a Nemesis it rolls one more defence dice (<b>Extra Defence</b>), and one of the four is a success without rolling (<b>Defenders of the Imperium</b>). Between the two shots the ${N('frel')} uses up her activation without an action.`) +
    DI(
      [
        ['Plague wind (6 dice, 3+): 5, 4, 3, 2 and two re-rolled 1s', 'n5 n4 n3 f2 r1>f2 r1>f2'],
        ['Engine: 1 without rolling, 6, 4, 2', 'a c6 n4 f2', 1],
        ['Plague spewer (5 dice, 2+): 5, 4, 3 and two re-rolled 1s', 'n5 n4 n3 r1>f1 r1>f1'],
        ['Engine: 1 without rolling, 5, 4, 4', 'a n5 n4 n4', 1],
      ],
      'Severe turns one normal hit of each attack into a critical one. The first time the 6 blocks it, the second time two normal saves together do. The other saves block the normal hits: no damage at all.',
    ) +
    P('Both Plague Marines are expended now. Neither of them stands beside marker 2.'),
  f: () => fo([11.5, 9.5], 24, { yaw: 0, p: 0.9 }),
});
st({
  ph: PH(2, FP),
  who: 0,
  h: 'The Engine wins the control',
  fn: () => {
    mv('neng', [[12.2, 8.5]], { max: 6, over: 1 });
    shot('neng', 'fic', 'Heavy flamer');
    dmg('fic', 5);
    dmg('fpc', 6);
    note('op:neng', '1st activation: 5" and 2AP. It contests marker 2, but nobody is within its control range.');
  },
  b: () =>
    P(`Now the ${N('neng')} makes its <b>Reposition</b> of 4.3" (5") to marker 2 and shoots the ${N('fic')} with the heavy flamer. <b>Torrent 2"</b>: the ${N('fpc')} is within 2" of him and is hit too. The ${N('fhg')} has moved away in time.`) +
    DI(
      [
        ['Heavy flamer at the Icon Bearer (5 dice, 2+, damage 3): 5, 4, 3, 2, 1', 'n5 n4 n3 n2 f1'],
        ['Icon Bearer (Save 3+): 5, 3, 2', 'n5 n3 f2', 1],
        ['The same weapon at the Plaguecaster: 5, 5, 4, 2, 1', 'n5 n5 n4 n2 f1'],
        ['Plaguecaster: 6, 1, 1', 'c6 f1 f1', 1],
      ],
      'Icon Bearer: two hits get through, Disgustingly Resilient stops 1: 5 damage, 9/14. Plaguecaster: three hits, Disgustingly Resilient (6, 5, 4) stops 1 each time: 6 damage, 8/14.',
    ) +
    CT('m2', 'The Engine cannot perform Demolish. It has opened the door for somebody else.'),
  f: () => fo([10.5, 10], 19, { yaw: 0, p: 0.85 }),
});
st({
  ph: PH(2, FP),
  who: 1,
  h: 'The Icon Bearer can only shoot',
  fn: () => {
    ord('fic', 'E');
    shot('fic', 'neng', 'Bolt pistol');
    ex('fic');
  },
  b: () =>
    P(`The ${N('fic')} is the last of the three. As an <b>Astartes</b> he shoots twice with the bolt pistol (Plague Rounds: Severe, Poison).`) +
    DI(
      [
        ['1st shot (4 dice, 3+): 5, 3, 2, 1', 'n5 n3 f2 f1'],
        ['Engine (4 dice, 4+): 6, 4, 3, 1', 'c6 n4 f3 f1', 1],
        ['2nd shot: 4, 2, 2, 1', 'n4 f2 f2 f1'],
        ['Engine: 5, 4, 2, 2', 'n5 n4 f2 f2', 1],
      ],
      'Both shots are blocked. The second time two normal saves stop the hit that Severe has made critical.',
    ) +
    P(`He cannot bring in help: ${N('fpc')} and ${N('fhg')} are expended, and the ${N('ndro')} stands far in the south. One more Plague Marine at the marker would make it 7 against 7.`),
  f: () => fo([10.5, 10], 18, { yaw: 0.2, p: 0.85 }),
});
st({
  ph: PH(2, FP),
  who: 0,
  h: 'Demolish with 1AP: it fails',
  fn: () => {
    mv('fpre', [[12.51, 9.38], [12.4, 10.25]], { max: 6, nochk: 1 });
    ex('fpre');
  },
  b: () =>
    P(`Exactly the right moment: the ${N('fpre')} makes a <b>Reposition</b> of 6" past the Engine to the marker (operatives can move through friendly ones).`) +
    CT('m2', 'His last AP goes into Demolish.') +
    DI([['Demolish: 1 dice, 3+', 'f2', 1]], 'A 2. Marker 2 stays.') +
    P(`The ${N('fpre')} and the ${N('fic')} both contest the marker, but they are 1.5" apart from each other, measured between their bases. If he were within 1" of an enemy, he could not even try.`.replace('1.5"', fmt(gap('fpre', 'fic')))),
  f: () => fo([11, 10.5], 16, { yaw: 0, p: 0.9 }),
});
st({
  ph: PH(2, FP),
  who: 1,
  h: 'The Bloat-Drone returns to the centre',
  fn: () => {
    mv('ndro', [[8.8, 9.0]], { max: 6 });
    shot('ndro', 'fpre', 'Heavy flamer');
    dmg('fpre', 7);
    ex('ndro');
    note('op:ndro', 'Both activations used: 10" of 12" and 4AP of 5.');
  },
  b: () =>
    P(`All three Plague Marines are expended, so the ${N('ndro')} has its second activation: <b>Reposition</b> 5.3" (6") back to marker 2 and <b>Shoot</b> at the ${N('fpre')}. The ${N('neng')} is within 2" of him and is hit too.`) +
    DI(
      [
        ['Heavy flamer at the Preacher (5 dice, 2+, damage 3): 6, 5, 4, 2, 1', 'c6 n5 n4 n2 f1'],
        ['Preacher (Save 5+): 5, 2, 1', 'n5 f2 f1', 1],
        ['At the Engine: 5, 3, 2, 1, 1', 'n5 n3 n2 f1 f1'],
        ['Engine (4 dice): 6, 5, 4, 1', 'c6 n5 n4 f1', 1],
      ],
      'Three hits, 9 damage: the Preacher is incapacitated. The Engine blocks everything.',
    ) +
    CT('m2', 'One Turning Point is not enough: the Sanctifiers must win the centre again.'),
  f: () => fo([10.5, 9.5], 18, { yaw: 0, p: 0.85 }),
});
st({
  ph: PH(2, FP),
  h: 'Two activations against two counteractions',
  fn: () => {
    heal('fic', 5);
    act('fcfl', 'E');
    mv('fcfl', [[14.6, 8.9]], { max: 6 });
    shot('fcfl', 'ndro', 'Twin hand flamers');
    dmg('ndro', 6);
    tok('ndro', 'blaze');
    dmg('fic', 3);
    ex('fcfl');
    ply(0, 'F', 'Rosarius');
    cp(0, -1);
  },
  b: () =>
    UL([
      `The ${LK('op:fche', 'Cherub')} waits in reserve again and is expended.`,
      `<b>Counteract</b>: all Plague Marines are expended, the Sanctifiers still have ready operatives. The ${N('fpc')} performs <b>Putrescent Vitality</b> (1AP): 2D6 = 5 and 2, the ${N('fic')} regains 5 wounds.`,
      `The ${N('fcfl')} makes a <b>Reposition</b> of 3.6" (4") and shoots with both hand flamers at two targets (<b>Twin Torrent</b>).`,
    ]) +
    DI(
      [
        ['Twin hand flamers at the Bloat-Drone (4 dice, 2+, damage 3): 6, 4, 3, 1', 'c6 n4 n3 f1'],
        ['Bloat-Drone (4 dice, 4+): 5, 2, 2, 1', 'n5 f2 f2 f1', 1],
        ['At the Icon Bearer: 5, 3, 2, 1', 'n5 n3 n2 f1'],
        ['Icon Bearer: 6, 4, 2', 'c6 n4 f2', 1],
      ],
      'Bloat-Drone: 6 damage and, because of the critical hit, a <b>Blaze</b> token. Icon Bearer: 3 damage (Disgustingly Resilient: 2, no effect).',
    ) +
    P(`<b>Counteract</b> again: the ${N('fhg')} hits the ${N('fcfl')} with two shots of his bolt pistol. One is saved, the other is ignored with the ploy <b>Rosarius</b> (1CP).`),
  f: () => fo([11, 9.5], 20, { yaw: 0, p: 0.9 }),
});
st({
  ph: PH(2, FP),
  who: 0,
  h: 'Engine, 2nd activation: one flame, four targets',
  fn: () => {
    shot('neng', 'ndro', 'Heavy flamer');
    dmg('ndro', 6);
    dmg('fpc', 2);
    dmg('fhg', 5);
    ex('neng');
  },
  b: () =>
    P(`The ${N('neng')} is the last one again. The Plague Marines stand close around their Bloat-Drone, all of them within 2" of it: with <b>Torrent 2"</b> every one of them is a target. The dice are rolled for each target separately.`) +
    UL([
      'Bloat-Drone: four hits, two saved: <b>6 damage</b> (34/50).',
      'Icon Bearer: three hits, all saved.',
      'Plaguecaster: three hits, two saved, Disgustingly Resilient 5: <b>2 damage</b> (6/14).',
      'Heavy Gunner: four hits, two saved, Disgustingly Resilient 5 and 2: <b>5 damage</b> (9/14).',
    ]) +
    P(`It could also charge now. But the ${N('ndro')} strikes back with five dice on 2+, and the Engine would rather begin the fight fresh in the next Turning Point.`) +
    `<div class="now">End of TP 2: ${FVP(2, 4)}</div>`,
  f: () => fo([9.5, 9.5], 19, { yaw: 0, p: 0.9 }),
});
/* ---- TP 3 ---- */
chap('TP 3');
st({
  ph: PH(3, SP),
  h: 'Rally the Flock and Contagion',
  fn: () => {
    readyAll();
    S.ini = 0;
    cp(0, 1);
    cp(1, 2);
    ply(0, 'S', 'Rally the Flock');
    cp(0, -1);
    ply(1, 'S', 'Contagion');
    cp(1, -1);
    ord('fcfl', 'C');
    mv('fcfl', [[14.55, 11.8]], { max: 3, a: 'Dash', nochk: 1 });
    note('op:fcfl', 'Conceal and in cover behind the rubble G: no valid target.');
  },
  b: () =>
    UL([
      'Initiative: Sanctifiers 6, Plague Marines 4.',
      'Ready: Sanctifiers +1CP (5CP), Plague Marines +2CP (6CP). Ecclesiarchy Texts: 3D6 = 12, nothing.',
      `<b>Sanctifiers: Rally the Flock</b> (1CP). Sanctifiers that benefit from the SERMON make a free <b>Dash</b> towards the ORATOR. The ${N('fcfl')} goes behind the rubble ${LK('tr:G', 'G')} with Conceal: before, he was standing in the open.`,
      `<b>Plague Marines: Contagion</b> (1CP). Enemies within 3" of the Icon Bearer have −2" Move and hit 1 worse. That applies to a Nemesis too: the ${N('neng')} stands close enough.`,
    ]) + CT('m2', 'Demolish is out of the question until the Bloat-Drone is gone or more Sanctifiers are here.'),
  f: () => fo([12, 10], 22, { yaw: 0, p: 0.95 }),
});
st({
  ph: PH(3, FP),
  who: 0,
  h: 'Nemesis against Nemesis',
  fn: () => {
    act('neng', 'E');
    mv('neng', [[11.7, 9.4]], { max: 6, charge: 1, a: 'Charge', nochk: 1 });
    dmg('ndro', 15);
    dmg('neng', 8);
    note('op:neng', '1st activation: Charge and Fight, 2AP.');
  },
  b: () =>
    P(`The ${N('neng')} <b>charges</b> the ${N('ndro')}. It is only 1.1", but <b>Crushing Impact</b> asks for a Charge, not for a distance: D3 = 2, plus 3, <b>5 damage</b>. Then <b>Fight</b>. Because of Contagion the dread saw hits on 4+.`) +
    DI([
      ['Engine · dread saw (5 dice, 4+, damage 4/5, Rending): 6, 4, 3, 2, 1', 'c6 n4 f3 f2 f1'],
      ['Bloat-Drone · fleshmower (5 dice, 2+, damage 4/5, Brutal): 5, 3, 1, 1, 1', 'n5 n3 f1 f1 f1'],
    ]) +
    P('Rending: with a critical success the 4 becomes critical too. So the Engine has two critical successes.') +
    FI(
      ['neng', 50],
      ['ndro', 29],
      [
        ['neng', 'c', 5],
        ['ndro', 'n', 4, 'A normal success cannot block a critical one, so the Bloat-Drone strikes.'],
        ['neng', 'c', 5],
        ['ndro', 'n', 4],
      ],
    ),
  f: () => fo([10.3, 9.3], 15, { yaw: 0.25, p: 0.8 }),
});
st({
  ph: PH(3, FP),
  who: 1,
  h: 'Commanding Declamation needs a 6',
  fn: () => {
    dmg('ndro', 2);
    untok('ndro', 'blaze');
    dmg('neng', 9);
    dmg('ndro', 8);
    note('op:ndro', 'Injured: it hits 1 worse and has no Extra Defence any more.');
  },
  b: () =>
    P(`The ${N('ndro')} is activated. <b>Blaze</b>: D3 = 2 damage (17/50). A 5 removes the token. It has less than half of its wounds, so it is <b>injured</b> and hits 1 worse.`) +
    P(`It wants to <b>Fight</b>. The ${N('fcon')} is 4.3" away and sees it: <b>Commanding Declamation</b>. A D6 must be higher than the APL of the enemy, and for a Nemesis its <b>Control</b> counts instead: higher than 5. He rolls a <b>5</b>. Against a Plague Marine that would have been enough. Because it failed, he can try again later.`) +
    DI([
      ['Bloat-Drone · fleshmower (3+, injured): 6, 4, 2, 2, 1', 'c6 n4 f2 f2 f1'],
      ['Engine · dread saw (4+): 5, 4, 3, 2, 1', 'n5 n4 f3 f2 f1'],
    ]) +
    FI(
      ['ndro', 17],
      ['neng', 42],
      [
        ['ndro', 'c', 5],
        ['neng', 'n', 4],
        ['ndro', 'n', 4],
        ['neng', 'n', 4],
      ],
    ),
  f: () => fo([11.5, 9.6], 17, { yaw: 0, p: 0.85 }),
});
st({
  ph: PH(3, FP),
  h: 'A fight does not protect a Nemesis',
  fn: () => {
    ex('fcon');
    ord('fpc', 'E');
    heal('ndro', 7);
    shot('fpc', 'neng', 'Plague wind');
    dmg('neng', 2);
    tok('neng', 'poison');
    tok('fcon', 'poison');
    ex('fpc');
    note('op:fcon', 'Poisoned by Poisonous Miasma: that makes him a possible target for Nurglings in the next Turning Point.');
  },
  b: () =>
    P(`The ${N('fcon')} stays behind his rubble and is expended. Then the ${N('fpc')} uses all of his 3AP:`) +
    UL([
      '<b>Putrescent Vitality</b> on the Bloat-Drone: 2D6 = 3 and 4, exactly 7: it regains <b>7 wounds</b> (16/50).',
      '<b>Plague wind</b> at the Engine: one critical hit is blocked, one normal hit gets through: <b>2 damage</b> and a Poison token.',
      `<b>Poisonous Miasma</b> on the ${N('fcon')}, visible over the low rubble and 6.8" away: a Poison token. Being in cover does not help against it.`,
    ]) +
    R('Towering Size:', 'normally nobody can shoot at an enemy that is within control range of a friendly operative. A Nemesis can always be shot, even in the middle of a fight.'),
  f: () => fo([10.5, 10], 21, { yaw: 0, p: 0.9 }),
});
st({
  ph: PH(3, FP),
  h: 'Fire at the Engine',
  fn: () => {
    mv('frel', [[15.3, 8.6]], { max: 6 });
    ord('fhg', 'E');
    ord('fic', 'E');
    shot('fhg', 'neng', 'Plague spewer');
    dmg('neng', 3);
    shot('fic', 'neng', 'Bolt pistol');
    dmg('neng', 3);
    ['frel', 'fhg', 'fic'].forEach(ex);
  },
  b: () =>
    P(`${N('frel')} moves up 4" (<b>Reposition</b>, Conceal). ${N('fhg')} and ${N('fic')} see the ${N('neng')} and nothing else, so they shoot at it. The ${LK('op:fche', 'Cherub')} waits in reserve for the third time.`) +
    DI(
      [
        ['Plague spewer (5 dice, 2+, Severe): 5, 4, 2, 2, 1', 'n5 n4 n2 n2 f1'],
        ['Engine (4 dice, 4+): 6, 5, 4, 2', 'c6 n5 n4 f2', 1],
        ['Two shots with the bolt pistol, together', 'c6 n4 n3 f2 f2 f2 f1 f1'],
        ['Engine, together', 'c6 n5 f3 f3 f2 f2 f1 f1', 1],
      ],
      'One normal hit gets through each time: 3 + 3 damage. The Engine has 25/50.',
    ) +
    P('It is not wholly within its own territory any more, so it has lost the defence dice of the Imperium.'),
  f: () => fo([11, 9.6], 21, { yaw: 0, p: 0.9 }),
});
st({
  ph: PH(3, FP),
  who: 0,
  h: '7 against 9: no chance for Demolish',
  fn: () => {
    act('fcfl', 'E');
    mv('fcfl', [[14.49, 13.62], [12.51, 13.62], [12.2, 12.2]], { max: 6, nochk: 1 });
    shot('fcfl', 'fpc', 'Twin hand flamers');
    dmg('fpc', 6);
    shot('fcfl', 'fhg', 'Twin hand flamers');
    dmg('fhg', 6);
    ex('fcfl');
  },
  b: () =>
    P(`The ${N('fcfl')} has waited until all three Plague Marines were expended. <b>Reposition</b> around the rubble ${LK('tr:G', 'G')} to marker 2 (6").`) +
    CT('m2', 'So Demolish is not possible, and he uses his second AP to shoot.') +
    DI(
      [
        ['Twin hand flamers at the Plaguecaster (4 dice, 2+, damage 3): 5, 4, 2, 2', 'n5 n4 n2 n2'],
        ['Plaguecaster (Save 3+): 5, 2, 1', 'n5 f2 f1', 1],
        ['At the Heavy Gunner: 6, 5, 3, 1', 'c6 n5 n3 f1'],
        ['Heavy Gunner: 4, 2, 1', 'n4 f2 f1', 1],
      ],
      'Plaguecaster: three hits, at least 6 damage whatever Disgustingly Resilient does: <b>incapacitated</b>. Heavy Gunner: 6 damage and a Blaze token, 3/14.',
    ),
  f: () => fo([9.8, 11], 20, { yaw: 0, p: 0.9 }),
});
st({
  ph: PH(3, FP),
  h: 'Both Nemeses, 2nd activation',
  fn: () => {
    tok('fhg', 'blaze');
    dmg('neng', 4);
    dmg('ndro', 4);
    dmg('neng', 1);
    dmg('ndro', 5);
    ex('ndro');
    ex('neng');
    note('op:neng', 'Injured: less than half of its wounds.');
  },
  b: () =>
    P(`Within 1" of an enemy the ${N('ndro')} could only fall back, and then the marker would be open. It fights:`) +
    FI(
      ['ndro', 16],
      ['neng', 25],
      [
        ['ndro', 'n', 4],
        ['neng', 'n', 4],
      ],
    ) +
    P(`Then the ${N('neng')}, at the end of the Turning Point. Its Poison token costs it 1 wound first.`) +
    FI(
      ['neng', 20],
      ['ndro', 12],
      [
        ['neng', 'c', 5, 'The Bloat-Drone has rolled no success, and the Engine only this one.'],
      ],
    ) +
    `<div class="now">End of TP 3: ${FVP(3, 5)} Both Nemeses are injured: 1VP for each side.</div>`,
  f: () => fo([10.3, 9.3], 16, { yaw: 0.25, p: 0.8 }),
});
/* ---- TP 4 ---- */
chap('TP 4');
st({
  ph: PH(4, SP),
  h: 'Nurglings on the Confessor',
  fn: () => {
    readyAll();
    S.ini = 1;
    cp(0, 3);
    cp(1, 1);
    ply(1, 'S', 'Nurglings');
    cp(1, -1);
    tok('fcon', 'nurg');
    note('op:fcon', 'APL 1 until the end of his next activation: he can no longer move to a marker and perform Demolish in the same activation.');
  },
  b: () =>
    UL([
      'Initiative: Sanctifiers 4, Plague Marines 6. Re-roll: 2. The Plague Marines take the initiative.',
      'Ready: Plague Marines +1CP (6CP), Sanctifiers +2CP. Ecclesiarchy Texts: 3D6 = 8, less than 10: +1CP (7CP).',
      `<b>Plague Marines: Nurglings</b> (1CP). The ${N('fcon')} is within 7" of a Plague Marine and has a Poison token, so he is a possible target: <b>−1 APL</b> until the end of his next activation.`,
    ]) +
    P(`Why him and not the ${N('fcfl')} at the marker? The Plague Marines go first now and can deal with the Conflagrator themselves. The Confessor is out of their reach, but with 2AP he could move to the marker and try Demolish.`),
  f: () => fo([12, 10.5], 22, { yaw: 0, p: 0.95 }),
});
st({
  ph: PH(4, FP),
  who: 1,
  h: 'The Bloat-Drone attacks once more',
  fn: () => {
    act('ndro', 'E');
    dmg('neng', 5);
    dmg('ndro', 4);
  },
  b: () =>
    P(`The Plague Marines begin with the ${N('ndro')}. It has only 7 wounds left. A Fall Back would save it for the moment, but then the Sanctifiers would control marker 2 with a ready Conflagrator beside it. So it fights, and hopes for a good roll.`) +
    DI([
      ['Bloat-Drone · fleshmower (3+): 6, 2, 2, 1, 1', 'c6 f2 f2 f1 f1'],
      ['Engine · dread saw (4+, injured): 5, 3, 3, 2, 1', 'n5 f3 f3 f2 f1'],
    ]) +
    FI(
      ['ndro', 7],
      ['neng', 20],
      [
        ['ndro', 'c', 5],
        ['neng', 'n', 4],
      ],
    ),
  f: () => fo([10.3, 9.3], 15, { yaw: 0.25, p: 0.8 }),
});
st({
  ph: PH(4, FP),
  who: 0,
  h: 'Violent Demise hits everybody at the marker',
  fn: () => {
    act('neng', 'E');
    dmg('neng', 1);
    dmg('ndro', 3);
    ring(8.8, 9.0, 1.18 + 3, 'Violent Demise 3"', '#ff9a3d');
    dmg('fhg', 3);
    dmg('fic', 3);
    dmg('neng', 3);
    dmg('fcfl', 3);
    note('op:neng', '1st activation: Fight, 1AP.');
  },
  b: () =>
    P(`The ${N('neng')} answers at once (Poison: 1 damage) and fights. As the attacker it strikes first, and the first success is enough: 4 damage against 3 wounds. The ${N('ndro')} is <b>incapacitated</b>: 2VP for the Sanctifiers at the end.`) +
    R('Violent Demise:', 'before it is removed, every other operative within 3" suffers D6+1 damage, friend or foe. The roll is a 2: <b>3 damage</b> each.') +
    UL([
      `${N('fhg')}: 3 wounds left, <b>incapacitated</b>.`,
      `${N('fic')}: 8/14. Disgustingly Resilient does not help, because this is not damage of an attack dice.`,
      `${N('neng')}: 11/50.`,
      `${N('fcfl')}: 2.5" away, 4/7.`,
    ]) +
    CT('m2', 'The Sanctifiers have it back. But now it is the turn of the Icon Bearer.'),
  f: () => fo([10, 10], 18, { yaw: 0, p: 0.9 }),
});
st({
  ph: PH(4, FP),
  who: 1,
  h: 'The Icon Bearer removes the danger',
  fn: () => {
    act('fic', 'E');
    mv('fic', [[10.61, 11.39], [11.1, 12.4]], { max: 7, charge: 1, a: 'Charge', nochk: 1 });
    dmg('fcfl', 4);
    shot('fic', 'neng', 'Bolt pistol');
    ex('fic');
  },
  b: () =>
    P(`The ${N('fic')} <b>charges</b> the ${N('fcfl')} with 3.4" (4"), across the marker. He still contests it.`) +
    FI(
      ['fic', 8],
      ['fcfl', 4],
      [
        ['fic', 'c', 4],
      ],
    ) +
    P(`The ${N('fcfl')} is incapacitated. He was still ready, and the ${N('frel')} is close enough for <b>Imperial Cult Devotion</b>: one free action before he is removed. It does not help: within control range of an enemy neither Demolish nor Shoot is possible.`) +
    P(`With his last AP the ${N('fic')} shoots at the ${N('neng')}: one hit, one save.`),
  f: () => fo([11.2, 11], 17, { yaw: 0.2, p: 0.85 }),
});
st({
  ph: PH(4, FP),
  who: 0,
  h: 'Second attempt at marker 2: another failure',
  fn: () => {
    mv('frel', [[11.41, 9.02], [9.9, 9.0]], { max: 6, nochk: 1 });
    ex('frel');
  },
  b: () =>
    P(`The ${N('frel')} takes over: <b>Reposition</b> of 6" past the Engine to the west side of the marker, 2.5" away from the ${N('fic')}. 1AP is left for Demolish.`) +
    CT('m2') +
    DI([['Demolish: 1 dice, 3+', 'f1', 1]], 'A 1. Two attempts with 1AP each have failed: the chance of that was only 1 in 9. With 2AP at once it would have been the same number of dice, but in one activation.') +
    P('Two single dice in two Turning Points give the enemy time to answer. That is the lesson of this marker: save the AP, do not save the operative.'),
  f: () => fo([10.7, 10.5], 16, { yaw: 0, p: 0.9 }),
});
st({
  ph: PH(4, FP),
  who: 1,
  h: 'Counteract: contact blocks the action',
  fn: () => {
    mv('fic', [[10.2, 10.65]], { max: 2, charge: 1, a: 'Charge', nochk: 1 });
    note('op:fic', 'Within control range of the Reliquant and the Engine.');
  },
  b: () =>
    P(`The Plague Marines have no ready operative left, so the ${N('fic')} may <b>counteract</b>: one action of 1AP, with no more than 2" of movement. He uses it for a <b>Charge</b> of 2" to the ${N('frel')}.`) +
    P('Why no attack? Because his place matters more. Demolish is not possible within control range of an enemy. If she begins the next Turning Point like this, she first has to fall back: 2AP. The totals on the marker have not changed, but the way to the action is blocked.') +
    CT('m2'),
  f: () => fo([10.4, 10], 15, { yaw: 0, p: 0.9 }),
});
st({
  ph: PH(4, FP),
  who: 0,
  h: 'The Cherub arrives, the Engine retreats',
  fn: () => {
    act('fcon', 'C');
    dmg('fcon', 1);
    mv('fcon', [[14.63, 9.24], [13.85, 8.85]], { max: 6, nochk: 1 });
    untok('fcon', 'nurg');
    ex('fcon');
    put('fche', 15.5, 0.492);
    mv('fche', [[14.2, 7.0]], { max: 7, fly: 1 });
    ex('fche');
    dmg('neng', 1);
    mv('neng', [[15.65, 9.15]], { max: 4, back: 1, over: 1, a: 'Fall Back' });
    mv('neng', [[18.64, 8.95]], { max: 3, over: 1, a: 'Dash' });
    ex('neng');
    note('op:neng', 'More than 8" away from the Icon Bearer: out of range of his bolt pistol.');
  },
  b: () =>
    UL([
      `${N('fcon')}: Poison, 1 damage. With an APL of 1 he has one <b>Reposition</b>, 3" to the south side of the rubble.`,
      `${N('fche')}: arrives from reserve at the bottom edge (1AP) and flies 6.6" (<b>Reposition</b>). It is ready for the next Turning Point.`,
      `${N('neng')}, 2nd activation: Poison, 10/50. <b>Fall Back</b> (2AP) 4", because an injured operative has −2" Move, then <b>Dash</b> 3" (1AP).`,
    ]) +
    P(`The Engine could fight the Icon Bearer as well. But he strikes back with five dice, and if it falls, the Plague Marines score <b>2VP</b> instead of 1VP. It has done its work: the Bloat-Drone is gone.`),
  f: () => fo([14, 8.5], 24, { yaw: 0, p: 0.95 }),
});
st({
  ph: PH(4, 'End of the Turning Point'),
  h: 'Besieged: does the battle go on?',
  b: () =>
    `<div class="now">${FVP(4, 5)}</div>` +
    UL([
      'Sanctifiers: marker 3 removed (2VP), Bloat-Drone incapacitated (2VP).',
      'Plague Marines: markers 1 and 2 still there (4VP), Engine injured (1VP).',
    ]) +
    R('Besieged:', 'at the end of each Turning Point after the third, the Advancing player can roll a D6 if they have an operative within the territory of the Holding player. On a 3+ another Turning Point is played.') +
    P(`The ${N('frel')} stands in enemy territory, so they may roll: <b>4</b>. The battle goes on. They need not roll: whoever is ahead lets the battle end.`),
  f: { all: 1, d: 36, yaw: 0, p: 1.0 },
});
/* ---- TP 5 ---- */
chap('TP 5');
st({
  ph: PH(5, SP),
  h: 'The re-roll that decides the battle',
  fn: () => {
    readyAll();
    S.ini = 0;
    cp(0, 1);
    cp(1, 2);
    ply(1, 'S', 'Contagion');
    cp(1, -1);
  },
  b: () =>
    UL([
      'Initiative: Sanctifiers 3, Plague Marines 5. Re-roll (Besieged): <b>6</b>. The Sanctifiers begin.',
      'Ready: Sanctifiers +1CP (8CP), Plague Marines +2CP (7CP). Ecclesiarchy Texts: 3D6 = 11, more than the 9 wounds of the ORATOR.',
      '<b>Plague Marines: Contagion</b> (1CP): enemies within 3" of the Icon Bearer hit 1 worse and have −2" Move.',
    ]) +
    CT('m2', 'But the Icon Bearer blocks the Reliquant.') +
    P('The plan of the Sanctifiers has four parts: free the Reliquant, keep the Icon Bearer busy, give her a third AP, and win the control without the Engine.'),
  f: () => fo([12.5, 9.5], 20, { yaw: 0, p: 0.95 }),
});
st({
  ph: PH(5, FP),
  who: 0,
  h: 'The Confessor frees the Reliquant',
  fn: () => {
    act('fcon', 'E');
    dmg('fcon', 1);
    mv('fcon', [[12.37, 9.24], [11.6, 10.2]], { max: 8, charge: 1, a: 'Charge', nochk: 1 });
    mv('frel', [[12.1, 9.0]], { max: 3, back: 1, a: 'Free Fall Back', nochk: 1 });
    ex('fcon');
    ply(0, 'F', 'Rosarius');
    cp(0, -1);
    note('op:frel', 'Still ready, and no longer within control range of an enemy.');
  },
  b: () =>
    P(`${N('fcon')}: Poison, 8/10. He <b>charges</b> the ${N('fic')} (4"). <b>Lead the Procession</b> works after a Charge too, and the free move of the others can be a <b>Fall Back</b>: the ${N('frel')} leaves the ${N('fic')} for free, 2.2", and stays at the marker.`) +
    P('Then he fights. Contagion: he hits on 4+.') +
    FI(
      ['fcon', 8],
      ['fic', 8],
      [
        ['fcon', 'bc', 0, 'His only success is critical. He uses it to block the critical hit of the Icon Bearer.'],
        ['fic', 'n', 0, 'Rosarius (1CP): the damage of one normal success is ignored.'],
      ],
    ) +
    P(`More important than any damage: the ${N('fic')} is now within control range of an enemy. He cannot shoot and cannot charge anybody else.`),
  f: () => fo([11.5, 9.8], 16, { yaw: 0, p: 0.9 }),
});
st({
  ph: PH(5, FP),
  who: 1,
  h: 'The Icon Bearer is stuck',
  fn: () => {
    dmg('fcon', 6);
    ex('fic');
  },
  b: () =>
    P(`The ${N('fic')} has 3AP. A <b>Fall Back</b> would cost 2AP and leave the marker to the enemy. So he uses <b>Fight</b> twice (<b>Astartes</b>) and tries to kill the ${N('fcon')} quickly.`) +
    FI(
      ['fic', 8],
      ['fcon', 8],
      [
        ['fic', 'c', 3, 'Plague knife, 4 damage, 1 less because of the SERMON.'],
        ['fcon', 'bn', 0, 'He does not strike back: he has to stay alive.'],
        'Second Fight action',
        ['fic', 'c', 3],
        ['fcon', 'bn', 0],
      ],
    ) +
    P(`The Confessor stands with <b>2 wounds</b>. The third AP of the Icon Bearer is lost: within control range of an enemy there is no Shoot, no Dash and no Charge.`),
  f: () => fo([11, 10.4], 13, { yaw: 0.3, p: 0.8 }),
});
st({
  ph: PH(5, FP),
  h: 'Incentivise, and a last counteraction',
  fn: () => {
    act('fche', 'C');
    mv('fche', [[12.45, 11.3]], { max: 7, fly: 1 });
    tok('frel', 'ince');
    ex('fche');
    dmg('fcon', 2);
    note('op:fche', 'It contests marker 2 as well, but counts only 1 there.');
  },
  b: () =>
    P(`The ${N('fche')} flies 4.6" over the rubble to the marker (<b>Reposition</b>) and uses <b>Incentivise</b> on the ${N('frel')}: <b>+1 APL</b> until the end of her next activation. Both must be done now, because it takes 2AP.`) +
    P(`The Plague Marines are expended, so the ${N('fic')} <b>counteracts</b> with a Fight: one critical hit, 3 damage, and the ${N('fcon')} is <b>incapacitated</b>. The sum at the marker loses his 2.`) +
    CT('m2', 'By a single point. Without the Cult Icon or without the Cherub it would be a tie at best.'),
  f: () => fo([11.4, 10.2], 15, { yaw: 0, p: 0.95 }),
});
st({
  ph: PH(5, FP),
  who: 0,
  h: 'Demolish with 3AP',
  fn: () => {
    KX.was = CT('m2');
    S.mk.forEach(m => m.id === 'm2' && ring(m.x, m.y, 1.2, 'Marker 2 removed', '#ff9a3d', 0.3));
    unmk('m2');
    untok('frel', 'ince');
    ex('frel');
  },
  b: () =>
    P(`The ${N('frel')} does not have to move, no enemy is within 1" of her, and she controls the marker. So she puts all <b>3AP</b> into Demolish:`) +
    DI([['Demolish: 3 dice, one 3+ is enough', 'f2 f1 n5', 1]], 'The third dice is a 5. With 2AP it would have failed again.') +
    P('Marker 2 is removed: the Plague Marines lose 2VP, the Sanctifiers gain 2VP. One action has turned 4 to 5 into 6 to 3.') +
    R('All modifiers at once:', 'Icon Bearer +1 on one side; Incentivise +1, Cult Icon +1 and Cherub −1 on the other. None of them alone would have decided it.'),
  f: () => fo([11.5, 9.8], 15, { yaw: 0, p: 0.9 }),
});
st({
  ph: PH(5, FP),
  who: 0,
  h: 'The Engine stays out of reach',
  fn: () => {
    dmg('neng', 2);
    ex('neng');
  },
  b: () =>
    P(`The ${N('neng')} still has to be activated twice, and the Poison token costs it 1 wound each time: 8/50. It does not move. ${LK('mk:m1', 'Marker 1')} in stronghold B is too far away for everybody now.`),
  f: () => fo('neng', 20, { yaw: 0, p: 0.9 }),
});
/* ---- End ---- */
chap('End of the battle');
st({
  ph: 'End of the battle',
  h: 'Result: Sanctifiers 6, Plague Marines 3',
  fn: () => {
    vp(0, 6);
    vp(1, 3);
  },
  b: () =>
    P('The Sanctifiers have operatives in enemy territory and could roll for a sixth Turning Point. They are ahead, so they do not.') +
    UL([
      '<b>Sanctifiers 6VP</b>: markers 2 and 3 removed (4VP), Bloat-Drone incapacitated (2VP).',
      '<b>Plague Marines 3VP</b>: marker 1 still in the killzone (2VP), Penitent Engine injured (1VP).',
    ]) +
    `<h3 class="kx-fh">What this battle shows about markers</h3>` +
    UL([
      'Who placed the markers has already made half of the plan: the marker near the enemy was gone after one move.',
      'A Nemesis is worth 5 at a marker, but it needs an operative beside it for the action.',
      'More AP in one action beat more attempts: 3 dice at once succeed in 96% of all cases.',
      'You can stop a mission action in two ways: with a higher total, or by simply standing within 1" of the operative.',
      'Free moves (Lead the Procession, Rally the Flock) are worth AP, and AP are the dice of this mission.',
    ]) +
    P(`The next example, <b>Decaying Generatorium</b> from the Ambull mission pack, uses markers in a different way: they are not removed, but give power, and something is living beneath them.`),
  f: { all: 1, d: 36, yaw: 0, p: 1.0 },
});

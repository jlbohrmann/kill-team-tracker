/* example/90-generatorium: Adversary Ops, mission 02 Decaying Generatorium (Ambull mission pack) on Volkus: Sanctifiers against Plague Marines, the Ambull and its Borewyrms attack both.
   Shows what the other examples do not: a third side, Siphon Power (once per marker, no more than 2VP), denying a marker, Sickening Emissions, two card decks, markers that are carried */
/* ---------- data of this example ---------- */
DC.amb = KT_UI.fixed('ambull');
DC.bw1 = DC.bw2 = KT_UI.fixed('borewyrm');
Object.assign(DC, {
  acon: FSC('conf'), ache: FSC('cher'), acfl: FSC('cfl'), adca: FSC('dca'), adri: FSC('drill'), amir: FSC('mira'),
  amis: FSC('miss', { wp: ['Ministorum flamer', 'Gun butt'] }), aper: FSC('pers'), apre: FSC('prea'), arel: FSC('reli'), asal: FSC('salv'),
  hcha: DC.cha, hbom: DC.bom, hftr: DC.ftr, hhg: DC.hg, hicn: DC.icn, hpc: DC.mpc,
});
EQD.wyrm = ['Borewyrm marker', 'Mission Decaying Generatorium', 'Placed under the centre of the base when a Borewyrm is incapacitated. Player operatives can pick it up (Pick Up Marker, 1AP). At the end of the battle each one that is carried scores 1VP. If the carrier is incapacitated, it is placed again.'];
/* a Borewyrm falls and leaves its marker / a marker is siphoned / card of the Intruder deck / cards of the activation deck */
const wyrm = (n, x, y) => eqAdd({ id: 'w' + n, t: 'mkr', k: 'wyrm', c: '#b9a4e0', l: 'Borewyrm marker ' + n, x, y, h: 0.4 });
const sip = m => mkf(m, 'sip', 1);
const clrSip = () => ['m1', 'm2', 'm3'].forEach(m => mkf(m, 'sip', 0));
const deck = () => (S.dk = S.dk || { i: 5, a: [] });
const intr = () => deck().i--;
const adraw = (...l) => (deck().a = deck().a.concat(l));
const ICARD = (n, t) => `<div class="kx-rule"><b>Intruder deck, card ${n}:</b> ${t}</div>`;
const ACARD = (n, t) => `<div class="kx-rule"><b>Activation deck, card ${n}:</b> ${t}</div>`;
/* scenes at the ruins C and D are seen from the north: from the south their upper floors would hide markers 2 and 3 */
const NORTH = Math.PI;
const GVP = () => `Sanctifiers <b>${S.vp[0]}VP</b>, Plague Marines <b>${S.vp[1]}VP</b>.`;
/* ---------- the scenario ---------- */
scenario('nvsamb', {
  n: 'Adversary Ops: Sanctifiers vs Plague Marines (Decaying Generatorium)',
  mode: 'nvs',
  nm: 'amb2',
  pack: 'nemo',
  teams: ['sanctifiers', 'plague-marines'],
  lay: {
    /* official map of the mission */
    p: [
      ['A', 27, 15, 270],
      ['B', 15, 15, 0],
      ['C', 11.75, 5.25, 270],
      ['D', 18.125, 4.875, 0],
      ['E', 7.5, 16.75, 270],
      ['F', 6.75, 7.625, 270],
      ['G', 15, 5.5, 0],
      ['H', 23.5, 4.375, 90],
      ['I', 15, 13, 90],
      ['J', 15, 9.75, 90],
      ['K', 6.375, 1, 90],
      ['L', 17.75, 13, 90],
      ['M', 28.5, 12.125, 0],
      ['N', 11.875, 12.5, 90],
    ],
    zn: [
      [0, 0, 15, 22, 1, 't'],
      [15, 0, 30, 22, 0, 't'],
      [0, 0, 6, 22, 1, 'd'],
      [24, 0, 30, 22, 0, 'd'],
    ],
    cl: [15, 0, 15, 22],
  },
  side: sides(['Sanctifiers', 'SAN'], ['Plague Marines', 'PM'], 0, ['Ambull and Borewyrms', 'NPO']),
  ops: [
    ['acon', 0, 'CON', 24.75, 9.9],
    ['ache', 0, 'CHE', 26.9, 7.5],
    ['acfl', 0, 'CFL', 25.7, 6.6],
    ['adca', 0, 'DCA', 26.6, 19.6],
    ['adri', 0, 'DRI', 24.55, 7.35],
    ['amir', 0, 'MIR', 24.55, 6.35],
    ['amis', 0, 'MIS', 26.6, 20.7],
    ['aper', 0, 'PER', 25.6, 10.4],
    ['apre', 0, 'PRE', 24.55, 8.4],
    ['arel', 0, 'REL', 25.8, 7.8],
    ['asal', 0, 'SAL', 25.8, 9],
    ['hcha', 1, 'CHA', 5.3, 3.4],
    ['hbom', 1, 'BOM', 5.3, 11.9],
    ['hftr', 1, 'FTR', 5.35, 20.2],
    ['hhg', 1, 'HG', 5.3, 13.3],
    ['hicn', 1, 'ICN', 5.3, 10.6],
    ['hpc', 1, 'PC', 5.3, 4.7],
    ['amb', 2, 'AMB', 13, 6.9, 0, { res: 1 }],
    ['bw1', 2, 'WYRM 1', 11.6, 7.1, 0, { res: 1 }],
    ['bw2', 2, 'WYRM 2', 17.3, 8.75, 0, { res: 1 }],
  ],
  mk: [
    { id: 'm1', c: 'k', x: 14.98, y: 15.47, lb: 'Marker 1' },
    { id: 'm2', c: 'k', x: 12.36, y: 6.31, lb: 'Marker 2' },
    { id: 'm3', c: 'k', x: 17.56, y: 6.31, lb: 'Marker 3' },
  ],
  fac: [
    facs('sanctifiers').concat([['Kill team', 'All 11 operatives, because nobody brings a Nemesis. Equipment: Purity Seals, Ecclesiarchy Texts, Imperial Cult Symbols, Sanctification Orbs.']]),
    facs('plague-marines').concat([['Kill team', 'All 6 operatives. Equipment: Plague Rounds, Plague Bells, Blight Grenades.']]),
    [
      ['Third party', 'One Ambull and two Borewyrm Infestations. They belong to nobody and attack whoever is closest. They wait in reserve until a card of the Intruder deck brings them.'],
      ['Who moves them?', 'The opponent of the player whose operative is the target. They must do their best to attack it.'],
      ['Activation deck', 'Eight cards. After both players have activated, one is drawn if an NPO is in the killzone. 1 to 4: a Borewyrm. 5: Rad-Maggot Outbreak. 6: Energy Pulse. 7: Ambull with 2AP. 8: Ambull with 3AP and two Fight actions.'],
      ['Intruder deck', 'Five cards, each used only once: 9 and 10 nothing, 11 and 12 a Borewyrm, 13 the Ambull. Drawn after each Siphon Power and at the end of each Turning Point after the first.'],
    ],
  ],
  mkd: { k: ['Objective marker', 'A power cell. Whoever controls it can siphon it for 1VP, but it can be used only once in each Turning Point, by either player.'] },
  ctl: ctlVal,
  ctlx: cultIcon,
  ctlOn: 1,
  sbf: S => {
    const n = S.ops.filter(o => o.s === 2 && !o.inc && !o.off).length,
      d = S.dk || { i: 5, a: [] };
    return ['', '', `<b>${n}</b> in the killzone · Intruder deck: <b>${d.i}</b> of 5 cards left · activation cards in this Turning Point: ${d.a.length ? d.a.join(', ') : 'none'}`];
  },
  mkInfo: (m, s) =>
    `<p>${s.sip ? '<b>Already siphoned in this Turning Point.</b> ' : ''}<b>Siphon Power</b> (1AP, from TP 2): 1VP, no more than 2VP for each player in a Turning Point, and each marker only once in a Turning Point. Not within control range of an enemy, and the Ambull and the Borewyrms are enemies of both sides. <b>Sickening Emissions</b>: an operative with a marker within its control range cannot have its attack or defence dice re-rolled.</p>`,
  legend: 'orator poison blaze',
});
/* ---- Setup ---- */
chap('Setup');
st({
  ph: 'Before the battle',
  h: 'Adversary Ops: two teams and a monster',
  b: () =>
    P('In <b>Adversary Ops</b> two players meet with their full kill teams. Nobody brings a Nemesis. Instead a <b>third party</b> attacks both of them.') +
    P(`Here the <b>Sanctifiers</b> (red) and the <b>Plague Marines</b> (blue) fight for three power cells in a ruined generatorium, while the ${LK('op:amb', 'Ambull')} and two ${LK('op:bw1', 'Borewyrms')} (green) dig their way up below them.`) +
    P('Again everything is about <b>objective markers</b>. In the example Fracture Defences they were removed, here they are used: they can be siphoned, blocked, contested by a monster, and some can be carried away. Dice results are made up for the example, but resolved by the rules. The official rules are binding.') +
    P(HOWTO),
  f: { all: 1, d: 38, yaw: 0, p: 1.0 },
});
st({
  h: 'The mission: Siphon Power',
  fn: () => S.mk.forEach(k => ring(k.x, k.y, BR + 1, null, '#e9d77a')),
  b: () =>
    R('Siphon Power (1AP):', 'one marker that the operative controls is siphoned and scores <b>1VP</b> at once. Not in TP 1 and not within control range of an enemy.') +
    UL([
      'Each marker can be siphoned <b>only once</b> in a Turning Point, no matter by whom. Whoever is first takes it away from the other.',
      'Each player scores <b>no more than 2VP</b> in a Turning Point with it. There are three markers, so somebody always gets less.',
      'The VP are safe. It does not matter who holds the marker later, or whether the operative survives.',
    ]) +
    P(`After four Turning Points the battle ends. Also worth VP: <b>2VP</b> for the player who incapacitates the Ambull, <b>1VP</b> for each Borewyrm marker that is carried at the end.`),
  f: { all: 1, d: 36, yaw: 0, p: 1.1 },
});
st({
  h: 'The price: every use wakes something up',
  b: () =>
    P('After each Siphon Power, and at the end of each Turning Point after the first, a card of the <b>Intruder deck</b> is drawn. It has only five cards, and each is used once:') +
    UL(['9 and 10: nothing happens', '11 and 12: a <b>Borewyrm</b> appears', '13: the <b>Ambull</b> appears']) +
    P('After a mission action the monster appears <b>within control range of the operative that has just performed it</b>. At the end of a Turning Point it appears at a random objective marker instead.') +
    P('So the markers are dangerous places. But the danger can be counted: after five cards nothing new can come.'),
  f: { all: 1, d: 36, yaw: 0, p: 1.1 },
});
st({
  h: 'How the third party is activated',
  b: () =>
    P(`Order in the Firefight phase: first player, second player, <b>third party</b>, and again from the beginning. If no NPO is in the killzone, its turn is skipped.`) +
    P('For its turn one card of the <b>activation deck</b> is drawn (eight cards, shuffled again in each Ready step and whenever it is empty):') +
    UL([
      '1 to 4: a Borewyrm is activated, even one that is already expended',
      '5: <b>Rad-Maggot Outbreak</b>, a D6 for each player operative on the killzone floor. A result lower than its Save hurts it: half of the result',
      '6: <b>Energy Pulse</b>, D6 damage to every player operative within 6" of the Ambull',
      '7: the Ambull with 2AP. 8: the Ambull with 3AP, and it can fight twice',
    ]) +
    P('The Ambull is activated no more than twice in a Turning Point. A card that cannot be used is discarded.') +
    R('Modified Threat Principle:', 'the target is the closest visible player operative. The <b>opponent</b> of its player moves the monster and must attack as well as possible.') +
    R('Drawn to Energy:', 'if a monster cannot fight or charge, it moves to the closest objective marker.'),
  f: { all: 1, d: 36, yaw: 0, p: 1.1 },
});
st({
  h: 'Sickening Emissions: no re-rolls at a marker',
  b: () =>
    P('While a player operative has an objective marker within its control range (visible and within 1"), <b>its attack dice and its defence dice cannot be re-rolled</b>.') +
    UL([
      'That covers everything called a re-roll: Ceaseless, Balanced, Relentless, ploys and the Command Re-roll.',
      'It hits both teams. The Plague Marines like to use <b>Lumbering Death</b> (Ceaseless), the Sanctifiers <b>The Emperor Protects</b>.',
      'It does not cover rules that change a dice without rolling it again, such as <b>Purity Seals</b> or Severe.',
    ]) +
    P('So the best place to shoot from is near a marker, but not at it.'),
  f: { all: 1, d: 36, yaw: 0, p: 1.1 },
});
st({
  h: 'Sides, equipment and setting up in thirds',
  fn: () => {
    S.ops.forEach(o => o.s < 2 && (o.off = false));
    tok('acon', 'orator');
  },
  b: () =>
    P('The players roll off: the Sanctifiers win, have the initiative for the setup and choose the <b>east</b>. The map is part of the mission: marker 1 lies on the centreline inside stronghold B, marker 2 beside ruin C on the side of the Plague Marines, marker 3 beside ruin D on the side of the Sanctifiers.') +
    P('Then the players set up <b>a third of their operatives</b> in turn (rounded up): Sanctifiers 4, 4 and 3, Plague Marines 2, 2 and 2. All of them wholly within their drop zone with a Conceal order. Both teams start with 2CP.') +
    P(`Stronghold B can be entered only through its door in the north. Both players send somebody there: the Sanctifiers the ${N('adca')} and the ${N('amis')}, the Plague Marines only the ${N('hftr')}. He starts closer to the door, and that will matter.`),
  f: { all: 1, d: 36, yaw: 0, p: 1.05 },
});
/* ---- TP 1 ---- */
chap('TP 1');
st({
  ph: PH(1, SP),
  h: 'Initiative and a quiet beginning',
  fn: () => {
    S.ini = 1;
    cp(0, 1);
    cp(1, 1);
  },
  b: () =>
    UL([
      'Initiative: a new roll-off. Sanctifiers 2, Plague Marines 5.',
      'Ready: each player gains 1CP (3CP each).',
      `<b>Ministorum Sermon</b>: the ${N('acon')} is the ORATOR. Sanctifiers within 6" of him suffer 1 less damage from attack dice with a damage of 4 or more.`,
    ]) + P('No Siphon Power in TP 1, no cards, no monsters. This Turning Point decides only who will be first at which marker.'),
  f: { all: 1, d: 36, yaw: 0, p: 1.05 },
});
st({
  ph: PH(1, FP),
  who: 1,
  h: 'The Plague Marines hide behind ruin C',
  fn: () => {
    mv('hftr', [[10.35, 20.15]], { max: 5 });
    mv('hftr', [[13.34, 19.95]], { max: 3, a: 'Dash' });
    mv('hicn', [[8.1, 10.55]], { max: 5 });
    mv('hicn', [[8.9, 8.55]], { max: 3, a: 'Dash' });
    mv('hbom', [[9.1, 9.9]], { max: 5 });
    mv('hhg', [[8, 11]], { max: 5 });
    mv('hpc', [[6.9, 4.7]], { max: 3, a: 'Dash' });
    mv('hpc', [[8.9, 7.1]], { max: 5 });
    mv('hcha', [[8.5, 2.3]], { max: 5 });
    mv('hcha', [[8.85, 1.3]], { max: 3, a: 'Dash' });
    ['hftr', 'hicn', 'hbom', 'hhg', 'hpc', 'hcha'].forEach(ex);
  },
  b: () =>
    P('In the real game the players activate in turn. Here the moves of each side are shown together, all with a <b>Conceal</b> order.') +
    UL([
      `${N('hicn')}, ${N('hbom')}, ${N('hhg')} and ${N('hpc')} gather behind the wall of ruin C. Marker 2 is one move away for all of them.`,
      `${N('hcha')}: around the south, to the small door of ruin C.`,
      `${N('hftr')}: 8" along the north. One more move takes him through the door of stronghold B.`,
    ]) +
    P('Nobody goes to marker 2 yet. There he would score nothing, but would stand in the open.'),
  f: () => fo([10, 10], 32, { yaw: 0, p: 1.05 }),
});
st({
  ph: PH(1, FP),
  who: 0,
  h: 'The Sanctifiers gather behind ruin D',
  fn: () => {
    mv('acfl', [[21.3, 7]], { max: 6 });
    mv('apre', [[21.2, 8.4]], { max: 6 });
    mv('adri', [[23.4, 8.2], [21.2, 9.6]], { max: 6, nochk: 1 });
    mv('amir', [[22.3, 6.2]], { max: 6, nochk: 1, over: 1 });
    mv('arel', [[22.3, 7.4]], { max: 6 });
    mv('acon', [[22.55, 9.35]], { max: 6 });
    mv('aper', [[22.45, 10.5]], { max: 6 });
    mv('asal', [[23.65, 10.3]], { max: 6 });
    mv('ache', [[23.2, 8.4]], { max: 7, fly: 1 });
    mv('adca', [[20.62, 19.9]], { max: 6 });
    mv('adca', [[17.65, 20]], { max: 3, a: 'Dash' });
    mv('amis', [[20.8, 21.1]], { max: 6 });
    mv('amis', [[17.8, 21.1]], { max: 3, a: 'Dash' });
    S.ops.forEach(o => o.s === 0 && ex(o.id));
  },
  b: () =>
    UL([
      `${N('apre')} in front: marker 3 is one short move away.`,
      `${N('acfl')}, ${N('amir')}, ${N('arel')}, ${N('adri')}, ${N('acon')}, ${N('aper')}, ${N('asal')} and ${N('ache')} behind the wall of ruin D.`,
      `${N('adca')} and ${N('amis')} run along the north. After 9" they are still too far away from the door to reach marker 1 in the next activation. The ${N('hftr')} will be there before them.`,
    ]) + P('The end of TP 1 brings no card of the Intruder deck. From now on every Turning Point will.'),
  f: () => fo([20.5, 11], 34, { yaw: 0, p: 1.05 }),
});
/* ---- TP 2 ---- */
chap('TP 2');
st({
  ph: PH(2, SP),
  h: 'Two ploys, both weak at a marker',
  fn: () => {
    readyAll();
    S.ini = 0;
    cp(0, 1);
    cp(1, 2);
    ply(0, 'S', 'The Emperor Protects');
    cp(0, -1);
    ply(1, 'S', 'Lumbering Death');
    cp(1, -1);
  },
  b: () =>
    UL([
      'Initiative: Sanctifiers 6, Plague Marines 3.',
      'Ready: Sanctifiers +1CP (4CP), Plague Marines +2CP (5CP). <b>Ecclesiarchy Texts</b>: 3D6 = 13, nothing.',
      '<b>The Emperor Protects</b> (1CP): Sanctifiers with the SERMON can re-roll defence dice of one result.',
      '<b>Lumbering Death</b> (1CP): Plague Marines that have moved no more than 3" have Ceaseless.',
    ]) + P('Both ploys give <b>re-rolls</b>. For an operative with a marker within its control range they do nothing. The players must think about where they stand before they choose a ploy.'),
  f: { all: 1, d: 34, yaw: 0, p: 1.05 },
});
st({
  ph: PH(2, FP),
  who: 0,
  h: 'Marker 3: the first VP and the first card',
  fn: () => {
    mv('apre', [[20.1, 8.35], [18.3, 7.9]], { max: 6, nochk: 1 });
    sip('m3');
    vp(0, 1);
    intr();
    ex('apre');
    note('op:apre', 'While he controls marker 3, he benefits from the SERMON wherever the ORATOR is (Defend the Faith).');
  },
  b: () =>
    P(`The ${N('apre')} goes first: <b>Reposition</b> around the end of the wall to marker 3, then <b>Siphon Power</b>.`) +
    CT('m3', 'He siphons it: <b>1VP</b>. The marker stays where it is, but nobody can use it again in this Turning Point.') +
    ICARD(9, 'no effect. Four cards are left.') +
    P('No NPO is in the killzone yet, so the third party has no turn.'),
  f: () => fo([18, 7.5], 18, { yaw: NORTH, p: 0.95 }),
});
st({
  ph: PH(2, FP),
  who: 1,
  h: 'Marker 2: something is living under it',
  fn: () => {
    act('hicn', 'E');
    mv('hicn', [[9.4, 9.18], [10.3, 9.12], [11, 8.1]], { max: 5, nochk: 1 });
    sip('m2');
    vp(1, 1);
    intr();
    put('bw1', 11.6, 7.1);
  },
  b: () =>
    P('Marker 2 lies under the edge of the upper floor of ruin C, so the camera looks from the north now.') +
    P(`The ${N('hicn')} (Engage) moves around the end of ruin C to marker 2 and siphons it: <b>1VP</b>.`) +
    CT('m2') +
    ICARD(11, `a ${LK('op:bw1', 'Borewyrm')} is set up within control range of the operative that has performed the action. Three cards are left.`) +
    P('The card is drawn when the action is finished, but his <b>activation</b> is not over: he has used 2 of his 3AP.') +
    P(`The label of the marker shows the change at once: the Borewyrm contests it too, with an APL of 1. That does not take the control away from him, but it is an enemy within his control range. If it had been there before, he could not have siphoned.`),
  f: () => fo([11.8, 7.4], 14, { yaw: NORTH, p: 0.9 }),
});
st({
  ph: PH(2, FP),
  who: 1,
  h: 'The last AP saves the situation',
  fn: () => {
    dmg('hicn', 2);
    dmg('bw1', 5);
    wyrm(1, 11.6, 7.1);
    ex('hicn');
    note('op:hicn', 'He stays at the marker: in the next Turning Point he wants to siphon it again without moving.');
  },
  b: () =>
    P(`The ${N('hicn')} uses his third AP for a <b>Fight</b>.`) +
    DI([
      ['Icon Bearer · plague knife (5 dice, 3+, damage 3/4): 6, 4, 3, 2, 1', 'c6 n4 n3 f2 f1'],
      ['Borewyrm · vicious jaws (3 dice, 4+, damage 3/4): 5, 2, 1', 'n5 f2 f1'],
    ]) +
    FI(
      ['hicn', 14],
      ['bw1', 5],
      [
        ['hicn', 'c', 4],
        ['bw1', 'n', 2, 'Disgustingly Resilient: a 5, so 1 less.'],
        ['hicn', 'n', 3],
      ],
    ) +
    P(`The Borewyrm is incapacitated. A ${LK('eq:w1', 'Borewyrm marker')} is placed under the centre of its base. Whoever carries it at the end of the battle scores 1VP.`) +
    P('It was killed before the third party had its turn. The killzone is free of monsters again, and no activation card is drawn.'),
  f: () => fo([11.4, 7.5], 13, { yaw: NORTH, p: 0.85 }),
});
st({
  ph: PH(2, FP),
  who: 0,
  h: 'Fire at the Icon Bearer',
  fn: () => {
    act('acfl', 'E');
    mv('acfl', [[20.35, 8.3], [17.4, 8.95]], { max: 6, nochk: 1 });
    shot('acfl', 'hicn', 'Twin hand flamers (focused)');
    dmg('hicn', 5);
    tok('hicn', 'blaze');
    ex('acfl');
  },
  b: () =>
    P(`Marker 1 is still free, but no Sanctifier can reach it in this activation. So the ${N('acfl')} leaves the cover and shoots at the ${N('hicn')}.`) +
    DI([
      ['Twin hand flamers, focused (4 dice, 2+, damage 3/3, Blaze): 6, 4, 3, 2', 'c6 n4 n3 n2'],
      ['Icon Bearer (3 dice, 3+): 5, 3, 1', 'n5 n3 f1'],
    ]) +
    P(`He has the marker within his control range, so his 1 <b>could not be re-rolled</b>, not even for 1CP. The critical and one normal hit get through, <b>Disgustingly Resilient</b> (4, 2) stops 1: 5 damage (7/14) and a <b>Blaze</b> token.`),
  f: () => fo([14.2, 8.2], 18, { yaw: NORTH, p: 0.9 }),
});
st({
  ph: PH(2, FP),
  who: 1,
  h: 'Marker 1: the race through the door',
  fn: () => {
    act('hftr', 'C');
    mv('hftr', [[14.95, 19.35], [14.97, 17.85]], { max: 5, door: 1 });
    sip('m1');
    vp(1, 1);
    intr();
    ex('hftr');
  },
  b: () =>
    P(`The ${N('hftr')} goes through the door of stronghold B: 2" + 2", and 1" more for the door. Just enough: the edge of his base is 1" away from marker 1.`) +
    CT('m1', '<b>Siphon Power</b>: 1VP, already the second in this Turning Point. More is not possible for the Plague Marines before TP 3.') +
    ICARD(10, 'no effect. Two cards are left: a Borewyrm and the Ambull.') +
    P('Now all three markers are used. For the rest of the Turning Point nobody can score any more. It is only about the places for the next one.'),
  f: () => fo([15, 17.5], 17, { yaw: 0, p: 1.0 }),
});
st({
  ph: PH(2, FP),
  who: 0,
  h: 'Flames through the door',
  fn: () => {
    act('amis', 'E');
    mv('amis', [[15.4, 21.3]], { max: 6 });
    shot('amis', 'hftr', 'Ministorum flamer');
    dmg('hftr', 7);
    tok('hftr', 'blaze');
    ex('amis');
  },
  b: () =>
    P(`The ${N('amis')} moves in front of the door and sees the ${N('hftr')} behind it.`) +
    DI([
      ['Ministorum flamer (4 dice, 2+, damage 4/4, Saturate, Blaze): 6, 5, 3, 2', 'c6 n5 n3 n2'],
      ['Fighter (3 dice, 3+): 5, 4, 1', 'n5 n4 f1'],
    ]) +
    P('Two hits get through. <b>Disgustingly Resilient</b> (5, 2) stops 1: 7 damage (7/14) and a <b>Blaze</b> token. Again the 1 could not be re-rolled: he stands at a marker.'),
  f: () => fo([15.2, 19], 16, { yaw: 0, p: 0.95 }),
});
st({
  ph: PH(2, FP),
  who: 1,
  h: 'The Preacher falls, his VP stays',
  fn: () => {
    act('hbom', 'E');
    mv('hbom', [[12, 9.4]], { max: 5 });
    shot('hbom', 'apre', 'Boltgun');
    dmg('apre', 7);
    ex('hbom');
    note('op:hbom', 'Near marker 2, but not at it: his attack dice can be re-rolled.');
  },
  b: () =>
    P(`The ${N('hbom')} moves 3" and stops <b>more than 1" away</b> from marker 2. So Lumbering Death works for him. As an <b>Astartes</b> he shoots twice at the ${N('apre')}.`) +
    DI([
      ['1st shot, boltgun (4 dice, 3+, Ceaseless): 6, 5, 4 and a re-rolled 1', 'c6 n5 n4 r1>n3'],
      ['Preacher (3 dice, 4+ thanks to the Salvationist): 5, 4, 1', 'n5 n4 f1'],
      ['2nd shot: 5, 3, 2, 2', 'n5 n3 f2 f2'],
      ['Preacher: 5, 3, 1', 'n5 f3 f1'],
    ]) +
    P('First shot: one critical (4, but 1 less because of the SERMON) and one normal hit get through, 6 damage. Second shot: Severe makes one hit critical, the save blocks the other one. That is enough.') +
    P('<b>The Emperor Protects</b> could have re-rolled the 1, but he had marker 3 within his control range.') +
    P(`He is <b>incapacitated</b>. The 1VP for his Siphon Power stays: it was scored at that moment.`),
  f: () => fo([15, 8.5], 18, { yaw: NORTH, p: 0.9 }),
});
st({
  ph: PH(2, FP),
  who: 0,
  h: 'The Assassin takes the door',
  fn: () => {
    act('adca', 'E');
    mv('adca', [[15.02, 19.42]], { max: 8, charge: 1, a: 'Charge' });
    dmg('hftr', 7);
    dmg('adca', 5);
    ex('adca');
    note('op:adca', '1AP left, but marker 1 has already been siphoned in this Turning Point.');
  },
  b: () =>
    P(`The ${N('adca')} <b>charges</b> the ${N('hftr')} and fights him through the open door.`) +
    DI([
      ['Death Cult Assassin · ritual blades (4 dice, 2+, damage 4/6): 6, 4, 2, 1', 'c6 n4 n2 f1'],
      ['Fighter · Flail of Corruption (5 dice, 3+, damage 4/5): 6, 3, 2, 2, 1', 'c6 n3 f2 f2 f1'],
    ]) +
    FI(
      ['adca', 8],
      ['hftr', 7],
      [
        ['adca', 'c', 6],
        ['hftr', 'c', 5, 'The ORATOR is far away, so she suffers the full damage.'],
        ['adca', 'n', 4],
      ],
    ) +
    P('The Fighter is <b>incapacitated</b>. She has 1AP left and could win the control of marker 1, but it would be worth nothing: it has already been siphoned. In the next Turning Point it is hers.'),
  f: () => fo([15.1, 18.8], 14, { yaw: 0, p: 0.9 }),
});
st({
  ph: PH(2, FP),
  who: 1,
  h: 'The Heavy Gunner clears the centre',
  fn: () => {
    act('hhg', 'E');
    mv('hhg', [[10.5, 10.35]], { max: 5 });
    shot('hhg', 'acfl', 'Plague spewer');
    dmg('acfl', 7);
    ex('hhg');
  },
  b: () =>
    P(`The ${N('hhg')} moves 3" (Ceaseless again) and fires at the ${N('acfl')}, who stands in the open.`) +
    DI([
      ['Plague spewer (5 dice, 2+, damage 3/3, Severe, Ceaseless): 5, 4, 3, 2 and a re-rolled 1', 'n5 n4 n3 n2 r1>n4'],
      ['Conflagrator (3 dice, 4+ thanks to the Salvationist): 5, 4, 2', 'n5 n4 f2'],
    ]) +
    P(`Three hits get through, 9 damage: the ${N('acfl')} is <b>incapacitated</b>.`),
  f: () => fo([14, 9.6], 17, { yaw: NORTH, p: 0.9 }),
});
st({
  ph: PH(2, FP),
  h: 'Places for the next Turning Point',
  fn: () => {
    mv('adri', [[20.5, 9]], { max: 6 });
    ex('adri');
    mv('hpc', [[8.6, 9.2]], { max: 5 });
    heal('hicn', 6);
    ex('hpc');
    mv('acon', [[21.3, 10]], { max: 6 });
    ex('acon');
    mv('hcha', [[11.05, 1.3]], { max: 3, a: 'Dash' });
    mv('hcha', [[11.1, 3.4]], { max: 5, door: 1 });
    ex('hcha');
    mv('arel', [[20.6, 6.7]], { max: 6 });
    mv('amir', [[20.6, 5.4]], { max: 6 });
    mv('asal', [[22, 9]], { max: 6 });
    mv('ache', [[20.9, 7.9]], { max: 7, fly: 1 });
    ['aper', 'arel', 'amir', 'asal', 'ache'].forEach(ex);
  },
  b: () =>
    UL([
      `${N('hpc')}: <b>Putrescent Vitality</b> on the ${N('hicn')}, 2D6 = 6 and 3: he regains 6 wounds (13/14).`,
      `${N('hcha')}: through the small door into ruin C, hidden from everybody.`,
      `${N('amir')}, ${N('arel')}, ${N('ache')} and ${N('adri')} wait close behind the wall of ruin D, the ${N('acon')}, ${N('asal')} and ${N('aper')} a little further back.`,
    ]) +
    P(`Why does no Sanctifier go to marker 3 now? It cannot be siphoned again in this Turning Point, and whoever stands there is shot by the ${N('hbom')} and the ${N('hhg')}. The ${N('amir')} can reach it from behind the wall in time.`),
  f: { all: 1, d: 32, yaw: 0, p: 1.05 },
});
st({
  ph: PH(2, 'End of the Turning Point'),
  who: 2,
  h: 'The Ambull breaks out',
  fn: () => {
    intr();
    put('amb', 13, 6.9);
    ring(13, 6.9, 0.98 + 1, 'Control range', '#8fd08f');
  },
  b: () =>
    P('End of the Turning Point: one card of the Intruder deck.') +
    ICARD(13, `the <b>Ambull</b>. A D3 decides at which marker: 2. It must also be set up within control range of an enemy if possible, so it stands beside the ${N('hicn')}.`) +
    CT('m2', 'The Ambull counts its <b>Control</b> stat of 4, the Icon Bearer 3 + 1. A tie: from this moment on nobody controls the marker.') +
    `<div class="now">End of TP 2: ${GVP()}</div>`,
  f: () => fo([12.4, 7.4], 15, { yaw: NORTH, p: 0.85 }),
});
/* ---- TP 3 ---- */
chap('TP 3');
st({
  ph: PH(3, SP),
  h: 'Three markers, none for the Plague Marines',
  fn: () => {
    readyAll();
    clrSip();
    S.ini = 0;
    cp(0, 2);
    cp(1, 2);
    ply(1, 'S', 'Lumbering Death');
    cp(1, -1);
  },
  b: () =>
    UL([
      'Initiative: Sanctifiers 4, Plague Marines 2. The third party is always last, so nobody rolls for it.',
      'Ready: Sanctifiers +1CP. <b>Ecclesiarchy Texts</b>: 3D6 = 7, less than the 10 wounds of the ORATOR: +1CP (5CP). Plague Marines +2CP (6CP).',
      'All markers can be siphoned again. The activation deck is shuffled.',
      '<b>Lumbering Death</b> (1CP, 5CP left).',
    ]) +
    P('What can the Plague Marines siphon?') +
    UL([
      'Marker 1: the Death Cult Assassin stands at the door, and nobody else is near.',
      `Marker 2: the ${N('hicn')} is beside it, but the <b>Ambull is an enemy within his control range</b>, and it takes away his control. He cannot siphon.`,
      'Marker 3: on the side of the Sanctifiers.',
    ]),
  f: { all: 1, d: 32, yaw: 0, p: 1.05 },
});
st({
  ph: PH(3, FP),
  who: 0,
  h: 'Marker 3 again, and the last card',
  fn: () => {
    act('amir', 'C');
    mv('amir', [[20.35, 8.2], [18, 7.9]], { max: 6, nochk: 1 });
    sip('m3');
    vp(0, 1);
    intr();
    put('bw2', 17.3, 8.75);
    ex('amir');
  },
  b: () =>
    P(`The ${N('amir')} runs around the wall to marker 3 and performs <b>Siphon Power</b>: ${GVP()}`) +
    ICARD(12, `the second ${LK('op:bw2', 'Borewyrm')} appears beside the operative. This was the last card: <b>the Intruder deck is empty</b>. From now on Siphon Power is free of danger.`) +
    P(`He has no AP left, so he cannot fight the Borewyrm like the ${N('hicn')} did. Whoever siphons should keep 1AP, but with an APL of 2 and a move that is not possible.`),
  f: () => fo([17.8, 8], 14, { yaw: NORTH, p: 0.9 }),
});
st({
  ph: PH(3, FP),
  who: 1,
  h: 'An attack without re-rolls',
  fn: () => {
    act('hicn', 'E');
    dmg('hicn', 1);
    untok('hicn', 'blaze');
    dmg('hicn', 11);
    dmg('amb', 14);
    tok('amb', 'poison');
    ex('hicn');
  },
  b: () =>
    P(`The ${N('hicn')}: <b>Blaze</b>, D3 = 1 damage (12/14), a 4 removes the token. He cannot siphon, and a Fall Back would cost 2AP and leave the marker to the monster. So he fights twice (<b>Astartes</b>).`) +
    DI([
      ['1st fight, plague knife (5 dice, 3+, damage 3/4): 6, 4, 2, 1, 1', 'c6 n4 f2 f1 f1'],
      ['Ambull · enormous claws (5 dice, 3+, damage 4/5, Brutal, Rending): 5, 4, 2, 2, 1', 'n5 n4 f2 f2 f1'],
    ]) +
    P('He has not moved, so <b>Lumbering Death</b> would re-roll both 1s. But marker 2 is within his control range: <b>Sickening Emissions</b>, no re-roll. The Command Re-roll is not possible either.') +
    FI(
      ['hicn', 12],
      ['amb', 35],
      [
        ['hicn', 'c', 4, 'The Ambull gains a Poison token.'],
        ['amb', 'n', 3, 'Disgustingly Resilient: 1 less. The normal success of the Icon Bearer could not block it (Brutal).'],
        ['hicn', 'n', 3],
        ['amb', 'n', 4],
        'Second Fight action: 5, 3, 2, 2, 1 against 4, 2, 2, 1, 1. Severe turns one normal success into a critical one.',
        ['hicn', 'c', 4],
        ['amb', 'n', 4],
        ['hicn', 'n', 3],
      ],
    ) +
    P(`14 damage, the Ambull has 21/35. The ${N('hicn')} is left with a single wound.`),
  f: () => fo([12, 7.5], 13, { yaw: NORTH, p: 0.85 }),
});
st({
  ph: PH(3, FP),
  who: 2,
  h: 'Third party: the enraged Ambull',
  fn: () => {
    adraw(8);
    act('amb', 'E');
    dmg('amb', 1);
    heal('amb', 4);
    dmg('hicn', 1);
    mv('amb', [[12.8, 7.85]], { max: 8, charge: 1, a: 'Charge', nochk: 1 });
    dmg('hbom', 8);
    dmg('amb', 3);
  },
  b: () =>
    P('Both players have had their turn, and monsters are in the killzone. The first card of the activation deck:') +
    ACARD(8, 'Enraged Ambull Activation, 3AP, two Fight actions.') +
    UL([
      'Poison: 1 damage (20/35). <b>Rad-Maggot Symbiosis</b>: it regains APL + 1 wounds, here 4 (24/35).',
      `The target is the closest operative, a Plague Marine. So the <b>Sanctifiers</b> move the Ambull. Fight: the ${N('hicn')} is <b>incapacitated</b>.`,
      `Charge at the next closest one, the ${N('hbom')}, and the second Fight:`,
    ]) +
    FI(
      ['amb', 24],
      ['hbom', 14],
      [
        ['amb', 'c', 5],
        ['hbom', 'n', 3],
        ['amb', 'n', 3, 'Disgustingly Resilient: 1 less.'],
      ],
    ) +
    CT('m2', 'A monster that controls a marker does not score. But nobody else can siphon it.'),
  f: () => fo([12.2, 8.2], 14, { yaw: NORTH, p: 0.85 }),
});
st({
  ph: PH(3, FP),
  who: 0,
  h: 'Marker 1: the second VP, and no card',
  fn: () => {
    act('adca', 'C');
    mv('adca', [[15, 17.2]], { max: 6, door: 1 });
    sip('m1');
    vp(0, 1);
    ex('adca');
    note('op:adca', 'In the next Turning Point she is already at the marker. She will need only 1AP.');
  },
  b: () =>
    P(`The ${N('adca')} goes through the door to marker 1 and siphons it.`) +
    CT('m1', `${GVP()} That is the limit of 2VP for the Sanctifiers in this Turning Point.`) +
    P('The Intruder deck is empty, so nothing appears.'),
  f: () => fo([15, 17], 16, { yaw: 0, p: 1.0 }),
});
st({
  ph: PH(3, FP),
  who: 1,
  h: 'The Bombardier must get away first',
  fn: () => {
    act('hbom', 'E');
    mv('hbom', [[9, 10.9]], { max: 5, back: 1, a: 'Fall Back' });
    shot('hbom', 'amb', 'Boltgun');
    dmg('amb', 3);
    ex('hbom');
  },
  b: () =>
    P(`Why does the ${N('hhg')} not simply shoot at the Ambull? Because it is within control range of the ${N('hbom')}, a friendly operative, and then it is no valid target. A player's Nemesis has <b>Towering Size</b> and can be shot anyway. The Ambull does <b>not</b> have that rule.`) +
    P(`So the ${N('hbom')} uses <b>Fall Back</b> (2AP) and one shot with the boltgun. The Ambull rolls one more defence dice (Extra Defence), one hit gets through: 3 damage (18/35).`),
  f: () => fo([11, 9.4], 16, { yaw: NORTH, p: 0.9 }),
});
st({
  ph: PH(3, FP),
  who: 2,
  h: 'Third party: the Ambull leaves the marker',
  fn: () => {
    adraw(7);
    act('amb', 'E');
    dmg('amb', 1);
    heal('amb', 3);
    mv('amb', [[11.4, 9]], { max: 8, charge: 1, a: 'Charge', nochk: 1 });
    dmg('hhg', 7);
    dmg('amb', 3);
    ex('amb');
    note('op:amb', 'Activated twice in this Turning Point: cards 7 and 8 have no effect any more.');
  },
  b: () =>
    ACARD(7, 'Ambull Activation, 2AP.') +
    UL([
      'Poison: 1 damage (17/35). Symbiosis: 3 wounds back (20/35).',
      `The closest visible operative is the ${N('hhg')}. The Sanctifiers must charge him. They would like to attack somebody else, but the target is fixed.`,
    ]) +
    FI(
      ['amb', 20],
      ['hhg', 14],
      [
        ['amb', 'n', 4],
        ['hhg', 'n', 3],
        ['amb', 'n', 3, 'Disgustingly Resilient: 1 less.'],
      ],
    ) +
    P(`The Ambull is <b>injured</b> now (17/35) and has been activated twice. And the charge has taken it away from marker 2: more than 1" lies between them. The marker is free, and the ${N('hcha')} is waiting in ruin C with 3AP.`),
  f: () => fo([11.4, 8.4], 15, { yaw: NORTH, p: 0.9 }),
});
st({
  ph: PH(3, FP),
  who: 0,
  h: 'Denying: a Siphon Power that scores nothing',
  fn: () => {
    act('ache', 'C');
    mv('ache', [[14.2, 6.95]], { max: 7, fly: 1 });
    sip('m2');
    ex('ache');
    note('op:ache', 'Conceal and in cover behind the heavy rubble G: it cannot be selected as a target from further than 2" away.');
  },
  b: () =>
    P(`It is the turn of the Sanctifiers. The ${N('ache')} flies 6.8" over the ruins to marker 2.`) +
    CT('m2', 'A single point is enough when nobody else is there.') +
    P('<b>Siphon Power</b>: no VP, the Sanctifiers have already scored 2 in this Turning Point. But the marker is <b>used</b>. No Plague Marine can siphon it any more.') +
    P(`In the last Turning Point this would have been a bad idea, because every Siphon Power drew a card. With an empty Intruder deck it costs only the activation of the weakest operative.`),
  f: () => fo([13.4, 7.2], 16, { yaw: NORTH, p: 0.95 }),
});
st({
  ph: PH(3, FP),
  who: 1,
  h: 'The Champion picks up the Borewyrm marker',
  fn: () => {
    act('hcha', 'E');
    mv('hcha', [[11.3, 5.6]], { max: 5 });
    eqDel('w1');
    tok('hcha', 'bwm');
    shot('hcha', 'amir', 'Plasma pistol');
    dmg('amir', 3);
    ex('hcha');
    note('op:hcha', 'Carries Borewyrm marker 1. If he is incapacitated, it is placed again.');
  },
  b: () =>
    P(`The ${N('hcha')} comes too late for marker 2, by one activation. But the marker of the first Borewyrm lies within his control range, and he controls it: <b>Pick Up Marker</b> (1AP).`) +
    P('He carries it from now on, whatever he does. It is worth 1VP only <b>at the end of the battle</b>, and only if he is still standing.') +
    P(`With his last AP he shoots at the ${N('amir')}: plasma pistol, one hit gets through, 3 damage (4/7).`),
  f: () => fo([13.5, 6.6], 18, { yaw: NORTH, p: 0.95 }),
});
st({
  ph: PH(3, FP),
  who: 2,
  h: 'Third party: a Borewyrm picks the wrong victim',
  fn: () => {
    adraw(2);
    act('bw2', 'E');
    dmg('amir', 3);
    dmg('bw2', 5);
    wyrm(2, 17.3, 8.75);
  },
  b: () =>
    ACARD(2, `a Borewyrm is activated. The closest target is the ${N('amir')}, so the Plague Marines control it. APL 1: one Fight.`) +
    DI([
      ['Borewyrm · vicious jaws (3 dice, 4+): 4, 3, 1', 'n4 f3 f1'],
      ['Miraculist · burning hands (1 dice, 2+, damage 7/8, Limited 1): 4', 'n4'],
    ]) +
    FI(
      ['bw2', 5],
      ['amir', 4],
      [
        ['bw2', 'n', 3],
        ['amir', 'n', 7],
      ],
    ) +
    P(`The ${N('amir')} survives with 1 wound, and the Borewyrm burns. The second ${LK('eq:w2', 'Borewyrm marker')} lies on the side of the Sanctifiers. It does not matter who kills a Borewyrm: what counts is who carries the marker away.`),
  f: () => fo([17.6, 8.2], 13, { yaw: NORTH, p: 0.85 }),
});
st({
  ph: PH(3, FP),
  h: 'Pick it up now or later?',
  fn: () => {
    ex('adri');
    act('hhg', 'E');
    mv('hhg', [[7.6, 10.45]], { max: 5, back: 1, a: 'Fall Back' });
    shot('hhg', 'amb', 'Plague spewer');
    dmg('amb', 6);
    ex('hhg');
  },
  b: () =>
    P(`The ${N('adri')} could go to the marker and pick it up. But then he would stand in the open until the end of the next Turning Point, in sight of four Plague Marines, and a carrier who falls loses the marker. He stays behind the wall and is expended without an action.`) +
    P(`${N('hhg')}: <b>Fall Back</b> (2AP), then the plague spewer at the Ambull. It is injured, so it rolls only three dice (no Extra Defence).`) +
    DI([
      ['Plague spewer (5 dice, 2+, damage 3/3, Severe): 5, 4, 3, 2, 1', 'n5 n4 n3 n2 f1'],
      ['Ambull (3 dice, 4+): 5, 4, 2', 'n5 n4 f2'],
    ]) +
    P('Two hits get through: 6 damage (11/35).'),
  f: () => fo([10, 9.6], 17, { yaw: NORTH, p: 0.95 }),
});
st({
  ph: PH(3, FP),
  who: 2,
  h: 'Third party: Rad-Maggot Outbreak',
  fn: () => {
    adraw(5);
    dmg('aper', 2);
    dmg('arel', 1);
    dmg('asal', 1);
    dmg('amis', 2);
    dmg('hhg', 1);
    dmg('hpc', 1);
  },
  b: () =>
    ACARD(5, 'one D6 for each player operative on the killzone floor. If the result is <b>lower than its Save</b>, it suffers half of the result, rounded up.') +
    DI([
      ['Sanctifiers (Save 5+, Miraculist 4+): Death Cult Assassin 5, Cherub 5, Drill Abbot 6, Confessor 5, Miraculist 4', 'n5 n5 n6 n5 n4'],
      ['Persecutor 3, Missionary 4, Reliquant 1, Salvationist 2', 'f3 f4 f1 f2'],
      ['Plague Marines (Save 3+): Champion 5, Bombardier 4', 'n5 n4'],
      ['Heavy Gunner 1, Plaguecaster 2', 'f1 f2'],
    ]) +
    P(`${N('aper')} and ${N('amis')} suffer 2 damage, ${N('arel')}, ${N('asal')}, ${N('hhg')} and ${N('hpc')} 1 damage each. A better Save helps twice: fewer results hurt, and those that do are low.`),
  f: { all: 1, d: 32, yaw: 0, p: 1.05 },
});
st({
  ph: PH(3, FP),
  h: 'Both sides wear the Ambull down',
  fn: () => {
    act('aper', 'E');
    mv('aper', [[16.7, 10.4]], { max: 6 });
    shot('aper', 'amb', 'Hand flamer');
    dmg('amb', 3);
    ex('aper');
    act('hpc', 'C');
    dmg('amb', 3);
    heal('hhg', 5);
    ex('hpc');
  },
  b: () =>
    UL([
      `${N('aper')}: Reposition and hand flamer, one hit gets through: 3 damage (8/35).`,
      `${N('hpc')}: <b>Poisonous Miasma</b> on the Ambull. It already has a Poison token, so it suffers 3 damage instead (5/35).`,
      `Then <b>Putrescent Vitality</b> on the ${N('hhg')}: 2D6 = 5 and 1, he regains 5 wounds (11/14).`,
    ]) +
    P('The <b>2VP</b> for the Ambull go to whoever inflicts the last wound. Both players want to make it weak, but nobody wants to leave it with 1 wound for the other one. It has no activation left in this Turning Point.'),
  f: () => fo([12.5, 9.6], 19, { yaw: NORTH, p: 0.95 }),
});
st({
  ph: PH(3, FP),
  who: 2,
  h: 'Third party: Energy Pulse',
  fn: () => {
    adraw(6);
    ring(11.4, 9, 0.98 + 6, '6"', '#8fd08f');
    dmg('ache', 5);
    dmg('aper', 2);
    dmg('hbom', 2);
    dmg('hhg', 4);
    dmg('hpc', 3);
    dmg('hcha', 1);
    note('op:amir', 'Miracle is used up. The next time he is incapacitated for good.');
  },
  b: () =>
    ACARD(6, 'D6 damage to every player operative within 6" of the Ambull, rolled separately.') +
    UL([
      `Sanctifiers: ${N('ache')} 5, <b>incapacitated</b>. ${N('aper')} 2 (3/7). ${N('amir')} 4.`,
      `Plague Marines: ${N('hbom')} 2 (4/14), ${N('hhg')} 4 (7/14), ${N('hpc')} 3 (10/14), ${N('hcha')} 1 (14/15).`,
      `<b>Miracle</b>: the first time the ${N('amir')} would be incapacitated, he keeps 1 wound. He could also make a free Dash, but he stays at the marker.`,
    ]) +
    P('This is no attack: there are no defence dice, and Disgustingly Resilient does not help.') +
    P('The Cherub has done its work: marker 2 remains siphoned although it is gone.'),
  f: () => fo([13, 8.8], 26, { yaw: NORTH, p: 1.05 }),
});
st({
  ph: PH(3, FP),
  h: 'The rest of the Turning Point',
  fn: () => {
    mv('asal', [[18.9, 8.6]], { max: 6 });
    heal('amir', 4);
    ex('asal');
    mv('arel', [[20.35, 8.2], [19.2, 8.3], [18.6, 7.05]], { max: 6, nochk: 1 });
    act('arel', 'E');
    shot('arel', 'amb', 'Hand flamer');
    ex('arel');
    shot('hbom', 'amb', 'Boltgun');
    mv('acon', [[19.5, 10.1]], { max: 6 });
    ex('acon');
    mv('amis', [[15.05, 19.6]], { max: 6 });
    ex('amis');
    adraw(1, 3, 4, 2);
  },
  b: () =>
    P('All Plague Marines are expended, the Sanctifiers have four more activations, and the Plague Marines can only counteract:') +
    UL([
      `${N('asal')}: <b>Medikit</b> on the ${N('amir')}, 2D3 = 4 (5/7).`,
      `${N('arel')}: to marker 3, because one operative there is not safe enough. Then the hand flamer at the Ambull: it has only 5 wounds, and 2VP are waiting. Two hits, both saved.`,
      `${N('hbom')} <b>counteracts</b> with the boltgun, for the same reason. One hit, and the Ambull saves it.`,
      `${N('acon')}: closer to the others, so that they benefit from the SERMON.`,
      `${N('amis')}: to the door of stronghold B, to protect the ${N('adca')}.`,
    ]) +
    P('After each of them a card is drawn: 1, 3, 4 and, with a newly shuffled deck, 2. All are Borewyrm cards, and there is none in the killzone: they are discarded.') +
    CT('m3', 'The <b>Cult Icon</b> of the Reliquant adds 1.') +
    `<div class="now">End of TP 3: ${GVP()} The Intruder deck is empty, so no card is drawn.</div>`,
  f: { all: 1, d: 32, yaw: 0, p: 1.05 },
});
/* ---- TP 4 ---- */
chap('TP 4');
st({
  ph: PH(4, SP),
  h: 'The last Turning Point: what is still possible?',
  fn: () => {
    readyAll();
    clrSip();
    deck().a = [];
    S.ini = 1;
    cp(0, 2);
    cp(1, 1);
    ply(0, 'S', 'Fervent Brawl');
    cp(0, -1);
    ply(1, 'S', 'Lumbering Death');
    cp(1, -1);
  },
  b: () =>
    UL([
      'Initiative: Sanctifiers 3, Plague Marines 5.',
      'Ready: Plague Marines +1CP (6CP), Sanctifiers +2CP (7CP). Ecclesiarchy Texts: 3D6 = 12, nothing.',
      '<b>Fervent Brawl</b> (1CP): melee weapons of Sanctifiers with the SERMON have Ceaseless. <b>Lumbering Death</b> (1CP).',
    ]) +
    P(`The count before the last Turning Point: ${GVP()}`) +
    UL([
      'Sanctifiers: 2VP with Siphon Power, 1VP with the Borewyrm marker beside marker 3, perhaps 2VP for the Ambull.',
      'Plague Marines: 1VP with marker 2, 2VP for the Ambull, 1VP that the Champion already carries.',
    ]) +
    P('The Ambull has only 5 wounds, and the Plague Marines go first.'),
  f: { all: 1, d: 32, yaw: 0, p: 1.05 },
});
st({
  ph: PH(4, FP),
  who: 1,
  h: 'Three VP in one activation',
  fn: () => {
    act('hcha', 'E');
    KX.was = CT('m2');
    sip('m2');
    vp(1, 1);
    mv('hcha', [[11.4, 7.3]], { max: 7, charge: 1, a: 'Charge' });
    dmg('amb', 5);
    vp(1, 2);
    heal('hcha', 3);
    ex('hcha');
  },
  b: () =>
    P(`The ${N('hcha')} already stands at marker 2 and does not have to move. The Ambull is more than 1" away. 1st AP, <b>Siphon Power</b>:`) +
    KX.was +
    P('Because all cards of the Intruder deck are used, nothing appears. 1VP. 2nd AP: <b>Charge</b> at the Ambull, 2". 3rd AP: <b>Fight</b>.') +
    DI([
      ['Champion · plague sword (5 dice, 3+, damage 4/5, Toxic): 6, 5, 4, 2, 1', 'c6 n5 n4 f2 f1'],
      ['Ambull (5 dice, 4+ because it is injured): 5, 4, 3, 2, 1', 'n5 n4 f3 f2 f1'],
    ]) +
    FI(['hcha', 14], ['amb', 5], [['hcha', 'c', 6, 'Toxic: 1 more damage because the Ambull has a Poison token.']]) +
    P(`The Ambull is <b>incapacitated</b>: <b>2VP</b>. <b>Grandfather's Blessing</b> gives the Champion his missing wound back (15/15).`) +
    P(`${GVP()} No monster is left, so no more activation cards are drawn.`),
  f: () => fo([11.6, 7.6], 14, { yaw: NORTH, p: 0.9 }),
});
st({
  ph: PH(4, FP),
  who: 0,
  h: 'Attack on the carrier',
  fn: () => {
    act('aper', 'E');
    mv('aper', [[15.75, 8.1], [12.6, 7.4]], { max: 8, charge: 1, a: 'Charge', nochk: 1 });
    dmg('hcha', 9);
    dmg('aper', 3);
    ex('aper');
  },
  b: () =>
    P(`If the ${N('hcha')} falls, his Borewyrm marker is placed on the ground again. So the ${N('aper')} <b>charges</b> him with the eviscerator (damage 5/6).`) +
    DI(
      [
        ['Persecutor · eviscerator (4 dice, 4+): 5, 4, 1, 1', 'n5 n4 f1 f1'],
        ['Champion · plague sword (5 dice, 3+, damage 4/5): 5, 4, 3, 2, 1', 'n5 n4 n3 f2 f1'],
      ],
      'Fervent Brawl would re-roll both 1s, but marker 2 is within his control range: <b>no re-roll</b>. Purity Seals are allowed, because nothing is rolled again: one 1 is discarded, the other becomes a normal success.',
    ) +
    FI(
      ['aper', 3],
      ['hcha', 15],
      [
        ['aper', 'n', 4, 'Disgustingly Resilient: 1 less.'],
        ['hcha', 'n', 3, 'The SERMON makes it 1 less, but he has only 3 wounds.'],
        ['aper', 'n', 5, 'Fanatical Retribution: before he is removed, he strikes with one more success.'],
      ],
    ) +
    P(`The ${N('aper')} is incapacitated. The ${N('hcha')} keeps 6 wounds and the marker. The 1CP for Fervent Brawl was wasted: before you choose a ploy with re-rolls, look at where the fight will take place.`),
  f: () => fo([12.6, 7.4], 14, { yaw: NORTH, p: 0.9 }),
});
st({
  ph: PH(4, FP),
  h: 'Marker 3: the second operative pays off',
  fn: () => {
    act('hpc', 'E');
    mv('hpc', [[11.9, 8.95]], { max: 5 });
    shot('hpc', 'amir', 'Entropy');
    dmg('amir', 5);
    ex('hpc');
    act('arel', 'C');
    KX.was = CT('m3');
    sip('m3');
    vp(0, 1);
    ex('arel');
  },
  b: () =>
    P(`The ${N('hpc')} wants to prevent the next Siphon Power: Reposition and <b>Entropy</b> at the ${N('amir')}. One critical hit, 7 damage. The Miracle is used up: <b>incapacitated</b>.`) +
    P(`But the ${N('arel')} stands at the marker too:`) +
    KX.was +
    P(`She performs <b>Siphon Power</b> without moving. ${GVP()} One operative can be shot away before its turn. Two of them at the same marker need two activations of the enemy.`),
  f: () => fo([15.8, 7.8], 18, { yaw: NORTH, p: 0.95 }),
});
st({
  ph: PH(4, FP),
  h: 'Too late for marker 3, in time at marker 1',
  fn: () => {
    act('hbom', 'E');
    mv('hbom', [[10.7, 10]], { max: 5 });
    shot('hbom', 'arel', 'Boltgun');
    dmg('arel', 6);
    ex('hbom');
    act('adca', 'C');
    sip('m1');
    vp(0, 1);
    ex('adca');
  },
  b: () =>
    P(`The ${N('hbom')} moves 2" and shoots twice at the ${N('arel')}: <b>incapacitated</b>. The marker has already been siphoned, so this changes no VP.`) +
    P(`The ${N('adca')} has been standing at marker 1 since the last Turning Point, behind walls that nobody can shoot through. 1AP is enough: <b>Siphon Power</b>.`) +
    `<div class="now">${GVP()}</div>` +
    P('All markers are used, the Ambull is gone. Only the two Borewyrm markers can still change the result. The Plague Marines carry one, the other lies beside marker 3.'),
  f: { all: 1, d: 28, yaw: 0, p: 1.05 },
});
st({
  ph: PH(4, FP),
  who: 1,
  h: 'The Heavy Gunner prepares the last shot',
  fn: () => {
    act('hhg', 'E');
    mv('hhg', [[12, 10.3]], { max: 5 });
    shot('hhg', 'asal', 'Plague spewer');
    dmg('asal', 6);
    dmg('adri', 3);
    tok('adri', 'poison');
    dmg('acon', 3);
    tok('acon', 'poison');
    ply(0, 'F', 'Rosarius');
    cp(0, -1);
    ex('hhg');
  },
  b: () =>
    P(`The ${N('hhg')} is the last ready Plague Marine. Plague spewer at the ${N('asal')}, <b>Torrent 2"</b>: the ${N('adri')} and the ${N('acon')} are hit too.`) +
    UL([
      `${N('asal')}: three hits, 9 damage, <b>incapacitated</b>.`,
      `${N('adri')}: two hits get through, <b>Rosarius</b> (1CP, 5CP left) ignores one of them: 3 damage (4/7), Poison.`,
      `${N('acon')}: one hit, 3 damage (7/10), Poison.`,
    ]) +
    P(`Now all four Plague Marines are expended. The Sanctifiers have three ready operatives: ${N('acon')}, ${N('adri')} and ${N('amis')}.`),
  f: () => fo([16, 9.6], 19, { yaw: NORTH, p: 0.95 }),
});
st({
  ph: PH(4, FP),
  who: 0,
  h: 'The second Borewyrm marker, one activation too early',
  fn: () => {
    act('acon', 'C');
    dmg('acon', 1);
    ex('acon');
    act('adri', 'C');
    dmg('adri', 1);
    mv('adri', [[17.75, 9.5]], { max: 6, nochk: 1 });
    eqDel('w2');
    tok('adri', 'bwm');
    ex('adri');
    note('op:adri', 'Carries Borewyrm marker 2.');
  },
  b: () =>
    P(`${N('acon')}: Poison, 1 damage (6/10). He stays where he is. The Plague Marines could counteract now, but they wait.`) +
    P(`${N('adri')}: Poison, 1 damage (3/7). <b>Reposition</b> 3" and <b>Pick Up Marker</b>. If the battle ended now, both sides would have 6VP: a draw.`) +
    P(`But the ${N('amis')} is still <b>ready</b>. That is the mistake: as long as the Sanctifiers have a ready operative, expended Plague Marines can <b>counteract</b>.`),
  f: () => fo([17.6, 9.2], 15, { yaw: NORTH, p: 0.9 }),
});
st({
  ph: PH(4, FP),
  who: 1,
  h: 'A counteraction decides the battle',
  fn: () => {
    shot('hbom', 'adri', 'Boltgun');
    dmg('adri', 3);
    untok('adri', 'bwm');
    wyrm(2, 17.75, 9.5);
    heal('hcha', 2);
    ex('amis');
  },
  b: () =>
    P(`The ${N('hbom')} <b>counteracts</b>: one action of 1AP, a shot with the boltgun at the ${N('adri')}, who stands in the open.`) +
    DI([
      ['Boltgun (4 dice, 3+, damage 3/4, Severe): 6, 4, 2, 1', 'c6 n4 f2 f1'],
      ['Drill Abbot (3 dice, 5+): 5, 3, 2', 'n5 f3 f2'],
    ]) +
    P(`His save blocks the normal hit, the critical one gets through: 4 damage, 1 less because of the SERMON, 3 wounds left. He is <b>incapacitated</b>, and the ${LK('eq:w2', 'Borewyrm marker')} is placed again. (Grandfather's Blessing: the Champion regains 2 wounds.)`) +
    P(`The ${N('acon')} stands close by, but he is expended. The only ready Sanctifier is the ${N('amis')} at the door of stronghold B, much too far away. He is expended without an action.`) +
    P(`If the Missionary had been activated <b>before</b> the Drill Abbot, there would have been no ready Sanctifier any more, no counteraction and a draw of 6 to 6.`),
  f: () => fo([14.6, 9.6], 18, { yaw: NORTH, p: 0.95 }),
});
/* ---- End ---- */
chap('End of the battle');
st({
  ph: 'End of the battle',
  h: 'Result: Plague Marines 6, Sanctifiers 5',
  fn: () => {
    vp(1, 1);
    ring(11.4, 7.3, 1, 'Marker carried: 1VP', '#b9a4e0');
  },
  b: () =>
    UL([
      '<b>Sanctifiers 5VP</b>: Siphon Power 1 + 2 + 2.',
      '<b>Plague Marines 6VP</b>: Siphon Power 2 + 0 + 1, Ambull 2, one Borewyrm marker carried 1.',
    ]) +
    P('What this battle shows about markers:') +
    UL([
      'An action that scores <b>once per marker</b> is a race. The initiative and the first activations are worth more than a strong position.',
      'If you have reached the limit of 2VP, you can still use a marker to <b>take it away</b> from the opponent.',
      'A neutral monster changes the control of a marker like an enemy, and nobody can perform the mission action beside it.',
      'At a marker nothing is re-rolled. Shoot from more than 1" away from it, and check your ploys.',
      'Markers that count only when they are <b>carried at the end</b> should be picked up as late as possible, best with your very last activation.',
    ]) +
    P('The example <b>Fracture Defences</b> shows the other kind of game with these rules: both players bring a Nemesis, and the markers are destroyed.'),
  f: { all: 1, d: 34, yaw: 0, p: 1.05 },
});

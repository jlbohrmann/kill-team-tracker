/* example/40-nemesis: Nemesis Dossier Joint Ops: mission 01 Erosion of Power on Volkus,
   Redemptor Dreadnought + 2 Angels of Death against a Screamer-Killer and Tyranid NPOs */
/* ---------- data of this example ---------- */
DC.drd = Object.assign(KT_UI.nemesis('redemptor', 90), { op: { hd: 'p0' } });
DC.sk = Object.assign(KT_UI.nemesis('screamer', 90, 1), { op: { hd: 'bone' } });
DC.tg = Object.assign(KT_UI.nnpo('termagant'), { op: { hd: 'bone' } });
DC.hm = Object.assign(KT_UI.nnpo('hormagaunt'), { op: { hd: 'bone' } });
['t1', 't2', 't3', 'r2', 'r3', 'r6', 'r8'].forEach(k => (DC[k] = DC.tg));
['h1', 'h2', 'r1', 'r4', 'r5', 'r7', 'r9'].forEach(k => (DC[k] = DC.hm));
EQD.smoke = ['Smoke Grenade', 'Utility Grenades · Angels of Death', 'Area of smoke 1" around the marker: an operative wholly within it is obscured to operatives more than 2" away, and vice versa.'];
EQD.ladder2 = ['Ladders', 'Universal equipment · Angels of Death', EQD.ladder[2]];
const NEMFAC = [
  ['Joint Ops (Nemesis Dossier)', 'The players have the initiative in TP 1. NPOs gain no CP, use only the strategic gambits of the mission and always take the initiative when they win a roll-off.'],
  ['NPO activation cards', 'Whenever it is the NPOs\' turn, draw a card from the 13-card deck, even if all NPOs are expended. 1-8: activate one ready NPO (not the NEMESIS). 9-10: 1 point into the reinforcement pool, then set up reinforcements (ready, Conceal, touching the NPO killzone edge). 11-13: activate the NEMESIS NPO with APL 3 (at most twice and 12" per Turning Point). If the card cannot be carried out, the NPO activation is skipped. The deck is reshuffled in every Ready step. NPOs never counteract.'],
  ['Threat principle', 'Every choice for the NPOs is the one worst for the players, above all the one that stops them winning: which NPO activates, where it moves, what it shoots.'],
  ['Reinforcements', 'From TP 2, as an NPO strategic gambit: D3 points into the reinforcement pool, then set up reinforcements from it.'],
];
/* ---------- the scenario ---------- */
scenario('njo', {
  al: { Redemptor: 'drd' },
  n: 'Nemesis Joint Ops: Angels of Death vs Tyranid NPOs (Erosion of Power)',
  mode: 'njo',
  lay: {
    p: [
      ['A', 7.0, 15.0, 90],
      ['B', 19.0, 4.0, 270],
      ['C', 24.75, 15.25, 0],
      ['D', 5.875, 4.875, 270],
      ['E', 16.75, 17.5, 180],
      ['F', 15.75, 12.375, 270],
      ['G', 10.5, 6.5, 0],
      ['H', 23.375, 18.5, 0],
      ['I', 27.0, 4.75, 90],
      ['J', 1.25, 9.625, 0],
      ['K', 22.0, 15.375, 0],
      ['L', 17.0, 1.25, 0],
      ['M', 5.5, 18.125, 0],
      ['N', 16.5, 6.875, 0],
    ],
    zn: [
      [0, 0, 30, 11, 0, 't'],
      [0, 11, 30, 22, 1, 't'],
      [0, 0, 30, 3, 0, 'd'],
      [0, 19, 30, 22, 1, 'd'],
    ],
    cl: [0, 11, 30, 11],
  },
  side: sides(['Angels of Death + Redemptor', 'Players'], ['Tyranid NPOs', 'NPO'], 1),
  ops: [
    ['drd', 0, 'DRD', 11.75, 1.77],
    ['sgt2', 0, 'SGT', 9.5, 2.2],
    ['grn', 0, 'GRN', 14.2, 2.2],
    ['sk', 1, 'SK', 12.0, 20.23],
    ['t1', 1, 'T1', 24.2, 14.1],
    ['t2', 1, 'T2', 7.6, 12.4],
    ['t3', 1, 'T3', 16.1, 12.2],
    ['h1', 1, 'H1', 10.5, 12.2],
    ['h2', 1, 'H2', 19.5, 15.6],
    ['r1', 1, 'R1', 20.4, 21.45, 0, { res: 1 }],
    ['r2', 1, 'R2', 24.0, 21.45, 0, { res: 1 }],
    ['r3', 1, 'R3', 12.6, 21.45, 0, { res: 1 }],
    ['r4', 1, 'R4', 10.8, 21.45, 0, { res: 1 }],
    ['r5', 1, 'R5', 20.4, 21.45, 0, { res: 1 }],
    ['r6', 1, 'R6', 27.0, 21.45, 0, { res: 1 }],
    ['r7', 1, 'R7', 16.0, 21.45, 0, { res: 1 }],
    ['r8', 1, 'R8', 8.0, 21.45, 0, { res: 1 }],
    ['r9', 1, 'R9', 24.0, 21.45, 0, { res: 1 }],
  ],
  mk: [
    { id: 'm1', c: 'or', x: 9.1, y: 11.9, lb: 'Marker A' },
    { id: 'm2', c: 'or', x: 22.27, y: 13.95, lb: 'Marker C' },
    { id: 'm3', c: 'or', x: 15.37, y: 9.28, lb: 'Centre marker' },
  ],
  fac: [
    facs('angel-of-death', [['Mobile', 'primary'], ['Siege Specialist', 'secondary'], ['Dueller', 'Sergeant only']], 'They apply to the Angels of Death, not to the Redemptor: a NEMESIS has no faction keyword.'),
    NEMFAC,
  ],
  mkd: {
    or: [
      'Objective marker',
      'One of the three nexus sites of Erosion of Power. Player operatives (not the Redemptor) can perform Sabotage Nexus on it from TP 2.',
    ],
  },
  tac4: { all: ['Mobile', 'Siege Specialist'], sgt2: ['Dueller'] },
  ctl: o => (DC[o.id].ctl || DC[o.id].apl),
  cp: [2, 0],
  sbf: S => {
    const n = S.ops.filter(o => o.s === 1 && !o.inc && !o.off).length,
      d = S.np || { pool: 0, disc: [] };
    return ['', `<b>${n}</b> NPOs · pool <b>${d.pool}</b> · cards drawn: ${d.disc.length ? d.disc.join(', ') : 'none'}`];
  },
  mkInfo: (m, s) =>
    `<p>${s.sab ? '<b>Sabotaged in this Turning Point.</b> ' : ''}Control: the side with the higher total APL within 1" of the marker controls it (a NEMESIS counts its Control stat instead). <b>Sabotage Nexus</b> (1AP) on a controlled marker scores 1VP, from TP 2, once per marker and Turning Point.</p>`,
  legend: '',
});
function card(n, t) {
  S.np = S.np || { pool: 0, disc: [] };
  S.np.disc.push(n);
  S.ov.push({ k: 'tx', x: 27.4, y: 20.2, l: 'Card ' + n + (t ? ' · ' + t : ''), z: 0.4 });
}
function pool(n) {
  S.np = S.np || { pool: 0, disc: [] };
  S.np.pool += n;
}
function sab(m) {
  mkf(m, 'sab', 1);
  vp(0, 1);
}
const NJ = id => LK('op:' + id, (O(id) || { sh: id }).sh);
const NCARD = (n, t) => `<div class="kx-rule"><b>NPO card ${n}:</b> ${t}</div>`;
/* ---- Setup ---- */
chap('Setup');
st({
  ph: 'Before the battle',
  h: 'Nemesis Joint Ops: Angels of Death against Tyranid NPOs',
  b: () =>
    P(
      'The Nemesis Dossier (May 2026) adds <b>NEMESIS operatives</b>: single huge models such as a Dreadnought or a monster. In its <b>Joint Ops</b> pack you play solo or co-op against NPOs again, but now the NPOs are activated by a <b>deck of 13 cards</b> and can bring a NEMESIS of their own.',
    ) +
    P(
      'Here the players take a <b>Redemptor Dreadnought</b> and two <b>Angels of Death</b> (both red) into mission 01, <b>Erosion of Power</b>, on Volkus. Against them: a <b>Screamer-Killer</b> and Tyranid gaunts (green). The players must sabotage the enemy\'s objective markers over four Turning Points.',
    ) +
    P('Dice results are made up for the example, but resolved by the rules. Every activation, every card and every counteraction is told. The official rules are binding.'),
  f: { all: 1, d: 38, yaw: 0, p: 1.0 },
});
st({
  h: 'Mission: Erosion of Power',
  fn: () => {
    S.mk.forEach(k => ring(k.x, k.y, BR + 1, null, '#e9d77a'));
  },
  b: () =>
    P(
      'The mission map is Volkus with the players\' drop zone along the bottom edge (3" deep) and the NPO drop zone along the top edge. The centreline divides the territories. Two objective markers stand in NPO territory, inside stronghold A and under ruin C; the third is just south of the centreline.',
    ) +
    R('Sabotage Nexus (1AP):', 'from TP 2, a player operative (not the NEMESIS) that controls a marker and is not within control range of an enemy can sabotage it: <b>1VP</b> each time, once per marker per Turning Point. The third sabotage in one Turning Point also gives a Sabotage point that can cancel an NPO card.') +
    R('Victory:', 'the battle ends after TP 4. 7-9VP major win, 5-6VP minor win, 3-4VP minor loss, 0-2VP major loss. The result decides the next mission of the campaign.'),
  f: { all: 1, d: 38, yaw: 0, p: 1.15 },
});
st({
  h: 'A NEMESIS means fewer operatives',
  b: () =>
    P(
      `The players create their NEMESIS with the custom builder, or take an example from the book: the ${LK('op:drd', 'Redemptor Dreadnought "Venerable Carrius"')}, size <b>Large</b>, allegiance IMPERIUM, like the Angels of Death it fights alongside.`,
    ) +
    P(
      `A Large NEMESIS with a kill team that normally has 6 operatives leaves room for only <b>2</b> more. They choose the ${LK('op:sgt2', 'Intercessor Sergeant')} and the ${LK('op:grn', 'Assault Intercessor Grenadier')}: only these two can sabotage, the Redemptor cannot perform mission actions.`,
    ) +
    UL([
      'Control 6 (used instead of APL for markers), Move 6", Save 4+, 75 wounds, 90 mm base.',
      'It activates <b>twice</b> per Turning Point, the second time only when the other two are expended; at most 12" and 5AP per Turning Point.',
      'Core rules of every NEMESIS: Extra Defence, Bulky, Towering Size (tap the Redemptor for details).',
    ]),
  f: { all: 1, d: 38 },
});
st({
  h: 'The NPOs and their activation deck',
  b: () =>
    P(
      `The NPOs all share one allegiance: TYRANID. Their NEMESIS is the ${LK('op:sk', 'Screamer-Killer')} from the book (Large, Battler). With a Large NEMESIS NPO, mission 1 gives <b>5 points</b> of further NPOs at the start: three ${LK('op:t1', 'Termagants')} (Marksman) and two ${LK('op:h1', 'Hormagaunts')} (Brawler), 1 point each.`,
    ) +
    R('Activation cards 1-13:', 'whenever it is the NPOs\' turn, draw a card. 1-8: activate one ready NPO that is not the NEMESIS. 9-10: 1 point into the reinforcement pool, then set up reinforcements. 11-13: activate the Screamer-Killer with APL 3.') +
    R('Reinforcements:', 'from TP 2 the NPOs also add D3 points as a strategic gambit. New NPOs arrive ready, with a Conceal order, touching the NPO killzone edge.'),
  f: { all: 1, d: 38 },
});
st({
  h: 'Equipment',
  fn: () => {
    eqAdd({ id: 'lad', t: 'ladder', x: 8.75, y: 3.65, r: 0, h: 3.55 });
    note('eq:lad', 'Upright against the east edge of the upper floor of ruin D, wholly within the players\' territory and more than 1" from D\'s door.');
  },
  b: () =>
    P(
      `Four options in total for the players: <b>Purity Seals</b>, <b>Auspex</b>, <b>Utility Grenades</b> (1 smoke, 1 stun) and ${LK('eq:lad', 'Ladders')}. The NPOs get no equipment. The players set up all their equipment before the NPOs.`,
    ) + R('Ladder:', 'a climb with a ladder within control range all the way counts as 1" in total, however high it is. The Sergeant will use it to reach the upper floor of ruin D.'),
  f: () => fo([8.7, 3.8], 16, { yaw: -0.6, p: 0.8 }),
});
st({
  h: 'Setting up',
  fn: () => {
    ['sk', 't1', 't2', 't3', 'h1', 'h2', 'drd', 'sgt2', 'grn'].forEach(id => put(id, O(id).x, O(id).y));
    note('op:sk', 'Too large to fit wholly into the 3" deep drop zone: its base touches the NPO killzone edge instead.');
    note('op:drd', 'Too large for the 3" drop zone: its base touches the players\' killzone edge.');
  },
  b: () =>
    P(
      `NPOs first: the Screamer-Killer goes into the NPO drop zone. Its 90 mm base does not fit wholly into 3", so it is set up touching the killzone edge. Then the 5 points of gaunts, wholly within NPO territory with a Conceal order. By the threat principle the players place them where they hurt most: one in stronghold A next to marker A, one under ruin C, one behind the wall ${LK('tr:F', 'F')}, the two Hormagaunts ready to pounce.`,
    ) +
    P('Then the players: Sergeant and Grenadier wholly within the drop zone with Conceal, the Redemptor touching the bottom edge.'),
  f: { all: 1, d: 38, yaw: 0, p: 1.0 },
});
/* ---- TP 1 ---- */
chap('TP 1');
st({
  ph: PH(1, SP),
  h: 'The players start with the initiative',
  fn: () => {
    S.ini = 0;
    cp(0, 1);
  },
  b: () =>
    UL([
      'In Joint Ops of the Nemesis Dossier the players always have the initiative in TP 1: no roll-off.',
      'Ready: the players gain 1CP (3CP). The NPOs gain none. The activation deck is shuffled.',
      'Gambits: no sabotage is possible in TP 1, so the players keep their CP. The NPO reinforcement gambit only starts in TP 2.',
    ]) + P('The plan: the Redemptor pushes into the middle to keep the Screamer-Killer busy, the Sergeant takes the high road over ruin D towards stronghold A, the Grenadier heads for the centre marker.'),
  f: { all: 1, d: 36 },
});
st({
  ph: PH(1, FP),
  who: 0,
  h: 'Sergeant climbs the ladder',
  fn: () => {
    act('sgt2', 'E');
    mv('sgt2', [[9.55, 3.65], [6.75, 4.6, 3.55]], { max: 6, ladder: 1, nochk: 1 });
    mv('sgt2', [[6.0, 6.7, 3.55]], { max: 3, nochk: 1, a: 'Dash' });
    ex('sgt2');
    note('op:sgt2', 'Upper floor of ruin D, 3.55" high: Vantage.');
  },
  b: () =>
    P(
      `The ${N('sgt2')} gets an <b>Engage</b> order: up there he wants to be able to shoot. <b>Reposition</b>: 1.5" north to the ${LK('eq:lad', 'ladder')} (2"), up the ladder (counts 1"), then 3" in a straight line across the floor (3"): 6" of his 6". Then <b>Dash</b> 2.2" (3") across the upper floor to its north edge.`,
    ) +
    R('Climbing:', 'an operative within 1" horizontally and 3" vertically of terrain can climb it; the height is added to the move, at least 2" per climb. With a ladder in control range during the whole climb it counts 1" here. Dash cannot climb, but it can move across the same level.'),
  f: () => fo([7, 5], 16, { yaw: -0.4, p: 0.8 }),
});
st({
  ph: PH(1, FP),
  who: 1,
  h: 'Card 6: a Termagant comes to the door',
  fn: () => {
    card(6, 'NPO');
    act('t2', 'E');
    mv('t2', [[5.8, 12.3], [5.8, 10.7]], { max: 6, door: 1 });
    shot('t2', 'sgt2', 'Fleshborer');
    ex('t2');
    note('op:t2', 'Just outside the door of stronghold A.');
  },
  b: () =>
    NCARD(6, 'activate one ready NPO that is not the NEMESIS.') +
    P(
      `Which one? No NPO can shoot or fight yet, none is out of cover, so the closest to a player operative: the ${NJ('t2')} in stronghold A, 4.7" from the Sergeant. Marksman: Fall Back is not needed, and it cannot Shoot through the walls of A. So <b>Reposition</b> to a spot with a valid target that is not obscured: 1.8" to the door (2") 1.6" out through it (2") and 1" extra for the door. From there it sees the Sergeant at the open north edge of ruin D, and he has an Engage order. <b>Engage</b>, <b>Shoot</b>.`,
    ) +
    AD(
      [
        ['Fleshborer (4 dice, 4+, damage 3/4): 6, 3, 2, 1', 'c6 f3 f2 f1'],
        ['Sergeant (Save 3+): 4, 4, 2', 'n4 n4 f2', 1],
      ],
      'Two normal saves together block a critical hit. No damage.',
    ),
  f: () => fo([6, 8.5], 18, { yaw: 0.4, p: 0.75 }),
});
st({
  ph: PH(1, FP),
  who: 0,
  h: 'Grenadier moves up',
  fn: () => {
    act('grn', 'C');
    mv('grn', [[14.1, 7.5]], { max: 6 });
    ex('grn');
  },
  b: () =>
    P(
      `The ${N('grn')} makes a <b>Reposition</b> of 6" north along the west wall of stronghold B and stays on <b>Conceal</b>. He keeps out of sight of the Termagant behind the wall F, ready to reach the centre marker in TP 2.`,
    ),
  f: () => fo('grn', 20, { yaw: 0.2, p: 0.85 }),
});
st({
  ph: PH(1, FP),
  who: 1,
  h: 'Card 12: the Screamer-Killer',
  fn: () => {
    card(12, 'NEMESIS');
    act('sk', 'E');
    mv('sk', [[12.1, 14.3]], { max: 6 });
    shot('sk', 'grn', 'Plasma cannon (supercharge)');
    dmg('grn', 6);
    dmg('sk', 4);
    note('op:sk', 'Hot: suffered 4 damage from its own supercharged shot. 6" of its 12" used this TP.');
    note('op:grn', '8/14 after the plasma shot.');
  },
  b: () =>
    NCARD(12, 'activate the NEMESIS NPO with APL 3.') +
    P(
      `The ${NJ('sk')} is a Battler and, as a NEMESIS NPO, always has an <b>Engage</b> order. Fight? Nobody in reach. Charge? The closest player operative, the Grenadier, is 10.5" away. So <b>Reposition</b> 6" towards him. Then <b>Shoot</b>: the plasma cannon is Heavy (Reposition only), so it may shoot after a Reposition. The Grenadier stands in the open: a valid target. Threat principle: supercharge, the more dangerous profile.`,
    ) +
    AD(
      [
        ['Plasma cannon, supercharge (4 dice, 4+, damage 5/6, Lethal 5+, Piercing 1): 6, 5, 2, 1. Lethal 5+: the 5 is critical too', 'c6 n5>c:Lethal_5+ f2 f1'],
        ['Grenadier: Piercing 1 removes one dice. 6, 4', 'c6 n4', 1],
      ],
      'The critical save blocks one critical hit; a normal save cannot block a critical. 6 damage: the Grenadier has 8/14 left. Blast 2": nobody else is within 2" of him.',
    ) +
    R('Hot:', 'after shooting, roll a D6: if it is less than the Hit stat, the shooter suffers twice the result. Roll: 2 → 4 damage to the Screamer-Killer.'),
  f: () => fo([13, 11], 24, { yaw: 0.2, p: 0.8 }),
});
st({
  ph: PH(1, FP),
  who: 0,
  h: 'Redemptor, 1st activation: through the rubble',
  fn: () => {
    act('drd', 'E');
    mv('drd', [[10.8, 6.6]], { max: 6, over: 1 });
    shot('drd', 'sk', 'Gatling cannon');
    dmg('sk', 9);
    note('tr:G', 'The Redemptor finished its move in this rubble (less than 2" tall): it is removed until he leaves.');
    note('op:drd', '1st activation: 5" and 2AP of 12" and 5AP used.');
  },
  b: () =>
    P(
      `The ${N('drd')} (<b>Engage</b>: Towering Size forbids Conceal) makes a <b>Reposition</b> of 4.9" (5") straight into the heavy rubble ${LK('tr:G', 'G')}: Towering Size lets it move through terrain parts less than 2" tall (G is 1.75"), and because it ends its move there, G is taken off the killzone until it leaves. Then <b>Shoot</b> the Screamer-Killer with the gatling cannon (Heavy, Reposition only: allowed).`,
    ) +
    AD(
      [
        ['Gatling cannon (6 dice, 3+, damage 4/5): 6, 5, 4, 3, 2, 1', 'c6 n5 n4 n3 f2 f1'],
        ['Screamer-Killer: 3 dice + 1 for Extra Defence. 5, 4, 2, 1', 'n5 n4 f2 f1', 1],
      ],
      'Two hits blocked. 5 + 4 = 9 damage: 62/75.',
    ) +
    R('Player NEMESIS:', 'it may use its first activation at any time. Its second one has to wait until the Sergeant and the Grenadier are expended.'),
  f: () => fo([12.2, 10.5], 24, { yaw: 0, p: 0.8 }),
});
st({
  ph: PH(1, FP),
  who: 1,
  h: 'Card 9: reinforcements',
  fn: () => {
    card(9, '+1 point');
    pool(1);
    put('r1', 20.4, 21.45);
    pool(-1);
    note('op:r1', 'Reinforcement: arrives ready, with a Conceal order, touching the NPO killzone edge.');
  },
  b: () =>
    NCARD(9, '1 point into the reinforcement pool; if there are enough points, set up reinforcements.') +
    P(`One point buys one gaunt. A ${NJ('r1')} (Hormagaunt) arrives <b>ready</b> with a <b>Conceal</b> order, touching the top edge. This card activates nobody.`),
  f: () => fo('r1', 18, { yaw: 0.3, p: 0.8 }),
});
st({
  ph: PH(1, FP),
  who: 0,
  h: 'Redemptor, 2nd activation',
  fn: () => {
    ex('drd');
    shot('drd', 'sk', 'Gatling cannon');
    dmg('sk', 13);
    note('op:drd', 'Both activations used: 5" and 3AP this TP.');
  },
  b: () =>
    P(`Sergeant and Grenadier are expended, so the ${N('drd')} may activate a second time. <b>Shoot</b> the Screamer-Killer again (no move: 1AP, 3AP of 5 used this Turning Point).`) +
    AD(
      [
        ['Gatling cannon: 6, 6, 4, 4, 3, 1', 'c6 c6 n4 n4 n3 f1'],
        ['Screamer-Killer, 4 dice: 6, 4, 3, 2', 'c6 n4 f3 f2', 1],
      ],
      'The critical save blocks a critical hit, the 4 a normal one. 5 + 4 + 4 = 13 damage: 49/75.',
    ),
  f: () => fo([12.2, 10.5], 24, { yaw: 0, p: 0.8 }),
});
st({
  ph: PH(1, FP),
  who: 1,
  h: 'Card 4: a Hormagaunt charges the Grenadier',
  fn: () => {
    card(4, 'NPO');
    act('h1', 'E');
    mv('h1', [[14.7, 9.5]], { max: 6, charge: 1, a: 'Charge' });
    ft('h1', 'grn');
    dmg('grn', 3);
    dmg('h1', 9);
    ex('h1');
    note('op:grn', '5/14: injured (−2" Move, his weapons hit 1 worse).');
  },
  b: () =>
    NCARD(4, 'activate one ready NPO that is not the NEMESIS.') +
    P(
      `Activation priority 1: the ${NJ('h1')} can fight. Brawler: <b>Charge</b> the closest player operative, the Grenadier: 5" past the Redemptor. <b>Engage</b>, then <b>Fight</b>.`,
    ) +
    AD(
      [
        ['Hormagaunt · scything talons: 4 dice, hits on 3+, damage 3 (critical 4)', 'n5 n4 f2 f1'],
        ['Grenadier · chainsword: 5 dice, hits on 3+, damage 4 (critical 5)', 'c6 n5 n3 f1 f1'],
      ],
    ) +
    FI(
      ['h1', 7],
      ['grn', 8],
      [
        ['h1', 'n', 3],
        ['grn', 'bn', 0, 'He could have struck at once. By blocking its last success first, he makes sure that it can no longer hurt him.'],
        ['grn', 'c', 5, 'The Hormagaunt has no successes left, so the Grenadier goes on.'],
        ['grn', 'n', 4],
      ],
    ),
  f: () => fo('grn', 16, { yaw: 0.3, p: 0.8 }),
});
st({
  ph: PH(1, FP),
  who: 0,
  h: 'Counteract: the Sergeant shoots from above',
  fn: () => {
    ctr('sgt2', 'E');
    shot('sgt2', 't2', 'Bolt rifle');
    dmg('t2', 7);
    note('op:t2', 'Incapacitated by the Sergeant\'s counteraction.');
  },
  b: () =>
    P(
      `All player operatives are expended, but the NPOs still have ready operatives, so the players may <b>counteract</b>: one expended operative performs a free 1AP action (moving no more than 2"). Angels of Death may counteract whatever their order. The ${N('sgt2')} shoots the Termagant in the doorway below him (it has an Engage order now).`,
    ) +
    AD(
      [
        ['Bolt rifle (4 dice, 3+, damage 3/4): 1 automatic (Vantage, he is more than 2" higher: Accurate 1), rolls 6, 4, 2', 'a:Vantage c6 n4 f2'],
        ['Termagant (Save 5+): a critical hit was kept, so Piercing Crits 1 leaves it two dice. 5, 2. No cover save anyway: Siege Specialist gives Saturate', 'n5 f2', 1],
      ],
      'One normal hit blocked: 4 + 3 = 7 damage. The Termagant is incapacitated.',
    ),
  f: () => fo([6, 8.5], 16, { yaw: 0.3, p: 0.75 }),
});
st({
  ph: PH(1, FP),
  who: 1,
  h: 'Card 11: the Screamer-Killer charges the Redemptor',
  fn: () => {
    card(11, 'NEMESIS');
    mv('sk', [[11.7, 10.6]], { max: 6, charge: 1, a: 'Charge' });
    ft('sk', 'drd');
    dmg('drd', 20);
    dmg('sk', 20);
    ex('sk');
    note('op:sk', 'Both activations used this TP; 10" of 12" moved.');
    note('op:drd', '55/75 after the fight.');
  },
  b: () =>
    NCARD(11, 'activate the NEMESIS NPO with APL 3, its second and last activation this Turning Point.') +
    P(
      `Now the Redemptor is the closest player operative. The ${NJ('sk')} <b>charges</b> 3.75" (4"). Bulky: for the fight its control range reaches 1" horizontally and 4" vertically. <b>Fight</b>: paired scything talons against the power fist.`,
    ) +
    AD(
      [
        ['Screamer-Killer · scything talons: 6 dice, hits on 3+, damage 4 (critical 6). Relentless: it re-rolls its three misses and gets a 6, a 3 and a 1', 'c6 n5 n4 r2>c6 r1>n3 r1>f1'],
        ['Redemptor · power fist: 4 dice, hits on 3+, damage 6 (critical 8), Brutal, Shock', 'c6 n4 n3 f1'],
      ],
    ) +
    FI(
      ['sk', 49],
      ['drd', 75],
      [
        ['sk', 'c', 6],
        ['drd', 'c', 8, '<b>Shock</b>: the Screamer-Killer also loses one normal success.'],
        ['sk', 'c', 6],
        ['drd', 'n', 6],
        ['sk', 'n', 4],
        ['drd', 'n', 6],
        ['sk', 'n', 4, 'All successes are used up: the fight ends and both are still standing.'],
      ],
    ) +
    R('Brutal:', 'the Screamer-Killer could only have blocked with its critical successes. It used them to strike.') +
    R('Will of the Hive Mind / Implacable:', 'neither giant gets worse when injured: the Screamer-Killer ignores all injury changes, the Redemptor those to its weapons.'),
  f: () => fo([12.2, 9.6], 18, { yaw: 0.2, p: 0.75 }),
});
st({
  ph: PH(1, FP),
  who: 1,
  h: 'Card 1: Termagant from ruin C',
  fn: () => {
    card(1, 'NPO');
    act('t1', 'E');
    mv('t1', [[20.7, 14.2]], { max: 6 });
    shot('t1', 'grn', 'Fleshborer');
    ex('t1');
  },
  b: () =>
    NCARD(1, 'activate one ready NPO that is not the NEMESIS.') +
    P(
      `The ${NJ('t1')} under ruin C has no target. <b>Reposition</b> 3.5" (4") west out of the ruin to where it sees the wounded Grenadier past the end of wall F, then <b>Shoot</b> (<b>Engage</b>).`,
    ) +
    AD(
      [
        ['Fleshborer: 6, 5, 3, 1', 'c6 n5 f3 f1'],
        ['Grenadier: 6, 3, 2', 'c6 n3 f2', 1],
      ],
      'Critical save against the critical hit, normal save against the normal hit: no damage.',
    ) + P('The players do not counteract: the Sergeant already has, and no enemy is within the 8" range of the Grenadier\'s heavy bolt pistol. (Angels of Death could counteract whatever their order.)'),
  f: () => fo([18, 11], 22, { yaw: 0.4, p: 0.8 }),
});
st({
  ph: PH(1, FP),
  who: 1,
  h: 'Cards 10, 13 and 5',
  fn: () => {
    card(10, '+1 point');
    put('r2', 24.0, 21.45);
    S.np.disc.push(13, 5);
    act('h2', 'C');
    mv('h2', [[17.6, 11.0]], { max: 6 });
    mv('h2', [[16.9, 9.4]], { max: 3, a: 'Dash' });
    ex('h2');
  },
  b: () =>
    P('All player operatives are expended, so the NPOs keep drawing until every NPO is expended too:') +
    UL([
      `<b>Card 10</b>: 1 point, a Termagant (${NJ('r2')}) arrives at the top edge.`,
      '<b>Card 13</b>: the Screamer-Killer has already activated twice. The card cannot be carried out, the activation is skipped.',
      `<b>Card 5</b>: the Hormagaunt ${NJ('h2')} cannot charge anyone. Brawler: <b>Reposition</b> 5" and <b>Dash</b> 1.8" (2") towards the Grenadier, stopping more than 1" away (<b>Conceal</b>).`,
    ]),
  f: { all: 1, d: 36 },
});
st({
  ph: PH(1, FP),
  who: 1,
  h: 'Card 8: the next Hormagaunt',
  fn: () => {
    card(8, 'NPO');
    act('r1', 'C');
    mv('r1', [[20.4, 15.45]], { max: 6 });
    mv('r1', [[18.6, 14.0]], { max: 3, a: 'Dash' });
    ex('r1');
  },
  b: () => NCARD(8, 'activate one ready NPO that is not the NEMESIS.') + P(`The ${NJ('r1')} that arrived this Turning Point is too far away to charge: <b>Reposition</b> 6" and <b>Dash</b> 2.3" (3") towards the Grenadier (<b>Conceal</b>).`),
  f: () => fo('r1', 20, { yaw: 0.3, p: 0.8 }),
});
st({
  ph: PH(1, FP),
  who: 1,
  h: 'Card 2: four misses',
  fn: () => {
    card(2, 'NPO');
    act('t3', 'E');
    mv('t3', [[17.6, 10.4]], { max: 6 });
    shot('t3', 'grn', 'Fleshborer');
    ex('t3');
  },
  b: () =>
    NCARD(2, 'activate one ready NPO that is not the NEMESIS.') +
    P(`The ${NJ('t3')} (<b>Engage</b>) makes a <b>Reposition</b> of 2.3" (3") out from behind wall F until it sees the Grenadier, and shoots him.`) +
    AD([
      ['Fleshborer: 4 dice, hits on 4+, damage 3 (critical 4)', 'f3 f2 f2 f1'],
      ['Grenadier: no hit, no defence dice needed', ''],
    ]),
  f: () => fo([16, 9.5], 18, { yaw: 0.3, p: 0.8 }),
});
st({
  ph: PH(1, FP),
  who: 1,
  h: 'Card 7: the last NPO',
  fn: () => {
    card(7, 'NPO');
    act('r2', 'C');
    mv('r2', [[24.0, 19.9]], { max: 6 });
    ex('r2');
  },
  b: () =>
    NCARD(7, 'activate one ready NPO that is not the NEMESIS.') +
    P(`The Termagant ${NJ('r2')} finds no target: <b>Reposition</b> 1.6" (2") into cover behind the heavy rubble H (<b>Conceal</b>). Now every operative is expended.`) +
    P('End of TP 1: no VP yet (no sabotage in TP 1). Screamer-Killer 29/75, Redemptor 55/75, Grenadier 5/14. Two gaunts are incapacitated.'),
  f: { all: 1, d: 36 },
});
/* ---- TP 2 ---- */
chap('TP 2');
st({
  ph: PH(2, SP),
  h: 'NPO initiative and reinforcements',
  fn: () => {
    S.ini = 1;
    readyAll();
    S.np.disc = [];
    cp(0, 2);
    pool(2);
    put('r3', 12.6, 21.45);
    put('r4', 10.8, 21.45);
    pool(-2);
    cp(0, -1);
    ply(0, 'S', 'Combat Doctrine: Assault');
  },
  b: () =>
    P('Roll-off: NPOs 4, players 3. The NPOs always take the initiative.') +
    DI([
      ['NPOs', 'n4'],
      ['Players', 'f3'],
    ]) +
    UL([
      'Ready: the deck is reshuffled. The players gain 2CP (5CP).',
      '<b>NPO strategic gambit</b>: D3 points into the reinforcement pool. Roll: 2. A Termagant (R3) and a Hormagaunt (R4) arrive at the top edge.',
      '<b>Combat Doctrine: Assault (1CP, 4CP left)</b>: Balanced in melee.',
    ]),
  f: { all: 1, d: 36 },
});
st({
  ph: PH(2, FP),
  who: 1,
  h: 'Card 12: the giants clash again',
  fn: () => {
    card(12, 'NEMESIS');
    act('sk', 'E');
    ft('sk', 'drd');
    dmg('drd', 20);
    dmg('sk', 16);
    note('op:drd', '35/75: injured. It loses Extra Defence and has −2" Move; Implacable keeps its weapons as they are.');
  },
  b: () =>
    NCARD(12, 'activate the Screamer-Killer, APL 3.') +
    P(`The ${NJ('sk')} is still within control range of the Redemptor: behaviour 1, <b>Fight</b>. Afterwards it can do nothing else: no Charge or Reposition within control range, and no Shoot while within control range of an enemy.`) +
    AD([
      ['Screamer-Killer · scything talons: 6 dice, hits on 3+, damage 4 (critical 6). Relentless: it re-rolls its two misses and gets a 5 and a 1', 'c6 c6 n4 n3 r2>n5 r1>f1'],
      ['Redemptor · power fist: 4 dice, hits on 3+, damage 6 (critical 8), Brutal, Shock', 'c6 c6 f2 f1'],
    ]) +
    FI(
      ['sk', 29],
      ['drd', 55],
      [
        ['sk', 'c', 6],
        ['drd', 'c', 8, '<b>Shock</b>: the Screamer-Killer also loses one normal success.'],
        ['sk', 'c', 6],
        ['drd', 'c', 8, 'Shock only works once per fight.'],
        ['sk', 'n', 4],
        ['sk', 'n', 4, 'All successes are used up.'],
      ],
    ),
  f: () => fo([12.2, 9.6], 18, { yaw: 0.2, p: 0.75 }),
});
st({
  ph: PH(2, FP),
  who: 0,
  h: 'Sergeant jumps and sabotages marker A',
  fn: () => {
    act('sgt2', 'C');
    mv('sgt2', [[5.95, 10.7]], { max: 6, drop: 3.55, nochk: 1, a: 'Jump' });
    mv('sgt2', [[6.76, 12.5]], { max: 3, door: 1, a: 'Dash' });
    sab('m1');
    ex('sgt2');
    note('op:sgt2', 'In stronghold A, controlling marker A: sabotaged.');
  },
  b: () =>
    P(
      `The ${N('sgt2')} uses his height. He has a <b>Conceal</b> order this time. <b>Reposition</b>: across the upper floor of ruin D and with a <b>jump</b> off its north edge, in one straight line of 4". Then he <b>drops</b> 3.55" to the killzone floor: the first 2" of dropping in an action are ignored, the other 1.55" count as 2": 6" in total.`,
    ) +
    P(`<b>Dash</b> through the door into stronghold A (2" + 1" for the door = 3"), next to marker A. No enemy within control range, he controls the marker (APL 3 against 0): <b>Sabotage Nexus</b> (1AP). <b>1VP</b>.`) +
    R('Jumping:', 'only from Vantage terrain more than 2" high, up to 4" horizontally in one straight increment, then the operative must drop or climb.'),
  f: () => fo([6.5, 9], 16, { yaw: 0.2, p: 0.8 }),
});
st({
  ph: PH(2, FP),
  who: 1,
  h: 'Card 7: Hormagaunt against the Grenadier',
  fn: () => {
    card(7, 'NPO');
    act('h2', 'E');
    mv('h2', [[15.0, 8.9]], { max: 6, charge: 1, a: 'Charge' });
    ft('h2', 'grn');
    dmg('h2', 9);
    ex('h2');
  },
  b: () =>
    NCARD(7, 'activate one ready NPO that is not the NEMESIS.') +
    P(`The ${NJ('h2')} can fight: <b>Charge</b> 2" at the injured Grenadier, <b>Fight</b>. The Grenadier is injured, so he hits 1 worse.`) +
    AD(
      [
        ['Hormagaunt · scything talons: 4 dice, hits on 3+. No success at all', 'f2 f2 f1 f1'],
        ['Grenadier · chainsword: 5 dice, hits on 4+, damage 4 (critical 5). Balanced (Assault doctrine): he re-rolls one 1 and gets a 4', 'c6 n5 n4 r1>n4 f1'],
      ],
    ) +
    FI(
      ['h2', 7],
      ['grn', 5],
      [
        ['grn', 'c', 5, 'The attacker would start, but the Hormagaunt has no success to use.'],
        ['grn', 'n', 4],
      ],
    ),
  f: () => fo('grn', 16, { yaw: 0.3, p: 0.8 }),
});
st({
  ph: PH(2, FP),
  who: 0,
  h: 'Grenadier: sabotage and smoke',
  fn: () => {
    act('grn', 'C');
    sab('m3');
    eqAdd({ id: 'smk', t: 'smoke', x: 14.1, y: 7.5 });
    ex('grn');
    note('op:grn', 'Wholly within the smoke: obscured to every operative more than 2" away.');
  },
  b: () =>
    P(
      `The ${N('grn')} controls the centre marker (APL 3, no gaunt within 1" of it) and is not within control range of an enemy: <b>Sabotage Nexus</b>, <b>1VP</b> (2VP).`,
    ) +
    P(`With 5 wounds left he throws his <b>Smoke Grenade</b> (1AP) at his own feet. He stays on <b>Conceal</b>.`) +
    R('Smoke:', 'an operative wholly within 1" of the marker is obscured to operatives more than 2" away. It does not give cover, but every shot at him loses a success and crits count as normal.'),
  f: () => fo('grn', 16, { yaw: 0.3, p: 0.8 }),
});
st({
  ph: PH(2, FP),
  who: 1,
  h: 'Card 9: another reinforcement',
  fn: () => {
    card(9, '+1 point');
    put('r5', 20.4, 21.45);
  },
  b: () => NCARD(9, '1 point into the pool, then set up reinforcements.') + P(`A Hormagaunt (${NJ('r5')}) arrives at the top edge.`),
  f: () => fo('r5', 18, { yaw: 0.2, p: 0.8 }),
});
st({
  ph: PH(2, FP),
  who: 0,
  h: 'Redemptor finishes the Screamer-Killer',
  fn: () => {
    act('drd', 'E');
    ft('drd', 'sk');
    dmg('sk', 14);
    dmg('drd', 6);
    note('op:sk', 'Incapacitated by the Redemptor\'s power fist.');
  },
  b: () =>
    P(`Both player operatives are expended, so the ${N('drd')} activates: <b>Fight</b> against the Screamer-Killer (13 wounds left).`) +
    AD(
      [
        ['Redemptor · power fist: 4 dice, hits on 3+, damage 6 (critical 8), Brutal, Shock', 'c6 n5 n3 f2'],
        ['Screamer-Killer · scything talons: 6 dice, hits on 3+, damage 4 (critical 6). Relentless: it re-rolls its two misses and gets two 1s', 'c6 c6 n4 n3 r2>f1 r1>f1'],
      ],
    ) +
    FI(
      ['drd', 35],
      ['sk', 13],
      [
        ['drd', 'c', 8, '<b>Shock</b>: the Screamer-Killer also loses one normal success.'],
        ['sk', 'c', 6],
        ['drd', 'n', 6],
      ],
    ),
  f: () => fo([12.2, 9.6], 18, { yaw: 0.2, p: 0.75 }),
});
st({
  ph: PH(2, FP),
  who: 1,
  h: 'Card 3: a shot into the smoke',
  fn: () => {
    card(3, 'NPO');
    act('t1', 'E');
    shot('t1', 'grn', 'Fleshborer');
    ex('t1');
  },
  b: () =>
    NCARD(3, 'activate one ready NPO that is not the NEMESIS.') +
    P(`The ${NJ('t1')} shoots the Grenadier from where it stands. He is a valid target (Conceal, but not in cover), but obscured by the smoke.`) +
    AD(
      [
        ['Fleshborer: 6, 5, 4, 1. Obscured: one success discarded, the critical counts as normal', 'c6>n:Obscured n5 n4>x:Obscured f1'],
        ['Grenadier: 4, 3, 1', 'n4 n3 f1', 1],
      ],
      'Two normal hits, two saves: no damage. The smoke paid off.',
    ),
  f: () => fo([17.5, 10.5], 22, { yaw: 0.4, p: 0.8 }),
});
st({
  ph: PH(2, FP),
  who: 0,
  h: 'Redemptor, 2nd activation: in front of the centre',
  fn: () => {
    mv('drd', [[12.2, 9.9]], { max: 4, over: 1 });
    shot('drd', 't1', 'Gatling cannon', { seen: 1 });
    dmg('t1', 7);
    ex('drd');
    note('op:drd', '29/75, injured: Move 4". It blocks the way to the centre marker and to the Grenadier.');
  },
  b: () =>
    P(
      `The ${N('drd')} is injured: Move 4". <b>Reposition</b> 3.6" (4") north out of the rubble, between the gaunts and the centre marker. With Control 6 it outweighs any two gaunts around the marker. (Rubble G is back now that it has left.) Then <b>Shoot</b> with the gatling cannon at the Termagant T1 in front of ruin C. 3AP of its 5 used this Turning Point.`,
    ) +
    AD(
      [
        ['Gatling cannon: 6 dice, hits on 3+, damage 4 (critical 5). Injured, but Implacable keeps its weapons as they are. Obscured by wall F: one success discarded, the critical counts as normal', 'c6>n:Obscured n5 n4 n3>x:Obscured f2 f1'],
        ['Termagant · saves on 5+', 'n5 f3 f1', 1],
      ],
      'One hit blocked: 4 + 4 = 8 damage, the Termagant T1 is <b>incapacitated</b>.',
    ),
  f: () => fo('drd', 20, { yaw: 0.2, p: 0.8 }),
});
st({
  ph: PH(2, FP),
  who: 1,
  h: 'Card 5: a Hormagaunt against the Redemptor',
  fn: () => {
    card(5, 'NPO');
    act('r1', 'E');
    mv('r1', [[15.39, 9.2]], { max: 8, charge: 1, a: 'Charge' });
    ft('r1', 'drd');
    dmg('drd', 7);
    dmg('r1', 12);
    ex('r1');
    note('op:drd', '22/75 after the Hormagaunt\'s charge.');
  },
  b: () =>
    NCARD(5, 'activate one ready NPO that is not the NEMESIS.') +
    P(`All player operatives are expended, the NPOs draw on. The ${NJ('r1')} can reach the Redemptor, the closest player operative, past the end of wall F: <b>Charge</b> 5.8" (6"), <b>Fight</b> (<b>Engage</b>).`) +
    AD([
      ['Hormagaunt · scything talons: 4 dice, hits on 3+, damage 3 (critical 4): 1 critical and 1 normal success', 'c6 n4 f2 f1'],
      ['Redemptor · power fist: 4 dice, hits on 3+, damage 6 (critical 8), Brutal, Shock: 2 normal successes', 'n5 n4 f2 f1'],
    ]) +
    FI(
      ['r1', 7],
      ['drd', 29],
      [
        ['r1', 'c', 4],
        ['drd', 'n', 6],
        ['r1', 'n', 3],
        ['drd', 'n', 6],
      ],
    ) +
    R('No counteraction:', 'the players may counteract after each of these NPO activations. But the Sergeant and the Grenadier have <b>Conceal</b>: they cannot shoot, and both want to stay on their markers. They pass every time in this Turning Point.'),
  f: () => fo([14, 9.5], 16, { yaw: 0.2, p: 0.75 }),
});
st({
  ph: PH(2, FP),
  who: 1,
  h: 'Cards 10 and 1: another shot into the smoke',
  fn: () => {
    card(10, '+1 point');
    put('r6', 27.0, 21.45);
    S.np.disc.push(1);
    act('t3', 'E');
    shot('t3', 'grn', 'Fleshborer');
    ex('t3');
  },
  b: () =>
    UL([`<b>Card 10</b>: 1 point, a Termagant (${NJ('r6')}) arrives at the top edge.`, `<b>Card 1</b>: the Termagant ${NJ('t3')} shoots the Grenadier, who is obscured in the smoke.`]) +
    AD(
      [
        ['Fleshborer: 4 dice, hits on 4+. Obscured: one success discarded', 'n5 n4>x:Obscured f3 f1'],
        ['Grenadier · saves on 3+', 'n4 f2 f1', 1],
      ],
      'One hit, one save: no damage.',
    ),
  f: () => fo([16, 9.5], 18, { yaw: 0.3, p: 0.8 }),
});
st({
  ph: PH(2, FP),
  who: 1,
  h: 'Cards 4 and 6: two Hormagaunts run',
  fn: () => {
    card(4, 'NPO');
    S.np.disc.push(6);
    act('r4', 'C');
    mv('r4', [[10.8, 16.0]], { max: 6 });
    mv('r4', [[11.0, 13.4]], { max: 3, a: 'Dash' });
    ex('r4');
    act('r5', 'C');
    mv('r5', [[20.4, 16.5]], { max: 6 });
    ex('r5');
  },
  b: () =>
    P('Neither can charge anyone yet. Both keep <b>Conceal</b>:') +
    UL([
      `<b>Card 4</b>: ${NJ('r4')} makes a <b>Reposition</b> of 5.5" (6") and a <b>Dash</b> of 2.6" (3") along the east wall of stronghold A, towards the Redemptor.`,
      `<b>Card 6</b>: ${NJ('r5')} makes a <b>Reposition</b> of 5" past the end of ruin E.`,
    ]),
  f: { all: 1, d: 36 },
});
st({
  ph: PH(2, FP),
  who: 1,
  h: 'Cards 8 and 2: shots at the Redemptor',
  fn: () => {
    card(8, 'NPO');
    S.np.disc.push(2);
    act('r3', 'E');
    mv('r3', [[12.6, 15.6]], { max: 6 });
    shot('r3', 'drd', 'Fleshborer');
    ex('r3');
    act('r2', 'E');
    mv('r2', [[25.65, 19.3], [25.35, 17.0]], { max: 6 });
    shot('r2', 'drd', 'Fleshborer', { seen: 1 });
    ex('r2');
  },
  b: () =>
    UL([
      `<b>Card 8</b>: the Termagant ${NJ('r3')} (<b>Engage</b>) makes a <b>Reposition</b> of 5.9" (6") and shoots the closest player operative, the Redemptor.`,
      `<b>Card 2</b>: the Termagant ${NJ('r2')} (<b>Engage</b>) makes a <b>Reposition</b> into ruin C (2" + 3" = 5"), where it guards marker C, and shoots the Redemptor too. Wall F hides part of it: obscured.`,
    ]) +
    AD(
      [
        ['R3 · fleshborer: 4 dice, hits on 4+, damage 3 (critical 4)', 'n5 n4 f3 f1'],
        ['Redemptor · saves on 4+. Injured: no Extra Defence, three dice', 'c6 n4 f2', 1],
        ['R2 · fleshborer. Obscured: one success discarded', 'n5 n4>x:Obscured f2 f1'],
        ['Redemptor', 'n5 f3 f1', 1],
      ],
      'All hits are blocked.',
    ),
  f: { all: 1, d: 36 },
});
st({
  ph: PH(2, FP),
  who: 1,
  h: 'Cards 11, 13 and 3: a new deck',
  fn: () => {
    S.np.disc.push(11, 13);
    card(3, 'NPO');
    act('r6', 'E');
    mv('r6', [[26.6, 17.2]], { max: 6 });
    shot('r6', 'drd', 'Fleshborer', { seen: 1 });
    ex('r6');
  },
  b: () =>
    UL([
      '<b>Cards 11 and 13</b>: the Screamer-Killer is incapacitated, both are skipped. That was the last card: the deck is reshuffled.',
      `<b>Card 3</b> from the new deck: the Termagant ${NJ('r6')} (<b>Engage</b>) makes a <b>Reposition</b> of 4.3" (5") into ruin C and shoots the Redemptor.`,
    ]) +
    AD([
      ['R6 · fleshborer', 'f3 f2 f2 f1'],
      ['Redemptor: no hit, no defence dice needed', ''],
    ]) +
    P('Every operative is expended. End of TP 2: <b>2VP</b>. The Screamer-Killer is gone, but the gaunts keep coming.'),
  f: { all: 1, d: 36 },
});
/* ---- TP 3 and 4 ---- */
chap('TP 3');
const unsab = () => Object.values(S.mks).forEach(m => delete m.sab);
st({
  ph: PH(3, SP),
  h: 'TP 3: the players take the initiative',
  fn: () => {
    S.ini = 0;
    readyAll();
    unsab();
    S.np.disc = [];
    cp(0, 1);
    cp(0, -1);
    ply(0, 'S', 'And They Shall Know No Fear');
    put('r7', 16.0, 21.45);
    note('eq:smk', 'D3 in the Ready step: 1. The marker is removed after the first activation of TP 3.');
  },
  b: () =>
    UL([
      'Roll-off: players 5, NPOs 2. The players take the initiative and gain 1CP (5CP). The deck is reshuffled.',
      'NPO gambit: D3 = 1 point. A Hormagaunt (R7) arrives at the top edge.',
      '<b>Smoke</b>: in the Ready step the players roll a D3 for the Smoke Grenade: 1. It is removed after the first activation of this Turning Point.',
      '<b>And They Shall Know No Fear (1CP)</b>: until the end of the Turning Point the injured Grenadier moves and fights as if he were unhurt. 4CP left.',
    ]),
  f: { all: 1, d: 36 },
});
st({
  ph: PH(3, FP),
  who: 0,
  h: 'The Sergeant sabotages marker A again',
  fn: () => {
    act('sgt2', 'E');
    sab('m1');
    ex('sgt2');
    eqDel('smk');
  },
  b: () => P(`The ${N('sgt2')} (<b>Engage</b>) still controls marker A: <b>Sabotage Nexus</b>, <b>3VP</b>. Inside the stronghold he sees no enemy, so he keeps his other two AP. After this first activation the smoke marker is removed.`),
  f: () => fo('sgt2', 16, { yaw: 0.2, p: 0.8 }),
});
st({
  ph: PH(3, FP),
  who: 1,
  h: 'Card 4: a Hormagaunt charges the Redemptor',
  fn: () => {
    card(4, 'NPO');
    act('r4', 'E');
    mv('r4', [[11.6, 12.4]], { max: 8, charge: 1, a: 'Charge' });
    ft('r4', 'drd');
    dmg('drd', 3);
    dmg('r4', 8);
    ex('r4');
    note('op:drd', '19/75.');
  },
  b: () =>
    NCARD(4, 'activate one ready NPO that is not the NEMESIS.') +
    P(`The ${NJ('r4')} can fight: <b>Charge</b> 1.2" (2") at the closest player operative, the Redemptor, and <b>Fight</b>.`) +
    AD([
      ['Hormagaunt · scything talons: 1 normal success', 'n5 f2 f2 f1'],
      ['Redemptor · power fist: 1 critical and 1 normal success', 'c6 n4 f2 f1'],
    ]) +
    FI(['r4', 7], ['drd', 22], [['r4', 'n', 3], ['drd', 'c', 8]]),
  f: () => fo([12, 11], 16, { yaw: 0.2, p: 0.75 }),
});
st({
  ph: PH(3, FP),
  who: 0,
  h: 'The Grenadier sabotages and shoots',
  fn: () => {
    act('grn', 'E');
    sab('m3');
    shot('grn', 't3', 'Heavy bolt pistol');
    ex('grn');
  },
  b: () =>
    P(`The ${N('grn')} gets an <b>Engage</b> order and sabotages the centre marker again: <b>4VP</b>. Then he shoots the Termagant T3, 3.3" away, with his heavy bolt pistol.`) +
    AD(
      [
        ['Heavy bolt pistol: 4 dice, hits on 3+ (And They Shall Know No Fear: injured does not count), damage 3 (critical 4)', 'n5 n3 f2 f1'],
        ['Termagant · saves on 5+', 'c6 n5 f2', 1],
      ],
      'Two hits, two saves: no damage.',
    ),
  f: () => fo([15.5, 9], 18, { yaw: 0.3, p: 0.8 }),
});
st({
  ph: PH(3, FP),
  who: 1,
  h: 'Card 9: a Termagant arrives',
  fn: () => {
    card(9, '+1 point');
    put('r8', 8.0, 21.45);
  },
  b: () => NCARD(9, '1 point into the pool, then set up reinforcements.') + P(`A Termagant (${NJ('r8')}) arrives at the top edge, north of stronghold A.`),
  f: () => fo('r8', 18, { yaw: 0.2, p: 0.8 }),
});
st({
  ph: PH(3, FP),
  who: 0,
  h: 'Redemptor, 1st activation',
  fn: () => {
    act('drd', 'E');
    shot('drd', 'r3', 'Gatling cannon');
    dmg('r3', 7);
  },
  b: () =>
    P(`The ${N('drd')} shoots the Termagant R3, which stands in the open north of it.`) +
    AD(
      [
        ['Gatling cannon: 6 dice, hits on 3+, damage 4 (critical 5), Torrent 2"', 'c6 n5 n3 f2 f2 f1'],
        ['Termagant · saves on 5+', 'n5 f4 f2', 1],
      ],
      '5 + 4 = 9 damage: <b>incapacitated</b>. Nobody else is within 2" of it for Torrent.',
    ),
  f: () => fo([12.4, 12], 20, { yaw: 0.1, p: 0.8 }),
});
st({
  ph: PH(3, FP),
  who: 0,
  h: 'Card 12 is skipped, the Redemptor shoots again',
  fn: () => {
    card(12, 'skipped');
    shot('drd', 't3', 'Gatling cannon', { seen: 1 });
    dmg('t3', 7);
    ex('drd');
  },
  b: () =>
    NCARD(12, 'activate the NEMESIS NPO. There is no Screamer-Killer any more, so the activation is skipped.') +
    P(`It is the players\' turn again. The Sergeant and the Grenadier are expended, so the ${N('drd')} activates a second time and shoots the Termagant T3.`) +
    AD(
      [
        ['Gatling cannon', 'n5 n4 n3 n3 f2 f1'],
        ['Termagant · saves on 5+', 'n5 f3 f1', 1],
      ],
      'Three hits get through, 12 damage: <b>incapacitated</b>.',
    ),
  f: () => fo([15, 10], 20, { yaw: 0.2, p: 0.8 }),
});
st({
  ph: PH(3, FP),
  who: 1,
  h: 'Card 6: a Hormagaunt in the corridor',
  fn: () => {
    card(6, 'NPO');
    act('r7', 'C');
    mv('r7', [[13.0, 19.1], [13.1, 17.1]], { max: 6 });
    mv('r7', [[13.1, 14.1]], { max: 3, a: 'Dash' });
    ex('r7');
  },
  b: () => NCARD(6, 'activate one ready NPO that is not the NEMESIS.') + P(`The Hormagaunt ${NJ('r7')} cannot reach anyone with a Charge. <b>Reposition</b> (4" + 2" = 6") and <b>Dash</b> 3" down the corridor east of stronghold A, towards the Redemptor (<b>Conceal</b>).`),
  f: () => fo('r7', 20, { yaw: 0.2, p: 0.8 }),
});
st({
  ph: PH(3, FP),
  who: 0,
  h: 'The Grenadier counteracts',
  fn: () => {
    ctr('grn');
    cp(0, -1);
    ply(0, 'F', 'Wrath of Vengeance');
    shot('grn', 'r7', 'Heavy bolt pistol');
    dmg('r7', 7);
    mv('grn', [[13.0, 7.0]], { max: 2 });
    note('op:grn', 'Counteracted with Wrath of Vengeance: shot the Hormagaunt R7, then stepped back 1.2".');
  },
  b: () =>
    P(`All player operatives are expended, the NPOs still have ready ones: the ${N('grn')} <b>counteracts</b>. With <b>Wrath of Vengeance</b> (1CP, 3CP left) he gets a second, different 1AP action. First he shoots the Hormagaunt R7: it has Conceal, but stands in the open.`) +
    AD(
      [
        ['Heavy bolt pistol: 4 dice, hits on 3+, damage 3 (critical 4), Piercing Crits 1', 'c6 n5 n4 f1'],
        ['Hormagaunt · saves on 5+, two dice (Piercing Crits 1)', 'n5 f2', 1],
      ],
      'One normal hit blocked: 4 + 3 = 7 damage, <b>incapacitated</b>.',
    ) +
    P('Then a <b>Reposition</b> of 1.2" (2") back towards the rubble. In a counteraction an operative moves no more than 2".'),
  f: () => fo([13.5, 10.5], 20, { yaw: 0.2, p: 0.8 }),
});
st({
  ph: PH(3, FP),
  who: 1,
  h: 'Cards 13, 5 and 8',
  fn: () => {
    S.np.disc.push(13, 5);
    card(8, 'NPO');
    act('r5', 'C');
    mv('r5', [[19.2, 11.1]], { max: 6 });
    mv('r5', [[18.2, 9.0]], { max: 3, a: 'Dash' });
    ex('r5');
    act('r8', 'E');
    mv('r8', [[11.6, 18.5]], { max: 6 });
    shot('r8', 'drd', 'Fleshborer');
    ex('r8');
  },
  b: () =>
    UL([
      '<b>Card 13</b>: skipped.',
      `<b>Card 5</b>: the Hormagaunt ${NJ('r5')} comes round the east end of wall F: <b>Reposition</b> 5.5" (6") and <b>Dash</b> 2.3" (3"), <b>Conceal</b>.`,
      `<b>Card 8</b>: the Termagant ${NJ('r8')} (<b>Engage</b>) makes a <b>Reposition</b> of 4.7" (5") to the corridor and shoots the Redemptor.`,
    ]) +
    AD(
      [
        ['R8 · fleshborer', 'n4 f3 f2 f1'],
        ['Redemptor · saves on 4+', 'n5 f2 f1', 1],
      ],
      'The only hit is blocked.',
    ) +
    P('The players could counteract with the Sergeant after each of these activations, but he sees no enemy from inside the stronghold.'),
  f: { all: 1, d: 36 },
});
st({
  ph: PH(3, FP),
  who: 1,
  h: 'Cards 2 and 3: the guards of marker C',
  fn: () => {
    card(2, 'NPO');
    S.np.disc.push(3);
    act('r2', 'E');
    shot('r2', 'drd', 'Fleshborer', { seen: 1 });
    ex('r2');
    act('r6', 'E');
    shot('r6', 'drd', 'Fleshborer', { seen: 1 });
    dmg('drd', 4);
    ex('r6');
    note('op:drd', '15/75.');
  },
  b: () =>
    P(`<b>Card 2</b> and <b>card 3</b>: the Termagants ${NJ('r2')} and ${NJ('r6')} stay in ruin C and shoot the closest player operative, the Redemptor.`) +
    AD(
      [
        ['R2 · fleshborer. Obscured by wall F: one success discarded', 'n4>x:Obscured f3 f2 f1'],
        ['Redemptor: no hit left', ''],
        ['R6 · fleshborer. It has a clear line', 'c6 f3 f2 f2'],
        ['Redemptor · saves on 4+', 'n4 f3 f1', 1],
      ],
      'A normal save cannot block the critical hit: 4 damage, Redemptor 15/75.',
    ) +
    P('Every operative is expended. End of TP 3: <b>4VP</b>. Marker C stays out of reach as long as the two Termagants guard it, so there is no third sabotage and no Sabotage point.'),
  f: { all: 1, d: 36 },
});
chap('TP 4');
st({
  ph: PH(4, SP),
  h: 'The last Turning Point',
  fn: () => {
    readyAll();
    unsab();
    S.ini = 1;
    S.np.disc = [];
    cp(0, 2);
    put('r9', 24.0, 21.45);
  },
  b: () =>
    P('Roll-off: NPOs 5, players 4. The NPOs take the initiative.') +
    DI([
      ['NPOs', 'n5'],
      ['Players', 'f4'],
    ]) +
    UL([
      'Ready: the players gain 2CP (5CP), the deck is reshuffled.',
      `NPO gambit: D3 = 1 point, a Hormagaunt (${NJ('r9')}) arrives at the top edge.`,
      'The players have 4VP. Two more sabotages mean a minor win.',
    ]),
  f: { all: 1, d: 36 },
});
st({
  ph: PH(4, FP),
  who: 0,
  h: 'Card 11 is skipped, the Grenadier runs',
  fn: () => {
    card(11, 'skipped');
    act('grn', 'E');
    mv('grn', [[14.1, 7.5]], { max: 4 });
    sab('m3');
    ex('grn');
  },
  b: () =>
    NCARD(11, 'activate the NEMESIS NPO: skipped. A stroke of luck for the players.') +
    P(`The Hormagaunt R5 is only one Charge away from the ${N('grn')}, so he goes first (<b>Engage</b>, injured: Move 4"): <b>Reposition</b> 1.2" (2") to the centre marker, <b>Sabotage Nexus</b>: <b>5VP</b>. The Hormagaunt has <b>Conceal</b> and is in cover beside stronghold B: not a valid target. With only 5 wounds he can just hope for the next card.`),
  f: () => fo([15.5, 8.5], 16, { yaw: 0.3, p: 0.8 }),
});
st({
  ph: PH(4, FP),
  who: 1,
  h: 'Card 7: the end of the Grenadier',
  fn: () => {
    card(7, 'NPO');
    act('r5', 'E');
    mv('r5', [[15.3, 8.5]], { max: 8, charge: 1, a: 'Charge' });
    ft('r5', 'grn');
    dmg('grn', 7);
    dmg('r5', 4);
    ex('r5');
  },
  b: () =>
    NCARD(7, 'activate one ready NPO that is not the NEMESIS.') +
    P(`The ${NJ('r5')} can fight: <b>Charge</b> 2.9" (3") at the Grenadier, then <b>Fight</b>.`) +
    AD([
      ['Hormagaunt · scything talons: 1 critical and 1 normal success', 'c6 n4 f2 f1'],
      ['Grenadier · chainsword: 5 dice, injured: hits on 4+, damage 4 (critical 5): 1 normal success', 'n4 f3 f2 f2 f1'],
    ]) +
    FI(['r5', 7], ['grn', 5], [['r5', 'c', 4], ['grn', 'n', 4], ['r5', 'n', 3]]),
  f: () => fo([14.7, 8], 16, { yaw: 0.3, p: 0.8 }),
});
st({
  ph: PH(4, FP),
  who: 0,
  h: 'The Sergeant scores the last point',
  fn: () => {
    act('sgt2', 'E');
    sab('m1');
    ex('sgt2');
  },
  b: () => P(`The ${N('sgt2')} (<b>Engage</b>) sabotages marker A for the third time: <b>6VP</b>. He sees no enemy and stays in the stronghold.`),
  f: () => fo('sgt2', 16, { yaw: 0.2, p: 0.8 }),
});
st({
  ph: PH(4, FP),
  who: 1,
  h: 'Card 1: a shot from the corridor',
  fn: () => {
    card(1, 'NPO');
    act('r8', 'E');
    shot('r8', 'drd', 'Fleshborer');
    ex('r8');
  },
  b: () =>
    NCARD(1, 'activate one ready NPO that is not the NEMESIS.') +
    P(`The Termagant ${NJ('r8')} shoots the Redemptor.`) +
    AD(
      [
        ['R8 · fleshborer', 'n5 f3 f2 f1'],
        ['Redemptor · saves on 4+', 'n4 f3 f1', 1],
      ],
      'Blocked.',
    ),
  f: () => fo([12, 14], 22, { yaw: 0.1, p: 0.8 }),
});
st({
  ph: PH(4, FP),
  who: 0,
  h: 'Redemptor, 1st activation: revenge',
  fn: () => {
    act('drd', 'E');
    shot('drd', 'r5', 'Gatling cannon');
    dmg('r5', 3);
  },
  b: () =>
    P(`The ${N('drd')} shoots the Hormagaunt R5 (3/7), which now stands next to the centre marker.`) +
    AD(
      [
        ['Gatling cannon', 'n5 n4 f2 f2 f1 f1'],
        ['Hormagaunt · saves on 5+', 'n5 f2 f1', 1],
      ],
      'One hit gets through: <b>incapacitated</b>.',
    ),
  f: () => fo([13.8, 9], 18, { yaw: 0.2, p: 0.8 }),
});
st({
  ph: PH(4, FP),
  who: 1,
  h: 'Card 10: too late',
  fn: () => {
    card(10, '+1 point');
  },
  b: () => NCARD(10, '1 point into the pool.') + P('By the threat principle the players would set up another gaunt, but it could not reach anybody before the battle ends. To keep the example short it is left out.'),
  f: { all: 1, d: 36 },
});
st({
  ph: PH(4, FP),
  who: 0,
  h: 'Redemptor, 2nd activation',
  fn: () => {
    shot('drd', 'r8', 'Gatling cannon');
    dmg('r8', 7);
    ex('drd');
  },
  b: () =>
    P(`The ${N('drd')} activates a second time and shoots the Termagant R8 in the corridor.`) +
    AD(
      [
        ['Gatling cannon', 'c6 n4 n3 f2 f1 f1'],
        ['Termagant · saves on 5+', 'n5 f3 f2', 1],
      ],
      '5 + 4 = 9 damage: <b>incapacitated</b>.',
    ),
  f: () => fo([12, 14], 22, { yaw: 0.1, p: 0.8 }),
});
st({
  ph: PH(4, FP),
  who: 1,
  h: 'Cards 3, 5 and 2: the last activations',
  fn: () => {
    card(3, 'NPO');
    S.np.disc.push(5, 2);
    act('r9', 'C');
    mv('r9', [[24.0, 19.9]], { max: 6 });
    ex('r9');
    act('r2', 'E');
    shot('r2', 'drd', 'Fleshborer', { seen: 1 });
    ex('r2');
    act('r6', 'E');
    shot('r6', 'drd', 'Fleshborer', { seen: 1 });
    ex('r6');
  },
  b: () =>
    UL([
      `<b>Card 3</b>: the Hormagaunt ${NJ('r9')} cannot reach anyone and moves 1.6" (2") into cover behind the rubble H (<b>Conceal</b>).`,
      `<b>Cards 5 and 2</b>: the Termagants ${NJ('r2')} and ${NJ('r6')} shoot the Redemptor from ruin C.`,
    ]) +
    AD(
      [
        ['R2 · fleshborer. Obscured by wall F: one success discarded', 'n5>x:Obscured f3 f2 f1'],
        ['Redemptor: no hit left', ''],
        ['R6 · fleshborer', 'n4 f3 f1 f1'],
        ['Redemptor · saves on 4+', 'c6 f2 f1', 1],
      ],
      'No damage.',
    ) +
    P('The Sergeant could counteract, but still sees nobody. Every operative is expended: the battle is over.'),
  f: { all: 1, d: 36 },
});
chap('End of the battle');
st({
  ph: 'End of the battle',
  h: 'Minor win: on to Outmanoeuvre',
  b: () =>
    P('After TP 4 the battle ends with <b>6VP</b>: a <b>minor win</b> (5-6VP). In the campaign the next mission is <b>02 Outmanoeuvre</b>.') +
    R(
      'Shown in this example:',
      'NEMESIS team size, player NEMESIS with two activations and the 12"/5AP limit, NEMESIS NPO activated by cards, the NPO activation deck (NPO, reinforcement and NEMESIS cards, a skipped card, reshuffling), reinforcement pool and NPO gambit, Towering Size (moving through low rubble, which is removed), Bulky, Extra Defence, Will of the Hive Mind, Implacable, Relentless, Brutal and Shock, Hot, Lethal and Blast, ladder climb, jump and drop, counteract (with Vantage, and with Wrath of Vengeance), block before strike, Sabotage Nexus, Smoke Grenade, Combat Doctrine and And They Shall Know No Fear.',
    ) +
    P('Not shown: Guard and hatchways only exist in close quarters killzones (Gallowdark, Tomb World); the app currently uses Volkus only.'),
  f: { all: 1, d: 38 },
});

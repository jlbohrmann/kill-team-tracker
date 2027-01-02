/* example/50-ao24: Approved Ops 2024: Angels of Death vs Goremongers, Crit Op Loot, Volkus map 1 of 2024 */
/* ---------- Goremongers ---------- */
const GRM = k => KT_UI.card('goremonger', k);
DC.gher = GRM('her');
DC.gas1 = DC.gas2 = GRM('asp');
DC.gbt = GRM('bt');
DC.gimp = GRM('imp');
DC.ginc = GRM('inc');
DC.gskc = GRM('sk');
DC.gstk = GRM('st');
EQD.totem = ['Gory Totem', 'Faction equipment · Goremongers', 'Set up wholly within Goremonger territory, more than 2" from other markers. Enemy operatives within 3" of it cannot re-roll their attack dice when shooting, fighting or retaliating.'];
EQD.cadaver = ['Bloody Cadaver', 'Faction equipment · Goremongers', 'Set up wholly within Goremonger territory; Goremongers can pick it up. In the Ready step of each Strategy phase, the Gore Tank of a Goremonger that controls it increases (not while within control range of an enemy).'];
const LOOT = '<b>Crit Op Loot:</b> Loot (1AP) on a marker the operative controls, not in TP 1, not within control range of an enemy and only once per marker per Turning Point: 1VP each time, at most 2VP per Turning Point.';
scenario('ao24', {
  teams: ['angel-of-death', 'goremonger'],
  n: 'Approved Ops 2024: Angels of Death vs Goremongers (Loot)',
  mode: 'pvp',
  pack: 'ao24',
  crit: 'Loot',
  tac: ['Contain', 'Champion'],
  lay: {
    p: [
      ['A', 20.0, 13.75, 0],
      ['B', 9.25, 14.75, 180],
      ['C', 12.75, 4.0, 0],
      ['D', 22.125, 4.875, 0],
      ['E', 4.75, 4.75, 90],
      ['F', 9.75, 4.125, 270],
      ['G', 20.25, 6.5, 90],
      ['H', 14.875, 8.5, 0],
      ['I', 19.5, 18.75, 0],
      ['J', 14.625, 20.75, 90],
      ['K', 18.375, 1.0, 90],
      ['L', 6.25, 17.0, 90],
      ['M', 22.875, 15.5, 90],
      ['N', 12.375, 17.5, 90],
    ],
    zn: [
      [0, 0, 15, 22, 0, 't'],
      [15, 0, 30, 22, 1, 't'],
      [0, 0, 6, 22, 0, 'd'],
      [24, 0, 30, 22, 1, 'd'],
    ],
    cl: [15, 0, 15, 22],
  },
  side: sides(['Angels of Death', 'AoD'], ['Goremongers', 'GM']),
  ops: [
    ['snp', 0, 'SNP', 2.5, 10.6],
    ['hvy', 0, 'HVY', 3.6, 9.3],
    ['sgt', 0, 'SGT', 5.2, 8.5],
    ['war', 0, 'WAR', 5.1, 10.0],
    ['gun', 0, 'GUN', 4.3, 4.8],
    ['grn', 0, 'GRN', 3.8, 19.6],
    ['gher', 1, 'HER', 26.0, 9.4],
    ['gas1', 1, 'AS1', 24.8, 10.9],
    ['gas2', 1, 'AS2', 24.8, 17.5],
    ['gbt', 1, 'BT', 24.8, 13.6],
    ['gimp', 1, 'IMP', 26.1, 12.0],
    ['ginc', 1, 'INC', 24.8, 5.5],
    ['gskc', 1, 'SKC', 24.8, 19.0],
    ['gstk', 1, 'STK', 24.8, 8.4],
  ],
  mk: [
    { id: 'm1', c: 'or', x: 11.4, y: 14.88, lb: 'AoD marker' },
    { id: 'm2', c: 'or', x: 14.95, y: 5.75, lb: 'Centre' },
    { id: 'm3', c: 'or', x: 18.6, y: 12.68, lb: 'GM marker' },
  ],
  fac: [SCN.pvp.fac[0], facs('goremonger').concat([['Kill team', '1 Blood Herald and 7 more operatives; here 2 Aspirants, Bloodtaker, Impaler, Inciter, Skullclaimer, Stalker. 8 operatives, so the Angels of Death need 2 kills for kill grade 1.']])],
  mkd: {
    or: ['Objective marker', 'One of the three markers of the 2024 map 1: one inside each stronghold, one at the corner of ruin C on the centreline. ' + LOOT],
  },
  tac4: { all: ['Aggressive', 'Sharpshooter'], sgt: ['Hardy'], snp: ['Stealthy'] },
  ctl: o => (DC[o.id] ? DC[o.id].apl : 2),
  mkInfo: (m, s) => `<p>${s.loot ? '<b>Looted in this Turning Point by ' + esc(SIDE[s.loot - 1].n) + '.</b> ' : ''}${LOOT}</p>`,
  cp: [2, 2],
  legend: 'g2',
});
const G24 = (id, t) => LK('op:' + id, t || (O(id) || { sh: id }).sh);
function loot(m, s) {
  mkf(m, 'loot', s + 1);
  vp(s, 1);
}
const unloot = () => Object.values(S.mks).forEach(m => delete m.loot);
/* a fight, strike by strike: one plain sentence per strike */
const KD = (a, b, c, d) => `${a} incapacitated so far: kill grade ${b}${c ? ' (+1VP)' : ''}${d ? '. ' + d : ''}`;
/* ---- Setup ---- */
chap('Setup');
st({
  ph: 'Before the battle',
  h: 'Approved Ops 2024: Angels of Death against Goremongers',
  fn: () => S.ops.forEach(o => o.s === 1 && gt(o.id, 1)),
  b: () =>
    P(
      'This example is played with the <b>Approved Ops 2024</b> mission pack, the tournament format before 2025. The <b>Angels of Death</b> (red) fight the <b>Goremongers</b> (blue), cultists of Khorne with blood-filled tanks on their backs, on the 2024 <b>Volkus map 1</b>.',
    ) +
    UL([
      'What is different in 2024: a <b>Scouting</b> step after setting up decides the initiative in TP 1, and there are no initiative cards. The Crit Op comes from the 2024 list.',
      'The Goremongers bring their own rules: <b>Gore Tanks</b> (the dots next to their names), <b>Sanguavitae</b> and <b>Runes of Khorne</b>.',
      'Dice results are made up, but resolved by the rules. Every activation and every counteraction is told. The official rules are binding.',
    ]),
  f: { all: 1, d: 38, yaw: 0, p: 1.0 },
});
st({
  h: 'Mission: Crit Op Loot',
  fn: () => {
    tacs();
    S.mk.forEach(k => ring(k.x, k.y, BR + 1, null, '#e9d77a'));
  },
  b: () =>
    P("Volkus map 1 of 2024: stronghold B with the Angels of Death's marker on the left, stronghold A with the Goremongers' marker on the right, the centre marker at the north-east corner of ruin C.") +
    R('Crit Op Loot:', 'Loot (1AP) on a marker the operative controls, from TP 2, not within control range of an enemy, each marker once per Turning Point: 1VP each time, at most 2VP per Turning Point.') +
    R('Kill Op:', 'the kill grade rises with incapacitated enemies; each new grade scores 1VP, and the higher grade at the end 1VP more. Against 8 Goremongers the Angels of Death need 2, 3, 5, 6 and 8 kills; against 6 Angels of Death the Goremongers need 1, 2, 4, 5 and 6.') +
    R('Tac Ops (secret):', 'the Goremongers choose <b>Champion</b> (Seek & Destroy): from TP 2, a gambit names one operative as their champion for the Turning Point: 1VP for each enemy it incapacitates, 2VP if that enemy has 12 or more Wounds (at most 2VP per Turning Point). The Angels of Death choose <b>Contain</b> (Security): from TP 2, 1VP if no enemy is wholly within 6" of their drop zone, 1VP if none is wholly within their territory.'),
  f: { all: 1, d: 38, yaw: 0, p: 1.15 },
});
st({
  h: 'The two kill teams',
  b: () =>
    P(
      `<b style="color:${SIDET(1)}">Goremongers (8):</b> ${G24('gher', 'Blood Herald')}, two ${G24('gas1', 'Aspirants')}, ${G24('gbt', 'Bloodtaker')}, ${G24('gimp', 'Impaler')}, ${G24('ginc', 'Inciter')}, ${G24('gskc', 'Skullclaimer')} and ${G24('gstk', 'Stalker')}. APL 2, Move 7", Save 5+, 10-11 wounds: fast and fragile, deadly in melee.`,
    ) +
    P(`<b style="color:${SIDET(0)}">Angels of Death (6):</b> the same team as in the 2025 example: Sergeant, Heavy Intercessor, Sniper, Gunner, Warrior and Grenadier. APL 3, Save 3+, Chapter Tactics Aggressive and Sharpshooter.`) +
    R('Gore Tanks:', 'every Goremonger starts half full (●○). Incapacitating an enemy close by fills it up by one level; each <b>Sanguavitae</b> rule (Rejuvenate, Mania, Fury, Rake, Surge, Rage) empties it by one.') +
    R('Runes of Khorne:', 'a Goremonger never loses more than 8 wounds in one Shoot action.'),
  f: { all: 1, d: 38 },
});
st({
  h: 'Equipment',
  fn: () => {
    eqAdd({ id: 'totem', t: 'mkr', k: 'totem', c: '#8a2a22', l: 'Gory Totem', x: 18.2, y: 9.6 });
    eqAdd({ id: 'cad', t: 'mkr', k: 'cadaver', c: '#6e3b2a', l: 'Bloody Cadaver', x: 26.9, y: 8.4, h: 0.4 });
    note('eq:totem', 'Wholly within Goremonger territory, more than 2" from the objective markers. Angels of Death within 3" cannot re-roll attack dice.');
    note('eq:cad', 'Wholly within Goremonger territory, at the drop zone: a Goremonger can pick it up and carry it.');
  },
  b: () =>
    P(
      `<b style="color:${SIDET(1)}">Goremongers:</b> ${LK('eq:totem', 'Gory Totem')}, ${LK('eq:cad', 'Bloody Cadaver')}, Chaos Sigil and Wrist Chains. <b style="color:${SIDET(0)}">Angels of Death:</b> Purity Seals, Tilting Shields, Chapter Reliquaries and Explosive Grenades (1 frag, 1 krak).`,
    ) +
    R('Set up before the battle:', 'the Totem and the Cadaver, each wholly within Goremonger territory and more than 2" from other markers (the two may stand near each other). The Totem guards the way to the centre.'),
  f: () => fo([21, 10], 22, { yaw: 0.3, p: 0.8 }),
});
st({
  h: 'Setting up and Scouting',
  fn: () => {
    S.ops.forEach(o => put(o.id, o.x, o.y));
    mv('gstk', [[22.4, 8.9]], { max: 7, a: 'Scout' });
    note('op:gstk', 'Moved by the Scouting option Reposition: a free Reposition, ending wholly within 3" of the Goremonger drop zone.');
  },
  b: () =>
    P('Both teams set up a third of their operatives at a time, wholly within their own drop zone, all with a Conceal order. Then comes the 2024 <b>Scouting</b> step: each player picks an option in secret, both reveal.') +
    UL([
      '<b>Equip</b>: one more equipment option. <b>Ploy</b>: one Strategy Ploy for 0CP in TP 1. <b>Reposition</b>: one operative wholly within the drop zone makes a free Reposition and ends wholly within 3" of it.',
      'Equip beats Ploy, Ploy beats Reposition, Reposition beats Equip. The winner decides who has the initiative in TP 1.',
    ]) +
    P(`The Angels of Death pick <b>Equip</b> and add Utility Grenades (2 smoke). The Goremongers pick <b>Reposition</b>: Reposition beats Equip, so they win the Scouting. Their ${G24('gstk', 'Stalker')} moves 2.4" (counted 3") forward towards ruin D.`),
  f: { all: 1, d: 38, yaw: 0, p: 1.0 },
});
/* ---- TP 1 ---- */
chap('TP 1');
st({
  ph: PH(1, SP),
  h: 'The Goremongers take the initiative',
  fn: () => {
    S.ini = 1;
    cp(0, 1);
    cp(1, 1);
    ply(0, 'S', 'Combat Doctrine: Devastator');
  },
  b: () =>
    UL([
      'There is no roll-off in TP 1: the Goremongers won the Scouting and choose to have the <b>initiative</b>.',
      'Ready: each player gains 1CP (3CP each).',
      'Gambits: both pick their <b>Primary Op</b> in secret (revealed at the end). The Angels of Death play <b>Combat Doctrine: Devastator</b>, free through the Sergeant\'s Doctrine Warfare (once per battle): ranged weapons have Balanced against targets more than 6" away. The Goremongers pass.',
    ]),
  f: { all: 1, d: 36 },
});
st({
  ph: PH(1, FP),
  who: 1,
  h: 'An Aspirant rushes forward',
  fn: () => {
    act('gas1', 'C');
    mv('gas1', [[24.3, 9.9], [19.9, 10.1]], { max: 7 });
    ex('gas1');
  },
  b: () =>
    P(
      `The ${G24('gas1')} makes a <b>Reposition</b> of 5.5" (counted 2" + 5" = 7") past the south wall of stronghold A towards the centre and keeps its <b>Conceal</b> order. It stands in the open: no terrain within 1" of it (its control range) lies between it and the Angels of Death, so it is not in cover, and even with Conceal it is a valid target.`,
    ) + R('Why so bold?', 'Goremongers want to fight, and with Runes of Khorne no single Shoot action can take more than 8 of its 10 wounds.'),
  f: () => fo('gas1', 22, { yaw: 0.3, p: 0.8 }),
});
st({
  ph: PH(1, FP),
  who: 0,
  h: 'Heavy bolter against Runes of Khorne',
  fn: () => {
    act('hvy', 'E');
    shot('hvy', 'gas1', 'Heavy bolter (focused)');
    dmg('gas1', 8);
    ex('hvy');
    note('op:gas1', '2/10: Runes of Khorne capped the damage at 8.');
  },
  b: () =>
    P(`The ${N('hvy')} gets an <b>Engage</b> order and shoots the Aspirant with the focused heavy bolter, 15" away. He has not moved: Sharpshooter gives Accurate 1 and Severe; Devastator gives Balanced.`) +
    AD(
      [
        ['Heavy Intercessor · heavy bolter: 5 dice, hits on 3+, damage 4 (critical 5), Piercing Crits 1. Accurate 1 keeps one normal success without rolling; Balanced re-rolls the miss, which hits', 'a:Accurate c6 n5 n3 r2>n4'],
        ['Aspirant · saves on 5+: a critical hit was kept, so Piercing Crits 1 takes one of his defence dice away', 'c6 f1', 1],
      ],
      'The critical save blocks the critical hit. Four normal hits remain: 4 × 4 = 16 damage. <b>Runes of Khorne</b>: no more than 8 in one Shoot action. The Aspirant survives with 2 wounds.',
    ),
  f: () => fo([12, 10], 30, { yaw: 0.2, p: 0.85 }),
});
st({
  ph: PH(1, FP),
  who: 1,
  h: 'The Inciter slips into ruin D',
  fn: () => {
    act('ginc', 'C');
    mv('ginc', [[24.6, 3.6], [22.6, 3.6]], { max: 7, door: 1 });
    ex('ginc');
  },
  b: () =>
    P(`The ${G24('ginc')} goes through the door of ruin D and waits under its upper floor with a <b>Conceal</b> order: 2" + 2" + 1" for the door, 5" of 7".`) +
    R('Doors:', 'a door of a Volkus ruin is Accessible terrain: moving through it counts 1" extra.'),
  f: () => fo('ginc', 20, { yaw: 0.4, p: 0.8 }),
});
st({
  ph: PH(1, FP),
  who: 0,
  h: 'The Sergeant finishes the Aspirant',
  fn: () => {
    act('sgt', 'E');
    mv('sgt', [[11.1, 8.2]], { max: 6 });
    shot('sgt', 'gas1', 'Bolt rifle');
    dmg('gas1', 2);
    mv('sgt', [[13.6, 7.0]], { max: 3, a: 'Dash' });
    ex('sgt');
  },
  b: () =>
    P(`The ${N('sgt')} uses all three AP: <b>Reposition</b> 5.9" (counted 6") into the gap south of stronghold B, <b>Shoot</b> at the wounded Aspirant 7.7" away, then a <b>Dash</b> of 2.8" (3") to the heavy rubble H, next to the centre marker.`) +
    AD(
      [
        ['Sergeant · bolt rifle: 4 dice, hits on 3+, damage 3 (critical 4). He moved, so no Sharpshooter; Balanced (Devastator doctrine) re-rolls one miss, which hits', 'n5 n4 r1>n3 f1'],
        ['Aspirant · saves on 5+', 'n5 f3 f1', 1],
      ],
      'One hit blocked, two get through: 6 damage against 2 wounds. <b>Incapacitated</b>: the first kill for the Angels of Death (kill grade 1 needs 2 kills).',
    ),
  f: () => fo([15, 9], 22, { yaw: 0.2, p: 0.8 }),
});
st({
  ph: PH(1, FP),
  who: 1,
  h: 'The Blood Herald answers',
  fn: () => {
    act('gher', 'E');
    mv('gher', [[19.8, 9.6]], { max: 7 });
    shot('gher', 'sgt', 'Icon of Khorne');
    dmg('sgt', 4);
    ex('gher');
  },
  b: () =>
    P(`The ${G24('gher', 'Blood Herald')} (<b>Engage</b>) makes a <b>Reposition</b> of 6.2" (7") next to the Gory Totem and shoots the Sergeant with the Icon of Khorne (Range 8", Saturate), 5.5" away.`) +
    R('Saturate:', 'the heavy rubble H right beside the Sergeant would give him cover, but Saturate means the defender cannot keep cover saves.') +
    AD(
      [
        ['Blood Herald · Icon of Khorne: 4 dice, hits on 2+, damage 4 (critical 4), Saturate', 'c6 n4 n3 f1'],
        ['Sergeant · saves on 3+; Hardy makes a 5 a critical save', 'n5>c:Hardy n3 f2', 1],
      ],
      'The critical save blocks the critical hit, the 3 a normal one. 4 damage: Sergeant 11/15.',
    ),
  f: () => fo([17, 8.5], 18, { yaw: 0.3, p: 0.8 }),
});
st({
  ph: PH(1, FP),
  who: 0,
  h: 'The Sniper and the Chaos Sigil',
  fn: () => {
    act('snp', 'E');
    shot('snp', 'gher', 'Bolt sniper rifle (mortis)', { dn: 3, d: [['Chaos Sigil', 'Piercing 1 lower']] });
    dmg('gher', 6);
    ex('snp');
    note('op:gher', '5/11. Impending Apotheosis used (once per battle). Chaos Sigil used in TP 1.');
  },
  b: () =>
    P(`The ${N('snp')} does not move (Sharpshooter: Accurate 1 and Severe) and shoots the Herald with the mortis profile, 16" away: Atk 4, Hit 2+, damage 3/3, Devastating 3, Piercing 1.`) +
    R('Chaos Sigil (Goremonger equipment):', 'once per Turning Point, at the start of the Roll Defence Dice step: the Piercing of the weapon gets 1 worse. Piercing 1 is gone: the Herald rolls all three defence dice.') +
    AD(
      [
        ['Sniper · bolt sniper rifle (mortis): 4 dice, hits on 2+, damage 3 (critical 3), Devastating 3, Piercing 1. Accurate 1 keeps one success without rolling; Balanced re-rolls the miss, still a miss', 'a:Accurate c6 n3 r1>f1'],
        ['Blood Herald · saves on 5+, all three dice (Chaos Sigil)', 'n5 f3 f2', 1],
      ],
      'Devastating 3: the critical success inflicts 3 damage at once. The 5 blocks one normal hit. Left: the critical (3) and one normal (3). <b>Impending Apotheosis</b> (once per battle): the Herald ignores the Normal Dmg. 6 damage in total: Herald 5/11.',
    ),
  f: () => fo([11, 10], 30, { yaw: 0.1, p: 0.85 }),
});
st({
  ph: PH(1, FP),
  who: 1,
  h: 'The Impaler comes round the stronghold',
  fn: () => {
    act('gimp', 'C');
    mv('gimp', [[24.61, 9.89], [22.85, 10.1]], { max: 7 });
    ex('gimp');
  },
  b: () => P(`The ${G24('gimp')} takes a <b>Conceal</b> order and makes a <b>Reposition</b> to the south side of stronghold A. His fleshskewer reaches 8": next Turning Point the centre is in range.`),
  f: () => fo('gimp', 22, { yaw: 0.3, p: 0.8 }),
});
st({
  ph: PH(1, FP),
  who: 0,
  h: 'The Warrior enters stronghold B',
  fn: () => {
    act('war', 'C');
    mv('war', [[9.25, 10.0]], { max: 6 });
    mv('war', [[9.25, 11.9]], { max: 3, door: 1, a: 'Dash' });
    ex('war');
  },
  b: () => P(`The ${N('war')} (<b>Conceal</b>) makes a <b>Reposition</b> of 5" and a <b>Dash</b> through the door of stronghold B (2" + 1" for the door). He stops under its upper floor, close to the marker inside.`),
  f: () => fo('war', 22, { yaw: 0.3, p: 0.8 }),
});
st({
  ph: PH(1, FP),
  who: 1,
  h: 'The Bloodtaker picks up the Cadaver',
  fn: () => {
    act('gbt', 'C');
    mv('gbt', [[26.3, 9.1]], { max: 7 });
    eqDel('cad');
    tok('gbt', 'cad');
    ex('gbt');
    note('op:gbt', 'Carries the Bloody Cadaver (Pick Up Marker, 1AP).');
  },
  b: () => P(`The ${G24('gbt')} (<b>Conceal</b>) makes a <b>Reposition</b> to the ${LK('eq:cad', 'Bloody Cadaver')} and picks it up (<b>Pick Up Marker</b>, 1AP). From now on he controls it wherever he goes.`),
  f: () => fo('gbt', 20, { yaw: 0.3, p: 0.8 }),
});
st({
  ph: PH(1, FP),
  who: 0,
  h: 'The Gunner runs along the south edge',
  fn: () => {
    act('gun', 'C');
    mv('gun', [[4.95, 1.1], [6.95, 1.0]], { max: 6 });
    mv('gun', [[9.9, 0.95]], { max: 3, a: 'Dash' });
    ex('gun');
  },
  b: () => P(`The ${N('gun')} (<b>Conceal</b>) makes a <b>Reposition</b> and a <b>Dash</b> along the south edge and stops behind ruin C. The third AP is not used.`),
  f: () => fo('gun', 24, { yaw: 0.2, p: 0.8 }),
});
st({
  ph: PH(1, FP),
  who: 1,
  h: 'The Skullclaimer goes north',
  fn: () => {
    act('gskc', 'C');
    mv('gskc', [[21.4, 21.1], [18.6, 21.1]], { max: 7 });
    ex('gskc');
  },
  b: () => P(`The ${G24('gskc')} (<b>Conceal</b>) makes a <b>Reposition</b> past the north side of the light rubble I. No enemy is near, so that is all he does.`),
  f: () => fo('gskc', 22, { yaw: 0.3, p: 0.8 }),
});
st({
  ph: PH(1, FP),
  who: 0,
  h: 'The Grenadier guards the north',
  fn: () => {
    act('grn', 'C');
    mv('grn', [[9.8, 19.6]], { max: 6 });
    ex('grn');
  },
  b: () => P(`The ${N('grn')} (<b>Conceal</b>) makes a <b>Reposition</b> to the north side of stronghold B and waits there. With him, every Angel of Death is expended.`),
  f: () => fo('grn', 22, { yaw: -0.3, p: 0.8 }),
});
st({
  ph: PH(1, FP),
  who: 1,
  h: 'The second Aspirant stays back',
  fn: () => {
    act('gas2', 'C');
    mv('gas2', [[23.0, 18.1]], { max: 7 });
    ex('gas2');
  },
  b: () =>
    P(`The second ${G24('gas2')} (<b>Conceal</b>) makes a short <b>Reposition</b> and stays in reserve north of stronghold A.`) +
    P('The Angels of Death have nobody ready any more, the Goremongers still have the Stalker: the Angels of Death could <b>counteract</b> (Astartes with any order). Nothing worth a shot is in view, they pass.'),
  f: () => fo('gas2', 22, { yaw: 0.3, p: 0.8 }),
});
st({
  ph: PH(1, FP),
  who: 1,
  h: 'Last activation: the Stalker climbs',
  fn: () => {
    act('gstk', 'C');
    mv('gstk', [[22.3, 7.9], [22.1, 7.0, 3.55], [20.9, 4.6, 3.55]], { max: 7, climb: 2, nochk: 1 });
    ex('gstk');
    note('op:gstk', 'On the upper floor of ruin D, 3.55" up: Vantage terrain.');
  },
  b: () =>
    P(
      `The ${G24('gstk')} is the last operative of the Turning Point: <b>Reposition</b> up the north edge of ruin D and across its upper floor to the west side, 3.55" up.`,
    ) +
    R('Climbing Picks:', 'whenever the Stalker climbs up, the vertical distance counts as 2", however high. So: 1" + 1" + climb 2" + 3" on the floor = 7" of his 7".') +
    P('From up there he looks down on the Sergeant by the centre marker. The Goremongers gamble that they win the next roll-off.'),
  f: () => fo([20, 6], 18, { yaw: 0.5, p: 0.7 }),
});
/* ---- TP 2 ---- */
chap('TP 2');
st({
  ph: PH(2, SP),
  h: 'The gamble works',
  fn: () => {
    readyAll();
    S.ini = 1;
    cp(1, 1);
    cp(0, 2);
    gt('gbt', 2);
    cp(1, -2);
    ply(1, 'S', 'Enhanced Violence');
    ply(1, 'S', 'Gory Tenacity');
    cp(0, -1);
    ply(0, 'S', 'Combat Doctrine: Assault');
    note('op:gbt', 'Gore Tank full: the Bloody Cadaver he carries fed it in the Ready step.');
  },
  b: () =>
    P('From TP 2 there is a roll-off for the initiative: Goremongers 5, Angels of Death 3. The Goremongers choose to keep it.') +
    DI([
      ['Goremongers', 'n5'],
      ['Angels of Death', 'f3'],
    ]) +
    UL([
      'Ready: Goremongers +1CP (4CP), Angels of Death +2CP (5CP).',
      `<b>Bloody Cadaver</b>: the ${G24('gbt', 'Bloodtaker')} controls it and no enemy is near: his Gore Tank goes up to full (●●).`,
      '<b>Enhanced Violence</b> (1CP): Goremongers with a half tank have Balanced on their melee weapons, with a full tank Relentless. <b>Gory Tenacity</b> (1CP): the first strike against a fighting Goremonger is halved. 2CP left.',
      "<b>Combat Doctrine: Assault</b> for the Angels of Death (1CP, 4CP left): Balanced in melee.",
    ]),
  f: { all: 1, d: 36 },
});
st({
  ph: PH(2, FP),
  who: 1,
  h: 'The Stalker drops onto the Sergeant',
  fn: () => {
    act('gstk', 'E');
    mv('gstk', [[19.4, 4.1], [15.8, 6.95]], { max: 9, charge: 1, drop: 3.55, nochk: 1, a: 'Charge' });
    gt('gstk', 0);
    dmg('sgt', 2);
    cp(1, -1);
    ply(1, 'F', 'Unbridled Aggression');
    ft('gstk', 'sgt');
    dmg('sgt', 9);
    dmg('gstk', 3);
    gt('gstk', 1);
    ex('gstk');
    note('op:gstk', '7/10. Gore Tank: half → empty (Rake) → half again (kill within control range).');
  },
  b: () =>
    P(
      `The ${G24('gstk')} gets an <b>Engage</b> order and <b>charges</b> (Move 7" + 2"): 1.6" off the edge of the floor (2"), a drop of 3.55" (2" are ignored, 1.55" count 2"), then 4.5" to the Sergeant (5"): 9".`,
    ) +
    R('Rake (Sanguavitae):', 'after the charge move, D3 damage to an enemy within control range: 2. Gore Tank half → empty. Sergeant 9/15. With an empty tank, Enhanced Violence gives him nothing.') +
    R('Rooftop Stalker:', 'he dropped from Vantage at least 2" up in this activation: his pickrippers have Relentless.') +
    R('Unbridled Aggression (1CP):', 'he charged this activation: at the end of the Roll Attack Dice step his weapons gain Severe.') +
    AD(
      [
        ['Stalker · pickrippers: 4 dice, hits on 3+, damage 4 (critical 5), Rending. Relentless lets him re-roll the two misses, both hit. He has no critical, so Severe turns one normal success into a critical (Rending then does nothing): 1 critical and 3 normal successes', 'n4>c:Severe n4 r2>n5 r1>n3'],
        ['Sergeant · chainsword: 4 dice, hits on 3+, damage 4 (critical 5), Rending (Aggressive). Balanced (Assault doctrine) re-rolls the 1, still a miss. Rending turns one normal success into a critical: 2 critical and 1 normal success', 'c6 n5>c:Rending n3 r1>f2'],
      ],
    ) +
    FI(
      ['gstk', 10],
      ['sgt', 9],
      [
        ['gstk', 'c', 5],
        ['sgt', 'c', 3, 'Critical damage 5, but <b>Gory Tenacity</b> halves the first strike against a Goremonger in this fight: 3.'],
        ['gstk', 'n', 4, 'The fight ends at once.'],
      ],
    ) +
    P("The kill happened within the Stalker's control range: his Gore Tank fills up again to half.") +
    P(KD('1 Angel of Death', 1, 1)),
  f: () => fo([16, 6], 18, { yaw: 0.3, p: 0.75 }),
});
st({
  ph: PH(2, FP),
  who: 0,
  h: 'Revenge from the Gunner',
  fn: () => {
    vp(1, 1);
    act('gun', 'E');
    mv('gun', [[15.9, 0.85]], { max: 6 });
    shot('gun', 'gstk', 'Aux. grenade launcher (krak)', { seen: 1, dn: 3, d: [['Chaos Sigil', 'Piercing 1 lower']] });
    dmg('gstk', 7);
    ex('gun');
  },
  b: () =>
    P(`The ${N('gun')} makes a <b>Reposition</b> of 6" along the south edge past ruin C and shoots the Stalker with the krak profile of his auxiliary grenade launcher: 4 dice, 3+, damage 4/5, Piercing 1.`) +
    UL([
      '<b>Chaos Sigil</b> (once per Turning Point, a new Turning Point): Piercing 1 is ignored, the Stalker keeps all three defence dice.',
      'The east wall of ruin C is within 1" of the Stalker (his control range) and between them: he is in cover and keeps one normal save without rolling.',
    ]) +
    AD(
      [
        ['Gunner · krak grenade launcher: 4 dice, hits on 3+, damage 4 (critical 5), Piercing 1 (ignored: Chaos Sigil). He moved, so no Sharpshooter', 'c6 n5 n4 n3'],
        ['Stalker · saves on 5+: one normal save kept for cover, both rolled dice miss', 'cv:Cover_save f2 f1', 1],
      ],
      'The cover save blocks one normal hit. 5 + 4 + 4 = 13 damage, Runes of Khorne caps it at 8: more than his 7 wounds. The Stalker is <b>incapacitated</b>.',
    ) +
    P(KD('2 Goremongers', 1, 1)),
  f: () => fo([16, 4], 18, { yaw: 0.2, p: 0.75 }),
});
st({
  ph: PH(2, FP),
  who: 1,
  h: 'Dash and Spray',
  fn: () => {
    vp(0, 1);
    act('ginc', 'E');
    mv('ginc', [[19.8, 3.3]], { max: 3, a: 'Dash' });
    shot('ginc', 'gun', 'Dual autopistols (focused)');
    dmg('gun', 8);
    tok('gun', 'bleed');
    ex('ginc');
  },
  b: () =>
    P(`The ${G24('ginc')} changes to <b>Engage</b> and uses <b>Dash and Spray</b> (1AP): a free Dash of 2.8" (3") out of the open west side of ruin D, then a free Shoot with the focused dual autopistols at the Gunner, 3.3" away.`) +
    AD(
      [
        ['Inciter · focused autopistols: 4 dice, hits on 3+, damage 2 (critical 2), Ceaseless, Devastating 1, Rending. Ceaseless re-rolls both 2s, both hit; Rending turns one normal success into a critical', 'c6 n4>c:Rending r2>n5 r2>n3'],
        ['Gunner · saves on 3+', 'n3 f2 f1', 1],
      ],
      'Devastating 1: each of the two critical successes inflicts 1 damage at once (2). The 3 blocks one normal hit. Left: 2 + 2 + 2 = 6. In total 8: Gunner 6/14, now injured (Move −2", Hit 1 worse). He gets a <b>Bleeding</b> token (♦).',
    ) +
    R('Bleeding:', 'a Goremonger within 8" of the Gunner can remove the token in its activation to fill its own Gore Tank by one level.'),
  f: () => fo([18, 2.5], 18, { yaw: 0.3, p: 0.75 }),
});
st({
  ph: PH(2, FP),
  who: 0,
  h: 'Loot in stronghold B',
  fn: () => {
    act('war', 'C');
    mv('war', [[10.5, 14.0]], { max: 6 });
    loot('m1', 0);
    ex('war');
  },
  b: () =>
    P(`The ${N('war')} keeps <b>Conceal</b>, moves 2.4" (3") to the marker inside stronghold B and controls it. <b>Loot</b> (1AP): <b>1VP</b>.`) + R('Loot:', 'each marker can be looted once per Turning Point, and a player scores at most 2VP from Loot per Turning Point.'),
  f: () => fo('war', 18, { yaw: -0.3, p: 0.75 }),
});
st({
  ph: PH(2, FP),
  who: 1,
  h: 'The Herald takes the centre',
  fn: () => {
    act('gher', 'C');
    mv('gher', [[16.5, 7.0]], { max: 7 });
    gt('gher', 0);
    heal('gher', 3);
    gt('gher', 1);
    untok('gun', 'bleed');
    gt('gher', 2);
    loot('m2', 1);
    ex('gher');
    note('op:gher', '8/11, Gore Tank full: Rejuvenate (half → empty), Khorne\'s Favour (→ half), Bleeding token of the Gunner (→ full).');
  },
  b: () =>
    P(`The ${G24('gher', 'Blood Herald')} (5/11) changes to <b>Conceal</b> and makes a <b>Reposition</b> of 4.2" (5") to the centre marker. Nobody contests it: he controls it. Before and after his actions he refuels:`) +
    UL([
      '<b>Rejuvenate</b> (Sanguavitae): D3+1 wounds back, the D3 shows 2: +3, Herald 8/11. Gore Tank half → empty.',
      "<b>Khorne's Favour</b>: once per activation, if his tank is empty, it goes up: empty → half.",
      'The Gunner 4.9" away carries a <b>Bleeding</b> token: the Herald removes it, half → full.',
    ]) +
    P('<b>Loot</b> (1AP) on the centre marker: <b>1VP</b> for the Goremongers.'),
  f: () => fo([16, 6.5], 18, { yaw: 0.2, p: 0.75 }),
});
st({
  ph: PH(2, FP),
  who: 0,
  h: 'Severe saves the shot',
  fn: () => {
    act('hvy', 'E');
    shot('hvy', 'gher', 'Heavy bolter (focused)');
    dmg('gher', 4);
    ex('hvy');
  },
  b: () =>
    P(`The ${N('hvy')} stays put (Sharpshooter) and shoots the Herald on the centre marker, 12" away. Conceal does not protect him: the heavy rubble H is within 1" of him, but not between them, so he is not in cover.`) +
    AD(
      [
        ['Heavy Intercessor · heavy bolter: Accurate 1 keeps one success without rolling. He has no critical, so Severe turns the 5 into one', 'a:Accurate n5>c:Severe n3 f2 f1'],
        ['Blood Herald · saves on 5+: Piercing Crits 1 takes one dice away (the Chaos Sigil was already used this Turning Point)', 'c6 n5', 1],
      ],
      'The critical save blocks the critical hit, the 5 one normal hit. 4 damage: Herald 4/11. He keeps the marker.',
    ) +
    R('Severe:', 'if you keep no critical success, one normal success becomes critical. Piercing Crits and Devastating then work; Rending does not.'),
  f: () => fo([10, 8], 28, { yaw: 0.1, p: 0.85 }),
});
st({
  ph: PH(2, FP),
  who: 1,
  h: 'The Impaler drags the Gunner',
  fn: () => {
    act('gimp', 'E');
    gt('gimp', 0);
    mv('gimp', [[18.79, 8.94], [18.97, 6.03]], { max: 8, a: 'Surge' });
    shot('gimp', 'gun', 'Fleshskewer');
    mv('gun', [[17.2, 1.45]], { max: 2, nochk: 1, a: 'Drag' });
    dmg('gun', 5);
    tok('gun', 'stun');
    ex('gimp');
  },
  b: () =>
    P(`The ${G24('gimp')} wants the wounded Gunner. <b>Surge</b> (Sanguavitae, tank half → empty): +1" for this <b>Reposition</b>, 8" around the heavy rubble G. Then <b>Shoot</b> with the fleshskewer (Range 8", Piercing Crits 1, Stun, Drag), 4.8" away.`) +
    AD(
      [
        ['Impaler · fleshskewer: 4 dice, hits on 3+, damage 4 (critical 5), Piercing Crits 1, Drag, Stun', 'c6 n4 f2 f1'],
        ['Gunner · saves on 3+: Piercing Crits 1 leaves him two dice', 'n3 f1', 1],
      ],
      'One critical success gets through. <b>Drag</b>: before damage, the Gunner is pulled up to 2" per unblocked success towards the Impaler: here 1.4" (2"), until ruin C and the rubble leave no room to go on. Then 5 damage: Gunner 1/14. <b>Stun</b>: a critical success was kept, so he has −1 APL until the end of his next activation (✷).',
    ),
  f: () => fo([18, 3.5], 16, { yaw: 0.3, p: 0.75 }),
});
st({
  ph: PH(2, FP),
  who: 0,
  h: 'The Sniper hits the Impaler',
  fn: () => {
    act('snp', 'E');
    shot('snp', 'gimp', 'Bolt sniper rifle (mortis)');
    dmg('gimp', 3);
    ex('snp');
  },
  b: () =>
    P(`The ${N('snp')} (<b>Engage</b>) does not move and shoots the Impaler, who stands in the open.`) +
    AD(
      [
        ['Sniper · bolt sniper rifle (mortis): 4 dice, hits on 2+, damage 3 (critical 3), Devastating 3, Piercing 1. Accurate 1 keeps one success without rolling. He has no critical, so Severe turns the 4 into one', 'a:Accurate n4>c:Severe f1 f1'],
        ['Impaler · saves on 5+, two dice: Piercing 1 takes one away (the Chaos Sigil was already used this Turning Point)', 'c6 n5', 1],
      ],
      'Devastating 3: the critical success inflicts 3 damage at once. Then the two saves block both hits. Impaler 7/10.',
    ),
  f: () => fo([11, 8], 30, { yaw: 0.1, p: 0.85 }),
});
st({
  ph: PH(2, FP),
  who: 1,
  h: 'Transfusion Ritual',
  fn: () => {
    act('gbt', 'C');
    mv('gbt', [[22.0, 8.9]], { max: 7 });
    gt('gbt', 1);
    gt('gimp', 1);
    ex('gbt');
  },
  b: () => P(`The ${G24('gbt')} (<b>Conceal</b>) makes a <b>Reposition</b> of 4.3" (5") with the Cadaver and uses <b>Transfusion Ritual</b> (1AP): his tank goes from full to half, the tank of the ${G24('gimp')} 2.9" away from empty to half.`),
  f: () => fo('gbt', 20, { yaw: 0.3, p: 0.8 }),
});
st({
  ph: PH(2, FP),
  who: 0,
  h: 'The Grenadier moves east',
  fn: () => {
    act('grn', 'C');
    mv('grn', [[12.6, 19.6]], { max: 6 });
    ex('grn');
  },
  b: () => P(`The ${N('grn')} (<b>Conceal</b>) makes a <b>Reposition</b> of 2.8" (3") to the north-east corner of stronghold B. With him, all Angels of Death are expended.`),
  f: () => fo('grn', 20, { yaw: 0.3, p: 0.8 }),
});
st({
  ph: PH(2, FP),
  who: 1,
  h: 'The Skullclaimer creeps closer',
  fn: () => {
    act('gskc', 'C');
    mv('gskc', [[17.0, 20.5], [15.9, 18.9]], { max: 7 });
    ex('gskc');
  },
  b: () => P(`The ${G24('gskc')} (<b>Conceal</b>) makes a <b>Reposition</b> to the light rubble J, only 2.1" from the Grenadier. A Charge needs an Engage order, and he wants both of his AP for the fight: he waits for the next Turning Point.`),
  f: () => fo('gskc', 20, { yaw: 0.3, p: 0.8 }),
});
st({
  ph: PH(2, FP),
  who: 0,
  h: 'The Gunner counteracts',
  fn: () => {
    ctr('gun');
    shot('gun', 'gimp', 'Bolt rifle');
  },
  b: () =>
    P(`The Goremongers still have a ready operative, the Angels of Death have none: one of them may <b>counteract</b>, a free 1AP action by an expended operative. The ${N('gun')} (1 wound left) shoots back at the Impaler.`) +
    AD(
      [
        ['Gunner · bolt rifle: 4 dice, injured: hits on 4+', 'n4 f3 f2 f1'],
        ['Impaler · saves on 5+', 'n5 f2 f1', 1],
      ],
      'The save blocks the only hit. No damage.',
    ) +
    R('No Sharpshooter:', 'this Chapter Tactic does not work in a counteraction.') +
    R('Stun:', 'the Gunner keeps his −1 APL, it lasts until the end of his next activation. A counteraction is not an activation.'),
  f: () => fo([18, 3.5], 16, { yaw: 0.3, p: 0.75 }),
});
st({
  ph: PH(2, FP),
  who: 1,
  h: 'Last activation: the Aspirant waits',
  fn: () => {
    act('gas2', 'C');
    ex('gas2');
  },
  b: () => P(`The second ${G24('gas2')} keeps <b>Conceal</b> and does nothing. Now every operative is expended, so nobody can counteract any more: the Firefight phase ends.`),
  f: () => fo('gas2', 22, { yaw: 0.3, p: 0.8 }),
});
st({
  ph: 'TP 2 · End',
  h: 'Score after TP 2',
  fn: () => {
    reveal(0);
    unloot();
    vp(0, 2);
  },
  b: () =>
    UL([
      'Loot: 1VP each (already counted).',
      'Kill Op: 1VP each for kill grade 1 (already counted).',
      '<b>Contain</b> (Angels of Death Tac Op, revealed with its first VP): no Goremonger wholly within 6" of their drop zone (1VP) and none wholly within their territory (1VP): <b>2VP</b>.',
      'The Goremongers have not revealed their Tac Op yet.',
    ]) + P('Angels of Death 4VP, Goremongers 2VP.'),
  f: { all: 1, d: 38 },
});
/* ---- TP 3 ---- */
chap('TP 3');
st({
  ph: PH(3, SP),
  h: 'Hunt for Blood',
  fn: () => {
    reveal(1);
    readyAll();
    S.ini = 1;
    cp(1, 1);
    cp(0, 2);
    gt('gbt', 2);
    cp(1, -2);
    ply(1, 'S', 'Hunt for Blood');
    ply(1, 'S', 'Gory Tenacity');
    ord('gskc', 'E');
    mv('gskc', [[14.2, 18.9]], { max: 3, charge: 1, a: 'Charge' });
    cp(0, -1);
    ply(0, 'S', 'Combat Doctrine: Tactical');
  },
  b: () =>
    P('Roll-off: Goremongers 4, Angels of Death 2. The Goremongers keep the initiative (+1CP, 2CP); the Angels of Death gain 2CP (6CP). The Cadaver fills the Bloodtaker\'s tank again.') +
    R('Champion:', 'the Goremongers reveal their Tac Op with its gambit and name the Skullclaimer as their champion for this Turning Point.') +
    R('Hunt for Blood (1CP):', 'one Goremonger with a Conceal order changes to Engage and makes a free Charge of no more than 3". The Skullclaimer charges the Grenadier: 1.7" (2"). He is not activated by this.') +
    R('Gory Tenacity (1CP)', 'again for this Turning Point; no CP left.') +
    P('The Angels of Death play <b>Combat Doctrine: Tactical</b> for 1CP (the Sergeant, who could make it free, is gone): Balanced for ranged weapons within 6".'),
  f: () => fo([13, 19], 22, { yaw: 2.8, p: 0.95 }),
});
st({
  ph: PH(3, FP),
  who: 1,
  h: 'Fury: two fights',
  fn: () => {
    act('gskc', 'E');
    gt('gskc', 0);
    ft('gskc', 'grn');
    dmg('grn', 11);
    dmg('gskc', 6);
    ft('gskc', 'grn');
    dmg('grn', 3);
    gt('gskc', 1);
    vp(1, 3);
    cp(1, 1);
    ex('gskc');
    note('op:gskc', '4/10, injured. Champion: 1 enemy incapacitated.');
  },
  b: () =>
    P(`The ${G24('gskc')} uses <b>Fury</b> (Sanguavitae, tank half → empty): two Fight actions in this activation, the second one free. Great chainaxe: 4 dice, 3+, damage 5/6, <b>Brutal</b> (the Grenadier can only block with critical successes).`) +
    AD(
      [
        ['Fight 1 · Skullclaimer · great chainaxe: 4 dice, hits on 3+, damage 5 (critical 6), Brutal: 1 critical and 1 normal success', 'c6 n4 f2 f1'],
        ['Grenadier · chainsword: 5 dice, hits on 3+, damage 4 (critical 5), Rending: 2 normal successes, which Brutal does not let him use to block', 'n5 n4 f2 f2 f1'],
      ],
    ) +
    FI(
      ['gskc', 10],
      ['grn', 14],
      [
        ['gskc', 'c', 6],
        ['grn', 'n', 2, 'Damage 4, halved by <b>Gory Tenacity</b> to 2 (first strike against him in this fight).'],
        ['gskc', 'n', 5],
        ['grn', 'n', 4, 'The Skullclaimer is now injured: Hit 1 worse.'],
      ],
    ) +
    AD([
      ['Fight 2 (free) · Skullclaimer, injured: hits on 4+ now: 1 critical success', 'c6 f3 f3 f2'],
      ['Grenadier, injured too: hits on 4+, 1 normal success, useless for blocking (Brutal)', 'n4 f2 f1 f1 f1'],
    ]) +
    FI(['gskc', 4], ['grn', 3], [['gskc', 'c', 6, 'The Grenadier falls before he can strike back.']]) +
    UL([
      '<b>Claim Skull</b>: he incapacitated an enemy with the great chainaxe: +1CP. Gore Tank empty → half (kill within control range).',
      `<b>Champion</b> (Goremonger Tac Op): his first kill as the champion. The Grenadier has 14 Wounds, 12 or more count double: 2VP, the most for one Turning Point. Kill Op: 2 Angels of Death incapacitated, kill grade 2: 1VP.`,
    ]),
  f: () => fo([13.4, 19.2], 20, { yaw: 2.8, p: 0.95 }),
});
st({
  ph: PH(3, FP),
  who: 0,
  h: 'The Sniper takes down the Herald',
  fn: () => {
    act('snp', 'E');
    shot('snp', 'gher', 'Bolt sniper rifle (mortis)', { dn: 3, d: [['Chaos Sigil', 'Piercing 1 lower']] });
    dmg('gher', 4);
    vp(0, 1);
    ex('snp');
  },
  b: () =>
    P(`The ${N('snp')} (<b>Engage</b>) stays where he is and shoots the Herald on the centre marker (4 wounds left). The Goremongers use the <b>Chaos Sigil</b> again: Piercing 1 is ignored.`) +
    AD(
      [
        ['Sniper · bolt sniper rifle (mortis): 4 dice, hits on 2+. Accurate 1 keeps one success without rolling', 'a:Accurate c6 n4 f1'],
        ['Blood Herald · saves on 5+, all three dice (Chaos Sigil)', 'n5 f2 f1', 1],
      ],
      'Devastating 3 inflicts 3 damage at once, the 5 blocks one normal hit. The critical (3) and one normal hit (3) remain: 9 damage against 4 wounds, and his Impending Apotheosis is used up. The Herald is <b>incapacitated</b>.',
    ) +
    P(KD('3 Goremongers', 2, 1)),
  f: () => fo([10, 9], 30, { yaw: 0.1, p: 0.85 }),
});
st({
  ph: PH(3, FP),
  who: 1,
  h: 'The Inciter finishes the Gunner',
  fn: () => {
    act('ginc', 'E');
    shot('ginc', 'gun', 'Dual autopistols (focused)');
    dmg('gun', 1);
    gt('ginc', 2);
    mv('ginc', [[22.6, 3.6]], { max: 3, a: 'Dash' });
    ex('ginc');
  },
  b: () =>
    P(`The ${G24('ginc')} (<b>Engage</b>) shoots the Gunner (1 wound), 1.9" away.`) +
    AD(
      [
        ['Inciter · focused autopistols: 4 dice, hits on 3+, Ceaseless, Devastating 1, Rending. Ceaseless re-rolls both 1s, one hits. Rending turns a normal success into a critical', 'c6 n4>c:Rending r1>n3 r1>f2'],
        ['Gunner: incapacitated before he can roll defence dice', ''],
      ],
      'Devastating 1: each critical success inflicts 1 damage at once. The Gunner is <b>incapacitated</b>.',
    ) +
    UL([
      'The Gunner was visible and within 2": her Gore Tank goes from half to full. (<b>Incite the Hunt</b> would only work from more than 2" away.)',
      'With her second AP she makes a <b>Dash</b> of 2.8" (3") back into ruin D.',
      KD('3 Angels of Death', 2, 0, 'Still the same grade, no VP.'),
    ]),
  f: () => fo([19.5, 2.5], 18, { yaw: 0.3, p: 0.75 }),
});
st({
  ph: PH(3, FP),
  who: 0,
  h: 'The Warrior loots and shoots',
  fn: () => {
    act('war', 'E');
    loot('m1', 0);
    shot('war', 'gskc', 'Heavy bolt pistol', { seen: 1 });
    ex('war');
  },
  b: () =>
    P(`The ${N('war')} gets an <b>Engage</b> order and <b>loots</b> the marker in stronghold B again: <b>1VP</b>. Then he shoots through the wall openings at the Skullclaimer outside.`) +
    AD(
      [
        ['Warrior · heavy bolt pistol: 4 dice, hits on 3+. Accurate 1 keeps one success without rolling, Balanced (Tactical doctrine, within 6") re-rolls one miss, still a miss. He has no critical, so Severe turns the 3 into one', 'a:Accurate n3>c:Severe r2>f1 f1'],
        ['Skullclaimer · saves on 5+: Piercing Crits 1 leaves him two dice, one normal save is kept for cover (the wall of stronghold B)', 'cv:Cover_save c6', 1],
      ],
      'Both hits are blocked. Skullclaimer still 4/10.',
    ),
  f: () => fo([12.5, 16.5], 18, { yaw: 2.6, p: 0.8 }),
});
st({
  ph: PH(3, FP),
  who: 1,
  h: 'The Impaler loots the centre',
  fn: () => {
    act('gimp', 'C');
    mv('gimp', [[16.47, 6.71]], { max: 7 });
    loot('m2', 1);
    ex('gimp');
  },
  b: () => P(`The ${G24('gimp')} (7/10) changes to <b>Conceal</b>, makes a <b>Reposition</b> of 2.6" (3") to the free centre marker and <b>loots</b> it: <b>1VP</b>.`),
  f: () => fo('gimp', 18, { yaw: 0.2, p: 0.75 }),
});
st({
  ph: PH(3, FP),
  who: 0,
  h: 'Heavy bolter at the Bloodtaker',
  fn: () => {
    act('hvy', 'E');
    shot('hvy', 'gbt', 'Heavy bolter (focused)');
    dmg('gbt', 4);
    ex('hvy');
  },
  b: () =>
    P(`The ${N('hvy')} (<b>Engage</b>) stays put and picks the Bloodtaker, who feeds the tanks of the others. South of stronghold A he stands in the open, so Conceal does not protect him.`) +
    AD(
      [
        ['Heavy Intercessor · heavy bolter: 5 dice, hits on 3+, damage 4 (critical 5), Piercing Crits 1. Accurate 1 keeps one success without rolling. He has no critical, so Severe turns the 5 into one', 'a:Accurate n5>c:Severe f2 f2 f1'],
        ['Bloodtaker · saves on 5+: Piercing Crits 1 leaves him two dice', 'c6 f3', 1],
      ],
      'The critical save blocks the critical hit, one normal hit gets through: Bloodtaker 6/10. With him, all Angels of Death are expended.',
    ),
  f: () => fo([13, 9], 32, { yaw: 0.1, p: 0.85 }),
});
st({
  ph: PH(3, FP),
  who: 1,
  h: 'The Bloodtaker takes shelter',
  fn: () => {
    act('gbt', 'C');
    mv('gbt', [[21.9, 7.4]], { max: 7 });
    ex('gbt');
  },
  b: () => P(`The ${G24('gbt')} (<b>Conceal</b>) makes a <b>Reposition</b> of 1.5" (2") behind the heavy rubble G. There he is in cover, and with <b>Conceal</b> that means he is not a valid target.`),
  f: () => fo('gbt', 20, { yaw: 0.3, p: 0.8 }),
});
st({
  ph: PH(3, FP),
  who: 0,
  h: 'The Sniper counteracts',
  fn: () => {
    ctr('snp');
    shot('snp', 'gimp', 'Bolt sniper rifle (mortis)');
    dmg('gimp', 3);
  },
  b: () =>
    P(`Only the Goremongers still have a ready operative, so one Angel of Death may <b>counteract</b>. The ${N('snp')} shoots the Impaler on the centre marker.`) +
    AD(
      [
        ['Sniper · bolt sniper rifle (mortis): 4 dice, hits on 2+. Sharpshooter does not work in a counteraction', 'c6 n4 f1 f1'],
        ['Impaler · saves on 5+, two dice: Piercing 1 takes one away', 'c6 n5', 1],
      ],
      'Devastating 3: 3 damage at once. Then the two saves block both hits. Impaler 4/10, now injured.',
    ),
  f: () => fo([10, 9], 30, { yaw: 0.1, p: 0.85 }),
});
st({
  ph: PH(3, FP),
  who: 1,
  h: 'Last activation: the Aspirant',
  fn: () => {
    act('gas2', 'C');
    ex('gas2');
  },
  b: () => P(`The ${G24('gas2')} keeps <b>Conceal</b> and guards the Goremongers' own marker in stronghold A from outside. All operatives are expended, nobody counteracts.`),
  f: () => fo('gas2', 22, { yaw: 0.3, p: 0.8 }),
});
st({
  ph: 'TP 3 · End',
  h: 'Score after TP 3',
  fn: () => {
    unloot();
    vp(0, 1);
  },
  b: () =>
    UL([
      'Loot: 1VP each, Champion 2VP and the kill grades are already counted.',
      '<b>Contain</b>: the Skullclaimer stands wholly within Angels of Death territory, but not within 6" of their drop zone: <b>1VP</b> instead of 2.',
    ]) + P('Angels of Death 7VP, Goremongers 6VP.'),
  f: { all: 1, d: 38 },
});
/* ---- TP 4 ---- */
chap('TP 4');
st({
  ph: PH(4, SP),
  h: 'The Angels of Death take the initiative',
  fn: () => {
    readyAll();
    S.ini = 0;
    cp(0, 1);
    cp(1, 2);
    gt('gbt', 2);
  },
  b: () =>
    P('Roll-off: Angels of Death 6, Goremongers 2. The Angels of Death go first for the first time.') +
    DI([
      ['Goremongers', 'f2'],
      ['Angels of Death', 'n6'],
    ]) +
    UL([
      'Ready: Angels of Death +1CP (6CP), Goremongers +2CP (3CP). The Cadaver fills the tank of the Bloodtaker to full.',
      'Gambit of the Goremongers: with <b>Champion</b> they name the Skullclaimer once more.',
      'Nobody plays a Strategy Ploy.',
    ]),
  f: { all: 1, d: 36 },
});
st({
  ph: PH(4, FP),
  who: 0,
  h: 'The Sniper clears the centre',
  fn: () => {
    act('snp', 'E');
    shot('snp', 'gimp', 'Bolt sniper rifle (mortis)', { dn: 3, d: [['Chaos Sigil', 'Piercing 1 lower']] });
    dmg('gimp', 4);
    ex('snp');
  },
  b: () =>
    P(`The ${N('snp')} (<b>Engage</b>) shoots the Impaler on the centre marker for the third time. The <b>Chaos Sigil</b> takes the Piercing away.`) +
    AD(
      [
        ['Sniper · bolt sniper rifle (mortis): Accurate 1 keeps one success without rolling', 'a:Accurate c6 n3 f1'],
        ['Impaler · saves on 5+, all three dice (Chaos Sigil)', 'n5 f4 f1', 1],
      ],
      'Devastating 3, then the critical (3) and one normal hit (3): 9 damage. Runes of Khorne stops it at 8, but he had only 4 wounds: <b>incapacitated</b>.',
    ) +
    P(KD('4 Goremongers', 2, 0, 'Grade 3 needs 5.')),
  f: () => fo([10, 9], 30, { yaw: 0.1, p: 0.85 }),
});
st({
  ph: PH(4, FP),
  who: 1,
  h: 'The champion hides',
  fn: () => {
    act('gskc', 'C');
    ex('gskc');
  },
  b: () => P(`The ${G24('gskc')} (4/10, injured: Move 5") has no way to an enemy: the walls of stronghold B are between him and the Warrior, and the door is on the other side. He changes to <b>Conceal</b>. Close to the wall he is in cover and no longer a valid target. Without another kill, Champion scores nothing in this Turning Point.`),
  f: () => fo('gskc', 20, { yaw: 2.8, p: 0.85 }),
});
st({
  ph: PH(4, FP),
  who: 0,
  h: 'The third Loot in stronghold B',
  fn: () => {
    act('war', 'C');
    loot('m1', 0);
    ex('war');
  },
  b: () => P(`The ${N('war')} changes to <b>Conceal</b> and <b>loots</b> the marker for the third time: <b>1VP</b>.`),
  f: () => fo('war', 18, { yaw: -0.3, p: 0.75 }),
});
st({
  ph: PH(4, FP),
  who: 1,
  h: 'The Inciter waits in ruin D',
  fn: () => {
    act('ginc', 'C');
    ex('ginc');
  },
  b: () => P(`The ${G24('ginc')} changes to <b>Conceal</b> and stays in ruin D. No enemy is in range of her autopistols.`),
  f: () => fo('ginc', 20, { yaw: 0.4, p: 0.8 }),
});
st({
  ph: PH(4, FP),
  who: 0,
  h: 'No target for the heavy bolter',
  fn: () => {
    act('hvy', 'E');
    ex('hvy');
  },
  b: () => P(`The ${N('hvy')} gets an <b>Engage</b> order, but every Goremonger is hidden. He waits for a counteraction. All Angels of Death are expended.`),
  f: () => fo([8, 9], 30, { yaw: 0.1, p: 0.85 }),
});
st({
  ph: PH(4, FP),
  who: 1,
  h: 'The Aspirant waits for the Bloodtaker',
  fn: () => {
    act('gas2', 'C');
    ex('gas2');
  },
  b: () =>
    P(`The ${G24('gas2')} keeps <b>Conceal</b> and does nothing. The Goremongers keep their most important activation for the very end.`) +
    P('The Angels of Death may <b>counteract</b> now, because the Bloodtaker is still ready. He is in cover behind the rubble, and nobody else is a valid target either: they pass.'),
  f: () => fo('gas2', 22, { yaw: 0.3, p: 0.8 }),
});
st({
  ph: PH(4, FP),
  who: 1,
  h: 'Last activation: one more Loot',
  fn: () => {
    act('gbt', 'C');
    mv('gbt', [[21.2, 9.1], [19.5, 9.0], [17.6, 7.5]], { max: 7 });
    loot('m2', 1);
    ex('gbt');
  },
  b: () => P(`The ${G24('gbt')} (<b>Conceal</b>) makes a <b>Reposition</b> around the rubble until the free centre marker is within his control range, and <b>loots</b> it: <b>1VP</b>. No Goremonger is ready after him, so the Angels of Death cannot counteract any more.`),
  f: () => fo('gbt', 18, { yaw: 0.2, p: 0.75 }),
});
chap('End of the battle');
st({
  ph: 'End of the battle',
  h: 'Primary Ops and result',
  fn: () => {
    unloot();
    vp(0, 1);
    vp(0, 2);
    vp(1, 2);
  },
  b: () =>
    UL([
      'Contain scores 1VP for TP 4 (the Skullclaimer is still in their territory). Kill Op at the end: both have kill grade 2 (4 and 3 kills), so nobody gets the extra 1VP.',
      'The secret <b>Primary Ops</b> are revealed: the Angels of Death chose their Tac Op (Contain scored 4VP): half of it, rounded up, is <b>+2VP</b>. The Goremongers chose the Crit Op (Loot scored 3VP): <b>+2VP</b>.',
    ]) +
    P('<b>Result: Angels of Death 11VP, Goremongers 9VP.</b> The Angels of Death win.') +
    R('What made the difference:', 'the Goremongers won fights where they reached them (Stalker, Skullclaimer), but lost four operatives to long shots on the way. Runes of Khorne kept many alive, yet the Angels of Death scored Contain every Turning Point.'),
  f: { all: 1, d: 38 },
});

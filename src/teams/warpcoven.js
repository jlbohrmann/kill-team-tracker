/* teams/warpcoven: Warpcoven: datacards, ploys, equipment; Boons of Tzeentch (selected in the setup), psychic actions that last, Temporal Flux marker, Sorcerous Automata, reserved dice, Psychic Cabal, two Tzaangors at once */
const WCSO = ['wcsd', 'wcst', 'wcsw'],
  WCRU = ['wcgu', 'wcri', 'wcrw'],
  WCTZ = ['wctc', 'wcth', 'wcti', 'wctw'];
/* [name, letters of the token, text] */
const WCBN = [
  ['Incorporeal Sight', 'IS', 'Its ranged weapons have Saturate. When it is shooting, enemy operatives cannot be obscured.'],
  ['Time-Walk', 'TW', '+1" to its Move stat.'],
  ['Immaterial Flight', 'IF', 'Once per Turning Point, during a Charge or Reposition in its activation it can FLY: instead of moving, set it up again wholly within its Move stat, measured horizontally.'],
  ['Twist of Fate', 'TF', 'Its PSYCHIC ranged weapons have Piercing Crits 1.'],
  ['Echoes from the Warp', 'EW', 'When it counteracts, its order can be changed first.'],
  ['Warp Swell', 'WS', '+1 to the Normal Dmg of its melee weapons.'],
  ['Mutant Appendage', 'MA', 'Pick Up Marker and mission actions are possible with an enemy operative within its control range. Once per activation, Pick Up Marker, Place Marker or a mission action costs 1 less AP.'],
  ['Astral Bombardment', 'AB', 'One of its PSYCHIC ranged weapons has Devastating 1; doombolt has 2" Devastating 2 instead. With firestorm or mindburn, select Seek Light or Devastating 1 for each Shoot action.'],
  ['Master of the Immaterium', 'MI', 'The distances of its PSYCHIC actions are 3" longer.'],
];
const WCPF = ['Force stave', 'M', 4, 3, 4, 6, 'PSYCHIC, Shock'],
  WCGEAR = [['Inferno bolt pistol', 'R', 4, 3, 3, 4, 'Range 8", Piercing 1'], ['Warpflame pistol', 'R', 4, 2, 3, 3, 'Range 6", Piercing 1, Torrent 1"'], WCPF, ['Prosperine khopesh', 'M', 5, 3, 4, 6, 'Lethal 5+']],
  WCFI = ['Fists', 'M', 3, 3, 3, 4, ''],
  WCIB = ['Inferno boltgun', 'R', 4, 3, 3, 4, 'Piercing 1'],
  WCSA = ['Sorcerous Automata', 'When it is activated and no friendly Sorcerer is within 9" of it: −1 APL until the end of that activation.'],
  WCIC = ['Icon Bearer', 'Its APL stat counts as 1 higher when control of a marker is determined.'],
  WCLO = [[['Inferno bolt pistol', 'Prosperine khopesh', 'Warpflame pistol']]];
const wcOp = (k, n, apl, mv, sv, w, x) => Object.assign({ k, n, apl, mv, sv, w, base: 32, ab: [] }, x);
addTeam('warpcoven', {
  data: {
    arch: ['Recon', 'Security'],
    size: 5,
    leadFree: 1,
    half: WCTZ,
    halfT: 'two Tzaangors count as one selection',
    sel: '5 selections with at least one Sorcerer. Each Tzaangor counts as half a selection. Only Warriors can be taken more than once. No more than one warpflame pistol. Each Sorcerer has a different Boon of Tzeentch.',
    legal: (roster, nm) => {
      const so = roster.filter(r => WCSO.includes(r.tpl)),
        no = so.filter(r => !opX(r, 'bn')),
        two = so.filter((r, i) => opX(r, 'bn') && so.findIndex(y => wcBn(y) === wcBn(r)) < i),
        wf = so.filter(r => loHas(r).includes('Warpflame pistol')).length;
      return [
        !so.length && !nm && ['At least one Sorcerer is necessary.', 1],
        no.length && ['No Boon of Tzeentch selected yet: ' + no.map(r => r.name).join(', '), 1],
        two.length && [`${wcBn(two[0])} is selected more than once.`, 0],
        wf > 1 && [`${wf} warpflame pistols, no more than 1 is allowed.`, 0],
      ].filter(Boolean);
    },
    ops: [
      wcOp('wcsd', 'Sorcerer of Destiny', 3, 6, 3, 15, {
        lo: WCLO,
        wp: [['Doombolt', 'R', 4, 3, 4, 2, 'PSYCHIC, Devastating 2, Lethal 5+'], ...WCGEAR],
        ab: [
          ['Protected By Fate (1AP)', 'PSYCHIC. One friendly operative visible to it: when it is shot at, you can re-roll any of its defence dice. Until the next activation of the Sorcerer, or until the action is performed again. Not within control range of an enemy operative.'],
          ['Ravage Destiny (1AP)', 'PSYCHIC. One enemy operative visible to and within 9" of it: when shooting, fighting or retaliating it has to re-roll attack dice with a 6, and its APL counts as 1 lower for the control of markers. Lasts as long as Protected By Fate. Not within control range of an enemy operative.'],
        ],
      }),
      wcOp('wcst', 'Sorcerer of Tempyrion', 3, 6, 3, 15, {
        lo: WCLO,
        wp: [['Fluxblast', 'R', 4, 3, 3, 4, 'PSYCHIC, Blast 2", Rending'], ...WCGEAR],
        ab: [
          ['Reconstitution Ritual (1AP)', 'PSYCHIC. One friendly operative visible to and within 6" of it regains 2D3 lost wounds. Once per Turning Point for the kill team, not within control range of an enemy operative.'],
          ['Temporal Flux (1AP)', 'PSYCHIC. Place your Temporal Flux marker within control range of one friendly operative visible to and within 6" of it. At the end of the next activation of that operative, if it is wholly within 6" of the marker, set it up again with the marker within its control range. Then the marker is removed. Only one marker at a time, not within control range of an enemy operative.'],
        ],
      }),
      wcOp('wcsw', 'Sorcerer of Warpfire', 3, 6, 3, 15, {
        lo: WCLO,
        wp: [['Firestorm', 'R', 5, 4, 2, 3, 'PSYCHIC, Saturate, Seek Light, Torrent 2"'], ['Mindburn', 'R', 5, 4, 1, 1, 'PSYCHIC, Lethal 5+, Saturate, Seek Light, Mindburn'], ...WCGEAR],
        ab: [
          ['Mindburn', 'If this weapon inflicts damage with a critical success, the operative gains your Mindburn token until the end of its next activation, or until the weapon is used again: the Hit stat of its weapons is 1 worse, not cumulative with being injured.'],
          ['Alight (1AP)', 'PSYCHIC. One enemy operative visible to it gains your Alight token: weapons of your operatives have Ceaseless against it. Until the next activation of the Sorcerer, or until the action is performed again. Not within control range of an enemy operative.'],
        ],
      }),
      wcOp('wcgu', 'Rubric Marine Gunner', 3, 5, 2, 14, {
        lo: [[['Soulreaper cannon', 'Warpflamer']]],
        wp: [['Soulreaper cannon (focused)', 'R', 5, 3, 4, 5, 'Piercing 1'], ['Soulreaper cannon (sweeping)', 'R', 4, 3, 4, 5, 'Piercing 1, Torrent 1"'], ['Warpflamer', 'R', 4, 2, 4, 4, 'Range 8", Saturate, Piercing 1, Torrent 2"'], WCFI],
        ab: [WCSA],
      }),
      wcOp('wcri', 'Rubric Marine Icon Bearer', 3, 5, 2, 14, { wp: [WCIB, WCFI], ab: [WCSA, WCIC] }),
      wcOp('wcrw', 'Rubric Marine Warrior', 3, 5, 2, 14, {
        multi: 1,
        wp: [WCIB, WCFI],
        ab: [WCSA, ['Slow and Purposeful', 'Its ranged weapons have Ceaseless if it has not performed Charge or Reposition in this activation, and when it counteracts. Moving after shooting stays possible.']],
      }),
      wcOp('wctc', 'Tzaangor Champion', 2, 6, 5, 10, {
        lo: [[['Greataxe', 'Greatblade']]],
        wp: [['Greataxe', 'M', 4, 3, 4, 5, 'Brutal, Lethal 5+'], ['Greatblade', 'M', 4, 3, 4, 5, 'Lethal 5+, Rending']],
        ab: [['Savage Brutality', 'After its first Fight action in an activation it can perform another one at once for free, also against a different enemy operative.']],
      }),
      wcOp('wcth', 'Tzaangor Horn Bearer', 2, 6, 5, 9, {
        wp: [['Dagger', 'M', 4, 4, 3, 5, '']],
        ab: [['Brayhorn (0AP)', '+1" to the Move stat of your Tzaangors until the next Ready step. Not within control range of an enemy operative.']],
      }),
      wcOp('wcti', 'Tzaangor Icon Bearer', 2, 6, 5, 9, {
        wp: [['Dagger', 'M', 4, 4, 3, 5, '']],
        ab: [['Herd Banner', 'Normal Dmg of 3 or more inflicts 1 less damage on your Tzaangors that are visible to and within 3" of it.'], WCIC],
      }),
      wcOp('wctw', 'Tzaangor Warrior', 2, 6, 5, 9, {
        multi: 1,
        lo: [[['Tzaangor blades', 'Tzaangor blade & shield', 'Autopistol + Chainsword']]],
        wp: [['Autopistol', 'R', 4, 4, 2, 3, 'Range 8"'], ['Chainsword', 'M', 4, 4, 4, 5, ''], ['Tzaangor blade & shield', 'M', 4, 4, 3, 4, 'Shield*'], ['Tzaangor blades', 'M', 4, 4, 4, 5, 'Balanced']],
        ab: [
          ['Relic Hunters', 'Once per battle, one of your Tzaangor Warriors in the territory of your opponent can perform Pick Up Marker, Place Marker or a mission action for 1 less AP.'],
          ['Shield', 'With blade and shield it has a 4+ Save stat, and each of its blocks can cancel two successes.'],
        ],
      }),
    ],
    fac: [
      ['Boons of Tzeentch', 'Each Sorcerer has one Boon for the battle, each Boon can only be selected once: ' + WCBN.map(b => b[0] + ': ' + b[2]).join(' ')],
      ['Astartes', 'During its activation each Sorcerer and Rubric Marine can perform two Shoot actions or two Fight actions. Shooting twice with a soulreaper cannon or warpflamer costs 1 additional AP. A PSYCHIC ranged weapon can only be selected once per activation. They can counteract regardless of their order. A counteracting Sorcerer can perform a second, different 1AP action for free, but not both Shoot and Fight.'],
    ],
    ast: {
      op: WCSO.concat(WCRU),
      more: '^(soulreaper cannon|warpflamer)',
      once: 'psychic',
      say: 'Each PSYCHIC ranged weapon only once; soulreaper cannon or warpflamer twice costs 1 additional AP.',
      ca: (s, o) => WCSO.includes(o.tpl),
    },
    ploys: [
      ['Aetherial Warding', 'S', 'Shot at: Piercing 1 of the enemy weapon counts as Piercing Crits 1.'],
      ['Fate Itself Is My Weapon', 'S', 'Reserve two D6. In this Turning Point one of them can replace an attack dice of any attack, before re-rolls. If they add up to less than 9, the other one is lost afterwards.'],
      ['Brotherhood of Sorcerers', 'S', 'PSYCHIC weapons of Sorcerers: Balanced, or Ceaseless with another Sorcerer within 9".'],
      ['Savage Herd', 'S', 'Melee weapons of Tzaangors: Accurate 1, and Severe when assisted or fighting near a Sorcerer.'],
      ['All Is Dust', 'F', 'One attack dice inflicts 1 damage on a Rubric Marine instead of its Normal Dmg.'],
      ['Capricious Plan', 'F', 'End of the activation of a Sorcerer: free Dash, or change its order.'],
      ['Psychic Cabal', 'F', 'A Sorcerer borrows a PSYCHIC action or ranged weapon from another Sorcerer within 9".'],
      ['Mutant Herd', 'F', 'Two Tzaangors within 2" of each other are activated at the same time.'],
    ],
    eq: [
      ['Ensorcelled Rounds', 'Inferno boltguns, inferno bolt pistols and autopistols have Devastating 1.'],
      ['Daemonmaw Weapons', 'Melee weapons of Rubric Marines: +1 Atk, and Accurate 1 when retaliating.'],
      ['Arcane Robes', 'Once per Turning Point, an attack dice inflicts Normal Dmg instead of Critical Dmg on a Sorcerer.', { tp: 1 }],
      ['Sorcerous Scrolls', 'Once per battle, when a Sorcerer is activated or counteracts, it gets another Boon of Tzeentch for the rest of the battle.'],
    ],
  },
  tokens: [
    ...WCBN.map((b, i) => ({ k: 'wcb' + i, n: b[0], t: b[2], sym: b[1], col: '#7fd8ff', on: 'own', op: WCSO, c: 'R', kw: 'kw|wcb' + i, get: (s, o) => (wcBn(o) === b[0] ? 1 : 0) })),
    { k: 'wcpf', n: 'Protected By Fate', t: 'When it is shot at, any of its defence dice can be re-rolled.', sym: 'shield', col: '#7fd8ff', on: 'own', c: 'A', get: (s, o) => (wcE(s, 'pf') === o.id ? 1 : 0) },
    { k: 'wcfl', n: 'Temporal Flux', t: 'At the end of its next activation it can be set up again at the Temporal Flux marker.', sym: 'eye', col: '#c9b6ff', on: 'own', c: 'A', get: (s, o) => (wcFlux(s) && wcFlux(s).id === o.id ? 1 : 0) },
    { k: 'wcrd', n: 'Ravage Destiny', t: 'It has to re-roll attack dice with a 6. Its APL counts as 1 lower for the control of markers.', sym: 'skull', col: '#ff7d72', on: 'foe', bad: 1, c: 'A', get: (s, o) => (wcOn('rd', o) ? 1 : 0) },
    { k: 'wcal', n: 'Alight', t: 'Weapons of the Warpcoven have Ceaseless against it.', sym: 'flame', col: '#ff9a4d', on: 'foe', bad: 1, c: 'A', get: (s, o) => (wcOn('al', o) ? 1 : 0) },
    { k: 'wcmb', n: 'Mindburn', t: 'The Hit stat of its weapons is 1 worse, not cumulative with being injured. Until the end of its next activation.', sym: 'eye', col: '#ff7d72', on: 'foe', bad: 1, c: 'W' },
    { k: 'wcbr', n: 'Brayhorn', t: '+1" Move until the next Ready step.', sym: 'voice', col: '#ffd34d', on: 'own', op: WCTZ, c: 'A', get: (s, o) => (wcHorn(s) ? 1 : 0) },
    { k: 'wcrh', n: 'Relic Hunters', t: 'Used up for this battle.', sym: 'RH', col: '#ffb36b', on: 'own', used: 1, c: 'A', get: (s, o) => (opTpl(s, 'wctw') === o && onceTP(s, 'wcrh') ? 1 : 0) },
    { k: 'wcsc', n: 'Sorcerous Scrolls', t: 'Used up for this battle.', sym: 'file', col: '#c9b6ff', on: 'own', used: 1, c: 'E', get: (s, o) => (teamTok(s, o) && onceTP(s, 'wcsc') ? 1 : 0) },
    ...[0, 1].map(i => ({
      k: 'wcf' + i,
      n: `Reserved dice ${i + 1}`,
      t: 'Fate Itself Is My Weapon: it can replace one attack dice of an attack in this Turning Point.',
      sym: 'crate',
      col: '#7fd8ff',
      on: 'own',
      lv: ['none', 'result 1', 'result 2', 'result 3', 'result 4', 'result 5', 'result 6'],
      c: 'S',
      get: (s, o) => (teamTok(s, o) && wcFate(s)[i]) || 0,
    })),
    eqTok('wcar', 'Arcane Robes', 'AR', '#b8e0ff'),
  ],
  markers: [
    { k: 'wctm', n: 'Temporal Flux marker', sh: 'Flux', t: 'The operative that it was placed for can return to it at the end of its next activation, if it is wholly within 6" of it.', sym: 'eye', col: '#c9b6ff', r: 6, ask: 1, h: 'within control range of the selected operative', on: s => !!wcFlux(s), info: 'ta|warpcoven|wcst|1' },
  ],
  PLOYX: {
    'Aetherial Warding': {
      k: 'Piercing 1 counts as Piercing Crits 1.',
      e: ['Until the end of the TP, when an operative is shooting one of your operatives, a weapon with Piercing 1 has Piercing Crits 1 instead. Piercing 2 is not changed.'],
      m: 's',
      r: 'd',
      dn: 'Piercing 1 counts as Piercing Crits 1.',
    },
    'Fate Itself Is My Weapon': {
      k: 'Two reserved D6 that can replace attack dice.',
      e: [
        'Roll two D6 and put them aside.',
        'Until the end of the TP, whenever an operative is shooting, fighting or retaliating, after the attack dice were rolled and before re-rolls: one reserved dice can replace one of these dice, yours or those of your opponent. It cannot be re-rolled, and a fail stays a fail. No more than one for each sequence.',
        'If the two dice add up to less than 9, the other one is discarded after the first was used.',
      ],
      m: 'sf',
      r: 'ad',
      dn: 'The tracker asks after the attack dice were rolled.',
    },
    'Brotherhood of Sorcerers': {
      k: 'PSYCHIC weapons have Balanced or Ceaseless.',
      e: ['Until the end of the TP, PSYCHIC weapons of your Sorcerers have Balanced.', 'If another friendly Sorcerer is within 9" of that Sorcerer: Ceaseless instead.'],
      m: 'sf',
      r: 'ad',
      dn: 'Balanced, or Ceaseless instead.',
    },
    'Savage Herd': {
      k: 'Melee weapons of Tzaangors have Accurate 1, sometimes also Severe.',
      e: ['Until the end of the TP, melee weapons of your Tzaangors have Accurate 1.', 'They also have Severe when the Tzaangor is assisted by a friendly operative, or is fighting (not retaliating) while visible to and within 6" of a friendly Sorcerer.'],
      m: 'f',
      r: 'ad',
      dn: 'Accurate 1, and Severe under its conditions.',
    },
    'All Is Dust': { k: 'One attack dice inflicts only 1 damage.', w: 'When an attack dice inflicts Normal Dmg on one of your Rubric Marines.', e: ['That attack dice inflicts 1 damage instead.'], m: 'sf', r: 'ad', dn: 'One Normal Dmg attack dice inflicts 1 damage.' },
    'Capricious Plan': { k: 'A free Dash action, or change the order.', w: 'At the end of the activation of one of your Sorcerers.', e: ['It performs a free Dash action, even if it has performed an action that prevents this. Or change its order instead.', 'Its activation is over afterwards.'] },
    'Psychic Cabal': {
      k: 'Borrow a PSYCHIC action or ranged weapon from another Sorcerer.',
      w: 'When one of your Sorcerers is activated, before its first action.',
      e: ['Select another friendly Sorcerer visible to and within 9" of it, then one of its PSYCHIC unique actions or PSYCHIC ranged weapons. The active Sorcerer has it until the end of its activation.', 'Not a ranged weapon that the other Sorcerer has used in this TP, and the other one cannot use the selected weapon in this TP. Boons of the other Sorcerer are not borrowed.'],
    },
    'Mutant Herd': { k: 'Two Tzaangors are activated at the same time.', w: 'When one of your Tzaangors is activated, before its first action.', e: ['Select another ready friendly Tzaangor visible to and within 2" of it. Both are activated. Complete their activations action by action in any order.'] },
  },
  MOM: {
    'All Is Dust': { at: 'res strike', if: () => (WCRU.includes((dOp(atkVictimSide()) || {}).tpl) && atkNum('normal') ? '' : 'Only for Normal Dmg on a Rubric Marine') },
    'Capricious Plan': { at: 'act', if: (a, o) => (a.ca || a.int || !WCSO.includes(o.tpl) ? 'Only in the activation of a Sorcerer' : a.fin ? 'Its activation is already over' : '') },
    'Psychic Cabal': { at: 'start', if: (a, o) => (a.ca || a.int || !WCSO.includes(o.tpl) ? 'Only when a Sorcerer is activated' : wcCabal(a, o).length ? '' : 'No other Sorcerer with something to share') },
    'Mutant Herd': { at: 'start', if: (a, o) => (a.ca || a.int || !WCTZ.includes(o.tpl) ? 'Only when a Tzaangor is activated' : a.pair ? 'Already two at once' : wcMates(a.s, o).length ? '' : 'No other ready Tzaangor') },
  },
  FEX: {
    'Ensorcelled Rounds': ['Inferno boltguns, inferno bolt pistols and autopistols of your operatives have Devastating 1.'],
    'Daemonmaw Weapons': ['Melee weapons of your Rubric Marines have 1 more Atk.', 'When a Rubric Marine is retaliating, its melee weapons also have Accurate 1.'],
    'Arcane Robes': ['Once per TP, when an attack dice would inflict Critical Dmg on one of your Sorcerers:', 'it inflicts Normal Dmg instead.'],
    'Sorcerous Scrolls': ['Once per battle, when one of your Sorcerers is activated or counteracts:', 'select a different Boon of Tzeentch for it, until the end of the battle. It loses its old one. No other friendly operative can have the same Boon.', 'With Echoes from the Warp in a counteraction, the order can be changed at once.'],
  },
  UACT: {
    wcsd: [['wcpf', 'Protected By Fate'], ['wcrd', 'Ravage Destiny']],
    wcst: [['wcrr', 'Reconstitution Ritual'], ['wctf', 'Temporal Flux']],
    wcsw: [['wcal', 'Alight']],
    wcth: [['wcbr', 'Brayhorn']],
  },
  UTX: {
    wcpf: 'PSYCHIC. One friendly operative visible to it (itself too): when it is shot at, you can re-roll any of its defence dice. Until the next activation of this operative, until it is incapacitated or until this action is performed again.',
    wcrd: 'PSYCHIC. One enemy operative visible to and within 9" of it (12" with Master of the Immaterium): it has to re-roll attack dice with a 6, and its APL counts as 1 lower for the control of markers. Until the next activation of this operative, until it is incapacitated or until this action is performed again.',
    wcrr: 'PSYCHIC. One friendly operative visible to and within 6" of it (9" with Master of the Immaterium) regains 2D3 lost wounds. Once per Turning Point for the kill team.',
    wctf: 'PSYCHIC. One friendly operative visible to and within 6" of it (9" with Master of the Immaterium): place your Temporal Flux marker within its control range. At the end of its next activation, if it is wholly within 6" of the marker, set it up again with the marker within its control range.',
    wcal: 'PSYCHIC. One enemy operative visible to it gains your Alight token: weapons of your operatives have Ceaseless against it. Until the next activation of this operative, until it is incapacitated or until this action is performed again.',
    wcbr: '+1" to the Move stat of your Tzaangors until the next Ready step.',
  },
  UAX: {
    wcpf: { to: a => ownOps(a.s), do: (a, o, x) => wcCast(a, o, 'pf', x, 'any of its defence dice can be re-rolled') },
    wcrd: { to: a => foeOps(a.s, a.ctrl), do: (a, o, x) => wcCast(a, o, 'rd', x, 'it has to re-roll attack dice with a 6') },
    wcal: { to: a => foeOps(a.s, a.ctrl), do: (a, o, x) => wcCast(a, o, 'al', x, 'Alight token') },
    wcrr: {
      why: a => ((g().wcR || [])[a.s] === g().tp ? 'once per Turning Point' : ownOps(a.s).some(x => x.w < x.mw) ? '' : 'nobody is wounded'),
      to: a => ownOps(a.s).filter(x => x.w < x.mw),
      do: (a, o, x) => {
        (g().wcR = g().wcR || [0, 0])[a.s] = g().tp;
        d3Add(a, { k: 'wcrr', n: 2, id: x.id, lab: `Reconstitution Ritual: ${x.name} regains 2D3 lost wounds` });
        return '';
      },
    },
    wctf: {
      why: a => (wcFlux(a.s) ? 'your marker is in the killzone' : ''),
      to: a => ownOps(a.s),
      /* sk = the activation going on now is not its next one */
      do: (a, o, x) => (((g().wcF = g().wcF || [0, 0])[a.s] = { id: x.id, sk: x.id === o.id ? 1 : 0 }), `Temporal Flux marker placed for ${x.name}`),
    },
    wcbr: { why: a => (wcHorn(a.s) ? 'already in use' : ''), do: a => (((g().wcH = g().wcH || [0, 0])[a.s] = g().tp), '+1" Move for the Tzaangors until the next Ready step') },
  },
  OPSQ: {
    'Mutant Herd': {
      t: 'Which other ready Tzaangor is activated at the same time? It has to be visible to and within 2" of the active one.',
      max: 1,
      if: (s, o) => !!g().act && wcMates(s, actOp()).includes(o),
      do: (s, o) => {
        const G = g(),
          a = G.act;
        startAct(s, o.id, false, true);
        const b = G.act;
        G.act = a;
        a.pair = b;
        return 'activated at the same time';
      },
    },
  },
  rules: [
    { n: 'Incorporeal Sight', m: 's', r: 'a', if: c => wcBn(c.o) === 'Incorporeal Sight', fx: { wr: { sat: 1 }, noobs: 1 } },
    { n: 'Twist of Fate', m: 's', r: 'a', if: c => wcBn(c.o) === 'Twist of Fate' && wcPsy(c), fx: { wr: { prcc: 1 } } },
    { n: 'Warp Swell', m: 'f', r: 'ad', if: c => wcBn(c.o) === 'Warp Swell', fx: { dmg: [1, 0] } },
    { n: 'Astral Bombardment', m: 's', r: 'a', wp: '^Fluxblast$', if: c => wcBn(c.o) === 'Astral Bombardment' && c.o.tpl === 'wcst', fx: { wr: { dev: 1 } } },
    { n: 'Astral Bombardment', m: 's', r: 'a', wp: '^Doombolt$', if: c => wcBn(c.o) === 'Astral Bombardment' && c.o.tpl === 'wcsd', t: 'The weapon has 2" Devastating 2 instead of Devastating 2', fx: {} },
    { n: 'Astral Bombardment', m: 's', r: 'a', op: ['wcsw'], if: c => wcBn(c.o) === 'Astral Bombardment' && opX(c.o, 'bn').endsWith(': ' + c.w.n), vars: [['dev', 'Devastating 1 instead of Seek Light', { wr: { dev: 1 }, nosl: 1 }]] },
    { n: 'Slow and Purposeful', m: 's', r: 'a', op: ['wcrw'], if: c => !c.a || c.a.ca || !(didAct(c.a, 'chg') || didAct(c.a, 'rep')), fx: { wr: { cea: 1 } } },
    { n: 'Shield', m: 's', r: 'd', op: ['wctw'], if: c => loHas(c.o).includes('Tzaangor blade & shield'), fx: { sv: 1 } },
    { n: 'Shield', m: 'f', r: 'ad', op: ['wctw'], wp: '^Tzaangor blade & shield', fx: { bl2: 1 } },
    { n: 'Herd Banner', m: 'sf', r: 'ad', op: WCTZ, if: c => (c.shoot ? !!c.side : true) && !!opTpl(c.s, 'wcti'), ask: 'it is visible to and within 3" of the Icon Bearer', self: ['wcti'], fx: { less: [3, 1, 0] } },
    { n: 'Protected By Fate', m: 's', r: 'd', if: c => !!c.o && wcE(c.s, 'pf') === c.o.id, fx: { rr: ['wcpf', 'any'] } },
    { n: 'Ravage Destiny', m: 's', r: 'd', if: c => !!c.x && wcE(c.s, 'rd') === c.x.id, fx: { f6: 1 } },
    { n: 'Ravage Destiny', m: 'f', r: 'ad', if: c => !!c.x && wcE(c.s, 'rd') === c.x.id, fx: { f6: 1 } },
    { n: 'Alight', m: 's', r: 'a', if: c => !!c.x && wcE(c.s, 'al') === c.x.id, fx: { wr: { cea: 1 } } },
    { n: 'Alight', m: 'f', r: 'ad', if: c => !!c.x && wcE(c.s, 'al') === c.x.id, fx: { wr: { cea: 1 } } },
    { n: 'Mindburn', m: 's', r: 'd', if: c => wcBurnt(c), t: 'The Hit stat of the enemy operative is 1 worse', fx: { fhit: 1 } },
    { n: 'Mindburn', m: 'f', r: 'ad', if: c => wcBurnt(c), t: 'The Hit stat of the enemy operative is 1 worse', fx: { fhit: 1 } },
    { n: 'Aetherial Warding', m: 's', r: 'd', ploy: 1, fx: { shl: 1 } },
    { n: 'Brotherhood of Sorcerers', m: 's', r: 'a', op: WCSO, ploy: 1, if: c => wcPsy(c) && !dOpt(c.side).wcbh, fx: { wr: { bal: 1 } }, x: 'Balanced' },
    { n: 'Brotherhood of Sorcerers', m: 'f', r: 'ad', op: WCSO, ploy: 1, if: c => wcPsy(c) && !dOpt(c.side).wcbh, fx: { wr: { bal: 1 } }, x: 'Balanced' },
    { n: 'Brotherhood of Sorcerers', key: 'wcbh', m: 's', r: 'a', op: WCSO, ploy: 1, if: c => wcPsy(c) && wcSor(c.s).length > 1, ask: 'another friendly Sorcerer is within 9" of it (Ceaseless)', fx: { wr: { cea: 1 } }, x: 'Ceaseless' },
    { n: 'Brotherhood of Sorcerers', key: 'wcbh', m: 'f', r: 'ad', op: WCSO, ploy: 1, if: c => wcPsy(c) && wcSor(c.s).length > 1, ask: 'another friendly Sorcerer is within 9" of it (Ceaseless)', fx: { wr: { cea: 1 } }, x: 'Ceaseless' },
    { n: 'Savage Herd', m: 'f', r: 'ad', op: WCTZ, ploy: 1, fx: { wr: { acc: 1 } }, x: 'Accurate 1' },
    { n: 'Savage Herd', m: 'f', r: 'ad', op: WCTZ, ploy: 1, if: c => wcAss(c), fx: { wr: { sev: 1 } }, x: 'with Severe' },
    { n: 'Savage Herd', m: 'f', r: 'a', op: WCTZ, ploy: 1, if: c => !wcAss(c) && wcSor(c.s).length > 0, ask: 'it is visible to and within 6" of a friendly Sorcerer', fx: { wr: { sev: 1 } }, x: 'with Severe' },
    { n: 'Ensorcelled Rounds', m: 's', r: 'a', eq: 1, wp: '^(inferno bolt(gun| pistol)|autopistol)$', fx: { wr: { dev: 1 } } },
    { n: 'Daemonmaw Weapons', m: 'f', r: 'ad', op: WCRU, eq: 1, fx: { atk: 1 } },
    { n: 'Daemonmaw Weapons', m: 'f', r: 'd', op: WCRU, eq: 1, fx: { wr: { acc: 1 } } },
  ],
  FREEFX: {
    'Savage Herd': { 'Accurate 1': [['f', 'ad', { wr: { acc: 1 } }]], 'with Severe': [['f', 'ad', { wr: { acc: 1, sev: 1 } }]] },
    'All Is Dust': [['s', 'd', { dust: 1 }], ['f', 'ad', { dust: 1 }]],
    'Arcane Robes': [['s', 'd', { robe: 1 }], ['f', 'ad', { robe: 1 }]],
    'warpcoven:Shield': [['s', 'd', { sv: 1 }], ['f', 'ad', { bl2: 1 }]],
  },
  btns: [
    { k: 'wcau', n: 'Sorcerous Automata', op: WCRU, tog: 1, if: (a, o, s) => !a.ca && !a.int && wcSor(s).length > 0, lab: 'No friendly Sorcerer within 9" when it was activated: −1 APL' },
    {
      k: 'wcsc',
      n: 'Sorcerous Scrolls',
      op: WCSO,
      per: 'battle',
      t: 'Once per battle: select another Boon of Tzeentch for the rest of the battle.',
      if: (a, o, s) => eqHas(s, 'Sorcerous Scrolls') && !a.int && !a.acts.length,
      pick: (a, o, s) => wcList(o.tpl).filter(b => wcBn({ x: { bn: b } }) !== wcBn(o) && !wcSor(s).some(x => x !== o && wcBn(x) === wcBn({ x: { bn: b } }))).map(b => [b, b]),
      do: (a, o, v) => {
        o.x = Object.assign({}, o.x, { bn: v });
        a.misCr = wcBn(o) === 'Mutant Appendage' ? 2 : 0;
        return v;
      },
    },
    { k: 'wcif', n: 'Immaterial Flight', op: WCSO, per: 'tp', if: (a, o) => !a.ca && wcBn(o) === 'Immaterial Flight' && ['chg', 'rep'].some(k => sameAct((a.acts[a.acts.length - 1] || [''])[0], k)), lab: 'It flies in this move', do: (a, o) => `set up again wholly within ${moveNow(a.s, o, (tplOf(a.s, o) || {}).mv || 6)}" horizontally` },
    { k: 'wcma', n: 'Mutant Appendage', op: WCSO, per: 'act', if: (a, o) => !a.ca && !a.int && wcBn(o) === 'Mutant Appendage', lab: 'Pick Up Marker, Place Marker or a mission action for 1 less AP', do: a => wcLess(a, 'Mutant Appendage') },
    { k: 'wcrh', n: 'Relic Hunters', op: ['wctw'], per: 'battle', if: a => !a.ca && !a.int && !a.lm, lab: 'In enemy territory: Pick Up Marker, Place Marker or a mission action for 1 less AP', do: a => wcLess(a, 'Relic Hunters') },
  ],
  hints: [
    { n: 'Icon Bearer', op: ['wcri', 'wcti'], t: 'its APL counts as 1 higher for the control of a marker.' },
    { n: 'Ravage Destiny', op: ['wcsd'], if: (a, o) => !!wcE(a.s, 'rd'), t: 'the APL of the selected enemy operative counts as 1 lower for the control of a marker.' },
    { n: 'Master of the Immaterium', if: (a, o) => wcBn(o) === 'Master of the Immaterium', t: 'the distances of its PSYCHIC actions are 3" longer.' },
    { n: 'Sorcerous Automata', op: WCRU, if: a => !a.ca && !a.int && !wcSor(a.s).length, t: 'no friendly Sorcerer is left, −1 APL.' },
    { n: 'Savage Brutality', op: ['wctc'], if: (a, o) => wcSav(a, o), t: 'it can fight again now for free.' },
    { n: 'Capricious Plan', if: a => a.fin, t: 'the activation is over, no more actions.' },
  ],
  hooks: {
    sel: i => (isT(i, 'warpcoven') ? xSel(i, 'bn', 'Boons of Tzeentch', r => wcList(r.tpl), WCSO, 'tf|warpcoven|0') : ''),
    cost: (a, k) => (k === 'wcbr' ? [0] : null),
    apl: (a, o) => (a && isWc(a.s) && a.id == o.id && !a.ca && WCRU.includes(o.tpl) && (a.wcau || !wcSor(a.s).length) ? [['A', 'Sorcerous Automata', -1, 'until the end of this activation']] : []),
    mvUp: (s, o) => (isWc(s) && ((WCTZ.includes(o.tpl) && wcHorn(s)) || wcBn(o) === 'Time-Walk') ? 1 : 0),
    caOrd: (a, o) => (wcBn(o) === 'Echoes from the Warp' ? 'Echoes from the Warp' : ''),
    twice: (a, o, k) => k === 'fgt' && wcSav(a, o),
    less: (a, o, k) => (k === 'fgt' && wcSav(a, o) ? [0] : null),
    actWhy: a => (a.fin && isWc(a.s) ? 'its activation is over' : ''),
    wps: (s, o) => {
      const a = g() && g().act,
        w = a && a.s === s && a.id == o.id && a.wcC && a.wcC.w;
      return w ? [w] : [];
    },
    uas: (s, o) => {
      const a = g() && g().act,
        u = a && a.s === s && a.id == o.id && a.wcC && a.wcC.u;
      return u ? [u] : [];
    },
    /* the weapon that was lent with Psychic Cabal */
    wpWhy: (a, o, x) => {
      const n = (g().wcN || [])[a.s];
      return n && n.tp === g().tp && n.id === o.id && n.w === x[0] ? 'used by another Sorcerer in this Turning Point' : '';
    },
    start: (a, o) => {
      if (!isWc(a.s) || !isTeamOp(o)) return;
      if (wcBn(o) === 'Mutant Appendage') a.misCr = 2;
      /* the psychic actions of this operative end */
      const E = (g().wcE || [])[a.s];
      if (a.ca || a.int || !E) return;
      a.wcE0 = JSON.parse(JSON.stringify(E));
      Object.keys(E).forEach(k => E[k].by === o.id && delete E[k]);
    },
    unact: a => a.wcE0 && (g().wcE[a.s] = a.wcE0),
    acted: o => o.tok && delete o.tok.wcmb,
    endtp: () => (g().wcD = null),
    d3: (a, o, q, r) => {
      if (q.k !== 'wcrr') return false;
      const x = opAt(a.s, q.id),
        n = heal(x, r);
      log(`Reconstitution Ritual: ${x.name} regains ${n} wounds`);
      a.uaM = `Reconstitution Ritual: ${x.name} regains ${n} wounds`;
      return true;
    },
    ending: (a, o) => {
      const f = isWc(a.s) && !a.ca && wcFlux(a.s);
      if (!f || f.id !== o.id) return false;
      if (f.sk) {
        f.sk = 0;
        return false;
      }
      abPend('tm', a.s, 'Temporal Flux', '', { tq: 'wctf', op: o.id });
      return true;
    },
    aim: (a, t) => {
      const o = dOp(0),
        n = D().aw.n;
      if (!isWc(D().as) || t.k !== 'sht' || t.more) return;
      if (n === 'Doombolt' && wcBn(o) === 'Astral Bombardment' && o.tpl === 'wcsd') t.ghe = 2;
      if (n === 'Mindburn') g().ops.flat().forEach(x => x.tok && delete x.tok.wcmb);
    },
    shot: (att, o, as, ds, A, X) => {
      if (isWc(as) && D().aw.n === 'Mindburn' && X.hitC > 0 && !o.inc && ds !== as) tokUse(o, 'wcmb');
    },
    fired: (a, d, t) => {
      const o = a && isWc(a.s) && t.k === 'sht' && (g().ops[a.s] || []).find(x => x.id == a.id),
        w = o && (a.acts[t.i] || [])[6];
      if (w && WCSO.includes(o.tpl)) o.wcU = { tp: g().tp, l: ((o.wcU || {}).tp === g().tp ? o.wcU.l : []).concat(w) };
    },
    ploy: (s, n, back, a) => wcPloy(s, n, back, a),
    gambit: s => wcFateHtml(s),
    active: (a, o) => wcPair(a),
    react: t => wcReact(t),
    pend: (p, i) => wcPend(p, i),
    pendDo: (p, t) => wcPendDo(p, t),
    click: (k, t) => wcClick(k, t),
  },
});
/* ================= CODE ================= */
/* o.x.bn = Boon of Tzeentch ("Astral Bombardment: Firestorm" names the weapon);   G.wcE[s] = { pf, rd, al: { id target, by the Sorcerer } } psychic actions that last;
   G.wcF[s] = { id, sk } Temporal Flux marker;   G.wcH[s], G.wcR[s] = Turning Point of Brayhorn, Reconstitution Ritual;   G.wcD[s] = [d1, d2] reserved dice, 0 = gone;
   G.wcN[s] = { tp, id, w } weapon lent with Psychic Cabal;   o.wcU = { tp, l } ranged weapons used in this Turning Point;   a.wcC = { u unique action | w weapon } borrowed;
   a.pair = activation of the second Tzaangor (Mutant Herd, core/engine: endAct);   a.wcau = no Sorcerer near;   a.fin = no more actions (Capricious Plan);   t.wcF[s] = number of the target for which a reserved dice was used */
const isWc = s => isT(s, 'warpcoven');
const wcBn = o => opX(o, 'bn').split(':')[0];
const wcList = tpl => WCBN.flatMap(b => (b[0] === 'Astral Bombardment' && tpl === 'wcsw' ? [b[0] + ': Firestorm', b[0] + ': Mindburn'] : [b[0]]));
const wcPsy = c => (c.w.x || []).includes('PSYCHIC');
const wcSor = s => (g() ? ownOps(s).filter(o => WCSO.includes(o.tpl)) : []);
const wcHorn = s => ((g() || {}).wcH || [])[s] === (g() || {}).tp && !!g();
/* id of the operative on which the psychic action k of player s lasts; '' = none */
const wcE = (s, k) => {
  const x = (((g() || {}).wcE || [])[s] || {})[k],
    by = x && opAt(s, x.by);
  return by && !by.inc ? x.id : '';
};
const wcOn = (k, o) => [0, 1].some(s => isWc(s) && wcE(s, k) === o.id);
const wcFlux = s => {
  const f = ((g() || {}).wcF || [])[s],
    o = f && opAt(s, f.id);
  return o && !o.inc ? f : null;
};
const wcCast = (a, o, k, x, t) => {
  const G = g();
  G.wcE = G.wcE || [{}, {}];
  G.wcE[a.s][k] = { id: x.id, by: o.id };
  return `${x.name}: ${t}`;
};
/* the enemy operative has the Mindburn token and is not injured already */
const wcBurnt = c => !!c.x && tokUsed(c.x, 'wcmb') && !((c.side ? c.d.cond.injA : c.d.cond.injD) && !noInj(1 - c.side));
const wcAss = c => +(c.side ? c.d.cond.assD : c.d.cond.assA) > 0;
/* Savage Brutality: right after the first Fight action of its activation */
const wcSav = (a, o) => !!o && o.tpl === 'wctc' && !a.ca && !a.int && a.acts.filter(x => sameAct(x[0], 'fgt')).length === 1 && sameAct(a.acts[a.acts.length - 1][0], 'fgt');
const wcLess = (a, n) => ((a.lm = { i: a.acts.length, n, re: '^(pick|place|mis|op:)' }), 'one Pick Up Marker, Place Marker or mission action costs 1 less AP in this activation');
const wcMates = (s, o) => ownOps(s).filter(x => x !== o && WCTZ.includes(x.tpl) && x.st === 'R' && !scrWhy(s, x));
/* ---------- Psychic Cabal: [value, what, whose, borrowed] ---------- */
function wcCabal(a, o) {
  return wcSor(a.s)
    .filter(x => x !== o)
    .flatMap(x =>
      (UACT[x.tpl] || [])
        .map(u => [x.id + '|u|' + u[0], u[1], x.name, { u }])
        .concat((tplOf(a.s, x).wp || []).filter(w => w[1] === 'R' && /PSYCHIC/.test(w[6]) && !((x.wcU || {}).tp === g().tp && x.wcU.l.includes(w[0]))).map(w => [x.id + '|w|' + w[0], w[0], x.name, { w }])),
    );
}
function wcPloy(s, n, back, a) {
  const G = g();
  if (!isWc(s)) return;
  if (n === 'Fate Itself Is My Weapon') {
    G.wcD = G.wcD || [null, null];
    G.wcD[s] = back ? null : [d6(), d6()];
    if (!back) log(`${n}: reserved dice ${G.wcD[s].join(' and ')}`);
  }
  if (n === 'All Is Dust' && a && a.atk && !a.atk.hand) wcCut(n, 'n', back);
  if (back || !a) return;
  if (n === 'Psychic Cabal') abPend('tm', s, n, '', { tq: 'wccb' });
  if (n === 'Capricious Plan') abPend('tm', s, n, '', { tq: 'wccp' });
}
/* one dice of the damage that is resolved now is lowered (dice/roller: rCut) */
function wcCut(n, k, back) {
  const i = atkVictimSide(),
    F = (D().res || {}).f,
    f = (D().fx = D().fx || {});
  if (F) return void (back ? delete F.ct : (F.ct = [n, k]));
  f.cut = f.cut || [null, null];
  f.cut[i] = back ? null : [n, k, dOp(i).id];
}
/* ---------- questions ---------- */
function wcPend(p, i) {
  const a = g().act,
    o = actOp(),
    H = `<h3 style="color:${col(p.s)}">${esc(pname(p.s))}: ${esc(p.n)}${nib(p.n, p.s)}</h3>`,
    b = (v, t, x) => `<button ${x || ''} data-a="f:pend" data-i="${i}" data-v="${esc(v)}">${t}</button>`;
  if (p.tq === 'wccb') return `${H}<p class="sm">From another Sorcerer visible to and within 9" of ${esc(o.name)}. Which PSYCHIC action or ranged weapon?</p><div class="acts">${wcCabal(a, o).map(x => b(x[0], `${esc(x[1])}<i>${esc(x[2])}</i>`)).join('')}</div>`;
  if (p.tq === 'wccp')
    return `${H}<p class="sm">The activation of ${esc(o.name)} is over afterwards.</p><div class="acts">${b('d', `Free Dash<i>${a.cr === 1 ? CRWHY : 'also after a Charge'}</i>`, a.cr === 1 ? 'disabled' : '')}${b('o', `Change its order<i>to ${ORDN[o.order === 'E' ? 'C' : 'E']}</i>`)}</div>`;
  if (p.tq === 'wctf') return `${H}<h4 class="ask">Is ${esc(o.name)} still wholly within 6" of the Temporal Flux marker?</h4><p class="sm">Yes: remove it and set it up again with the marker within its control range, or as close as possible. Then the marker is removed.</p><div class="row">${b('y', 'Yes, set up again', 'class="pri"')}${b('n', 'No, only remove the marker')}</div>`;
  return '';
}
function wcPendDo(p, t) {
  const G = g(),
    a = G.act,
    o = actOp(),
    v = t.dataset.v;
  if (p.tq === 'wccb') {
    const x = wcCabal(a, o).find(y => y[0] === v);
    if (!x) return true;
    a.wcC = x[3];
    if (x[3].w) (G.wcN = G.wcN || [0, 0])[p.s] = { tp: G.tp, id: x[0].split('|')[0], w: x[1] };
    a.uaM = `Psychic Cabal: ${x[1]} of ${x[2]}`;
    log(`${o.name}: ${a.uaM}`);
    return true;
  }
  if (p.tq === 'wccp') {
    if (v === 'd') freeAct(a, 'dash', 'Dash (Capricious Plan)');
    else {
      o.order = o.order === 'E' ? 'C' : 'E';
      a.uaM = `Capricious Plan: now ${ORDN[o.order]}`;
      log(`${o.name}: ${a.uaM}`);
    }
    a.fin = 1;
    return true;
  }
  if (p.tq !== 'wctf') return false;
  G.wcF[p.s] = 0;
  a.uaM = `Temporal Flux: ${v === 'y' ? 'set up again at the marker, ' : ''}marker removed`;
  log(`${o.name}: ${a.uaM}`);
  if (v === 'y') {
    posMove(o);
    a.cr = null;
  }
  return true;
}
/* ---------- Mutant Herd: the other one of the two ---------- */
function wcPair(a) {
  const o = a.pair && opAt(a.s, a.pair.id);
  return o && !o.inc ? `<div class="row nwr" style="margin:8px 0"><button data-a="f:wcsw">Go on with ${esc(o.name)}</button>${nib('Mutant Herd', a.s)}</div>` : '';
}
/* ---------- Fate Itself Is My Weapon ---------- */
const wcFate = s => ((g() || {}).wcD || [])[s] || [0, 0];
function wcFateHtml(s) {
  if (!isWc(s) || !((g().wcD || [])[s])) return '';
  return `<div class="box"><h3>Reserved dice${nib('Fate Itself Is My Weapon', s)}</h3>${wcFate(s)
    .map((d, i) => `<div class="d3b"><span class="sm mut">Dice ${i + 1}:</span>${[1, 2, 3, 4, 5, 6].map(v => `<button class="mini${v === d ? ' on' : ''}" aria-pressed="${v === d}" data-a="f:wcfs" data-s="${s}" data-i="${i}" data-v="${v}">${v}</button>`).join('')}</div>`)
    .join('')}<p class="hint">Rolled by the app. With real dice: tap their results.</p></div>`;
}
/* questions in the middle of an attack */
function wcReact(t) {
  const L = [],
    n = 'Fate Itself Is My Weapon',
    R = D().res;
  if (R && /^(atk|roll)$/.test(t.st))
    [0, 1]
      .filter(s => isWc(s) && wcFate(s).some(Boolean) && (t.wcF || [])[s] !== t.hit.length + 1)
      .forEach(s => {
        const grp = (k, side) => {
          const l = [...new Set((R[k] || []).filter(x => !x.auto && !x.wf).map(x => x.v))].sort();
          return wcFate(s)
            .map((d, i) => (d ? `<div class="d3b"><span class="sm">${side === null ? 'Attack dice' : esc(fNames()[side])}: put the <b>${d}</b> in place of</span>${l.filter(v => v !== d).map(v => `<button class="mini" data-a="f:wcfi" data-s="${s}" data-i="${i}" data-g="${k}" data-v="${v}" aria-label="Replace a ${v} by the reserved ${d}">${v}</button>`).join('')}</div>` : ''))
            .join('');
        };
        L.push({ s, n, h: `<h3>${esc(pname(s))}: use a reserved dice?${nib(n, s)}</h3>${D().mode === 'fight' ? grp('a', 0) + grp('b', 1) : grp('a', null)}<p class="hint">The new dice cannot be re-rolled, and a fail stays a fail.${sum(wcFate(s)) < 9 && wcFate(s).every(Boolean) ? ' Together less than 9: the other reserved dice is then lost.' : ''}</p>` });
      });
  if (R && /^(res|strike)$/.test(t.st)) {
    const i = atkVictimSide(),
      o = dOp(i),
      s = atkVictim(),
      E = effDmg(i ? 'aw' : 'dw', i);
    if (o && isWc(s) && !gbNpo(s) && isTeamOp(o) && WCSO.includes(o.tpl) && onceLeft(s, 'Arcane Robes') && E.cd > E.nd && atkNum('crit'))
      L.push({ s, n: 'Arcane Robes', h: `<h3>${esc(pname(s))}: use Arcane Robes?${nib('Arcane Robes', s)}</h3><p class="sm">One critical success inflicts ${E.nd} instead of ${E.cd} damage on ${esc(o.name)}. Once per Turning Point.</p><div class="row"><button class="pri" data-a="f:wcro" data-s="${s}">Use it</button></div>` });
  }
  return L;
}
function wcClick(k, t) {
  const G = g(),
    a = G.act,
    A = a && a.atk,
    s = +t.dataset.s,
    i = +t.dataset.i,
    v = +t.dataset.v;
  if (k === 'wcfs') {
    if (G.step !== 'gambit' || !(G.wcD || [])[s]) return false;
    push();
    G.wcD[s][i] = v;
    return true;
  }
  if (k === 'wcsw') {
    const b = a && a.pair;
    if (!b || a.atk) return false;
    push();
    delete a.pair;
    b.pair = a;
    G.act = b;
    return true;
  }
  if (!A || !D().res) return false;
  if (k === 'wcro') {
    if (!onceLeft(s, 'Arcane Robes')) return false;
    push();
    onceSet(s, 'Arcane Robes', 1);
    wcCut('Arcane Robes', 'c');
    log(`${pname(s)}: Arcane Robes`);
    return true;
  }
  if (k !== 'wcfi') return false;
  const g0 = t.dataset.g,
    x = (D().res[g0] || []).find(y => !y.auto && !y.wf && y.v === v),
    d = wcFate(s)[i];
  if (!x || !d) return false;
  push();
  const lose = wcFate(s).every(Boolean) && sum(wcFate(s)) < 9;
  Object.assign(x, { v: d, rr: 1, wf: 1, fresh: 1 });
  if (rrCls(g0, x) === 'f') x.off = 1;
  G.wcD[s] = wcFate(s).map((y, j) => (lose || j === i ? 0 : y));
  (A.wcF = A.wcF || [0, 0])[s] = A.hit.length + 1;
  log(`${pname(s)}: Fate Itself Is My Weapon, ${v} → ${d}${lose ? ', the other reserved dice is lost' : ''}`);
  return true;
}

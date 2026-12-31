/* teams/murderwing: Murderwing: datacards, ploys, equipment; BOOST and BOOST actions, Boons of Damnation (Damnation points), Challenge token, Slice the Veil (operative in the warp), Malicious Narcissism, Murderous Descent */
const MWCS = ['Chainsword', 'M', 5, 3, 4, 5, ''],
  MWPF = ['Power fist', 'M', 4, 3, 5, 7, 'Brutal, Shock'],
  MWPW = ['Power weapon', 'M', 5, 3, 4, 6, 'Lethal 5+'];
addTeam('murderwing', {
  ctl: [{ n: 'Modified Vox-casters', foe: -1, d: 3, at: s => ctlAt(s, ['mwsh']) }],
  data: {
    arch: ['Recon', 'Seek & Destroy'],
    about: 'Chaos Space Marines with jump packs. They leap over the battlefield, strike on the way and look for melee.',
    size: 6,
    sel: '1 Chaos Lord and 5 other operatives. Only Raptors can be taken more than once. No more than two plasma pistols, plasma guns and meltaguns together.',
    legal: roster => {
      const n = roster.filter(r => loHas(r).some(x => /^(Plasma pistol|Plasma gun|Meltagun)$/.test(x))).length;
      return n > 2 ? [[`${n} plasma pistols, plasma guns and meltaguns, no more than 2 are allowed.`, 0]] : [];
    },
    ops: [
      {
        k: 'mwlo',
        n: 'Chaos Lord',
        apl: 3,
        mv: 6,
        sv: 3,
        w: 15,
        base: 40,
        lead: 1,
        lo: [
          [['Bolt pistol', 'Plasma pistol'], ['Lightning claw', 'Power fist', 'Power weapon']],
          [['Relic lightning claws']],
        ],
        wp: [BP, PP, PS, ['Lightning claw', 'M', 5, 3, 4, 5, 'Lethal 5+, Rending'], MWPF, MWPW, ['Relic lightning claws', 'M', 5, 3, 4, 6, 'Ceaseless, Lethal 5+, Rending']],
        ab: [
          ['Path to Damnation', 'It starts the battle with 1 Damnation point. Once per action it can attempt to use a Boon of Damnation: roll a D6. Higher than its points: the Boon works, then it gains 1 point. Equal: no effect. Lower: it suffers damage equal to its points instead. With 6 points the Boon works without a roll.'],
          ['Boons of Damnation', 'When an attack dice inflicts 3 or more damage on it: ignore as much damage as it has Damnation points. Or, when it strikes in a fight: as much additional damage as it has Damnation points.'],
        ],
      },
      {
        k: 'mwcp',
        n: 'Champion',
        apl: 3,
        mv: 6,
        sv: 3,
        w: 14,
        base: 32,
        lo: [
          [
            ['Bolt pistol', 'Plasma pistol'],
            ['Power fist', 'Power weapon'],
          ],
        ],
        wp: [BP, PP, PS, MWPF, MWPW],
        ab: [
          ['Chaos Champion', 'STRATEGIC GAMBIT: one enemy operative gains your Challenge token (only one has it). When the Champion fights or retaliates against it, its melee weapons can have one of these weapon rules for the sequence: Balanced, Brutal, Punishing, Severe, Shock.'],
          ['Path to Glory', 'When it incapacitates an enemy operative that has your Challenge token, you gain 1CP.'],
        ],
      },
      {
        k: 'mwcu',
        n: 'Curseclaw',
        apl: 3,
        mv: 6,
        sv: 3,
        w: 14,
        base: 32,
        wp: [BP, ['Mutated claws', 'M', 5, 3, 4, 5, 'Rending']],
        ab: [
          ['Frenzied Attack', 'If it is incapacitated during a Fight action, it can strike the enemy operative of that fight with one of its unresolved successes before it is removed.'],
          ['Snatch (1AP)', 'BOOST action (Fall Back or Reposition). Roll-off with one enemy operative in its BOOST ZONE, each adds its Wounds stat. If you win, set that operative up again within the BOOST ZONE or control range of the Curseclaw, not further away than before. If it is within control range, the move ends.'],
        ],
      },
      {
        k: 'mwde',
        n: 'Depredator',
        apl: 3,
        mv: 6,
        sv: 3,
        w: 14,
        base: 32,
        wp: [BP, ['Great chainaxe', 'M', 5, 4, 5, 7, 'Brutal']],
        ab: [
          ['Horrifying Dismemberment', 'When it incapacitates an enemy operative while fighting or retaliating: one other enemy operative visible to and within 3" of either of them has −1 APL until the end of its next activation.'],
          ['Carving Blow (1AP)', '2D3 damage to each other operative visible to and within 2" of it, friendly ones too. Not with a Conceal order, and not in the same activation as Slice from Above, Clawed Charge or two Fight actions.'],
        ],
      },
      {
        k: 'mwhu',
        n: 'Huntmaster',
        apl: 3,
        mv: 6,
        sv: 3,
        w: 14,
        base: 32,
        wp: [BP, MWPW],
        ab: [
          ['Pinned Prey', 'When an enemy operative would perform Fall Back within its control range (and no other enemy operative of it is there): roll 2D6, or 1D6 if its Wounds stat is higher. With any 4+ it cannot do so in this activation, no AP are spent.'],
          ['Strike from Above (1AP)', 'BOOST action (Fall Back or Reposition): 2D3+1 damage to one enemy operative in its BOOST ZONE.'],
        ],
      },
      {
        k: 'mwra',
        n: 'Raptor',
        apl: 3,
        mv: 6,
        sv: 3,
        w: 14,
        base: 32,
        multi: 1,
        lo: [[['Bolt pistol', 'Plasma pistol']]],
        wp: [BP, PP, PS, MWCS],
        ab: [['Thrill of Flight', 'When it does a BOOST in its activation: changes to its APL stat are removed, and changes from being injured can be ignored until the end of the activation.']],
      },
      {
        k: 'mwsh',
        n: 'Shrieker',
        apl: 3,
        mv: 6,
        sv: 3,
        w: 14,
        base: 32,
        wp: [BP, MWCS],
        ab: [
          ['Modified Vox-casters', 'Enemy operatives within 3" of it need 1 additional AP for Pick Up Marker and mission actions. When one of them contests a marker, the total APL of the enemy counts as 1 lower for its control.'],
          ['Shriek (1AP)', 'D3 damage and −1 APL until the end of its next activation, for one enemy operative visible to and within 6" of it, or in its BOOST ZONE (then it is a BOOST action). With enemy operatives within its control range only one of these. Not with a Conceal order.'],
        ],
      },
      {
        k: 'mwsk',
        n: 'Skysear',
        apl: 3,
        mv: 6,
        sv: 3,
        w: 14,
        base: 32,
        lo: [[['Flamer', 'Meltagun', 'Plasma gun']]],
        wp: [
          BP,
          ['Flamer', 'R', 4, 2, 3, 3, 'Range 8", Saturate, Torrent 2"'],
          ['Meltagun', 'R', 4, 3, 6, 3, 'Range 6", Devastating 4, Piercing 2'],
          ['Plasma gun (standard)', 'R', 4, 3, 4, 6, 'Piercing 1'],
          ['Plasma gun (supercharge)', 'R', 4, 3, 5, 6, 'Hot, Lethal 5+, Piercing 1'],
          FI,
        ],
        ab: [],
      },
      {
        k: 'mwwt',
        n: 'Warp Talon',
        apl: 3,
        mv: 6,
        sv: 3,
        w: 14,
        base: 32,
        wp: [['Lightning claws', 'M', 5, 3, 4, 5, 'Ceaseless, Lethal 5+, Rending']],
        ab: [
          [
            'Slice the Veil',
            'It can be set up in the warp. TP 1: when it is activated, place your Warp marker wholly within your territory and expend it. TP 2: when it is activated, set it up with any order wholly within your drop zone, or wholly within your territory contesting the marker. In that activation: two actions at most, and 4" of movement. Until the next Ready step it is obscured to operatives more than 3" from it.',
          ],
        ],
      },
    ],
    fac: [
      ['Jump Pack', 'BOOST: in Charge, Fall Back or Reposition during its activation, for one straight increment, an operative that is not underneath Vantage terrain is removed and set up again horizontally within x". x is part of the move distance. Not underneath Vantage terrain, and within control range of an enemy operative only with a Charge. A Charge with a BOOST has no more than 7" of movement.'],
      ['Boost Actions', 'Performed during a Charge, Fall Back or Reposition, right after a BOOST, one per activation. BOOST ZONE = the area between the place where the BOOST began and the place where the operative was set up, measured horizontally. Operatives underneath Vantage terrain are not in it.'],
      ['Astartes', 'During its activation each operative can perform two Shoot actions or two Fight actions. One of two Shoot actions has to be with a bolt pistol. Each operative can counteract regardless of its order.'],
    ],
    ast: { one: '^bolt pistol', t: 'a bolt pistol' },
    ploys: [
      ['Predators Above', 'S', 'At least 2" higher than the killzone floor, or after a BOOST in this activation: Balanced.'],
      ['Cull the Weak', 'S', 'Punishing against enemy operatives that are 2" lower, wounded, or have a lower APL than normal.'],
      ['Nightmare On High', 'S', 'Shot at while 2" higher than the floor, or after a BOOST in this Turning Point: re-roll one defence dice.'],
      ['Instil Fear', 'S', 'While fighting, Normal Dmg of 3 or more inflicts 1 less damage on your operative.'],
      ['Malicious Narcissism', 'F', 'Your last ready operative: skip your activations while the opponent has more ready operatives.'],
      ['Murderous Descent', 'F', 'After an enemy move below one of your operatives: it performs a free Charge against that operative.'],
      ['Long Forgotten Honour', 'F', 'Critical success: instead of using it, end the fight and perform a free Fall Back of up to 3".'],
      ['Wings of Darkness', 'F', 'A BOOST in Fall Back or Reposition goes 3" further, then no Shoot, Fight or Carving Blow in this Turning Point.'],
    ],
    eq: [
      ['Bladefins', 'Your operatives can perform Slice from Above (1AP, BOOST action in Fall Back or Reposition): D3+1 damage to one enemy operative in the BOOST ZONE.'],
      ['Clawed Armour', 'Your operatives can perform Clawed Charge (0AP, BOOST action in Charge): 1 damage to one enemy operative within control range, then the Charge ends.'],
      ['Warp Fuel', 'Once per Turning Point, after an enemy operative has performed Fall Back in its activation: one of your operatives that was within its control range performs a free Reposition or Charge of up to 3".', { tp: 1 }],
      ['Vox-casters', 'Once per Turning Point, one of your operatives can perform Vox-Cry (1AP): stun test for each enemy operative within 2", −1 APL on a 3+. Not with a Conceal order.', { tp: 1 }],
    ],
  },
  tokens: [
    { k: 'mwdp', f: 'mwD', n: 'Damnation points', t: 'For the Boons of Damnation: the D6 has to be higher than this number.', sym: 'skull', col: '#ff7d72', on: 'own', op: ['mwlo'], lv: ['0', '1', '2', '3', '4', '5', '6'], c: 'A', kw: 'kw|damn' },
    { k: 'mwct', n: 'Challenge', t: 'The Champion can select a weapon rule against it, and you gain 1CP when it incapacitates it.', sym: 'aim', col: '#ff7d72', on: 'foe', c: 'A', bad: 1 },
    { k: 'mwbo', n: 'BOOST', t: 'It did a BOOST in this Turning Point (Nightmare On High).', sym: 'wing', col: '#8fc7ff', on: 'own', tp: 1, c: 'R', kw: 'kw|boost' },
    { k: 'mwwa', f: 'away', n: 'In the warp', t: 'It is not in the killzone. It is expended in the first Turning Point and arrives in the second one.', sym: 'hole', col: '#c9b6ff', on: 'own', op: ['mwwt'], c: 'A', get: (s, o) => !!o.away },
    { k: 'mwob', n: 'Slice the Veil', t: 'Obscured to operatives more than 3" from it, until the next Ready step.', sym: 'cloud', col: '#c9b6ff', on: 'own', op: ['mwwt'], tp: 1, c: 'A' },
    eqTok('mwwf', 'Warp Fuel', 'WF', '#ff9a5c'),
    eqTok('mwvo', 'Vox-casters', 'VC', '#b8e0ff'),
  ],
  markers: [
    {
      k: 'mwwm',
      n: 'Warp marker',
      sh: 'Warp',
      t: 'In the second Turning Point the Warp Talon can be set up contesting this marker.',
      sym: 'hole',
      col: '#c9b6ff',
      r: 1,
      ask: 1,
      h: 'wholly within your territory',
      on: s => !!((g() || {}).mwW || [])[s],
      info: 'ta|murderwing|mwwt|0',
    },
  ],
  PLOYX: {
    'Predators Above': {
      k: 'Balanced from above, and in an activation with a BOOST.',
      e: ['Until the end of the TP, when one of your operatives is at least 2" higher than the killzone floor, its weapons have Balanced.', 'When one of your operatives does a BOOST, its weapons have Balanced until the end of that activation.'],
      m: 'sf',
      r: 'ad',
      dn: 'Balanced.',
    },
    'Cull the Weak': {
      k: 'Punishing against weakened or lower enemy operatives.',
      e: ['Until the end of the TP, when one of your operatives is shooting or fighting, its weapons have Punishing if the enemy operative is at least 2" lower than it, has a lower APL stat than normal, or was wounded at the start of the activation or counteraction.'],
      m: 'sf',
      r: 'a',
      dn: 'Punishing.',
    },
    'Nightmare On High': {
      k: 'Re-roll one defence dice.',
      e: ['Until the end of the TP, when an operative is shooting one of your operatives that is at least 2" higher than the killzone floor or did a BOOST in this TP: you can re-roll one of your defence dice.'],
      m: 's',
      r: 'd',
      dn: 'You can re-roll one defence dice.',
    },
    'Instil Fear': {
      k: 'Less damage while fighting.',
      e: ['Until the end of the TP, when one of your operatives is fighting, Normal Dmg of 3 or more inflicts 1 less damage on it.'],
      m: 'f',
      r: 'a',
      dn: 'Normal Dmg of 3 or more: 1 less.',
    },
    'Malicious Narcissism': {
      k: 'Wait with your last ready operative.',
      w: 'When it is your turn to activate, and only one of your operatives is ready (not one in the warp).',
      e: ['Until the end of the TP you can skip your activation whenever you have fewer ready operatives than your opponent. You cannot counteract before this operative is expended.'],
    },
    'Murderous Descent': {
      k: 'One of your operatives performs a free Charge action against it.',
      w: 'When an enemy operative ends Charge, Dash, Fall Back or Reposition within 3" horizontally and more than 2" lower than one of your operatives.',
      e: ['Interrupt that activation: your operative performs a free Charge action that ends within control range of that enemy operative. If this is not possible, the ploy is not used (Undo).'],
    },
    'Long Forgotten Honour': {
      k: 'End the fight and perform a free Fall Back of up to 3".',
      w: 'When one of your operatives is fighting or retaliating and you resolve a critical success.',
      e: ['Instead of striking or blocking, end the sequence. All remaining attack dice are discarded. Your operative performs a free Fall Back of up to 3", even if it has performed an action that prevents this. Then the Fight action ends.'],
      m: 'f',
      r: 'ad',
      dn: 'The fight ends, free Fall Back of up to 3".',
    },
    'Wings of Darkness': {
      k: 'This BOOST goes up to 3" further.',
      w: 'When one of your operatives does a BOOST in Fall Back or Reposition. Not in the first TP.',
      e: ['Set it up up to 3" further away with that BOOST, in addition to its move distance.', 'It cannot perform Shoot, Fight or Carving Blow until the next TP.'],
    },
  },
  MOM: {
    'Malicious Narcissism': { at: 'pick', if: s => (ready(s).length === 1 && !ready(s)[0].away ? (ready(1 - s).length > 1 ? '' : 'Your opponent does not have more ready operatives') : 'Only with exactly one ready operative') },
    'Murderous Descent': {
      at: 'foe',
      if: a => {
        const x = a.acts[a.acts.length - 1];
        return x && ['chg', 'dash', 'fb', 'rep'].some(k => sameAct(x[0], k)) ? '' : 'After a move of an enemy operative';
      },
    },
    'Long Forgotten Honour': { at: 'strike', m: 'f', out: 1, if: () => (mwCrit() ? '' : 'Only for a critical success') },
    'Wings of Darkness': { at: 'act', if: a => (!mwFresh(a) || mwMove(a) === 'chg' ? 'Right after a BOOST in Fall Back or Reposition' : g().tp < 2 ? 'Not in the first Turning Point' : '') },
  },
  FEX: {
    Bladefins: ['Your operatives can perform the unique action Slice from Above (1AP).', 'BOOST action: during Fall Back or Reposition, right after a BOOST. One enemy operative in the BOOST ZONE suffers D3+1 damage.'],
    'Clawed Armour': ['Your operatives can perform the unique action Clawed Charge (0AP).', 'BOOST action: during a Charge, right after a BOOST. One enemy operative within control range suffers 1 damage, then the Charge action ends.'],
    'Warp Fuel': ['Once per TP, when an enemy operative ends Fall Back during its own activation:', 'one of your operatives that was within its control range at the start of that action performs a free Reposition or Charge of no more than 3".'],
    'Vox-casters': ['Once per TP, one of your operatives can perform the unique action Vox-Cry (1AP), not with a Conceal order.', 'Each enemy operative within 2" of it takes a stun test: D6, on a 3+ it has −1 APL until the end of its next activation.'],
  },
  UACTT: [
    ['mwsl', 'Slice from Above'],
    ['mwcl', 'Clawed Charge'],
    ['mwvx', 'Vox-Cry'],
  ],
  UACT: {
    mwcu: [['mwsn', 'Snatch']],
    mwde: [['mwcb', 'Carving Blow']],
    mwhu: [['mwst', 'Strike from Above']],
    mwsh: [
      ['mwsk', 'Shriek'],
      ['mwsz', 'Shriek (BOOST ZONE)'],
    ],
  },
  UTX: {
    mwsl: 'BOOST action, right after a BOOST in Fall Back or Reposition: one enemy operative in its BOOST ZONE suffers D3+1 damage.',
    mwcl: 'BOOST action, right after a BOOST in a Charge: one enemy operative within its control range suffers 1 damage, then the Charge ends.',
    mwvx: 'Once per Turning Point: each enemy operative within 2" of it takes a stun test, D6: −1 APL on a 3+, until the end of its next activation. Not with a Conceal order.',
    mwsn: 'BOOST action, right after a BOOST in Fall Back or Reposition: one enemy operative in its BOOST ZONE. Each player rolls a D6 and adds the Wounds stat of the own operative. If the Curseclaw wins, it sets that operative up again within its BOOST ZONE or control range, not further away than before.',
    mwcb: 'Each other operative visible to and within 2" of it suffers 2D3 damage, friendly ones too. Not with a Conceal order, nor in the same activation as Slice from Above, Clawed Charge or two Fight actions.',
    mwst: 'BOOST action, right after a BOOST in Fall Back or Reposition: one enemy operative in its BOOST ZONE suffers 2D3+1 damage.',
    mwsk: 'One enemy operative visible to and within 6" of it suffers D3 damage and has −1 APL until the end of its next activation. With enemy operatives within its control range only one of these. Not with a Conceal order.',
    mwsz: 'The same as a BOOST action, right after a BOOST in Fall Back or Reposition: one enemy operative in its BOOST ZONE.',
  },
  UAX: {
    mwsl: { near: 1, on: s => eqHas(s, 'Bladefins'), why: a => mwBoWhy(a) || (didAct(a, 'ua:mwcb') ? 'not with Carving Blow' : ''), do: (a, o) => (harmAsk('mwsl', a.s, o), '') },
    mwcl: { near: 1, on: s => eqHas(s, 'Clawed Armour'), why: a => mwBoWhy(a, 1) || (didAct(a, 'ua:mwcb') ? 'not with Carving Blow' : ''), do: (a, o) => (harmAsk('mwcl', a.s, o), '') },
    mwvx: {
      near: 1,
      on: s => eqHas(s, 'Vox-casters'),
      why: (a, o) => (onceUsed(a.s, 'Vox-casters') ? 'once per Turning Point' : o.order === 'C' ? 'Conceal order' : ''),
      do: (a, o) => {
        onceSet(a.s, 'Vox-casters', 1);
        harmAsk('mwvx', a.s, o);
        return '';
      },
    },
    mwsn: { near: 1, why: a => mwBoWhy(a), to: a => foeOps(a.s, a.ctrl), do: (a, o, x) => (abPend('tm', a.s, 'Snatch', '', { tq: 'mwsn', op: o.id, x: x.id, xs: sideOf(x) }), '') },
    mwcb: {
      near: 1,
      why: (a, o) => (o.order === 'C' ? 'Conceal order' : didAct(a, 'ua:mwsl') ? 'not with Slice from Above' : didAct(a, 'ua:mwcl') ? 'not with Clawed Charge' : a.acts.filter(x => sameAct(x[0], 'fgt')).length > 1 ? 'not after two Fight actions' : noAtk(o) ? 'not after ' + noAtk(o) : ''),
      do: (a, o) => (harmAsk('mwcb', a.s, o), ''),
    },
    mwst: { near: 1, why: a => mwBoWhy(a), do: (a, o) => (harmAsk('mwst', a.s, o), '') },
    mwsk: { near: 1, why: (a, o) => (didAct(a, 'ua:mwsz') ? 'already performed' : o.order === 'C' ? 'Conceal order' : ''), do: (a, o) => (harmAsk('mwsk', a.s, o), '') },
    mwsz: { near: 1, why: (a, o) => (didAct(a, 'ua:mwsk') ? 'already performed' : o.order === 'C' ? 'Conceal order' : mwBoWhy(a)), do: (a, o) => (harmAsk('mwsk', a.s, o), '') },
  },
  APE: { mwhd: ['Horrifying Dismemberment', 'A'], mwsk: ['Shriek', 'A'], mwvx: ['Vox-Cry', 'E'] },
  LASTACT: {
    'Murderous Descent': { team: 'murderwing', ploy: 1, live: 1, only: ['chg'], no: [], t: () => 'one free Charge action that ends within control range of the enemy operative that has moved.' },
    'Long Forgotten Honour': { team: 'murderwing', ploy: 1, live: 1, only: ['fb'], no: [], t: () => 'one free Fall Back action of up to 3".' },
    'Warp Fuel': { team: 'murderwing', ploy: 1, live: 1, only: ['rep', 'chg'], no: [], t: () => 'one free Reposition or Charge action of up to 3".' },
  },
  OPSQ: {
    'Murderous Descent': {
      t: 'Which operative performs the free Charge? It needs an Engage order, is within 3" horizontally of the enemy operative, and more than 2" higher.',
      max: 1,
      if: (s, o) => o.order === 'E',
      do: (s, o) => (tmFree(s, o, 'Murderous Descent'), 'free Charge action'),
    },
  },
  HARM: {
    mwsl: { n: 'Slice from Above', i: 'fe|murderwing|Bladefins', t: 'One enemy operative within its BOOST ZONE suffers D3+1 damage.', who: 'foe', d: 3, p: 1, act: 1, hit: (p, s, o, r) => mwHit(p, s, o, r + 1) },
    mwcl: { n: 'Clawed Charge', i: 'fe|murderwing|Clawed Armour', t: 'One enemy operative within its control range suffers 1 damage. The Charge has ended.', who: 'foe', hit: (p, s, o) => mwHit(p, s, o, 1) },
    mwst: { n: 'Strike from Above', i: 'ta|murderwing|mwhu|1', t: 'One enemy operative within its BOOST ZONE suffers 2D3+1 damage.', who: 'foe', d: 3, dn: () => 2, p: 1, act: 1 },
    mwcb: { n: 'Carving Blow', i: 'ta|murderwing|mwde|1', t: 'Each other operative visible to and within 2" of it suffers 2D3 damage, friendly ones too.', who: 'other', many: 1, d: 3, dn: () => 2, act: 1 },
    mwsk: { n: 'Shriek', i: 'ta|murderwing|mwsh|1', t: 'One enemy operative suffers D3 damage and has −1 APL until the end of its next activation.', who: 'foe', d: 3, act: 1, hit: (p, s, o, r) => (apeAdd(o, 'mwsk'), harmDo(p, s, o, r) + ', APL −1') },
    mwvx: { n: 'Vox-Cry', i: 'fe|murderwing|Vox-casters', t: 'Each enemy operative within 2" of it takes a stun test: −1 APL on a 3+, until the end of its next activation.', who: 'foe', many: 1, d: 6, lab: (p, o) => `Stun test of ${o.name}: D6`, hit: (p, s, o, r) => (r > 2 ? (apeAdd(o, 'mwvx'), `D6 = ${r}, APL −1`) : `D6 = ${r}, no effect`) },
    mwhd: { n: 'Horrifying Dismemberment', i: 'ta|murderwing|mwde|0', t: 'One other enemy operative visible to and within 3" of the Depredator or of the incapacitated operative has −1 APL until the end of its next activation.', who: 'foe', no: 'Nobody in range', hit: (p, s, o) => (apeAdd(o, 'mwhd'), 'APL −1') },
  },
  FREEFX: {
    'Slice the Veil': [['s', 'd', { obs: 1 }]],
    'Predators Above': [['s', 'a', { wr: { bal: 1 } }], ['f', 'ad', { wr: { bal: 1 } }]],
  },
  rules: [
    { n: 'Predators Above', m: 'sf', r: 'a', ploy: 1, act: 1, if: c => mwUp(c), fx: { wr: { bal: 1 } } },
    { n: 'Predators Above', m: 'sf', r: 'ad', ploy: 1, if: c => !mwUp(c), ask: 'it is at least 2" higher than the killzone floor', fx: { wr: { bal: 1 } } },
    { n: 'Cull the Weak', m: 'sf', r: 'a', ploy: 1, if: c => mwWeak(c), fx: { wr: { pun: 1 } } },
    { n: 'Cull the Weak', m: 'sf', r: 'a', ploy: 1, if: c => !mwWeak(c), ask: 'the enemy operative is at least 2" lower than it', fx: { wr: { pun: 1 } } },
    { n: 'Nightmare On High', m: 's', r: 'd', ploy: 1, if: c => tokUsed(c.o || {}, 'mwbo'), fx: { rr: ['mwno', 'one'] } },
    { n: 'Nightmare On High', m: 's', r: 'd', ploy: 1, if: c => !tokUsed(c.o || {}, 'mwbo'), ask: 'it is at least 2" higher than the killzone floor', fx: { rr: ['mwno', 'one'] } },
    { n: 'Instil Fear', m: 'f', r: 'a', ploy: 1, fx: { less: [3, 1, 0] } },
    { n: 'Frenzied Attack', m: 'f', r: 'ad', op: ['mwcu'], fx: { fan: 1 } },
    { n: 'Slice the Veil', m: 's', r: 'd', op: ['mwwt'], if: c => tokUsed(c.o, 'mwob'), ask: 'the enemy operative is more than 3" from it', fx: { obs: 1 } },
    {
      n: 'Chaos Champion',
      m: 'f',
      r: 'ad',
      op: ['mwcp'],
      if: c => tokUsed(c.x || {}, 'mwct'),
      vars: [
        ['bal', 'Balanced', { wr: { bal: 1 } }],
        ['bru', 'Brutal', { wr: { bru: 1 } }],
        ['pun', 'Punishing', { wr: { pun: 1 } }],
        ['sev', 'Severe', { wr: { sev: 1 } }],
        ['sho', 'Shock', { wr: { sho: 1 } }],
      ],
    },
  ],
  gambits: [
    {
      k: 'mwch',
      n: 'Chaos Champion',
      op: ['mwcp'],
      t: 'Which enemy operative gains your Challenge token? It is taken from the one that has it now.',
      pick: s => opPick(foeOps(s).filter(o => !tokUsed(o, 'mwct'))),
      do: (s, v) => {
        const L = g().ops.flat();
        L.forEach(o => o.tok && delete o.tok.mwct);
        const o = L.find(x => x.id == v);
        tokUse(o, 'mwct');
        return `${o.name}: Challenge token`;
      },
    },
  ],
  btns: [
    fbStop('mwpp', 'Pinned Prey', s => [opTpl(s, 'mwhu')].filter(Boolean), a => (a.mwPp = 1), { who: 'your Huntmaster', if: a => !a.mwPp }),
    {
      k: 'mwfu',
      n: 'Warp Fuel',
      foe: 1,
      t: (a, o) => `${o.name} has performed Fall Back. One of your operatives that was within its control range before can perform a free Reposition or Charge of up to 3":`,
      if: (a, o, s) => !a.ca && onceLeft(s, 'Warp Fuel') && (a.acts[a.acts.length - 1] || [])[0] === 'fb',
      pick: (a, o, s) => opPick(ownOps(s)),
      do: (a, o, v, s) => {
        onceSet(s, 'Warp Fuel', 1);
        tmFree(s, opAt(s, v), 'Warp Fuel');
        return '';
      },
    },
    { k: 'mwvc', n: 'Modified Vox-casters', foe: 1, tog: 1, if: (a, o, s) => !a.int && !!opTpl(s, 'mwsh'), lab: 'Within 3" of the Shrieker: Pick Up Marker and mission actions cost 1 AP more' },
  ],
  hints: [
    { n: 'Slice the Veil', if: a => a.mwV, t: 'no more than two actions and 4" of movement in this activation.' },
    { n: 'Modified Vox-casters', op: ['mwsh'], t: 'the total APL of enemy operatives counts as 1 lower for the control of a marker that one of them contests within 3" of it.' },
    { n: 'Wings of Darkness', if: (a, o) => noAtk(o) === 'Wings of Darkness', t: 'no Shoot, Fight or Carving Blow until the next Turning Point.' },
  ],
  hooks: {
    cost: (a, k) => (k === 'mwcl' ? [0] : null),
    setup: () => mwSetup(),
    deploy: () => [0, 1].filter(isMw).forEach(s => g().ops[s].forEach(o => o.tpl === 'mwlo' && (o.mwD = 1))),
    start: a => {
      a.mwH = g().ops.flat().filter(o => o.w < o.mw).map(o => o.id);
    },
    ask: (a, o) => (o.away && isMw(a.s) && !a.ca ? { pre: 1, w: g().tp === 1 ? 'First place the Warp marker.' : 'First set it up.', h: mwWarp(a, o) } : null),
    active: (a, o) => (isMw(a.s) && isTeamOp(o) && !a.ca && !a.int ? mwBoost(a, o) : ''),
    actWhy: (a, o, k) => {
      if (k === 'fb' && a.mwPp) return 'Pinned Prey';
      if (!isMw(a.s) || !isTeamOp(o)) return '';
      if (a.mwV && a.acts.length > 1) return 'Slice the Veil: two actions';
      return k === 'fgt' && didAct(a, 'fgt') && didAct(a, 'ua:mwcb') ? 'not with Carving Blow' : '';
    },
    undid: a => {
      if (a.mwI > a.acts.length) mwOff(a);
    },
    unact: a => a.mwI && mwOff(a),
    less: (a, o, k, c) => (a.mwvc && LMRE.test(k) ? [c + 1] : null),
    noApl: (a, o) => !!a && !!a.mwB && o.tpl === 'mwra',
    injIgn: (s, o) => {
      const a = g().act;
      return o.tpl === 'mwra' && a && a.id == o.id && a.s === s && a.mwB ? 'Thrill of Flight' : '';
    },
    react: t => mwReact(t),
    pickH: t => (isMw(t) && !gbNpo(t) && ployOn(t, 'Malicious Narcissism') && ready(t).length && ready(t).length < ready(1 - t).length ? `<div class="box"><div class="row nwr"><button data-a="f:mwna" data-s="${t}">Malicious Narcissism: skip this activation</button>${nib('Malicious Narcissism', t)}</div></div>` : ''),
    ploy: (s, n, back, a, o) => {
      if (!isMw(s) || !a || !o) return;
      if (n === 'Wings of Darkness') back ? delete o.noAtk : (o.noAtk = { tp: g().tp, n });
      const F = (D().res || {}).f;
      if (n !== 'Long Forgotten Honour' || !F || !a.atk || back) return;
      const i = D().as === s ? 0 : 1;
      F.done = true;
      F.pick = null;
      F.log.push(`${n}: ${fNames()[i]} ends the fight.`);
      Object.assign(a.atk, { st: 'fight', mwLF: [s, (dOp(i) || {}).id] });
    },
    freed: a => a.int.n !== 'Slice the Veil' && isMw(a.s) && a.int.act && (a.int.act.cr = null),
    shot: (att, o, as) => att && isMw(as) && mwKill(as, att, o),
    fired: (a, d, t) => {
      fgtKills(a, d, t).forEach(([s, o, xs, x]) => {
        if (!isMw(s)) return;
        mwKill(s, o, x);
        if (o.tpl === 'mwde' && foeOps(s).length) harmAsk('mwhd', s, o);
      });
      const l = t.mwLF && opAt(...t.mwLF);
      if (l && !l.inc) tmFree(t.mwLF[0], l, 'Long Forgotten Honour');
    },
    pend: (p, i) => (p.tq === 'mwsn' ? mwSnatch(p, i) : ''),
    pendDo: (p, t) => {
      if (p.tq !== 'mwsn') return false;
      const o = opAt(p.s, p.op),
        x = opAt(p.xs, p.x),
        r = t.dataset.v === 'r' ? [d6(), d6()] : null,
        y = r ? r[0] + o.mw > r[1] + x.mw : t.dataset.v === 'y',
        m = `${r ? `${r[0]} + ${o.mw} against ${r[1]} + ${x.mw}, ` : ''}${y ? x.name + ' is set up again' : 'no effect'}`;
      log(`${o.name}: Snatch, ${m}`);
      g().act.uaM = 'Snatch: ' + m;
      if (y) {
        posMove(x);
        g().act.cr = null;
      }
      return true;
    },
    click: (k, t) => mwClick(k, t),
  },
});
/* ================= CODE ================= */
/* o.mwD = Damnation points;   o.away = 'in the warp';   G.mwW[s] = 1 while the Warp marker is in the killzone;   o.tok.mwbo = BOOST in this Turning Point;
   a.mwB = BOOST in this activation, a.mwI = number of actions when it was entered (a BOOST action has to come right after it);   a.mwH = operatives that were wounded when the activation began;
   a.mwV = it arrived from the warp;   a.mwPp = Pinned Prey;   t.mwD[side] = attempt to use a Boon in this action;   t.mwLF = Long Forgotten Honour: [player, operative] */
const isMw = s => isT(s, 'murderwing');
const mwMove = a => (a.mwI ? ['chg', 'fb', 'rep'].find(k => sameAct((a.acts[a.mwI - 1] || [])[0] || '', k)) : '') || '';
const mwFresh = a => !!a.mwI && a.mwI === a.acts.length && !a.ca;
const MWBA = /^ua:mw(sl|cl|sn|st|sz)$/;
/* reason against a BOOST action; chg = the one that belongs to a Charge */
const mwBoWhy = (a, chg) => (a.ca ? NOCA : a.acts.some(x => MWBA.test(x[0])) ? 'one BOOST action per activation' : !mwFresh(a) ? 'right after a BOOST' : !!chg !== (mwMove(a) === 'chg') ? (chg ? 'only in a Charge' : 'not in a Charge') : '');
const mwUp = c => !c.side && !!c.a && !c.a.ca && !!c.a.mwB;
const mwWeak = c => {
  const a = g().act,
    x = c.x;
  return !!x && ((!!a && (a.mwH || []).includes(x.id)) || (!x.nem && aplOf(c.xs, x) < x.apl));
};
const mwCrit = () => {
  const F = (D().res || {}).f,
    x = F && F.tok[F.turn][F.pick];
  return !!x && x.k === 'c';
};
/* the Champion has incapacitated the operative with the Challenge token */
function mwKill(s, o, x) {
  if (o.tpl !== 'mwcp' || !isTeamOp(o) || !x || !x.inc || !tokUsed(x, 'mwct')) return;
  delete x.tok.mwct;
  g().cp[s]++;
  log(`${o.name}: Path to Glory, 1CP gained`);
}
function mwHit(p, s, o, r) {
  const m = harmDo(p, s, o, r);
  mwKill(p.s, opAt(p.s, p.op), o);
  return m;
}
/* ---------- BOOST ---------- */
function mwBoost(a, o) {
  const x = (a.acts[a.acts.length - 1] || [])[0] || '',
    k = ['chg', 'fb', 'rep'].find(y => sameAct(x, y));
  if (a.mwB) return mwFresh(a) ? `<p class="hint"><b>BOOST</b>${nib('Jump Pack', a.s)}: ${k === 'chg' ? 'the Charge had no more than 7" of movement.' : 'now one BOOST action is possible.'}${o.tpl === 'mwra' ? ' <b>Thrill of Flight:</b> no changes to its APL and from being injured.' : ''}</p>` : '';
  return k ? `<div class="row nwr" style="margin:8px 0"><button data-a="f:mwbo">It did a BOOST in this ${esc(ACTN[k] || 'move')}</button>${nib('Jump Pack', a.s)}</div>` : '';
}
function mwOff(a) {
  const o = opAt(a.s, a.id);
  delete a.mwB;
  delete a.mwI;
  if (o && o.tok) delete o.tok.mwbo;
}
const mwSnatch = (p, i) => {
  const o = opAt(p.s, p.op),
    x = opAt(p.xs, p.x),
    b = (v, t, c) => `<button ${c ? 'class="pri"' : ''} data-a="f:pend" data-i="${i}" data-v="${v}">${t}</button>`;
  return `<h3 style="color:${col(p.s)}">${esc(pname(p.s))}: Snatch${nib('Snatch', p.s)}</h3><p class="sm">Each player rolls a D6: ${esc(o.name)} adds ${o.mw}, ${esc(x.name)} adds ${x.mw}. Only a higher total of ${esc(o.name)} has an effect.</p><div class="row">${b('r', '🎲 Roll both D6', 1)}</div><div class="row"><span class="sm mut">Real dice:</span>${b('y', esc(o.name) + ' is higher')}${b('n', 'Not higher')}</div>`;
};
/* ---------- Boons of Damnation: [side of the fight, 1 = it suffers the damage] ---------- */
function mwBoon(t) {
  const R = D().res;
  if (!R || !/^(res|strike)$/.test(t.st)) return null;
  const v = atkVictimSide();
  for (const i of [v, 1 - v]) {
    const o = dOp(i),
      s = i ? D().ds : D().as;
    if (!o || o.tpl !== 'mwlo' || !isTeamOp(o) || gbNpo(s) || (t.mwD || [])[i]) continue;
    if (i === v ? atkNum('three') : t.st === 'strike' && atkNum('any')) return { i, s, o, v: i === v };
  }
  return null;
}
function mwReact(t) {
  const b = mwBoon(t);
  if (!b) return [];
  const n = b.o.mwD || 1,
    say = b.v ? `ignore ${n} damage of ${t.st === 'strike' ? 'this strike' : 'one attack dice'}` : `${n} additional damage with this strike`,
    B = (v, x, c) => `<button class="${c}" data-a="f:mwbn" data-s="${b.s}" data-v="${v}">${x}</button>`;
  return [
    {
      s: b.s,
      n: 'Boons of Damnation',
      h: `<h3>${esc(pname(b.s))}: use a Boon of Damnation?${nib('Boons of Damnation', b.s)}</h3><p class="sm">${esc(b.o.name)}, ${n} Damnation point${n > 1 ? 's' : ''}: ${say}.${n < 6 ? ` The D6 has to be higher than ${n}, then it gains 1 point. Equal: no effect. Lower: it suffers ${n} damage.` : ' No roll with 6 points.'}</p>${
        n < 6 ? `<div class="d3b">${B('r', '🎲 Roll D6', 'pri')}<span class="sm mut">or real dice:</span>${[1, 2, 3, 4, 5, 6].map(x => B(x, x, 'mini')).join('')}</div>` : `<div class="row">${B('6', 'Use it', 'pri')}</div>`
      }`,
    },
  ];
}
function mwBoonDo(t, v) {
  const b = mwBoon(t);
  if (!b) return false;
  push();
  const o = b.o,
    n = o.mwD || 1,
    r = v === 'r' ? d6() : +v,
    ok = n > 5 || r > n,
    F = D().res.f,
    N = 'Boons of Damnation';
  (t.mwD = t.mwD || [0, 0])[b.i] = 1;
  const m = ok ? (b.v ? `${n} damage ignored` : `${n} additional damage`) : r === n ? 'no effect' : `it suffers ${n} damage`;
  log(`${o.name}: ${N}, ${n > 5 ? '' : `D6 = ${r}, `}${m}`);
  if (ok) {
    if (n < 6) o.mwD = n + 1;
    if (F) F.bn = { n: N, d: b.v ? -n : n };
    else ((D().fx.boon = D().fx.boon || [])[b.i] = [N, n, o.id]);
    return true;
  }
  if (F) F.log.push(`${N}: D6 = ${r}, ${m}.`);
  if (r === n) return true;
  if (!F) {
    hurt(o, n, N);
    return true;
  }
  F.dmg[b.i] += n;
  if ((b.i ? +D().dW : +D().aW) - F.dmg[b.i] <= 0) {
    F.done = true;
    F.pick = null;
    t.st = 'fight';
  }
  return true;
}
/* ---------- Slice the Veil ---------- */
const mwSetup = () =>
  [0, 1]
    .filter(s => isMw(s) && !gbNpo(s))
    .map(s => {
      const o = g().ops[s].find(x => x.tpl === 'mwwt' && !x.inc && isTeamOp(x));
      return o ? `<div class="box" style="border-color:${col(s)}"><h3 style="color:${col(s)}">${esc(pname(s))}: where does ${esc(o.name)} start?${nib('Slice the Veil', s)}</h3><div class="acts">${[0, 1].map(w => `<button data-a="f:mwwa" data-s="${s}" data-v="${w}" class="${!!o.away === !!w ? 'on' : ''}" aria-pressed="${!!o.away === !!w}">${w ? 'In the warp<i>beside the killzone</i>' : 'In the killzone<i>set up as normal</i>'}</button>`).join('')}</div></div>` : '';
    })
    .join('');
function mwWarp(a, o) {
  if (g().tp === 1) return `<h4 class="ask">${esc(o.name)} is in the warp: place your Warp marker${nib('Slice the Veil', a.s)}</h4><p class="sm">Wholly within your territory. Then ${esc(o.name)} is expended. It arrives in the second Turning Point.</p><div class="row"><button class="pri" data-a="f:mwmk">Warp marker placed, expend ${esc(o.name)}</button></div>`;
  return `<h4 class="ask">${esc(o.name)} arrives from the warp${nib('Slice the Veil', a.s)}</h4><p class="sm">Set it up wholly within your drop zone${((g().mwW || [])[a.s] && ', or wholly within your territory contesting your Warp marker') || ''}. Afterwards no more than two actions and 4" of movement in this activation.</p><div class="fch2">${['E', 'C'].map(v => `<button data-a="f:mwar" data-v="${v}"><b>${ordSym(v)} Set up with ${ORDN[v]}</b><span>${v === 'E' ? 'All actions allowed.' : 'No Charge, no Shoot (except Silent weapons).'}</span></button>`).join('')}</div>`;
}
function mwClick(k, t) {
  const G = g(),
    a = G.act,
    o = a && actOp(),
    s = +t.dataset.s,
    v = t.dataset.v;
  switch (k) {
    case 'mwwa': {
      const x = G.step === 'pre-deploy' && isMw(s) && G.ops[s].find(y => y.tpl === 'mwwt');
      if (!x) return false;
      push();
      if (v === '1') {
        x.away = 'in the warp';
        delete x.at;
      } else delete x.away;
      log(`${x.name} starts ${v === '1' ? 'in the warp' : 'in the killzone'}`);
      return true;
    }
    case 'mwmk':
      if (!o || !o.away) return false;
      push();
      (G.mwW = G.mwW || [0, 0])[a.s] = 1;
      log(`${o.name}: Warp marker placed, expended`);
      endAct();
      return true;
    case 'mwar':
      if (!o || !o.away || G.tp < 2) return false;
      push();
      delete o.away;
      o.order = v;
      (G.mwW = G.mwW || [0, 0])[a.s] = 0;
      Object.assign(a, { mwV: 1, ok: 1, cr: null });
      tokUse(o, 'mwob');
      log(`${o.name} arrives from the warp`);
      return true;
    case 'mwbo':
      if (!o || !isMw(a.s) || a.ca || a.mwB) return false;
      push();
      a.mwB = 1;
      a.mwI = a.acts.length;
      tokUse(o, 'mwbo');
      if (o.tpl === 'mwra') o.ape = {};
      log(o.name + ': BOOST');
      return true;
    case 'mwna':
      if (a || G.turn !== s || !isMw(s)) return false;
      push();
      passTurn(s);
      return true;
    case 'mwbn':
      return !!(a && a.atk) && mwBoonDo(a.atk, v);
  }
  return false;
}

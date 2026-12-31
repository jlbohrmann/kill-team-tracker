/* teams/blooded: Blooded: datacards, ploys, equipment; Blooded tokens, Gaze of the Gods, Stimms, Enforce, Bitter and Explosive Demise */
addTeam('blooded', {
  brief: 1,
  data: {
    arch: ['Seek & Destroy', 'Infiltration'],
    about: 'Traitor guardsmen who seek the favour of the dark gods. Blooded tokens, gained through death on both sides, make single operatives more accurate.',
    size: 14,
    cnt: { bden: 2, bdog: 2 },
    sel: '1 Chieftain, 9 operatives from the first list and 4 selections of Troopers, Enforcer and Ogryn (the last two count as two selections each). Only Troopers can be taken more than once. No more than three Gunners and Sharpshooters together, no more than one plasma weapon.',
    grp: [[['bdgu', 'bdsh'], 3, 'No more than three Gunners and Sharpshooters together.']],
    loMax: [[['Plasma pistol', 'Plasma gun'], 1, 'only one plasma weapon']],
    ops: [
      {
        k: 'bdch', n: 'Traitor Chieftain', apl: 2, mv: 6, sv: 5, w: 8, base: 25, lead: 1, must: 1, lo: [[['Autopistol', 'Laspistol'], ['Chainsword', 'Power weapon']], [['Bolt pistol'], ['Chainsword']], [['Boltgun'], ['Bayonet']], [['Plasma pistol'], ['Improvised blade']]], wp: [['Autopistol', 'R', 4, 3, 2, 3, 'Range 8"'], ['Bolt pistol', 'R', 4, 3, 3, 4, 'Range 8"'], ['Boltgun', 'R', 4, 3, 3, 4, ''], ['Laspistol', 'R', 4, 3, 2, 3, 'Range 8"'], ['Plasma pistol (standard)', 'R', 4, 3, 3, 5, 'Range 8", Piercing 1'], ['Plasma pistol (supercharge)', 'R', 4, 3, 4, 5, 'Range 8", Hot, Lethal 5+, Piercing 1'], ['Bayonet', 'M', 3, 3, 2, 3, ''], ['Chainsword', 'M', 4, 3, 4, 5, ''], ['Improvised blade', 'M', 4, 3, 2, 3, ''], ['Power weapon', 'M', 4, 3, 4, 6, 'Lethal 5+']],
        ab: [
          ['Blooded Icon', 'Once per Turning Point, when one of your operatives with a Blooded token is incapacitated within 6" of it, you regain that token.'],
          ['Lead With Strength', 'While it has a Blooded token or is wholly within the territory of your opponent, it counts as under the Gaze of the Gods.'],
        ],
      },
      {
        k: 'bdbr', n: 'Traitor Brimstone Grenadier', apl: 2, mv: 6, sv: 5, w: 7, base: 25, gren: ['frag', 'krak'], wp: [['Diabolyk bomb', 'R', 4, 3, 4, 3, 'Range 6", Blast 2", Devastating 2, Limited 1, Heavy (Reposition only), Piercing 1, Saturate'], ['Lasgun', 'R', 4, 4, 2, 3, ''], ['Bayonet', 'M', 3, 4, 2, 3, '']],
        ab: [
          ['Grenadier', 'It can use frag and krak grenades without using up those of the equipment, with a Hit stat 1 better.'],
          ['Explosive Demise', 'When it is incapacitated you can roll two D6, or one if it is within enemy control range. With a 4+ each operative visible to and within 2" of it suffers D3+2 damage, or D6+2 if it has not used its diabolyk bomb in this battle.'],
        ],
      },
      {
        k: 'bdbu', n: 'Traitor Butcher', apl: 2, mv: 6, sv: 5, w: 8, base: 25, wp: [['Power weapon & cleaver', 'M', 4, 3, 4, 6, 'Ceaseless, Lethal 5+, Blood Offering']],
        ab: [
          ['Unholy Sustenance', 'When it incapacitates the enemy operative in a fight, also when it retaliates, it regains up to D3 lost wounds.'],
          ['Blood Offering', 'The first critical strike with this weapon in a fight, also when it retaliates, gives you one Blooded token.'],
        ],
      },
      {
        k: 'bdco', n: 'Traitor Commsman', apl: 2, mv: 6, sv: 5, w: 7, base: 25, wp: [['Lasgun', 'R', 4, 4, 2, 3, ''], ['Bayonet', 'M', 3, 4, 2, 3, '']],
        ab: [
          ['Signal (1AP)', 'SUPPORT. One other of your operatives (not the Ogryn) visible to and within 6" of it has +1 APL until the end of its next activation. Not within enemy control range.'],
          ['Sacrilegious Actuation (1AP)', 'You gain one Blooded token. Only while it has a Blooded token itself. Not within enemy control range.'],
        ],
      },
      {
        k: 'bdcp', n: 'Traitor Corpseman', apl: 2, mv: 6, sv: 5, w: 7, base: 25, wp: [['Lasgun', 'R', 4, 4, 2, 3, ''], ['Bayonet', 'M', 3, 4, 2, 3, ''], ['Stimm needle', 'M', 3, 5, 1, 4, 'Lethal 5+']],
        ab: [
          ['Regular Dosage', 'If it is deployed, one other of your operatives has Enraged or Fortified for the battle, selected at the end of the selection.'],
          ['Stimms (1AP)', 'One of your operatives within its control range is Rejuvenated (it regains up to 2D3 lost wounds) or has Enraged (melee weapons have Relentless) or Fortified (damage of 3 or more is 1 lower on a D6 of 5+) for the battle. Each of the three only once per operative and battle. Not within enemy control range.'],
        ],
      },
      {
        k: 'bden', n: 'Traitor Enforcer', apl: 2, mv: 6, sv: 4, w: 9, base: 32, wp: [['Bolt pistol', 'R', 4, 3, 3, 4, 'Range 8"'], ['Power fist', 'M', 4, 4, 5, 7, 'Brutal']],
        ab: [
          ['Gruelling Disciplinarian', 'When one of your operatives is activated within 6" of it, you can ignore the changes to its stats from being injured in this activation, also those of its weapons.'],
          ['Enforce (1AP)', 'One other of your operatives visible to and within 3" of it performs a free 1AP action, in which it moves no more than 2". A Commsman cannot perform Signal or Sacrilegious Actuation with it. Not within enemy control range.'],
        ],
      },
      {
        k: 'bdfl', n: 'Traitor Flenser', apl: 2, mv: 6, sv: 5, w: 7, base: 25, wp: [['Skinning blades', 'M', 4, 3, 3, 4, 'Ceaseless, Stalk']],
        ab: [
          ['Stalk', 'When it fights or retaliates with Light or Heavy terrain within its control range, its skinning blades have Lethal 5+.'],
          ['Wretched', 'It can Charge with a Conceal order. If it is incapacitated in a fight, it strikes with one of its successes that are left before it is removed.'],
        ],
      },
      {
        k: 'bdgu', n: 'Traitor Gunner', apl: 2, mv: 6, sv: 5, w: 7, base: 25, slots: 3, lo: [[['Flamer', 'Grenade launcher', 'Meltagun', 'Plasma gun']]], loMax: ['Flamer', 'Grenade launcher', 'Meltagun', 'Plasma gun'].map(n => [[n], 1, `only one Gunner with the ${n.toLowerCase()}`]), wp: [['Flamer', 'R', 4, 2, 3, 3, 'Range 8", Saturate, Torrent 2"'], ['Grenade launcher (frag)', 'R', 4, 4, 2, 4, 'Blast 2"'], ['Grenade launcher (krak)', 'R', 4, 4, 4, 5, 'Piercing 1'], ['Meltagun', 'R', 4, 4, 6, 3, 'Range 6", Devastating 4, Piercing 2'], ['Plasma gun (standard)', 'R', 4, 4, 4, 6, 'Piercing 1'], ['Plasma gun (supercharge)', 'R', 4, 4, 5, 6, 'Hot, Lethal 5+, Piercing 1'], ['Bayonet', 'M', 3, 4, 2, 3, '']],
      },
      {
        k: 'bdog', n: 'Traitor Ogryn', apl: 2, mv: 6, sv: 5, w: 16, base: 40, wp: [['Power maul & mutant claw', 'M', 4, 3, 5, 6, 'Rending, Shock']],
        ab: [
          ['Avalanche of Muscle', 'When it ends its move in a Charge, one enemy operative within its control range suffers D3 damage.'],
          ['Chem-enhanced', 'You can ignore changes to its APL stat, and Shock and Stun have no effect on it.'],
          ['Brute', 'With a Conceal order it cannot use Light terrain for cover, so it can be a target. It keeps its cover save.'],
          ['Slow-witted', 'Pick Up Marker and mission actions cost it 1 additional AP (not Breach and Operate Hatch).'],
        ],
      },
      {
        k: 'bdsh', n: 'Traitor Sharpshooter', apl: 2, mv: 6, sv: 5, w: 7, base: 25, wp: [['Long-las (mobile)', 'R', 4, 3, 3, 4, ''], ['Long-las (stationary)', 'R', 4, 2, 3, 3, 'Devastating 1, Heavy (Dash only), Silent'], ['Bayonet', 'M', 3, 4, 2, 3, '']],
        ab: [
          ['Camo Cloak', 'When it is shot at and can retain cover saves, it retains one more. Not cumulative with improved cover saves from Vantage terrain.'],
          ['A Name Whispered In Blood', 'STRATEGIC GAMBIT in the first Turning Point: select an enemy operative. When the Sharpshooter shoots it, it counts as having a Blooded token and being under the Gaze of the Gods.'],
        ],
      },
      { k: 'bdth', n: 'Traitor Thug', apl: 2, mv: 6, sv: 4, w: 7, base: 25, wp: [['Heavy club', 'M', 4, 3, 4, 4, 'Brutal']], ab: [['Tough', 'Normal Dmg of 3 or more inflicts 1 less on it. Not cumulative with Fortified.']] },
      {
        k: 'bdts', n: 'Traitor Trench Sweeper', apl: 2, mv: 6, sv: 4, w: 9, base: 25, wp: [['Shotgun', 'R', 4, 3, 3, 3, 'Range 6"'], ['Bayonet & shield', 'M', 3, 3, 2, 3, 'Shield']],
        ab: [
          ['Shield', 'When it fights or retaliates with the bayonet & shield, each of its blocks can block two unresolved successes.'],
          ['Shielding', 'When it is activated you can decide: until its next activation its Move stat is 2" lower, and you can re-roll any of its defence dice.'],
        ],
      },
      { k: 'bdtr', n: 'Traitor Trooper', apl: 2, mv: 6, sv: 5, w: 7, base: 25, multi: 1, grpA: 1, wp: [['Lasgun', 'R', 4, 4, 2, 3, ''], ['Bayonet', 'M', 3, 4, 2, 3, '']], ab: [['Group Activation', 'After its activation another ready Trooper is activated before your opponent, but never more than two in succession.']] },
    ],
    fac: [
      ['Blooded', 'You gain a Blooded token in each Ready step, when the first enemy operative of a Turning Point is incapacitated, and when the first of your operatives is incapacitated within 6" of an enemy operative. STRATEGIC GAMBIT: assign your tokens, no more than one for each operative; an operative with a token has Accurate 1.'],
      ['Gaze of the Gods', 'If four or more of your operatives in the killzone have a Blooded token when you use that gambit, one of them is under the Gaze of the Gods until the end of the Turning Point: the normal success that it retains with Accurate 1 can be a critical one.'],
    ],
    ploys: [
      ['Glory Kill', 'S', 'Select an enemy operative. Your operatives that shoot, fight or retaliate against it have Ceaseless, or Relentless if they have a Blooded token.'],
      ['Reckless Aspirant', 'S', 'Your operatives wholly within the territory of your opponent: without a Blooded token they have Accurate 1 when they shoot or fight, with one their weapons have Punishing.'],
      ['Malevolent Grit', 'S', 'When one of your operatives with a Blooded token, or wholly within the territory of your opponent, is shot at, you can re-roll one defence dice.'],
      ['Bitter Demise', 'S', 'When one of your operatives is incapacitated, roll a D3 before it is removed. A 3 (2 or 3 if it had a Blooded token) inflicts that much damage on one enemy operative visible to and within 2" of it.'],
      ['Callous Disregard', 'F', 'Your operatives within the control range of an enemy do not prevent it from being the target of this Shoot action. Each attack dice that you discard as a fail inflicts damage equal to its result on one of your operatives within control range of the target.', 'When your operative shoots and you select a valid target.'],
      ['Moment of Repute', 'F', 'It has +1 APL until the end of this activation.', 'In the activation of your operative under the Gaze of the Gods, before or after an action.'],
      ['Reward Earned', 'F', 'You gain one Blooded token.', 'When an operative of yours with a Blooded token incapacitates an enemy operative within 2" of it.'],
      ['Dark Favour', 'F', 'Another of your operatives visible to and within 3" of it becomes the target instead, even if it could not be selected as normal. It is only in cover or obscured if the first one was.', 'When an operative of yours with a Blooded token is selected as the target of a shot or to be fought against, not with Blast or Torrent.'],
    ],
    eq: [
      ['Chaos Sigil', 'The ploy Reward Earned costs you 0CP.'],
      ['Sinister Trophies', 'Enemy operatives that shoot, fight or retaliate against an operative of yours with a Blooded token within 2" of them cannot re-roll attack dice with a result of 1.'],
      ['Symbols of Bloody Worship', 'When one of your operatives ends an action in which it has inflicted damage on enemy operatives, and it was not incapacitated, it regains 1 lost wound.'],
      ['Wicked Blades', 'Bayonets, bayonet & shield and improvised blades inflict 1 more damage, Normal and Critical.'],
    ],
  },
  tokens: [
    { k: 'bdtk', n: 'Blooded', t: 'Its weapons have Accurate 1.', sym: 'drop', col: '#ff5a4d', on: 'own', c: 'R' },
    { k: 'bdgz', n: 'Gaze of the Gods', t: 'Until the end of the Turning Point: the success of Accurate 1 can be a critical one.', sym: 'eye', col: '#ff5a4d', on: 'own', tp: 1, c: 'R' },
    { k: 'bdgk', n: 'Glory Kill', t: 'Blooded have Ceaseless against it, Relentless with a Blooded token.', sym: 'skull', col: '#ff7d72', on: 'foe', tp: 1, bad: 1, c: 'S' },
    { k: 'bdnm', n: 'A Name Whispered In Blood', t: 'The Sharpshooter shoots it as if under the Gaze of the Gods, for the whole battle.', sym: 'aim', col: '#c79bff', on: 'foe', bad: 1, c: 'A' },
    { k: 'bdra', n: 'Enraged', t: 'Stimm: melee weapons have Relentless for the battle.', sym: 'fang', col: '#ff9a4d', on: 'own', c: 'A', kw: 'ta|blooded|bdcp|1' },
    { k: 'bdfo', n: 'Fortified', t: 'Stimm: damage of 3 or more is 1 lower on a D6 of 5+, for the battle.', sym: 'cross', col: '#8fd0ff', on: 'own', c: 'A', kw: 'ta|blooded|bdcp|1' },
    { k: 'bdsd', n: 'Shielding', t: 'Until its next activation: Move 2" lower, re-roll any defence dice.', sym: 'shield', col: '#c9d6e0', on: 'own', op: ['bdts'], c: 'A', ab: 1 },
    { k: 'bdbo', wp: 'Diabolyk bomb', n: 'Diabolyk Bomb', t: 'Limited 1: this weapon cannot be used again in this battle.', sym: 'DB', col: '#ffb36b', on: 'own', op: ['bdbr'], used: 1, c: 'W', ab: 1 },
  ],
  MOM: {
    'Callous Disregard': { at: 'target', by: 'a', m: 's' },
    'Moment of Repute': { at: 'act', keep: 1, if: (a, o) => (a.ca || a.int ? NOCA : bdGaze(o) || (o.tpl === 'bdch' && bdTk(o)) || o.tpl === 'bdch' ? '' : 'Only under the Gaze of the Gods') },
    'Reward Earned': { at: 'kill', op: (o, s) => bdTk(atkOp(s) || {}) },
    'Dark Favour': { at: 'target', by: 'd', if: () => (!bdTk(dOp(1) || {}) ? 'Only for an operative with a Blooded token' : D().mode === 'shoot' && (rl(D().aw, 'blast') || rl(D().aw, 'tor')) ? 'Not against Blast or Torrent' : atkSwap('Dark Favour').length ? '' : 'No other operative left') },
  },
  SWAP: { 'Dark Favour': { t: 'Another BLOODED operative visible to and within 3" of', l: s => ownOps(s) } },
  XR: { 'Blood Offering': 'The first critical strike with this weapon in a fight gives your team one Blooded token.', Stalk: 'Lethal 5+ if Light or Heavy terrain is within control range of this operative.' },
  UACT: { bdco: [['bdsi', 'Signal'], ['bdsa', 'Sacrilegious Actuation']], bdcp: [['bdst', 'Stimms']], bden: [['bdef', 'Enforce']] },
  UAX: {
    bdsi: { to: (a, o) => ownOps(a.s).filter(x => x !== o && x.tpl !== 'bdog'), do: (a, o, x) => (aplUp(x, 'Signal'), `${x.name}: +1 APL`) },
    bdsa: { why: (a, o) => (bdTk(o) ? '' : 'it has no Blooded token'), do: a => bdGain(a.s, 1) },
    bdst: { to: a => ownOps(a.s).filter(x => bdDose(x).length), do: (a, o, x) => (opsAsk(a.s, 'Stimms', { cur: x.id }), x.name) },
    bdef: { to: (a, o) => ownOps(a.s).filter(x => x !== o), do: (a, o, x) => (tmFree(a.s, x, 'Enforce', {}), `${x.name} performs a free action`) },
  },
  GRENS: { bdbr: /^(frag|krak)/i },
  LASTACT: { Enforce: { team: 'blooded', ploy: 1, live: 1, no: ['ua:bdsi', 'ua:bdsa'], t: () => 'one free 1AP action, in which it moves no more than 2".' } },
  HARM: {
    bdbi: { n: 'Bitter Demise', i: 'tp|blooded|Bitter Demise', t: 'A D3 for one enemy operative visible to and within 2" of it: 3 (or 2 with a Blooded token) inflicts that much damage.', who: 'foe', d: 3, hit: (p, s, o, r) => (r > (p.tk ? 1 : 2) ? harmDo(p, s, o, r) : `D3 = ${r}, no effect`) },
    bde3: { n: 'Explosive Demise', i: 'ta|blooded|bdbr|1', t: 'Each operative visible to and within 2" of it suffers D3+2 damage.', who: 'other', many: 1, d: 3, p: 2 },
    bde6: { n: 'Explosive Demise, with the bomb', i: 'ta|blooded|bdbr|1', t: 'Each operative visible to and within 2" of it suffers D6+2 damage.', who: 'other', many: 1, d: 6, p: 2 },
    bdav: { n: 'Avalanche of Muscle', i: 'ta|blooded|bdog|0', t: 'One enemy operative within its control range suffers D3 damage.', who: 'foe', d: 3, act: 1 },
    bdcd: { n: 'Callous Disregard', i: 'tp|blooded|Callous Disregard', t: 'One of your operatives within control range of the target suffers the damage of this fail.', who: 'own', no: 'Nobody within control range', hit: (p, s, o) => harmDo(p, s, o, p.v) },
  },
  OPSQ: {
    Blooded: { t: 'Which operatives get a Blooded token? No more than one each.', all: 1, if: (s, o) => !bdTk(o) && bdPool(s) > 0, do: (s, o) => (g().bdP[s]--, tokOn(o, 'bdtk', 'Accurate 1')) },
    'Gaze of the Gods': { t: 'Which operative with a Blooded token is under the Gaze of the Gods until the end of the Turning Point?', max: 1, if: (s, o) => bdTk(o), do: (s, o) => tokOn(o, 'bdgz', 'under the Gaze of the Gods') },
    'Glory Kill': { t: 'Which enemy operative?', who: 'foe', max: 1, do: (s, o) => tokOn(o, 'bdgk', 'Ceaseless against it, Relentless with a Blooded token') },
    Stimms: { t: 'Which Stimm?', max: 1, opts: (s, o) => bdDose(o), do: (s, o, p, v) => bdStimm(o, v) },
    'Regular Dosage': { t: 'Which other operative has a Stimm for the battle?', max: 1, if: (s, o) => o.tpl !== 'bdcp', opts: (s, o) => bdDose(o).filter(x => x[0] !== 'j'), do: (s, o, p, v) => bdStimm(o, v) },
  },
  FREEFX: { 'blooded:Gaze of the Gods': [['s', 'a', { wr: { acc: 1 }, n2c: 1 }], ['f', 'ad', { wr: { acc: 1 }, n2c: 1 }]] },
  rules: [
    { n: 'Blooded', m: 's', r: 'a', if: c => bdTk(c.o) || bdName(c), fx: { wr: { acc: 1 } } },
    { n: 'Blooded', m: 'f', r: 'ad', if: c => bdTk(c.o), fx: { wr: { acc: 1 } } },
    { n: 'Gaze of the Gods', m: 's', r: 'a', if: c => bdGaze(c.o) || bdName(c), fx: { n2c: 1 } },
    { n: 'Gaze of the Gods', m: 'f', r: 'ad', if: c => bdGaze(c.o), fx: { n2c: 1 } },
    { n: 'Glory Kill', m: 's', r: 'a', if: c => hasTok(c.x, 'bdgk'), fx: c => ({ wr: bdTk(c.o) ? { rel: 1 } : { cea: 1 } }) },
    { n: 'Glory Kill', m: 'f', r: 'ad', if: c => hasTok(c.x, 'bdgk'), fx: c => ({ wr: bdTk(c.o) ? { rel: 1 } : { cea: 1 } }) },
    { n: 'Reckless Aspirant', key: 'bdre', m: 'sf', r: 'a', ploy: 1, ask: 'it is wholly within the territory of your opponent', fx: c => (bdTk(c.o) ? { wr: { pun: 1 } } : c.o.tpl === 'bdch' ? { wr: { acc: 1 }, n2c: 1 } : { wr: { acc: 1 } }) },
    { n: 'Reckless Aspirant', key: 'bdre', m: 'f', r: 'd', ploy: 1, if: c => bdTk(c.o), ask: 'it is wholly within the territory of your opponent', fx: { wr: { pun: 1 } } },
    { n: 'Malevolent Grit', m: 's', r: 'd', ploy: 1, ask: c => (bdTk(c.o) ? '' : 'it is wholly within the territory of your opponent'), fx: { rr: ['bdmg', 'one'] } },
    { n: 'Sinister Trophies', key: 'bdsn', m: 's', r: 'd', eq: 1, if: c => bdTk(c.o), ask: 'the enemy operative is within 2"', fx: { norr1: 1 } },
    { n: 'Sinister Trophies', m: 'f', r: 'ad', eq: 1, if: c => bdTk(c.o), fx: { norr1: 1 } },
    { n: 'Wicked Blades', m: 'f', r: 'ad', eq: 1, wp: '^(bayonet|improvised blade)', fx: { dmg: [1, 1] } },
    { n: 'Enraged', m: 'f', r: 'ad', if: c => hasTok(c.o, 'bdra'), fx: { wr: { rel: 1 } } },
    { n: 'Fortified', m: 'sf', r: 'ad', if: c => (!c.shoot || !!c.side) && hasTok(c.o, 'bdfo') && c.o.tpl !== 'bdth', fx: { drn: ['Fortified', 3, 5] } },
    { n: 'Tough', m: 'sf', r: 'ad', op: ['bdth'], if: c => !c.shoot || !!c.side, fx: { less: [3, 1, 0] } },
    { n: 'Stalk', m: 'f', r: 'ad', op: ['bdfl'], ask: 'Light or Heavy terrain is within its control range', fx: { wr: { leth: 5 } } },
    { n: 'Wretched', m: 'f', r: 'a', op: ['bdfl'], fx: { fan: 1 } },
    { n: 'Wretched', m: 'f', r: 'd', op: ['bdfl'], fx: { fan: 1 } },
    { n: 'Chem-enhanced', m: 'f', r: 'ad', op: ['bdog'], if: c => !!c.xw.r.sho, fx: { nosho: 1 } },
    { n: 'Brute', m: 's', r: 'd', op: ['bdog'], if: c => c.d.cond.tord === 'C', fx: { fsl: 1 } },
    { n: 'Camo Cloak', m: 's', r: 'd', op: ['bdsh'], fx: { cov: 1 } },
    { n: 'Shield', m: 'f', r: 'ad', op: ['bdts'], wp: 'shield', fx: { bl2: 1 } },
    { n: 'Shielding', m: 's', r: 'd', op: ['bdts'], if: c => hasTok(c.o, 'bdsd'), fx: { rr: ['bdsd', 'any'] } },
  ],
  gambits: [
    { k: 'bdbl', n: 'Blooded', if: s => bdPool(s) > 0, t: s => `You have ${bdPool(s)} Blooded token${bdPool(s) > 1 ? 's' : ''} to assign.`, lab: 'Assign tokens', do: s => (opsAsk(s, 'Blooded'), 'tokens are assigned') },
    { k: 'bdga', n: 'Gaze of the Gods', if: s => ownOps(s).filter(bdTk).length > 3 && !ownOps(s).some(o => hasTok(o, 'bdgz')), t: 'Four or more operatives have a Blooded token: one of them is under the Gaze of the Gods.', pick: s => opPick(ownOps(s).filter(bdTk)), do: (s, v) => tokOn(opAt(s, v), 'bdgz', opAt(s, v).name + ' is under the Gaze of the Gods') },
    { k: 'bdna', n: 'A Name Whispered In Blood', op: ['bdsh'], tp: [1], t: 'Which enemy operative? The Sharpshooter shoots it as if under the Gaze of the Gods.', pick: s => opPick(foeOps(s)), do: (s, v) => { const x = foeOps(s).find(y => y.id == v); return `${x.name}: ${tokOn(x, 'bdnm', 'named in blood')}`; } },
  ],
  btns: [
    { k: 'bdgd', n: 'Gruelling Disciplinarian', tog: { on: a => a.bdgd, set: (a, o, s, v) => (a.bdgd = v ? 1 : 0) }, if: (a, o, s) => ownAct(a) && isInj(o) && !!opTpl(s, 'bden'), lab: 'Activated within 6" of the Enforcer: ignore being injured' },
    { k: 'bdsd', n: 'Shielding', op: ['bdts'], per: 'act', if: (a, o) => ownAct(a) && !a.acts.length && !hasTok(o, 'bdsd'), lab: 'Shielding until its next activation: Move −2", re-roll any defence dice', do: (a, o) => tokOn(o, 'bdsd', 'Move 2" lower, re-roll any defence dice') },
    { k: 'bdav', n: 'Avalanche of Muscle', op: ['bdog'], if: a => justCh(a) && !a.bdav, lab: 'Avalanche of Muscle: D3 damage on one enemy operative', do: (a, o) => { a.bdav = 1; harmAsk('bdav', a.s, o); return ''; } },
  ],
  hints: [
    { n: 'Blooded', if: (a, o) => bdTk(o) && !a.int, t: (a, o) => (bdGaze(o) ? 'Accurate 1, and that success can be a critical one.' : 'its weapons have Accurate 1.') },
    { n: 'Wretched', op: ['bdfl'], if: (a, o) => !a.ca && o.order === 'C', t: 'it can Charge with a Conceal order.' },
  ],
  hooks: {
    ready: () => {
      [0, 1].filter(isBd).forEach(s => {
        bdGain(s, 1);
        if (g().tp === 1 && opTpl(s, 'bdcp')) opsAsk(s, 'Regular Dosage');
      });
    },
    start: (a, o) => {
      if (o.tpl === 'bdts' && !a.ca && !a.int) tokGive(o, 'bdsd', 0);
    },
    chgC: (a, o) => (o.tpl === 'bdfl' ? 'Wretched' : ''),
    mvDn: (s, o) => (hasTok(o, 'bdsd') ? [['Shielding', 2]] : []),
    injIgn: (s, o) => (isBd(s) && g().act && g().act.id == o.id && g().act.bdgd ? 'Gruelling Disciplinarian' : ''),
    noApl: (a, o) => o.tpl === 'bdog',
    less: (a, o, k, c) => (o.tpl === 'bdog' && MISO.test(k) ? [c + 1] : null),
    apl: (a, o) => (a && isBd(a.s) && a.id == o.id && fpOn(a, 'Moment of Repute') ? [['F', 'Moment of Repute', 1, 'until the end of this activation']] : []),
    freeP: (s, x) => isBd(s) && x.n === 'Reward Earned' && eqHas(s, 'Chaos Sigil'),
    ploy: (s, n, back, a) => {
      if (!isBd(s)) return;
      if (n === 'Glory Kill') back ? foeOps(s).forEach(o => tokGive(o, 'bdgk', 0)) : opsAsk(s, 'Glory Kill');
      if (n === 'Reward Earned') bdGain(s, back ? -1 : 1);
      if (n === 'Callous Disregard' && a && a.atk) a.atk.bdcd = back ? 0 : 1;
    },
    shot: (att, o, as, ds, A, X, t) => {
      const a = g().act;
      if (!a || !isBd(as) || !att || !isTeamOp(att)) return;
      if (X && X.dmg > 0 && as !== ds) a.bdh = 1;
      if (t && t.bdcd) failVals(0).forEach(v => harmAsk('bdcd', as, null, { v, txt: `A fail with a ${v}:` }));
    },
    fought: (F, A0, D0) => {
      const d = D(),
        a = g().act;
      if (a && isBd(d.as) && F.dmg[1] > 0) a.bdh = 1;
      [[A0, D0, 0, d.as], [D0, A0, 1, d.ds]].forEach(([o, x, i, s]) => {
        if (!o || !x || !isBd(s) || o.tpl !== 'bdbu') return;
        if (F.log.some(l => l.s === i && l.k === 'c' && l.d > 0) && (i ? d.dw : d.aw).n) log(`${o.name}: ${bdGain(s, 1)}`);
        if ((x.inc || !x.w) && !o.inc && o.w && o.w < o.mw && a) d3Add(a, { k: 'bdun', d: 3, id: o.id, lab: 'Unholy Sustenance: D3 lost wounds regained' });
      });
    },
    fired: a => {
      if (!a || !a.bdh) return;
      const o = opAt(a.s, a.id);
      delete a.bdh;
      if (isBd(a.s) && eqHas(a.s, 'Symbols of Bloody Worship') && o && !o.inc && isTeamOp(o) && heal(o, 1)) log(`${o.name}: Symbols of Bloody Worship, 1 wound regained`);
    },
    d3: d3Hook({
      bdun: (a, x, r) => `Unholy Sustenance: ${x.name} regains ${heal(x, r)} wounds`,
      bdre: (a, x, r) => `Rejuvenated: ${x.name} regains ${heal(x, r)} wounds`,
    }),
    inc: (s, o) => {
      [0, 1].filter(isBd).forEach(t => {
        if (t !== s) {
          if (onceTP(t, 'bdk1') === g().tp) return;
          onceDo(t, 'bdk1');
          log(`${pname(t)}: ${bdGain(t, 1)}`);
          return;
        }
        if (!isTeamOp(o)) return;
        if (onceTP(t, 'bdk2') !== g().tp) tmAskQ(t, 'bdin', 'Blooded', { op: o.id });
        if (bdTk(o) && opTpl(t, 'bdch') && onceTP(t, 'bdic') !== g().tp) tmAskQ(t, 'bdic', 'Blooded Icon', { op: o.id });
        if (ployOn(t, 'Bitter Demise')) harmAsk('bdbi', t, o, { tk: bdTk(o) ? 1 : 0, txt: `${o.name} is incapacitated.` });
        if (o.tpl === 'bdbr') tmAskQ(t, 'bdex', 'Explosive Demise', { op: o.id });
      });
    },
    ...pendH({
      bdin: ynH(p => `Was ${opAt(p.s, p.op).name} incapacitated within 6" of an enemy operative?`, 'Yes: gain a Blooded token', 'No', (p, y) => y && onceTP(p.s, 'bdk2') !== g().tp && (onceDo(p.s, 'bdk2'), log(`${pname(p.s)}: ${bdGain(p.s, 1)}`))),
      bdic: ynH(p => `Was ${opAt(p.s, p.op).name} within 6" of the Chieftain?`, 'Yes: regain its token', 'No', (p, y) => y && onceTP(p.s, 'bdic') !== g().tp && (onceDo(p.s, 'bdic'), log(`${pname(p.s)}: Blooded Icon, ${bdGain(p.s, 1)}`))),
      bdex: {
        h: (p, b) => `<h3 style="color:${col(p.s)}">Explosive Demise${nib('Explosive Demise', p.s)}</h3><p class="sm">Two D6, or one if it was within enemy control range. It needs a 4+.</p><div class="acts">${b('2', '🎲 Roll 2D6', 'pri')}${b('1', '🎲 Roll 1D6')}${b('y', 'Real dice: 4+')}${b('n', 'No 4+, or not used')}</div>`,
        do: (p, v) => {
          const R = v === '2' ? [d6(), d6()] : v === '1' ? [d6()] : [],
            ok = v === 'y' || R.some(r => r > 3),
            o = opAt(p.s, p.op);
          log(`Explosive Demise: ${R.length ? R.join(', ') + ', ' : ''}${ok ? 'it explodes' : 'no effect'}`);
          if (ok) harmAsk((o.lim || {})['Diabolyk bomb'] ? 'bde3' : 'bde6', p.s, o);
        },
      },
    }),
  },
});
/* ================= CODE ================= */
/* G.bdP[s] = Blooded tokens that are not assigned;   a.bdgd = the Enforcer is near;   a.bdh = damage was inflicted in the action going on */
const isBd = s => isT(s, 'blooded') && !gbNpo(s);
const bdTk = o => hasTok(o, 'bdtk');
const bdPool = s => ((g() || {}).bdP || [])[s] || 0;
/* under the Gaze of the Gods; the Chieftain with a token always is */
const bdGaze = o => hasTok(o, 'bdgz') || (!!o && o.tpl === 'bdch' && bdTk(o));
const bdName = c => !!c.o && c.o.tpl === 'bdsh' && hasTok(c.x, 'bdnm');
function bdGain(s, n) {
  const G = g();
  G.bdP = G.bdP || [0, 0];
  G.bdP[s] = Math.max(0, G.bdP[s] + n);
  return `Blooded token gained (${G.bdP[s]} to assign)`;
}
/* Stimms that it did not have yet */
const bdDose = o => [!(o.did || {}).bdj && o.w < o.mw && ['j', 'Rejuvenated: up to 2D3 wounds'], !hasTok(o, 'bdra') && ['r', 'Enraged: Relentless in fights'], !hasTok(o, 'bdfo') && ['f', 'Fortified: less damage on a 5+']].filter(Boolean);
function bdStimm(o, v) {
  if (v === 'r') return tokOn(o, 'bdra', 'Enraged');
  if (v === 'f') return tokOn(o, 'bdfo', 'Fortified');
  o.did = Object.assign({}, o.did, { bdj: 1 });
  d3Add(g().act, { k: 'bdre', d: 3, n: 2, id: o.id, lab: `Rejuvenated: 2D3 for ${o.name}` });
  return 'Rejuvenated';
}
/* the last action was a Charge */
const justCh = a => !a.ca && !a.atk && (a.acts[a.acts.length - 1] || [])[0] === 'chg';

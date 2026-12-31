/* teams/imperial-navy-breacher: Imperial Navy Breachers: datacards, ploys, equipment; Breach and Clear, Attack / Defence Order, Blitz, C.A.T. Unit and Gheistskull */
const NBDR = ['nbca', 'nbgh'],
  NBSG = '^navis (heavy )?shotgun';
addTeam('imperial-navy-breacher', {
  ctl: [
    { n: 'Machine', op: ['nbca', 'nbgh'], me: -1 },
    { n: 'Lock It Down', if: s => alive(s).some(o => hasTok(o, 'nblk')), tok: 'nblk', me: 1, sel: 1 },
  ],
  brief: 1,
  data: {
    arch: ['Seek & Destroy', 'Security'],
    about: 'Armsmen who storm the corridors of enemy ships. Two of them can be activated in succession, their shotguns are deadly at close range.',
    size: 11,
    half: NBDR,
    halfT: 'C.A.T. Unit and Gheistskull count as half a selection each',
    sel: '1 Sergeant and 10 other selections. Only Armsmen can be taken more than once. Up to two Gunners with different weapons. C.A.T. Unit (only with a Surveyor) and Gheistskull (only with a Void-Jammer) count as half a selection each.',
    legal: R => {
      const n = k => R.some(r => r.tpl === k);
      return [n('nbca') && !n('nbsu') && ['A C.A.T. Unit needs a Surveyor', 0], n('nbgh') && !n('nbvj') && ['A Gheistskull needs a Void-Jammer', 0]].filter(Boolean);
    },
    ops: [
      {
        k: 'nbse', n: 'Navis Sergeant-At-Arms', apl: 2, mv: 6, sv: 4, w: 9, base: 25, lead: 1, must: 1, lo: [[['Navis shotgun'], ['Navis hatchet']], [['Bolt pistol', 'Heirloom autopistol'], ['Chainsword', 'Power weapon']]], wp: [['Bolt pistol', 'R', 4, 4, 3, 4, 'Range 8"'], ['Heirloom autopistol', 'R', 4, 3, 2, 4, 'Range 8", Lethal 5+'], ['Navis shotgun (close range)', 'R', 4, 3, 3, 3, 'Range 6"'], ['Navis shotgun (long range)', 'R', 4, 5, 1, 2, ''], ['Chainsword', 'M', 4, 3, 4, 5, ''], ['Navis hatchet', 'M', 3, 4, 3, 4, ''], ['Power weapon', 'M', 4, 3, 4, 6, 'Lethal 5+']],
        ab: [['Command Breach', 'While it is in the killzone, Attack Order and Defence Order cost 0CP. Once in each of its activations, before or after an action, you can place your Attack Order or Defence Order marker again, or change it into the other one. Not both.']],
      },
      {
        k: 'nbar', n: 'Navis Armsman', apl: 2, mv: 6, sv: 4, w: 8, base: 25, multi: 1, grpA: 1, wp: [['Navis shotgun (close range)', 'R', 4, 3, 3, 3, 'Range 6"'], ['Navis shotgun (long range)', 'R', 4, 5, 1, 2, ''], ['Navis hatchet', 'M', 3, 4, 3, 4, '']],
        ab: [['Group Activation', 'After its activation another ready Armsman is activated before your opponent, but never more than two in succession. Not while you use Breach and Clear.']],
      },
      {
        k: 'nbax', n: 'Navis Axejack', apl: 2, mv: 6, sv: 4, w: 8, base: 25, wp: [['Autopistol', 'R', 4, 4, 2, 3, 'Range 8"'], ['Power weapon', 'M', 4, 3, 4, 6, 'Lethal 5+']],
        ab: [['Emboldened', 'In a Turning Point in which it has charged: when an attack dice inflicts 3 or more damage on it, a D6 of 5+ lowers that damage by 1.']],
      },
      {
        k: 'nbca', n: 'Navis C.A.T. Unit', apl: 2, mv: 8, sv: 5, w: 5, base: 25, solo: 1, noKill: 1, wp: [],
        ab: [
          ['Machine', 'It can only perform Charge, Dash, Fall Back, Reposition and Spot, and no action (nor an activation) within control range of an enemy operative or once your Surveyor is incapacitated. The Turning Point can end while it is ready. It cannot retaliate, assist, climb or jump. With a Conceal order and in cover it cannot be a target from more than 2" away, whatever other rules say (Seek, Vantage terrain). It sees with every part of the model.'],
          ['Expendable', 'It is ignored for the Kill Op of your opponent, and for victory conditions and VP about operatives that escape, survive or are incapacitated.'],
          ['Spot (1AP)', 'Select an enemy operative visible to it. Until the end of the Turning Point, as long as it stays visible to it: your operatives have Seek Light against that operative, and it cannot be obscured. Not within enemy control range.'],
        ],
      },
      {
        k: 'nben', n: 'Navis Endurant', apl: 2, mv: 4, sv: 2, w: 11, base: 28, wp: [['Navis heavy shotgun (close range)', 'R', 4, 3, 3, 3, 'Range 6", Relentless'], ['Navis heavy shotgun (long range)', 'R', 4, 5, 1, 2, 'Relentless'], ['Shield bash', 'M', 3, 4, 1, 2, 'Brutal, Shield']],
        ab: [
          ['Breachwall', 'With an Engage order, while it is intervening: another of your operatives whose base touches it cannot be selected as a valid target. No effect if more than one of them touches it.'],
          ['Shield', 'When it fights or retaliates with the shield bash, each of its blocks can block two unresolved successes.'],
          ['Disengage', 'It can perform Fall Back for 1 less AP.'],
        ],
      },
      {
        k: 'nbgh', n: 'Navis Gheistskull', apl: 2, mv: 8, sv: 5, w: 5, base: 25, solo: 1, noKill: 1, wp: [],
        ab: [
          ['Machine', 'It can only perform Boost, Charge, Dash, Fall Back and Reposition. It cannot retaliate or assist. With a Conceal order and in cover it cannot be a target from more than 2" away, whatever other rules say (Seek, Vantage terrain).'],
          ['Expendable', 'It is ignored for the Kill Op of your opponent, and for victory conditions and VP about operatives that escape, survive or are incapacitated.'],
          ['Boost (1AP)', 'Its next Charge in this activation goes 4" further than its Move stat instead of 2". Once per battle, not in the first Turning Point.'],
        ],
      },
      {
        k: 'nbgr', n: 'Navis Grenadier', apl: 2, mv: 6, sv: 4, w: 8, base: 25, gren: ['frag', 'krak', 'stun'], wp: [['Demolition charge', 'R', 4, 3, 4, 6, 'Range 3", Blast 2", Heavy (Reposition only), Limited 1, Piercing 1, Saturate'], ['Navis shotgun (close range)', 'R', 4, 3, 3, 3, 'Range 6"'], ['Navis shotgun (long range)', 'R', 4, 5, 1, 2, ''], ['Navis hatchet', 'M', 3, 4, 3, 4, '']],
        ab: [['Grenadier', 'It can use frag, krak and stun grenades without using up those of the equipment. Its frag and krak grenades have a Hit stat 1 better.']],
      },
      {
        k: 'nbgu', n: 'Navis Gunner', apl: 2, mv: 6, sv: 4, w: 9, base: 28, slots: 2, lo: [[['Meltagun', 'Navis las-volley', 'Plasma gun']]], loMax: ['Meltagun', 'Navis las-volley', 'Plasma gun'].map(n => [[n], 1, `only one Gunner with the ${n}`]), wp: [['Meltagun', 'R', 4, 4, 6, 3, 'Range 6", Devastating 4, Piercing 2'], ['Navis las-volley (focused)', 'R', 5, 4, 4, 5, 'Heavy (Dash only), Rending'], ['Navis las-volley (sweeping)', 'R', 4, 4, 4, 5, 'Heavy (Dash only), Rending, Torrent 1"'], ['Plasma gun (standard)', 'R', 4, 4, 4, 6, 'Piercing 1'], ['Plasma gun (supercharge)', 'R', 4, 4, 5, 6, 'Hot, Lethal 5+, Piercing 1'], ['Gun butt', 'M', 3, 4, 2, 3, '']],
      },
      {
        k: 'nbha', n: 'Navis Hatchcutter', apl: 2, mv: 6, sv: 4, w: 8, base: 25, wp: [['Autopistol', 'R', 4, 4, 2, 3, 'Range 8"'], ['Chainfist', 'M', 4, 4, 5, 6, 'Brutal, Rending']],
        ab: [
          ['Weld Shut (1AP)', 'A closed hatchway within its control range: other operatives spend 1 additional AP to open it, until it is opened. The Hatchcutter itself is not affected. Not within enemy control range.'],
          ['Breach Point (1AP)', 'Place a Breach marker within its control range, as close as possible to a terrain feature within its control range. For every operative within 1" of it, the parts of that feature that are no more than 1" thick are Accessible. Not within enemy control range.'],
        ],
      },
      {
        k: 'nbsu', n: 'Navis Surveyor', apl: 2, mv: 6, sv: 4, w: 8, base: 25, wp: [['Navis shotgun (close range)', 'R', 4, 3, 3, 3, 'Range 6"'], ['Navis shotgun (long range)', 'R', 4, 5, 1, 2, ''], ['Navis hatchet', 'M', 3, 4, 3, 4, '']],
        ab: [
          ['Wayfind (1AP)', 'SUPPORT. One other of your operatives (no C.A.T. Unit or Gheistskull) visible to and within 6" of it or of your C.A.T. Unit has +1 APL until the end of its next activation. Not within enemy control range.'],
          ['Remote Control (1AP)', 'Your C.A.T. Unit performs a free action, in which it moves no more than 3". Not within enemy control range.'],
        ],
      },
      {
        k: 'nbvj', n: 'Navis Void-Jammer', apl: 2, mv: 6, sv: 4, w: 8, base: 25, wp: [['Gheistskull detonator', 'R', 4, 3, 3, 4, 'Blast 1", Lethal 4+, Limited 1, Silent, Stun, Detonate'], ['Navis shotgun (close range)', 'R', 4, 3, 3, 3, 'Range 6"'], ['Navis shotgun (long range)', 'R', 4, 5, 1, 2, ''], ['Navis hatchet', 'M', 3, 4, 3, 4, '']],
        ab: [
          ['Detonate', 'The Gheistskull detonator needs no valid target: your own Gheistskull is always the primary target, never in cover or obscured. Only while it is in the killzone.'],
          ['Interference Pulse (1AP)', 'An enemy operative visible to and within 8" of your Gheistskull: D6, +1 if it is a valid target for the Gheistskull. On a 3+ it has −1 APL until the end of its next activation. Not within enemy control range.'],
        ],
      },
    ],
    fac: [
      ['Void Armour', 'Shot at with Blast or Torrent (not with a sweeping profile): re-roll one defence dice, or up to two for the Grenadier. Devastating with a distance only affects your operatives if they are the target.'],
      ['Breach and Clear', 'Once per Turning Point, when a ready operative is activated: select another ready operative visible to and within 3" of it. It can be activated right after the first one, before your opponent.'],
    ],
    ploys: [
      ['Attack Order', 'S', 'Place your Attack Order marker. Your operatives within 3" of it have Ceaseless when they shoot, fight or retaliate. Not together with Defence Order.'],
      ['Defence Order', 'S', 'Place your Defence Order marker. When one of your operatives within 3" of it is shot at, you can re-roll all defence dice with the same result, for example all 2s. Not together with Attack Order.'],
      ['Close Assault', 'S', 'When your operative shoots or fights an enemy within 3": its Navis shotguns inflict 1 more damage (Normal and Critical), and with two or more fails one of them becomes a normal success.'],
      ['Brace for Counterattack', 'S', 'Attack dice that inflict 3 or more damage inflict 1 less on your operatives that are within your territory, or that have not performed Charge, Fall Back or Reposition in this Turning Point.'],
      ['Overwhelm Target', 'F', 'It has +1 APL until the end of this activation.', 'When you activate one of the two operatives of Breach and Clear.'],
      ['Blitz', 'F', 'If it is your first operative that shoots or fights in this Turning Point, its weapons have Accurate 1 for this action. If it is the first one that is activated, they also have Severe.', 'When your operative shoots or fights, and the enemy that you select is within 6" of it.'],
      ['Lock It Down', 'F', 'Select an objective marker. When control of it is determined, the APL stat of this operative counts as 1 higher, until the end of the battle or until you use this ploy again.', 'When one of your operatives is activated.'],
      ['Deck Hand', 'F', 'In this activation it can move through one Accessible terrain feature without the additional 1" and perform Operate Hatch for free, also during a Charge or Fall Back. Not through an access point that was welded shut, except for the Hatchcutter.', 'In the activation of one of your operatives, before or after an action.'],
    ],
    eq: [
      ['Rebreathers', 'You can ignore changes to the APL stat of your operatives, and Shock has no effect on them.'],
      ['Slugs', 'Up to three times per Turning Point, when one of your operatives shoots with a Navis shotgun (long range): Hit stat 1 better, +1 to both Dmg stats and Accurate 1.'],
      ['Combat Stimms', 'You can ignore changes to the Move stat of your operatives from being injured.'],
      ['System Override Device', 'Once per Turning Point one of your operatives performs Breach or Operate Hatch for 1 less AP.'],
    ],
  },
  tokens: [
    { k: 'nbem', n: 'Emboldened', t: 'It has charged in this Turning Point: damage of 3 or more is 1 lower on a D6 of 5+.', sym: 'shield', col: '#ffd34d', on: 'own', op: ['nbax'], tp: 1, c: 'A', ab: 1 },
    { k: 'nbsp', n: 'Spot', t: 'Spotted by the C.A.T. Unit: Seek Light against it, and it cannot be obscured.', sym: 'eye', col: '#7fd6ff', on: 'foe', tp: 1, bad: 1, c: 'A' },
    { k: 'nblk', n: 'Lock It Down', t: 'For control of the selected objective marker its APL stat counts as 1 higher.', sym: 'key', col: '#ffd34d', on: 'own', c: 'F' },
    { k: 'nbbo', n: 'Boost', t: 'Used, not again in this battle.', sym: 'move', col: '#8fd0ff', on: 'own', op: ['nbgh'], used: 1, c: 'A', ab: 1 },
    { k: 'nbdc', wp: 'Demolition charge', n: 'Demolition Charge', t: 'Limited 1: this weapon cannot be used again in this battle.', sym: 'DC', col: '#ffb36b', on: 'own', op: ['nbgr'], used: 1, c: 'W', ab: 1 },
    { k: 'nbdt', wp: 'Gheistskull detonator', n: 'Gheistskull Detonator', t: 'Limited 1: this weapon cannot be used again in this battle.', sym: 'GD', col: '#ffb36b', on: 'own', op: ['nbvj'], used: 1, c: 'W', ab: 1 },
    { k: 'nbsg', n: 'Slugs', t: 'Used three times in this Turning Point.', sym: 'SL', col: '#d9c08a', on: 'own', used: 1, c: 'E', get: (s, o) => tpN(s, 'nbsl') > 2 && teamTok(s, o) },
    { k: 'nbso', n: 'System Override Device', t: 'Used in this Turning Point.', sym: 'OD', col: '#9be0c8', on: 'own', used: 1, c: 'E', get: (s, o) => onceTP(s, 'nbso') === g().tp && teamTok(s, o) },
  ],
  markers: [
    { k: 'nbat', n: 'Attack Order Marker', sh: 'Attack', t: 'Your operatives within 3" of it have Ceaseless.', sym: 'blade', col: '#ff9a4d', r: 3, tp: 1, ask: 1, on: s => nbOrd(s) === 'a', info: 'tp|imperial-navy-breacher|Attack Order' },
    { k: 'nbde', n: 'Defence Order Marker', sh: 'Defence', t: 'Your operatives within 3" of it can re-roll all defence dice with the same result.', sym: 'shield', col: '#7fb6ff', r: 3, tp: 1, ask: 1, on: s => nbOrd(s) === 'd', info: 'tp|imperial-navy-breacher|Defence Order' },
  ].concat(
    [1, 2, 3].map(i => ({ k: 'nbb' + i, brk: 1, n: 'Breach Marker ' + i, sh: 'Breach ' + i, t: 'Within 1" of it, parts of the terrain feature that are no more than 1" thick are Accessible (outlined in orange on the map).', sym: 'chute', col: '#e3c27a', r: 1, ask: 1, h: 'within control range of the Hatchcutter, as close as possible to the terrain feature', on: s => (((g() || {}).nbB || [])[s] || 0) >= i, info: 'ta|imperial-navy-breacher|nbha|1' })),
    { k: 'nbws', n: 'Weld Shut Marker', sh: 'Welded', t: 'Opening this hatchway costs 1 additional AP, except for the Hatchcutter.', sym: 'wall', col: '#c9d6e0', ask: 1, h: 'at the hatchway', on: s => !!((g() || {}).nbW || [])[s], info: 'ta|imperial-navy-breacher|nbha|0' },
  ),
  MOM: {
    'Overwhelm Target': { at: 'start', keep: 1, if: a => (a.ca || a.int ? NOCA : a.dirN === 'Breach and Clear' || (a.fc && a.fc.n === 'Breach and Clear') ? '' : 'Only with Breach and Clear') },
    Blitz: { at: 'target', by: 'a', if: () => (nbFirst(0) || nbFirst(1) ? '' : 'Not the first operative of this Turning Point') },
    'Lock It Down': { at: 'start', if: a => (a.ca || a.int ? NOCA : '') },
    'Deck Hand': { at: 'act', keep: 1, if: a => (a.ca || a.int ? NOCA : '') },
  },
  UACT: { nbca: [['nbsp', 'Spot']], nbgh: [['nbbo', 'Boost']], nbha: [['nbwe', 'Weld Shut'], ['nbbp', 'Breach Point']], nbsu: [['nbwa', 'Wayfind'], ['nbrc', 'Remote Control']], nbvj: [['nbip', 'Interference Pulse']] },
  UAX: {
    nbsp: markUa('nbsp', 'Seek Light against it, and it cannot be obscured'),
    nbbo: { near: 1, why: (a, o) => (hasTok(o, 'nbbo') ? 'once per battle' : g().tp < 2 ? 'not in the first Turning Point' : ''), do: (a, o) => (tokUse(o, 'nbbo'), (a.nbbo = 1), 'its next Charge goes 4" further than its Move stat') },
    nbwe: { do: a => (((g().nbW = g().nbW || [0, 0])[a.s] = 1), mkNew(a.s, 'nbws'), 'the hatchway is welded shut') },
    nbbp: { why: a => (((g().nbB || [])[a.s] || 0) > 2 ? 'all Breach markers are placed' : ''), do: a => ((g().nbB = g().nbB || [0, 0])[a.s]++, 'place a Breach marker') },
    nbwa: { to: (a, o) => ownOps(a.s).filter(x => x !== o && !NBDR.includes(x.tpl)), do: (a, o, x) => (aplUp(x, 'Wayfind'), `${x.name}: +1 APL`) },
    nbrc: { why: a => (opTpl(a.s, 'nbca') ? '' : 'no C.A.T. Unit in the killzone'), do: a => (tmFree(a.s, opTpl(a.s, 'nbca'), 'Remote Control', {}), 'the C.A.T. Unit performs a free action') },
    nbip: { why: a => (opTpl(a.s, 'nbgh') ? '' : 'no Gheistskull in the killzone'), to: a => foeOps(a.s, a.ctrl), do: (a, o, x) => (opsAsk(a.s, 'Interference Pulse', { cur: x.id }), x.name) },
  },
  APE: { nbip: ['Interference Pulse', 'A'] },
  GRENS: { nbgr: /^(frag|krak)/i },
  LASTACT: { 'Remote Control': { team: 'imperial-navy-breacher', ploy: 1, live: 1, no: [], t: () => 'one free action, in which it moves no more than 3".' } },
  OPSQ: {
    'Interference Pulse': {
      t: 'Is it a valid target for the Gheistskull? Then +1 on the D6.',
      who: 'foe',
      max: 1,
      opts: () => [['1', 'Valid target: 2+'], ['0', 'Only visible within 8": 3+']],
      do: (s, o, p, v) => (d3Add(g().act, { k: 'nbip', d: 6, id: o.id, v: +v, lab: `Interference Pulse: D6 for ${o.name}` }), 'roll a D6'),
    },
  },
  rules: [
    { n: 'Void Armour', m: 's', r: 'd', if: c => isBlast(c) && c.o.tpl !== 'nbgr', fx: { rr: ['nbva', 'one'] } },
    { n: 'Void Armour', m: 's', r: 'd', op: ['nbgr'], if: isBlast, fx: { rr: ['nbva', 'one'] } },
    { n: 'Void Armour', m: 's', r: 'd', op: ['nbgr'], if: isBlast, fx: { rr: ['nbv2', 'one'] } },
    { n: 'Attack Order', key: 'nbao', m: 's', r: 'a', if: c => nbOrd(c.s) === 'a', ask: 'it is within 3" of the Attack Order marker', fx: { wr: { cea: 1 } } },
    { n: 'Attack Order', key: 'nbao', m: 'f', r: 'ad', if: c => nbOrd(c.s) === 'a', ask: 'it is within 3" of the Attack Order marker', fx: { wr: { cea: 1 } } },
    { n: 'Defence Order', m: 's', r: 'd', if: c => nbOrd(c.s) === 'd', ask: 'it is within 3" of the Defence Order marker', fx: { rr: ['nbdo', 'val'] } },
    { n: 'Close Assault', key: 'nbcl', m: 's', r: 'a', ploy: 1, ask: 'the target is within 3"', fx: c => (new RegExp(NBSG, 'i').test(c.w.n) ? { dmg: [1, 1], f2s: 2 } : { f2s: 2 }) },
    { n: 'Close Assault', m: 'f', r: 'a', ploy: 1, fx: { f2s: 2 } },
    { n: 'Brace for Counterattack', key: 'nbbr', m: 's', r: 'd', ploy: 1, ask: nbHold, fx: { less: [3, 1, 1] } },
    { n: 'Brace for Counterattack', key: 'nbbr', m: 'f', r: 'ad', ploy: 1, ask: nbHold, fx: { less: [3, 1, 1] } },
    { n: 'Blitz', m: 'sf', r: 'a', fp: 'atk', fx: () => ({ wr: Object.assign({}, nbFirst(0) && { acc: 1 }, nbFirst(1) && { sev: 1 }) }) },
    { n: 'Emboldened', m: 'sf', r: 'ad', op: ['nbax'], if: c => (!c.shoot || !!c.side) && hasTok(c.o, 'nbem'), fx: { drn: ['Emboldened', 3, 5] } },
    { n: 'Shield', m: 'f', r: 'ad', op: ['nben'], wp: '^shield bash', fx: { bl2: 1 } },
    { n: 'Spot', m: 's', r: 'a', if: c => hasTok(c.x, 'nbsp'), fx: { wr: { seekl: 1 }, noobs: 1 } },
    { n: 'Rebreathers', m: 'f', r: 'ad', eq: 1, if: c => xHas(c, 'sho'), fx: { nosho: 1 } },
    { n: 'Slugs', k: 'nbsl', m: 's', r: 'a', eq: 1, per: 'tp', x: 3, wp: '^navis shotgun \\(long', ask: c => `use them for this action (${3 - tpN(c.s, 'nbsl')} left in this Turning Point)`, fx: { hit: -1, dmg: [1, 1], wr: { acc: 1 } } },
  ],
  btns: [
    nextBtn('nbbc', 'Breach and Clear', 'Which other ready operative, visible to and within 3" of it, is activated right after it?', x => x.tpl !== 'nbca' || !!opTpl(sideOf(x), 'nbsu')),
    {
      k: 'nbcb', n: 'Command Breach', op: ['nbse'], per: 'act',
      if: a => ownAct(a) && !!nbOrd(a.s),
      t: 'Your order marker:',
      pick: a => [['m', 'Place it again'], nbOrd(a.s) === 'a' ? ['d', 'Change to Defence Order'] : ['a', 'Change to Attack Order']],
      do: (a, o, v, s) => {
        if (v === 'm') return mkNew(s, 'nbat', 'nbde'), 'the marker is placed again';
        const G = g(),
          m = (G.tmk || []).find(x => x.s === s && /^nb(at|de)$/.test(x.k));
        G.nbO[s] = v;
        if (m) m.k = v === 'a' ? 'nbat' : 'nbde';
        return v === 'a' ? 'Attack Order now' : 'Defence Order now';
      },
    },
    { k: 'nbso', n: 'System Override Device', tog: { on: a => a.nbso, set: (a, o, s, v) => (a.nbso = v ? 1 : 0) }, if: (a, o, s) => eqHas(s, 'System Override Device') && onceTP(s, 'nbso') !== g().tp && !a.int, lab: 'System Override Device: Breach or Operate Hatch for 1 less AP' },
  ],
  hints: [
    { n: 'Boost', op: ['nbgh'], if: a => a.nbbo && !didAct(a, 'chg'), t: 'its Charge can go 4" further than its Move stat.' },
    { n: 'Lock It Down', if: (a, o) => hasTok(o, 'nblk'), t: 'for control of the selected objective marker its APL stat counts as 1 higher.' },
    { n: 'Deck Hand', if: a => fpOn(a, 'Deck Hand'), t: 'one Accessible terrain feature without the additional 1", and Operate Hatch is free.' },
    { n: 'Breachwall', foe: 1, if: (a, o, s) => ((opTpl(s, 'nben') || {}).order === 'E'), t: 'an operative that touches the base of the intervening Endurant is no valid target, if it is the only one.' },
  ],
  hooks: {
    hide: smallHide(s => isNb(s), o => /^nb(ca|gh)$/.test(o.tpl), 'Machine'),
    ready: () => delete g().nbO,
    ploy: (s, n, back, a, o) => {
      if (!isNb(s)) return;
      const G = g();
      if (/^(Attack|Defence) Order$/.test(n)) (G.nbO = G.nbO || ['', ''])[s] = back ? '' : n === 'Attack Order' ? 'a' : 'd';
      if (n === 'Lock It Down' && o) {
        G.ops[s].forEach(x => (x.tok || {}).nblk && tokGive(x, 'nblk', 0));
        if (!back) tokGive(o, 'nblk');
      }
    },
    ployNo: (s, x) => (isNb(s) && ((x.n === 'Attack Order' && nbOrd(s) === 'd') || (x.n === 'Defence Order' && nbOrd(s) === 'a')) ? 'Not together with the other order' : ''),
    freeP: (s, x) => isNb(s) && /^(Attack|Defence) Order$/.test(x.n) && !!opTpl(s, 'nbse'),
    apl: (a, o) => (a && isNb(a.s) && a.id == o.id && fpOn(a, 'Overwhelm Target') ? [['F', 'Overwhelm Target', 1, 'until the end of this activation']] : []),
    noApl: (a, o) => isNb(a.s) && isTeamOp(o) && eqHas(a.s, 'Rebreathers'),
    noMove: (s, o) => isNb(s) && isTeamOp(o) && eqHas(s, 'Combat Stimms'),
    less: (a, o, k, c) => {
      if (o.tpl === 'nben' && k === 'fb') return [Math.max(0, c - 1)];
      if (!isNb(a.s) || !isTeamOp(o)) return null;
      if (k === 'hatch' && fpOn(a, 'Deck Hand') && !didAct(a, 'hatch')) return [0];
      return a.nbso && /^(hatch|breach)$/.test(k) ? [Math.max(0, c - 1)] : null;
    },
    did: (a, o, k) => {
      if (k === 'chg' && o.tpl === 'nbax') tokGive(o, 'nbem');
      if (!isNb(a.s) || !isTeamOp(o)) return;
      if (/^(sht|fgt)$/.test(k)) tpAdd(a.s, 'nbsf');
      if (a.nbso && /^(hatch|breach)$/.test(k)) {
        onceDo(a.s, 'nbso');
        a.nbso = 0;
      }
    },
    actWhy: (a, o, k) => {
      if (o.tpl === 'nbca') return !/^(chg|dash|fb|rep|ua:nbsp)$/.test(k) ? 'Machine: it cannot perform this action' : a.cr === 1 ? 'Machine: no action within enemy control range' : '';
      return o.tpl === 'nbgh' && !/^(chg|dash|fb|rep|ua:nbbo)$/.test(k) ? 'Machine: it cannot perform this action' : '';
    },
    pickWhy: (s, o) => (o.tpl === 'nbca' && !opTpl(s, 'nbsu') ? 'Machine: no Surveyor in the killzone' : ''),
    only: a => (a && a.atk && a.atk.k === 'sht' && nbDet() && opTpl(a.s, 'nbgh') && !(a.atk.hit || []).length ? [a.s, opTpl(a.s, 'nbgh').id] : null),
    wpWhy: (a, o, x) => (/^Gheistskull detonator/.test(x[0]) && !opTpl(a.s, 'nbgh') ? 'no Gheistskull in the killzone' : ''),
    d3: d3Hook({
      nbip: (a, x, r, q) => {
        const ok = r + q.v > 2;
        if (ok) apeAdd(x, 'nbip');
        return `Interference Pulse: ${r}${q.v ? ' + 1' : ''}, ${ok ? x.name + ' has −1 APL' : 'no effect'}`;
      },
    }),
  },
});
/* ================= CODE ================= */
/* G.nbO[s] = 'a' Attack Order, 'd' Defence Order until the next Ready step;   G.nbB[s] = number of Breach markers, G.nbW[s] = a hatchway is welded shut;   a.nbbo = Boost, a.nbso = System Override Device for the next Breach or hatch */
const isNb = s => isT(s, 'imperial-navy-breacher');
function nbOrd(s) {
  return isNb(s) ? ((g() || {}).nbO || [])[s] || '' : '';
}
/* 0: the first operative of the player that shoots or fights in this Turning Point; 1: it is the first one that was activated */
function nbFirst(k) {
  const a = g() && g().act;
  if (!a) return false;
  return k ? !a.ca && !g().ops[a.s].some(o => o.id != a.id && o.st === 'X') : tpN(a.s, 'nbsf') <= 1;
}
/* it was not activated yet, so it has not moved */
function nbHold(c) {
  return c.o && c.o.st === 'R' && !c.a ? '' : 'it is within your territory, or has not performed Charge, Fall Back or Reposition in this Turning Point';
}
const nbDet = () => /^Gheistskull detonator/.test((D().aw || {}).n || '');

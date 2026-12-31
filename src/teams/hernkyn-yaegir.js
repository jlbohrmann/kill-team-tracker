/* teams/hernkyn-yaegir: Hernkyn Yaegirs: datacards, ploys, equipment; Resourceful points, Dauntless Explorers, Wroughtlock Negotiation, Brazen Killer, Minefield markers, Fallen Kin marker, Bonds that Bind, Stalwart Defence */
const HYF = ['Fists', 'M', 3, 4, 2, 3, ''],
  HYR = ['Bolt revolver', 'R', 4, 4, 3, 5, 'Range 8"'],
  HYS = ['Bolt shotgun (short range)', 'R', 4, 3, 4, 4, 'Range 6"'],
  HYL = ['Bolt shotgun (long range)', 'R', 4, 5, 2, 3, ''],
  HYK = h => ['Plasma knife', 'M', 4, h, 3, 5, 'Lethal 5+'];
const HYPK = ['Plasma knife', 'M', 3, 4, 3, 5, 'Lethal 5+'];
/* all operatives have the same body */
const hyOp = (k, n, wp, ab, x) => Object.assign({ k, n, apl: 2, mv: 5, sv: 4, w: 8, base: 28, wp, ab }, x);
addTeam('hernkyn-yaegir', {
  data: {
    arch: ['Infiltration', 'Seek & Destroy'],
    about: 'Scouts of the Leagues of Votann: hard to see in cover, dangerous with plasma knives, and supplied with Resourceful points for more actions or healing.',
    size: 10,
    sel: '1 Yaegir Theyn and 9 other operatives. Only Warriors can be taken more than once.',
    ops: [
      hyOp('hyth', 'Yaegir Theyn', [['Bolt revolver', 'R', 4, 3, 3, 5, 'Range 8"'], HYS, HYL, HYK(3)], [
        ['Veteran Adventurer', 'In each Ready step after the first one, if it is in the killzone and not within control range of an enemy operative: 1 additional Resourceful point.'],
        ['Outright Conviction', 'The first time it would be incapacitated during the battle, it is not: it has 1 wound remaining and cannot be incapacitated for the rest of the action. All remaining attack dice are discarded, its own ones too.'],
      ], { w: 9, lead: 1, must: 1 }),
      hyOp('hybl', 'Yaegir Bladekyn', [['Throwing plasma knife', 'R', 4, 3, 3, 5, 'Range 6", Lethal 5+, Limited 1, Silent'], ['Dual plasma knives', 'M', 4, 3, 3, 5, 'Ceaseless, Lethal 5+']], [
        ['Stalker', 'It can Charge with a Conceal order.'],
        ['Irrepressible Hardiness', 'If it is incapacitated during a Fight action, it can strike with one of its unresolved successes before it is removed.'],
      ]),
      hyOp('hybo', 'Yaegir Bombast', [['Wroughtlock revolvers', 'R', 4, 3, 3, 5, 'Range 9", Ceaseless, Lethal 5+'], HYF], [
        ['Wroughtlock Negotiation', 'STRATEGIC GAMBIT: it performs a free Shoot action. Its order can change to Engage for it.'],
        ['Brazen Killer', 'When it incapacitates an enemy operative with its wroughtlock revolvers: D6 for each other enemy operative visible to and within 2" of that one. A result above its APL stat: −1 APL until the end of its next activation.'],
      ]),
      hyOp('hygu', 'Yaegir Gunner', [
        ['APM launcher (armour piercing)', 'R', 5, 4, 4, 5, 'Heavy (Reposition only), Piercing 1, Bipod'],
        ['APM launcher (breaching)', 'R', 5, 4, 3, 5, 'Blast 2", Heavy (Reposition only), Bipod'],
        ['APM launcher (high explosive)', 'R', 5, 4, 2, 4, 'Blast 3", Heavy (Reposition only), Bipod'],
        HYF,
      ], [['Bipod', 'The APM launcher has Ceaseless if the Gunner has not moved in this activation, or when it counteracts. It can still move after shooting.']]),
      hyOp('hyir', 'Yaegir Ironbraek', [HYR, ['Entrencher', 'M', 3, 4, 3, 4, '']], [
        ['Minefield', 'Five Minefield markers, three of them HY-Pex mines and two blank, are set up reverse side down like one item of equipment: more than 2" from other markers, access points and Accessible terrain, more than 6" from the drop zone of the opponent and from each other. Whenever it is readied and not within control range of an enemy operative, it can turn one flipped marker within its control range over again.'],
        ['HY-Pex Mines', 'When a marker is within control range of an enemy operative and not within that of one of your operatives, flip it. A blank has no effect. A HY-Pex mine inflicts 3 damage; then roll a D6: a result below its Save stat inflicts that much more damage. If it is not incapacitated, its action ends. The marker stays.'],
      ]),
      hyOp('hyri', 'Yaegir Riflekyn', [
        ['Magna-coil rifle (concealed)', 'R', 4, 2, 3, 3, 'Devastating 3, Heavy, Piercing 1, Silent, Concealed Position'],
        ['Magna-coil rifle (mobile)', 'R', 4, 3, 3, 4, 'Heavy (Reposition only), Piercing 1'],
        ['Magna-coil rifle (stationary)', 'R', 4, 2, 3, 3, 'Devastating 3, Heavy, Piercing 1'],
        HYF,
      ], [
        ['Concealed Position', 'The concealed profile can only be used for its first Shoot action of the battle.'],
        ['Weavewërke Cloak', 'When it is shot at, Saturate is ignored. If it can retain cover saves, it retains one additional one, or one of them as a critical success. Not cumulative with improved cover saves from Vantage terrain.'],
      ]),
      hyOp('hytr', 'Yaegir Tracker', [['SiNR handbow', 'R', 4, 4, 3, 5, 'Silent'], ['Throwing hatchet', 'R', 4, 3, 3, 5, 'Range 6", Limited 1, Rending, Silent'], ['Hatchet', 'M', 4, 3, 4, 5, '']], [
        ['Pan Spectral Visor', 'When it shoots an operative within 6" of it: Seek Light, and the target cannot be obscured.'],
        ['Tracker', 'When it shoots or fights against an expended operative within 6" of it: Punishing.'],
      ]),
      hyOp('hywa', 'Yaegir Warrior', [HYR, HYS, HYL, HYF, HYK(4)], [['Intrepid', 'When a Resourceful point is spent for it: +1 APL lasts until the start of its next activation, or it regains up to 4 lost wounds.']], {
        multi: 1,
        lo: [[['Bolt revolver'], ['Plasma knife']], [['Bolt shotgun'], ['Fists']]],
      }),
    ],
    fac: [
      [
        'Resourceful',
        'In each Ready step after the first one you gain points for your operatives in the killzone that are not within control range of enemy operatives: 2 for five or more, 1 for one to four. During each activation of one of your operatives you can spend 1 point if it is not within control range of an enemy operative: before or after an action for +1 APL until the end of that activation, or when it is activated to regain up to D3+1 lost wounds. At the end of the Turning Point the points are discarded.',
      ],
      ['Dauntless Explorers', 'STRATEGIC GAMBIT in the first Turning Point: each of your operatives wholly within your drop zone can perform a free Reposition action that ends wholly within 4" of your drop zone.'],
    ],
    ploys: [
      ['Hidden Engagement', 'S', 'Shooting while in cover from the view of the target: Ceaseless. A weapon that already has it: Ceaseless and Balanced.'],
      ['Masterful Bladework', 'S', 'Fighting, or retaliating with a Conceal order: +1 Atk (max. 4) and Balanced. A weapon that already has Balanced: Ceaseless instead.'],
      ['Tough Survivalists', 'S', 'The first attack dice that inflicts damage on each operative in this Turning Point is halved (rounding up, minimum 2).'],
      ['In Position', 'S', 'With a Conceal order and in cover no valid target, except within 2".'],
      ['Sturdy', 'F', 'Shot at: the critical successes of the attacker become normal ones.'],
      ['Bonds that Bind', 'F', 'On activation: another ready operative within 3" can be activated right after it.'],
      ['No Kin Left Behind', 'F', 'One of yours is incapacitated: place the Fallen Kin marker. Within 3" of it, one fail is a normal success or one normal success a critical one.'],
      ['Stalwart Defence', 'F', 'After an enemy Charge: another operative within 6" performs a free Shoot action against that enemy.'],
    ],
    eq: [
      ['Plasma Knives', 'Your operatives have a plasma knife: Atk 3, Hit 4+, Dmg 3/5, Lethal 5+. Operatives with a better one use that, and it has Balanced.'],
      ['Stabilised Bolt Shells', 'Up to twice per Turning Point, when a bolt shotgun (long range) is selected: Hit 1 better, both Dmg stats +1 and Accurate 1 for that action.'],
      ['Firestorm Bolt Shells', 'Once per Turning Point, when a bolt shotgun (short range) is selected: Blast 1" for that action.', { tp: 1 }],
      ['Kv-Ceramide Undersuit', 'Shot at with Blast or Torrent: re-roll one defence dice. Devastating with a distance only affects your operatives if they are the target.'],
    ],
    xw: { 'f:Plasma Knives': [...HYPK, {}] },
  },
  tokens: [
    { k: 'hypt', n: 'Resourceful points', t: 'Points of the whole kill team until the end of the Turning Point.', sym: 'crate', col: '#e6b35a', on: 'own', c: 'R', lv: ['0', '1', '2', '3'], get: (s, o) => (teamTok(s, o) ? hyPt(s) : 0) },
    { k: 'hyin', f: 'hyin', n: 'Intrepid', t: '+1 APL until the start of its next activation.', sym: 'move', col: '#8fd0a0', on: 'own', op: ['hywa'], c: 'R', act: 1 },
    { k: 'hyoc', f: 'mir', n: 'Outright Conviction', t: 'It has survived with 1 wound. That works once per battle.', sym: 'star', col: '#ffd34d', on: 'own', op: ['hyth'], used: 1, c: 'A', ab: 1 },
    { k: 'hytk', wp: 'Throwing plasma knife', n: 'Throwing Plasma Knife', t: 'Limited 1: this weapon cannot be used again in this battle.', sym: 'TK', col: '#7fd6ff', on: 'own', op: ['hybl'], used: 1, c: 'W', ab: 1 },
    { k: 'hyhx', wp: 'Throwing hatchet', n: 'Throwing Hatchet', t: 'Limited 1: this weapon cannot be used again in this battle.', sym: 'TH', col: '#ffb36b', on: 'own', op: ['hytr'], used: 1, c: 'W', ab: 1 },
    { k: 'hysb', n: 'Stabilised Bolt Shells', t: 'Uses left in this Turning Point.', sym: 'SB', col: '#9fd0ff', on: 'own', c: 'E', lv: ['0', '1', '2'], get: (s, o) => (eqHas(s, 'Stabilised Bolt Shells') && teamTok(s, o) ? 2 - tpN(s, 'hysb') : 0) },
    { k: 'hyfs', n: 'Firestorm Bolt Shells', t: 'Used in this Turning Point.', sym: 'FB', col: '#ff9a4d', on: 'own', used: 1, c: 'E', get: (s, o) => onceTP(s, 'hyfs') === g().tp && teamTok(s, o) },
  ],
  markers: [1, 2, 3, 4, 5]
    .map(i => ({
      k: 'hymn' + i,
      n: 'Minefield Marker ' + i,
      sh: 'Mine ' + i,
      t: 'Reverse side down. It is flipped as soon as it is within control range of an enemy operative and not within that of a Yaegir.',
      sym: 'mine',
      col: '#e08a3c',
      r: 1,
      ask: 1,
      c: 'gap2 door2 same6 dzfoe6',
      h: 'set up like one item of equipment, reverse side down',
      on: s => plSetOn() && hyMines(s),
      nf: s => (hyMk(s)[i] ? { n: `Minefield Marker ${i} (flipped: ${hyMk(s)[i] === 'm' ? 'HY-Pex mine' : 'blank'})`, t: 'It has been flipped and has no effect until the Ironbraek turns it over again.', col: '#8a8f98' } : {}),
      info: 'ta|hernkyn-yaegir|hyir|0',
    }))
    .concat({
      k: 'hyfk',
      n: 'Fallen Kin Marker',
      sh: 'Fallen Kin',
      t: 'Yaegirs within 3" of it that shoot, fight or retaliate can retain one fail as a normal success, or one normal success as a critical one.',
      sym: 'skull',
      col: '#e6b35a',
      r: 3,
      ask: 1,
      h: 'within control range of the incapacitated operative',
      on: s => !!(g().hyF || [])[s],
      info: 'tp|hernkyn-yaegir|No Kin Left Behind',
    }),
  PLOYX: {
    'Hidden Engagement': {
      k: 'Shooting from cover: Ceaseless. If the weapon already has it, Ceaseless and Balanced.',
      e: ['Until the end of the TP, when one of your operatives shoots while it is in cover from the perspective of the target, its weapons have Ceaseless.', 'A weapon that already has Ceaseless has Ceaseless and Balanced.', 'Your opponent still determines the targeting lines for this.'],
      m: 's',
      r: 'a',
      dn: 'Ceaseless, or Ceaseless and Balanced if the weapon already has it.',
      cond: 'it is in cover from the perspective of the target',
    },
    'Masterful Bladework': {
      k: '+1 Atk (max. 4) and Balanced when fighting, or when retaliating with a Conceal order.',
      e: ['Until the end of the TP, when one of your operatives fights, or retaliates with a Conceal order:', 'The Atk stat of its melee weapons is 1 higher, to a maximum of 4.', 'They have Balanced. A weapon that already has Balanced has Ceaseless instead.'],
      m: 'f',
      r: 'ad',
      dn: '+1 Atk (max. 4), Balanced.',
    },
    'Tough Survivalists': {
      k: 'The first attack dice that inflicts damage on an operative in this TP is halved (minimum 2).',
      e: ['The first time in the TP that an attack dice inflicts damage on one of your operatives, you can halve that damage, rounding up, to a minimum of 2.', 'It counts once for each operative. Damage from Devastating is not affected.'],
      m: 'sf',
      r: 'ad',
      dn: 'The first attack dice that inflicts damage is halved.',
    },
    'In Position': {
      k: 'With a Conceal order and in cover it cannot be selected as a valid target, except within 2".',
      e: ['Until the end of the TP, while one of your operatives has a Conceal order and is in cover, it cannot be selected as a valid target.', 'This takes precedence over all other rules (Seek, Vantage terrain), except being within 2".'],
      m: 's',
      r: 'd',
      dn: 'Conceal order and in cover: no valid target, except within 2".',
    },
    Sturdy: {
      k: "The attacker's critical successes become normal successes.",
      w: 'When an operative shoots one of your operatives, before you roll your defence dice.',
      e: ['All retained critical successes of the attacker are changed to normal successes.', 'Weapon rules that they have already triggered are not affected, such as Piercing Crits or Devastating.'],
      m: 's',
      r: 'd',
      dn: 'Critical successes of the attacker become normal ones.',
    },
    'Bonds that Bind': {
      k: 'Another ready operative within 3" can be activated right after this one, before the opponent.',
      w: 'When one of your operatives is activated.',
      e: ['Select one other ready friendly operative visible to and within 3" of it.', 'When the first one is expended, you can activate the other one before your opponent activates.', 'Not for a Bombast that has used Wroughtlock Negotiation in this TP.'],
    },
    'No Kin Left Behind': {
      k: 'Place your Fallen Kin marker where one of your operatives was incapacitated.',
      w: 'When one of your operatives is incapacitated, before it is removed.',
      e: [
        'Remove your Fallen Kin marker (if any), then place it within control range of that operative.',
        'When one of your operatives within 3" of the marker shoots, fights or retaliates, you can retain one fail as a normal success, or one normal success as a critical one.',
      ],
      m: 'sf',
      r: 'ad',
      dn: 'Within 3" of the marker: one fail → normal success, or one normal success → critical.',
    },
    'Stalwart Defence': {
      k: 'Another operative within 6" performs a free Shoot action against the enemy that has charged.',
      w: 'When an enemy operative ends a Charge within control range of one of your operatives.',
      e: [
        'Select one other friendly operative visible to and within 6" of that one, and not within control range of an enemy operative. It performs a free Shoot action.',
        'Only that enemy operative can be the target, even though it is within control range of a friendly operative.',
        'No frag or krak grenade, and no weapon with Blast or Devastating with a distance.',
        'Not in an activation in which you have interrupted with Guard, and vice versa.',
      ],
    },
  },
  MOM: {
    Sturdy: { at: 'atk', by: 'd', m: 's', if: () => (evalAtk(0, (D().res || { a: [] }).a).C ? '' : 'No critical success to change') },
    'Bonds that Bind': { at: 'start', if: (a, o) => (a.ca ? NOCA : hyNoBond(a.s, o) || (!hyBonds(a, o).length && 'No other ready operative') || '') },
    'No Kin Left Behind': { at: 'inc' },
    'Stalwart Defence': {
      at: 'foe',
      if: a => {
        const x = a.acts[a.acts.length - 1];
        return !a.ca && x && x[0] === 'chg' ? '' : 'After a Charge action of an enemy operative';
      },
    },
  },
  FEX: {
    'Plasma Knives': ['Your operatives have this melee weapon:', '<b>Plasma knife</b>: Atk 3, Hit 4+, Dmg 3/5, Lethal 5+.', 'Operatives that already have a better plasma knife (Theyn, Warrior) use that one, and it has Balanced for the battle.'],
    'Stabilised Bolt Shells': ['Up to twice per TP, when one of your operatives shoots and you select a bolt shotgun (long range).', 'Until the end of that action its Hit stat is 1 better, both Dmg stats are 1 higher and it has Accurate 1.'],
    'Firestorm Bolt Shells': ['Once per TP, when one of your operatives shoots and you select a bolt shotgun (short range).', 'Until the end of that action the weapon has Blast 1".'],
    'Kv-Ceramide Undersuit': ['When one of your operatives is shot at with a weapon that has Blast or Torrent, you can re-roll one defence dice.', 'Your operatives are not affected by Devastating with a distance, unless they are the target.'],
  },
  APE: { hybk: ['Brazen Killer', 'A'] },
  HARM: {
    hybk: {
      n: 'Brazen Killer',
      i: 'ta|hernkyn-yaegir|hybo|1',
      t: 'D6 for each other enemy operative visible to and within 2" of the incapacitated one: a result above its APL stat gives it −1 APL until the end of its next activation.',
      who: 'foe',
      many: 1,
      d: 6,
      lab: (p, o) => `${o.name} (APL ${aplOf(sideOf(o), o)}): D6`,
      hit: (p, s, o, r) => (r > aplOf(s, o) ? (apeAdd(o, 'hybk'), `D6 = ${r}, APL −1`) : `D6 = ${r}, no effect`),
    },
    hypex: {
      n: 'HY-Pex Mines',
      i: 'ta|hernkyn-yaegir|hyir|1',
      t: '3 damage, and as much more as the D6 shows if the result is below its Save stat. If it is not incapacitated, its action ends.',
      who: 'foe',
      d: 6,
      lab: (p, o) => `3 damage to ${o.name}, D6 against its Save of ${foeSv(sideOf(o), o)}+`,
      hit: (p, s, o, r) => harmDo(p, s, o, 3 + (r < foeSv(s, o) ? r : 0)) + ` (D6 = ${r})`,
    },
  },
  LASTACT: {
    'Wroughtlock Negotiation': { team: 'hernkyn-yaegir', ploy: 1, live: 1, ord: 1, only: ['sht'], no: [], t: () => 'one free Shoot action. You can change its order to Engage for it.' },
    'Stalwart Defence': { team: 'hernkyn-yaegir', ploy: 1, live: 1, only: ['sht'], no: [], t: () => 'one free Shoot action against the enemy operative that has charged.' },
  },
  OPSQ: {
    'Stalwart Defence': {
      t: 'Which operative shoots? It is visible to and within 6" of the operative that was charged, and not within control range of an enemy operative itself. With a Conceal order only those with a Silent weapon.',
      max: 1,
      if: (s, o) => o.order === 'E' || /^(hyri|hytr|hybl)$/.test(o.tpl),
      do: (s, o) => {
        const a = g().act;
        tmFree(s, o, 'Stalwart Defence', { foe: [a.s, a.id] });
        return 'free Shoot action';
      },
    },
  },
  FREEFX: {
    'Hidden Engagement': { Ceaseless: [['s', 'a', { wr: { cea: 1 } }]], 'already Ceaseless': [['s', 'a', { wr: { cea: 1, bal: 1 } }]] },
    'Masterful Bladework': { Balanced: [['f', 'ad', { atk: 1, wr: { bal: 1 } }]], 'already Balanced': [['f', 'ad', { atk: 1, wr: { cea: 1 } }]] },
    Tracker: [['s', 'a', { wr: { pun: 1 } }], ['f', 'a', { wr: { pun: 1 } }]],
  },
  rules: [
    { n: 'Bipod', m: 's', r: 'a', op: ['hygu'], wp: '^apm', if: c => hyStill(c), fx: { wr: { cea: 1 } } },
    { n: 'Hidden Engagement', m: 's', r: 'a', ploy: 1, ask: 'it is in cover from the perspective of the target', fx: c => ({ wr: c.w.r.cea || (c.o && c.o.tpl === 'hygu' && /^apm/i.test(c.w.n) && hyStill(c)) ? { cea: 1, bal: 1 } : { cea: 1 } }) },
    { n: 'Masterful Bladework', m: 'f', r: 'ad', ploy: 1, if: c => hyBlade(c), fx: c => ({ atk: 1, max: 4, wr: hyKnife(c) || c.w.r.bal ? { cea: 1 } : { bal: 1 } }) },
    { n: 'Plasma Knives', m: 'f', r: 'ad', eq: 1, if: c => hyKnife(c) && !(ployOn(c.s, 'Masterful Bladework') && hyBlade(c)), fx: { wr: { bal: 1 } } },
    { n: 'Tough Survivalists', m: 's', r: 'd', ploy: 1, if: c => !!c.o && c.o.hyT !== g().tp, fx: { hf1: 1 } },
    { n: 'Tough Survivalists', m: 'f', r: 'ad', ploy: 1, if: c => !!c.o && c.o.hyT !== g().tp, fx: { hf1: 1 } },
    { n: 'Sturdy', m: 's', r: 'd', fp: 'atk', fx: { c2n: 1 } },
    { n: 'Irrepressible Hardiness', m: 'f', r: 'ad', op: ['hybl'], fx: { fan: 1 } },
    { n: 'Weavewërke Cloak', m: 's', r: 'd', op: ['hyri'], fx: { nosat: 1, cov: 2 } },
    { n: 'Pan Spectral Visor', m: 's', r: 'a', op: ['hytr'], key: 'hy6', kn: 'Pan Spectral Visor', ask: 'the target is within 6"', fx: { wr: { seekl: 1 }, noobs: 1 } },
    { n: 'Tracker', m: 's', r: 'a', op: ['hytr'], if: c => !!c.x && c.x.st === 'X', key: 'hy6', kn: 'Pan Spectral Visor', ask: 'the target is within 6"', fx: { wr: { pun: 1 } } },
    { n: 'Tracker', m: 'f', r: 'a', op: ['hytr'], if: c => !!c.x && c.x.st === 'X', fx: { wr: { pun: 1 } } },
    { key: 'hynk', n: 'No Kin Left Behind', m: 's', r: 'a', if: c => !!(g().hyF || [])[c.s], vars: HYNK() },
    { key: 'hynk', n: 'No Kin Left Behind', m: 'f', r: 'ad', if: c => !!(g().hyF || [])[c.s], vars: HYNK() },
    {
      n: 'Stabilised Bolt Shells',
      m: 's',
      r: 'a',
      eq: 1,
      wp: '^bolt shotgun \\(long',
      if: c => !!(c.a && c.a.atk && c.a.atk.hysb) || tpN(c.s, 'hysb') < 2,
      ask: 'Hit 1 better, +1/+1 Dmg and Accurate 1 for this Shoot action, twice per Turning Point',
      fx: { hit: -1, dmg: [1, 1], wr: { acc: 1 } },
      on: (c, v, t) => {
        tpAdd(c.s, 'hysb');
        t.hysb = 1;
      },
    },
    { n: 'Firestorm Bolt Shells', k: 'hyfs', m: 's', r: 'a', eq: 1, per: 'tp', wp: '^bolt shotgun \\(short', ask: 'Blast 1" for this Shoot action, once per Turning Point', fx: { wr: { blast: '1"' } } },
    { n: 'Kv-Ceramide Undersuit', m: 's', r: 'd', eq: 1, if: c => !!(rl(c.d.aw, 'blast') || rl(c.d.aw, 'tor')), fx: { rr: ['hykv', 'one'] } },
  ],
  gambits: [
    { k: 'hyde', n: 'Dauntless Explorers', tp: [1], t: 'Each of your operatives wholly within your drop zone can perform a free Reposition action. It has to end wholly within 4" of your drop zone.', lab: 'All moved', do: s => ownOps(s).forEach(o => posMove(o)) },
    {
      k: 'hywl',
      n: 'Wroughtlock Negotiation',
      op: ['hybo'],
      t: 'The Bombast performs a free Shoot action now. Its order can change to Engage for it.',
      lab: 'Free Shoot action',
      do: s => tmFree(s, opTpl(s, 'hybo'), 'Wroughtlock Negotiation', {}),
    },
  ],
  btns: [
    {
      k: 'hyap',
      n: 'Resourceful',
      if: a => hyPay(a),
      lab: (a, o, s) => `Resourceful: +1 APL (${hyPt(s)} left, not within enemy control range)`,
      do: (a, o, v, s) => {
        hySpend(a, s);
        if (o.tpl === 'hywa') o.hyin = 1;
        else a.hyA = 1;
        return '+1 APL';
      },
    },
    {
      k: 'hyh3',
      n: 'Resourceful',
      if: (a, o) => hyPay(a) && !a.acts.length && o.tpl !== 'hywa' && o.w < o.mw,
      lab: 'Resourceful: regain up to D3+1 wounds',
      die: 3,
      do: (a, o, v, s, r) => (hySpend(a, s), `regains ${heal(o, r + 1)} wounds`),
    },
    { k: 'hyh4', n: 'Resourceful', if: (a, o) => hyPay(a) && !a.acts.length && o.tpl === 'hywa' && o.w < o.mw, lab: 'Resourceful: regain up to 4 wounds', do: (a, o, v, s) => (hySpend(a, s), `regains ${heal(o, 4)} wounds`) },
    {
      k: 'hymi',
      n: 'Minefield',
      foe: 1,
      trap: 1,
      if: (a, o, s) => hyMines(s) && trapDue(a) && hyDown(s).length > 0,
      t: (a, o) => `Is a Minefield marker within control range of ${o.name}, and not within that of one of your operatives? Flip it:`,
      pick: (a, o, s) => hyFlips(s),
      do: (a, o, v, s) => {
        const [i, t] = [+v.slice(1), v[0]],
          G = g();
        G.hyM = G.hyM || [{}, {}];
        G.hyM[s] = Object.assign({}, G.hyM[s], { [i]: t });
        (G.hyK = G.hyK || [{}, {}])[s] = Object.assign({}, G.hyK[s], { [i]: t });
        if (t === 'm') harmAsk('hypex', s, null, { c: [a.s, a.id], fix: 1 });
        return `marker ${i} is ${t === 'm' ? 'a HY-Pex mine' : 'a blank, no effect'}`;
      },
    },
  ],
  hints: [
    { n: 'Stalker', op: ['hybl'], if: (a, o) => o.order === 'C' && !a.ca, t: 'it can Charge with a Conceal order.' },
    { n: 'Bonds that Bind', if: a => !!a.bond && !a.dir, t: 'select the operative that is activated next.' },
  ],
  hooks: {
    rd: s => hyRd(s),
    endtp: () => (g().hyR = [0, 0]),
    apl: (a, o) => (o.hyin ? [['R', 'Intrepid', 1, 'until the start of its next activation']] : a && a.hyA ? [['R', 'Resourceful', 1, 'until the end of this activation']] : []),
    chgC: (a, o) => (o.tpl === 'hybl' ? 'Stalker' : ''),
    wps: (s, o) => (o.tpl === 'hywa' && eqHas(s, 'Plasma Knives') && loHas(o).length && !loHas(o).includes('Plasma knife') ? [[...HYPK, {}]] : []),
    hide: c => (!FRM && ployOn(D().ds, 'In Position') && isHy(D().ds) && isTeamOp(dOp(1) || {}) && c.tord === 'C' && c.cover !== 'none' && !c.near2 && !atkFar() && !areaOn() ? ['In Position', 'With a Conceal order and in cover it cannot be selected as a valid target (except within 2")'] : null),
    only: a => (a && a.int && a.int.n === 'Stalwart Defence' ? a.int.foe : null),
    wpWhy: (a, o, x) => (a.int && a.int.n === 'Stalwart Defence' && (/\bBlast\b|\d" Devastating/.test(x[6] || '') || /^(frag|krak) grenade/i.test(x[0])) ? 'not with Stalwart Defence' : ''),
    shot: (att, o, as, ds, A, X) => {
      if (isHy(ds) && X.hitC + X.hitN > 0) o.hyT = g().tp;
      if (isHy(as) && att && att.tpl === 'hybo' && !o.w && /^wroughtlock/i.test(D().aw.n || '')) o.hyBz = att.id;
    },
    fought: (F, A0, D0) => {
      const d = D();
      if (A0 && isHy(d.as) && F.dmg[0]) A0.hyT = g().tp;
      if (D0 && isHy(d.ds) && F.dmg[1]) D0.hyT = g().tp;
    },
    inc: (s, o) => {
      const b = o.hyBz,
        f = [0, 1].find(t => isHy(t) && t !== s && opAt(t, b));
      delete o.hyBz;
      if (b && f != null && foeOps(f).some(x => x !== o)) harmAsk('hybk', f, opAt(f, b), { not: o.id });
    },
    active: (a, o) =>
      a.bond && isHy(a.s)
        ? `<div class="box"><h3>Bonds that Bind${nib('Bonds that Bind', a.s)}</h3><p class="sm">Which ready operative, visible to and within 3" of it, can be activated right after this one?</p><div class="acts">${hyBonds(a, o)
            .map(x => `<button data-a="f:hybd" data-id="${esc(x.id)}" class="${a.dir == x.id ? 'on' : ''}" aria-pressed="${a.dir == x.id}">${esc(x.name)}</button>`)
            .join('')}</div></div>`
        : '',
    ploy: (s, n, back, a) => {
      if (!isHy(s)) return;
      const G = g();
      if (n === 'Bonds that Bind' && a) {
        a.bond = back ? 0 : 1;
        if (back) delete a.dir;
      }
      if (n === 'No Kin Left Behind' && !back) {
        (G.hyF = G.hyF || [0, 0])[s] = 1;
        if (G.tmk) G.tmk = G.tmk.filter(m => !(m.s === s && m.k === 'hyfk'));
      }
    },
    click: (k, t) => {
      const a = g().act;
      if (k !== 'hybd' || !a || !a.bond) return false;
      push();
      a.dir = a.dir == t.dataset.id ? '' : t.dataset.id;
      a.dirN = 'Bonds that Bind';
      return true;
    },
  },
});
/* ================= CODE ================= */
/* G.hyR[s] = Resourceful points;   G.hyM[s] = flipped Minefield markers {number: 'm' mine | 'b' blank}, G.hyK[s] = what is known about each marker;   G.hyF[s] = 1: the Fallen Kin marker is in the killzone;
   a.hyS = a point was spent in this activation, a.hyA = for +1 APL;   o.hyT = Turning Point in which Tough Survivalists was used;   o.hyBz = killed by this Bombast;   a.bond = Bonds that Bind */
const isHy = s => isT(s, 'hernkyn-yaegir');
const hyPt = s => ((g() || {}).hyR || [])[s] || 0;
const hyPay = a => !a.ca && !a.hyS && hyPt(a.s) > 0;
function hySpend(a, s) {
  const G = g();
  G.hyR[s]--;
  a.hyS = 1;
}
/* it has not moved in this activation, or it counteracts */
const hyStill = c => !!c.a && (c.a.ca || !scMoved(c.a));
/* Masterful Bladework applies: fighting, or retaliating with a Conceal order */
const hyBlade = c => !c.side || (!!c.o && c.o.order === 'C');
/* the better plasma knife of the datacard */
const hyKnife = c => eqHas(c.s, 'Plasma Knives') && !!c.o && /^(hyth|hywa)$/.test(c.o.tpl) && /^plasma knife/i.test(c.w.n || '') && +c.w.atk > 3;
function HYNK() {
  return [
    ['n', 'within 3" of the marker: fail → normal success', { f2s: 1 }],
    ['c', 'within 3" of the marker: normal → critical success', { n2c: 1 }],
  ];
}
const hyNoBond = (s, o) => (o.tpl === 'hybo' && gmUsed(s, 'hywl') ? 'Not for a Bombast that has used Wroughtlock Negotiation in this Turning Point' : '');
const hyBonds = (a, o) => ready(a.s).filter(x => x.id != o.id && isTeamOp(x) && inKz(x) && !hyNoBond(a.s, x));
/* ---------- Minefield ---------- */
const hyMines = s => isHy(s) && !gbNpo(s) && g().ops[s].some(o => o.tpl === 'hyir');
const hyMk = s => ((g().hyM || [])[s] || {});
const hyDown = s => [1, 2, 3, 4, 5].filter(i => !hyMk(s)[i]);
/* the markers that can be flipped, with what is on their reverse side: the player looks at the real marker the first time */
function hyFlips(s) {
  const K = (g().hyK || [])[s] || {},
    left = t => (t === 'm' ? 3 : 2) - Object.values(K).filter(x => x === t).length;
  return hyDown(s).flatMap(i => (K[i] ? [K[i]] : ['m', 'b'].filter(left)).map(t => [t + i, `Marker ${i}`, t === 'm' ? 'HY-Pex mine' : 'blank']));
}
/* ---------- Ready step: points, and one Minefield marker is turned over again ---------- */
function hyRd(s) {
  const G = g(),
    L = [];
  if (!isHy(s) || gbNpo(s)) return L;
  const n = ownOps(s).length,
    th = opTpl(s, 'hyth');
  if (G.tp > 1 && n) {
    const O = [n > 4 && [2, 0], n > 4 && th && [2, 1], [1, 0], th && [1, 1], [0, 0]].filter(Boolean),
      nm = { 2: 'five or more', 1: 'one to four', 0: 'nobody' };
    L.push({
      k: 'hyr' + s,
      s,
      n: 'Resourceful',
      info: 'tf|hernkyn-yaegir|0',
      h: B => `<h4 class="ask">${askBy(s)}: how many of your operatives in the killzone are not within control range of an enemy operative?</h4><div class="acts">${O.map(([a, b]) => B(a + '' + b, `${nm[a][0].toUpperCase() + nm[a].slice(1)}${b ? ', the Theyn too' : th && a ? ', not the Theyn' : ''}: ${a + b} point${a + b === 1 ? '' : 's'}`)).join('')}</div>`,
      val: v => `${+v[0] + +v[1]} Resourceful point${+v[0] + +v[1] === 1 ? '' : 's'}`,
      do: v => {
        (G.hyR = G.hyR || [0, 0])[s] = +v[0] + +v[1];
        log(`${pname(s)}: ${G.hyR[s]} Resourceful points`);
        return v;
      },
    });
  }
  const F = Object.keys(hyMk(s));
  if (F.length && opTpl(s, 'hyir'))
    L.push({
      k: 'hym' + s,
      s,
      n: 'Minefield',
      info: 'ta|hernkyn-yaegir|hyir|0',
      h: B => `<h4 class="ask">${askBy(s)}: does the Ironbraek turn over one flipped marker within its control range?</h4><p class="sm">Not while it is within control range of an enemy operative.</p><div class="acts">${F.map(i => B(i, `Marker ${i}`)).join('')}${B('no', 'No')}</div>`,
      val: v => (v === 'no' ? 'no marker turned over' : `marker ${v} is reverse side down again`),
      do: v => {
        if (v !== 'no') {
          G.hyM[s] = Object.assign({}, G.hyM[s]);
          delete G.hyM[s][v];
          log(`${pname(s)}: Minefield marker ${v} is reverse side down again`);
        }
        return v;
      },
    });
  return L;
}

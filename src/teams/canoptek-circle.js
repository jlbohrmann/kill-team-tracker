/* teams/canoptek-circle: Canoptek Circle: datacards, ploys, equipment; Obelisk Node Matrix (markers, token per operative), free action of another construct, new Warriors, Dimensional Banishment, Strategy Ploys changed in the Firefight phase */
const CNCO = ['cnac', 'cnre', 'cnwa', 'cntc'],
  CNMAX = 3;
const CNTAIL = ['Claws & tail', 'M', 4, 4, 3, 4, ''],
  CNNEAR = 'Not within control range of an enemy operative.';
const cnOp = (k, n, apl, mv, sv, w, x) => Object.assign({ k, n, apl, mv, sv, w, base: 28, ab: [] }, x);
addTeam('canoptek-circle', {
  ctl: [
    { n: 'Steadfast', op: ['cntc'], as: 3, max: 1 },
    { n: 'Obelisk Node Matrix', node: s => (cnNodes(s) ? ctlMk(s, /^cnn/) : []) },
  ],
  data: {
    arch: ['Recon', 'Security'],
    about: 'Necron constructs led by a Geomancer. They are strongest inside the Matrix between their three Obelisk Nodes, so placing the nodes is the key.',
    size: 8,
    min: { cntc: 2, cnwa: 3 },
    sel: '1 Geomancer, 2 Tomb Crawlers, 1 Macrocyte Accelerator, 1 Macrocyte Reanimator and 3 Macrocyte Warriors. No more than one transdimensional isolator.',
    ops: [
      cnOp('cnge', 'Geomancer', 3, 6, 3, 14, {
        base: 50,
        lead: 1,
        wp: [
          ['Tremorglaive (part matter)', 'R', 4, 3, 4, 5, 'Piercing 1, Piercing Crits 2'],
          ['Tremorglaive (quake)', 'R', 5, 3, 1, 2, 'Blast 2", Seek Light, Stun'],
          ['Tremorglaive (sweep)', 'M', 4, 4, 4, 5, 'Severe, Shock, Stun'],
        ],
        ab: [
          ['Obelisk Node Control', 'A mission action that needs control of an objective marker can be performed from one of your Obelisk Node markers that controls it (not Pick Up Marker or Retrieve). Its own APL is not used for this. A hatchway with its access point within 1" of an Obelisk Node marker can be operated from there, too.'],
          ['Geomantic Disturbance (1AP)', 'Select a point of a terrain feature, visible to and within 8" of it. Roll 2D6 for each operative within 2" of that point: a result above its remaining wounds inflicts the difference as damage. Not with a Conceal order. ' + CNNEAR],
          ['Canoptek Control (1AP)', 'SUPPORT. One friendly CANOPTEK operative visible to and within 6" of it, or visible to it and within your Matrix, performs a 1AP action for free at once, with no more than 2" of movement. Not when counteracting. ' + CNNEAR],
          ['Molecular Breach (1AP)', 'SUPPORT. One friendly operative visible to and within 6" of it, or visible to it and within your Matrix: in the next action in which it moves, it is removed and set up again wholly within its Move stat instead (3" for a Dash), measured horizontally. A Charge gives no additional distance. Only a Charge can end within control range of an enemy operative. ' + CNNEAR],
        ],
      }),
      cnOp('cnac', 'Canoptek Macrocyte Accelerator', 2, 7, 4, 7, {
        must: 1,
        wp: [['Spark', 'R', 4, 4, 2, 3, 'Range 4", Piercing 1'], ['Claws & spark', 'M', 3, 4, 3, 4, 'Lethal 5+, Stun']],
        ab: [
          ['Overcharge (1AP)', 'Another friendly CANOPTEK operative visible to and within 3" of it, or both within your Matrix: +1 APL until the end of its next activation. ' + CNNEAR],
          ['Cranial Overload (1AP)', 'An enemy operative visible to and within 3" of it, or both within your Matrix: −1 APL until the end of its next activation. ' + CNNEAR],
        ],
      }),
      cnOp('cnre', 'Canoptek Macrocyte Reanimator', 2, 7, 4, 7, {
        must: 1,
        wp: [['Atomiser beam', 'R', 4, 4, 3, 4, 'Range 6", Lethal 5+'], CNTAIL],
        ab: [
          ['Reanimate', 'Once per Turning Point, when another friendly operative would be incapacitated: if it is visible to and within 6" of the Reanimator, or both are within your Matrix, and neither is within control range of an enemy operative, it stays in play with 1 wound. It performs a free Dash that ends within control range of the Reanimator or within your Matrix. Both have −1 APL until the end of their next activation, and its activation ends if it was active. Not if the Reanimator is incapacitated or a target of the same shot.'],
          ['Nanoscarab Beam (1AP)', 'One friendly operative visible to and within 6" of it, or both within your Matrix, regains up to 3D3 lost wounds. Not one that was saved with Reanimate in this Turning Point. Once per Turning Point. ' + CNNEAR],
        ],
      }),
      cnOp('cnwa', 'Canoptek Macrocyte Warrior', 2, 7, 4, 7, {
        multi: CNMAX,
        noKill: 1,
        lo: [[['Gauss scalpel', 'Tesla caster']]],
        wp: [
          ['Gauss scalpel', 'R', 4, 4, 2, 3, 'Piercing 1'],
          ['Tesla caster (focused)', 'R', 4, 4, 2, 3, ''],
          ['Tesla caster (living lightning)', 'R', 4, 4, 2, 3, 'Blast 2"'],
          ['Claws & tail', 'M', 3, 4, 3, 4, ''],
        ],
        ab: [
          ['Aggressive Defence', 'When an enemy operative within 2" incapacitates it: roll a D3 before it is removed, on a 2+ that enemy operative suffers 1 damage.'],
          ['Expendable Construct', 'It does not count for the Kill Op of your opponent, not for your starting number of operatives, and not for rules or VP about operatives that escape, survive or are incapacitated by the enemy.'],
          ['A Ceaseless Scuttling', 'STRATEGIC GAMBIT from the second Turning Point: with fewer than three Warriors in play, set up another one wholly within your drop zone, ready, with a Conceal order and a weapon of your choice. It counts as a new operative.'],
        ],
      }),
      cnOp('cntc', 'Canoptek Tomb Crawler', 2, 5, 3, 18, {
        base: 50,
        multi: 2,
        lo: [[['Twin gauss reapers', 'Transdimensional isolator']]],
        loMax: [[['Transdimensional isolator'], 1, 'one transdimensional isolator']],
        wp: [
          ['Transdimensional isolator', 'R', 5, 4, 5, 6, 'Dimensional Banishment'],
          ['Twin gauss reapers (focused)', 'R', 5, 4, 4, 5, 'Piercing 1, Severe'],
          ['Twin gauss reapers (sweeping)', 'R', 4, 4, 4, 5, 'Piercing 1, Severe, Torrent 1"'],
          ['Claws', 'M', 4, 4, 4, 4, ''],
        ],
        ab: [
          ['Weapon Sentinel', 'With a Conceal order it cannot use Light terrain for cover when your opponent selects a valid target. Its cover save stays.'],
          ['Steadfast', 'When control of a marker is determined, its APL can count as 3, whatever changes its APL stat.'],
        ],
      }),
    ],
    fac: [
      [
        'Obelisk Node Matrix',
        'STRATEGIC GAMBIT in the first Turning Point: place your three Obelisk Node markers wholly within your territory. STRATEGIC GAMBIT in each later one: move each of them up to 3" horizontally. They control other markers within 1" that no enemy operative contests. Obelisk Node markers within 6" of each other, and the area between them (a straight line, 20 mm wide, at any height, not through walls), form your Matrix. Your operatives within the Matrix: the weapons of their datacards have Accurate 1, and +1 APL, up to 3.',
      ],
    ],
    ploys: [
      ['Hypershielding', 'S', 'Shot at through or within your Matrix: re-roll the defence dice of one result.'],
      ['Cryptogravitic Repulsion', 'S', 'Moving into your Matrix costs enemy operatives 1" more, once per action.'],
      ['Transdynamic Amplification', 'S', 'Shooting through or into your Matrix: Ceaseless.'],
      ['Souldrain', 'S', 'Melee weapons of enemies in your Matrix, or fighting somebody in it: −1 to both Dmg stats.'],
      ['Shield Flare', 'F', 'Ignore the damage of one Normal Dmg attack dice, with the Matrix intervening or around the target.'],
      ['Nodal Response', 'F', 'Change one of your Strategy Ploys, or use another one now.'],
      ['Animate Obelisk Nodes', 'F', 'Instead of an activation or counteraction: move your Obelisk Node markers up to 6" combined.'],
      ['Sacrificial Thrall', 'F', 'Another construct takes the attack for the Geomancer.'],
    ],
    eq: [
      ['Matrix Manipulator', 'Once per battle, the Geomancer counts as a fourth Obelisk Node marker during one activation or counteraction.'],
      ['Nanoscarab Caskets', 'Each of your operatives regains up to D3 lost wounds when it is activated.'],
      ['Awakened Obelisk Nodes', 'Roll a D3: so many times in the battle, Animate Obelisk Nodes costs 0CP.'],
      ['Phase Shifter', 'Once per Turning Point, Piercing is 1 lower when an enemy shoots at the Geomancer.', { tp: 1 }],
    ],
  },
  tokens: [
    { k: 'cnmx', n: 'Within the Matrix', t: 'The weapons of its datacard have Accurate 1, and it has +1 APL, up to 3.', sym: 'atom', col: '#7dffa8', on: 'own', c: 'R', kw: 'tf|canoptek-circle|0' },
    { k: 'cnmb', n: 'Molecular Breach', t: 'In its next move it is removed and set up again wholly within its Move stat (3" for a Dash), measured horizontally.', sym: 'MB', col: '#7fd8ff', on: 'own', c: 'A', kw: 'ta|canoptek-circle|cnge|3' },
    { k: 'cnre', n: 'Reanimate', t: 'Not again before the next Turning Point.', sym: 'cross', col: '#7dffa8', on: 'own', op: ['cnre'], used: 1, tp: 1, c: 'A', kw: 'ta|canoptek-circle|cnre|0' },
    { k: 'cnnb', n: 'Nanoscarab Beam', t: 'Not again before the next Turning Point.', sym: 'NB', col: '#9fd0ff', on: 'own', op: ['cnre'], used: 1, tp: 1, c: 'A', kw: 'ta|canoptek-circle|cnre|1' },
    { k: 'cnmm', n: 'Matrix Manipulator', t: 'Used up for this battle.', sym: 'MM', col: '#ffd34d', on: 'own', used: 1, c: 'E', get: (s, o) => (teamTok(s, o) && onceTP(s, 'cnmm') ? 1 : 0) },
    { k: 'cnaw', n: 'Awakened Obelisk Nodes', t: 'So many times Animate Obelisk Nodes still costs 0CP.', sym: 'crate', col: '#7dffa8', on: 'own', lv: ['none', '1 left', '2 left', '3 left'], c: 'E', get: (s, o) => (teamTok(s, o) && cnFree(s)) || 0 },
    eqTok('cnps', 'Phase Shifter', 'PS', '#b8e0ff'),
  ],
  markers: [1, 2, 3].map(i => ({
    k: 'cnn' + i,
    n: 'Obelisk Node marker ' + i,
    sh: 'Node ' + i,
    t: 'It controls other markers within 1" that no enemy operative contests. Within 6" of another Obelisk Node marker, both and the area between them belong to your Matrix.',
    sym: 'atom',
    col: '#7dffa8',
    r: 1,
    ask: 1,
    c: 'own',
    mv: '',
    h: 'the others within 6" of it form the Matrix',
    on: s => cnNodes(s),
    info: 'tf|canoptek-circle|0',
  })),
  PLOYX: {
    Hypershielding: {
      k: 'Re-roll the defence dice of one result.',
      e: ['Until the end of the TP, when an operative is shooting one of your operatives and your Matrix is intervening, or your operative is within the Matrix: you can re-roll any defence dice of one result, for example all 2s.'],
      m: 's',
      r: 'd',
      dn: 'Re-roll all defence dice of one result.',
    },
    'Cryptogravitic Repulsion': {
      k: 'Moving into your Matrix costs enemies 1" more.',
      e: ['Until the end of the TP, the first time in each action that an enemy operative would move within your Matrix, that distance counts as 1" more. Without enough movement left it cannot enter.'],
    },
    'Transdynamic Amplification': {
      k: 'Shooting through or into your Matrix has Ceaseless.',
      e: ['Until the end of the TP, when one of your operatives is shooting and your Matrix is intervening, or the target is within the Matrix: its weapons have Ceaseless.'],
      m: 's',
      r: 'a',
      dn: 'Ceaseless with the Matrix intervening or around the target.',
    },
    Souldrain: {
      k: 'Melee weapons of enemies near your Matrix inflict 1 less damage.',
      e: ['Until the end of the TP, both Dmg stats of the melee weapons of an enemy operative are 1 lower, to a minimum of 2, until the end of the activation or counteraction:', 'when it is within your Matrix or has moved through it, and when it is fighting or retaliating against one of your operatives within the Matrix.'],
      m: 'f',
      r: 'ad',
      dn: 'Both Dmg stats of the enemy weapon are 1 lower, minimum 2.',
    },
    'Shield Flare': {
      k: 'Ignore the damage of one Normal Dmg attack dice.',
      w: 'When an attack dice inflicts Normal Dmg on one of your operatives, and your Matrix is intervening or that operative is within it.',
      e: ['The damage of that attack dice is ignored.', 'Your opponent decides where the targeting lines start on the base of its operative.'],
      m: 'sf',
      r: 'ad',
      dn: 'The damage of one Normal Dmg attack dice is ignored.',
    },
    'Nodal Response': {
      k: 'Change a Strategy Ploy, or use one now.',
      w: 'During the activation of one of your operatives, before or after an action.',
      e: ['Replace one of the Strategy Ploys that you have used in this TP by another one; you only pay the difference if it costs more.', 'Or use another Strategy Ploy now for its normal price.'],
    },
    'Animate Obelisk Nodes': {
      k: 'Move your Obelisk Node markers instead of activating an operative.',
      w: 'When it is your turn to activate an operative or to counteract.',
      e: ['Move any of your Obelisk Node markers horizontally, up to 6" combined. Each distance is rounded up to a full inch. 0" is allowed, too.', 'Then it is the turn of your opponent as normal.'],
    },
    'Sacrificial Thrall': {
      k: 'Another construct takes the attack for the Geomancer.',
      w: 'When the Geomancer is selected as the target of a shot or to be fought against, not with Blast or Torrent.',
      e: ['Select another friendly CANOPTEK operative visible to and within 3" of the Geomancer. It becomes the target instead, even if it could not be selected as normal.', 'In a fight it counts as within control range of the attacker. When it is shot at, it is only in cover or obscured if the Geomancer was.'],
      m: 'sf',
      r: 'd',
    },
  },
  MOM: {
    'Shield Flare': { at: 'res strike', if: () => (atkNum('normal') ? '' : 'Only for Normal Dmg') },
    'Nodal Response': { at: 'act', if: (a, o) => (a.ca || a.int ? 'Only in an activation' : cnSwap(a.s).length ? '' : 'No other Strategy Ploy, or not enough CP') },
    'Animate Obelisk Nodes': { at: 'pick', pc: 1, if: s => (cnNodes(s) ? '' : 'Your Obelisk Node markers are not in the killzone') },
    'Sacrificial Thrall': {
      at: 'target',
      by: 'd',
      if: () => (!dOp(1) || dOp(1).tpl !== 'cnge' ? 'Only for the Geomancer' : D().mode === 'shoot' && (rl(D().aw, 'blast') || rl(D().aw, 'tor')) ? 'Not against Blast or Torrent' : atkSwap('Sacrificial Thrall').length ? '' : 'No other construct left'),
    },
  },
  SWAP: { 'Sacrificial Thrall': { t: 'Another CANOPTEK operative visible to and within 3" of', l: s => ownOps(s).filter(o => CNCO.includes(o.tpl)) } },
  FEX: {
    'Matrix Manipulator': ['Once per battle, during the activation or counteraction of one of your operatives:', 'until it ends, your Geomancer counts as a fourth Obelisk Node marker. The Matrix reaches all parts of its base.'],
    'Nanoscarab Caskets': ['Whenever one of your operatives is activated, it regains up to D3 lost wounds.'],
    'Awakened Obelisk Nodes': ['Roll a D3 after this equipment was revealed. So many times during the battle you can use Animate Obelisk Nodes for 0CP.', 'It stays limited to once per TP.'],
    'Phase Shifter': ['Once per TP, when an operative is shooting your Geomancer, before the defence dice are rolled:', 'the value of Piercing is 1 lower for this attack. Piercing 1 is ignored.'],
  },
  UACT: {
    cnge: [['cngd', 'Geomantic Disturbance'], ['cncc', 'Canoptek Control'], ['cnmb', 'Molecular Breach']],
    cnac: [['cnoc', 'Overcharge'], ['cnco', 'Cranial Overload']],
    cnre: [['cnnb', 'Nanoscarab Beam']],
  },
  UTX: {
    cngd: 'Select a point of a terrain feature, visible to and within 8" of this operative. Roll 2D6 for each operative within 2" of it, friendly ones too: a result above its remaining wounds inflicts the difference as damage. Not with a Conceal order.',
    cncc: 'SUPPORT. One friendly CANOPTEK operative visible to and within 6" of this operative, or visible to it and within your Matrix, performs a 1AP action for free at once. It cannot move more than 2" in it. Not when counteracting.',
    cnmb: 'SUPPORT. One friendly operative visible to and within 6" of this operative, or visible to it and within your Matrix: the next time it would move in an action, it is removed and set up again wholly within its Move stat instead (3" for a Dash, no additional distance for a Charge), measured horizontally.',
    cnoc: 'One other friendly CANOPTEK operative visible to and within 3" of this operative, or both within your Matrix: +1 APL until the end of its next activation.',
    cnco: 'One enemy operative visible to and within 3" of this operative, or both within your Matrix: −1 APL until the end of its next activation.',
    cnnb: 'One friendly operative visible to and within 6" of this operative, or both within your Matrix, regains up to 3D3 lost wounds. Not one that was saved with Reanimate in this Turning Point. Once per Turning Point.',
  },
  UAX: {
    cngd: { why: (a, o) => (o.order === 'C' ? 'Conceal order' : ''), do: (a, o) => (harmAsk('cngd', a.s, o), 'select the operatives within 2" of the point') },
    cncc: {
      why: a => (a.ca && !a.int ? 'not when counteracting' : ''),
      to: a => ownOps(a.s).filter(x => CNCO.includes(x.tpl)),
      do: (a, o, x) => (tmFree(a.s, x, 'Canoptek Control', {}), `free 1AP action of ${x.name}`),
    },
    cnmb: { to: a => ownOps(a.s).filter(x => !tokUsed(x, 'cnmb')), do: (a, o, x) => (tokUse(x, 'cnmb'), `${x.name} is set up again instead of its next move`) },
    cnoc: { to: (a, o) => ownOps(a.s).filter(x => x !== o && CNCO.includes(x.tpl)), do: (a, o, x) => (aplUp(x, 'Overcharge'), `${x.name}: +1 APL until the end of its next activation`) },
    cnco: { to: a => foeOps(a.s, a.ctrl), do: (a, o, x) => (apeAdd(x, 'cnco'), `${x.name}: −1 APL until the end of its next activation`) },
    cnnb: {
      why: (a, o) => (tokUsed(o, 'cnnb') ? 'once per Turning Point' : cnHurt(a.s).length ? '' : 'nobody that can regain wounds'),
      to: a => cnHurt(a.s),
      do: (a, o, x) => (tokUse(o, 'cnnb'), d3Add(a, { k: 'cnnb', n: 3, id: x.id, lab: `Nanoscarab Beam: ${x.name} regains up to 3D3 lost wounds` }), ''),
    },
  },
  APE: { cnco: ['Cranial Overload', 'A'], cnre: ['Reanimate', 'A'] },
  MEDK: { cnre: { w: 1, n: 'Reanimate', tok: 'cnre', r: '6"', or: ', or are both within your Matrix', to: ', or into your Matrix' } },
  LASTACT: { 'Canoptek Control': { ploy: 1, live: 1, no: [], t: () => 'Any 1AP action that is possible as normal, with no more than 2" of movement.' } },
  HARM: {
    cngd: {
      n: 'Geomantic Disturbance',
      i: 'ta|canoptek-circle|cnge|1',
      t: 'Each operative within 2" of the selected point, friendly ones too. 2D6 above its remaining wounds: the difference is inflicted as damage.',
      who: 'all',
      many: 1,
      d: 6,
      dn: () => 2,
      act: 1,
      lab: (p, o) => `2D6 for ${o.name}, ${o.w} wounds remaining`,
      hit: (p, s, o, r) => (r > o.w ? `${r}, ` + harmDo(p, s, o, r - o.w) : `${r}, no damage`),
    },
    cnag: { n: 'Aggressive Defence', i: 'ta|canoptek-circle|cnwa|0', t: 'Only if the enemy operative is within 2" of it: on a 2+ it suffers 1 damage.', who: 'foe', d: 3, no: 'Not within 2"', lab: (p, o) => `D3 against ${o.name}`, hit: (p, s, o, r) => (r > 1 ? harmDo(p, s, o, 1) : 'no damage') },
    cnba: {
      n: 'Dimensional Banishment',
      i: 'kw|dimban',
      t: 'A result above its remaining wounds incapacitates it, and no rule can prevent this.',
      who: 'foe',
      d: 6,
      dn: () => 2,
      no: 'Do not roll',
      lab: (p, o) => `2D6 for ${o.name}, ${o.w} wounds remaining`,
      hit: (p, s, o, r) => {
        if (r <= o.w) return `${r}, it stays`;
        Object.assign(o, { mdNo: 1, noRea: 1 });
        return `${r}, ` + harmDo(p, s, o, o.w);
      },
    },
  },
  rules: [
    { n: 'Obelisk Node Matrix', m: 's', r: 'a', if: c => cnIn(c.o) && cnCard(c), fx: { wr: { acc: 1 } } },
    { n: 'Obelisk Node Matrix', m: 'f', r: 'ad', if: c => cnIn(c.o) && cnCard(c), fx: { wr: { acc: 1 } } },
    { n: 'Hypershielding', m: 's', r: 'd', ploy: 1, if: c => cnIn(c.o), fx: { rr: ['cnhy', 'val'] } },
    { n: 'Hypershielding', m: 's', r: 'd', ploy: 1, if: c => !cnIn(c.o) && cnNodes(c.s), ask: 'your Matrix is intervening, or it is within the Matrix', fx: { rr: ['cnhy', 'val'] } },
    { n: 'Transdynamic Amplification', m: 's', r: 'a', ploy: 1, if: c => cnNodes(c.s), ask: 'your Matrix is intervening, or the target is within it', fx: { wr: { cea: 1 } } },
    { n: 'Souldrain', m: 'f', r: 'ad', ploy: 1, if: c => cnIn(c.o), fx: { less: [3, 1, 1] } },
    { n: 'Souldrain', m: 'f', r: 'ad', ploy: 1, if: c => !cnIn(c.o) && cnNodes(c.s), ask: 'the enemy operative is within your Matrix, or was in this activation', fx: { less: [3, 1, 1] } },
    { n: 'Weapon Sentinel', m: 's', r: 'd', op: ['cntc'], if: c => c.d.cond.tord === 'C', fx: { fsl: 1 } },
    { n: 'Phase Shifter', m: 's', r: 'd', if: c => !!c.o && dFx('phs') === c.o.id, fx: { prcm: 1 } },
  ],
  FREEFX: {
    'Shield Flare': [['s', 'd', { flare: 1 }], ['f', 'ad', { flare: 1 }]],
    'canoptek-circle:Phase Shifter': [['s', 'd', { prcm: 1 }]],
    Hypershielding: [['s', 'd', { rr: ['cnhy', 'val'] }]],
    Souldrain: [['f', 'ad', { less: [3, 1, 1] }]],
  },
  gambits: [
    { k: 'cnpl', n: 'Obelisk Node Matrix', tp: [1], per: 'tp', t: 'Place your three Obelisk Node markers wholly within your territory. This is only possible in the first Turning Point.', lab: 'Place the three markers', do: s => void ((g().cnO = g().cnO || [0, 0])[s] = 1) },
    { k: 'cnmv', n: 'Obelisk Node Matrix', tp: [2, 3, 4], if: s => cnNodes(s), per: 'tp', t: 'Move each of your Obelisk Node markers up to 3" horizontally, not through walls.', lab: 'Move the markers', do: s => cnMove(s) },
    {
      k: 'cnsc',
      n: 'A Ceaseless Scuttling',
      tp: [2, 3, 4],
      if: s => cnWar(s).length < CNMAX || gmUsed(s, 'cnsc'),
      per: 'tp',
      t: s => `${cnWar(s).length} of ${CNMAX} Warriors in play: set up another one wholly within your drop zone, ready and with a Conceal order. With which weapon?`,
      pick: () => ['Gauss scalpel', 'Tesla caster'].map(n => [n, n]),
      do: (s, v) => cnNew(s, v),
    },
  ],
  btns: [
    { k: 'cnin', n: 'Obelisk Node Matrix', if: (a, o, s) => cnNodes(s), tog: { on: (a, o) => cnIn(o), set: (a, o, s, v) => cnSet(o, v) }, lab: 'Within your Matrix: Accurate 1, +1 APL up to 3' },
    { k: 'cnmm', n: 'Matrix Manipulator', per: 'battle', if: (a, o, s) => eqHas(s, 'Matrix Manipulator') && cnNodes(s) && !!opTpl(s, 'cnge') && !a.int, lab: 'Matrix Manipulator: the Geomancer counts as a fourth Obelisk Node', do: a => ((a.cnmm = 1), 'the Geomancer is part of the Matrix until the end of this activation') },
  ],
  hints: [
    { n: 'Matrix Manipulator', if: a => a.cnmm, t: 'the Geomancer counts as a fourth Obelisk Node marker now.' },
    { n: 'Molecular Breach', if: (a, o) => tokUsed(o, 'cnmb'), t: (a, o) => `in its next move it is set up again wholly within ${moveNow(a.s, o, (tplOf(a.s, o) || {}).mv || 6)}" horizontally (3" for a Dash) instead of moving.` },
    { n: 'Obelisk Node Control', op: ['cnge'], if: (a, o, s) => cnNodes(s), t: 'mission actions are possible at a marker that one of your Obelisk Node markers controls.' },
    { n: 'Steadfast', op: ['cntc'], t: 'its APL can count as 3 for the control of a marker.' },
    { n: 'Cryptogravitic Repulsion', foe: 1, if: (a, o, s) => ployOn(s, 'Cryptogravitic Repulsion') && cnNodes(s), t: 'the first time in each action that this operative moves into the Matrix costs 1" more.' },
  ],
  hooks: {
    apl: (a, o) => (a && isCn(a.s) && cnIn(o) && o.apl < 3 ? [['R', 'Obelisk Node Matrix', 1, 'while it is within the Matrix']] : []),
    start: (a, o) => {
      if (isCn(a.s) && isTeamOp(o) && !a.ca && !a.int && eqHas(a.s, 'Nanoscarab Caskets') && o.w < o.mw) d3Add(a, { k: 'cnns', id: o.id, lab: `Nanoscarab Caskets: ${o.name} regains up to D3 lost wounds` });
    },
    d3: (a, o, q, r) => {
      const n = { cnns: 'Nanoscarab Caskets', cnnb: 'Nanoscarab Beam' }[q.k];
      if (!n) return false;
      const x = opAt(a.s, q.id),
        h = heal(x, r);
      if (q.k === 'cnns') a.bk.heal = h;
      a.uaM = `${n}: ${x.name} regains ${h} wound${h === 1 ? '' : 's'}`;
      log(a.uaM);
      return true;
    },
    /* Molecular Breach is over with the first action in which it would have moved */
    did: (a, o, k) => {
      if (!isCn(a.s) || !tokUsed(o, 'cnmb') || !/^(rep|dash|fb|chg)$/.test(k)) return;
      delete o.tok.cnmb;
      a.cnmb = k;
      a.uaM = `Molecular Breach: set it up again wholly within ${k === 'dash' ? 3 : moveNow(a.s, o, (tplOf(a.s, o) || {}).mv || 6)}" horizontally instead of moving it`;
    },
    undid: (a, o, x) => {
      if (!a.cnmb || a.cnmb !== x[0]) return;
      delete a.cnmb;
      tokUse(o, 'cnmb');
    },
    rd: s =>
      isCn(s) && g().tp === 1 && eqHas(s, 'Awakened Obelisk Nodes')
        ? [rdDie(s, { k: 'cnaw', n: 'Awakened Obelisk Nodes', info: 'fe|canoptek-circle|Awakened Obelisk Nodes', die: 3, t: 'So many times in this battle, Animate Obelisk Nodes costs 0CP.', say: r => `${r} time${r > 1 ? 's' : ''} for 0CP`, do: r => void ((g().cnA = g().cnA || [0, 0])[s] = r) })]
        : [],
    ways: (s, x) => (x.n === 'Animate Obelisk Nodes' && isCn(s) && cnFree(s) ? [{ k: 'cnaw', n: `${x.n}: Awakened Obelisk Nodes (${cnFree(s)} left)`, c: 0 }] : []),
    way: (s, x, w, on) => w.k === 'cnaw' && (g().cnA[s] += on ? -1 : 1),
    ploy: (s, n, back, a) => cnPloy(s, n, back, a),
    inc: (s, o) => {
      if (o.tpl !== 'cnwa' || !isCn(s) || g().step !== 'fire') return;
      const k = killer(s, o);
      if (k && !k[1].inc) harmAsk('cnag', s, o, { c: [k[0], k[1].id], fix: 1, txt: `${o.name} was incapacitated by ${k[1].name}.` });
    },
    /* Dimensional Banishment: after the weapon was used, if it inflicted damage or retained a critical success */
    shot: (att, o, as, ds, A, X, t) => {
      if (!t || !isCn(as) || !/Dimensional Banishment/.test((D().aw.x || []).join()) || o.nem || !(A.crit || X.dmg > 0)) return;
      if (o.inc) o.mdNo = 1;
      else t.cnba = [ds, o.id];
    },
    fired: (a, d, t) => t.cnba && a && harmAsk('cnba', a.s, null, { c: t.cnba, fix: 1 }),
    pend: (p, i) => (p.tq === 'cnnr' ? cnNodal(p, i) : ''),
    pendDo: (p, t) => p.tq === 'cnnr' && cnNodalDo(p, t.dataset.v),
    pendNo: p => p.tq === 'cnnr' && unPloy(p.s, ployBy(p.s, 'Nodal Response').id),
  },
});
/* ================= CODE ================= */
/* o.tok.cnmx = within the Matrix (set by hand);   G.cnO[s] = the Obelisk Node markers are in the killzone;   G.cnA[s] = uses of Animate Obelisk Nodes for 0CP that are left;
   G.cnN[s] = { o: ploy that was replaced, n: ploy used instead } Nodal Response;   a.cnmm = Matrix Manipulator;   a.cnmb = action in which Molecular Breach was used;
   o.noRea = no Reanimation marker (Dimensional Banishment) */
const isCn = s => isT(s, 'canoptek-circle');
const cnNodes = s => !!((g() || {}).cnO || [])[s];
const cnFree = s => ((g() || {}).cnA || [])[s] || 0;
const cnIn = o => !!o && tokUsed(o, 'cnmx');
const cnSet = (o, v) => (v ? tokUse(o, 'cnmx') : o.tok && delete o.tok.cnmx);
/* a weapon of its own datacard, no grenade */
const cnCard = c => ((tplOf(c.s, c.o) || {}).wp || []).some(x => x[0] === c.w.n);
const cnWar = s => alive(s).filter(o => o.tpl === 'cnwa');
const cnHurt = s => ownOps(s).filter(o => o.w < o.mw && o.mdTP !== g().tp);
/* the markers on the map have to be moved */
function cnMove(s, back) {
  [1, 2, 3].forEach(i => {
    const m = tmkGet(s, 'cnn' + i);
    if (m && m.x != null) back ? delete m.mv : (m.mv = 1);
  });
}
function cnNew(s, v) {
  const t = tdOf(s).ops.find(o => o.k === 'cnwa'),
    n = 1 + g().ops[s].filter(o => o.tpl === 'cnwa').length;
  g().ops[s].push({ id: uid(), name: `${t.n} ${n}`, w: t.w, mw: t.w, apl: t.apl, order: 'C', st: 'R', ca: false, inc: false, tpl: t.k, lo: [v], tok: {} });
  return `${t.n} ${n} (${v}) is set up wholly within the drop zone`;
}
/* ---------- ploys ---------- */
function cnPloy(s, n, back, a) {
  const G = g();
  if (!isCn(s)) return;
  if (n === 'Shield Flare' && a && a.atk && !a.atk.hand) cutDo(n, 'z', back);
  if (n === 'Animate Obelisk Nodes') {
    if (G.act) return;
    cnMove(s, back);
    if (back) G.turn = s;
    else passTurn(s);
  }
  if (n !== 'Nodal Response') return;
  if (!back) return abPend('tm', s, n, '', { tq: 'cnnr' });
  const N = (G.cnN || [])[s];
  if (!N) return void (G.pend = (G.pend || []).filter(p => p.tq !== 'cnnr'));
  G.cnN[s] = 0;
  if (N.o) cnTurn(s, N.n, N.o);
  else unPloy(s, N.n);
}
/* the ploy x is replaced by y, what was paid for it stays */
function cnTurn(s, x, y) {
  const G = g();
  G.used[s][y] = G.used[s][x];
  delete G.used[s][x];
  if (!G.paid) return;
  G.paid[s][y] = G.paid[s][x];
  delete G.paid[s][x];
}
/* what Nodal Response can do: [value, name, small text] */
function cnSwap(s) {
  const G = g(),
    L = S.cfg.p[s].ploys.filter(x => x.t === 'S'),
    on = L.filter(x => G.used[s][x.id]),
    x0 = ployBy(s, 'Nodal Response'),
    cp = G.cp[s] - (x0 && !G.used[s][x0.id] ? +x0.c : 0);
  return L.filter(x => !G.used[s][x.id]).flatMap(y => (cp >= +y.c ? [['|' + y.id, y.n, `use it now, ${y.c}CP`]] : []).concat(on.filter(x => +y.c <= +x.c + cp).map(x => [x.id + '|' + y.id, y.n, `instead of ${x.n}`])));
}
const cnNodal = (p, i) =>
  `<h3 style="color:${col(p.s)}">${esc(pname(p.s))}: ${esc(p.n)}${nib(p.n, p.s)}</h3><p class="sm">Which Strategy Ploy applies from now on?</p><div class="acts">${cnSwap(p.s).map(x => `<button data-a="f:pend" data-i="${i}" data-v="${esc(x[0])}">${esc(x[1])}<i>${esc(x[2])}</i></button>`).join('')}</div><div class="row"><button data-a="f:pendx" data-i="${i}">Take the ploy back</button></div>`;
function cnNodalDo(p, v) {
  const G = g(),
    s = p.s,
    [x, y] = v.split('|'),
    n = id => S.cfg.p[s].ploys.find(z => z.id == id);
  G.cnN = G.cnN || [0, 0];
  if (x) {
    cnTurn(s, x, y);
    const more = Math.max(0, +n(y).c - +n(x).c);
    G.cp[s] -= more;
  } else {
    G.cp[s] -= +n(y).c;
    G.used[s][y] = 1;
    (G.paid = G.paid || [{}, {}])[s][y] = { c: +n(y).c, sc: 0, w: null };
  }
  G.cnN[s] = { o: x, n: y };
  log(`${pname(s)}: ${p.n}, ${n(y).n}${x ? ' instead of ' + n(x).n : ''}`);
  return true;
}

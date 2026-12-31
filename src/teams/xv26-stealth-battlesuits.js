/* teams/xv26-stealth-battlesuits: XV26 Stealth Battlesuits: datacards, ploys, equipment; Kauyon, Stealth Fields, marked targets, Ambush marker, Homing Beacon, sensor package, counteracting with a Conceal order. Drones, Saviour Protocols, photon grenades: rules/tau */
const XVBC = [
    ['Burst cannon (focused)', 'R', 5, 4, 3, 4, 'Ceaseless'],
    ['Burst cannon (sweeping)', 'R', 4, 4, 3, 4, 'Ceaseless, Torrent 1"'],
  ],
  XVFB = [
    ['Fusion blaster (short range)', 'R', 4, 4, 6, 3, 'Range 6", Devastating 4, Piercing 2'],
    ['Fusion blaster (long range)', 'R', 4, 4, 4, 5, 'Range 12", Piercing 1'],
  ],
  XVFI = ['Fists', 'M', 3, 4, 3, 4, ''],
  XVRAM = ['Ram', 'M', 3, 5, 2, 3, ''],
  XVML = ['Markerlight', 'An enemy operative is marked while it is a valid target for this operative, or visible to it and within 2" of your marker of Prepare Ambush, also when this operative is not active. When your operatives shoot a marked operative, their ranged weapons have Severe.'];
/* a battlesuit with a burst cannon or a fusion blaster: no more than two fusion blasters in the kill team */
const xvOp = (k, n, ab, x, more) =>
  Object.assign({ k, n: 'XV26 ' + n, apl: 3, mv: 6, sv: 3, w: 12, base: 32, wp: XVBC.concat(XVFB, more || [], x && x.lead ? [] : [XVFI]), lo: [[['Burst cannon', 'Fusion blaster']]], ab }, x);
const xvDr = (k, n, wp, ab, L) => ({ k, n: n + ' Drone', apl: 2, mv: 6, sv: 4, w: 7, base: 28, solo: 1, drone: 1, noKill: 1, must: 1, wp: wp.concat([XVRAM]), ab: ab.concat([droneAb(L)]) });
addTeam('xv26-stealth-battlesuits', {
  ctl: [
    { n: 'Drone', is: isDrone, me: -1 },
    { n: 'Counter-network Jammers', if: s => !!((g().xvJ || [])[s]), foe: -1, d: 3, sel: 1, at: s => ownOps(s).map(mPl).filter(Boolean) },
  ],
  data: {
    arch: ['Infiltration', 'Recon'],
    about: 'Five nearly invisible T’au battlesuits and two drones. With a Conceal order they cannot be seen from more than 3" away, and they shoot better the closer the enemy comes to their territory.',
    size: 7,
    loMax: [[['Fusion blaster'], 2, 'no more than two fusion blasters']],
    sel: '1 Shas’vre, 1 MV75 Marker Drone, 1 MV15 Gun Drone and 4 more battlesuits: Designator, Liberator, Lodestar and Neutraliser once each, Infiltrator as often as you like. No more than two fusion blasters.',
    ops: [
      xvOp(
        'xvsh',
        'Shas’vre',
        [
          ['XV26 Drone Controller', 'STRATEGIC GAMBIT if it is in the killzone. Select one of your DRONE operatives in the killzone: until the end of its next activation the limits on its actions and the rule about its head do not apply to it.'],
          ['For the Greater Good', 'If it is in the killzone and two or more of your other operatives (no DRONES) are incapacitated, Kauyon gives Accurate 1 more, up to Accurate 3.'],
        ],
        { w: 13, lead: 1, must: 1 },
        [['Pulse pistol (ranged)', 'R', 4, 4, 4, 5, 'Range 8"'], ['Pulse pistol (point-blank)', 'M', 3, 4, 4, 5, 'Accurate 1']],
      ),
      xvOp('xvde', 'Designator', [XVML, ['Focused Markerlight (1AP)', 'One enemy operative visible to it. Once in this Turning Point, when one of your operatives shoots it, the Hit stat of the ranged weapons on its datacard is 1 better until the end of that action. Not within enemy control range.']]),
      xvOp('xvin', 'Infiltrator', [['Covert Protocols', 'It can counteract whatever its order is. With a Conceal order it can then only perform Pick Up Marker, Place Marker or mission actions.']], { multi: 1 }),
      xvOp('xvli', 'Liberator', [['Grenadier', 'It can use frag, krak, smoke and stun grenades without using up those of the equipment. Its frag and krak grenades have a Hit stat 1 better.']], { gren: ['frag', 'krak'] }, [
        ['EMP bomb', 'R', 5, 3, 2, 2, 'Range 4", Blast 2", Devastating 1, Heavy (Reposition only), Lethal 4+, Limited 1, Saturate'],
      ]),
      xvOp('xvlo', 'Lodestar', [
        ['Electrochaff Launcher', 'Once per Turning Point, when an enemy operative shoots and a valid target is selected (no DRONE), if the Lodestar is not within enemy control range: until the end of that action your operatives visible to and within 3" of it and more than 2" from the shooter are obscured and ignore Piercing.'],
        ['Homing Beacon', 'It carries your Homing Beacon marker. Operatives (no DRONES) can pick it up; when an enemy operative does, it is discarded. Ready step: if the marker is placed in the killzone, roll a D6, +1 for each objective marker within 6" of it. On a 5+ you gain 1CP.'],
      ]),
      xvOp('xvne', 'Neutraliser', [
        ['Multispectrum Sensor Package', 'SUPPORT. Once per Turning Point, when an enemy operative within 8" of it is activated: each of your operatives within 3" of the Neutraliser can perform a free Dash (not ending within 3" of an enemy operative) or change its order.'],
        ['System Jam (1AP or 2AP)', 'One enemy operative visible to it: −1 APL until the end of its next activation. It costs 2AP with a Conceal order. Not within enemy control range.'],
      ]),
      xvDr('xvmd', 'MV75 Marker', [], [XVML], 'Charge, Dash, Fall Back, Fight, Reposition, Shoot'),
      xvDr('xvgd', 'MV15 Gun', [['Twin pulse carbine', 'R', 4, 4, 4, 5, 'Ceaseless']], [['Photon Grenade Launcher (1AP)', 'One enemy operative visible to it, D6: on a 3+ it has −2" Move until the end of its next activation. Not within enemy control range.']], 'Charge, Dash, Fall Back, Fight, Photon Grenade Launcher, Reposition, Shoot'),
    ],
    fac: [
      ['Kauyon', 'When your operatives shoot, their ranged weapons have Accurate, depending on where the target is: within 3" of your territory Accurate 1, within your territory Accurate 2, within 3" of your drop zone Accurate 3.'],
      ['Stealth Fields', 'Your operatives with a Conceal order are not visible to enemy operatives more than 3" away, whatever other rules say. Their Fall Back costs 1 less AP with a Conceal order.'],
    ],
    ploys: [
      ['Patient Hunters', 'S', 'Against expended enemies: Balanced, ranged weapons also Saturate.'],
      ['Prepare Ambush', 'S', 'Ambush marker: Seek for one Shoot action against a target within 2" of it.'],
      ['Bonds of Unity', 'S', 'Activated within 6" of another battlesuit: ignore changes of the APL, and of Move or Hit from being injured.'],
      ['Holowave Countermeasures', 'S', 'Shot at from more than 6" away: the attacker discards one success.'],
      ['Vectored Retro-Thrusters', 'F', 'After an enemy Charge: a free Fall Back of up to 3".'],
      ['Engage Jet Pack', 'F', 'One climb and one drop do not count for the distance.'],
      ['Ghostshroud', 'F', 'End of its activation: change from Engage to Conceal.'],
      ['Saviour Protocols', 'F', 'A DRONE within 3" takes the shot.'],
    ],
    eq: [
      ['XV26 Multitrackers', 'Once per Turning Point: burst cannon (sweeping) with Torrent 2", or Torrent 3" with one secondary target.', { tp: 1 }],
      ['Counter-network Jammers', 'STRATEGIC GAMBIT: at one marker the total APL of the enemy counts 1 lower.'],
      ['Advanced Blacksun Filters', 'No success is discarded when the target is obscured.'],
      ['Hardwired Target Locks', 'Counteract with a Conceal order more than 3" from enemies: change to Engage, only Shoot.'],
    ],
  },
  tokens: [
    { k: 'xvfm', n: 'Focused Markerlight', t: 'Once in this Turning Point: Hit 1 better when a battlesuit shoots it with a weapon of its datacard.', sym: 'aim', col: '#ff6b5e', on: 'foe', tp: 1, c: 'A', bad: 1, kw: 'ta|xv26-stealth-battlesuits|xvde|1' },
    Object.assign({}, PHOTOK, { n: 'Photon Grenade Launcher', c: 'A' }),
    { k: 'xvem', wp: 'EMP bomb', n: 'EMP Bomb', t: 'Limited 1: this weapon cannot be used again in this battle.', sym: 'EB', col: '#ffb36b', on: 'own', op: ['xvli'], used: 1, c: 'W', ab: 1 },
    { k: 'xvel', n: 'Electrochaff Launcher', t: 'Used in this Turning Point.', sym: 'cloud', col: '#c9d6e0', on: 'own', op: ['xvlo'], used: 1, c: 'A', kw: 'ta|xv26-stealth-battlesuits|xvlo|0', get: s => onceTP(s, 'xvel') === g().tp },
    { k: 'xvms', n: 'Multispectrum Sensor Package', t: 'Used in this Turning Point.', sym: 'radio', col: '#7fd8ff', on: 'own', op: ['xvne'], used: 1, c: 'A', kw: 'ta|xv26-stealth-battlesuits|xvne|0', get: s => onceTP(s, 'xvms') === g().tp },
    { k: 'xvdc', n: 'XV26 Drone Controller', t: 'It can perform all actions until the end of its next activation.', sym: 'eye', col: '#ffd34d', on: 'own', op: ['xvmd', 'xvgd'], c: 'A', kw: 'ta|xv26-stealth-battlesuits|xvsh|0', get: (s, o) => xvFree(s, o) },
    { k: 'xvgs', n: 'Ghostshroud', t: 'Used for this operative, not again in this battle.', sym: 'GS', col: '#8fa8c9', on: 'own', used: 1, c: 'F' },
    { k: 'xvmt', n: 'Multitracker', t: 'Used in this Turning Point.', sym: 'MT', col: '#7fd8ff', on: 'own', used: 1, c: 'E', kw: 'fe|xv26-stealth-battlesuits|XV26 Multitrackers', get: (s, o) => onceTP(s, 'xvmt') === g().tp && teamTok(s, o) },
  ],
  markers: [
    { k: 'xvam', n: 'Ambush Marker', sh: 'Ambush', t: 'One Shoot action against an enemy operative within 2" of it has Seek, then it is removed. It is also marked there while it is visible to the Designator or the Marker Drone. Removed in the next Ready step.', sym: 'aim', col: '#ff9a4d', r: 2, ask: 1, h: 'wholly within your territory, more than 2" from enemy operatives', on: s => xvAmb(s), info: 'tp|xv26-stealth-battlesuits|Prepare Ambush' },
    { k: 'xvhb', n: 'Homing Beacon Marker', sh: 'Beacon', t: 'The Lodestar carries it and can place it. Ready step: while it is placed, D6 +1 for each objective marker within 6" of it, 5+ gives 1CP. An enemy operative that picks it up discards it.', sym: 'radio', col: '#7fd8ff', r: 6, pick: 1, by: 'xvlo', h: 'within control range of the operative that places it', on: s => !xvNoB(s), info: 'ta|xv26-stealth-battlesuits|xvlo|1' },
  ],
  PLOYX: {
    'Patient Hunters': {
      k: 'Against expended enemy operatives weapons have Balanced, ranged weapons also Saturate.',
      e: ['Until the end of the TP, when one of your operatives shoots or fights against an expended enemy operative, its weapons have Balanced.', 'Its ranged weapons have Saturate, too. It does not apply when it retaliates.'],
      m: 'sf',
      r: 'a',
      dn: 'Against an expended operative: Balanced, ranged weapons also Saturate.',
    },
    'Prepare Ambush': {
      k: 'Place your Ambush marker. One Shoot action against a target within 2" of it has Seek.',
      e: ['Place the marker wholly within your territory and more than 2" from enemy operatives.', 'When one of your operatives shoots an enemy operative within 2" of it, its ranged weapons can have Seek until the end of that action.', 'The marker is removed after that action, or in the Ready step of the next TP.'],
      m: 's',
      r: 'a',
      dn: 'Target within 2" of the Ambush marker: Seek, once.',
    },
    'Bonds of Unity': {
      k: 'An operative activated within 6" of another battlesuit ignores changes of its APL, and one effect of being injured.',
      e: ['When one of your operatives (no DRONE) is activated visible to and within 6" of another one (no DRONE), changes of its APL stat can be ignored.', 'Select one, too, until the end of that activation: its Move stat is not lower from being injured, or the Hit stat of its weapons is not worse from being injured.'],
    },
    'Holowave Countermeasures': {
      k: 'Shot at from more than 6" away: the attacker discards one normal success.',
      e: ['Until the end of the TP, when an operative shoots one of your operatives from more than 6" away, the attacker discards one unresolved normal success after rolling, or a critical one if there is no normal one.', 'Not in addition to the success that is discarded because the target is obscured.'],
      m: 's',
      r: 'd',
      dn: 'From more than 6" away: the attacker discards one success.',
      cond: 'the shooter is more than 6" away',
    },
    'Vectored Retro-Thrusters': {
      k: 'The operative that was charged performs a free Fall Back of up to 3".',
      w: 'When an enemy operative ends a Charge within control range of one of your operatives (no DRONE).',
      e: ['Your operative performs a free Fall Back action at once and moves no more than 3" in it. Rules of the opponent cannot prevent it.', 'Then the enemy operative can perform a free Reposition action with the distance that it has left from its Charge.'],
    },
    'Engage Jet Pack': {
      k: 'The vertical distance of one climb and one drop does not count.',
      w: 'When one of your operatives (no DRONE) is activated or counteracts.',
      e: ['Until the end of this activation or counteraction, ignore the vertical distance of one climb and of one drop.', 'Crossing Razor Wire does not cost the additional 1" either (official answer).'],
    },
    Ghostshroud: {
      k: 'An operative that has finished its activation changes from Engage to Conceal.',
      w: 'At the end of the activation of one of your operatives with an Engage order.',
      e: ['Change its order to Conceal.', 'Only once per battle for each operative.'],
    },
    'Saviour Protocols': TAUSAVE,
  },
  MOM: {
    'Vectored Retro-Thrusters': {
      at: 'foe',
      if: (a, o, s) => {
        const x = a.acts[a.acts.length - 1];
        return a.ca || !x || x[0] !== 'chg' ? 'After a Charge action of an enemy operative' : '';
      },
    },
    'Engage Jet Pack': { at: 'start', if: (a, o) => (isDrone(a.s, o) ? 'Not for a DRONE' : '') },
    Ghostshroud: { at: 'act', if: (a, o) => (a.ca || a.int ? NOCA : o.order !== 'E' ? 'Only with an Engage order' : tokUsed(o, 'xvgs') ? 'Already used for this operative in this battle' : !a.acts.length ? 'At the end of its activation' : '') },
    'Saviour Protocols': TAUMOM,
  },
  SPCOND: {
    'Patient Hunters': () => 'the target is an expended enemy operative',
    'Prepare Ambush': () => 'the target is within 2" of the Ambush marker',
    'Bonds of Unity': (s, o) => (isDrone(s, o) ? null : 'it is activated within 6" of another battlesuit'),
    'Holowave Countermeasures': () => 'the shooter is more than 6" away',
  },
  SPTXT: {
    'Patient Hunters': 'Balanced, ranged weapons also Saturate',
    'Prepare Ambush': 'its ranged weapons have Seek for one Shoot action',
    'Bonds of Unity': 'changes of its APL and one effect of being injured are ignored',
    'Holowave Countermeasures': 'the attacker discards one success',
  },
  FEX: {
    'XV26 Multitrackers': ['Once per TP, when one of your operatives shoots and you select a burst cannon (sweeping), select one until the end of that action:', 'The weapon has Torrent 2".', 'The weapon has Torrent 3", but you cannot select more than one secondary target.'],
    'Counter-network Jammers': ['<b>STRATEGIC GAMBIT</b>: select one objective marker or mission marker.', 'Until the end of the TP, when control of that marker is determined, the total APL stat of the enemy operatives that contest it counts 1 lower if at least one of them is within 3" of your operatives. This is no change to an APL stat.'],
    'Advanced Blacksun Filters': ['When one of your operatives shoots an obscured operative, you do not have to discard one success because of it.', 'Everything else about obscured applies: critical successes are retained as normal ones.'],
    'Hardwired Target Locks': ['When you would counteract, you can do it with an operative that has a Conceal order and is more than 3" from enemy operatives.', 'First change its order to Engage. It can only perform the Shoot action in that counteraction.'],
  },
  UACT: { xvde: [['xvfm', 'Focused Markerlight']], xvne: [['xvsj', 'System Jam']], xvgd: [['xvph', 'Photon Grenade Launcher']] },
  UTX: {
    xvfm: 'One enemy operative visible to it: once in this Turning Point, when one of your operatives shoots it, the Hit stat of the ranged weapons on that operative’s datacard is 1 better until the end of the action. Not within control range of an enemy operative.',
    xvsj: 'One enemy operative visible to it has −1 APL until the end of its next activation. 2AP instead of 1AP with a Conceal order. Not within control range of an enemy operative.',
    xvph: 'One enemy operative visible to it: on a D6 of 3+ its Move stat is 2" lower until the end of its next activation. Not within control range of an enemy operative.',
  },
  UAX: {
    xvfm: { to: a => foeOps(a.s, a.ctrl), do: (a, o, x) => ((x.tok = Object.assign({}, x.tok, { xvfm: 1 })), `${x.name}: Hit 1 better for one Shoot action against it in this Turning Point`) },
    xvsj: { to: a => foeOps(a.s, a.ctrl), do: (a, o, x) => (apeAdd(x, 'xvsj'), `${x.name}: −1 APL until the end of its next activation`) },
    xvph: { to: a => foeOps(a.s, a.ctrl), do: (a, o, x) => phoAsk(a, x, 'Photon Grenade Launcher') },
  },
  APE: { xvsj: ['System Jam', 'A'] },
  GRENS: { xvli: /^(frag|krak)/i },
  LASTACT: { 'Vectored Retro-Thrusters': { team: 'xv26-stealth-battlesuits', ploy: 1, live: 1, only: ['fb'], no: [], t: () => 'one free Fall Back action. It moves no more than 3" in it.' } },
  OPSQ: {
    'Vectored Retro-Thrusters': {
      t: 'Which operative was charged? It performs a free Fall Back of up to 3".',
      max: 1,
      if: (s, o) => !isDrone(s, o),
      do: (s, o) => {
        const a = g().act;
        tmFree(s, o, 'Vectored Retro-Thrusters', { xvC: [a.s, a.id] });
        g().act.cr = 1;
        return 'free Fall Back action';
      },
    },
    'Multispectrum Sensor Package': {
      t: 'Each of your operatives within 3" of the Neutraliser can do one of these:',
      max: 7,
      opts: () => [
        ['d', 'Free Dash, not ending within 3" of an enemy operative'],
        ['o', 'Change its order'],
      ],
      do: (s, o, p, v) => {
        if (v === 'd') posMove(o);
        else o.order = o.order === 'E' ? 'C' : 'E';
        return v === 'd' ? 'free Dash action' : `${ORDN[o.order]} order`;
      },
    },
  },
  FREEFX: {
    'xv26-stealth-battlesuits:Kauyon': { 'Accurate 1': [['s', 'a', { wr: { acc: 1 } }]], 'Accurate 2': [['s', 'a', { wr: { acc: 2 } }]], 'Accurate 3': [['s', 'a', { wr: { acc: 3 } }]] },
    'xv26-stealth-battlesuits:Markerlight': [['s', 'a', { wr: { sev: 1 } }]],
    'Bonds of Unity': [['s', 'a', { noinj: 1 }], ['f', 'ad', { noinj: 1 }]],
  },
  rules: [
    { key: 'xvka', n: 'Kauyon', m: 's', r: 'a', if: c => !xvGood(c.s), vars: XVKA(0) },
    { key: 'xvka', n: 'Kauyon', m: 's', r: 'a', if: c => xvGood(c.s), vars: XVKA(1) },
    { key: 'xv3', n: 'Stealth Fields', m: 's', r: 'd', if: c => (c.d.cond || {}).tord === 'C' && !atkFar(), ask: 'the shooter is within 3" of it', fx: {} },
    { n: 'Markerlight', m: 's', r: 'a', self: ['xvde'], if: c => !!opTpl(c.s, 'xvde', 'xvmd'), ask: 'the target is marked: valid target for the Designator or the Marker Drone, or visible to it and within 2" of the Ambush marker', fx: { wr: { sev: 1 } } },
    {
      n: 'Focused Markerlight',
      m: 's',
      r: 'a',
      if: c => !!(c.x && (c.x.tok || {}).xvfm) && ((tplOf(c.s, c.o) || {}).wp || []).some(w => w[0] === c.w.n),
      ask: 'Hit 1 better for this Shoot action, once in this Turning Point',
      fx: { hit: -1 },
      on: (c, v, t) => (t.xvF = c.x.id),
    },
    { n: 'Patient Hunters', m: 's', r: 'a', ploy: 1, if: c => !!c.x && c.x.st === 'X', fx: { wr: { bal: 1, sat: 1 } } },
    { n: 'Patient Hunters', m: 'f', r: 'a', ploy: 1, if: c => !!c.x && c.x.st === 'X', fx: { wr: { bal: 1 } } },
    { n: 'Prepare Ambush', m: 's', r: 'a', ploy: 1, if: c => xvAmb(c.s), ask: 'the target is within 2" of the Ambush marker: Seek, then the marker is removed', fx: { wr: { seek: 1 } }, on: (c, v, t) => (t.xvA = 1) },
    { n: 'Bonds of Unity', m: 'sf', r: 'a', ploy: 1, if: c => !!c.a && c.a.xvB === 'h', fx: { noinj: 1 } },
    { n: 'Holowave Countermeasures', m: 's', r: 'd', ploy: 1, ask: 'the shooter is more than 6" away', fx: { hol: 1 } },
    { n: 'Electrochaff Launcher', k: 'xvel', m: 's', r: 'd', per: 'tp', if: c => !!opTpl(c.s, 'xvlo') && !!c.o && !isDrone(c.s, c.o), ask: 'it is within 3" of the Lodestar and more than 2" from the shooter (once per Turning Point, Lodestar not within enemy control range)', fx: { obs: 1, noprc: 1 } },
    {
      n: 'XV26 Multitrackers',
      k: 'xvmt',
      m: 's',
      r: 'a',
      eq: 1,
      per: 'tp',
      wp: '^burst cannon \\(sweeping',
      vars: [
        ['2', 'Torrent 2"', { wr: { tor: '2"' } }],
        ['3', 'Torrent 3", only one secondary target', { wr: { tor: '3"' } }],
      ],
    },
    { n: 'Advanced Blacksun Filters', m: 's', r: 'a', eq: 1, fx: { noobd: 1 } },
  ],
  gambits: [
    {
      k: 'xvdc',
      n: 'XV26 Drone Controller',
      op: ['xvsh'],
      if: s => ownOps(s).some(o => isDrone(s, o)) || gmUsed(s, 'xvdc'),
      t: 'Which drone can perform all actions until the end of its next activation?',
      pick: s => ownOps(s).filter(o => isDrone(s, o)).map(o => [o.id, o.name, '']),
      do: (s, v) => {
        (g().xvD = g().xvD || [0, 0])[s] = v;
        return `${ownOps(s).find(o => o.id == v).name} can perform all actions until the end of its next activation`;
      },
    },
    {
      k: 'xvcj',
      n: 'Counter-network Jammers',
      if: s => eqHas(s, 'Counter-network Jammers'),
      t: 'At which marker does the total APL of the enemy count 1 lower in this Turning Point?',
      pick: () => (opOn() ? opAll().map(i => [opMkName(i), opMkName(i), '']) : [['Objective marker', 'Objective marker', 'the one you name']]).concat([['Mission marker', 'Mission marker', 'the one you name']]),
      do: (s, v) => {
        (g().xvJ = g().xvJ || ['', ''])[s] = v;
        return `${v}: total APL of the enemy 1 lower if one of them is within 3" of a battlesuit or drone`;
      },
      did: s => `${(g().xvJ || [])[s]}: total APL of the enemy operatives that contest it 1 lower, if at least one of them is within 3" of your operatives.`,
    },
  ],
  btns: [
    {
      k: 'xvbu',
      n: 'Bonds of Unity',
      if: (a, o, s) => ployOn(s, 'Bonds of Unity') && !a.ca && !a.int && !a.xvB && !a.acts.length && !isDrone(s, o) && ownOps(s).some(x => x !== o && !isDrone(s, x)),
      t: 'Is it visible to and within 6" of another battlesuit (no DRONE)? Then changes of its APL are ignored, and in this activation one of these:',
      pick: () => [
        ['m', 'Move', 'not lower from being injured'],
        ['h', 'Hit', 'not worse from being injured'],
      ],
      do: (a, o, v) => {
        a.xvB = v;
        return v === 'm' ? 'its Move is not lower from being injured' : 'its Hit is not worse from being injured';
      },
    },
    {
      k: 'xvtl',
      n: 'Hardwired Target Locks',
      if: (a, o, s) => a.ca && !a.int && !a.acts.length && !a.xvH && o.order === 'C' && eqHas(s, 'Hardwired Target Locks'),
      lab: 'Hardwired Target Locks: change to Engage, only Shoot (more than 3" from enemies)',
      do: (a, o) => {
        o.order = 'E';
        a.xvH = 1;
        return 'Engage order, only the Shoot action';
      },
    },
    {
      k: 'xvms',
      n: 'Multispectrum Sensor Package',
      foe: 1,
      per: 'tp',
      if: (a, o, s) => !!opTpl(s, 'xvne') && !a.ca && !a.int && !a.acts.length,
      lab: (a, o) => `Multispectrum Sensor Package: ${o.name} is within 8" of the Neutraliser`,
      do: (a, o, v, s) => (opsAsk(s, 'Multispectrum Sensor Package'), 'free Dash or change of order'),
    },
    {
      k: 'xvhx',
      n: 'Homing Beacon',
      foe: 1,
      if: (a, o, s) => xvBeac(s) && (a.acts[a.acts.length - 1] || [])[0] === 'pick',
      lab: 'It has picked up the Homing Beacon marker: discard the marker',
      do: (a, o, v, s) => {
        xvNoBeacon(s);
        if (o.tok) o.tok = Object.assign({}, o.tok, { carry: 0 });
        return 'the marker is discarded';
      },
    },
  ],
  hints: [
    { n: 'Bonds of Unity', if: a => !!a.xvB, t: a => `changes of its APL are ignored; its ${a.xvB === 'm' ? 'Move is not lower' : 'Hit is not worse'} from being injured.` },
    { n: 'Engage Jet Pack', if: a => !!a.xvP, t: 'one climb and one drop do not count for the distance.' },
    { n: 'Ghostshroud', if: a => a.xvG, t: 'it gets a Conceal order as soon as the activation is completed. No more actions.' },
    { n: 'Stealth Fields', if: (a, o) => !a.ca && o.order === 'C', t: 'enemy operatives more than 3" away cannot see it; Fall Back costs 1 less AP.' },
    { n: 'Hardwired Target Locks', if: a => !!a.xvH, t: 'it can only perform the Shoot action.' },
    { n: 'Covert Protocols', op: ['xvin'], if: (a, o) => a.ca && !a.int && o.order === 'C', t: 'with a Conceal order only Pick Up Marker, Place Marker or mission actions.' },
  ],
  hooks: {
    ploy: (s, n, back, a) => {
      if (!isXv(s)) return;
      if (n === 'Prepare Ambush') (g().xvM = g().xvM || [0, 0])[s] = back ? 0 : 1;
      if (n === 'Ghostshroud' && a) a.xvG = back ? 0 : 1;
      if (n === 'Engage Jet Pack' && a) a.xvP = back ? 0 : 1;
    },
    endtp: () => {
      g().xvM = [0, 0];
      g().xvJ = ['', ''];
    },
    fired: (a, d, t) => {
      if (t.xvF) g().ops.flat().filter(o => o.id == t.xvF).forEach(o => o.tok && (o.tok = Object.assign({}, o.tok, { xvfm: 0 })));
      if (t.xvA && a) {
        (g().xvM = g().xvM || [0, 0])[a.s] = 0;
        if (g().tmk) g().tmk = g().tmk.filter(m => !(m.s === a.s && m.k === 'xvam'));
        log('The Ambush marker is removed');
      }
    },
    hide: c => (!FRM && isXv(D().ds) && isTeamOp(dOp(1) || {}) && c.tord === 'C' && !c.near2 && !dOpt(1).xv3 && !atkFar() && !areaOn() && !(D().aw.x || []).includes('Burn') ? ['Stealth Fields', 'With a Conceal order it is not visible to enemy operatives more than 3" away'] : null),
    cost: (a, k) => (k === 'xvsj' ? [actOp() && actOp().order === 'C' ? 2 : 1] : null),
    less: (a, o, k, c) => (isXv(a.s) && isTeamOp(o) && k === 'fb' && o.order === 'C' ? [Math.max(0, c - 1)] : null),
    noApl: (a, o) => !!a && isXv(a.s) && !!a.xvB && a.id == o.id,
    noMove: (s, o) => {
      const a = g().act;
      return isXv(s) && a && o && a.s === s && a.id == o.id && a.xvB === 'm' ? 'Bonds of Unity' : '';
    },
    caAny: (s, o) => (!isXv(s) ? '' : o.tpl === 'xvin' ? `Covert Protocols: with a Conceal order only markers and mission actions.${eqHas(s, 'Hardwired Target Locks') ? ' Or Hardwired Target Locks: change to Engage, only Shoot.' : ''}` : eqHas(s, 'Hardwired Target Locks') ? 'Hardwired Target Locks: only if it is more than 3" from enemy operatives. Changes to Engage, only Shoot.' : ''),
    start: (a, o) => {
      if (!isXv(a.s) || !isTeamOp(o) || !a.ca || a.int || o.order !== 'C' || o.tpl === 'xvin') return;
      o.order = 'E';
      a.xvH = 1;
    },
    actWhy: (a, o, k) => {
      if (!isXv(a.s) || !isTeamOp(o)) return '';
      if (a.xvG) return 'the end of its activation has begun';
      if (a.xvH && !a.int) return k === 'sht' ? '' : 'Hardwired Target Locks: only Shoot';
      if (a.ca && !a.int && o.tpl === 'xvin' && o.order === 'C') return /^(pick|place|mis|op:.*)$/.test(k) ? '' : 'Covert Protocols: only markers and mission actions with a Conceal order';
      return isDrone(a.s, o) && !xvFree(a.s, o) ? droneWhy(k, { xvmd: /^sht$/, xvgd: /^(sht|ua:xvph)$/ }[o.tpl]) : '';
    },
    acted: o => {
      const G = g(),
        a = G.act;
      if (a && a.xvG && a.id == o.id) {
        o.order = 'C';
        tokUse(o, 'xvgs');
      }
      if (G.xvD) G.xvD = G.xvD.map(x => (x == o.id ? 0 : x));
    },
    freed: a => {
      if (a.int.n !== 'Vectored Retro-Thrusters' || !a.acts.length) return;
      const x = opAt(...a.int.xvC);
      if (x && !x.inc) abPend('tm', a.int.xvC[0], 'Vectored Retro-Thrusters', `${x.name} can perform a free Reposition action with the distance that it has left from its Charge.`, { tq: 'xvre', op: x.id });
    },
    pend: (p, i) =>
      p.tq === 'xvre'
        ? `<h3 style="color:${col(p.s)}">${esc(pname(p.s))}: Vectored Retro-Thrusters${nib('Vectored Retro-Thrusters', 1 - p.s)}</h3><p class="sm">${esc(p.txt)}</p><div class="row"><button class="pri" data-a="f:pend" data-i="${i}" data-v="y">Free Reposition</button><button data-a="f:pendx" data-i="${i}">No</button></div>`
        : '',
    pendDo: p => {
      if (p.tq !== 'xvre') return false;
      const x = opAt(p.s, p.op);
      if (x) {
        posMove(x);
        log(`${x.name}: free Reposition action (Vectored Retro-Thrusters)`);
      }
      return true;
    },
    rd: s => xvRd(s),
  },
});
/* ================= CODE ================= */
/* G.xvM[s] = 1: the Ambush marker is in the killzone;   G.xvB[s] = 1: the Homing Beacon marker is discarded;   G.xvD[s] = drone without limits (gambit of the Shas'vre);   G.xvJ[s] = marker of the Counter-network Jammers;
   a.xvB = Bonds of Unity: m Move, h Hit;   a.xvG = Ghostshroud;   a.xvP = Engage Jet Pack;   a.xvH = Hardwired Target Locks;   a.atk.xvF = target of the Focused Markerlight that is used, a.atk.xvA = Prepare Ambush is used */
const isXv = s => isT(s, 'xv26-stealth-battlesuits');
/* For the Greater Good: Accurate 1 more */
const xvGood = s => !!g() && !!opTpl(s, 'xvsh') && g().ops[s].filter(o => o.inc && isTeamOp(o) && !isDrone(s, o)).length > 1;
function XVKA(more) {
  return [
    ['1', 'the target is within 3" of your territory'],
    ['2', 'the target is within your territory'],
    ['3', 'the target is within 3" of your drop zone'],
  ].map(([v, t]) => {
    const n = Math.min(3, +v + more);
    return [v, `${t}: Accurate ${n}${more && n > v ? ' (For the Greater Good)' : ''}`, { wr: { acc: n } }];
  });
}
const xvAmb = s => !!((g() || {}).xvM || [])[s];
const xvFree = (s, o) => !!o && ((g() || {}).xvD || [])[s] == o.id && isDrone(s, o);
/* ---------- Homing Beacon ---------- */
const xvNoB = s => !!((g() || {}).xvB || [])[s];
const xvBeac = s => isXv(s) && !gbNpo(s) && !xvNoB(s) && g().ops[s].some(o => o.tpl === 'xvlo');
function xvNoBeacon(s) {
  const G = g();
  (G.xvB = G.xvB || [0, 0])[s] = 1;
  if (G.tmk) G.tmk = G.tmk.filter(m => !(m.s === s && m.k === 'xvhb'));
}
function xvRd(s) {
  const G = g(),
    lo = isXv(s) && !gbNpo(s) && G.ops[s].find(o => o.tpl === 'xvlo');
  if (!lo || !xvBeac(s) || G.tp < 2 || (!lo.inc && mkCarried(s, lo, 'xvhb'))) return [];
  return [
    {
      k: 'xvh' + s,
      s,
      n: 'Homing Beacon',
      info: 'ta|xv26-stealth-battlesuits|xvlo|1',
      h: B => `<h4 class="ask">${askBy(s)}: is your Homing Beacon marker placed in the killzone, and how many objective markers are within 6" of it?</h4><p class="sm">D6, +1 for each of them: 5+ gives 1CP. The app rolls the dice.</p><div class="acts">${[0, 1, 2, 3].map(n => B(String(n), n ? `${n} marker${n > 1 ? 's' : ''}` : 'Placed, no marker near')).join('')}${B('no', 'Not placed')}</div><p class="sm mut">With real dice:</p><div class="acts">${B('y', 'The result was 5+')}${B('n', 'Below 5')}</div>`,
      val: v => ({ no: 'the marker is not placed', y: '1CP', n: 'no CP' })[v] || String(v),
      do: v => {
        if (v === 'no' || v === 'n') return v;
        const r = v === 'y' ? 0 : d6(),
          y = v === 'y' || r + +v > 4;
        if (y) G.cp[s]++;
        log(`${pname(s)}: Homing Beacon, ${r ? `D6 = ${r}${+v ? ' + ' + v : ''}, ` : ''}${y ? '1CP gained' : 'no CP'}`);
        return y ? 'y' : 'n';
      },
    },
  ];
}

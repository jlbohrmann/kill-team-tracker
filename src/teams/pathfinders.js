/* teams/pathfinders: Pathfinders: datacards, ploys, equipment; Markerlights (tokens, what they give, target of the Shoot action), Art of War, drones, Remote Pilot, Point-Blank Fusillade. Drones, Saviour Protocols, photon grenades: rules/tau */
const PFML = ['pfsu', 'pfag', 'pfbl', 'pfco', 'pfdc', 'pfmd', 'pfsl', 'pfti'],
  PFMLT = ['Markerlight (1AP)', 'One enemy operative visible to it gains one of your Markerlight tokens (faction rule Markerlights). Not within enemy control range.'],
  PFPC = h => ['Pulse carbine', 'R', 4, h, 4, 5, ''],
  PFGB = ['Gun butt', 'M', 3, 5, 2, 3, ''],
  PFRAM = ['Ram', 'M', 3, 5, 2, 3, ''],
  PFPULSE = /^(burst cannon|pulse carbine|suppressed pulse carbine|twin pulse carbine)/i;
const pfOp = (k, n, wp, ab, x) => Object.assign({ k, n: n + ' Pathfinder', apl: 2, mv: 6, sv: 5, w: 7, base: 25, wp, ab: ab.concat(PFML.includes(k) ? [PFMLT] : []) }, x);
const pfDr = (k, n, wp, ab, L, x) => Object.assign({ k, n: n + ' Drone', apl: 2, mv: 6, sv: 4, w: 7, base: 32, solo: 1, drone: 1, wp: wp.concat([PFRAM]), ab: ab.concat([droneAb(L)]) }, x);
addTeam('pathfinders', {
  ctl: [{ n: 'Drone', is: isDrone, me: -1 }],
  data: {
    arch: ['Infiltration', 'Recon'],
    about: 'T’au scouts with drones. Their Markerlight tokens make the shots of the whole kill team more accurate and take away the cover of the target.',
    size: 12,
    cnt: { pfrd: 2 },
    sel: '1 Shas’ui and 11 more selections: Assault Grenadier, Blooded, Comms Specialist, Drone Controller, Marksman, Medical Technician, Shas’la, Transpectral Interference, Weapons Expert, and the drones MB3 Recon (counts as two selections), MV1 Gun, MV4 Shield, MV7 Marker, MV31 Pulse Accelerator, MV33 Grav-inhibitor. Any number of Shas’la, up to two Weapons Experts, the others only once.',
    ops: [
      pfOp('pfsu', 'Shas’ui', [PFPC(3), ['Gun butt', 'M', 3, 4, 2, 3, '']], [
        ['Art of War', 'STRATEGIC GAMBIT if it is in the killzone. Select one until the end of the Turning Point, each of them once per battle. Mont’ka: +1" Move for your operatives. Kauyon: with a Conceal order your operatives can perform a free Markerlight action during their activation.'],
      ], { w: 8, lead: 1, must: 1 }),
      pfOp('pfag', 'Assault Grenadier', [['Fusion grenade', 'R', 4, 3, 4, 3, 'Range 6", Devastating 2, Limited 1, Piercing 2, Saturate'], PFPC(4), PFGB], [
        ['Grenadier Specialist', 'It can use frag and krak grenades without using up those of the equipment, with a Hit stat 1 better.'],
      ], { gren: ['frag', 'krak'] }),
      pfOp('pfbl', 'Blooded', [['Suppressed pulse carbine', 'R', 4, 3, 4, 5, 'Silent'], ['Bionic arm', 'M', 3, 4, 3, 4, '']], [
        ['Veteran', 'In a Turning Point in which you have used Art of War, it can use the other option (Mont’ka or Kauyon) instead during its activation.'],
      ], { w: 8 }),
      pfOp('pfco', 'Comms Specialist', [PFPC(4), ['Fists', 'M', 3, 5, 2, 3, '']], [
        ['Signal (1AP)', 'SUPPORT. One other of your operatives visible to and within 6" of it: +1 APL until the end of its next activation. Not within enemy control range.'],
      ]),
      pfOp('pfdc', 'Drone Controller', [PFPC(4), PFGB], [
        ['Drone Controller', 'While it is in the killzone, your DRONE operatives have +2" Move, and Saviour Protocols costs you 0CP.'],
        ['Remote Pilot (1AP)', 'One of your DRONE operatives performs one free action at once and moves no more than 2" in it. This can be an action that its Drone rule excludes. Can be performed several times in one activation, but not for the same action of the same drone. Not within enemy control range.'],
      ]),
      pfOp('pfmm', 'Marksman', [['Marksman rail rifle (standard)', 'R', 4, 3, 4, 4, 'Devastating 2, Lethal 5+, Piercing 1'], ['Marksman rail rifle (dart round)', 'R', 4, 3, 3, 4, 'Piercing 1, Silent'], PFGB], [
        ['Inertial Dampener', 'Changes to the Hit stat of its marksman rail rifle can be ignored.'],
      ]),
      pfOp('pfmd', 'Medical Technician', [PFPC(4), PFGB], [
        ['Medic!', 'The first time in each Turning Point that another of your operatives (no DRONE) would be incapacitated while visible to and within 3" of it, and neither is within control range of an enemy operative: it stays in play with 1 wound and can then perform a free Dash that ends within control range of the Medical Technician. Both have −1 APL until the end of their next activations. If it was its activation, that ends. Not if the Medical Technician is incapacitated or a target of that Shoot action.'],
        ['Medikit (1AP)', 'One of your operatives (no DRONE) within its control range regains up to 2D3 lost wounds, but not one that was saved by Medic! in this Turning Point. Not within enemy control range.'],
      ]),
      pfOp('pfsl', 'Shas’la', [PFPC(4), PFGB], [
        ['Group Activation', 'When it is expended, you activate another ready Shas’la before your opponent, if there is one. Never more than two in succession.'],
        ['Fearless on the Frontline', 'It can perform the Markerlight action within control range of an enemy operative, and its Fall Back costs 1 less AP.'],
      ], { multi: 1, grpA: 1 }),
      pfOp('pfti', 'Transpectral Interference', [PFPC(4), PFGB], [
        ['Multi-Dimensional Vision', 'When it shoots, enemy operatives cannot be obscured.'],
        ['System Jam (1AP)', 'One enemy operative visible to it: −1 APL until the end of its next activation. Not with a Conceal order or within enemy control range.'],
      ]),
      pfOp('pfwe', 'Weapons Expert', [['Ion rifle (standard)', 'R', 5, 4, 4, 5, 'Piercing Crits 1'], ['Ion rifle (overcharge)', 'R', 5, 4, 4, 5, 'Hot, Lethal 5+, Piercing 1'], ['Rail rifle', 'R', 4, 4, 4, 4, 'Devastating 2, Lethal 5+, Piercing 1'], PFGB], [], { slots: 2, lo: [[['Ion rifle', 'Rail rifle']]] }),
      pfDr(
        'pfrd',
        'MB3 Recon',
        [['Burst cannon (focused)', 'R', 5, 4, 3, 4, 'Ceaseless, Heavy (Reposition only), Punishing'], ['Burst cannon (sweeping)', 'R', 4, 4, 3, 4, 'Ceaseless, Heavy (Reposition only), Punishing, Torrent 1"']],
        [['Analyse', 'When it performs Markerlight, each other enemy operative visible to it and within 3" of the selected one gains a Markerlight token, too.'], PFMLT],
        'Charge, Dash, Fall Back, Fight, Markerlight, Reposition, Shoot',
        { apl: 3, w: 12 },
      ),
      pfDr('pfgd', 'MV1 Gun', [['Twin pulse carbine', 'R', 4, 4, 4, 5, 'Ceaseless']], [], 'Charge, Dash, Fall Back, Fight, Reposition, Shoot'),
      pfDr('pfsd', 'MV4 Shield', [], [['Shield Generator', 'Piercing is ignored when it is shot at. Once per Turning Point it ignores the damage of one Normal Dmg attack dice. Saviour Protocols costs 0CP if this drone takes the shot.']], 'Charge, Dash, Fall Back, Fight, Reposition'),
      pfDr('pfkd', 'MV7 Marker', [], [['High-intensity Markerlight', 'Its Markerlight action gives two tokens instead of one.'], PFMLT], 'Charge, Dash, Fall Back, Fight, Markerlight, Reposition'),
      pfDr('pfpa', 'MV31 Pulse Accelerator', [], [['Pulse Accelerator (1AP)', 'Until the start of its next activation or until it is incapacitated: when another of your operatives within 3" of it shoots with a pulse weapon (burst cannon and all pulse carbines), that weapon has Lethal 5+ and Severe.']], 'Charge, Dash, Fall Back, Fight, Pulse Accelerator, Reposition'),
      pfDr('pfgi', 'MV33 Grav-inhibitor', [], [
        ['Grav-inhibitor', 'An enemy operative that would move visible to and within 6" of it (not with Dash): the distance counts as 2" more, and the additional distances of Obstructing and Accessible terrain are ignored. Enemy operatives that fight or retaliate while visible to and within 6" of it have a Hit stat 1 worse for their melee weapons, cumulative with being injured.'],
      ], 'Charge, Dash, Fall Back, Fight, Reposition'),
    ],
    fac: [
      [
        'Markerlights',
        'Some operatives can perform the Markerlight action (1AP): one visible enemy operative gains a Markerlight token, no more than five. If an operative (not the MB3 Recon Drone) performs Shoot and Markerlight in one activation, both have the same target. When your operatives shoot a target with tokens with a weapon of their datacard (not the fusion grenade), they add up: 1 token: Saturate and Balanced. 2: Hit 1 better, not better than 3+. 3: the target cannot be obscured. 4: Seek Light. 5: Seek if the target is within 8". Once in each of its activations an enemy operative loses one token when it performs Dash, Charge, Fall Back or Reposition.',
      ],
    ],
    ploys: [
      ['Recon Sweep', 'S', 'Free Dash for operatives near one killzone edge.'],
      ['Suppressing Fire', 'S', 'No re-rolls for enemies that do not shoot at the closest valid target.'],
      ['Bonded', 'S', 'Ranged weapons have Accurate 1 within 3" of another operative (no DRONES).'],
      ['Take Cover', 'S', 'When shot at with any cover save: Save improved by 1.'],
      ['A Worthy Cause', 'F', 'Start of the Firefight phase: one free mission action.'],
      ['Supporting Fire', 'F', 'Shoot at an enemy within 6" although friendly operatives are within its control range.'],
      ['Saviour Protocols', 'F', 'A DRONE within 3" takes the shot.'],
      ['Point-Blank Fusillade', 'F', 'Retaliate with a ranged weapon.'],
    ],
    eq: [
      ['Target Analysis Optic', 'Once per Turning Point, when shooting: the target counts as having one more Markerlight token.', { tp: 1 }],
      ['High-intensity Markerlight', 'Twice per Turning Point a Markerlight action gives two tokens instead of one.'],
      ['Photon Grenade', 'Once per Turning Point (1AP): on a 3+ a visible enemy operative has −2" Move until the end of its next activation.', { tp: 1 }],
      ['Orbital Survey Uplink', 'Once per Turning Point a Markerlight action gives its token to any enemy operative in the killzone.', { tp: 1 }],
    ],
  },
  tokens: [
    { k: 'pfml', n: 'Markerlight', t: 'Pathfinders that shoot it add up: 1 Saturate and Balanced, 2 Hit 1 better (up to 3+), 3 not obscured, 4 Seek Light, 5 Seek within 8". It loses one when it moves in its activation.', sym: 'aim', col: '#ff6b5e', on: 'foe', c: 'R', bad: 1, lv: ['0', '1', '2', '3', '4', '5'] },
    PHOTOK,
    { k: 'pfmo', n: 'Mont’ka', t: 'Art of War: +1" Move for the kill team until the end of the Turning Point.', sym: 'move', col: '#ffd34d', on: 'own', c: 'A', kw: 'ta|pathfinders|pfsu|0', get: (s, o) => pfArt(s) === 'm' && teamTok(s, o) },
    { k: 'pfka', n: 'Kauyon', t: 'Art of War: free Markerlight action with a Conceal order until the end of the Turning Point.', sym: 'eye', col: '#ffd34d', on: 'own', c: 'A', kw: 'ta|pathfinders|pfsu|0', get: (s, o) => pfArt(s) === 'k' && teamTok(s, o) },
    { k: 'medic', n: 'Medic!', t: 'Not again before the next Turning Point.', sym: 'cross', col: '#ff7d72', on: 'own', op: ['pfmd'], used: 1, tp: 1, c: 'A', ab: 1 },
    { k: 'pffg', wp: 'Fusion grenade', n: 'Fusion Grenade', t: 'Limited 1: this weapon cannot be used again in this battle.', sym: 'FG', col: '#ffb36b', on: 'own', op: ['pfag'], used: 1, c: 'W', ab: 1 },
    { k: 'pfsg', f: 'ihU', n: 'Shield Generator', t: 'Used in this Turning Point.', sym: 'shield', col: '#7fd8ff', on: 'own', op: ['pfsd'], used: 1, tp: 1, c: 'A', ab: 1 },
    { k: 'pfpu', n: 'Pulse Accelerator', t: 'Until its next activation, other Pathfinders within 3" that shoot with a pulse weapon have Lethal 5+ and Severe.', sym: 'atom', col: '#7fd8ff', on: 'own', c: 'A', kw: 'ta|pathfinders|pfpa|0', get: (s, o) => (lstE(s, 'pfpu') === o.id ? 1 : 0) },
    eqTok('pfto', 'Target Analysis Optic', 'eye', '#7fd8ff'),
    eqTok('pfpt', 'Photon Grenade', 'star', '#fff3a0'),
    { k: 'pfhi', n: 'High-intensity Markerlight', t: 'Used once or twice in this Turning Point.', sym: 'aim', col: '#7fd8ff', on: 'own', used: 1, c: 'E', get: (s, o) => tpN(s, 'pfhi') && teamTok(s, o) },
    eqTok('pfou', 'Orbital Survey Uplink', 'radio', '#7fd8ff'),
  ],
  PLOYX: {
    'Recon Sweep': {
      k: 'Your operatives wholly within 6" of one killzone edge (not your own) perform a free Dash.',
      e: ['Not in the first Turning Point.', 'Select one killzone edge, not your own. Each of your operatives wholly within 6" of it can immediately perform a free Dash action, in an order of your choice.', 'Each of these moves has to end wholly within 6" of a killzone edge that is not your own.'],
    },
    'Suppressing Fire': {
      k: 'Enemies that shoot at anything but the closest valid target cannot re-roll their attack dice.',
      e: ['Until the end of the TP, whenever an enemy operative performs Shoot and its target is not the closest valid target, your opponent cannot re-roll the attack dice. With Blast and Torrent the primary target counts.', 'Your operatives that have a Conceal order or are obscured do not count as the closest one.'],
      m: 's',
      r: 'd',
      dn: 'No re-rolls of the attack dice if it is not the closest valid target.',
    },
    Bonded: {
      k: 'Ranged weapons have Accurate 1 within 3" of another operative of the kill team.',
      e: ['Until the end of the TP, whenever one of your operatives (no DRONE) shoots, or retaliates with a ranged weapon (Point-Blank Fusillade), and is within 3" of another one (no DRONE), its ranged weapons have Accurate 1.'],
      m: 'sf',
      r: 'ad',
      dn: 'Accurate 1 within 3" of another operative (no DRONE).',
    },
    'Take Cover': {
      k: 'Shot at with any cover save: the Save stat is 1 better.',
      e: ['Until the end of the TP, whenever an operative shoots one of your operatives and you can retain any cover saves, its Save stat is improved by 1.'],
      m: 's',
      r: 'd',
      dn: 'Save 1 better if cover saves can be retained.',
    },
    'A Worthy Cause': {
      k: 'One operative performs a free mission action.',
      w: 'At the start of the Firefight phase, before the first activation.',
      e: ['One of your operatives (no DRONE) can immediately perform a free mission action.'],
    },
    'Supporting Fire': {
      k: 'Friendly operatives within the control range of the target do not prevent the shot.',
      w: 'When one of your operatives performs Shoot and you select a valid target within 6" of it.',
      e: ['Other operatives of your kill team within control range of that enemy operative do not prevent it from being selected.'],
      m: 's',
      r: 'a',
      dn: 'The target may be within control range of friendly operatives.',
    },
    'Saviour Protocols': TAUSAVE,
    'Point-Blank Fusillade': {
      k: 'It retaliates with one of its ranged weapons, but cannot block.',
      w: 'When one of your operatives (no DRONE) retaliates that was not within control range of enemy operatives at the start of this activation or counteraction.',
      e: [
        'It uses one of its ranged weapons (no grenade) as a melee weapon in this fight.',
        'It cannot block, and Devastating, Piercing and Torrent have no effect.',
        'If it is ready, has an Engage order and retaliates with a pulse weapon, it resolves the first attack dice instead of the attacker.',
      ],
      m: 'f',
      r: 'd',
      dn: 'Retaliates with a ranged weapon, no blocking.',
    },
  },
  MOM: {
    'A Worthy Cause': { at: 'any', if: s => (g().step !== 'fire' || g().act || g().ops.flat().some(o => !o.inc && !o.esc && o.st === 'X') ? 'At the start of the Firefight phase' : ownOps(s).some(o => !isDrone(s, o)) ? '' : 'Nobody in the killzone') },
    'Supporting Fire': { at: 'aim', by: 'a', m: 's' },
    'Saviour Protocols': TAUMOM,
    'Point-Blank Fusillade': { at: 'target', by: 'd', m: 'f', if: () => (isDrone(D().ds, dOp(1)) ? 'Not for a DRONE' : pfGuns(D().ds, dOp(1)).length ? '' : 'No ranged weapon') },
  },
  SPCOND: {
    'Suppressing Fire': () => 'it is shot at and is not the closest valid target',
    Bonded: (s, o) => (isDrone(s, o) ? null : 'it is within 3" of another Pathfinder (no DRONE)'),
  },
  SPTXT: {
    'Suppressing Fire': 'the enemy cannot re-roll its attack dice',
    Bonded: 'its ranged weapons have Accurate 1',
  },
  FEX: {
    'Target Analysis Optic': ['Once per TP, when one of your operatives (no DRONE) performs Shoot and you select a valid target that has any of your Markerlight tokens:', 'until the end of that action it counts as having one more. With Blast and Torrent only the primary target.'],
    'High-intensity Markerlight': ['Up to twice per TP, when one of your operatives (not the MV7 Marker Drone) performs the Markerlight action:', 'the enemy operative gains two Markerlight tokens instead of one.'],
    'Photon Grenade': ['Once per TP, one of your operatives with the Markerlight action (no DRONE) can perform a unique action for 1AP:', '<b>Photon Grenade</b>: one enemy operative visible to it, roll a D6. On a 3+ its Move stat is 2" lower until the end of its next activation. Not within control range of an enemy operative.'],
    'Orbital Survey Uplink': ['Once per TP, when one of your operatives performs the Markerlight action:', 'one enemy operative anywhere in the killzone gains the token instead, visible or not.', 'Not together with either High-intensity Markerlight rule or Analyse.'],
  },
  UACTT: [['pfpg', 'Photon Grenade']],
  UACT: Object.assign(Object.fromEntries(PFML.concat('pfrd', 'pfkd').map(k => [k, [['pfml', 'Markerlight'], ['pfmu', 'Markerlight (Orbital Survey Uplink)']]])), {
    pfco: [['pfml', 'Markerlight'], ['pfmu', 'Markerlight (Orbital Survey Uplink)'], ['pfsi', 'Signal']],
    pfdc: [['pfml', 'Markerlight'], ['pfmu', 'Markerlight (Orbital Survey Uplink)'], ['pfrp', 'Remote Pilot']],
    pfmd: [['pfml', 'Markerlight'], ['pfmu', 'Markerlight (Orbital Survey Uplink)'], ['mdk', 'Medikit']],
    pfti: [['pfml', 'Markerlight'], ['pfmu', 'Markerlight (Orbital Survey Uplink)'], ['pfsj', 'System Jam']],
    pfpa: [['pfpu', 'Pulse Accelerator']],
  }),
  UTX: {
    pfml: 'One enemy operative visible to it gains one of your Markerlight tokens, no more than five. If it also performs Shoot in this activation (not the MB3 Recon Drone), both actions have the same target. Not within control range of an enemy operative, except for a Shas’la.',
    pfmu: 'The Markerlight action with the Orbital Survey Uplink, once per Turning Point: one enemy operative anywhere in the killzone gains one token, visible or not. Not within control range of an enemy operative, except for a Shas’la.',
    pfpg: 'One enemy operative visible to it: on a D6 of 3+ its Move stat is 2" lower until the end of its next activation. Once per Turning Point, not within control range of an enemy operative.',
    pfsi: 'SUPPORT. One other of your operatives visible to and within 6" of it adds 1 to its APL stat until the end of its next activation. Not within control range of an enemy operative.',
    pfrp: 'One of your DRONE operatives performs one free action at once, moving no more than 2" in it. Actions that its Drone rule excludes are possible, too. Several times per activation, but not the same action of the same drone twice. Not within control range of an enemy operative.',
    pfsj: 'One enemy operative visible to it has −1 APL until the end of its next activation. Not with a Conceal order or within control range of an enemy operative.',
    pfpu: 'Until the start of its next activation or until it is incapacitated, pulse weapons of your other operatives within 3" of it have Lethal 5+ and Severe when they shoot.',
  },
  UAX: {
    pfml: { near: 1, why: (a, o) => pfMlWhy(a, o, 'pfmu'), to: a => pfMlTo(a), do: (a, o, x) => pfMark(a, o, x, o.tpl === 'pfkd' ? 2 : 1) },
    pfmu: {
      near: 1,
      on: s => eqHas(s, 'Orbital Survey Uplink'),
      why: (a, o) => (onceLeft(a.s, 'Orbital Survey Uplink') ? pfMlWhy(a, o, 'pfml') : 'once per Turning Point'),
      to: a => pfMlTo(a),
      do: (a, o, x) => (onceSet(a.s, 'Orbital Survey Uplink', 1), pfMark(a, o, x, 1, 1)),
    },
    pfpg: {
      on: (s, o) => PFML.includes(o.tpl) && eqHas(s, 'Photon Grenade'),
      why: a => (onceLeft(a.s, 'Photon Grenade') ? '' : 'once per Turning Point'),
      to: a => foeOps(a.s, a.ctrl),
      do: (a, o, x) => (onceSet(a.s, 'Photon Grenade', 1), phoAsk(a, x, 'Photon Grenade')),
    },
    pfsi: { to: (a, o) => ownOps(a.s).filter(x => x !== o), do: (a, o, x) => (aplUp(x, 'Signal'), `${x.name}: +1 APL`) },
    pfrp: {
      again: 1,
      to: a => ownOps(a.s).filter(x => isDrone(a.s, x)),
      do: (a, o, x) => {
        a.uaM = '';
        tmFree(a.s, x, 'Remote Pilot');
        return `${x.name} performs a free action`;
      },
    },
    pfsj: { why: (a, o) => (o.order === 'C' ? 'not with a Conceal order' : ''), to: a => foeOps(a.s, a.ctrl), do: (a, o, x) => (apeAdd(x, 'pfsj'), `${x.name}: −1 APL until the end of its next activation`) },
    pfpu: { near: 1, do: (a, o) => (lstCast(a, o, 'pfpu', o, ''), 'pulse weapons within 3" have Lethal 5+ and Severe') },
  },
  APE: { pfsj: ['System Jam', 'A'] },
  GRENS: { pfag: /^(frag|krak)/i },
  MEDK: { pfmd: { w: 1 } },
  IHN: { pfsd: 'Shield Generator' },
  IHP: { pfsd: 'Turning Point' },
  SWAP: { 'Saviour Protocols': TAUSWAP },
  LASTACT: {
    'Remote Pilot': { team: 'pathfinders', ploy: 1, live: 1, no: [], t: () => 'one free action. It moves no more than 2" in it.' },
    'A Worthy Cause': { team: 'pathfinders', ploy: 1, live: 1, only: ['op'], no: [], t: () => 'one free mission action.' },
  },
  OPSQ: {
    'Recon Sweep': { t: 'Your operatives wholly within 6" of one killzone edge (not your own) can each perform a free Dash. It has to end wholly within 6" of a killzone edge that is not your own.', max: 12, do: (s, o) => (posMove(o), 'free Dash action') },
    'A Worthy Cause': { t: 'Which operative performs the free mission action?', max: 1, if: (s, o) => !isDrone(s, o), do: (s, o) => (tmFree(s, o, 'A Worthy Cause'), 'free mission action') },
    Analyse: { t: 'Which other enemy operatives are visible to the MB3 Recon Drone and within 3" of the one it has selected? Each of them gains a Markerlight token.', max: 20, who: 'foe', if: (s, o, p) => o.id !== p.not, do: (s, o) => `Markerlight token (${pfGain(o, 1)})` },
  },
  FREEFX: {
    'pathfinders:Markerlights': {
      '1 token': [['s', 'a', { wr: { sat: 1, bal: 1 } }]],
      '2 tokens': [['s', 'a', { wr: { sat: 1, bal: 1 }, hit: -1 }]],
      '3 tokens': [['s', 'a', { wr: { sat: 1, bal: 1 }, hit: -1, noobs: 1 }]],
      '4 tokens': [['s', 'a', { wr: { sat: 1, bal: 1, seekl: 1 }, hit: -1, noobs: 1 }]],
      '5 tokens': [['s', 'a', { wr: { sat: 1, bal: 1, seek: 1 }, hit: -1, noobs: 1 }]],
    },
    'Point-Blank Fusillade': { blocks: [['f', 'd', { noblk: 1 }]], 'first strike': [['f', 'd', { noblk: 1, first: 1 }]] },
  },
  rules: [
    { n: 'Markerlights', m: 's', r: 'a', if: c => pfTok(c) > 0, fx: c => pfFx(c, 1, Math.min(4, pfTok(c))) },
    { n: 'Markerlights', m: 's', r: 'a', if: c => pfTok(c) === 5 || (pfTok(c) === 4 && pfOptic(c)), ask: 'the target is within 8" (5 tokens: Seek)', fx: { wr: { seek: 1 } } },
    {
      n: 'Target Analysis Optic',
      m: 's',
      r: 'a',
      eq: 1,
      key: 'pfta',
      if: c => !isDrone(c.s, c.o) && pfTok(c) > 0 && pfTok(c) < 5 && !(c.a && c.a.atk && c.a.atk.more) && (onceLeft(c.s, 'Target Analysis Optic') || !!(c.a && c.a.atk && c.a.atk.pfta)),
      ask: 'the target counts as having one more Markerlight token (once per Turning Point)',
      fx: c => pfFx(c, pfTok(c) + 1, pfTok(c) + 1),
      on: (c, v, t) => {
        onceSet(c.s, 'Target Analysis Optic', 1);
        t.pfta = 1;
      },
    },
    { n: 'Inertial Dampener', m: 's', r: 'a', op: ['pfmm'], wp: '^marksman rail rifle', fx: { nohit: 1 } },
    { n: 'Multi-Dimensional Vision', m: 's', r: 'a', op: ['pfti'], fx: { noobs: 1 } },
    { n: 'Shield Generator', m: 's', r: 'd', op: ['pfsd'], fx: { noprc: 1 } },
    { n: 'Pulse Accelerator', m: 's', r: 'a', if: c => PFPULSE.test(c.w.n || '') && !!lstE(c.s, 'pfpu') && c.o && c.o.tpl !== 'pfpa', ask: 'it is within 3" of the Pulse Accelerator Drone', fx: { wr: { leth: 5, sev: 1 } } },
    { n: 'Grav-inhibitor', m: 'f', r: 'ad', self: ['pfgi'], if: c => !!opTpl(c.s, 'pfgi'), ask: 'the enemy operative is visible to and within 6" of the Grav-inhibitor Drone', fx: { fhit: 1 } },
    { n: 'Suppressing Fire', m: 's', r: 'd', ploy: 1, ask: 'it is not the closest valid target (Pathfinders with a Conceal order or obscured do not count)', fx: { norr: 1 } },
    { n: 'Bonded', m: 's', r: 'a', ploy: 1, if: c => pfPair(c), ask: 'it is within 3" of another operative (no DRONE)', fx: { wr: { acc: 1 } } },
    { n: 'Bonded', m: 'f', r: 'd', ploy: 1, if: () => !!dFx('pfb'), fx: { wr: { acc: 1 } } },
    { n: 'Point-Blank Fusillade', m: 'f', r: 'd', fp: 'atk', fx: c => (c.o && c.o.st === 'R' && c.o.order === 'E' && PFPULSE.test(c.w.n || '') ? { noblk: 1, first: 1 } : { noblk: 1 }) },
  ],
  gambits: [
    {
      k: 'pfaw',
      n: 'Art of War',
      op: ['pfsu'],
      if: s => !pfArtU(s).m || !pfArtU(s).k || gmUsed(s, 'pfaw'),
      t: 'Select one until the end of the Turning Point, each of them once per battle:',
      pick: s => [!pfArtU(s).m && ['m', 'Mont’ka', '+1" Move'], !pfArtU(s).k && ['k', 'Kauyon', 'free Markerlight with a Conceal order']].filter(Boolean),
      do: (s, v) => {
        const G = g();
        (G.pfA = G.pfA || [{}, {}])[s] = Object.assign({}, G.pfA[s], { [v]: G.tp });
        return v === 'm' ? 'Mont’ka, +1" Move' : 'Kauyon, free Markerlight action with a Conceal order';
      },
    },
  ],
  btns: [
    { k: 'pfve', n: 'Veteran', op: ['pfbl'], tog: 1, if: a => !a.ca && !!pfArt(a.s), lab: a => `Veteran: ${pfArt(a.s) === 'm' ? 'Kauyon instead of Mont’ka' : 'Mont’ka instead of Kauyon'} in this activation` },
    {
      k: 'pfhi',
      n: 'High-intensity Markerlight',
      if: (a, o, s) => eqHas(s, 'High-intensity Markerlight') && tpN(s, 'pfhi') < 2 && !!a.pfH && a.acts.length === a.pfH[1],
      lab: (a, o, s) => `High-intensity Markerlight: a second token (${2 - tpN(s, 'pfhi')} left in this Turning Point)`,
      do: (a, o, v, s) => {
        const x = g().ops.flat().find(y => y.id == a.pfH[0]);
        a.pfH = null;
        tpAdd(s, 'pfhi');
        return `${x.name}: ${pfGain(x, 1)} Markerlight tokens`;
      },
    },
  ],
  hints: [
    { n: 'Mont’ka', if: a => pfMode(a) === 'm', t: '+1" Move, already added.' },
    { n: 'Kauyon', if: (a, o) => pfMode(a) === 'k' && !a.ca && o.order === 'C' && pfHasMl(o), t: 'its Markerlight action is free.' },
    { n: 'Markerlight', if: a => !!pfOnly(a), t: a => `it can only shoot ${pfOnly(a).name} in this activation, the target of its Markerlight action.` },
    { n: 'Grav-inhibitor', foe: 1, if: (a, o, s) => !!opTpl(s, 'pfgi'), t: 'moves (not Dash) visible to and within 6" of the Grav-inhibitor Drone count as 2" more, without the additions for Obstructing and Accessible terrain.' },
    { n: 'Markerlights', foe: 1, if: (a, o) => pfN(o) > 0 && !a.ca && !a.int && !a.pfL, t: 'it loses one Markerlight token with its first Dash, Charge, Fall Back or Reposition.' },
  ],
  hooks: {
    ready: () => pfSides().forEach(s => g().ops[s].forEach(o => o.tpl === 'pfsd' && delete o.ihU)),
    ployNo: (s, x) => (isPf(s) && x.n === 'Recon Sweep' && g().tp === 1 ? 'Not during the first Turning Point' : ''),
    freeP: (s, x) => isPf(s) && x.n === 'Saviour Protocols' && !!opTpl(s, 'pfdc'),
    ways: (s, x) => (isPf(s) && x.n === 'Saviour Protocols' && g().act && g().act.atk && g().act.s !== s && opTpl(s, 'pfsd') && !freeP(s, x) ? [{ k: 'pfsh', n: x.n + ': the Shield Drone takes the shot', c: 0 }] : []),
    way: (s, x, w, on) => {
      if (w.k === 'pfsh' && g().act && g().act.atk) g().act.atk.pfS = on ? 1 : 0;
    },
    mvUp: (s, o) => (!isPf(s) || !isTeamOp(o) ? 0 : (isDrone(s, o) && opTpl(s, 'pfdc') ? 2 : 0) + (pfMode(g().act && g().act.s === s && g().act.id == o.id ? g().act : { s }) === 'm' ? 1 : 0)),
    cost: (a, k) => (/^pfm[lu]$/.test(k) && !a.ca && pfMode(a) === 'k' && actOp() && actOp().order === 'C' ? [0] : null),
    less: (a, o, k, c) => (o.tpl === 'pfsl' && k === 'fb' ? [Math.max(0, c - 1)] : null),
    actWhy: (a, o, k) => {
      if (!isPf(a.s) || !isTeamOp(o)) return '';
      if (a.int && a.int.n === 'Remote Pilot') return ((a.int.act || {}).pfR || []).some(x => x[0] === o.id && sameAct(x[1], k)) ? 'already performed with Remote Pilot in this activation' : '';
      return isDrone(a.s, o) ? droneWhy(k, { pfrd: /^(sht|ua:pfm[lu])$/, pfgd: /^sht$/, pfkd: /^ua:pfm[lu]$/, pfpa: /^ua:pfpu$/ }[o.tpl]) : '';
    },
    freed: a => {
      if (a.int.n === 'Remote Pilot' && a.int.act && a.acts.length) (a.int.act.pfR = a.int.act.pfR || []).push([a.id, a.acts[a.acts.length - 1][0]]);
    },
    aim: (a, t) => {
      if (isPf(a.s) && t.k === 'sht' && !t.more && dOp(1)) a.pfT = [D().ds, dOp(1).id];
    },
    only: a => {
      const x = a && a.atk && a.atk.k === 'sht' && !a.atk.more && a.atk.st !== 'more' && pfOnly(a);
      return x ? [sideOf(x), x.id] : null;
    },
    did: (a, o, k) => {
      if (a.ca || a.int || a.pfL || !/^(rep|dash|fb|chg)$/.test(k) || !pfN(o) || !pfSides().some(s => s !== a.s)) return;
      a.pfL = k;
      o.tok = Object.assign({}, o.tok, { pfml: pfN(o) - 1 });
      log(`${o.name} loses a Markerlight token (${pfN(o)} left)`);
    },
    undid: (a, o, x) => {
      if (!a.pfL || x[0] !== a.pfL) return;
      a.pfL = 0;
      pfGain(o, 1);
    },
    /* cancelled: the token comes back */
    unact: (a, o) => a.pfL && pfGain(o, 1),
    wps: (s, o) => (isPf(s) && !FRM && D().mode === 'fight' && D().ds === s && dOp(1) === o && dFx(rFpKey(1, 'Point-Blank Fusillade')) ? pfGuns(s, o) : []),
    ploy: (s, n, back) => {
      if (!isPf(s) || n !== 'Point-Blank Fusillade' || !atkNow()) return;
      if (back) {
        loadTplWeapon(1);
        return;
      }
      const L = pfGuns(s, dOp(1));
      D().dw = wpObj(L[0]);
      D().fx.pfq = L.length > 1 ? 1 : 0;
      D().fx.pfbq = ployOn(s, 'Bonded') && pfPair({ s, o: dOp(1) }) ? 1 : 0;
    },
    react: t => {
      const s = D().ds;
      if (t.st !== 'target' || !isPf(s)) return [];
      if (!dFx('pfq') && dFx('pfbq'))
        return [{ s, n: 'Bonded, distance', h: `<h3>Bonded${nib('Bonded', s)}</h3><h4 class="ask">Is ${esc(dOp(1).name)} within 3" of another operative (no DRONE)?</h4><div class="row"><button class="pri" data-a="f:pfbon" data-s="${s}">Yes: Accurate 1</button></div>` }];
      if (!dFx('pfq')) return [];
      const L = pfGuns(s, dOp(1));
      return [{ s, n: 'Point-Blank Fusillade, weapon', h: `<h3>Point-Blank Fusillade${nib('Point-Blank Fusillade', s)}</h3><h4 class="ask">Which weapon does ${esc(dOp(1).name)} use?</h4><div class="acts">${L.map(x => `<button data-a="f:pfgun" data-s="${s}" data-v="${esc(x[0])}">${esc(x[0])}<i>${x[2]}× ${x[3]}+ ${x[4]}/${x[5]}</i></button>`).join('')}</div>` }];
    },
    /* Hot also applies to a weapon used in this way */
    fought: (F, A0, D0) => {
      if (!D0 || !D0.w || !isPf(D().ds) || !D().dw.r.hot || !dFx(rFpKey(1, 'Point-Blank Fusillade'))) return;
      const r = d6(),
        h = effHit(1).h;
      if (r < h) hurt(D0, r * 2, `Hot (D6 = ${r})`);
      else log(`${D0.name}: Hot, D6 = ${r}, no damage`);
    },
    click: (k, t) => {
      const s = +t.dataset.s;
      if (k === 'pfbon' && atkNow() && isPf(s) && dFx('pfbq')) {
        push();
        Object.assign(D().fx, { pfbq: 0, pfb: 1 });
        return true;
      }
      const x = k === 'pfgun' && atkNow() && isPf(s) && pfGuns(s, dOp(1)).find(y => y[0] === t.dataset.v);
      if (!x) return false;
      push();
      D().dw = wpObj(x);
      D().fx.pfq = 0;
      return true;
    },
  },
});
/* ================= CODE ================= */
/* G.pfA[s] = {m, k: Turning Point in which Mont'ka or Kauyon was selected};   a.pfve = the Blooded uses the other option;   a.pfM = [side, id] target of its Markerlight action, a.pfT = of its Shoot action;
   a.pfH = [id, number of actions]: this Markerlight action can still get High-intensity;   a.pfL = the move with which it has lost a token in this activation;   a.pfR = [[drone, action]] of Remote Pilot;
   a.atk.pfS = only the Shield Drone takes the shot;   a.atk.pfta = Target Analysis Optic is used */
const isPf = s => isT(s, 'pathfinders');
const pfSides = () => [0, 1].filter(s => isPf(s) && !gbNpo(s));
/* ---------- Markerlights ---------- */
const pfN = o => +((o && o.tok) || {}).pfml || 0;
function pfGain(o, n) {
  o.tok = Object.assign({}, o.tok, { pfml: Math.min(5, pfN(o) + n) });
  return o.tok.pfml;
}
const pfHasMl = o => PFML.concat('pfrd', 'pfkd').includes(o.tpl);
/* tokens that count for this attack: only with a weapon of the datacard, not the fusion grenade */
const pfTok = c => (c.o && !/^fusion grenade/i.test(c.w.n || '') && ((tplOf(c.s, c.o) || {}).wp || []).some(w => w[0] === c.w.n) ? pfN(c.x) : 0);
const pfOptic = () => !!dOpt(0).pfta;
/* what the tokens from number i to number n give */
function pfFx(c, i, n) {
  const is = k => i <= k && n >= k,
    inj = (c.d.cond || {}).injA && !noInj(0) ? 1 : 0,
    wr = Object.assign({}, is(1) && { sat: 1, bal: 1 }, is(4) && { seekl: 1 });
  return Object.assign({ wr }, is(2) && (+c.w.hit || 4) + inj > 3 && { hit: -1 }, is(3) && { noobs: 1 });
}
/* Shoot and Markerlight in one activation: only the same target, not for the MB3 Recon Drone */
const pfSame = (a, x) => (x && !(actOp() && actOp().tpl === 'pfrd') ? opAt(...x) : null);
const pfOnly = a => {
  const x = a.pfM && pfSame(a, a.pfM);
  return x && inKz(x) ? x : null;
};
const pfMlWhy = (a, o, other) => (a.cr === 1 && o.tpl !== 'pfsl' ? CRWHY : didAct(a, 'ua:' + other) ? 'Already used this activation' : '');
const pfMlTo = a => {
  const x = didAct(a, 'sht') && a.pfT && pfSame(a, a.pfT);
  return foeOps(a.s, a.ctrl).filter(y => !x || y === x);
};
function pfMark(a, o, x, n, up) {
  a.pfM = [sideOf(x), x.id];
  a.pfH = up || n > 1 ? null : [x.id, a.acts.length];
  const m = `${x.name}: ${pfGain(x, n)} Markerlight token${pfN(x) > 1 ? 's' : ''}`;
  if (o.tpl === 'pfrd' && !up && foeOps(a.s, a.ctrl).length > 1) opsAsk(a.s, 'Analyse', { not: x.id });
  return m;
}
/* ---------- Art of War ---------- */
const pfArtU = s => ((g() || {}).pfA || [])[s] || {};
const pfArt = s => (isPf(s) ? ['m', 'k'].find(v => pfArtU(s)[v] === g().tp) || '' : '');
/* the option that applies in this activation: the Blooded can use the other one */
const pfMode = a => {
  const v = pfArt(a.s);
  return v && a.pfve ? (v === 'm' ? 'k' : 'm') : v;
};
/* ---------- other ---------- */
const pfPair = c => !!c.o && !isDrone(c.s, c.o) && ownOps(c.s).some(o => o !== c.o && !isDrone(c.s, o));
/* its ranged weapons as melee weapons (Point-Blank Fusillade) */
const pfGuns = (s, o) =>
  o
    ? loWeapons(tplOf(s, o), o, tplOf(s, o).wp)
        .filter(x => x[1] === 'R' && !/grenade/i.test(x[0]))
        .map(x => [x[0], 'M', ...x.slice(2, 6), (x[6] || '').split(', ').filter(r => r && !/^(Devastating|Piercing|Torrent)/.test(r)).join(', '), {}])
    : [];

/* teams/tempestus-aquilons: Tempestus Aquilons: datacards, ploys, equipment; Drop Insertion (set up above, Drop markers, landing), Gunfight, Command, Eye Above */
const AQF = ['Fists', 'M', 3, 4, 2, 3, ''],
  AQP = ['Hot-shot laspistol', 'R', 4, 3, 3, 4, 'Range 8"'],
  AQC = ['Hot-shot lascarbine', 'R', 4, 3, 3, 4, ''];
addTeam('tempestus-aquilons', {
  ctl: [{ n: 'Drop and Secure', if: s => ployOn(s, 'Drop and Secure'), own: 1, sel: 1, mk: /^dsec$/ }],
  data: {
    arch: ['Recon', 'Seek & Destroy'],
    about: 'Elite Imperial paratroopers. Part of the team waits above and lands where it is needed, with strong weapons at short distance.',
    size: 11,
    sel: '1 Tempestor, 1 Servo-sentry and 9 from Grenadier, Gunfighter, Gunner (melta), Gunner (plasma), Marksman, Precursor, Trooper. Other than Troopers, each only once.',
    ops: [
      {
        k: 'aqte',
        n: 'Tempestor',
        apl: 3,
        mv: 6,
        sv: 4,
        w: 9,
        base: 28,
        lead: 1,
        must: 1,
        lo: [[['Hot-shot laspistol'], ['Power weapon']], [['Relic bolt pistol'], ['Chainsword']], [['Hot-shot lascarbine'], ['Fists']]],
        wp: [
          AQC,
          AQP,
          ['Relic bolt pistol', 'R', 4, 3, 3, 5, 'Range 8", Lethal 5+'],
          ['Chainsword', 'M', 4, 3, 4, 5, ''],
          ['Fists', 'M', 3, 3, 2, 3, ''],
          ['Power weapon', 'M', 4, 3, 4, 6, 'Lethal 5+'],
        ],
        ab: [
          [
            'Tempestus Veteran',
            'Once per battle one of these costs you 0CP: a Firefight Ploy whose specified operative is this one, or a Command Re-roll for attack or defence dice rolled for this operative.',
          ],
          [
            'Command (1AP)',
            'SUPPORT. One other friendly Tempestus Aquilon operative (not the Servo-sentry) visible to and within 6" of this operative adds 1 to its APL stat until the end of its next activation. Not while within control range of an enemy operative.',
          ],
        ],
      },
      {
        k: 'aqgr',
        n: 'Grenadier',
        apl: 2,
        mv: 6,
        sv: 4,
        w: 8,
        base: 28,
        gren: ['frag', 'krak'],
        wp: [AQP, ['Melta bomb', 'R', 4, 3, 5, 3, 'Range 3", Devastating 3, Heavy (Reposition only), Limited 1, Piercing 2'], AQF],
        ab: [
          [
            'Grenadier',
            'This operative can use frag, krak, smoke and stun grenades, even without that equipment and without counting them towards their limited uses. When it uses a frag or krak grenade, its Hit stat is improved by 1.',
          ],
        ],
      },
      {
        k: 'aqgu',
        n: 'Gunfighter',
        apl: 2,
        mv: 6,
        sv: 4,
        w: 8,
        base: 28,
        wp: [
          ['Hot-shot laspistols (focused)', 'R', 4, 3, 3, 4, 'Range 8", Ceaseless, Rending'],
          ['Hot-shot laspistols (salvo)', 'R', 4, 4, 3, 4, 'Range 8", Salvo'],
          ['Hot-shot laspistols (point-blank)', 'M', 4, 3, 3, 4, 'Ceaseless'],
        ],
        ab: [
          [
            'Gunfight',
            'When an enemy operative within 8" shoots this operative, count its discarded fails. After that action, before incapacitated operatives are removed (this one too), this operative can perform a free Shoot action and change its order to Engage for it. It can only shoot that enemy operative, with the focused profile, and collects 1 attack dice plus 1 for each of those fails, no more than 4.',
          ],
        ],
      },
      {
        k: 'aqgm',
        n: 'Gunner (melta)',
        apl: 2,
        mv: 6,
        sv: 4,
        w: 8,
        base: 28,
        wp: [['Melta carbine', 'R', 4, 3, 6, 3, 'Range 6", Devastating 4, Piercing 2'], AQF],
        ab: [],
      },
      {
        k: 'aqgp',
        n: 'Gunner (plasma)',
        apl: 2,
        mv: 6,
        sv: 4,
        w: 8,
        base: 28,
        wp: [['Plasma carbine (standard)', 'R', 4, 3, 4, 6, 'Piercing 1'], ['Plasma carbine (supercharge)', 'R', 4, 3, 5, 6, 'Hot, Lethal 5+, Piercing 1'], AQF],
        ab: [],
      },
      {
        k: 'aqma',
        n: 'Marksman',
        apl: 2,
        mv: 6,
        sv: 4,
        w: 8,
        base: 28,
        wp: [
          ['Hot-shot long-las (concealed)', 'R', 4, 2, 3, 3, 'Devastating 3, Heavy, Silent, Concealed Position'],
          ['Hot-shot long-las (mobile)', 'R', 4, 3, 3, 4, ''],
          ['Hot-shot long-las (stationary)', 'R', 4, 2, 3, 3, 'Devastating 3, Heavy'],
          AQF,
        ],
        ab: [
          [
            'Sniper’s Vantage',
            'While this operative is on Vantage terrain and shoots an operative with an Engage order that is at least 2" lower, its hot-shot long-las has Severe.',
          ],
        ],
      },
      {
        k: 'aqpr',
        n: 'Precursor',
        apl: 2,
        mv: 6,
        sv: 4,
        w: 8,
        base: 28,
        wp: [AQP, ['Tempestus dagger', 'M', 4, 3, 3, 4, 'Ceaseless, Lethal 5+']],
        ab: [
          ['Vicious Knife Fighter', 'When this operative fights, you resolve another of its attack dice right after its first one, before your opponent.'],
          ['Dynamic', 'After this operative has performed the Shoot or Fight action, it can immediately perform a free Dash action, also after a Charge in the same activation.'],
        ],
      },
      {
        k: 'aqss',
        n: 'Servo-sentry',
        apl: 2,
        mv: 4,
        sv: 3,
        w: 10,
        base: 40,
        must: 1,
        solo: 1,
        machine: 1,
        lo: [[['Flamer', 'Grenade launcher', 'Hot-shot volley gun']]],
        wp: [
          ['Flamer', 'R', 4, 2, 3, 3, 'Range 8", Saturate, Torrent 2"'],
          ['Grenade launcher (frag)', 'R', 4, 4, 2, 4, 'Blast 2"'],
          ['Grenade launcher (krak)', 'R', 4, 4, 4, 5, 'Piercing 1'],
          ['Hot-shot volley gun (focused)', 'R', 5, 4, 3, 4, 'Piercing Crits 1'],
          ['Hot-shot volley gun (sweeping)', 'R', 4, 4, 3, 4, 'Piercing Crits 1, Torrent 1"'],
        ],
        ab: [
          ['Machine', 'This operative can only perform the Dash, Fall Back, Reposition and Shoot actions, and only use the weapons of its datacard. It cannot retaliate or assist in a fight.'],
          ['Turret', 'This operative can perform two Shoot actions during its activation.'],
        ],
      },
      {
        k: 'aqtr',
        n: 'Trooper',
        apl: 2,
        mv: 6,
        sv: 4,
        w: 8,
        base: 28,
        multi: 1,
        wp: [AQC, AQF],
        ab: [
          [
            'Rapid Insertion',
            'STRATEGIC GAMBIT in the first Turning Point: each friendly Trooper wholly within your drop zone can immediately perform a free Reposition action that ends wholly within 3" of your drop zone.',
          ],
          ['Swift Landing', 'This operative can land within 4" horizontally of one of your Drop markers instead of 3".'],
        ],
      },
    ],
    fac: [
      [
        'Drop Insertion',
        'The first third of the kill team is set up as normal. Each further third can be set up above instead, but only as a whole: place it beside the killzone and one Drop marker wholly within your drop zone for it. STRATEGIC GAMBIT in the first and second Turning Points: move your Drop markers up to 4" horizontally. An operative that is above is activated as normal; then you either expend it, or it lands: set it up within 3" horizontally of a Drop marker or wholly within your drop zone, with an order of your choice, not within control range of enemy operatives (the Precursor can) and with no part of its base underneath Vantage terrain. Landing counts as the Reposition action and costs its AP; the activation continues, and the operative is obscured until the end of the next activation or of the Turning Point, whichever comes first. At the end of the first Turning Point fewer than half of your operatives can still be above. When you ready your operatives in the second and third Turning Points, remove one Drop marker. Operatives that are still above at the end of the second Turning Point are incapacitated.',
      ],
      ['Grav-chute', 'When a Tempestus Aquilon operative drops, ignore the vertical distance.'],
    ],
    ploys: [
      ['Sudden Offensive', 'S', 'The first half of your operatives activated this Turning Point have Balanced during their activation.'],
      ['Maintain Momentum', 'S', 'Severe when shooting or fighting a ready enemy operative.'],
      ['Eye Above', 'S', 'One enemy operative and those within 3" of it are Detected: you defend better against them.'],
      ['Drop and Secure', 'S', 'Select a marker: total APL there 1 higher for control, and +1 Atk for melee weapons within 3" of it.'],
      ['Hot Drop', 'F', 'Re-roll any attack dice after landing or in enemy territory, target within 6".'],
      ['Adjust Coordinates', 'F', 'Land within 5" of a Drop marker. No Dash, Shoot or Fight this Turning Point.'],
      ['Tempestus Exemplars', 'F', 'Pick Up Marker, Place Marker or a mission action costs 1 less AP.'],
      ['Progena', 'F', 'An activated operative regains up to 2D3 wounds and can ignore APL changes.'],
    ],
    xw: { 'f:Tempestus Daggers': ['Tempestus dagger', 'M', 3, 4, 3, 4, '', {}] },
    eq: [
      ['Tempestus Daggers', 'All your operatives except the Servo-sentry have a Tempestus dagger (melee: Atk 3, Hit 4+, Dmg 3/4).'],
      ['Combat Stimms', 'The Move stat of your operatives is not lowered while they are injured.'],
      ['Drop Augury', 'Once per battle, when an operative that is above is activated: before you expend or land it, move one Drop marker once more, not closer to the enemy drop zone.'],
      ['Remote Overseer', 'Once per battle, re-roll your initiative dice after the roll-off.'],
    ],
  },
  tokens: [
    { k: 'abv', f: 'abv', n: 'Above', t: 'It is not in the killzone. When it is activated, it lands or is expended. If it is still above at the end of the second Turning Point, it is incapacitated.', sym: 'chute', col: '#9fd0ff', on: 'own', c: 'R' },
    { k: 'lnd', f: 'lnd', n: 'Obscured after landing', t: 'It is obscured until the end of the activation after the one in which it landed, or the end of the Turning Point.', sym: 'cloud', col: '#9fd0ff', on: 'own', c: 'R' },
    { k: 'tvet', n: 'Tempestus Veteran', t: 'Once per battle: used.', sym: 'TV', col: '#ffd34d', on: 'own', op: ['aqte'], used: 1, c: 'A', ab: 1 },
    { k: 'mbomb', wp: 'Melta bomb', n: 'Melta Bomb', t: 'Limited 1: this weapon cannot be used again in this battle.', sym: 'MB', col: '#ffb36b', on: 'own', op: ['aqgr'], used: 1, c: 'W', ab: 1 },
    { k: 'augur', n: 'Drop Augury', t: 'Once per battle: used.', sym: 'DA', col: '#9fd0ff', on: 'own', op: ['aqte'], used: 1, c: 'E', get: s => !!((g() && g().aqAug) || [])[s] },
    { k: 'overs', n: 'Remote Overseer', t: 'Once per battle: used.', sym: 'RO', col: '#9fd0ff', on: 'own', op: ['aqte'], used: 1, c: 'E', get: s => !!((g() && g().hs) || [])[s] },
    { k: 'eyed', n: 'Detected', t: 'When it shoots a Tempestus Aquilon, one defence dice can be re-rolled; when it fights or retaliates against one, one block can cancel two successes. Until the end of the Turning Point', sym: 'eye', col: '#ff7d72', on: 'foe', tp: 1, c: 'S', bad: 1, kw: 'tp|tempestus-aquilons|Eye Above' },
  ],
  markers: [
    {
      k: 'dsec',
      n: 'Drop and Secure',
      sh: 'Secure',
      t: 'Total APL of the Tempestus Aquilons that contest the marker beside it counts 1 higher; within 3" of it their melee weapons have +1 Atk (max. 4).',
      sym: 'flag',
      col: '#ffd34d',
      r: 3,
      ploy: 'Drop and Secure',
      tp: 1,
      h: 'on the marker that you select',
      info: 'tp|tempestus-aquilons|Drop and Secure',
    },
  ].concat([1, 2].map(i => ({
    k: 'drop' + i,
    n: 'Drop Marker ' + i,
    sh: 'Drop ' + i,
    t: 'Operatives that are above can land within 3" horizontally of it, Troopers within 4".',
    sym: 'chute',
    col: '#9fd0ff',
    r: 3,
    ask: 1,
    /* wholly within the drop zone only when it is placed; the gambit moves it */
    get c() {
      return g() && /^pre-/.test(g().step) ? 'dz' : '';
    },
    h: 'wholly within your drop zone; later up to 4" from where it was',
    on: s => aqMk(s).includes(i),
    info: 'tf|tempestus-aquilons|0',
  }))),
  PLOYX: {
    'Sudden Offensive': {
      k: 'The first x of your operatives activated this TP have Balanced until the end of their activation; x = half of those not incapacitated, rounded up.',
      e: [
        'Count your operatives that are not incapacitated and halve the number, rounding up: that is x.',
        'The first x of them that are activated this Turning Point have Balanced for all their weapons until the end of their activation.',
      ],
      act: 1,
      m: 'sf',
      r: 'a',
      dn: 'Balanced for the first half of your operatives that are activated.',
    },
    'Maintain Momentum': {
      k: 'Weapons have Severe when shooting or fighting a ready enemy operative.',
      e: ['Until the end of the TP, whenever one of your Tempestus Aquilons shoots or fights (not retaliates) against a ready enemy operative, its weapons have Severe.'],
      m: 'sf',
      r: 'a',
      dn: 'Severe against a ready enemy operative.',
    },
    'Eye Above': {
      pick: 'eye',
      k: 'One enemy operative and each other one within 3" of it are Detected: re-roll one defence dice against them, one block cancels two successes.',
      e: [
        'Select one enemy operative. It and each other enemy operative within 3" of it gain a Detected token until the end of the TP.',
        'When a Detected operative shoots one of your Tempestus Aquilons, you can re-roll one of your defence dice.',
        'When a Detected operative fights or retaliates against one of your Tempestus Aquilons, one of your blocks can cancel two successes instead of one.',
      ],
      m: 'sf',
      r: 'd',
      dn: 'Against a Detected operative: re-roll one defence dice; in a fight one block cancels two successes.',
    },
    'Drop and Secure': {
      get ch() {
        return (opOn() ? opAll().map(i => [opMkName(i), 'This objective marker']) : [['Objective marker', 'The one you name']]).concat([['Another marker', 'Any other marker in the killzone']]);
      },
      k: 'Select one marker: total APL there 1 higher for control; melee weapons within 3" of it have +1 Atk (max. 4).',
      e: [
        'Select one marker. Until the Ready step of the next Strategy phase, the total APL of your Tempestus Aquilons that contest it counts 1 higher when control is determined, if at least one of them contests it. This is no change to an APL stat.',
        'While one of your Tempestus Aquilons is within 3" of that marker, add 1 to the Atk stat of its melee weapons, to no more than 4.',
      ],
      m: 'f',
      r: 'ad',
      dn: 'Within 3" of the selected marker: +1 Atk for melee weapons, max. 4.',
    },
    'Hot Drop': {
      k: 'Re-roll any of the attack dice if the target is within 6".',
      w: 'After rolling attack dice for one of your operatives that is wholly within enemy territory, or that landed or dropped from Vantage terrain at least 2" high during this activation.',
      e: ['If the target is within 6" of it, you can re-roll any of your attack dice.'],
      m: 's',
      r: 'a',
      dn: 'Re-roll any attack dice, target within 6".',
    },
    'Adjust Coordinates': {
      k: 'It lands within 5" horizontally of a Drop marker, but cannot Dash, Shoot or Fight during this Turning Point.',
      w: 'When one of your operatives lands.',
      e: ['You can set it up within 5" horizontally of one of your Drop markers instead of the normal distance.', 'It cannot perform the Dash, Shoot and Fight actions during this Turning Point.'],
    },
    'Tempestus Exemplars': {
      k: 'It performs Pick Up Marker, Place Marker or a mission action for 1 less AP.',
      w: 'During the activation of one of your operatives, except the Servo-sentry and any operative with an APL stat higher than 2.',
      e: ['During that activation it can perform the Pick Up Marker action, the Place Marker action or a mission action for 1 less AP.'],
    },
    Progena: {
      k: 'It regains up to 2D3 lost wounds, and changes to its APL stat can be ignored during this activation.',
      w: 'When one of your operatives (not the Servo-sentry) is activated.',
      e: ['It regains up to 2D3 lost wounds.', 'During that activation you can ignore any changes to its APL stat. The tracker ignores only those that lower it.'],
    },
  },
  MOM: {
    'Hot Drop': { at: 'atk', by: 'a', m: 's', bar: 1 },
    'Adjust Coordinates': { at: 'act', if: a => (a.land && a.acts.length === 1 ? '' : 'Right after landing') },
    'Tempestus Exemplars': { at: 'act', if: (a, o) => (a.ca ? 'Only during an activation' : o.tpl === 'aqss' ? 'Not for the Servo-sentry' : frApl(a, o) > 2 ? 'Its APL stat is higher than 2' : '') },
    Progena: { at: 'start', if: (a, o) => (a.ca ? 'Only when it is activated' : o.tpl === 'aqss' ? 'Not for the Servo-sentry' : '') },
  },
  PICK: {
    /* Eye Above: the selected operative and those near it */
    eye: { foe: 1, fx: (o, off) => aqEye(o, off), more: (s, id) => aqEyeMore(s, id) },
  },
  SPCOND: {
    'Sudden Offensive': (s, o) => {
      const G = g(),
        a = G.act,
        L = aqSudden(s);
      if (a && a.s === s && a.id == o.id && !a.ca) return a.aqN <= L.x ? '' : null;
      return o.st === 'R' && L.n < L.x ? `it is one of the next ${L.x - L.n} to be activated` : null;
    },
    'Maintain Momentum': () => 'the enemy operative is ready',
    'Eye Above': () => 'the enemy operative is Detected',
    'Drop and Secure': (s, o) => (o.abv ? null : 'it is within 3" of the selected marker, or contests it'),
  },
  SPTXT: {
    'Sudden Offensive': 'all its weapons have Balanced until the end of the activation',
    'Maintain Momentum': 'its weapons have Severe',
    'Eye Above': 're-roll one defence dice; one block cancels two successes',
    'Drop and Secure': '+1 Atk for its melee weapons (max. 4); total APL for control of the marker 1 higher',
  },
  FEX: {
    'Tempestus Daggers': ['Your Tempestus Aquilons, except the Servo-sentry, have a Tempestus dagger: melee, Atk 3, Hit 4+, Dmg 3/4.'],
    'Combat Stimms': ['You can ignore changes to the Move stat of your Tempestus Aquilons from being injured.', 'The Hit stat of their weapons is still 1 worse while they are injured.'],
    'Drop Augury': ['Once per battle, when one of your operatives that is above is activated, before you expend or land it:', 'move one of your Drop markers once more, but not closer to the enemy drop zone.'],
    'Remote Overseer': ['Once per battle, after rolling off for initiative, you can re-roll your dice.'],
  },
  UACT: { aqte: [['cmd', 'Command']] },
  UTX: { cmd: 'One other friendly Tempestus Aquilon operative (not the Servo-sentry) visible to and within 6" of it adds 1 to its APL stat until the end of its next activation.' },
  LASTACT: { Gunfight: { team: 'tempestus-aquilons', ploy: 1, live: 1, only: ['sht'], no: [], t: () => 'one free Shoot action with the focused profile, only against the enemy operative that shot it.' } },
  RRPLOY: { 'Hot Drop': ['hdr', 'tempestus-aquilons', m => m === 's'] },
  FREEFX: {
    'Sudden Offensive': [['s', 'a', { wr: { bal: 1 } }], ['f', 'ad', { wr: { bal: 1 } }]],
    'Maintain Momentum': [['sf', 'a', { wr: { sev: 1 } }]],
    'Eye Above': [['s', 'd', { rr: ['eye', 'one'] }]],
    'Drop and Secure': [['f', 'ad', { atk: 1, max4: 1 }]],
    'Hot Drop': [['s', 'a', { rr: ['hdr', 'any'] }]],
    'Sniper’s Vantage': [['s', 'a', { wr: { sev: 1 } }]],
    'tempestus-aquilons:Grenadier': [['s', 'a', { hit: -1 }]],
  },
  hooks: {
    setup: () => aqSetup(),
    setupWhy: () => aqSetWhy(),
    ready: () => aqReady(),
    rd: s => aqRd(s),
    endtp: () => aqEndTp(),
    gambit: s => (isAq(s) ? aqGambit(s) : ''),
    ini: s => isAq(s) && eqHas(s, 'Remote Overseer') && ['Remote Overseer', ''],
    start: (a, o) => aqStart(a, o),
    unact: (a, o) => aqUnact(a, o),
    acted: () => aqActed(),
    ask: (a, o) => (o.abv && !a.ca ? { pre: 1, w: 'First land or expend it.', h: aqLandHtml(a, o) } : null),
    active: (a, o) => (isAq(a.s) && isTeamOp(o) ? aqActHtml(a, o) : ''),
    actWhy: (a, o, k) => aqWhy(a, o, k),
    less: (a, o, k, c) => (a.exe && !a.exU && AQMIS.test(k) ? [Math.max(0, c - 1)] : null),
    did: (a, o, k, x) => {
      if (a.exe && !a.exU && AQMIS.test(k)) a.exU = x[2];
    },
    undid: (a, o, x) => {
      if (a.exU === x[2] && AQMIS.test(x[0])) delete a.exU;
    },
    twice: (a, o, k) => k === 'sht' && o.tpl === 'aqss' && !a.ca,
    uaT: (a, o, k) => (k === 'cmd' ? alive(a.s).filter(x => x.id != o.id && isTeamOp(x) && inKz(x) && x.tpl !== 'aqss') : []),
    tg: (a, o, k, x) => {
      if (k !== 'cmd') return '';
      x.incv = 1;
      x.incvN = 'Command';
      return x.name + ': Command, +1 APL until the end of its next activation';
    },
    noApl: a => !!a && !!a.prog,
    noMove: s => (isAq(s) && eqHas(s, 'Combat Stimms') ? 'Combat Stimms' : ''),
    ploy: (s, n, back, a, o) => aqPloy(s, n, back, a, o),
    ways: (s, x) => aqWays(s, x),
    way: (s, x, w, on) => w.k === 'tv' && aqVet(s, on),
    d3: (a, o, q, r) => {
      if (q.k !== 'prg') return false;
      const n = Math.min(r, o.mw - o.w);
      o.w += n;
      a.bk.heal = (a.bk.heal || 0) + n;
      a.rpM = `Progena: ${n} wounds regained.`;
      log(o.name + ': ' + a.rpM);
      return true;
    },
    rule: (side, o, k, w) => (aqRl(side, o, k, w) ? 1 : 0),
    ruleWhy: (side, o, k, w) => aqRl(side, o, k, w),
    notes: (side, o, w) => aqNotes(side, o, w),
    atk: (side, w, o) => aqAtk(side, w, o),
    options: w => aqOpt(w),
    reroll: (grp, add, side, s, o) => aqRr(grp, add, side, s, o),
    rrDone: (k, grp, s) => aqRrDone(k, s),
    cond: c => {
      const o = dOp(1);
      return D().mode === 'shoot' && o && o.lnd && !c.obs ? Object.assign({}, c, { obs: true }) : null;
    },
    block2: (F, s) => (!(F.two || [])[s] && !(F.eyeNo || [])[s] && !FRM && aqEyeOn(s) ? 'Eye Above' : ''),
    fight: (F, s) => aqFight(F, s),
    again: (F, s) => {
      if (s || F.knife || !abO(0, 'aqpr')) return false;
      F.knife = 1;
      F.log.push('Vicious Knife Fighter: it resolves another attack dice at once.');
      return true;
    },
    shot: (att, o, as, ds, A) => {
      const a = g().act;
      if (a && att && as !== ds && o.tpl === 'aqgu' && isAq(ds)) a.gfq = { s: ds, id: o.id, n: Math.min(4, A.F + 1) };
    },
    fired: (a, d, t) => aqFired(a, d, t),
    only: a => (a && a.int && a.int.n === 'Gunfight' ? a.int.foe : null),
    wpWhy: (a, o, x) => (a.int && a.int.n === 'Gunfight' && !/focused/.test(x[0]) ? 'Gunfight: only the focused profile' : ''),
    pend: (p, i) => (p.tq === 'gun' ? aqGunHtml(p, i) : ''),
    pendDo: (p, t) => p.tq === 'gun' && aqGun(p, t),
    click: (k, t) => aqClick(k, t),
  },
});
/* ================= CODE ================= */
/* o.abv = 1 while it is above (not in the killzone: inKz), o.lnd = 2, 1 obscured after landing (number of activations left), a.land = it landed in this activation,
   G.aqMk[s] = numbers of the Drop markers in the killzone, G.aqOk[s] = they are placed (end of the set up), G.aqN = [turning point, activations of both players],
   G.aqX[s] = x of Sudden Offensive, o.noAtk = {tp, n: ploy} no Dash (Adjust Coordinates), Shoot and Fight during this Turning Point,
   a.exe / a.exU = Tempestus Exemplars is used / for this action, a.prog = Progena, a.gfq = the Gunfighter was shot: {s, id, n: dice} */
const isAq = s => isT(s, 'tempestus-aquilons');
const aqOps = s => g().ops[s].filter(isTeamOp);
const aqAbv = s => aqOps(s).filter(o => o.abv && !o.inc);
const AQMIS = /^(pick|place|mis|op:)/;
/* ---------- set up: the first third as normal, each further third as a whole above ---------- */
const aqThirds = s => {
  const n = aqOps(s).length,
    a = Math.ceil(n / 3),
    b = Math.ceil((n - a) / 2);
  return [a, b, n - a - b];
};
/* how many can be above, with the number of Drop markers: 0, one third or both */
const aqFits = s => {
  const [, b, c] = aqThirds(s);
  return { 0: 0, [b]: b ? 1 : 0, [c]: c ? 1 : 0, [b + c]: c ? 2 : b ? 1 : 0 };
};
const aqMk = s => ((g() || {}).aqMk || [])[s] || [];
function aqMkSync(s) {
  const G = g(),
    n = aqFits(s)[aqAbv(s).length] || 0;
  G.aqMk = G.aqMk || [[], []];
  G.aqOk = G.aqOk || [0, 0];
  if (G.aqMk[s].length !== n) G.aqOk[s] = 0;
  G.aqMk[s] = [1, 2].slice(0, n);
}
const aqSides = () => [0, 1].filter(s => isAq(s) && !gbNpo(s));
const aqPut = s => !!((g().aqOk || [])[s] || (aqMk(s).length && aqMk(s).every(i => plStands(tmkGet(s, 'drop' + i)))));
function aqSetWhy() {
  for (const s of aqSides()) {
    const n = aqAbv(s).length,
      f = aqFits(s);
    if (!(n in f)) return `${pname(s)}: only whole thirds can be above, ${Object.keys(f).slice(1).join(' or ')} operatives.`;
    if (aqMk(s).length && !aqPut(s)) return `${pname(s)} still has to place ${aqMk(s).length > 1 ? 'both Drop markers' : 'the Drop marker'}.`;
  }
  return '';
}
const aqSetup = () =>
  aqSides()
    .map(s => {
      const L = aqOps(s).filter(o => !o.inc),
        T = aqThirds(s),
        n = aqAbv(s).length,
        f = aqFits(s),
        m = aqMk(s).length,
        left = m ? aqMk(s).filter(i => !plStands(tmkGet(s, 'drop' + i))) : [];
      return `<div class="box" style="border-color:${col(s)}"><h3 style="color:${col(s)}">${esc(pname(s))}: who is set up above?${nib('Drop Insertion', s)}</h3><p class="sm">The first third (${T[0]}) is set up as normal. Each further third (${T.slice(1).join(' and ')}) can be above, but only as a whole. Tap the operatives that are above.</p><div class="acts">${L.map(
        o => `<button data-a="f:abv" data-s="${s}" data-id="${esc(o.id)}" class="${o.abv ? 'on' : ''}" aria-pressed="${!!o.abv}" ${!o.abv && n >= T[1] + T[2] ? 'disabled' : ''}>${esc(o.name)}<i>${o.abv ? '✓ above' : 'in the killzone'}</i></button>`,
      ).join('')}</div><p class="sm" ${n in f ? '' : 'style="color:var(--redt)"'}><b>${n} above.</b> ${n in f ? (n ? `${m} Drop marker${m > 1 ? 's' : ''}: place ${m > 1 ? 'them' : 'it'} wholly within your drop zone.` : 'Everybody starts in the killzone.') : `Possible: ${Object.keys(f).join(', ')}.`}</p>${
        !m || !(n in f)
          ? ''
          : aqPut(s) && !(plMap() && !g().plOff && left.length)
            ? `<p class="sm">✓ Drop marker${m > 1 ? 's' : ''} placed.</p>`
            : `<div class="row">${aqPut(s) ? '✓ Placed.' : `<button class="pri" data-a="f:dmk" data-s="${s}">Drop marker${m > 1 ? 's' : ''} placed</button>`}${plMap() && !g().plOff ? left.map(i => `<button data-a="pl-go" data-v="${s}|drop${i}">Show Drop marker ${i} on the map</button>`).join('') : ''}</div>`
      }</div>`;
    })
    .join('');
/* ---------- steps of the Turning Point ---------- */
/* Ready step of the second and third Turning Points: one Drop marker less. With two of them the player chooses (aqRd) */
function aqReady() {
  const G = g();
  G.aqN = [G.tp, [0, 0]];
  G.aqX = [0, 0];
  aqSides().forEach(s => {
    aqOps(s).forEach(o => delete o.lnd);
    if (/^[23]$/.test(G.tp) && aqMk(s).length === 1) aqLess(s, aqMk(s)[0]);
  });
}
function aqLess(s, i) {
  const G = g();
  G.aqMk[s] = aqMk(s).filter(x => x !== i);
  if (G.tmk) G.tmk = G.tmk.filter(m => !(m.s === s && m.k === 'drop' + i));
  log(`${pname(s)}: Drop marker ${i} is removed`);
  toast(`Remove Drop marker ${i} of ${pname(s)}.`);
}
function aqRd(s) {
  const G = g(),
    k = 'drm' + s,
    did = (((G.rd || {})[G.tp] || {})[k]) != null;
  if (!isAq(s) || !(did || (/^[23]$/.test(G.tp) && aqMk(s).length === 2))) return [];
  return [
    {
      k,
      s,
      n: 'Drop Insertion',
      info: 'tf|tempestus-aquilons|0',
      h: B => `<h4 class="ask">${askBy(s)}: which Drop marker is removed?</h4><p class="sm">In the second and third Turning Points one is removed when you ready your operatives.</p><div class="acts">${aqMk(s).map(i => B(i, 'Drop marker ' + i)).join('')}</div>`,
      val: v => `Drop marker ${v} removed`,
      do: v => (aqLess(s, +v), +v),
    },
  ];
}
/* the most operatives that can still be above at the end of the first Turning Point: fewer than half */
const aqMax = s => Math.ceil(aqOps(s).length / 2) - 1;
/* those that stay above for certain: already expended, plus the one that is asked about */
const aqStay = s => aqAbv(s).filter(o => o.st === 'X').length;
function aqEndTp() {
  const G = g();
  aqSides().forEach(s =>
    aqOps(s).forEach(o => {
      delete o.lnd;
      if (!o.abv || o.inc || G.tp < 2) return;
      Object.assign(o, { abv: 0, w: 0, inc: true, iq: 1 });
      log(o.name + ' is still above at the end of Turning Point ' + G.tp + ': incapacitated');
    }),
  );
}
/* ---------- STRATEGIC GAMBITS ---------- */
function aqGambit(s) {
  const G = g(),
    m = aqMk(s),
    T = aqOps(s).filter(o => o.tpl === 'aqtr' && inKz(o));
  let h = '';
  if (G.tp <= 2 && m.length)
    h += `<div class="box"><h3>Drop Insertion${nib('Drop Insertion', s)}</h3>${gmUsed(s, 'dmv') ? '<p class="sm">Your Drop markers were moved in this Turning Point.</p>' : `<p class="sm">Move your Drop marker${m.length > 1 ? 's' : ''} up to 4" horizontally. ${aqAbv(s).length} operative${aqAbv(s).length === 1 ? ' is' : 's are'} above.</p><div class="row"><button data-a="f:dmv" data-s="${s}">Drop marker${m.length > 1 ? 's' : ''} moved</button></div>`}</div>`;
  if (G.tp === 1 && T.length)
    h += `<div class="box"><h3>Rapid Insertion${nib('Rapid Insertion', s)}</h3>${gmUsed(s, 'rap') ? '<p class="sm">Used.</p>' : `<p class="sm">Each Trooper wholly within your drop zone can perform a free Reposition that ends wholly within 3" of your drop zone: ${T.map(o => esc(o.name)).join(', ')}.</p><div class="row"><button data-a="f:rap" data-s="${s}">Troopers moved</button></div>`}</div>`;
  return h;
}
/* Eye Above: the tokens. A new selection or taking the ploy back removes all of them */
function aqEye(o, off) {
  const f = g().ops.findIndex(l => l.includes(o));
  if (off) g().ops[f].forEach(x => x.tok && delete x.tok.eyed);
  else harmTok(f, o, 'eyed');
}
const aqEyeMore = (s, id) =>
  !id
    ? ''
    : `<p class="sm">Who else is within 3" of it?</p><div class="acts">${foeSides(s)
        .flatMap(f => g().ops[f].filter(o => inKz(o) && !o.nem && o.id != id).map(o => [f, o]))
        .map(([f, o]) => `<button data-a="f:eye" data-s="${f}" data-id="${esc(o.id)}" class="${(o.tok || {}).eyed ? 'on' : ''}" aria-pressed="${!!(o.tok || {}).eyed}">${esc(o.name)}<i>${(o.tok || {}).eyed ? '✓ Detected' : 'not within 3"'}</i></button>`)
        .join('')}</div>`;
/* the enemy of this side of a fight, or the one that shoots, is Detected */
const aqEyeOn = side => {
  const x = dOp(1 - side),
    s = side ? D().ds : D().as;
  return !!x && isAq(s) && !noFac(side) && !!(x.tok || {}).eyed && s !== (side ? D().as : D().ds);
};
/* ---------- activation ---------- */
function aqStart(a, o) {
  const G = g();
  if (a.ca || !isAq(a.s) || !isTeamOp(o)) return;
  if (!G.aqN || G.aqN[0] !== G.tp) G.aqN = [G.tp, [0, 0]];
  a.aqN = ++G.aqN[1][a.s];
}
function aqUnact(a, o) {
  const G = g();
  if (a.aqN) G.aqN[1][a.s]--;
  if (a.aug) G.aqAug[a.s] = 0;
}
/* the end of an activation, whoever it was */
const aqActed = () =>
  g().ops.flat().forEach(o => {
    if (o.lnd && !--o.lnd) delete o.lnd;
  });
/* x of Sudden Offensive, and how many were activated */
const aqSudden = s => {
  const G = g();
  return { x: (G.aqX || [])[s] || Math.ceil(alive(s).filter(isTeamOp).length / 2), n: G.aqN && G.aqN[0] === G.tp ? G.aqN[1][s] : 0 };
};
function aqLandHtml(a, o) {
  const s = a.s,
    G = g(),
    m = aqMk(s),
    r = o.tpl === 'aqtr' ? 4 : 3,
    stay = G.tp === 1 && aqStay(s) >= aqMax(s),
    ap = frApl(a, o) < 1,
    aug = eqHas(s, 'Drop Augury') && !(G.aqAug || [])[s] && m.length;
  return `<h4 class="ask">${esc(o.name)} is above: land or stay above?${nib('Drop Insertion', s)}</h4><p class="sm"><b>Landing</b> counts as Reposition (1AP), then the activation continues. ${
    m.length ? `Within ${r}" horizontally of ${m.length > 1 ? 'a Drop marker' : 'the Drop marker'} (5" with Adjust Coordinates), or wholly` : 'There is no Drop marker any more: wholly'
  } within your drop zone. ${o.tpl === 'aqpr' ? 'Also within control range of an enemy operative,' : 'Not within control range of an enemy operative,'} no part of its base underneath Vantage terrain.</p>${
    aug ? `<div class="row nwr" style="margin:8px 0"><button data-a="f:aug">Drop Augury: one Drop marker moved again (up to 4")</button>${nib('Drop Augury', s)}</div>` : a.aug ? '<p class="sm">Drop Augury used: one Drop marker was moved again.</p>' : ''
  }<div class="fch2"><button data-a="f:land" data-v="E" ${ap ? 'disabled' : ''}><b>${ordSym('E')} Land with ${ORDN.E}</b><span>All actions allowed.</span></button><button data-a="f:land" data-v="C" ${ap ? 'disabled' : ''}><b>${ordSym('C')} Land with ${ORDN.C}</b><span>No Charge, no Shoot (except Silent weapons).</span></button></div><div class="row"><button data-a="f:exp" ${stay ? 'disabled' : ''}>Expend it, it stays above</button></div>${
    stay
      ? `<p class="hint">It has to land: at the end of the first Turning Point fewer than half of your operatives can still be above (max. ${aqMax(s)}).</p>`
      : `<p class="hint">${G.tp === 1 ? `At the end of this Turning Point no more than ${aqMax(s)} operatives can still be above; ${aqStay(s)} stay there so far.` : 'At the end of this Turning Point operatives that are still above are incapacitated.'}</p>`
  }${ffPloys(a)}`;
}
function aqActHtml(a, o) {
  const n = [];
  let h = '';
  if (a.rpM) h += `<p class="sm">${esc(a.rpM)}</p>`;
  if (a.land) n.push('<b>Landed:</b> it is obscured until the end of the next activation.');
  if (ployOn(a.s, 'Sudden Offensive') && !a.ca) {
    const L = aqSudden(a.s);
    n.push(`<b>Sudden Offensive:</b> activation ${a.aqN} of your team, ${a.aqN <= L.x ? 'its weapons have Balanced' : `only the first ${L.x} have Balanced`}.`);
  }
  if (a.exe) n.push(`<b>Tempestus Exemplars:</b> ${a.exU ? 'used for ' + esc(a.exU) : 'one Pick Up Marker, Place Marker or mission action costs 1 less AP'}.`);
  if (a.prog) n.push('<b>Progena:</b> changes that lower its APL stat are ignored.');
  if (o.tpl === 'aqss' && !a.ca) n.push('<b>Turret:</b> can perform two Shoot actions.');
  if (n.length) h += `<p class="hint">${n.join(' ')}</p>`;
  const x = a.acts[a.acts.length - 1];
  if (o.tpl === 'aqpr' && x && (sameAct(x[0], 'fgt') || x[0] === 'sht') && !a.cr && !didAct(a, 'dash') && !noAtk(o))
    h += `<div class="row nwr" style="margin:8px 0"><button data-a="f:dyn">Dynamic: free Dash</button>${nib('Dynamic', a.s)}</div>`;
  return h;
}
/* a ploy excludes attacks for the rest of the Turning Point (Adjust Coordinates, Darting Flight) */
const noAtk = o => (o.noAtk && o.noAtk.tp === g().tp ? o.noAtk.n : '');
function aqWhy(a, o, k) {
  const n = noAtk(o);
  if (n && (/^(sht|fgt|door|ua:sky)$/.test(k) || (k === 'dash' && n === 'Adjust Coordinates'))) return 'not after ' + n;
  if (isAq(a.s) && o.tpl === 'aqss' && !/^(dash|fb|rep|sht)$/.test(k)) return 'Machine: only Dash, Fall Back, Reposition and Shoot';
  return '';
}
function aqPloy(s, n, back, a, o) {
  const G = g();
  if (n === 'Sudden Offensive' && isAq(s)) {
    G.aqX = G.aqX || [0, 0];
    G.aqX[s] = back ? 0 : Math.ceil(alive(s).filter(isTeamOp).length / 2);
    if (!back) toast(`Sudden Offensive: the first ${G.aqX[s]} operatives.`);
  }
  if (!o || !isAq(s)) return;
  if (n === 'Adjust Coordinates') back ? delete o.noAtk : (o.noAtk = { tp: G.tp, n });
  if (n === 'Tempestus Exemplars') a.exe = back ? 0 : 1;
  if (n === 'Progena') {
    a.prog = back ? 0 : 1;
    a.d3s = (a.d3s || []).filter(q => q.k !== 'prg');
    if (back && a.rpM && a.bk.heal) {
      o.w = Math.max(1, o.w - a.bk.heal);
      a.bk.heal = 0;
      delete a.rpM;
    } else if (!back && o.w < o.mw) d3Add(a, { k: 'prg', n: 2, lab: 'Progena: regain 2D3 lost wounds' });
  }
}
/* ---------- Tempestus Veteran: once per battle 0CP ---------- */
const aqTe = s => (isAq(s) ? alive(s).find(o => o.tpl === 'aqte' && !tokUsed(o, 'tvet')) : null);
function aqVet(s, on) {
  const o = g().ops[s].find(x => x.tpl === 'aqte');
  if (o) (o.tok = o.tok || {}).tvet = on ? 1 : 0;
}
function aqWays(s, x) {
  const a = g().act,
    t = aqTe(s);
  return t && x.t === 'F' && a && a.s === s && a.id == t.id && !freeP(s, x) ? [{ k: 'tv', n: x.n + ': Tempestus Veteran', c: 0 }] : [];
}
/* ---------- Gunfight ---------- */
function aqFired(a, d, t) {
  const G = g(),
    o1 = dOp(1);
  if (t.k !== 'sht' || !a) return;
  let q = a.gfq;
  /* resolved with real dice: the players know the number of fails */
  if (!q && (t.done || t.hand) && o1 && o1.tpl === 'aqgu' && isAq(d.ds) && d.ds !== a.s) q = { s: d.ds, id: o1.id, n: 0 };
  delete a.gfq;
  const x = opAt(a.s, a.id),
    o = q && opAt(q.s, q.id);
  if (!o || !x || (o.abv && !o.inc)) return;
  abPend('tm', q.s, 'Gunfight', '', { tq: 'gun', op: q.id, d: q.n, foe: [a.s, a.id] });
}
const aqGunHtml = (p, i) => {
  const o = opAt(p.s, p.op),
    x = opAt(...p.foe),
    b = n => `<button class="pri" data-a="f:pend" data-i="${i}" data-v="${n}">${p.d ? `Shoot back with ${n} dice` : n + ' dice'}</button>`;
  return `<h3 style="color:${col(p.s)}">${esc(pname(p.s))}: Gunfight${nib('Gunfight', p.s)}</h3><p class="sm">${esc(x.name)} has shot ${esc(o.name)}${o.inc ? ', which is incapacitated but not removed yet' : ''}. If ${esc(x.name)} is within 8" and a valid target, ${esc(o.name)} can shoot back at it for free${p.d ? '' : ': 1 dice plus 1 for each fail that was discarded'}. Its order becomes Engage.</p><div class="row">${p.d ? b(p.d) : [1, 2, 3, 4].map(b).join('')}<button data-a="f:pendx" data-i="${i}">No</button></div>`;
};
function aqGun(p, t) {
  const o = opAt(p.s, p.op);
  tmFree(p.s, o, 'Gunfight', { foe: p.foe, dn: p.d || +t.dataset.v || 1 });
  const a = g().act;
  a.cr = 0;
  o.order = 'E';
  actAdd('sht', 1, 'Shoot');
  atkStart('sht');
}
/* ---------- dice ---------- */
/* name of the rule that gives the weapon rule k, '' = none */
function aqRl(side, o, k, w) {
  const d = D(),
    a = frActOf(),
    s = side ? d.ds : d.as,
    x = dOp(1);
  if (!isAq(s) || noFac(side) || side) return '';
  if (k === 'bal' && a && !a.ca && a.aqN && a.aqN <= aqSudden(s).x && ployOn(s, 'Sudden Offensive')) return 'Sudden Offensive';
  if (k !== 'sev') return '';
  if (x && x.st === 'R' && ployOn(s, 'Maintain Momentum')) return 'Maintain Momentum';
  return o && o.tpl === 'aqma' && /long-las/.test(w.n || '') && d.mode === 'shoot' && d.cond.van && d.cond.tord === 'E' ? 'Sniper’s Vantage' : '';
}
function aqNotes(side, o, w) {
  const L = [],
    n = k => aqRl(side, o, k, w);
  if (n('bal')) L.push(['Sudden Offensive', 'Weapons have Balanced']);
  if (n('sev') && !w.r.sev) L.push([n('sev'), n('sev') === 'Maintain Momentum' ? 'Ready enemy operative: Severe' : 'Engage order and at least 2" lower: Severe']);
  if (aqSec(side) && +w.atk < 4) L.push(['Drop and Secure', 'Within 3" of the marker: +1 Atk']);
  const a = frActOf();
  if (!side && a && a.int && a.int.dn) L.push(['Gunfight', a.int.dn + ' attack dice']);
  return L;
}
const aqSec = side => D().mode === 'fight' && isAq(side ? D().ds : D().as) && !noFac(side) && ployOn(side ? D().ds : D().as, 'Drop and Secure') && !!dOpt(side).dsec;
function aqAtk(side, w) {
  const a = side ? null : frActOf();
  if (a && a.int && a.int.dn && D().mode === 'shoot') return [a.int.dn - (+w.atk || 0)];
  return +w.atk && +w.atk < 4 && aqSec(side) ? [1] : [];
}
function aqOpt(w) {
  const d = D(),
    s = w ? d.ds : d.as;
  if (d.mode !== 'fight' || !isAq(s) || noFac(w) || !ployOn(s, 'Drop and Secure')) return '';
  return `<div class="row" style="margin-top:6px"><label class="ckl"><input type="checkbox" data-df="opt.${w}.dsec" ${dOpt(w).dsec ? 'checked' : ''}> ${esc((dOp(w) || {}).name || 'The operative')} is within 3" of the marker of Drop and Secure${pch(s, 'Drop and Secure') ? ` (${esc(pch(s, 'Drop and Secure'))})` : ''} ${nib('Drop and Secure', s)}</label></div>`;
}
function aqRr(grp, add, side, s, o) {
  if (!isAq(s)) return;
  if (grp === 'd' && aqEyeOn(1)) add('eye', 'Eye Above', 'one', 'Strategy Ploy. The operative that shoots is Detected.');
  const t = aqTe(s);
  if (!t || !o || t.id != o.id) return;
  const x = ployBy(s, 'Hot Drop'),
    a = g().act;
  if (grp === 'a' && a && x && !g().used[s][x.id] && !ployWhen(s, x)) add('hdv', 'Tempestus Veteran: Hot Drop', 'any', 'Once per battle for 0CP. ' + plx(s, 'Hot Drop').dn, { cp: 0, id: x.id });
  if (g().step === 'fire') add('crv', 'Tempestus Veteran: one dice', 'one', 'Once per battle for 0CP.', { cp: 0 });
}
function aqRrDone(k, s) {
  if (!/^(hdv|crv)$/.test(k)) return;
  aqVet(s, 1);
  const x = ployBy(s, 'Hot Drop');
  if (k === 'hdv') {
    g().used[s][x.id] = 1;
    g().paid[s][x.id] = { c: 0, sc: 0, w: { k: 'tv' } };
    /* it stays usable for the other dice of this roll */
    D().res.ru['a:hdr'] = 1;
  }
  log(`${pname(s)}: Tempestus Veteran, 0CP`);
}
/* Eye Above in a fight: the next block that can cancels two, unless the player keeps it for a later one */
function aqFight(F, s) {
  if (FRM && aqEyeOn(s) || (F.two || [])[s] || F.tok[1 - s].filter(t => !t.u).length < 2) return '';
  const no = (F.eyeNo || [])[s];
  return `<p class="hint"><b>Eye Above:</b> ${no ? 'kept for a later block.' : 'this block can cancel two successes, once in this fight.'} <button class="mini" data-a="f:eyn" data-s="${s}">${no ? 'Use it now' : 'Keep it for later'}</button></p>`;
}
/* its buttons f:... ; true = handled */
function aqClick(k, t) {
  const G = g(),
    a = G.act,
    o = a && actOp(),
    s = +t.dataset.s;
  switch (k) {
    case 'abv': {
      const x = opAt(s, t.dataset.id);
      if (!x || G.step !== 'pre-deploy' || !isAq(s)) return false;
      push();
      x.abv = x.abv ? 0 : 1;
      delete x.at;
      aqMkSync(s);
      return true;
    }
    case 'dmk':
      if (G.step !== 'pre-deploy' || !aqMk(s).length) return false;
      push();
      G.aqOk[s] = 1;
      log(`${pname(s)}: ${aqMk(s).length} Drop marker${aqMk(s).length > 1 ? 's' : ''}`);
      return true;
    case 'dmv':
    case 'rap':
      if (G.step !== 'gambit' || gmUsed(s, k)) return false;
      push();
      log(`${pname(s)}: ${k === 'dmv' ? 'Drop markers moved' : 'Rapid Insertion'}`);
      gmUse(s, k);
      return true;
    case 'eye': {
      const x = opAt(s, t.dataset.id);
      if (!x) return false;
      push();
      const D0 = tokDef(s, x, 'eyed');
      tokSet(s, x, D0, tokVal(s, x, D0) ? 0 : 1);
      return true;
    }
    case 'aug':
      if (!o || !o.abv || (G.aqAug || [])[a.s]) return false;
      push();
      (G.aqAug = G.aqAug || [0, 0])[a.s] = 1;
      a.aug = 1;
      log(`${pname(a.s)}: Drop Augury`);
      return true;
    case 'land':
      if (!o || !o.abv || frApl(a, o) < 1) return false;
      push();
      o.abv = 0;
      o.lnd = 2;
      o.order = t.dataset.v;
      Object.assign(a, { land: 1, ok: 1, cr: null });
      actAdd('rep', 1, 'Landing (Reposition)');
      a.acts[a.acts.length - 1][3] = 1;
      if (o.tpl === 'aqpr') a.cr = null;
      log(o.name + ' lands');
      return true;
    case 'exp':
      if (!o || !o.abv) return false;
      push();
      log(o.name + ' stays above, expended');
      endAct();
      return true;
    case 'dyn':
      if (!o || o.tpl !== 'aqpr' || didAct(a, 'dash')) return false;
      push();
      actAdd('dash', 0, 'Dash (Dynamic)');
      log(o.name + ': Dynamic, free Dash');
      return true;
    case 'eyn': {
      const F = (D().res || {}).f;
      if (!F) return false;
      push();
      (F.eyeNo = F.eyeNo || [0, 0])[s] = (F.eyeNo || [])[s] ? 0 : 1;
      return true;
    }
  }
  return false;
}

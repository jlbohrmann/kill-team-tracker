/* teams/deathwatch: Deathwatch: datacards, ploys, equipment; Special Issue Ammunition, Veteran Astartes, Omni-scrambler, Phase Sweep */
const DWB = ['Special issue bolt pistol', 'R', 4, 3, 3, 4, 'Range 8", Piercing 1'];
addTeam('deathwatch', {
  data: {
    arch: ['Seek & Destroy', 'Security'],
    about: 'Five veteran Space Marines, hunters of xenos. Very few operatives, but each is a specialist with special ammunition and heavy equipment.',
    size: 5,
    sel: '5 different operatives from the list, at most one of them GRAVIS (Bombard, Breacher or Horde-slayer).',
    leadFree: 1,
    grp: [[['dwbo', 'dwbr', 'dwho'], 1, 'Only one GRAVIS operative (Bombard, Breacher or Horde-slayer) is allowed.']],
    ops: [
      {
        k: 'dwws',
        n: 'Watch Sergeant',
        apl: 3,
        mv: 6,
        sv: 3,
        w: 15,
        base: 32,
        lead: 1,
        eqMore: 1,
        wp: [PP, PS, ['Power weapon', 'M', 5, 3, 4, 6, 'Lethal 5+']],
        ab: [
          ['Adaptable Armoury', 'With this operative you can select one more option of equipment.'],
          ['Strategic Command', 'While it is in the killzone, each of these once per battle: one Strategy Ploy of the kill team for 0CP, and one Firefight Ploy of the kill team for 0CP.'],
        ],
      },
      {
        k: 'dwae',
        n: 'Aegis Veteran',
        apl: 3,
        mv: 6,
        sv: 2,
        w: 15,
        base: 32,
        wp: [BP, ['Power maul & storm shield', 'M', 5, 3, 4, 6, 'Shock, Shield*']],
        ab: [['Storm Shield', 'When it is shot at, the x of Piercing is 1 lower. Piercing 1 therefore has no effect.']],
      },
      {
        k: 'dwbl',
        n: 'Blademaster Veteran',
        apl: 3,
        mv: 6,
        sv: 3,
        w: 15,
        base: 32,
        wp: [DWB, ['Xenophase blade (duel)', 'M', 5, 3, 4, 6, 'Brutal, Lethal 5+'], ['Xenophase blade (phase sweep)', 'M', 4, 3, 4, 6, 'Brutal, Lethal 5+, Phase Sweep']],
        ab: [['Adaptive Swordsmanship', 'Changes to the Hit stat of its xenophase blade can be ignored. When it fights or retaliates, it can resolve one success before the normal order, but this success has to block.']],
      },
      {
        k: 'dwbo',
        n: 'Bombard Veteran',
        apl: 3,
        mv: 5,
        sv: 3,
        w: 18,
        base: 40,
        wp: [BP, ['Frag cannon (shell)', 'R', 4, 3, 5, 7, 'Piercing 1, Rending'], ['Frag cannon (shrapnel)', 'R', 5, 3, 4, 5, 'Torrent 2"'], FI],
        ab: [],
      },
      {
        k: 'dwbr',
        n: 'Breacher Veteran',
        apl: 3,
        mv: 5,
        sv: 3,
        w: 18,
        base: 40,
        wp: [
          ['Aux. grenade launcher (frag)', 'R', 4, 3, 2, 4, 'Blast 2"'],
          ['Aux. grenade launcher (krak)', 'R', 4, 3, 4, 5, 'Piercing 1'],
          ['Hellstorm bolt rifle', 'R', 4, 3, 4, 5, 'Torrent 1"'],
          ['Melta bomb', 'R', 4, 3, 5, 3, 'Range 3", Devastating 3, Heavy (Reposition only), Limited 1, Piercing 2'],
          FI,
        ],
        ab: [],
      },
      {
        k: 'dwde',
        n: 'Demolisher Veteran',
        apl: 3,
        mv: 6,
        sv: 3,
        w: 15,
        base: 32,
        wp: [BP, ['Heavy thunder hammer', 'M', 5, 4, 6, 7, 'Shock, Stun']],
        ab: [
          ['Brutal Assault', 'Its heavy thunder hammer has Brutal when it fights (not when it retaliates). After a Charge it also has Ceaseless until the end of the activation or counteraction.'],
          ['Aggressive Force', 'When it fights or retaliates, Normal and Critical Dmg of 3 or more inflicts 1 less on it. Not cumulative with The Shield that Slays.'],
        ],
      },
      {
        k: 'dwdi',
        n: 'Disruptor Veteran',
        apl: 3,
        mv: 7,
        sv: 3,
        w: 13,
        base: 32,
        wp: [['Marksman bolt carbine', 'R', 4, 3, 3, 4, 'Lethal 5+'], FI],
        ab: [
          [
            'Advanced Omni-scrambler',
            'STRATEGIC GAMBIT. Select one enemy operative visible to it or within 6" of it and roll a D6. In this Turning Point that operative can only be activated or act once its player has completed as many other activations, or when it is the last one to be activated.',
          ],
          ['Auspex Triangulation', 'Advanced Auspex Scan costs 0CP if this operative is not within control range of an enemy operative and the (primary) target is visible to it. It does not have to be the one that shoots. Further Shoot actions of the same activation need the same conditions.'],
        ],
      },
      {
        k: 'dwgu',
        n: 'Gunner Veteran',
        apl: 3,
        mv: 6,
        sv: 3,
        w: 15,
        base: 32,
        wp: [BP, ['Heavy plasma incinerator (standard)', 'R', 5, 3, 4, 6, 'Piercing 1'], ['Heavy plasma incinerator (supercharge)', 'R', 5, 3, 5, 6, 'Hot, Lethal 5+, Piercing 1'], FI],
        ab: [],
      },
      {
        k: 'dwhe',
        n: 'Headtaker Veteran',
        apl: 3,
        mv: 7,
        sv: 3,
        w: 13,
        base: 32,
        wp: [DWB, ['Combat knives', 'M', 5, 3, 4, 5, '']],
        ab: [
          ['Grav-chute and Grapnel Launcher', 'Each climb counts as 2" vertically, whatever the height. Vertical distance is ignored when it drops.'],
          ['Clandestine Headtaker', 'It can Charge with a Conceal order. When it fights an operative it was not visible to at the start of the activation or counteraction, it can strike a second time immediately after its first strike.'],
        ],
      },
      {
        k: 'dwho',
        n: 'Horde-slayer Veteran',
        apl: 3,
        mv: 5,
        sv: 3,
        w: 18,
        base: 40,
        wp: [
          BP,
          ['Infernus heavy bolter (flame)', 'R', 5, 2, 3, 3, 'Range 8", Saturate, Torrent 2"'],
          ['Infernus heavy bolter (focused bolt)', 'R', 5, 3, 4, 5, 'Piercing Crits 1'],
          ['Infernus heavy bolter (sweeping bolt)', 'R', 4, 3, 4, 5, 'Piercing Crits 1, Torrent 1"'],
          FI,
        ],
        ab: [],
      },
      {
        k: 'dwma',
        n: 'Marksman Veteran',
        apl: 3,
        mv: 6,
        sv: 3,
        w: 15,
        base: 32,
        wp: [['Stalker bolt rifle (heavy)', 'R', 4, 2, 3, 5, 'Heavy (Dash only), Lethal 5+, Piercing Crits 1'], SBM, FI],
        ab: [['Vigilant Marksman', 'It can perform the Guard action in every killzone. With the close quarters rules: once per Turning Point, after a free Shoot action on guard, it can perform a free Guard action, but then it cannot counteract in this Turning Point.']],
      },
    ],
    fac: [
      [
        'Veteran Astartes',
        'During its activation each operative can perform two Shoot actions or two Fight actions. The second Shoot action costs 1 additional AP if both use an auxiliary grenade launcher, frag cannon, heavy plasma incinerator, infernus heavy bolter, plasma pistol or stalker bolt rifle, or if one of them uses a melta bomb. Each operative can counteract regardless of its order, and then performs one more, different 1AP action for free, but not Shoot and Fight together.',
      ],
      [
        'Special Issue Ammunition',
        'Once per Turning Point, when one of your operatives shoots, in the Select Weapon step: until the end of the action its ranged weapons have one of these: Blast 1" (not with Torrent), Devastating 1, Lethal 5+, Piercing Crits 1, Saturate or Severe. Not for explosive grenades and melta bombs.',
      ],
    ],
    ast: { n: 'Veteran Astartes', ca: 1, more: '^(aux. grenade launcher|frag cannon|heavy plasma incinerator|infernus heavy bolter|plasma pistol|stalker bolt rifle)', any: '^melta bomb', say: 'The second one with the same special weapon, or with the melta bomb, costs 1 additional AP.' },
    ploys: [
      ['Mission Tactics', 'S', 'Select Conceal or Engage: Balanced against enemy operatives with that order.'],
      ['The Long Vigil', 'S', 'Wholly within your territory: re-roll one defence dice.'],
      ['The Shield that Slays', 'S', "Wholly within the opponent's territory: Normal Dmg of 4 or more inflicts 1 less."],
      ['And They Shall Know No Fear', 'S', 'Ignore stat changes from being injured.'],
      ['Suffer Not the Alien', 'F', 'After rolling attack dice: Ceaseless against CHAOS, Relentless against everybody else, not against IMPERIUM.'],
      ['Auspicator Tracking', 'F', 'Before the first action of a counteraction: change the order.'],
      ['Advanced Auspex Scan', 'F', 'When shooting: Saturate, and enemy operatives cannot be obscured.'],
      ['Transhuman Physiology', 'F', 'When being shot at, retain one normal save as a critical success.'],
    ],
    eq: [
      ['Digital Weapons', 'Once per Turning Point, at the start of the Roll Attack Dice step of a Fight action: 1 damage to the enemy operative.', { tp: 1 }],
      ['Scrutavore Servo-Thrall', 'Once per Turning Point: a mission action for 1 less AP, also within control range of an enemy operative.', { tp: 1 }],
      ['Sanctus-V Bioscryer Cuffs', 'Once per activation, not within enemy control range: regain D3 wounds, or remove APL changes or a harmful token.'],
      ['Ammunition Reserve', 'Once per battle: Special Issue Ammunition for two Shoot actions in one Turning Point.'],
    ],
  },
  tokens: [
    { k: 'scs', n: 'Strategic Command: Strategy Ploy', t: 'The Strategy Ploy for 0CP is used up for this battle.', sym: 'SP', col: '#ffd34d', on: 'own', op: ['dwws'], used: 1, c: 'A', ab: 1 },
    { k: 'scf', n: 'Strategic Command: Firefight Ploy', t: 'The Firefight Ploy for 0CP is used up for this battle.', sym: 'FP', col: '#ffd34d', on: 'own', op: ['dwws'], used: 1, c: 'A', ab: 1 },
    { k: 'ares', n: 'Ammunition Reserve', t: 'The second use of Special Issue Ammunition in one Turning Point is used up for this battle.', sym: 'AR', col: '#ffb13d', on: 'own', used: 1, c: 'E', get: (s, o) => (eqHas(s, 'Ammunition Reserve') && onceTP(s, 'ares') && alive(s).find(isTeamOp) === o ? 1 : 0) },
    { k: 'melta', wp: 'Melta bomb', n: 'Melta Bomb', t: 'Limited 1: this weapon cannot be used again in this battle.', sym: 'MB', col: '#ff9a4d', on: 'own', op: ['dwbr'], used: 1, c: 'W', ab: 1 },
    { k: 'grd', f: 'grd', n: 'Guard', t: 'It is on guard: once during each enemy activation it can interrupt with a free Shoot or Fight action.', sym: 'eye', col: '#9fd0ff', on: 'own', op: ['dwma'], c: 'A', ab: 1, kw: 'kw|guard' },
    { k: 'scr', f: 'scr', n: 'Advanced Omni-scrambler', t: 'It cannot be activated until its player has completed this many other activations, or it is the last one.', sym: 'radio', col: '#c79bff', on: 'foe', c: 'A', bad: 1, lv: ['0', '1', '2', '3', '4', '5', '6'] },
  ],
  PLOYX: {
    'Mission Tactics': {
      k: 'Select an order: your weapons have Balanced against enemy operatives with it.',
      e: ['Select Conceal or Engage.', 'Until the end of the TP, when one of your operatives shoots at, fights or retaliates against an enemy operative with that order, its weapons have Balanced.'],
      ch: [
        ['Engage', 'Against enemy operatives with an Engage order'],
        ['Conceal', 'Against enemy operatives with a Conceal order'],
      ],
      dnc: { Engage: ['sf', 'Balanced against operatives with an Engage order.', 'ad'], Conceal: ['sf', 'Balanced against operatives with a Conceal order.', 'ad'] },
      cond: (s, o, ch) => (ch ? `against enemy operatives with ${ch === 'Engage' ? 'an Engage' : 'a Conceal'} order` : null),
    },
    'The Long Vigil': {
      k: 'Shot at while wholly within your territory: you can re-roll one defence dice.',
      e: ['Until the end of the TP, when one of your operatives that is wholly within your territory is shot at, you can re-roll one of its defence dice.'],
      m: 's',
      r: 'd',
      dn: 'You can re-roll one defence dice.',
      cond: 'it is wholly within your territory',
    },
    'The Shield that Slays': {
      k: "Wholly within the opponent's territory, Normal Dmg of 4 or more inflicts 1 less.",
      e: ["Until the end of the TP, Normal Dmg of 4 or more inflicts 1 less on your operatives that are wholly within the opponent's territory."],
      m: 'sf',
      r: 'ad',
      dn: 'Normal Dmg of 4+ inflicts 1 less on it.',
      cond: "it is wholly within the opponent's territory",
    },
    'And They Shall Know No Fear': {
      k: 'Ignore stat changes from being injured.',
      e: ['Until the end of the TP, ignore all changes to the stats of your operatives from being injured, including those of their weapons.'],
      m: 'sf',
      r: 'ad',
      dn: 'Injured operatives roll without the Hit penalty.',
    },
    'Suffer Not the Alien': {
      k: 'Its weapons have Ceaseless until the end of the sequence; Relentless instead if the enemy operative is not CHAOS either.',
      w: 'After you rolled the attack dice for one of your operatives that shoots at, fights or retaliates against an operative without the IMPERIUM keyword.',
      e: ['Against a CHAOS operative its weapons have Ceaseless until the end of the sequence.', 'Against an operative that is neither IMPERIUM nor CHAOS they have Relentless instead.'],
      m: 'sf',
      r: 'ad',
      dn: 'Ceaseless against CHAOS, Relentless against others.',
    },
    'Auspicator Tracking': { k: 'Change the order of the operative that counteracts.', w: 'When one of your operatives counteracts, before it performs any action.', e: ['Its order changes from Engage to Conceal or the other way round.'] },
    'Advanced Auspex Scan': {
      k: 'Its ranged weapons have Saturate, and enemy operatives cannot be obscured.',
      w: 'When one of your operatives performs the Shoot action.',
      e: ['Until the end of the activation or counteraction, its ranged weapons have Saturate and enemy operatives cannot be obscured.'],
      m: 's',
      r: 'a',
      dn: 'Saturate, and the target cannot be obscured.',
    },
    'Transhuman Physiology': {
      k: 'When being shot at, retain one of your normal successes as a critical success.',
      w: 'When one of your operatives is shot at, in the Roll Defence Dice step.',
      e: ['You retain one of your normal successes as a critical success.'],
      m: 's',
      r: 'd',
      dn: 'One normal save counts as critical.',
    },
  },
  MOM: {
    'Suffer Not the Alien': {
      at: 'atk roll',
      if: () => (dwFoe() === 'IMPERIUM' ? 'Not against IMPERIUM operatives' : dwFoe() == null ? 'Only for your own attack dice' : ''),
    },
    'Auspicator Tracking': { at: 'start', ca: 1 },
    'Advanced Auspex Scan': { at: 'aim', by: 'a', m: 's', if: () => (dOp(1) ? '' : 'Select the target first') },
    'Transhuman Physiology': { at: 'def', by: 'd', m: 's', if: () => (atkNum('dn') ? '' : 'No normal success to change') },
  },
  FEX: {
    'Digital Weapons': ['Once per TP, when one of your operatives performs the Fight action, at the start of the Roll Attack Dice step: the enemy operative in that sequence suffers 1 damage.'],
    'Scrutavore Servo-Thrall': [
      'Once per TP, during the activation of one of your operatives: in this activation it can perform a mission action for 1 less AP, also within control range of an enemy operative.',
      'If an enemy operative was within its control range, both players roll off afterwards. If the opponent wins, you cannot use this equipment again in this battle.',
    ],
    'Sanctus-V Bioscryer Cuffs': [
      'Once during each activation of one of your operatives, before or after an action and not within control range of an enemy operative, do one of these:',
      'It regains up to D3 lost wounds; or all changes to its APL stat are removed; or one Neutron Fragment, Poison or Terrorchem token is removed from it, before its effects at the activation if relevant.',
    ],
    'Ammunition Reserve': ['Once per battle you can use Special Issue Ammunition for up to two Shoot actions in one TP, with a different weapon rule each time.'],
  },
  UACT: { dwma: [['grd', 'Guard']] },
  FREEFX: {
    'Mission Tactics': [['s', 'a', { wr: { bal: 1 } }], ['f', 'ad', { wr: { bal: 1 } }]],
    'Suffer Not the Alien': { 'against CHAOS': [['s', 'a', { wr: { cea: 1 } }], ['f', 'ad', { wr: { cea: 1 } }]], 'against others': [['s', 'a', { wr: { rel: 1 } }], ['f', 'ad', { wr: { rel: 1 } }]] },
    'Brutal Assault': { 'when fighting': [['f', 'a', { wr: { bru: 1 } }]], 'after a Charge': [['f', 'a', { wr: { bru: 1, cea: 1 } }]] },
  },
  rules: [
    {
      n: 'Special Issue Ammunition',
      m: 's',
      r: 'a',
      if: c => !dwNoAmmo(c.w) && (dwSia(c.s) > 0 || !!(c.a && c.a.atk && c.a.atk.sia)),
      vars: [
        ['blast', 'Blast 1"', { wr: { blast: '1"' } }, c => !c.w.r.tor && dwSiaOk(c, 'blast')],
        ['dev', 'Devastating 1', { wr: { dev: 1 } }, c => dwSiaOk(c, 'dev')],
        ['leth', 'Lethal 5+', { wr: { leth: 5 } }, c => dwSiaOk(c, 'leth')],
        ['prcc', 'Piercing Crits 1', { wr: { prcc: 1 } }, c => dwSiaOk(c, 'prcc')],
        ['sat', 'Saturate', { wr: { sat: 1 } }, c => dwSiaOk(c, 'sat')],
        ['sev', 'Severe', { wr: { sev: 1 } }, c => dwSiaOk(c, 'sev')],
      ],
      on: (c, v, t) => {
        const G = g(),
          q = (G.sia = G.sia || [{}, {}])[c.s];
        if (dwSia(c.s) === 1 && q.tp === G.tp) onceDo(c.s, 'ares');
        G.sia[c.s] = { tp: G.tp, n: (q.tp === G.tp ? q.n : 0) + 1, v };
        t.sia = v;
      },
    },
    { n: 'Mission Tactics', m: 'sf', r: 'ad', ploy: 1, if: c => !!c.x && !!pch(c.s, 'Mission Tactics') && (pch(c.s, 'Mission Tactics') === 'Engage') === (c.x.order === 'E'), fx: { wr: { bal: 1 } } },
    { n: 'The Long Vigil', m: 's', r: 'd', ploy: 1, ask: 'it is wholly within your territory', fx: { rr: ['vig', 'one'] } },
    { n: 'The Shield that Slays', m: 'sf', r: 'ad', ploy: 1, if: c => (c.shoot ? c.side : !(c.o && c.o.tpl === 'dwde')), ask: "it is wholly within the opponent's territory", fx: { less: [4, 1, 0] } },
    { n: 'Suffer Not the Alien', m: 'sf', r: 'ad', fp: 'atk', fx: c => ({ wr: facOf(c.xs, c.x) === 'CHAOS' ? { cea: 1 } : { rel: 1 } }) },
    { n: 'Advanced Auspex Scan', m: 's', r: 'a', fp: 'act', fx: { wr: { sat: 1 }, noobs: 1 } },
    { n: 'Storm Shield', m: 's', r: 'd', op: ['dwae'], fx: { prcm: 1 } },
    { n: 'Shield*', m: 'f', r: 'ad', op: ['dwae'], wp: 'storm shield', fx: { bl2: 1 } },
    { n: 'Adaptive Swordsmanship', m: 'f', r: 'ad', op: ['dwbl'], wp: 'xenophase', fx: { nohit: 1, bs: 1 } },
    { n: 'Brutal Assault', m: 'f', r: 'a', op: ['dwde'], wp: 'thunder hammer', fx: c => ({ wr: c.a && didAct(c.a, 'chg') ? { bru: 1, cea: 1 } : { bru: 1 } }) },
    { n: 'Aggressive Force', m: 'f', r: 'ad', op: ['dwde'], fx: { less: [3, 1, 1] } },
    { n: 'Clandestine Headtaker', m: 'f', r: 'a', op: ['dwhe'], ask: 'it was not visible to this enemy operative at the start of the activation', fx: { dbl: 1 } },
    {
      n: 'Digital Weapons',
      m: 'f',
      r: 'a',
      eq: 1,
      if: c => !!c.a && !!c.a.atk && !c.a.atk.hand && onceLeft(c.s, 'Digital Weapons'),
      ask: 'inflict 1 damage at the start of this fight, once per Turning Point',
      fx: {},
      on: c => {
        onceSet(c.s, 'Digital Weapons', 1);
        harmDmg(c.xs, c.x, 1, 'Digital Weapons');
        D().dW = c.x.w;
        if (c.x.inc) atkEnd();
      },
    },
  ],
  gambits: [
    {
      k: 'dwscr',
      n: 'Advanced Omni-scrambler',
      op: ['dwdi'],
      t: 'Select one enemy operative visible to the Disruptor or within 6" of it, then roll a D6: it cannot be activated until its player has completed that many other activations.',
      pick: s => opPick(foeOps(s)),
      die: 6,
      do: (s, v, r) => scrSet(g().ops.flat().find(o => o.id == v), r),
      did: () => (g().ops.flat().filter(o => o.scr > 0).map(o => `${o.name}: after ${o.scr} other activations.`)[0] || 'Used in this Turning Point.'),
    },
  ],
  btns: [
    {
      k: 'dwswp',
      n: 'Phase Sweep',
      op: ['dwbl'],
      t: 'It can fight against each other enemy operative within its control range, for free.',
      if: a => (a.acts[a.acts.length - 1] || [])[0] === 'fgt' && (a.swp || []).length > 0 && a.swpN === a.acts.length && a.cr !== 0,
      pick: a => opPick(foeOps(a.s, a.ctrl).filter(o => !a.swp.includes(o.id))),
      do: (a, o, v) => {
        freeAct(a, 'fgt', 'Fight (Phase Sweep)');
        a.cr = 1;
        const w = 'Xenophase blade (phase sweep)';
        atkStart('fgt', w);
        a.atk.only = w;
        atkAim([g().ops.findIndex(l => l.some(x => x.id == v)), g().ops.flat().find(x => x.id == v)]);
        return '';
      },
    },
    { k: 'dwscv', n: 'Scrutavore Servo-Thrall', lab: 'Scrutavore Servo-Thrall: a mission action for 1 less AP', if: (a, o, s) => !a.ca && !a.misCr && onceLeft(s, 'Scrutavore Servo-Thrall') && !onceTP(s, 'scvx'), do: (a, o, v, s) => (onceSet(s, 'Scrutavore Servo-Thrall', 1), (a.misCr = 1), (a.scv = a.acts.length), 'a mission action costs 1 less AP in this activation, also within control range of an enemy operative') },
    {
      k: 'dwscr2',
      n: 'Scrutavore Servo-Thrall',
      t: 'An enemy operative was within its control range: roll off. Who wins?',
      if: a => a.misCr && a.cr === 1 && !a.scvR && a.acts.some((x, i) => i >= a.scv && /^(op:|mis)/.test(x[0])),
      pick: () => [['me', 'We win', 'it can be used again'], ['foe', 'The opponent wins', 'gone for this battle']],
      do: (a, o, v, s) => {
        a.scvR = 1;
        if (v === 'foe') onceDo(s, 'scvx');
        return v === 'foe' ? 'the opponent wins, it cannot be used again in this battle' : 'the roll-off is won';
      },
    },
    { k: 'dwbio', n: 'Sanctus-V Bioscryer Cuffs', per: 'act', if: (a, o, s) => !a.ca && a.cr === 0 && eqHas(s, 'Sanctus-V Bioscryer Cuffs') && o.w < o.mw, lab: 'Bioscryer Cuffs: regain D3 lost wounds', die: 3, do: (a, o, v, s, r) => `${heal(o, r)} wounds regained` },
    {
      k: 'dwbio',
      n: 'Sanctus-V Bioscryer Cuffs',
      per: 'act',
      t: 'Or remove one of these instead:',
      if: (a, o, s) => !a.ca && a.cr === 0 && eqHas(s, 'Sanctus-V Bioscryer Cuffs'),
      pick: (a, o) => dwBad(a, o),
      do: (a, o, v) => dwClean(a, o, v),
    },
  ],
  hints: [
    { n: 'Clandestine Headtaker', op: ['dwhe'], if: (a, o) => o.order === 'C', t: 'it can Charge with its Conceal order.' },
    { n: 'Grav-chute and Grapnel Launcher', op: ['dwhe'], t: 'each climb counts as 2", drops cost nothing.' },
  ],
  hooks: {
    chgC: (a, o) => (o.tpl === 'dwhe' ? 'Clandestine Headtaker' : ''),
    less: (a, o, k, c) => (a.scv != null && /^(op:|mis)/.test(k) && !a.acts.some((x, i) => i >= a.scv && /^(op:|mis)/.test(x[0])) ? [Math.max(0, c - 1)] : null),
    fired: (a, d, t) => {
      if (!a || t.k !== 'fgt' || !/phase sweep/.test(d.aw.n || '') || !d.dop) return;
      a.swp = (a.swp || []).concat(d.dop);
      a.swpN = a.acts.length;
    },
    ways: (s, x) => {
      const L = [],
        a = g().act,
        o = isT(s, 'deathwatch') && opTpl(s, 'dwws');
      if (!isT(s, 'deathwatch') || !TD.deathwatch.ploys.some(p => p[0] === x.n)) return L;
      if (o && !tokUsed(o, x.t === 'S' ? 'scs' : 'scf')) L.push({ k: 'dwsc', n: x.n + ': Strategic Command', c: 0 });
      if (x.n === 'Advanced Auspex Scan' && a && opTpl(s, 'dwdi')) L.push({ k: 'dwtri', n: x.n + ': target visible to the Disruptor, which is not within enemy control range', c: 0 });
      return L;
    },
    way: (s, x, w, on) => {
      const o = w.k === 'dwsc' && g().ops[s].find(y => y.tpl === 'dwws');
      if (o) (o.tok = o.tok || {})[x.t === 'S' ? 'scs' : 'scf'] = on ? 1 : 0;
    },
    ploy: (s, n, back, a, o) => {
      if (n !== 'Auspicator Tracking' || !a || !isT(s, 'deathwatch')) return;
      o.order = o.order === 'E' ? 'C' : 'E';
      log(`${o.name}: ${ORDN[o.order]} order`);
    },
    /* tokens are removed before their effect at the activation */
    d3pre: (a, o) =>
      isT(a.s, 'deathwatch') && isTeamOp(o) && !a.ca && eqHas(a.s, 'Sanctus-V Bioscryer Cuffs') && !(a.did || {}).dwbio && a.d3s.some(q => /^(nfr|rpo)$/.test(q.k))
        ? `<div class="row nwr" style="margin:8px 0"><button data-a="f:dwpre">Bioscryer Cuffs: remove one token first (not within enemy control range)</button>${nib('Sanctus-V Bioscryer Cuffs', a.s)}</div>`
        : '',
    click: k => {
      const a = g().act,
        o = a && actOp();
      if (k !== 'dwpre' || !a || !a.d3s) return false;
      const q = a.d3s.find(x => /^(nfr|rpo)$/.test(x.k)),
        t = q && { nfr: 'nfr', rpo: 'rpois' }[q.k];
      if (!q) return false;
      push();
      a.did = Object.assign({}, a.did, { dwbio: 1 });
      if (+o.tok[t] > 1) o.tok[t]--;
      else delete o.tok[t];
      if (q.n > 1) Object.assign(q, { n: q.n - 1, lab: q.lab.replace(/: \d?D3/, `: ${q.n > 2 ? q.n - 1 : ''}D3`) });
      else a.d3s = a.d3s.filter(x => x !== q);
      log(o.name + ': Sanctus-V Bioscryer Cuffs, token removed');
      return true;
    },
  },
});
/* ================= CODE ================= */
/* G.sia[s] = { tp, n uses in this Turning Point, v rule of the last one };   a.swp = operatives already fought with the phase sweep profile;   a.scv = number of actions when the Servo-Thrall was used */
const dwNoAmmo = w => /grenade \(|grenade$|^(frag|krak) grenade|melta bomb/i.test(w.n || '') && !/launcher/i.test(w.n || '');
/* uses left now: 1 as normal, or the second one of the Ammunition Reserve */
function dwSia(s) {
  const q = (g().sia || [])[s] || {};
  if (q.tp !== g().tp) return 1;
  return q.n < 2 && eqHas(s, 'Ammunition Reserve') && !onceTP(s, 'ares') ? 1 : 0;
}
function dwSiaOk(c, v) {
  const q = (g().sia || [])[c.s] || {};
  return (c.a && c.a.atk && c.a.atk.sia === v) || q.tp !== g().tp || q.v !== v;
}
/* keyword of the enemy operative in the attack going on, seen from the Deathwatch; null = no dice of theirs */
function dwFoe() {
  const d = D(),
    side = isT(d.as, 'deathwatch') && isTeamOp(dOp(0)) ? 0 : d.mode === 'fight' && isT(d.ds, 'deathwatch') ? 1 : -1;
  return side < 0 ? null : facOf(side ? d.as : d.ds, dOp(1 - side));
}
/* what the Bioscryer Cuffs can remove */
const DWBAD = { poison: 'Poison', rpois: 'Poison (Raveners)', nfr: 'Neutron Fragment', terr: 'Terrorchem' };
const dwBad = (a, o) =>
  Object.keys(DWBAD)
    .filter(k => (o.tok || {})[k])
    .map(k => [k, DWBAD[k] + ' token'])
    .concat(o.incv || Object.keys(o.ape || {}).length ? [['apl', 'All changes to its APL stat']] : []);
function dwClean(a, o, v) {
  if (v === 'apl') {
    delete o.ape;
    delete o.incv;
    delete o.incvA;
    return 'changes to its APL stat removed';
  }
  /* the damage of the token at this activation has not happened */
  const n = v === 'poison' && !a.acts.length ? (a.bk || {}).hurt || 0 : 0;
  if (n) heal(o, n);
  if (+o.tok[v] > 1) o.tok[v]--;
  else delete o.tok[v];
  return DWBAD[v] + ' token removed' + (n ? `, its ${n} damage is taken back` : '');
}

/* teams/chaos-cult: Chaos Cult: datacards, ploys, equipment; Mutation (Devotee, Mutant, Torment), Accursed Gifts, Ruinous Icon, Malefic Vortex, Cut Them Down */
/* the gifts: key, name, text */
const CCG = [
  ['w', 'Deformed Wings', 'A climb up counts as 2", whatever its real height. When it drops, the vertical distance is ignored.'],
  ['f', 'Fleet', 'Its Move stat is 1" higher.'],
  ['c', 'Chitinous', 'Its Save stat is 1 better.'],
  ['h', 'Horned', 'When it ends its move in a Charge, one enemy operative within its control range suffers 1 damage, or D3 if it is a Torment.'],
  ['s', 'Sinewed', 'Changes to the Hit stat of its melee weapons from being injured are ignored, and they have Brutal.'],
  ['b', 'Barbed', 'Enemy operatives cannot assist in its fights. Its first strike of a fight also inflicts 1 damage on each other enemy operative within its control range, or D3 each if it is a Torment.'],
];
OPTX['chaos-cult'] = Object.fromEntries(CCG.map(([, n, t]) => [n, ['Accursed Gifts', t]]));
const CCDC = ['ccdg', 'ccbb', 'ccic', 'ccmw'], // DARK COMMUNE
  CCMT = ['ccmu', 'ccto'];
addTeam('chaos-cult', {
  ctl: [
    { n: 'Icon Bearer', op: ['ccic'], me: 1 },
    { n: 'Creatures of Nightmare', if: s => ployOn(s, 'Creatures of Nightmare'), foe: -1, d: 2, at: s => ctlAt(s, CCMT) },
  ],
  brief: 1,
  data: {
    arch: ['Seek & Destroy', 'Infiltration'],
    about: 'A dark commune with a horde of weak devotees. During the battle these mutate into mutants and torments with gifts of your choice.',
    size: 14,
    sel: 'Always the same: 1 Demagogue, 2 Blessed Blades, 9 Devotees, 1 Iconarch, 1 Mindwitch. Mutants and Torments only appear in the battle.',
    min: { ccbb: 2, ccde: 9 },
    ops: [
      {
        k: 'ccdg', n: 'Cult Demagogue', apl: 2, mv: 6, sv: 5, w: 8, base: 32, lead: 1, must: 1, wp: [['Diabolical stave (ranged)', 'R', 4, 4, 3, 6, 'Range 2", Stun'], ['Pistol', 'R', 4, 4, 2, 3, 'Range 8"'], ['Diabolical stave (melee)', 'M', 4, 4, 3, 6, 'Shock, Stun']],
        ab: [
          ['Incite Slaughter (1AP)', 'SUPPORT. One other of your operatives visible to and within 9" of it performs a free Fight action. Not within enemy control range.'],
          ['Incite Urgency (1AP)', 'SUPPORT. One other of your operatives visible to and within 9" of it performs a free Dash, or a free Charge of no more than 3". Not within enemy control range.'],
        ],
      },
      {
        k: 'ccbb', n: 'Blessed Blade', apl: 2, mv: 6, sv: 5, w: 8, base: 28, multi: 2, wp: [['Commune blade', 'M', 4, 4, 4, 6, 'Lethal 5+']],
        ab: [
          ['Cut Them Down', 'When an enemy operative performs Fall Back within its control range, it suffers D3+1 damage before it moves, or 2D3+2 if both Blessed Blades are there.'],
          ['Attuned In Purpose', 'When it is activated, the other ready Blessed Blade within 6" of it can be activated at the same time. Their actions follow each other in any order.'],
        ],
      },
      {
        k: 'ccic', n: 'Iconarch', apl: 2, mv: 6, sv: 5, w: 8, base: 32, must: 1, wp: [['Burning censer', 'R', 4, 2, 4, 4, 'Range 5", Saturate, Torrent 2"'], ['Pistol', 'R', 4, 4, 2, 3, 'Range 8"'], ['Crude melee weapon', 'M', 3, 4, 2, 3, '']],
        ab: [
          ['Icon Bearer', 'For control of a marker its APL stat counts as 1 higher.'],
          ['Ruinous Icon (1AP)', 'PSYCHIC. Until its next activation, or until it is incapacitated or performs this action again. Invigoration: damage of 4 or more is 1 lower for your operatives within 4" of it. Or Deterioration: enemy operatives within 4" of it suffer 1 more damage from each attack dice. Not within enemy control range.'],
        ],
      },
      {
        k: 'ccmw', n: 'Mindwitch', apl: 2, mv: 6, sv: 5, w: 8, base: 32, must: 1, wp: [['Infernal gaze', 'R', 5, 3, 0, 0, 'PSYCHIC, Range 6", Devastating 2, Lethal 3+'], ['Fists', 'M', 3, 5, 1, 2, '']],
        ab: [
          ['Heinous Deluge (1AP)', 'PSYCHIC. One enemy operative that is a valid target for it has −1 APL until the end of its next activation. Not within enemy control range.'],
          ['Malefic Vortex (1AP)', 'PSYCHIC. Place your Malefic Vortex marker, visible to it or on Vantage terrain of a visible terrain feature (an earlier one is removed). Each enemy operative with the marker within its control range suffers 1 damage, now and in each Ready step. Not within enemy control range.'],
        ],
      },
      { k: 'ccde', n: 'Chaos Devotee', apl: 2, mv: 6, sv: 5, w: 7, base: 25, multi: 9, grpA: 1, wp: [['Pistol', 'R', 4, 4, 2, 3, 'Range 8"'], ['Crude melee weapon', 'M', 4, 4, 2, 3, '']], ab: [['Group Activation', 'After its activation another ready Devotee is activated before your opponent, but never more than two in succession.']] },
      {
        k: 'ccmu', n: 'Chaos Mutant', apl: 2, mv: 6, sv: 5, w: 7, base: 25, noSel: 1, wp: [['Blasphemous appendages', 'M', 4, 4, 3, 4, 'Ceaseless, Rending']],
        ab: [
          ['Accursed Mutant', 'No unique actions. Pick Up Marker and mission actions cost it 1 additional AP (not Breach and Operate Hatch).'],
          ['Unnatural Regeneration', 'When an attack dice inflicts 3 or more damage on it, a D6 of 5+ lowers that damage by 1.'],
        ],
      },
      {
        k: 'ccto', n: 'Chaos Torment', apl: 2, mv: 6, sv: 5, w: 13, base: 40, noSel: 1, solo: 1, wp: [['Hideous mutations', 'M', 5, 4, 4, 5, 'Ceaseless, Rending']],
        ab: [
          ['Accursed Torment', 'It only uses the weapon of its datacard and cannot perform Pick Up Marker, unique actions or mission actions (except Breach and Operate Hatch).'],
          ['Brute', 'With a Conceal order it cannot use Light terrain for cover, so it can be a target. It keeps its cover save.'],
          ['Unnatural Regeneration', 'When an attack dice inflicts 3 or more damage on it, a D6 of 5+ lowers that damage by 1.'],
        ],
      },
    ],
    fac: [
      ['Mutation', 'STRATEGIC GAMBIT: 2 of your operatives mutate in the first and second Turning Point, 3 in the third, 4 from the fourth on. A Devotee that incapacitates an enemy operative within its control range can mutate, too. Each one only once per Turning Point: a Devotee becomes a Mutant, or a Mutant a Torment (twice per Turning Point), or it regains up to D3+1 lost wounds. Lost wounds stay lost. No more than five Mutants and three Torments at once.'],
      ['Accursed Gifts', `The first Mutant decides your primary gift, the first Torment your secondary one. Mutants have the primary gift, Torments both. ${CCG.map(x => `${x[1]}: ${x[2]}`).join(' ')}`],
    ],
    ploys: [
      ['Exaltation in Pain', 'S', 'Changes to the Hit stat of your operatives from being injured are ignored. When a wounded operative of yours is shot at, you can re-roll one defence dice.'],
      ['Fervent Onslaught', 'S', 'Melee weapons of your operatives have Accurate 1, those of Mutants and Torments Accurate 2.'],
      ['Creatures of Nightmare', 'S', 'When control of a marker is determined, the total APL of the enemy operatives that contest it counts as 1 lower if one of them is within 2" of a Mutant or Torment.'],
      ['Sickening Aura', 'S', 'Weapons of enemy operatives within control range of a Mutant or Torment have a Hit stat 1 worse. Not cumulative with being injured.'],
      ['Faithful Follower', 'F', 'Another of your operatives (no DARK COMMUNE) visible to and within 3" of it becomes the target instead, even if it could not be selected as normal. It is only in cover or obscured if the first one was.', 'When a DARK COMMUNE operative (Demagogue, Blessed Blade, Iconarch, Mindwitch) is selected as the target of a shot or to be fought against, not with Blast or Torrent.'],
      ['Abhorrent Mutation', 'F', 'It gains an Accursed Gift of your choice for the rest of the battle, in addition to the others, also after it has turned into another one. Once per operative.', 'When one of your operatives (no DARK COMMUNE) is activated.'],
      ['Frenzied Demise', 'F', 'One enemy operative visible to and within 2" of it suffers D3 damage, or D6 if it was a Torment.', 'When a Mutant or Torment is incapacitated, before it is removed.'],
      ['Unleash the Daemon', 'F', 'It can perform two Fight actions in this activation, and one of them can be free.', 'In the activation of a Mutant or Torment, before or after an action.'],
    ],
    eq: [
      ['Baleful Script', 'STRATEGIC GAMBIT, once per battle: change one of your Accursed Gifts (a gift of Abhorrent Mutation only for that operative).'],
      ['Covert Guises', 'Roll a D3 when it is revealed. STRATEGIC GAMBIT in the first Turning Point: so many Devotees wholly within your drop zone perform a free Reposition that ends wholly within 3" of it.'],
      ['Unholy Talisman', 'Once per Turning Point, when one of your operatives is shot at, one of your normal saves becomes a critical one.', { tp: 1 }],
      ['Vile Blessing', 'Once per battle: ignore the Normal Dmg of one attack dice against one of your operatives (no Devotee). Not together with Unnatural Regeneration for the same dice.'],
    ],
  },
  tokens: [
    { k: 'ccmt', n: 'Mutated', t: 'It has mutated in this Turning Point.', sym: 'Mu', col: '#c79bff', on: 'own', used: 1, c: 'R', get: (s, o) => o.ccM === g().tp },
    { k: 'ccxg', n: 'Abhorrent Mutation', t: 'It has a gift of its own for the battle.', sym: 'fang', col: '#ff9a4d', on: 'own', c: 'F', get: (s, o) => !!o.ccX },
    { k: 'ccri', n: 'Ruinous Icon', t: 'Invigoration or Deterioration within 4" of it until its next activation.', sym: 'flag', col: '#c79bff', on: 'own', op: ['ccic'], c: 'A', get: (s, o) => lstE(s, 'ccri') === o.id },
    { k: 'ccvb', n: 'Vile Blessing', t: 'Used up for this battle.', sym: 'shield', col: '#ffd34d', on: 'own', used: 1, c: 'E', get: (s, o) => onceTP(s, 'ccvb') > 0 && teamTok(s, o) },
    eqTok('ccut', 'Unholy Talisman', 'eye', '#c79bff'),
  ],
  markers: [{ k: 'ccmv', n: 'Malefic Vortex Marker', sh: 'Vortex', t: 'Each enemy operative with it within its control range suffers 1 damage when it is placed and in each Ready step.', sym: 'hole', col: '#c79bff', r: 1, ask: 1, h: 'visible to the Mindwitch, or on Vantage terrain of a visible terrain feature', on: s => !!((g() || {}).ccV || [])[s], info: 'ta|chaos-cult|ccmw|1' }],
  MOM: {
    'Faithful Follower': { at: 'target', by: 'd', if: () => (!dOp(1) || !CCDC.includes(dOp(1).tpl) ? 'Only for a DARK COMMUNE operative' : D().mode === 'shoot' && (rl(D().aw, 'blast') || rl(D().aw, 'tor')) ? 'Not against Blast or Torrent' : atkSwap('Faithful Follower').length ? '' : 'No other operative left') },
    'Abhorrent Mutation': { at: 'start', if: (a, o) => (a.ca || a.int ? NOCA : CCDC.includes(o.tpl) ? 'Not for a DARK COMMUNE operative' : o.ccX ? 'Already used for this operative in this battle' : '') },
    'Frenzied Demise': { at: 'inc', op: o => CCMT.includes(o.tpl) },
    'Unleash the Daemon': { at: 'act', keep: 1, if: (a, o) => (a.ca || a.int ? NOCA : CCMT.includes(o.tpl) ? '' : 'Only for a Mutant or Torment') },
  },
  SWAP: { 'Faithful Follower': { t: 'Another CHAOS CULT operative (no DARK COMMUNE) visible to and within 3" of', l: s => ownOps(s).filter(o => !CCDC.includes(o.tpl)) } },
  UACT: { ccdg: [['ccis', 'Incite Slaughter'], ['cciu', 'Incite Urgency']], ccic: [['ccri', 'Ruinous Icon']], ccmw: [['cchd', 'Heinous Deluge'], ['ccmv', 'Malefic Vortex']] },
  UAX: {
    ccis: { to: (a, o) => ownOps(a.s).filter(x => x !== o), do: (a, o, x) => (tmFree(a.s, x, 'Incite Slaughter', {}), (g().act.cr = 1), `${x.name} performs a free Fight action`) },
    cciu: { to: (a, o) => ownOps(a.s).filter(x => x !== o), do: (a, o, x) => (tmFree(a.s, x, 'Incite Urgency', {}), `${x.name} performs a free action`) },
    ccri: { do: (a, o) => (opsAsk(a.s, 'Ruinous Icon', { cur: o.id }), 'select the effect') },
    cchd: { to: a => foeOps(a.s, a.ctrl), do: (a, o, x) => (apeAdd(x, 'cchd'), `${x.name}: −1 APL until the end of its next activation`) },
    ccmv: { do: (a, o) => (((g().ccV = g().ccV || [0, 0])[a.s] = 1), mkNew(a.s, 'ccmv'), harmAsk('ccmv', a.s, o), 'place the Malefic Vortex marker') },
  },
  APE: { cchd: ['Heinous Deluge', 'A'] },
  IHN: { ccdg: 'Vile Blessing', ccbb: 'Vile Blessing', ccic: 'Vile Blessing', ccmw: 'Vile Blessing', ccmu: 'Vile Blessing', ccto: 'Vile Blessing' },
  LASTACT: {
    'Incite Slaughter': { team: 'chaos-cult', ploy: 1, live: 1, only: ['fgt'], no: [], t: () => 'one free Fight action.' },
    'Incite Urgency': { team: 'chaos-cult', ploy: 1, live: 1, only: ['chg', 'dash'], no: [], t: () => 'one free Dash, or a free Charge of no more than 3".' },
  },
  HARM: {
    ccmv: { n: 'Malefic Vortex', i: 'ta|chaos-cult|ccmw|1', t: 'Each enemy operative with the marker within its control range suffers 1 damage.', who: 'foe', many: 1, p: 1 },
    ccho: { n: 'Horned', i: 'opt|chaos-cult|Horned', t: 'One enemy operative within its control range suffers 1 damage.', who: 'foe', p: 1, act: 1 },
    cch3: { n: 'Horned, Torment', i: 'opt|chaos-cult|Horned', t: 'One enemy operative within its control range suffers D3 damage.', who: 'foe', d: 3, act: 1 },
    ccba: { n: 'Barbed', i: 'opt|chaos-cult|Barbed', t: 'Each other enemy operative within its control range suffers 1 damage.', who: 'foe', many: 1, p: 1 },
    ccb3: { n: 'Barbed, Torment', i: 'opt|chaos-cult|Barbed', t: 'Each other enemy operative within its control range suffers D3 damage.', who: 'foe', many: 1, d: 3 },
    ccd3: { n: 'Frenzied Demise (Mutant)', i: 'tp|chaos-cult|Frenzied Demise', t: 'One enemy operative visible to and within 2" of it suffers D3 damage.', who: 'foe', d: 3 },
    ccd6: { n: 'Frenzied Demise (Torment)', i: 'tp|chaos-cult|Frenzied Demise', t: 'One enemy operative visible to and within 2" of it suffers D6 damage.', who: 'foe', d: 6 },
    cccu: { n: 'Cut Them Down', i: 'ta|chaos-cult|ccbb|0', t: 'It suffers D3+1 damage before it moves, or 2D3+2 with two Blessed Blades.', who: 'foe', d: 3, p: p => p.n2, dn: p => p.n2 },
  },
  OPSQ: {
    Mutation: { t: 'Which operatives mutate? Each one only once per Turning Point.', if: (s, o) => ccWays(s, o).length > 0, opts: (s, o) => ccWays(s, o), do: (s, o, p, v) => ccMutate(s, o, v) },
    'Accursed Gifts': { t: 'Which gift? It counts for the rest of the battle.', max: 1, opts: (s, o) => CCG.filter(x => !ccHas(o, x[0], s) && !ccGift(s).includes(x[0])).map(x => [x[0], x[1]]), do: (s, o, p, v) => ccTake(s, o, p.slot, v) },
    'Ruinous Icon': { t: 'Which effect?', max: 1, opts: () => [['i', 'Invigoration: less damage for your operatives'], ['d', 'Deterioration: more damage for enemy operatives']], do: (s, o, p, v) => lstCast(g().act, o, 'ccri', o, v === 'i' ? 'Invigoration' : 'Deterioration', { v }) },
    'Covert Guises': { t: 'Up to D3 Devotees wholly within your drop zone perform a free Reposition action that ends wholly within 3" of your drop zone.', d3: 1, if: (s, o) => o.tpl === 'ccde', do: (s, o) => (posMove(o), 'free Reposition action') },
  },
  FREEFX: {
    Sinewed: [['f', 'ad', { wr: { bru: 1 }, noinj: 1 }]],
    Chitinous: [['s', 'd', { sv: 1 }]],
    'Unholy Talisman': [['s', 'd', { fx: 'trans' }]],
    'Vile Blessing': [['s', 'd', { ih: 1 }], ['f', 'ad', { ih: 1 }]],
    'Fervent Onslaught': { 'Accurate 1': [['f', 'ad', { wr: { acc: 1 } }]], 'Mutant, Torment: Accurate 2': [['f', 'ad', { wr: { acc: 2 } }]] },
  },
  rules: [
    { n: 'Exaltation in Pain', m: 'sf', r: 'a', ploy: 1, if: c => c.o && isInj(c.o), fx: { noinj: 1 } },
    { n: 'Exaltation in Pain', m: 'f', r: 'd', ploy: 1, if: c => c.o && isInj(c.o), fx: { noinj: 1 } },
    { n: 'Exaltation in Pain', m: 's', r: 'd', ploy: 1, if: c => c.o && c.o.w < c.o.mw, fx: { rr: ['ccep', 'one'] } },
    { n: 'Fervent Onslaught', m: 'f', r: 'ad', ploy: 1, fx: c => ({ wr: { acc: CCMT.includes((c.o || {}).tpl) ? 2 : 1 } }) },
    { n: 'Sickening Aura', key: 'ccsa', m: 's', r: 'd', ploy: 1, if: c => !isInj(c.x || {}), ask: 'the enemy operative is within control range of a Mutant or Torment', fx: { fhit: 1 } },
    { n: 'Sickening Aura', key: 'ccsa', m: 'f', r: 'ad', ploy: 1, if: c => !isInj(c.x || {}), self: CCMT, ask: 'the enemy operative is within control range of a Mutant or Torment', fx: { fhit: 1 } },
    { n: 'Unnatural Regeneration', m: 'sf', r: 'ad', op: CCMT, if: c => !c.shoot || !!c.side, fx: { drn: ['Unnatural Regeneration', 3, 5] } },
    { n: 'Brute', m: 's', r: 'd', op: ['ccto'], if: c => c.d.cond.tord === 'C', fx: { fsl: 1 } },
    { n: 'Chitinous', m: 's', r: 'd', if: c => ccHas(c.o, 'c', c.s), fx: { sv: 1 } },
    { n: 'Sinewed', m: 'f', r: 'ad', if: c => ccHas(c.o, 's', c.s), fx: { wr: { bru: 1 }, noinj: 1 } },
    { n: 'Barbed', m: 'f', r: 'ad', if: c => ccHas(c.o, 'b', c.s), fx: { noass: 1 } },
    { n: 'Ruinous Icon', key: 'ccii', kn: 'Invigoration', m: 'sf', r: 'ad', if: c => (!c.shoot || !!c.side) && ccIcon(c.s) === 'i', self: ['ccic'], ask: 'it is within 4" of the Iconarch', fx: { less: [4, 1, 1] } },
    { n: 'Ruinous Icon', key: 'ccid', kn: 'Deterioration', m: 'sf', r: 'ad', if: c => (!c.shoot || !c.side) && ccIcon(c.s) === 'd', ask: 'the enemy operative is within 4" of the Iconarch', fx: { dmg: [1, 1] } },
  ],
  gambits: [
    { k: 'ccmt', n: 'Mutation', t: () => `${ccNum()} of your operatives mutate.`, lab: 'Select the operatives', do: s => (opsAsk(s, 'Mutation', { max: ccNum() }), 'operatives mutate') },
    {
      k: 'ccbs', n: 'Baleful Script', per: 'battle', if: s => eqHas(s, 'Baleful Script') && (ccGift(s).length > 0 || ownOps(s).some(o => o.ccX)), t: 'Change one of your gifts:',
      pick: s => ccGift(s).map((x, i) => [i, x]).concat(ownOps(s).filter(o => o.ccX).map(o => [o.id, o.ccX])).flatMap(([i, x]) => CCG.filter(y => y[0] !== x && !ccGift(s).includes(y[0])).map(y => [i + ':' + y[0], `${ccName(x)} → ${y[1]}`, typeof i === 'number' ? (i ? 'secondary gift' : 'primary gift') : opAt(s, i).name])),
      do: (s, v) => {
        const j = v.lastIndexOf(':'),
          i = v.slice(0, j),
          x = v.slice(j + 1);
        if (/^[01]$/.test(i)) g().ccG[s][+i] = x;
        else opAt(s, i).ccX = x;
        return ccName(x);
      },
    },
    { k: 'cccg', n: 'Covert Guises', tp: [1], if: s => eqHas(s, 'Covert Guises'), t: 'D3 Devotees wholly within your drop zone perform a free Reposition that ends wholly within 3" of it.', lab: 'Select the operatives', do: s => (opsAsk(s, 'Covert Guises'), '') },
  ],
  btns: [
    { k: 'ccat', n: 'Attuned In Purpose', op: ['ccbb'], per: 'act', if: (a, o, s) => ownAct(a) && !a.acts.length && !a.pair && ownOps(s).some(x => x.tpl === 'ccbb' && x.id != o.id && x.st === 'R'), lab: 'Attuned In Purpose: activate the other Blessed Blade within 6" at the same time', do: (a, o, v, s) => pairDo('Attuned In Purpose', ownOps(s).find(x => x.tpl === 'ccbb' && x.id != o.id && x.st === 'R')) },
    { k: 'ccho', n: 'Horned', if: (a, o, s) => justCh(a) && !a.ccho && ccHas(o, 'h', s), lab: (a, o) => `Horned: ${o.tpl === 'ccto' ? 'D3 damage' : '1 damage'} on one enemy operative`, do: (a, o) => { a.ccho = 1; harmAsk(o.tpl === 'ccto' ? 'cch3' : 'ccho', a.s, o); return ''; } },
    { k: 'cccu', n: 'Cut Them Down', foe: 1, per: 'act', if: (a, o, s) => !a.int && !a.atk && a.cr === 1 && !didAct(a, 'fb') && !!opTpl(s, 'ccbb'), t: 'If it is going to Fall Back within control range of Blessed Blades:', pick: (a, o, s) => [['1', 'One Blade: D3+1 damage'], ownOps(s).filter(x => x.tpl === 'ccbb').length > 1 && ['2', 'Two Blades: 2D3+2 damage']].filter(Boolean), do: (a, o, v, s) => (harmAsk('cccu', s, null, { n2: +v, c: [a.s, o.id], fix: 1, txt: `${o.name} falls back.` }), '') },
  ],
  hints: [
    { n: 'Deformed Wings', if: (a, o, s) => ccHas(o, 'w', s) && !a.int, t: 'a climb up counts as 2", drops cost nothing.' },
    { n: 'Unleash the Daemon', if: a => fpOn(a, 'Unleash the Daemon'), t: 'two Fight actions, one of them free.' },
    { n: 'Creatures of Nightmare', foe: 1, if: (a, o, s) => ployOn(s, 'Creatures of Nightmare') && ownOps(s).some(x => CCMT.includes(x.tpl)), t: 'for control of a marker the total APL of the enemies there counts as 1 lower if one of them is within 2" of a Mutant or Torment.' },
  ],
  hooks: {
    ...talisman(s => isCc(s), 'Unholy Talisman', 'ccut'),
    deploy: () => [0, 1].filter(isCc).forEach(ccVile),
    ready: () =>
      [0, 1].filter(isCc).forEach(s => {
        ccVile(s);
        if ((g().ccV || [])[s]) harmAsk('ccmv', s, null);
      }),
    start: (a, o) => {
      if (o.tpl === 'ccic' && !a.ca && !a.int && (g().lst || [])[a.s]) delete g().lst[a.s].ccri;
    },
    mvUp: (s, o) => (isCc(s) && ccHas(o, 'f', s) ? 1 : 0),
    less: (a, o, k, c) => {
      if (o.tpl === 'ccmu' && MISO.test(k)) return [c + 1];
      return k === 'fgt' && CCMT.includes(o.tpl) && fpOn(a, 'Unleash the Daemon') && !a.acts.some(x => x[0] === 'fgt' && !x[1]) ? [0] : null;
    },
    twice: (a, o, k) => k === 'fgt' && CCMT.includes(o.tpl) && fpOn(a, 'Unleash the Daemon') && a.acts.filter(x => sameAct(x[0], 'fgt')).length < 2,
    actWhy: (a, o, k) => (o.tpl === 'ccto' && (MISO.test(k) || /^ua:/.test(k)) ? 'Accursed Torment: it cannot perform this action' : o.tpl === 'ccmu' && /^ua:(?!ammo)/.test(k) ? 'Accursed Mutant: no unique actions' : ''),
    fx: (s, o) => (isCc(s) && isTeamOp(o) ? CCG.filter(x => ccHas(o, x[0], s)).map(x => ({ c: 'R', n: x[1], t: x[2], sh: '', k: `opt|chaos-cult|${x[1]}` })) : []),
    ploy: (s, n, back, a, o) => {
      if (!isCc(s)) return;
      if (n === 'Abhorrent Mutation' && o) back ? delete o.ccX : opsAsk(s, 'Accursed Gifts', { cur: o.id, slot: 'x' });
      if (n === 'Frenzied Demise' && !back) {
        const p = (g().pend || []).find(q => q.k === 'ploy' && q.s === s && q.n === n);
        if (p) harmAsk(opAt(s, p.op).tpl === 'ccto' ? 'ccd6' : 'ccd3', s, opAt(s, p.op), { txt: opAt(s, p.op).name + ' is incapacitated.' });
      }
    },
    fought: (F, A0, D0) => {
      const d = D();
      [[A0, D0, 0, d.as], [D0, A0, 1, d.ds]].forEach(([o, x, i, s]) => {
        if (o && x && isCc(s) && ccHas(o, 'b', s) && F.log.some(l => l.s === i && /^[cn]$/.test(l.k))) harmAsk(o.tpl === 'ccto' ? 'ccb3' : 'ccba', s, o, { not: x.id });
      });
    },
    fired: () => [0, 1].filter(isCc).forEach(s => {
      if (eqHas(s, 'Vile Blessing') && onceTP(s, 'ccvb') === 0 && ownOps(s).some(o => o.ihU)) onceDo(s, 'ccvb');
      ccVile(s);
    }),
    inc: (s, o) => {
      const [f, x] = killer(s, o) || [];
      if (f == null || !isCc(f) || !x || x.tpl !== 'ccde' || x.inc || D().mode !== 'fight' || x.ccM === g().tp) return;
      opsAsk(f, 'Mutation', { max: 1, one: x.id, cur: x.id });
    },
  },
});
/* ================= CODE ================= */
/* G.ccG[s] = [primary, secondary gift];   G.ccV[s] = 1: the Malefic Vortex marker is in the killzone;   o.ccX = gift of Abhorrent Mutation;   o.ccM = Turning Point in which it mutated;   G.ccT[s] = [Turning Point, new Torments] */
const isCc = s => isT(s, 'chaos-cult') && !gbNpo(s);
const ccGift = s => (((g() || {}).ccG || [])[s] || []).filter(Boolean);
const ccName = v => (CCG.find(x => x[0] === v) || [0, ''])[1];
function ccHas(o, v, s) {
  if (!o || !isCc(s)) return false;
  const G = ccGift(s);
  return o.ccX === v || (o.tpl === 'ccmu' && G[0] === v) || (o.tpl === 'ccto' && G.includes(v));
}
const ccNum = () => [2, 2, 3, 4][Math.min(4, g().tp) - 1];
const ccIcon = s => (lstX(s, 'ccri') || {}).v || '';
/* Vile Blessing works like the Iron Halo of a Captain, but the kill team has it once: ihU = not possible now */
const ccVile = s => g().ops[s].forEach(o => isTeamOp(o) && (o.ihU = eqHas(s, 'Vile Blessing') && !onceTP(s, 'ccvb') ? 0 : 1));
/* what an operative can do when it mutates */
function ccWays(s, o) {
  if (o.ccM === g().tp || o.inc) return [];
  const n = k => ownOps(s).filter(x => x.tpl === k).length,
    H = o.w < o.mw ? [['h', 'Regain D3+1 wounds (🎲)'], ['1', 'Real dice 1: 2 wounds'], ['2', 'Real dice 2: 3 wounds'], ['3', 'Real dice 3: 4 wounds']] : [];
  if (o.tpl === 'ccde' && n('ccmu') < 5) return [['m', 'Becomes a Mutant']].concat(H);
  if (o.tpl === 'ccmu' && n('ccto') < 3 && tpN(s, 'ccto') < 2) return [['m', 'Becomes a Torment']].concat(H);
  return H;
}
function ccMutate(s, o, v) {
  o.ccM = g().tp;
  if (v !== 'm') return `regains ${heal(o, (v === 'h' ? d3() : +v) + 1)} wounds`;
  const k = o.tpl === 'ccde' ? 'ccmu' : 'ccto',
    T = TD['chaos-cult'].ops.find(x => x.k === k),
    was = TD['chaos-cult'].ops.find(x => x.k === o.tpl),
    lost = o.mw - o.w,
    i = k === 'ccmu' ? 0 : 1;
  if (i) tpAdd(s, 'ccto');
  Object.assign(o, { tpl: k, name: o.name.replace(was.n, T.n), mw: T.w, w: Math.max(1, T.w - lost), apl: T.apl, lo: undefined });
  if (!ccGift(s)[i]) opsAsk(s, 'Accursed Gifts', { cur: o.id, slot: i });
  return 'becomes a ' + T.n;
}
function ccTake(s, o, slot, v) {
  const G = g();
  if (slot === 'x') o.ccX = v;
  else {
    G.ccG = G.ccG || [['', ''], ['', '']];
    G.ccG[s][slot] = v;
  }
  return `${ccName(v)}${slot === 'x' ? '' : slot ? ', secondary gift' : ', primary gift'}`;
}

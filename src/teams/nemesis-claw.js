/* teams/nemesis-claw: Nemesis Claw: datacards, ploys, equipment; Prescience points, Terrorchem, Poison Objective, Disconcerting Mimicry, Vox Scream, Chain Snare, Grisly Trophy */
const NCBG = ['Boltgun', 'R', 4, 3, 3, 4, ''],
  NCCS = ['Chainsword', 'M', 5, 3, 4, 5, ''];
addTeam('nemesis-claw', {
  ctl: [
    { n: 'Icon Bearer', op: ['ncve'], me: 1 },
    { n: 'Flay Them Alive', foeTok: 'ncfl', zero: 1 },
  ],
  data: {
    arch: ['Infiltration', 'Seek & Destroy'],
    about: 'Night Lords who fight from the shadows. They are hard to shoot at from a distance and weaken the enemy with fear and dirty tricks.',
    size: 6,
    sel: '1 Visionary and 5 other operatives. Only Warriors can be taken more than once.',
    ops: [
      {
        k: 'ncvi',
        n: 'Visionary',
        apl: 3,
        mv: 6,
        sv: 3,
        w: 15,
        base: 32,
        lead: 1,
        lo: [
          [['Bolt pistol'], ['Power fist', 'Power maul', 'Power weapon']],
          [['Plasma pistol'], ['Nostraman chainblade']],
        ],
        wp: [BP, PP, PS, ['Nostraman chainblade', 'M', 5, 3, 4, 5, 'Rending'], ['Power fist', 'M', 5, 4, 5, 7, 'Brutal'], ['Power maul', 'M', 5, 3, 4, 6, 'Shock'], ['Power weapon', 'M', 5, 3, 4, 6, 'Lethal 5+']],
        ab: [
          ['Prescience', 'PSYCHIC. D3 Prescience points in each Ready step; the rest is discarded at the end of the Turning Point. They can only be gained and spent while it is not incapacitated. Each use once per Turning Point.'],
          ['Foreboding', 'PSYCHIC. When it is your turn to activate an operative, spend 1 Prescience point to skip that activation.'],
          ['Portent', 'PSYCHIC. When an attack dice inflicts Normal Dmg on it, spend 1 Prescience point to ignore that damage.'],
          ['Premonition (1AP)', 'PSYCHIC. Spend 1 Prescience point to gain 1CP. Not within enemy control range, once per Turning Point.'],
        ],
      },
      {
        k: 'ncfe',
        n: 'Fearmonger',
        apl: 3,
        mv: 6,
        sv: 3,
        w: 14,
        base: 32,
        wp: [
          ['Scoped bolt pistol (short range)', 'R', 4, 3, 3, 4, 'Range 8", Lethal 5+'],
          ['Scoped bolt pistol (long range)', 'R', 4, 3, 3, 4, ''],
          ['Terrorchem vial', 'R', 5, 3, 2, 0, 'Range 6", Blast 2", Devastating 3, Limited 1, Saturate, Terrorchem'],
          ['Tainted blade', 'M', 5, 3, 3, 5, 'Terrorchem'],
        ],
        ab: [
          ['Terrorchem', 'Weapon rule: if critical successes inflict damage (also with Devastating), the operative gains a Terrorchem token. An operative with this token suffers D3 damage whenever it is activated.'],
          [
            'Poison Objective (1AP)',
            'One objective marker it controls gains a Terrorchem token (not one with an enemy operative in control range, or with a token). The first enemy operative without a Terrorchem token that contests it gains that token and suffers 2D3 damage, during an action at the end of that action. Not within enemy control range.',
          ],
        ],
      },
      {
        k: 'ncgu',
        n: 'Gunner',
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
        k: 'nchg',
        n: 'Heavy Gunner',
        apl: 3,
        mv: 6,
        sv: 3,
        w: 14,
        base: 32,
        lo: [[['Heavy bolter', 'Missile launcher']]],
        wp: [
          BP,
          ['Heavy bolter (focused)', 'R', 5, 3, 4, 5, 'Heavy (Reposition only), Piercing Crits 1'],
          ['Heavy bolter (sweeping)', 'R', 4, 3, 4, 5, 'Heavy (Reposition only), Piercing Crits 1, Torrent 1"'],
          ['Missile launcher (frag)', 'R', 4, 3, 3, 5, 'Blast 2", Heavy (Reposition only)'],
          ['Missile launcher (krak)', 'R', 4, 3, 5, 7, 'Heavy (Reposition only), Piercing 1'],
          FI,
        ],
        ab: [],
      },
      {
        k: 'ncsc',
        n: 'Screecher',
        apl: 3,
        mv: 6,
        sv: 3,
        w: 14,
        base: 32,
        wp: [['Lightning claws', 'M', 5, 3, 4, 5, 'Ceaseless, Lethal 5+']],
        ab: [
          ['Screecher', 'When an enemy operative within 3" of it is shooting, fighting or retaliating, its attack dice cannot be re-rolled.'],
          ['Appetite for Cruelty', 'When it is fighting against a wounded enemy operative, its lightning claws have Lethal 4+.'],
        ],
      },
      {
        k: 'ncsk',
        n: 'Skinthief',
        apl: 3,
        mv: 6,
        sv: 3,
        w: 14,
        base: 32,
        wp: [BP, ['Nostraman chainglaive', 'M', 5, 3, 4, 6, 'Rending']],
        ab: [
          ['Flay Them Alive', 'Once per Turning Point, when it incapacitates an enemy operative within its control range: one other enemy operative visible to and within 6" of it or of the incapacitated one cannot control markers or perform Pick Up Marker or mission actions until the next Turning Point.'],
          ['Tyrant of the Skinning Pits', 'When it is fighting or retaliating, Normal and Critical Dmg of 3 or more inflicts 1 less damage on it.'],
        ],
      },
      {
        k: 'ncve',
        n: 'Ventrilokar',
        apl: 3,
        mv: 6,
        sv: 3,
        w: 14,
        base: 32,
        wp: [BP, NCCS],
        ab: [
          ['Icon Bearer', 'When determining control of a marker, its APL stat counts as 1 higher. This is not a change to the APL stat.'],
          ['Disconcerting Mimicry (1AP)', 'PSYCHIC. For one enemy operative within 6", each option once per battle: −1 APL until the end of its next activation; or change its order; or it performs a free Dash action to a location of your choice. Not within enemy control range.'],
        ],
      },
      {
        k: 'ncwa',
        n: 'Warrior',
        apl: 3,
        mv: 6,
        sv: 3,
        w: 14,
        base: 32,
        multi: 1,
        lo: [
          [['Boltgun'], ['Fists']],
          [['Bolt pistol'], ['Chainsword']],
        ],
        wp: [BP, NCBG, NCCS, FI],
        ab: [['Cruel Tormenter', 'Its weapons have Lethal 5+ against an enemy operative that is injured or has a Wounds stat of 7 or less.']],
      },
    ],
    fac: [
      ['Astartes', 'During its activation each operative can perform two Shoot actions or two Fight actions. One of two Shoot actions has to be with a bolt pistol, boltgun or scoped bolt pistol. Each operative can counteract regardless of its order.'],
      ['In Midnight Clad', 'When shot at, your operative is obscured if it is more than 8" from the enemy operatives it is visible to, and within 1" of Heavy terrain that is not lower than it, or partly underneath Vantage terrain.'],
    ],
    ast: { one: '^(scoped )?bolt pistol|^boltgun', t: 'a bolt pistol, boltgun or scoped bolt pistol' },
    ploys: [
      ['We Have Come For You', 'S', 'Charge as the first action of an activation: D3 damage to one enemy operative within control range.'],
      ['The Black Hunt', 'S', 'Against an enemy operative that is already wounded: re-roll one attack dice.'],
      ['Preysight', 'S', 'Shooting: your ranged weapons can have Range 6" and Seek Light for the action.'],
      ['Return to Darkness', 'S', 'One operative: free Fall Back or Reposition of up to 4", ends at Heavy terrain or underneath Vantage terrain.'],
      ['Vox Scream', 'F', 'D6 higher than its APL: an enemy operative cannot be activated in this activation.'],
      ['Death to the False Emperor', 'F', 'Against IMPERIUM: Ceaseless, against Adeptus Astartes Relentless.'],
      ['Proclivity for Murder', 'F', 'After a kill within control range: free Charge (max. 3") or Dash.'],
      ['Dirty Fighter', 'F', 'Retaliating: resolve one success first, and then no others.'],
    ],
    eq: [
      ['Flayed Skin', 'When an enemy operative within 2" of one of your operatives shoots, fights or retaliates against it, attack dice results of 1 cannot be re-rolled.'],
      ['Chain Snare', 'When an enemy operative would perform Fall Back within control range of your operative (and no other enemy operative is there): roll 2D6, or 1D6 if its Wounds stat is higher. With any 4+ it cannot do so in this activation, and this cannot be used again in this Turning Point.'],
      ['Grisly Trophy', 'Once per battle, when your operative incapacitates an enemy operative within 2" of it, it gains a Grisly Trophy token. The weapons of enemy operatives visible to and within 2" of an operative with this token have 1 less Atk.'],
      ['Comms Jammers', 'The APL stat of enemy operatives within 3" of your operatives cannot be added to. Changes from before stay.'],
    ],
  },
  tokens: [
    { k: 'terr', n: 'Terrorchem', t: 'It suffers D3 damage whenever it is activated.', sym: 'fang', col: '#b6e36a', on: 'foe', c: 'W', bad: 1, kw: 'kw|terrc' },
    { k: 'ncpp', n: 'Prescience points', t: 'For Foreboding, Portent and Premonition, each once per Turning Point.', sym: 'eye', col: '#b79bff', on: 'own', op: ['ncvi'], lv: ['0', '1', '2', '3'], c: 'A', kw: 'kw|presc', get: (s, o) => (o.tpl === 'ncvi' ? ncPts(s) : 0) },
    { k: 'ncpor', n: 'Portent', t: 'Used in this Turning Point.', sym: 'shield', col: '#b79bff', on: 'own', op: ['ncvi'], used: 1, c: 'A', ab: 1, get: (s, o) => (o.tpl === 'ncvi' && onceTP(s, 'ncpor') === g().tp ? 1 : 0) },
    { k: 'ncfl', n: 'Flay Them Alive', t: 'It cannot control markers or perform Pick Up Marker or mission actions until the next Turning Point.', sym: 'skull', col: '#ff7d72', on: 'foe', tp: 1, c: 'A', bad: 1 },
    { k: 'ncmi', n: 'Disconcerting Mimicry', t: 'APL −1 until the end of its next activation.', sym: 'voice', col: '#b79bff', on: 'foe', c: 'A', bad: 1, get: (s, o) => ((o.ape || {}).ncmi ? 1 : 0) },
    { k: 'ncgt', n: 'Grisly Trophy', t: 'The weapons of enemy operatives visible to and within 2" of it have 1 less Atk.', sym: 'skull', col: '#ffb13d', on: 'own', c: 'E' },
  ],
  markers: [1, 2, 3, 4].map(i => ({
    k: 'ncpo' + i,
    n: 'Poison Objective Token ' + i,
    sh: 'Poison',
    t: 'The first enemy operative without a Terrorchem token that contests this objective marker gains the token and suffers 2D3 damage.',
    sym: 'fang',
    col: '#b6e36a',
    r: 0,
    ask: 1,
    h: 'on objective marker ' + i,
    on: s => (((g() || {}).ncO || [])[s] || []).includes(i - 1),
    info: 'ta|nemesis-claw|ncfe|1',
  })),
  PLOYX: {
    'We Have Come For You': {
      k: 'D3 damage at the end of a Charge that is the first action of an activation.',
      e: ['Until the end of the TP, when the first action of one of your operatives in its activation is the Charge action: when it ends its move, you can inflict D3 damage on one enemy operative within its control range.'],
    },
    'The Black Hunt': {
      k: 'Re-roll one attack dice against wounded enemy operatives.',
      e: ['Until the end of the TP, when one of your operatives is shooting against, fighting against or retaliating against an enemy operative that was wounded at the start of the action: you can re-roll one of your attack dice.'],
      m: 'sf',
      r: 'ad',
      dn: 'You can re-roll one attack dice against a wounded enemy operative.',
    },
    Preysight: {
      k: 'Shooting: Range 6" and Seek Light, if you want to.',
      e: ['Until the end of the TP, when one of your operatives performs the Shoot action you can decide that its ranged weapons have Range 6" and Seek Light until the end of that action.'],
      m: 's',
      r: 'a',
      dn: 'Range 6" and Seek Light.',
    },
    'Return to Darkness': {
      k: 'One operative performs a free Fall Back or Reposition action of up to 4".',
      e: ['One of your operatives can immediately perform a free Fall Back or Reposition action of no more than 4".', 'It has to end the move with Heavy terrain within its control range, or partly underneath Vantage terrain, and not closer to enemy operatives.'],
    },
    'Vox Scream': {
      k: 'Roll a D6: higher than its APL, the enemy operative cannot be activated now.',
      w: 'When your opponent would activate an operative that is visible to one of your operatives.',
      e: ['Roll one D6. If the result is higher than the APL stat of that operative, it cannot be activated during this activation.', 'Otherwise the CP is refunded and the ploy cannot be used again in this TP.', 'Without another operative that can be activated it has no effect.', 'It costs 1CP more for each time you have already used it in this battle.'],
    },
    'Death to the False Emperor': {
      k: 'Ceaseless until the end of the sequence, Relentless against Adeptus Astartes.',
      w: 'After rolling your attack dice against an IMPERIUM operative.',
      e: ['Until the end of that sequence the weapons of your operative have Ceaseless. If the enemy operative has the keyword ADEPTUS ASTARTES, they have Relentless instead.'],
      m: 'sf',
      r: 'ad',
      dn: 'Ceaseless, against Adeptus Astartes Relentless.',
    },
    'Proclivity for Murder': {
      k: 'It performs a free Charge (up to 3") or Dash action.',
      w: 'After one of your operatives has incapacitated an enemy operative within its control range.',
      e: ['That operative can immediately perform a free Charge or Dash action, even if it has performed an action that prevents this. The Charge is no more than 3".'],
    },
    'Dirty Fighter': {
      k: 'Resolve one of your successes before the normal order, then no others.',
      w: 'When one of your operatives is retaliating, at the start of the Resolve Attack Dice step.',
      e: ['You can resolve one of your successes before the normal order. If you do, you cannot resolve any other successes in that sequence.'],
      m: 'f',
      r: 'd',
      dn: 'One success before the normal order, then no others.',
    },
  },
  MOM: {
    'Vox Scream': { at: 'after' },
    'Death to the False Emperor': { at: 'atk roll', if: (a, o) => (ncImp(ncEnemy()) ? '' : 'Only against an operative with the keyword IMPERIUM') },
    'Proclivity for Murder': { at: 'kill', op: () => D().mode === 'fight' },
    'Dirty Fighter': { at: 'roll2', by: 'd', m: 'f' },
  },
  FEX: {
    'Flayed Skin': ['When an enemy operative is shooting against, fighting against or retaliating against one of your operatives within 2" of it, your opponent cannot re-roll attack dice results of 1.'],
    'Chain Snare': [
      'When an enemy operative would perform the Fall Back action within control range of one of your operatives, and no other enemy operative is within control range of that operative.',
      'Roll two D6, or one if the enemy operative has a higher Wounds stat. If any result is a 4+, it cannot perform that action in this activation or counteraction (no AP are spent), and you cannot use this rule again in this TP.',
    ],
    'Grisly Trophy': ['Once per battle, when one of your operatives incapacitates an enemy operative within 2" of it: it gains a Grisly Trophy token.', 'When an operative with this token is visible to and within 2" of an enemy operative, the Atk stat of the weapons of that enemy operative is 1 lower.'],
    'Comms Jammers': ['When an enemy operative is within 3" of one of your operatives, its APL stat cannot be added to. Changes from before are not affected.'],
  },
  UACT: {
    ncvi: [['ncpm', 'Premonition']],
    ncfe: [['ncpoi', 'Poison Objective']],
    ncve: [
      ['ncm1', 'Disconcerting Mimicry: APL −1'],
      ['ncm2', 'Disconcerting Mimicry: change order'],
      ['ncm3', 'Disconcerting Mimicry: free Dash'],
    ],
  },
  UTX: {
    ncpm: 'PSYCHIC. Spend 1 Prescience point to gain 1CP. Once per Turning Point. Not within control range of an enemy operative.',
    ncpoi: 'One objective marker it controls gains a Terrorchem token, if no enemy operative is within its control range. The first enemy operative without such a token that contests it gains the token and suffers 2D3 damage. Not within control range of an enemy operative.',
    ncm1: 'PSYCHIC, once per battle: one enemy operative within 6" has −1 APL until the end of its next activation. Not within control range of an enemy operative.',
    ncm2: 'PSYCHIC, once per battle: change the order of one enemy operative within 6". Not within control range of an enemy operative.',
    ncm3: 'PSYCHIC, once per battle: one enemy operative within 6" performs a free Dash action to a location of your choice. Not within control range of an enemy operative.',
  },
  UAX: {
    ncpm: {
      why: a => (onceTP(a.s, 'ncpm') === g().tp ? 'once per Turning Point' : ncPts(a.s) ? '' : 'no Prescience points'),
      do: a => {
        ncSpend(a.s, 'ncpm', 'Premonition');
        g().cp[a.s]++;
        return '1CP gained';
      },
    },
    ncpoi: {
      why: a => (ncFreeObj(a.s).length ? '' : 'every objective marker has a token'),
      do: a => {
        abPend('tm', a.s, 'Poison Objective', '', { tq: 'ncpo' });
        return '';
      },
    },
    ncm1: ncMim('ncm1', (o, x) => (apeAdd(x, 'ncmi'), `${x.name}, APL −1`)),
    ncm2: ncMim('ncm2', (o, x) => ((x.order = x.order === 'E' ? 'C' : 'E'), `${x.name} now has an ${x.order === 'E' ? 'Engage' : 'Conceal'} order`.replace('an Conceal', 'a Conceal'))),
    ncm3: ncMim('ncm3', (o, x) => (posMove(x), `${x.name} performs a free Dash action`)),
  },
  APE: { ncmi: ['Disconcerting Mimicry', 'A'] },
  LASTACT: { 'Proclivity for Murder': { team: 'nemesis-claw', ploy: 1, live: 1, only: ['chg', 'dash'], no: [], t: () => 'one free Charge action of up to 3", or a free Dash action.' } },
  OPSQ: {
    'Return to Darkness': {
      t: 'It performs a free Fall Back or Reposition action of no more than 4". It ends with Heavy terrain within its control range or partly underneath Vantage terrain, not closer to enemy operatives.',
      max: 1,
      do: (s, o) => (posMove(o), 'free Fall Back or Reposition action'),
    },
  },
  HARM: {
    ncwe: { n: 'We Have Come For You', t: 'One enemy operative within its control range suffers D3 damage.', who: 'foe', d: 3, no: 'Not used' },
    ncfl: {
      n: 'Flay Them Alive',
      i: 'ta|nemesis-claw|ncsk|0',
      t: 'One other enemy operative visible to and within 6" of the Skinthief or of the incapacitated operative cannot control markers or perform Pick Up Marker or mission actions until the next Turning Point.',
      who: 'foe',
      no: 'Not used',
      hit: (p, s, o) => {
        onceDo(p.s, 'ncfl');
        tokUse(o, 'ncfl');
        return 'Flay Them Alive token';
      },
    },
    ncpo: {
      n: 'Poison Objective',
      i: 'ta|nemesis-claw|ncfe|1',
      t: 'It gains the Terrorchem token of the objective marker and suffers 2D3 damage.',
      who: 'foe',
      d: 3,
      dn: () => 2,
      no: 'Cancel',
      off: p => (g().ncO[p.s] = ncObj(p.s).concat(p.m)),
      hit: (p, s, o, r) => {
        tokUse(o, 'terr');
        return harmDo(p, s, o, r);
      },
    },
  },
  IHN: { ncvi: 'Portent' },
  IHP: { ncvi: 'Turning Point (1 Prescience point)' },
  FREEFX: {
    'In Midnight Clad': [['s', 'd', { obs: 1 }]],
    'Death to the False Emperor': { Imperium: [['s', 'a', { wr: { cea: 1 } }], ['f', 'ad', { wr: { cea: 1 } }]], 'Adeptus Astartes': [['s', 'a', { wr: { rel: 1 } }], ['f', 'ad', { wr: { rel: 1 } }]] },
    Portent: [['s', 'd', { ih: 1 }], ['f', 'ad', { ih: 1 }]],
  },
  rules: [
    { n: 'In Midnight Clad', m: 's', r: 'd', ask: 'it is more than 8" from the enemy operatives it is visible to, and within 1" of Heavy terrain that is not lower, or partly underneath Vantage terrain', fx: { obs: 1 } },
    { n: 'Screecher', m: 's', r: 'd', if: c => !!opTpl(c.s, 'ncsc'), ask: 'the enemy operative is within 3" of the Screecher', fx: { norr: 1 } },
    { n: 'Screecher', m: 'f', r: 'ad', if: c => !!opTpl(c.s, 'ncsc'), ask: 'the enemy operative is within 3" of the Screecher', self: ['ncsc'], fx: { norr: 1 } },
    { n: 'Appetite for Cruelty', m: 'f', r: 'a', op: ['ncsc'], if: c => !!c.x && c.x.w < c.x.mw, fx: { wr: { leth: 4 } } },
    { n: 'Tyrant of the Skinning Pits', m: 'f', r: 'ad', op: ['ncsk'], fx: { less: [3, 1, 1] } },
    { n: 'Cruel Tormenter', m: 's', r: 'a', op: ['ncwa'], if: c => ncWeak(c.x), fx: { wr: { leth: 5 } } },
    { n: 'Cruel Tormenter', m: 'f', r: 'ad', op: ['ncwa'], if: c => ncWeak(c.x), fx: { wr: { leth: 5 } } },
    { n: 'The Black Hunt', m: 's', r: 'a', ploy: 1, if: c => !!c.x && c.x.w < c.x.mw, fx: { rr: ['ncbh', 'one'] } },
    { n: 'The Black Hunt', m: 'f', r: 'ad', ploy: 1, if: c => !!c.x && c.x.w < c.x.mw, fx: { rr: ['ncbh', 'one'] } },
    { n: 'Preysight', m: 's', r: 'a', ploy: 1, ask: 'used for this action, the weapon has Range 6" and Seek Light', fx: { wr: { seekl: 1 } } },
    { n: 'Death to the False Emperor', m: 'sf', r: 'ad', fp: 'atk', if: c => !(c.shoot && c.side), fx: c => ({ wr: ncAst(c.xs, c.x) ? { rel: 1 } : { cea: 1 } }) },
    { n: 'Dirty Fighter', m: 'f', r: 'd', fp: 'atk', fx: { first: 1, once: 1 } },
    { n: 'Flayed Skin', m: 'f', r: 'ad', eq: 1, fx: { norr1: 1 } },
    { n: 'Flayed Skin', m: 's', r: 'd', eq: 1, if: c => !!c.d.cond.near2, fx: { norr1: 1 } },
    { n: 'Grisly Trophy', m: 'f', r: 'ad', eq: 1, if: c => tokUsed(c.o || {}, 'ncgt'), fx: { fatk: -1 } },
    { key: 'ncgt', n: 'Grisly Trophy', m: 'f', r: 'ad', eq: 1, if: c => !tokUsed(c.o || {}, 'ncgt') && ownOps(c.s).some(o => tokUsed(o, 'ncgt')), ask: 'the enemy operative is visible to and within 2" of the operative with the Grisly Trophy token', fx: { fatk: -1 } },
    { key: 'ncgt', n: 'Grisly Trophy', m: 's', r: 'd', eq: 1, if: c => ownOps(c.s).some(o => tokUsed(o, 'ncgt')), ask: 'the enemy operative is visible to and within 2" of the operative with the Grisly Trophy token', fx: { fatk: -1 } },
  ],
  btns: [
    {
      k: 'ncwe',
      n: 'We Have Come For You',
      per: 'act',
      lab: 'We Have Come For You: D3 damage to an enemy operative within control range',
      if: a => !a.ca && !a.int && a.acts.length === 1 && a.acts[0][0] === 'chg' && ployOn(a.s, 'We Have Come For You'),
      do: (a, o) => (harmAsk('ncwe', a.s, o), ''),
    },
    fbStop('ncsn', 'Chain Snare', s => ownOps(s), (a, s) => {
      a.ncFb = 1;
      onceDo(s, 'ncsn');
    }, { if: (a, s) => eqHas(s, 'Chain Snare') && onceTP(s, 'ncsn') !== g().tp && !a.ncFb }),
    {
      k: 'ncob',
      n: 'Poison Objective',
      foe: 1,
      t: 'It contests an objective marker with a Terrorchem token (after its action): it gains the token and suffers 2D3 damage.',
      if: (a, o, s) => ncObj(s).length > 0 && !(o.tok || {}).terr && !o.inc,
      pick: (a, o, s) => ncObj(s).map(i => [i, opMkName(i)]),
      do: (a, o, v, s) => {
        g().ncO[s] = ncObj(s).filter(i => i !== +v);
        harmAsk('ncpo', s, null, { c: [a.s, a.id], fix: 1, m: +v });
        return '';
      },
    },
  ],
  hints: [
    { n: 'Icon Bearer', op: ['ncve'], t: 'its APL counts as 1 higher for the control of markers.' },
    { n: 'We Have Come For You', if: (a, o) => ployOn(a.s, 'We Have Come For You') && !a.ca && !a.acts.length, t: 'D3 damage if its first action is the Charge action.' },
  ],
  hooks: {
    rd: s =>
      isNc(s) && !gbNpo(s) && opTpl(s, 'ncvi')
        ? [
            rdDie(s, {
              k: 'ncpr',
              n: 'Prescience',
              info: 'kw|presc',
              die: 3,
              t: 'The Visionary gains D3 Prescience points for this Turning Point.',
              say: r => `${r} Prescience point${r > 1 ? 's' : ''}`,
              do: r => {
                (g().ncP = g().ncP || [0, 0])[s] = r;
                ncPort(s);
              },
            }),
          ]
        : [],
    deploy: () => [0, 1].filter(isNc).forEach(ncPort),
    endtp: () => {
      g().ncP = [0, 0];
      [0, 1].filter(isNc).forEach(ncPort);
    },
    start: (a, o) => {
      const G = g();
      if (a.ca) return;
      const x = G.ops[a.s].find(y => y.ncvx);
      if (x) {
        a.ncvx = x.id;
        delete x.ncvx;
      }
      if ((o.tok || {}).terr) d3Add(a, { k: 'ncte', lab: 'Terrorchem: D3 damage' });
    },
    unact: a => a.ncvx && (opAt(a.s, a.ncvx).ncvx = 1),
    d3: (a, o, q, r) => {
      if (q.k !== 'ncte') return false;
      const w0 = o.w;
      harmDmg(a.s, o, r, 'Terrorchem');
      a.bk.hurt = (a.bk.hurt || 0) + w0 - o.w;
      a.rpM = `Terrorchem: ${r} damage.`;
      if (o.inc) a.d3s = [];
      return true;
    },
    pickWhy: (s, o) => (o.ncvx ? 'Vox Scream: not in this activation' : ''),
    pickH: t => (isNc(t) ? ncForeHtml(t) : t < 2 && isNc(1 - t) ? ncVoxHtml(1 - t, t) : ''),
    actWhy: (a, o, k) => (k === 'fb' && a.ncFb ? 'Chain Snare' : tokUsed(o, 'ncfl') && LMRE.test(k) ? 'Flay Them Alive' : ''),
    foe: a => {
      const s = foeSides(a.s, a.ctrl).find(f => f < 2 && isNc(f) && !gbNpo(f) && eqHas(f, 'Comms Jammers') && ownOps(f).length);
      return s == null ? '' : `<p class="hint"><b>Comms Jammers</b>${nib('Comms Jammers', s)}: within 3" of an operative of ${esc(pname(s))} its APL cannot be raised.</p>`;
    },
    ploy: (s, n, back) => {
      const G = g(),
        p = !back && n === 'Proclivity for Murder' && isNc(s) && (G.pend || []).find(x => x.k === 'ploy' && x.s === s && x.n === n);
      if (!p) return;
      G.pend.splice(G.pend.indexOf(p), 1);
      tmFree(s, opAt(s, p.op), n);
    },
    /* after its move the control range of the active operative is asked again */
    freed: a => a.int.n === 'Proclivity for Murder' && a.int.act && a.int.act.id == a.id && (a.int.act.cr = null),
    shot: (att, o, as, ds, A, X, t) => {
      if (X.ih) ncUsePort(ds, o);
      if (!isNc(as) || !att || !isTeamOp(att)) return;
      if (ncTerr(D().aw) && as !== ds && !o.inc && ((X.hitC && X.E.cd) || A.dev)) harmTok(as, o, 'terr'), tokUse(o, 'terr');
      if (o.inc && as !== ds && t && D().cond.near2) t.ncgt = att.id;
    },
    fought: (F, A0, D0) =>
      [
        [0, A0, D().aw, D0, D().as],
        [1, D0, D().dw, A0, D().ds],
      ].forEach(([i, o, w, x, s]) => {
        if ((F.ihs || [])[i]) ncUsePort(s, o);
        if (o && x && !x.inc && isNc(s) && isTeamOp(o) && ncTerr(w) && ((F.cr || [])[i] || F.log.some(l => l.s === i && l.k === 'dev' && l.d > 0))) tokUse(x, 'terr');
      }),
    fired: (a, d, t) => ncFired(a, d, t),
    pend: (p, i) =>
      p.tq === 'ncpo'
        ? `<h3 style="color:${col(p.s)}">${esc(pname(p.s))}: Poison Objective${nib('Poison Objective', p.s)}</h3><p class="sm">Which objective marker that the Fearmonger controls gains the Terrorchem token? No enemy operative is within its control range.</p><div class="acts">${ncFreeObj(p.s)
            .map(m => `<button data-a="f:pend" data-i="${i}" data-v="${m}">${esc(opMkName(m))}</button>`)
            .join('')}</div>`
        : p.tq === 'ncgt'
          ? `<h3 style="color:${col(p.s)}">${esc(pname(p.s))}: Grisly Trophy${nib('Grisly Trophy', p.s)}</h3><p class="sm">${esc(opAt(p.s, p.op).name)} has incapacitated an enemy operative within 2". Once per battle it can gain the Grisly Trophy token.</p><div class="row"><button class="pri" data-a="f:pend" data-i="${i}">Grisly Trophy token</button><button data-a="f:pendx" data-i="${i}">Not now</button></div>`
          : '',
    pendDo: (p, t) => {
      if (p.tq === 'ncpo') {
        const G = g();
        (G.ncO = G.ncO || [[], []])[p.s] = ncObj(p.s).concat(+t.dataset.v);
        log(`Poison Objective: ${opMkName(+t.dataset.v)}`);
        return true;
      }
      if (p.tq !== 'ncgt') return false;
      onceDo(p.s, 'ncgt');
      tokUse(opAt(p.s, p.op), 'ncgt');
      log(`${opAt(p.s, p.op).name}: Grisly Trophy token`);
      return true;
    },
    click: (k, t) => ncClick(k, t),
  },
});
/* ================= CODE ================= */
/* G.ncP[s] = Prescience points;   G.ncO[s] = objective markers with a Terrorchem token;   G.ncV = {s, id}: Vox Scream waits for its D6, G.ncVn[s] = how often it was used;
   o.ncvx = Vox Scream: cannot be activated in this activation;   a.ncvx = the operative that was affected when this activation began;   a.ncFb = Chain Snare;   t.ncgt = kill of a shot within 2" */
const isNc = s => isT(s, 'nemesis-claw');
const ncPts = s => (opTpl(s, 'ncvi') ? ((g() || {}).ncP || [])[s] || 0 : 0);
const ncTerr = w => (w.x || []).includes('Terrorchem');
const ncObj = s => ((g() || {}).ncO || [])[s] || [];
const ncFreeObj = s => opAll().filter(i => !ncObj(s).includes(i));
const ncWeak = x => !!x && (isInj(x) || x.mw < 8);
/* ADEPTUS ASTARTES: the Imperial kill teams of Space Marines */
const ncAst = (s, o) => !!o && isTeamOp(o) && ['angel-of-death', 'deathwatch', 'legion-of-the-damned', 'phobos-strike-team', 'scout-squad', 'wolf-scouts'].includes(teamOf(s));
/* the enemy operative of the attack, seen from the Nemesis Claw: [player, operative] */
const ncEnemy = () => (isNc(D().as) ? [D().ds, dOp(1)] : [D().as, dOp(0)]);
const ncImp = ([s, o]) => facOf(s, o) === 'IMPERIUM';
/* Portent works like the Iron Halo of a Captain, but costs a point and is there again in the next Turning Point: ihU = not possible now */
function ncPort(s) {
  const o = g().ops[s].find(x => x.tpl === 'ncvi');
  if (o) o.ihU = ncPts(s) && onceTP(s, 'ncpor') !== g().tp ? 0 : 1;
}
function ncSpend(s, k, n) {
  const G = g();
  G.ncP[s]--;
  onceDo(s, k);
  log(`${pname(s)}: ${n}, 1 Prescience point spent (${G.ncP[s]} left)`);
  ncPort(s);
}
const ncUsePort = (s, o) => o && o.tpl === 'ncvi' && isNc(s) && ((g().ncP || [])[s] || 0) > 0 && ncSpend(s, 'ncpor', 'Portent');
/* Disconcerting Mimicry: one action with three options, each once per battle */
function ncMim(k, f) {
  return {
    why: a => (/^ua:ncm/.test(a.acts.map(x => x[0]).find(x => /^ua:ncm/.test(x)) || '') ? 'already performed' : onceTP(a.s, k) ? 'once per battle' : ''),
    to: a => foeOps(a.s, a.ctrl),
    do: (a, o, x) => {
      onceDo(a.s, k);
      return `Disconcerting Mimicry: ${f(o, x)}`;
    },
  };
}
function ncFired(a, d, t) {
  if (!a) return;
  const raw = (s, id) => (g().ops[s] || []).find(o => o.id == id),
    trophy = (s, o) => eqHas(s, 'Grisly Trophy') && !onceTP(s, 'ncgt') && o && !o.inc && abPend('tm', s, 'Grisly Trophy', '', { tq: 'ncgt', op: o.id });
  if (t.ncgt) return void trophy(a.s, raw(a.s, t.ncgt));
  fgtKills(a, d, t).forEach(([s, o]) => {
    if (!isNc(s)) return;
    if (o.tpl === 'ncsk' && onceTP(s, 'ncfl') !== g().tp && foeOps(s).length) harmAsk('ncfl', s, o);
    trophy(s, o);
  });
}
/* ---------- while the next operative is selected ---------- */
const ncForeHtml = s =>
  ncPts(s) && onceTP(s, 'ncfo') !== g().tp && !gbNpo(s)
    ? `<div class="box"><div class="row nwr"><button data-a="f:ncfo" data-s="${s}">Foreboding: skip this activation (1 Prescience point)</button>${nib('Foreboding', s)}</div></div>`
    : '';
const ncVoxCost = s => ((ployBy(s, 'Vox Scream') || {}).c || 0) * 1 + ((g().ncVn || [])[s] || 0);
/* s = Nemesis Claw, t = the player who selects an operative */
function ncVoxHtml(s, t) {
  const G = g(),
    x = ployBy(s, 'Vox Scream'),
    L = readyNow(t);
  if (gbNpo(s) || !x || G.used[s][x.id] || G.cp[s] < ncVoxCost(s) || L.length < 2 || !ownOps(s).length) return '';
  const v = G.ncV && G.ncV.s === s && G.ncV.tp === G.tp && L.find(o => o.id == G.ncV.id),
    h = `<div class="box" style="border-color:${col(s)}"><h3 style="color:${col(s)}">${esc(pname(s))}: Vox Scream (${ncVoxCost(s)}CP)${nib('Vox Scream', s)}</h3>`;
  return v
    ? `${h}<p class="sm">${esc(v.name)}, APL ${aplOf(t, v)}: a higher D6 stops its activation, otherwise the CP is refunded.</p><div class="d3b"><button class="pri" data-a="f:ncvr" data-s="${s}" data-v="r">🎲 Roll D6</button><span class="sm mut">or real dice:</span>${[1, 2, 3, 4, 5, 6].map(n => `<button class="mini" data-a="f:ncvr" data-s="${s}" data-v="${n}">${n}</button>`).join('')}</div><div class="row"><button data-a="f:ncvo" data-s="${s}" data-id="">Cancel</button></div></div>`
    : `${h}<p class="sm">${esc(pname(t))} would activate one of these operatives, and it is visible to one of yours:</p><div class="acts">${L.map(o => `<button data-a="f:ncvo" data-s="${s}" data-id="${esc(o.id)}">${esc(o.name)}<i>APL ${aplOf(t, o)}</i></button>`).join('')}</div></div>`;
}
function ncClick(k, t) {
  if (!/^nc(fo|vo|vr)$/.test(k)) return false;
  const G = g(),
    s = +t.dataset.s;
  if (G.act || G.step !== 'fire' || fireMode() !== 'pick') return false;
  if (k === 'ncfo') {
    if (G.turn !== s || !ncForeHtml(s)) return false;
    push();
    ncSpend(s, 'ncfo', 'Foreboding');
    passTurn(s);
    return true;
  }
  if (k === 'ncvo') {
    push();
    G.ncV = t.dataset.id ? { s, id: t.dataset.id, tp: G.tp } : null;
    return true;
  }
  const o = G.ncV && opAt(1 - s, G.ncV.id),
    x = ployBy(s, 'Vox Scream');
  if (!o || G.used[s][x.id]) return false;
  push();
  const r = t.dataset.v === 'r' ? d6() : +t.dataset.v,
    c = r > aplOf(1 - s, o) ? ncVoxCost(s) : 0;
  G.ncV = null;
  G.used[s][x.id] = 1;
  G.paid = G.paid || [{}, {}];
  G.paid[s][x.id] = { c };
  if (c) {
    G.cp[s] -= c;
    (G.ncVn = G.ncVn || [0, 0])[s]++;
    o.ncvx = 1;
  }
  log(`${pname(s)}: Vox Scream on ${o.name}, D6 = ${r}, ${c ? 'it cannot be activated in this activation' : 'no effect, CP refunded'}`);
  return true;
}

/* teams/legionary: Legionaries: datacards, ploys, equipment; Marks of Chaos (selected in the setup), Siphon Life, Unleash Daemon, Daemonic Aura, Devastating Onslaught, Grisly Mark, Chaos Talismans */
const LGMK = ['Khorne', 'Nurgle', 'Slaanesh', 'Tzeentch', 'Undivided'],
  LGBG = ['Boltgun', 'R', 4, 3, 3, 4, ''],
  LGCS = ['Chainsword', 'M', 5, 3, 4, 5, ''],
  LGTP = ['Tainted bolt pistol', 'R', 4, 3, 3, 5, 'Range 8", Rending'];
/* the rule of each mark, in the order of LGMK */
const LGMT = ['Wrathful Onslaught: melee weapons have Severe.', 'Disgusting Vigour: Normal Dmg of 3 or more inflicts 1 less on a 5+.', 'Unnatural Agility: +1" Move.', 'Empyreal Guidance: ranged weapons have Severe.', 'Vicious Reavers: Ceaseless against enemy operatives within 6".'];
OPTX.legionary = Object.fromEntries(LGMK.map((m, i) => [m, ['Mark of Chaos', LGMT[i]]]));
addTeam('legionary', {
  ctl: [
    { n: 'Icon Bearer', op: ['lgic'], me: 1 },
    { n: 'Grisly Mark', foe: -1, d: 3, at: s => ctlMk(s, /^lggri$/) },
  ],
  data: {
    arch: ['Security', 'Seek & Destroy'],
    about: 'Chaos Space Marines, versatile and dangerous. A Mark of Chaos for each operative decides whether it is faster, tougher or deadlier.',
    size: 6,
    sel: '1 Aspiring Champion or Chosen, and 5 other operatives. Only Warriors can be taken more than once. Select a Mark of Chaos for each operative.',
    legal: roster => (l => (l.length ? [['No Mark of Chaos selected yet: ' + l.map(r => r.name).join(', '), 1]] : []))(roster.filter(r => !opX(r, 'mk'))),
    ops: [
      {
        k: 'lgas',
        n: 'Aspiring Champion',
        apl: 3,
        mv: 6,
        sv: 3,
        w: 15,
        base: 32,
        lead: 1,
        lo: [
          [
            ['Plasma pistol', 'Tainted bolt pistol'],
            ['Power fist', 'Power maul', 'Power weapon', 'Tainted chainsword'],
          ],
        ],
        wp: [PP, PS, LGTP, ['Power fist', 'M', 5, 4, 5, 7, 'Brutal'], ['Power maul', 'M', 5, 3, 4, 6, 'Shock'], ['Power weapon', 'M', 5, 3, 4, 6, 'Lethal 5+'], ['Tainted chainsword', 'M', 5, 3, 4, 5, 'Rending']],
        ab: [['In the Eyes of the Gods', 'Once during each of its activations, if it incapacitates an enemy operative: +1 APL until the end of that activation.']],
      },
      {
        k: 'lgch',
        n: 'Chosen',
        apl: 3,
        mv: 6,
        sv: 3,
        w: 15,
        base: 32,
        lead: 1,
        lo: [[['Plasma pistol', 'Tainted bolt pistol'], ['Daemon blade']]],
        wp: [PP, PS, LGTP, ['Daemon blade', 'M', 5, 3, 4, 7, 'Lethal 5+']],
        ab: [
          ['Daemonic Aura', 'When an enemy operative performs the Fall Back action within its control range, you can roll a D6: on a 3+ that operative cannot perform this action in this activation or counteraction (its AP are refunded).'],
          ['Soul Gorge', 'After it fights or retaliates, if it is not incapacitated but has incapacitated an enemy operative in that sequence, it regains up to D3+1 lost wounds.'],
        ],
      },
      {
        k: 'lgan',
        n: 'Anointed',
        apl: 3,
        mv: 6,
        sv: 3,
        w: 14,
        base: 32,
        wp: [BP, ['Daemonic claw', 'M', 5, 3, 4, 5, 'Rending']],
        ab: [
          [
            'Unleash Daemon',
            'Once per battle, when it is activated. Until the end of the battle: it cannot perform Pick Up Marker or mission actions (a marker it carries is placed at once for 0AP); Normal and Critical Dmg of 4 or more inflicts 1 less damage on it (not cumulative with Disgusting Vigour); its daemonic claw has Ceaseless and Lethal 5+.',
          ],
        ],
      },
      {
        k: 'lgba',
        n: 'Balefire Acolyte',
        apl: 3,
        mv: 6,
        sv: 3,
        w: 14,
        base: 32,
        wp: [BP, ['Fireblast', 'R', 4, 3, 3, 4, 'PSYCHIC, Blast 2", 1" Devastating 1, Saturate'], ['Life siphon', 'R', 5, 3, 3, 3, 'PSYCHIC, Saturate, Siphon Life'], ['Fell dagger', 'M', 5, 3, 3, 4, 'PSYCHIC, Rending, Siphon Life']],
        ab: [['Siphon Life', 'Weapon rule, once per Turning Point: when you use this weapon, select one of your operatives visible to and within 6" of it. For each attack dice that inflicts damage that operative regains 1 lost wound, for a critical success D3 instead.']],
      },
      {
        k: 'lgbu',
        n: 'Butcher',
        apl: 3,
        mv: 6,
        sv: 3,
        w: 14,
        base: 32,
        wp: [BP, ['Double-handed chainaxe', 'M', 5, 4, 5, 7, 'Brutal']],
        ab: [['Devastating Onslaught', 'When it fights or retaliates, enemy operatives cannot assist. At the end of each activation or counteraction of an enemy operative, select one enemy operative within 2" of it: it can perform a free Charge action of no more than 2" (its order can change to Engage for it) and has to end it within control range of that operative.']],
      },
      {
        k: 'lggu',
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
        k: 'lghg',
        n: 'Heavy Gunner',
        apl: 3,
        mv: 6,
        sv: 3,
        w: 14,
        base: 32,
        lo: [[['Heavy bolter', 'Missile launcher', 'Reaper chaincannon']]],
        wp: [
          BP,
          ['Heavy bolter (focused)', 'R', 5, 3, 4, 5, 'Heavy (Reposition only), Piercing Crits 1'],
          ['Heavy bolter (sweeping)', 'R', 4, 3, 4, 5, 'Heavy (Reposition only), Piercing Crits 1, Torrent 1"'],
          ['Missile launcher (frag)', 'R', 4, 3, 3, 5, 'Blast 2", Heavy (Reposition only)'],
          ['Missile launcher (krak)', 'R', 4, 3, 5, 7, 'Heavy (Reposition only), Piercing 1'],
          ['Reaper chaincannon (focused)', 'R', 5, 3, 3, 4, 'Ceaseless, Heavy (Reposition only), Punishing'],
          ['Reaper chaincannon (sweeping)', 'R', 4, 3, 3, 4, 'Ceaseless, Heavy (Reposition only), Punishing, Torrent 2"'],
          FI,
        ],
        ab: [],
      },
      {
        k: 'lgic',
        n: 'Icon Bearer',
        apl: 3,
        mv: 6,
        sv: 3,
        w: 14,
        base: 32,
        lo: [
          [['Boltgun'], ['Fists']],
          [['Bolt pistol'], ['Chainsword']],
        ],
        wp: [BP, LGBG, LGCS, FI],
        ab: [
          ['Icon Bearer', 'When determining control of a marker, its APL stat counts as 1 higher. This is not a change to the APL stat.'],
          ['Favoured of the Dark Gods', 'In each Ready step, if it controls an objective marker that is not tainted: that marker is tainted for the rest of the battle, and you gain 1CP. A marker that another operative (also an enemy one) has tainted cannot be tainted again.'],
        ],
      },
      {
        k: 'lgsh',
        n: 'Shrivetalon',
        apl: 3,
        mv: 6,
        sv: 3,
        w: 14,
        base: 32,
        wp: [BP, ['Flensing blades', 'M', 5, 3, 3, 5, 'Lethal 5+']],
        ab: [
          ['Vicious Reflexes', 'When it retaliates, you resolve the first attack dice instead of the attacker.'],
          ['Horrifying Dismemberment', 'When it incapacitates an enemy operative while fighting or retaliating: one other enemy operative visible to and within 3" of it or of the incapacitated one has −1 APL until the end of its next activation.'],
          ['Grisly Mark (2AP)', 'Once per battle: place your Grisly marker within its control range. Within 3" of the marker, Pick Up Marker and mission actions cost enemy operatives 1 additional AP. When determining control of a marker, the total APL of enemy operatives that contest it counts as 1 lower if one of them is within 3" of the Grisly marker. Not within enemy control range.'],
        ],
      },
      {
        k: 'lgwa',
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
        wp: [BP, LGBG, LGCS, FI],
        ab: [['Infernal Pact', 'Once per battle, when one of your Warriors is activated: change its Mark of Chaos.']],
      },
    ],
    fac: [
      [
        'Marks of Chaos',
        'Select one mark for each operative (Khorne not for the Balefire Acolyte). Khorne, Wrathful Onslaught: melee weapons have Severe. Nurgle, Disgusting Vigour: Normal Dmg of 3 or more inflicts 1 less on a D6 of 5+. Slaanesh, Unnatural Agility: +1" Move. Tzeentch, Empyreal Guidance: ranged weapons have Severe. Undivided, Vicious Reavers: weapons have Ceaseless against enemy operatives within 6". Ploys have additional benefits for some marks.',
      ],
      ['Astartes', 'During its activation each operative can perform two Shoot actions or two Fight actions. One of two Shoot actions has to be with a bolt pistol, boltgun or tainted bolt pistol. Each operative can counteract regardless of its order.'],
    ],
    ast: { one: '^(tainted )?bolt pistol|^boltgun', t: 'a bolt pistol, boltgun or tainted bolt pistol', tw: (s, o) => !lgMut(s, o) },
    ploys: [
      ['Blood for the Blood God', 'S', 'Fighting: first strike +1 damage (max. 7). Khorne: +1 to both Dmg stats of melee weapons (max. 7).'],
      ['Implacable', 'S', 'Being shot at: Piercing 1 becomes Piercing Crits 1. Nurgle: changes from being injured are ignored.'],
      ['Quicksilver Speed', 'S', 'Fighting after a move in this Turning Point: enemy Hit worsened by 1. Slaanesh: also when shot at from more than 6".'],
      ['Fickle Fates', 'S', 'Shooting a ready enemy operative: Balanced. Tzeentch: ready and shot at, a critical save turns one fail into a normal success.'],
      ['Unending Bloodshed', 'F', 'Khorne: strike with one unresolved success before it is removed.'],
      ['Mutability and Change', 'F', 'Tzeentch: +1 APL in this activation, but no action twice.'],
      ['Malignant Aura', 'F', 'Nurgle: Piercing 1 against targets within 3".'],
      ['Sickening Captivation', 'F', 'Slaanesh: one enemy operative within 4" has −1 APL until the end of its next activation.'],
    ],
    eq: [
      ['Warded Armour', 'STRATEGIC GAMBIT: one of your operatives has a Save stat of 2+ until the next Ready step.'],
      ['Tainted Rounds', 'Once per Turning Point, when one of your operatives shoots with a bolt pistol or boltgun: that weapon has Rending until the end of the action.', { tp: 1 }],
      ['Chaos Talismans', 'STRATEGIC GAMBIT: select one Mark of Chaos. Once during each of their activations, when operatives with that mark shoot or fight and you roll two or more fails: you can inflict D3 damage on the operative to discard one of them and retain another as a normal success.'],
      ['Malefic Blades', 'All your operatives have a malefic blade: Atk 5, Hit 3+, Dmg 3/4.'],
    ],
    xw: { 'f:Malefic Blades': ['Malefic blade', 'M', 5, 3, 3, 4, '', {}] },
  },
  tokens: LGMK.map((m, i) => ({
    k: 'lgm' + i,
    n: 'Mark of Chaos ' + m,
    t: LGMT[i],
    sym: m.slice(0, 2),
    col: ['#ff7d72', '#a9d06a', '#e79bff', '#7fb8ff', '#ffd34d'][i],
    on: 'own',
    c: 'R',
    get: (s, o) => (lgM(o) === m ? 1 : 0),
  })).concat([
    { k: 'lgud', n: 'Unleash Daemon', t: 'Until the end of the battle: no Pick Up Marker or mission actions, damage of 4 or more is 1 lower, daemonic claw with Ceaseless and Lethal 5+.', sym: 'flame', col: '#ff9a4d', on: 'own', op: ['lgan'], c: 'A', ab: 1 },
    { k: 'lgwa', n: 'Warded Armour', t: 'Save 2+ until the next Ready step.', sym: 'shield', col: '#9fd0ff', on: 'own', tp: 1, c: 'E' },
    { k: 'lgsip', n: 'Siphon Life', t: 'Used in this Turning Point.', sym: 'drop', col: '#ff7d72', on: 'own', op: ['lgba'], used: 1, tp: 1, c: 'W', ab: 1 },
    { k: 'lgpac', n: 'Infernal Pact', t: 'Used up for this battle.', sym: 'IP', col: '#ffb36b', on: 'own', used: 1, c: 'A', get: (s, o) => (o.tpl === 'lgwa' && opTpl(s, 'lgwa') === o && onceTP(s, 'lgpac') ? 1 : 0) },
    { k: 'lgtal', n: 'Chaos Talismans', t: 'Its mark was selected: once in each of its activations two or more fails can be changed for D3 damage.', sym: 'CT', col: '#ffb13d', on: 'own', c: 'E', get: (s, o) => (lgTal(s) && lgTal(s) === lgM(o) ? 1 : 0) },
    eqTok('lgtr', 'Tainted Rounds', 'TR', '#a9d06a'),
  ]),
  markers: [
    { k: 'lggri', n: 'Grisly Marker', sh: 'Grisly', t: 'Within 3" of it, Pick Up Marker and mission actions cost enemy operatives 1 additional AP, and their total APL counts as 1 lower for the control of a marker.', sym: 'skull', col: '#ff7d72', r: 3, ask: 1, h: 'within control range of the Shrivetalon', on: s => !!((g() || {}).lgG || [])[s], info: 'kw|grisly' },
  ],
  PLOYX: {
    'Blood for the Blood God': {
      k: 'The first strike when fighting inflicts 1 more. Khorne: +1 to both Dmg stats of melee weapons.',
      e: ['Until the end of the TP:', 'Without Khorne: when the operative is fighting, its first strike in that sequence inflicts 1 additional damage (to a maximum of 7).', 'Khorne: both Dmg stats of its melee weapons are 1 higher (to a maximum of 7).'],
      m: 'f',
      r: 'ad',
      dn: 'First strike +1 damage, Khorne: both Dmg stats +1.',
    },
    Implacable: {
      k: 'Piercing 1 against your operatives becomes Piercing Crits 1. Nurgle: being injured changes nothing.',
      e: ['Until the end of the TP, when one of your operatives is shot at, weapons with Piercing 1 have Piercing Crits 1 instead.', 'Nurgle: ignore all changes to the stats of the operative from being injured, including those of its weapons.'],
      m: 'sf',
      r: 'ad',
      dn: 'Piercing 1 becomes Piercing Crits 1. Nurgle: no Hit penalty from being injured.',
    },
    'Quicksilver Speed': {
      k: 'After a move in this Turning Point: enemy operatives hit worse.',
      e: ['Until the end of the TP, for operatives that have performed an action in this TP in which they moved:', 'When it is fighting (not retaliating), the Hit stat of the melee weapons of the enemy operative is worsened by 1.', 'Slaanesh: when it is shot at from more than 6", the Hit stat of the weapons of the enemy operative is worsened by 1.', 'Not cumulative with being injured.'],
      m: 'sf',
      r: 'ad',
      dn: 'Enemy Hit worsened by 1, not cumulative with being injured.',
    },
    'Fickle Fates': {
      k: 'Balanced against ready targets. Tzeentch: better saves while ready.',
      e: ['Until the end of the TP, when one of your operatives shoots a ready enemy operative, its ranged weapons have Balanced.', 'Tzeentch: when the operative is ready and shot at and you retain any critical successes, you can retain one of your fails as a normal success.'],
      m: 's',
      r: 'ad',
      dn: 'Balanced against ready targets. Tzeentch, ready: with a critical save, one fail becomes a normal success.',
    },
    'Unending Bloodshed': {
      k: 'Before it is removed, it strikes with one of its unresolved successes.',
      w: 'When one of your Khorne operatives is incapacitated while fighting or retaliating.',
      e: ['You can strike the enemy operative with one of your unresolved successes before your operative is removed from the killzone.'],
      m: 'f',
      r: 'ad',
      dn: 'It strikes with one unresolved success before it is removed.',
    },
    'Mutability and Change': {
      k: '+1 APL until the end of the activation, but it cannot perform an action twice.',
      w: 'When one of your Tzeentch operatives is activated.',
      e: ['Until the end of that activation its APL stat is 1 higher, but it cannot perform the same action more than once.', 'The mark of a Warrior cannot be changed with Infernal Pact in this TP.'],
    },
    'Malignant Aura': {
      k: 'Piercing 1 against enemy operatives within 3".',
      w: 'When one of your Nurgle operatives performs the Shoot action and you select a valid target.',
      e: ['Until the end of that action, when it shoots an enemy operative within 3" of it (also secondary targets), its ranged weapons have Piercing 1.'],
      m: 's',
      r: 'a',
      dn: 'Piercing 1 against targets within 3".',
    },
    'Sickening Captivation': {
      k: 'One enemy operative visible to and within 4" of it has −1 APL.',
      w: 'During the activation of one of your Slaanesh operatives, before or after an action.',
      e: ['Select one enemy operative visible to and within 4" of that operative: −1 APL until the end of its next activation.'],
    },
  },
  MOM: {
    'Unending Bloodshed': { at: 'strike', m: 'f', if: () => lgLast() },
    'Mutability and Change': { at: 'start', if: (a, o) => (a.ca ? NOCA : lgM(o) !== 'Tzeentch' ? 'Only for a Tzeentch operative' : '') },
    'Malignant Aura': { at: 'aim', by: 'a', m: 's', if: () => (lgM(dOp(0)) !== 'Nurgle' ? 'Only for a Nurgle operative' : '') },
    'Sickening Captivation': { at: 'act', if: (a, o) => (a.ca ? NOCA : lgM(o) !== 'Slaanesh' ? 'Only for a Slaanesh operative' : '') },
  },
  FEX: {
    'Warded Armour': ['STRATEGIC GAMBIT.', 'Select one of your operatives: until the Ready step of the next Strategy phase its Save stat is 2+.'],
    'Tainted Rounds': ['Once per TP, when one of your operatives performs the Shoot action and you select a bolt pistol or boltgun.', 'Until the end of that action that weapon has Rending.'],
    'Chaos Talismans': [
      'STRATEGIC GAMBIT.',
      'Select one Mark of Chaos. Once during each of its activations, when an operative with that mark is shooting, fighting or retaliating and you roll two or more fails, you can inflict D3 damage on it to discard one of them and retain another as a normal success.',
      'If the damage incapacitates it during the Shoot action, the action does not end.',
    ],
    'Malefic Blades': ['All your operatives have this melee weapon:', '<b>Malefic blade</b>: Atk 5, Hit 3+, Dmg 3/4.'],
  },
  UACT: { lgsh: [['lggri', 'Grisly Mark']] },
  UTX: { lggri: 'Place your Grisly marker within its control range. Within 3" of it, Pick Up Marker and mission actions cost enemy operatives 1 additional AP. Once per battle. Not within control range of an enemy operative.' },
  UAX: {
    lggri: {
      why: a => (((g().lgG || [])[a.s] && 'once per battle') || ''),
      do: a => {
        (g().lgG = g().lgG || [0, 0])[a.s] = 1;
        return 'Grisly marker placed';
      },
    },
  },
  HARM: {
    lggor: { n: 'Soul Gorge', i: 'ta|legionary|lgch|1', t: 'It has incapacitated an enemy operative and regains up to D3+1 lost wounds.', who: 'all', d: 3, no: 'Not used', lab: (p, o) => `${o.name} regains D3+1 lost wounds`, hit: (p, s, o, r) => `regains ${heal(o, r + 1)} wounds` },
    lgsip: { n: 'Siphon Life', i: 'kw|siphon', t: 'D3 for each critical success, 1 for each normal success.', who: 'all', d: 3, dn: p => p.c3, lab: (p, o) => `${o.name} regains ${p.c3 > 1 ? p.c3 : ''}D3${p.n1 ? ' + ' + p.n1 : ''} lost wounds`, no: 'Cancel', hit: (p, s, o, r) => `regains ${heal(o, r + p.n1)} wounds` },
    lghd: {
      n: 'Horrifying Dismemberment',
      i: 'ta|legionary|lgsh|1',
      t: 'One other enemy operative visible to and within 3" of the Shrivetalon or of the incapacitated operative has −1 APL until the end of its next activation.',
      who: 'foe',
      no: 'Nobody in range',
      hit: (p, s, o) => {
        apeAdd(o, 'lghd');
        return 'APL −1';
      },
    },
  },
  APE: { lghd: ['Horrifying Dismemberment', 'A'], lgcap: ['Sickening Captivation', 'F'] },
  OPSQ: {
    'Sickening Captivation': {
      t: 'One enemy operative visible to and within 4" of the active operative: −1 APL until the end of its next activation.',
      max: 1,
      who: 'foe',
      do: (s, o) => (apeAdd(o, 'lgcap'), 'APL −1'),
    },
  },
  FREEFX: {
    'Marks of Chaos': {
      Khorne: [['f', 'ad', { wr: { sev: 1 } }]],
      Nurgle: [['s', 'd', { drn: ['Disgusting Vigour', 3, 5, 'n'] }], ['f', 'ad', { drn: ['Disgusting Vigour', 3, 5, 'n'] }]],
      Tzeentch: [['s', 'a', { wr: { sev: 1 } }]],
      Undivided: [['s', 'a', { wr: { cea: 1 } }], ['f', 'ad', { wr: { cea: 1 } }]],
    },
    'Blood for the Blood God': { 'first strike': [['f', 'a', { fs: 1 }]], Khorne: [['f', 'ad', { dmg: [1, 1] }]] },
    Implacable: { 'as normal': [['s', 'd', { shl: 1 }]], Nurgle: [['s', 'd', { shl: 1 }], ['s', 'a', { noinj: 1 }], ['f', 'ad', { noinj: 1 }]] },
    'Quicksilver Speed': { fighting: [['f', 'a', { fhit: 1 }]], Slaanesh: [['s', 'd', { fhit: 1 }]] },
    'Fickle Fates': { 'ready target': [['s', 'a', { wr: { bal: 1 } }]], Tzeentch: [['s', 'd', { f2n: 1 }]] },
    'legionary:Chaos Talismans': [['s', 'a', { seal: 1 }], ['f', 'a', { seal: 1 }]],
  },
  rules: [
    { n: 'Wrathful Onslaught', m: 'f', r: 'ad', if: c => lgM(c.o) === 'Khorne', fx: { wr: { sev: 1 } } },
    { n: 'Disgusting Vigour', m: 'sf', r: 'ad', if: c => lgM(c.o) === 'Nurgle' && !(c.shoot && !c.side) && !((c.o.tok || {}).lgud && +c.xw.nd > 3), fx: { drn: ['Disgusting Vigour', 3, 5, 'n'] } },
    { n: 'Empyreal Guidance', m: 's', r: 'a', if: c => lgM(c.o) === 'Tzeentch', fx: { wr: { sev: 1 } } },
    { n: 'Vicious Reavers', m: 'f', r: 'ad', if: c => lgM(c.o) === 'Undivided', fx: { wr: { cea: 1 } } },
    { n: 'Vicious Reavers', m: 's', r: 'a', if: c => lgM(c.o) === 'Undivided', ask: 'the enemy operative is within 6"', fx: { wr: { cea: 1 } } },
    { n: 'Unleash Daemon', x: 'daemonic claw', m: 'f', r: 'ad', op: ['lgan'], wp: '^daemonic claw', if: c => !!(c.o.tok || {}).lgud, fx: { wr: { cea: 1, leth: 5 } } },
    { n: 'Unleash Daemon', x: 'less damage', m: 'sf', r: 'ad', op: ['lgan'], if: c => !!(c.o.tok || {}).lgud && !(c.shoot && !c.side), fx: { less: [4, 1, 1] } },
    { n: 'Devastating Onslaught', m: 'f', r: 'ad', op: ['lgbu'], fx: { noass: 1 } },
    { n: 'Vicious Reflexes', m: 'f', r: 'd', op: ['lgsh'], fx: { first: 1 } },
    { n: 'Blood for the Blood God', m: 'f', r: 'a', ploy: 1, if: c => lgM(c.o) !== 'Khorne', fx: { fs: 1 } },
    { n: 'Blood for the Blood God', m: 'f', r: 'ad', ploy: 1, if: c => lgM(c.o) === 'Khorne', fx: c => ({ dmg: [+c.w.nd < 7 ? 1 : 0, +c.w.cd < 7 ? 1 : 0] }) },
    { n: 'Implacable', m: 's', r: 'd', ploy: 1, fx: { shl: 1 } },
    { n: 'Quicksilver Speed', m: 'f', r: 'a', ploy: 1, if: c => lgMoved(c.o) && !c.d.cond.injD, fx: { fhit: 1 } },
    { n: 'Quicksilver Speed', m: 's', r: 'd', ploy: 1, if: c => lgMoved(c.o) && lgM(c.o) === 'Slaanesh' && !c.d.cond.injA, ask: 'the enemy operative is more than 6" away', fx: { fhit: 1 } },
    { n: 'Fickle Fates', m: 's', r: 'a', ploy: 1, if: c => !!c.x && c.x.st === 'R', fx: { wr: { bal: 1 } } },
    { n: 'Fickle Fates', m: 's', r: 'd', ploy: 1, if: c => !!c.o && c.o.st === 'R' && lgM(c.o) === 'Tzeentch', fx: { f2n: 1 } },
    { n: 'Warded Armour', m: 's', r: 'd', if: c => !!((c.o || {}).tok || {}).lgwa, fx: { sv: 1 } },
    { n: 'Unending Bloodshed', m: 'f', r: 'ad', fp: 'atk', fx: { fan: 1 } },
    { n: 'Malignant Aura', m: 's', r: 'a', fp: 'atk', ask: 'the target is within 3"', fx: { wr: { prc: 1 } } },
    {
      n: 'Tainted Rounds',
      m: 's',
      r: 'a',
      eq: 1,
      wp: '^(bolt pistol|boltgun)$',
      if: c => !!(c.a && c.a.atk && c.a.atk.lgtr) || onceLeft(c.s, 'Tainted Rounds'),
      ask: 'this weapon has Rending until the end of the action, once per Turning Point',
      fx: { wr: { ren: 1 } },
      on: (c, v, t) => {
        onceSet(c.s, 'Tainted Rounds', 1);
        t.lgtr = 1;
      },
    },
  ],
  gambits: [
    {
      k: 'lgwar',
      n: 'Warded Armour',
      if: s => eqHas(s, 'Warded Armour'),
      t: 'Select one of your operatives: Save 2+ until the next Ready step.',
      pick: s => opPick(ownOps(s)),
      do: (s, v) => {
        const o = opAt(s, v);
        o.tok = Object.assign({}, o.tok, { lgwa: 1 });
        return `${o.name}: Save 2+`;
      },
    },
    {
      k: 'lgtal',
      n: 'Chaos Talismans',
      if: s => eqHas(s, 'Chaos Talismans'),
      t: 'Select one Mark of Chaos:',
      pick: s => LGMK.filter(m => ownOps(s).some(o => lgM(o) === m)).map(m => [m, m, '', optKey('legionary', m)]),
      do: (s, v) => {
        (g().lgT = g().lgT || ['', ''])[s] = v;
        return `Chaos Talismans: ${v}`;
      },
      did: s => `Mark of Chaos: ${lgTal(s)}.`,
    },
  ],
  btns: [
    {
      k: 'lgud',
      n: 'Unleash Daemon',
      op: ['lgan'],
      lab: 'Unleash Daemon, once per battle, until the end of the battle',
      if: (a, o) => !a.ca && !a.int && !a.acts.length && !(o.tok || {}).lgud,
      do: (a, o) => {
        o.tok = Object.assign({}, o.tok, { lgud: 1 });
        if (!o.tok.carry) return 'until the end of the battle';
        delete o.tok.carry;
        freeAct(a, 'place', 'Place Marker (Unleash Daemon)');
        return 'the marker it carries is placed at once';
      },
    },
    {
      k: 'lgpac',
      n: 'Infernal Pact',
      op: ['lgwa'],
      per: 'battle',
      t: 'Once per battle: change the Mark of Chaos of this operative.',
      if: (a, o) => !a.ca && !a.int && !a.acts.length && !(a.lgMut || o.lgNP === g().tp),
      pick: (a, o) => LGMK.filter(m => m !== lgM(o)).map(m => [m, m, '', optKey('legionary', m)]),
      do: (a, o, v) => {
        o.x = Object.assign({}, o.x, { mk: v });
        return v;
      },
    },
    {
      k: 'lgaur',
      n: 'Daemonic Aura',
      foe: 1,
      per: 'act',
      die: 6,
      lab: (a, o) => `${o.name} performs Fall Back within control range of the Chosen: roll D6`,
      if: (a, o, s) => !!opTpl(s, 'lgch') && a.cr !== 0 && !didAct(a, 'fb') && !a.int,
      do: (a, o, v, s, r) => {
        if (r > 2) a.lgFb = 1;
        return r > 2 ? `D6 = ${r}, it cannot perform Fall Back in this activation, no AP spent` : `D6 = ${r}, no effect`;
      },
    },
  ],
  hints: [{ n: 'Icon Bearer', op: ['lgic'], t: 'its APL counts as 1 higher for the control of markers.' }],
  hooks: {
    cost: (a, k) => (k === 'lggri' ? [2] : null),
    mvUp: (s, o) => (isTeamOp(o) && lgM(o) === 'Slaanesh' ? 1 : 0),
    injIgn: (s, o) => (isLg(s) && isTeamOp(o) && lgM(o) === 'Nurgle' && ployOn(s, 'Implacable') ? 'Implacable' : ''),
    apl: (a, o) => {
      const L = [];
      if (!a || a.id != o.id || a.ca || !isTeamOp(o)) return L;
      if (a.lgMut) L.push(['F', 'Mutability and Change', 1, 'until the end of this activation']);
      if (o.tpl === 'lgas' && downNow(a).length) L.push(['A', 'In the Eyes of the Gods', 1, 'until the end of this activation']);
      return L;
    },
    actWhy: (a, o, k) => (k === 'fb' && a.lgFb ? 'Daemonic Aura' : (o.tok || {}).lgud && LMRE.test(k) ? 'Unleash Daemon' : ''),
    start: (a, o) => (a.lgMv = o.lgMv || 0),
    did: (a, o, k) => isLg(a.s) && LGMOV.test(k) && (o.lgMv = g().tp),
    undid: (a, o) => isLg(a.s) && !a.acts.some(x => LGMOV.test(x[0])) && (o.lgMv = a.lgMv),
    foe: (a, o) => {
      const s = foeSides(a.s, a.ctrl).find(f => f < 2 && isLg(f) && !gbNpo(f) && (g().lgG || [])[f]);
      return s == null || a.int ? '' : `<div class="row nwr" style="margin:8px 0"><button data-a="f:lggr" class="${a.lgGr ? 'on' : ''}" aria-pressed="${!!a.lgGr}">${a.lgGr ? '✓ ' : ''}Within 3" of the Grisly marker: Pick Up Marker and mission actions cost 1 AP more</button>${nib('Grisly Mark', s)}</div>`;
    },
    less: (a, o, k, c) => (a.lgGr && LMRE.test(k) ? [c + 1] : null),
    click: k => {
      const a = g().act;
      if (k !== 'lggr' || !a) return false;
      push();
      a.lgGr = !a.lgGr;
      return true;
    },
    rd: s => lgTaint(s),
    ploy: (s, n, back, a, o) => {
      if (n !== 'Mutability and Change' || !a || !o || !isLg(s)) return;
      a.lgMut = back ? 0 : 1;
      if (back) delete o.lgNP;
      else o.lgNP = g().tp;
    },
    sealX: (s, side) => {
      const a = g() && g().act;
      return !side && isLg(s) && eqHas(s, 'Chaos Talismans') && lgTalOp(a, s) && (!a.lgTu || (D().res || {}).tal) ? 'Chaos Talismans' : '';
    },
    /* the D3 stays the same when it is taken back and used again;   in a fight the damage counts at once, after a shot when the action is over */
    sealDo: (s, on) => {
      const a = g().act,
        R = D().res;
      if (!a || !isLg(s) || !(R.tal || lgTalOp(a, s))) return false;
      a.lgTu = on ? a.lgTu || d3() : 0;
      R.tal = a.lgTu;
      a.lgTd = D().mode === 'shoot' ? R.tal : 0;
      log(on ? `${actOp().name}: Chaos Talismans, ${R.tal} damage` : 'Chaos Talismans taken back');
      return true;
    },
    shot: (att, o, as, ds, A, X, t) => {
      if (t && lgSiph(D().aw)) t.lgsi = [as, att && att.id, X.hitN, X.hitC];
    },
    fought: (F, A0, D0) => {
      const t = atkNow();
      [
        [0, A0, D().aw, D().as],
        [1, D0, D().dw, D().ds],
      ].forEach(([i, o, w, s]) => {
        if (!t || !o || !isLg(s) || !isTeamOp(o) || !lgSiph(w)) return;
        const n = k => F.log.filter(x => x.s === i && x.k === k && x.d > 0).length;
        t.lgsi = [s, o.id, n('n'), n('c')];
      });
    },
    fired: (a, d, t) => lgFired(a, d, t),
    ending: a => {
      if (a.int || a.lgOn) return false;
      const s = foeSides(a.s, a.ctrl).find(f => f < 2 && isLg(f) && !gbNpo(f)),
        o = s != null && opTpl(s, 'lgbu');
      if (!o) return false;
      a.lgOn = 1;
      abPend('tm', s, 'Devastating Onslaught', '', { tq: 'lgon', op: o.id });
      return true;
    },
    pend: (p, i) => (p.tq === 'lgon' ? lgOnHtml(p, i) : p.tq === 'lgsi' ? lgSiHtml(p, i) : ''),
    pendDo: (p, t) => {
      if (p.tq === 'lgon') {
        const o = opAt(p.s, p.op);
        o.order = 'E';
        o.lgMv = g().tp;
        posMove(o);
        log(`${o.name}: Devastating Onslaught, free Charge action`);
        return true;
      }
      if (p.tq !== 'lgsi') return false;
      const o = opAt(p.s, t.dataset.v),
        u = opAt(p.s, p.op);
      if (u) tokUse(u, 'lgsip');
      if (p.c3) harmAsk('lgsip', p.s, u, { c: [p.s, o.id], fix: 1, n1: p.n1, c3: p.c3 });
      else log(`Siphon Life: ${o.name} regains ${heal(o, p.n1)} wounds`);
      return true;
    },
    sel: i => (!isT(i, 'legionary') ? '' : xSel(i, 'mk', 'Marks of Chaos', r => LGMK.filter(m => m !== 'Khorne' || r.tpl !== 'lgba'), null, 'tf|legionary|0', m => ib(optKey('legionary', m), m + ' explain'))),
  },
});
/* ================= CODE ================= */
/* o.x.mk = Mark of Chaos;   o.lgMv = Turning Point of its last move;   o.lgNP = Turning Point in which Infernal Pact is not possible;   G.lgG[s] = 1: the Grisly marker is placed;
   G.lgT[s] = mark selected for the Chaos Talismans;   G.lgO = tainted objective markers;   a.lgMut = Mutability and Change, a.lgTu = damage of the Chaos Talismans used in it, a.lgTd = still to come after a shot;   a.lgGr = within 3" of the Grisly marker;
   t.lgsi = [player, operative, normal, critical dice that inflicted damage] of a weapon with Siphon Life */
const isLg = s => isT(s, 'legionary');
const LGMOV = /^(rep|dash|fb|chg|free)$/;
const lgM = o => (o && isTeamOp(o) ? opX(o, 'mk') : '');
const lgMut = (s, o) => !!(g().act && g().act.lgMut && g().act.s === s && g().act.id == o.id);
const lgMoved = o => !!o && o.lgMv === g().tp;
const lgTal = s => ((g() || {}).lgT || [])[s] || '';
/* the active operative of this player has the mark of the talismans */
const lgTalOp = (a, s) => !!a && a.s === s && !a.ca && !a.int && !!lgTal(s) && lgTal(s) === lgM(actOp());
const lgSiph = w => (w.x || []).includes('Siphon Life');
/* Unending Bloodshed: this strike would incapacitate a Khorne operative that still has successes */
function lgLast() {
  const F = (D().res || {}).f,
    v = F ? 1 - F.turn : 0,
    x = F && F.tok[F.turn][F.pick];
  if (!x || lgM(dOp(v)) !== 'Khorne') return 'Only for a Khorne operative';
  const w = [+D().aW, +D().dW][v] - F.dmg[v];
  return strikeDm(F, F.turn, x).dm >= w && F.tok[v].some(y => !y.u) ? '' : 'Only when it is incapacitated and has unresolved successes';
}
function lgFired(a, d, t) {
  if (!a) return;
  const raw = (s, id) => (g().ops[s] || []).find(o => o.id == id),
    A = [a.s, raw(a.s, a.id)],
    B = [d.ds, raw(d.ds, d.dop)];
  if (a.lgTd) {
    harmDmg(a.s, A[1], a.lgTd, 'Chaos Talismans');
    a.lgTd = 0;
  }
  if (t.lgsi && t.lgsi[2] + t.lgsi[3]) {
    const [s, id, n1, c3] = t.lgsi,
      o = raw(s, id);
    if (o && isLg(s) && !tokUsed(o, 'lgsip') && ownOps(s).some(x => x.w < x.mw)) abPend('tm', s, 'Siphon Life', '', { tq: 'lgsi', op: id, n1, c3 });
  }
  if (t.k !== 'fgt') return;
  [
    [A, B],
    [B, A],
  ].forEach(([[s, o], [, x]]) => {
    if (s > 1 || !isLg(s) || gbNpo(s) || !o || o.inc || !isTeamOp(o) || !x || !x.inc) return;
    if (o.tpl === 'lgch' && o.w < o.mw) harmAsk('lggor', s, o, { c: [s, o.id], fix: 1 });
    if (o.tpl === 'lgsh' && foeOps(s).length) harmAsk('lghd', s, o);
  });
}
/* ---------- questions ---------- */
const lgOnHtml = (p, i) =>
  `<h3 style="color:${col(p.s)}">${esc(pname(p.s))}: Devastating Onslaught${nib('Devastating Onslaught', p.s)}</h3><p class="sm">Is an enemy operative within 2" of the Butcher, and none within its control range? Then it can perform a free Charge action of no more than 2" with an Engage order, which ends within control range of that operative.</p><div class="row"><button class="pri" data-a="f:pend" data-i="${i}">Free Charge action</button><button data-a="f:pendx" data-i="${i}">Not used</button></div>`;
const lgSiHtml = (p, i) =>
  `<h3 style="color:${col(p.s)}">${esc(pname(p.s))}: Siphon Life${ib('kw|siphon', 'Siphon Life explain')}</h3><p class="sm">Once per Turning Point: one of your operatives visible to and within 6" of the Balefire Acolyte regains ${[p.n1, p.c3 && (p.c3 > 1 ? p.c3 : '') + 'D3'].filter(Boolean).join(' + ')} lost wounds.</p><div class="acts">${ownOps(p.s)
    .filter(o => o.w < o.mw)
    .map(o => `<button data-a="f:pend" data-i="${i}" data-v="${esc(o.id)}">${esc(o.name)}<i>${o.w}/${o.mw} W</i></button>`)
    .join('')}</div><div class="row"><button data-a="f:pendx" data-i="${i}">Not used</button></div>`;
/* Favoured of the Dark Gods, in the Ready step */
function lgTaint(s) {
  const G = g(),
    k = 'lgfa' + s,
    gone = (G.lgO || []).filter(x => x[1] !== k + G.tp).map(x => x[0]),
    L = opAll().filter(i => !gone.includes(i));
  if (!isLg(s) || gbNpo(s) || !opTpl(s, 'lgic') || (!L.length && ((G.rd || {})[G.tp] || {})[k] == null)) return [];
  return [
    {
      k,
      s,
      n: 'Favoured of the Dark Gods',
      info: 'ta|legionary|lgic|1',
      h: B => `<h4 class="ask">${askBy(s)}: which objective marker does the Icon Bearer control?</h4><p class="sm">If it is not tainted yet, it is tainted for the rest of the battle, and you gain 1CP.</p><div class="acts">${L.map(i => B(i, esc(opMkName(i)))).join('')}${B('no', 'None')}</div>`,
      val: v => (v === 'no' ? 'none' : `${opMkName(+v)} tainted, 1CP gained`),
      do: v => {
        if (v === 'no') return v;
        (G.lgO = G.lgO || []).push([+v, k + G.tp]);
        G.cp[s]++;
        log(`${pname(s)}: Favoured of the Dark Gods, ${opMkName(+v)} is tainted, 1CP`);
        return v;
      },
    },
  ];
}

/* teams/death-korps: Death Korps: datacards, ploys, equipment; Guardsmen Orders, activations one after the other, Medic!, Spotter, Sapper */
const LG = ['Lasgun', 'R', 4, 4, 2, 3, ''],
  BY = ['Bayonet', 'M', 3, 4, 2, 3, ''];
addTeam('death-korps', {
  data: {
    upd: 'Apr. 2026',
    arch: ['Security', 'Seek & Destroy'],
    size: 14,
    sel: '1 Watchmaster, 4 Troopers and 9 from Bruiser, Confidant, Gunner (flamer, grenade launcher, meltagun, plasma gun: each once), Medic, Sapper, Sniper, Spotter, Trooper, Veteran, Vox-operator, Zealot. Other than Troopers, each only once. Up to four times, instead of one of the 4 Troopers, a Death Korps ploy can be selected that costs 0CP for the battle.',
    min: { dktr: 4 },
    ploy0: { tpl: 'dktr', max: 4 },
    ops: [
      {
        k: 'dkwm',
        n: 'Watchmaster',
        apl: 2,
        mv: 6,
        sv: 5,
        w: 8,
        base: 25,
        lead: 1,
        lo: [
          [['Boltgun'], ['Bayonet']],
          [
            ['Bolt pistol', 'Plasma pistol', 'Relic laspistol'],
            ['Chainsword', 'Power weapon'],
          ],
        ],
        wp: [
          BP,
          ['Boltgun', 'R', 4, 3, 3, 4, ''],
          ['Plasma pistol (standard)', 'R', 4, 4, 3, 5, 'Range 8", Piercing 1'],
          ['Plasma pistol (supercharge)', 'R', 4, 4, 4, 5, 'Range 8", Hot, Lethal 5+, Piercing 1'],
          ['Relic laspistol', 'R', 4, 3, 2, 4, 'Range 8", Lethal 5+'],
          ['Bayonet', 'M', 4, 3, 2, 3, ''],
          ['Chainsword', 'M', 4, 3, 4, 5, ''],
          ['Power weapon', 'M', 4, 3, 4, 6, 'Lethal 5+'],
        ],
        ab: [
          ['Adaptive Orders', 'If this operative does not issue a Guardsman Order as a STRATEGIC GAMBIT, the Inspirational Leadership Firefight Ploy costs 0CP during its activation.'],
          [
            'Bring it Down!',
            'STRATEGIC GAMBIT while this operative is in the killzone. Select one enemy operative: whenever a friendly Death Korps operative shoots it, fights it or retaliates against it, the weapons of your operative have Punishing.',
          ],
        ],
      },
      {
        k: 'dkbr',
        n: 'Bruiser',
        apl: 2,
        mv: 6,
        sv: 5,
        w: 7,
        base: 25,
        wp: [LG, ['Trench club', 'M', 4, 3, 3, 3, 'Shock']],
        ab: [
          [
            'Bruiser',
            'Once per Turning Point, when it fights or retaliates, ignore the damage that one normal success inflicts on it. If it is incapacitated during the Fight action, it can strike with one of its unresolved successes before it is removed.',
          ],
        ],
      },
      {
        k: 'dkco',
        n: 'Confidant',
        apl: 2,
        mv: 6,
        sv: 5,
        w: 7,
        base: 25,
        lo: [
          [['Boltgun', 'Lasgun'], ['Bayonet']],
          [['Bolt pistol', 'Relic laspistol'], ['Chainsword']],
        ],
        wp: [
          ['Bolt pistol', 'R', 4, 4, 3, 4, 'Range 8"'],
          ['Boltgun', 'R', 4, 4, 3, 4, ''],
          LG,
          ['Relic laspistol', 'R', 4, 4, 2, 4, 'Range 8", Lethal 5+'],
          BY,
          ['Chainsword', 'M', 4, 4, 4, 5, ''],
        ],
        ab: [
          ['Second in Command', 'After a friendly Watchmaster has been incapacitated, this operative can issue a Guardsman Order as a STRATEGIC GAMBIT until the end of the battle.'],
          [
            'Directive',
            'Whenever this operative is activated and Second in Command has not been used in this battle, select one other ready friendly Death Korps operative visible to and within 6" of it. That operative is activated right after this one, before your opponent; if it is a Trooper, its Group Activation is ignored.',
          ],
        ],
      },
      {
        k: 'dkgf',
        n: 'Gunner (flamer)',
        apl: 2,
        mv: 6,
        sv: 5,
        w: 7,
        base: 25,
        wp: [['Flamer', 'R', 4, 2, 3, 3, 'Range 8", Saturate, Torrent 2"'], BY],
        ab: [],
      },
      {
        k: 'dkgg',
        n: 'Gunner (grenade launcher)',
        apl: 2,
        mv: 6,
        sv: 5,
        w: 7,
        base: 25,
        wp: [['Grenade launcher (frag)', 'R', 4, 4, 2, 4, 'Blast 2"'], ['Grenade launcher (krak)', 'R', 4, 4, 4, 5, 'Piercing 1'], BY],
        ab: [],
      },
      {
        k: 'dkgm',
        n: 'Gunner (meltagun)',
        apl: 2,
        mv: 6,
        sv: 5,
        w: 7,
        base: 25,
        wp: [['Meltagun', 'R', 4, 4, 6, 3, 'Range 6", Devastating 4, Piercing 2'], BY],
        ab: [],
      },
      {
        k: 'dkgp',
        n: 'Gunner (plasma gun)',
        apl: 2,
        mv: 6,
        sv: 5,
        w: 7,
        base: 25,
        wp: [['Plasma gun (standard)', 'R', 4, 4, 4, 6, 'Piercing 1'], ['Plasma gun (supercharge)', 'R', 4, 4, 5, 6, 'Hot, Lethal 5+, Piercing 1'], BY],
        ab: [],
      },
      {
        k: 'dkmd',
        n: 'Medic',
        apl: 2,
        mv: 6,
        sv: 5,
        w: 7,
        base: 25,
        wp: [LG, BY],
        ab: [
          [
            'Medic!',
            'The first time in each Turning Point that another friendly Death Korps operative visible to and within 3" of this one would be incapacitated, and neither is within control range of an enemy operative: it stays in play with 1 wound and cannot be incapacitated for the rest of the action. Afterwards it can perform a free Dash that ends within control range of this operative. The APL stat of both is 1 lower until the end of their next activations, and if it was its own activation, that ends. Not if this operative is incapacitated or is a primary or secondary target of the shot.',
          ],
          [
            'Medikit (1AP)',
            'One friendly Death Korps operative within its control range regains up to 2D3 lost wounds, but not one that the Medic! rule was used on during this Turning Point. Not while within control range of an enemy operative.',
          ],
        ],
      },
      {
        k: 'dksa',
        n: 'Sapper',
        apl: 2,
        mv: 6,
        sv: 5,
        w: 7,
        base: 25,
        wp: [LG, ['Remote detonator', 'R', 4, 2, 5, 6, 'Heavy (Dash only), Limited 1, Piercing 1, Silent, Detonate'], BY],
        ab: [
          ['Mine Layer', 'This operative carries your Mine marker. It can perform Pick Up Marker on it, and after placing it with Place Marker it can immediately perform a free Dash action.'],
        ],
      },
      {
        k: 'dksn',
        n: 'Sniper',
        apl: 2,
        mv: 6,
        sv: 5,
        w: 7,
        base: 25,
        wp: [
          ['Long-las (concealed)', 'R', 4, 2, 3, 3, 'Devastating 3, Heavy, Silent, Concealed Position'],
          ['Long-las (mobile)', 'R', 4, 3, 3, 4, ''],
          ['Long-las (stationary)', 'R', 4, 2, 3, 3, 'Devastating 3, Heavy'],
          BY,
        ],
        ab: [],
      },
      {
        k: 'dksp',
        n: 'Spotter',
        apl: 2,
        mv: 6,
        sv: 5,
        w: 7,
        base: 25,
        wp: [LG, ['Mortar barrage', 'R', 4, 4, 3, 5, 'Blast 2", Heavy (Dash only), Silent'], BY],
        ab: [
          [
            'Spot (1AP)',
            'SUPPORT. Select one enemy operative visible to this operative. Until the end of the Turning Point, when a friendly Death Korps operative within 3" of this operative shoots it, the weapon can have Seek Light and the target cannot be obscured. Not while within control range of an enemy operative.',
          ],
        ],
      },
      {
        k: 'dktr',
        n: 'Trooper',
        apl: 2,
        mv: 6,
        sv: 5,
        w: 7,
        base: 25,
        multi: 1,
        wp: [LG, BY],
        ab: [
          [
            'Group Activation',
            'When this operative is expended, you must then activate one other ready friendly Trooper, if there is one, before your opponent activates. After that one it is your opponent\'s turn as normal: never more than two in succession.',
          ],
        ],
      },
      {
        k: 'dkve',
        n: 'Veteran',
        apl: 2,
        mv: 6,
        sv: 5,
        w: 7,
        base: 25,
        wp: [LG, ['Bionic arm', 'M', 3, 4, 4, 5, '']],
        ab: [
          ['Veteran Guardsman', 'Whenever this operative is activated, it can receive one Guardsman Order.'],
          ['Bionics', 'Normal Dmg of 3 or more inflicts 1 less damage on this operative.'],
        ],
      },
      {
        k: 'dkvo',
        n: 'Vox-operator',
        apl: 2,
        mv: 6,
        sv: 5,
        w: 7,
        base: 25,
        wp: [LG, BY],
        ab: [
          [
            'Relay Orders',
            'Once per Turning Point, when this operative receives a Guardsman Order and is not within control range of enemy operatives, it can relay it: all friendly Death Korps operatives in the killzone receive that order. Then the APL stat of this operative is 1 lower until the end of its next activation.',
          ],
          [
            'Signal (1AP)',
            'SUPPORT. One other friendly Death Korps operative visible to and within 6" of this operative adds 1 to its APL stat until the end of its next activation. Not while within control range of an enemy operative.',
          ],
        ],
      },
      {
        k: 'dkze',
        n: 'Zealot',
        apl: 2,
        mv: 6,
        sv: 5,
        w: 7,
        base: 25,
        wp: [LG, BY],
        ab: [
          ['The Emperor Protects', 'When this operative is shot at, you can re-roll any of its defence dice.'],
          ['Uplifting Primer', 'SUPPORT. The weapons of friendly Death Korps operatives within 3" of this operative have Severe.'],
        ],
      },
    ],
    fac: [
      [
        'Guardsmen Orders',
        'STRATEGIC GAMBIT and SUPPORT. A friendly Watchmaster issues one Guardsman Order to all friendly Death Korps operatives within 6" of it. It applies until the end of the Turning Point; an operative only benefits from the most recent order it received.',
      ],
      ['Take Aim!', 'Guardsman Order: ranged weapons of operatives that received it have Ceaseless, except mortar barrage and remote detonator.'],
      ['Fix Bayonets!', 'Guardsman Order: melee weapons of operatives that received it have Ceaseless.'],
      ['Dig In!', 'Guardsman Order: when an operative that received it is shot at and can retain any cover saves, you can re-roll any of its defence dice results of one result.'],
      ['Move! Move! Move!', 'Guardsman Order: operatives that received it add 1" to their Move stat for the Reposition action.'],
    ],
    ploys: [
      ['Siege Warfare', 'S', 'Ranged weapons have Saturate and Accurate 1.'],
      ['Take Cover', 'S', 'When shot at with any cover save: Save improved by 1.'],
      ['Clear the Line', 'S', 'Melee weapons have Accurate 1, and Severe when fighting wholly within your territory or retaliating.'],
      ['Regroup', 'S', 'Operatives within 5" of a selected one perform a free Dash closer to it.'],
      ['Inspirational Leadership', 'F', 'During its activation, the Watchmaster or Confidant issues a Guardsman Order.'],
      ['Combined Arms', 'F', 'Re-roll any attack dice against an enemy operative that another Death Korps operative has already shot this Turning Point.'],
      ['In Life, Shame', 'F', 'An operative activated with an Engage order receives every Guardsman Order.'],
      ['In Death, Atonement', 'F', 'A ready operative that is incapacitated performs one free action before it is removed.'],
    ],
    xw: { 'f:Hand Axes': ['Hand axe', 'M', 3, 4, 3, 4, '', {}] },
    eq: [
      ['Chronometer', 'Once per battle, STRATEGIC GAMBIT in the first or second Turning Point: operatives wholly within your territory perform a free Dash towards the enemy.'],
      ['Comm-Beads', 'A Guardsman Order can go to one selected operative instead of all within 6".'],
      ['Hand Axes', 'All your operatives have a hand axe (melee: Atk 3, Hit 4+, Dmg 3/4).'],
      ['Gas Bombardment', 'Once per battle, STRATEGIC GAMBIT: place the Gas marker. Operatives within 3" of it have APL −1 until the next Ready step.'],
    ],
  },
  tokens: [
    { k: 'aim', n: 'Take Aim!', t: 'ranged weapons have Ceaseless (not mortar barrage and remote detonator), until the end of the Turning Point', sym: 'aim', col: '#ffd34d', on: 'own', tp: 1, c: 'R' },
    { k: 'fix', n: 'Fix Bayonets!', t: 'melee weapons have Ceaseless, until the end of the Turning Point', sym: 'blade', col: '#ff8f70', on: 'own', tp: 1, c: 'R' },
    { k: 'dig', n: 'Dig In!', t: 'when it is shot at and can retain a cover save, re-roll any defence dice of one result, until the end of the Turning Point', sym: 'dig', col: '#7fc4ff', on: 'own', tp: 1, c: 'R' },
    { k: 'mov', n: 'Move! Move! Move!', t: 'Move +1" for the Reposition action, until the end of the Turning Point', sym: 'move', col: '#8fe08a', on: 'own', tp: 1, c: 'R' },
    { k: 'medic', n: 'Medic!', t: 'Not again before the next Turning Point.', sym: 'cross', col: '#ff7d72', on: 'own', op: ['dkmd'], used: 1, tp: 1, c: 'A', ab: 1 },
    { k: 'bruis', n: 'Bruiser', t: 'No more damage can be ignored with it in this Turning Point.', sym: 'shield', col: '#ffb36b', on: 'own', op: ['dkbr'], used: 1, tp: 1, c: 'A', ab: 1 },
    { k: 'relay', n: 'Relay Orders', t: 'Not again before the next Turning Point.', sym: 'radio', col: '#6fc3ff', on: 'own', op: ['dkvo'], used: 1, tp: 1, c: 'A', ab: 1 },
    { k: 'det', wp: 'Remote detonator', n: 'Remote Detonator', t: 'Limited 1: this weapon cannot be used again in this battle.', sym: 'RD', col: '#ffb36b', on: 'own', op: ['dksa'], used: 1, c: 'W', ab: 1 },
    { k: 'spot', n: 'Spot', t: 'Death Korps operatives within 3" of the Spotter that shoot it: Seek Light, and it cannot be obscured, until the end of the Turning Point', sym: 'eye', col: '#ffd34d', on: 'foe', tp: 1, c: 'A', bad: 1, ab: 1, kw: 'ua|spo' },
    { k: 'bring', n: 'Bring it Down!', t: 'weapons of Death Korps operatives have Punishing against it', sym: 'aim', col: '#ff7d72', on: 'foe', c: 'A', bad: 1, ab: 1, get: (s, o) => dkBring(o) },
  ],
  markers: [
    { k: 'gas', n: 'Gas Marker', sh: 'Gas', t: 'The APL stat of every operative within 3" of it is 1 lower. Removed in the next Ready step.', sym: 'cloud', col: '#b8d86a', r: 3, tp: 1, ask: 1, h: 'not underneath Vantage terrain', on: s => dkGas(s), info: 'fe|death-korps|Gas Bombardment' },
    { k: 'dkmine', n: 'Mine Marker', sh: 'Mine', t: 'The Sapper carries it and can place it. The remote detonator hits every operative within 2" of it, then it is removed.', sym: 'mine', col: '#ffb36b', r: 2, pick: 1, by: 'dksa', h: 'within control range of the Sapper', info: 'kw|deto' },
  ],
  PLOYX: {
    'Siege Warfare': {
      k: 'Ranged weapons have Saturate and Accurate 1.',
      e: ["Until the end of the TP, your Death Korps operatives' ranged weapons have Saturate and Accurate 1."],
      m: 's',
      r: 'a',
      dn: 'Saturate and Accurate 1.',
    },
    'Take Cover': {
      k: 'When shot at and any cover save can be retained: Save improved by 1.',
      e: ['Until the end of the TP, whenever one of your Death Korps operatives is shot at and you can retain any cover saves, improve its Save stat by 1.'],
      m: 's',
      r: 'd',
      dn: 'With a cover save: Save improved by 1.',
    },
    'Clear the Line': {
      k: 'Melee weapons have Accurate 1, and Severe when fighting wholly within your territory or retaliating.',
      e: [
        "Until the end of the TP, your Death Korps operatives' melee weapons have Accurate 1.",
        'They also have Severe when the operative fights wholly within your territory, and whenever it retaliates.',
      ],
      m: 'f',
      r: 'ad',
      dn: 'Accurate 1. Severe when retaliating, or when fighting wholly within your territory.',
    },
    Regroup: {
      pick: 'regr',
      k: 'Operatives within 5" of a selected one perform a free Dash closer to it.',
      du: 'Immediately.',
      e: [
        'SUPPORT. Select one of your Death Korps operatives more than 3" from enemy operatives.',
        'Each other friendly Death Korps operative within 5" of it and not within control range of an enemy operative can perform a free Dash action, in an order of your choice. Each must end that move closer to the selected one.',
        'Not in the same Turning Point as the Chronometer.',
      ],
      x: 'A Comms Device only changes the 5" distance.',
    },
    'Inspirational Leadership': {
      k: 'It issues a Guardsman Order now.',
      w: 'During the activation of your Watchmaster or Confidant, before or after an action.',
      e: ['That operative issues a Guardsman Order, as described in the faction rule.', '0CP during the activation of the Watchmaster if it has not issued an order as a STRATEGIC GAMBIT in this TP (Adaptive Orders).'],
    },
    'Combined Arms': {
      k: 'Re-roll any attack dice against a target that another Death Korps operative has already shot.',
      w: 'After rolling your attack dice for a Death Korps operative, if another friendly Death Korps operative has shot the target during this Turning Point.',
      e: ['You can re-roll any of your attack dice.'],
      m: 's',
      r: 'a',
      dn: 'You can re-roll any attack dice.',
    },
    'In Life, Shame': {
      k: 'It receives every Guardsman Order at once.',
      w: 'When a Death Korps operative is activated and given an Engage order.',
      e: ['It receives every Guardsman Order. This takes precedence over the rule that only the most recent order counts.'],
    },
    'In Death, Atonement': {
      k: 'It performs one free action before it is removed.',
      w: 'When a ready Death Korps operative is incapacitated, if it is not within control range of an enemy operative.',
      e: ['Before it is removed, it can perform one free action, and you can change its order for it. It is injured during that action.'],
    },
  },
  MOM: {
    'Inspirational Leadership': { at: 'act', if: (a, o) => (a.ca ? NOCA : /^dk(wm|co)$/.test(o.tpl) ? '' : 'During the activation of the Watchmaster or the Confidant') },
    'Combined Arms': { at: 'atk', by: 'a', m: 's', bar: 1, if: () => (dkCombined() ? '' : 'No other Death Korps operative has shot this target in this Turning Point') },
    'In Life, Shame': { at: 'start', if: (a, o) => (a.ca ? NOCA : o.order === 'E' ? '' : 'Only with an Engage order') },
    'In Death, Atonement': { at: 'inc', op: o => o.st === 'R' },
  },
  PICK: {
    regr: { fx: () => {} },
  },
  SPCOND: {
    'Take Cover': () => 'it is shot at and can retain a cover save',
  },
  SPTXT: {
    'Take Cover': 'Save improved by 1',
  },
  FEX: {
    Chronometer: [
      'Once per battle, STRATEGIC GAMBIT in the first or second Turning Point: each of your Death Korps operatives wholly within your territory can perform a free Dash action, in an order of your choice.',
      'Each must end that move closer to an enemy drop zone or killzone edge. Not in the same Turning Point as the Regroup Strategy Ploy.',
    ],
    'Comm-Beads': ['Whenever your Watchmaster or Confidant issues a Guardsman Order, you can select one friendly Death Korps operative to receive it, instead of all those within 6".'],
    'Hand Axes': ['Your Death Korps operatives have this melee weapon:', '<b>Hand axe</b>: Atk 3, Hit 4+, Dmg 3/4.'],
    'Gas Bombardment': [
      'Once per battle, STRATEGIC GAMBIT: place your Gas marker in the killzone, not underneath Vantage terrain.',
      'The APL stat of every operative within 3" of the marker is 1 lower, but only while it is there.',
      'In the Ready step of the next Strategy phase, remove the marker.',
    ],
  },
  UACT: {
    dkmd: [['dkm', 'Medikit']],
    dksp: [['spo', 'Spot']],
    dkvo: [['sig', 'Signal']],
  },
  UTX: {
    dkm: 'One friendly Death Korps operative within its control range regains up to 2D3 lost wounds, but not one that was saved by Medic! in this Turning Point. Not within enemy control range.',
    spo: 'SUPPORT. One enemy operative visible to it: until the end of the Turning Point, Death Korps operatives within 3" of the Spotter have Seek Light against it, and it cannot be obscured. Not within enemy control range.',
    sig: 'SUPPORT. One other friendly Death Korps operative visible to and within 6" adds 1 to its APL stat until the end of its next activation. Not within enemy control range.',
  },
  LASTACT: {
    /* a Firefight Ploy: asked like every ploy of this moment (MOM in ui/activation) */
    'In Death, Atonement': { ploy: 1, no: [] },
  },
  APE: {
    relay: ['Relay Orders', 'A'],
    medic: ['Medic!', 'A'],
  },
  RRPLOY: {
    'Combined Arms': ['cmb', 'death-korps', m => m === 's' && dkCombined()],
  },
  FREEFX: {
    'Take Aim!': [['s', 'a', { wr: { cea: 1 } }]],
    'Fix Bayonets!': [['f', 'ad', { wr: { cea: 1 } }]],
    'Dig In!': [['s', 'd', { rr: ['dig', 'val'] }]],
    'Bring it Down!': [['s', 'a', { wr: { pun: 1 } }], ['f', 'ad', { wr: { pun: 1 } }]],
    Bruiser: [['f', 'ad', { ih: 1, 'op:dkbr': 1 }]],
    Spot: [['s', 'a', { wr: { seekl: 1 }, noobs: 1 }]],
    Bionics: [['s', 'd', { 'op:dkve': 1 }], ['f', 'ad', { 'op:dkve': 1 }]],
    'death-korps:The Emperor Protects': [['s', 'd', { rr: ['zeal', 'any'] }]],
    'Uplifting Primer': [['s', 'a', { wr: { sev: 1 } }], ['f', 'ad', { wr: { sev: 1 } }]],
    'Siege Warfare': [['s', 'a', { wr: { sat: 1, acc: 1 } }]],
    'Take Cover': [['s', 'd', { tcov: 1 }]],
    'Clear the Line': { 'Accurate 1': [['f', 'ad', { wr: { acc: 1 } }]], 'with Severe': [['f', 'ad', { wr: { acc: 1, sev: 1 } }]] },
    'Combined Arms': [['s', 'a', { rr: ['cmb', 'any'] }]],
  },
  hooks: {
    rule: dkRl,
    ruleWhy: dkWhyRl,
    notes: dkNotes,
    reroll: dkRr,
    options: dkOptHtml,
    ployNo: (s, x) => (x.n === 'Regroup' && ((g().chr || [])[s] || 0) === g().tp ? 'Not in the same Turning Point as the Chronometer' : ''),
    gambit: s => (isDk(s) ? dkGambit(s) : ''),
    active: dkActHtml,
    deploy: dkDeploy,
    click: dkClick,
  },
});
/* ================= CODE ================= */
/* The orders are tokens of the operatives (rules/tokens): aim, fix, dig, mov. G.dko = order that is being issued:
   {s: player, by: id of the operative that issues it, src: 'gam' gambit or 'ploy', k: order, ids: who receives it, one: Comm-Beads, vox: question of the Vox-operator} */
const isDk = s => frOn() && isT(s, 'death-korps');
const DKO = { aim: 'Take Aim!', fix: 'Fix Bayonets!', dig: 'Dig In!', mov: 'Move! Move! Move!' };
const dkOps = s => alive(s).filter(o => inKz(o) && isTeamOp(o));
const dkHas = (o, k) => !!(o && (o.tok || {})[k]);
const dkAll = o => Object.keys(DKO).every(k => dkHas(o, k));
/* only the most recent order counts, except for an operative that has received all of them (In Life, Shame) */
function dkGive(o, k) {
  o.tok = o.tok || {};
  if (dkAll(o)) return;
  Object.keys(DKO).forEach(x => delete o.tok[x]);
  o.tok[k] = 1;
}
/* who can issue an order as a STRATEGIC GAMBIT: the Watchmaster, after its loss the Confidant (Second in Command) */
const dkLeader = s => {
  const L = dkOps(s);
  return L.find(o => o.tpl === 'dkwm') || (abOn() && g().ops[s].some(o => o.tpl === 'dkwm' && o.inc) && L.find(o => o.tpl === 'dkco')) || null;
};
function dkIssue(s, by, src) {
  g().dko = { s, by, src, k: null, ids: null };
}
function dkoHtml() {
  const G = g(),
    q = G.dko,
    o = q && opAt(q.s, q.by);
  if (!q || !o) return '';
  const box = h => `<div class="box" style="border-color:${col(q.s)}"><h3 style="color:${col(q.s)}">Guardsman Order of ${esc(o.name)}${nib('Guardsmen Orders', q.s)}</h3>${h}</div>`,
    L = dkOps(q.s),
    no = q.src === 'gam' ? '<button data-a="f:dko" data-v="x">Cancel</button>' : '';
  if (q.vox)
    return box(
      `<h4 class="ask">Does ${esc(opAt(q.s, q.vox).name)} relay ${esc(DKO[q.k])}?</h4><p class="sm">Then all friendly Death Korps operatives in the killzone receive it, and its own APL stat is 1 lower until the end of its next activation. Not while it is within control range of an enemy operative.</p><div class="row"><button class="pri" data-a="f:dko" data-v="vy">Relay the order</button><button data-a="f:dko" data-v="vn">No</button></div>`,
    );
  if (!q.k) return box(`<h4 class="ask">Which order?</h4><div class="acts">${Object.entries(DKO).map(([k, n]) => `<span class="pw"><button data-a="f:dko" data-v="k:${k}">${n}</button>${nib(n, q.s)}</span>`).join('')}</div>${no ? `<div class="row">${no}</div>` : ''}`);
  const b = x => `<button data-a="f:dko" data-v="i:${esc(x.id)}" class="${q.ids.includes(x.id) ? 'on' : ''}" aria-pressed="${q.ids.includes(x.id)}">${esc(x.name)}<i>${q.ids.includes(x.id) ? '✓ receives it' : 'not marked'}</i></button>`;
  return box(
    `<h4 class="ask">${esc(DKO[q.k])} ${q.one ? 'Which operative receives it?' : `Who is within 6" of ${esc(o.name)}?`}</h4><p class="sm">${q.one ? 'Comm-Beads: one operative of your choice, at any distance.' : `${esc(o.name)} always receives it. Tap everybody else who is within reach.`}</p><div class="acts">${L.map(b).join('')}</div><div class="row" style="margin-top:8px"><button class="pri" data-a="f:dko" data-v="ok" ${q.ids.length ? '' : 'disabled'}>Issue the order</button>${eqHas(q.s, 'Comm-Beads') ? `<button data-a="f:dko" data-v="one">${q.one ? 'All within 6" instead' : 'Comm-Beads: only one operative'}</button>` : ''}<button data-a="f:dko" data-v="b">Another order</button>${no}</div>`,
  );
}
function dkoTap(v) {
  const G = g(),
    q = G.dko;
  if (!q) return false;
  const L = dkOps(q.s);
  push();
  if (v === 'x') G.dko = null;
  else if (v === 'b') Object.assign(q, { k: null, one: 0 });
  else if (v.startsWith('k:')) Object.assign(q, { k: v.slice(2), ids: [q.by], one: 0 });
  else if (v === 'one') {
    q.one = q.one ? 0 : 1;
    q.ids = q.one ? [] : [q.by];
  } else if (v.startsWith('i:')) {
    const o = L.find(x => String(x.id) === v.slice(2));
    if (!o) return true;
    q.ids = q.one ? [o.id] : q.ids.includes(o.id) ? q.ids.filter(x => x !== o.id) : q.ids.concat(o.id);
  } else if (v === 'ok' && q.k && q.ids.length) {
    const to = L.filter(o => q.ids.includes(o.id)),
      vox = abOn() && to.find(o => o.tpl === 'dkvo' && !tokUsed(o, 'relay'));
    to.forEach(o => dkGive(o, q.k));
    log(`${opAt(q.s, q.by).name}: ${DKO[q.k]} for ${to.length === L.length ? 'everybody' : to.map(o => o.name).join(', ')}`);
    if (vox && to.length < L.length) q.vox = vox.id;
    else dkoEnd();
  } else if (v === 'vy') {
    const x = opAt(q.s, q.vox);
    L.forEach(o => dkGive(o, q.k));
    tokUse(x, 'relay');
    apeAdd(x, 'relay');
    if (actOp() === x && x.ape && !g().act.ca) x.ape.relay.a = g().act.acts.length ? 0 : 1;
    log(`${x.name}: Relay Orders, ${DKO[q.k]} for everybody`);
    dkoEnd();
  } else if (v === 'vn') dkoEnd();
  return true;
}
function dkoEnd() {
  const G = g(),
    q = G.dko;
  G.dko = null;
  if (q.src !== 'gam') return;
  if (opAt(q.s, q.by).tpl === 'dkco') (G.sic = G.sic || [0, 0])[q.s] = 1;
  gmUse(q.s, 'ord');
}
/* ---------- STRATEGIC GAMBITS ---------- */
const dkGas = s => (((g() && g().gasTP) || [])[s] || 0) === g().tp && g().tp > 0;
/* the enemy operative of Bring it Down!; it stays selected until the gambit is used again */
const dkBring = o => ((g() && g().btd) || []).some((id, s) => id && id == o.id && isDk(s) && abOn());
function dkGambit(s) {
  const G = g(),
    ld = dkLeader(s),
    wm = abOn() && dkOps(s).find(o => o.tpl === 'dkwm'),
    used = '<p class="sm">Used in this Turning Point.</p>',
    box = (n, h) => `<div class="box"><h3>${esc(n)}${nib(n, s)}</h3>${h}</div>`;
  if (G.dko && G.dko.s === s) return dkoHtml();
  let h = '';
  if (ld) h += box('Guardsmen Orders', gmUsed(s, 'ord') ? used : `<p class="sm">${esc(ld.name)} issues one order to friendly operatives within 6", until the end of the Turning Point.</p><div class="row"><button data-a="f:dkg" data-s="${s}">Issue an order</button></div>`);
  if (wm)
    h += box(
      'Bring it Down!',
      gmUsed(s, 'btd')
        ? used
        : `<p class="sm">Select one enemy operative: your weapons have Punishing against it.${(G.btd || [])[s] ? ' It replaces the one selected before.' : ''}</p><div class="acts">${foeSides(s)
            .flatMap(f => G.ops[f].filter(inKz))
            .map(o => `<button data-a="f:btd" data-s="${s}" data-id="${esc(o.id)}">${esc(o.name)}<i>${o.w}/${o.mw} W</i></button>`)
            .join('')}</div>`,
    );
  if (eqHas(s, 'Chronometer') && !(G.chr || [])[s] && G.tp < 3)
    h += box('Chronometer', dkRegr(s) ? '<p class="sm">Not in the same Turning Point as Regroup.</p>' : `<p class="sm">Once per battle: operatives wholly within your territory perform a free Dash towards the enemy.</p><div class="row"><button data-a="f:chr" data-s="${s}">Use the Chronometer</button></div>`);
  if (eqHas(s, 'Gas Bombardment') && !(G.gasTP || [])[s])
    h += box('Gas Bombardment', `<p class="sm">Once per battle: place the Gas marker, not underneath Vantage terrain. Operatives within 3" of it have APL −1.</p><div class="row"><button data-a="f:gasm" data-s="${s}">Gas marker placed</button></div>`);
  return h;
}
const dkRegr = s => ployOn(s, 'Regroup');
/* ---------- an activation begins, goes on and ends ---------- */
/* who has to be activated next, before the opponent: G.force = {s, id} (Directive) or {s, tpl} (Group Activation) */
const dkForce = s => {
  const F = g() && g().force;
  if (!F || F.s !== s) return null;
  const l = ready(s).filter(o => (F.id ? o.id == F.id : o.tpl === F.tpl));
  return l.length ? l : null;
};
const readyNow = s => dkForce(s) || ready(s);
const forceHtml = s => {
  const F = g().force;
  return dkForce(s) ? `<p class="hint"><b>${F.id ? 'Directive' : 'Group Activation'}:</b> ${F.id ? 'this operative' : 'another Trooper'} is activated before the opponent.</p>` : '';
};
/* the activation a of the operative o has ended: true = the same player goes on */
function dkNext(a, o) {
  const G = g(),
    was = a.grp;
  G.force = null;
  if (a.ca || a.amb || !abOn() || !isDk(a.s) || !isTeamOp(o)) return false;
  if (a.dir) G.force = { s: a.s, id: a.dir };
  else if (o.tpl === 'dktr' && !o.inc && !was) G.force = { s: a.s, tpl: 'dktr' };
  if (!dkForce(a.s)) G.force = null;
  return !!G.force;
}
function dkActHtml(a, o) {
  const s = a.s;
  let h = '';
  if (!isDk(s) || !isTeamOp(o) || a.int) return h;
  if (abOn() && !a.ca && o.tpl === 'dkco' && !(g().sic || [])[s] && !a.acts.length) {
    const L = ready(s).filter(x => x.id != o.id && inKz(x) && isTeamOp(x));
    if (L.length)
      h += `<div class="box"><h3>Directive${nib('Directive', s)}</h3><p class="sm">Select one ready operative visible to and within 6" of it. It is activated right after this one.</p><div class="acts">${L.map(x => `<button data-a="f:dir" data-id="${esc(x.id)}" class="${a.dir == x.id ? 'on' : ''}">${esc(x.name)}</button>`).join('')}</div></div>`;
  } else if (a.dir && opAt(s, a.dir)) h += `<p class="hint"><b>Directive:</b> ${esc(opAt(s, a.dir).name)} is activated next.</p>`;
  if (abOn() && !a.ca && o.tpl === 'dkve' && !a.acts.length && !a.vet)
    h += `<div class="box"><h3>Veteran Guardsman${nib('Veteran Guardsman', s)}</h3><p class="sm">It can receive one Guardsman Order now.</p><div class="acts">${Object.entries(DKO).map(([k, n]) => `<button data-a="f:vet" data-k="${k}">${n}</button>`).join('')}</div></div>`;
  if (abOn() && !a.ca && o.tpl === 'dktr') h += `<p class="hint"><b>Group Activation:</b> ${a.grp ? 'the second one in succession, then it is the opponent\'s turn.' : 'afterwards another ready Trooper is activated.'}</p>`;
  return h;
}
/* the Gas marker of any player: the active operative stands within 3" of it */
const gasHtml = a =>
  !a.ca && [0, 1].some(s => isDk(s) && dkGas(s)) ? `<div class="row nwr" style="margin:8px 0"><button data-a="f:gas" class="${a.gas ? 'on' : ''}" aria-pressed="${!!a.gas}">${a.gas ? '✓ Within' : 'Within'} 3" of the Gas marker: APL −1</button>${ib('fe|death-korps|Gas Bombardment', 'Gas Bombardment explain')}</div>` : '';
/* ---------- Medic!: asked before an incapacitated operative is removed ---------- */
function dkMedic(s, o) {
  const m = isDk(s) && abOn() && isTeamOp(o) && !o.mdNo && o.tpl !== 'dkmd' && dkOps(s).find(x => x.tpl === 'dkmd' && !tokUsed(x, 'medic'));
  if (!m) return false;
  abPend('dkm', s, 'Medic!', `${o.name} would be incapacitated. Is it visible to and within 3" of ${m.name}, is neither of them within control range of an enemy operative, and was ${m.name} no target of this attack? Then it stays in play with 1 wound and performs a free Dash into the control range of ${m.name}. Both have APL −1 until the end of their next activations.`, { op: o.id, by: m.id });
  return true;
}
function dkMedicDo(p) {
  const G = g(),
    o = opAt(p.s, p.op),
    m = opAt(p.s, p.by),
    a = G.act;
  Object.assign(o, { inc: false, w: 1, mdTP: G.tp });
  delete o.iq;
  tokUse(m, 'medic');
  apeAdd(o, 'medic');
  apeAdd(m, 'medic');
  posMove(o);
  log(`${o.name}: Medic!, stays in play with 1 wound`);
  if (a && a.s === p.s && a.id == o.id && !a.int) {
    log(o.name + ': the activation ends');
    if (a.atk) atkEnd();
    if (a.ca) o.ca = true;
    else o.st = 'X';
    actGone();
  }
}
/* ---------- weapons ---------- */
/* the Mine marker is still carried by the Sapper */
function dkCarried(s, o) {
  const M = plMap() && !g().plOff && tmkDefs(s).find(x => x.k === 'dkmine'),
    e = M && plEnt(s, M);
  return M ? !!plCarrier(e) || (e && e.gone) : !!(o.tok || {}).carry;
}
function dkWpWhy(a, o, x) {
  const r = x[6] || '';
  if (/\bDetonate\b/.test(r) && dkCarried(a.s, o)) return 'the Mine marker is not in the killzone';
  if (/\bConcealed Position\b/.test(r) && (o.shB || a.acts.some((y, i) => y[0] === 'sht' && !(a.atk && a.atk.i === i)))) return 'only for the first Shoot action of the battle';
  return '';
}
const isDeto = x => /\bDetonate\b/.test(x[6] || '');
const detoOn = () => D().mode === 'shoot' && (D().aw.x || []).includes('Detonate');
/* after the action the Mine marker is removed */
function dkDeto(s) {
  if (detoOn() && plMap() && tmkDefs(s).some(M => M.k === 'dkmine')) plSet(s, 'dkmine', { gone: 1 });
}
const dkOn = side => !FRM && isDk(side ? D().ds : D().as) && !noFac(side);
/* the target can retain cover saves */
const dkCov = () => {
  const c = rvCover(condNow());
  return D().mode === 'shoot' && c.cover !== 'none' && !c.near2 && !rl(D().aw, 'sat');
};
const dkTakeCover = () => (FRM ? !!fm(1, 'tcov') : dkOn(1) && ployDice(1, 'death-korps', 'Take Cover')) && dkCov();
/* the shooter is within 3" of the Spotter that has selected the target */
const dkSpot = () => D().mode === 'shoot' && !FRM && abOn() && dkOn(0) && dkHas(dOp(1), 'spot') && ((dOp(0) || {}).tpl === 'dksp' || !!dOpt(0).spt);
const dkPrimer = side => abOn() && dkOn(side) && dkOps(side ? D().ds : D().as).some(o => o.tpl === 'dkze') && ((dOp(side) || {}).tpl === 'dkze' || !!dOpt(side).prm);
function dkWhyRl(side, o, k, w) {
  const d = D(),
    f = d.mode === 'fight';
  if (!dkOn(side)) return '';
  if (k === 'cea') {
    if (f && dkHas(o, 'fix')) return DKO.fix;
    if (!f && !side && dkHas(o, 'aim') && !/mortar barrage|remote detonator/i.test(w.n || '')) return DKO.aim;
  }
  if (!f && !side && k === 'sat' && ployDice(0, 'death-korps', 'Siege Warfare')) return 'Siege Warfare';
  if (f && ployDice(side, 'death-korps', 'Clear the Line') && k === 'sev' && (side || dOpt(0).terr)) return 'Clear the Line';
  if (!abOn()) return '';
  if (k === 'pun' && (f || !side) && dOp(1 - side) && dkBring(dOp(1 - side))) return 'Bring it Down!';
  if (k === 'sev' && (f || !side) && dkPrimer(side)) return 'Uplifting Primer';
  if (k === 'seekl' && !side && dkSpot()) return 'Spot';
  return '';
}
/* Accurate 1 from a Strategy Ploy (nAcc) */
const dkAcc = side =>
  !dkOn(side) ? [] : ['Siege Warfare', 'Clear the Line'].filter((n, i) => (i ? D().mode === 'fight' : D().mode === 'shoot' && !side) && ployDice(side, 'death-korps', n));
function dkRl(side, o, k, w) {
  return dkWhyRl(side, o, k, w) ? 1 : 0;
}
function dkNotes(side, o, w) {
  const by = {};
  dkAcc(side).forEach(n => (by[n] = [rname('acc', 1)]));
  ['cea', 'sat', 'sev', 'pun', 'seekl'].forEach(k => {
    const n = !w.r[k] && dkWhyRl(side, o, k, w);
    if (n) (by[n] = by[n] || []).push(rname(k, 1));
  });
  if (!side && dkSpot() && obsNow()) (by.Spot = by.Spot || []).push('the target cannot be obscured');
  return Object.entries(by).map(([n, l]) => [n, l.join(', ')]);
}
function dkRr(grp, add, side, s, o) {
  if (grp !== 'd' || !isDk(s) || !o) return;
  if (dkHas(o, 'dig') && dkCov()) add('dig', DKO.dig, 'val', 'Guardsman Order. Any defence dice of one result.');
  if (abOn() && o.tpl === 'dkze') add('zeal', 'The Emperor Protects', 'any', 'Ability of the Zealot.');
}
/* the target was shot by another Death Korps operative in this Turning Point: o.shb = {tp, ids} */
function dkShot(o, s, id) {
  if (!isDk(s) || !id) return;
  const q = o.shb && o.shb.tp === g().tp ? o.shb.ids : [];
  o.shb = { tp: g().tp, ids: q.includes(id) ? q : q.concat(id) };
}
const dkCombined = () => {
  const x = dOp(1);
  return !!(x && x.shb && x.shb.tp === g().tp && x.shb.ids.some(i => i != D().aop));
};
function dkOptHtml(w) {
  const d = D(),
    s = w ? d.ds : d.as,
    f = d.mode === 'fight',
    o = dOp(w),
    L = [],
    b = (k, n, t) => L.push(`<label class="ckl"><input type="checkbox" data-df="opt.${w}.${k}" ${dOpt(w)[k] ? 'checked' : ''}> ${n}: ${t} ${nib(n, s)}</label>`);
  if (!dkOn(w)) return '';
  if (f && !w && ployDice(0, 'death-korps', 'Clear the Line')) b('terr', 'Clear the Line', 'wholly within your territory (Severe)');
  if (abOn() && (f || !w) && (!o || o.tpl !== 'dkze') && dkOps(s).some(x => x.tpl === 'dkze')) b('prm', 'Uplifting Primer', 'within 3" of the Zealot (Severe)');
  if (abOn() && !f && !w && dkHas(dOp(1), 'spot') && (!o || o.tpl !== 'dksp')) b('spt', 'Spot', 'within 3" of the Spotter (Seek Light, target not obscured)');
  const n = f && abOn() && o && o.tpl === 'dkbr' && !tokUsed(o, 'bruis') && !atkNow();
  if (n) b('bru', 'Bruiser', 'ignore the damage of one normal success (once per Turning Point)');
  return L.length ? `<div class="row" style="margin-top:6px">${L.join('')}</div>` : '';
}
/* the damage of this normal success is ignored */
const dkBruiser = (F, side) => {
  const o = dOp(side);
  return !FRM && abOn() && !!o && o.tpl === 'dkbr' && !tokUsed(o, 'bruis') && !!dOpt(side).bru && !(F.bru && F.bru[side]);
};
/* what is carried when the battle begins: the Mine marker */
function dkDeploy() {
  const G = g();
  [0, 1].forEach(s => isDk(s) && abOn() && !gbNpo(s) && G.ops[s].filter(o => o.tpl === 'dksa').forEach(o => (o.tok = Object.assign({}, o.tok, { carry: 1 }))));
}
/* its buttons f:... ; true = handled */
function dkClick(k, t) {
  const G = g(),
    a = G.act,
    o = a && actOp(),
    s = +t.dataset.s,
    id = t.dataset.id;
  switch (k) {
    case 'dkg': {
      const l = dkLeader(s);
      if (!l || gmUsed(s, 'ord')) return false;
      push();
      dkIssue(s, l.id, 'gam');
      return true;
    }
    case 'dko':
      return dkoTap(t.dataset.v);
    case 'btd': {
      const x = G.ops.flat().find(y => y.id == id);
      if (!x || gmUsed(s, 'btd')) return false;
      push();
      (G.btd = G.btd || [0, 0])[s] = x.id;
      log(`${pname(s)}: Bring it Down!, ${x.name}`);
      gmUse(s, 'btd');
      return true;
    }
    case 'chr':
      push();
      (G.chr = G.chr || [0, 0])[s] = G.tp;
      log(pname(s) + ': Chronometer, free Dash actions');
      dkOps(s).forEach(x => posMove(x));
      gmUse(s, 'chr');
      return true;
    case 'gasm':
      push();
      (G.gasTP = G.gasTP || [0, 0])[s] = G.tp;
      log(pname(s) + ': Gas Bombardment');
      gmUse(s, 'gas');
      return true;
    case 'gas':
      if (!a) return false;
      push();
      a.gas = a.gas ? 0 : 1;
      return true;
    case 'dir':
      if (!a) return false;
      push();
      a.dir = a.dir == id ? null : id;
      return true;
    case 'vet':
      if (!o || a.vet) return false;
      push();
      a.vet = 1;
      dkGive(o, t.dataset.k);
      log(`${o.name}: Veteran Guardsman, ${DKO[t.dataset.k]}`);
      return true;
  }
  return false;
}

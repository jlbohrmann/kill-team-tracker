/* teams/sanctifiers: Sanctifiers: datacards, ploys, equipment, Blaze, SERMON and what the app does with them */
const HF = ['Hand flamer', 'R', 4, 2, 3, 3, 'Range 6", Saturate, Torrent 1", Blaze'],
  GB = ['Gun butt', 'M', 3, 4, 2, 3, ''],
  CS4 = ['Chainsword', 'M', 4, 4, 4, 5, ''];
addTeam('sanctifiers', {
  ctl: [
    { n: 'Cherub', op: ['cher'], me: -1 },
    { n: 'Cult Icon', own: 1, d: 4, at: s => ctlAt(s, ['reli']) },
  ],
  data: {
    arch: ['Seek & Destroy', 'Security'],
    about: 'A crowd of zealots of the Ecclesiarchy with fire and blades. They fight best close to their preaching ORATOR and set enemies ablaze.',
    size: 11,
    tok: ['blaze'],
    sermon: 1,
    sel: '1 Confessor, 1 Cherub and 9 from Conflagrator, Death Cult Assassin, Drill Abbot, Miraculist, Missionary (2 slots), Persecutor, Preacher (up to 4), Reliquant, Salvationist. Other than Preachers, each only once; an option with Brazier of holy fire at most once.',
    ops: [
      {
        k: 'conf',
        n: 'Sanctifier Confessor',
        apl: 2,
        mv: 6,
        sv: 5,
        w: 10,
        base: 32,
        lead: 1,
        wp: [['Mace of Censure', 'M', 4, 3, 5, 5, 'Brutal, Shock']],
        ab: [
          ['Lead the Procession', 'From the second Turning Point, when this operative is the ORATOR and performs Charge, Fall Back or Reposition during its activation, before it moves you can note each other friendly Sanctifier that benefits from the SERMON and is visible to it (either way). After that action, each of them can immediately perform a free Charge, Fall Back or Reposition action of no more than 3", in an order of your choice. Each must end that move where it still benefits from the SERMON.'],
          [
            'Commanding Declamation',
            'Whenever an enemy operative visible to and within 6" of this operative would perform an action during its activation or counteraction, you can roll one D6. If the result is higher than its APL stat, it cannot perform that action during that activation or counteraction: the AP spent are not refunded, and a counteraction ends. After that success you cannot use this rule again during the battle.',
          ],
        ],
      },
      {
        k: 'cher',
        must: 1,
        n: 'Sanctifier Cherub',
        apl: 2,
        mv: 7,
        sv: 5,
        w: 5,
        base: 25,
        solo: 1,
        wp: [['Incentiviser', 'M', 3, 5, 1, 3, 'Shock']],
        ab: [
          ['Cherub', 'When determining control of an objective marker, treat this operative\'s APL stat as 1 lower (this is not a change to its APL stat). While it has a Conceal order and is in cover, it cannot be selected as a valid target, whatever other rules say (e.g. Seek, Vantage), unless the shooter is within 2". It can only use the weapons on its datacard, and Incentivise is its only unique action.'],
          ['Fly', 'When this operative performs Charge, Fall Back or Reposition, you can remove it and set it up again instead of moving it: wholly within a horizontal distance equal to its Move stat from where it was (no additional 2" for a Charge), in a location it can be placed. Only a Charge may end within control range of an enemy operative.'],
          [
            'Incentivise (1AP)',
            'SUPPORT. Select one other friendly Sanctifier (excluding Confessor, Death Cult Assassin, Miraculist and ORATOR) visible to and within 2" of this operative. Until the end of that operative\'s next activation, add 1 to its APL stat. Not while within control range of an enemy operative.',
          ],
        ],
      },
      {
        k: 'cfl',
        n: 'Sanctifier Conflagrator',
        apl: 2,
        mv: 6,
        sv: 5,
        w: 7,
        base: 25,
        wp: [
          ['Twin hand flamers (focused)', 'R', 4, 2, 3, 3, 'Range 6", Saturate, Torrent 2", Blaze'],
          ['Twin hand flamers (twin torrent)', 'R', 4, 2, 3, 3, 'Range 6", Saturate, Torrent 0", Twin Torrent, Blaze'],
          ['Gun butts', 'M', 4, 4, 2, 3, ''],
        ],
        ab: [
          [
            'Twin Torrent',
            'Select up to two different valid targets that are not within control range of friendly operatives and shoot both in turn (roll separately). Torrent 0": no secondary targets.',
          ],
          ['Sanctification Rack', 'This operative can perform the Sanctification Orb action (see faction equipment), even if you did not select it. Doing so doesn\'t count towards the limit of once per Turning Point.'],
        ],
      },
      {
        k: 'dca',
        n: 'Death Cult Assassin',
        apl: 3,
        mv: 6,
        sv: 5,
        w: 8,
        base: 25,
        wp: [
          ['Throwing knives', 'R', 4, 3, 2, 5, 'Range 6", Silent'],
          ['Ritual blades', 'M', 4, 2, 4, 6, ''],
        ],
        ab: [
          ['Bladed Stance', 'Whenever this operative is fighting or retaliating, you can resolve one of your successes before the normal order. That success must be used to block.'],
          ['Trained Assassin (1AP)', 'Changes its order. Not while within control range of an enemy operative.'],
        ],
      },
      {
        k: 'drill',
        n: 'Drill Abbot',
        apl: 2,
        mv: 6,
        sv: 5,
        w: 7,
        base: 25,
        wp: [['Great hammer', 'M', 4, 4, 4, 4, 'Brutal, Shock']],
        ab: [
          ['Schola Progenium Disciplinarian', 'Whenever a friendly Sanctifier is within 6" of this operative, you can ignore any changes to its stats from being injured (including its weapons\' stats).'],
          ['Null Skull', 'Whenever an enemy operative is within 4" of this operative, its APL stat cannot be added to: remove all positive changes to it.'],
        ],
      },
      {
        k: 'mira',
        n: 'Miraculist',
        apl: 2,
        mv: 6,
        sv: 4,
        w: 7,
        base: 25,
        wp: [
          ['Holy light', 'R', 4, 2, 4, 3, 'Range 8", Devastating 3, Limited 1, Piercing 1, Saturate, Blaze'],
          ['Wreathe in fire', 'R', 4, 2, 4, 4, 'Blast 1", Limited 1, Wreathed, Blaze'],
          ['Burning hands', 'M', 1, 2, 7, 8, 'Brutal, Limited 1, Blaze'],
          ['Fists', 'M', 2, 5, 1, 2, ''],
        ],
        ab: [['Miracle', 'The first time this operative would be incapacitated during the battle, it is not: it has 1 wound remaining and cannot be incapacitated for the rest of the action. Discard all remaining attack dice (yours too, if it is fighting or retaliating). Then it can immediately perform a free Dash action, or a free Fall Back action of no more than 3".']],
      },
      {
        k: 'miss',
        n: 'Missionary',
        apl: 2,
        mv: 6,
        sv: 5,
        w: 8,
        base: 25,
        slots: 2,
        lo: [
          [['Ministorum flamer'], ['Brazier of holy fire', 'Gun butt + Holy relic']],
          [['Meltagun'], ['Chainsword + Holy relic']],
          [['Plasma gun'], ['Chainsword + Brazier of holy fire']],
        ],
        /* two entries in the list of operatives: one with the flamer, one with the meltagun or plasma gun */
        loMax: [
          [['Ministorum flamer'], 1, 'only one Missionary with a Ministorum flamer'],
          [['Meltagun', 'Plasma gun'], 1, 'only one Missionary with a meltagun or plasma gun'],
          [['Brazier of holy fire'], 1, 'the brazier of holy fire only once'],
        ],
        wp: [
          ['Brazier of holy fire', 'R', 4, 2, 4, 4, 'Range 4", Saturate, Torrent 1", Blaze'],
          ['Meltagun', 'R', 4, 4, 6, 3, 'Range 6", Devastating 4, Piercing 2'],
          ['Ministorum flamer', 'R', 4, 2, 4, 4, 'Range 8", Saturate, Torrent 2", Blaze'],
          ['Plasma gun (standard)', 'R', 4, 4, 4, 6, 'Piercing 1'],
          ['Plasma gun (supercharge)', 'R', 4, 4, 5, 6, 'Hot, Lethal 5+, Piercing 1'],
          ['Brazier of holy fire (melee)', 'M', 4, 4, 4, 4, 'Shock, Blaze'],
          CS4,
          GB,
        ],
        ab: [
          ['Holy Relic', 'If equipped with a holy relic, this operative always benefits from the SERMON.'],
          ['Spread the Word', 'Whenever this operative is more than 6" from other friendly operatives, its weapons have Severe.'],
        ],
      },
      {
        k: 'pers',
        n: 'Persecutor',
        apl: 2,
        mv: 6,
        sv: 5,
        w: 7,
        base: 25,
        wp: [
          ['Hand flamer', 'R', 4, 3, 3, 3, 'Range 6", Saturate, Torrent 1", Blaze'],
          ['Eviscerator', 'M', 4, 4, 5, 6, 'Brutal'],
        ],
        ab: [
          ['Merciless Castigation', 'The first time this operative performs the Fight action during each of its activations, if neither it nor the enemy operative is incapacitated, it can immediately perform a free Fight action afterwards, only against the same enemy operative and only if that is still possible.'],
          ['Fanatical Retribution', 'If this operative is incapacitated during the Fight action, you can strike the enemy operative with one of your unresolved successes before this operative is removed.'],
        ],
      },
      {
        k: 'prea',
        n: 'Preacher',
        apl: 2,
        mv: 6,
        sv: 5,
        w: 7,
        base: 25,
        multi: 4,
        wp: [HF, CS4],
        ab: [['Defend the Faith', 'Whenever this operative controls an objective marker, it benefits from the SERMON.']],
      },
      {
        k: 'reli',
        n: 'Reliquant',
        apl: 2,
        mv: 6,
        sv: 5,
        w: 7,
        base: 25,
        wp: [HF, GB],
        ab: [
          ['Cult Icon', 'When determining control of a marker within 4" of this operative that at least one friendly Sanctifier contests, treat the total APL stat of the friendly Sanctifiers contesting it as 1 higher. This is not a change to an APL stat.'],
          [
            'Imperial Cult Devotion',
            'Once per Turning Point, when a ready friendly Sanctifier is incapacitated while visible to and within 6" of this operative, it can perform one free action (excluding Fight) before it is removed. You can change its order to do so.',
          ],
        ],
      },
      {
        k: 'salv',
        n: 'Salvationist',
        apl: 2,
        mv: 6,
        sv: 5,
        w: 7,
        base: 25,
        wp: [['Soulstave', 'M', 3, 5, 2, 3, '']],
        ab: [
          ['Conversion Field', 'Whenever an operative more than 6" from this operative is shooting a friendly Sanctifier within 6" of this operative, improve the Save stat of that Sanctifier by 1.'],
          ['Medikit (1AP)', 'Select one friendly Sanctifier within this operative\'s control range. It regains up to 2D3 lost wounds. Not while within control range of an enemy operative.'],
        ],
      },
    ],
    fac: [
      [
        'Blaze',
        'If a weapon with Blaze inflicts damage with any critical successes, the target gains one of your Blaze tokens if it doesn\'t already have one. Whenever an operative with a Blaze token is activated, inflict D3 damage on it. Then its controlling player selects one: roll one D6 and remove the token on a 3+; or subtract 1 from its APL stat until the end of that activation to remove the token.',
      ],
      [
        'Ministorum Sermon',
        'STRATEGIC GAMBIT. Select one friendly Sanctifier to be the ORATOR until you use this gambit again. If a friendly Confessor hasn\'t been incapacitated, you must select it. A friendly Sanctifier benefits from the SERMON whenever it is within 3" of the ORATOR (6" if the ORATOR is a Confessor). If it is activated there, it benefits until the end of that activation, even if it moves away. While it benefits, Normal and Critical Dmg of 4 or more inflicts 1 less damage on it.',
      ],
    ],
    ploys: [
      ['The Emperor Protects', 'S', 'Sermon operatives: re-roll any defence dice of one result.'],
      ['Fervent Brawl', 'S', 'Melee weapons gain Ceaseless for Sermon operatives.'],
      ['Zealous Persecution', 'S', 'Melee weapons gain Lethal 5+ after a Charge.'],
      ['Rally the Flock', 'S', 'Sermon operatives perform a free Dash or short Fall Back towards the ORATOR (not in TP1).'],
      ['Rosarius', 'F', 'Ignore the damage of one normal success against a Sanctifier.'],
      ['Ardent Eradication', 'F', 'Re-roll attack dice near an ORATOR.'],
      ['Redeemed Through Fire', 'F', 'When a Sanctifier with a Blaze weapon is incapacitated, nearby enemy operatives gain Blaze.'],
      ['Unwavering Devotion', 'F', 'Another Sanctifier takes the attack for the ORATOR or Miraculist.'],
    ],
    eq: [
      ['Sanctification Orbs', 'Once per Turning Point: throw an orb; nearby enemy operatives test for Doused tokens.', { tp: 1 }],
      ['Purity Seals', 'Once per Turning Point, when a friendly Sanctifier is shooting or fighting (not retaliating) and you roll two or more fails: discard one of them to retain another as a normal success.', { tp: 1 }],
      ['Ecclesiarchy Texts', "In each Strategy phase roll 3D6: if lower than the ORATOR's wounds, gain 1CP."],
      [
        'Imperial Cult Symbols',
        "Once per Turning Point: change one of a shooter's critical successes against a Sermon Sanctifier to a normal success.",
        { tp: 1 },
      ],
    ],
  },
  tokens: [
    { k: 'blaze', n: 'Blaze', t: 'D3 damage whenever it is activated, then remove the token on a 3+ or for APL −1', sym: 'flame', col: '#ff9a3d', on: 'foe', c: 'R', bad: 1, kw: 'kw|blaze' },
    { k: 'doused', n: 'Doused', t: 'weapons with Blaze have Seek when a Sanctifier shoots it; the token is removed after that', sym: 'splash', col: '#6fc3ff', on: 'foe', c: 'E', bad: 1, kw: 'kw|dous' },
    { k: 'orator', n: 'ORATOR', t: 'friendly Sanctifiers within 3" (6" if it is the Confessor) benefit from the SERMON', sym: 'voice', col: '#ffd34d', on: 'own', c: 'R', kw: 'kw|orat', get: (s, o) => (frOrator(s) || {}).id == o.id },
    { k: 'decl', n: 'Commanding Declamation', t: 'It stopped an action, so it cannot be used again in this battle.', sym: 'CD', col: '#ffd34d', on: 'own', op: ['conf'], used: 1, c: 'A', ab: 1 },
    { k: 'icd', n: 'Imperial Cult Devotion', t: 'Not again before the next Turning Point.', sym: 'ID', col: '#ffd34d', on: 'own', op: ['reli'], used: 1, tp: 1, c: 'A', ab: 1 },
    { k: 'mir', f: 'mir', n: 'Miracle', t: 'It has survived with 1 wound. That works once per battle.', sym: 'star', col: '#ffd34d', on: 'own', op: ['mira'], used: 1, c: 'A', ab: 1 },
    { k: 'hol', wp: 'Holy light', n: 'Holy Light', t: 'Limited 1: this weapon cannot be used again in this battle.', sym: 'HL', col: '#ffd34d', on: 'own', op: ['mira'], used: 1, c: 'W', ab: 1 },
    { k: 'wre', wp: 'Wreathe in fire', n: 'Wreathe in Fire', t: 'Limited 1: this weapon cannot be used again in this battle.', sym: 'WF', col: '#ff9a3d', on: 'own', op: ['mira'], used: 1, c: 'W', ab: 1 },
    { k: 'bur', wp: 'Burning hands', n: 'Burning Hands', t: 'Limited 1: this weapon cannot be used again in this battle.', sym: 'BH', col: '#ff9a3d', on: 'own', op: ['mira'], used: 1, c: 'W', ab: 1 },
  ],
  PLOYX: {
    'The Emperor Protects': {
      k: 'Sermon operatives: re-roll any defence dice of one result.',
      e: [
        'Until the end of the TP: when one of your Sanctifiers benefiting from the SERMON is shot at, you can re-roll any of your defence dice results of one result (e.g. results of 2).',
      ],
      x: 'Your Sanctifiers within 3" of the ORATOR benefit from the SERMON (within 6" if the ORATOR is a Confessor).',
      m: 's',
      r: 'd',
      dn: 'Target benefits from the SERMON: re-roll any defence dice of one chosen result.',
    },
    'Fervent Brawl': {
      k: 'Sermon operatives: melee weapons Ceaseless.',
      e: [
        'Until the end of the TP: when one of your Sanctifiers benefiting from the SERMON fights or retaliates, its melee weapons have Ceaseless.',
      ],
      x: 'Your Sanctifiers within 3" of the ORATOR benefit from the SERMON (within 6" if the ORATOR is a Confessor).',
      m: 'f',
      r: 'ad',
      dn: 'Operative benefits from the SERMON: Ceaseless.',
      ap: [['f', 'ad', 'cea']],
    },
    'Zealous Persecution': {
      k: 'After a Charge: melee weapons Lethal 5+.',
      e: [
        'Until the end of the TP: when one of your Sanctifiers fights during an activation in which it performed a Charge action, its melee weapons have Lethal 5+.',
        "This doesn't apply when retaliating.",
      ],
      m: 'f',
      r: 'a',
      dn: 'Charged this activation: Lethal 5+.',
      ap: [['f', 'a', 'leth', 5]],
    },
    'Rally the Flock': {
      k: 'Sermon operatives: free Dash or Fall Back (max. 3") towards the ORATOR. Not in TP 1.',
      du: 'Immediately.',
      no1: 1,
      e: [
        'Each of your Sanctifiers benefiting from the SERMON, other than the ORATOR, can immediately perform a free Dash or Fall Back action. When falling back, it moves no more than 3". You choose the order, for each operative individually.',
        'Each one that moves must end closer to the ORATOR and visible to it (either way).',
        'Cannot be used in the first Turning Point.',
      ],
      x: 'Your Sanctifiers within 3" of the ORATOR benefit from the SERMON (within 6" if the ORATOR is a Confessor).',
    },
    Rosarius: {
      k: 'Ignore the damage of one normal success.',
      w: 'When an attack dice inflicts normal damage on a Sanctifier.',
      e: ['Ignore that damage.'],
      m: 'sf',
      r: 'd',
      dn: 'Ignore the damage of one normal success.',
    },
    'Ardent Eradication': {
      k: 'Re-roll any of your attack dice against an enemy operative within 3" of the ORATOR (6" if a Confessor).',
      w: 'After rolling the attack dice of a Sanctifier shooting or fighting an enemy operative within 3" of the ORATOR (within 6" if the ORATOR is a Confessor).',
      e: ['You can re-roll any of your attack dice.'],
      m: 'sf',
      r: 'a',
      dn: 'Target near the ORATOR: re-roll any attack dice.',
    },
    'Redeemed Through Fire': {
      k: 'When a Sanctifier with a Blaze weapon is incapacitated: each enemy operative visible to and within 2" gains a Blaze token.',
      w: 'When a Sanctifier with a Blaze weapon is incapacitated, before it is removed.',
      e: ['Each enemy operative visible to and within 2" of it gains one of your Blaze tokens if it doesn\'t already have one.'],
    },
    'Unwavering Devotion': {
      k: 'Another Sanctifier visible to and within 3" becomes the target instead of the ORATOR or Miraculist.',
      w: 'When the ORATOR or Miraculist is selected as the target of a shot or as the enemy operative in a fight.',
      e: [
        'Another Sanctifier (not Confessor, Miraculist or ORATOR) visible within 3" of the first becomes the target or enemy operative instead, even if it wouldn\'t otherwise be valid.',
        'In a fight, it counts as within control range for this action.',
        'When shooting, it is only in cover or obscured if the original target was.',
        'No effect against shots with Blast or Torrent weapons.',
      ],
      m: 'sf',
      r: 'd',
      dn: 'Another Sanctifier within 3" becomes the target instead.',
    },
  },
  MOM: {
    Rosarius: { at: 'res strike', if: () => (atkNum('normal') ? '' : 'Only against Normal Dmg') },
    'Ardent Eradication': { at: 'atk roll', by: 'a', bar: 1 },
    'Redeemed Through Fire': { at: 'inc', op: (o, s) => ((tplOf(s, o) || {}).wp || []).some(w => /\bBlaze\b/.test(w[6] || '')) },
    'Unwavering Devotion': { at: 'target', by: 'd', if: () => atkDevotion() },
  },
  SPCOND: {
    'Zealous Persecution': (s, o) => {
      const a = g().act;
      return a && a.s === s && a.id == o.id && !a.ca && didAct(a, 'chg') ? '' : 'it fights after a Charge in the same activation';
    },
    'The Emperor Protects': (s, o) => fxSerm(s, o),
    'Fervent Brawl': (s, o) => fxSerm(s, o),
  },
  SPTXT: {
    'Zealous Persecution': 'its melee weapons have Lethal 5+',
    'The Emperor Protects': 're-roll any defence dice of one result',
    'Fervent Brawl': 'its melee weapons have Ceaseless',
  },
  FEX: {
    'Sanctification Orbs': [
      'Once per TP, a Sanctifier (not Cherub, Death Cult Assassin or Miraculist) can perform the <b>Sanctification Orb (1AP)</b> action: select an enemy operative visible within 6". It and each other enemy operative within 1" of it takes a doused test: D6, on a 3+ it gains one of your Doused tokens.',
      "When a Sanctifier shoots an enemy operative with your Doused token with a Blaze weapon, the weapon has Seek. Then the token is removed, even if Seek wasn't needed.",
      'Not while within control range of an enemy operative.',
    ],
    'Purity Seals': [
      'Once per TP, when a Sanctifier shoots or fights and you have two or more fails: discard one of them and retain another as a normal success.',
    ],
    'Ecclesiarchy Texts': [
      "In the Ready step of each Strategy phase, roll 3D6: if the result is less than your ORATOR's remaining wounds, you gain 1CP.",
      "This happens before the Gambit step. Without a valid ORATOR, e.g. in the first TP, it isn't possible.",
    ],
    'Imperial Cult Symbols': [
      'Once per TP, when a Sanctifier benefiting from the SERMON is shot at, when collecting defence dice.',
      'One critical success retained by the attacker becomes a normal success. Weapon rules already resolved, such as Piercing Crits, still apply.',
    ],
  },
  UACT: {
    cher: [['ince', 'Incentivise']],
    dca: [['tas', 'Trained Assassin']],
    salv: [['med', 'Medikit']],
  },
  UTX: {
    ince: 'SUPPORT. One other friendly Sanctifier visible to and within 2" (excluding Confessor, Death Cult Assassin, Miraculist and ORATOR) adds 1 to its APL stat until the end of its next activation. Not within enemy control range.',
    tas: 'Change the order of this operative. Not within enemy control range.',
    med: 'One friendly Sanctifier within its control range regains up to 2D3 lost wounds. Not within enemy control range.',
  },
  HARM: {
    redm: {
      n: 'Redeemed Through Fire',
      t: 'Each enemy operative visible to and within 2" of it gains a Blaze token.',
      who: 'foe',
      many: 1,
      hit: (p, s, o) => (harmTok(s, o, 'blaze') ? 'Blaze token' : 'already has a Blaze token'),
    },
  },
  LASTACT: {
    'Imperial Cult Devotion': {
      team: 'sanctifiers',
      tok: 'icd',
      by: (s, o) => g().ops[s].find(x => x.tpl === 'reli' && (x === o || inKz(x)) && !tokUsed(x, 'icd')),
      if: (s, o) => o.st === 'R',
      no: ['fgt'],
      t: (o, by) => (by === o ? '' : `Is it visible to and within 6" of ${by.name}? Then it`),
    },
  },
  XR: {
    Blaze: 'If you inflict damage with any critical successes, the target gains a Blaze token (D3 damage whenever it is activated).',
    Twin: 'Shoot at up to two different valid targets, one after the other. Roll separately for each.',
  },
  RRPLOY: {
    'Ardent Eradication': ['ard', 'sanctifiers'],
  },
  FREEFX: {
    'Ministorum Sermon': [['s', 'd', { red4: 1 }], ['f', 'ad', { red4: 1 }]],
    'sanctifiers:Purity Seals': [['sf', 'a', { seal: 1 }]],
    'Imperial Cult Symbols': [['s', 'd', { sym: 1 }]],
    'The Emperor Protects': [['s', 'd', { rr: ['emp', 'val'] }]],
    Rosarius: [['s', 'd', { fx: 'ros' }], ['f', 'ad', { fx: 'ros' }]],
    'Ardent Eradication': [['sf', 'a', { rr: ['ard', 'any'] }]],
    'Bladed Stance': [['f', 'ad', { bs: 1 }]],
    'Schola Progenium Disciplinarian': [['s', 'a', { noinj: 1 }], ['f', 'ad', { noinj: 1 }]],
    'Spread the Word': [['s', 'a', { wr: { sev: 1 } }], ['f', 'ad', { wr: { sev: 1 } }]],
    'Fanatical Retribution': [['f', 'ad', { 'op:pers': 1 }]],
    'Conversion Field': [['s', 'd', { sv: 1 }]],
  },
  hooks: {
    gambit: sermGambit,
    say(a, o) {
      if (!isT(a.s, 'sanctifiers') || a.ca) return [];
      const r = frOrator(a.s);
      return ['<b>Sermon:</b> if activated within 3" of the ORATOR (6" if it\'s the Confessor), it benefits from the SERMON until the end of the activation.' + (r ? ' ORATOR: ' + esc(r.name) + '.' : '')];
    },
    /* for the active operative of the opponent, whoever it is: also NPOs and Nemeses */
    foe: (a, o) =>
      foeSides(a.s, a.ctrl)
        .filter(s => isT(s, 'sanctifiers'))
        .map(s => {
          const has = k => alive(s).find(x => x.tpl === k),
            cf = has('conf');
          return (
            (cf && !tokUsed(cf, 'decl') ? `<div class="row nwr" style="margin:0 0 8px"><button data-a="f:cd" data-s="${s}">Roll Commanding Declamation (${esc(pname(s))})</button>${nib('Commanding Declamation', s)}</div>` : '') +
            (has('drill') && !o.nem && frApl(a, o) > o.apl ? '<p class="hint"><b>Null Skull:</b> within 4" of the Drill Abbot its APL cannot be added to.</p>' : '')
          );
        })
        .join(''),
    rule(side, o, k) {
      const f = D().mode === 'fight';
      if (k === 'leth' && f && !side && zealOn()) return 5;
      return o && ((k === 'sev' && o.tpl === 'miss' && dOpt(side).stw) || (k === 'rel' && o.tpl === 'st' && f && dOpt(side).rts)) ? 1 : 0;
    },
    notes: (side, o, w) => [
      D().mode === 'shoot' && !side && frDoused() && !w.r.seek && ['Doused token', 'Weapons with Blaze have Seek; the token is removed after this action'],
      o && o.tpl === 'miss' && dOpt(side).stw && !w.r.sev && ['Spread the Word of the God-Emperor', 'Weapons have Severe'],
      o && o.tpl === 'st' && D().mode === 'fight' && dOpt(side).rts && !w.r.rel && ['Rooftop Stalker', 'Melee weapons have Relentless'],
    ].filter(Boolean),
    hide: c => (abO(1, 'cher') && c.tord === 'C' && c.cover !== 'none' && !c.near2 ? ['Cherub', 'With a Conceal order and in cover it cannot be selected as a valid target (except within 2")'] : null),
    hitBy: frDry,
    options(w) {
      const s = D().ds;
      if (!w || noFac(w) || !isT(s, 'sanctifiers')) return '';
      const r = frOrator(s);
      return `<p class="hint">${r ? 'ORATOR: ' + esc(r.name) : 'No ORATOR selected yet.'}</p>`;
    },
    box: sanBox,
    boxSay: (w, o) => [SANSAY[o.tpl] && SANSAY[o.tpl](w, D().mode === 'shoot')].filter(Boolean),
    ticked(s, o, O) {
      if (!isT(s, 'sanctifiers')) return;
      if (sermSelf(s, o)) O.red4 = true;
      if (o.tpl === 'drill') O.sch = true;
    },
    tick: s => (isT(s, 'sanctifiers') ? [['red4', 'Sermon active: Dmg of 4+ reduced by 1']] : []),
    rd(s) {
      const o = isT(s, 'sanctifiers') && eqHas(s, 'Ecclesiarchy Texts') && frOrator(s);
      return o ? [{ k: 'tx' + s, s, n: 'Ecclesiarchy Texts', info: 'fe|sanctifiers|Ecclesiarchy Texts', o }] : [];
    },
  },
});
/* a Sanctifier shoots an operative with a Doused token with a Blaze weapon */
function frDoused() {
  const d = D(),
    o = dOp(1);
  return !!(d.mode === 'shoot' && isT(d.as, 'sanctifiers') && (d.aw.x || []).includes('Blaze') && o && o.tok && o.tok.doused);
}
/* using a weapon with Blaze against an operative removes its Doused token, whether it hit or not */
function frDry(o, s, w) {
  if (!isT(s, 'sanctifiers') || !(w.x || []).includes('Blaze') || !o.tok.doused) return;
  o.tok.doused = 0;
  log(o.name + ' loses Doused');
}
function frOrator(s) {
  const G = g();
  const id = G && G.orator && G.orator[s];
  return id ? G.ops[s].find(o => o.id == id && !o.inc) : null;
}
/* benefits from the SERMON at any place: the ORATOR itself and the Missionary with a holy relic */
const sermSelf = (s, o) => !!o && ((frOrator(s) || {}).id == o.id || (o.tpl === 'miss' && /Holy relic/.test((o.lo || []).join())));
/* fighting after a Charge in this activation */
const zealOn = () => {
  const a = frActOf();
  return !!a && !a.ca && D().mode === 'fight' && didAct(a, 'chg') && ployDice(0, 'sanctifiers', 'Zealous Persecution');
};
/* Ministorum Sermon: which operative is the ORATOR */
function sermGambit(s) {
  if (!isT(s, 'sanctifiers')) return '';
  const al = alive(s).filter(isTeamOp),
    conf = al.find(o => o.tpl === 'conf'),
    r = frOrator(s),
    opts = conf ? [conf] : al;
  return `<div class="box"><h3 style="color:${col(s)}">${esc(pname(s))}: Ministorum Sermon</h3><p class="sm">STRATEGIC GAMBIT: select one friendly operative to be the ORATOR. If the Confessor hasn't been incapacitated, you must select it. Lasts until you use this gambit again.</p><div class="acts">${opts.map(o => `<button data-a="f:ora" data-s="${s}" data-id="${o.id}" class="${r && r.id == o.id ? 'done' : ''}">${esc(o.name)}</button>`).join('')}</div><p class="hint">${r ? 'ORATOR: ' + esc(r.name) : 'No ORATOR selected yet.'}</p></div>`;
}
/* boxes to tick below the dice (operative o, side w), and what the players apply themselves */
function sanBox(w, o, s) {
  const d = D(),
    shoot = d.mode === 'shoot',
    T = isT(s, 'sanctifiers'),
    has = k => alive(s).some(x => x.tpl === k),
    it = [];
  if (o && o.tpl === 'miss') it.push(['stw', 'More than 6" from other friendly operatives (Spread the Word of the God-Emperor): Severe']);
  if (o && o.tpl === 'st' && !shoot) it.push(['rts', 'Rooftop Stalker: dropped from Vantage terrain (2"+ high) this activation, or the enemy operative is on it (Relentless)']);
  if (w && shoot && T && has('salv')) it.push(['cvf', `Conversion Field: shooter more than 6" away${o && o.tpl === 'salv' ? '' : ', target within 6" of the Salvationist'} (Save improved by 1)`]);
  if (T && has('drill') && (w ? d.cond.injD : d.cond.injA)) it.push(['sch', 'Within 6" of the Drill Abbot: ignore injury']);
  return it;
}
const SANSAY = {
  miss: () => '<b>Holy Relic:</b> if equipped with a holy relic, it always benefits from the SERMON.',
  prea: () => '<b>Defend the Faith:</b> while it controls an objective marker it benefits from the SERMON.',
  cher: (w, sh) => w && sh && !atkFar() && '<b>Cherub:</b> with a Conceal order and in cover it cannot be selected as a valid target (except within 2").',
  dca: (w, sh) => !sh && '<b>Bladed Stance:</b> can resolve one of its successes before the normal order; that success must block.',
  pers: (w, sh) => !sh && '<b>Fanatical Retribution:</b> if incapacitated during the Fight action, it can strike with one of its unresolved successes before it is removed.',
};

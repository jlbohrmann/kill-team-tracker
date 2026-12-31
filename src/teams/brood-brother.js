/* teams/brood-brother: Brood Brothers: datacards, ploys, equipment; Crossfire tokens, Broodcoven (Magus, Primus, Patriarch: activated twice), Explosives, Jam, Mental Onslaught, Mind Control, Mastermind */
const BBCOV = ['bbma', 'bbpa', 'bbpr'],
  BBBAY = ['Bayonet', 'M', 3, 4, 2, 3, ''],
  BBLAS = ['Lasgun', 'R', 4, 4, 2, 3, ''],
  BBGUARD = ['bbco', 'bbag', 'bbgu', 'bbic', 'bbkn', 'bbmd', 'bbsa', 'bbsn', 'bbtr', 'bbve', 'bbvo'];
const bbOp = (k, n, wp, ab, x) => Object.assign({ k, n, apl: 2, mv: 6, sv: 5, w: 7, base: 25, wp, ab }, x);
const bbCv = (k, n, wp, ab, x) => Object.assign({ k, n, apl: 3, mv: 6, sv: 4, w: 9, base: 32, wp, ab }, x);
addTeam('brood-brother', {
  ctl: [{ n: 'Cult Icon', own: 1, d: 4, at: s => ctlAt(s, ['bbic']) }],
  data: {
    arch: ['Infiltration', 'Security'],
    about: 'Soldiers corrupted by a Genestealer Cult. They mark enemies with Crossfire tokens for later re-rolls, and can bring a Magus, a Primus or even the Patriarch.',
    size: 13,
    cnt: { bbma: 2, bbpr: 2, bbpa: 3, bbfa: 0.5 },
    sel: '1 Commander, 9 operatives (Agitator, Gunner, Iconward, Knife Fighter, Medic, Sapper, Sniper, Trooper, Veteran, Vox-operator) and 3 more selections: two Psychic Familiars (one selection together), Magus or Primus (two), Patriarch (three), Trooper, or a ploy for 0CP. Only Troopers more than once, no more than one Broodcoven operative (Magus, Primus, Patriarch), and no more than three Gunners and Snipers combined.',
    ploy0: { max: 3, t: 'one of the 3 additional selections' },
    grp: [
      [BBCOV, 1, 'no more than one of Magus, Primus and Patriarch'],
      [['bbgu', 'bbsn'], 3, 'no more than three Gunners and Snipers combined'],
    ],
    legal: (R, own, i) => {
      const n = k => R.filter(r => r.tpl === k).length,
        x = sum(R.map(r => ({ bbma: 2, bbpr: 2, bbpa: 3, bbfa: 0.5 }[r.tpl] || 0))) + free0(i).length;
      return [n('bbfa') === 1 && ['Psychic Familiars: two of them or none', 0], x > 3 && [`no more than 3 additional selections (Broodcoven, Familiars, ploys for 0CP), here ${x}`, 0]].filter(Boolean);
    },
    ops: [
      bbOp(
        'bbco',
        'Brood Brother Commander',
        [
          ['Bolt pistol', 'R', 4, 3, 3, 4, 'Range 8"'],
          ['Drum-fed autogun', 'R', 4, 3, 2, 3, 'Ceaseless'],
          ['Laspistol', 'R', 4, 3, 2, 3, 'Range 8"'],
          ['Bayonet', 'M', 3, 3, 2, 3, ''],
          ['Chainsword & claw', 'M', 4, 3, 4, 5, 'Balanced, Rending'],
          ['Power weapon & claw', 'M', 4, 3, 4, 6, 'Balanced, Lethal 5+'],
        ],
        [['Coordinate', 'STRATEGIC GAMBIT if it is in the killzone: one enemy operative gains one of your Crossfire tokens.']],
        { w: 8, lead: 1, must: 1, lo: [[['Bolt pistol'], ['Chainsword & claw']], [['Drum-fed autogun'], ['Bayonet']], [['Laspistol'], ['Power weapon & claw']]] },
      ),
      bbOp('bbag', 'Brood Brother Agitator', [['Shock maul', 'M', 4, 4, 4, 4, 'Shock']], [
        ['Devoted', 'Once per Turning Point, when it fights or retaliates: ignore the damage of one normal success.'],
        ['Psiren Caster', 'When one of your operatives shoots, fights or retaliates against an enemy operative within 6" of the Agitator: re-roll one attack dice.'],
      ]),
      bbOp(
        'bbgu',
        'Brood Brother Gunner',
        [
          ['Flamer', 'R', 4, 2, 3, 3, 'Range 8", Saturate, Torrent 2"'],
          ['Grenade launcher (frag)', 'R', 4, 4, 2, 4, 'Blast 2"'],
          ['Grenade launcher (krak)', 'R', 4, 4, 4, 5, 'Piercing 1'],
          ['Meltagun', 'R', 4, 4, 6, 3, 'Range 6", Devastating 4, Piercing 2'],
          ['Plasma gun (standard)', 'R', 4, 4, 4, 6, 'Piercing 1'],
          ['Plasma gun (supercharge)', 'R', 4, 4, 5, 6, 'Hot, Lethal 5+, Piercing 1'],
          BBBAY,
        ],
        [],
        { slots: 3, lo: [[['Flamer', 'Grenade launcher', 'Meltagun', 'Plasma gun']]], loMax: ['Flamer', 'Grenade launcher', 'Meltagun', 'Plasma gun'].map(n => [[n], 1, `only one Gunner with the ${n.toLowerCase()}`]) },
      ),
      bbOp('bbic', 'Brood Brother Iconward', [['Large knife', 'M', 4, 4, 3, 5, '']], [
        ['Cult Icon', 'When determining control of a marker within 4" of it, the total APL of your operatives there is 1 higher, if at least one of them contests it. This is not a change to an APL stat.'],
        ['Broodmind Devotion', 'Once per Turning Point, when a ready BROODGUARD operative is incapacitated while visible to and within 6" of it: before it is removed, it can perform one free 1AP action (not Fight or Explosives), and its order can change. Not together with Medic! for the same operative.'],
      ]),
      bbOp('bbkn', 'Brood Brother Knife Fighter', [['Poisoned fighting knives', 'M', 4, 3, 3, 4, 'Ceaseless, Lethal 5+']], [
        ['Assassin', 'It can perform the Charge action with a Conceal order.'],
        ['Counterattack', 'When it fights or retaliates, each normal success that your opponent resolves inflicts 1 damage on the enemy operative.'],
      ]),
      bbOp('bbmd', 'Brood Brother Medic', [BBLAS, BBBAY, ['Gene-needler', 'M', 1, 4, 5, 7, 'Lethal 5+, Limited 1']], [
        ['Medic!', 'The first time in each Turning Point that another of your operatives (not the Patriarch) would be incapacitated while visible to and within 3" of it, and neither is within control range of an enemy operative: it stays in play with 1 wound and can then perform a free Dash that ends within control range of the Medic. Both have −1 APL until the end of their next activations. If it was its activation, that ends. Not if the Medic is incapacitated or a target of that Shoot action.'],
        ['Medikit (1AP)', 'One of your operatives (not the Patriarch) within its control range regains up to 2D3 lost wounds, but not one that was saved by Medic! in this Turning Point. Not within enemy control range.'],
      ]),
      bbOp('bbsa', 'Brood Brother Sapper', [['Demolition charge', 'R', 4, 3, 4, 6, 'Range 3", Blast 2", Heavy (Reposition only), Limited 1, Piercing 1, Saturate'], BBBAY], [
        ['Final Defiance', 'When it is incapacitated, it can perform a free Explosives action before it is removed.'],
        ['Grenadier', 'It can use frag and krak grenades without using up those of the equipment, with a Hit stat 1 better.'],
        ['Explosives (1AP)', 'Twice per battle. The first time place your Explosives marker within its control range. The second time each operative within 2" of that marker suffers 2D6 damage (roll separately), unless Heavy terrain is wholly intervening. Not within enemy control range, and not in the same activation as Charge, Dash or Fall Back.'],
      ], { gren: ['frag', 'krak'] }),
      bbOp('bbsn', 'Brood Brother Sniper', [
        ['Sniper rifle (concealed)', 'R', 4, 2, 3, 3, 'Devastating 3, Heavy, Silent, Concealed Position'],
        ['Sniper rifle (mobile)', 'R', 4, 3, 3, 4, ''],
        ['Sniper rifle (stationary)', 'R', 4, 2, 3, 3, 'Devastating 3, Heavy'],
        ['Fists', 'M', 3, 4, 2, 3, ''],
      ], [['Concealed Position', 'The concealed profile can only be used for its first Shoot action of the battle.']]),
      bbOp('bbtr', 'Brood Brother Trooper', [BBLAS, BBBAY], [['Group Activation', 'When it is expended, you activate another ready Trooper before your opponent, if there is one. Never more than two in succession.']], { multi: 1, grpA: 1 }),
      bbOp('bbve', 'Brood Brother Veteran', [['Combat shotgun (close range)', 'R', 4, 3, 4, 4, 'Range 6"'], ['Combat shotgun (long range)', 'R', 4, 5, 2, 2, ''], ['Bayonet & claw', 'M', 3, 4, 2, 3, 'Balanced']], [
        ['Resilient', 'Normal Dmg of 3 or more inflicts 1 less damage on it.'],
        ['Bodyguard', 'Unquestioning Loyalty costs 0CP if the Veteran takes the attack.'],
      ]),
      bbOp('bbvo', 'Brood Brother Vox-operator', [BBLAS, BBBAY], [
        ['Signal (1AP)', 'SUPPORT. One other BROODGUARD operative visible to and within 6" of it: +1 APL until the end of its next activation. Not within enemy control range.'],
        ['Jam (1 or 2AP)', 'Once per Turning Point. One ready enemy operative that is a valid target for it, or only visible to it for 1 additional AP. Roll a D6: it cannot be activated or perform actions until its player has completed that many other activations, or it is the last one. Not within enemy control range.'],
      ]),
      bbOp('bbfa', 'Psychic Familiar', [['Claws', 'M', 3, 4, 2, 3, 'Rending']], [
        ['Small', 'It can only use its own weapon and no unique actions. With a Conceal order and in cover it is never a valid target, except within 2". Its Fall Back costs 1 less AP.'],
        ['Elusive', 'It can perform mission actions within control range of an enemy operative. It can move through enemy operatives and within their control range, and leave it with a Charge.'],
        ['Group Activation', 'When it is expended, you activate the other ready Psychic Familiar before your opponent.'],
      ], { w: 3, slots: 2, grpA: 1, solo: 1 }),
      bbCv('bbma', 'Magus', [['Autopistol', 'R', 4, 4, 2, 3, 'Range 8"'], ['Bio dagger', 'M', 2, 4, 3, 6, 'Lethal 4+'], ['Force stave', 'M', 4, 4, 4, 6, 'PSYCHIC, Shock']], [
        ['Spiritual Leader', 'STRATEGIC GAMBIT if it is in the killzone. Select one until the end of the Turning Point or until the Magus is incapacitated: your operatives ignore all changes from being injured, or they ignore all changes to their APL stats.'],
        ['Telepathic Overload (1AP)', 'PSYCHIC. One enemy operative that is a valid target for it: −1 APL until the end of its next activation. Not within enemy control range.'],
        ['Mental Onslaught (1AP)', 'PSYCHIC. One enemy operative that is a valid target for it suffers 2 damage, or 4 within 6". Then roll a D6: a result above its APL stat inflicts the same damage again. Go on until the result is not higher, it is incapacitated, or this action has inflicted 8 damage. Not within enemy control range.'],
      ]),
      bbCv('bbpa', 'Patriarch', [['Claws', 'M', 5, 3, 5, 6, 'Relentless, Rending']], [
        ['Alpha Predator', 'When it is shot at, Piercing is ignored. It can be activated twice in each Turning Point as long as it has AP left. In total it cannot spend more than 4AP or move more than 9" per Turning Point.'],
        ['Monster', 'It can only use its own weapons and the unique actions Into Shadow and Mind Control. With a Conceal order it cannot use Light terrain for cover when a valid target is selected; its cover save stays.'],
        ['Into Shadow (1AP)', 'Change its order. Not within enemy control range.'],
        ['Mind Control (2AP)', 'PSYCHIC. One enemy operative visible to and within 2" of it: both players roll a D6 and add the APL stat of their operative. If your total is higher, once per battle: it counts as your operative until the end of the activation. You can change its order, and it performs one free action, moving only with Dash (you choose the place, your opponent moves it). Not within control range of another enemy operative.'],
      ], { apl: 4, w: 21, base: 50, solo: 1 }),
      bbCv('bbpr', 'Primus', [['Scoped needle pistol (short range)', 'R', 4, 3, 2, 4, 'Range 8", Lethal 5+, Silent'], ['Scoped needle pistol (long range)', 'R', 4, 3, 2, 4, 'Silent'], ['Bonesword & toxin injector claw', 'M', 5, 3, 4, 5, 'Lethal 5+, Rending']], [
        ['Fist of the Patriarch', 'It can perform two Shoot actions or two Fight actions during its activation.'],
        ['Mastermind', 'Once per Turning Point, after the roll-off for the initiative, if it is in the killzone: add 1 to your result, or re-roll your dice if you did not have the initiative in the previous Turning Point. Each of the two once per battle.'],
        ['Conspire (1AP)', 'You gain 1CP. Once per Turning Point, not within enemy control range.'],
      ]),
    ],
    fac: [
      [
        'Crossfire',
        'When one of your operatives shoots or fights against an enemy operative and it is not incapacitated, it gains one of your Crossfire tokens after your attack dice are resolved. When your operatives shoot, fight or retaliate against an operative with such tokens, you can remove any of them: re-roll one attack dice for each.',
      ],
    ],
    ploys: [
      ['Pervasive', 'S', 'Once in each activation the first 2" of a climb up are free.'],
      ['Uprising', 'S', 'First attack after a change from Conceal to Engage: the Crossfire token comes before the attack.'],
      ['Embedded', 'S', 'Shot at with a cover save from Heavy terrain: one additional cover save.'],
      ['Cult Devotion', 'S', 'Incapacitated in a fight: with a success on a D6 it still strikes with one of its successes.'],
      ['Ruthless Coordination', 'F', 'Cover and obscured are determined from another one of your operatives.'],
      ['Unquestioning Loyalty', 'F', 'A BROODGUARD operative within 3" takes the attack for a LEADER.'],
      ['Idolisation', 'F', 'Near a LEADER or the Iconward: one fail becomes a normal success, or a normal success becomes critical.'],
      ['Insidious', 'F', 'Between two activations one operative performs a free Dash.'],
    ],
    eq: [
      ['Cult Talisman', 'Once per Turning Point, when one of your operatives (not the Patriarch) is shot at: one normal save counts as critical.', { tp: 1 }],
      ['Covert Guises', 'STRATEGIC GAMBIT in the first Turning Point: D3 BROODGUARD operatives wholly within your drop zone perform a free Reposition that ends wholly within 3" of it.'],
      ['Cult Knives', 'Your BROODGUARD operatives have a cult knife: Atk 3, Hit 4+, Dmg 3/4.'],
      ['Lookout', 'STRATEGIC GAMBIT: one enemy operative visible to one of your operatives gains one of your Crossfire tokens.'],
    ],
    xw: { 'f:Cult Knives': ['Cult knife', 'M', 3, 4, 3, 4, '', { ops: BBGUARD }] },
  },
  tokens: [
    { k: 'bbcf', n: 'Crossfire', t: 'When Brood Brothers shoot, fight or retaliate against it, they can remove tokens: re-roll one attack dice for each.', sym: 'aim', col: '#ff7d72', on: 'foe', c: 'R', bad: 1, lv: ['0', '1', '2', '3', '4', '5'] },
    { k: 'bbdev', n: 'Devoted', t: 'Used in this Turning Point.', sym: 'shield', col: '#ffd34d', on: 'own', op: ['bbag'], used: 1, tp: 1, c: 'A', ab: 1 },
    { k: 'bbbd', n: 'Broodmind Devotion', t: 'Used in this Turning Point.', sym: 'flag', col: '#c79bff', on: 'own', op: ['bbic'], used: 1, tp: 1, c: 'A', ab: 1 },
    { k: 'medic', n: 'Medic!', t: 'Not again before the next Turning Point.', sym: 'cross', col: '#ff7d72', on: 'own', op: ['bbmd'], used: 1, tp: 1, c: 'A', ab: 1 },
    { k: 'bbgn', wp: 'Gene-needler', n: 'Gene-needler', t: 'Limited 1: this weapon cannot be used again in this battle.', sym: 'GN', col: '#a5d64c', on: 'own', op: ['bbmd'], used: 1, c: 'W', ab: 1 },
    { k: 'bbdc', wp: 'Demolition charge', n: 'Demolition Charge', t: 'Limited 1: this weapon cannot be used again in this battle.', sym: 'DC', col: '#ffb36b', on: 'own', op: ['bbsa'], used: 1, c: 'W', ab: 1 },
    { k: 'scr', f: 'scr', n: 'Jam', t: 'It cannot be activated until its player has completed this many other activations, or it is the last one.', sym: 'radio', col: '#9fd0ff', on: 'foe', c: 'A', bad: 1, lv: ['0', '1', '2', '3', '4', '5', '6'] },
    { k: 'bbmc', n: 'Mind Control', t: 'Its second effect was used in this battle.', sym: 'MC', col: '#c79bff', on: 'own', op: ['bbpa'], used: 1, c: 'A', ab: 1 },
    { k: 'bbp2', n: 'Alpha Predator', t: 'It was activated once in this Turning Point and stays ready for a second activation.', sym: 'II', col: '#ffd34d', on: 'own', op: ['bbpa'], c: 'A', get: (s, o) => o.st === 'R' && bbAP(o) > 0 },
    eqTok('bbta', 'Cult Talisman', 'eye', '#c79bff'),
  ],
  markers: [
    { k: 'bbex', n: 'Explosives Marker', sh: 'Explosives', t: 'The second Explosives action of the Sapper inflicts 2D6 damage on each operative within 2" of it.', sym: 'flame', col: '#ff9a4d', r: 2, ask: 1, h: 'within control range of the Sapper', on: s => bbX(s) === 1, info: 'ta|brood-brother|bbsa|2' },
  ],
  PLOYX: {
    Pervasive: { k: 'Once in each activation the first 2" of a climb up are free.', e: ['During the activation of each of your operatives, you can ignore the first vertical distance of 2" that it moves during one climb up.'] },
    Uprising: {
      k: 'The first target after a change from Conceal to Engage gains its Crossfire token at once.',
      e: [
        'The first time each of your operatives shoots or fights in its activation, if its order was changed from Conceal to Engage at the start of that activation: the target gains one of your Crossfire tokens as soon as it is selected, instead of after your attack dice are resolved.',
        'No effect if the operative was activated within control range of an enemy operative. Not more than once per activation.',
      ],
    },
    Embedded: {
      k: 'Shot at with a cover save from Heavy terrain: one additional cover save.',
      e: ['Until the end of the TP, whenever an enemy operative shoots one of your operatives and you can retain any cover saves from Heavy terrain, you can retain one additional cover save.'],
      m: 's',
      r: 'd',
      dn: 'In cover of Heavy terrain: one additional cover save.',
    },
    'Cult Devotion': {
      k: 'Incapacitated in a fight, an operative can still strike once if a D6 is a success.',
      e: [
        'Until the end of the TP, whenever one of your operatives (not the Patriarch) is incapacitated while fighting or retaliating and you have unresolved successes: roll a D6, compared with the Hit stat of its weapon, no re-roll.',
        'Normal success: strike with one of your unresolved normal successes. Critical success: with any of them.',
        'Then it is removed.',
      ],
      m: 'f',
      r: 'ad',
      dn: 'Incapacitated with successes left: a successful D6 allows one more strike.',
    },
    'Ruthless Coordination': {
      k: 'Intervening terrain for cover and obscured is determined from another one of your operatives.',
      w: 'When selecting a valid target for one of your operatives.',
      e: [
        'Until the end of the action visibility is determined as normal. But intervening terrain (for cover and obscured) can be determined from another one of your operatives: the shooter and the target are both visible to it, and it is not within control range of an enemy operative.',
        'The shooter does not gain the other benefits of Vantage terrain if that operative is on it.',
      ],
      m: 's',
      r: 'a',
      dn: 'Set cover and obscured as seen from the other operative.',
    },
    'Unquestioning Loyalty': {
      k: 'A BROODGUARD operative takes the attack for a LEADER.',
      w: 'When a LEADER is selected as the target of a shot or to be fought against, not with Blast or Torrent.',
      e: ['Select another BROODGUARD operative (not the LEADER) visible to and within 3" of the LEADER. It becomes the target instead, even if it could not be selected as normal.', 'In a fight it counts as within control range of the attacker. When it is shot at, it is only in cover or obscured if the LEADER was.', 'With a Magus, Primus or Patriarch in the kill team, that operative is the LEADER, not the Commander.'],
      m: 'sf',
      r: 'd',
    },
    Idolisation: {
      k: 'One fail becomes a normal success, or one normal success becomes a critical one.',
      w: 'After rolling the attack dice of one of your operatives (not a LEADER) within 6" of a LEADER or the Iconward, also when it retaliates.',
      e: ['Retain one of your fails as a normal success instead of discarding it, or one of your normal successes as a critical success.'],
      m: 'sf',
      r: 'ad',
      dn: 'One fail becomes normal, or one normal success critical.',
    },
    Insidious: {
      k: 'One operative performs a free Dash.',
      w: 'After an activation, before the next one. Not in the first Turning Point.',
      e: ['One of your operatives can perform a free Dash action, as long as it is not a valid target for enemy operatives when it starts and when it ends that action.'],
    },
  },
  MOM: {
    'Ruthless Coordination': { at: 'aim', by: 'a', m: 's' },
    'Unquestioning Loyalty': {
      at: 'target',
      by: 'd',
      if: () => (!dOp(1) || !bbLead(D().ds, dOp(1)) ? 'Only for a LEADER' : D().mode === 'shoot' && (rl(D().aw, 'blast') || rl(D().aw, 'tor')) ? 'Not against Blast or Torrent' : atkSwap('Unquestioning Loyalty').length ? '' : 'No other BROODGUARD operative left'),
    },
    Idolisation: {
      at: 'atk roll',
      by: 'e',
      if: (a, o, s) => {
        const i = a.s === s ? 0 : 1,
          x = dOp(i),
          R = D().res,
          A = R && evalAtk(i, i ? R.b : R.a);
        return !x || bbLead(s, x) ? 'Not for a LEADER' : !ownOps(s).some(y => y.tpl === 'bbic' || bbLead(s, y)) ? 'No LEADER or Iconward in the killzone' : A && A.N + A.F > 0 ? '' : 'No dice to change';
      },
    },
    Insidious: { at: 'any', if: s => (g().act ? 'After an activation' : g().tp < 2 ? 'Not in the first Turning Point' : ownOps(s).length ? '' : 'Nobody in the killzone') },
  },
  FEX: {
    'Cult Talisman': ['Once per TP, when one of your operatives (not the Patriarch) is shot at, after rolling the defence dice:', 'retain one of your normal successes as a critical success instead.'],
    'Covert Guises': ['Roll a D3 after this equipment was revealed.', 'STRATEGIC GAMBIT in the first TP: up to that many BROODGUARD operatives wholly within your drop zone perform a free Reposition action. It has to end wholly within 3" of your drop zone.'],
    'Cult Knives': ['Your BROODGUARD operatives have this melee weapon:', '<b>Cult knife</b>: Atk 3, Hit 4+, Dmg 3/4.'],
    Lookout: ['STRATEGIC GAMBIT: one enemy operative visible to one of your operatives gains one of your Crossfire tokens.'],
  },
  UACT: {
    bbsa: [['bbxp', 'Explosives']],
    bbvo: [['bbsi', 'Signal'], ['bbjm', 'Jam'], ['bbj2', 'Jam (only visible)']],
    bbma: [['bbto', 'Telepathic Overload'], ['bbmo', 'Mental Onslaught']],
    bbpa: [['bbsh', 'Into Shadow'], ['bbmi', 'Mind Control']],
    bbpr: [['bbcs', 'Conspire']],
  },
  UTX: {
    bbxp: 'Twice per battle. The first time: place your Explosives marker within its control range. The second time: each operative within 2" of the marker suffers 2D6 damage (roll separately), unless Heavy terrain is wholly intervening. Not within control range of an enemy operative, and not in an activation with Charge, Dash or Fall Back.',
    bbsi: 'SUPPORT. One other BROODGUARD operative visible to and within 6" of it adds 1 to its APL stat until the end of its next activation. Not within control range of an enemy operative.',
    bbjm: 'One ready enemy operative that is a valid target for it. Roll a D6: until the end of the Turning Point it cannot be activated or perform actions until its player has completed that many other activations, or it is the last one. Once per Turning Point, not within control range of an enemy operative.',
    bbj2: '2AP. The same as Jam, but the ready enemy operative only has to be visible. Once per Turning Point, not within control range of an enemy operative.',
    bbto: 'PSYCHIC. One enemy operative that is a valid target for it has −1 APL until the end of its next activation. Not within control range of an enemy operative.',
    bbmo: 'PSYCHIC. One enemy operative that is a valid target for it suffers 2 damage, or 4 within 6". Then a D6: a result above its APL stat inflicts the same damage again. This goes on until the result is not higher, it is incapacitated, or 8 damage were inflicted. Not within control range of an enemy operative.',
    bbsh: 'Change its order. Not within control range of an enemy operative.',
    bbmi: '2AP. PSYCHIC. One enemy operative visible to and within 2" of it: both players roll a D6 and add the APL stat of their operative. If your total is higher, once per battle: you can change its order and it performs one free action as your operative; it can only move with Dash. Not within control range of another enemy operative.',
    bbcs: 'You gain 1CP. Once per Turning Point, not within control range of an enemy operative.',
  },
  UAX: {
    bbxp: {
      why: (a, o) => (bbX(a.s) > 1 ? 'only twice per battle' : ['chg', 'dash', 'fb'].filter(k => didAct(a, k)).map(k => 'not after ' + ACTN[k])[0] || ''),
      do: (a, o) => {
        const G = g(),
          n = bbX(a.s) + 1;
        (G.bbX = G.bbX || [0, 0])[a.s] = n;
        if (n === 1) return 'place the Explosives marker within its control range';
        harmAsk('bbxp', a.s, o);
        return 'the Explosives marker goes off and is removed';
      },
    },
    bbsi: { to: (a, o) => ownOps(a.s).filter(x => x !== o && bbGuard(x)), do: (a, o, x) => (aplUp(x, 'Signal'), `${x.name}: +1 APL`) },
    bbjm: { why: a => bbJamWhy(a), to: a => bbJam(a), do: (a, o, x) => bbJamDo(a, x) },
    bbj2: { why: a => bbJamWhy(a), to: a => bbJam(a), do: (a, o, x) => bbJamDo(a, x) },
    bbto: { to: a => foeOps(a.s, a.ctrl), do: (a, o, x) => (apeAdd(x, 'bbto'), `${x.name}: −1 APL until the end of its next activation`) },
    bbmo: { to: a => foeOps(a.s, a.ctrl), do: (a, o, x) => (abPend('tm', a.s, 'Mental Onslaught', '', { tq: 'bbmo', op: o.id, x: x.id, xs: sideOf(x), n: 0, d: 0 }), x.name) },
    bbsh: { do: (a, o) => ((o.order = o.order === 'E' ? 'C' : 'E'), `${ORDN[o.order]} order`) },
    bbmi: {
      near: 1,
      why: (a, o) => (tokUsed(o, 'bbmc') ? 'already used in this battle' : ''),
      to: a => foeOps(a.s, a.ctrl),
      do: (a, o, x) => (abPend('tm', a.s, 'Mind Control', '', { tq: 'bbmi', op: o.id, x: x.id, xs: sideOf(x) }), x.name),
    },
    bbcs: {
      why: a => (onceTP(a.s, 'bbcs') === g().tp ? 'once per Turning Point' : ''),
      do: a => {
        onceDo(a.s, 'bbcs');
        g().cp[a.s]++;
        return `1CP gained (${g().cp[a.s]})`;
      },
    },
  },
  APE: { bbto: ['Telepathic Overload', 'A'] },
  GRENS: { bbsa: 1 },
  HARM: {
    bbxp: { n: 'Explosives', i: 'ta|brood-brother|bbsa|2', t: 'Each operative within 2" of the Explosives marker suffers 2D6 damage, friendly ones too, unless Heavy terrain is wholly intervening.', who: 'all', many: 1, d: 6, dn: () => 2 },
  },
  LASTACT: {
    'Broodmind Devotion': {
      team: 'brood-brother',
      tok: 'bbbd',
      by: s => alive(s).concat(g().ops[s].filter(o => o.inc && !o.iq)).find(o => o.tpl === 'bbic' && !tokUsed(o, 'bbbd')),
      if: (s, o) => bbGuard(o) && o.st === 'R',
      no: ['fgt', 'ua:bbxp'],
      t: (o, by) => `If it is visible to and within 6" of ${by.name}, it`,
    },
    'Final Defiance': { team: 'brood-brother', by: (s, o) => o, if: (s, o) => o.tpl === 'bbsa' && bbX(s) < 2, only: ['ua:bbxp'], no: [], t: () => 'It' },
    'Mind Control': { team: 'brood-brother', ploy: 1, live: 1, ord: 1, no: ['rep', 'chg', 'fb'], t: () => 'one free action.' },
  },
  OPSQ: {
    'Covert Guises': { t: 'Up to D3 BROODGUARD operatives wholly within your drop zone perform a free Reposition action that ends wholly within 3" of your drop zone.', d3: 1, if: (s, o) => bbGuard(o), do: (s, o) => (posMove(o), 'free Reposition action') },
    Insidious: { t: 'Which operative performs the free Dash? It is not a valid target for enemy operatives when it starts and when it ends the action.', max: 1, do: (s, o) => (posMove(o), 'free Dash action') },
  },
  FREEFX: {
    'Psiren Caster': [['s', 'a', { rr: ['bbps', 'one'] }], ['f', 'ad', { rr: ['bbps', 'one'] }]],
    'brood-brother:Crossfire': [['s', 'a', { rr: ['bbc1', 'one'] }], ['f', 'ad', { rr: ['bbc1', 'one'] }]],
    Idolisation: { 'fail to normal': [['s', 'a', { f2s: 1 }], ['f', 'ad', { f2s: 1 }]], 'normal to critical': [['s', 'a', { n2c: 1 }], ['f', 'ad', { n2c: 1 }]] },
    'Cult Talisman': [['s', 'd', { fx: 'trans' }]],
  },
  rules: [
    { n: 'Psiren Caster', m: 's', r: 'a', if: c => !!opTpl(c.s, 'bbag'), ask: 'the enemy operative is within 6" of the Agitator', fx: { rr: ['bbps', 'one'] } },
    { n: 'Psiren Caster', m: 'f', r: 'ad', if: c => !!opTpl(c.s, 'bbag'), self: ['bbag'], ask: 'the enemy operative is within 6" of the Agitator', fx: { rr: ['bbps', 'one'] } },
    { n: 'Counterattack', m: 'f', r: 'ad', op: ['bbkn'], fx: { cnt1: 1 } },
    { n: 'Resilient', m: 's', r: 'd', op: ['bbve'], fx: { less: [3, 1] } },
    { n: 'Resilient', m: 'f', r: 'ad', op: ['bbve'], fx: { less: [3, 1] } },
    { n: 'Alpha Predator', m: 's', r: 'd', op: ['bbpa'], fx: { noprc: 1 } },
    { n: 'Monster', m: 's', r: 'd', op: ['bbpa'], if: c => c.d.cond.tord === 'C', fx: { fsl: 1 } },
    { n: 'Embedded', m: 's', r: 'd', ploy: 1, if: c => (c.d.cond || {}).cover === 'heavy', fx: { cov: 1 } },
    { n: 'Cult Devotion', m: 'f', r: 'ad', ploy: 1, if: c => !!c.o && c.o.tpl !== 'bbpa', fx: { fan6: 1 } },
    { n: 'Idolisation', m: 'sf', r: 'ad', fp: 'atk', fx: c => ({ f: { f2s: 1 }, c: { n2c: 1 } }[dFx('bbid' + c.side)] || {}) },
  ],
  gambits: [
    { k: 'bbcr', n: 'Coordinate', op: ['bbco'], t: 'Which enemy operative gains a Crossfire token?', pick: s => opPick(foeOps(s)), do: (s, v) => bbGain(g().ops.flat().find(x => x.id == v)) },
    { k: 'bblk', n: 'Lookout', if: s => eqHas(s, 'Lookout'), t: 'Which enemy operative visible to one of your operatives gains a Crossfire token?', pick: s => opPick(foeOps(s)), do: (s, v) => bbGain(g().ops.flat().find(x => x.id == v)) },
    { k: 'bbcg', n: 'Covert Guises', tp: [1], if: s => eqHas(s, 'Covert Guises'), t: 'D3 BROODGUARD operatives wholly within your drop zone perform a free Reposition that ends wholly within 3" of it.', lab: 'Select the operatives', do: s => opsAsk(s, 'Covert Guises') },
    {
      k: 'bbsl',
      n: 'Spiritual Leader',
      op: ['bbma'],
      t: 'Until the end of the Turning Point, or until the Magus is incapacitated, your operatives ignore:',
      pick: () => [
        ['i', 'Changes from being injured', 'also of their weapons'],
        ['a', 'Changes to the APL stat', 'raising it included'],
      ],
      do: (s, v) => {
        (g().bbS = g().bbS || [0, 0])[s] = v + g().tp;
        return v === 'i' ? 'changes from being injured are ignored' : 'changes to the APL stat are ignored';
      },
    },
  ],
  btns: [
    { k: 'bbnu', n: 'Uprising', tog: { on: a => a.bbNo, set: (a, o, s, v) => (a.bbNo = v ? 1 : 0) }, if: a => ployOn(a.s, 'Uprising') && wyChg(a) && !wyAtks(a), lab: 'Activated within control range of an enemy operative: no Uprising' },
  ],
  hints: [
    { n: 'Uprising', if: a => ployOn(a.s, 'Uprising') && wyChg(a) && !a.bbNo && !wyAtks(a), t: 'its first target gains the Crossfire token as soon as it is selected.' },
    { n: 'Pervasive', if: a => ployOn(a.s, 'Pervasive') && !a.ca, t: 'the first 2" of one climb up are free.' },
    { n: 'Alpha Predator', op: ['bbpa'], if: a => !a.ca, t: (a, o) => (bbAP(o) ? `second activation: ${bbAP(o)} of 4AP already spent. No more than 9" of movement in both together.` : 'with AP left it stays ready for a second activation. No more than 4AP and 9" of movement in both together.') },
    { n: 'Assassin', op: ['bbkn'], if: (a, o) => !a.ca && o.order === 'C', t: 'it can Charge with a Conceal order.' },
    { n: 'Elusive', op: ['bbfa'], t: 'it moves through enemy operatives, and mission actions are possible within their control range.' },
    { n: 'Mind Control', foe: 1, if: a => !!a.mc, t: 'this operative is controlled by the Patriarch for one free action.' },
  ],
  hooks: {
    ini: s => {
      const G = g();
      if (!isBb(s) || !opTpl(s, 'bbpr')) return null;
      const U = (G.bbM || [{}, {}])[s];
      if (Object.values(U).includes(G.tp)) return null;
      const L = [!U.p && ['p', 'add 1', d => d + 1], !U.r && G.tp > 1 && G.bbI != null && G.bbI !== s && ['r', 're-roll', () => d6()]].filter(Boolean);
      return L.length ? ['Mastermind', 'Each of the two once per battle.', L, k => (((G.bbM = G.bbM || [{}, {}])[s] = Object.assign({}, U, { [k]: G.tp })), 1)] : null;
    },
    endtp: () => (g().bbI = g().init),
    aplMax: (a, o) => (o.tpl === 'bbpa' && !a.ca && bbAP(o) > 0 ? [4 - bbAP(o)] : null),
    injIgn: (s, o) => (isBb(s) && isTeamOp(o) && bbS(s, 'i') ? 'Spiritual Leader' : ''),
    noApl: (a, o) => isBb(a.s) && isTeamOp(o) && bbS(a.s, 'a'),
    noAplUp: (a, o) => isBb(a.s) && isTeamOp(o) && bbS(a.s, 'a'),
    chgC: (a, o) => (o.tpl === 'bbkn' ? 'Assassin' : ''),
    cost: (a, k) => (k === 'bbj2' || k === 'bbmi' ? [2] : null),
    twice: (a, o, k) => k !== 'chg' && !a.ca && o.tpl === 'bbpr' && a.acts.filter(x => sameAct(x[0], k === 'sht' ? 'fgt' : 'sht')).length < 2,
    less: (a, o, k, c) => (o.tpl === 'bbfa' && k === 'fb' ? [Math.max(0, c - 1)] : null),
    actWhy: (a, o, k) => {
      if (o.tpl === 'bbsa' && /^(chg|dash|fb)$/.test(k) && didAct(a, 'ua:bbxp')) return 'not after Explosives';
      if (a.mc && /^(mis|op:|pick|place)/.test(k)) return 'not guided: enter it by hand for your side';
      return '';
    },
    start: (a, o) => {
      if (o.tpl === 'bbfa') a.misCr = 1;
    },
    acted: o => {
      const a = g().act;
      if (o.tpl !== 'bbpa' || !a || a.id != o.id || a.ca) return;
      const n = bbAP(o),
        ap = n + actAP();
      o.bbP = [g().tp, Math.max(ap, 0.1)];
      if (!n && ap < 4 && !o.inc) {
        o.st = 'R';
        log(`${o.name}: Alpha Predator, it stays ready (${4 - ap}AP left)`);
      }
    },
    hide: c => (!FRM && dOp(1) && dOp(1).tpl === 'bbfa' && isBb(D().ds) && c.tord === 'C' && c.cover !== 'none' && !c.near2 && !atkFar() && !areaOn() ? ['Small', 'With a Conceal order and in cover it cannot be selected as a valid target (except within 2")'] : null),
    aim: (a, t) => {
      if (t.more || !isBb(a.s) || a.bbNo || a.bbUp || !ployOn(a.s, 'Uprising') || !wyChg(a) || wyAtks(a) !== 1 || !dOp(1) || D().ds === a.s) return;
      a.bbUp = [t.i, dOp(1).id];
      bbGain(dOp(1));
    },
    shot: (att, o, as, ds) => att && isBb(as) && as !== ds && o.w && bbAfter(o),
    fought: (F, A0, D0) => A0 && D0 && isBb(D().as) && D().as !== D().ds && D0.w && bbAfter(D0),
    reroll: (grp, add, side, s) => {
      if (grp === 'd' || !isBb(s) || FRM || (side && D().mode === 'shoot')) return;
      const x = dOp(1 - side),
        n = +((x && x.tok) || {}).bbcf || 0,
        ru = ((D().res || {}).ru) || {};
      if (n) add('bbc' + [1, 2, 3, 4, 5, 6, 7, 8, 9].find(i => !ru[`${grp}:bbc${i}`]), 'Crossfire', 'one', `Remove one of ${n} Crossfire token${n > 1 ? 's' : ''} from it.`);
    },
    rrDone: (k, grp, s) => {
      if (!/^bbc\d$/.test(k) || !isBb(s) || FRM) return;
      const x = dOp(grp === 'a' ? 1 : 0);
      if (!x) return;
      x.tok = Object.assign({}, x.tok, { bbcf: Math.max(0, (+((x.tok || {}).bbcf) || 0) - 1) });
      log(`${x.name}: one Crossfire token removed`);
    },
    options: w => {
      const o = dOp(w);
      return D().mode === 'fight' && isBb(w ? D().ds : D().as) && !FRM && o && o.tpl === 'bbag' && !tokUsed(o, 'bbdev') && !atkNow()
        ? `<div class="row" style="margin-top:6px"><label class="ckl"><input type="checkbox" data-df="opt.${w}.bru" ${dOpt(w).bru ? 'checked' : ''}> Devoted: ignore the damage of one normal success (once per Turning Point) ${nib('Devoted', w ? D().ds : D().as)}</label></div>`
        : '';
    },
    react: t => bbReact(t),
    ways: (s, x) => {
      const a = g().act;
      return isBb(s) && x.n === 'Unquestioning Loyalty' && a && a.atk && a.s !== s && ownOps(s).some(o => o.tpl === 'bbve') && !freeP(s, x) ? [{ k: 'bbbo', n: x.n + ': Bodyguard (the Veteran takes the attack)', c: 0 }] : [];
    },
    way: (s, x, w, on) => {
      if (w.k === 'bbbo' && g().act && g().act.atk) g().act.atk.bbV = on ? 1 : 0;
    },
    ploy: (s, n, back, a) => {
      if (!isBb(s) || n !== 'Idolisation' || !a || !a.atk) return;
      const i = a.s === s ? 0 : 1,
        f = (D().fx = D().fx || {}),
        R = D().res;
      delete f['bbid' + i];
      if (back || !R) return;
      const A = evalAtk(i, i ? R.b : R.a);
      f['bbid' + i] = A.N ? 'c' : 'f';
      f.bbidq = A.N && A.F ? s + 1 : 0;
    },
    inc: (s, o) => {
      if (isBb(s) && o.tpl === 'bbma' && g().bbS) g().bbS[s] = 0;
    },
    pend: (p, i) => (p.tq === 'bbmo' ? bbMoHtml(p, i) : p.tq === 'bbmi' ? bbMiHtml(p, i) : ''),
    pendDo: (p, t) => (p.tq === 'bbmo' ? bbMoDo(p, t.dataset.v) : p.tq === 'bbmi' ? bbMiDo(p, t.dataset.v) : false),
    d3: (a, o, q, r) => {
      if (q.k !== 'bbjm') return false;
      a.uaM = scrSet(g().ops.flat().find(x => x.id == q.id), r, 'Jam');
      log(a.uaM);
      return true;
    },
    click: (k, t) => {
      const s = +t.dataset.s,
        G = g(),
        A = G.act && G.act.atk;
      if (!A || !isBb(s)) return false;
      if (k === 'bbid') {
        push();
        D().fx['bbid' + (G.act.s === s ? 0 : 1)] = t.dataset.v;
        D().fx.bbidq = 0;
        return true;
      }
      if (k === 'bbta' && onceLeft(s, 'Cult Talisman')) {
        push();
        onceSet(s, 'Cult Talisman', 1);
        (D().fx = D().fx || {}).trans = 'Cult Talisman';
        return true;
      }
      return false;
    },
  },
});
/* ================= CODE ================= */
/* G.bbX[s] = Explosives actions of this battle (1: the marker is in the killzone);   G.bbS[s] = Spiritual Leader: 'i' injured | 'a' APL + Turning Point;   G.bbM[s] = {p, r: Turning Point in which Mastermind was used},
   G.bbI = who had the initiative in the previous Turning Point;   o.bbP = [Turning Point, AP spent by the Patriarch];   a.bbNo = no Uprising, a.bbUp = [action, target] that has its token already;
   a.mc = [player] who controls the operative (Mind Control);   fx.bbid0, fx.bbid1 = Idolisation of this side: 'f' fail to normal, 'c' normal to critical */
const isBb = s => isT(s, 'brood-brother');
const bbGuard = o => BBGUARD.includes(o.tpl);
/* the LEADER: a Broodcoven operative if there is one, otherwise the Commander */
const bbLead = (s, o) => (g().ops[s].some(x => BBCOV.includes(x.tpl)) ? BBCOV.includes(o.tpl) : o.tpl === 'bbco');
const bbX = s => ((g() || {}).bbX || [])[s] || 0;
const bbS = (s, k) => ((g() || {}).bbS || [])[s] === k + g().tp;
const bbAP = o => (o.bbP && o.bbP[0] === g().tp ? Math.max(1e-9, Math.floor(o.bbP[1])) : 0);
function bbGain(o) {
  o.tok = Object.assign({}, o.tok, { bbcf: Math.min(5, (+(o.tok || {}).bbcf || 0) + 1) });
  return `${o.name}: Crossfire token (${o.tok.bbcf})`;
}
/* after the attack dice are resolved; with Uprising the token came before */
function bbAfter(o) {
  const a = frActOf();
  if (a && a.bbUp && a.atk && a.bbUp[0] === a.atk.i && a.bbUp[1] === o.id) return;
  log(bbGain(o));
}
/* ---------- Jam ---------- */
const bbJam = a => foeOps(a.s, a.ctrl).filter(x => x.st === 'R' && !(x.scr > 0));
const bbJamWhy = a => (onceTP(a.s, 'bbjm') === g().tp ? 'once per Turning Point' : '');
function bbJamDo(a, x) {
  onceDo(a.s, 'bbjm');
  d3Add(a, { k: 'bbjm', d: 6, id: x.id, lab: `Jam: D6 for ${x.name}` });
  return x.name;
}
/* ---------- questions in the middle of an attack ---------- */
function bbReact(t) {
  const d = D(),
    L = [];
  if (/^(atk|roll|roll2)$/.test(t.st) && dFx('bbidq')) {
    const s = dFx('bbidq') - 1;
    L.push({ s, n: 'Idolisation, choice', h: `<h3>Idolisation${nib('Idolisation', s)}</h3><h4 class="ask">What is changed?</h4><div class="row"><button class="pri" data-a="f:bbid" data-s="${s}" data-v="c">Normal success → critical</button><button data-a="f:bbid" data-s="${s}" data-v="f">Fail → normal success</button></div>` });
  }
  if (t.st === 'def' && d.mode === 'shoot' && isBb(d.ds) && !gbNpo(d.ds) && !dFx('trans') && onceLeft(d.ds, 'Cult Talisman') && dOp(1) && isTeamOp(dOp(1)) && dOp(1).tpl !== 'bbpa' && atkNum('dn'))
    L.push({ s: d.ds, n: 'Cult Talisman', h: `<h3>${esc(pname(d.ds))}: use the Cult Talisman?${nib('Cult Talisman', d.ds)}</h3><p class="sm">One normal save counts as critical, once per Turning Point.</p><div class="row"><button class="pri" data-a="f:bbta" data-s="${d.ds}">Use Cult Talisman</button></div>` });
  return L;
}
/* ---------- Mental Onslaught: p.d damage per step (2 or 4), p.n inflicted so far ---------- */
function bbMoHtml(p, i) {
  const x = opAt(p.xs, p.x),
    b = (v, t, c) => `<button class="${c || ''}" data-a="f:pend" data-i="${i}" data-v="${v}">${t}</button>`,
    h = `<h3 style="color:${col(p.s)}">Mental Onslaught${nib('Mental Onslaught', p.s)}</h3>`;
  if (!p.d) return `${h}<h4 class="ask">Is ${esc(x.name)} within 6" of the Magus?</h4><div class="row">${b(4, 'Yes: 4 damage', 'pri')}${b(2, 'No: 2 damage')}</div>`;
  const n = aplOf(p.xs, x);
  return `${h}<p class="sm">${esc(x.name)} has suffered ${p.n} damage. A D6 above its APL stat (${n}) inflicts ${p.d} more.</p><div class="d3b">${b('r', '🎲 Roll D6', 'pri')}<span class="sm mut">or real dice:</span>${[1, 2, 3, 4, 5, 6].map(v => b('d' + v, v, 'mini')).join('')}</div>`;
}
function bbMoDo(p, v) {
  const G = g(),
    x = opAt(p.xs, p.x);
  let m = '';
  if (!p.d) p.d = +v;
  else {
    const r = v === 'r' ? d6() : +v[1],
      n = aplOf(p.xs, x);
    if (r <= n) {
      m = `Mental Onslaught: D6 = ${r}, not above ${n}. ${p.n} damage in total`;
      log(m);
      if (G.act) G.act.uaM = m;
      return true;
    }
    log(`Mental Onslaught: D6 = ${r}`);
  }
  p.n += p.d;
  harmDmg(p.xs, x, p.d, 'Mental Onslaught');
  if (G.act) G.act.uaM = `Mental Onslaught: ${x.name} suffers ${p.n} damage${x.inc || !x.w ? ', incapacitated' : ''}`;
  if (x.w && !x.inc && p.n < 8) (G.pend = G.pend || []).unshift(p);
  return true;
}
/* ---------- Mind Control ---------- */
function bbMiHtml(p, i) {
  const o = opAt(p.s, p.op),
    x = opAt(p.xs, p.x),
    b = (v, t, c) => `<button class="${c || ''}" data-a="f:pend" data-i="${i}" data-v="${v}">${t}</button>`;
  return `<h3 style="color:${col(p.s)}">Mind Control${nib('Mind Control', p.s)}</h3><p class="sm">Both players roll a D6 and add the APL stat: ${esc(o.name)} +${aplOf(p.s, o)}, ${esc(x.name)} +${aplOf(p.xs, x)}.</p><div class="d3b">${b('r', '🎲 Roll both', 'pri')}<span class="sm mut">or real dice:</span>${b('y', 'Our total is higher')}${b('n', 'It is not')}</div>`;
}
function bbMiDo(p, v) {
  const G = g(),
    o = opAt(p.s, p.op),
    x = opAt(p.xs, p.x),
    A = [aplOf(p.s, o), aplOf(p.xs, x)],
    r = v === 'r' ? [d6(), d6()] : null,
    y = r ? r[0] + A[0] > r[1] + A[1] : v === 'y',
    m = `Mind Control: ${r ? `${r[0]} + ${A[0]} against ${r[1]} + ${A[1]}, ` : ''}${y ? x.name + ' performs one free action' : 'no effect'}`;
  log(m);
  if (G.act) G.act.uaM = m;
  if (!y) return true;
  tokUse(o, 'bbmc');
  tmFree(p.xs, x, 'Mind Control', {});
  Object.assign(g().act, { ctrl: p.s, mc: [p.s] });
  return true;
}

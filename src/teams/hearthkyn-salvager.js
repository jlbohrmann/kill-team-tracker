/* teams/hearthkyn-salvager: Hearthkyn Salvagers: datacards, ploys, equipment; Grudge tokens, Eye of the Ancestors, Knux Smash, Utility Grenade, Beam, System Jam, Tactician and Pan Spectral Scan markers, free actions of The Ancestors Are Watching and Worth It */
const HSF = ['Fists', 'M', 3, 4, 2, 3, ''],
  HSP = ['Autoch-pattern bolt pistol', 'R', 4, 4, 3, 4, 'Range 8", Accurate 1'],
  HSB = ['Autoch-pattern bolter', 'R', 4, 4, 3, 4, 'Accurate 1'],
  HSI = ['Ion blaster', 'R', 4, 4, 3, 4, 'Piercing Crits 1'],
  HSLO = [[['Autoch-pattern bolter', 'Ion blaster']]];
const hsOp = (k, n, wp, ab, x) => Object.assign({ k, n, apl: 2, mv: 5, sv: 3, w: 8, base: 28, wp, ab }, x);
/* bolter or ion blaster */
const hsBI = (k, n, ab, x) => hsOp(k, n, [HSB, HSI, HSF], ab, Object.assign({ lo: HSLO }, x));
addTeam('hearthkyn-salvager', {
  ctl: [{ n: 'Need Keeps', if: s => ployOn(s, 'Need Keeps'), own: 1, sel: 1, mk: /^hsnk$/ }],
  data: {
    arch: ['Recon', 'Security'],
    about: 'Well-armoured specialists of the Leagues of Votann. Enemies that kill one of them gain Grudge tokens, which make later attacks against them deadlier.',
    size: 10,
    sel: '1 Hearthkyn Theyn and 9 other operatives. Only Gunners (up to three, each with a different weapon) and Warriors can be taken more than once.',
    ops: [
      hsOp(
        'hsth',
        'Hearthkyn Theyn',
        [
          ['Autoch-pattern bolt pistol', 'R', 4, 3, 3, 4, 'Range 8", Accurate 1'],
          HSB,
          ['Bolt revolver', 'R', 4, 3, 3, 5, 'Range 8"'],
          ['EtaCarn plasma pistol', 'R', 4, 4, 3, 5, 'Range 8", Piercing 1'],
          HSI,
          ['Ion pistol', 'R', 4, 3, 3, 4, 'Range 8", Piercing Crits 1'],
          ['Concussion gauntlet', 'M', 4, 4, 5, 7, 'Brutal, Shock'],
          ['Plasma weapon', 'M', 4, 3, 4, 6, 'Lethal 5+'],
        ],
        [
          ['Eye of the Ancestors', 'STRATEGIC GAMBIT if it is in the killzone: one enemy operative gains one of your Grudge tokens, or up to two of them if three or more of your operatives are incapacitated.'],
          ['Weavefield Crest', 'Once per battle, when an attack dice inflicts Normal Dmg on it, that damage is ignored.'],
        ],
        { w: 9, lead: 1, must: 1, lo: [[['Autoch-pattern bolt pistol', 'Autoch-pattern bolter', 'Bolt revolver', 'EtaCarn plasma pistol', 'Ion blaster', 'Ion pistol'], ['Concussion gauntlet', 'Plasma weapon']]] },
      ),
      hsOp('hsdo', 'Hearthkyn Dôzr', [HSP, ['Concussion knux', 'M', 4, 3, 4, 4, 'Ceaseless, Lethal 5+, Shock']], [
        ['Brawler', 'When it fights or retaliates: enemy operatives cannot assist; if it is incapacitated, it can strike with one of its unresolved successes before it is removed; Normal Dmg of 4 or more inflicts 1 less damage on it.'],
        ['Knux Smash (1AP)', 'One enemy operative within its control range: you can move it up to 3", then it suffers D3+1 damage. On a D3 of 3 its APL is also 1 lower until the end of its next activation. Then the Dôzr can perform a free Charge action of up to 3", even if it has already charged. Only while an enemy operative is within its control range.'],
      ]),
      hsOp('hsmd', 'Hearthkyn Field Medic', [['Bolt revolver', 'R', 4, 4, 3, 5, 'Range 8"'], ['Plasma knife', 'M', 4, 4, 3, 5, 'Lethal 5+']], [
        ['Medic!', 'The first time in each Turning Point that another of your operatives would be incapacitated while visible to and within 3" of it, and neither is within control range of an enemy operative: it stays in play with 1 wound and can then perform a free Dash that ends within control range of the Medic. Both have −1 APL until the end of their next activations. If it was its activation, that ends. Not if the Medic is incapacitated or a target of that Shoot action.'],
        ['Medikit (1AP)', 'One of your operatives within its control range regains up to 2D3 lost wounds, but not one that was saved by Medic! in this Turning Point. Not within enemy control range.'],
      ]),
      hsOp('hsgr', 'Hearthkyn Grenadier', [HSP, ['C8 HX charge', 'R', 4, 3, 4, 6, 'Range 4", Blast 1", Heavy (Reposition only), Limited 1, Piercing 1, Saturate'], HSF], [
        ['Grenadier', 'It can use frag, krak, smoke and stun grenades without using up those of the equipment. Its frag and krak grenades have a Hit stat 1 better.'],
        ['Vâyr-3 Utility Grenade (1AP)', 'Place a Utility Grenade marker within 6" of it, visible to it or on Vantage terrain of a visible terrain feature. An operative within 3" of the marker spends 1 additional AP for Pick Up Marker and mission actions. In the next Ready step roll a D3: the marker is removed after that many activations, at the latest at the end of the Turning Point. Not within enemy control range.'],
      ], { gren: ['frag', 'krak'] }),
      hsOp(
        'hsgu',
        'Hearthkyn Gunner',
        [
          ['EtaCarn plasma beamer', 'R', 4, 4, 5, 6, 'Piercing 1, Beam'],
          ['HYLas auto rifle', 'R', 4, 4, 4, 5, 'Ceaseless, Rending'],
          ['HYLas rotary cannon (focused)', 'R', 5, 4, 4, 5, 'Ceaseless, Heavy (Reposition only), Saturate'],
          ['HYLas rotary cannon (sweeping)', 'R', 4, 4, 4, 5, 'Ceaseless, Heavy (Reposition only), Saturate, Torrent 1"'],
          ['L7 missile launcher (blast)', 'R', 4, 4, 3, 5, 'Blast 2"'],
          ['L7 missile launcher (focused)', 'R', 4, 4, 5, 6, 'Piercing 1'],
          ['Magna rail rifle', 'R', 4, 4, 4, 2, 'Devastating 3, Heavy (Dash only), Piercing 2'],
          HSF,
        ],
        [['Beam', 'Each retained critical success of the plasma beamer immediately inflicts D3 damage on each other operative along one beam line: a targeting line that crosses the base of the target, but no Heavy terrain. Roll separately for each operative. The target is not affected.']],
        {
          slots: 3,
          lo: [[['EtaCarn plasma beamer', 'HYLas auto rifle', 'HYLas rotary cannon', 'L7 missile launcher', 'Magna rail rifle']]],
          loMax: ['EtaCarn plasma beamer', 'HYLas auto rifle', 'HYLas rotary cannon', 'L7 missile launcher', 'Magna rail rifle'].map(n => [[n], 1, `only one Gunner with the ${n}`]),
        },
      ),
      hsOp('hsju', 'Hearthkyn Jump Pack Warrior', [HSP, ['Plasma weapon', 'M', 4, 3, 4, 6, 'Lethal 5+, Force Impact']], [
        ['Jump Pack', 'Whenever it moves with an action it can fly: remove it and set it up again wholly within its Move stat (3" with Dash) horizontally of where it was. No additional distance with Charge, and only then it can be set up within control range of an enemy operative.'],
        ['Force Impact', 'When it fights with its plasma weapon after a Charge action in the same activation: Brutal.'],
      ], { mv: 8 }),
      hsBI('hski', 'Hearthkyn Kinlynk', [
        ['Signal (1AP)', 'SUPPORT. One other of your operatives in the killzone: +1 APL until the end of its next activation. Not within enemy control range.'],
        ['System Jam (1AP)', 'One enemy operative that is a valid target for it and has no System Jam token gains one: it cannot be activated until every enemy operative without such a token is expended. The token is removed when it is activated. Not within enemy control range.'],
      ]),
      hsBI('hsko', 'Hearthkyn Kognitâar', [
        ['Tactician', 'STRATEGIC GAMBIT if it is in the killzone: place your Attack or your Defence marker. Your operatives have Balanced when they shoot, fight or retaliate against an enemy operative within 3" of the Attack marker. When one of your operatives within 3" of the Defence marker is shot at, you can re-roll one defence dice. The marker is removed in the next Ready step.'],
        ['Accelerated Appraisal (1AP)', 'Remove your Attack or Defence marker from the killzone (if any), then place one of the two. Not within enemy control range.'],
      ]),
      hsBI('hslo', 'Hearthkyn Lokâtr', [
        ['Spot (1AP)', 'SUPPORT. One enemy operative visible to it: until the end of the Turning Point, your operatives within 3" of it have Seek Light when they shoot that operative, and it cannot be obscured. Not within enemy control range.'],
        ['Pan Spectral Scan (1AP)', 'Place your Pan Spectral Scan marker: when your operatives shoot an enemy operative within 3" of it, their weapons have Accurate 1 and Saturate. The marker is removed when it is next activated, is incapacitated or performs this action again. Not within enemy control range.'],
      ]),
      hsBI('hslu', 'Hearthkyn Lugger', [
        ['Well Supplied', 'You can select one additional equipment option, and gain 1CP in the Ready step of the first Turning Point.'],
        ["I've Got It", 'Once during each of its activations it can perform a mission action for 1 less AP.'],
      ], { eqMore: 1 }),
      hsBI('hswa', 'Hearthkyn Warrior', [['Secure Salvage', 'When it is shot at, fights or retaliates while it contests an objective marker or one of your mission markers: one success inflicts 1 less damage on it.']], { multi: 1 }),
    ],
    fac: [
      [
        'Grudge',
        'An enemy operative that incapacitates one of your operatives gains one of your Grudge tokens for the battle. When your operatives shoot, fight or retaliate against it, you can retain one normal success as a critical one for each of these tokens, also one retained with Accurate. The tokens stay.',
      ],
    ],
    ploys: [
      ['Need Keeps', 'S', 'One objective or mission marker: your total APL there is 1 higher, and within 3" of it melee weapons have +1 Atk (max. 4), or Balanced if they already have 4.'],
      ['Toil Earns', 'S', 'One objective or mission marker: enemy operatives within 3" of it count as having one additional Grudge token.'],
      ['Wrought Defence', 'S', 'Shot at with no more than one rolled success: one fail is a normal success.'],
      ['Proximate Firepower', 'S', 'Shooting within 6": Hit 1 better, to a maximum of 3+.'],
      ['The Ancestors Are Watching', 'F', 'A free Shoot or a free Fight action, and being injured does not change its weapon stats.'],
      ['Worth It', 'F', 'An incapacitated operative performs a free mission action before it is removed.'],
      ['Sturdy', 'F', 'Shot at: the critical successes of the attacker become normal ones.'],
      ['Engage to Acquire', 'F', 'Re-roll any attack dice against an enemy operative that controls an objective or mission marker.'],
    ],
    eq: [
      ['Plasma Knives', 'Your operatives have a plasma knife: Atk 3, Hit 4+, Dmg 3/5, Lethal 5+. The Field Medic uses the better one of its datacard.'],
      ['Climbing Rigs', 'Once in each activation: a climb counts as 2" vertically, or the vertical distance of a drop is ignored.'],
      ['Excavation Tools', 'Pick Up Marker costs your operatives 1 less AP, and they only need to contest the marker, not to control it.'],
      ['Writ of Claim', 'Once per battle, if your operatives contest two or more objective markers: re-roll your dice of the roll-off for the initiative.'],
    ],
    xw: { 'f:Plasma Knives': ['Plasma knife', 'M', 3, 4, 3, 5, 'Lethal 5+', {}] },
  },
  tokens: [
    { k: 'hsgt', n: 'Grudge', t: 'For each token, Salvagers that shoot, fight or retaliate against it can retain one normal success as a critical one. The tokens stay.', sym: 'skull', col: '#ffb13d', on: 'foe', c: 'R', bad: 1, lv: ['0', '1', '2', '3', '4', '5'] },
    { k: 'medic', n: 'Medic!', t: 'Not again before the next Turning Point.', sym: 'cross', col: '#ff7d72', on: 'own', op: ['hsmd'], used: 1, tp: 1, c: 'A', ab: 1 },
    { k: 'hswc', f: 'ihU', n: 'Weavefield Crest', t: 'No more damage can be ignored with it in this battle.', sym: 'shield', col: '#ffd34d', on: 'own', op: ['hsth'], used: 1, c: 'A', ab: 1 },
    { k: 'hsc8', wp: 'C8 HX charge', n: 'C8 HX Charge', t: 'Limited 1: this weapon cannot be used again in this battle.', sym: 'C8', col: '#ffb36b', on: 'own', op: ['hsgr'], used: 1, c: 'W', ab: 1 },
    { k: 'hsja', n: 'System Jam', t: 'It cannot be activated until every operative of its kill team without this token is expended. Removed when it is activated.', sym: 'radio', col: '#9fd0ff', on: 'foe', c: 'A', bad: 1 },
    { k: 'hsst', n: 'Spot', t: 'Salvagers within 3" of the Lokâtr that shoot it: Seek Light, and it cannot be obscured, until the end of the Turning Point.', sym: 'eye', col: '#ffd34d', on: 'foe', tp: 1, c: 'A', bad: 1, kw: 'ta|hearthkyn-salvager|hslo|0' },
    { k: 'hswr', n: 'Writ of Claim', t: 'Used in this battle.', sym: 'flag', col: '#ffd34d', on: 'own', used: 1, c: 'E', get: (s, o) => eqHas(s, 'Writ of Claim') && !!(g().hs || [])[s] && teamTok(s, o) },
  ],
  markers: [
    { k: 'hsat', n: 'Attack Marker', sh: 'Attack', t: 'Balanced against enemy operatives within 3" of it. Removed in the next Ready step.', sym: 'aim', col: '#ff7d72', r: 3, ask: 1, on: s => hsMk(s) === 'a', info: 'ta|hearthkyn-salvager|hsko|0' },
    { k: 'hsde', n: 'Defence Marker', sh: 'Defence', t: 'Your operatives within 3" of it that are shot at can re-roll one defence dice. Removed in the next Ready step.', sym: 'shield', col: '#7fd6c2', r: 3, ask: 1, on: s => hsMk(s) === 'd', info: 'ta|hearthkyn-salvager|hsko|0' },
    { k: 'hspa', n: 'Pan Spectral Scan Marker', sh: 'Scan', t: 'Accurate 1 and Saturate for your operatives that shoot an enemy operative within 3" of it.', sym: 'radio', col: '#9fd0ff', r: 3, ask: 1, on: s => !!(g().hsP || [])[s], info: 'ta|hearthkyn-salvager|hslo|1' },
    ...[1, 2].map(i => ({
      k: 'hsvy' + i,
      n: 'Utility Grenade Marker ' + i,
      sh: 'Utility ' + i,
      t: 'Operatives within 3" of it spend 1 additional AP for Pick Up Marker and mission actions.',
      sym: 'cloud',
      col: '#b9c3cf',
      r: 3,
      ask: 1,
      h: 'within 6" of the Grenadier',
      on: s => hsVy(s).some(x => x.i === i),
      info: 'ta|hearthkyn-salvager|hsgr|1',
    })),
    { k: 'hsnk', n: 'Need Keeps', ploy: 'Need Keeps', t: 'The selected marker: your total APL there is 1 higher. Within 3" of it +1 melee Atk (max. 4) or Balanced.', sym: 'flag', col: '#e6b35a', r: 3, tp: 1, h: 'on the selected objective or mission marker', info: 'tp|hearthkyn-salvager|Need Keeps' },
    { k: 'hste', n: 'Toil Earns', ploy: 'Toil Earns', t: 'The selected marker: enemy operatives within 3" of it count as having one more Grudge token.', sym: 'flag', col: '#ffb13d', r: 3, tp: 1, h: 'on the selected objective or mission marker', info: 'tp|hearthkyn-salvager|Toil Earns' },
  ],
  PLOYX: {
    'Need Keeps': {
      k: 'Your total APL at one marker is 1 higher, and melee weapons within 3" of it have +1 Atk or Balanced.',
      e: [
        'Select one objective marker or one of your mission markers.',
        'For its control, the total APL of your operatives that contest it is 1 higher, as long as at least one of them does. This is no change of an APL stat.',
        'While one of your operatives is within 3" of it, its melee weapons have +1 Atk, to a maximum of 4. With an Atk stat of 4 they have Balanced instead.',
      ],
      m: 'f',
      r: 'ad',
      dn: 'Within 3" of the marker: +1 Atk (max. 4), or Balanced with Atk 4.',
      cond: 'it is within 3" of the selected marker',
    },
    'Toil Earns': {
      k: 'Enemy operatives within 3" of one marker count as having one additional Grudge token.',
      e: ['Select one objective marker or one of your mission markers.', 'While an enemy operative is within 3" of it, it counts as having one more of your Grudge tokens.'],
      m: 'sf',
      r: 'ad',
      dn: 'Enemy within 3" of the marker: one more normal success becomes critical.',
      cond: 'the enemy operative is within 3" of the selected marker',
    },
    'Wrought Defence': {
      k: 'Shot at with no more than one rolled success, re-rolls included: one fail is retained as a normal success.',
      e: ['Until the end of the TP, when one of your operatives is shot at and you have rolled no more than one success (re-rolls included), you can retain one of your fails as a normal success.'],
      m: 's',
      r: 'd',
      dn: 'With no more than one rolled success, one fail becomes a normal save.',
    },
    'Proximate Firepower': {
      k: 'Shooting an enemy operative within 6": Hit 1 better, to a maximum of 3+.',
      e: ['Until the end of the TP, when one of your operatives shoots an enemy operative within 6" of it, the Hit stat of its ranged weapons is 1 better, to a maximum of 3+.', 'With several targets it is checked for each of them.'],
      m: 's',
      r: 'a',
      dn: 'Within 6": Hit 1 better, not better than 3+.',
      cond: 'the enemy operative is within 6"',
    },
    'The Ancestors Are Watching': {
      k: 'It performs a free Shoot or a free Fight action, and being injured does not change its weapon stats.',
      w: 'During the activation of one of your operatives.',
      e: ['Until the end of the activation it can perform either a free Shoot or a free Fight action.', 'You can ignore changes to the stats of its weapons from being injured until the end of that activation.', 'It does not allow the same action twice.'],
      m: 'sf',
      r: 'a',
      dn: 'Being injured does not change its weapon stats.',
    },
    'Worth It': {
      k: 'It performs a free mission action before it is removed.',
      w: 'When one of your operatives is incapacitated.',
      e: ['It can perform one free mission action before it is removed from the killzone.'],
    },
    Sturdy: {
      k: "The attacker's critical successes become normal successes.",
      w: 'When an operative shoots one of your operatives, before you roll your defence dice.',
      e: ['All retained critical successes of the attacker are changed to normal successes.', 'Weapon rules that they have already triggered are not affected, such as Piercing Crits or Devastating.'],
      m: 's',
      r: 'd',
      dn: 'Critical successes of the attacker become normal ones.',
    },
    'Engage to Acquire': {
      k: 'Re-roll any of your attack dice against an operative that controls a marker.',
      w: 'After rolling attack dice for one of your operatives that shoots or fights against an enemy operative that controls an objective marker or one of your mission markers.',
      e: ['You can re-roll any of your attack dice.', 'Not when it retaliates.'],
      m: 'sf',
      r: 'a',
      dn: 'Re-roll any attack dice.',
    },
  },
  MOM: {
    'The Ancestors Are Watching': { at: 'act', if: a => (a.ca ? NOCA : '') },
    'Worth It': { at: 'inc' },
    Sturdy: { at: 'atk', by: 'd', m: 's', if: () => (evalAtk(0, (D().res || { a: [] }).a).C ? '' : 'No critical success to change') },
    'Engage to Acquire': { at: 'atk roll', by: 'a', bar: 1 },
  },
  FEX: {
    'Plasma Knives': ['Your operatives have this melee weapon:', '<b>Plasma knife</b>: Atk 3, Hit 4+, Dmg 3/5, Lethal 5+.', 'The Field Medic has a better one on its datacard.'],
    'Climbing Rigs': ['During the activation of each of your operatives you can do one of these:', 'When it climbs up, the vertical distance counts as 2", however far it is.', 'When it drops, ignore the vertical distance.'],
    'Excavation Tools': ['Your operatives can perform Pick Up Marker for 1 less AP.', 'They only need to contest the marker, not to control it. This takes precedence over the conditions of the action.'],
    'Writ of Claim': ['Once per battle, if your operatives contest two or more objective markers, after the roll-off for the initiative: you can re-roll your dice.'],
  },
  UACT: {
    hsdo: [['hsks', 'Knux Smash']],
    hsgr: [['hsvg', 'Vâyr-3 Utility Grenade']],
    hski: [['hssi', 'Signal'], ['hssj', 'System Jam']],
    hsko: [['hsaa', 'Accelerated Appraisal']],
    hslo: [['hssp', 'Spot'], ['hsps', 'Pan Spectral Scan']],
  },
  UTX: {
    hsks: 'One enemy operative within its control range: move it up to 3" if you like, then it suffers D3+1 damage. D3 = 3: also −1 APL until the end of its next activation. Then a free Charge of up to 3", even if it has already charged. Only while an enemy operative is within its control range.',
    hsvg: 'Place a Utility Grenade marker within 6" of it, visible to it or on Vantage terrain of a visible terrain feature. Operatives within 3" of the marker spend 1 additional AP for Pick Up Marker and mission actions. It is removed after D3 activations of the next Turning Point. Not within control range of an enemy operative.',
    hssi: 'SUPPORT. One other of your operatives in the killzone adds 1 to its APL stat until the end of its next activation. Not within control range of an enemy operative.',
    hssj: 'One enemy operative that is a valid target for it gains your System Jam token: it cannot be activated until every enemy operative without the token is expended. Removed when it is activated. Not within control range of an enemy operative.',
    hsaa: 'Remove your Attack or Defence marker (if any), then place your Attack or Defence marker in the killzone. Not within control range of an enemy operative.',
    hssp: 'SUPPORT. One enemy operative visible to it: until the end of the Turning Point, your operatives within 3" of the Lokâtr have Seek Light against it, and it cannot be obscured. Not within control range of an enemy operative.',
    hsps: 'Place your Pan Spectral Scan marker: your operatives that shoot an enemy operative within 3" of it have Accurate 1 and Saturate. Removed when the Lokâtr is next activated, is incapacitated or performs this action again. Not within control range of an enemy operative.',
  },
  UAX: {
    hsks: {
      near: 1,
      why: a => (a.cr === 0 ? 'only with an enemy operative within its control range' : ''),
      to: a => foeOps(a.s, a.ctrl),
      do: (a, o, x) => {
        a.cr = null;
        a.hsk = 1;
        posMove(x);
        harmAsk('hsks', a.s, o, { c: [sideOf(x), x.id], fix: 1 });
        return `${x.name} can be moved up to 3"`;
      },
    },
    hsvg: {
      why: a => (hsVy(a.s).length > 1 ? 'both markers are in the killzone' : ''),
      do: a => {
        const G = g(),
          L = hsVy(a.s);
        (G.hsV = G.hsV || [[], []])[a.s] = L.concat({ i: L.some(x => x.i === 1) ? 2 : 1, left: null });
        return 'place the Utility Grenade marker within 6" of it';
      },
    },
    hssi: { to: (a, o) => ownOps(a.s).filter(x => x !== o), do: (a, o, x) => (aplUp(x, 'Signal'), `${x.name}: +1 APL`) },
    hssj: { to: a => foeOps(a.s, a.ctrl).filter(x => !(x.tok || {}).hsja), do: (a, o, x) => ((x.tok = Object.assign({}, x.tok, { hsja: 1 })), `${x.name} gains a System Jam token`) },
    hsaa: { do: a => ((a.hsQ = 1), 'select the marker') },
    hssp: { to: a => foeOps(a.s, a.ctrl).filter(x => !(x.tok || {}).hsst), do: (a, o, x) => ((x.tok = Object.assign({}, x.tok, { hsst: 1 })), `Seek Light against ${x.name} within 3" of the Lokâtr, not obscured`) },
    hsps: {
      do: a => {
        hsScan(a.s, 1);
        return 'place the Pan Spectral Scan marker';
      },
    },
  },
  HARM: {
    hsks: {
      n: 'Knux Smash',
      i: 'ta|hearthkyn-salvager|hsdo|1',
      t: 'You can move it up to 3". Then it suffers D3+1 damage; with a D3 of 3 its APL is 1 lower until the end of its next activation.',
      who: 'foe',
      d: 3,
      act: 1,
      lab: (p, o) => `Damage to ${o.name}: D3 + 1`,
      hit: (p, s, o, r) => harmDo(p, s, o, r + 1) + (r === 3 && !o.inc ? (apeAdd(o, 'hsks'), ', APL −1') : ''),
    },
    hsbm: { n: 'Beam', i: 'ta|hearthkyn-salvager|hsgu|0', t: 'Each other operative along one beam line, friendly ones too, suffers D3 damage for each critical success that was retained.', who: 'other', many: 1, d: 3, dn: p => p.cr || 1 },
  },
  LASTACT: { 'Worth It': { team: 'hearthkyn-salvager', ploy: 1, only: ['op'], no: [], t: () => 'one free mission action.' } },
  APE: { hsks: ['Knux Smash', 'A'] },
  IHN: { hsth: 'Weavefield Crest' },
  GRENS: { hsgr: 1 },
  RRPLOY: { 'Engage to Acquire': ['hsea', 'hearthkyn-salvager'] },
  OPSQ: { 'Eye of the Ancestors': { t: s => `Which enemy operative${hsLost(s) > 2 ? 's gain' : ' gains'} a Grudge token?`, who: 'foe', max: 1, do: (s, o) => hsGrudge(o) } },
  FREEFX: {
    Grudge: Object.fromEntries([1, 2, 3].map(n => [`${n} token${n > 1 ? 's' : ''}`, [['s', 'a', { n2c: n }], ['f', 'ad', { n2c: n }]]])),
    'Need Keeps': { '+1 Atk': [['f', 'ad', { atk: 1 }]], Balanced: [['f', 'ad', { wr: { bal: 1 } }]] },
    'Proximate Firepower': [['s', 'a', { hit: -1 }]],
    'Engage to Acquire': [['s', 'a', { rr: ['hsea', 'any'] }], ['f', 'a', { rr: ['hsea', 'any'] }]],
  },
  rules: [
    { n: 'Grudge', m: 's', r: 'a', if: c => hsTok(c.x) > 0, fx: c => ({ n2c: hsTok(c.x) }) },
    { n: 'Grudge', m: 'f', r: 'ad', if: c => hsTok(c.x) > 0, fx: c => ({ n2c: hsTok(c.x) }) },
    { n: 'Toil Earns', m: 's', r: 'a', ploy: 1, key: 'hste', ask: 'the enemy operative is within 3" of the selected marker', fx: { n2c: 1 } },
    { n: 'Toil Earns', m: 'f', r: 'ad', ploy: 1, key: 'hste', ask: 'the enemy operative is within 3" of the selected marker', fx: { n2c: 1 } },
    { n: 'Need Keeps', m: 'f', r: 'ad', ploy: 1, ask: 'it is within 3" of the selected marker', fx: c => (+c.w.atk > 3 ? { wr: { bal: 1 } } : { atk: 1, max: 4 }) },
    { n: 'Wrought Defence', m: 's', r: 'd', ploy: 1, fx: { f1n: 1 } },
    { n: 'Proximate Firepower', m: 's', r: 'a', ploy: 1, ask: 'the target is within 6"', fx: c => (hsHit(c) > 3 ? { hit: -1 } : {}) },
    { n: 'Sturdy', m: 's', r: 'd', fp: 'atk', fx: { c2n: 1 } },
    { n: 'Brawler', m: 'f', r: 'ad', op: ['hsdo'], fx: { noass: 1, fan: 1, less: [4, 1] } },
    { n: 'Force Impact', m: 'f', r: 'a', op: ['hsju'], wp: '^plasma weapon', if: c => !!c.a && !c.a.ca && didAct(c.a, 'chg'), fx: { wr: { bru: 1 } } },
    { n: 'Tactician', x: 'Attack marker', key: 'hsta', m: 's', r: 'a', if: c => hsMk(c.s) === 'a', ask: 'the enemy operative is within 3" of your Attack marker', fx: { wr: { bal: 1 } } },
    { n: 'Tactician', x: 'Attack marker', key: 'hsta', m: 'f', r: 'ad', if: c => hsMk(c.s) === 'a', ask: 'the enemy operative is within 3" of your Attack marker', fx: { wr: { bal: 1 } } },
    { n: 'Tactician', x: 'Defence marker', m: 's', r: 'd', if: c => hsMk(c.s) === 'd', ask: 'it is within 3" of your Defence marker', fx: { rr: ['hstd', 'one'] } },
    { n: 'Spot', m: 's', r: 'a', self: ['hslo'], if: c => !!((c.x || {}).tok || {}).hsst && !!opTpl(c.s, 'hslo'), ask: 'it is within 3" of the Lokâtr', fx: { wr: { seekl: 1 }, noobs: 1 } },
    { n: 'Pan Spectral Scan', m: 's', r: 'a', if: c => !!(g().hsP || [])[c.s], ask: 'the target is within 3" of the Pan Spectral Scan marker', fx: { wr: { acc: 1, sat: 1 } } },
    { n: 'Secure Salvage', m: 's', r: 'd', op: ['hswa'], ask: 'it contests an objective marker or one of your mission markers', fx: { ls1: 1 } },
    { n: 'Secure Salvage', m: 'f', r: 'ad', op: ['hswa'], ask: 'it contests an objective marker or one of your mission markers', fx: { ls1: 1 } },
  ],
  gambits: [
    {
      k: 'hsey',
      n: 'Eye of the Ancestors',
      op: ['hsth'],
      t: s => (hsLost(s) > 2 ? 'Three or more of your operatives are incapacitated: up to two enemy operatives gain a Grudge token each.' : 'One enemy operative gains a Grudge token.'),
      lab: 'Select',
      do: s => opsAsk(s, 'Eye of the Ancestors', { max: hsLost(s) > 2 ? 2 : 1 }),
    },
    {
      k: 'hstc',
      n: 'Tactician',
      op: ['hsko'],
      t: 'Place one of these markers in the killzone. It is removed in the next Ready step.',
      pick: () => [
        ['a', 'Attack marker', 'Balanced against enemies within 3"'],
        ['d', 'Defence marker', 're-roll one defence dice within 3"'],
      ],
      do: (s, v) => hsPlace(s, v),
    },
  ],
  btns: [
    { k: 'hskc', n: 'Knux Smash', op: ['hsdo'], if: a => a.hsk === 1, lab: 'Free Charge of up to 3"', do: a => ((a.hsk = 2), freeAct(a, 'chg', 'Charge (Knux Smash, up to 3")'), (a.cr = null), '') },
  ],
  hints: [
    { n: 'Jump Pack', op: ['hsju'], if: a => !a.ca, t: 'with every move it can be set up within its Move stat (3" with Dash) horizontally instead.' },
    { n: "I've Got It", op: ['hslu'], if: a => !a.ca && !a.acts.some(x => HSMIS.test(x[0])), t: 'the first mission action of this activation costs 1 less AP.' },
    { n: 'The Ancestors Are Watching', if: a => a.hsAn === 1, t: 'one Shoot or one Fight action is free.' },
    { n: 'Excavation Tools', if: (a, o) => eqHas(a.s, 'Excavation Tools') && !(o.tok || {}).carry && actCan(a, o), t: 'Pick Up Marker costs 1 less AP, and contesting the marker is enough.' },
  ],
  hooks: {
    ini: s => (isHs(s) && eqHas(s, 'Writ of Claim') ? ['Writ of Claim', 'Only if your operatives contest two or more objective markers.'] : null),
    ready: () => {
      const G = g();
      hsSides().forEach(s => {
        if (G.hsK) G.hsK[s] = 0;
        if (G.tp === 1 && G.ops[s].some(o => o.tpl === 'hslu')) {
          G.cp[s]++;
          log(`${pname(s)}: Well Supplied, 1CP gained`);
        }
        if (hsVy(s).length)
          G.hsV[s] = hsVy(s).map(x => {
            const r = d3();
            log(`Utility Grenade marker of ${pname(s)}: D3 = ${r}, it is removed after that many activations`);
            return { i: x.i, left: r };
          });
      });
    },
    tick: all =>
      hsSides().forEach(s => {
        const L = hsVy(s);
        if (!L.some(x => x.left != null)) return;
        g().hsV[s] = L.map(x => (x.left == null ? x : { i: x.i, left: x.left - 1 })).filter(x => x.left == null || (x.left > 0 && !all));
        if (g().hsV[s].length < L.length) toast('Remove the Utility Grenade marker.');
      }),
    pickWhy: (s, o) => (s < 2 && (o.tok || {}).hsja && g().ops[s].some(x => x !== o && inKz(x) && x.st === 'R' && !(x.tok || {}).hsja) ? 'System Jam: only after all operatives without the token' : ''),
    start: (a, o) => {
      if (a.ca) return;
      if ((o.tok || {}).hsja) {
        a.hsJ = 1;
        o.tok = Object.assign({}, o.tok);
        delete o.tok.hsja;
      }
      if (o.tpl === 'hslo' && (g().hsP || [])[a.s]) {
        a.hsPW = 1;
        g().hsP[a.s] = 0;
      }
    },
    unact: (a, o) => {
      if (a.hsJ) o.tok = Object.assign({}, o.tok, { hsja: 1 });
      if (a.hsPW) g().hsP[a.s] = 1;
    },
    shot: (att, o, as, ds, A) => {
      if (att && !o.w && isHs(ds) && as !== ds) o.hsKb = [as, att.id];
      if (att && att.tpl === 'hsgu' && (D().aw.x || []).includes('Beam') && A.cr0) harmAsk('hsbm', as, att, { not: o.id, cr: A.cr0 });
    },
    fought: (F, A0, D0) => {
      const d = D();
      if (!A0 || !D0) return;
      if (!A0.w && isHs(d.as)) A0.hsKb = [d.ds, D0.id];
      if (!D0.w && isHs(d.ds)) D0.hsKb = [d.as, A0.id];
    },
    inc: (s, o) => {
      const x = o.hsKb && opAt(...o.hsKb);
      delete o.hsKb;
      if (x && isTeamOp(o)) log(`${x.name}: ${hsGrudge(x)}`);
      if (o.tpl === 'hslo' && isHs(s)) hsScan(s, 0);
    },
    hit: side => {
      const a = frActOf(),
        c = D().cond;
      return !side && !FRM && a && a.hsAn && isHs(a.s) && c.injA && !noInj(0) ? [[-1, 'The Ancestors Are Watching', 'Being injured does not change the Hit stat']] : [];
    },
    less: (a, o, k, c) => {
      let n = c;
      if (a.hsU && (k === 'pick' || HSMIS.test(k))) n++;
      if (isHs(a.s) && isTeamOp(o)) {
        if (a.hsAn === 1 && /^(sht|fgt)$/.test(k)) n = 0;
        if (k === 'pick' && eqHas(a.s, 'Excavation Tools')) n--;
        if (o.tpl === 'hslu' && !a.ca && HSMIS.test(k) && !a.acts.some(x => HSMIS.test(x[0]))) n--;
      }
      return n === c ? null : [Math.max(0, n)];
    },
    did: (a, o, k) => {
      if (a.hsAn === 1 && /^(sht|fgt)$/.test(k)) a.hsAn = 2;
    },
    ask: a =>
      a.hsQ
        ? {
            w: 'First select the marker.',
            h: `<div class="box"><h3>Accelerated Appraisal${nib('Accelerated Appraisal', a.s)}</h3><h4 class="ask">Which marker is placed?</h4><div class="fch2"><button data-a="f:hsmk" data-v="a"><b>Attack marker</b><span>Balanced against enemies within 3"</span></button><button data-a="f:hsmk" data-v="d"><b>Defence marker</b><span>Re-roll one defence dice within 3"</span></button></div></div>`,
          }
        : null,
    active: a => hsUtil(a),
    foe: a => (isHs(a.s) ? '' : hsUtil(a)),
    ploy: (s, n, back, a) => {
      const G = g();
      if (!isHs(s)) return;
      if (n === 'The Ancestors Are Watching' && a) a.hsAn = back ? 0 : 1;
      if (n !== 'Worth It' || back) return;
      const p = (G.pend || []).find(x => x.k === 'ploy' && x.s === s && x.n === n);
      if (!p) return;
      G.pend.splice(G.pend.indexOf(p), 1);
      tmFree(s, opAt(s, p.op), n);
    },
    click: (k, t) => {
      const a = g().act;
      if (k === 'hsmk' && a && a.hsQ) {
        push();
        a.hsQ = 0;
        a.uaM = hsPlace(a.s, t.dataset.v);
        return true;
      }
      if (k === 'hsut' && a) {
        push();
        a.hsU = a.hsU ? 0 : 1;
        return true;
      }
      return false;
    },
  },
});
/* ================= CODE ================= */
/* G.hsK[s] = marker of the Kognitâar in the killzone: 'a' Attack, 'd' Defence;   G.hsP[s] = 1: Pan Spectral Scan marker;   G.hsV[s] = Utility Grenade markers [{i number, left activations until it goes, null = not rolled yet}];
   a.hsk = Knux Smash: 1 the free Charge is possible, 2 performed;   a.hsAn = The Ancestors Are Watching: 1 the free action is left, 2 used;   a.hsU = within 3" of a Utility Grenade marker;   a.hsQ = marker to be selected;
   o.hsKb = [player, operative] that has just incapacitated it */
const isHs = s => isT(s, 'hearthkyn-salvager');
const hsSides = () => [0, 1].filter(s => isHs(s) && !gbNpo(s));
const HSMIS = /^(mis|op:)/;
const hsTok = o => +((o || {}).tok || {}).hsgt || 0;
function hsGrudge(o) {
  o.tok = Object.assign({}, o.tok, { hsgt: Math.min(5, hsTok(o) + 1) });
  return `gains a Grudge token (${hsTok(o)})`;
}
const hsLost = s => g().ops[s].filter(o => o.inc && isTeamOp(o)).length;
const hsMk = s => ((g() || {}).hsK || [])[s] || 0;
const hsVy = s => ((g() || {}).hsV || [])[s] || [];
/* a marker is placed anew: the app asks for its place again */
const mkNew = (s, ...k) => {
  const G = g();
  if (G.tmk) G.tmk = G.tmk.filter(m => !(m.s === s && k.includes(m.k)));
};
function hsPlace(s, v) {
  const G = g();
  (G.hsK = G.hsK || [0, 0])[s] = v;
  mkNew(s, 'hsat', 'hsde');
  return `${v === 'a' ? 'Attack' : 'Defence'} marker placed`;
}
function hsScan(s, on) {
  const G = g();
  (G.hsP = G.hsP || [0, 0])[s] = on;
  mkNew(s, 'hspa');
}
/* Hit stat of the weapon before Proximate Firepower: not better than 3+ with it */
const hsHit = c => (+c.w.hit || 4) + (c.d.cond.injA && !noInj(0) && !(c.a && c.a.hsAn) ? 1 : 0) - (c.o && c.o.tpl === 'hsgr' && /grenade/i.test(c.w.n || '') ? 1 : 0);
/* the active operative of either player stands within 3" of a Utility Grenade marker */
const hsUtil = a =>
  a.int || !hsSides().some(s => hsVy(s).length)
    ? ''
    : `<div class="row nwr" style="margin:8px 0"><button data-a="f:hsut" class="${a.hsU ? 'on' : ''}" aria-pressed="${!!a.hsU}">${a.hsU ? '✓ Within' : 'Within'} 3" of a Utility Grenade marker: Pick Up Marker and mission actions cost 1 more AP</button>${ib('ta|hearthkyn-salvager|hsgr|1', 'Vâyr-3 Utility Grenade explain')}</div>`;

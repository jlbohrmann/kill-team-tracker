/* teams/farstalker-kinband: Farstalker Kinband: datacards, ploys, equipment; Call the Kill, Victory Shriek, change of order (Ready step, instead of counteracting), Quick Draw, Bad-tempered, Gather, Savage Assault, Stealth Attack, Pech’ra marker */
const FKBL = ['Blade', 'M', 3, 3, 3, 5, ''],
  FKRI = h => ['Kroot rifle', 'R', 4, h, 3, 4, ''],
  FKSC = ['Kroot scattergun', 'R', 4, 3, 3, 3, 'Range 6"'],
  /* weapons that Piercing Shot and Toxin Shot are for */
  FKSH = '^(kroot rifle|kroot scattergun|dual kroot pistols \\(focused)',
  FKFI = { bal: 1 };
const fkOp = (k, n, wp, ab, x) => Object.assign({ k, n: 'Kroot ' + n, apl: 2, mv: 6, sv: 5, w: 8, base: 28, wp, ab }, x);
addTeam('farstalker-kinband', {
  data: {
    arch: ['Infiltration', 'Recon'],
    about: 'Twelve Kroot hunters: fragile, but many, fast to change their orders and dangerous up close. They mark one enemy after the other and hunt it down.',
    size: 12,
    sel: '1 Kill-broker and 11 more Kroot: Warriors as often as you like, up to two Hounds, and Bow-hunter, Cold-blood, Cut-skin, Heavy Gunner, Long-sight, Pistolier, Stalker and Tracker once each.',
    ops: [
      fkOp('fkkb', 'Kill-broker', [FKRI(3), ['Pulse weapon', 'R', 4, 4, 4, 5, ''], ['Ritual blade', 'M', 4, 3, 4, 5, '']], [
        ['Call the Kill', 'STRATEGIC GAMBIT if it is in the killzone. Select one enemy operative as your mark for this Turning Point: your operatives have Balanced when they shoot it, fight it or retaliate against it. When the mark is incapacitated, you can select a new one at the end of that action.'],
        ['Victory Shriek', 'When your mark is incapacitated, one of your operatives within 6" of the Kill-broker has Balanced for the rest of the battle. Each operative only once.'],
      ], { w: 9, base: 32, lead: 1, must: 1, lo: [[['Kroot rifle', 'Pulse weapon']]] }),
      fkOp('fkbo', 'Bow-hunter', [
        ['Accelerator bow (fused arrow)', 'R', 4, 3, 4, 5, 'Piercing 1'],
        ['Accelerator bow (glide arrow)', 'R', 4, 3, 3, 4, 'Silent'],
        ['Accelerator bow (voltaic arrow)', 'R', 4, 3, 3, 5, 'Blast 1"'],
        FKBL,
      ], [['Energise (1AP)', 'Its accelerator bow has Lethal 5+ until it has shot with it, or until the end of the Turning Point. Not within enemy control range.']]),
      fkOp('fkcb', 'Cold-blood', [FKRI(3), FKBL], [
        ['Hardy', 'An attack dice that would inflict Critical Dmg on it can inflict Normal Dmg instead.'],
        ['Cold-blooded', 'Against a wounded enemy operative its weapons have Lethal 5+, against an injured one Rending, too. Also when it retaliates.'],
      ], { w: 9 }),
      fkOp('fkcs', 'Cut-skin', [['Cut-skin’s blades', 'M', 4, 3, 3, 5, 'Ceaseless, Lethal 5+']], [
        ['Vicious Duellist', 'When it fights or retaliates, each attack dice that the opponent discards as a fail inflicts 1 damage on the enemy operative.'],
        ['Savage Assault', 'After its first Fight action of an activation, if nobody was incapacitated in it, it can fight the same enemy operative again at once, for free.'],
      ]),
      fkOp('fkhg', 'Heavy Gunner', [
        ['Dvorgite skinner', 'R', 5, 2, 3, 3, 'Range 6", Heavy (Reposition only), Piercing 2, Torrent 2"'],
        ['Londaxi tribalest', 'R', 5, 4, 4, 5, 'Heavy (Reposition only), Piercing 1, Rending'],
        FKBL,
      ], [], { lo: [[['Dvorgite skinner', 'Londaxi tribalest']]] }),
      fkOp('fkho', 'Hound', [['Ripping fangs', 'M', 4, 3, 3, 4, 'Rending']], [
        ['Beast', 'It can only perform Charge, Dash, Fall Back, Fight, Gather, Guard, Reposition, Pick Up Marker and Place Marker, and only use the weapons of its datacard.'],
        ['Bad-tempered', 'When an enemy operative fights and could select the Hound, you can force it to do so. When an enemy operative ends a Charge within control range of another of your operatives within 3" of the Hound, and the Hound is not within enemy control range: it performs a free Charge at once that ends within control range of that enemy. Its order can change to Engage for it.'],
        ['Gather (1AP)', 'It performs a free Dash or Reposition. During the move it can perform a free Pick Up Marker or Place Marker action and then move the rest of the distance.'],
      ], { mv: 8, w: 7, multi: 2, solo: 1 }),
      fkOp('fkls', 'Long-sight', [
        ['Kroot hunting rifle (concealed)', 'R', 4, 2, 3, 3, 'Heavy, Devastating 3, Silent, Concealed Position'],
        ['Kroot hunting rifle (mobile)', 'R', 4, 3, 3, 4, ''],
        ['Kroot hunting rifle (stationary)', 'R', 4, 2, 3, 3, 'Heavy, Devastating 3'],
        FKBL,
      ], [
        ['Concealed Position', 'The concealed profile can only be used for its first Shoot action of the battle.'],
        ['Long-sight (1AP)', 'Until the start of its next activation the concealed and stationary profiles have Lethal 5+, and its targets cannot be obscured when it shoots with the hunting rifle. Not within enemy control range.'],
      ]),
      fkOp('fkpi', 'Pistolier', [
        ['Dual Kroot pistols (focused)', 'R', 4, 3, 3, 5, 'Range 8", Ceaseless, Lethal 5+'],
        ['Dual Kroot pistols (salvo)', 'R', 4, 3, 3, 5, 'Range 8", Salvo'],
        FKBL,
      ], [['Quick Draw', 'Once per Turning Point, while it is ready and an enemy operative selects it as the target of a shot (or hits it as a secondary target of Blast): it interrupts with a free Shoot action against the shooter with its dual Kroot pistols (focused), if that is a valid target. Its order can change to Engage for it.']]),
      fkOp('fkst', 'Stalker', [FKSC, ['Stalker’s blade', 'M', 4, 3, 3, 5, 'Balanced, Rending']], [
        ['Stalker', 'It can perform the Charge action with a Conceal order.'],
        ['Stealth Attack (2AP)', 'A free Charge without the additional 2", then a free Fight: after its first strike it can strike with another success at once. Only with a Conceal order, within 1" of Light or Heavy terrain and not within enemy control range.'],
      ]),
      fkOp('fktr', 'Tracker', [FKRI(4), FKBL], [
        ['Marked for the Hunt (1AP)', 'Place your Pech’ra marker visible to it, or on Vantage terrain of a visible terrain feature: your operatives that shoot an enemy operative within control range of it have Seek Light. It is removed when the Tracker is next activated. Not within enemy control range.'],
        ['From the Eye Above (1AP)', 'SUPPORT. One other of your operatives visible to and within 6" of it: +1 APL until the end of its next activation. Not within enemy control range.'],
      ]),
      fkOp('fkwa', 'Warrior', [FKRI(4), FKSC, FKBL], [
        ['Ready for Anything', 'Once per Turning Point, in the activation of one of your Warriors, it can use Meat, Piercing Shot or Toxin Shot, also without that equipment. This does not count for the limit of the equipment.'],
      ], { multi: 1, lo: [[['Kroot rifle', 'Kroot scattergun']]] }),
    ],
    fac: [
      ['Farstalker', 'Ready step: change the order of up to three of your operatives that are not within enemy control range. When you would counteract, you can change the order of one such operative instead: that is your turn to counteract, but this operative can still counteract later.'],
    ],
    ploys: [
      ['Cut-throats', 'S', 'Melee weapons: +1 Atk (max. 5).'],
      ['Rogue', 'S', 'Shot at: Saturate is ignored, and one more cover save, or one of them as a critical success.'],
      ['Prey', 'S', 'Shooting without Charge, Fall Back or Reposition before in that activation: Balanced and Severe.'],
      ['Bound', 'S', 'The first 2" of one climb up in each activation do not count.'],
      ['Savage Ambush', 'F', 'Ready and at terrain: it resolves the first attack dice when it is fought against.'],
      ['Slip Away', 'F', 'Fall Back costs 1 less AP in this activation.'],
      ['Poach', 'F', 'In this activation it only needs to contest a marker, not to control it.'],
      ['Vengeance for the Kinband', 'F', 'Relentless for the rest of the battle against the enemy that has incapacitated one of yours.'],
    ],
    eq: [
      ['Piercing Shot', 'Once per Turning Point: Kroot rifle, scattergun or dual pistols (focused) with Piercing 1 for one Shoot action. Not together with Toxin Shot.', { tp: 1 }],
      ['Toxin Shot', 'Once per Turning Point: Kroot rifle, scattergun or dual pistols (focused) with Lethal 5+ and Stun for one Shoot action. Not together with Piercing Shot.', { tp: 1 }],
      ['Meat', 'Once per Turning Point, when one of your operatives (no Hound) is activated outside enemy control range: it regains up to D3+1 lost wounds.', { tp: 1 }],
      ['Trophy', 'Once per battle, in the activation of one of your operatives (no Hound) outside enemy control range: +1 APL until the end of that activation.'],
    ],
  },
  tokens: [
    { k: 'fkmk', n: 'Call the Kill', t: 'The mark in this Turning Point: Kroot have Balanced against it.', sym: 'aim', col: '#ff6b5e', on: 'foe', tp: 1, c: 'A', bad: 1, kw: 'ta|farstalker-kinband|fkkb|0' },
    { k: 'fkvg', n: 'Vengeance for the Kinband', t: 'Kroot have Relentless against it for the rest of the battle.', sym: 'skull', col: '#ff9a4d', on: 'foe', c: 'F', bad: 1 },
    { k: 'fkvs', n: 'Victory Shriek', t: 'Its weapons have Balanced for the rest of the battle.', sym: 'voice', col: '#ffd34d', on: 'own', c: 'A', kw: 'ta|farstalker-kinband|fkkb|1' },
    { k: 'fken', n: 'Energise', t: 'The accelerator bow has Lethal 5+ until it has shot with it, or until the end of the Turning Point.', sym: 'En', col: '#7fd8ff', on: 'own', op: ['fkbo'], tp: 1, c: 'A', kw: 'ua|fken' },
    { k: 'fklg', n: 'Long-sight', t: 'Until the start of its next activation: Lethal 5+ (concealed, stationary), targets are not obscured.', sym: 'eye', col: '#7fd8ff', on: 'own', op: ['fkls'], act: 1, c: 'A', kw: 'ua|fklg' },
    { k: 'fkqd', n: 'Quick Draw', t: 'Used in this Turning Point.', sym: 'QD', col: '#ffd34d', on: 'own', op: ['fkpi'], used: 1, c: 'A', kw: 'ta|farstalker-kinband|fkpi|0', get: s => onceTP(s, 'fkqd') === g().tp },
    { k: 'fkra', n: 'Ready for Anything', t: 'Used in this Turning Point.', sym: 'RA', col: '#c9b6ff', on: 'own', used: 1, c: 'A', kw: 'ta|farstalker-kinband|fkwa|0', get: (s, o) => onceTP(s, 'fkra') === g().tp && teamTok(s, o) },
    { k: 'fkps', n: 'Piercing Shot', t: 'Used in this Turning Point.', sym: 'PS', col: '#c9d6e0', on: 'own', used: 1, c: 'E', get: (s, o) => onceTP(s, 'fkps') === g().tp && teamTok(s, o) },
    { k: 'fkts', n: 'Toxin Shot', t: 'Used in this Turning Point.', sym: 'poison', col: '#9be36b', on: 'own', used: 1, c: 'E', get: (s, o) => onceTP(s, 'fkts') === g().tp && teamTok(s, o) },
    { k: 'fkme', n: 'Meat', t: 'Used in this Turning Point.', sym: 'Me', col: '#ff9f8a', on: 'own', used: 1, c: 'E', get: (s, o) => onceTP(s, 'fkme') === g().tp && teamTok(s, o) },
    { k: 'fktp', n: 'Trophy', t: 'Used, not again in this battle.', sym: 'Tr', col: '#d9c08a', on: 'own', used: 1, c: 'E', get: (s, o) => !!onceTP(s, 'fktp') && teamTok(s, o) },
  ],
  markers: [
    { k: 'fkpm', n: 'Pech’ra Marker', sh: 'Pech’ra', t: 'Your operatives that shoot an enemy operative with this marker within its control range have Seek Light. Removed when the Tracker is next activated.', sym: 'eye', col: '#ffd34d', r: 1, ask: 1, h: 'visible to the Tracker, or on Vantage terrain of a visible terrain feature', on: s => fkPech(s), info: 'ta|farstalker-kinband|fktr|0' },
  ],
  PLOYX: {
    'Cut-throats': { k: 'Melee weapons of your operatives have +1 Atk, up to 5.', e: ['Until the end of the TP the Atk stat of the melee weapons of your operatives is 1 higher, to a maximum of 5. Also when they retaliate.'], m: 'f', r: 'ad', dn: '+1 Atk, max. 5.' },
    Rogue: {
      k: 'When your operatives are shot at, Saturate is ignored and their cover saves are better.',
      e: ['Until the end of the TP, when an operative shoots one of yours: ignore Saturate.', 'If you can retain cover saves, you can retain one more, or one of them as a critical success. Not cumulative with improved cover saves from Vantage terrain.'],
      m: 's',
      r: 'd',
      dn: 'Saturate is ignored; one more cover save, or one as a critical success.',
    },
    Prey: {
      k: 'Shooting without having charged, fallen back or repositioned in that activation: Balanced and Severe.',
      e: ['Until the end of the TP, when one of your operatives shoots in an activation in which it has not performed Charge, Fall Back or Reposition, its ranged weapons have Balanced and Severe.', 'A weapon that already has Balanced has Ceaseless and Severe instead.', 'It can still perform those actions afterwards.'],
      act: 1,
      m: 's',
      r: 'a',
      dn: 'No Charge, Fall Back or Reposition before: Balanced and Severe.',
    },
    Bound: { k: 'In each activation the first 2" of one climb up do not count.', e: ['Until the end of the TP, during the activation of each of your operatives, you can ignore the first 2" of vertical distance of one climb up.'] },
    'Savage Ambush': {
      k: 'Your operative resolves the first attack dice of this fight.',
      w: 'When a ready operative of yours with Light or Heavy terrain within its control range is selected to fight against.',
      e: ['When the attack dice are resolved, you resolve the first one, although you are the defender.'],
      m: 'f',
      r: 'd',
      dn: 'You resolve the first attack dice.',
    },
    'Slip Away': { k: 'Fall Back costs 1 less AP in this activation.', w: 'In the activation of one of your operatives, before or after an action.', e: ['Until the end of this activation the operative can perform Fall Back for 1 less AP.'] },
    Poach: {
      k: 'In this activation it only needs to contest a marker, not to control it.',
      w: 'In the activation of one of your operatives.',
      e: ['Until the end of the activation it can perform Pick Up Marker and mission actions that normally need control of a marker as long as it contests that marker.', 'This takes precedence over the conditions of the action.'],
    },
    'Vengeance for the Kinband': {
      k: 'Your operatives have Relentless against the killer for the rest of the battle.',
      w: 'When one of your operatives is incapacitated by an enemy operative.',
      e: ['Until the end of the battle, your other operatives have Relentless when they shoot that enemy operative, fight it or retaliate against it.', 'You cannot use this ploy again until that enemy operative is incapacitated.'],
    },
  },
  MOM: {
    'Savage Ambush': { at: 'target', by: 'd', m: 'f', if: () => ((dOp(1) || {}).st === 'R' ? '' : 'Only for a ready operative') },
    'Slip Away': { at: 'act', if: a => (a.ca || a.int ? NOCA : didAct(a, 'fb') ? 'It has already performed Fall Back' : '') },
    Poach: { at: 'act', if: a => (a.ca || a.int ? NOCA : '') },
    'Vengeance for the Kinband': { at: 'inc' },
  },
  SPCOND: { Bound: () => 'one climb up in its activation' },
  SPTXT: {
    'Cut-throats': 'melee weapons +1 Atk, max. 5',
    Rogue: 'Saturate is ignored; one more cover save, or one as a critical success',
    Prey: 'Balanced and Severe when it shoots without having charged, fallen back or repositioned',
    Bound: 'the first 2" of one climb up do not count',
  },
  FEX: {
    'Piercing Shot': ['Once per TP, when one of your operatives shoots and you select a Kroot rifle, Kroot scattergun or dual Kroot pistols (focused):', 'the weapon has Piercing 1 until the end of that action.', 'Not together with Toxin Shot in one action.'],
    'Toxin Shot': ['Once per TP, when one of your operatives shoots and you select a Kroot rifle, Kroot scattergun or dual Kroot pistols (focused):', 'the weapon has Lethal 5+ and Stun until the end of that action.', 'Not together with Piercing Shot in one action.'],
    Meat: ['Once per TP, when one of your operatives (no Hound) is activated and is not within control range of an enemy operative:', 'it regains up to D3+1 lost wounds.'],
    Trophy: ['Once per battle, in the activation of one of your operatives (no Hound), before or after an action, if it is not within control range of an enemy operative:', '+1 APL until the end of that activation.'],
  },
  UACT: {
    fkbo: [['fken', 'Energise']],
    fkho: [['fkga', 'Gather']],
    fkls: [['fklg', 'Long-sight']],
    fkst: [['fksa', 'Stealth Attack']],
    fktr: [['fkma', 'Marked for the Hunt'], ['fkey', 'From the Eye Above']],
  },
  UTX: {
    fken: 'All profiles of its accelerator bow have Lethal 5+ until it has shot with it, or until the end of the Turning Point. Not within control range of an enemy operative.',
    fkga: 'It performs a free Dash or Reposition action. During that move it can perform a free Pick Up Marker or Place Marker action (control of the marker is determined at that moment) and then use the rest of the distance.',
    fklg: 'Until the start of its next activation the concealed and stationary profiles of its Kroot hunting rifle have Lethal 5+, and enemy operatives cannot be obscured when it shoots with that rifle. Not within control range of an enemy operative.',
    fksa: '2AP. It performs a free Charge of no more than its Move stat, then a free Fight: after its first strike it can strike with another success at once, before your opponent. Not with an Engage order, within control range of an enemy operative, or more than 1" from Light and Heavy terrain.',
    fkma: 'Place your Pech’ra marker visible to this operative, or on Vantage terrain of a visible terrain feature. Your operatives that shoot an enemy operative with the marker within its control range have Seek Light. Removed at the start of its next activation, or when the action is performed again. Not within control range of an enemy operative.',
    fkey: 'SUPPORT. One other of your operatives visible to and within 6" of this operative: +1 APL until the end of its next activation. Not within control range of an enemy operative.',
  },
  UAX: {
    fken: { do: (a, o) => ((o.tok = Object.assign({}, o.tok, { fken: 1 })), 'the accelerator bow has Lethal 5+') },
    fklg: { do: (a, o) => ((o.tok = Object.assign({}, o.tok, { fklg: 1 })), 'Lethal 5+ and no obscured targets until its next activation') },
    fkga: {
      why: a => (['rep', 'dash'].every(k => didAct(a, k) || Object.keys(EXCL).some(x => didAct(a, x) && EXCL[x].includes(k))) ? 'no Dash or Reposition possible any more' : ''),
      do: () => 'now a free Dash or Reposition action, then a free Pick Up Marker or Place Marker action if you like',
    },
    fksa: {
      why: (a, o) => (o.order !== 'C' ? 'only with a Conceal order' : ['rep', 'dash', 'fb', 'chg', 'fgt'].filter(k => didAct(a, k)).map(k => 'not after ' + ACTN[k])[0] || ''),
      to: a => foeOps(a.s, a.ctrl),
      do: (a, o, x) => {
        freeAct(a, 'chg', 'Charge (Stealth Attack, up to its Move)');
        freeAct(a, 'fgt', 'Fight (Stealth Attack)');
        a.cr = 1;
        atkStart('fgt');
        a.atk.fksa = [sideOf(x), x.id];
        atkAim([sideOf(x), x]);
        return `Charge and Fight against ${x.name}`;
      },
    },
    fkma: {
      do: a => {
        fkPechSet(a.s, 1);
        return 'place the Pech’ra marker';
      },
    },
    fkey: { to: (a, o) => ownOps(a.s).filter(x => x !== o), do: (a, o, x) => (aplUp(x, 'From the Eye Above'), `${x.name}: +1 APL`) },
  },
  LASTACT: {
    'Quick Draw': { team: 'farstalker-kinband', ploy: 1, live: 1, only: ['sht'], no: [], t: () => 'one free Shoot action with its dual Kroot pistols (focused) against the operative that shoots at it.' },
    'Bad-tempered': { team: 'farstalker-kinband', ploy: 1, live: 1, only: ['chg'], no: [], t: () => 'one free Charge action that ends within control range of the enemy operative that has charged. It has an Engage order now.' },
  },
  OPSQ: {
    'Call the Kill': { t: 'The mark is incapacitated. Which enemy operative is the new one for this Turning Point?', who: 'foe', max: 1, do: (s, o) => fkMark(o) },
    'Victory Shriek': {
      t: 'The mark is incapacitated. Which operative within 6" of the Kill-broker has Balanced for the rest of the battle?',
      max: 1,
      if: (s, o) => !(o.tok || {}).fkvs,
      do: (s, o) => {
        o.tok = Object.assign({}, o.tok, { fkvs: 1 });
        return 'Balanced for the rest of the battle';
      },
    },
    'Vengeance for the Kinband': {
      t: 'Which enemy operative has incapacitated it?',
      who: 'foe',
      max: 1,
      if: (s, o) => !(g().fkK || [])[s] || g().fkK[s] == o.id,
      do: (s, o) => {
        o.tok = Object.assign({}, o.tok, { fkvg: 1 });
        return 'Relentless against it for the rest of the battle';
      },
    },
  },
  FREEFX: {
    Prey: { Balanced: [['s', 'a', { wr: { bal: 1, sev: 1 } }]], 'already Balanced': [['s', 'a', { wr: { cea: 1, sev: 1 } }]] },
    'Cold-blooded': { wounded: [['s', 'a', { wr: { leth: 5 } }], ['f', 'ad', { wr: { leth: 5 } }]], injured: [['s', 'a', { wr: { leth: 5, ren: 1 } }], ['f', 'ad', { wr: { leth: 5, ren: 1 } }]] },
    'Stealth Attack': [['f', 'a', { dbl: 1 }]],
    'Ready for Anything': { 'Piercing Shot': [['s', 'a', { wr: { prc: 1 } }]], 'Toxin Shot': [['s', 'a', { wr: { leth: 5, stun: 1 } }]] },
  },
  rules: [
    { n: 'Call the Kill', m: 's', r: 'a', if: c => fkIs(c, 'fkmk') && !fkPrey(c), fx: { wr: FKFI } },
    { n: 'Call the Kill', m: 'f', r: 'ad', if: c => fkIs(c, 'fkmk'), fx: { wr: FKFI } },
    { n: 'Victory Shriek', m: 's', r: 'a', if: c => fkSh(c) && !fkPrey(c), fx: { wr: FKFI } },
    { n: 'Victory Shriek', m: 'f', r: 'ad', if: fkSh, fx: { wr: FKFI } },
    { n: 'Vengeance for the Kinband', m: 's', r: 'a', if: c => fkIs(c, 'fkvg'), fx: { wr: { rel: 1 } } },
    { n: 'Vengeance for the Kinband', m: 'f', r: 'ad', if: c => fkIs(c, 'fkvg'), fx: { wr: { rel: 1 } } },
    { n: 'Cut-throats', m: 'f', r: 'ad', ploy: 1, fx: { atk: 1, max: 5 } },
    { n: 'Rogue', m: 's', r: 'd', ploy: 1, fx: { nosat: 1, cov: 2 } },
    { n: 'Prey', m: 's', r: 'a', ploy: 1, act: 1, if: fkPrey, fx: c => ({ wr: c.w.r.bal || fkIs(c, 'fkmk') || fkSh(c) ? { cea: 1, sev: 1 } : { bal: 1, sev: 1 } }) },
    { n: 'Savage Ambush', m: 'f', r: 'd', fp: 'atk', fx: { first: 1 } },
    { n: 'Hardy', m: 'sf', r: 'ad', op: ['fkcb'], if: c => !c.shoot || !!c.side, fx: { hdy: 1 } },
    { n: 'Cold-blooded', m: 's', r: 'a', op: ['fkcb'], if: fkWnd, fx: fkCold },
    { n: 'Cold-blooded', m: 'f', r: 'ad', op: ['fkcb'], if: fkWnd, fx: fkCold },
    { n: 'Vicious Duellist', m: 'f', r: 'ad', op: ['fkcs'], fx: { cut1: 1 } },
    { n: 'Energise', m: 's', r: 'a', op: ['fkbo'], wp: '^accelerator bow', if: c => !!(c.o.tok || {}).fken, fx: { wr: { leth: 5 } } },
    { n: 'Long-sight', m: 's', r: 'a', op: ['fkls'], wp: '^kroot hunting rifle', if: c => !!(c.o.tok || {}).fklg, fx: c => (/mobile/.test(c.w.n) ? { noobs: 1 } : { noobs: 1, wr: { leth: 5 } }) },
    { n: 'Stealth Attack', m: 'f', r: 'a', op: ['fkst'], if: c => !!(c.a && c.a.atk && c.a.atk.fksa), fx: { dbl: 1 } },
    { n: 'Marked for the Hunt', m: 's', r: 'a', if: c => fkPech(c.s), ask: 'the Pech’ra marker is within control range of the target', fx: { wr: { seekl: 1 } } },
    { n: 'Piercing Shot', key: 'fkps', k: 'fkps', m: 's', r: 'a', eq: 1, per: 'tp', wp: FKSH, if: c => !fkOne(c, 'fkps'), ask: 'Piercing 1 for this Shoot action, once per Turning Point', fx: { wr: { prc: 1 } } },
    { n: 'Toxin Shot', key: 'fkts', k: 'fkts', m: 's', r: 'a', eq: 1, per: 'tp', wp: FKSH, if: c => !fkOne(c, 'fkts'), ask: 'Lethal 5+ and Stun for this Shoot action, once per Turning Point', fx: { wr: { leth: 5, stun: 1 } } },
    {
      n: 'Ready for Anything',
      key: 'fkra',
      k: 'fkra',
      m: 's',
      r: 'a',
      op: ['fkwa'],
      act: 1,
      per: 'tp',
      wp: FKSH,
      if: c => !fkOne(c, 'fkra'),
      vars: [
        ['p', 'Piercing Shot: Piercing 1', { wr: { prc: 1 } }],
        ['t', 'Toxin Shot: Lethal 5+ and Stun', { wr: { leth: 5, stun: 1 } }],
      ],
    },
  ],
  gambits: [
    {
      k: 'fkck',
      n: 'Call the Kill',
      op: ['fkkb'],
      t: 'Which enemy operative is your mark for this Turning Point? Your operatives have Balanced against it.',
      pick: s => opPick(foeOps(s)),
      do: (s, v) => {
        const o = foeOps(s).find(x => x.id == v);
        return `${o.name}: ${fkMark(o)}`;
      },
    },
  ],
  btns: [
    { k: 'fkme', n: 'Meat', per: 'tp', if: (a, o, s) => eqHas(s, 'Meat') && fkMeat(a, o), lab: (a, o) => `Meat: ${o.name} regains up to D3+1 lost wounds`, do: (a, o) => fkEat(a, o, 'Meat') },
    { k: 'fkra', n: 'Ready for Anything', op: ['fkwa'], per: 'tp', if: (a, o) => fkMeat(a, o), lab: 'Ready for Anything: Meat, it regains up to D3+1 lost wounds', do: (a, o) => fkEat(a, o, 'Ready for Anything') },
    {
      k: 'fktp',
      n: 'Trophy',
      per: 'battle',
      if: (a, o, s) => eqHas(s, 'Trophy') && !a.ca && !a.int && o.tpl !== 'fkho' && a.cr !== 1,
      lab: 'Trophy: +1 APL in this activation (not within enemy control range)',
      do: a => {
        a.fkT = 1;
        return '+1 APL until the end of this activation';
      },
    },
    {
      k: 'fkbt',
      n: 'Bad-tempered',
      foe: 1,
      if: (a, o, s) => !a.int && !a.atk && (a.acts[a.acts.length - 1] || [])[0] === 'chg' && fkDogs(a, s).length > 0,
      t: (a, o) => `Has ${o.name} charged another of your operatives within 3" of a Hound that is not within enemy control range itself? Then the Hound performs a free Charge that ends within control range of ${o.name}, with an Engage order.`,
      pick: (a, o, s) => opPick(fkDogs(a, s)),
      do: (a, o, v, s) => {
        const h = opAt(s, v);
        a.fkB = (a.fkB || []).concat(h.id);
        h.order = 'E';
        tmFree(s, h, 'Bad-tempered');
        g().act.cr = 0;
        return `${h.name} performs a free Charge`;
      },
    },
  ],
  hints: [
    { n: 'Bad-tempered', foe: 1, if: (a, o, s) => !a.int && !!opTpl(s, 'fkho') && !didAct(a, 'fgt'), t: 'if this operative fights and could select a Hound, you can force it to fight the Hound.' },
    { n: 'Gather', op: ['fkho'], if: a => fkGa(a, FKGM), t: 'perform the free Dash or Reposition now.' },
    { n: 'Gather', op: ['fkho'], if: a => fkGa(a, FKGP), t: 'one Pick Up Marker or Place Marker is free, at any point of the free move. Then it can move the rest of the distance.' },
    { n: 'Bound', if: (a, o) => ployOn(a.s, 'Bound') && !a.ca && !a.int, t: 'the first 2" of one climb up do not count.' },
    { n: 'Slip Away', if: a => fkFp(a, 'Slip Away'), t: 'Fall Back costs 1 less AP.' },
    { n: 'Poach', if: a => fkFp(a, 'Poach'), t: 'it only needs to contest a marker for Pick Up Marker and mission actions, not to control it.' },
    { n: 'Savage Assault', op: ['fkcs'], if: a => fkAgain(a), t: a => `it can fight ${opAt(...a.fkF).name} again at once, for free.` },
    { n: 'Stealth Attack', op: ['fkst'], if: (a, o) => !a.ca && o.order === 'C' && !a.acts.length, t: 'only within 1" of Light or Heavy terrain.' },
  ],
  hooks: {
    start: (a, o) => {
      if (isFk(a.s) && o.tpl === 'fktr' && !a.ca && !a.int && fkPech(a.s)) fkPechSet(a.s, 0);
    },
    chgC: (a, o) => (o.tpl === 'fkst' ? 'Stalker' : ''),
    cost: (a, k) => (k === 'fksa' ? [2] : null),
    less: (a, o, k, c) => {
      if (!isFk(a.s) || !isTeamOp(o)) return null;
      if (k === 'fb' && fkFp(a, 'Slip Away')) return [Math.max(0, c - 1)];
      if (k === 'fgt' && fkAgain(a)) return [0];
      return o.tpl === 'fkho' && [FKGM, FKGP].some(re => re.test(k) && fkGa(a, re)) ? [0] : null;
    },
    twice: (a, o, k) => k === 'fgt' && isFk(a.s) && fkAgain(a),
    only: a => (a && a.atk && a.atk.fksa) || (a && a.int && a.int.n === 'Quick Draw' && a.int.foe) || (a && a.fkF && a.atk && a.atk.k === 'fgt' && !a.int && a.acts.filter(x => sameAct(x[0], 'fgt')).length === 2 ? a.fkF : null),
    wpWhy: (a, o, x) => (a.int && a.int.n === 'Quick Draw' && x[0] !== 'Dual Kroot pistols (focused)' ? 'only the dual Kroot pistols (focused)' : ''),
    actWhy: (a, o, k) => (o.tpl === 'fkho' && isFk(a.s) && !/^(chg|dash|fb|fgt|door|ua:fkga|guard|rep|pick|place)$/.test(k) ? 'Beast: it cannot perform this action' : ''),
    apl: (a, o) => (a && a.fkT && a.id == o.id ? [['E', 'Trophy', 1, 'until the end of this activation']] : []),
    d3: (a, o, q, r) => {
      if (q.k !== 'fkme') return false;
      const x = opAt(a.s, q.id);
      a.uaM = `${q.n0}: ${x.name} regains ${heal(x, r + 1)} wounds`;
      log(a.uaM);
      return true;
    },
    ployNo: (s, x) => (isFk(s) && x.n === 'Vengeance for the Kinband' && g().ops.some((l, i) => i !== s && l.some(o => !o.inc && (o.tok || {}).fkvg)) ? 'Not until the enemy operative of the last one is incapacitated' : ''),
    ploy: (s, n, back, a) => {
      if (isFk(s) && a && /^(Slip Away|Poach)$/.test(n)) a.fkU = (a.fkU || []).filter(x => x !== n).concat(back ? [] : [n]);
      if (isFk(s) && n === 'Vengeance for the Kinband' && back) g().ops.forEach((l, i) => i !== s && l.forEach(o => !o.inc && (o.tok || {}).fkvg && (o.tok = Object.assign({}, o.tok, { fkvg: 0 }))));
    },
    inc: (s, o) => {
      const G = g(),
        a = G.act;
      fkSides().forEach(t => {
        if (t === s) {
          (G.fkK = G.fkK || [0, 0])[t] = fkKiller(s, o);
          return;
        }
        if (!(o.tok || {}).fkmk) return;
        o.tok = Object.assign({}, o.tok, { fkmk: 0 });
        if (opTpl(t, 'fkkb') && ownOps(t).some(x => !(x.tok || {}).fkvs)) opsAsk(t, 'Victory Shriek');
        /* official answer: with Blast or Torrent the new mark is selected at the end of the action */
        if (a && a.atk) a.fkN = t + 1;
        else if (foeOps(t).length) opsAsk(t, 'Call the Kill');
      });
    },
    fired: (a, d, t) => {
      if (!a) return;
      if (a.fkN) {
        if (foeOps(a.fkN - 1).length) opsAsk(a.fkN - 1, 'Call the Kill');
        delete a.fkN;
      }
      if (!isFk(a.s)) return;
      const o = opAt(a.s, a.id),
        x = opAt(d.ds, d.dop);
      if (o && o.tpl === 'fkbo' && t.k === 'sht' && (o.tok || {}).fken && /^accelerator bow/i.test(d.aw.n || '')) o.tok = Object.assign({}, o.tok, { fken: 0 });
      if (o && o.tpl === 'fkcs' && t.k === 'fgt' && !a.ca && !a.int && !a.fkF && x && !x.inc && !o.inc) a.fkF = [d.ds, x.id];
    },
    react: t => {
      const a = g().act,
        s = D().ds,
        o = dOp(1);
      if (t.st !== 'target' || t.k !== 'sht' || !isFk(s) || gbNpo(s) || s === a.s || !o || o.tpl !== 'fkpi' || o.inc || o.st !== 'R' || onceTP(s, 'fkqd') === g().tp || !actOp()) return [];
      const x = actOp();
      return [{ s, n: 'Quick Draw', h: `<h3>${esc(pname(s))}: use Quick Draw?${nib('Quick Draw', s)}</h3><p class="sm">${esc(o.name)} interrupts with a free Shoot action against ${esc(x.name)}, if that is within 8" and a valid target. Its order becomes Engage. Once per Turning Point.</p><div class="row"><button class="pri" data-a="f:fkqd" data-s="${s}">Quick Draw</button></div>` }];
    },
    click: (k, t) => {
      const G = g(),
        s = +t.dataset.s;
      if (k === 'fkqd') {
        const p = atkNow(),
          o = dOp(1);
        if (!p || !isFk(s) || !o || o.tpl !== 'fkpi' || onceTP(s, 'fkqd') === G.tp) return false;
        push();
        onceDo(s, 'fkqd');
        const f = [G.act.s, G.act.id];
        tmFree(s, o, 'Quick Draw', { foe: f });
        G.act.cr = 0;
        o.order = 'E';
        actAdd('sht', 1, 'Shoot');
        atkStart('sht', 'Dual Kroot pistols (focused)');
        return true;
      }
      if (k !== 'fkca' || !fkCaOk(s)) return false;
      const o = opAt(s, t.dataset.id);
      if (!o || !inKz(o)) return false;
      push();
      o.order = o.order === 'E' ? 'C' : 'E';
      log(`${pname(s)} changes an order instead of counteracting (Farstalker): ${o.name}, ${ORDN[o.order]}`);
      if (nem()) nAdvance();
      else G.turn = 1 - G.turn;
      return true;
    },
    caH: s =>
      isFk(s) && !gbNpo(s) && ownOps(s).length
        ? `<div class="box"><h3>Farstalker${nib('Farstalker', s)}</h3><p class="sm">Instead of counteracting, change the order of one operative that is not within enemy control range. It can still counteract later.</p><div class="acts">${ownOps(s)
            .map(o => `<button data-a="f:fkca" data-s="${s}" data-id="${esc(o.id)}">${esc(o.name)}<i>${ORDN[o.order]} to ${ORDN[o.order === 'E' ? 'C' : 'E']}</i></button>`)
            .join('')}</div></div>`
        : '',
    ready: () => delete g().fkR,
    rd: s => fkRd(s),
  },
});
/* ================= CODE ================= */
/* G.fkP[s] = 1: the Pech'ra marker is in the killzone;   G.fkK[s] = id of the enemy that has incapacitated the last one (0 = not known);   G.fkR[s] = operatives whose order was changed in this Ready step;
   a.fkU = Slip Away, Poach used in this activation;   a.fkT = Trophy;   a.fkF = [side, id] of the enemy of the first fight of the Cut-skin;   a.fkB = Hounds that have used Bad-tempered in this activation;   a.fkN = 1 + player who selects a new mark after this action;   a.atk.fksa = Stealth Attack: the only target */
function isFk(s) {
  return isT(s, 'farstalker-kinband');
}
const fkSides = () => [0, 1].filter(s => isFk(s) && !gbNpo(s));
const fkFp = (a, n) => (a.fkU || []).includes(n);
/* ---------- marks ---------- */
function fkIs(c, k) {
  return !!((c.x || {}).tok || {})[k];
}
function fkSh(c) {
  return !!((c.o || {}).tok || {}).fkvs;
}
function fkMark(o) {
  g().ops[sideOf(o)].forEach(x => (x.tok || {}).fkmk && (x.tok = Object.assign({}, x.tok, { fkmk: 0 })));
  o.tok = Object.assign({}, o.tok, { fkmk: 1 });
  return 'the mark for this Turning Point';
}
/* the enemy operative that has incapacitated o in the attack going on or just over, 0 = not known */
function fkKiller(s, o) {
  const a = g().act,
    d = D();
  if (!a) return 0;
  if (a.s !== s) return a.id;
  return a.id == o.id && d.mode === 'fight' && d.dop ? d.dop : 0;
}
/* ---------- weapons ---------- */
/* Prey applies to this shot */
function fkPrey(c) {
  return !!c.a && !c.a.ca && ployOn(c.s, 'Prey') && !['chg', 'fb', 'rep'].some(k => didAct(c.a, k));
}
function fkWnd(c) {
  return !!c.x && c.x.w < c.x.mw;
}
function fkCold(c) {
  return { wr: isInj(c.x) ? { leth: 5, ren: 1 } : { leth: 5 } };
}
/* Piercing Shot, Toxin Shot, Ready for Anything: another one than k is selected for this shot */
const fkOne = (c, k) => ['fkps', 'fkts', 'fkra'].some(x => x !== k && dOpt(c.side)[x]);
/* ---------- Pech'ra marker ---------- */
const fkPech = s => !!((g() || {}).fkP || [])[s];
function fkPechSet(s, on) {
  const G = g();
  (G.fkP = G.fkP || [0, 0])[s] = on;
  mkNew(s, 'fkpm');
}
/* ---------- activation ---------- */
/* Gather (also of the Canid of the Elucidian Starstriders, u = its key): is this part of it still to come? The marker action can be entered before or after the free move */
const FKGM = /^(rep|dash)$/,
  FKGP = /^(pick|place)$/;
function fkGa(a, re, u = 'ua:fkga') {
  const l = a.acts.map(x => x[0]),
    i = l.lastIndexOf(u),
    after = l.slice(i + 1);
  return i >= 0 && after.length < 2 && !after.some(k => re.test(k) || !(FKGM.test(k) || FKGP.test(k)));
}
/* Savage Assault: the second Fight action is possible right now */
function fkAgain(a) {
  const l = a.acts.filter(x => sameAct(x[0], 'fgt'));
  return !!a.fkF && !a.ca && !a.int && l.length === 1 && a.acts[a.acts.length - 1] === l[0] && !(opAt(...a.fkF) || { inc: 1 }).inc;
}
const fkMeat = (a, o) => !a.ca && !a.int && !a.acts.length && o.tpl !== 'fkho' && o.w < o.mw && a.cr !== 1;
function fkEat(a, o, n) {
  d3Add(a, { k: 'fkme', id: o.id, n0: n, lab: `${n}: ${o.name} regains up to D3+1 lost wounds` });
  return '';
}
const fkDogs = (a, s) => ownOps(s).filter(x => x.tpl === 'fkho' && !(a.fkB || []).includes(x.id));
/* ---------- Farstalker ---------- */
const fkCaOk = s => isFk(s) && !gbNpo(s) && g().step === 'fire' && !g().act && !(g().pend || []).length && (nem() ? g().turn === s && !(g().cur && g().cur.w) && nSlot(s) === 'ca' : fireMode() === 'ca' && curSide() === s);
function fkRd(s) {
  if (!isFk(s) || gbNpo(s)) return [];
  const G = g(),
    L = ((G.fkR || [])[s] || []).slice(),
    nm = id => (opAt(s, id) || {}).name || '';
  return [
    {
      k: 'fkr' + s,
      s,
      n: 'Farstalker',
      info: 'tf|farstalker-kinband|0',
      h: B => `<h4 class="ask">${askBy(s)}: change the order of up to three operatives?</h4><p class="sm">Only operatives that are not within enemy control range. ${L.length ? `Changed: ${esc(L.map(nm).join(', '))}. ` : ''}${3 - L.length} left.</p><div class="acts">${ownOps(s)
        .map(o => B(o.id, `${L.includes(o.id) ? '✓ ' : ''}${esc(o.name)}<i>${ORDN[o.order]}${L.includes(o.id) ? ', tap to take back' : ''}</i>`, L.length > 2 && !L.includes(o.id) ? 'disabled' : ''))
        .join('')}</div><div class="row">${B('no', L.length ? 'Done' : 'No change', 'class="pri"')}</div>`,
      val: v => (v === '-' ? 'no order changed' : v),
      do: v => {
        if (v === 'no') {
          if (L.length) log(`${pname(s)}: Farstalker, order changed: ${L.map(nm).join(', ')}`);
          return L.map(nm).join(', ') || '-';
        }
        const o = opAt(s, v);
        if (!o) return null;
        o.order = o.order === 'E' ? 'C' : 'E';
        (G.fkR = (G.fkR || [[], []]).map(x => x.slice()))[s] = L.includes(o.id) ? L.filter(x => x !== o.id) : L.concat(o.id);
        return null;
      },
    },
  ];
}

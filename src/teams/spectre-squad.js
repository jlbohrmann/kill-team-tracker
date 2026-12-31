/* teams/spectre-squad: Spectre Squad: datacards, ploys, equipment; Elite Fieldcraft (points, interruptions), Camo Cloaks, Ambushing Volley, Patience, Silent Killers, Melta Mine */
const SPLA = [[['Lascarbine', 'Lasrifle']]];
addTeam('spectre-squad', {
  ctl: [{ n: 'Expendable', op: ['spbe'], no: 1 }],
  brief: 1,
  data: {
    arch: ['Infiltration', 'Recon'],
    about: 'Camouflaged veterans. With Fieldcraft points they interrupt the activations of enemy operatives to shoot or to slip away.',
    size: 11,
    sel: '1 Veteran Sergeant, 1 Vox-Relay Beacon and 9 others: each one of the list once, any number of Troopers.',
    ops: [
      {
        k: 'spse', n: 'Spectre Veteran Sergeant', apl: 2, mv: 6, sv: 5, w: 9, base: 28, lead: 1, must: 1, wp: [['Scoped lascarbine', 'R', 4, 3, 2, 3, 'Lethal 5+, Rending'], ['Bionic arm', 'M', 3, 3, 3, 4, '']],
        ab: [['Issue Mission (0AP)', 'One expended operative visible to it (not the Vox-Relay Beacon) that has not used Elite Fieldcraft in this Turning Point can still interrupt with it. Then it cannot counteract in this Turning Point, and it cannot perform a second Reposition. Not within enemy control range.']],
      },
      {
        k: 'spbe', n: 'Spectre Vox-Relay Beacon', apl: 1, mv: 0, sv: 5, w: 3, base: 25, must: 1, solo: 1, noKill: 1, noMed: 1, wp: [],
        ab: [
          ['Pre-Deploy', 'It can be set up outside of your drop zone, wholly within your territory and more than 2" from markers and equipment terrain.'],
          ['Expendable', 'It can only perform Signal, and it cannot counteract, retaliate, assist or contest markers. It is ignored for the Kill Op of your opponent, and for victory conditions and VP about operatives that escape, survive or are incapacitated. Operatives can move through it, and its control range can be ignored.'],
          ['Signal (1AP)', 'One other of your operatives (from the Beacon: within 6" of it, from the Vox-Operator: visible to it and not the Beacon) has +1 APL until the end of its next activation. Not within enemy control range.'],
        ],
      },
      {
        k: 'spme', n: 'Spectre Field Medicae', apl: 2, mv: 6, sv: 5, w: 8, base: 28, lo: SPLA, wp: [['Lascarbine', 'R', 4, 3, 2, 3, 'Rending'], ['Lasrifle', 'R', 4, 3, 2, 3, 'Heavy (Reposition only), Lethal 5+'], ['Gun butt', 'M', 3, 4, 2, 3, '']],
        ab: [
          ['Medic!', 'Once per Turning Point, when another of your operatives (not the Beacon) visible to and within 3" of it would be incapacitated and neither of them is within enemy control range: it stays in play with 1 wound and performs a free Dash into the control range of the Medicae. Both have −1 APL until the end of their next activation; if it was the active operative, its activation ends. Not if the Medicae is a target of that attack, too.'],
          ['Medikit (0AP)', 'One of your operatives (not the Beacon) within its control range regains up to 2D3 lost wounds, but not one that was saved by Medic! in this Turning Point. Not within enemy control range.'],
        ],
      },
      {
        k: 'spgr', n: 'Spectre Grenadier', apl: 2, mv: 6, sv: 5, w: 8, base: 28, lo: SPLA, gren: ['frag', 'krak', 'smoke'], wp: [['Lascarbine', 'R', 4, 3, 2, 3, 'Rending'], ['Lasrifle', 'R', 4, 3, 2, 3, 'Heavy (Reposition only), Lethal 5+'], ['Gun butt', 'M', 3, 4, 2, 3, '']],
        ab: [
          ['Grenadier', 'It can use frag, krak and smoke grenades. That does not count for the limits of the equipment. Frag and krak grenades have a Hit stat 1 better.'],
          ['Melta Mine', 'It carries your Melta Mine marker and can pick it up again. After it has placed it with Place Marker it can perform a free Dash. The marker cannot be placed within control range of an enemy operative.'],
          ['Proximity Mine', 'The first time the marker is within control range of another operative, it is removed and that operative suffers 2D6+3 damage. If it is not incapacitated, its action ends.'],
        ],
      },
      {
        k: 'spgu', n: 'Spectre Guide', apl: 2, mv: 6, sv: 5, w: 8, base: 28, lo: SPLA, eqMore: 1, wp: [['Lascarbine', 'R', 4, 3, 2, 3, 'Rending'], ['Lasrifle', 'R', 4, 3, 2, 3, 'Heavy (Reposition only), Lethal 5+'], ['Gun butt', 'M', 3, 4, 2, 3, '']],
        ab: [
          ['Prepared Killzone', 'You can select one additional equipment option, but only an Ammo Cache or an equipment terrain feature.'],
          ['Scout Terrain', 'Terrain features within your territory or within 3" of it are scouted. Once in each activation your operatives can ignore the first 2" of one climb up a scouted feature, or perform Operate Hatch there for 1 less AP.'],
        ],
      },
      { k: 'spgn', n: 'Spectre Gunner', apl: 2, mv: 6, sv: 5, w: 8, base: 28, lo: [[['Meltagun', 'Plasma gun']]], wp: [['Meltagun', 'R', 4, 3, 6, 3, 'Range 6", Devastating 4, Piercing 2'], ['Plasma gun (standard)', 'R', 4, 3, 4, 6, 'Piercing 1'], ['Plasma gun (supercharge)', 'R', 4, 3, 5, 6, 'Hot, Lethal 5+, Piercing 1'], ['Gun butt', 'M', 3, 4, 2, 3, '']] },
      { k: 'sphg', n: 'Spectre Heavy Gunner', apl: 2, mv: 6, sv: 5, w: 8, base: 28, wp: [['Laspistol', 'R', 4, 3, 2, 3, 'Range 8"'], ['Missile launcher (frag)', 'R', 4, 3, 3, 5, 'Blast 2", Heavy'], ['Missile launcher (krak)', 'R', 4, 3, 5, 7, 'Heavy, Piercing 1'], ['Fists', 'M', 3, 4, 2, 3, '']], ab: [['Weapons Team', 'If the Loader is within its control range when it is activated, the missile launcher is Heavy (Dash only) instead of Heavy for this activation.']] },
      {
        k: 'splo', n: 'Spectre Loader', apl: 2, mv: 6, sv: 5, w: 8, base: 28, wp: [['Laspistol', 'R', 4, 3, 2, 3, 'Range 8"'], ['Fists', 'M', 3, 4, 2, 3, '']],
        ab: [
          ['Weapon Assist', 'When another of your operatives within its control range shoots, you can re-roll one attack dice.'],
          ['Load Weapon (1AP)', 'One of your operatives within its control range and more than 3" from enemy operatives performs a free Shoot action (no Guard), and you can change its order for it. Not within enemy control range, not when counteracting, and not together with Charge, Dash or Shoot.'],
        ],
      },
      { k: 'spsh', n: 'Spectre Sharpshooter', apl: 2, mv: 6, sv: 5, w: 8, base: 28, wp: [['Long-las (concealed)', 'R', 4, 2, 3, 3, 'Devastating 3, Heavy, Silent, Concealed Position'], ['Long-las (mobile)', 'R', 4, 3, 3, 4, ''], ['Long-las (stationary)', 'R', 4, 2, 3, 3, 'Devastating 3, Heavy'], ['Gun butt', 'M', 3, 4, 2, 3, '']] },
      { k: 'spst', n: 'Spectre Stub-Gunner', apl: 2, mv: 6, sv: 5, w: 8, base: 28, wp: [['Autostubber (focused)', 'R', 5, 3, 3, 4, 'Heavy (Dash only)'], ['Autostubber (suppressive)', 'R', 5, 5, 0, 0, 'Heavy, Lethal 5+, Seek Light, Stun, Torrent 1"'], ['Autostubber (sweeping)', 'R', 4, 3, 3, 4, 'Heavy (Dash only), Torrent 1"'], ['Fists', 'M', 3, 4, 2, 3, '']], ab: [['Suppressive Fire', 'Weapons of an enemy operative visible to and within 3" of it have 1 less Atk (never below 1) while it has an Engage order and no other enemy operative is within its control range. Not if it has charged in this Turning Point.']] },
      { k: 'sptr', n: 'Spectre Trooper', apl: 2, mv: 6, sv: 5, w: 8, base: 28, multi: 1, lo: SPLA, wp: [['Lascarbine', 'R', 4, 3, 2, 3, 'Rending'], ['Lasrifle', 'R', 4, 3, 2, 3, 'Heavy (Reposition only), Lethal 5+'], ['Gun butt', 'M', 3, 4, 2, 3, '']], ab: [['Cool-Headed', 'Once per Turning Point one of your Troopers can interrupt with Elite Fieldcraft for 0 Fieldcraft points.']] },
      { k: 'spvo', n: 'Spectre Vox-Operator', apl: 2, mv: 6, sv: 5, w: 8, base: 28, lo: SPLA, wp: [['Lascarbine', 'R', 4, 3, 2, 3, 'Rending'], ['Lasrifle', 'R', 4, 3, 2, 3, 'Heavy (Reposition only), Lethal 5+'], ['Gun butt', 'M', 3, 4, 2, 3, '']], ab: [['Signal (1AP)', 'SUPPORT. One other of your operatives visible to it (not the Beacon) has +1 APL until the end of its next activation. Not within enemy control range.']] },
    ],
    fac: [
      ['Elite Fieldcraft', 'Ready step: you gain 1 Fieldcraft point, or 2 if your Vox-Operator is in the killzone outside of enemy control range. They are lost at the end of the Turning Point. After an action of an enemy operative with an Engage order you can spend 1 point to interrupt its activation, no more than once per activation: a ready operative of yours that is not within control range of another enemy operative performs a free Shoot (no Guard, its order can change, only against that enemy operative, also within its control range), Dash or Reposition (not closer to that operative or to the enemy drop zone; no other Reposition in this Turning Point). Each of your operatives can do this once per Turning Point.'],
      ['Camo Cloaks', 'When one of your operatives (not the Beacon) is shot at and can retain cover saves, you can retain one more, or one of them as a critical success. Not together with the better cover saves from Vantage terrain.'],
    ],
    ploys: [
      ['Disappear', 'S', 'One of your operatives performs a free Reposition that does not end closer to enemy operatives or to the enemy drop zone, unless it ends wholly within your drop zone. It cannot perform Reposition again in this Turning Point.'],
      ['Hidden Engagement', 'S', 'Weapons of your operatives have Balanced when they shoot while they are in cover from the perspective of the target.'],
      ['Ambushing Volley', 'S', 'If one of your operatives is more than 3" from enemy operatives and no valid target for them when it is activated (before its order), its ranged weapons have Devastating 1 for this activation, or 1 more if they have Devastating already. Not the suppressive autostubber.'],
      ['Patience', 'S', 'Do one of these in this Firefight phase: skip one of your activations, but not before the first activation of your opponent. Or your last operative to be activated has Relentless for the Shoot or Fight action of its activation.'],
      ['Dodge', 'F', 'Fall Back costs it 1 less AP in this activation.', 'In the activation of one of your operatives, before or after an action.'],
      ['Silent Killers', 'F', 'Until the end of this activation it can perform Charge with a Conceal order. The first time it strikes it can inflict 3 additional damage, but then it cannot resolve any other successes.', 'In the activation of one of your operatives with a Conceal order that is no valid target for enemy operatives.'],
      ['Sharp Reactions', 'F', 'You can interrupt with Elite Fieldcraft although the enemy operative has a Conceal order.', 'After an action of an enemy operative with a Conceal order within 8" of one of your operatives.'],
      ['Prepared Defence', 'F', 'Use one of its successes to block before the normal order, or its blocks can block two successes. Not in an activation that you have interrupted with Elite Fieldcraft.', 'When one of your operatives retaliates that is ready or has a Conceal order.'],
    ],
    eq: [
      ['Sniper Overwatch', 'Once per Turning Point one of your operatives can use the ranged weapon Sniper Overwatch (4 Atk, 3+, 3/3, Devastating 2, Heavy (Dash only), Saturate, Silent).', { tp: 1 }],
      ['Tvid-feed Triangulation', 'Once per Turning Point, when one of your operatives selects its target: the target cannot be obscured if it is also a valid target for another one of yours, or within 6" of the Vox-Relay Beacon.'],
      ['Starshell Flare', 'STRATEGIC GAMBIT. One of your operatives performs a free Stun Grenade action that does not count for the limits. Once it has changed the APL stat of an enemy operative, it cannot be used again in this battle.'],
      ['Advanced Camouflage', 'Your operatives (not the Beacon) have this 1AP action: until its next activation it is never a valid target with a Conceal order in cover, except within 2". Not while visible to and within 3" of an enemy operative.'],
    ],
    xw: { 'f:Sniper Overwatch': ['Sniper Overwatch', 'R', 4, 3, 3, 3, 'Devastating 2, Heavy (Dash only), Saturate, Silent', { k: 'tp', n: 'Sniper Overwatch', ops: ['spse', 'spme', 'spgr', 'spgu', 'spgn', 'sphg', 'splo', 'spsh', 'spst', 'sptr', 'spvo'] }] },
  },
  tokens: [
    { k: 'sppt', n: 'Fieldcraft Points', t: 'Points to interrupt the activations of enemy operatives. Lost at the end of the Turning Point.', sym: 'Fp', col: '#8fe08a', on: 'own', num: 1, c: 'R', get: (s, o) => (teamTok(s, o) ? spP(s) : 0) },
    { k: 'spef', n: 'Elite Fieldcraft', t: 'It has interrupted an enemy activation, not again in this Turning Point.', sym: 'eye', col: '#8fe08a', on: 'own', used: 1, tp: 1, c: 'R' },
    { k: 'spim', n: 'Issue Mission', t: 'It can still interrupt with Elite Fieldcraft in this Turning Point, although it is expended.', sym: 'star', col: '#ffd34d', on: 'own', tp: 1, c: 'A' },
    { k: 'spac', n: 'Advanced Camouflage', t: 'Until its next activation: never a valid target with a Conceal order in cover, except within 2".', sym: 'cloud', col: '#9be0c8', on: 'own', act: 1, c: 'E' },
    { k: 'medic', n: 'Medic!', t: 'Not again before the next Turning Point.', sym: 'cross', col: '#ff7d72', on: 'own', op: ['spme'], used: 1, tp: 1, c: 'A', ab: 1 },
    { k: 'spch', n: 'Cool-Headed', t: 'Used in this Turning Point.', sym: 'Co', col: '#ffd34d', on: 'own', used: 1, c: 'A', get: (s, o) => (o.tpl === 'sptr' && onceTP(s, 'spch') === g().tp && (g().ops[s].find(x => x.tpl === 'sptr' && !x.inc) || {}).id === o.id ? 1 : 0) },
    eqTok('spso', 'Sniper Overwatch', 'aim', '#ffb36b'),
    { k: 'sptv', n: 'Tvid-feed Triangulation', t: 'Used in this Turning Point.', sym: 'radio', col: '#7fd6ff', on: 'own', used: 1, c: 'E', get: (s, o) => (onceTP(s, 'sptv') === g().tp ? teamTok(s, o) : 0) },
    { k: 'spsf', n: 'Starshell Flare', t: 'Used, not again in this battle.', sym: 'star', col: '#ffe27a', on: 'own', used: 1, c: 'E', get: (s, o) => (onceTP(s, 'spsf') ? teamTok(s, o) : 0) },
  ],
  markers: [{ k: 'spmm', n: 'Melta Mine Marker', sh: 'Melta Mine', t: 'The Grenadier carries it and can place it. The first other operative within control range of it suffers 2D6+3 damage, then it is removed.', sym: 'mine', col: '#ff9a4d', r: 1, pick: 1, by: 'spgr', h: 'within control range of the Grenadier, not within that of an enemy operative', info: 'ta|spectre-squad|spgr|1' }],
  MOM: {
    Dodge: { at: 'act', keep: 1, if: a => (a.ca || a.int ? NOCA : '') },
    'Silent Killers': { at: 'act', keep: 1, if: (a, o) => (a.ca || a.int ? NOCA : o.order === 'C' ? '' : 'Only with a Conceal order') },
    'Sharp Reactions': { at: 'foe', if: (a, o) => (!a || !a.acts || !a.acts.length || a.ca ? 'After an action in the activation of an enemy operative' : o.order !== 'C' ? 'Only against a Conceal order' : a.spI ? 'This activation was interrupted already' : spWho(1 - a.s).length ? '' : 'No Fieldcraft point or no operative left for it') },
    'Prepared Defence': { at: 'roll', by: 'd', m: 'f', if: () => (g().act.spI ? 'Not after interrupting with Elite Fieldcraft' : (dOp(1) || {}).st === 'R' || (dOp(1) || {}).order === 'C' ? '' : 'Only if it is ready or has a Conceal order') },
  },
  UACT: { spse: [['spim', 'Issue Mission']], spbe: [['spsb', 'Signal']], spme: [['spmk', 'Medikit']], splo: [['splw', 'Load Weapon']], spvo: [['spsg', 'Signal']] },
  UACTT: [['spac', 'Advanced Camouflage']],
  UAX: {
    spim: { to: a => ownOps(a.s).filter(x => x.st === 'X' && x.tpl !== 'spbe' && !hasTok(x, 'spef') && !hasTok(x, 'spim') && !x.ca), do: (a, o, x) => `${x.name}: ${tokOn(x, 'spim', 'can still interrupt with Elite Fieldcraft')}` },
    spsb: commsUa(1, null, 'Signal'),
    spsg: commsUa(1, x => x.tpl !== 'spbe', 'Signal'),
    spmk: { to: (a, o) => UAX.mdk.to(a, o).filter(x => x.tpl !== 'spbe'), do: UAX.mdk.do },
    splw: { why: a => (a.ca ? 'not when counteracting' : ['chg', 'dash', 'sht'].some(k => didAct(a, k)) ? 'not after Charge, Dash or Shoot' : ''), to: (a, o) => ownOps(a.s).filter(x => x !== o && x.tpl !== 'spbe'), do: (a, o, x) => (tmFree(a.s, x, 'Load Weapon', {}), `${x.name} performs a free Shoot action`) },
    spac: { on: (s, o) => o.tpl !== 'spbe' && eqHas(s, 'Advanced Camouflage'), do: (a, o) => tokOn(o, 'spac', 'no valid target in cover until its next activation') },
  },
  MEDK: { spme: { w: 1 } },
  GRENS: { spgr: /^(frag|krak)/i },
  LASTACT: {
    'Elite Fieldcraft': { team: 'spectre-squad', ploy: 1, live: 1, ord: 1, only: ['sht', 'dash', 'rep'], no: [], t: () => 'one free Shoot action against the active enemy operative (its order can change for it), or a free Dash or Reposition that does not end closer to it or to the enemy drop zone.' },
    'Load Weapon': { team: 'spectre-squad', ploy: 1, live: 1, ord: 1, only: ['sht'], no: [], t: () => 'one free Shoot action. Its order can change for it.' },
  },
  OPSQ: {
    Disappear: { t: 'Which operative performs a free Reposition? Not closer to enemy operatives or to the enemy drop zone.', max: 1, if: (s, o) => o.tpl !== 'spbe', do: (s, o) => (posMove(o), (o.spR = g().tp), 'free Reposition action') },
    'Starshell Flare': { t: 'Stun test for one enemy operative visible to and within 6" of one of your operatives, and each other one within 1" of it: 3+ on a D6 changes its APL stat.', who: 'foe', all: 1, opts: () => [['r', '🎲 Roll a D6'], ['y', 'Real dice: 3+'], ['n', 'Real dice: 1-2']], do: (s, o, p, v) => { const r = v === 'r' ? d6() : v === 'y' ? 3 : 1; if (r > 2) { apeAdd(o, 'sgr'); onceDo(s, 'spsf'); } return `${v === 'r' ? r + ': ' : ''}${r > 2 ? 'APL −1' : 'no effect'}`; } },
  },
  FREEFX: { 'Silent Killers': [['f', 'a', { fs: 3, once: 1 }]], 'Prepared Defence': { 'block first': [['f', 'd', { bs: 1 }]], 'blocks two': [['f', 'd', { bl2: 1 }]] } },
  rules: [
    { n: 'Camo Cloaks', m: 's', r: 'd', if: c => !!c.o && c.o.tpl !== 'spbe', fx: { cov: 2 } },
    { n: 'Hidden Engagement', m: 's', r: 'a', ploy: 1, ask: 'it is in cover from the perspective of the target', fx: { wr: { bal: 1 } } },
    { n: 'Ambushing Volley', m: 's', r: 'a', if: c => !!c.a && !!c.a.spav && !/suppressive/.test(c.w.n), fx: c => ({ wr: { dev: (+c.w.r.dev || 0) + 1 } }) },
    { n: 'Patience', m: 's', r: 'a', ploy: 1, if: spLast, fx: { wr: { rel: 1 } } },
    { n: 'Patience', m: 'f', r: 'a', ploy: 1, if: spLast, fx: { wr: { rel: 1 } } },
    { n: 'Silent Killers', m: 'f', r: 'a', if: c => fpOn(c.a, 'Silent Killers') && !c.a.spsk, ask: 'inflict 3 additional damage with the first strike, and resolve no other success', fx: { fs: 3, once: 1 } },
    { n: 'Prepared Defence', m: 'f', r: 'd', fp: 'atk', vars: [['a', 'block with one success before the normal order', { bs: 1 }], ['b', 'blocks can block two successes', { bl2: 1 }]] },
    { n: 'Weapon Assist', m: 's', r: 'a', if: c => !!opTpl(c.s, 'splo') && (c.o || {}).tpl !== 'splo', ask: 'the Loader is within its control range', fx: { rr: ['spwa', 'one'] } },
    { n: 'Suppressive Fire', key: 'spsu', m: 's', r: 'd', if: c => spSup(c.s), ask: 'the enemy operative is visible to and within 3" of the Stub-Gunner, which has no other enemy operative within its control range', fx: c => ({ fatk: +c.xw.atk > 1 ? -1 : 0 }) },
    { n: 'Suppressive Fire', key: 'spsu', m: 'f', r: 'ad', if: c => spSup(c.s) && !(c.o && c.o.tpl === 'spst' && +(c.side ? c.d.cond.assA : c.d.cond.assD)), self: ['spst'], ask: 'the enemy operative is visible to and within 3" of the Stub-Gunner, which has no other enemy operative within its control range', fx: c => ({ fatk: +c.xw.atk > 1 ? -1 : 0 }) },
    { n: 'Tvid-feed Triangulation', k: 'sptv', m: 's', r: 'a', eq: 1, per: 'tp', ask: 'use it: the target is a valid target for another one of your operatives too, or within 6" of the Beacon', fx: { noobs: 1 } },
  ],
  gambits: [{ k: 'spsf', n: 'Starshell Flare', if: s => eqHas(s, 'Starshell Flare') && !onceTP(s, 'spsf'), t: 'One of your operatives performs a free Stun Grenade action.', lab: 'Free Stun Grenade action', do: s => (opsAsk(s, 'Starshell Flare'), 'free Stun Grenade action') }],
  btns: [
    { k: 'spav', n: 'Ambushing Volley', tog: 1, if: (a, o, s) => ownAct(a) && !a.acts.length && ployOn(s, 'Ambushing Volley') && o.tpl !== 'spbe', lab: 'Ambushing Volley: more than 3" from enemy operatives and no valid target for them' },
    { k: 'spwt', n: 'Weapons Team', op: ['sphg'], tog: 1, if: (a, o, s) => ownAct(a) && !a.acts.length && !!opTpl(s, 'splo'), lab: 'The Loader is within its control range: Heavy (Dash only)' },
    {
      k: 'spin', n: 'Elite Fieldcraft', foe: 1,
      if: (a, o, s) => ownAct(a) && !a.atk && a.acts.length > 0 && !a.spI && (o.order === 'E' || a.spS) && spWho(s).length > 0,
      t: (a, o, s) => `Interrupt the activation of ${o.name}? ${spP(s)} Fieldcraft point${spP(s) === 1 ? '' : 's'} left.`,
      pick: (a, o, s) => spWho(s).map(x => [x.id, x.name, spFree(s, x) ? 'Cool-Headed: 0 points' : '1 point']),
      do: (a, o, v, s) => {
        const x = opAt(s, v);
        if (spFree(s, x)) onceDo(s, 'spch');
        else g().spF[s]--;
        a.spI = 1;
        tokGive(x, 'spef');
        if (x.st === 'X') x.ca = true;
        tmFree(s, x, 'Elite Fieldcraft', { foe: [a.s, a.id] });
        return `${x.name} interrupts the activation`;
      },
    },
  ],
  hints: [
    { n: 'Silent Killers', if: a => fpOn(a, 'Silent Killers'), t: 'it can perform Charge with a Conceal order.' },
    { n: 'Scout Terrain', if: (a, o, s) => ownAct(a) && !!opTpl(s, 'spgu') && o.tpl !== 'spbe', t: 'ignore the first 2" of one climb up a terrain feature in your territory or within 3" of the Guide.' },
    { n: 'Melta Mine', op: ['spgr'], if: a => hwState(a.s) === 'c', t: 'Place Marker puts it down, not within enemy control range. Then it can perform a free Dash.' },
  ],
  hooks: kits({
    hide: smallHide(s => isSp(s), o => hasTok(o, 'spac'), 'Advanced Camouflage'),
    caNo: (s, o) => o.tpl === 'spbe',
    ready: () => delete g().spF,
    rd: s => (!isSp(s) ? [] : [{ k: 'spf' + s, s, n: 'Elite Fieldcraft', info: 'tr|spectre-squad|Elite Fieldcraft', h: B => `<h4 class="ask">${esc(pname(s))}: Fieldcraft points</h4><div class="acts">${opTpl(s, 'spvo') ? B('2', '2 points: the Vox-Operator is not within enemy control range') : ''}${B('1', '1 point')}</div>`, val: v => `${v} Fieldcraft point${v > 1 ? 's' : ''}`, do: v => (((g().spF = g().spF || [0, 0])[s] = +v), v) }]),
    endtp: () => delete g().spF,
    pickH: t => (isSp(t) && ployOn(t, 'Patience') && onceTP(t, 'sppa') !== g().tp && ready(t).length && g().ops[1 - t].some(o => o.st === 'X') ? `<div class="box"><div class="row nwr"><button data-a="f:sppa" data-s="${t}">Patience: skip this activation</button>${nib('Patience', t)}</div></div>` : ''),
    click: (k, t) => {
      const s = +t.dataset.s,
        G = g();
      if (k !== 'sppa' || !isSp(s) || G.act || onceTP(s, 'sppa') === G.tp) return false;
      push();
      onceDo(s, 'sppa');
      G.turn = 1 - s;
      log(`${pname(s)}: Patience, the activation is skipped`);
      return true;
    },
    heavy: (a, o, x) => (o.tpl === 'sphg' && a.spwt && /^Missile/.test(x[0]) ? 'dash' : ''),
    fired: (a, d) => {
      if (a && d.mode === 'fight' && isSp(d.as) && fpOn(a, 'Silent Killers')) a.spsk = 1;
    },
    only: a => (a && a.int && a.int.n === 'Elite Fieldcraft' && a.int.foe) || null,
    shtCr: (a, o) => !!a.int && a.int.n === 'Elite Fieldcraft',
    chgC: (a, o) => isSp(a.s) && fpOn(a, 'Silent Killers'),
    less: (a, o, k, c) => {
      if (k === 'dash' && o.tpl === 'spgr' && freeAfter(a, 'place', 'dash')) return [0];
      return k === 'fb' && isSp(a.s) && fpOn(a, 'Dodge') ? [Math.max(0, c - 1)] : null;
    },
    did: (a, o, k) => {
      if (!isSp(a.s) || !isTeamOp(o)) return;
      if (k === 'rep' && a.int) o.spR = g().tp;
      if (k === 'chg') o.spC = g().tp;
    },
    actWhy: (a, o, k) => {
      if (o.tpl === 'spbe' && k !== 'ua:spsb') return 'Expendable: only Signal';
      if (k === 'rep' && o.spR === g().tp && isSp(a.s)) return 'It has performed its Reposition in this Turning Point';
      return o.tpl === 'splo' && didAct(a, 'ua:splw') && /^(chg|dash|sht)$/.test(k) ? 'not after Load Weapon' : '';
    },
    ploy: (s, n, back, a) => {
      if (isSp(s) && n === 'Sharp Reactions' && a) a.spS = back ? 0 : 1;
      if (isSp(s) && n === 'Disappear' && back) g().ops[s].forEach(o => delete o.spR);
    },
  }),
});
/* ================= CODE ================= */
/* G.spF[s] = Fieldcraft points;   a.spI = this activation was interrupted with Elite Fieldcraft, a.spS = Sharp Reactions;   o.spR = Turning Point of a Reposition outside its activation, o.spC of its Charge;   a.spsk = Silent Killers was used in a fight */
const isSp = s => isT(s, 'spectre-squad') && !gbNpo(s);
const spP = s => ((g() || {}).spF || [])[s] || 0;
/* a Trooper can interrupt without a point, once per Turning Point */
const spFree = (s, o) => o.tpl === 'sptr' && onceTP(s, 'spch') !== g().tp;
const spWho = s => (isSp(s) ? ownOps(s).filter(o => o.tpl !== 'spbe' && !hasTok(o, 'spef') && (o.st === 'R' || (hasTok(o, 'spim') && !o.ca)) && (spP(s) > 0 || spFree(s, o))) : []);
/* it is the last operative of its player in this Turning Point, and no activation was skipped */
function spLast(c) {
  return !!c.a && ownAct(c.a) && !ready(c.s).some(o => o.id != c.a.id) && onceTP(c.s, 'sppa') !== g().tp;
}
function spSup(s) {
  const o = opTpl(s, 'spst');
  return !!o && o.order === 'E' && o.spC !== g().tp;
}

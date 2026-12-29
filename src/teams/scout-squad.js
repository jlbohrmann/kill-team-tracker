/* teams/scout-squad: Scout Squad: datacards, ploys, equipment; Forward Scouting (options in the step Set up, markers, gambits), Ambush, Heavy Weapon Bipod, Auspex Scan */
const SCF = ['Fists', 'M', 3, 3, 3, 4, ''],
  SCG = ['Boltgun', 'R', 4, 3, 3, 4, ''],
  SCS = ['Astartes shotgun', 'R', 4, 2, 4, 4, 'Range 6"'],
  SCB = ['Combat blade', 'M', 4, 3, 4, 5, ''];
/* Forward Scouting: [key, name, how often, text] */
const SCFS = [
  ['red', 'Redeploy', 1, 'Change the set up of one third of your operatives (rounded up).'],
  ['rep', 'Reposition', 2, 'A free Reposition action with one operative that is wholly within your drop zone. It has to end wholly within 3" of your drop zone.'],
  ['trip', 'Trip Alarm', 2, 'Place a Trip Alarm marker more than 6" from the drop zone of the opponent. In the first two Turning Points your ranged weapons have Seek against enemy operatives within 2" of it.'],
  ['trap', 'Booby Trap', 1, 'Place your Booby Trap marker more than 6" from the drop zone of the opponent and more than 2" from other markers, access points and Accessible terrain. The first enemy operative within control range of it suffers 2D3 damage.'],
  ['tac', 'Tactical Manoeuvre', 1, 'Twice per battle as a STRATEGIC GAMBIT: one of your operatives has +1 APL until the end of its next activation.'],
  ['div', 'Diversion', 1, 'Once per battle as a STRATEGIC GAMBIT: one enemy operative within 6" of a killzone edge has −1 APL until the end of its next activation.'],
  ['plan', 'Devise Plan', 1, 'You gain 1CP.'],
  ['tgt', 'Designate Target', 1, 'One enemy operative gains your Target token: whenever your operatives shoot at, fight or retaliate against it, you can re-roll one attack dice.'],
  ['spy', 'Spy', 1, 'Approved Ops only: the opponent has to reveal the selected Tac Op.'],
];
addTeam('scout-squad', {
  data: {
    arch: ['Infiltration', 'Recon'],
    about: 'Space Marine recruits: more operatives than other Space Marine teams, but less tough. They prepare the battlefield before the battle with traps and early moves.',
    size: 9,
    sel: '1 Scout Sergeant and 8 other operatives. Only Scout Warriors can be taken more than once.',
    ops: [
      {
        k: 'scse',
        n: 'Scout Sergeant',
        apl: 3,
        mv: 6,
        sv: 4,
        w: 11,
        base: 28,
        lead: 1,
        must: 1,
        lo: [[['Astartes shotgun'], ['Fists']], [['Boltgun'], ['Fists']], [['Bolt pistol'], ['Chainsword']]],
        wp: [SCS, BP, SCG, ['Chainsword', 'M', 5, 3, 4, 5, ''], FI],
        ab: [
          ['Guidance and Experience', 'Once during each of its activations, select one other of your operatives in the killzone: +1 APL until the end of its next activation.'],
          ['Astartes', 'During its activation it can perform two Shoot actions or two Fight actions. One of two Shoot actions has to be with an Astartes shotgun, bolt pistol or boltgun. It can counteract regardless of its order.'],
        ],
      },
      {
        k: 'scgu',
        n: 'Scout Heavy Gunner',
        apl: 2,
        mv: 6,
        sv: 4,
        w: 10,
        base: 28,
        lo: [[['Heavy bolter', 'Missile launcher']]],
        wp: [
          BP,
          ['Heavy bolter (focused)', 'R', 5, 3, 4, 5, 'Heavy (Dash only), Piercing Crits 1'],
          ['Heavy bolter (sweeping)', 'R', 4, 3, 4, 5, 'Heavy (Dash only), Piercing Crits 1, Torrent 1"'],
          ['Missile launcher (frag)', 'R', 4, 3, 3, 5, 'Blast 2", Heavy (Dash only)'],
          ['Missile launcher (krak)', 'R', 4, 3, 5, 7, 'Heavy (Dash only), Piercing 1'],
          SCF,
        ],
        ab: [['Heavy Weapon Bipod', 'When it shoots with a weapon of its datacard and has not moved in this activation, or when it counteracts, that weapon has Ceaseless. If it already has Ceaseless (Ambush), it has Relentless instead. It can still move after shooting.']],
      },
      {
        k: 'schu',
        n: 'Scout Hunter',
        apl: 2,
        mv: 6,
        sv: 4,
        w: 10,
        base: 28,
        wp: [BP, SCB],
        ab: [
          ['Grapnel Launcher', 'Each climb can count as 2" vertically, whatever the height.'],
          ['Grapnel Assault', 'If it climbs, drops, jumps or its base moves underneath Vantage terrain during a Charge action of its activation, its melee weapons have Lethal 3+ until the end of that activation.'],
        ],
      },
      {
        k: 'scsn',
        n: 'Scout Sniper',
        apl: 2,
        mv: 6,
        sv: 4,
        w: 10,
        base: 28,
        wp: [BP, ['Sniper rifle (mobile)', 'R', 4, 3, 3, 4, ''], ['Sniper rifle (stationary)', 'R', 4, 2, 3, 3, 'Devastating 3, Heavy (Dash only), Silent'], SCF],
        ab: [
          ['Camo Cloak', 'When it is shot at, Saturate is ignored. If it can retain cover saves, it retains one additional one, or one of them as a critical success. Not cumulative with improved cover saves from Vantage terrain.'],
          ['Optics (1AP)', 'Until the start of its next activation, enemy operatives cannot be obscured when it shoots. Not within enemy control range.'],
        ],
      },
      {
        k: 'sctr',
        n: 'Scout Tracker',
        apl: 2,
        mv: 6,
        sv: 4,
        w: 10,
        base: 28,
        wp: [SCG, SCF],
        ab: [
          ['Track Enemy (1AP)', 'One enemy operative within 8" of it: until the end of the Turning Point, ranged weapons of your operatives have Seek Light against it. Not within enemy control range.'],
          ['Auspex Scan (1AP)', 'Until its next activation, or until it is incapacitated: enemy operatives within 8" of it cannot be obscured when your operatives shoot them. A Sniper with active Optics also has Seek Light against them. Not within enemy control range.'],
        ],
      },
      {
        k: 'scwa',
        n: 'Scout Warrior',
        apl: 2,
        mv: 6,
        sv: 4,
        w: 10,
        base: 28,
        multi: 1,
        lo: [[['Astartes shotgun'], ['Fists']], [['Boltgun'], ['Fists']], [['Bolt pistol'], ['Combat blade']]],
        wp: [SCS, BP, SCG, SCB, SCF],
        ab: [['Adaptive Equipment', 'Once per Turning Point one of your Warriors can perform the Smoke Grenade action, and one the Stun Grenade action. These do not count towards the grenades from the equipment.']],
      },
    ],
    fac: [
      ['Forward Scouting', 'At the end of the Set Up Operatives step you can select and resolve up to six options; the number is how often each can be selected: Redeploy (1), Reposition (2), Trip Alarm (2), Booby Trap (1), Tactical Manoeuvre (1), Diversion (1), Devise Plan (1), Designate Target (1), Spy (1). If both players have this rule, they alternate, starting with the initiative.'],
    ],
    ast: { op: ['scse'], one: 'shotgun|bolt pistol|boltgun', or: '^(heavy bolter|missile launcher|sniper rifle)', t: 'an Astartes shotgun, bolt pistol or boltgun' },
    ploys: [
      ['Guerrilla Engagement', 'S', 'In cover and more than 6" from the shooter: re-roll one defence dice.'],
      ['Ambush', 'S', 'After a change from Conceal to Engage, or not visible to enemies at the start of the activation: Balanced, against expended targets Ceaseless.'],
      ['Adaptable Training', 'S', 'Change the order of up to D3 operatives more than 4" from enemy operatives.'],
      ['Stealth Relocation', 'S', 'Up to D3 operatives with a Conceal order, more than 4" from enemy operatives: free Dash action. Not in the first Turning Point.'],
      ['Astartes Training', 'F', 'Two Fight or two Shoot actions in this activation.'],
      ['Raw Physiology', 'F', 'Until its next activation: +1" Move, changes from being injured are ignored.'],
      ['Emboldened Aspirant', 'F', 'Retain one normal success as a critical success.'],
      ['Covert Position', 'F', 'Until its next activation: with a Conceal order and in cover no valid target, except within 2".'],
    ],
    eq: [
      ['Camo Cloak', 'One additional cover save for your operatives (not the Sniper) that can retain cover saves. Not cumulative with improved cover saves from Vantage terrain.'],
      ['Targeting Oculars', 'Up to twice per Turning Point, when one of your operatives shoots and selects a valid target: Lethal 5+ and Saturate until the end of the action.'],
      ['Combat Blade', 'Your operatives have a combat blade: Atk 3, Hit 3+, Dmg 4/5. Operatives that already have a better one use that.'],
      ['Tactical Vox-link', 'Once per Turning Point, Astartes Training or Emboldened Aspirant for 0CP if the Sergeant is in the killzone.', { tp: 1 }],
    ],
    xw: { 'f:Combat Blade': ['Combat blade', 'M', 3, 3, 4, 5, '', {}] },
  },
  tokens: [
    { k: 'dtgt', n: 'Designate Target', t: 'Whenever Scouts shoot at, fight or retaliate against it, they can re-roll one attack dice.', sym: 'aim', col: '#ff7d72', on: 'foe', c: 'R', bad: 1 },
    { k: 'track', n: 'Track Enemy', t: 'Ranged weapons of the Scouts have Seek Light against it until the end of the Turning Point.', sym: 'eye', col: '#ffb13d', on: 'foe', tp: 1, c: 'A', bad: 1 },
    { k: 'scasc', n: 'Auspex Scan', t: 'Until its next activation: enemy operatives within 8" of it cannot be obscured.', sym: 'radio', col: '#7fd6c2', on: 'own', op: ['sctr'], c: 'A', ab: 1, act: 1 },
    { k: 'scopt', n: 'Optics', t: 'Until its next activation: enemy operatives cannot be obscured when it shoots.', sym: 'eye', col: '#9fd0ff', on: 'own', op: ['scsn'], c: 'A', get: (s, o) => (o.tpl === 'scsn' && o.optics ? 1 : 0) },
    { k: 'scsmk', n: 'Smoke Grenade', t: 'Adaptive Equipment: used in this Turning Point.', sym: 'SM', col: '#b9c3cf', on: 'own', used: 1, c: 'A', get: (s, o) => scEa(s, o, 'smoke') },
    { k: 'scstn', n: 'Stun Grenade', t: 'Adaptive Equipment: used in this Turning Point.', sym: 'ST', col: '#ffe27a', on: 'own', used: 1, c: 'A', get: (s, o) => scEa(s, o, 'stun') },
    { k: 'rawp', f: 'rawp', n: 'Raw Physiology', t: 'Until its next activation: +1" Move, changes to its stats from being injured are ignored.', sym: 'cross', col: '#8fd0a0', on: 'own', c: 'F', act: 1 },
    { k: 'covp', f: 'covp', n: 'Covert Position', t: 'Until its next activation: with a Conceal order and in cover it is no valid target, except within 2".', sym: 'wall', col: '#9fd0ff', on: 'own', c: 'F', act: 1 },
    { k: 'scocu', n: 'Targeting Oculars', t: 'Uses left in this Turning Point.', sym: 'TO', col: '#ff9a4d', on: 'own', c: 'E', lv: ['0', '1', '2'], get: (s, o) => (eqHas(s, 'Targeting Oculars') && teamTok(s, o) ? scOc(s) : 0) },
    eqTok('scvx', 'Tactical Vox-link', 'VL', '#9fd0ff'),
  ],
  markers: [1, 2]
    .map(i => ({
      k: 'sctr' + i,
      n: 'Trip Alarm Marker ' + i,
      sh: 'Alarm ' + i,
      t: 'Ranged weapons of the Scouts have Seek against enemy operatives within 2" of it. Removed in the Ready step of the third Turning Point.',
      sym: 'radio',
      col: '#ffd34d',
      r: 2,
      ask: 1,
      h: 'more than 6" from the drop zone of the opponent',
      on: s => scN(s, 'trip') >= i && g().tp < 3,
      info: 'kw|tripa',
    }))
    .concat({
      k: 'scbt',
      n: 'Booby Trap Marker',
      sh: 'Trap',
      t: 'The first enemy operative within control range of it suffers 2D3 damage, then it is removed.',
      sym: 'mine',
      col: '#ff7d72',
      r: 1,
      ask: 1,
      h: 'more than 6" from the drop zone of the opponent, more than 2" from other markers and access points',
      on: s => scTrap(s),
      info: 'kw|btrap',
    }),
  PLOYX: {
    'Guerrilla Engagement': {
      k: 'Shot at in cover and more than 6" away: you can re-roll one defence dice.',
      e: ['Until the end of the TP, when one of your operatives is shot at while it is in cover and more than 6" from the enemy operatives it is visible to, you can re-roll one of its defence dice.'],
      m: 's',
      r: 'd',
      dn: 'You can re-roll one defence dice.',
      cond: 'it is in cover and more than 6" from enemy operatives it is visible to',
    },
    Ambush: {
      k: 'After a change from Conceal to Engage, or if no enemy saw it at the start of the activation: Balanced, against expended operatives Ceaseless.',
      e: [
        'Until the end of the TP, it applies to an operative that shoots or fights during its activation if one of these is true:',
        'Its order was changed from Conceal to Engage at the start of that activation.',
        'It was not visible to enemy operatives at the start of that activation.',
        'Its weapons have Balanced, or Ceaseless instead if the target is expended.',
      ],
      m: 'sf',
      r: 'a',
      dn: 'Balanced, against expended targets Ceaseless.',
      cond: 'its order was changed from Conceal to Engage, or no enemy saw it at the start of the activation',
    },
    'Adaptable Training': { k: 'Change the order of up to D3 operatives that are more than 4" from enemy operatives.', e: ['Roll a D3: you can change the order of up to that many of your operatives that are more than 4" from enemy operatives.'] },
    'Stealth Relocation': {
      k: 'Up to D3 operatives with a Conceal order, more than 4" from enemy operatives, perform a free Dash action.',
      e: ['Not in the first Turning Point.', 'Roll a D3: up to that many of your operatives that have a Conceal order and are more than 4" from enemy operatives can immediately perform a free Dash action.'],
    },
    'Astartes Training': {
      k: 'It can perform two Fight actions or two Shoot actions in this activation.',
      w: 'During the activation of one of your operatives.',
      e: [
        'Until the end of the activation it can do one of these:',
        'Two Fight actions.',
        'Two Shoot actions, at least one of them with an Astartes shotgun, bolt pistol or boltgun.',
        'Two Shoot actions with a heavy bolter, missile launcher or sniper rifle; the second one costs 1 additional AP.',
      ],
    },
    'Raw Physiology': {
      k: '+1" Move, and changes to its stats from being injured are ignored.',
      w: 'During the activation of one of your operatives, before or after an action.',
      e: ['Until the start of its next activation its Move stat is 1" higher, and you can ignore changes to its stats from being injured, including those of its weapons.'],
    },
    'Emboldened Aspirant': {
      k: 'Retain one of your normal successes as a critical success.',
      w: 'When one of your operatives shoots or fights, after re-rolls: if it is your first one to Shoot or Fight in this Turning Point, or if the enemy operative has a higher Wounds stat.',
      e: ['You retain one of your normal successes as a critical success instead.', 'With several targets, the Wounds stat of the primary target counts.'],
      m: 'sf',
      r: 'a',
      dn: 'One normal success counts as critical.',
    },
    'Covert Position': {
      k: 'With a Conceal order and in cover it cannot be selected as a valid target, except within 2".',
      w: 'During the activation of one of your operatives.',
      e: ['Until the start of its next activation, while it has a Conceal order and is in cover, it cannot be selected as a valid target. This takes precedence over all other rules (Seek, Vantage terrain), except being within 2".'],
    },
  },
  MOM: {
    'Astartes Training': { at: 'act', if: a => (a.ca ? NOCA : '') },
    'Raw Physiology': { at: 'act', if: a => (a.ca ? NOCA : '') },
    'Covert Position': { at: 'act', if: a => (a.ca ? NOCA : '') },
    'Emboldened Aspirant': {
      at: 'atk roll2',
      by: 'a',
      if: a => (!evalAtk(0, (D().res || { a: [] }).a).N ? 'No normal success to change' : scFst(a) || ((dOp(1) || {}).mw || 0) > actOp().mw ? '' : 'Only for the first one to Shoot or Fight, or against more Wounds'),
    },
  },
  FEX: {
    'Camo Cloak': ['When one of your operatives (not the Sniper) is shot at and can retain any cover saves, it can retain one additional cover save.', 'Not cumulative with improved cover saves from Vantage terrain.'],
    'Targeting Oculars': ['Up to twice per TP, when one of your operatives performs the Shoot action and you select a valid target.', 'Until the end of that action its ranged weapons have Lethal 5+ and Saturate.'],
    'Combat Blade': ['Your operatives have this melee weapon:', '<b>Combat blade</b>: Atk 3, Hit 3+, Dmg 4/5.', 'Operatives that already have a better one use the better one.'],
    'Tactical Vox-link': ['Once per TP, you can use Astartes Training or Emboldened Aspirant for 0CP if your Sergeant is in the killzone.'],
  },
  UACT: { scsn: [['opt', 'Optics']], sctr: [['track', 'Track Enemy'], ['scasc', 'Auspex Scan']] },
  UTX: {
    track: 'One enemy operative within 8" of it: until the end of the Turning Point, ranged weapons of your operatives have Seek Light when they shoot it. Not within control range of an enemy operative.',
    scasc: 'Until its next activation, or until it is incapacitated: enemy operatives within 8" of it cannot be obscured when your operatives shoot them. A Sniper with active Optics also has Seek Light against them. Not within control range of an enemy operative.',
  },
  UAX: {
    track: { to: a => foeOps(a.s).filter(o => !(o.tok || {}).track), do: (a, o, x) => ((x.tok = Object.assign({}, x.tok, { track: 1 })), `Track Enemy: Seek Light against ${x.name}`) },
    scasc: { do: (a, o) => ((o.tok = Object.assign({}, o.tok, { scasc: 1 })), 'active until its next activation') },
  },
  HARM: {
    sctrap: {
      n: 'Booby Trap',
      i: 'kw|btrap',
      t: 'It suffers 2D3 damage, and its action ends. The marker is removed.',
      who: 'foe',
      d: 3,
      dn: () => 2,
      no: 'Cancel',
      off: p => (g().scT[p.s] = 0),
    },
  },
  APE: { scdiv: ['Diversion', 'R'] },
  FREEFX: {
    Ambush: { Balanced: [['s', 'a', { wr: { bal: 1 } }], ['f', 'a', { wr: { bal: 1 } }]], 'expended target': [['s', 'a', { wr: { cea: 1 } }], ['f', 'a', { wr: { cea: 1 } }]] },
    'Heavy Weapon Bipod': { Ceaseless: [['s', 'a', { wr: { cea: 1 } }]], 'with Ambush': [['s', 'a', { wr: { rel: 1 } }]] },
    'scout-squad:Auspex Scan': { 'not obscured': [['s', 'a', { noobs: 1 }]], 'Sniper with Optics': [['s', 'a', { noobs: 1, wr: { seekl: 1 } }]] },
    'scout-squad:Camo Cloak': { 'additional cover save': [['s', 'd', { cov: 1 }]], Sniper: [['s', 'd', { cov: 2, nosat: 1 }]] },
  },
  rules: [
    { n: 'Heavy Weapon Bipod', m: 's', r: 'a', op: ['scgu'], wp: '^(bolt pistol|heavy bolter|missile launcher)', if: c => !!c.a && (c.a.ca || !scMoved(c.a)), fx: c => ({ wr: scAmb(c) && scSpent(c.x) ? { rel: 1 } : { cea: 1 } }) },
    { n: 'Ambush', m: 'sf', r: 'a', ploy: 1, act: 1, if: c => !!c.a && scChg(c.a), fx: c => ({ wr: scSpent(c.x) ? { cea: 1 } : { bal: 1 } }) },
    { n: 'Ambush', m: 'sf', r: 'a', ploy: 1, act: 1, if: c => !!c.a && !scChg(c.a), ask: 'no enemy operative could see it at the start of the activation', fx: c => ({ wr: scSpent(c.x) ? { cea: 1 } : { bal: 1 } }) },
    { n: 'Guerrilla Engagement', m: 's', r: 'd', ploy: 1, if: c => (c.d.cond || {}).cover !== 'none', ask: 'it is more than 6" from all enemy operatives it is visible to', fx: { rr: ['guer', 'one'] } },
    { n: 'Grapnel Assault', m: 'f', r: 'a', op: ['schu'], if: c => !!c.a && !c.a.ca && didAct(c.a, 'chg'), ask: 'it climbed, dropped, jumped or moved underneath Vantage terrain in its Charge', fx: { wr: { leth: 3 } } },
    { n: 'Camo Cloak', m: 's', r: 'd', op: ['scsn'], fx: { nosat: 1, cov: 2 } },
    { n: 'Camo Cloak', m: 's', r: 'd', eq: 1, if: c => !!c.o && c.o.tpl !== 'scsn', fx: { cov: 1 } },
    { n: 'Track Enemy', m: 's', r: 'a', if: c => !!c.x && !!(c.x.tok || {}).track, fx: { wr: { seekl: 1 } } },
    { n: 'Auspex Scan', m: 's', r: 'a', if: c => ownOps(c.s).some(o => (o.tok || {}).scasc), ask: 'the target is within 8" of the Tracker', fx: c => (c.o && c.o.tpl === 'scsn' && c.o.optics ? { noobs: 1, wr: { seekl: 1 } } : { noobs: 1 }) },
    { n: 'Trip Alarm', m: 's', r: 'a', if: c => scN(c.s, 'trip') > 0 && g().tp < 3, ask: 'the target is within 2" of a Trip Alarm marker', fx: { wr: { seek: 1 } } },
    { n: 'Designate Target', m: 'sf', r: 'ad', if: c => !!c.x && !!(c.x.tok || {}).dtgt, fx: { rr: ['dtgt', 'one'] } },
    { n: 'Emboldened Aspirant', m: 'sf', r: 'a', fp: 'atk', fx: { n2c: 1 } },
    {
      n: 'Targeting Oculars',
      m: 's',
      r: 'a',
      eq: 1,
      if: c => !!(c.a && c.a.atk && c.a.atk.toc) || scOc(c.s) > 0,
      ask: 'Lethal 5+ and Saturate for this Shoot action, twice per Turning Point',
      fx: { wr: { leth: 5, sat: 1 } },
      on: (c, v, t) => {
        const G = g();
        (G.scO = G.scO || [{}, {}])[c.s] = { tp: G.tp, n: 3 - scOc(c.s) };
        t.toc = 1;
      },
    },
  ],
  OPSQ: {
    'Adaptable Training': {
      t: 'Change the order of up to D3 of your operatives that are more than 4" from enemy operatives.',
      d3: 1,
      do: (s, o) => {
        o.order = o.order === 'E' ? 'C' : 'E';
        return ORDN[o.order] + ' order';
      },
    },
    'Stealth Relocation': {
      t: 'Up to D3 of your operatives with a Conceal order that are more than 4" from enemy operatives perform a free Dash action.',
      d3: 1,
      if: (s, o) => o.order === 'C',
      do: (s, o) => (posMove(o), 'free Dash action'),
    },
  },
  gambits: [
    {
      k: 'sctac',
      n: 'Tactical Manoeuvre',
      if: s => scN(s, 'tac') > 0 && (((g().scM || [])[s] || 0) < 2 || gmUsed(s, 'sctac')),
      t: 'Twice per battle: select one of your operatives. It has +1 APL until the end of its next activation.',
      pick: s => opPick(ownOps(s)),
      do: (s, v) => {
        const G = g(),
          o = opAt(s, v);
        (G.scM = G.scM || [0, 0])[s]++;
        aplUp(o, 'Tactical Manoeuvre');
        return `${o.name}: +1 APL`;
      },
    },
    {
      k: 'scdiv',
      n: 'Diversion',
      per: 'battle',
      if: s => scN(s, 'div') > 0,
      t: 'Select one enemy operative within 6" of a killzone edge: −1 APL until the end of its next activation.',
      pick: s => opPick(foeOps(s)),
      do: (s, v) => {
        const o = g().ops.flat().find(x => x.id == v);
        apeAdd(o, 'scdiv');
        return `${o.name}: −1 APL`;
      },
    },
  ],
  btns: [
    {
      k: 'scgui',
      n: 'Guidance and Experience',
      op: ['scse'],
      per: 'act',
      t: '+1 APL for one other operative until the end of its next activation:',
      if: a => !a.ca,
      pick: (a, o, s) => opPick(ownOps(s).filter(x => x !== o)),
      do: (a, o, v) => {
        const x = opAt(a.s, v);
        aplUp(x, 'Guidance and Experience');
        return `${x.name}: +1 APL`;
      },
    },
  ],
  hints: [{ n: 'Grapnel Launcher', op: ['schu'], t: 'each climb can count as 2".' }],
  hooks: {
    setup: () => [0, 1].filter(s => isSc(s) && !gbNpo(s)).map(scSetup).join(''),
    ployNo: (s, x) => (x.n === 'Stealth Relocation' && g().tp === 1 ? 'Not during the first Turning Point' : ''),
    injIgn: (s, o) => (o.rawp ? 'Raw Physiology' : ''),
    mvUp: (s, o) => (o.rawp ? 1 : 0),
    hide: c => (c.tord === 'C' && c.cover !== 'none' && !c.near2 && !atkFar() && !areaOn() && (dOp(1) || {}).covp ? ['Covert Position', 'With a Conceal order and in cover it cannot be selected as a valid target (except within 2")'] : null),
    ways: (s, x) => (isSc(s) && /^(Astartes Training|Emboldened Aspirant)$/.test(x.n) && onceLeft(s, 'Tactical Vox-link') && opTpl(s, 'scse') ? [{ k: 'scvx', n: x.n + ': Tactical Vox-link', c: 0 }] : []),
    way: (s, x, w, on) => w.k === 'scvx' && onceSet(s, 'Tactical Vox-link', on),
    ploy: (s, n, back, a, o) => {
      if (!isSc(s) || !a || !o) return;
      if (n === 'Astartes Training') a.two = back ? 0 : 1;
      if (n === 'Raw Physiology') back ? delete o.rawp : (o.rawp = 1);
      if (n === 'Covert Position') back ? delete o.covp : (o.covp = 1);
    },
    /* the first operative to Shoot or Fight in this Turning Point */
    did: (a, o, k) => {
      const G = g();
      if (!isSc(a.s) || !/^(sht|fgt)$/.test(k)) return;
      const q = (G.scA = G.scA || [{}, {}]);
      if (q[a.s].tp !== G.tp) q[a.s] = { tp: G.tp, id: o.id };
    },
    foe: (a, o) =>
      justMoved(a)
        ? foeSides(a.s, a.ctrl)
            .filter(s => s < 2 && scTrap(s))
            .map(s => `<div class="row nwr" style="margin:8px 0"><button data-a="f:sctrap" data-s="${s}">Booby Trap of ${esc(pname(s))} within control range of ${esc(o.name)}</button>${ib('kw|btrap', 'Booby Trap explain')}</div>`)
            .join('')
        : '',
    click: (k, t) => scClick(k, t),
  },
});
/* ================= CODE ================= */
/* G.scF[s] = Forward Scouting {key: number, id: operative with the Target token};   G.scT[s] = 1: the Booby Trap has gone off;   G.scM[s] = uses of Tactical Manoeuvre;
   G.scO[s] = {tp, n} uses of the Targeting Oculars;   G.scA[s] = {tp, id} first operative to Shoot or Fight;   a.two = Astartes Training */
const isSc = s => isT(s, 'scout-squad');
const scN = (s, k) => (((g() || {}).scF || [])[s] || {})[k] || 0;
const scTrap = s => scN(s, 'trap') > 0 && !(g().scT || [])[s];
const scEa = (s, o, k) => (o.tpl === 'scwa' && g().ops[s].find(x => x.tpl === 'scwa' && !x.inc) === o && onceTP(s, 'ea' + k) === g().tp ? 1 : 0);
const scOc = s => {
  const q = (g().scO || [])[s] || {};
  return q.tp === g().tp ? 2 - q.n : 2;
};
const scMoved = a => ['rep', 'dash', 'fb', 'chg'].some(k => didAct(a, k));
/* Conceal before this activation, Engage now */
const scChg = a => !a.ca && a.bk.order === 'C' && actOp().order === 'E';
const scSpent = x => !!x && x.st === 'X';
/* Ambush applies to the attack c */
const scAmb = c => (RULES['scout-squad'] || []).some(e => e.n === 'Ambush' && rFits(e, c) && (!e.ask || dOpt(0)[rKey(RULES['scout-squad'], e)]));
const scFst = a => {
  const q = (g().scA || [])[a.s] || {};
  return q.tp !== g().tp || q.id == a.id;
};
/* ---------- step Set up: Forward Scouting ---------- */
const scSum = s => sum(SCFS.map(x => scN(s, x[0])));
function scSetup(s) {
  const n = scSum(s),
    T = (g().scF || [])[s] || {},
    t = g().ops.flat().find(o => (o.tok || {}).dtgt && sideOf(o) !== s);
  return `<div class="box" style="border-color:${col(s)}"><h3 style="color:${col(s)}">${esc(pname(s))}: Forward Scouting${nib('Forward Scouting', s)}</h3><p class="sm">After all operatives are set up: up to six options, <b>${6 - n}</b> left.${isSc(1 - s) ? ' Both players alternate, starting with the initiative.' : ''}</p>${SCFS.map(
    ([k, nm, max, tx]) =>
      `<div class="scf"><div class="row nwr"><b style="flex:1">${esc(nm)} <span class="mut sm">${T[k] || 0} of ${max}</span></b><button class="mini" data-a="f:scf" data-s="${s}" data-k="${k}" data-v="-1" ${T[k] ? '' : 'disabled'} aria-label="${esc(nm)}: one less">−</button><button class="mini" data-a="f:scf" data-s="${s}" data-k="${k}" data-v="1" ${n < 6 && (T[k] || 0) < max ? '' : 'disabled'} aria-label="${esc(nm)}: one more">+</button></div>${T[k] ? `<p class="sm">${esc(tx)}</p>` : ''}${
        k === 'tgt' && T.tgt ? `<div class="acts">${foeOps(s).map(o => `<button data-a="f:scft" data-s="${s}" data-id="${esc(o.id)}" class="${o === t ? 'on' : ''}" aria-pressed="${o === t}">${esc(o.name)}</button>`).join('')}</div>` : ''
      }</div>`,
  ).join('')}</div>`;
}
function scClick(k, t) {
  const G = g(),
    s = +t.dataset.s;
  if (k === 'sctrap') {
    if (!G.act || !scTrap(s)) return false;
    push();
    (G.scT = G.scT || [0, 0])[s] = 1;
    harmAsk('sctrap', s, null, { c: [G.act.s, G.act.id], fix: 1 });
    return true;
  }
  if (!/^scft?$/.test(k) || G.step !== 'pre-deploy' || !isSc(s)) return false;
  const clear = () => g().ops[1 - s].forEach(o => o.tok && delete o.tok.dtgt);
  if (k === 'scft') {
    if (!scN(s, 'tgt')) return false;
    push();
    clear();
    const o = opAt(1 - s, t.dataset.id);
    o.tok = Object.assign({}, o.tok, { dtgt: 1 });
    log(`${pname(s)}: Designate Target, ${o.name}`);
    return true;
  }
  const x = SCFS.find(y => y[0] === t.dataset.k),
    d = +t.dataset.v,
    n = x ? scN(s, x[0]) + d : -1;
  if (n < 0 || n > x[2] || (d > 0 && scSum(s) >= 6)) return false;
  push();
  G.scF = G.scF || [{}, {}];
  G.scF[s] = Object.assign({}, G.scF[s], { [x[0]]: n });
  if (x[0] === 'plan') G.cp[s] += d;
  if (x[0] === 'tgt' && !n) clear();
  log(`${pname(s)}: Forward Scouting, ${x[1]}${d < 0 ? ' taken back' : ''}`);
  return true;
}

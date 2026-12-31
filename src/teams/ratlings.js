/* teams/ratlings: Ratlings: datacards, ploys, equipment; Scarper, Early Warning, Evade, Tripwires, Slingshot, stolen equipment */
const RTBG = ['rtbu', 'rtog'],
  RTRF = 'rifle',
  RTST = 'rifle.*\\(stationary';
addTeam('ratlings', {
  brief: 1,
  data: {
    arch: ['Infiltration', 'Security'],
    about: 'Small snipers who run away after each enemy activation. Up to three big Ogryns and Bullgryns stand in front of them.',
    size: 11,
    ploy0: { max: 3, t: 'one of the 10 other operatives' },
    sel: '1 Fixer and 10 others: each one of the list once, but any number of Snipers, and Bullgryns and Ogryns more than once. Bullgryns, Ogryns and ploys for 0CP: no more than three together.',
    legal: (R, own, i) => (R.filter(r => RTBG.includes(r.tpl)).length + free0(i).length > 3 ? [['No more than three Bullgryns, Ogryns and ploys for 0CP together', 0]] : []),
    ops: [
      {
        k: 'rtfi', n: 'Ratling Fixer', apl: 2, mv: 5, sv: 5, w: 7, base: 25, lead: 1, must: 1, eqMore: 1, lo: [[['Battle rifle', 'Sniper rifle']]], wp: [['Battle rifle', 'R', 4, 2, 3, 4, ''], ['Sniper rifle (mobile)', 'R', 4, 3, 3, 4, ''], ['Sniper rifle (stationary)', 'R', 4, 2, 3, 3, 'Devastating 3, Heavy'], ['Fists', 'M', 3, 5, 1, 2, '']],
        ab: [
          ['Munitorum Contacts', 'You can select one additional equipment option.'],
          ['Target Designation', 'STRATEGIC GAMBIT. Select an enemy operative: until the end of the Turning Point rifles of your operatives have Lethal 5+ when they shoot it.'],
        ],
      },
      {
        k: 'rtba', n: 'Ratling Battlemutt', apl: 2, mv: 6, sv: 5, w: 4, base: 25, solo: 1, wp: [['Bite', 'M', 4, 3, 2, 4, '']],
        ab: [
          ['Early Warning', 'Once per Turning Point, after a move of an enemy operative: each of your operatives (no Ogryn or Bullgryn) within 6" of this one and within 2" of that enemy operative can perform a free Dash or Fall Back of no more than 3". It must not end within 2" of an enemy operative, unless no enemy operative can see it there.'],
          ['Beast', 'It can only perform Charge, Dash, Fall Back, Fight and Reposition, and it cannot use weapons that are not on its datacard.'],
        ],
      },
      {
        k: 'rtbu', n: 'Bullgryn', apl: 2, mv: 6, sv: 4, w: 16, base: 40, multi: 3, lo: [[['Grenadier gauntlet', 'Power maul'], ['Brute shield', 'Slabshield']]], wp: [['Grenadier gauntlet', 'R', 4, 4, 3, 5, 'Blast 2"'], ['Power maul', 'M', 4, 3, 4, 6, 'Shock'], ['Brute shield', 'M', 4, 3, 3, 4, ''], ['Slabshield', 'M', 4, 4, 3, 4, '']],
        ab: [
          ['Shield', 'With a slabshield it has a Save stat of 3+. With a brute shield each of its blocks can block two successes when it fights or retaliates.'],
          ['Brute', 'With a Conceal order it cannot use Light terrain for cover when your opponent selects a target. Its cover save stays.'],
          ['Slow-witted', 'Pick Up Marker and mission actions cost it 1 more AP (not Breach and Operate Hatch).'],
        ],
      },
      {
        k: 'rtog', n: 'Ogryn', apl: 2, mv: 6, sv: 5, w: 16, base: 40, multi: 3, wp: [['Ripper gun', 'R', 4, 3, 4, 5, 'Range 8", Punishing'], ['Bayonet', 'M', 4, 3, 4, 5, '']],
        ab: [
          ['Bayonet Charge', 'After its Charge you can inflict D3+1 damage on an enemy operative within its control range.'],
          ['Brute', 'With a Conceal order it cannot use Light terrain for cover when your opponent selects a target. Its cover save stays.'],
          ['Slow-witted', 'Pick Up Marker and mission actions cost it 1 more AP (not Breach and Operate Hatch).'],
        ],
      },
      { k: 'rtbs', n: 'Ratling Big Shot', apl: 2, mv: 5, sv: 5, w: 6, base: 28, wp: [['Tankstopper rifle (mobile)', 'R', 4, 3, 4, 4, 'Devastating 1, Heavy (Dash only), Piercing 1'], ['Tankstopper rifle (stationary)', 'R', 4, 2, 4, 2, 'Devastating 4, Heavy, Piercing 1, Severe'], ['Fists', 'M', 3, 5, 1, 2, '']] },
      {
        k: 'rtbo', n: 'Ratling Bomber', apl: 2, mv: 5, sv: 4, w: 6, base: 25, wp: [['Explosive arsenal', 'R', 5, 3, 4, 5, 'Range 3", Blast 1", Heavy (Reposition only), Limited 1, Piercing 1, Saturate'], ['Sniper rifle (mobile)', 'R', 4, 3, 3, 4, ''], ['Sniper rifle (stationary)', 'R', 4, 3, 3, 3, 'Devastating 3, Heavy'], ['Bionic arm', 'M', 3, 5, 3, 4, '']],
        ab: [
          ['Tripwire', 'With the equipment you can set up two Tripwire markers, wholly within your territory and more than 2" from other markers, access points and Accessible terrain. The first time an enemy operative has one within its control range, the marker is removed, that operative has −1 APL until the end of its next activation, and its action ends.'],
          ['Mine', 'Your mines from the universal equipment inflict 2D3+3 damage, and they ignore your own operatives (not Ogryns and Bullgryns).'],
        ],
      },
      {
        k: 'rtha', n: 'Ratling Hardbit', apl: 2, mv: 5, sv: 5, w: 6, base: 25, wp: [['Battle rifle', 'R', 4, 3, 3, 4, ''], ['Combat knife', 'M', 3, 3, 3, 5, 'Balanced']],
        ab: [
          ['Hunter', 'It can perform Charge with a Conceal order. If it does, its combat knife has +1 Atk and Brutal until the end of this activation.'],
          ['Lie in Wait', 'When it retaliates with Light or Heavy terrain within its control range, you resolve the first attack dice.'],
        ],
      },
      {
        k: 'rtra', n: 'Ratling Raider', apl: 2, mv: 5, sv: 5, w: 6, base: 25, wp: [['Suppressed sniper rifle (mobile)', 'R', 4, 3, 3, 4, 'Silent'], ['Suppressed sniper rifle (stationary)', 'R', 4, 3, 3, 3, 'Devastating 2, Heavy, Silent'], ['Dagger', 'M', 3, 4, 2, 3, '']],
        ab: [
          ['Slingshot (1AP)', 'Select a point on a terrain feature that is visible to and within 6" of it. Set it up again wholly within 6" horizontally of that point, with the point visible to it and not within enemy control range. It counts as a Reposition. Not within enemy control range, and not together with Charge, Fall Back or Shoot.'],
          ['Grappling Hook', 'When it climbs up, the vertical distance counts as 2".'],
        ],
      },
      {
        k: 'rtsk', n: 'Ratling Sneak', apl: 2, mv: 5, sv: 5, w: 6, base: 25, wp: [['Suppressed sniper rifle (mobile)', 'R', 4, 3, 3, 4, 'Silent'], ['Suppressed sniper rifle (stationary)', 'R', 4, 3, 3, 3, 'Devastating 2, Heavy, Silent'], ['Fists', 'M', 3, 5, 1, 2, '']],
        ab: [
          ['Optics (1AP)', 'Until its next activation enemy operatives cannot be obscured when it shoots, and the stationary profile of its rifle has Lethal 5+. Not within enemy control range.'],
          ['Evade', 'Once per Turning Point it can perform a free Dash after an action of an enemy operative. It cannot use Scarper.'],
        ],
      },
      { k: 'rtsn', n: 'Ratling Sniper', apl: 2, mv: 5, sv: 5, w: 6, base: 25, multi: 1, wp: [['Sniper rifle (mobile)', 'R', 4, 3, 3, 4, ''], ['Sniper rifle (stationary)', 'R', 4, 2, 3, 3, 'Devastating 3, Heavy'], ['Fists', 'M', 3, 5, 1, 2, '']] },
      { k: 'rtsp', n: 'Ratling Spotter', apl: 2, mv: 5, sv: 5, w: 6, base: 25, wp: [['Sniper rifle (mobile)', 'R', 4, 3, 3, 4, ''], ['Sniper rifle (stationary)', 'R', 4, 3, 3, 3, 'Devastating 3, Heavy'], ['Fists', 'M', 3, 5, 1, 2, '']], ab: [['Spot (1AP)', 'SUPPORT. Select an enemy operative visible to it. Until the end of the Turning Point your operatives within 3" of the Spotter have Seek Light against it, and it cannot be obscured for them. Not within enemy control range.']] },
      {
        k: 'rtsm', n: 'Ratling Stashmaster', apl: 2, mv: 5, sv: 5, w: 6, base: 25, wp: [['Sniper rifle (mobile)', 'R', 4, 3, 3, 4, ''], ['Sniper rifle (stationary)', 'R', 4, 3, 3, 3, 'Devastating 3, Heavy'], ['Fists', 'M', 3, 5, 1, 2, '']],
        ab: [
          ['Light-fingered', 'Once in each of its activations Pick Up Marker, Place Marker or a mission action costs it 1 less AP.'],
          ['Well Stocked', 'If you select an Ammo Cache you can set up a second Ammo Cache marker.'],
        ],
      },
      { k: 'rtvo', n: 'Ratling Vox-Thief', apl: 2, mv: 5, sv: 5, w: 6, base: 25, wp: [['Sniper rifle (mobile)', 'R', 4, 3, 3, 4, ''], ['Sniper rifle (stationary)', 'R', 4, 3, 3, 3, 'Devastating 3, Heavy'], ['Fists', 'M', 3, 5, 1, 2, '']], ab: [['Intercept Communications (1AP)', 'SUPPORT. One other of your operatives visible to and within 6" of it has +1 APL until the end of its next activation. Not within enemy control range.']] },
    ],
    fac: [['Scarper', 'After each activation of an enemy operative (not the last activation of the Turning Point) one of your operatives can perform a free Dash, but not a Bullgryn, Ogryn or the Sneak, and each one only once per Turning Point. It must not end within 3" of an enemy operative, unless no enemy operative can see it there.']],
    ploys: [
      ['Sniper Positions', 'S', 'The stationary profiles of your rifles are Silent for operatives more than 6" from enemy operatives and within 1" of Heavy terrain.'],
      ['Shifty', 'S', 'Your operatives (no Ogryn or Bullgryn) with a Conceal order in cover are never a valid target, except within 2".'],
      ['Crack Shots', 'S', 'Rifles have Balanced against a target more than 6" away if your operative has not performed Charge, Fall Back or Reposition in this activation, or if it counteracts.'],
      ['Frontline Assault', 'S', 'Weapons of your Ogryns and Bullgryns have Balanced while they are in enemy territory or within 3" of an objective marker.'],
      ['Survival Instincts', 'F', 'One block is stronger: a normal success can block a critical one, a critical success can block two successes.', 'When an enemy operative shoots or fights one of your operatives (no Ogryn or Bullgryn) and you use a dice to block.'],
      ['Larcenous', 'F', 'Until the end of this activation it only has to contest a marker for Pick Up Marker and mission actions, and enemy operatives within its control range do not prevent them.', 'In the activation of one of your operatives (no Ogryn or Bullgryn).'],
      ['Sharpshot', 'F', 'Other operatives of yours within the control range of the enemy operative do not prevent it from being selected as the target.', 'When one of your operatives shoots with a rifle and selects the target.'],
      ['Shoot and Hide', 'F', 'After the Shoot action: change its order to Conceal if it is more than 3" from enemy operatives, or not visible to every one of them. Or while it shoots from Vantage terrain: ramparts less than 2" tall within its control range do not count for visibility.', 'After one of your operatives with an Engage order shot with a rifle, or while one on Vantage terrain shoots.'],
    ],
    eq: [
      ['Purloined Rations', 'Once per Turning Point, after rolling the attack dice of a rifle: its Hit stat is 1 better for this attack.', { tp: 1 }],
      ['Stolen Goods', 'Roll a D3 after selecting the operatives. 1: you lose 1CP. 2: you gain 1CP. 3: your opponent loses 1CP.'],
      ['Lucky Round', 'Once per Turning Point, after rolling the attack dice of a rifle: the weapon has Severe for this attack.', { tp: 1 }],
      ['Improvised Armour', 'When your Ogryns and Bullgryns are shot at, defence dice of 5+ are critical successes.'],
    ],
  },
  tokens: [
    { k: 'rttd', n: 'Target Designation', t: 'Rifles of the Ratlings have Lethal 5+ against it until the end of the Turning Point.', sym: 'aim', col: '#ff7d72', on: 'foe', tp: 1, bad: 1, c: 'A' },
    { k: 'rtst', n: 'Spot', t: 'Ratlings within 3" of the Spotter: Seek Light against it, and it cannot be obscured, until the end of the Turning Point.', sym: 'eye', col: '#7fd6ff', on: 'foe', tp: 1, bad: 1, c: 'A' },
    { k: 'rtsc', n: 'Scarper', t: 'Used, not again in this Turning Point.', sym: 'move', col: '#8fe08a', on: 'own', used: 1, tp: 1, c: 'R' },
    { k: 'rtop', n: 'Optics', t: 'Until its next activation: no obscured targets, and Lethal 5+ with the stationary profile.', sym: 'eye', col: '#7fd8ff', on: 'own', op: ['rtsk'], act: 1, c: 'A', ab: 1 },
    { k: 'rtex', wp: 'Explosive arsenal', n: 'Explosive Arsenal', t: 'Limited 1: this weapon cannot be used again in this battle.', sym: 'EA', col: '#ffb36b', on: 'own', op: ['rtbo'], used: 1, c: 'W', ab: 1 },
    { k: 'rtev', n: 'Evade', t: 'Used in this Turning Point.', sym: 'dash', col: '#8fe08a', on: 'own', op: ['rtsk'], used: 1, c: 'A', get: (s, o) => (onceTP(s, 'rtev') === g().tp ? 1 : 0) },
    { k: 'rtew', n: 'Early Warning', t: 'Used in this Turning Point.', sym: 'voice', col: '#ffd34d', on: 'own', op: ['rtba'], used: 1, c: 'A', get: (s, o) => (onceTP(s, 'rtew') === g().tp ? 1 : 0) },
    eqTok('rtpr', 'Purloined Rations', 'crate', '#d9c08a'),
    eqTok('rtlr', 'Lucky Round', 'star', '#ffd34d'),
  ],
  markers: [1, 2].map(i => ({ k: 'rtt' + i, n: 'Tripwire Marker ' + i, sh: 'Tripwire', t: 'The first enemy operative that has it within its control range: −1 APL until the end of its next activation, and its action ends. The marker is removed.', sym: 'wire', col: '#ffb35a', r: 1, ask: 1, h: 'wholly within your territory, more than 2" from other markers, access points and Accessible terrain', on: s => rtTw(s) >= i, info: 'ta|ratlings|rtbo|0' })),
  MOM: {
    'Survival Instincts': { at: 'def strike', by: 'd', if: () => (RTBG.includes((dOp(1) || {}).tpl) ? 'Not for Ogryns and Bullgryns' : '') },
    Larcenous: { at: 'act', keep: 1, if: (a, o) => (a.ca || a.int ? NOCA : RTBG.includes(o.tpl) ? 'Not for Ogryns and Bullgryns' : '') },
    Sharpshot: { at: 'target', by: 'a', m: 's', if: () => (/rifle/i.test((D().aw || {}).n || '') ? '' : 'Only with a rifle') },
    'Shoot and Hide': { at: 'act target', by: 'a', m: 's', if: (a, o) => (a.atk && !a.atk.hand ? '' : a.ca || a.int ? NOCA : o.order === 'E' && (a.acts[a.acts.length - 1] || [])[0] === 'sht' && /rifle/i.test((a.acts[a.acts.length - 1] || [])[6] || 'rifle') ? '' : 'Right after a Shoot action with a rifle and an Engage order') },
  },
  UACT: { rtra: [['rtsl', 'Slingshot']], rtsk: [['rtop', 'Optics']], rtsp: [['rtst', 'Spot']], rtvo: [['rtic', 'Intercept Communications']] },
  UAX: {
    rtsl: { why: a => (['rep', 'chg', 'fb', 'sht'].some(k => didAct(a, k)) ? 'not after Reposition, Charge, Fall Back or Shoot' : ''), do: (a, o) => (posMove(o), 'set it up again, wholly within 6" horizontally of the point') },
    rtop: { do: (a, o) => tokOn(o, 'rtop', 'no obscured targets and Lethal 5+ until its next activation') },
    rtst: markUa('rtst', 'Seek Light and not obscured for operatives within 3" of the Spotter'),
    rtic: commsUa(1, null, 'Intercept Communications'),
  },
  APE: { rttw: ['Tripwire', 'A'] },
  HARM: { rtbc: { n: 'Bayonet Charge', i: 'ta|ratlings|rtog|0', t: 'One enemy operative within its control range suffers D3+1 damage.', who: 'foe', d: 3, p: 1 } },
  OPSQ: {
    Scarper: { t: 'Which operative performs a free Dash? It must not end within 3" of an enemy operative that can see it.', max: 1, if: (s, o) => rtSc(o), do: (s, o) => (posMove(o), tokOn(o, 'rtsc', 'free Dash action')) },
    'Early Warning': { t: 'Which operatives within 6" of the Battlemutt and within 2" of the enemy operative move? No more than 3", and not within 2" of an enemy operative that can see them.', all: 1, if: (s, o) => !RTBG.includes(o.tpl), opts: () => [['Dash', 'Dash'], ['Fall Back', 'Fall Back']], do: (s, o, p, v) => (posMove(o), `free ${v} action`) },
  },
  FREEFX: { Hunter: [['f', 'a', { atk: 1, wr: { bru: 1 } }]], Shield: { 'slabshield: Save 3+': [['s', 'd', { sv: 1 }]], 'brute shield: blocks two': [['f', 'ad', { bl2: 1 }]] } },
  rules: [
    { n: 'Target Designation', m: 's', r: 'a', wp: RTRF, if: c => hasTok(c.x, 'rttd'), fx: { wr: { leth: 5 } } },
    { n: 'Crack Shots', m: 's', r: 'a', ploy: 1, wp: RTRF, if: c => !c.a || c.a.ca || !['rep', 'fb', 'chg'].some(k => didAct(c.a, k)), ask: 'the target is more than 6" away', fx: { wr: { bal: 1 } } },
    { n: 'Frontline Assault', key: 'rtfa', m: 's', r: 'a', ploy: 1, op: RTBG, ask: 'it is in enemy territory or within 3" of an objective marker', fx: { wr: { bal: 1 } } },
    { n: 'Frontline Assault', key: 'rtfa', m: 'f', r: 'ad', ploy: 1, op: RTBG, ask: 'it is in enemy territory or within 3" of an objective marker', fx: { wr: { bal: 1 } } },
    { n: 'Survival Instincts', m: 's', r: 'd', fp: 'atk', fx: { blk1: 1 } },
    { n: 'Survival Instincts', m: 'f', r: 'd', fp: 'atk', if: c => rtSi(), t: 'The next block is stronger: a normal success can block a critical one, a critical one two successes.', fx: { duel: 1 } },
    { n: 'Improvised Armour', m: 's', r: 'd', eq: 1, op: RTBG, fx: { crit5: 1 } },
    { n: 'Purloined Rations', m: 's', r: 'a', if: () => !!dFx('rtpr'), fx: { hit: -1 } },
    { n: 'Lucky Round', m: 's', r: 'a', if: () => !!dFx('rtlr'), fx: { wr: { sev: 1 } } },
    { n: 'Shield', m: 's', r: 'd', op: ['rtbu'], if: c => loHas(c.o).includes('Slabshield'), fx: { sv: 1 } },
    { n: 'Shield', m: 'f', r: 'ad', op: ['rtbu'], if: c => loHas(c.o).includes('Brute shield'), fx: { bl2: 1 } },
    { n: 'Brute', m: 's', r: 'd', op: RTBG, fx: { fsl: 1 } },
    { n: 'Hunter', m: 'f', r: 'a', op: ['rtha'], wp: 'knife', if: c => !!c.a && !!c.a.rthu, fx: { atk: 1, wr: { bru: 1 } } },
    { n: 'Lie in Wait', m: 'f', r: 'd', op: ['rtha'], ask: 'Light or Heavy terrain is within its control range', fx: { first: 1 } },
    { n: 'Optics', m: 's', r: 'a', op: ['rtsk'], if: c => hasTok(c.o, 'rtop'), fx: c => (/stationary/.test(c.w.n) ? { noobs: 1, wr: { leth: 5 } } : { noobs: 1 }) },
    { n: 'Spot', m: 's', r: 'a', if: c => hasTok(c.x, 'rtst'), self: ['rtsp'], ask: 'it is within 3" of the Spotter', fx: { wr: { seekl: 1 }, noobs: 1 } },
  ],
  gambits: [{ k: 'rttd', n: 'Target Designation', op: ['rtfi'], t: 'Rifles have Lethal 5+ against this enemy operative until the end of the Turning Point:', pick: s => opPick(foeOps(s)), do: (s, v) => { const x = foeOps(s).find(y => y.id == v); return `${x.name}: ${tokOn(x, 'rttd', 'Lethal 5+ for rifles')}`; } }],
  btns: [
    { k: 'rtbc', n: 'Bayonet Charge', op: ['rtog'], if: a => justCh(a) && !a.rtbc, lab: 'Bayonet Charge: D3+1 damage', do: (a, o) => { a.rtbc = 1; harmAsk('rtbc', a.s, o); return ''; } },
    { k: 'rtev', n: 'Evade', foe: 1, per: 'tp', if: (a, o, s) => !a.atk && a.acts.length > 0 && !!opTpl(s, 'rtsk'), lab: 'Evade: the Sneak performs a free Dash', do: (a, o, v, s) => (posMove(opTpl(s, 'rtsk')), 'the Sneak performs a free Dash') },
    { k: 'rtew', n: 'Early Warning', foe: 1, per: 'tp', if: (a, o, s) => justMoved(a) && !a.atk && !!opTpl(s, 'rtba'), lab: 'Early Warning of the Battlemutt', do: (a, o, v, s) => (opsAsk(s, 'Early Warning'), '') },
    { k: 'rttw', n: 'Tripwire', foe: 1, trap: 1, if: (a, o, s) => trapDue(a) && !a.atk && rtTw(s) > 0, lab: (a, o, s) => `Tripwire within control range of ${o.name} (${rtTw(s)} left)`, do: (a, o, v, s) => { apeAdd(o, 'rttw'); (g().rtT = g().rtT || [0, 0])[s]++; return `${o.name}: −1 APL, and its action ends. Remove the marker`; } },
  ],
  hints: [
    { n: 'Sniper Positions', if: (a, o, s) => ployOn(s, 'Sniper Positions') && o.order === 'C' && (wpsOf(s, o) || []).some(w => new RegExp(RTST).test(w[0])), t: 'the stationary profile is only Silent more than 6" from enemy operatives and within 1" of Heavy terrain.' },
    { n: 'Larcenous', if: a => fpOn(a, 'Larcenous'), t: 'it only has to contest the marker.' },
    { n: 'Well Stocked', op: ['rtsm'], if: (a, o, s) => g().tp === 1 && !!((g().eq || [])[s] || {}).ammo, t: 'you have a second Ammo Cache marker.' },
  ],
  hooks: {
    hide: smallHide(s => isRt(s) && ployOn(s, 'Shifty'), o => !RTBG.includes(o.tpl), 'Shifty'),
    silent: (a, o, x) => isRt(a.s) && isTeamOp(o) && ployOn(a.s, 'Sniper Positions') && new RegExp(RTST).test(x[0]),
    chgC: (a, o) => o.tpl === 'rtha' && isTeamOp(o),
    mine: (s, o) => (!isRt(s) || !opEver(s, 'rtbo') ? '' : !o ? 2 : g().ops[s].includes(o) && !RTBG.includes(o.tpl) ? 'no' : ''),
    react: t => {
      const s = D().as;
      return t.st === 'atk' && D().mode === 'shoot' && isRt(s) && dOp(0) && isTeamOp(dOp(0)) && /rifle/i.test((D().aw || {}).n || '')
        ? [['rtpr', 'Purloined Rations', 'The Hit stat of the rifle is 1 better for this attack.'], ['rtlr', 'Lucky Round', 'The rifle has Severe for this attack.']]
            .filter(([k, n]) => onceLeft(s, n) && !dFx(k))
            .map(([k, n, x]) => ({ s, n, h: `<h3>${esc(pname(s))}: use ${esc(n)}?${nib(n, s)}</h3><p class="sm">${esc(x)} Once per Turning Point.</p><div class="row"><button class="pri" data-a="f:${k}" data-s="${s}">Use ${esc(n)}</button></div>` }))
        : [];
    },
    click: (x, t) => {
      const s = +t.dataset.s,
        n = { rtpr: 'Purloined Rations', rtlr: 'Lucky Round' }[x];
      if (!n || !atkNow() || !isRt(s) || !onceLeft(s, n)) return false;
      push();
      onceSet(s, n, 1);
      (D().fx = D().fx || {})[x] = 1;
      return true;
    },
    block2: (F, s) => (s && isRt(D().ds) && rtSi() && F.pick != null && F.tok[s][F.pick].k === 'c' ? 'Survival Instincts' : ''),
    rd: s =>
      isRt(s) && g().tp === 1 && eqHas(s, 'Stolen Goods')
        ? [rdDie(s, { k: 'rtsg', n: 'Stolen Goods', info: 'fe|ratlings|Stolen Goods', die: 3, t: '1: you lose 1CP. 2: you gain 1CP. 3: your opponent loses 1CP.', say: r => `D3 = ${r}: ${['you lose 1CP', 'you gain 1CP', 'your opponent loses 1CP'][r - 1]}`, do: r => { const G = g(), p = +r === 3 ? 1 - s : s; G.cp[p] = Math.max(0, G.cp[p] + (+r === 2 ? 1 : -1)); } })]
        : [],
    less: (a, o, k, c) => {
      if (RTBG.includes(o.tpl) && MISO.test(k)) return [c + 1];
      return o.tpl === 'rtsm' && ownAct(a) && MISK.test(k) && !a.acts.some(x => MISK.test(x[0])) ? [Math.max(0, c - 1)] : null;
    },
    actWhy: (a, o, k) => {
      if (o.tpl === 'rtba' && !/^(chg|dash|fb|fgt|door|rep)$/.test(k)) return 'Beast: it cannot perform this action';
      return o.tpl === 'rtra' && didAct(a, 'ua:rtsl') && /^(rep|chg|fb|sht)$/.test(k) ? 'not after Slingshot' : '';
    },
    wpWhy: (a, o, x) => (o.tpl === 'rtba' && x[0] !== 'Bite' ? 'Beast' : ''),
    did: (a, o, k) => {
      if (o.tpl === 'rtha' && k === 'chg' && o.order === 'C' && ownAct(a)) a.rthu = 1;
    },
    ended: (a, o) => {
      const s = 1 - a.s;
      if (!ownAct(a) || !g() || g().step !== 'fire' || a.s > 1 || !isRt(s)) return;
      if (ownOps(s).some(rtSc) && g().ops.some(l => l.some(x => x !== o && x.st === 'R' && !x.inc))) opsAsk(s, 'Scarper');
    },
    ploy: (s, n, back, a, o) => {
      if (!isRt(s)) return;
      if (n === 'Survival Instincts') back ? delete (D().fx || {}).rtsi : ((D().fx = D().fx || {}).rtsi = rtBl() + 1);
      if (n === 'Larcenous' && a) a.misCr = back ? 0 : 2;
      if (n === 'Shoot and Hide' && o && !(a.atk && !a.atk.hand)) o.order = back ? 'E' : 'C';
    },
  },
});
/* ================= CODE ================= */
/* G.rtT[s] = number of Tripwire markers that went off;   a.rthu = the Hardbit has charged with a Conceal order;   D().fx.rtsi = blocks before Survival Instincts + 1 */
const isRt = s => isT(s, 'ratlings') && !gbNpo(s);
const opEver = (s, k) => (g().ops[s] || []).some(o => o.tpl === k);
const rtTw = s => (isRt(s) && g() && opEver(s, 'rtbo') ? 2 - ((g().rtT || [])[s] || 0) : 0);
function rtSc(o) {
  return !RTBG.includes(o.tpl) && o.tpl !== 'rtsk' && !hasTok(o, 'rtsc');
}
/* blocks of the defender so far;  the block of Survival Instincts was not used yet */
const rtBl = () => (((D().res || {}).f || { log: [] }).log || []).filter(x => x.s === 1 && /^b[cn]$/.test(x.k)).length;
const rtSi = () => !FRM && dFx('rtsi') === rtBl() + 1;

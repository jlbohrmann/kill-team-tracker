/* teams/corsair-voidscarred: Corsair Voidscarred: datacards, ploys, equipment; Rifles, Aeldari Raiders, One Step Ahead, Erudite Hunter, Warding Shield, Pistol Barrage */
addTeam('corsair-voidscarred', {
  brief: 1,
  data: {
    arch: ['Infiltration', 'Recon'],
    about: 'Swift Aeldari raiders. Every operative has a free Dash, and specialists steal, shoot, heal and swap places.',
    size: 9,
    sel: '1 Felarch and 8 others: each one of the list once, any number of Warriors. Not a blaster and a wraithcannon together.',
    loMax: [[['Blaster', 'Wraithcannon'], 1, 'not a blaster and a wraithcannon together']],
    ops: [
      {
        k: 'cvfe', n: 'Voidscarred Felarch', apl: 2, mv: 7, sv: 4, w: 9, base: 28, lead: 1, must: 1, lo: [[['Shuriken rifle + Shuriken pistol', 'Neuro disruptor'], ['Power weapon']]], wp: [['Neuro disruptor', 'R', 4, 3, 4, 5, 'Range 8", Piercing 1, Stun'], ['Shuriken pistol', 'R', 4, 3, 3, 4, 'Range 8", Rending'], ['Shuriken rifle', 'R', 4, 3, 3, 4, 'Rending'], ['Power weapon', 'M', 4, 3, 4, 6, 'Lethal 5+']],
        ab: [
          ['Veteran Raider', 'Its free action from Aeldari Raiders can be any 1AP action instead of the Dash.'],
          ['One Step Ahead', 'Once per battle, after an action of an enemy operative, if it is ready: roll a D6. If the result is higher than the APL stat of that operative, it interrupts and performs a free Shoot or Fight action against that operative only. Then it has −1 APL until the end of its next activation.'],
        ],
      },
      {
        k: 'cvfd', n: 'Voidscarred Fate Dealer', apl: 2, mv: 7, sv: 4, w: 8, base: 28, wp: [['Ranger long rifle (mobile)', 'R', 4, 3, 3, 4, ''], ['Ranger long rifle (stationary)', 'R', 4, 2, 3, 3, 'Devastating 3, Heavy, Silent'], ['Shuriken pistol', 'R', 4, 3, 3, 4, 'Range 8", Rending'], ['Fists', 'M', 3, 3, 2, 3, '']],
        ab: [['Camo Cloak', 'Saturate is ignored when it is shot at. If it can retain cover saves, it can retain one more, or one of them as a critical success. Not together with the better cover saves from Vantage terrain.']],
      },
      { k: 'cvgu', n: 'Voidscarred Gunner', apl: 2, mv: 7, sv: 4, w: 8, base: 28, lo: [[['Blaster', 'Shredder']]], wp: [['Blaster', 'R', 4, 3, 4, 5, 'Piercing 2'], ['Shredder', 'R', 4, 3, 4, 5, 'Rending, Torrent 2"'], ['Shuriken pistol', 'R', 4, 3, 3, 4, 'Range 8", Rending'], ['Fists', 'M', 3, 3, 2, 3, '']] },
      { k: 'cvhg', n: 'Voidscarred Heavy Gunner', apl: 2, mv: 7, sv: 4, w: 8, base: 28, lo: [[['Shuriken cannon', 'Wraithcannon']]], wp: [['Shuriken cannon (focused)', 'R', 5, 3, 4, 5, 'Heavy (Dash only), Rending'], ['Shuriken cannon (sweeping)', 'R', 4, 3, 4, 5, 'Heavy (Dash only), Rending, Torrent 1"'], ['Shuriken pistol', 'R', 4, 3, 3, 4, 'Range 8", Rending'], ['Wraithcannon', 'R', 4, 3, 6, 3, 'Devastating 4, Heavy (Dash only), Piercing 2'], ['Fists', 'M', 3, 3, 2, 3, '']] },
      {
        k: 'cvku', n: 'Voidscarred Kurnathi', apl: 2, mv: 7, sv: 4, w: 8, base: 28, wp: [['Shuriken pistol', 'R', 4, 3, 3, 4, 'Range 8", Rending'], ['Dual power weapons', 'M', 4, 3, 4, 6, 'Ceaseless, Lethal 5+']],
        ab: [
          ['Blademaster', 'It can Dash in an activation in which it has performed the Charge action, but only with the distance that is left of that Charge, no more than 3".'],
          ['Bladed Stance', 'In a fight you can use one of its successes to block before the normal order.'],
        ],
      },
      {
        k: 'cvkh', n: 'Voidscarred Kurnite Hunter', apl: 2, mv: 7, sv: 4, w: 8, base: 28, wp: [['Faolchú', 'R', 4, 3, 1, 2, 'Rending, Saturate, Seek Light, Silent'], ['Shuriken pistol', 'R', 4, 3, 3, 4, 'Range 8", Rending'], ['Power weapon', 'M', 4, 3, 4, 6, 'Lethal 5+']],
        ab: [
          ['Faolchú’s Bond', 'The first time it retaliates in each Turning Point, if it is ready, you resolve the first attack dice.'],
          ['Erudite Hunter', 'STRATEGIC GAMBIT. Select an enemy operative within 9" of it. Once in this Turning Point, after an action in which that operative moved, this one can interrupt with a free Reposition that does not end further away from it, or a free Charge (its order can change) that ends within its control range.'],
        ],
      },
      {
        k: 'cvsr', n: 'Voidscarred Shade Runner', apl: 2, mv: 7, sv: 4, w: 8, base: 28, wp: [['Shuriken pistol', 'R', 4, 3, 3, 4, 'Range 8", Rending'], ['Throwing blades', 'R', 4, 3, 2, 4, 'Range 6", Silent'], ['Hekatarii blades', 'M', 4, 3, 3, 5, 'Ceaseless, Lethal 5+']],
        ab: [
          ['Blink Pack', 'In Charge, Fall Back and Reposition it can warp jump: it is set up again wholly within 7" horizontally, and not within enemy control range unless it charges.'],
          ['Slicing Attack', 'After a Reposition with a warp jump: draw a line of up to 7" between its old and its new place. One enemy operative on that line, which was visible to it before the action, suffers D3+2 damage.'],
        ],
      },
      {
        k: 'cvsw', n: 'Voidscarred Soul Weaver', apl: 2, mv: 7, sv: 4, w: 8, base: 28, wp: [['Shuriken pistol', 'R', 4, 3, 3, 4, 'Range 8", Rending'], ['Power weapon', 'M', 4, 3, 4, 6, 'Lethal 5+']],
        ab: [
          ['Soul Channel (1AP)', 'PSYCHIC. One other of your operatives visible to and within 6" of it has +1 APL until the end of its next activation. Not within enemy control range.'],
          ['Soul Heal (1AP)', 'PSYCHIC. One of your operatives visible to and within 6" of it regains up to 2D3 lost wounds. Not within enemy control range.'],
        ],
      },
      {
        k: 'cvsd', n: 'Voidscarred Starstorm Duellist', apl: 2, mv: 7, sv: 4, w: 8, base: 28, wp: [['Fusion pistol', 'R', 4, 3, 5, 3, 'Range 3", Devastating 3, Piercing 2'], ['Shuriken pistol', 'R', 4, 3, 3, 4, 'Range 8", Rending'], ['Fists', 'M', 3, 3, 2, 3, '']],
        ab: [
          ['Quick on the Trigger', 'It can shoot while an enemy operative is within its control range, but then only at an operative within its control range. Your other operatives there do not prevent it.'],
          ['Pistol Barrage (1AP)', 'Two free Shoot actions, one with the fusion pistol and one with the shuriken pistol. Not with a Conceal order, and not in the same activation as another Shoot action.'],
        ],
      },
      { k: 'cvwa', n: 'Voidscarred Warrior', apl: 2, mv: 7, sv: 4, w: 8, base: 28, multi: 1, lo: [[['Shuriken pistol'], ['Power weapon']], [['Shuriken rifle'], ['Fists']]], wp: [['Shuriken pistol', 'R', 4, 3, 3, 4, 'Range 8", Rending'], ['Shuriken rifle', 'R', 4, 3, 3, 4, 'Rending'], ['Power weapon', 'M', 4, 3, 4, 6, 'Lethal 5+'], ['Fists', 'M', 3, 3, 2, 3, '']], ab: [['Prowling Raiders', 'Capricious Flight and Light Fingers cost 0CP for a Warrior.']] },
      {
        k: 'cvws', n: 'Voidscarred Way Seeker', apl: 2, mv: 7, sv: 4, w: 8, base: 28, wp: [['Freezing grasp', 'R', 4, 3, 1, 2, 'PSYCHIC, Severe, Silent, Stun'], ['Lightning strike', 'R', 4, 3, 4, 3, 'PSYCHIC, 2" Devastating 2'], ['Shuriken pistol', 'R', 4, 3, 3, 4, 'Range 8", Rending'], ['Witch staff', 'M', 4, 3, 3, 5, 'PSYCHIC, Shock']],
        ab: [
          ['Warp Fold (1AP)', 'PSYCHIC. Two of your operatives visible to and within 5" of it swap their places. If one of them has performed Charge, Fall Back or Reposition in this Turning Point and the other one is ready, that one cannot perform any of these actions in its activation. Not within enemy control range.'],
          ['Warding Shield (1AP)', 'PSYCHIC. One of your operatives visible to and within 6" of it: the first normal success that would inflict damage on it is ignored, until the next activation of the Way Seeker, until the Way Seeker is incapacitated or performs this action again. Not within enemy control range.'],
        ],
      },
    ],
    fac: [
      ['Rifles', 'In an activation without Charge, Fall Back or Reposition the shuriken rifle and the ranger long rifle have Accurate 1. It can still perform these actions after shooting.'],
      ['Aeldari Raiders', 'Each of your operatives can perform a free Dash in its activation.'],
    ],
    ploys: [
      ['Plunderers', 'S', 'Not in the first Turning Point. Up to D3 of your operatives perform a free Dash. They cannot Dash in their activation in this Turning Point.'],
      ['Piratical Profiteers', 'S', 'Weapons of your operative have Balanced if it or the enemy operative in this attack contests an objective marker or one of your mission markers.'],
      ['Mobile Engagement', 'S', 'When an operative of yours that has moved in an action in this Turning Point is shot at, you can re-roll one defence dice.'],
      ['Outcasts', 'S', 'Weapons of your operative have Punishing while it is more than 5" from your other operatives.'],
      ['Opportunistic Fighters', 'F', 'Before it moves it suffers 2D3 damage for each of your operatives within its control range.', 'When an enemy operative performs the Fall Back action.'],
      ['Light Fingers', 'F', 'Enemy operatives within its control range do not prevent Pick Up Marker and mission actions in this activation.', 'In the activation of one of your operatives.'],
      ['Capricious Flight', 'F', 'Fall Back costs it 1 less AP in this activation.', 'In the activation of one of your operatives, before or after an action.'],
      ['Contemptuous Adventurer', 'F', 'Its weapons have Relentless in its first Shoot or Fight action of this activation.', 'When the first of your operatives is activated in a Turning Point, if it is more than 5" from your other operatives.'],
    ],
    eq: [
      ['Diuturnal Mantles', 'When one of your operatives is shot at with Blast or Torrent, you can re-roll one defence dice. Devastating with a distance only affects your operatives if they are the target.'],
      ['Mistfield', 'Once per Turning Point, when one of your operatives is shot at from more than 3" away: Piercing is 1 lower for this attack.'],
      ['Runes of Guidance', 'Once per Turning Point the distance of a PSYCHIC action of the Way Seeker or the Soul Weaver is 3" longer (not Warp Fold).', { tp: 1 }],
      ['Star Charts', 'STRATEGIC GAMBIT. Roll a D3: if the result is higher than the number of the Turning Point you gain 1CP, and you cannot use it again in this battle.'],
    ],
  },
  tokens: [
    { k: 'cvpl', n: 'Plunderers', t: 'It has performed a free Dash, so it cannot Dash in its activation in this Turning Point.', sym: 'dig', col: '#d9c08a', on: 'own', used: 1, tp: 1, c: 'S' },
    { k: 'cveh', n: 'Erudite Hunter', t: 'After an action in which it moved, the Kurnite Hunter can interrupt with a free Reposition or Charge, once in this Turning Point.', sym: 'aim', col: '#7fe0a0', on: 'foe', bad: 1, tp: 1, c: 'A' },
    { k: 'cvsh', n: 'Warding Shield', t: 'The first normal success that would inflict damage on it is ignored.', sym: 'shield', col: '#7fd6ff', on: 'own', c: 'A', get: (s, o) => (lstE(s, 'cvsh') === o.id ? 1 : 0) },
    { k: 'cvos', n: 'One Step Ahead', t: 'Used in this battle.', sym: 'eye', col: '#ffd34d', on: 'own', op: ['cvfe'], used: 1, c: 'A', ab: 1, get: s => (onceTP(s, 'cvos') ? 1 : 0) },
    { k: 'cvmt', n: 'Mistfield', t: 'Used in this Turning Point.', sym: 'cloud', col: '#c9d6e0', on: 'own', used: 1, c: 'E', get: (s, o) => (onceTP(s, 'cvmf') === g().tp ? teamTok(s, o) : 0) },
    eqTok('cvrg', 'Runes of Guidance', 'star', '#c79bff'),
  ],
  PLOYX: { Plunderers: { no1: 1 } },
  MOM: {
    'Opportunistic Fighters': { at: 'foe', if: () => (g().act && (g().act.acts[g().act.acts.length - 1] || [])[0] === 'fb' ? '' : 'Only when an enemy operative performs the Fall Back action') },
    'Light Fingers': { at: 'act', keep: 1, if: a => (a.ca || a.int ? NOCA : '') },
    'Capricious Flight': { at: 'act', keep: 1, if: a => (a.ca || a.int ? NOCA : '') },
    'Contemptuous Adventurer': { at: 'start', keep: 1, if: a => (a.ca || a.int ? NOCA : g().ops[a.s].some(x => x.id != a.id && x.st === 'X' && !x.inc) || (g().cvA || [])[a.s] === g().tp ? 'Only for the first operative of this Turning Point' : '') },
  },
  UACT: { cvsw: [['cvsc', 'Soul Channel'], ['cvhe', 'Soul Heal']], cvsd: [['cvpb', 'Pistol Barrage']], cvws: [['cvwf', 'Warp Fold'], ['cvsh', 'Warding Shield']] },
  UAX: {
    cvsc: commsUa(1, null, 'Soul Channel'),
    cvhe: { to: a => ownOps(a.s).filter(x => x.w < x.mw), do: (a, o, x) => (d3Add(a, { k: 'cvhe', d: 3, n: 2, id: x.id, lab: `Soul Heal: 2D3 for ${x.name}` }), x.name) },
    cvpb: barrage('cvsd', 'fusion', 'shuriken', 'fusion pistol and shuriken pistol').ua,
    cvwf: { do: a => (opsAsk(a.s, 'Warp Fold'), '') },
    cvsh: { to: a => ownOps(a.s), do: (a, o, x) => lstCast(a, o, 'cvsh', x, 'the first normal success with damage is ignored') },
  },
  APE: { cvos: ['One Step Ahead', 'A'] },
  HARM: {
    cvsl: { n: 'Slicing Attack', i: 'ta|corsair-voidscarred|cvsr|1', t: 'One enemy operative on the line of up to 7" between its old and its new place suffers D3+2 damage.', who: 'foe', d: 3, p: 2, no: 'Nobody' },
    cvof: { n: 'Opportunistic Fighters', t: 'It suffers 2D3 damage for each of your operatives within its control range.', who: 'foe', d: 3, dn: p => 2 * (p.num || 1) },
  },
  LASTACT: {
    'One Step Ahead': { team: 'corsair-voidscarred', ploy: 1, live: 1, only: ['sht', 'fgt'], no: [], t: () => 'one free Shoot or Fight action against that enemy operative only.' },
    'Erudite Hunter': { team: 'corsair-voidscarred', ploy: 1, live: 1, ord: 1, only: ['rep', 'chg'], no: [], t: () => 'one free Reposition that does not end further away from that enemy operative, or a free Charge that ends within its control range.' },
  },
  OPSQ: {
    Plunderers: { t: 'Which operatives perform a free Dash?', d3: 1, do: (s, o) => (posMove(o), tokOn(o, 'cvpl', 'free Dash action')) },
    'Warp Fold': { t: 'Which two operatives, visible to and within 5" of the Way Seeker, swap their places?', max: 2, do: (s, o, p) => { const q = p.did.length ? opAt(s, p.did[0][0]) : null; if (q) [[o, q], [q, o]].forEach(([x, y]) => x.cvM === g().tp && y.st === 'R' && (y.cvW = g().tp)); posMove(o); return 'swaps its place'; } },
  },
  rules: [
    { n: 'Rifles', m: 's', r: 'a', wp: '^(shuriken|ranger long) rifle', if: rifleOk, fx: { wr: { acc: 1 } } },
    { n: 'Piratical Profiteers', key: 'cvpp', m: 's', r: 'a', ploy: 1, ask: 'it or the enemy operative contests an objective marker or your mission marker', fx: { wr: { bal: 1 } } },
    { n: 'Piratical Profiteers', key: 'cvpp', m: 'f', r: 'ad', ploy: 1, ask: 'it or the enemy operative contests an objective marker or your mission marker', fx: { wr: { bal: 1 } } },
    { n: 'Mobile Engagement', m: 's', r: 'd', ploy: 1, if: c => mvdTp(c.o), fx: { rr: ['cvme', 'one'] } },
    { n: 'Outcasts', key: 'cvou', m: 's', r: 'a', ploy: 1, ask: 'it is more than 5" from your other operatives', fx: { wr: { pun: 1 } } },
    { n: 'Outcasts', key: 'cvou', m: 'f', r: 'ad', ploy: 1, ask: 'it is more than 5" from your other operatives', fx: { wr: { pun: 1 } } },
    { n: 'Contemptuous Adventurer', m: 'sf', r: 'a', if: c => !!c.a && ownAct(c.a) && fpOn(c.a, 'Contemptuous Adventurer') && c.a.acts.filter(x => /^(sht|fgt)$/.test(x[0])).length < 2, fx: { wr: { rel: 1 } } },
    { n: 'Diuturnal Mantles', m: 's', r: 'd', eq: 1, if: c => isBlast(c), fx: { rr: ['cvdm', 'one'] } },
    { n: 'Mistfield', k: 'cvmf', m: 's', r: 'd', eq: 1, per: 'tp', if: c => !!(c.xw.r.prc || c.xw.r.prcc), ask: 'use it: Piercing 1 lower (once per Turning Point, more than 3" away)', fx: { prcm: 1 } },
    { n: 'Camo Cloak', m: 's', r: 'd', op: ['cvfd'], fx: { nosat: 1, cov: 2 } },
    { n: 'Bladed Stance', m: 'f', r: 'ad', op: ['cvku'], fx: { bs: 1 } },
    { n: 'Faolchú’s Bond', k: 'cvfb', m: 'f', r: 'd', op: ['cvkh'], per: 'tp', if: c => c.o.st === 'R', fx: { first: 1 } },
  ],
  gambits: [
    { k: 'cveh', n: 'Erudite Hunter', op: ['cvkh'], t: 'An enemy operative within 9" of the Kurnite Hunter: after an action in which it moved, the Hunter can interrupt once.', pick: s => opPick(foeOps(s)), do: (s, v) => { const o = foeOps(s).find(x => x.id == v); tokGive(o, 'cveh'); return o.name; } },
    { k: 'cvst', n: 'Star Charts', die: 3, if: s => eqHas(s, 'Star Charts') && !onceTP(s, 'cvstar'), t: () => `More than ${g().tp} on a D3: 1CP, and it is used up.`, lab: 'Roll a D3', do: (s, v, r) => { if (r <= g().tp) return `D3 = ${r}: no effect`; onceDo(s, 'cvstar'); g().cp[s]++; return `D3 = ${r}: 1CP gained`; } },
  ],
  btns: [
    { k: 'cvsl', n: 'Slicing Attack', op: ['cvsr'], if: a => (a.acts[a.acts.length - 1] || [])[0] === 'rep' && !a.cvSl, lab: 'Slicing Attack: it made a warp jump, D3+2 damage to an enemy operative on the line', do: (a, o, v, s) => ((a.cvSl = 1), harmAsk('cvsl', s, o), '') },
    { k: 'cvrg', n: 'Runes of Guidance', op: ['cvsw', 'cvws'], if: (a, o, s) => ownAct(a) && onceLeft(s, 'Runes of Guidance'), lab: 'Runes of Guidance: 3" more for a PSYCHIC action', do: (a, o, v, s) => (onceSet(s, 'Runes of Guidance', 1), '3" more distance for this action') },
    { k: 'cvos', n: 'One Step Ahead', foe: 1, die: 6, if: (a, o, s) => a.acts.length > 0 && !a.atk && !a.int && !onceTP(s, 'cvos') && (opTpl(s, 'cvfe') || {}).st === 'R', t: (a, o) => `More than ${aplOf(a.s, o)} on a D6: the Felarch interrupts. Once per battle.`, lab: 'One Step Ahead: roll a D6', do: (a, o, v, s, r) => { onceDo(s, 'cvos'); if (r <= aplOf(a.s, o)) return `D6 = ${r}: no effect`; const x = opTpl(s, 'cvfe'); apeAdd(x, 'cvos'); tmFree(s, x, 'One Step Ahead', { foe: [a.s, a.id] }); return `D6 = ${r}: the Felarch interrupts`; } },
    { k: 'cveh', n: 'Erudite Hunter', foe: 1, if: (a, o, s) => hasTok(o, 'cveh') && justMoved(a) && !a.atk && !a.int && !!opTpl(s, 'cvkh'), lab: 'Erudite Hunter: free Reposition or Charge of the Kurnite Hunter', do: (a, o, v, s) => { tokGive(o, 'cveh', 0); tmFree(s, opTpl(s, 'cvkh'), 'Erudite Hunter', { foe: [a.s, a.id] }); return 'the Kurnite Hunter interrupts'; } },
  ],
  hints: [
    { n: 'Aeldari Raiders', if: (a, o) => ownAct(a) && o.tpl !== 'cvfe' && !didAct(a, 'dash') && !hasTok(o, 'cvpl'), t: 'the Dash is free.' },
    { n: 'Veteran Raider', op: ['cvfe'], if: a => ownAct(a) && !cvFr(a), t: 'the first 1AP action is free.' },
    { n: 'Blink Pack', op: ['cvsr'], t: 'instead of a move in Charge, Fall Back or Reposition it can be set up again wholly within 7" horizontally.' },
    { n: 'Quick on the Trigger', op: ['cvsd'], if: a => a.cr === 1, t: 'it can only shoot at an enemy operative within its control range.' },
  ],
  hooks: kits(
    barrage('cvsd', 'fusion', 'shuriken', 'fusion pistol and shuriken pistol').hooks,
    ignOne('Warding Shield', 'cvwd', (s, o) => isCv(s) && lstE(s, 'cvsh') === o.id, s => delete g().lst[s].cvsh),
    {
      less: (a, o, k, c) => {
        if (!isCv(a.s) || !ownAct(a) || !isTeamOp(o)) return null;
        if (o.tpl === 'cvfe') return c === 1 && !cvFr(a) ? [0] : null;
        if (k === 'dash') return [0];
        return k === 'fb' && fpOn(a, 'Capricious Flight') ? [Math.max(0, c - 1)] : null;
      },
      actWhy: (a, o, k) => (k === 'dash' && ownAct(a) && hasTok(o, 'cvpl') ? 'Plunderers: it has already performed a free Dash' : /^(rep|fb|chg)$/.test(k) && ownAct(a) && o.cvW === g().tp ? 'Warp Fold: not in this Turning Point' : ''),
      did: (a, o, k) => {
        if (k === 'chg' && o.tpl === 'cvku' && isCv(a.s)) a.chgD = 1;
        if (/^(rep|fb|chg)$/.test(k) && isCv(a.s)) o.cvM = g().tp;
      },
      start: (a, o) => {
        if (isCv(a.s) && ownAct(a) && !g().ops[a.s].some(x => x.id != o.id && x.st === 'X' && !x.inc)) (g().cvA = g().cvA || [0, 0])[a.s] = 0;
      },
      acted: () => {
        const a = g().act;
        if (a && !a.ca && isCv(a.s)) (g().cvA = g().cvA || [0, 0])[a.s] = g().tp;
      },
      shtCr: (a, o) => o.tpl === 'cvsd',
      freeP: (s, x) => isCv(s) && /^(Capricious Flight|Light Fingers)$/.test(x.n) && !!g().act && g().act.s === s && (actOp() || {}).tpl === 'cvwa',
      ploy: (s, n, back) => {
        const a = g().act;
        if (!isCv(s)) return;
        if (n === 'Plunderers' && !back) opsAsk(s, n);
        if (n === 'Light Fingers' && a) a.misCr = back ? 0 : 2;
        if (n === 'Opportunistic Fighters' && a && !back) tmAskQ(s, 'cvof', n, { f: [a.s, a.id] });
      },
      d3: d3Hook({ cvhe: (a, x, r) => `Soul Heal: ${x.name} regains ${heal(x, r)} wounds` }),
      ...pendH({
        cvof: {
          h: (p, b) => `<h3 style="color:${col(p.s)}">Opportunistic Fighters${nib(p.n, p.s)}</h3><h4 class="ask">How many of your operatives were within its control range?</h4><div class="acts">${[1, 2, 3, 4].map(i => b(i, `${i}: ${2 * i}D3 damage`)).join('')}</div>`,
          do: (p, v) => harmAsk('cvof', p.s, null, { c: p.f, fix: 1, num: +v }),
        },
      }),
    },
  ),
});
/* ================= CODE ================= */
/* G.cvA[s] = Turning Point in which an activation of this kill team is over (Contemptuous Adventurer);   a.cvSl = Slicing Attack was used;   o.cvM = Turning Point of its last Charge, Fall Back or Reposition, o.cvW = Turning Point in which it cannot perform them after Warp Fold */
const isCv = s => isT(s, 'corsair-voidscarred') && !gbNpo(s);
/* the Felarch has performed its free action in this activation */
const cvFr = a => a.acts.some(x => x[1] === 0);

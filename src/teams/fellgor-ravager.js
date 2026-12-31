/* teams/fellgor-ravager: Fellgor Ravagers: datacards, ploys, equipment; Frenzy, Pelting Firepower, Headtaker, Savage, Uncompromising Attack */
addTeam('fellgor-ravager', {
  ctl: [
    { n: 'Icon Bearer', op: ['fgdk'], me: 1 },
    { n: 'Frenzy', is: (s, o) => fgFr(o) && o.tpl !== 'fgdk', as: 1 },
  ],
  brief: 1,
  data: {
    arch: ['Seek & Destroy', 'Recon'],
    about: 'Beastmen who fight on when they should be dead: instead of being incapacitated they go into a frenzy for their last activation.',
    size: 10,
    sel: '1 Ironhorn and 9 others: each one of the list once, any number of Warriors.',
    ops: [
      {
        k: 'fgih', n: 'Fellgor Ironhorn', apl: 2, mv: 6, sv: 5, w: 11, base: 32, lead: 1, must: 1, wp: [['Corrupted pistol', 'R', 4, 4, 3, 5, 'Range 8", Rending'], ['Plasma pistol (standard)', 'R', 4, 4, 3, 5, 'Range 8", Piercing 1'], ['Plasma pistol (supercharge)', 'R', 4, 4, 4, 5, 'Range 8", Hot, Lethal 5+, Piercing 1'], ['Bludgeon', 'M', 4, 3, 4, 4, 'Brutal'], ['Corrupted chainsword', 'M', 4, 3, 4, 5, 'Rending']],
        lo: [[['Corrupted pistol'], ['Corrupted chainsword']], [['Plasma pistol'], ['Bludgeon']]],
        ab: [['Call the Attack', 'STRATEGIC GAMBIT without a Frenzy token. One of your operatives visible to and within 6" of it, and each other one visible to and within 2" of that one, performs a free Dash.']],
      },
      {
        k: 'fgdk', n: 'Fellgor Deathknell', apl: 2, mv: 6, sv: 4, w: 10, base: 32, wp: [['Autopistol', 'R', 4, 4, 2, 3, 'Range 8"'], ['Bludgeon', 'M', 4, 3, 4, 4, 'Brutal']],
        ab: [
          ['Icon Bearer', 'For control of a marker its APL stat counts as 1 higher, and a Frenzy token does not change its APL stat there.'],
          ['War Gong', 'When an attack dice would inflict Critical Dmg on one of your operatives within 3" of it, you can choose Normal Dmg instead. Not with a Frenzy token.'],
          ['Gong Knell (1AP)', 'Until its next activation, or until it is incapacitated, its Save stat is 1 better when it is shot at.'],
        ],
      },
      {
        k: 'fgfx', n: 'Fellgor Fluxbray', apl: 2, mv: 6, sv: 5, w: 10, base: 32, wp: [['Triple cleavers', 'M', 4, 3, 4, 5, 'Ceaseless']],
        ab: [
          ['Blade Whirl', 'In a fight without a Frenzy token you can use one of its successes to block before the normal order.'],
          ['Cleaver Flurry (2AP)', 'A free Reposition with 2" more, also through enemy control range (not starting or ending there). Each enemy operative whose control range it moved through suffers D3+1 damage. Not with a Conceal order.'],
        ],
      },
      {
        k: 'fggn', n: 'Fellgor Gnarlscar', apl: 2, mv: 6, sv: 5, w: 10, base: 32, wp: [['Autopistol', 'R', 4, 4, 2, 3, 'Range 8"'], ['Bionic fist', 'M', 4, 3, 4, 5, 'Brutal']],
        ab: [
          ['Sagacious', 'At the end of its activation you can change its order.'],
          ['Uncompromising Attack (1AP)', 'A free Fight and a free Shoot action (only autopistol), in any order. It can shoot while within enemy control range, but then only at an enemy operative within its own control range.'],
        ],
      },
      { k: 'fggo', n: 'Fellgor Gorehorn', apl: 2, mv: 6, sv: 5, w: 10, base: 32, wp: [['Autopistol', 'R', 4, 4, 2, 3, 'Range 8"'], ['Skullcleaver', 'M', 4, 3, 4, 5, 'Lethal 5+, Headtaker']], ab: [['Champion', 'It can perform two Fight actions in its activation.']] },
      {
        k: 'fghe', n: 'Fellgor Herd-Goad', apl: 2, mv: 6, sv: 5, w: 10, base: 32, wp: [['Autopistol', 'R', 4, 4, 2, 3, 'Range 8"'], ['Crackthorn whip (ranged)', 'R', 4, 2, 2, 3, 'Range 3", Lethal 4+, Stun'], ['Crackthorn whip (melee)', 'M', 4, 3, 2, 3, 'Lethal 4+, Shock']],
        ab: [
          ['Whip Control', 'While no other enemy operative has it within its control range, an enemy operative visible to and within 3" of it has 1 less Atk with melee weapons (minimum 1), and its Fall Back costs 1 additional AP.'],
          ['Incite Fury (1AP)', 'Another of your operatives (no Shaman or Ironhorn) visible to and within 3" of it has +1 APL until the end of its next activation. Not within enemy control range.'],
        ],
      },
      {
        k: 'fgma', n: 'Fellgor Mangler', apl: 2, mv: 6, sv: 5, w: 10, base: 32, wp: [['Vicious claws', 'M', 4, 4, 4, 6, 'Ceaseless, Tactual Hunter']],
        ab: [
          ['Berserker', 'It cannot perform the Shoot action (Guard is possible, but not a shot from it). Pick Up Marker and mission actions cost it 1 additional AP (not Breach and Operate Hatch).'],
          ['Savage', 'After its first Fight action in an activation it can immediately perform a free one, also against another enemy operative. No Ruthless Rampage between the two.'],
        ],
      },
      {
        k: 'fgsh', n: 'Fellgor Shaman', apl: 2, mv: 6, sv: 5, w: 10, base: 32, wp: [['Autopistol', 'R', 4, 4, 2, 3, 'Range 8"'], ['Tech-curse', 'R', 4, 3, 1, 3, 'PSYCHIC, Rending, Saturate, Seek Light'], ['Braystave', 'M', 4, 3, 3, 5, 'Shock']],
        ab: [
          ['Apoplectic Rejuvenation (1AP)', 'One of your operatives without a Frenzy token visible to and within 6" of it regains up to 2D3 lost wounds, or up to 6 if it has incapacitated an enemy operative in a fight during the battle. Not within enemy control range.'],
          ['Mantle of Darkness (1AP)', 'PSYCHIC. Until its next activation, or until it is incapacitated: your operatives visible to and within 3" of it that are in cover with a Conceal order cannot be a target from more than 2" away. Not within enemy control range.'],
        ],
      },
      {
        k: 'fgtx', n: 'Fellgor Toxhorn', apl: 2, mv: 6, sv: 5, w: 10, base: 32, gren: ['stun'], wp: [['Autopistol', 'R', 4, 4, 2, 3, 'Range 8"'], ['Cleaver', 'M', 4, 3, 4, 5, '']],
        ab: [
          ['Toxic Blessings', 'Changes to its APL stat are ignored and Shock has no effect on it. When an attack dice inflicts Normal Dmg of 3 or more on it, a D6 of 5+ lowers it by 1.'],
          ['Pox Bomb', 'It can perform the Stun Grenade action without the equipment and without counting it. An enemy operative that rolls 3+ in the stun test also suffers damage equal to half the result, rounded up.'],
        ],
      },
      { k: 'fgva', n: 'Fellgor Vandal', apl: 2, mv: 6, sv: 5, w: 10, base: 32, wp: [['Mancrusher', 'M', 4, 4, 5, 5, 'Brutal, Vicious Blows']], ab: [['Sweeping Blow (1AP)', 'Each other operative visible to and within 2" of it, friendly ones too, suffers D3+1 damage. Not with a Conceal order. Also possible with a Frenzy token.']] },
      {
        k: 'fgwa', n: 'Fellgor Warrior', apl: 2, mv: 6, sv: 5, w: 10, base: 32, multi: 1, wp: [['Autopistol', 'R', 4, 4, 2, 3, 'Range 8"'], ['Bludgeon', 'M', 4, 3, 4, 4, 'Brutal'], ['Cleaver', 'M', 4, 3, 4, 5, '']],
        lo: [[['Autopistol'], ['Bludgeon', 'Cleaver']]],
        ab: [['Warrior Frenzy', 'With a Frenzy token it is not injured.']],
      },
    ],
    fac: [
      ['Frenzy', 'The first time one of your operatives would be incapacitated, it gains a Frenzy token instead: the other attack dice are discarded and its order becomes Engage. For your opponent it already counts as incapacitated (Kill Op, rules). With the token it is injured, cannot perform Pick Up Marker, unique or mission actions (except Sweeping Blow, Breach and Operate Hatch), and its APL counts as 1 for control of markers. It is only incapacitated at the end of its activation or counteraction, at the end of the battle, by a critical strike or the second normal strike in fights, or in a shot by any Critical Dmg or by Normal Dmg of two attack dice.'],
    ],
    ploys: [
      ['Violent Temperament', 'S', 'When your operatives fight or retaliate, you can re-roll all of your attack dice (not only some).'],
      ['Ambush', 'S', 'An operative without a Frenzy token whose order changes from Conceal to Engage at its activation can retain one normal success as a critical one in each of its fights in this activation.'],
      ['Pelting Firepower', 'S', 'When another of your operatives has already shot the target in this Turning Point, ranged weapons have Ceaseless, and Relentless when more than one other has.'],
      ['Reckless Determination', 'S', 'When an expended operative of yours is shot at without any cover saves, one defence dice is a normal success without rolling.'],
      ['Ruthless Rampage', 'F', 'It performs a free Charge at once, no further than 3", even if it has already charged in this activation.', 'After a Fight action of one of your operatives, if no enemy operative is within its control range.'],
      ['Wild Rage', 'F', 'Its Move stat is 1" higher until the end of its activation.', 'When one of your operatives is activated.'],
      ['Animalistic Fury', 'F', 'This strike inflicts 1 additional damage.', 'When one of your operatives strikes with a critical success in a fight.'],
      ['Bloodsense', 'F', 'Another ready operative of yours visible to and within 3" of the incapacitated one can be activated next, before your opponent.', 'When the active operative incapacitates an enemy operative within its control range.'],
    ],
    eq: [
      ['Brass Adornments', 'Once per battle each, Animalistic Fury and Wild Rage cost you 0CP.'],
      ['Gore Marks', 'Once per Turning Point, in a fight: your operative suffers 1 damage and you re-roll one attack dice. If the new result is a fail, it suffers 1 more damage.', { tp: 1 }],
      ['Chaos Sigil', 'Once per Turning Point, when one of your operatives is shot at, before the defence dice: the Piercing of the weapon is 1 lower for this attack.', { tp: 1 }],
      ['War Paint', 'Changes to the Move stat of your operatives from being injured are ignored.'],
    ],
  },
  tokens: [
    { k: 'fgfr', n: 'Frenzy', t: 'It would have been incapacitated. It is removed at the end of its activation or counteraction, or by a critical strike, two normal strikes, a critical shot or two normal hits of a shot.', sym: 'fang', col: '#ff6b5e', on: 'own', c: 'R' },
    { k: 'fggk', n: 'Gong Knell', t: 'Its Save stat is 1 better until its next activation.', sym: 'shield', col: '#8fd0ff', on: 'own', op: ['fgdk'], c: 'A', get: (s, o) => lstE(s, 'fggk') === o.id },
    { k: 'fgmd', n: 'Mantle of Darkness', t: 'Your operatives in cover with a Conceal order within 3" cannot be a target from more than 2" away.', sym: 'Dk', col: '#c79bff', on: 'own', op: ['fgsh'], c: 'A', get: (s, o) => lstE(s, 'fgmd') === o.id },
    { k: 'fgpf', n: 'Shot in this Turning Point', t: 'Number of Fellgor operatives that have shot it in this Turning Point (Pelting Firepower).', sym: 'aim', col: '#ffb35a', on: 'foe', c: 'S', num: 1, get: (s, o) => (ployOn(1 - s, 'Pelting Firepower') ? fgShots(o).length : 0) },
    { k: 'fght', n: 'Headtaker', t: 'Added to the Critical Dmg of its skullcleaver for the battle.', sym: 'skull', col: '#ff9a4d', on: 'own', op: ['fggo'], num: 1, c: 'W', get: (s, o) => o.fgC || 0 },
    { k: 'fgba', n: 'Brass Adornments', t: 'Free uses of Animalistic Fury and Wild Rage that are left.', sym: 'Br', col: '#ffd34d', on: 'own', c: 'E', lv: ['0', '1', '2'], get: (s, o) => (teamTok(s, o) && eqHas(s, 'Brass Adornments') ? ['Animalistic Fury', 'Wild Rage'].filter(n => !onceTP(s, 'fg' + n)).length : 0) },
    eqTok('fggm', 'Gore Marks', 'drop', '#ff6b5e'),
    eqTok('fgcs', 'Chaos Sigil', 'star', '#c79bff'),
  ],
  MOM: {
    'Ruthless Rampage': { at: 'act', keep: 1, if: (a, o) => (a.ca || a.int ? NOCA : (a.acts[a.acts.length - 1] || [])[0] !== 'fgt' ? 'Only after a Fight action' : a.cr === 1 ? CRWHY : fgSav(a, o) && a.fgsv ? 'Not between the two Fight actions of Savage' : '') },
    'Wild Rage': { at: 'start', keep: 1, if: a => (a.ca || a.int ? NOCA : '') },
    'Animalistic Fury': { at: 'strike', m: 'f', out: 1, if: () => (fgCrit() ? '' : 'Only for a critical strike') },
    Bloodsense: { at: 'kill', op: (x, s) => !!g().act && ownAct(g().act) && g().act.id == x.id && !g().act.dir && D().mode === 'fight' && ownOps(s).some(y => y.id != x.id && y.st === 'R') },
  },
  XR: { Headtaker: 'When it incapacitates an operative with this weapon: D3 lost wounds regained (not with a Frenzy token), and the same number is added to the Critical Dmg of this weapon for the battle (maximum 8).', 'Tactual Hunter': 'When it fights an expended operative: after its first critical strike it can strike with another success at once.', 'Vicious Blows': 'Ceaseless when it is fighting, not when it retaliates.' },
  UACT: { fgdk: [['fggk', 'Gong Knell']], fgfx: [['fgcf', 'Cleaver Flurry']], fggn: [['fgua', 'Uncompromising Attack']], fghe: [['fgif', 'Incite Fury']], fgsh: [['fgar', 'Apoplectic Rejuvenation'], ['fgmd', 'Mantle of Darkness']], fgva: [['fgsb', 'Sweeping Blow']] },
  UAX: {
    fggk: { do: (a, o) => lstCast(a, o, 'fggk', o, 'Save 1 better until its next activation') , near: 1 },
    fgcf: { why: (a, o) => (o.order === 'C' ? 'not with a Conceal order' : movedIn(a) && !didAct(a, 'dash') ? 'it has already moved with another action' : ''), do: (a, o) => (posMove(o), harmAsk('fgcf', a.s, o), 'free Reposition with 2" more') },
    fgua: { near: 1, why: a => (didAct(a, 'fgt') && didAct(a, 'sht') ? 'it has already performed Fight and Shoot' : ''), do: () => 'one free Fight and one free Shoot action' },
    fgif: { to: (a, o) => ownOps(a.s).filter(x => x !== o && !['fgsh', 'fgih'].includes(x.tpl)), do: (a, o, x) => (aplUp(x, 'Incite Fury'), `${x.name}: +1 APL`) },
    fgar: { to: a => ownOps(a.s).filter(x => !fgFr(x) && x.w < x.mw), do: (a, o, x) => (x.fgK ? `${x.name} regains ${heal(x, 6)} wounds` : (d3Add(a, { k: 'fgar', d: 3, n: 2, id: x.id, lab: `Apoplectic Rejuvenation: 2D3 for ${x.name}` }), x.name)) },
    fgmd: { do: (a, o) => lstCast(a, o, 'fgmd', o, 'Mantle of Darkness until its next activation') },
    fgsb: { near: 1, why: (a, o) => (o.order === 'C' ? 'not with a Conceal order' : ''), do: (a, o) => (harmAsk('fgsb', a.s, o), 'D3+1 damage for each other operative within 2"') },
  },
  HARM: {
    fgcf: { n: 'Cleaver Flurry', i: 'ta|fellgor-ravager|fgfx|1', t: 'Each enemy operative whose control range it moved through suffers D3+1 damage.', who: 'foe', many: 1, d: 3, p: 1 },
    fgsb: { n: 'Sweeping Blow', i: 'ta|fellgor-ravager|fgva|0', t: 'Each other operative visible to and within 2" of it suffers D3+1 damage.', who: 'other', many: 1, d: 3, p: 1 },
  },
  OPSQ: {
    'Call the Attack': { t: 'One operative visible to and within 6" of the Ironhorn, and each other one visible to and within 2" of that one: a free Dash each.', all: 1, do: (s, o) => (posMove(o), 'free Dash action') },
    Bloodsense: { t: 'Which ready operative is activated next?', max: 1, if: (s, o) => o.st === 'R', do: (s, o) => (Object.assign(g().act, { dir: o.id, dirN: 'Bloodsense' }), 'activated next') },
  },
  FREEFX: {
    'Mantle of Darkness': 0, // whether it is a valid target, not the dice
    'Animalistic Fury': [['f', 'ad', { dmg: [0, 1] }]],
    'War Gong': [['s', 'd', { hdy: 1 }], ['f', 'ad', { hdy: 1 }]],
  },
  rules: [
    { n: 'Violent Temperament', m: 'f', r: 'ad', ploy: 1, fx: { rr: ['fgvt', 'every'] } },
    { n: 'Ambush', m: 'f', r: 'a', ploy: 1, act: 1, if: c => !!c.a && !!c.o && c.a.fgo === 'C' && c.o.order === 'E' && !fgFr(c.o), fx: { n2c: 1 } },
    { n: 'Pelting Firepower', m: 's', r: 'a', ploy: 1, if: c => fgShots(c.x, c.o).length > 0, fx: c => ({ wr: fgShots(c.x, c.o).length > 1 ? { rel: 1 } : { cea: 1 } }) },
    { n: 'Reckless Determination', m: 's', r: 'd', ploy: 1, if: c => !!c.o && c.o.st === 'X', fx: { nc1: 1 } },
    { n: 'Gore Marks', m: 'f', r: 'ad', eq: 1, if: c => onceLeft(c.s, 'Gore Marks'), fx: { rr: ['fggm', 'one'] } },
    { n: 'Chaos Sigil', key: 'fgcs', m: 's', r: 'd', eq: 1, if: c => xHas(c, 'prc', 'prcc') && onceLeft(c.s, 'Chaos Sigil'), ask: 'use it now', fx: { prcm: 1 } },
    { n: 'War Gong', m: 'sf', r: 'ad', if: c => (!c.shoot || !!c.side) && ownOps(c.s).some(o => o.tpl === 'fgdk' && !fgFr(o)) && !fgFr(c.o), self: ['fgdk'], ask: 'the Deathknell is within 3"', fx: { hdy: 1 } },
    { n: 'Mantle of Darkness', key: 'fgmd', m: 's', r: 'd', if: c => !!lstE(c.s, 'fgmd') && !!c.o && c.o.order === 'C', self: ['fgsh'], ask: 'it is visible to and within 3" of the Shaman', t: 'It is no valid target in cover, except within 2".', fx: { fgmd: 1 } },
    { n: 'Gong Knell', m: 's', r: 'd', op: ['fgdk'], if: c => lstOn('fggk', c.o), fx: { sv: 1 } },
    { n: 'Blade Whirl', m: 'f', r: 'ad', op: ['fgfx'], if: c => !fgFr(c.o), fx: { bs: 1 } },
    { n: 'Headtaker', m: 'f', r: 'ad', op: ['fggo'], wp: 'skullcleaver', if: c => c.o.fgC > 0, fx: c => ({ dmg: [0, c.o.fgC || 1] }) },
    { n: 'Whip Control', m: 'f', r: 'ad', if: c => !!opTpl(c.s, 'fghe') && !(c.o && c.o.tpl === 'fghe' && +(c.side ? c.d.cond.assA : c.d.cond.assD)), self: ['fghe'], ask: 'the enemy operative is within 3" of the Herd-Goad, and nobody else is in its control range', fx: { fatk: -1 } },
    { n: 'Tactual Hunter', m: 'f', r: 'a', op: ['fgma'], if: c => c.x.st === 'X', fx: { dbl: 'c' } },
    { n: 'Toxic Blessings', m: 'sf', r: 'ad', op: ['fgtx'], if: c => !c.shoot || !!c.side, fx: { drn: ['Toxic Blessings', 3, 5, 'n'], nosho: 1 } },
    { n: 'Vicious Blows', m: 'f', r: 'a', op: ['fgva'], wp: 'mancrusher', fx: { wr: { cea: 1 } } },
  ],
  gambits: [{ k: 'fgca', n: 'Call the Attack', if: s => ownOps(s).some(o => o.tpl === 'fgih' && !fgFr(o)), t: 'One operative within 6" of the Ironhorn, and each other one within 2" of that one, performs a free Dash.', lab: 'Select the operatives', do: s => (opsAsk(s, 'Call the Attack'), '') }],
  btns: [
    { k: 'fgsa', n: 'Sagacious', op: ['fggn'], per: 'act', if: (a, o) => ownAct(a) && a.acts.length > 0 && !fgFr(o), lab: (a, o) => `Sagacious: end its activation with ${o.order === 'E' ? 'a Conceal' : 'an Engage'} order`, do: (a, o) => { o.order = o.order === 'E' ? 'C' : 'E'; a.fgS = 1; return `order changed to ${ORDN[o.order]}`; } },
    { k: 'fgwc', n: 'Whip Control', foe: 1, tog: 1, if: (a, o, s) => !a.int && a.cr === 1 && !!opTpl(s, 'fghe'), lab: 'The Herd-Goad is within 3" and only this operative is in its control range: Fall Back costs 1 more AP' },
  ],
  hints: [
    { n: 'Frenzy', if: (a, o) => fgFr(o), t: 'it is incapacitated at the end of this activation. For control of markers its APL counts as 1.' },
    { n: 'Uncompromising Attack', op: ['fggn'], if: a => fgFree(a).length > 0, t: a => `still free: ${fgFree(a).map(k => (k === 'fgt' ? 'Fight' : 'Shoot with the autopistol (within enemy control range only at an operative there)')).join(' and ')}.` },
    { n: 'Savage', op: ['fgma'], if: (a, o) => fgSav(a, o), t: 'the next Fight action is free, if it comes at once.' },
    { n: 'Mantle of Darkness', foe: 1, if: (a, o, s) => !!lstE(s, 'fgmd'), t: 'operatives with a Conceal order in cover within 3" of the Shaman cannot be a target from more than 2" away.' },
  ],
  hooks: {
    hide: smallHide(s => isFg(s), () => !!rVal(1, 'fgmd'), 'Mantle of Darkness'),
    start: (a, o) => {
      if (!isFg(a.s) || a.ca || a.int) return;
      a.fgo = o.order;
      const L = (g().lst || [])[a.s];
      if (L && o.tpl === 'fgdk') delete L.fggk;
      if (L && o.tpl === 'fgsh') delete L.fgmd;
    },
    /* no wounds left: Frenzy, or with the token only what the rule names */
    dead: (o, w, x) => {
      if (!isFgO(o)) return null;
      if (!fgFr(o)) {
        Object.assign(o, { order: 'E', kc: 1 });
        log(`${o.name}: ${tokOn(o, 'fgfr', 'Frenzy, it stays in play')}`);
        return [1];
      }
      if (!x) return [1];
      if (x.tok) return [fgGone(x, D().ds === fgSide(o) && D().dop == o.id ? 1 : 0, o) ? 0 : 1];
      return [x.best.remC > 0 || x.best.remN > 1 ? 0 : 1];
    },
    fdead: (F, i) => {
      const o = !FRM && dOp(i);
      return isFgO(o) && fgFr(o) ? (fgGone(F, i, o) ? 'y' : 'n') : null;
    },
    ended: (a, o) => {
      if (isFg(a.s) && fgFr(o) && !o.inc) fgOut(o);
    },
    end: () => [0, 1].filter(isFg).forEach(s => ownOps(s).filter(fgFr).forEach(fgOut)),
    ordFix: (a, o) => isFg(a.s) && fgFr(o),
    uninj: o => o.tpl === 'fgwa' && fgFr(o),
    noMove: (s, o) => isFg(s) && isTeamOp(o) && eqHas(s, 'War Paint'),
    noApl: (a, o) => o.tpl === 'fgtx',
    mvUp: (s, o) => (isFg(s) && g().act && g().act.s === s && g().act.id == o.id && fpOn(g().act, 'Wild Rage') ? 1 : 0),
    shtCr: (a, o) => o.tpl === 'fggn' && fgFree(a).includes('sht'),
    wpWhy: (a, o, x) => (o.tpl === 'fggn' && didAct(a, 'ua:fgua') && fgFree(a).includes('sht') && !/autopistol/i.test(x[0]) && x[1] === 'R' ? 'Uncompromising Attack: only with the autopistol' : ''),
    actWhy: (a, o, k) =>
      !isFg(a.s) || !isTeamOp(o)
        ? ''
        : fgFr(o) && (MISO.test(k) || (/^ua:/.test(k) && k !== 'ua:fgsb'))
          ? 'Frenzy: it cannot perform this action'
          : a.fgS
            ? 'Sagacious: its activation ends'
            : o.tpl === 'fgma' && k === 'sht'
              ? 'Berserker: it cannot shoot'
              : /^(rep|chg|fb)$/.test(k) && didAct(a, 'ua:fgcf')
                ? 'Cleaver Flurry counts as a Reposition'
                : '',
    less: (a, o, k, c) => {
      if (k === 'fb' && a.fgwc) return [c + 1];
      if (!isFg(a.s)) return null;
      if (o.tpl === 'fgma' && MISO.test(k)) return [c + 1];
      if ((k === 'fgt' && fgSav(a, o)) || (o.tpl === 'fggn' && fgFree(a).includes(k)) || (k === 'chg' && fgRr(a))) return [0];
      return null;
    },
    twice: (a, o, k) => isFg(a.s) && ((k === 'fgt' && (fgSav(a, o) || (o.tpl === 'fggo' && ownAct(a) && a.acts.filter(x => x[0] === 'fgt').length < 2))) || (k === 'chg' && fgRr(a))),
    freeP: (s, x) => isFg(s) && /^(Animalistic Fury|Wild Rage)$/.test(x.n) && eqHas(s, 'Brass Adornments') && (!onceTP(s, 'fg' + x.n) || (g().fgB || [])[s] === x.n),
    ploy: (s, n, back) => {
      if (!isFg(s)) return;
      const G = g();
      if (/^(Animalistic Fury|Wild Rage)$/.test(n) && eqHas(s, 'Brass Adornments') && !back && !onceTP(s, 'fg' + n)) onceDo(s, 'fg' + n);
      if (n === 'Animalistic Fury') {
        const F = D().res && D().res.f;
        if (F) back ? delete F.bn : (F.bn = { n, d: 1 });
      }
    },
    rrGot: (k, grp, s, l) => {
      if (k !== 'fggm' || !isFg(s)) return;
      const i = grp === 'b' ? 1 : 0,
        o = dOp(i);
      onceSet(s, 'Gore Marks', 1);
      hurt(o, l.some(y => cls(y.v, effHit(i).h, rl(i ? D().dw : D().aw, 'leth')) === 'f') ? 2 : 1, 'Gore Marks');
      D()[i ? 'dW' : 'aW'] = o.w;
    },
    shot: (att, o, as, ds) => {
      if (isFg(as) && att && isTeamOp(att) && as !== ds && !fgShots(o).includes(att.id)) o.fgT = [g().tp].concat(fgShots(o), att.id);
      if (isFg(ds) && dOpt(1).fgcs && onceLeft(ds, 'Chaos Sigil')) onceSet(ds, 'Chaos Sigil', 1);
    },
    fought: (F, A0, D0) => {
      const d = D(),
        a = g().act;
      [[A0, D0, 0, d.as], [D0, A0, 1, d.ds]].forEach(([o, x, i, s]) => {
        if (!o || !x || !isFg(s) || !isTeamOp(o)) return;
        if (fgFr(o)) o.fgn = (o.fgn || 0) + F.log.filter(l => l.s === 1 - i && l.k === 'n').length;
        if (!x.inc && !(x.kc && !x.kq)) return;
        o.fgK = 1;
        if (o.tpl === 'fggo' && /skullcleaver/i.test((i ? d.dw : d.aw).n) && a) d3Add(a, { k: 'fght', d: 3, id: o.id, lab: 'Headtaker: D3 wounds regained and as much Critical Dmg' });
      });
      if (a && isFg(a.s) && D0 && a.id == (A0 || {}).id) a.fgsv = 1;
    },
    d3: d3Hook({
      fgar: (a, x, r) => `Apoplectic Rejuvenation: ${x.name} regains ${heal(x, r)} wounds`,
      fght: (a, x, r) => {
        x.fgC = Math.min(3, (x.fgC || 0) + r);
        return `Headtaker: ${fgFr(x) || x.inc ? '' : `${heal(x, r)} wounds regained, `}Critical Dmg of the skullcleaver +${x.fgC}`;
      },
    }),
    tested: (a, k, o, r) => {
      const b = a && opAt(a.s, a.id);
      if (k === 'stun' && b && b.tpl === 'fgtx' && foeOps(a.s).includes(o) && r > 2) hurt(o, Math.ceil(r / 2), 'Pox Bomb');
    },
  },
});
/* ================= CODE ================= */
/* token fgfr = Frenzy;   o.fgn = normal strikes it has suffered with it;   o.fgT = [Turning Point, operatives that shot it];   o.fgC = Headtaker;   o.fgK = it has incapacitated an enemy operative in a fight;
   a.fgo = order before its activation;   a.fgS = Sagacious was used, no more actions;   a.fgwc = Whip Control on the active enemy operative */
const isFg = s => isT(s, 'fellgor-ravager') && !gbNpo(s);
const fgSide = o => (g() ? g().ops.findIndex(l => l.includes(o)) : -1);
const isFgO = o => !!o && isTeamOp(o) && isFg(fgSide(o));
const fgFr = o => hasTok(o, 'fgfr');
const fgShots = (o, but) => (o && o.fgT && o.fgT[0] === g().tp ? o.fgT.slice(1).filter(i => !but || i !== but.id) : []);
/* a fight against an operative with a Frenzy token (side i): a critical strike, or the second normal one */
const fgGone = (F, i, o) => F.log.some(l => l.s === 1 - i && l.k === 'c') || (o.fgn || 0) + F.log.filter(l => l.s === 1 - i && l.k === 'n').length > 1;
function fgOut(o) {
  o.w = 0;
  o.inc = true;
  log(`${o.name}: its Frenzy ends, incapacitated`);
}
const fgCrit = () => {
  const F = (D().res || {}).f;
  return !!F && F.pick != null && F.tok[F.turn][F.pick].k === 'c';
};
/* Mangler: the free Fight action right after its first one */
const fgSav = (a, o) => o.tpl === 'fgma' && ownAct(a) && a.acts.filter(x => x[0] === 'fgt').length === 1 && a.acts[a.acts.length - 1][0] === 'fgt';
/* Ruthless Rampage: the free Charge right after the Fight action */
const fgRr = a => fpOn(a, 'Ruthless Rampage') && (a.acts[a.acts.length - 1] || [])[0] === 'fgt';
/* the actions that Uncompromising Attack still allows */
const fgFree = a => {
  const i = a.acts.findIndex(x => x[0] === 'ua:fgua');
  return i < 0 ? [] : ['fgt', 'sht'].filter(k => !a.acts.some(x => sameAct(x[0], k)));
};

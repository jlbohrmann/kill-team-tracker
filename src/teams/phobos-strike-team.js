/* teams/phobos-strike-team: Phobos Strike Team: datacards, ploys, equipment; Omni-scrambler, Terror, Tactical Advantage, Voxbreak, Auspex Scan, Comms Array. Medic!, mines, Vanguard: rules/shared-abilities; Track Target: rules/guard */
const PHMB = ['Marksman bolt carbine', 'R', 4, 3, 3, 4, 'Lethal 5+'],
  PHOB = ['Occulus bolt carbine', 'R', 4, 3, 3, 4, 'Saturate'],
  PHBC = ['Bolt carbine', 'R', 4, 3, 3, 4, 'Accurate 1'],
  PHINF = ['phis', 'phco', 'phhe', 'phsa', 'phve', 'phvx', 'phiw'],
  PHINC = ['phcs', 'phma', 'phmi', 'phcw'],
  PHREI = ['phrs', 'phrw'],
  PHSGT = ['phis', 'phcs', 'phrs'],
  PHCU = { Balanced: { bal: 1 }, 'Lethal 5+': { leth: 5 }, 'Piercing Crits 1': { prcc: 1 }, Rending: { ren: 1 }, Saturate: { sat: 1 } };
addTeam('phobos-strike-team', {
  ctl: [{ n: 'Terror', foe: -1, d: 3, at: s => ctlAt(s, ['phrs', 'phrw']) }],
  data: {
    arch: ['Infiltration', 'Recon'],
    about: 'Space Marines for covert missions. They jam enemy operatives, spread terror around markers, and their Incursors shoot at enemies that would be obscured for others.',
    size: 6,
    sel: '1 Sergeant (Infiltrator, Incursor or Reiver) and 5 other operatives. Only the three Warriors can be taken more than once.',
    ops: [
      {
        k: 'phis',
        n: 'Infiltrator Sergeant',
        apl: 3,
        mv: 7,
        sv: 3,
        w: 13,
        base: 32,
        lead: 1,
        wp: [PHMB, FI],
        ab: [['Tactical Advantage', 'Two things, each once per battle: re-roll your initiative dice if it is in the killzone; use a Firefight Ploy for 0CP if this is the specified operative (also Command Re-roll for its dice), or Patient Ambush for 0CP if it is ready and not within control range of an enemy operative.']],
      },
      {
        k: 'phcs',
        n: 'Incursor Sergeant',
        apl: 3,
        mv: 7,
        sv: 3,
        w: 13,
        base: 32,
        lead: 1,
        wp: [PHOB, FI],
        ab: [['Tactical Advantage', 'Two things, each once per battle: re-roll your initiative dice if it is in the killzone; use a Firefight Ploy for 0CP if this is the specified operative (also Command Re-roll for its dice), or Patient Ambush for 0CP if it is ready and not within control range of an enemy operative.']],
      },
      {
        k: 'phrs',
        n: 'Reiver Sergeant',
        apl: 3,
        mv: 7,
        sv: 3,
        w: 13,
        base: 32,
        lead: 1,
        lo: [[['Special issue bolt pistol'], ['Combat knife']], [['Bolt carbine'], ['Fists']]],
        wp: [PHBC, ['Special issue bolt pistol', 'R', 4, 3, 3, 4, 'Range 8", Piercing 1'], ['Combat knife', 'M', 5, 3, 4, 5, ''], FI],
        ab: [['Grav-chute and Grapnel Launcher', 'Each climb can count as 2" vertically, whatever the height. Vertical distance is ignored when it drops.'], ['Tactical Advantage', 'Two things, each once per battle: re-roll your initiative dice if it is in the killzone; use a Firefight Ploy for 0CP if this is the specified operative (also Command Re-roll for its dice), or Patient Ambush for 0CP if it is ready and not within control range of an enemy operative.']],
      },
      {
        k: 'phco',
        n: 'Infiltrator Commsman',
        apl: 3,
        mv: 7,
        sv: 3,
        w: 12,
        base: 32,
        wp: [PHMB, FI],
        ab: [['Strategic Oversight', 'In the Ready step, when you gain CP, if it is in the killzone and not within control range of an enemy operative: you can roll a D6, on a 4+ you gain 1 additional CP.'], ['Comms Array', 'Once per Turning Point, during the activation or counteraction of one of your operatives, if it is in the killzone: change one Strategy Ploy you have used in this Turning Point into another one, for no CP.']],
      },
      {
        k: 'phhe',
        n: 'Infiltrator Helix Adept',
        apl: 3,
        mv: 7,
        sv: 3,
        w: 12,
        base: 32,
        wp: [PHMB, FI],
        ab: [['Medic!', 'Once per Turning Point, when another of your operatives visible to it and within 3" would be incapacitated and neither of them is within enemy control range: it stays in play with D3 wounds and can then perform a free Dash into the control range of the Helix Adept. Both have APL −1 until the end of their next activation. If it was the activation of the saved operative, that activation ends. Not if the Helix Adept is a target of the same Shoot action.'], ['Helix Gauntlet (1AP)', 'One of your operatives within its control range regains up to D3+3 lost wounds, but not one that was saved by Medic! in this Turning Point. Not within enemy control range.']],
      },
      {
        k: 'phsa',
        n: 'Infiltrator Saboteur',
        apl: 3,
        mv: 7,
        sv: 3,
        w: 12,
        base: 32,
        wp: [PHMB, ['Remote detonator', 'R', 4, 2, 5, 6, 'Heavy (Dash only), Limited 1, Piercing 1, Silent, Detonate'], FI],
        ab: [['Plant Explosives', 'It carries your Explosives marker and can pick it up again. Whenever it places the marker, it can immediately perform a free Dash action.']],
      },
      {
        k: 'phve',
        n: 'Infiltrator Veteran',
        apl: 3,
        mv: 7,
        sv: 3,
        w: 12,
        base: 32,
        wp: [['Custom bolt carbine', 'R', 4, 3, 3, 4, 'Custom'], FI],
        ab: [['Custom', 'At the end of the selection of operatives, select up to two of these weapon rules for its custom bolt carbine, for the whole battle: Balanced, Lethal 5+, Piercing Crits 1, Rending, Saturate.']],
      },
      {
        k: 'phvx',
        n: 'Infiltrator Voxbreaker',
        apl: 3,
        mv: 7,
        sv: 3,
        w: 12,
        base: 32,
        wp: [PHMB, FI],
        ab: [['Voxbreak', 'While an enemy operative is within 6" of it, the opponent cannot re-roll attack or defence dice for that operative.'], ['Auspex Scan (1AP)', 'Until its next activation, or until it is incapacitated: enemy operatives within 8" of it cannot be obscured when your operatives shoot them, and ranged weapons of Incursors also have Seek Light against them. Not within enemy control range.']],
      },
      {
        k: 'phiw',
        n: 'Infiltrator Warrior',
        apl: 3,
        mv: 7,
        sv: 3,
        w: 12,
        base: 32,
        multi: 1,
        wp: [PHMB, FI],
        ab: [['Vanguard', 'Once per Turning Point, one of your operatives with this rule can perform Pick Up Marker or a mission action for 1 less AP.']],
      },
      {
        k: 'phma',
        n: 'Incursor Marksman',
        apl: 3,
        mv: 7,
        sv: 3,
        w: 12,
        base: 32,
        wp: [['Stalker marksman bolt carbine', 'R', 4, 2, 3, 4, 'Lethal 5+, Piercing 1'], FI],
        ab: [['Track Target', 'It can perform the Guard action in every killzone, also with a Conceal order. When it then interrupts with its free Shoot or Fight action, its order has to change to Engage.']],
      },
      {
        k: 'phmi',
        n: 'Incursor Minelayer',
        apl: 3,
        mv: 7,
        sv: 3,
        w: 12,
        base: 32,
        wp: [PHOB, FI],
        ab: [['Haywire Mine', 'It carries your Haywire Mine marker and can pick it up again. The marker cannot be placed within control range of an enemy operative.'], ['Proximity Mine', 'The first time another operative has the Haywire Mine marker within its control range: remove the marker, its APL stat is 1 lower until the end of its next activation, and it suffers 2D3+3 damage. If it is not incapacitated, its action ends. The Minelayer itself does not count.']],
      },
      {
        k: 'phcw',
        n: 'Incursor Warrior',
        apl: 3,
        mv: 7,
        sv: 3,
        w: 12,
        base: 32,
        multi: 1,
        wp: [PHOB, FI],
        ab: [['Vanguard', 'Once per Turning Point, one of your operatives with this rule can perform Pick Up Marker or a mission action for 1 less AP.']],
      },
      {
        k: 'phrw',
        n: 'Reiver Warrior',
        apl: 3,
        mv: 7,
        sv: 3,
        w: 12,
        base: 32,
        multi: 1,
        lo: [[['Special issue bolt pistol'], ['Combat knife']], [['Bolt carbine'], ['Fists']]],
        wp: [PHBC, ['Special issue bolt pistol', 'R', 4, 3, 3, 4, 'Range 8", Piercing 1'], ['Combat knife', 'M', 5, 3, 4, 5, ''], FI],
        ab: [['Grav-chute and Grapnel Launcher', 'Each climb can count as 2" vertically, whatever the height. Vertical distance is ignored when it drops.'], ['Vanguard', 'Once per Turning Point, one of your operatives with this rule can perform Pick Up Marker or a mission action for 1 less AP.']],
      },
    ],
    fac: [
      ['Omni-scrambler', 'STRATEGIC GAMBIT if an Infiltrator is in the killzone. Select one enemy operative visible to one of your Infiltrators or within 6" of your Voxbreaker. In this Turning Point it cannot be activated or act until its player has completed as many activations as you now have Infiltrators in the killzone, or until it is the last one to be activated.'],
      ['Terror', 'Pick Up Marker and mission actions cost an enemy operative 1 additional AP while it is within 3" of one of your Reivers. When determining control of a marker, the total APL of the enemy operatives that contest it counts as 1 lower if at least one of them is within 3" of a Reiver. This is not a change to the APL stat.'],
      ['Astartes', 'During its activation each operative can perform two Shoot actions or two Fight actions. One of two Shoot actions has to be with a bolt weapon (“bolt” in its name). Each operative can counteract regardless of its order.'],
      ['Multi-spectrum Array', 'Whenever one of your Incursors is shooting, enemy operatives cannot be obscured.'],
    ],
    ast: { one: 'bolt', t: 'a bolt weapon' },
    ploys: [
      ['Guerrilla Warfare', 'S', 'Unique action for each operative, 1AP: change its order.'],
      ['And They Shall Know No Fear', 'S', 'Ignore stat changes from being injured.'],
      ['Deadly Shots', 'S', 'Shooting without Charge, Fall Back or Reposition before it, or at a target without cover more than 6" away: Balanced.'],
      ['Lethal Assaults', 'S', 'Fighting: Balanced, after a Charge also Lethal 5+.'],
      ['Patient Ambush', 'F', 'When it is your turn to activate an operative: skip that activation.'],
      ['Critical Shot', 'F', 'Critical success of a bolt weapon when shooting: D3 additional damage.'],
      ['Transhuman Physiology', 'F', 'When being shot at, retain one normal save as a critical success.'],
      ['Stealth Assault', 'F', 'From Conceal to Engage, Charge, Fight: resolve a second attack dice right after your first one.'],
    ],
    eq: [
      ['Purity Seals', 'Once per Turning Point, when one of your operatives shoots, fights or retaliates and you roll two or more fails: discard one of them to retain another as a normal success.', { tp: 1, seal: 1 }],
      ['Additional Utility Grenades', 'Select four Utility Grenades (smoke, stun) instead of the two of the universal option, which you then cannot take as well.'],
      ['Combat Blades', 'All your operatives have a combat blade: Atk 5, Hit 3+, Dmg 3/4.'],
      ['Special Issue Ammunition', 'Once per Turning Point, when one of your operatives shoots with a bolt carbine, marksman bolt carbine or occulus bolt carbine: that weapon has Piercing 1 until the end of the Turning Point.', { tp: 1 }],
    ],
    xw: { 'f:Combat Blades': ['Combat blade', 'M', 5, 3, 3, 4, '', {}] },
  },
  tokens: [
    { k: 'tadp', n: 'Tactical Advantage: Firefight Ploy', t: 'The Firefight Ploy for 0CP is used up for this battle.', sym: 'TA', col: '#ffd34d', on: 'own', op: PHSGT, used: 1, c: 'A', ab: 1 },
    { k: 'tadi', n: 'Tactical Advantage: initiative', t: 'The re-roll of the initiative dice is used up for this battle.', sym: 'TI', col: '#ffd34d', on: 'own', used: 1, c: 'A', get: (s, o) => (PHSGT.includes(o.tpl) && (g().hs || [])[s] ? 1 : 0) },
    { k: 'phvan', n: 'Vanguard', t: 'Used in this Turning Point.', sym: 'flag', col: '#8fd0a0', on: 'own', used: 1, c: 'A', get: (s, o) => (teamTok(s, o) && onceTP(s, 'phvan') === g().tp ? 1 : 0) },
    { k: 'medic', n: 'Medic!', t: 'Not again before the next Turning Point.', sym: 'cross', col: '#ff7d72', on: 'own', op: ['phhe'], used: 1, tp: 1, c: 'A', ab: 1 },
    { k: 'phdet', wp: 'Remote detonator', n: 'Remote Detonator', t: 'Limited 1: this weapon cannot be used again in this battle.', sym: 'RD', col: '#ffb36b', on: 'own', op: ['phsa'], used: 1, c: 'W', ab: 1 },
    { k: 'phcom', n: 'Comms Array', t: 'Used in this Turning Point.', sym: 'CA', col: '#9fd0ff', on: 'own', used: 1, c: 'A', get: (s, o) => (o.tpl === 'phco' && onceTP(s, 'phcom') === g().tp ? 1 : 0) },
    { k: 'phasc', n: 'Auspex Scan', t: 'Until its next activation: enemy operatives within 8" of it cannot be obscured, and Incursors have Seek Light against them.', sym: 'eye', col: '#7fd6c2', on: 'own', op: ['phvx'], c: 'A', ab: 1, act: 1 },
    { k: 'phsia', f: 'phsia', n: 'Special Issue Ammunition', t: 'The bolt weapon that was selected has Piercing 1 until the end of the Turning Point.', sym: 'SI', col: '#ffb13d', on: 'own', tp: 1, c: 'E' },
    eqTok('phseal', 'Purity Seals', 'PS', '#ffb0a0'),
    { k: 'grd', f: 'grd', n: 'Guard', t: 'It is on guard: once during each enemy activation it can interrupt with a free Shoot or Fight action.', sym: 'eye', col: '#9fd0ff', on: 'own', op: ['phma'], c: 'A', ab: 1, kw: 'kw|guard' },
    { k: 'scr', f: 'scr', n: 'Omni-scrambler', t: 'It cannot be activated until its player has completed this many other activations, or it is the last one.', sym: 'radio', col: '#c79bff', on: 'foe', c: 'R', bad: 1, lv: ['0', '1', '2', '3', '4', '5', '6'] },
  ],
  markers: [
    { k: 'phexp', n: 'Explosives Marker', sh: 'Explosives', t: 'The Saboteur carries it and can place it. The remote detonator hits every operative within 2" of it, then it is removed.', sym: 'mine', col: '#ffb36b', r: 2, pick: 1, by: 'phsa', h: 'within control range of the Saboteur', info: 'kw|deto' },
    { k: 'phhw', n: 'Haywire Mine Marker', sh: 'Haywire', t: 'The Minelayer carries it and can place it. The first other operative within control range of it suffers 2D3+3 damage and APL −1, then it is removed.', sym: 'mine', col: '#9fd0ff', r: 1, pick: 1, by: 'phmi', h: 'within control range of the Minelayer, not within that of an enemy operative', info: 'kw|haywire' },
  ],
  PLOYX: {
    'Guerrilla Warfare': {
      k: 'Your operatives can perform a unique action for 1AP that changes their order.',
      e: ['Until the end of the TP, your operatives can perform this unique action: <b>Guerrilla Warfare (1AP)</b>, change the order of this operative. Not within control range of an enemy operative.'],
    },
    'And They Shall Know No Fear': {
      k: 'Ignore stat changes from being injured.',
      e: ['Until the end of the TP, ignore all changes to the stats of your operatives from being injured, including those of their weapons.'],
      m: 'sf',
      r: 'ad',
      dn: 'Injured operatives roll without the Hit penalty.',
    },
    'Deadly Shots': {
      k: 'Balanced when shooting after no Charge, Fall Back or Reposition, or at a target that is not in cover and more than 6" away.',
      e: ['Until the end of the TP, the ranged weapons of your operatives have Balanced in each of these cases:', 'It shoots during an activation in which it has not performed the Charge, Fall Back or Reposition action. It can still perform them afterwards.', 'It shoots an operative that is not in cover and is more than 6" from it.'],
      m: 's',
      r: 'a',
      dn: 'Balanced without Charge, Fall Back or Reposition before it, or at a target without cover more than 6" away.',
      cond: 'it has not performed Charge, Fall Back or Reposition, or the target is not in cover and more than 6" away',
    },
    'Lethal Assaults': {
      k: 'Fighting operatives have Balanced, after a Charge also Lethal 5+.',
      e: ['Until the end of the TP, when one of your operatives is fighting (not retaliating), its melee weapons have Balanced. In an activation in which it performed the Charge action, they also have Lethal 5+.'],
      m: 'f',
      r: 'a',
      dn: 'Balanced, after a Charge also Lethal 5+.',
    },
    'Patient Ambush': { k: 'Skip the activation: your opponent goes on.', w: 'When it is your turn to activate one of your operatives.', e: ['You skip that activation.'] },
    'Critical Shot': { k: 'One critical success inflicts D3 additional damage.', w: 'When one of your operatives is shooting with a bolt weapon and you resolve a critical success.', e: ['It inflicts D3 additional damage.'], m: 's', r: 'a', dn: 'D3 additional damage from a critical success.' },
    'Transhuman Physiology': {
      k: 'When being shot at, retain one of your normal successes as a critical success.',
      w: 'When one of your operatives is shot at, in the Roll Defence Dice step.',
      e: ['You retain one of your normal successes as a critical success.'],
      m: 's',
      r: 'd',
      dn: 'One normal save counts as critical.',
    },
    'Stealth Assault': {
      k: 'After your first attack dice, resolve another one at once, before your opponent.',
      w: 'When one of your operatives had a Conceal order, was activated with an Engage order, performed Charge and then Fight and nothing else, and you resolve your first attack dice.',
      e: ['Immediately after your first attack dice you can resolve another one of yours, before your opponent.'],
      m: 'f',
      r: 'a',
      dn: 'After your first dice you resolve another one at once.',
    },
  },
  MOM: {
    'Patient Ambush': { at: 'pick' },
    'Critical Shot': { at: 'res', by: 'a', m: 's', out: 1, if: () => (!/bolt/i.test(D().aw.n || '') ? 'Only with a bolt weapon' : atkNum('crit') ? '' : 'No critical success gets through') },
    'Transhuman Physiology': { at: 'def', by: 'd', m: 's', if: () => (atkNum('dn') ? '' : 'No normal success to change') },
    'Stealth Assault': {
      at: 'roll2',
      by: 'a',
      m: 'f',
      if: a => (a.ca || a.int ? NOCA : a.bk.order !== 'C' || actOp().order !== 'E' ? 'Only after a change from Conceal to Engage' : a.acts.map(x => x[0]).join() !== 'chg,fgt' ? 'Only after Charge and then Fight, without any other action' : ''),
    },
  },
  FEX: {
    'Purity Seals': ['Once per TP, when one of your operatives shoots, fights or retaliates and you have two or more fails: discard one of them and retain another as a normal success.'],
    'Additional Utility Grenades': ['You have four Utility Grenades: any mix of Smoke and Stun Grenades. Select the mix in the setup.', 'The universal option Utility Grenades cannot be selected as well.'],
    'Combat Blades': ['All your operatives have this melee weapon:', '<b>Combat blade</b>: Atk 5, Hit 3+, Dmg 3/4.'],
    'Special Issue Ammunition': ['Once per TP, when one of your operatives performs the Shoot action and you select a bolt carbine, marksman bolt carbine or occulus bolt carbine.', 'Until the end of the TP, that weapon has Piercing 1.'],
  },
  UACT: { phma: [['grd', 'Guard']], phhe: [['helix', 'Helix Gauntlet']], phvx: [['phasc', 'Auspex Scan']] },
  UACTT: [['guw', 'Guerrilla Warfare']],
  UTX: {
    helix: 'One of your operatives within its control range regains up to D3+3 lost wounds, but not one that was saved by Medic! in this Turning Point. Not within control range of an enemy operative.',
    phasc: 'Until its next activation, or until it is incapacitated: enemy operatives within 8" of it cannot be obscured when your operatives shoot them. Incursors also have Seek Light against them. Not within control range of an enemy operative.',
    guw: 'Its order changes from Engage to Conceal or the other way round. Only while the Strategy Ploy is in use. Not within control range of an enemy operative.',
  },
  UAX: {
    helix: {
      to: a => ownOps(a.s).filter(o => o.w < o.mw && o.mdTP !== g().tp),
      do: (a, o, x) => {
        d3Add(a, { k: 'hlx', n: 1, p: 3, id: x.id, lab: `Helix Gauntlet: ${x.name} regains D3+3 lost wounds` });
        return 'Helix Gauntlet on ' + x.name;
      },
    },
    phasc: { do: (a, o) => ((o.tok = Object.assign({}, o.tok, { phasc: 1 })), 'active until its next activation') },
    guw: {
      on: s => ployOn(s, 'Guerrilla Warfare'),
      do: (a, o) => {
        o.order = o.order === 'E' ? 'C' : 'E';
        return `${ORDN[o.order]} order`;
      },
    },
  },
  FREEFX: {
    'phobos-strike-team:Purity Seals': [['s', 'a', { seal: 1 }], ['f', 'ad', { seal: 1 }]],
    'Lethal Assaults': { 'when fighting': [['f', 'a', { wr: { bal: 1 } }]], 'after a Charge': [['f', 'a', { wr: { bal: 1, leth: 5 } }]] },
    'Auspex Scan': { 'not obscured': [['s', 'a', { noobs: 1 }]], 'with an Incursor': [['s', 'a', { noobs: 1, wr: { seekl: 1 } }]] },
    Custom: Object.fromEntries(Object.entries(PHCU).map(([n, wr]) => [n, [['s', 'a', { wr }]]])),
    'phobos-strike-team:Special Issue Ammunition': [['s', 'a', { wr: { prc: 1 } }]],
  },
  rules: [
    { n: 'Custom', m: 's', r: 'a', op: ['phve'], wp: '^custom bolt carbine', fx: c => ({ wr: Object.assign({}, PHCU[opX(c.o, 'cu1')], PHCU[opX(c.o, 'cu2')]) }) },
    { n: 'Multi-spectrum Array', m: 's', r: 'a', op: PHINC, fx: { noobs: 1 } },
    { n: 'Auspex Scan', m: 's', r: 'a', if: c => ownOps(c.s).some(o => o.tpl === 'phvx' && (o.tok || {}).phasc), ask: 'the target is within 8" of the Voxbreaker', fx: c => (c.o && PHINC.includes(c.o.tpl) ? { noobs: 1, wr: { seekl: 1 } } : { noobs: 1 }) },
    { n: 'Voxbreak', m: 'sf', r: 'ad', if: c => !!opTpl(c.s, 'phvx'), ask: 'the enemy operative is within 6" of the Voxbreaker', fx: { norrd: 1 } },
    { n: 'Deadly Shots', m: 's', r: 'a', ploy: 1, if: c => phStill(c.a), fx: { wr: { bal: 1 } } },
    { n: 'Deadly Shots', m: 's', r: 'a', ploy: 1, if: c => !phStill(c.a) && (c.d.cond || {}).cover === 'none', ask: 'the target is not in cover and more than 6" away', fx: { wr: { bal: 1 } } },
    { n: 'Lethal Assaults', m: 'f', r: 'a', ploy: 1, fx: c => ({ wr: c.a && !c.a.ca && didAct(c.a, 'chg') ? { bal: 1, leth: 5 } : { bal: 1 } }) },
    { n: 'Stealth Assault', m: 'f', r: 'a', fp: 'atk', fx: { agn: 1 } },
    { n: 'Special Issue Ammunition', m: 's', r: 'a', eq: 1, if: c => !!c.o && c.o.phsia === c.w.n, fx: { wr: { prc: 1 } } },
    {
      n: 'Special Issue Ammunition',
      m: 's',
      r: 'a',
      eq: 1,
      wp: '^(marksman |occulus )?bolt carbine$',
      if: c => !!c.o && c.o.phsia !== c.w.n && onceLeft(c.s, 'Special Issue Ammunition'),
      ask: 'this weapon has Piercing 1 until the end of the Turning Point, once per Turning Point',
      fx: { wr: { prc: 1 } },
      on: c => {
        onceSet(c.s, 'Special Issue Ammunition', 1);
        c.o.phsia = c.w.n;
      },
    },
  ],
  gambits: [
    {
      k: 'phscr',
      n: 'Omni-scrambler',
      op: PHINF,
      t: s => `Select one enemy operative visible to one of your Infiltrators or within 6" of your Voxbreaker: it cannot be activated until its player has completed ${phInf(s)} other activation${phInf(s) > 1 ? 's' : ''}.`,
      pick: s => opPick(foeOps(s)),
      do: (s, v) => scrSet(g().ops.flat().find(o => o.id == v), phInf(s)),
      did: () => (g().ops.flat().filter(o => o.scr > 0).map(o => `${o.name}: after ${o.scr} other activations.`)[0] || 'Used in this Turning Point.'),
    },
  ],
  btns: [
    { k: 'phvan', n: 'Vanguard', op: ['phiw', 'phcw', 'phrw'], per: 'tp', lab: 'Vanguard: Pick Up Marker or a mission action for 1 less AP', if: a => !a.lm, do: a => lessMis(a, 'Vanguard') },
    {
      k: 'phcom',
      n: 'Comms Array',
      per: 'tp',
      t: 'Change one Strategy Ploy you have used in this Turning Point, for no CP:',
      if: (a, o, s) => !!opTpl(s, 'phco'),
      pick: (a, o, s) => phSwap(s),
      do: (a, o, v, s) => phSwapDo(s, ...v.split('>')),
    },
    {
      k: 'phpla',
      n: 'Plant Explosives',
      op: ['phsa'],
      lab: 'Plant Explosives: free Dash action',
      if: a => (a.acts[a.acts.length - 1] || [])[0] === 'place' && !didAct(a, 'dash'),
      do: a => (freeAct(a, 'dash', 'Dash (Plant Explosives)'), ''),
    },
  ],
  hints: [
    { n: 'Grav-chute and Grapnel Launcher', op: PHREI, t: 'each climb can count as 2", drops cost nothing.' },
    { n: 'Haywire Mine', op: ['phmi'], if: a => hwState(a.s) === 'c', t: 'Place Marker puts it down, not within control range of an enemy operative.' },
  ],
  hooks: {
    ini: s => (isPh(s) && opTpl(s, ...PHSGT) ? ['Tactical Advantage', ''] : null),
    rd: s =>
      isPh(s) && opTpl(s, 'phco')
        ? [
            rdDie(s, {
              k: 'phso',
              n: 'Strategic Oversight',
              info: 'ta|phobos-strike-team|phco|0',
              die: 6,
              no: 'Not used, or an enemy operative is within its control range',
              t: 'If the Commsman is not within control range of an enemy operative, roll a D6: on a 4+ you gain 1 additional CP.',
              say: r => (r >= 4 ? `${r}, 1CP gained` : `${r}, nothing`),
              do: r => r >= 4 && g().cp[s]++,
            }),
          ]
        : [],
    ways: (s, x) => {
      const a = g().act,
        o = isPh(s) && phTa(s),
        t = a && a.atk;
      if (!o || x.t !== 'F') return [];
      if (x.n === 'Patient Ambush') return !a && o.st === 'R' ? [{ k: 'phta', n: x.n + ': Tactical Advantage (Sergeant not within enemy control range)', c: 0 }] : [];
      const own = a && a.s === s ? a.id == o.id : !!t && !t.hand && D().ds === s && (dOp(1) || {}).id == o.id;
      return own ? [{ k: 'phta', n: x.n + ': Tactical Advantage', c: 0 }] : [];
    },
    way: (s, x, w, on) => w.k === 'phta' && phTaSet(s, on),
    reroll: (grp, add, side, s, o) => {
      const t = !FRM && isPh(s) && g().step === 'fire' && phTa(s);
      if (t && o && t.id == o.id) add('crt', 'Tactical Advantage: one dice', 'one', 'Command Re-roll once per battle for 0CP.', { cp: 0 });
    },
    rrDone: (k, grp, s) => {
      if (k !== 'crt') return;
      phTaSet(s, 1);
      log(`${pname(s)}: Tactical Advantage, 0CP`);
    },
    ploy: (s, n, back) => {
      if (!isPh(s)) return;
      if (n === 'Patient Ambush') {
        g().turn = back ? s : 1 - s;
        log(`${pname(s)} skips the activation`);
      }
      const f = D().fx || (D().fx = {});
      if (n === 'Critical Shot') back ? delete f.over : (f.over = d3());
    },
    endtp: () => g().ops.flat().forEach(o => delete o.phsia),
    deploy: () =>
      [0, 1].filter(s => isPh(s) && eqHas(s, 'Additional Utility Grenades')).forEach(s => {
        const [a, b] = phUg(s);
        Object.assign(g().eq[s], { smoke: a, stun: b });
      }),
    d3: (a, o, q, r) => {
      if (q.k !== 'hlx') return false;
      const x = opAt(a.s, q.id),
        n = heal(x, r + 3);
      a.uaM = `Helix Gauntlet: ${x.name} regains ${n} wounds`;
      log(a.uaM);
      return true;
    },
    /* Terror: the player of the active operative says whether a Reiver is near */
    foe: (a, o) => {
      const s = foeSides(a.s, a.ctrl).find(f => f < 2 && isPh(f) && !gbNpo(f) && opTpl(f, ...PHREI));
      return s == null || a.int ? '' : `<div class="row nwr" style="margin:8px 0"><button data-a="f:phter" class="${a.ter ? 'on' : ''}" aria-pressed="${!!a.ter}">${a.ter ? '✓ ' : ''}Terror: within 3" of a Reiver, Pick Up Marker and mission actions cost 1 AP more</button>${nib('Terror', s)}</div>`;
    },
    less: (a, o, k, c) => (a.ter && LMRE.test(k) ? [c + 1] : null),
    click: (k, t) => {
      const a = g().act;
      if (k === 'phter' && a) {
        push();
        a.ter = !a.ter;
        return true;
      }
      return false;
    },
    sel: i =>
      !isT(i, 'phobos-strike-team')
        ? ''
        : xSel(i, 'cu1', 'Custom bolt carbine, first rule', Object.keys(PHCU), ['phve'], 'ta|phobos-strike-team|phve|0') +
          xSel(i, 'cu2', 'Custom bolt carbine, second rule', r => Object.keys(PHCU).filter(k => k !== opX(r, 'cu1')), ['phve'], 'ta|phobos-strike-team|phve|0') +
          ((S.cfg.p[i].equip || {})['f:Additional Utility Grenades']
            ? `<label class="f">Additional Utility Grenades<select data-fr="y:ug" data-i="${i}">${PHUG.map(([a, b]) => `<option value="${a}" ${phUg(i)[0] === a ? 'selected' : ''}>${a} smoke, ${b} stun</option>`).join('')}</select></label>`
            : ''),
  },
});
/* ================= CODE ================= */
/* o.phsia = name of the weapon with Special Issue Ammunition;   a.ter = the active enemy operative is within 3" of a Reiver;   S.cfg.p[i].y.ug = number of Smoke Grenades of Additional Utility Grenades */
const PHUG = [4, 3, 2, 1, 0].map(n => [n, 4 - n]);
const phUg = i => {
  const v = (S.cfg.p[i].y || {}).ug;
  return PHUG.find(x => x[0] === +(v == null || v === '' ? 2 : v)) || PHUG[2];
};
const isPh = s => isT(s, 'phobos-strike-team');
const phInf = s => ownOps(s).filter(o => PHINF.includes(o.tpl)).length;
/* no Charge, Fall Back or Reposition in this activation */
const phStill = a => !!a && !(a.ca && !a.int) && !['chg', 'fb', 'rep'].some(k => didAct(a, k));
/* Tactical Advantage: the Sergeant whose ploy for 0CP is still left */
const phTa = s => alive(s).find(o => PHSGT.includes(o.tpl) && !tokUsed(o, 'tadp'));
function phTaSet(s, on) {
  const o = g().ops[s].find(x => PHSGT.includes(x.tpl));
  if (o) (o.tok = o.tok || {}).tadp = on ? 1 : 0;
}
/* Comms Array: every used Strategy Ploy > every one that is not in use */
function phSwap(s) {
  const L = S.cfg.p[s].ploys.filter(x => x.t === 'S' && x.n),
    U = g().used[s];
  return L.filter(x => U[x.id]).flatMap(x => L.filter(y => !U[y.id]).map(y => [x.id + '>' + y.id, y.n, 'instead of ' + x.n]));
}
function phSwapDo(s, x, y) {
  const G = g(),
    n = id => S.cfg.p[s].ploys.find(p => p.id === id).n;
  G.used[s][y] = G.used[s][x];
  if (G.paid && G.paid[s][x]) G.paid[s][y] = G.paid[s][x];
  delete G.used[s][x];
  if (G.paid) delete G.paid[s][x];
  return `${n(y)} instead of ${n(x)}`;
}

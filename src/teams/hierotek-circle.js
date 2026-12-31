/* teams/hierotek-circle: Hierotek Circle: datacards, ploys, equipment; Living Metal and Reanimation Protocols (Ready step, markers), Magnify, lasting actions of the Crypteks, Interstitial Command (free action), Vision of Madness (question before an activation), Living Lightning, Dimensional Ambush */
const HKCR = ['hkch', 'hkps', 'hkte'],
  HKPL = ['hkac', 'hkre'],
  HKIM = ['hkds', 'hkgu'];
const HKNEAR = 'Not within control range of an enemy operative.',
  HKLAST = 'Until the start of its next activation, until it is incapacitated or until the action is performed again. ',
  HKIC = ['Interstitial Command (1AP)', 'SUPPORT. Another friendly operative (not Apprentek or Cryptek), visible to and within 6" of it or of a friendly Despotek that is visible to it, performs a 1AP action for free at once. No more than 2" of movement, and no action that it has already performed in this Turning Point; it cannot perform the same action again in this Turning Point. Not when counteracting. ' + HKNEAR],
  HKSC = ['Scuttler', 'With a Conceal order and in cover it is never a valid target, not even for Seek or from Vantage terrain, except within 2". Fall Back costs 1 less AP. It cannot use other weapons than those of its datacard and no other unique action than its own.'],
  HKST = ['Steadfast', 'When control of a marker is determined, its APL can count as 3, whatever changes its APL stat.'],
  HKBAY = ['Bayonet', 'M', 4, 3, 3, 4, ''],
  HKGUN = [['Gauss blaster', 'R', 4, 3, 4, 5, 'Piercing 1'], ['Tesla carbine', 'R', 5, 3, 3, 3, '2" Devastating 1'], HKBAY],
  HKLL = ['Tesla carbine (Living Lightning)', 'R', 5, 3, 3, 3, 'Blast 2", Devastating 1'],
  HKCLAW = ['Claws', 'M', 3, 5, 1, 2, ''];
/* Augment Weapon: two of these */
const HKAW = { leth: ['Lethal 5+', 5], ren: ['Rending', 1], sat: ['Saturate', 1], sev: ['Severe', 1] };
const HKAW2 = Object.keys(HKAW).flatMap((a, i, L) => L.slice(i + 1).map(b => [a, b]));
const hkOp = (k, n, apl, mv, sv, w, x) => Object.assign({ k, n, apl, mv, sv, w, base: 32, ab: [] }, x);
const hkMk = (k, n, sh, t, x) => Object.assign({ k, n, sh, t, sym: 'eye', ask: 1 }, x);
addTeam('hierotek-circle', {
  ctl: [
    { n: 'Steadfast', op: HKIM, as: 3, max: 1 },
    { n: 'Reanimated Function', apl: 1, node: s => (hkFun(s) ? ctlMk(s, new RegExp('^hkr' + g().ops[s].findIndex(o => o.id === hkFun(s)) + '$')) : []) },
    { n: 'Despair marker', foe: -1, d: 2, at: s => ctlMk(s, /^hkdp$/) },
  ],
  data: {
    arch: ['Recon', 'Security'],
    about: 'A Necron Cryptek with its court. The operatives repair themselves and can rise again after they were incapacitated, which makes them hard to wear down.',
    size: 8,
    sel: '1 Cryptek (Chronomancer, Psychomancer or Technomancer), 1 Plasmacyte Accelerator, 1 Plasmacyte Reanimator and 5 operatives from Apprentek, Deathmark, Despotek, Guardian. Only Deathmarks and Guardians can be taken more than once.',
    ops: [
      hkOp('hkch', 'Chronomancer', 3, 6, 3, 14, {
        base: 40,
        lead: 1,
        lo: [[['Aeonstave', 'Entropic lance']]],
        wp: [
          ['Aeonstave (ranged)', 'R', 5, 3, 3, 3, 'Blast 2", Lethal 5+, Stun, Magnify'],
          ['Entropic lance (ranged)', 'R', 4, 3, 5, 3, 'Devastating 3, Piercing 1, Magnify'],
          ['Aeonstave (melee)', 'M', 4, 4, 3, 4, 'Lethal 5+, Shock'],
          ['Entropic lance (melee)', 'M', 4, 4, 3, 6, ''],
        ],
        ab: [
          HKIC,
          ['Timesplinter (1AP)', 'Another expended friendly operative visible to and within 5" of it is set up again visible to it and within 5" horizontally. Not in the first Turning Point, once per Turning Point for the kill team. ' + HKNEAR],
          ['Countertemporal Nanomine (1AP)', 'Place your Countertemporal Nanomine marker visible to and within 8" of it, or within 8" on Vantage terrain of a visible terrain feature. The Move stat of enemy operatives within 4" of the marker is 2" lower. The marker is removed when this operative is activated again, is incapacitated, or the action is performed again. ' + HKNEAR],
          ['Chronometron (1AP)', 'SUPPORT. One friendly operative visible to and within 6" of it: weapons that shoot at it have 1 less Atk. ' + HKLAST + HKNEAR],
        ],
      }),
      hkOp('hkps', 'Psychomancer', 3, 6, 3, 14, {
        base: 40,
        lead: 1,
        wp: [['Abyssal lance (ranged)', 'R', 5, 3, 2, 2, 'Blast 2", 2" Devastating 1, Piercing 2, Magnify'], ['Abyssal lance (melee)', 'M', 4, 4, 4, 4, 'Devastating 1']],
        ab: [
          HKIC,
          ['Harbinger of Despair (1AP)', 'Place your Despair marker visible to it, or on Vantage terrain of a visible terrain feature. Enemy operatives within 2" of it: Pick Up Marker and mission actions cost 1 additional AP, and the total APL of the enemies that contest a marker counts as 1 lower if one of them is that close. The marker is removed when this operative is activated again, is incapacitated, or the action is performed again. ' + HKNEAR],
          ['Nightmare Shroud (1AP)', 'Enemy operatives within 4" of it cannot re-roll attack dice when shooting, fighting or retaliating, and only results of 6 are critical successes. ' + HKLAST + HKNEAR],
          ['Vision of Madness (1AP)', 'One enemy operative visible to it gains your Madness token. When your opponent would activate it, you can roll a D6: with a result of at least its APL it cannot be activated now. The token is removed when it is activated, or when no other enemy operative can be activated. ' + HKLAST + HKNEAR],
        ],
      }),
      hkOp('hkte', 'Technomancer', 3, 6, 3, 14, {
        base: 50,
        lead: 1,
        wp: [['Staff of light (ranged)', 'R', 6, 3, 3, 4, 'Rending, Magnify'], ['Staff of light (melee)', 'M', 4, 4, 3, 5, 'Rending']],
        ab: [
          HKIC,
          ['Canoptek Repair (1AP)', 'SUPPORT. One friendly operative visible to and within 6" of it regains up to D3+3 lost wounds. Once per Turning Point for the kill team. ' + HKNEAR],
          ['Augment Weapon (1AP)', 'SUPPORT. One weapon of the datacard of a friendly operative visible to and within 6" of it has two of these: Lethal 5+, Rending, Saturate, Severe. Of a staff of light or an arcane conduit only the ranged or the melee profile. ' + HKLAST + HKNEAR],
          ['Reinforce Metal (1AP)', 'SUPPORT. One friendly operative visible to and within 6" of it: attack dice that inflict 3 or more damage inflict 1 less on it. ' + HKLAST + HKNEAR],
        ],
      }),
      hkOp('hkac', 'Plasmacyte Accelerator', 2, 7, 5, 5, {
        base: 25,
        must: 1,
        solo: 1,
        wp: [['Spark', 'R', 4, 4, 2, 3, 'Range 4", Piercing 1'], HKCLAW],
        ab: [HKSC, ['Accelerate (1AP)', 'One friendly Deathmark or Immortal visible to and within 6" of it: +1 APL until the end of its next activation. ' + HKNEAR]],
      }),
      hkOp('hkre', 'Plasmacyte Reanimator', 2, 7, 5, 5, {
        base: 25,
        must: 1,
        solo: 1,
        wp: [['Atomiser beam', 'R', 4, 4, 3, 4, 'Range 6", Lethal 5+'], HKCLAW],
        ab: [HKSC, ['Reanimate (1/2AP)', 'One of your Reanimation markers visible to and within 6" of it: on a 3+ its operative is REANIMATED. For 1 additional AP no dice is needed. It is set up expended if it was already expended in this Turning Point. ' + HKNEAR]],
      }),
      hkOp('hkap', 'Apprentek', 3, 6, 3, 11, {
        wp: [['Arcane conduit (ranged)', 'R', 4, 3, 4, 5, 'Piercing 1, Magnify'], ['Arcane conduit (melee)', 'M', 3, 4, 3, 5, '']],
        ab: [['Apprentek Assistance', 'It has the unique actions of the Cryptek of your kill team, but can only perform one of them per Turning Point.']],
      }),
      hkOp('hkdm', 'Deathmark', 2, 5, 3, 10, {
        multi: 1,
        wp: [['Synaptic disintegrator', 'R', 4, 2, 4, 3, 'Devastating 2, Heavy (Dash only), Piercing 1, Severe'], ['Fists', 'M', 3, 3, 3, 4, '']],
        ab: [
          ['Deathmarked', 'After its Shoot action the target, if it is still in play, gains one of your Deathmarked tokens (the primary target). The ranged weapons of your Deathmarks have Seek against an enemy operative with this token.'],
          ['Multi-dimensional Vision (1AP)', 'Until the start of its next activation, enemy operatives cannot be obscured when it is shooting. ' + HKNEAR],
        ],
      }),
      hkOp('hkds', 'Immortal Despotek', 2, 5, 3, 11, {
        lo: [[['Gauss blaster', 'Tesla carbine']]],
        wp: HKGUN,
        ab: [HKST, ['Interstitial Command (1AP)', 'SUPPORT. Another friendly operative (not Apprentek or Cryptek) visible to and within 6" of it performs a 1AP action for free at once, but not Accelerate. No more than 2" of movement, and no action that it has already performed in this Turning Point; it cannot perform the same action again in this Turning Point. Not when counteracting. ' + HKNEAR]],
      }),
      hkOp('hkgu', 'Immortal Guardian', 2, 5, 3, 10, { multi: 1, lo: [[['Gauss blaster', 'Tesla carbine']]], wp: HKGUN, ab: [HKST] }),
    ],
    fac: [
      [
        'Reanimation Protocols',
        'The first time that each of your operatives is incapacitated, a Reanimation marker is placed within its control range before it is removed, with all its tokens and effects. In each Ready step select one of these markers and roll a D6. 1-2: it stays, and you go on with another one. 3+: its operative is REANIMATED, and no more dice are rolled. A REANIMATED operative is set up within 3" of the marker, not within control range of an enemy operative, with 1 wound, an order of your choice and ready. If there is no place for it, the roll counts as a 1-2. The kill grade of your opponent can go down, other VP stay.',
      ],
      ['Magnify', 'Weapons of the Apprentek and the Crypteks can shoot from the view of another one of them: if the target and that other operative are visible to the active one, and the other one has an Engage order and is not within control range of an enemy operative, valid target, cover and obscured are determined from the other operative, and the weapon has Ceaseless.'],
      ['Living Metal', 'In each Ready step, before all other faction rules, each of your operatives regains up to D3+1 lost wounds, with a dice of its own.'],
    ],
    ploys: [
      ['Relentless Onslaught', 'S', 'Shooting at a target within 8": Balanced.'],
      ['Undying Androids', 'S', 'Shot at without any cover save: one defence dice is a normal success.'],
      ['Methodical Elimination', 'S', 'Melee weapons: Accurate 1, or Accurate 2 when retaliating or after little movement.'],
      ['Command Underlings', 'S', 'Free Dash actions near the Cryptek or near the Apprentek.'],
      ['Cortical Control', 'F', 'A SUPPORT action of the Cryptek or Apprentek has no limit of distance.'],
      ['Reanimated Function', 'F', 'A Reanimation marker counts as an operative with APL 1 for the control of markers.'],
      ['Living Lightning', 'F', 'The tesla carbine of an Immortal has Blast 2".'],
      ['Dimensional Ambush', 'F', 'A Deathmark goes on Guard with a Conceal order.'],
    ],
    eq: [
      ['Magnification Conduits', 'Once per Turning Point, any friendly operative except a Plasmacyte can be used for Magnify.'],
      ['Phase Shifter', 'Once per Turning Point, Piercing is 1 lower when an enemy shoots at the Cryptek.', { tp: 1 }],
      ['Tesseract Cube', 'In the Ready step, a D6 of 4+ gives 1CP, up to 2CP in the battle. On a 1 it cannot be used any more.'],
      ['Tesla Weave', 'Once per Turning Point, an enemy operative that ends a Charge within control range of your operatives suffers D3+1 damage.', { tp: 1 }],
    ],
  },
  tokens: [
    { k: 'hkcm', n: 'Chronometron', t: 'Weapons that shoot at it have 1 less Atk.', sym: 'CM', col: '#7fd8ff', on: 'own', c: 'A', kw: 'ta|hierotek-circle|hkch|3', get: (s, o) => (lstE(s, 'hkcm') === o.id ? 1 : 0) },
    { k: 'hkrm', n: 'Reinforce Metal', t: 'Attack dice that inflict 3 or more damage inflict 1 less on it.', sym: 'shield', col: '#7dffa8', on: 'own', c: 'A', kw: 'ta|hierotek-circle|hkte|3', get: (s, o) => (lstE(s, 'hkrm') === o.id ? 1 : 0) },
    { k: 'hkaw', n: 'Augment Weapon', t: 'One of its weapons has two additional weapon rules.', sym: 'blade', col: '#7dffa8', on: 'own', c: 'A', kw: 'ta|hierotek-circle|hkte|2', get: (s, o) => (lstE(s, 'hkaw') === o.id ? 1 : 0) },
    { k: 'hkns', n: 'Nightmare Shroud', t: 'Enemy operatives within 4" of it cannot re-roll attack dice, and only their results of 6 are critical successes.', sym: 'skull', col: '#c79bff', on: 'own', c: 'A', kw: 'ta|hierotek-circle|hkps|2', get: (s, o) => (lstE(s, 'hkns') === o.id ? 1 : 0) },
    { k: 'hkmv', n: 'Multi-dimensional Vision', t: 'Enemy operatives cannot be obscured when it is shooting, until its next activation.', sym: 'eye', col: '#7dffa8', on: 'own', op: ['hkdm'], c: 'A', ab: 1, act: 1, kw: 'ta|hierotek-circle|hkdm|1' },
    { k: 'hkts', n: 'Timesplinter', t: 'Not again before the next Turning Point.', sym: 'TS', col: '#7fd8ff', on: 'own', used: 1, c: 'A', kw: 'ta|hierotek-circle|hkch|1', get: (s, o) => (teamTok(s, o) && hkTP(s, 'hkts') ? 1 : 0) },
    { k: 'hkcr', n: 'Canoptek Repair', t: 'Not again before the next Turning Point.', sym: 'cross', col: '#7dffa8', on: 'own', used: 1, c: 'A', kw: 'ta|hierotek-circle|hkte|1', get: (s, o) => (teamTok(s, o) && hkTP(s, 'hkcr') ? 1 : 0) },
    { k: 'hkmd', n: 'Madness', t: 'Before it is activated, the other player can roll a D6: with at least its APL it cannot be activated now.', sym: 'eye', col: '#c79bff', on: 'foe', bad: 1, c: 'A', kw: 'ta|hierotek-circle|hkps|3', get: (s, o) => (lstOn('hkvm', o) ? 1 : 0) },
    { k: 'hkdt', n: 'Deathmarked', t: 'The ranged weapons of the Deathmarks have Seek against it.', sym: 'aim', col: '#7dffa8', on: 'foe', bad: 1, c: 'A', kw: 'ta|hierotek-circle|hkdm|0' },
    { k: 'hkmc', n: 'Magnification Conduits', t: 'Used in this Turning Point.', sym: 'MC', col: '#9fd0ff', on: 'own', used: 1, c: 'E', get: (s, o) => (teamTok(s, o) && hkTP(s, 'hkmc') ? 1 : 0) },
    { k: 'hktc', n: 'Tesseract Cube', t: 'It cannot be used any more in this battle.', sym: 'crate', col: '#7dffa8', on: 'own', used: 1, c: 'E', get: (s, o) => (teamTok(s, o) && hkCube(s).off ? 1 : 0) },
    eqTok('hkpsh', 'Phase Shifter', 'PS', '#b8e0ff'),
    eqTok('hktw', 'Tesla Weave', 'TW', '#7dffa8'),
  ],
  markers: [0, 1, 2, 3, 4, 5, 6, 7]
    .map(i =>
      hkMk('hkr' + i, 'Reanimation marker', 'Reanim.', 'Its operative can come back in the Ready step, or with the Plasmacyte Reanimator.', {
        sym: 'atom',
        col: '#7dffa8',
        r: 3,
        h: 'within control range of the incapacitated operative',
        on: s => !!((g() || { ops: [] }).ops[s] || [])[i] && !!g().ops[s][i].hkR,
        nf: s => {
          const o = g().ops[s][i],
            f = hkFun(s) === o.id;
          return { n: `Reanimation marker: ${o.name}${f ? ' (counts as APL 1)' : ''}` };
        },
        info: 'tf|hierotek-circle|0',
      }),
    )
    .concat([
      hkMk('hkdp', 'Despair marker', 'Despair', 'Enemy operatives within 2": Pick Up Marker and mission actions cost 1 additional AP, and their total APL counts as 1 lower for the control of markers.', { sym: 'skull', col: '#c79bff', r: 2, h: 'visible to the operative, or on Vantage terrain of a visible terrain feature', on: s => !!lstE(s, 'hkhd'), info: 'ta|hierotek-circle|hkps|1' }),
      hkMk('hknm', 'Countertemporal Nanomine marker', 'Nanomine', 'The Move stat of enemy operatives within 4" of it is 2" lower.', { sym: 'mine', col: '#7fd8ff', r: 4, h: 'visible to and within 8" of the operative, or within 8" on Vantage terrain of a visible terrain feature', on: s => !!lstE(s, 'hkcn'), info: 'ta|hierotek-circle|hkch|2' }),
    ]),
  PLOYX: {
    'Relentless Onslaught': { k: 'Balanced when shooting within 8".', e: ['Until the end of the TP, when one of your operatives is shooting a target within 8" of it, its ranged weapons have Balanced.', 'With Magnify this distance is still measured from the operative that shoots.'], m: 's', r: 'a', dn: 'Balanced against a target within 8".' },
    'Undying Androids': { k: 'One normal save when there are no cover saves.', e: ['Until the end of the TP, when an operative is shooting one of your operatives and you cannot retain any cover saves: one defence dice is retained as a normal success without rolling it.'], m: 's', r: 'd', dn: 'One defence dice is a normal success if there is no cover save.' },
    'Methodical Elimination': {
      k: 'Melee weapons have Accurate 1, often Accurate 2.',
      e: ['Until the end of the TP, the melee weapons of your operatives have Accurate 1.', 'Accurate 2 instead when it is retaliating, or fighting in an activation in which it has not moved more than its Move stat.'],
      m: 'f',
      r: 'ad',
      dn: 'Accurate 1, or Accurate 2 under its conditions.',
    },
    'Command Underlings': {
      k: 'Free Dash actions near the Cryptek or the Apprentek.',
      e: ['SUPPORT. Select one of the two. The operatives perform their free Dash actions at once, in any order.'],
      ch: [
        ['Cryptek', 'Each other friendly operative visible to and within 6" of your Cryptek can perform a free Dash action now.'],
        ['Apprentek', 'Each other friendly operative, except the Cryptek, visible to and within 3" of your Apprentek can perform a free Dash action now.'],
      ],
    },
    'Cortical Control': { k: 'A SUPPORT action without a limit of distance.', w: 'When your Cryptek or Apprentek performs a unique action with SUPPORT.', e: ['Until the end of that action, the other friendly operative only has to be visible, at any distance.'] },
    'Reanimated Function': { k: 'A Reanimation marker counts as an operative with APL 1.', w: 'When control of a marker is determined.', e: ['Select one of your Reanimation markers.', 'Until the start of the next TP it counts as a friendly operative with an APL stat of 1 whenever control of a marker is determined. It has no effect on the Tac Op Martyrs.'] },
    'Living Lightning': { k: 'The tesla carbine has Blast 2".', w: 'When one of your Immortals performs the Shoot action with a tesla carbine.', e: ['Until the end of the action the weapon has Blast 2" and Devastating 1 without the 2".', 'The tracker offers it as a profile of its own.'] },
    'Dimensional Ambush': { k: 'A Deathmark can go on Guard with a Conceal order.', w: 'During the activation of one of your Deathmarks with a Conceal order.', e: ['In this activation it can perform the Guard action in every killzone and with its Conceal order.', 'When it interrupts with the free Shoot or Fight action, its order changes to Engage.'] },
  },
  MOM: {
    'Cortical Control': { at: 'act', if: (a, o) => (hkMind(o) ? '' : 'Only for your Cryptek or Apprentek') },
    'Reanimated Function': { at: 'any', if: s => (hkDown(s).length ? '' : 'No Reanimation marker in the killzone') },
    'Living Lightning': { at: 'act', if: (a, o) => (!HKIM.includes(o.tpl) || (loHas(o).length && !loHas(o).includes('Tesla carbine')) ? 'Only for an Immortal with a tesla carbine' : didAct(a, 'sht') ? 'It has already performed the Shoot action' : '') },
    'Dimensional Ambush': { at: 'act', if: (a, o) => (o.tpl !== 'hkdm' || a.ca || a.int ? 'Only in the activation of a Deathmark' : o.order !== 'C' ? 'Only with a Conceal order' : '') },
  },
  FEX: {
    'Magnification Conduits': ['Once per TP, when your Apprentek or Cryptek performs the Shoot action:', 'for this action, select another friendly operative (not a Plasmacyte) with an Engage order, visible to it and not within control range of an enemy operative. It can be used for Magnify.'],
    'Phase Shifter': ['Once per TP, when an operative is shooting your Cryptek, before the defence dice are rolled:', 'the value of Piercing is 1 lower for this attack. Piercing 1 is ignored.'],
    'Tesseract Cube': ['In each Ready step, if your Cryptek is in play, not within control range of an enemy operative and was not REANIMATED in this TP: you can roll a D6.', '4+: you gain 1CP. 1: it cannot be used any more. After 2CP it cannot be used any more either.'],
    'Tesla Weave': ['Once per TP, when an enemy operative ends the Charge action with your operatives within its control range:', 'it suffers D3+1 damage.'],
  },
  UACT: {
    hkch: [['hkic', 'Interstitial Command'], ['hkts', 'Timesplinter'], ['hkcn', 'Countertemporal Nanomine'], ['hkcm', 'Chronometron']],
    hkps: [['hkic', 'Interstitial Command'], ['hkhd', 'Harbinger of Despair'], ['hkns', 'Nightmare Shroud'], ['hkvm', 'Vision of Madness']],
    hkte: [['hkic', 'Interstitial Command'], ['hkcr', 'Canoptek Repair'], ['hkaw', 'Augment Weapon'], ['hkrm', 'Reinforce Metal']],
    hkds: [['hkid', 'Interstitial Command']],
    hkac: [['hkax', 'Accelerate']],
    hkre: [['hkr1', 'Reanimate'], ['hkr2', 'Reanimate, automatic']],
    hkdm: [['hkmv', 'Multi-dimensional Vision']],
  },
  UTX: {
    hkic: HKIC[1],
    hkid: 'SUPPORT. Another friendly operative (not Apprentek or Cryptek) visible to and within 6" of this operative performs a 1AP action for free at once, but not Accelerate. No more than 2" of movement, and no action that it has already performed in this Turning Point; it cannot perform the same action again in this Turning Point. Not when counteracting.',
    hkts: 'Another expended friendly operative visible to and within 5" of this operative is removed and set up again, visible to it and within 5" horizontally. Not in the first Turning Point, once per Turning Point for the kill team.',
    hkcn: 'Place your Countertemporal Nanomine marker visible to and within 8" of this operative, or within 8" on Vantage terrain of a visible terrain feature. The Move stat of enemy operatives within 4" of it is 2" lower. It stays until the next activation of this operative, until it is incapacitated or until this action is performed again.',
    hkcm: 'SUPPORT. One friendly operative visible to and within 6" of this operative: weapons that shoot at it have 1 less Atk. Until the next activation of this operative, until it is incapacitated or until this action is performed again.',
    hkhd: 'Place your Despair marker visible to this operative, or on Vantage terrain of a visible terrain feature. Enemy operatives within 2" of it: Pick Up Marker and mission actions cost 1 additional AP, and the total APL of the enemies that contest a marker counts as 1 lower. It stays until the next activation of this operative, until it is incapacitated or until this action is performed again.',
    hkns: 'Enemy operatives within 4" of this operative cannot re-roll attack dice when shooting, fighting or retaliating, and only results of 6 are critical successes. Until the next activation of this operative, until it is incapacitated or until this action is performed again.',
    hkvm: 'One enemy operative visible to this operative gains your Madness token. Before it is activated, you can roll a D6: with a result of at least its APL it cannot be activated now. Until it is activated, until the next activation of this operative, until this one is incapacitated or until this action is performed again.',
    hkcr: 'SUPPORT. One friendly operative visible to and within 6" of this operative regains up to D3+3 lost wounds. Once per Turning Point for the kill team.',
    hkaw: 'SUPPORT. One friendly operative visible to and within 6" of this operative: one weapon of its datacard has two of Lethal 5+, Rending, Saturate and Severe. Until the next activation of this operative, until it is incapacitated or until this action is performed again.',
    hkrm: 'SUPPORT. One friendly operative visible to and within 6" of this operative: attack dice that inflict 3 or more damage inflict 1 less on it. Until the next activation of this operative, until it is incapacitated or until this action is performed again.',
    hkax: 'One friendly Deathmark or Immortal visible to and within 6" of this operative: +1 APL until the end of its next activation.',
    hkr1: 'One of your Reanimation markers visible to and within 6" of this operative: on a D6 of 3+ its operative is REANIMATED, expended if it was already expended in this Turning Point.',
    hkr2: 'One of your Reanimation markers visible to and within 6" of this operative: for 1 additional AP its operative is REANIMATED without a dice, expended if it was already expended in this Turning Point.',
    hkmv: 'Until the start of its next activation, enemy operatives cannot be obscured when this operative is shooting.',
  },
  UAX: {
    hkic: { why: a => (a.ca && !a.int ? 'not when counteracting' : ''), to: (a, o) => hkUnder(a.s, o), do: (a, o, x) => hkCmd(a, x, 0) },
    hkid: { why: a => (a.ca && !a.int ? 'not when counteracting' : ''), to: (a, o) => hkUnder(a.s, o), do: (a, o, x) => hkCmd(a, x, 1) },
    hkts: {
      why: a => (g().tp < 2 ? 'not in the first Turning Point' : hkTP(a.s, 'hkts') ? 'once per Turning Point' : ''),
      to: (a, o) => ownOps(a.s).filter(x => x !== o && x.st === 'X'),
      do: (a, o, x) => (onceDo(a.s, 'hkts'), posMove(x), `${x.name} is set up again visible to it and within 5" horizontally`),
    },
    hkcn: { do: (a, o) => (lstCast(a, o, 'hkcn', o, ''), hkGone(a.s, 'hknm'), 'the Countertemporal Nanomine marker is placed') },
    hkcm: { to: a => ownOps(a.s), do: (a, o, x) => lstCast(a, o, 'hkcm', x, 'weapons that shoot at it have 1 less Atk') },
    hkhd: { do: (a, o) => (lstCast(a, o, 'hkhd', o, ''), hkGone(a.s, 'hkdp'), 'the Despair marker is placed') },
    hkns: { do: (a, o) => (lstCast(a, o, 'hkns', o, ''), 'enemy operatives within 4" cannot re-roll attack dice, and only their 6s are critical') },
    hkvm: { to: a => foeOps(a.s, a.ctrl), do: (a, o, x) => lstCast(a, o, 'hkvm', x, 'Madness token') },
    hkcr: {
      why: a => (hkTP(a.s, 'hkcr') ? 'once per Turning Point' : ownOps(a.s).some(x => x.w < x.mw) ? '' : 'nobody is wounded'),
      to: a => ownOps(a.s).filter(x => x.w < x.mw),
      do: (a, o, x) => (onceDo(a.s, 'hkcr'), d3Add(a, { k: 'hkcr', id: x.id, lab: `Canoptek Repair: ${x.name} regains up to D3+3 lost wounds` }), ''),
    },
    hkaw: { to: a => ownOps(a.s), do: (a, o, x) => (lstCast(a, o, 'hkaw', x, ''), abPend('tm', a.s, 'Augment Weapon', '', { tq: 'hkaw', op: x.id }), `${x.name}: select the weapon and two rules`) },
    hkrm: { to: a => ownOps(a.s), do: (a, o, x) => lstCast(a, o, 'hkrm', x, 'attack dice that inflict 3 or more damage inflict 1 less') },
    hkax: { to: a => ownOps(a.s).filter(x => x.tpl === 'hkdm' || HKIM.includes(x.tpl)), do: (a, o, x) => (aplUp(x, 'Accelerate'), `${x.name}: +1 APL until the end of its next activation`) },
    hkr1: {
      why: a => (a.acts.some(x => x[0] === 'ua:hkr2') ? 'already performed' : ''),
      to: a => hkDown(a.s),
      do: (a, o, x) => (d3Add(a, { k: 'hkr1', d: 6, id: x.id, lab: `Reanimate: ${x.name} comes back on a 3+` }), ''),
    },
    hkr2: {
      why: a => (a.ca ? 'only a 1AP action' : a.acts.some(x => x[0] === 'ua:hkr1') ? 'already performed' : ''),
      to: a => hkDown(a.s),
      do: (a, o, x) => (abPend('tm', a.s, 'Reanimation Protocols', '', { tq: 'hkor', op: x.id }), `${x.name} is REANIMATED`),
    },
    hkmv: { do: (a, o) => (tokUse(o, 'hkmv'), 'enemy operatives cannot be obscured when it is shooting') },
  },
  LASTACT: { 'Interstitial Command': { ploy: 1, live: 1, no: [], t: () => 'Any 1AP action that it has not performed in this Turning Point, a free Dash of Command Underlings included, with no more than 2" of movement. It cannot perform the same action again in this Turning Point.' } },
  HARM: { hktw: { n: 'Tesla Weave', i: 'fe|hierotek-circle|Tesla Weave', t: 'It suffers D3+1 damage.', who: 'foe', d: 3, p: 1, no: 'Cancel', off: p => onceSet(p.s, 'Tesla Weave', 0) } },
  rules: [
    { n: 'Magnify', m: 's', r: 'a', if: c => hkMag(c) && hkViews(c).length > 0, ask: c => `use the view of ${hkViews(c).map(o => o.name).join(' or ')} (Engage, visible, not within enemy control range); set cover and obscured as seen from there`, fx: { wr: { cea: 1 } } },
    { n: 'Magnification Conduits', k: 'hkmc', m: 's', r: 'a', eq: 1, per: 'tp', if: c => hkMag(c), ask: 'use the view of another friendly operative with Engage, not a Plasmacyte; set cover and obscured as seen from there', fx: { wr: { cea: 1 } } },
    { n: 'Relentless Onslaught', m: 's', r: 'a', ploy: 1, ask: 'the target is within 8" of it', fx: { wr: { bal: 1 } } },
    { n: 'Undying Androids', m: 's', r: 'd', ploy: 1, fx: { nc1: 1 } },
    { n: 'Methodical Elimination', m: 'f', r: 'ad', ploy: 1, fx: { wr: { acc: 1 } }, x: 'Accurate 1' },
    { n: 'Methodical Elimination', m: 'f', r: 'd', ploy: 1, fx: { wr: { acc: 1 } }, x: 'Accurate 2' },
    { n: 'Methodical Elimination', m: 'f', r: 'a', ploy: 1, if: c => hkSlow(c) === 1, fx: { wr: { acc: 1 } }, x: 'Accurate 2' },
    { n: 'Methodical Elimination', m: 'f', r: 'a', ploy: 1, if: c => hkSlow(c) === 2, ask: 'it has not moved more than its Move stat in this activation (Accurate 2)', fx: { wr: { acc: 1 } }, x: 'Accurate 2' },
    { n: 'Chronometron', m: 's', r: 'd', if: c => !!c.o && lstE(c.s, 'hkcm') === c.o.id, fx: { fatk: -1 } },
    { n: 'Reinforce Metal', m: 'sf', r: 'ad', if: c => !!c.o && lstE(c.s, 'hkrm') === c.o.id, fx: { less: [3, 1, 1] } },
    { n: 'Nightmare Shroud', m: 'f', r: 'ad', if: c => !!c.o && lstE(c.s, 'hkns') === c.o.id, fx: { norr: 1, only6: 1 } },
    { n: 'Nightmare Shroud', m: 'f', r: 'ad', if: c => !!lstE(c.s, 'hkns') && lstE(c.s, 'hkns') !== (c.o || {}).id, ask: c => hkShroud(c), fx: { norr: 1, only6: 1 } },
    { n: 'Nightmare Shroud', m: 's', r: 'd', if: c => !!lstE(c.s, 'hkns'), ask: c => hkShroud(c), fx: { norr: 1, only6: 1 } },
    { n: 'Deathmarked', m: 's', r: 'a', op: ['hkdm'], if: c => !!c.x && tokUsed(c.x, 'hkdt'), fx: { wr: { seek: 1 } } },
    { n: 'Multi-dimensional Vision', m: 's', r: 'a', op: ['hkdm'], if: c => tokUsed(c.o, 'hkmv'), fx: { noobs: 1 } },
    { n: 'Augment Weapon', m: 's', r: 'a', if: c => !!hkAug(c), fx: c => ({ wr: hkAug(c) || {} }) },
    { n: 'Augment Weapon', m: 'f', r: 'ad', if: c => !!hkAug(c), fx: c => ({ wr: hkAug(c) || {} }) },
    { n: 'Phase Shifter', m: 's', r: 'd', if: c => !!c.o && dFx('phs') === c.o.id, fx: { prcm: 1 } },
  ],
  FREEFX: {
    'Nightmare Shroud': [['s', 'd', { norr: 1, only6: 1 }], ['f', 'ad', { norr: 1, only6: 1 }]],
    'Methodical Elimination': { 'Accurate 1': [['f', 'ad', { wr: { acc: 1 } }]], 'Accurate 2': [['f', 'ad', { wr: { acc: 2 } }]] },
    'Augment Weapon': Object.fromEntries(Object.entries(HKAW).map(([k, [n, v]]) => [n, [['s', 'a', { wr: { [k]: v } }], ['f', 'ad', { wr: { [k]: v } }]]])),
    'Living Lightning': [['s', 'a', { wr: { blast: '2"' } }]],
    'hierotek-circle:Phase Shifter': [['s', 'd', { prcm: 1 }]],
  },
  btns: [
    { k: 'hknd', n: 'Countertemporal Nanomine', foe: 1, tog: 1, if: (a, o, s) => !!lstE(s, 'hkcn'), lab: 'Within 4" of the Nanomine marker: Move stat 2" lower' },
    { k: 'hkdn', n: 'Harbinger of Despair', foe: 1, tog: 1, if: (a, o, s) => !!lstE(s, 'hkhd') && !a.int, lab: 'Within 2" of the Despair marker: Pick Up Marker and mission actions cost 1 AP more' },
    {
      k: 'hktw',
      n: 'Tesla Weave',
      foe: 1,
      if: (a, o, s) => onceLeft(s, 'Tesla Weave') && (a.acts[a.acts.length - 1] || [''])[0] === 'chg' && ownOps(s).length > 0,
      lab: 'Tesla Weave: the Charge has ended within control range of your operatives, D3+1 damage',
      do: (a, o, v, s) => {
        onceSet(s, 'Tesla Weave', 1);
        harmAsk('hktw', s, null, { c: [a.s, a.id], fix: 1 });
      },
    },
  ],
  hints: [
    { n: 'Steadfast', op: HKIM, t: 'its APL can count as 3 for the control of a marker.' },
    { n: 'Cortical Control', if: a => a.hkcc, t: 'its next SUPPORT action only needs visibility, at any distance.' },
    { n: 'Living Lightning', if: a => a.hkll, t: 'shoot with the profile “Tesla carbine (Living Lightning)”.' },
    { n: 'Dimensional Ambush', if: a => a.hkda, t: 'it can perform the Guard action with its Conceal order.' },
    { n: 'Apprentek Assistance', op: ['hkap'], if: (a, o) => hkOne(o), t: 'it has performed its one unique action of the Cryptek in this Turning Point.' },
    { n: 'Harbinger of Despair', foe: 1, if: (a, o, s) => !!lstE(s, 'hkhd'), t: 'within 2" of the Despair marker the total APL of the enemies that contest a marker counts as 1 lower.' },
    { n: 'Reanimated Function', if: a => !!hkFun(a.s), t: a => `the Reanimation marker of ${(opAt(a.s, hkFun(a.s)) || {}).name} counts as an operative with APL 1 for the control of a marker.` },
  ],
  hooks: {
    cost: (a, k) => (k === 'hkr2' ? [2] : null),
    /* unique actions of the Cryptek for the Apprentek; Guard with Dimensional Ambush */
    uas: (s, o) => {
      const a = g() && g().act;
      if (!isHk(s)) return [];
      if (o.tpl === 'hkap') return UACT[(g().ops[s].find(x => HKCR.includes(x.tpl)) || {}).tpl] || [];
      return o.tpl === 'hkdm' && a && a.s === s && a.id == o.id && a.hkda ? [['grd', 'Guard']] : [];
    },
    actWhy: (a, o, k) => {
      if (!isHk(a.s) || !isTeamOp(o)) return '';
      if (a.int && a.int.n === 'Interstitial Command') {
        if (a.int.ds && k === 'ua:hkax') return 'not with the command of the Despotek';
        if (k === 'guard' || k === 'ua:grd') return '';
        if (hkDid(o).some(x => sameAct(x, k))) return 'already performed in this Turning Point';
      } else if (hkDid(o, 'hkI').some(x => sameAct(x, k))) return 'already performed with Interstitial Command';
      return o.tpl === 'hkap' && /^ua:/.test(k) && hkOne(o) && hkCU(k) ? 'one unique action of the Cryptek per Turning Point' : '';
    },
    did: (a, o, k) => {
      if (!isHk(a.s) || !isTeamOp(o)) return;
      hkNote(o, 'hkA', k);
      if (a.int && a.int.n === 'Interstitial Command') hkNote(o, 'hkI', k);
    },
    undid: (a, o, x) => {
      if (!isHk(a.s)) return;
      ['hkA', 'hkI'].forEach(f => {
        const l = hkDid(o, f),
          i = l.lastIndexOf(x[0]);
        if (i >= 0) o[f] = { tp: g().tp, l: l.filter((y, j) => j !== i) };
      });
    },
    less: (a, o, k, c) => (isHk(a.s) && k === 'fb' && HKPL.includes(o.tpl) ? [Math.max(0, c - 1)] : a.hkdn && LMRE.test(k) ? [c + 1] : null),
    mvDn: (s, o) => {
      const a = g().act;
      return a && a.hknd && a.s === s && a.id == o.id ? [['Countertemporal Nanomine', 2]] : [];
    },
    /* Scuttler */
    hide: c => (isHk(D().ds) && HKPL.includes((dOp(1) || {}).tpl) && c.tord === 'C' && c.cover !== 'none' && !c.near2 ? ['Scuttler', 'With a Conceal order and in cover it is never a valid target (except within 2")'] : null),
    wps: (s, o) => {
      const a = g() && g().act;
      return a && a.hkll && a.s === s && a.id == o.id ? [HKLL] : [];
    },
    wpWhy: (a, o, x) => (a.hkll && isHk(a.s) && x[0] === 'Tesla carbine' ? 'Living Lightning: select the other profile' : ''),
    ploy: (s, n, back, a) => hkPloy(s, n, back, a),
    d3: (a, o, q, r) => {
      const x = /^(hkcr|hkr1)$/.test(q.k) && opAt(a.s, q.id);
      if (!x) return false;
      if (q.k === 'hkcr') a.uaM = `Canoptek Repair: ${x.name} regains ${heal(x, r + 3)} wounds`;
      else {
        a.uaM = `Reanimate: ${r}, ${x.name} ${r > 2 ? 'is REANIMATED' : 'stays incapacitated, the marker stays, too'}`;
        if (r > 2) abPend('tm', a.s, 'Reanimation Protocols', '', { tq: 'hkor', op: x.id });
      }
      log(a.uaM);
      return true;
    },
    shot: (att, o, as, ds, A, X, t) => {
      if (t && isHk(as) && att && att.tpl === 'hkdm' && !t.more && ds !== as && !t.hkdt) t.hkdt = [ds, o.id];
    },
    fired: (a, d, t) => {
      const o = t.hkdt && opAt(...t.hkdt);
      if (o && !o.inc) tokUse(o, 'hkdt');
    },
    inc: (s, o) => hkInc(s, o),
    uninc: (s, o) => {
      if (!o.hkR) return;
      delete o.hkR0;
      hkClear(s, o);
    },
    ready: () => [0, 1].filter(s => isHk(s) && !gbNpo(s)).forEach(hkReady),
    rd: s => hkRd(s),
    start: (a, o) => {
      if (!isTeamOp(o) || !isHk(a.s) || a.ca || a.int) return hkStart(a, o);
      if (o.tok) delete o.tok.hkmv;
      hkStart(a, o);
    },
    unact: (a, o) => {
      if (a.hkV0) g().hkV = a.hkV0;
    },
    pickQ: t => hkMadHtml(t),
    pickWhy: (s, o) => hkMadWhy(s, o),
    pend: (p, i) => hkPend(p, i),
    pendDo: (p, t) => hkPendDo(p, t.dataset.v),
    click: (k, t) => hkClick(k, t),
  },
});
/* ================= CODE ================= */
/* G.lst (rules/shared-abilities): hkcm Chronometron, hkcn Nanomine, hkhd Despair, hkns Nightmare Shroud, hkvm Vision of Madness, hkaw Augment Weapon { w weapon, r [two rules] }, hkrm Reinforce Metal;
   o.hkR = its Reanimation marker is in the killzone;   o.hkR0 = it had its marker (once per battle);   o.hkT = Turning Point in which it was REANIMATED;
   o.hkA, o.hkI = { tp, l } actions performed in this Turning Point, those with Interstitial Command;   G.hkF[s] = { tp, id } Reanimated Function;   G.hkC[s] = { n CP, off } Tesseract Cube;
   G.hkQ[s] = { tp, lm operatives for Living Metal, one 1 = one dice after the other, t result, ids markers, re [{ id, pk, r, o }] rolls, tc 1 = Cube possible } the Ready step;
   G.hkV = { id, ok | no } dice of Vision of Madness;   a.hkcc, a.hkll, a.hkda = Cortical Control, Living Lightning, Dimensional Ambush;   a.hknd, a.hkdn = near the Nanomine, the Despair marker */
const isHk = s => isT(s, 'hierotek-circle');
const hkMind = o => o.tpl === 'hkap' || HKCR.includes(o.tpl);
const hkTP = (s, k) => !!g() && onceTP(s, k) === g().tp;
const hkCube = s => ((g() || {}).hkC || [])[s] || { n: 0, off: 0 };
const hkDown = s => g().ops[s].filter(o => o.inc && o.hkR);
const hkFun = s => {
  const f = ((g() || {}).hkF || [])[s],
    o = f && f.tp === g().tp && opAt(s, f.id);
  return o && o.hkR ? o.id : '';
};
/* ---------- dice ---------- */
const hkMag = c => (c.w.x || []).some(x => /^Magnify/.test(x));
const hkViews = c => ownOps(c.s).filter(o => o !== c.o && hkMind(o) && o.order === 'E');
const hkShroud = c => `the enemy operative is within 4" of ${(opAt(c.s, lstE(c.s, 'hkns')) || {}).name}`;
/* 1 = it cannot have moved more than its Move stat, 2 = perhaps, 0 = counteraction, that is no activation */
const hkSlow = c => (!c.a || (c.a.ca && !c.a.int) ? 0 : didAct(c.a, 'chg') || c.a.acts.filter(x => /^(rep|dash|fb|free)$/.test(x[0])).length > 1 ? 2 : 1);
const hkAug = c => {
  const x = lstX(c.s, 'hkaw');
  return x && x.r && c.o && x.id === c.o.id && (c.w.n || '').startsWith(x.w) ? Object.fromEntries(x.r.map(k => [k, HKAW[k][1]])) : null;
};
/* ---------- actions performed in this Turning Point ---------- */
const hkDid = (o, f = 'hkA') => (o[f] && o[f].tp === g().tp ? o[f].l : []);
const hkNote = (o, f, k) => (o[f] = { tp: g().tp, l: hkDid(o, f).concat(k) });
const hkCU = k => HKCR.some(c => UACT[c].some(u => 'ua:' + u[0] === k));
const hkOne = o => hkDid(o).some(hkCU);
const hkUnder = (s, o) => ownOps(s).filter(x => x !== o && !hkMind(x));
function hkCmd(a, x, ds) {
  tmFree(a.s, x, 'Interstitial Command', { ds });
  return `free 1AP action of ${x.name}`;
}
/* the marker on the map has to be placed again */
const hkGone = (s, k) => tmkGet(s, k) && plSet(s, k, null);
function hkPloy(s, n, back, a) {
  const G = g();
  if (!isHk(s)) return;
  if (a && n === 'Cortical Control') a.hkcc = back ? 0 : 1;
  if (a && n === 'Living Lightning') a.hkll = back ? 0 : 1;
  if (a && n === 'Dimensional Ambush') a.hkda = back ? 0 : 1;
  if (n !== 'Reanimated Function') return;
  G.hkF = G.hkF || [0, 0];
  const L = hkDown(s);
  if (back) {
    G.hkF[s] = 0;
    G.pend = (G.pend || []).filter(p => p.tq !== 'hkfn');
  } else if (L.length === 1) G.hkF[s] = { tp: G.tp, id: L[0].id };
  else abPend('tm', s, n, '', { tq: 'hkfn' });
}
/* ---------- Reanimation Protocols ---------- */
function hkInc(s, o) {
  const G = g(),
    a = G.act;
  if (!isHk(s) || !isTeamOp(o) || gbNpo(s)) return;
  if (a && a.s === s && a.id == o.id && !a.ca) o.st = 'X';
  const no = o.noRea;
  delete o.noRea;
  if (o.hkR0 || no) return;
  o.hkR0 = o.hkR = 1;
  /* its tokens and effects end */
  o.tok = (o.tok || {}).carry ? { carry: 1 } : {};
  ['ape', 'incv', 'incvN', 'incvA', 'scr', 'grd', 'ammoTP'].forEach(k => delete o[k]);
  log(`${o.name}: Reanimation marker placed`);
}
function hkClear(s, o) {
  delete o.hkR;
  hkGone(s, 'hkr' + g().ops[s].indexOf(o));
}
/* x = also expended if it was */
function hkUp(s, o, ord, x) {
  hkClear(s, o);
  Object.assign(o, { inc: false, w: 1, iq: 0, order: ord, hkT: g().tp });
  if (!x) o.ca = false;
  o.st = x && o.st === 'X' ? 'X' : 'R';
  posMove(o);
  log(`${o.name} is REANIMATED: 1 wound, ${ORDN[ord]}, ${o.st === 'R' ? 'ready' : 'expended'}`);
}
/* ---------- Ready step ---------- */
function hkReady(s) {
  const G = g();
  (G.hkQ = G.hkQ || [0, 0])[s] = {
    tp: G.tp,
    lm: ownOps(s).filter(o => o.w < o.mw).map(o => o.id),
    ids: hkDown(s).map(o => o.id),
    re: [],
    tc: eqHas(s, 'Tesseract Cube') && !hkCube(s).off && !!opTpl(s, ...HKCR) ? 1 : 0,
  };
}
function hkRd(s) {
  const G = g(),
    Q = (G.hkQ || [])[s],
    RP = 'Reanimation Protocols';
  if (!isHk(s) || !Q || Q.tp !== G.tp) return [];
  const L = [],
    nm = id => (opAt(s, id) || {}).name;
  if (Q.lm.length) {
    const n = 'Living Metal',
      info = 'tf|hierotek-circle|2';
    L.push({
      k: 'hklm' + s,
      s,
      n,
      info,
      h: B => `<h4 class="ask">${askBy(s)}: each wounded operative regains up to D3+1 lost wounds</h4><p class="sm">${esc(Q.lm.map(nm).join(', '))}</p><div class="acts">${B('r', '🎲 Roll for all of them')}${B('m', 'Real dice, one after the other')}</div>`,
      val: v => (v === 'm' ? 'one after the other' : Q.t),
      do: v => {
        if (v === 'm') Q.one = 1;
        else {
          Q.t = Q.lm.map(id => `${nm(id)} +${heal(opAt(s, id), d3() + 1)}`).join(', ');
          log(`${pname(s)}: ${n}, ${Q.t}`);
        }
        return v;
      },
    });
    if (Q.one) Q.lm.forEach(id => L.push(rdDie(s, { k: 'hkl' + id, n: `${n}: ${nm(id)}`, info, die: 3, t: 'It regains the result + 1 lost wounds.', say: r => `${r} + 1`, do: r => void heal(opAt(s, id), r + 1) })));
  }
  const info = 'tf|hierotek-circle|0',
    roll = (j, id) =>
      Object.assign(rdDie(s, { k: 'hkrr' + j, n: RP, info, die: 6, t: `${nm(id)}: on a 3+ it is REANIMATED. On a 1-2 the marker stays, and you go on with the next one.`, say: r => `${nm(id)}, ${r}${r > 2 ? ': REANIMATED' : ': the marker stays'}`, do: r => void ((Q.re[j] = Q.re[j] || { id }).r = r) })),
    left = () => Q.ids.filter(id => !Q.re.some(e => e.id === id));
  Q.re.forEach((e, j) => {
    if (e.pk) L.push(hkPickQ(s, Q, j, left()));
    L.push(roll(j, e.id));
    if (e.r > 2)
      L.push({
        k: 'hkro' + j + s,
        s,
        n: RP,
        info,
        h: B => `<h4 class="ask">${askBy(s)}: set up ${esc(nm(e.id))}. With which order?</h4><p class="sm">Within 3" of its Reanimation marker, not within control range of an enemy operative. It has 1 wound and is ready.</p><div class="acts">${B('E', ORDN.E)}${B('C', ORDN.C)}${B('no', 'There is no place for it')}</div>`,
        val: v => `${nm(e.id)}: ${v === 'no' ? 'no place, the marker stays' : ORDN[v]}`,
        do: v => {
          e.o = v;
          if (v !== 'no') hkUp(s, opAt(s, e.id), v);
          return v;
        },
      });
  });
  const e = Q.re[Q.re.length - 1],
    busy = e && (!e.r || (e.r > 2 && !e.o)),
    stop = e && e.r > 2 && e.o && e.o !== 'no',
    M = left();
  if (!busy && !stop && M.length) L.push(M.length > 1 ? hkPickQ(s, Q, Q.re.length, M) : roll(Q.re.length, M[0]));
  if (Q.tc)
    L.push(
      rdDie(s, {
        k: 'hktc',
        n: 'Tesseract Cube',
        info: 'fe|hierotek-circle|Tesseract Cube',
        die: 6,
        t: `Only if your Cryptek is not within control range of an enemy operative. 4+: 1CP (${hkCube(s).n} of 2 so far). 1: it cannot be used any more.`,
        no: 'Do not use it',
        say: r => (r > 3 ? `${r}, +1CP` : r === 1 ? '1, used up' : `${r}, no CP`),
        do: r => {
          const c = Object.assign({}, hkCube(s));
          if (r > 3) {
            c.n++;
            G.cp[s]++;
          }
          c.off = r === 1 || c.n > 1 ? 1 : 0;
          (G.hkC = G.hkC || [0, 0])[s] = c;
        },
      }),
    );
  return L;
}
const hkPickQ = (s, Q, j, M) => ({
  k: 'hkrp' + j + s,
  s,
  n: 'Reanimation Protocols',
  info: 'tf|hierotek-circle|0',
  h: B => `<h4 class="ask">${askBy(s)}: for which Reanimation marker do you roll ${j ? 'next' : 'first'}?</h4><div class="acts">${M.map(id => B(id, esc((opAt(s, id) || {}).name))).join('')}</div>`,
  val: v => (opAt(s, v) || {}).name,
  do: v => {
    const o = opAt(s, v);
    Q.re.push({ id: o.id, pk: 1 });
    return o.id;
  },
});
/* ---------- questions ---------- */
function hkPend(p, i) {
  const H = `<h3 style="color:${col(p.s)}">${esc(pname(p.s))}: ${esc(p.n)}${nib(p.n, p.s)}</h3>`,
    b = (v, t) => `<button data-a="f:pend" data-i="${i}" data-v="${esc(v)}">${t}</button>`,
    o = p.op != null && opAt(p.s, p.op);
  if (p.tq === 'hkor') return `${H}<h4 class="ask">Set up ${esc(o.name)}. With which order?</h4><p class="sm">Within 3" of its Reanimation marker, not within control range of an enemy operative. It has 1 wound${o.st === 'X' ? ' and is expended, because it already was' : ' and is ready'}.</p><div class="acts">${b('E', ORDN.E)}${b('C', ORDN.C)}${b('no', 'There is no place for it')}</div>`;
  if (p.tq === 'hkfn') return `${H}<h4 class="ask">Which Reanimation marker counts as an operative with APL 1?</h4><div class="acts">${hkDown(p.s).map(x => b(x.id, esc(x.name))).join('')}</div>`;
  if (p.tq !== 'hkaw') return '';
  if (!p.w) return `${H}<h4 class="ask">Which weapon of ${esc(o.name)}?</h4><div class="acts">${hkWps(p.s, o).map(n => b(n, esc(n))).join('')}</div>`;
  return `${H}<h4 class="ask">${esc(p.w)}: which two rules?</h4><div class="acts">${HKAW2.map(x => b(x.join(), x.map(k => HKAW[k][0]).join(' and '))).join('')}</div>`;
}
/* weapons of its datacard */
const hkWps = (s, o) => loWeapons(tplOf(s, o), o, tplOf(s, o).wp).map(x => x[0]);
function hkPendDo(p, v) {
  const G = g(),
    a = G.act,
    o = p.op != null && opAt(p.s, p.op),
    say = t => {
      if (a) a.uaM = `${p.n}: ${t}`;
      log(`${p.n}: ${t}`);
    };
  if (p.tq === 'hkor') {
    if (v === 'no') say(`no place for ${o.name}, the marker stays`);
    else hkUp(p.s, o, v, 1);
    return true;
  }
  if (p.tq === 'hkfn') {
    G.hkF[p.s] = { tp: G.tp, id: opAt(p.s, v).id };
    say(opAt(p.s, v).name);
    return true;
  }
  if (p.tq !== 'hkaw') return false;
  if (!p.w) {
    abPend('tm', p.s, p.n, '', { tq: 'hkaw', op: p.op, w: v });
    return true;
  }
  const x = lstX(p.s, 'hkaw'),
    r = v.split(',');
  if (x) Object.assign(x, { w: p.w, r });
  say(`${o.name}, ${p.w}: ${r.map(k => HKAW[k][0]).join(' and ')}`);
  return true;
}
/* ---------- Vision of Madness: asked while the other player selects an operative ---------- */
/* the player whose Madness token this operative has, -1 = none */
const hkMadBy = o => [0, 1].findIndex(s => isHk(s) && lstE(s, 'hkvm') === o.id);
/* the only one that can still be activated */
const hkSole = (t, o) => !ready(t).some(x => x !== o && !x.away && !scrWhy(t, x));
function hkMadWhy(t, o) {
  if (hkMadBy(o) < 0 || hkSole(t, o)) return '';
  const V = g().hkV;
  if (!V || V.id !== o.id) return 'Vision of Madness: first the D6 below';
  return V.no ? 'Vision of Madness: not in this activation' : '';
}
function hkMadHtml(t) {
  return (g().ops[t] || [])
    .filter(o => inKz(o) && hkMadBy(o) >= 0 && !hkSole(t, o) && (o.nem || o.st === 'R') && (!g().hkV || g().hkV.id !== o.id))
    .map(o => {
      const s = hkMadBy(o),
        b = (v, x, c) => `<button ${c || ''} data-a="f:hkvm" data-s="${s}" data-t="${t}" data-id="${esc(o.id)}" data-v="${v}">${x}</button>`;
      return `<div class="box" style="border-color:${col(s)}"><h3 style="color:${col(s)}">${esc(pname(s))}: Vision of Madness${nib('Vision of Madness', s)}</h3><p class="sm">Only when ${esc(pname(t))} wants to activate ${esc(o.name)}: with a D6 of ${aplOf(t, o)}+ it cannot be activated now.</p><div class="d3b">${b('r', '🎲 Roll D6', 'class="pri"')}<span class="sm mut">or real dice:</span>${[1, 2, 3, 4, 5, 6].map(v => b(v, v, 'class="mini"')).join('')}</div><div class="row">${b('n', 'Do not roll')}</div></div>`;
    })
    .join('');
}
function hkClick(k, t) {
  const G = g(),
    y = +t.dataset.t,
    o = k === 'hkvm' && !G.act && opAt(y, t.dataset.id),
    v = t.dataset.v;
  if (!o || hkMadBy(o) < 0) return false;
  push();
  const r = v === 'n' ? 0 : v === 'r' ? d6() : +v,
    n = aplOf(y, o),
    no = r && r >= n;
  G.hkV = { id: o.id, [no ? 'no' : 'ok']: 1 };
  if (r) {
    log(`Vision of Madness: ${o.name}, D6 = ${r}, ${no ? 'it cannot be activated now' : 'it can be activated'}`);
    toast(`D6 = ${r}: ${o.name} ${no ? 'cannot be activated now' : 'can be activated'}`);
  }
  return true;
}
/* an activation begins: the dice is over, and with it the token of this operative */
function hkStart(a, o) {
  const G = g();
  if (a.ca || a.int) return;
  if (G.hkV) {
    a.hkV0 = G.hkV;
    G.hkV = null;
  }
  const s = hkMadBy(o);
  if (s < 0) return;
  a.lst0 = a.lst0 || JSON.parse(JSON.stringify(G.lst));
  delete G.lst[s].hkvm;
}

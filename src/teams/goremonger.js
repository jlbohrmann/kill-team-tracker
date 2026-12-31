/* teams/goremonger: Goremongers: datacards, ploys, equipment, Gore Tank and what the app does with them */
const AP = ['Autopistol', 'R', 4, 4, 2, 3, 'Range 8"'];
addTeam('goremonger', {
  data: {
    arch: ['Seek & Destroy', 'Recon'],
    about: 'Fast melee fighters of Khorne. They fill their Gore Tanks by killing nearby and spend the blood on healing, speed and extra attacks.',
    size: 8,
    def: { cap8: 1 },
    gore: 1,
    sel: '1 Blood Herald and 7 from Aspirant, Bloodtaker, Impaler, Inciter, Skullclaimer, Stalker. Other than Aspirants, each only once.',
    ops: [
      {
        k: 'her',
        n: 'Blood Herald',
        apl: 2,
        mv: 7,
        sv: 5,
        w: 11,
        base: 32,
        lead: 1,
        wp: [
          ['Icon of Khorne', 'R', 4, 2, 4, 4, 'Range 8", Saturate'],
          ['Chainblade', 'M', 4, 3, 4, 5, 'Rending'],
        ],
        ab: [
          ["Khorne's Favour", 'Once during each of this operative\'s activations, before or after it performs an action, if its Gore Tank is empty, you can increase it.'],
          ['Impending Apotheosis', 'Once per battle, when an attack dice inflicts Normal Dmg on this operative, you can ignore that damage.'],
        ],
      },
      {
        k: 'asp',
        n: 'Aspirant',
        apl: 2,
        mv: 7,
        sv: 5,
        w: 10,
        base: 32,
        multi: 1,
        wp: [AP, ['Chainglaive', 'M', 4, 3, 4, 5, 'Rending']],
        ab: [
          [
            'Obsessive Bloodlust',
            'Once per Turning Point, when a friendly operative with this rule ends the Fight action and is no longer within control range of enemy operatives, it can immediately perform a free Charge action of no more than 2", even if it has already charged this activation. This doesn\'t prevent it from performing Charge, Dash or Reposition afterwards in that activation.',
          ],
        ],
      },
      {
        k: 'bt',
        n: 'Bloodtaker',
        apl: 2,
        mv: 7,
        sv: 5,
        w: 10,
        base: 32,
        wp: [AP, ['Ritual blade', 'M', 4, 3, 3, 5, 'Ritual']],
        ab: [
          ['Ritual', 'Weapon rule of the ritual blade: the first time in each sequence that you inflict damage with it on an operative within this operative\'s control range, you can increase this operative\'s Gore Tank. This is in addition to the increase for incapacitating an operative.'],
          ['Transfusion Ritual (1AP)', 'Decrease this operative\'s Gore Tank to increase the Gore Tank of one other friendly Goremonger within 8" of it. Not while within control range of an enemy operative, and not if its Gore Tank is empty.'],
        ],
      },
      {
        k: 'imp',
        n: 'Impaler',
        apl: 2,
        mv: 7,
        sv: 5,
        w: 10,
        base: 32,
        wp: [
          AP,
          ['Fleshskewer (ranged)', 'R', 4, 3, 4, 5, 'Range 8", Piercing Crits 1, Stun, Drag'],
          ['Fleshskewer (stab)', 'M', 4, 3, 3, 4, ''],
        ],
        ab: [
          [
            'Drag',
            'Weapon rule of the ranged fleshskewer. At the start of the Resolve Attack Dice step, before inflicting damage, you can move the target up to x", where x is your number of unblocked successes multiplied by 2. It must end as close as possible to this operative for the distance you choose. Move in straight-line increments, each rounded up to the nearest inch; ignore vertical distance when it drops. Then you can discard any of your unblocked successes.',
          ],
          ['Gore-Fuel (1AP)', 'Decrease this operative\'s Gore Tank. Until it uses any profile of its fleshskewer, all profiles of it have the Severe weapon rule. Not while within control range of an enemy operative, and not if its Gore Tank is empty.'],
        ],
      },
      {
        k: 'inc',
        n: 'Inciter',
        apl: 2,
        mv: 7,
        sv: 5,
        w: 10,
        base: 32,
        wp: [
          ['Dual autopistols (focused)', 'R', 4, 3, 2, 2, 'Range 8", Ceaseless, Devastating 1, Rending'],
          ['Dual autopistols (point-blank)', 'M', 4, 3, 3, 4, 'Ceaseless, Rending'],
        ],
        ab: [
          ['Dash and Spray (1AP)', 'Perform a free Dash action and a free Shoot action, in any order. Only dual autopistols (focused) can be selected for that Shoot action. Not with a Conceal order and not while within control range of an enemy operative.'],
          ['Incite the Hunt', 'Whenever this operative incapacitates an enemy operative from more than 2" away, before that enemy operative is removed, you can increase the Gore Tank of one friendly Goremonger within 8" of it.'],
          ['Bleeding', 'Whenever this operative damages an enemy operative with either profile of its dual autopistols but doesn\'t incapacitate it, that enemy operative gains one of your Bleeding tokens. During a friendly Goremonger\'s activation or counteraction, before or after an action, if it is within 8" of an enemy operative with a Bleeding token, you can remove the token to increase that Goremonger\'s Gore Tank.'],
        ],
      },
      {
        k: 'sk',
        n: 'Skullclaimer',
        apl: 2,
        mv: 7,
        sv: 5,
        w: 10,
        base: 32,
        wp: [AP, ['Great chainaxe', 'M', 4, 3, 5, 6, 'Brutal']],
        ab: [
          ['Brutish', 'Whenever an attack dice would inflict Critical Dmg on this operative, you can choose for it to inflict Normal Dmg instead.'],
          ['Claim Skull', 'Once per Turning Point, if this operative incapacitates an enemy operative with its great chainaxe, you gain 1CP.'],
        ],
      },
      {
        k: 'st',
        n: 'Stalker',
        apl: 2,
        mv: 7,
        sv: 5,
        w: 10,
        base: 32,
        wp: [AP, ['Pickrippers', 'M', 4, 3, 4, 5, 'Rending']],
        ab: [
          ['Climbing Picks', 'Whenever this operative is climbing up, you can treat the vertical distance as 2", however far it actually climbs.'],
          ['Rooftop Stalker', 'This operative\'s melee weapons have Relentless in two cases: when it fights during an activation in which it dropped from Vantage terrain at least 2" higher than the killzone floor, or when it fights against an enemy operative that is on such Vantage terrain.'],
        ],
      },
    ],
    fac: [
      ['Runes of Khorne', 'Each friendly Goremonger cannot lose more than 8 wounds per Shoot action.'],
      [
        'Gore Tanks',
        'Each friendly Goremonger has a Gore Tank with three levels: full, half, empty. It starts the battle at half. Whenever a friendly Goremonger incapacitates an operative within its control range, or visible to and within 2" of it, you can increase its Gore Tank by one level. Whenever it uses a Sanguavitae rule, its Gore Tank decreases by one level.',
      ],
      [
        'Sanguavitae',
        'Each of these rules decreases the Gore Tank by one level. Rejuvenate: regain D3+1 lost wounds. Mania: +1 APL until the start of the next activation. Fury: two Fight actions this activation, the second one free. Rake: after its Charge move, inflict D3 damage on one enemy operative within control range. Surge: +1" Move for this Charge or Reposition. Rage: +1 Atk for melee weapons for this Fight action. The same rule no more than once and no more than two rules per activation or counteraction; not Mania and Fury in the same activation. Mania, Fury and Rake cannot be used when counteracting.',
      ],
    ],
    ploys: [
      ['Enhanced Violence', 'S', 'Melee weapons gain Balanced (half tank) or Relentless (full tank).'],
      ['Augmented Endurance', 'S', 'When being shot at, re-roll one (half) or any number (full) of defence dice.'],
      ['Gory Tenacity', 'S', 'Halve the first damage in melee (min. 2).'],
      ['Hunt for Blood', 'S', 'An operative with a Conceal order changes to Engage and performs a free Charge (max. 3").'],
      ['Unbridled Aggression', 'F', 'After a Charge, melee weapons gain Severe.'],
      ['Gorethirst', 'F', 'Counteract with an operative with a Conceal order (it becomes Engage; only Charge, Shoot or Fight).'],
      ['Destructive Demise', 'F', 'When incapacitated, inflict D3 (empty), D3+1 (half) or D3+2 (full) damage on a nearby enemy operative.'],
      ['Lacerate Flesh', 'F', 'With an empty tank: fill the tank, then at the end empty it or suffer D3 damage.'],
    ],
    eq: [
      [
        'Gory Totem',
        'Before the battle, place a Totem marker wholly within your territory (more than 2" from other markers, except the Cadaver). Enemy operatives within 3" of the marker cannot re-roll attack dice when shooting, fighting or retaliating.',
      ],
      [
        'Bloody Cadaver',
        'Before the battle, place a Cadaver marker wholly within your territory; Goremongers can pick it up. In the Ready step of each Strategy phase, the Gore Tank of the Goremonger controlling it increases (not while within control range of an enemy operative).',
      ],
      ['Chaos Sigil', "Once per Turning Point: a shooter's Piercing against Goremongers is worsened by 1.", { tp: 1 }],
      ['Wrist Chains', 'Once per Turning Point: use certain melee weapons to shoot at a range of 2".', { tp: 1, thr: ['Chainblade', 'Chainglaive', 'Great chainaxe', 'Pickrippers'] }],
    ],
  },
  tokens: [
    { k: 'gore', f: 'gore', n: 'Gore Tank', t: 'Sanguavitae rules decrease it by one level; incapacitating an operative close by can increase it.', sym: 'tank', col: '#ff5a4d', on: 'own', lv: ['empty', 'half', 'full'], start: 1, c: 'R', kw: 'kw|gore' },
    { k: 'bleed', n: 'Bleeding', t: 'a Goremonger within 8" can remove it to increase its Gore Tank', sym: 'drop', col: '#ff7d72', on: 'foe', c: 'A', bad: 1, ab: 1, kw: 'kw|bleed' },
    { k: 'skull', n: 'Claim Skull', t: 'It has gained 1CP. Not again before the next Turning Point.', sym: 'skull', col: '#ffb36b', on: 'own', op: ['sk'], used: 1, tp: 1, c: 'A', ab: 1 },
    { k: 'apo', f: 'ihU', n: 'Impending Apotheosis', t: 'No more damage can be ignored with it in this battle.', sym: 'shield', col: '#ffb36b', on: 'own', op: ['her'], used: 1, c: 'A', ab: 1 },
  ],
  markers: [
    { k: 'totem', n: 'Gory Totem', t: 'Enemy operatives within 3" cannot re-roll their attack dice when shooting, fighting or retaliating.', sym: 'skull', col: '#ff5a4d', eq: 'Gory Totem', set: 1, r: 3, c: 'own gap2', no: ['cadaver'], info: 'fe|goremonger|Gory Totem' },
    { k: 'cadaver', n: 'Bloody Cadaver', t: 'In each Ready step, the Gore Tank of one Goremonger that controls it can increase (not within control range of an enemy operative).', sym: 'drop', col: '#ff7d72', eq: 'Bloody Cadaver', set: 1, pick: 1, c: 'own gap2', no: ['totem'], info: 'fe|goremonger|Bloody Cadaver' },
  ],
  PLOYX: {
    'Enhanced Violence': {
      k: 'Melee weapons: Balanced with a half tank, Relentless with a full tank.',
      e: [
        "Until the end of the TP, your Goremongers' melee weapons have:",
        'Balanced with a half Gore Tank,',
        'Relentless with a full Gore Tank.',
      ],
      m: 'f',
      r: 'ad',
      dn: 'Gore Tank half: Balanced. Gore Tank full: Relentless.',
      ap: [
        ['f', 'ad', 'bal'],
        ['f', 'ad', 'rel'],
      ],
    },
    'Augmented Endurance': {
      k: 'Re-roll defence dice when being shot at: one with a half tank, any number with a full tank.',
      e: [
        'Until the end of the TP: when one of your Goremongers is shot at, you can re-roll one defence dice with a half Gore Tank, any number with a full tank.',
      ],
      m: 's',
      r: 'd',
      dn: 'Gore Tank half: re-roll one defence dice. Gore Tank full: any number (tap them in the result).',
    },
    'Gory Tenacity': {
      k: 'Halve the first enemy strike in melee (rounding up, minimum 2).',
      e: [
        'Until the end of the TP: when one of your Goremongers fights or retaliates, halve the damage of the first strike the enemy makes against it in that sequence. Round up, minimum 2.',
      ],
      m: 'f',
      r: 'ad',
      dn: 'Halve the damage of the first enemy strike (rounding up, minimum 2). Runes of Khorne additionally only apply when being shot at.',
    },
    'Hunt for Blood': {
      pick: 'hunt',
      k: 'A Goremonger changes to Engage and performs a free Charge (max. 3").',
      du: 'Immediately.',
      e: [
        'Select one of your Goremongers. If it has a Conceal order, change its order to Engage.',
        'It can then immediately perform a free Charge action, but moves no more than 3".',
      ],
    },
    'Unbridled Aggression': {
      k: 'After a Charge: melee weapons Severe.',
      w: 'A Goremonger fights during an activation in which it performed a Charge, at the end of the Roll Attack Dice step.',
      e: ['Until the end of the sequence, its melee weapons have Severe.'],
      m: 'f',
      r: 'a',
      dn: 'Charged: Severe.',
    },
    Gorethirst: {
      k: 'Counteract with a Goremonger that has a Conceal order: it changes to Engage and can only Charge, Shoot or Fight.',
      w: 'When you would counteract.',
      e: [
        'You can counteract with one friendly Goremonger that has a Conceal order.',
        'First its order changes to Engage, and it can only perform Charge, Shoot or Fight during this counteraction.',
      ],
    },
    'Destructive Demise': {
      k: 'When incapacitated: one enemy operative within its control range suffers D3 (tank empty), D3+1 (half) or D3+2 (full) damage.',
      w: 'When a Goremonger is incapacitated, before it is removed.',
      e: ['One enemy operative within its control range suffers damage based on its Gore Tank:', 'empty: D3', 'half: D3+1', 'full: D3+2'],
    },
    'Lacerate Flesh': {
      k: 'Empty tank: fill it, at the end empty it or suffer D3 damage.',
      w: 'When a Goremonger with an empty Gore Tank is activated or counteracts.',
      e: [
        'Increase its Gore Tank.',
        "At the end of the activation or counteraction, decrease it again. This doesn't count as Sanguavitae.",
        "If that isn't possible, it suffers D3 damage.",
      ],
    },
  },
  MOM: {
    'Unbridled Aggression': { at: 'roll2', by: 'a', m: 'f', if: a => (didAct(a, 'chg') ? '' : 'Only after a Charge in this activation') },
    Gorethirst: { at: 'ca' },
    'Destructive Demise': { at: 'inc', op: o => o.gore != null },
    'Lacerate Flesh': { at: 'start', if: (a, o) => (o.gore ? 'The Gore Tank is not empty' : '') },
  },
  PICK: {
    /* o.hfb = the Turning Point in which Hunt for Blood changed the order. It also charges */
    hunt: {
      fx: (o, off) => {
        posMove(o, off ? -1 : 1);
        if (off && o.hfb === g().tp) o.order = 'C';
        delete o.hfb;
        if (!off && o.order === 'C') Object.assign(o, { order: 'E', hfb: g().tp });
      },
    },
  },
  SPCOND: {
    'Enhanced Violence': (s, o) => (o.gore === 0 ? null : ''),
    'Augmented Endurance': (s, o) => (o.gore === 0 ? null : ''),
  },
  FEX: {
    'Gory Totem': [
      'Before the battle, place a Gory Totem marker wholly within your territory, more than 2" from other markers (except the Bloody Cadaver).',
      'When an enemy operative within 3" of the totem shoots, fights or retaliates, it cannot re-roll its attack dice.',
    ],
    'Bloody Cadaver': [
      'Before the battle, place a Bloody Cadaver marker wholly within your territory, more than 2" from other markers (except the Gory Totem). Your Goremongers can pick it up with Pick Up Marker.',
      'In the Ready step of each Strategy phase, the Gore Tank of a Goremonger controlling the marker increases, unless it is within enemy control range.',
    ],
    'Chaos Sigil': [
      'Once per TP, when one of your Goremongers is shot at, at the start of the Roll Defence Dice step.',
      "Until the end of the sequence, the weapon's Piercing is worsened by 1. Piercing 1 is removed entirely.",
    ],
    'Wrist Chains': [
      'Once per TP, when a Goremonger performs the Shoot action and selects a ranged weapon.',
      'Until the end of the action, Chainblade, Chainglaive, Great chainaxe (without Brutal) and Pickrippers count as ranged weapons with Range 2".',
      'If they have Balanced or Relentless from Enhanced Violence, they keep it as ranged weapons too.',
    ],
  },
  UACT: {
    bt: [['tra', 'Transfusion Ritual']],
    imp: [['gfu', 'Gore-Fuel']],
    inc: [['das', 'Dash and Spray']],
  },
  UTX: {
    tra: 'Decrease its own Gore Tank to increase the Gore Tank of one other friendly Goremonger within 8". Not within enemy control range.',
    gfu: 'Decrease its Gore Tank: all fleshskewer profiles have Severe until it uses the fleshskewer. Not within enemy control range.',
    das: 'A free Dash and a free Shoot action with dual autopistols (focused), in any order. Not with a Conceal order, not within enemy control range.',
  },
  HARM: {
    rake: {
      n: 'Rake',
      i: 'kw|sang',
      t: 'One enemy operative within its control range suffers D3 damage.',
      who: 'foe',
      d: 3,
      act: 1,
      hit: (p, s, o, r) => {
        const t = harmDo(p, s, o, r);
        frGoreKill(opAt(p.s, p.op), o, p.s);
        return t;
      },
      no: 'Do not use Rake',
      off: p => {
        const a = g().act;
        opAt(p.s, p.op).gore++;
        a.sgv = a.sgv.filter(x => x !== 'rak');
        a.sgvl = '';
      },
    },
    dest: { n: 'Destructive Demise', t: 'One enemy operative within its control range suffers D3 damage (Gore Tank empty), D3+1 (half) or D3+2 (full).', who: 'foe', d: 3, p: p => p.lv || 0 },
  },
  XR: {
    Ritual: 'The first time you inflict damage in the sequence, you can increase this operative\'s Gore Tank.',
    Drag: 'Before damage, move the target up to 2" per unblocked success towards this operative, as close as possible.',
  },
  FREEFX: {
    'Runes of Khorne': [['s', 'd', { cap8: 1 }]],
    Rage: [['f', 'ad', { atk: 1 }]],
    'Enhanced Violence': { 'half tank': [['f', 'ad', { wr: { bal: 1 } }]], 'full tank': [['f', 'ad', { wr: { rel: 1 } }]] },
    'Augmented Endurance': { 'half tank': [['s', 'd', { rr: ['aeh', 'one'] }]], 'full tank': [['s', 'd', { rr: ['aef', 'any'] }]] },
    'Gory Tenacity': [['f', 'ad', { 'ploy:Gory Tenacity': 1 }]],
    'Gory Totem': [['s', 'd', { norr: 1 }], ['f', 'ad', { norr: 1 }]],
    'Chaos Sigil': [['s', 'd', { sig: 1 }]],
    'Impending Apotheosis': [['s', 'd', { ih: 1 }], ['f', 'ad', { ih: 1 }]],
    Drag: [['s', 'a', { drag: 1 }]],
    'Gore-Fuel': [['s', 'a', { wr: { sev: 1 } }], ['f', 'ad', { wr: { sev: 1 } }]],
    Brutish: [['s', 'd', { 'op:sk': 1 }], ['f', 'ad', { 'op:sk': 1 }]],
    'Rooftop Stalker': [['f', 'a', { wr: { rel: 1 } }]],
  },
  hooks: {
    active: sangHtml,
    why: (a, o) => frWhy(a, o),
    slain: frGoreKill,
    options: rageHtml,
    rule: (side, o, k, w) => (k === 'sev' && goreFuel(o, w) ? 1 : 0),
    notes: (side, o, w) => [
      D().mode === 'fight' && !side && frRage() && ['Rage (Sanguavitae)', '+1 Atk for this Fight action'],
      goreFuel(o, w) && !w.r.sev && ['Gore-Fuel', 'Fleshskewer has Severe'],
    ].filter(Boolean),
    tick: (s, w, shoot) => (shoot && w && isT(s, 'goremonger') ? [['cap8', 'Runes of Khorne: max. 8 damage per shot']] : []),
    rd(s) {
      if (!isT(s, 'goremonger') || !eqHas(s, 'Bloody Cadaver')) return [];
      const R = (g().rd || {})[g().tp] || {},
        l = alive(s).filter(x => x.gore != null && (x.gore < 2 || R['cad' + s] === x.id));
      return l.length ? [{ k: 'cad' + s, s, n: 'Bloody Cadaver', info: 'fe|goremonger|Bloody Cadaver', l }] : [];
    },
  },
});
const SGV = [
  ['rej', 'Rejuvenate', 'Regain up to D3+1 lost wounds.', 1],
  ['man', 'Mania', '+1 APL until the start of its next activation.', 0],
  ['fur', 'Fury', 'Two Fight actions this activation, the second one is free.', 0],
  ['rak', 'Rake', 'When it finishes the Charge move, inflict D3 damage on one enemy operative within its control range.', 0],
  ['sur', 'Surge', '+1" Move for this Charge or Reposition action.', 1],
  ['rag', 'Rage', '+1 Atk for its melee weapons for this Fight action.', 1],
];
function sgvWhy(a, o, k) {
  const u = a.sgv || [];
  if (!o.gore) return 'Gore Tank empty';
  if (u.includes(k)) return 'Already used this activation';
  if (u.length >= 2) return 'Max. two per activation';
  if (a.ca && !SGV.find(x => x[0] === k)[3]) return 'Not during a counteraction';
  if ((k === 'man' && u.includes('fur')) || (k === 'fur' && u.includes('man')))
    return 'Mania and Fury cannot be used in the same activation';
  /* they belong to the move that was just made; a.obl = number of actions when Obsessive Bloodlust allowed a free Charge */
  const last = (a.acts[a.acts.length - 1] || [])[0];
  if (k === 'rak' && last !== 'chg' && !(a.obl && a.obl === a.acts.length)) return 'Right after the Charge action';
  if (k === 'sur' && !/^(chg|rep)$/.test(last)) return 'With the Charge or Reposition action';
  return '';
}
/* Sanguavitae rules that are impossible now, for the "Why not?" list */
const frWhy = (a, o) =>
  !isT(a.s, 'goremonger') || o.gore == null || !isTeamOp(o)
    ? []
    : SGV.map(([k, n]) => ({ k, n, c: 0, p: 'sv:', w: sgvWhy(a, o, k) })).filter(x => x.w);
function frGoreKill(k, v, s) {
  if (k && v && v.inc && !k.inc && isT(s, 'goremonger') && k.gore != null && k.gore < 2) {
    k.gore++;
    log(k.name + ': Gore Tank increases');
  }
}
function frRage() {
  const d = D(),
    a = frActOf();
  return d.mode === 'fight' && !!(a && a.rage);
}
/* the first strike against this side in a fight is halved */
const goryOn = side => ployDice(side, 'goremonger', 'Gory Tenacity');
/* Sanguavitae: the box in the activation, and Rage in the dice helper */
function sangHtml(a, o) {
  const s = a.s;
  let h = '';
  if (isT(s, 'goremonger') && o.gore != null) {
    const G = g(),
      bl = foeSides(s).flatMap(f => G.ops[f].filter(x => inKz(x) && x.tok && x.tok.bleed));
    const kf = o.tpl === 'her' && !a.ca;
    h += `<div class="box" style="margin-bottom:8px"><h3>Sanguavitae${ib('kw|sang', 'Sanguavitae explain')}</h3><p class="sm" style="margin:0 0 4px">${o.gore ? 'Each one decreases the Gore Tank by one level.' : 'The Gore Tank is empty.'}</p><div class="acts">${SGV.filter(x => !sgvWhy(a, o, x[0]))
      .map(([k, nm, tx]) => `<button data-a="f:sv" data-k="${k}" title="${esc(tx)}">${nm}</button>`)
      .join('')}${kf && !o.gore && !a.kf ? `<span class="pw"><button data-a="f:kf" title="Once per activation, if its Gore Tank is empty">Khorne’s Favour<i>Gore Tank +1</i></button>${nib('Khorne’s Favour', s)}</span>` : ''}${o.gore < 2 ? bl.map(x => `<span class="pw"><button data-a="f:bleed" data-id="${x.id}" title="Enemy operative within 8&quot; with a Bleeding token">Bleeding: ${esc(x.name)}<i>Gore Tank +1</i></button>${ib('kw|bleed', 'Bleeding explain')}</span>`).join('') : ''}</div><details class="sm"><summary>Effects</summary><ul class="rl">${SGV.map(x => `<li><b>${x[1]}:</b> ${esc(x[2])}</li>`).join('')}</ul></details><p class="hint">Each rule once per activation or counteraction, max. two, not Mania and Fury together. The tank increases when the operative incapacitates an operative within its control range, or visible to and within 2" of it. In melee the tracker counts this automatically.</p></div>`;
  }
  return h;
}
function rageHtml(w) {
  const d = D(),
    a = frActOf(),
    o = a && g().ops[a.s].find(x => x.id == a.id);
  if (w || noFac(w) || d.mode === 'shoot' || !isT(d.as, 'goremonger') || !o || o.gore == null || a.rage) return '';
  const why = sgvWhy(a, o, 'rag');
  return `<div class="row" style="margin-top:6px"><button data-a="f:sv" data-k="rag" ${why ? 'disabled' : ''} title="${esc(why)}">Use Rage (Gore Tank −1): +1 Atk</button></div>`;
}
const goreFuel = (o, w) => !!o && !!o.gf && /fleshskewer/i.test(w.n || '');

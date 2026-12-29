/* teams/wolf-scouts: Wolf Scouts: datacards, ploys, equipment; Elemental Storm (marker, box "wholly within your STORM"), Fenrisian Wolf, Cast the Runes, Call the Storm, Counterattack. Haywire Mine: rules/shared-abilities; Guard: rules/guard */
const WFCB = n => ['Combat blade', 'M', n, 3, 4, 5, ''],
  WFSC = ['wfpl', 'wffa', 'wffr', 'wfgu', 'wfhu', 'wfsk', 'wftr'],
  /* rules that apply while the operative is wholly within the STORM: one box for all of them, none for the active operative that is marked as such */
  WFIN = { key: 'wfst', kn: 'Elemental Storm', ask: c => (wfAct(c) ? '' : 'it is wholly within your STORM') };
addTeam('wolf-scouts', {
  data: {
    arch: ['Recon', 'Seek & Destroy'],
    about: 'Space Wolves hunting in a pack, with a Fenrisian Wolf. Their Storm marker creates an area in which they charge from concealment and strike back.',
    size: 6,
    sel: '1 Fenrisian Wolf and 5 other operatives. Only Hunters can be taken more than once.',
    leadFree: 1,
    ops: [
      {
        k: 'wfpl',
        n: 'Wolf Scout Pack Leader',
        apl: 3,
        mv: 7,
        sv: 3,
        w: 13,
        base: 32,
        lead: 1,
        wp: [PP, PS, ['Power weapon', 'M', 5, 3, 4, 6, 'Lethal 5+']],
        ab: [
          ['Lupine Guile', 'Once per battle, after the roll-off for the initiative: if it is in the killzone, you can re-roll your dice.'],
          ['Grizzled Veteran', 'The first time it would be incapacitated during the battle, it is not: it has 1 wound remaining and cannot be incapacitated for the rest of the action. All remaining attack dice are discarded, its own ones too. At the end of that action you cannot use Counterattack, and Savage Fighters inflicts no damage.'],
        ],
      },
      {
        k: 'wffa',
        n: 'Wolf Scout Fangbearer',
        apl: 3,
        mv: 7,
        sv: 3,
        w: 13,
        base: 32,
        wp: [['Absolvor bolt pistol', 'R', 4, 3, 4, 5, 'Range 8", Piercing Crits 1'], WFCB(5)],
        ab: [
          ['Spiritual Chirurgy', 'Changes to the stats of your operatives (not the Fenrisian Wolf) from being injured are ignored, including those of their weapons. This lasts for the whole battle once it is selected, also after it was incapacitated.'],
          ['Healing Balms (1AP)', 'One of your operatives within its control range regains up to D3+3 lost wounds. Once per Turning Point. Not within enemy control range.'],
        ],
      },
      {
        k: 'wffr',
        n: 'Wolf Scout Frosteye',
        apl: 3,
        mv: 7,
        sv: 3,
        w: 13,
        base: 32,
        wp: [['Instigator bolt carbine', 'R', 4, 3, 3, 4, 'Piercing Crits 1, Silent'], WFCB(4)],
        ab: [
          ['Storm-veiled Execution', 'While it is wholly within your STORM it can perform the Guard action in every killzone, also with a Conceal order.'],
          ["Hunter's Senses (1AP)", 'Select one for its instigator bolt carbine until the start of its next activation: Severe; or Saturate, and enemy operatives cannot be obscured when it shoots with that weapon. Not within enemy control range.'],
        ],
      },
      {
        k: 'wfgu',
        n: 'Wolf Scout Gunner',
        apl: 3,
        mv: 7,
        sv: 3,
        w: 13,
        base: 32,
        wp: [['Plasma gun (standard)', 'R', 4, 3, 4, 6, 'Piercing 1'], ['Plasma gun (supercharge)', 'R', 4, 3, 5, 6, 'Hot, Lethal 5+, Piercing 1'], WFCB(4)],
        ab: [["Tempest's Fury", 'While it is wholly within your STORM, both profiles of its plasma gun have Punishing, and the supercharge profile does not have Hot.']],
      },
      {
        k: 'wfhu',
        n: 'Wolf Scout Hunter',
        apl: 3,
        mv: 7,
        sv: 3,
        w: 13,
        base: 32,
        multi: 1,
        wp: [PP, PS, WFCB(5)],
        ab: [['Fierce Temperament', 'While it is wholly within your STORM, its weapons have Severe.']],
      },
      {
        k: 'wfsk',
        n: 'Wolf Scout Rune Priest Skjald',
        apl: 3,
        mv: 7,
        sv: 3,
        w: 13,
        base: 32,
        wp: [
          BP,
          ['Jaws of the World Wolf', 'R', 4, 3, 3, 5, 'PSYCHIC, Blast 2", Severe'],
          ['Thunderclap', 'R', 5, 2, 2, 2, 'PSYCHIC, Range 6", Saturate, Seek Light, Stun, Torrent 2"'],
          ['Runic stave', 'M', 5, 3, 4, 6, 'PSYCHIC, Shock'],
        ],
        ab: [
          ['Cast the Runes', 'After its selection, before the battle, roll three D6. For each result of 1-4 you can use Command Re-roll once for 0CP during the Turning Point with that number. If there is any 5 or 6, you gain 1CP.'],
          ['Call the Storm (1AP)', 'PSYCHIC. One of two: remove your Storm marker (if any) and place it in the killzone; or select one of your operatives: until the next activation of the Skjald, until it is incapacitated or performs this action again, that operative is obscured while it is wholly within your STORM and more than 3" from the active operative. Not within enemy control range.'],
        ],
      },
      {
        k: 'wftr',
        n: 'Wolf Scout Trapmaster',
        apl: 3,
        mv: 7,
        sv: 3,
        w: 13,
        base: 32,
        wp: [PP, PS, WFCB(5)],
        ab: [
          ['Haywire Mine', 'It carries your Haywire Mine marker and can pick it up again. The marker cannot be placed within control range of another operative.'],
          ['Proximity Mine', 'The first time another operative has the Haywire Mine marker within its control range: remove the marker, its APL stat is 1 lower until the end of its next activation, and it suffers 2D3+3 damage, or D3+6 if the marker is wholly within 6" horizontally of your Storm marker. If it is not incapacitated, its action ends. The Trapmaster itself does not count.'],
        ],
      },
      {
        k: 'wffw',
        n: 'Wolf Scout Fenrisian Wolf',
        apl: 2,
        mv: 8,
        sv: 5,
        w: 9,
        base: '60x35',
        must: 1,
        solo: 1,
        wp: [['Fangs', 'M', 4, 3, 4, 5, 'Rending']],
        ab: [
          ['Instinctive Predator', 'It can only perform Charge, Dash, Fall Back, Fight, Guard and Reposition, and only use the weapons of its datacard. It can Charge with a Conceal order.'],
          ['Pounce', 'STRATEGIC GAMBIT, once per battle, if its APL stat is 2 or more: it performs a free Charge, Fall Back or Reposition action. Then its APL stat is 1 lower until the end of its next activation, and until then it cannot perform any of these three actions.'],
        ],
      },
    ],
    fac: [
      ['Elemental Storm', 'STRATEGIC GAMBIT. Remove your Storm marker (if any), then place it in the killzone. An operative that is wholly within 6" horizontally of it is wholly within your STORM. Each of your operatives can Charge with a Conceal order if it ends that action wholly within your STORM.'],
      [
        'Hunting Astartes',
        'During its activation each operative can perform two Shoot actions or two Fight actions. The second Shoot action costs 1 additional AP if both use a plasma gun or plasma pistol; two PSYCHIC ranged weapons are not possible. Each operative can counteract regardless of its order. If it does so wholly within your STORM, you can change its order first, or change its order instead of an action (it has still counteracted).',
      ],
    ],
    ast: { n: 'Hunting Astartes', more: '^plasma (gun|pistol)', not: 'psychic', say: 'Not two PSYCHIC ranged weapons; a plasma weapon for both costs 1 additional AP.' },
    ploys: [
      ['Cloaked by the Storm', 'S', 'Shot at wholly within your STORM: re-roll one defence dice.'],
      ['Tempestuous Wrath', 'S', 'Fighting or retaliating wholly within your STORM (now or at the start of the activation): Balanced.'],
      ["Storm's Bite", 'S', 'Fighting against an enemy operative wholly within your STORM: its melee weapons have −1 Atk (to a minimum of 3).'],
      ['Savage Fighters', 'S', 'After retaliating: D3+1 damage to that enemy operative if it is still within control range.'],
      ['Acute Senses', 'F', 'Shooting: Range 6", Seek Light, and enemy operatives cannot be obscured.'],
      ['Counterattack', 'F', 'After an enemy Fight action or at the end of an enemy activation: a free Fight action against that operative.'],
      ['Touched by Lokyar', 'F', 'Fighting more than 5" from other friendly operatives: re-roll any of your attack dice.'],
      ['Transhuman Physiology', 'F', 'When being shot at, retain one normal save as a critical success.'],
    ],
    eq: [
      ['Frost Weapons', 'While one of your operatives is wholly within your STORM, its combat blade has Lethal 5+.'],
      ['Runic Charms', 'Once per Turning Point, when one of your operatives (not the Fenrisian Wolf) that is wholly within your STORM is shot at: Piercing is 1 lower for that sequence.', { tp: 1, sig: 1 }],
      ['Wolfteeth Necklaces', 'Once per Turning Point, when one of your operatives (not the Fenrisian Wolf) shoots, fights or retaliates and you roll two or more fails: discard one of them to retain another as a normal success.', { tp: 1, seal: 1 }],
      ['Talismanic Trophies', 'When one of your operatives (not the Fenrisian Wolf) fights or retaliates wholly within your STORM: one normal success inflicts 1 less damage on it.'],
    ],
  },
  tokens: [
    { k: 'wfstk', n: 'Within the STORM', t: 'The active operative is wholly within your STORM (tapped in its activation).', sym: 'cloud', col: '#9fd0ff', on: 'own', c: 'R', get: (s, o) => { const a = g().act; return a && a.s === s && a.id == o.id && a.stm ? 1 : 0; } },
    { k: 'wflup', n: 'Lupine Guile', t: 'The re-roll of the initiative dice is used up for this battle.', sym: 'LG', col: '#ffd34d', on: 'own', used: 1, c: 'A', get: (s, o) => (o.tpl === 'wfpl' && (g().hs || [])[s] ? 1 : 0) },
    { k: 'wfgv', f: 'mir', n: 'Grizzled Veteran', t: 'It has survived with 1 wound. That works once per battle.', sym: 'star', col: '#ffd34d', on: 'own', op: ['wfpl'], used: 1, c: 'A', ab: 1 },
    { k: 'wfheal', n: 'Healing Balms', t: 'Used in this Turning Point.', sym: 'cross', col: '#ff7d72', on: 'own', op: ['wffa'], used: 1, tp: 1, c: 'A', ab: 1 },
    { k: 'wfh1', n: "Hunter's Senses: Severe", t: 'Its instigator bolt carbine has Severe until its next activation.', sym: 'HS', col: '#9fd0ff', on: 'own', op: ['wffr'], c: 'A', ab: 1, act: 1 },
    { k: 'wfh2', n: "Hunter's Senses: Saturate", t: 'Its instigator bolt carbine has Saturate and enemy operatives cannot be obscured, until its next activation.', sym: 'eye', col: '#9fd0ff', on: 'own', op: ['wffr'], c: 'A', ab: 1, act: 1 },
    { k: 'wfcs', n: 'Call the Storm', t: 'It is obscured while it is wholly within your STORM and more than 3" from the active operative, until the next activation of the Skjald.', sym: 'cloud', col: '#c79bff', on: 'own', c: 'A', get: (s, o) => (wfCalled(s) === o.id ? 1 : 0) },
    { k: 'wfcst', f: 'wfC', n: 'Call the Storm (Skjald)', t: 'It keeps one operative obscured until its next activation.', sym: 'CS', col: '#c79bff', on: 'own', op: ['wfsk'], c: 'A', ab: 1, act: 1, get: () => 0 },
    { k: 'wfrun', n: 'Cast the Runes', t: 'Command Re-rolls for 0CP that are left in this Turning Point.', sym: 'CR', col: '#ffd34d', on: 'own', c: 'A', lv: ['0', '1', '2', '3'], get: (s, o) => (o.tpl === 'wfsk' ? wfRunes(s) : 0) },
    { k: 'wfpou', n: 'Pounce', t: 'APL −1, and no Charge, Fall Back or Reposition until the end of its next activation.', f: 'wfP', sym: 'fang', col: '#ffb36b', on: 'own', op: ['wffw'], c: 'A', ab: 1, bad: 1 },
    { k: 'grd', f: 'grd', n: 'Guard', t: 'It is on guard: once during each enemy activation it can interrupt with a free Shoot or Fight action.', sym: 'eye', col: '#9fd0ff', on: 'own', op: ['wffr'], c: 'A', ab: 1, kw: 'kw|guard' },
    eqTok('wfcha', 'Runic Charms', 'RC', '#9fd0ff'),
    eqTok('wfnec', 'Wolfteeth Necklaces', 'WN', '#ffb0a0'),
  ],
  markers: [
    { k: 'wfsto', n: 'Storm Marker', sh: 'Storm', t: 'Operatives wholly within 6" horizontally of it are wholly within your STORM. Moved with the gambit Elemental Storm or with Call the Storm.', sym: 'cloud', col: '#9fd0ff', r: 6, ask: 1, h: 'anywhere in the killzone', on: s => wfOn(s), info: 'kw|storm' },
    { k: 'wfhw', n: 'Haywire Mine Marker', sh: 'Haywire', t: 'The Trapmaster carries it and can place it. The first other operative within control range of it suffers 2D3+3 damage (D3+6 in your STORM) and APL −1, then it is removed.', sym: 'mine', col: '#9fd0ff', r: 1, pick: 1, by: 'wftr', h: 'within control range of the Trapmaster, not within that of another operative', info: 'kw|haywire' },
  ],
  PLOYX: {
    'Cloaked by the Storm': {
      k: 'Shot at wholly within your STORM: you can re-roll one defence dice.',
      e: ['Until the end of the TP, when an operative shoots one of your operatives that is wholly within your STORM, you can re-roll one of your defence dice.'],
      m: 's',
      r: 'd',
      dn: 'You can re-roll one defence dice.',
      cond: 'it is wholly within your STORM',
    },
    'Tempestuous Wrath': {
      k: 'Fighting or retaliating within your STORM: Balanced.',
      e: ['Until the end of the TP, when one of your operatives fights or retaliates, its melee weapons have Balanced if it is wholly within your STORM, or was so at the start of the activation.'],
      m: 'f',
      r: 'ad',
      dn: 'Melee weapons have Balanced.',
      cond: 'it is wholly within your STORM, or was so at the start of the activation',
    },
    "Storm's Bite": {
      k: 'Fighting against an enemy operative within your STORM: its Atk is 1 lower.',
      e: ['Until the end of the TP, when one of your operatives is fighting (not retaliating) against an enemy operative that is wholly within your STORM, the Atk stat of the melee weapons of that enemy operative is 1 lower, to a minimum of 3.'],
      m: 'f',
      r: 'a',
      dn: 'The enemy has 1 attack dice less (not below 3).',
      cond: 'the enemy operative is wholly within your STORM',
    },
    'Savage Fighters': {
      k: 'After retaliating: D3+1 damage to the enemy operative.',
      e: ['Until the end of the TP, when one of your operatives finishes retaliating, is not incapacitated and still within control range of that enemy operative, you can inflict D3+1 damage on that enemy operative.', 'Not if Grizzled Veteran was used in that action.'],
    },
    'Acute Senses': {
      k: 'Range 6", Seek Light, and enemy operatives cannot be obscured.',
      w: 'When one of your operatives performs the Shoot action and you select a valid target.',
      e: ['Until the end of that action its ranged weapons have Range 6" and Seek Light, and enemy operatives cannot be obscured.'],
      m: 's',
      r: 'a',
      dn: 'Range 6", Seek Light, target not obscured.',
    },
    Counterattack: {
      k: 'One of your operatives performs a free Fight action against the active enemy operative.',
      w: 'At the end of the activation of an enemy operative, or after an enemy operative has performed the Fight action.',
      e: ['One of your operatives can immediately perform a free Fight action, only against that enemy operative.', 'Not at the end of an action in which Grizzled Veteran was used.'],
    },
    'Touched by Lokyar': {
      k: 'You can re-roll any of your attack dice.',
      w: 'When one of your operatives (not the Fenrisian Wolf) is fighting more than 5" from other friendly operatives, after rolling your attack dice.',
      e: ['You can re-roll any of your attack dice.'],
      m: 'f',
      r: 'a',
      dn: 'Re-roll any of your attack dice.',
    },
    'Transhuman Physiology': {
      k: 'When being shot at, retain one of your normal successes as a critical success.',
      w: 'When one of your operatives (not the Fenrisian Wolf) is shot at, in the Roll Defence Dice step.',
      e: ['You retain one of your normal successes as a critical success.'],
      m: 's',
      r: 'd',
      dn: 'One normal save counts as critical.',
    },
  },
  MOM: {
    'Acute Senses': { at: 'aim', by: 'a', m: 's' },
    Counterattack: { at: 'after' },
    'Touched by Lokyar': { at: 'roll', by: 'a', m: 'f', if: () => ((dOp(0) || {}).tpl === 'wffw' ? 'Not for the Fenrisian Wolf' : '') },
    'Transhuman Physiology': { at: 'def', by: 'd', m: 's', if: () => ((dOp(1) || {}).tpl === 'wffw' ? 'Not for the Fenrisian Wolf' : atkNum('dn') ? '' : 'No normal success to change') },
  },
  FEX: {
    'Frost Weapons': ['Whenever one of your operatives is wholly within your STORM, its combat blade (if it has one) has Lethal 5+.'],
    'Runic Charms': ['Once per TP, when an operative shoots one of your operatives (not the Fenrisian Wolf) that is wholly within your STORM, at the start of the Roll Defence Dice step.', 'The x of the Piercing rule of that weapon is 1 lower until the end of the sequence, so Piercing 1 has no effect.'],
    'Wolfteeth Necklaces': ['Once per TP, when one of your operatives (not the Fenrisian Wolf) shoots, fights or retaliates and you have two or more fails: discard one of them and retain another as a normal success.'],
    'Talismanic Trophies': ['Whenever one of your operatives (not the Fenrisian Wolf) that is wholly within your STORM fights or retaliates, one normal success of the enemy inflicts 1 less damage on it.'],
  },
  UACT: { wffa: [['wfheal', 'Healing Balms']], wffr: [['grd', 'Guard'], ['wfh1', "Hunter's Senses: Severe"], ['wfh2', "Hunter's Senses: Saturate"]], wfsk: [['wfcm', 'Call the Storm: Storm marker'], ['wfco', 'Call the Storm: obscured']] },
  UTX: {
    wfheal: 'One of your operatives within its control range regains up to D3+3 lost wounds. Once per Turning Point. Not within control range of an enemy operative.',
    wfh1: "Hunter's Senses: its instigator bolt carbine has Severe until the start of its next activation. Not within control range of an enemy operative.",
    wfh2: "Hunter's Senses: until the start of its next activation its instigator bolt carbine has Saturate, and enemy operatives cannot be obscured when it shoots with it. Not within control range of an enemy operative.",
    wfcm: 'Call the Storm (PSYCHIC): remove your Storm marker, if there is one, and place it in the killzone. Not within control range of an enemy operative.',
    wfco: 'Call the Storm (PSYCHIC): until the next activation of the Skjald, until it is incapacitated or performs this action again, the selected operative is obscured while it is wholly within your STORM and more than 3" from the active operative. Not within control range of an enemy operative.',
  },
  UAX: {
    wfheal: {
      why: (a, o) => (tokUsed(o, 'wfheal') ? 'once per Turning Point' : ''),
      to: a => ownOps(a.s).filter(o => o.w < o.mw),
      do: (a, o, x) => {
        tokUse(o, 'wfheal');
        d3Add(a, { k: 'wfhl', n: 1, p: 3, id: x.id, lab: `Healing Balms: ${x.name} regains D3+3 lost wounds` });
        return 'Healing Balms on ' + x.name;
      },
    },
    wfh1: { why: a => (didAct(a, 'ua:wfh2') ? 'already performed' : ''), do: (a, o) => wfSense(o, 1) },
    wfh2: { why: a => (didAct(a, 'ua:wfh1') ? 'already performed' : ''), do: (a, o) => wfSense(o, 2) },
    wfcm: {
      why: a => (didAct(a, 'ua:wfco') ? 'already performed' : ''),
      do: (a, o) => {
        delete o.wfC;
        a.stm = 0;
        return wfPlace(a.s);
      },
    },
    wfco: {
      why: a => (didAct(a, 'ua:wfcm') ? 'already performed' : wfOn(a.s) ? '' : 'no Storm marker in the killzone'),
      to: a => ownOps(a.s),
      do: (a, o, x) => {
        o.wfC = x.id;
        return `Call the Storm: ${x.name} is obscured within your STORM`;
      },
    },
  },
  HARM: {
    wfsav: {
      n: 'Savage Fighters',
      t: 'If it is still within control range, the enemy operative suffers D3+1 damage.',
      who: 'foe',
      d: 3,
      p: 1,
      no: 'Not used',
      hit: (p, s, o, r) => {
        const t = harmDo(p, s, o, r + 1);
        /* Counterattack needs an enemy operative that is still there */
        if (o.inc) g().pend = g().pend.filter(x => x.n !== 'Counterattack');
        return t;
      },
    },
  },
  APE: { wfpou: ['Pounce', 'A'] },
  LASTACT: { Counterattack: { team: 'wolf-scouts', ploy: 1, live: 1, only: ['fgt'], no: [], t: () => 'one free Fight action, only against that enemy operative.' } },
  OPSQ: {
    Counterattack: {
      t: 'One of your operatives with that enemy operative within its control range performs a free Fight action against it.',
      max: 1,
      do: (s, o) => wfCounter(s, o),
    },
  },
  FREEFX: {
    'Fierce Temperament': [['s', 'a', { wr: { sev: 1 } }], ['f', 'ad', { wr: { sev: 1 } }]],
    'Tempestuous Wrath': [['f', 'ad', { wr: { bal: 1 } }]],
    "Hunter's Senses": { Severe: [['s', 'a', { wr: { sev: 1 } }]], Saturate: [['s', 'a', { wr: { sat: 1 }, noobs: 1 }]] },
    "Storm's Bite": [['f', 'a', { fatk: -1 }]],
    'wolf-scouts:Wolfteeth Necklaces': [['s', 'a', { seal: 1 }], ['f', 'ad', { seal: 1 }]],
    'wolf-scouts:Runic Charms': [['s', 'd', { sig: 1 }]],
  },
  rules: [
    { ...WFIN, n: "Tempest's Fury", m: 's', r: 'a', op: ['wfgu'], wp: '^plasma gun', if: c => wfOn(c.s), fx: { wr: { pun: 1 }, nohot: 1 } },
    { ...WFIN, n: 'Fierce Temperament', m: 'sf', r: 'ad', op: ['wfhu'], if: c => wfOn(c.s) && !(c.shoot && c.side), fx: { wr: { sev: 1 } } },
    { ...WFIN, n: 'Cloaked by the Storm', m: 's', r: 'd', ploy: 1, if: c => wfOn(c.s), fx: { rr: ['wfcl', 'one'] } },
    { ...WFIN, n: 'Tempestuous Wrath', m: 'f', r: 'ad', ploy: 1, if: c => wfOn(c.s), fx: { wr: { bal: 1 } } },
    { key: 'wfs0', n: 'Tempestuous Wrath', m: 'f', r: 'ad', ploy: 1, if: c => wfOn(c.s) && !wfIn(c), ask: c => (!c.side && c.a && c.a.stm0 ? '' : 'it was wholly within your STORM at the start of the activation'), fx: { wr: { bal: 1 } } },
    { key: 'wfse', n: "Storm's Bite", m: 'f', r: 'a', ploy: 1, if: c => wfOn(c.s), ask: 'the enemy operative is wholly within your STORM', fx: c => ({ fatk: (+c.xw.atk || 0) > 3 ? -1 : 0 }) },
    { ...WFIN, n: 'Frost Weapons', m: 'f', r: 'ad', eq: 1, wp: '^combat blade', if: c => wfOn(c.s), fx: { wr: { leth: 5 } } },
    { ...WFIN, n: 'Runic Charms', m: 's', r: 'd', eq: 1, op: WFSC, if: c => wfOn(c.s) && onceLeft(c.s, 'Runic Charms') && !!rl(D().aw, 'prc'), fx: {} },
    { ...WFIN, n: 'Talismanic Trophies', m: 'f', r: 'ad', eq: 1, op: WFSC, if: c => wfOn(c.s), fx: { l1: 1 } },
    { n: 'Call the Storm', m: 's', r: 'd', if: c => !!c.o && wfOn(c.s) && wfCalled(c.s) === c.o.id, ask: 'it is wholly within your STORM and more than 3" from the operative that shoots', fx: { obs: 1 } },
    { n: "Hunter's Senses", x: 'Severe', m: 's', r: 'a', op: ['wffr'], wp: '^instigator', if: c => !!(c.o.tok || {}).wfh1, fx: { wr: { sev: 1 } } },
    { n: "Hunter's Senses", x: 'Saturate', m: 's', r: 'a', op: ['wffr'], wp: '^instigator', if: c => !!(c.o.tok || {}).wfh2, fx: { wr: { sat: 1 }, noobs: 1 } },
    { n: 'Acute Senses', m: 's', r: 'a', fp: 'atk', fx: { wr: { seekl: 1 }, noobs: 1 } },
    { n: 'Touched by Lokyar', m: 'f', r: 'a', fp: 'atk', fx: { rr: ['wflo', 'any'] } },
  ],
  gambits: [
    { k: 'wfele', n: 'Elemental Storm', t: 'Remove your Storm marker (if any), then place it in the killzone.', lab: 'Storm marker placed', do: s => wfPlace(s) },
    {
      k: 'wfpou',
      n: 'Pounce',
      op: ['wffw'],
      per: 'battle',
      if: s => gmUsed(s, 'wfpou') || aplOf(s, opTpl(s, 'wffw')) >= 2,
      t: 'The Fenrisian Wolf performs one of these free actions. Then APL −1 and none of them until the end of its next activation.',
      pick: () => [
        ['chg', 'Charge'],
        ['fb', 'Fall Back'],
        ['rep', 'Reposition'],
      ],
      do: (s, v) => {
        const o = opTpl(s, 'wffw');
        apeAdd(o, 'wfpou');
        o.wfP = 1;
        posMove(o);
        return `${o.name}: free ${ACTN[v]} action, APL −1`;
      },
    },
  ],
  hints: [
    { n: 'Haywire Mine', op: ['wftr'], if: a => hwState(a.s) === 'c', t: 'Place Marker puts it down, not within control range of another operative.' },
    { n: 'Elemental Storm', if: (a, o) => wfOn(a.s) && o.order === 'C' && !a.ca && o.tpl !== 'wffw', t: 'Charge with a Conceal order only if it ends that action wholly within your STORM.' },
  ],
  hooks: {
    ini: s => (isWf(s) && opTpl(s, 'wfpl') ? ['Lupine Guile', ''] : null),
    chgC: (a, o) => (!isWf(a.s) || !isTeamOp(o) ? '' : o.tpl === 'wffw' ? 'Instinctive Predator' : wfOn(a.s) ? 'Elemental Storm' : ''),
    injIgn: (s, o) => (isWf(s) && isTeamOp(o) && o.tpl !== 'wffw' && g().ops[s].some(x => x.tpl === 'wffa') ? 'Spiritual Chirurgy' : ''),
    actWhy: (a, o, k) => (o.tpl !== 'wffw' ? '' : !/^(chg|dash|fb|fgt|door|rep|guard|free)$/.test(k) ? 'Instinctive Predator' : o.wfP && /^(chg|fb|rep)$/.test(k) ? 'Pounce' : ''),
    acted: o => delete o.wfP,
    eqNo: (k, o, side) => !!o && isWf(side ? D().ds : D().as) && /^(sig|seal)$/.test(k) && (o.tpl === 'wffw' || (k === 'sig' && !wfIn(rCtx(side)))),
    caOrd: a => (isWf(a.s) && wfOn(a.s) ? 'wholly within your STORM' : ''),
    /* the player says whether the active operative is within the STORM */
    active: (a, o) =>
      isWf(a.s) && isTeamOp(o) && wfOn(a.s)
        ? `<div class="row nwr" style="margin:8px 0"><button data-a="f:wfst" class="${a.stm ? 'on' : ''}" aria-pressed="${!!a.stm}">${a.stm ? '✓ ' : ''}${esc(o.name)} is wholly within your STORM</button>${nib('Elemental Storm', a.s)}</div>`
        : '',
    setup: () => wfSides().map(wfRuneHtml).join(''),
    setupWhy: () => {
      const s = wfSides().find(x => wfDice(x).length < 3);
      return s == null ? '' : `${pname(s)} still has to roll the dice of Cast the Runes.`;
    },
    reroll: (grp, add, side, s) => {
      if (!FRM && isWf(s) && g().step === 'fire' && opTpl(s, 'wfsk') && wfRunes(s)) add('crt', 'Cast the Runes: one dice', 'one', `Command Re-roll for 0CP, ${wfRunes(s)} left in this Turning Point.`, { cp: 0 });
    },
    rrDone: (k, grp, s) => {
      if (k !== 'crt' || !isWf(s)) return;
      const G = g();
      (G.wfU = G.wfU || [{}, {}])[s] = Object.assign({}, (G.wfU || [])[s], { [G.tp]: (((G.wfU || [])[s] || {})[G.tp] || 0) + 1 });
      log(`${pname(s)}: Cast the Runes, Command Re-roll for 0CP`);
    },
    fired: (a, d, t) => wfFired(a, d, t),
    ending: a => {
      if (a.ca || a.int || a.ctrA === a.acts.length) return false;
      return wfAskCounter(a);
    },
    only: a => (a && a.int && a.int.n === 'Counterattack' ? a.int.foe : null),
    d3: (a, o, q, r) => {
      if (q.k !== 'wfhl') return false;
      const x = opAt(a.s, q.id),
        n = heal(x, r + 3);
      a.uaM = `Healing Balms: ${x.name} regains ${n} wounds`;
      log(a.uaM);
      return true;
    },
    click: (k, t) => wfClick(k, t),
  },
});
/* ================= CODE ================= */
/* G.wfS[s] = 1: the Storm marker is in the killzone;   G.wfR[s] = dice of Cast the Runes, G.wfU[s] = {TP: Command Re-rolls used with it};   a.stm / a.stm0 = the active operative is wholly within
   the STORM now / was at the start;   o.wfC = operative that the Skjald keeps obscured;   o.wfP = Pounce was used;   a.ctrA = number of actions when Counterattack was asked for */
const isWf = s => isT(s, 'wolf-scouts');
const wfOn = s => !!((g() || {}).wfS || [])[s];
/* the active operative is marked as wholly within the STORM */
const wfAct = c => !c.side && !!c.a && c.a.s === c.s && !!c.a.stm;
const wfIn = c => wfAct(c) || !!dOpt(c.side).wfst;
const wfCalled = s => (ownOps(s).find(o => o.tpl === 'wfsk' && o.wfC) || {}).wfC || '';
function wfPlace(s) {
  const G = g();
  (G.wfS = G.wfS || [0, 0])[s] = 1;
  return 'Storm marker placed';
}
function wfSense(o, n) {
  o.tok = Object.assign({}, o.tok);
  delete o.tok.wfh1;
  delete o.tok.wfh2;
  o.tok['wfh' + n] = 1;
  return 'active until its next activation';
}
/* ---------- Cast the Runes ---------- */
const wfSides = () => [0, 1].filter(s => isWf(s) && !gbNpo(s) && g().ops[s].some(o => o.tpl === 'wfsk'));
const wfDice = s => ((g().wfR || [])[s] || []);
const wfRunes = s => wfDice(s).filter(r => r === g().tp).length - ((((g().wfU || [])[s] || {})[g().tp]) || 0);
function wfRuneHtml(s) {
  const L = wfDice(s),
    b = (v, t, c) => `<button class="${c || 'mini'}" data-a="f:wfru" data-s="${s}" data-v="${v}">${t}</button>`;
  return `<div class="box" style="border-color:${col(s)}"><h3 style="color:${col(s)}">${esc(pname(s))}: Cast the Runes${nib('Cast the Runes', s)}</h3>${
    L.length ? `<p class="sm">Results: <b>${L.join(', ')}</b></p>` : '<p class="sm">Roll three D6. Each 1 to 4: one Command Re-roll for 0CP in the Turning Point with that number. Any 5 or 6: 1CP.</p>'
  }${L.length < 3 ? `<div class="d3b">${b('r', `🎲 Roll ${3 - L.length}D6`, 'pri')}<span class="sm mut">or real dice:</span>${[1, 2, 3, 4, 5, 6].map(n => b(n, n)).join('')}</div>` : ''}</div>`;
}
/* ---------- after an attack, and at the end of an enemy activation ---------- */
function wfFired(a, d, t) {
  const v = a && a.mirA;
  if (!a) return;
  delete a.mirA;
  if (t.k !== 'fgt' || (!t.hit.length && !t.hand && !t.done && t.st === 'aim')) return;
  const x = opAt(a.s, a.id),
    o = dOp(1);
  if (!v && !gbNpo(d.ds) && d.ds < 2 && isWf(d.ds) && d.ds !== a.s && x && !x.inc && o && !o.inc && isTeamOp(o) && ployOn(d.ds, 'Savage Fighters')) harmAsk('wfsav', d.ds, o, { c: [a.s, a.id], fix: 1 });
  if (v) a.ctrA = a.acts.length;
  else if (!a.int) wfAskCounter(a);
}
/* asks the player of the Wolf Scouts whether Counterattack is used; true = there is a question */
function wfAskCounter(a) {
  const G = g(),
    s = foeSides(a.s, a.ctrl).find(f => f < 2 && isWf(f) && !gbNpo(f)),
    x = opAt(a.s, a.id),
    y = s != null && S.cfg.p[s].ploys.find(p => p.n === 'Counterattack');
  if (!y || !x || x.inc || a.cr === 0 || G.used[s][y.id] || G.cp[s] < (freeP(s, y) ? 0 : +y.c) || !ownOps(s).length) return false;
  a.ctrA = a.acts.length;
  abPend('ploy', s, 'Counterattack', `${x.name} ${(a.acts[a.acts.length - 1] || [])[0] === 'fgt' ? 'has fought' : 'is about to end its activation'}. Is it within control range of one of your operatives?`, {});
  return true;
}
function wfCounter(s, o) {
  const a = g().act;
  tmFree(s, o, 'Counterattack', { foe: [a.s, a.id] });
  const b = g().act;
  b.cr = 1;
  actAdd('fgt', 1, 'Fight');
  atkStart('fgt');
  return 'free Fight action';
}
function wfClick(k, t) {
  const G = g(),
    a = G.act,
    s = +t.dataset.s;
  if (k === 'wfst') {
    if (!a || !isWf(a.s) || !wfOn(a.s)) return false;
    push();
    a.stm = a.stm ? 0 : 1;
    if (!a.acts.length) a.stm0 = a.stm;
    return true;
  }
  if (k === 'wfru') {
    if (G.step !== 'pre-deploy' || !wfSides().includes(s) || wfDice(s).length > 2) return false;
    push();
    const v = t.dataset.v,
      L = wfDice(s).concat(v === 'r' ? Array.from({ length: 3 - wfDice(s).length }, () => d6()) : +v);
    (G.wfR = G.wfR || [[], []])[s] = L;
    if (L.length === 3) {
      const c = L.some(r => r > 4);
      if (c) G.cp[s]++;
      log(`${pname(s)}: Cast the Runes ${L.join(', ')}${c ? ', 1CP gained' : ''}`);
    }
    return true;
  }
  return false;
}

/* teams/plague-marines: Plague Marines: datacards, ploys, equipment, Poison and what the app does with them */
addTeam('plague-marines', {
  ctl: [{ n: 'Icon Bearer', op: ['icon'], me: 1 }],
  data: {
    arch: ['Seek & Destroy', 'Security'],
    about: 'Slow, very resilient Space Marines of Nurgle. They shrug off part of the damage, wear enemies down with Poison and are strongest at close range.',
    size: 6,
    def: { dr: 1 },
    tok: ['poison'],
    sel: '1 Plague Marine Champion and 5 different operatives from Bombardier, Fighter, Heavy Gunner, Icon Bearer, Malignant Plaguecaster, Warrior.',
    ops: [
      {
        k: 'champ',
        n: 'Plague Marine Champion',
        apl: 3,
        mv: 5,
        sv: 3,
        w: 15,
        base: 32,
        lead: 1,
        wp: [PP, PS, ['Plague sword', 'M', 5, 3, 4, 5, 'Severe, Poison, Toxic']],
        ab: [
          [
            "Grandfather's Blessing",
            'Whenever an enemy operative that has one of your Poison tokens loses one or more wounds within 7" of this operative, this operative regains up to the same number of lost wounds. No more than 3 per Turning Point, and only if this operative is not incapacitated.',
          ],
        ],
      },
      {
        k: 'bomb',
        n: 'Plague Marine Bombardier',
        apl: 3,
        mv: 5,
        sv: 3,
        w: 14,
        base: 32,
        gren: ['krak', 'f:Blight Grenades'],
        wp: [['Boltgun', 'R', 4, 3, 3, 4, ''], FI],
        ab: [['Grenadier', "This operative can use blight and krak grenades, even if you did not select them as equipment. Doing so doesn't count towards their limited uses. When it does, improve the Hit stat of that weapon by 1, and blight grenades have the Toxic weapon rule."]],
      },
      {
        k: 'fight',
        n: 'Plague Marine Fighter',
        apl: 3,
        mv: 5,
        sv: 3,
        w: 14,
        base: 32,
        wp: [BP, ['Flail of Corruption', 'M', 5, 3, 4, 5, 'Brutal, Severe, Shock, Poison']],
        ab: [['Flail (1AP)', 'Inflict D3+2 damage on each other operative (friendly ones too) visible to and within 2" of this operative; roll separately for each. If the D3 result is a 3 and it is an enemy operative, it also gains one of your Poison tokens. Counts as a Fight action. Not with a Conceal order.']],
      },
      {
        k: 'hg',
        n: 'Plague Marine Heavy Gunner',
        apl: 3,
        mv: 5,
        sv: 3,
        w: 14,
        base: 32,
        wp: [BP, ['Plague spewer', 'R', 5, 2, 3, 3, 'Range 7", Saturate, Severe, Torrent 2", Poison'], FI],
        ab: [],
      },
      {
        k: 'icon',
        n: 'Plague Marine Icon Bearer',
        apl: 3,
        mv: 5,
        sv: 3,
        w: 14,
        base: 32,
        wp: [BP, ['Plague knife', 'M', 5, 3, 3, 4, 'Severe, Poison']],
        ab: [
          ['Icon Bearer', 'When determining control of a marker, treat this operative\'s APL stat as 1 higher. This is not a change to its APL stat, so actual changes are added to it.'],
          ['Icon of Contagion', 'Whenever this operative is within your opponent\'s territory, the Contagion Strategy Ploy costs you 0CP.'],
        ],
      },
      {
        k: 'mp',
        n: 'Malignant Plaguecaster',
        apl: 3,
        mv: 5,
        sv: 3,
        w: 14,
        base: 32,
        wp: [
          ['Entropy', 'R', 4, 3, 3, 7, 'Psychic, Range 7", Saturate, Severe, Poison'],
          ['Plague wind', 'R', 6, 3, 2, 3, 'Psychic, Saturate, Severe, Torrent 1", Poison'],
          ['Corrupted staff', 'M', 4, 3, 3, 4, 'Psychic, Severe, Shock, Stun, Poison'],
        ],
        ab: [
          [
            'Poisonous Miasma (1AP)',
            'PSYCHIC. Select one enemy operative that is visible to and within 7" of this operative, or that is a valid target for it. It gains one of your Poison tokens; if it already has one, inflict 3 damage on it instead. Not while within control range of an enemy operative.',
          ],
          [
            'Putrescent Vitality (1AP)',
            'PSYCHIC. Select one friendly operative visible to and within 3" of this operative and roll 2D6. If the total is 7, it regains 7 lost wounds; otherwise it regains lost wounds equal to the highest D6. Once per Turning Point, not while within control range of an enemy operative.',
          ],
        ],
      },
      {
        k: 'war',
        n: 'Plague Marine Warrior',
        apl: 3,
        mv: 5,
        sv: 3,
        w: 14,
        base: 32,
        def: { dcrit5: 1 },
        wp: [
          ['Boltgun', 'R', 4, 3, 3, 4, 'Toxic'],
          ['Plague knife', 'M', 4, 3, 3, 4, 'Severe, Poison'],
        ],
        ab: [['Repulsive Fortitude', 'Whenever an operative is shooting this operative, defence dice results of 5+ are critical successes.']],
      },
    ],
    fac: [
      [
        'Astartes',
        'During its activation, each friendly Plague Marine can perform either two Shoot actions or two Fight actions. With two Shoot actions, a bolt pistol, boltgun or PSYCHIC weapon must be selected for at least one of them. The same PSYCHIC ranged weapon cannot be selected more than once per activation. Each friendly Plague Marine can counteract regardless of its order.',
      ],
      ['Poison', 'If a weapon with Poison inflicts damage with any successes in the Resolve Attack Dice step, the target (excluding friendly Plague Marines) gains one of your Poison tokens if it doesn\'t already have one. Whenever an operative with one of your Poison tokens is activated, inflict 1 damage on it.'],
      ['Toxic', 'Whenever the operative uses this weapon against an enemy operative that had one of your Poison tokens at the start of the action, add 1 to both Dmg stats of the weapon.'],
      ['Disgustingly Resilient', 'Whenever an attack dice inflicts damage of 3 or more on a friendly Plague Marine, roll one D6: on a 4+, subtract 1 from that damage.'],
    ],
    ast: { one: '^(bolt pistol|boltgun)$|psychic', t: 'a bolt pistol, a boltgun or a PSYCHIC weapon', once: 'psychic' },
    ploys: [
      ['Contagion', 'S', 'Enemy operatives near poisoned enemies or Icon Bearers: reduced Move, worse Hit.'],
      ['Lumbering Death', 'S', 'Weapons gain Ceaseless if the operative has moved no more than 3".'],
      ['Cloud of Flies', 'S', 'Marker that makes shots from distance at Plague Marines obscured.'],
      ['Nurglings', 'S', "An enemy operative's APL −1 until its next activation."],
      ['Virulent Poison', 'F', 'An enemy operative near the active operative gains Poison.'],
      ['Sickening Resilience', 'F', 'Disgustingly Resilient reduces by 1 more (min. 2).'],
      ['Poisonous Demise', 'F', 'When incapacitated, nearby enemy operatives gain Poison or suffer damage.'],
      ['Curse of Rot', 'F', "In melee, the enemy's 3s inflict damage on it."],
    ],
    eq: [
      ['Plague Bells', 'Plague Marines ignore stat changes from being injured.'],
      ['Plague Rounds', 'Boltguns and Bolt pistols gain Poison and Severe.'],
      ['Blight Grenades', 'Twice per battle: Atk 4, Hit 4+, Dmg 2/4, Range 6", Blast 2", Saturate, Severe, Poison.'],
      ['Poison Vents', 'Enemy operatives activated within 3" gain Poison on a 3 on a D3 (or suffer D3 damage).'],
    ],
    xw: { 'f:Blight Grenades': ['Blight grenade', 'R', 4, 4, 2, 4, 'Range 6", Blast 2", Saturate, Severe, Poison'] },
  },
  tokens: [
    { k: 'poison', n: 'Poison', t: '1 damage whenever it is activated', sym: 'poison', col: '#a5d64c', on: 'foe', c: 'R', bad: 1, kw: 'kw|pois' },
  ],
  markers: [
    { k: 'flies', n: 'Cloud of Flies', t: 'A Plague Marine wholly within 1" of it is obscured when the shooter is more than 3" away. Removed in the next Ready step.', sym: 'poison', col: '#a5d64c', ploy: 'Cloud of Flies', r: 1, tp: 1, info: 'tp|plague-marines|Cloud of Flies' },
  ],
  PLOYX: {
    Contagion: {
      k: 'Enemy operatives with a Poison token within 3" of a Plague Marine, or within 3" of the Icon Bearer: −2" Move, Hit worsened by 1 (not cumulative with injured).',
      e: [
        'Until the end of the TP, enemy operatives have −2" Move and their weapons\' Hit stat is worsened by 1 (not cumulative with being injured) while one of these conditions applies:',
        'It has one of your Poison tokens and is within 3" of one of your Plague Marines, visible to either.',
        'It is within 3" of your Icon Bearer, visible to either.',
      ],
      m: 'sf',
      r: 'ad',
      dn: "If an enemy operative within Contagion range rolls, its weapon's Hit stat is worsened by 1: tick “Injured” for the enemy operative unless it is already injured.",
    },
    'Lumbering Death': {
      k: 'Weapons have Ceaseless when shooting or fighting in an activation in which the operative hasn\'t moved more than 3", and whenever it retaliates.',
      e: [
        "Until the end of the TP, your Plague Marines' weapons have Ceaseless:",
        'when shooting or fighting during an activation in which they have moved no more than 3" (not when counteracting),',
        'always when retaliating.',
      ],
      m: 'sf',
      r: 'ad',
      act: 1,
      dn: 'Moved no more than 3" or retaliating: Ceaseless.',
      ap: [
        ['sf', 'a', 'cea'],
        ['f', 'd', 'cea'],
      ],
    },
    'Cloud of Flies': {
      k: 'A Plague Marine wholly within 1" of the marker is obscured when the shooter is more than 3" away.',
      du: 'The marker remains until the Ready step of the next Strategy phase.',
      e: [
        'Place a Cloud of Flies marker in the killzone.',
        'When one of your Plague Marines wholly within 1" of the marker is shot at and the shooter is more than 3" away, that Plague Marine is obscured.',
        'In the Ready step of the next Strategy phase, remove the marker.',
      ],
      m: 's',
      r: 'd',
      dn: 'Target wholly within 1" of the marker and the shooter is more than 3" away: tick “Target obscured”.',
    },
    Nurglings: {
      pick: 'nurg',
      k: "An enemy operative's APL −1 until the end of its next activation.",
      du: "Until the end of the selected enemy operative's next activation.",
      e: [
        'Select an enemy operative within 3" of one of your Plague Marines, or an enemy operative with one of your Poison tokens within 7" of one of your Plague Marines.',
        'It has APL −1 until the end of its next activation.',
      ],
    },
    'Virulent Poison': {
      k: 'One enemy operative within 3", or visible to and within 7", gains a Poison token.',
      w: "During a Plague Marine's activation or counteraction, before or after an action.",
      e: [
        'One enemy operative within 3" of it, or visible within 7" of it, gains one of your Poison tokens if it doesn\'t already have one.',
      ],
    },
    'Sickening Resilience': {
      k: 'Disgustingly Resilient without a roll: always 1 less damage (minimum 2).',
      w: 'When an attack dice inflicts damage on a Plague Marine.',
      e: [
        'Until the end of the activation or counteraction, Disgustingly Resilient always reduces damage by 1 for this operative, to a minimum of 2. No roll is made.',
      ],
      m: 'sf',
      r: 'd',
      dn: 'Disgustingly Resilient applies to every attack without a roll.',
    },
    'Poisonous Demise': {
      k: 'When incapacitated: each enemy operative visible to and within 3" gains a Poison token, or suffers 1 damage if it already has one.',
      w: 'When a Plague Marine is incapacitated, before it is removed.',
      e: [
        'Each enemy operative visible to and within 3" of it gains one of your Poison tokens (if it doesn\'t already have one).',
        'Each of those that already has one of your Poison tokens, including one gained during this action, suffers 1 damage instead.',
      ],
    },
    'Curse of Rot': {
      k: "Each of the enemy's 3s inflicts 1 damage on it and is discarded.",
      w: 'A Plague Marine shoots an enemy operative within 3" (within 7" if it has one of your Poison tokens) or fights it, after the enemy has rolled its attack or defence dice.',
      e: ['For each 3 the enemy rolled, it suffers 1 damage.', "Those dice don't count as successes and cannot be re-rolled."],
      m: 'sf',
      r: 'a',
      dn: "Each of the enemy's 3s: 1 damage to it, the dice is discarded.",
    },
  },
  MOM: {
    'Virulent Poison': { at: 'act' },
    'Sickening Resilience': { at: 'res strike', if: a => ((a.sick || []).some(k => k.s === atkVictim()) ? 'Already in use' : atkNum('hurt3') ? '' : 'Only against damage of 3 or more') },
    'Poisonous Demise': { at: 'inc' },
    'Curse of Rot': { at: 'def roll', by: 'a', if: () => (atkNum('threes') ? '' : 'The enemy rolled no 3') },
  },
  PICK: {
    nurg: {
      foe: 1,
      fx: (o, off) => {
        if (!off) return apeAdd(o, 'nurg');
        if (o.ape) delete o.ape.nurg;
        if (o.ape && !Object.keys(o.ape).length) delete o.ape;
      },
    },
  },
  SPCOND: {
    Contagion: (s, o, ps) => (o.tok && o.tok.poison ? 'within 3" of a Plague Marine' : alive(ps).some(x => x.tpl === 'icon') ? 'within 3" of the Icon Bearer' : null),
    'Cloud of Flies': () => 'wholly within 1" of the marker and the shooter is more than 3" away',
    'Lumbering Death': (s, o) => {
      const a = g().act && g().act.s === s && g().act.id == o.id ? g().act : null;
      return a && a.ca ? 'when it retaliates' : 'moved no more than 3" this activation, or when it retaliates';
    },
  },
  SPTXT: {
    Contagion: 'Move −2", Hit of its weapons worsened by 1 (not cumulative with injured)',
    'Cloud of Flies': 'it is obscured',
    'Lumbering Death': 'its weapons have Ceaseless',
  },
  FEX: {
    'Plague Bells': ['Ignore all stat changes your Plague Marines receive from being injured, including those of their weapons.'],
    'Blight Grenades': [
      'Your Plague Marines have this ranged weapon, which the team can use no more than twice per battle:',
      '<b>Blight grenade</b>: Atk 4, Hit 4+, Dmg 2/4, Range 6", Blast 2", Saturate, Severe, Poison.',
      'The Bombardier uses it with Grenadier without counting towards its uses, with Hit improved by 1 and with Toxic.',
    ],
    'Plague Rounds': ["Your Plague Marines' Boltguns and Bolt pistols have Poison and Severe."],
    'Poison Vents': [
      'When an enemy operative within 3" of one of your Plague Marines is activated:',
      "If it doesn't have one of your Poison tokens yet, roll a D3: on a 3 it gains one.",
      'If it already has one, it suffers D3 damage instead of 1.',
    ],
  },
  UACT: {
    fight: [['fla', 'Flail']],
    mp: [
      ['mia', 'Poisonous Miasma'],
      ['vit', 'Putrescent Vitality'],
    ],
  },
  UTX: {
    fla: 'Inflict D3+2 damage on each other operative (friendly ones too) visible to and within 2"; roll separately for each. An enemy operative also gains a Poison token if the D3 is a 3. Treated as a Fight action. Not with a Conceal order.',
    mia: 'One enemy operative visible to and within 7", or a valid target, gains a Poison token; if it already has one, inflict 3 damage on it instead. Not within enemy control range.',
    vit: 'One friendly operative visible to and within 3": roll 2D6. If the total is 7, it regains 7 lost wounds, otherwise lost wounds equal to the highest D6. Once per Turning Point, not within enemy control range.',
  },
  HARM: {
    flail: {
      n: 'Flail',
      i: 'ua|fla',
      t: 'Each other operative visible to and within 2" of it suffers D3+2 damage, friendly ones too. An enemy operative also gains a Poison token if the D3 is a 3.',
      who: 'other',
      many: 1,
      d: 3,
      p: 2,
      act: 1,
      hit: (p, s, o, r) => harmDo(p, s, o, r + 2) + (r === 3 && s !== p.s && !o.inc && harmTok(s, o, 'poison') ? ' and a Poison token' : ''),
    },
    vents: {
      n: 'Poison Vents',
      i: 'fe|plague-marines|Poison Vents',
      t: 'If it is within 3" of a friendly Plague Marine: with a Poison token it suffers D3 damage instead of 1, without one it gains a token if the D3 is a 3.',
      who: 'foe',
      d: 3,
      lab: (p, o) => 'Within 3": ' + ((o.tok || {}).poison ? 'D3 damage' : 'a Poison token on a 3'),
      hit: (p, s, o, r) => ((o.tok || {}).poison ? harmDo(p, s, o, r) : r === 3 && harmTok(s, o, 'poison') ? 'Poison token' : 'no effect'),
      no: 'Not within 3"',
      off: p => poisonHit(...p.c),
    },
    pdem: {
      n: 'Poisonous Demise',
      t: 'Each enemy operative visible to and within 3" of it gains a Poison token, or suffers 1 damage if it already has one.',
      who: 'foe',
      many: 1,
      hit: (p, s, o) => (harmTok(s, o, 'poison') ? 'Poison token' : harmDo(p, s, o, 1)),
    },
  },
  APE: {
    nurg: ['Nurglings', 'S'],
  },
  XR: {
    Toxic: '+1 to both Dmg stats against an enemy operative that had one of your Poison tokens at the start of the action.',
  },
  FREEFX: {
    Toxic: [['s', 'a', { tox: 1 }], ['f', 'ad', { tox: 1 }]],
    'Disgustingly Resilient': [['s', 'd', { dr: 1 }], ['f', 'ad', { dr: 1 }]],
    'Sickening Resilience': [['s', 'd', { sick: 1 }], ['f', 'ad', { sick: 1 }]],
    Contagion: [['s', 'd', { cont: 1 }], ['f', 'ad', { cont: 1 }]],
    'Cloud of Flies': [['s', 'd', { obs: 1 }]],
    'Curse of Rot': [['sf', 'a', { fx: 'curse' }]],
    'Plague Bells': [['s', 'a', { noinj: 1 }], ['f', 'ad', { noinj: 1 }]],
    'Plague Rounds': [['s', 'a', { wr: { sev: 1 } }]],
    'Repulsive Fortitude': [['s', 'd', { crit5: 1 }]],
  },
  hooks: {
    ways: (s, x) => (x.n === 'Contagion' && isT(s, 'plague-marines') && alive(s).some(o => o.tpl === 'icon') ? [{ k: 'icon', n: x.n + ': Icon Bearer in enemy territory', c: 0 }] : []),
    /* Plague Rounds */
    wpUp: (s, L) =>
      isT(s, 'plague-marines') && eqHas(s, 'Plague Rounds')
        ? L.map(x => (/^bolt(gun| pistol)$/i.test(x[0]) ? x.slice(0, 6).concat([...new Set((x[6] || '').split(', ').concat('Severe', 'Poison'))].filter(Boolean).join(', ')) : x))
        : null,
    foeTick: s => (isT(s, 'plague-marines') ? [['pois', `Toxic: has a Poison token ${ib('kw|tox', 'Toxic explain')}`]] : []),
    tick: s => (isT(s, 'plague-marines') ? [['dr', 'Disgustingly Resilient (D6 per attack dice with 3+ damage)']] : []),
    boxSay: (w, o) => (o.tpl === 'sk' ? ['<b>Brutish:</b> Critical Dmg on it can be inflicted as Normal Dmg instead.'] : []),
  },
});
/* Contagion against the operative that rolls: '' = no, 'fight' = certainly, because it is within control range, otherwise the condition */
function contAsk(side) {
  const d = D(),
    s = side ? d.ds : d.as,
    e = side ? d.as : d.ds,
    o = dOp(side),
    x = dOp(1 - side);
  if (s === e || (side && d.mode === 'shoot') || !isT(e, 'plague-marines') || !ployOn(e, 'Contagion')) return '';
  const pois = !!(o && o.tok && o.tok.poison),
    icon = alive(e).some(y => y.tpl === 'icon');
  if (d.mode === 'fight' && x && isTeamOp(x) && (pois || x.tpl === 'icon')) return 'fight';
  return pois ? 'has a Poison token and is within 3" of a Plague Marine' : icon ? 'is within 3" of the Icon Bearer' : '';
}
const contOn = side => {
  if (FRM) return !!fm(1 - side, 'cont');
  const q = contAsk(side);
  return q === 'fight' || !!(q && dOpt(side).cont);
};

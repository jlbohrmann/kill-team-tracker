/* teams/wyrmblade: Wyrmblade: datacards, ploys, equipment; operatives in hiding, Cult Ambush, Quicksilver Strike, Assassinate, Soulsight, Divert and Disappear, Explosive Traps */
const WYNE = ['wyle', 'wygu', 'wyhg', 'wyic', 'wywa'],
  WYAG = ['wyke', 'wylo', 'wysn', 'wyst'],
  WYBUTT = ['Gun butt', 'M', 3, 4, 2, 3, ''],
  WYAUTO = ['Autogun', 'R', 4, 4, 2, 3, ''],
  WYSHOT = ['Shotgun', 'R', 4, 3, 3, 3, 'Range 6"'];
/* a Neophyte, and a Cult Agent */
const wyNe = (k, n, wp, ab, x) => Object.assign({ k, n, apl: 2, mv: 6, sv: 5, w: 7, base: 25, wp, ab }, x);
const wyAg = (k, n, wp, ab) => ({ k, n, apl: 3, mv: 6, sv: 4, w: 9, base: 32, wp, ab });
const WYSOUL = 'One enemy operative visible to it gains your Soulsight token, until the end of the battle or until this action is performed again. ';
addTeam('wyrmblade', {
  ctl: [{ n: 'Icon Bearer', op: ['wyic'], me: 1 }],
  data: {
    arch: ['Infiltration', 'Seek & Destroy'],
    about: 'A Genestealer Cult ambush force: many fragile Neophytes, some of them hidden at the start, and up to two deadly Cult Agents. Strongest when it changes from Conceal to Engage.',
    size: 14,
    cnt: { wyke: 2, wylo: 2, wysn: 2, wyst: 2 },
    sel: '1 Neophyte Leader and 13 other selections. A Cult Agent (Kelermorph, Locus, Sanctus Sniper, Sanctus Talon) counts as two, up to two of them. Up to two Gunners and two Heavy Gunners, each with a different weapon. Only Warriors can be taken more than once.',
    ops: [
      wyNe(
        'wyle',
        'Neophyte Leader',
        [
          ['Autogun', 'R', 4, 3, 2, 3, ''],
          ['Bolt pistol', 'R', 4, 3, 3, 4, 'Range 8"'],
          ['Master-crafted autopistol', 'R', 4, 3, 2, 4, 'Range 8", Lethal 5+'],
          ['Shotgun', 'R', 4, 2, 3, 3, 'Range 6"'],
          ['Web pistol', 'R', 4, 3, 3, 4, 'Range 6", Severe, Stun'],
          ['Chainsword', 'M', 4, 3, 4, 5, ''],
          WYBUTT,
          ['Power maul', 'M', 4, 3, 4, 6, 'Shock'],
          ['Power pick', 'M', 4, 3, 4, 5, 'Rending'],
        ],
        [['Shadow Vector', 'Once per Turning Point you can use Slink into Darkness or Coiled Serpent for 0CP, if it is for a Neophyte visible to the Leader.']],
        { w: 8, lead: 1, must: 1, lo: [[['Autogun', 'Shotgun'], ['Gun butt']], [['Bolt pistol', 'Master-crafted autopistol', 'Web pistol'], ['Chainsword', 'Power maul', 'Power pick']]] },
      ),
      wyAg(
        'wyke',
        'Kelermorph',
        [
          ['Liberator autostubs (hypersense)', 'R', 5, 3, 3, 4, 'Range 6", Saturate, Seek Light, Hypersense'],
          ['Liberator autostubs (long range)', 'R', 4, 4, 3, 4, 'Piercing Crits 1, Rending'],
          ['Liberator autostubs (short range)', 'R', 5, 3, 3, 4, 'Range 8", Piercing 1, Rending'],
          ['Kelermorph knife', 'M', 3, 4, 3, 4, 'Rending'],
        ],
        [
          ['Expert Gunslinger', 'It can perform two Shoot actions during its activation.'],
          ['Heroic Inspiration', 'Once it has incapacitated an enemy operative in this Turning Point: Neophytes visible to and within 3" of it have Severe when they shoot, fight or retaliate.'],
          ['Hypersense', 'With this profile of its weapon enemy operatives cannot be obscured.'],
        ],
      ),
      wyAg('wylo', 'Locus', [['Barbed tail', 'R', 4, 3, 3, 4, 'Range 3", Silent'], ['Locus blades', 'M', 5, 3, 4, 6, 'Lethal 5+']], [
        ['Expert Swordsman', 'It can perform two Fight actions during its activation. After a Fight action, if no enemy operative is within its control range any more, it can perform a free Charge of up to 3", even if it has already charged. A Dash is still possible afterwards.'],
        ['Quicksilver Strike', 'Once per Turning Point, after an enemy operative has moved or was set up with an action: the Locus interrupts with a free Charge of up to 3" that ends within control range of that operative. Its order can change for it.'],
        ['Bladed Stance', 'When it fights or retaliates, you can resolve one of your successes before the normal order. It has to block.'],
      ]),
      wyNe(
        'wygu',
        'Neophyte Gunner',
        [
          ['Flamer', 'R', 4, 2, 3, 3, 'Range 8", Saturate, Torrent 2"'],
          ['Grenade launcher (frag)', 'R', 4, 4, 2, 4, 'Blast 2"'],
          ['Grenade launcher (krak)', 'R', 4, 4, 4, 5, 'Piercing 1'],
          ['Webber', 'R', 4, 3, 3, 4, 'Range 12", Severe, Stun'],
          WYBUTT,
        ],
        [],
        { slots: 2, lo: [[['Flamer', 'Grenade launcher', 'Webber']]], loMax: ['Flamer', 'Grenade launcher', 'Webber'].map(n => [[n], 1, `only one Gunner with the ${n.toLowerCase()}`]) },
      ),
      wyNe(
        'wyhg',
        'Neophyte Heavy Gunner',
        [
          ['Heavy stubber (focused)', 'R', 5, 4, 4, 5, 'Heavy (Dash only)'],
          ['Heavy stubber (sweeping)', 'R', 4, 4, 4, 5, 'Heavy (Dash only), Torrent 1"'],
          ['Mining laser', 'R', 5, 4, 5, 6, 'Heavy (Dash only), Piercing 1'],
          ['Seismic cannon (long-wave)', 'R', 6, 4, 2, 2, 'Blast 1", Heavy (Dash only), Stun'],
          ['Seismic cannon (short-wave)', 'R', 4, 3, 4, 4, 'Range 6", Heavy (Dash only), Piercing Crits 1, Stun'],
          WYBUTT,
        ],
        [['Heavy Weapon Bipod', 'When it shoots with a weapon of its datacard and has not moved in this activation, or when it counteracts, that weapon has Ceaseless. If it already has Ceaseless (Cult Ambush), it has Relentless instead. It can still move after shooting.']],
        { base: 32, slots: 2, lo: [[['Heavy stubber', 'Mining laser', 'Seismic cannon']]], loMax: ['Heavy stubber', 'Mining laser', 'Seismic cannon'].map(n => [[n], 1, `only one Heavy Gunner with the ${n.toLowerCase()}`]) },
      ),
      wyNe('wyic', 'Neophyte Icon Bearer', [WYAUTO, WYSHOT, WYBUTT], [
        ['Icon Bearer', 'When determining control of a marker, its APL stat counts as 1 higher. This is not a change to the APL stat.'],
        ['Overthrow the Oppressors', 'Once per Turning Point, when a ready Neophyte is incapacitated while visible to and within 6" of it: before it is removed, it can perform a free Shoot action (its order can change), or you use A Plan Generations in the Making on it for 0CP.'],
      ], { lo: [[['Autogun', 'Shotgun']]] }),
      wyAg('wysn', 'Sanctus Sniper', [['Sanctus sniper rifle (mobile)', 'R', 4, 3, 3, 4, ''], ['Sanctus sniper rifle (stationary)', 'R', 4, 2, 3, 3, 'Devastating 3, Heavy (Dash only), Silent'], ['Fists', 'M', 4, 3, 2, 4, '']], [
        ['Target Vulnerability (1AP)', 'Until the end of its activation the stationary profile of its rifle has Lethal 5+. Not within enemy control range.'],
        ["Familiar's Soulsight (1AP)", WYSOUL + 'When the Sniper shoots that operative: Saturate, and it cannot be obscured. Not within enemy control range.'],
      ]),
      wyAg('wyst', 'Sanctus Talon', [['Sanctus bio-dagger', 'M', 4, 3, 3, 6, 'Lethal 4+, Shock']], [
        ['Creeping Shadow', 'It can Charge with a Conceal order. After a Fight action it can at once perform a free Dash, or a free Fall Back of up to 3", even if another action would prevent that.'],
        ['Assassinate (2AP)', 'One enemy operative that it is not visible to: a free Charge (no additional 2") that ends within control range of that operative, then a free Fight against it. After its first strike it can strike with another success at once. Only with a Conceal order and not within enemy control range.'],
        ["Familiar's Soulsight (1AP)", WYSOUL + 'When the Talon fights or retaliates against that operative: Balanced and Brutal. Not within enemy control range.'],
      ]),
      wyNe('wywa', 'Neophyte Warrior', [WYAUTO, WYSHOT, WYBUTT], [['Group Activation', 'When it is expended, you activate another ready Warrior before your opponent, if there is one. Never more than two in succession.']], { multi: 1, grpA: 1, lo: [[['Autogun', 'Shotgun']]] }),
    ],
    fac: [
      [
        'Familiar Territory',
        'Up to one third of the kill team can be set up in HIDING, beside the killzone, but no Cult Agent. In the Firefight phase it is activated as normal: expend it, or it emerges. Then it is set up wholly within 6" of your drop zone and more than 6" from enemy operatives, with an order of your choice. This counts as Reposition (1AP), and the activation continues. A Warrior that emerges ignores its Group Activation. Operatives still in HIDING at the end of the second Turning Point are incapacitated.',
      ],
      ['Cult Agent', 'When a Cult Agent is shot at, Piercing and Saturate are ignored. If it can retain a cover save, it can retain one more, or one of them as a critical success. Not cumulative with improved cover saves from Vantage terrain.'],
      ['Cult Ambush', 'When one of your operatives shoots or fights during its activation: Ceaseless, if its order was changed from Conceal to Engage at the start of that activation, or no enemy operative could see it then.'],
    ],
    ploys: [
      ['The Day Is at Hand', 'S', 'Order changed from Conceal to Engage: ranged weapons have Rending, melee weapons +1 Atk (max. 5) in that activation.'],
      ['Crossfire', 'S', 'Shooting an operative that another of your operatives has already shot in this Turning Point: Accurate 1.'],
      ['One with the Shadows', 'S', 'With a Conceal order and Light terrain in between: obscured.'],
      ['Divert and Disappear', 'S', 'Up to three operatives perform a free Dash or a free Charge of up to 3".'],
      ['Slink into Darkness', 'F', 'At the end of its activation: change from Engage to Conceal, once per battle for each operative.'],
      ['Coiled Serpent', 'F', 'First attack after a change from Conceal to Engage: one normal success becomes critical.'],
      ['Unquestioning Loyalty', 'F', 'A Neophyte within 3" takes the attack for a Cult Agent or the Leader.'],
      ['A Plan Generations in the Making', 'F', 'An incapacitated Neophyte performs a free mission action before it is removed.'],
    ],
    eq: [
      ['Blasting Charges', 'Once per Turning Point a Neophyte can use a blasting charge: Atk 4, Hit 4+, Dmg 3/5, Range 4", Blast 1", Saturate.', { tp: 1 }],
      ['Cult Knives', 'Your Neophytes have a cult knife: Atk 3, Hit 4+, Dmg 3/4.'],
      ['Explosive Traps', 'Two Mines instead of one. Your own operatives do not set them off and are not hurt. You cannot select the universal Mines as well.', { no: 'mines' }],
      ['Spotlights', 'When your operatives shoot, a target visible to and within 6" of one of your Neophytes cannot be obscured, if that Neophyte is not within enemy control range.'],
    ],
    xw: {
      'f:Blasting Charges': ['Blasting charge', 'R', 4, 4, 3, 5, 'Range 4", Blast 1", Saturate', { k: 'tp', n: 'Blasting Charges', ops: WYNE }],
      'f:Cult Knives': ['Cult knife', 'M', 3, 4, 3, 4, '', { ops: WYNE }],
    },
  },
  tokens: [
    { k: 'wyhi', f: 'away', n: 'In hiding', t: 'It is not in the killzone. It can emerge when it is activated; still in hiding at the end of the second Turning Point, it is incapacitated.', sym: 'hole', col: '#c9b6ff', on: 'own', c: 'R', get: (s, o) => !!o.away },
    { k: 'wyso', n: 'Soulsight', t: 'For the Sanctus Sniper: Saturate, and it cannot be obscured. For the Sanctus Talon: Balanced and Brutal.', sym: 'eye', col: '#c79bff', on: 'foe', c: 'A', bad: 1 },
    { k: 'wysh', n: 'Crossfire', t: 'It was already shot at in this Turning Point: another operative that shoots it has Accurate 1.', sym: 'aim', col: '#ff7d72', on: 'foe', c: 'S', bad: 1, get: (s, o) => g().ops.some((l, i) => isWy(i) && ployOn(i, 'Crossfire')) && wyShot(o).length > 0 },
    { k: 'wykt', f: 'wyKt', n: 'Heroic Inspiration', t: 'It has incapacitated an enemy operative in this Turning Point: Neophytes within 3" of it have Severe.', sym: 'star', col: '#ffd34d', on: 'own', op: ['wyke'], c: 'A', tp: 1, get: (s, o) => o.wyKt === g().tp },
    { k: 'wysl', n: 'Slink into Darkness', t: 'Used for this operative, not again in this battle.', sym: 'SD', col: '#8fa8c9', on: 'own', used: 1, c: 'F' },
    { k: 'wyov', n: 'Overthrow the Oppressors', t: 'Used in this Turning Point.', sym: 'flag', col: '#ff9a6b', on: 'own', op: ['wyic'], used: 1, tp: 1, c: 'A', ab: 1 },
    { k: 'wysv', n: 'Shadow Vector', t: 'Used in this Turning Point.', sym: 'SV', col: '#ffd34d', on: 'own', op: ['wyle'], used: 1, tp: 1, c: 'A', ab: 1 },
    { k: 'wyqs', n: 'Quicksilver Strike', t: 'Used in this Turning Point.', sym: 'blade', col: '#9fd0ff', on: 'own', op: ['wylo'], used: 1, c: 'A', ab: 1, get: s => onceTP(s, 'wyqs') === g().tp },
    eqTok('wybc', 'Blasting Charges', 'flame', '#ffb36b'),
  ],
  markers: [1, 2].map(i => ({
    k: 'wytr' + i,
    n: 'Explosive Traps ' + i,
    sh: 'Trap ' + i,
    t: 'Mines: the first enemy operative within control range suffers D3+3 damage, then the marker is removed. Your own operatives are ignored.',
    sym: 'mine',
    col: '#e08a3c',
    r: 1,
    ask: 1,
    c: 'own gap2 door2',
    h: 'set up like Mines',
    on: s => plSetOn() && isWy(s) && eqHas(s, 'Explosive Traps') && !wyTrap(s)[i],
    info: 'fe|wyrmblade|Explosive Traps',
  })),
  PLOYX: {
    'The Day Is at Hand': {
      k: 'After a change from Conceal to Engage: ranged weapons have Rending, melee weapons +1 Atk (max. 5).',
      e: ['Whenever one of your operatives is activated and its order is changed from Conceal to Engage, until the end of that activation:', 'its ranged weapons have Rending;', 'its melee weapons have +1 Atk, to a maximum of 5.'],
      m: 'sf',
      r: 'a',
      dn: 'Order changed to Engage: Rending, or +1 melee Atk (max. 5).',
    },
    Crossfire: {
      k: 'Shooting a target that another of your operatives has already shot in this TP: Accurate 1.',
      e: ['Until the end of the TP, whenever one of your operatives shoots an operative that another one of your operatives has already shot in this TP, its ranged weapons have Accurate 1.'],
      m: 's',
      r: 'a',
      dn: 'Already shot by another operative: Accurate 1.',
    },
    'One with the Shadows': {
      k: 'With a Conceal order your operatives are obscured if Light terrain is intervening.',
      e: ['Until the end of the TP, whenever one of your operatives with a Conceal order is shot at and Light terrain is intervening, it is obscured.', 'Not if that Light terrain is within 1" of either operative.'],
      m: 's',
      r: 'd',
      dn: 'Conceal order and Light terrain in between: obscured.',
    },
    'Divert and Disappear': {
      k: 'Up to three operatives perform a free Dash or a free Charge of up to 3", with an order of your choice.',
      e: ['Select up to three of your operatives. Each performs a free Dash, or a free Charge of no more than 3", with an order of your choice.', 'A Cult Agent counts as two operatives. It can perform a free Fall Back of up to 3" instead; then its APL is 1 lower until the end of its next activation.'],
    },
    'Slink into Darkness': {
      k: 'An operative that has finished its activation changes from Engage to Conceal.',
      w: 'At the end of the activation of one of your operatives with an Engage order.',
      e: ['Change its order to Conceal.', 'Only once per battle for each operative.'],
    },
    'Coiled Serpent': {
      k: 'One normal success of your attack becomes a critical one.',
      w: 'After rolling the attack dice for one of your operatives that shoots or fights.',
      e: ['Its order was changed from Conceal to Engage at the start of this activation, and this is its first Shoot or Fight action in it.', 'Retain one of your normal successes as a critical success instead. Not more than once per activation.'],
      m: 'sf',
      r: 'a',
      dn: 'One normal success becomes critical.',
    },
    'Unquestioning Loyalty': {
      k: 'A Neophyte takes the attack for a Cult Agent or the Leader.',
      w: 'When a Cult Agent or the Leader is selected as the target of a shot or to be fought against, not with Blast or Torrent.',
      e: ['Select another one of your Neophytes (not the Leader) visible to and within 3" of it. It becomes the target instead, even if it could not be selected as normal.', 'In a fight it counts as within control range of the attacker. When it is shot at, it is only in cover or obscured if the original target was.'],
      m: 'sf',
      r: 'd',
    },
    'A Plan Generations in the Making': {
      k: 'It performs a free mission action before it is removed.',
      w: 'When one of your Neophytes is incapacitated.',
      e: ['It can perform one free mission action before it is removed from the killzone.'],
    },
  },
  MOM: {
    'Slink into Darkness': { at: 'act', if: (a, o) => (a.ca || a.int ? NOCA : o.order !== 'E' ? 'Only with an Engage order' : tokUsed(o, 'wysl') ? 'Already used for this operative in this battle' : !a.acts.length ? 'At the end of its activation' : '') },
    'Coiled Serpent': { at: 'atk roll', by: 'a', if: () => (!wyChg(g().act) ? 'Only after a change from Conceal to Engage' : wyAtks(g().act) !== 1 ? 'Only for its first Shoot or Fight action' : evalAtk(0, (D().res || { a: [] }).a).N ? '' : 'No normal success to change') },
    'Unquestioning Loyalty': {
      at: 'target',
      by: 'd',
      if: () => (!dOp(1) || !WYAG.concat('wyle').includes(dOp(1).tpl) ? 'Only for a Cult Agent or the Leader' : D().mode === 'shoot' && (rl(D().aw, 'blast') || rl(D().aw, 'tor')) ? 'Not against Blast or Torrent' : atkSwap('Unquestioning Loyalty').length ? '' : 'No other Neophyte left'),
    },
    'A Plan Generations in the Making': { at: 'inc', op: o => WYNE.includes(o.tpl) },
  },
  /* the Brood Brothers have a ploy of the same name */
  SWAP: {
    'Unquestioning Loyalty': {
      get t() {
        return isT(D().ds, 'brood-brother') ? 'Another BROODGUARD operative (not the LEADER) visible to and within 3" of' : 'Another Neophyte (not the Leader) visible to and within 3" of';
      },
      l: s => ownOps(s).filter(o => (isT(s, 'brood-brother') ? bbGuard(o) && !bbLead(s, o) && (!g().act.atk.bbV || o.tpl === 'bbve') : WYNE.includes(o.tpl) && o.tpl !== 'wyle')),
    },
  },
  FEX: {
    'Blasting Charges': ['Once per TP one of your Neophytes can use this ranged weapon:', '<b>Blasting charge</b>: Atk 4, Hit 4+, Dmg 3/5, Range 4", Blast 1", Saturate.'],
    'Cult Knives': ['Your Neophytes have this melee weapon:', '<b>Cult knife</b>: Atk 3, Hit 4+, Dmg 3/4.'],
    'Explosive Traps': ['You set up two Mines (see universal equipment) with this one option. You cannot select the universal Mines as well.', 'Your own operatives are ignored for their effects: they cannot set them off and suffer no damage from them.', 'The first enemy operative that has one within its control range suffers D3+3 damage. That marker is then removed.'],
    Spotlights: ['Whenever one of your operatives shoots, the target cannot be obscured if it is visible to and within 6" of one of your Neophytes that is not within control range of an enemy operative.'],
  },
  UACT: {
    wysn: [['wytv', 'Target Vulnerability'], ['wyfs', "Familiar's Soulsight"]],
    wyst: [['wyas', 'Assassinate'], ['wyfs', "Familiar's Soulsight"]],
  },
  UTX: {
    wytv: 'Until the end of its activation the stationary profile of its Sanctus sniper rifle has Lethal 5+. Not within control range of an enemy operative.',
    wyfs: WYSOUL + 'For the Sniper: Saturate against it, and it cannot be obscured. For the Talon: Balanced and Brutal against it. Not within control range of an enemy operative.',
    wyas: '2AP. One enemy operative that this operative is not visible to. It performs a free Charge of no more than its Move stat that ends within control range of that operative, and then a free Fight against it: after the first strike it can strike with another success at once, before your opponent. Not with an Engage order or within control range of an enemy operative.',
  },
  UAX: {
    wytv: { do: a => ((a.wyTv = 1), 'the stationary profile has Lethal 5+') },
    wyfs: {
      to: a => foeOps(a.s, a.ctrl).filter(x => !tokUsed(x, 'wyso')),
      do: (a, o, x) => {
        g().ops.flat().forEach(y => y.tok && delete y.tok.wyso);
        tokUse(x, 'wyso');
        return `${x.name} gains the Soulsight token`;
      },
    },
    wyas: {
      why: (a, o) => (o.order !== 'C' ? 'only with a Conceal order' : ['rep', 'dash', 'fb', 'chg', 'fgt'].filter(k => didAct(a, k)).map(k => 'not after ' + ACTN[k])[0] || ''),
      to: a => foeOps(a.s, a.ctrl),
      do: (a, o, x) => {
        freeAct(a, 'chg', `Charge (Assassinate, up to its Move)`);
        freeAct(a, 'fgt', 'Fight (Assassinate)');
        a.cr = 1;
        atkStart('fgt');
        a.atk.wyas = [sideOf(x), x.id];
        atkAim([sideOf(x), x]);
        return `Charge and Fight against ${x.name}`;
      },
    },
  },
  APE: { wydd: ['Divert and Disappear', 'S'] },
  LASTACT: {
    'A Plan Generations in the Making': { team: 'wyrmblade', ploy: 1, only: ['op'], no: [], t: () => 'one free mission action.' },
    'Overthrow the Oppressors': {
      team: 'wyrmblade',
      tok: 'wyov',
      by: s => alive(s).concat(g().ops[s].filter(o => o.inc && !o.iq)).find(o => o.tpl === 'wyic' && !o.away && !tokUsed(o, 'wyov')),
      if: (s, o) => WYNE.includes(o.tpl) && o.st === 'R',
      only: ['sht', 'op'],
      no: [],
      t: (o, by) => `If it is visible to and within 6" of ${by.name}, it`,
    },
    'Quicksilver Strike': { team: 'wyrmblade', ploy: 1, live: 1, ord: 1, only: ['chg'], no: [], t: () => 'one free Charge action of up to 3" that ends within control range of the enemy operative that has moved.' },
  },
  HARM: {
    wytr: { n: 'Explosive Traps', i: 'fe|wyrmblade|Explosive Traps', t: 'The enemy operative suffers D3+3 damage. The marker is then removed.', who: 'foe', d: 3, p: 3 },
  },
  OPSQ: {
    'Divert and Disappear': {
      t: 'Up to three operatives. A Cult Agent counts as two of them.',
      max: 3,
      if: (s, o, p) => !WYAG.includes(o.tpl) || !p || p.max - p.did.length > 1,
      opts: (s, o) => [
        ['Edash', 'Free Dash, Engage order'],
        ['Cdash', 'Free Dash, Conceal order'],
        ['Echg', 'Free Charge of up to 3", Engage order'],
        ...(o.tpl === 'wyst' ? [['Cchg', 'Free Charge of up to 3", Conceal order']] : []),
        ...(WYAG.includes(o.tpl) ? [['Efb', 'Free Fall Back of up to 3", Engage order, −1 APL'], ['Cfb', 'Free Fall Back of up to 3", Conceal order, −1 APL']] : []),
      ],
      do: (s, o, p, v) => {
        const k = v.slice(1);
        o.order = v[0];
        posMove(o);
        if (WYAG.includes(o.tpl)) p.max--;
        if (k === 'fb') apeAdd(o, 'wydd');
        return `free ${ACTN[k]}, ${ORDN[o.order]} order${k === 'fb' ? ', −1 APL' : ''}`;
      },
    },
  },
  FREEFX: {
    'Cult Ambush': [['s', 'a', { wr: { cea: 1 } }], ['f', 'a', { wr: { cea: 1 } }]],
    'wyrmblade:Heavy Weapon Bipod': { Ceaseless: [['s', 'a', { wr: { cea: 1 } }]], 'with Cult Ambush': [['s', 'a', { wr: { rel: 1 } }]] },
    'The Day Is at Hand': [['s', 'a', { wr: { ren: 1 } }], ['f', 'a', { atk: 1 }]],
    'wyrmblade:Crossfire': [['s', 'a', { wr: { acc: 1 } }]],
    'One with the Shadows': [['s', 'd', { obs: 1 }]],
    Assassinate: [['f', 'a', { dbl: 1 }]],
  },
  rules: [
    { n: 'Cult Ambush', m: 'sf', r: 'a', act: 1, if: c => wyAmb(c.a), fx: { wr: { cea: 1 } } },
    { n: 'Heavy Weapon Bipod', m: 's', r: 'a', op: ['wyhg'], wp: '^(heavy stubber|mining laser|seismic)', if: c => hyStill(c), fx: c => ({ wr: wyAmb(c.a) ? { rel: 1 } : { cea: 1 } }) },
    { n: 'The Day Is at Hand', m: 's', r: 'a', ploy: 1, act: 1, if: c => wyChg(c.a), fx: { wr: { ren: 1 } } },
    { n: 'The Day Is at Hand', m: 'f', r: 'a', ploy: 1, act: 1, if: c => wyChg(c.a), fx: { atk: 1, max: 5 } },
    { n: 'Crossfire', m: 's', r: 'a', ploy: 1, if: c => !!c.x && !!c.o && wyShot(c.x).some(i => i !== c.o.id), fx: { wr: { acc: 1 } } },
    { n: 'One with the Shadows', m: 's', r: 'd', ploy: 1, if: c => !!c.o && c.o.order === 'C', ask: 'Light terrain is intervening, and not within 1" of either operative', fx: { obs: 1 } },
    { n: 'Coiled Serpent', m: 'sf', r: 'a', fp: 'atk', fx: { n2c: 1 } },
    { n: 'Cult Agent', m: 's', r: 'd', op: WYAG, fx: { noprc: 1, nosat: 1, cov: 2 } },
    { n: 'Hypersense', m: 's', r: 'a', op: ['wyke'], wp: '^liberator autostubs \\(hyper', fx: { noobs: 1 } },
    { n: 'Heroic Inspiration', m: 's', r: 'a', op: WYNE, if: c => wyHero(c.s), ask: 'it is visible to and within 3" of the Kelermorph', fx: { wr: { sev: 1 } } },
    { n: 'Heroic Inspiration', m: 'f', r: 'ad', op: WYNE, if: c => wyHero(c.s), ask: 'it is visible to and within 3" of the Kelermorph', fx: { wr: { sev: 1 } } },
    { n: 'Bladed Stance', m: 'f', r: 'ad', op: ['wylo'], fx: { bs: 1 } },
    { n: 'Target Vulnerability', m: 's', r: 'a', op: ['wysn'], wp: '\\(stationary\\)', if: c => !!(c.a && c.a.wyTv), fx: { wr: { leth: 5 } } },
    { n: "Familiar's Soulsight", x: 'Sniper', m: 's', r: 'a', op: ['wysn'], wp: '^sanctus', if: c => tokUsed(c.x || {}, 'wyso'), fx: { wr: { sat: 1 }, noobs: 1 } },
    { n: "Familiar's Soulsight", x: 'Talon', m: 'f', r: 'ad', op: ['wyst'], wp: '^sanctus', if: c => tokUsed(c.x || {}, 'wyso'), fx: { wr: { bru: 1, bal: 1 } } },
    { n: 'Assassinate', m: 'f', r: 'a', op: ['wyst'], if: c => !!(c.a && c.a.atk && c.a.atk.wyas), fx: { dbl: 1 } },
    { n: 'Spotlights', m: 's', r: 'a', eq: 1, if: c => ownOps(c.s).some(o => WYNE.includes(o.tpl)), ask: 'the target is visible to and within 6" of a Neophyte that is not within enemy control range', fx: { noobs: 1 } },
  ],
  btns: [
    { k: 'wyun', n: 'Cult Ambush', tog: { on: a => a.wyU, set: (a, o, s, v) => (a.wyU = v ? 1 : 0) }, if: a => !a.ca && !a.int && !wyChg(a) && !a.wyEm && !wyAtks(a), lab: 'Cult Ambush: no enemy operative could see it at the start of this activation, Ceaseless' },
    { k: 'wyes', n: 'Expert Swordsman', op: ['wylo'], if: a => wyFought(a) && a.cr !== 1, lab: 'Expert Swordsman: free Charge of up to 3"', do: a => wyFree(a, 'chg', 'Charge (Expert Swordsman, up to 3")') },
    { k: 'wycd', n: 'Creeping Shadow', op: ['wyst'], if: a => wyFought(a), lab: 'Creeping Shadow: free Dash', do: a => wyFree(a, 'dash', 'Dash (Creeping Shadow)') },
    { k: 'wycf', n: 'Creeping Shadow', op: ['wyst'], if: a => wyFought(a) && a.cr !== 0, lab: 'Creeping Shadow: free Fall Back of up to 3"', do: a => wyFree(a, 'fb', 'Fall Back (Creeping Shadow, up to 3")') },
    {
      k: 'wyqs',
      n: 'Quicksilver Strike',
      foe: 1,
      per: 'tp',
      if: (a, o, s) => justMoved(a) && !!opTpl(s, 'wylo'),
      lab: 'Quicksilver Strike: the Locus interrupts with a free Charge of up to 3" to this operative',
      do: (a, o, v, s) => (tmFree(s, opTpl(s, 'wylo'), 'Quicksilver Strike'), ''),
    },
    {
      k: 'wytp',
      n: 'Explosive Traps',
      foe: 1,
      trap: 1,
      if: (a, o, s) => trapDue(a) && wyTraps(s).length > 0,
      t: (a, o) => `Is one of these markers within control range of ${o.name}?`,
      pick: (a, o, s) => wyTraps(s).map(i => [i, 'Marker ' + i, 'D3+3 damage']),
      do: (a, o, v, s) => {
        const G = g();
        (G.wyX = G.wyX || [{}, {}])[s] = Object.assign({}, G.wyX[s], { [v]: 1 });
        harmAsk('wytr', s, null, { c: [a.s, a.id], fix: 1 });
        return `marker ${v} goes off`;
      },
    },
  ],
  hints: [
    { n: 'Cult Ambush', if: a => wyAmb(a) && !a.wyU, t: 'its weapons have Ceaseless in this activation.' },
    { n: 'The Day Is at Hand', if: a => wyChg(a) && ployOn(a.s, 'The Day Is at Hand'), t: 'Rending for ranged weapons, +1 Atk (max. 5) for melee weapons.' },
    { n: 'Slink into Darkness', if: a => a.wySl, t: 'it gets a Conceal order as soon as the activation is completed. No more actions.' },
    { n: 'Creeping Shadow', op: ['wyst'], if: (a, o) => !a.ca && o.order === 'C' && !a.acts.length, t: 'it can Charge with a Conceal order.' },
  ],
  hooks: {
    setup: () => wySetup(),
    ask: (a, o) => (o.away && isWy(a.s) && !a.ca ? { pre: 1, w: 'First it emerges, or it is expended.', h: wyOut(a, o) } : null),
    cost: (a, k) => (k === 'wyas' ? [2] : null),
    only: a => (a && a.atk && a.atk.wyas) || null,
    twice: (a, o, k) => !a.ca && ((k === 'sht' && o.tpl === 'wyke') || (k === 'fgt' && o.tpl === 'wylo')),
    chgC: (a, o) => (o.tpl === 'wyst' ? 'Creeping Shadow' : ''),
    actWhy: (a, o, k) => {
      if (a.wySl) return 'the end of its activation has begun';
      if (a.int && a.int.n === 'Overthrow the Oppressors' && /^(mis|op:)/.test(k) && wyPlan(a.s)) return 'A Plan Generations in the Making was already used in this Turning Point';
      return '';
    },
    did: (a, o, k) => {
      if (!a.int || a.int.n !== 'Overthrow the Oppressors' || !/^(mis|op:)/.test(k)) return;
      const x = ployBy(a.s, 'A Plan Generations in the Making');
      if (x) g().used[a.s][x.id] = 1;
      log(`${pname(a.s)}: A Plan Generations in the Making, 0CP`);
    },
    acted: o => {
      const a = g().act;
      if (!a || !a.wySl || a.id != o.id) return;
      o.order = 'C';
      tokUse(o, 'wysl');
    },
    endtp: () => {
      const G = g();
      if (G.tp < 2) return;
      wySides().forEach(s =>
        G.ops[s].filter(o => o.away && !o.inc).forEach(o => {
          delete o.away;
          Object.assign(o, { w: 0, inc: true, iq: 1 });
          log(`${o.name} is still in hiding at the end of Turning Point ${G.tp}: incapacitated`);
        }),
      );
    },
    shot: (att, o, as) => {
      const G = g();
      if (!att || !G || !isWy(as)) return;
      o.wySh = { tp: G.tp, l: wyShot(o).concat(att.id) };
      if (att.tpl === 'wyke' && !o.w && sideOf(o) !== as) att.wyKt = G.tp;
    },
    fought: (F, A0, D0) => {
      if (!A0 || !D0) return;
      if (A0.tpl === 'wyke' && !D0.w) A0.wyKt = g().tp;
      if (D0.tpl === 'wyke' && !A0.w) D0.wyKt = g().tp;
    },
    ways: (s, x) => {
      const G = g(),
        a = G.act,
        o = a && actOp(),
        l = isWy(s) && /^(Slink into Darkness|Coiled Serpent)$/.test(x.n) && opTpl(s, 'wyle');
      return l && a && !tokUsed(l, 'wysv') && a.s === s && WYNE.includes(o.tpl) ? [{ k: 'wysv', n: `${x.n}: Shadow Vector${o.id === l.id ? '' : ' (visible to the Leader)'}`, c: 0 }] : [];
    },
    way: (s, x, w, on) => {
      if (w.k !== 'wysv') return;
      const l = g().ops[s].find(o => o.tpl === 'wyle');
      if (on) tokUse(l, 'wysv');
      else if (l.tok) delete l.tok.wysv;
    },
    ploy: (s, n, back, a) => {
      if (!isWy(s)) return;
      if (n === 'Slink into Darkness' && a) a.wySl = back ? 0 : 1;
      if (n !== 'A Plan Generations in the Making' || back) return;
      const G = g(),
        p = (G.pend || []).find(x => x.k === 'ploy' && x.s === s && x.n === n);
      if (!p) return;
      G.pend.splice(G.pend.indexOf(p), 1);
      tmFree(s, opAt(s, p.op), n);
    },
    click: (k, t) => wyClick(k, t),
  },
});
/* ================= CODE ================= */
/* o.away = 'in hiding';   o.wySh = {tp, l: [ids of the operatives that have shot it]};   o.wyKt = Turning Point in which the Kelermorph has incapacitated somebody;   G.wyX[s] = {number of an Explosive Trap: 1 gone};
   a.wyEm = it emerged in this activation;   a.wyU = no enemy could see it at the start;   a.wyTv = Target Vulnerability;   a.wySl = Slink into Darkness;   a.atk.wyas = Assassinate: the only target */
const isWy = s => isT(s, 'wyrmblade');
const wySides = () => [0, 1].filter(s => isWy(s) && !gbNpo(s));
const wyShot = o => (o.wySh && o.wySh.tp === g().tp ? o.wySh.l : []);
const wyTrap = s => ((g() || {}).wyX || [])[s] || {};
const wyTraps = s => (isWy(s) && !gbNpo(s) && eqHas(s, 'Explosive Traps') ? [1, 2].filter(i => !wyTrap(s)[i]) : []);
const wyPlan = s => {
  const x = ployBy(s, 'A Plan Generations in the Making');
  return !!x && !!g().used[s][x.id];
};
/* order changed from Conceal to Engage at the start of this activation; without an order in hiding there is no change */
const wyChg = a => !!a && !a.ca && !a.int && !a.wyEm && scChg(a);
const wyAmb = a => !!a && !a.ca && !a.int && (wyChg(a) || !!a.wyEm || !!a.wyU);
const wyHero = s => {
  const k = opTpl(s, 'wyke');
  return !!k && k.wyKt === g().tp;
};
/* Shoot and Fight actions of this activation, the one going on included */
const wyAtks = a => a.acts.filter(x => x[0] === 'sht' || sameAct(x[0], 'fgt')).length;
const wyFought = a => !a.int && a.acts.length > 0 && sameAct(a.acts[a.acts.length - 1][0], 'fgt');
/* a free move that does not depend on the moves before it; after the free Charge a Dash is still possible */
function wyFree(a, k, n) {
  if (k === 'chg' && !didAct(a, 'chg')) a.chgD = 1;
  freeAct(a, k, n);
  a.cr = k === 'chg' ? 1 : null;
  return '';
}
/* ---------- set up in hiding ---------- */
const wyMax = s => Math.ceil(g().ops[s].filter(isTeamOp).length / 3);
const wySetup = () =>
  wySides()
    .map(s => {
      const L = g().ops[s].filter(o => isTeamOp(o) && WYNE.includes(o.tpl)),
        n = L.filter(o => o.away).length;
      return `<div class="box" style="border-color:${col(s)}"><h3 style="color:${col(s)}">${esc(pname(s))}: who is set up in hiding?${nib('Familiar Territory', s)}</h3><p class="sm">Up to one third (${wyMax(s)}), no Cult Agents. Tap the operatives that start beside the killzone.</p><div class="acts">${L.map(
        o => `<button data-a="f:wyhi" data-s="${s}" data-id="${esc(o.id)}" class="${o.away ? 'on' : ''}" aria-pressed="${!!o.away}" ${!o.away && n >= wyMax(s) ? 'disabled' : ''}>${esc(o.name)}<i>${o.away ? '✓ in hiding' : 'in the killzone'}</i></button>`,
      ).join('')}</div><p class="sm"><b>${n} in hiding.</b></p></div>`;
    })
    .join('');
function wyOut(a, o) {
  const ap = frApl(a, o) < 1 ? 'disabled' : '',
    b = (v, t) => `<button data-a="f:wyem" data-v="${v}" ${ap}><b>${ordSym(v)} Emerge with ${ORDN[v]}</b><span>${t}</span></button>`;
  return `<h4 class="ask">${esc(o.name)} is in hiding: emerge or stay?${nib('Familiar Territory', a.s)}</h4><p class="sm"><b>Emerging</b> counts as Reposition (1AP), then the activation continues. Wholly within 6" of your drop zone and more than 6" from enemy operatives.</p><div class="fch2">${b('E', 'All actions allowed, its weapons have Ceaseless.')}${b('C', 'No Charge, no Shoot (except Silent weapons).')}</div><div class="row"><button data-a="f:wyst">Expend it, it stays in hiding</button></div><p class="hint">Operatives still in hiding at the end of the second Turning Point are incapacitated.</p>`;
}
function wyClick(k, t) {
  const G = g(),
    a = G.act,
    o = a && actOp();
  if (k === 'wyhi') {
    const s = +t.dataset.s,
      x = opAt(s, t.dataset.id);
    if (!x || G.step !== 'pre-deploy' || !isWy(s)) return false;
    push();
    if (x.away) delete x.away;
    else x.away = 'in hiding';
    delete x.at;
    return true;
  }
  if (!o || !o.away || !isWy(a.s)) return false;
  if (k === 'wyst') {
    push();
    log(o.name + ' stays in hiding, expended');
    endAct();
    return true;
  }
  if (k !== 'wyem' || frApl(a, o) < 1) return false;
  push();
  delete o.away;
  o.order = t.dataset.v;
  Object.assign(a, { wyEm: 1, ok: 1, cr: 0, noGrp: 1 });
  actAdd('rep', 1, 'Emerges (Reposition)');
  a.acts[a.acts.length - 1][3] = 1;
  a.cr = 0;
  log(o.name + ' emerges');
  return true;
}

/* teams/legion-of-the-damned: Legion of the Damned: datacards, ploys, equipment; Arrive in Time of Need (reserve, Manifestation markers) and Pyromortis (level, dematerialise test) */
const LDS = ['Spectral weapons', 'M', 4, 3, 3, 4, 'Brutal'],
  LDB = ['Boltgun', 'R', 4, 3, 3, 4, ''],
  LDBOLT = /^bolt ?(gun|pistol)$/i;
addTeam('legion-of-the-damned', {
  data: {
    arch: ['Seek & Destroy', 'Security'],
    size: 8,
    sel: '1 Legionnaire Sergeant and 7 operatives from Ancient, Gunner, Incinerator, Spectral Legionnaire. Only Spectral Legionnaires can be taken more than once.',
    ops: [
      {
        k: 'ldse',
        n: 'Legionnaire Sergeant',
        apl: 2,
        mv: 6,
        sv: 3,
        w: 13,
        base: 32,
        lead: 1,
        must: 1,
        lo: [[['Bolt pistol'], ['Blazing blade']], [['Plasma pistol'], ['Chainsword']]],
        wp: [BP, PP, PS, ['Blazing blade', 'M', 5, 3, 4, 6, 'Lethal 5+'], ['Chainsword', 'M', 5, 3, 4, 5, '']],
        ab: [
          ['Grasp of Reality', 'Its Pyromortis level is 1 higher. When it counteracts, you can change its order first.'],
          ['Iron Halo', 'Once per battle, when an attack dice inflicts Normal Dmg on this operative, you can ignore that damage.'],
        ],
      },
      {
        k: 'ldan',
        n: 'Legionnaire Ancient',
        apl: 2,
        mv: 6,
        sv: 3,
        w: 12,
        base: 32,
        wp: [LDB, LDS],
        ab: [
          ['Vexilla Mortis', 'Once per Turning Point, when one of your operatives visible to it and within 6" of it is activated or materialises: until the end of the Turning Point, the Pyromortis level of that operative is 1 higher.'],
          ['Icon Bearer', "When determining control of a marker, treat this operative's APL stat as 1 higher. This is not a change to its APL stat."],
        ],
      },
      {
        k: 'ldgu',
        n: 'Legionnaire Gunner',
        apl: 2,
        mv: 6,
        sv: 3,
        w: 12,
        base: 32,
        lo: [[['Meltagun', 'Plasma gun']]],
        wp: [BP, ['Meltagun', 'R', 4, 3, 6, 3, 'Range 6", Devastating 4, Piercing 2'], ['Plasma gun (standard)', 'R', 4, 3, 4, 6, 'Piercing 1'], ['Plasma gun (supercharge)', 'R', 4, 3, 5, 6, 'Hot, Lethal 5+, Piercing 1'], LDS],
        ab: [],
      },
      {
        k: 'ldin',
        n: 'Legionnaire Incinerator',
        apl: 2,
        mv: 6,
        sv: 3,
        w: 12,
        base: 32,
        wp: [
          BP,
          ['Heavy flamer (standard)', 'R', 5, 2, 3, 3, 'Range 8", Heavy (Reposition only), Saturate, Torrent 2"'],
          ['Heavy flamer (deluge)', 'R', 4, 2, 3, 3, 'Range 4", Heavy (Reposition only), Saturate, Seek Light, Torrent 0"'],
          LDS,
        ],
        ab: [['Burning Vanguard', 'When it materialises, ignore the Heavy rule of its weapons until the end of that activation.']],
      },
      {
        k: 'ldsp',
        n: 'Spectral Legionnaire',
        apl: 2,
        mv: 6,
        sv: 3,
        w: 12,
        base: 32,
        multi: 1,
        wp: [LDB, LDS],
        ab: [['Flaming Vengeance', 'When it materialises, one of these: it counts as having performed the Dash action instead of the Reposition action; or its Pyromortis level is 1 higher until the end of that activation.']],
      },
    ],
    fac: [
      [
        'Arrive in Time of Need',
        'Set up: the Sergeant and one other operative as normal, all others in reserve. STRATEGIC GAMBIT in the first three Turning Points: place your two Manifestation markers wholly within your manifestation range, which is 2" times the Turning Point number, measured horizontally from your drop zone. An operative in reserve can only be activated when no other operative of yours in the killzone can be. It then materialises: set it up wholly within your manifestation range and contesting a Manifestation marker, or wholly within your drop zone. Outside your drop zone or within control range of an enemy operative it has an Engage order. This counts as its Reposition action. Then remove that Manifestation marker (from the drop zone: either one). After two operatives in a Turning Point, all others in reserve are expended.',
      ],
      [
        'Pyromortis',
        'The level of each operative is the Turning Point number, never above 4 and never more than 1 higher than the Turning Point number. Levels add up. Level 2: its APL stat becomes 3, and it can counteract regardless of its order. Level 3: two Shoot or two Fight actions during its activation (one of two Shoot actions with a bolt pistol or boltgun), and +1 to both Dmg stats of its weapons. Level 4: when it incapacitated enemy operatives in an activation or counteraction, it takes a dematerialise test at the end: a D3 for each of them. With any result of 1 each enemy operative visible to it and within 2" suffers D3 damage (PSYCHIC), then it is incapacitated.',
      ],
    ],
    ast: { n: 'Pyromortis', if: (s, o) => ldLv(s, o) >= 2, tw: (s, o) => ldLv(s, o) >= 3, one: '^(bolt pistol|boltgun)$', t: 'a bolt pistol or boltgun' },
    ploys: [
      ['Damnation Bolts', 'S', "Bolt pistols and boltguns have Lethal 5+ if the Pyromortis level is not lower than the target's APL."],
      ['Burning Malice', 'S', 'Gain Malice points: each one re-rolls an attack dice when you have few successes.'],
      ['Undying Revenants', 'S', 'One operative regains up to its Pyromortis level in lost wounds.'],
      ['Supernatural Might', 'S', '+1 Atk for melee weapons when fighting (max. 5).'],
      ['Strike Fear', 'F', 'After incapacitating an enemy operative: −1 APL for another one within 3" of it.'],
      ['Eternal Martyrs', 'F', 'At the end of an activation with Engage: D3 damage to itself and to each enemy operative within 2".'],
      ['Spectral Forms', 'F', 'Move −2", but it moves through terrain.'],
      ['The Emperor’s Wrath', 'F', 'After rolling attack dice against an enemy operative in your territory: Ceaseless, or Relentless if it materialised.'],
    ],
    eq: [
      ['Gheist Shells', 'Once per Turning Point, for one Shoot action with a bolt pistol or boltgun: Saturate and 1" Devastating 1.', { tp: 1 }],
      ['Imperial Tarot Scryer', 'In each Ready step roll 3D6: with two or more equal results you gain 1CP. It ends after three equal results or 2CP.'],
      ['Seals of Execration', 'Once per Turning Point, with two or more fails: discard one of them to retain another one as a normal success.', { tp: 1, seal: 1 }],
      ['Ghostly Flames', 'Once per Turning Point, an enemy operative that ends a Charge within control range of your operatives suffers D3 damage.', { tp: 1 }],
    ],
  },
  tokens: [
    { k: 'pyro', n: 'Pyromortis', t: 'Its Pyromortis level now. 2: APL 3, counteracts regardless of its order. 3: two Shoot or two Fight actions, +1 to both Dmg stats. 4: dematerialise test after it incapacitated an enemy operative.', sym: 'flame', col: '#ff8a3d', on: 'own', lv: ['level 0', 'level 1', 'level 2', 'level 3', 'level 4'], c: 'R', get: (s, o) => ldLv(s, o) },
    { k: 'resv', f: 'away', n: 'In reserve', t: 'It is not in the killzone. It materialises when it is activated, after all your operatives in the killzone.', sym: 'hole', col: '#c9b6ff', on: 'own', c: 'R', get: (s, o) => !!o.away },
    { k: 'vex', n: 'Vexilla Mortis', t: 'Its Pyromortis level is 1 higher until the end of the Turning Point.', sym: 'flag', col: '#ffb13d', on: 'own', tp: 1, c: 'A' },
    { k: 'malp', n: 'Malice points', t: 'When one of your operatives shoots or fights and has fewer successes than its Pyromortis level, one point re-rolls one attack dice. Discarded at the end of the Turning Point.', sym: 'skull', col: '#ff5a4d', on: 'own', lv: ['0', '1', '2', '3', '4'], c: 'S', get: (s, o) => (teamTok(s, o) ? ldMal(s) : 0) },
    { k: 'iho', f: 'ihU', n: 'Iron Halo', t: 'Used up for this battle.', sym: 'shield', col: '#ffd34d', on: 'own', op: ['ldse'], used: 1, c: 'A', ab: 1 },
    eqTok('gheist', 'Gheist Shells', 'GS', '#b8e0ff'),
    { k: 'tarot', n: 'Imperial Tarot Scryer', t: 'It has ended: three equal results, or 2CP gained.', sym: 'eye', col: '#d9c2ff', on: 'own', used: 1, c: 'E', get: (s, o) => teamTok(s, o) && !!ldTar(s).end },
    eqTok('sexe', 'Seals of Execration', 'SE', '#e8d9b0'),
    eqTok('gflam', 'Ghostly Flames', 'GF', '#ff9a5c'),
  ],
  markers: [1, 2].map(i => ({
    k: 'mani' + i,
    n: 'Manifestation Marker ' + i,
    sh: 'Manifest ' + i,
    t: 'An operative from reserve can be set up contesting it. The marker is then removed.',
    sym: 'flame',
    col: '#ff8a3d',
    r: 1,
    ask: 1,
    get c() {
      return 'dz' + 2 * Math.min(3, (g() || { tp: 1 }).tp);
    },
    on: s => ldMk(s).includes(i),
    info: 'tf|legion-of-the-damned|0',
  })),
  PLOYX: {
    'Damnation Bolts': {
      k: "Bolt pistols and boltguns have Lethal 5+ if the Pyromortis level is equal to or higher than the target's APL stat.",
      e: ["Until the end of the TP, when one of your operatives shoots with a bolt pistol or boltgun and its Pyromortis level is equal to or higher than the target's APL stat, its weapons have Lethal 5+."],
      m: 's',
      r: 'a',
      dn: "Lethal 5+ with bolt pistols and boltguns if the level is not lower than the target's APL.",
    },
    'Burning Malice': {
      k: 'You gain Malice points equal to the Turning Point number (max. 4).',
      e: [
        'You gain Malice points equal to the Turning Point number, to no more than 4.',
        'When one of your operatives shoots or fights (not retaliates), after rolling and before re-rolls: if you have fewer successes than its Pyromortis level, you can spend one point to re-roll one of your attack dice.',
        'Points that are left are discarded at the end of the TP.',
      ],
      m: 'sf',
      r: 'a',
      dn: 'With fewer successes than its Pyromortis level: 1 Malice point re-rolls one attack dice.',
    },
    'Undying Revenants': {
      pick: 'ldrev',
      du: 'Immediately.',
      k: 'One of your operatives regains up to its Pyromortis level in lost wounds.',
      e: ['Select one of your operatives. It regains lost wounds up to its Pyromortis level, immediately.'],
    },
    'Supernatural Might': {
      k: '+1 Atk for melee weapons when fighting, to no more than 5.',
      e: ['Until the end of the TP, when one of your operatives fights (not retaliates), add 1 to the Atk stat of its melee weapons, to no more than 5.'],
      m: 'f',
      r: 'a',
      dn: '+1 Atk, max. 5.',
    },
    'Strike Fear': {
      k: 'Another enemy operative visible to and within 3" of the incapacitated one has −1 APL until the end of its next activation.',
      w: 'When one of your operatives incapacitates an enemy operative.',
      e: ['Select one other enemy operative visible to and within 3" of the incapacitated one, or the other way round. Subtract 1 from its APL stat until the end of its next activation.'],
    },
    'Eternal Martyrs': {
      k: 'It and each enemy operative visible to and within 2" of it suffer D3 damage each (PSYCHIC). Its activation is then over.',
      w: "At the end of your operative's activation, if it has an Engage order and has not failed a dematerialise test. That test comes first.",
      e: ['It suffers D3 damage, and so does each enemy operative visible to it and within 2" of it. Roll separately for each. The damage is PSYCHIC.'],
    },
    'Spectral Forms': {
      k: 'During this action: Move −2", and it can move through terrain, but not end in it.',
      w: 'During the activation of your operative, when it performs an action in which it moves.',
      e: ['Until the end of that action its Move stat is 2" lower, and it can move through terrain features as if they were not there.', 'It has to end the move where it can be placed.'],
    },
    'The Emperor’s Wrath': {
      k: 'Its weapons have Ceaseless until the end of the sequence; Relentless if it materialised in this activation.',
      w: 'After rolling your attack dice, if your operative shoots at, fights or retaliates against an enemy operative within your territory.',
      e: ['Its weapons have Ceaseless until the end of the sequence.', 'If it materialised during this activation, they have Relentless instead.'],
      m: 'sf',
      r: 'ad',
      dn: 'Ceaseless, or Relentless after materialising.',
    },
  },
  MOM: {
    'Strike Fear': { at: 'kill' },
    'Eternal Martyrs': { at: 'act', if: (a, o) => (a.ca ? 'Only at the end of an activation' : o.order !== 'E' ? 'Needs an Engage order' : ldTest(a, o) ? 'First take the dematerialise test: End activation' : !a.acts.length ? 'At the end of the activation' : '') },
    'Spectral Forms': { at: 'act', if: a => (a.ca ? 'Only during an activation' : ['rep', 'dash', 'fb', 'chg'].every(k => didAct(a, k)) ? 'No move is left' : '') },
    'The Emperor’s Wrath': { at: 'atk roll' },
  },
  PICK: {
    ldrev: {
      fx: (o, off) => {
        const s = sideOf(o);
        if (off) o.w = Math.max(1, o.w - (o.rev || 0));
        delete o.rev;
        if (!off) log(`${o.name} regains ${(o.rev = heal(o, ldLv(s, o)))} wounds`);
      },
    },
  },
  FEX: {
    'Gheist Shells': ['Once per TP, when one of your operatives performs the Shoot action with a bolt pistol or boltgun: until the end of the action that weapon has Saturate and 1" Devastating 1.', 'Each critical success you retain then inflicts 1 damage on the target and on each other operative visible to and within 1" of it.'],
    'Imperial Tarot Scryer': ['In the Ready step of each Strategy phase roll 3D6. If two or more results are equal, you gain 1CP.', 'After three equal results, or once you have gained 2CP from it, it cannot be used any more in this battle.'],
    'Seals of Execration': ['Once per TP, when one of your operatives shoots, fights or retaliates and you roll two or more fails, you can discard one of them to retain another one as a normal success.'],
    'Ghostly Flames': ['Once per TP, when an enemy operative ends the Charge action with your operatives within its control range, inflict D3 damage on it.'],
  },
  IHN: { ldse: 'Iron Halo' },
  APE: { fear: ['Strike Fear', 'F'] },
  HARM: {
    fear: {
      n: 'Strike Fear',
      t: 'Another enemy operative visible to and within 3" of the incapacitated one has −1 APL until the end of its next activation.',
      who: 'foe',
      no: 'Nobody within 3"',
      hit: (p, s, o) => (apeAdd(o, 'fear'), 'APL −1'),
    },
    ldem: { n: 'Dematerialise', i: 'tf|legion-of-the-damned|1', t: 'Each enemy operative visible to it and within 2" suffers D3 damage (PSYCHIC). Then it is incapacitated.', who: 'foe', many: 1, d: 3 },
    ldma: { n: 'Eternal Martyrs', t: 'Each enemy operative visible to it and within 2" suffers D3 damage (PSYCHIC). After that it suffers D3 damage itself.', who: 'foe', many: 1, d: 3 },
    ghei: { n: 'Gheist Shells', i: 'fe|legion-of-the-damned|Gheist Shells', t: 'Devastating reaches each other operative visible to and within 1" of the target.', who: 'all', many: 1, p: p => p.c1 },
  },
  FREEFX: {
    'Burning Malice': [['sf', 'a', { rr: ['mal', 'one'] }]],
    'The Emperor’s Wrath': { 'as normal': [['s', 'a', { wr: { cea: 1 } }], ['f', 'ad', { wr: { cea: 1 } }]], 'after materialising': [['s', 'a', { wr: { rel: 1 } }], ['f', 'ad', { wr: { rel: 1 } }]] },
    'Seals of Execration': [['s', 'a', { seal: 1 }], ['f', 'ad', { seal: 1 }]],
    Pyromortis: { 'level 3 or 4': [['s', 'a', { dmg: [1, 1] }], ['f', 'ad', { dmg: [1, 1] }]] },
  },
  rules: [
    { n: 'Pyromortis', m: 'sf', r: 'ad', if: c => (c.side && c.shoot ? 0 : c.o && ldLv(c.s, c.o) >= 3), fx: { dmg: [1, 1] } },
    { n: 'Damnation Bolts', m: 's', r: 'a', ploy: 1, wp: LDBOLT.source, if: c => !!c.o && !!c.x && ldLv(c.s, c.o) >= aplOf(c.xs, c.x), fx: { wr: { leth: 5 } } },
    { n: 'Supernatural Might', m: 'f', r: 'a', ploy: 1, fx: { atk: 1, max: 5 } },
    { n: 'The Emperor’s Wrath', m: 'sf', r: 'ad', fp: 'atk', fx: c => ({ wr: c.a && c.a.mat ? { rel: 1 } : { cea: 1 } }) },
    {
      n: 'Gheist Shells',
      m: 's',
      r: 'a',
      eq: 1,
      wp: LDBOLT.source,
      if: c => !!(c.a && c.a.atk && c.a.atk.ghe) || onceLeft(c.s, 'Gheist Shells'),
      ask: 'Saturate and 1" Devastating 1 for this Shoot action, once per Turning Point',
      fx: { wr: { sat: 1, dev: 1 } },
      on: (c, v, t) => {
        onceSet(c.s, 'Gheist Shells', 1);
        t.ghe = 1;
      },
    },
  ],
  gambits: [
    {
      k: 'ldmk',
      n: 'Arrive in Time of Need',
      tp: [1, 2, 3],
      if: s => g().ops[s].some(o => o.away && !o.inc),
      get t() {
        return `Place your two Manifestation markers wholly within ${2 * g().tp}" of your drop zone, measured horizontally. Up to two operatives in reserve can materialise there in this Turning Point.`;
      },
      lab: 'Place both Manifestation markers',
      do: s => {
        const G = g();
        (G.ldM = G.ldM || [[], []])[s] = [1, 2];
        if (G.tmk) G.tmk = G.tmk.filter(m => !(m.s === s && /^mani/.test(m.k)));
      },
      did: s => `${ldMk(s).length} Manifestation marker${ldMk(s).length === 1 ? '' : 's'} placed wholly within ${2 * g().tp}" of your drop zone.`,
    },
  ],
  btns: [
    { k: 'ldgr', n: 'Grasp of Reality', op: ['ldse'], if: a => a.ca && !a.int && !a.acts.length, per: 'act', lab: (a, o) => `Grasp of Reality: change to ${o.order === 'E' ? 'Conceal' : 'Engage'} first`, do: (a, o) => ((o.order = o.order === 'E' ? 'C' : 'E'), ORDN[o.order] + ' order') },
    {
      k: 'ldvx',
      n: 'Vexilla Mortis',
      per: 'tp',
      if: (a, o, s) => !a.ca && (!a.acts.length || (a.mat && a.acts.length === 1)) && !!opTpl(s, 'ldan') && ldLv(s, o) < Math.min(4, g().tp + 1),
      lab: 'Vexilla Mortis: Pyromortis level +1 until the end of the Turning Point (visible to and within 6" of the Ancient)',
      do: (a, o, v, s) => (((o.tok = o.tok || {}).vex = 1), 'Pyromortis level ' + ldLv(s, o)),
    },
    { k: 'ldgf', n: 'Ghostly Flames', foe: 1, if: (a, o, s) => didAct(a, 'chg') && a.cr === 1 && onceLeft(s, 'Ghostly Flames'), lab: (a, o) => `Ghostly Flames: ${o.name} suffers D3 damage after its Charge`, die: 3, do: (a, o, v, s, r) => (onceSet(s, 'Ghostly Flames', 1), harmDmg(a.s, o, r, 'Ghostly Flames'), r + ' damage') },
  ],
  hints: [
    { n: 'Burning Vanguard', op: ['ldin'], if: a => a.noHv, t: 'it materialised, so the Heavy rule of its weapons is ignored.' },
    { n: 'Spectral Forms', if: a => a.spf === a.acts.length, t: 'its next move is 2" shorter and goes through terrain.' },
    { n: 'Pyromortis', if: (a, o) => ldTest(a, o) > 0, t: (a, o) => `level 4: at the end it takes a dematerialise test with ${ldTest(a, o)} D3.` },
    { n: 'Pyromortis', if: a => a.fin, t: 'the end of its activation has begun, no more actions.' },
  ],
  hooks: {
    aplB: (s, o) => (isLd(s) && isTeamOp(o) && ldLv(s, o) >= 2 ? 3 : 0),
    pickWhy: (s, o) => (o.away && isLd(s) && g().ops[s].some(x => inKz(x) && x.st === 'R') ? 'In reserve: only after all your operatives in the killzone' : ''),
    setup: () => ldSetup(),
    setupWhy: () => {
      const s = ldSides().find(x => !ldIn(x));
      return s == null ? '' : `${pname(s)} still has to choose who starts beside the Sergeant.`;
    },
    ready: () => ldSides().forEach(s => ((g().ldN = g().ldN || [0, 0])[s] = 0)),
    endtp: () => (g().ldP = [0, 0]),
    rd: s => ldTarot(s),
    ask: (a, o) => (o.away && isLd(a.s) && !a.ca ? { pre: 1, w: 'First it materialises.', h: ldMat(a, o) } : a.ldRm ? { w: 'First remove a Manifestation marker.', h: ldRmHtml(a) } : a.dmt === 1 || a.dmt === 3 ? { w: 'First finish the dematerialise test.', h: ldDmHtml(a, o) } : null),
    actWhy: a => (a.fin && isLd(a.s) ? 'its activation is over' : ''),
    ending: (a, o) => {
      if (!isLd(a.s) || !isTeamOp(o) || !ldTest(a, o)) return false;
      a.dmt = 1;
      return true;
    },
    ploy: (s, n, back, a, o) => {
      const G = g();
      if (!isLd(s)) return;
      if (n === 'Burning Malice') (G.ldP = G.ldP || [0, 0])[s] = back ? 0 : Math.min(4, G.tp);
      if (!a || !o) return;
      if (n === 'Spectral Forms') a.spf = back ? null : a.acts.length;
      if (n === 'Eternal Martyrs') {
        a.fin = back ? 0 : 1;
        if (back) return;
        harmAsk('ldma', s, o);
        d3Add(a, { k: 'ldma', lab: 'Eternal Martyrs: ' + o.name + ' suffers D3 damage' });
      }
    },
    d3: (a, o, q, r) => {
      if (q.k !== 'ldma') return false;
      harmDmg(a.s, o, r, 'Eternal Martyrs');
      return true;
    },
    reroll: (grp, add, side, s, o) => {
      const R = D().res;
      if (grp !== 'a' || !isLd(s) || !o || !ldMal(s) || !g().used[s] || R.a.some(x => x.rr)) return;
      const A = evalAtk(0, R.a);
      if (A.C + A.N < ldLv(s, o)) add('mal', 'Burning Malice', 'one', `1 of ${ldMal(s)} Malice points.`);
    },
    rrDone: (k, grp, s) => {
      if (k === 'mal') g().ldP[s]--;
    },
    shot: (att, o, as, ds, A, X, t) => {
      if (t && t.ghe && A.C && o) harmAsk('ghei', as, null, { c1: A.C, did: [[o.id, o.name + ': the target itself']] });
    },
    click: (k, t) => ldClick(k, t),
  },
});
/* ================= CODE ================= */
/* o.away = 'in reserve';   G.ldS[s] = id of the operative that starts beside the Sergeant;   G.ldM[s] = numbers of the Manifestation markers in the killzone;
   G.ldN[s] = operatives that materialised in this Turning Point;   G.ldP[s] = Malice points;   G.ldT[s] = Tarot Scryer {n: CP gained, end};
   a.mat = it materialised in this activation;   a.fv = choice of Flaming Vengeance ('d' Dash, 'l' level);   a.ldRm = a marker still has to be removed;
   a.dmt = dematerialise test: 1 open, 2 passed or not necessary any more, 3 failed;   a.fin = no more actions (Eternal Martyrs) */
const isLd = s => isT(s, 'legion-of-the-damned');
const ldSides = () => [0, 1].filter(s => isLd(s) && !gbNpo(s));
const ldMk = s => ((g() || {}).ldM || [])[s] || [];
const ldMal = s => ((g() || {}).ldP || [])[s] || 0;
const ldTar = s => ((g() || {}).ldT || [])[s] || {};
const ldIn = s => {
  const o = g().ops[s].find(x => x.id === ((g().ldS || [])[s] || ''));
  return o || (g().ops[s].filter(isTeamOp).length < 3 ? 1 : 0);
};
/* Pyromortis level of an operative now */
function ldLv(s, o) {
  const G = g(),
    a = G && G.act;
  if (!G || !o) return 0;
  const up = o.tpl === 'ldse' || (o.tok || {}).vex || (a && a.id == o.id && a.s === s && a.mat && a.fv === 'l');
  return Math.min(4, Math.min(4, G.tp || 1) + (up ? 1 : 0));
}
/* number of D3 of the dematerialise test it has to take at the end of this activation; 0 = none */
const ldTest = (a, o) => (a.int || a.dmt || o.inc || ldLv(a.s, o) < 4 ? 0 : downNow(a).length);
/* ---------- set up ---------- */
const ldSetup = () =>
  ldSides()
    .map(s => {
      const L = g().ops[s].filter(o => isTeamOp(o) && o.tpl !== 'ldse'),
        x = ldIn(s);
      return `<div class="box" style="border-color:${col(s)}"><h3 style="color:${col(s)}">${esc(pname(s))}: who starts in the killzone?${nib('Arrive in Time of Need', s)}</h3><p class="sm">The Sergeant and one other operative are set up as normal. All others start in reserve, beside the killzone.</p><div class="acts">${L.map(
        o => `<button data-a="f:ldin" data-s="${s}" data-id="${esc(o.id)}" class="${x && x.id === o.id ? 'on' : ''}" aria-pressed="${!!(x && x.id === o.id)}">${esc(o.name)}<i>${x && x.id === o.id ? '✓ in the killzone' : x ? 'in reserve' : ''}</i></button>`,
      ).join('')}</div></div>`;
    })
    .join('');
/* ---------- Ready step: Imperial Tarot Scryer ---------- */
function ldTarot(s) {
  const G = g(),
    k = 'ldt' + s,
    did = ((G.rd || {})[G.tp] || {})[k] != null;
  if (!isLd(s) || !eqHas(s, 'Imperial Tarot Scryer') || (!did && ldTar(s).end)) return [];
  const say = v => (v >= 2 ? `${v} equal results, 1CP gained` : 'no equal results');
  return [
    {
      k,
      s,
      n: 'Imperial Tarot Scryer',
      info: 'fe|legion-of-the-damned|Imperial Tarot Scryer',
      h: B => `<h4 class="ask">${askBy(s)}: roll 3D6</h4><p class="sm">Two or more equal results give 1CP. Gained so far: ${ldTar(s).n || 0} of 2CP.</p><div class="acts">${B('r', '🎲 Roll 3D6')}${B(1, 'No equal results')}${B(2, 'Two equal')}${B(3, 'Three equal')}</div>`,
      val: v => say(+v),
      do: v => {
        const d = [d6(), d6(), d6()],
          n = v === 'r' ? Math.max(...d.map(x => d.filter(y => y === x).length)) : +v,
          T = Object.assign({ n: 0 }, ldTar(s));
        if (n >= 2) {
          G.cp[s]++;
          T.n++;
        }
        if (n === 3 || T.n >= 2) T.end = 1;
        (G.ldT = G.ldT || [{}, {}])[s] = T;
        log(`${pname(s)}: Imperial Tarot Scryer${v === 'r' ? ' ' + d.join(', ') : ''}, ${say(n)}`);
        return n;
      },
    },
  ];
}
/* ---------- it materialises ---------- */
function ldMat(a, o) {
  const s = a.s,
    m = ldMk(s),
    r = 2 * g().tp,
    ap = frApl(a, o) < 1 ? 'disabled' : '',
    b = (v, t, x) => `<button data-a="f:ldmat" data-v="${v}" ${ap}><b>${t}</b><span>${x}</span></button>`,
    fv = (v, t) => `<button data-a="f:ldfv" data-v="${v}" class="${a.fv === v ? 'on' : ''}" aria-pressed="${a.fv === v}">${t}</button>`;
  return `<h4 class="ask">${esc(o.name)} materialises: where is it set up?${nib('Arrive in Time of Need', s)}</h4><p class="sm">This counts as ${a.fv === 'd' ? 'Dash' : 'Reposition'} (1AP), then the activation continues.</p>${
    o.tpl === 'ldsp' ? `<div class="box"><h3>Flaming Vengeance${nib('Flaming Vengeance', s)}</h3><div class="acts">${fv('d', 'It counts as Dash instead of Reposition')}${fv('l', 'Pyromortis level +1 for this activation')}</div></div>` : ''
  }<div class="fch2">${m.map(i => b('m' + i, `${ordSym('E')} At Manifestation marker ${i}`, `Contesting it, wholly within ${r}" of your drop zone. Engage order.`)).join('')}${b('E', `${ordSym('E')} In the drop zone, Engage`, 'Wholly within your drop zone.')}${b('C', `${ordSym('C')} In the drop zone, Conceal`, 'Not within control range of an enemy operative.')}</div><p class="hint">${
    m.length ? '' : 'There is no Manifestation marker in the killzone. '
  }${(g().ldN || [])[s] ? 'The second and last one of this Turning Point: all others in reserve are then expended.' : 'Up to two operatives can materialise in each Turning Point.'}</p><div class="row"><button data-a="f:ldno">It cannot be set up anywhere: expend it</button></div>`;
}
const ldRmHtml = a => `<h4 class="ask">Which Manifestation marker is removed?</h4><div class="acts">${ldMk(a.s).map(i => `<button data-a="f:ldrm" data-v="${i}">Manifestation marker ${i}</button>`).join('')}</div>`;
function ldLess(s, i) {
  const G = g();
  G.ldM[s] = ldMk(s).filter(x => x !== i);
  if (G.tmk) G.tmk = G.tmk.filter(m => !(m.s === s && m.k === 'mani' + i));
  log(`${pname(s)}: Manifestation marker ${i} is removed`);
}
/* ---------- dematerialise test ---------- */
function ldDmHtml(a, o) {
  const n = downNow(a).length;
  if (a.dmt === 3) return `<div class="box"><h3>Dematerialise${nib('Pyromortis', a.s)}</h3><p class="sm">The test is failed.</p><div class="row"><button class="pri" data-a="f:lddm" data-v="x">${esc(o.name)} is incapacitated</button></div></div>`;
  return `<div class="box"><h3>Dematerialise test${nib('Pyromortis', a.s)}</h3><p class="sm">${esc(o.name)} incapacitated ${n} enemy operative${n > 1 ? 's' : ''}: roll ${n > 1 ? n : 'a '}D3. With any result of 1 it dematerialises.</p><div class="d3b"><button class="pri" data-a="f:lddm" data-v="r">🎲 Roll ${n > 1 ? n : ''}D3</button><span class="sm mut">or real dice:</span><button class="mini" data-a="f:lddm" data-v="0">no 1</button><button class="mini" data-a="f:lddm" data-v="1">a 1</button></div></div>`;
}
function ldClick(k, t) {
  const G = g(),
    a = G.act,
    o = a && actOp(),
    v = t.dataset.v;
  switch (k) {
    case 'ldin': {
      const s = +t.dataset.s;
      if (G.step !== 'pre-deploy' || !isLd(s)) return false;
      push();
      (G.ldS = G.ldS || ['', ''])[s] = t.dataset.id;
      G.ops[s].filter(isTeamOp).forEach(x => {
        if (x.tpl === 'ldse' || x.id === t.dataset.id) return delete x.away;
        x.away = 'in reserve';
        delete x.at;
      });
      log(`${pname(s)}: ${opAt(s, t.dataset.id).name} starts beside the Sergeant, all others in reserve`);
      return true;
    }
    case 'ldfv':
      if (!o || !o.away || o.tpl !== 'ldsp') return false;
      push();
      a.fv = a.fv === v ? '' : v;
      return true;
    case 'ldno':
      if (!o || !o.away) return false;
      push();
      log(o.name + ' cannot be set up, expended');
      endAct();
      return true;
    case 'ldmat': {
      if (!o || !o.away || frApl(a, o) < 1) return false;
      const m = v[0] === 'm' ? +v[1] : 0,
        d = a.fv === 'd';
      push();
      delete o.away;
      o.order = v === 'C' ? 'C' : 'E';
      Object.assign(a, { mat: 1, ok: 1, cr: v === 'C' ? 0 : null });
      if (o.tpl === 'ldin') a.noHv = 1;
      actAdd(d ? 'dash' : 'rep', 1, `Materialises (${d ? 'Dash' : 'Reposition'})`);
      a.acts[a.acts.length - 1][3] = 1;
      if (v !== 'C') a.cr = null;
      log(`${o.name} materialises ${m ? 'at Manifestation marker ' + m : 'in the drop zone'}`);
      if (m) ldLess(a.s, m);
      else if (ldMk(a.s).length === 1) ldLess(a.s, ldMk(a.s)[0]);
      else if (ldMk(a.s).length) a.ldRm = 1;
      G.ldN = G.ldN || [0, 0];
      if (++G.ldN[a.s] >= 2)
        G.ops[a.s].filter(x => x.away && !x.inc && x.st === 'R').forEach(x => {
          x.st = 'X';
          log(x.name + ' stays in reserve, expended');
        });
      return true;
    }
    case 'ldrm':
      if (!a || !a.ldRm) return false;
      push();
      delete a.ldRm;
      ldLess(a.s, +v);
      return true;
    case 'lddm': {
      if (!a || !o || !(v === 'x' ? a.dmt === 3 : a.dmt === 1)) return false;
      push();
      if (v === 'x') {
        a.dmt = 2;
        hurt(o, o.w, 'the dematerialise test');
        return true;
      }
      const d = v === 'r' ? downNow(a).map(() => d3()) : [],
        bad = v === 'r' ? d.includes(1) : v === '1';
      log(`${o.name}: dematerialise test${d.length ? ' ' + d.join(', ') : ''}, ${bad ? 'failed' : 'passed'}`);
      a.dmt = bad ? 3 : 2;
      a.uaM = bad ? '' : `Dematerialise test passed${d.length ? ' (' + d.join(', ') + ')' : ''}.`;
      /* what is left of the activation is only its end */
      a.fin = 1;
      if (bad) harmAsk('ldem', a.s, o);
      return true;
    }
  }
  return false;
}

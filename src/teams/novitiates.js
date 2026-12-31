/* teams/novitiates: Novitiates: datacards, ploys, equipment; Faith points and Acts of Faith, Auto-broadcaster, Whip into Frenzy, Blaze tokens, Blinding Aura */
/* Acts of Faith: key, name, cost, what it does */
const NVACT = [
  ['g', 'Guidance', 1, 're-roll one dice'],
  ['b', 'Blessing', 2, 'one normal success becomes critical'],
  ['i', 'Intervention', 3, 'one fail becomes a normal success'],
];
const NVGL = 'autogun|autopistol|relic bol';
addTeam('novitiates', {
  ctl: [{ n: 'Icon Bearer', op: ['nvre'], me: 1 }],
  brief: 1,
  data: {
    arch: ['Recon', 'Security'],
    about: 'Sisters in training who are guided by faith. Faith points gained in each Turning Point improve single dice when it matters.',
    size: 10,
    sel: '1 Superior and 9 others: each one of the list once, no more than 2 Purgatus, any number of Militants.',
    ops: [
      {
        k: 'nvsu', n: 'Novitiate Superior', apl: 3, mv: 6, sv: 3, w: 9, base: 32, lead: 1, must: 1, lo: [[['Plasma pistol', 'Relic bolt pistol'], ['Power weapon']], [['Relic boltgun'], ['Gun butt']]], wp: [['Plasma pistol (standard)', 'R', 4, 3, 3, 5, 'Range 8", Piercing 1'], ['Plasma pistol (supercharge)', 'R', 4, 3, 4, 5, 'Range 8", Hot, Lethal 5+, Piercing 1'], ['Relic bolt pistol', 'R', 4, 3, 3, 5, 'Range 8", Lethal 5+'], ['Relic boltgun', 'R', 4, 3, 3, 5, 'Lethal 5+'], ['Gun butt', 'M', 3, 3, 2, 3, ''], ['Power weapon', 'M', 4, 3, 4, 6, 'Lethal 5+']],
        ab: [['Inspirational Example', 'When it incapacitates an enemy operative you gain 1 Faith point, or 2 if that operative has a Wounds stat of 12 or more (not with Glorious Martyrdom).']],
      },
      {
        k: 'nvco', n: 'Novitiate Condemnor', apl: 2, mv: 6, sv: 4, w: 7, base: 28, wp: [['Condemnor stakethrower', 'R', 4, 3, 3, 3, 'Devastating 2, Piercing Crits 1, Silent, Anti-PSYKER'], ['Null rod', 'M', 4, 4, 3, 3, 'Shock, Anti-PSYKER']],
        ab: [['Null Rod', 'PSYCHIC ranged weapons inflict no damage on it, and PSYCHIC actions cannot affect it. Within 6" of it nobody can use PSYCHIC actions, rules or ranged weapons, and PSYCHIC melee weapons have no weapon rules and Dmg of no more than 3/4.']],
      },
      {
        k: 'nvdi', n: 'Novitiate Dialogus', apl: 2, mv: 6, sv: 4, w: 7, base: 28, wp: [['Autopistol', 'R', 4, 4, 2, 3, 'Range 8"'], ['Dialogus stave', 'M', 4, 4, 3, 3, 'Shock']],
        ab: [
          ['Stirring Rhetoric (1AP)', 'SUPPORT. One other of your operatives visible to and within 6" of it, or within 6" of your Auto-broadcaster marker, has +1 APL (no more than 3 in total) until the end of its next activation. Not within enemy control range.'],
          ['Auto-Broadcaster (0AP)', 'Place your Auto-broadcaster marker within 8" horizontally of it, or move the marker up to 8" horizontally. Your opponent cannot re-roll attack dice of enemy operatives within 3" of the marker. It is removed with this operative. Not within enemy control range.'],
        ],
      },
      { k: 'nvdu', n: 'Novitiate Duellist', apl: 2, mv: 6, sv: 4, w: 7, base: 28, wp: [['Autopistol', 'R', 4, 4, 2, 3, 'Range 8"'], ['Duelling blades', 'M', 4, 3, 4, 5, 'Ceaseless, Riposte']] },
      {
        k: 'nvex', n: 'Novitiate Exactor', apl: 2, mv: 6, sv: 4, w: 7, base: 28, wp: [['Neural whips (ranged)', 'R', 5, 3, 2, 3, 'Range 3", Lethal 5+, Stun'], ['Neural whips (melee)', 'M', 5, 3, 2, 3, 'Lethal 5+, Shock']],
        ab: [['Whip into Frenzy (1AP)', 'Another operative of yours (not the Superior) visible to and within 3" of it has +1 APL, +1" Move and can perform two Fight actions until the end of its next activation. Not within enemy control range.']],
      },
      {
        k: 'nvho', n: 'Novitiate Hospitaller', apl: 2, mv: 6, sv: 4, w: 7, base: 28, wp: [['Autopistol', 'R', 4, 4, 2, 3, 'Range 8"'], ['Surgical saw', 'M', 4, 4, 2, 3, 'Lethal 5+, Rending']],
        ab: [
          ['Medic!', 'Once per Turning Point, when another of your operatives visible to and within 3" of it would be incapacitated and neither of them is within enemy control range: it stays in play with 1 wound and performs a free Dash into the control range of this one. Both have −1 APL until the end of their next activation, and if it was the active operative, its activation ends. Not if the Hospitaller is a target of that attack, too.'],
          ['Chirurgeon’s Tools (1AP)', 'One of your operatives within its control range regains up to 2D3 lost wounds, but not one that was saved by Medic! in this Turning Point. Not within enemy control range.'],
        ],
      },
      {
        k: 'nvmi', n: 'Novitiate Militant', apl: 2, mv: 6, sv: 4, w: 7, base: 28, multi: 1, lo: [[['Autopistol'], ['Novitiate blade']], [['Autogun'], ['Gun butt']]], wp: [['Autogun', 'R', 4, 4, 2, 3, ''], ['Autopistol', 'R', 4, 4, 2, 3, 'Range 8"'], ['Gun butt', 'M', 3, 4, 2, 3, ''], ['Novitiate blade', 'M', 4, 4, 4, 5, '']],
        ab: [['Militant Faith', 'If you use an Act of Faith for it and the enemy operative is incapacitated in that attack, you get the Faith points back (for one of the two with Icon of Faith).']],
      },
      {
        k: 'nvpe', n: 'Novitiate Penitent', apl: 2, mv: 6, sv: 4, w: 7, base: 28, wp: [['Autopistol', 'R', 4, 4, 2, 3, 'Range 8"'], ['Penitent eviscerator', 'M', 4, 4, 5, 6, 'Brutal, Zealous Rage']],
        ab: [['Absolution Through Destruction', 'After its Fight action it can perform a free one at once, no more than two in succession. With Whip into Frenzy this applies to both of its Fight actions.']],
      },
      {
        k: 'nvpr', n: 'Novitiate Preceptor', apl: 2, mv: 6, sv: 4, w: 7, base: 28, wp: [['Mace of the Righteous', 'M', 4, 4, 5, 5, 'Brutal, Severe']],
        ab: [
          ['Unflinching Example', 'When it incapacitates a ready enemy operative within its control range you gain 1 Faith point, or 2 if that operative has a Wounds stat of 12 or more.'],
          ['Glorious Hymnal', 'SUPPORT. Weapons of your operatives within 3" of it have Severe.'],
        ],
      },
      {
        k: 'nvpn', n: 'Novitiate Pronatus', apl: 2, mv: 6, sv: 4, w: 7, base: 28, wp: [['Autopistol', 'R', 4, 4, 2, 3, 'Range 8"'], ['Gun butt', 'M', 3, 4, 2, 3, '']],
        ab: [
          ['Relic Seeker', 'Once in each of its activations Pick Up Marker, Place Marker or a mission action costs it 1 less AP.'],
          ['Divine Acquisition', 'Once per Turning Point, when it performs a mission action for which it has to control an objective or mission marker, you gain as many Faith points as the number of the Turning Point.'],
        ],
      },
      { k: 'nvpu', n: 'Novitiate Purgatus', apl: 2, mv: 6, sv: 4, w: 7, base: 28, slots: 2, wp: [['Ministorum flamer', 'R', 4, 2, 4, 4, 'Range 8", Saturate, Torrent 2"'], ['Gun butt', 'M', 3, 4, 2, 3, '']], ab: [['Purge with Flame', 'Blazing Inferno costs 0CP for it, once per Turning Point.']] },
      {
        k: 'nvre', n: 'Novitiate Reliquarius', apl: 2, mv: 6, sv: 4, w: 7, base: 28, wp: [['Autopistol', 'R', 4, 4, 2, 3, 'Range 8"'], ['Gun butt', 'M', 3, 4, 2, 3, '']],
        ab: [
          ['Icon Bearer', 'For control of a marker its APL stat counts as 1 higher.'],
          ['Raise Icon (1AP)', 'You gain 1 Faith point, and if it controls an objective marker, as many more as the number of the Turning Point. Once per Turning Point, not within enemy control range.'],
        ],
      },
    ],
    fac: [
      ['Acts of Faith', 'In each Ready step you gain Faith points equal to half the number of your operatives, rounded up. When an operative of yours shoots, fights, retaliates or is shot at, you can spend them after rolling its dice for one of three acts, no more than one per attack.'],
      ...NVACT.map(x => [x[1], `${x[2]} Faith point${x[2] > 1 ? 's' : ''}: ${x[3]}.`]),
    ],
    ploys: [
      ['Ardent Vengeance', 'S', 'Weapons of your operatives have Punishing when they shoot, fight or retaliate against an expended enemy operative.'],
      ['Defenders of the Faith', 'S', 'When an operative of yours that contests an objective marker is shot at, fights or retaliates, one success of the enemy inflicts only half its damage (rounding up, minimum 2).'],
      ['Blessed Rejuvenation', 'S', 'When you have spent Faith points for an operative, it regains up to D3 lost wounds at the end of the action, unless it was incapacitated. Not when the Act of Faith was free.'],
      ['Righteous Advance', 'S', 'Not in the first Turning Point. Up to a third of your operatives (at least 1) perform a free Dash. Each has to end closer to the closest enemy operative, the closest objective marker or the enemy drop zone.'],
      ['Glorious Martyrdom', 'F', 'For each enemy operative visible to and within 2" of it you gain 1 Faith point, and that operative suffers D3 damage.', 'When one of your operatives is incapacitated, before it is removed.'],
      ['Blazing Inferno', 'F', 'The target gains a Blaze token. When it is activated it suffers D3 damage, and its player can remove the token for −1 APL in that activation.', 'When a Ministorum flamer inflicts damage with critical successes.'],
      ['Blinding Aura', 'F', 'Until the end of this activation it is no valid target for that enemy operative from more than 2" away. Without another valid target the action ends.', 'When an enemy operative that shoots has selected one of your operatives as the target.'],
      ['Guided by Faith', 'F', 'Its ranged weapon has Seek Light in this action against targets within 6".', 'When one of your operatives shoots and you select its weapon.'],
    ],
    eq: [
      ['Icon of Faith', 'Once per Turning Point you can use two different Acts of Faith in one attack.', { tp: 1 }],
      ['Sanctified Rounds', 'When you spend a Faith point for an operative that shoots with an autogun, autopistol, relic bolt pistol or relic boltgun, the weapon has Piercing Crits 1 for this attack.'],
      ['Auto-chastisers', 'Once per Turning Point, after rolling the attack dice of one of your operatives, you can inflict 1 to 3 damage on it (it cannot be incapacitated by that): an Act of Faith that costs no more than this damage is free.', { tp: 1 }],
      ['Holy Embrocations', 'Your operatives do not move less while injured.'],
    ],
  },
  tokens: [
    { k: 'nvfp', n: 'Faith points', t: 'Faith points of the whole kill team.', sym: 'star', col: '#ffd34d', on: 'own', num: 1, c: 'R', get: (s, o) => (teamTok(s, o) ? nvF(s) : 0) },
    { k: 'nvwf', n: 'Whip into Frenzy', t: '+1 APL, +1" Move and two Fight actions until the end of its next activation.', sym: 'Wh', col: '#ff7d72', on: 'own', c: 'A', ab: 1 },
    { k: 'nvbz', n: 'Blaze', t: 'It suffers D3 damage when it is activated. Its player can remove the token for −1 APL in that activation.', sym: 'flame', col: '#ff9a4d', on: 'foe', bad: 1, c: 'F' },
    { k: 'medic', n: 'Medic!', t: 'Not again before the next Turning Point.', sym: 'cross', col: '#ff7d72', on: 'own', op: ['nvho'], used: 1, tp: 1, c: 'A', ab: 1 },
    { k: 'nvda', n: 'Divine Acquisition', t: 'Used in this Turning Point.', sym: 'crate', col: '#e3c27a', on: 'own', op: ['nvpn'], used: 1, c: 'A', ab: 1, get: s => (onceTP(s, 'nvda') === g().tp ? 1 : 0) },
    eqTok('nvic', 'Icon of Faith', 'cross', '#ffd34d'),
    eqTok('nvac', 'Auto-chastisers', 'splash', '#c79bff'),
  ],
  markers: [{ k: 'nvab', n: 'Auto-broadcaster Marker', sh: 'Broadcaster', t: 'Attack dice of enemy operatives within 3" of it cannot be re-rolled.', sym: 'voice', col: '#8fd0ff', r: 3, ask: 1, h: 'within 8" horizontally of the Dialogus', on: s => nvAb(s), info: 'ta|novitiates|nvdi|1' }],
  PLOYX: { 'Righteous Advance': { no1: 1 } },
  MOM: {
    'Glorious Martyrdom': { at: 'inc' },
    'Blazing Inferno': { at: 'res', by: 'a', m: 's', out: 1, if: () => (!/ministorum/i.test((D().aw || {}).n || '') ? 'Only with a Ministorum flamer' : atkNum('crit') ? '' : 'Only if critical successes inflict damage') },
    'Blinding Aura': { at: 'target', by: 'd', m: 's', if: () => (atkNow() && atkNow().more ? 'Not for secondary targets' : '') },
    'Guided by Faith': { at: 'target', by: 'a', m: 's' },
  },
  XR: { Riposte: 'When you block with a critical success, it also inflicts the Critical Dmg of the weapon on the enemy operative.', 'Zealous Rage': 'Ceaseless when it fights, not when it retaliates.' },
  UACT: { nvdi: [['nvsr', 'Stirring Rhetoric'], ['nvab', 'Auto-Broadcaster']], nvex: [['nvwf', 'Whip into Frenzy']], nvho: [['nvct', 'Chirurgeon’s Tools']], nvre: [['nvri', 'Raise Icon']] },
  UAC: { nvab: 0 },
  UAX: {
    nvsr: commsUa(1, null, 'Stirring Rhetoric'),
    nvab: { do: a => { const t = nvAb(a.s) ? 'the marker is moved' : 'the marker is placed'; (g().nvB = g().nvB || [0, 0])[a.s] = 1; return t; } },
    nvwf: { to: (a, o) => ownOps(a.s).filter(x => x !== o && x.tpl !== 'nvsu' && !hasTok(x, 'nvwf')), do: (a, o, x) => (aplUp(x, 'Whip into Frenzy'), `${x.name}: ${tokOn(x, 'nvwf', '+1 APL, +1" Move, two Fight actions')}`) },
    nvct: { to: (a, o) => UAX.mdk.to(a, o), do: (a, o, x) => (d3Add(a, { k: 'nvct', d: 3, n: 2, id: x.id, lab: `Chirurgeon’s Tools: 2D3 for ${x.name}` }), x.name) },
    nvri: { why: a => (onceTP(a.s, 'nvri') === g().tp ? 'only once per Turning Point' : ''), do: a => (onceDo(a.s, 'nvri'), nvAdd(a.s, 1, 'Raise Icon'), tmAskQ(a.s, 'nvri', 'Raise Icon', {}), '1 Faith point') },
  },
  MEDK: { nvho: {} },
  HARM: { nvgm: { n: 'Glorious Martyrdom', t: 'Each enemy operative visible to and within 2" of it suffers D3 damage, and you gain 1 Faith point for each.', who: 'foe', many: 1, d: 3, hit: (p, s, o, r) => (nvAdd(p.s, 1, 'Glorious Martyrdom'), harmDo(p, s, o, r)) } },
  OPSQ: { 'Righteous Advance': { own: 1, t: 'Which operatives perform a free Dash? Up to a third of those in the killzone.', max: 1, do: (s, o) => (posMove(o), 'free Dash action') } },
  FREEFX: { 'Acts of Faith': { Guidance: [['s', 'a', { rr: ['nvgu', 'one'] }], ['s', 'd', { rr: ['nvgu', 'one'] }], ['f', 'ad', { rr: ['nvgu', 'one'] }]], Blessing: [['s', 'a', { n2c: 1 }], ['s', 'd', { d2c: 1 }], ['f', 'ad', { n2c: 1 }]], Intervention: [['s', 'a', { f2s: 1 }], ['s', 'd', { n3: 'any' }], ['f', 'ad', { f2s: 1 }]] } },
  rules: [
    { n: 'Blessing', m: 's', r: 'a', if: () => !!dFx('nvb0'), fx: { n2c: 1 } },
    { n: 'Blessing', m: 'f', r: 'ad', if: c => !!dFx('nvb' + c.side), fx: { n2c: 1 } },
    { n: 'Blessing', m: 's', r: 'd', if: () => !!dFx('nvb1'), fx: { d2c: 1 } },
    { n: 'Intervention', m: 's', r: 'a', if: () => !!dFx('nvi0'), fx: { f2s: 1 } },
    { n: 'Intervention', m: 'f', r: 'ad', if: c => !!dFx('nvi' + c.side), fx: { f2s: 1 } },
    { n: 'Intervention', m: 's', r: 'd', if: () => !!dFx('nvi1'), fx: { n3: 'any' } },
    { n: 'Ardent Vengeance', m: 's', r: 'a', ploy: 1, if: c => !!c.x && c.x.st === 'X', fx: { wr: { pun: 1 } } },
    { n: 'Ardent Vengeance', m: 'f', r: 'ad', ploy: 1, if: c => !!c.x && c.x.st === 'X', fx: { wr: { pun: 1 } } },
    { n: 'Defenders of the Faith', key: 'nvdf', m: 's', r: 'd', ploy: 1, ask: 'it contests an objective marker', fx: { hf1: 1 } },
    { n: 'Defenders of the Faith', key: 'nvdf', m: 'f', r: 'ad', ploy: 1, ask: 'it contests an objective marker', fx: { hf1: 1 } },
    { n: 'Guided by Faith', m: 's', r: 'a', fp: 'atk', ask: 'the target is within 6"', fx: { wr: { seekl: 1 } } },
    { n: 'Sanctified Rounds', m: 's', r: 'a', eq: 1, wp: '^(' + NVGL + ')', if: () => nvPaid(0) > 0, fx: { wr: { prcc: 1 } } },
    { n: 'Glorious Hymnal', key: 'nvgh', m: 's', r: 'a', if: c => !!opTpl(c.s, 'nvpr'), self: ['nvpr'], ask: 'it is within 3" of the Preceptor', fx: { wr: { sev: 1 } } },
    { n: 'Glorious Hymnal', key: 'nvgh', m: 'f', r: 'ad', if: c => !!opTpl(c.s, 'nvpr'), self: ['nvpr'], ask: 'it is within 3" of the Preceptor', fx: { wr: { sev: 1 } } },
    { n: 'Anti-PSYKER', m: 's', r: 'a', if: c => (c.w.x || []).includes('Anti-PSYKER') && isPsyk(c.xs, c.x), fx: { wr: { leth: 5 }, dmg: [1, 1] } },
    { n: 'Anti-PSYKER', m: 'f', r: 'ad', if: c => (c.w.x || []).includes('Anti-PSYKER') && isPsyk(c.xs, c.x), fx: { wr: { leth: 5 }, dmg: [1, 1] } },
    { n: 'Null Rod', m: 's', r: 'd', op: ['nvco'], if: c => isPsyW(c.xw), fx: { less: [1, 99, 99] } },
    { n: 'Null Rod', key: 'nvnr', m: 'f', r: 'ad', if: c => isPsyW(c.xw) && !!opTpl(c.s, 'nvco'), self: ['nvco'], ask: 'the enemy operative is within 6" of the Condemnor (PSYCHIC weapon without rules, Dmg of no more than 3/4)', fx: c => ({ less: [4, Math.max(0, c.xw.nd - 3), Math.max(0, c.xw.cd - 4)] }) },
    { n: 'Auto-Broadcaster', key: 'nvau', m: 's', r: 'd', if: c => nvAb(c.s), ask: 'the enemy operative is within 3" of the Auto-broadcaster marker', fx: { norr: 1 } },
    { n: 'Auto-Broadcaster', key: 'nvau', m: 'f', r: 'ad', if: c => nvAb(c.s), ask: 'the enemy operative is within 3" of the Auto-broadcaster marker', fx: { norr: 1 } },
    { n: 'Riposte', m: 'f', r: 'ad', op: ['nvdu'], wp: '^duelling', fx: { rip: 1 } },
    { n: 'Zealous Rage', m: 'f', r: 'a', op: ['nvpe'], wp: 'eviscerator', fx: { wr: { cea: 1 } } },
  ],
  btns: [
    { k: 'nvdq', n: 'Divine Acquisition', op: ['nvpn'], if: (a, o, s) => ownAct(a) && a.acts.some(x => /^(mis|op$|op:)/.test(x[0])) && onceTP(s, 'nvda') !== g().tp, lab: () => `It controls a marker for its mission action: ${g().tp} Faith point${g().tp > 1 ? 's' : ''}`, do: (a, o, v, s) => (onceDo(s, 'nvda'), nvAdd(s, g().tp, 'Divine Acquisition'), `${g().tp} Faith points`) },
    { k: 'nvbx', n: 'Blazing Inferno', foe: 1, if: (a, o) => hasTok(o, 'nvbz') && !a.ca && !a.acts.length, lab: 'Its player removes the Blaze token: −1 APL in this activation', do: (a, o) => (tokGive(o, 'nvbz', 0), (a.nvAP = 1), 'Blaze token removed, −1 APL') },
  ],
  hints: [
    { n: 'Null Rod', foe: 1, if: (a, o, s) => isPsyk(a.s, actOp()) && !!opTpl(s, 'nvco'), t: 'no PSYCHIC actions, rules or ranged weapons within 6" of the Condemnor.' },
    { n: 'Absolution Through Destruction', op: ['nvpe'], if: a => ownAct(a), t: 'the Fight action right after a Fight action is free.' },
  ],
  hooks: {
    ready: () => [0, 1].filter(isNv).forEach(s => nvAdd(s, Math.ceil(ownOps(s).length / 2), 'Acts of Faith')),
    reroll: (grp, add, side, s, o) => {
      const t = atkNow();
      if (!t || !isNv(s) || !o || !isTeamOp(o)) return;
      if (((t.nvG || {})[side] || 0) && nvCan(side, 'g', 1)) add('nvgf', 'Guidance: Auto-chastisers', 'one', 'Act of Faith, free.');
      else if (nvCan(side, 'g')) add('nvgu', 'Guidance', 'one', `Act of Faith, 1 of ${nvF(s)} Faith points.`);
    },
    rrDone: (k, grp) => {
      if (k === 'nvgu' || k === 'nvgf') nvPay(rrSide(grp), 'g', k === 'nvgf');
    },
    react: t => {
      const d = D(),
        L = [];
      if (t.st === 'aim' && t.k === 'sht' && g().act.nvBA && g().act.nvBA.length)
        L.push({ s: d.as, n: 'Blinding Aura', h: `<h3>Blinding Aura${nib('Blinding Aura', isNv(0) ? 0 : 1)}</h3><p class="sm">Select another valid target. If there is none, the Shoot action ends.</p><div class="row"><button data-a="f:nvnt" data-s="${d.as}">No other valid target</button></div>` });
      [0, 1].forEach(i => {
        const s = i ? d.ds : d.as,
          o = dOp(i),
          sh = d.mode === 'shoot';
        if (!isNv(s) || !o || !isTeamOp(o) || t.st !== (sh ? (i ? 'def' : 'atk') : 'roll')) return;
        const A = NVACT.filter(x => x[0] !== 'g' && nvCan(i, x[0])),
          C = (!sh || !i) && onceLeft(s, 'Auto-chastisers') ? NVACT.filter(x => o.w > x[2] && nvCan(i, x[0], 1)) : [];
        if (A.length || C.length)
          L.push({ s, n: 'Acts of Faith', h: `<h3>${esc(pname(s))}: Acts of Faith for ${esc(o.name)}?${nib('Acts of Faith', s)}</h3><p class="sm">${nvF(s)} Faith points. Guidance is offered with the re-rolls.</p><div class="acts">${A.map(x => `<button data-a="f:nvac" data-s="${s}" data-i="${i}" data-v="${x[0]}">${x[1]} (${x[2]}): ${x[3]}</button>`).join('')}${C.map(x => `<button data-a="f:nvac" data-s="${s}" data-i="${i}" data-v="${x[0]}!">Auto-chastisers, suffer ${x[2]} damage: ${x[1]} for free</button>`).join('')}</div>` });
      });
      return L;
    },
    click: (k, b) => {
      const t = atkNow(),
        s = +b.dataset.s;
      if (!t) return false;
      if (k === 'nvnt') {
        push();
        log('Blinding Aura: no other valid target, the Shoot action ends');
        atkEnd();
        return true;
      }
      if (k !== 'nvac') return false;
      const i = +b.dataset.i,
        v = b.dataset.v,
        x = NVACT.find(y => y[0] === v[0]);
      if (!isNv(s) || !nvCan(i, v[0], v[1])) return false;
      push();
      if (v[1]) {
        const o = dOp(i);
        onceSet(s, 'Auto-chastisers', 1);
        hurt(o, x[2], 'Auto-chastisers');
        D()[i ? 'dW' : 'aW'] = o.w;
        if (v[0] === 'g') {
          (t.nvG = t.nvG || {})[i] = 1;
          return true;
        }
      }
      nvPay(i, v[0], !!v[1]);
      (D().fx = D().fx || {})['nv' + v[0] + i] = 1;
      return true;
    },
    aimWhy: () => ((g().act.nvBA || []).includes(D().dop) && !(D().cond || {}).near2 ? 'Blinding Aura: no valid target from more than 2" away.' : ''),
    ploy: (s, n, back) => {
      const a = g().act;
      if (!isNv(s)) return;
      if (n === 'Righteous Advance' && !back) opsAsk(s, n, { max: Math.max(1, Math.floor(ownOps(s).length / 3)) });
      if (n === 'Blazing Inferno' && a && a.atk) a.atk.nvBl = back ? 0 : 1;
      if (n === 'Blinding Aura' && a && a.atk && !back) {
        a.nvBA = (a.nvBA || []).concat(D().dop);
        a.atk.st = 'aim';
        D().dop = '';
      }
    },
    freeP: (s, x) => isNv(s) && x.n === 'Blazing Inferno',
    shot: (att, o, as, ds, A, X, t) => {
      const T = atkNow() || t || {};
      if (T.nvBl && isNv(as) && !o.inc) tokGive(o, 'nvbz');
      T.nvBl = 0;
      nvSettle(T, 0, as, att, o);
      nvSettle(T, 1, ds, o, att);
    },
    fought: (F, A0, D0) => {
      const T = atkNow() || {};
      nvSettle(T, 0, D().as, A0, D0);
      nvSettle(T, 1, D().ds, D0, A0);
    },
    start: (a, o) => {
      if (hasTok(o, 'nvbz') && !a.ca && !a.int) d3Add(a, { k: 'nvbz', d: 3, id: o.id, lab: `Blaze token: D3 damage to ${o.name}` });
    },
    d3: d3Hook({
      nvbz: (a, x, r) => (harmDmg(a.s, x, r, 'Blaze'), `Blaze token: ${r} damage to ${x.name}`),
      nvct: (a, x, r) => `Chirurgeon’s Tools: ${x.name} regains ${heal(x, r)} wounds`,
      nvbr: (a, x, r) => `Blessed Rejuvenation: ${x.name} regains ${heal(x, r)} wounds`,
    }),
    apl: (a, o) => (a && a.nvAP && a.id == o.id ? [['F', 'Blaze token removed', -1, 'until the end of this activation']] : []),
    ended: (a, o) => {
      if (hasTok(o, 'nvwf') && !a.ca && !a.int) tokGive(o, 'nvwf', 0);
    },
    mvUp: (s, o) => (hasTok(o, 'nvwf') ? 1 : 0),
    noMove: (s, o) => (isNv(s) && isTeamOp(o) && eqHas(s, 'Holy Embrocations') ? 'Holy Embrocations' : ''),
    twice: (a, o, k) => k === 'fgt' && ownAct(a) && isNv(a.s) && (hasTok(o, 'nvwf') || nvAbs(a, o)),
    more: (a, o, k, n) => k === 'fgt' && ownAct(a) && isNv(a.s) && o.tpl === 'nvpe' && hasTok(o, 'nvwf') && (n < 3 || (n === 3 && nvAbs(a, o))),
    less: (a, o, k, c) => {
      if (k === 'fgt' && isNv(a.s) && nvAbs(a, o)) return [0];
      return o.tpl === 'nvpn' && ownAct(a) && MISK.test(k) && !a.acts.some(x => MISK.test(x[0])) ? [Math.max(0, c - 1)] : null;
    },
    inc: (s, o) => {
      if (isNv(s) && o.tpl === 'nvdi' && nvAb(s)) g().nvB[s] = 0;
      const [f, x] = killer(s, o) || [];
      if (f == null || f === s || !isNv(f) || !x) return;
      if (x.tpl === 'nvsu') nvAdd(f, o.mw > 11 ? 2 : 1, 'Inspirational Example');
      if (x.tpl === 'nvpr' && o.st === 'R') nvAdd(f, o.mw > 11 ? 2 : 1, 'Unflinching Example');
    },
    ...pendH({ nvri: ynH(() => 'Does the Reliquarius control an objective marker?', () => `Yes: ${g().tp} more Faith point${g().tp > 1 ? 's' : ''}`, 'No', (p, y) => y && nvAdd(p.s, g().tp, 'Raise Icon')) }),
  },
});
/* ================= CODE ================= */
/* G.nvF[s] = Faith points;   G.nvB[s] = 1: the Auto-broadcaster marker is in the killzone;   a.nvBA = operatives protected by Blinding Aura in this activation;
   atk.nv = { side: [[act, Faith points spent]] } of this attack, atk.nvG = { side: 1 } Guidance is free (Auto-chastisers), atk.nvBl = Blazing Inferno */
const isNv = s => isT(s, 'novitiates') && !gbNpo(s);
const nvF = s => ((g() || {}).nvF || [])[s] || 0;
const nvAb = s => !!((g() || {}).nvB || [])[s] && !!opTpl(s, 'nvdi');
function nvAdd(s, n, why) {
  (g().nvF = g().nvF || [0, 0])[s] = nvF(s) + n;
  log(`${pname(s)}: ${why}, ${n > 0 ? '+' : '−'}${Math.abs(n)} Faith point${Math.abs(n) === 1 ? '' : 's'} (${nvF(s)})`);
}
const nvPaid = side => (((atkNow() || {}).nv || {})[side] || []).reduce((n, x) => n + x[1], 0);
/* can this side use the act now? One per attack, two different ones with Icon of Faith */
function nvCan(side, k, free) {
  const t = atkNow(),
    s = side ? D().ds : D().as,
    L = ((t || {}).nv || {})[side] || [];
  if (!t || t.hand || !isNv(s) || L.some(x => x[0] === k) || (!free && nvF(s) < NVACT.find(x => x[0] === k)[2])) return false;
  return !L.length || (L.length === 1 && onceLeft(s, 'Icon of Faith'));
}
function nvPay(side, k, free) {
  const t = atkNow(),
    s = side ? D().ds : D().as,
    x = NVACT.find(y => y[0] === k);
  if (!t || !isNv(s)) return;
  t.nv = t.nv || {};
  if ((t.nv[side] || []).length) onceSet(s, 'Icon of Faith', 1);
  t.nv[side] = (t.nv[side] || []).concat([[k, free ? 0 : x[2]]]);
  if (free) log(`${pname(s)}: ${x[1]}, free (Auto-chastisers)`);
  else nvAdd(s, -x[2], x[1]);
}
/* the attack is over for this side: Militant Faith and Blessed Rejuvenation, then the next attack begins without any acts */
function nvSettle(T, side, s, o, x) {
  const L = (T.nv || {})[side] || [],
    n = L.reduce((q, y) => q + y[1], 0);
  if (T.nv) delete T.nv[side];
  if (T.nvG) delete T.nvG[side];
  ['nvb', 'nvi'].forEach(k => D().fx && delete D().fx[k + side]);
  if (!n || !isNv(s) || !o) return;
  if (o.tpl === 'nvmi' && x && x.inc) nvAdd(s, Math.max(...L.map(y => y[1])), 'Militant Faith');
  if (ployOn(s, 'Blessed Rejuvenation') && !o.inc && o.w < o.mw && g().act) d3Add(g().act, { k: 'nvbr', d: 3, id: o.id, lab: `Blessed Rejuvenation: D3 for ${o.name}` });
}
/* the Penitent has just performed a Fight action that was not the free second one */
function nvAbs(a, o) {
  const A = a.acts,
    n = A.filter(x => x[0] === 'fgt').length;
  return o.tpl === 'nvpe' && ownAct(a) && n % 2 === 1 && (A[A.length - 1] || [])[0] === 'fgt';
}

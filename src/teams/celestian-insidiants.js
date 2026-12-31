/* teams/celestian-insidiants: Celestian Insidiants: datacards, ploys, equipment; Inspiring, Martyrdom and Benedictions, Null Field, Zealous Ultimatum */
const CIBN = { a: ['Ardour', '+1 APL for the battle'], w: ['Wrath', 'Ceaseless for the battle'], r: ['Restoration', 'regains D3+2 wounds'], x: ['Exigence', 'free Dash, or free Charge of no more than 3"'] };
addTeam('celestian-insidiants', {
  ctl: [
    { n: 'Icon Bearer', op: ['cice'], me: 1 },
    { n: 'Icon Bearer', foe: -1, d: 3, at: s => ctlAt(s, ['cire']) },
  ],
  brief: 1,
  data: {
    arch: ['Seek & Destroy', 'Security'],
    about: 'Witch hunters who become Inspiring by charging and killing. When an Inspiring sister falls, another one receives a Benediction.',
    size: 9,
    sel: '1 Superior and 8 others: each one of the list once, no more than 2 Cremators, any number of Warriors.',
    ops: [
      {
        k: 'cisu', n: 'Insidiant Superior', apl: 3, mv: 6, sv: 3, w: 10, base: 32, lead: 1, must: 1, lo: [[['Relic condemnor stakethrower + Relic bolt pistol'], ['Null mace']], [['Inferno pistol'], ['Null mace']]], wp: [['Inferno pistol', 'R', 4, 3, 4, 2, 'Range 3", Devastating 3, Piercing 2'], ['Relic bolt pistol', 'R', 4, 3, 3, 5, 'Range 8", Lethal 5+'], ['Relic condemnor stakethrower', 'R', 4, 3, 2, 2, 'Devastating 2, Lethal 5+, Piercing Crits 1, Silent, Anti-PSYKER'], ['Null mace', 'M', 4, 3, 4, 4, 'Shock, Anti-PSYKER']],
        ab: [
          ['Holy Example', 'Once per Turning Point, while it is Inspiring, a Firefight Ploy for this operative costs 0CP, also a Command Re-roll of its dice.'],
          ['Spiritual Mentor (1AP)', 'SUPPORT. One of your operatives visible to and within 6" of it becomes Inspiring. Once per Turning Point, not within enemy control range.'],
        ],
      },
      {
        k: 'ciab', n: 'Insidiant Abjuror', apl: 2, mv: 6, sv: 2, w: 11, base: 32, wp: [['Blessed sword & praesidium protectiva (defensive)', 'M', 4, 3, 4, 6, 'Shield'], ['Blessed sword & praesidium protectiva (offensive)', 'M', 4, 3, 4, 6, 'Lethal 5+']],
        ab: [['Shield', 'When it fights or retaliates with the defensive profile, each block cancels two unresolved successes instead of one.'], ['Holy Defender', 'Once per Turning Point, when another of your operatives visible to and within 2" of it is selected as the target of a shot or to be fought against, it takes the attack instead. It is only in cover or obscured if the first target was. Not with Blast or Torrent.']],
      },
      {
        k: 'cice', n: 'Insidiant Censor', apl: 2, mv: 6, sv: 3, w: 9, base: 32, wp: [['Virge of admonition', 'M', 4, 4, 5, 5, 'Brutal, Shock, Anti-PSYKER']],
        ab: [
          ['Icon Bearer', 'For control of a marker its APL stat counts as 1 higher.'],
          ['Null Field', 'Enemy operatives within its Null range (1" at the start of the battle) have 2" less Move and a Hit stat 1 worse, not cumulative with being injured.'],
          ['Nullifying Ritual (1AP)', 'Its Null range grows by 1", up to 5". Once per Turning Point, not within enemy control range.'],
        ],
      },
      { k: 'cicr', n: 'Insidiant Cremator', apl: 2, mv: 6, sv: 3, w: 9, base: 32, slots: 2, wp: [['Hand flamer (standard)', 'R', 4, 2, 3, 3, 'Range 6", Saturate, Torrent 1"'], ['Hand flamer (deluge)', 'R', 4, 2, 3, 3, 'Range 4", Saturate, Seek Light, Torrent 0"'], ['Null mace', 'M', 4, 3, 4, 4, 'Shock, Anti-PSYKER']], ab: [['Inspirational Pyre', 'Once per Turning Point, when its hand flamer inflicts damage on an enemy operative without incapacitating it, one of your operatives within 6" of it becomes Inspiring.']] },
      {
        k: 'cide', n: 'Insidiant Denuncia', apl: 2, mv: 6, sv: 3, w: 9, base: 32, wp: [['Voice of condemnation', 'R', 5, 3, 1, 1, 'Range 6", Seek, Stun'], ['Staff of declamation', 'M', 4, 3, 3, 3, 'Shock']],
        ab: [
          ['Accusing Exorcist', 'While it is Inspiring, Suspect & Eliminate costs 0CP if the selected enemy operative or marker is visible to it or within 6" of it.'],
          ['Speak of Her Deeds (1AP)', 'SUPPORT. An Inspiring operative of yours visible to and within 6" of it is no longer Inspiring, and another one visible to and within 6" of it receives a Benediction (not Exigence). Not within enemy control range.'],
        ],
      },
      {
        k: 'cimo', n: 'Insidiant Mortisanctus', apl: 2, mv: 6, sv: 3, w: 9, base: 32, wp: [['Blessed broadsword', 'M', 4, 3, 4, 6, 'Lethal 5+, Brutal']],
        ab: [
          ['Zealous Ultimatum', 'STRATEGIC GAMBIT, once per battle, for an enemy operative within 8" of it. If your opponent accepts, the blessed broadsword has +1 Atk against that operative, and against everybody after it has incapacitated it in a fight (no more than 5). If your opponent declines, that operative has 1 less Atk in fights against your operatives.'],
          ['Bladed Stance', 'In a fight you can use one of its successes to block before the normal order.'],
        ],
      },
      {
        k: 'cire', n: 'Insidiant Reliquarius', apl: 2, mv: 6, sv: 3, w: 9, base: 32, wp: [['Bolt pistol', 'R', 4, 3, 3, 4, 'Range 8"'], ['Condemnor stakethrower', 'R', 4, 3, 2, 2, 'Devastating 1, Piercing Crits 1, Silent, Anti-PSYKER'], ['Gun butt', 'M', 3, 3, 2, 3, '']],
        ab: [
          ['Icon Bearer', 'For control of a marker the total APL of the enemies that contest it counts as 1 lower if one of them is within 3" of it.'],
          ['Devotion', 'At the end of its activation, if it is Inspiring and controls an objective marker or one of your mission markers, one of your operatives that it is visible to and within 6" of becomes Inspiring.'],
        ],
      },
      { k: 'ciwa', n: 'Insidiant Warrior', apl: 2, mv: 6, sv: 3, w: 9, base: 32, multi: 1, wp: [['Bolt pistol', 'R', 4, 3, 3, 4, 'Range 8"'], ['Condemnor stakethrower', 'R', 4, 3, 2, 2, 'Devastating 1, Piercing Crits 1, Silent, Anti-PSYKER'], ['Null mace', 'M', 4, 3, 4, 4, 'Shock, Anti-PSYKER']], ab: [['Inspired Strikes', 'While it is Inspiring, the weapons of its datacard have +1 Critical Dmg.']] },
    ],
    fac: [
      ['Martyrdom', 'When an Inspiring operative of yours is incapacitated, another one that it is visible to or within 6" of receives one Benediction. Ardour: +1 APL for the battle (not the Superior). Wrath: the weapons of its datacard have Ceaseless for the battle. Restoration: it regains up to D3+2 lost wounds. Exigence: a free Dash, or a free Charge of no more than 3", that ends closer to the incapacitated operative.'],
      ['Weapons of the Witch Hunters', 'PSYCHIC ranged weapons inflict no damage on your operatives, and PSYCHIC actions cannot affect them. Within 3" of one of your operatives nobody can use PSYCHIC actions, rules or ranged weapons, and PSYCHIC melee weapons have no weapon rules and Dmg of no more than 3/4. Weapons with Anti-PSYKER have Lethal 5+ against psykers.'],
      ['Inspiration', 'An operative of yours becomes Inspiring when it incapacitates an enemy operative with a Wounds stat of 6 or more, and before it moves in a Charge. Then the weapons of its datacard have Severe.'],
    ],
    ploys: [
      ['Suspect & Eliminate', 'S', 'Select an enemy operative, with each other one visible to and within 2" of it, or a marker, with each enemy operative that contests it. They have a Suspicion token until the end of the Turning Point: your weapons have Punishing when you shoot or fight them.'],
      ['Suffering & Sacrifice', 'S', 'Weapons of your wounded operatives have Balanced.'],
      ['Wrathful Determination', 'S', 'When an operative of yours with an Engage order is shot at, you can re-roll one defence dice.'],
      ['Holy Resilience', 'S', 'When an Inspiring operative of yours fights or retaliates, Dmg of 4 or more inflicts 1 less damage on it.'],
      ['Glory to the Martyrs', 'F', 'It strikes with one of its unresolved successes before it is removed. If that incapacitates the enemy operative, it becomes Inspiring first, so that Martyrdom applies.', 'When one of your operatives is incapacitated in a fight.'],
      ['Unshakeable Pursuit', 'F', 'Until the end of its activation changes to its Move stat are ignored, and it has +1" Move while it is Inspiring.', 'In the activation of one of your operatives, before or after an action.'],
      ['Faith & Fury', 'F', 'After this strike each other enemy operative visible to and within 2" of it suffers D3 damage.', 'When one of your operatives that is fighting strikes with a critical success.'],
      ['Fervent Hate', 'F', 'Its weapons have Ceaseless for this attack, or Relentless if the enemy operative is CHAOS or a psyker.', 'After rolling your attack dice against an operative without the keyword IMPERIUM.'],
    ],
    eq: [
      ['Psyk-out Grenades', 'Two stun grenades, no further ones. When one of your operatives uses them, an operative that rolls 3+ in the stun test also suffers damage equal to half the result, rounded up, or to the whole result if it is a psyker.'],
      ['Saintly Relics', 'When an attack dice would inflict damage on one of your operatives, roll a D6, or two if it is Inspiring: a 6 ignores the damage. No more than one attack dice per Turning Point and two per battle.', { tp: 1 }],
      ['Vocifera Mortis', 'Once per battle the operative that you select for Martyrdom can be anywhere.'],
      ['Auto-flagellator', 'When one of your operatives is activated, you can roll a D6: it suffers half the result as damage, rounded up, and becomes Inspiring on a 4+ (no more than one operative per Turning Point).'],
    ],
  },
  tokens: [
    { k: 'ciin', n: 'Inspiring', t: 'Weapons of its datacard have Severe. When it is incapacitated, another operative receives a Benediction.', sym: 'star', col: '#ffd34d', on: 'own', c: 'R' },
    { k: 'ciar', n: 'Ardour', t: '+1 APL for the battle.', sym: 'Ar', col: '#ff9a4d', on: 'own', c: 'R' },
    { k: 'ciwr', n: 'Wrath', t: 'Weapons of its datacard have Ceaseless for the battle.', sym: 'flame', col: '#ff6b5e', on: 'own', c: 'R' },
    { k: 'cisu', n: 'Suspicion', t: 'Weapons of the Celestian Insidiants have Punishing against it until the end of the Turning Point.', sym: 'eye', col: '#ffb35a', on: 'foe', tp: 1, c: 'S' },
    { k: 'cizu', n: 'Zealous Ultimatum', t: 'Accepted: the Mortisanctus has +1 Atk against it. Declined: it has 1 less Atk in fights.', sym: 'blade', col: '#c79bff', on: 'foe', c: 'A', get: (s, o) => (ciZ(1 - s)[0] === o.id ? 1 : 0) },
    { k: 'cinf', n: 'Null Field', t: 'The Null range of the Censor in inches.', sym: 'hole', col: '#8fd0ff', on: 'own', op: ['cice'], num: 1, c: 'A', get: (s, o) => o.ciN || 1 },
    eqTok('cisr', 'Saintly Relics', 'cross', '#ffd34d'),
  ],
  MOM: {
    'Glory to the Martyrs': { at: 'strike', m: 'f', if: () => lastStk() },
    'Unshakeable Pursuit': { at: 'act', keep: 1, if: a => (a.ca || a.int ? NOCA : '') },
    'Faith & Fury': { at: 'strike', by: 'a', m: 'f', out: 1, if: () => (critNow() ? '' : 'Only for a critical strike') },
    'Fervent Hate': { at: 'atk roll', if: () => (ciHate() ? '' : 'Not against IMPERIUM operatives') },
  },
  XR: { 'Anti-PSYKER': 'Lethal 5+ against an operative with the keyword PSYKER. The weapons of the Novitiate Condemnor also have +1 to both Dmg stats against it.' },
  UACT: { cisu: [['cism', 'Spiritual Mentor']], cice: [['cinr', 'Nullifying Ritual']], cide: [['cish', 'Speak of Her Deeds']] },
  UAX: {
    cism: { why: a => (onceTP(a.s, 'cism') === g().tp ? 'only once per Turning Point' : ''), to: a => ownOps(a.s).filter(x => !ciI(x)), do: (a, o, x) => (onceDo(a.s, 'cism'), `${x.name}: ${ciUp(x)}`) },
    cinr: { why: (a, o) => (onceTP(a.s, 'cinr') === g().tp ? 'only once per Turning Point' : (o.ciN || 1) > 4 ? 'the Null range is 5" already' : ''), do: (a, o) => (onceDo(a.s, 'cinr'), (o.ciN = (o.ciN || 1) + 1), `Null range ${o.ciN}"`) },
    cish: { to: a => ownOps(a.s).filter(ciI), do: (a, o, x) => (tokGive(x, 'ciin', 0), opsAsk(a.s, 'Speak of Her Deeds', { no: x.id }), `${x.name} is no longer Inspiring`) },
  },
  LASTACT: { Exigence: { team: 'celestian-insidiants', ploy: 1, live: 1, only: ['chg', 'dash'], no: [], t: () => 'one free Dash, or a free Charge of no more than 3", ending closer to the incapacitated operative.' } },
  HARM: { ciff: { n: 'Faith & Fury', i: 'tp|celestian-insidiants|Faith & Fury', t: 'Each other enemy operative visible to and within 2" of it suffers D3 damage.', who: 'foe', many: 1, d: 3 } },
  SWAP: { 'Holy Defender': { t: 'The Abjuror, visible to and within 2" of', l: s => ownOps(s).filter(o => o.tpl === 'ciab') } },
  OPSQ: {
    Martyrdom: {
      t: s => `Which operative receives a Benediction? The incapacitated one is visible to it or within 6" of it.${ciVoc(s) ? ' With Vocifera Mortis it can be anywhere, once per battle.' : ''}`,
      max: 1,
      opts: (s, o) => ciBen(o),
      do: (s, o, p, v) => {
        if (ciVoc(s)) tmAskQ(s, 'civm', 'Vocifera Mortis', { op: o.id });
        return ciBless(s, o, v);
      },
    },
    'Speak of Her Deeds': { t: 'Which other operative visible to and within 6" of the Denuncia receives a Benediction?', max: 1, if: (s, o, p) => o.id !== p.no, opts: (s, o) => ciBen(o).filter(x => x[0] !== 'x'), do: (s, o, p, v) => ciBless(s, o, v) },
    'Suspect & Eliminate': { t: 'Which enemy operatives? One and each other visible to and within 2" of it, or all that contest one marker.', who: 'foe', all: 1, do: (s, o) => tokOn(o, 'cisu', 'Suspicion') },
    'Inspirational Pyre': { t: 'Which operative within 6" of the Cremator becomes Inspiring?', max: 1, if: (s, o) => !ciI(o), do: (s, o) => ciUp(o) },
    Devotion: { t: 'Which operative that the Reliquarius is visible to and within 6" of becomes Inspiring?', max: 1, if: (s, o) => !ciI(o), do: (s, o) => ciUp(o) },
  },
  FREEFX: { 'Fervent Hate': { Ceaseless: [['s', 'a', { wr: { cea: 1 } }], ['f', 'ad', { wr: { cea: 1 } }]], 'CHAOS or psyker: Relentless': [['s', 'a', { wr: { rel: 1 } }], ['f', 'ad', { wr: { rel: 1 } }]] }, 'Saintly Relics': { 'one D6': [['s', 'd', { ign6: 1 }], ['f', 'ad', { ign6: 1 }]], 'Inspiring: two D6': [['s', 'd', { ign6: 2 }], ['f', 'ad', { ign6: 2 }]] } },
  rules: [
    { n: 'Inspiration', m: 's', r: 'a', if: c => ciI(c.o) && onCard(c), fx: { wr: { sev: 1 } } },
    { n: 'Inspiration', m: 'f', r: 'ad', if: c => ciI(c.o) && onCard(c), fx: { wr: { sev: 1 } } },
    { n: 'Wrath', m: 's', r: 'a', if: c => hasTok(c.o, 'ciwr') && onCard(c), fx: { wr: { cea: 1 } } },
    { n: 'Wrath', m: 'f', r: 'ad', if: c => hasTok(c.o, 'ciwr') && onCard(c), fx: { wr: { cea: 1 } } },
    { n: 'Anti-PSYKER', m: 's', r: 'a', if: c => (c.w.x || []).includes('Anti-PSYKER') && isPsyk(c.xs, c.x), fx: { wr: { leth: 5 } } },
    { n: 'Anti-PSYKER', m: 'f', r: 'ad', if: c => (c.w.x || []).includes('Anti-PSYKER') && isPsyk(c.xs, c.x), fx: { wr: { leth: 5 } } },
    { n: 'Weapons of the Witch Hunters', m: 's', r: 'd', if: c => isPsyW(c.xw), fx: { less: [1, 99, 99] } },
    { n: 'Weapons of the Witch Hunters', m: 'f', r: 'ad', if: c => isPsyW(c.xw), t: 'The PSYCHIC weapon of the enemy has no weapon rules and Dmg of no more than 3/4.', fx: c => ({ norul: 1, less: [4, Math.max(0, c.xw.nd - 3), Math.max(0, c.xw.cd - 4)] }) },
    { n: 'Suspect & Eliminate', m: 'sf', r: 'a', if: c => hasTok(c.x, 'cisu'), fx: { wr: { pun: 1 } } },
    { n: 'Suffering & Sacrifice', m: 's', r: 'a', ploy: 1, if: c => !!c.o && c.o.w < c.o.mw, fx: { wr: { bal: 1 } } },
    { n: 'Suffering & Sacrifice', m: 'f', r: 'ad', ploy: 1, if: c => !!c.o && c.o.w < c.o.mw, fx: { wr: { bal: 1 } } },
    { n: 'Wrathful Determination', m: 's', r: 'd', ploy: 1, if: c => !!c.o && c.o.order === 'E', fx: { rr: ['ciwd', 'one'] } },
    { n: 'Holy Resilience', m: 'f', r: 'ad', ploy: 1, if: c => ciI(c.o), fx: { less: [4, 1, 1] } },
    { n: 'Glory to the Martyrs', m: 'f', r: 'ad', fp: 'atk', fx: { fan: 1 } },
    { n: 'Fervent Hate', m: 's', r: 'a', fp: 'atk', fx: c => ({ wr: ciHate(c) > 1 ? { rel: 1 } : { cea: 1 } }) },
    { n: 'Fervent Hate', m: 'f', r: 'ad', fp: 'atk', fx: c => ({ wr: ciHate(c) > 1 ? { rel: 1 } : { cea: 1 } }) },
    { n: 'Saintly Relics', m: 's', r: 'd', if: c => ciRel(c.s), fx: c => ({ ign6: ciI(c.o) ? 2 : 1 }) },
    { n: 'Saintly Relics', m: 'f', r: 'ad', if: c => ciRel(c.s), fx: c => ({ ign6: ciI(c.o) ? 2 : 1 }) },
    { n: 'Holy Example', m: 'sf', r: 'ad', op: ['cisu'], if: c => ciHe(c.s), fx: { rr: ['cihe', 'one'] } },
    { n: 'Shield', m: 'f', r: 'ad', op: ['ciab'], wp: 'defensive', fx: { bl2: 1 } },
    { n: 'Null Field', key: 'cinf', m: 's', r: 'd', if: c => !!opTpl(c.s, 'cice') && !hurtX(c), ask: c => `the enemy operative is within ${opTpl(c.s, 'cice').ciN || 1}" of the Censor`, fx: { fhit: 1 } },
    { n: 'Null Field', key: 'cinf', m: 'f', r: 'ad', if: c => !!opTpl(c.s, 'cice') && !hurtX(c), self: ['cice'], ask: c => `the enemy operative is within ${opTpl(c.s, 'cice').ciN || 1}" of the Censor`, fx: { fhit: 1 } },
    { n: 'Zealous Ultimatum', m: 'f', r: 'ad', op: ['cimo'], wp: 'broadsword', if: c => c.o.ciP || (ciZ(c.s)[1] === 'a' && ciZ(c.s)[0] === (c.x || {}).id), fx: { atk: 1, max: 5 } },
    { n: 'Zealous Ultimatum', m: 'f', r: 'ad', if: c => ciZ(c.s)[1] === 'd' && ciZ(c.s)[0] === (c.x || {}).id, fx: { fatk: -1 } },
    { n: 'Bladed Stance', m: 'f', r: 'ad', op: ['cimo'], fx: { bs: 1 } },
    { n: 'Inspired Strikes', m: 's', r: 'a', op: ['ciwa'], if: c => ciI(c.o) && onCard(c), fx: { dmg: [0, 1] } },
    { n: 'Inspired Strikes', m: 'f', r: 'ad', op: ['ciwa'], if: c => ciI(c.o) && onCard(c), fx: { dmg: [0, 1] } },
  ],
  gambits: [{ k: 'cizu', n: 'Zealous Ultimatum', op: ['cimo'], per: 'battle', t: 'An enemy operative within 8" of the Mortisanctus: does your opponent accept or decline? An NPO accepts on a D6 of 4+.', pick: s => foeOps(s).flatMap(o => [[o.id + ':a', o.name, 'accepted'], [o.id + ':d', o.name, 'declined']]), do: (s, v) => { (g().ciZ = g().ciZ || [0, 0])[s] = [v.slice(0, -2), v.slice(-1)]; return `${(foeOps(s).find(o => o.id == v.slice(0, -2)) || {}).name}: ${v.slice(-1) === 'a' ? 'accepted' : 'declined'}`; } }],
  btns: [
    { k: 'ciaf', n: 'Auto-flagellator', per: 'act', if: (a, o, s) => ownAct(a) && !a.acts.length && eqHas(s, 'Auto-flagellator'), t: 'Roll a D6: it suffers half the result as damage and becomes Inspiring on a 4+.', die: 6, do: (a, o, v, s, r) => { hurt(o, Math.ceil(r / 2), 'Auto-flagellator'); if (r < 4 || o.inc || onceTP(s, 'ciaf') === g().tp) return `D6 = ${r}`; onceDo(s, 'ciaf'); return ciUp(o); } },
    { k: 'cidv', n: 'Devotion', op: ['cire'], per: 'act', if: (a, o) => ownAct(a) && a.acts.length > 0 && ciI(o), lab: 'Devotion: it controls an objective or mission marker at the end of its activation', do: a => (opsAsk(a.s, 'Devotion'), '') },
    { k: 'cinl', n: 'Null Field', foe: 1, tog: 1, if: (a, o, s) => !a.atk && !!opTpl(s, 'cice'), lab: (a, o, s) => `Within ${opTpl(s, 'cice').ciN || 1}" of the Censor: 2" less Move` },
  ],
  hints: [{ n: 'Weapons of the Witch Hunters', foe: 1, if: a => isPsyk(a.s, actOp()), t: 'no PSYCHIC actions, rules or ranged weapons within 3" of a Celestian Insidiant.' }],
  hooks: kits(guardSwap(s => isCi(s), 'ciab', 'Holy Defender', 'cihd', 'The Abjuror, visible to and within 2" of the target, takes the attack. Once per Turning Point.'), {
    deploy: () => [0, 1].filter(s => isCi(s) && eqHas(s, 'Psyk-out Grenades')).forEach(s => ((g().eq = g().eq || [{}, {}])[s].stun = 2)),
    apl: (a, o) => (hasTok(o, 'ciar') ? [['R', 'Ardour', 1, 'for the rest of the battle']] : []),
    mvUp: (s, o) => (isCi(s) && fpOn(g().act, 'Unshakeable Pursuit') && g().act.id == o.id && ciI(o) ? 1 : 0),
    mvDn: (s, o) => (g().act && g().act.cinl && g().act.s === s && g().act.id == o.id ? [['Null Field', 2]] : []),
    noMove: (s, o) => isCi(s) && fpOn(g().act, 'Unshakeable Pursuit') && g().act.id == o.id,
    freeP: (s, x) => {
      if (!isCi(s)) return false;
      if (x.n === 'Suspect & Eliminate') return ownOps(s).some(o => o.tpl === 'cide' && ciI(o));
      const a = g().act;
      return x.t === 'F' && ciHe(s) && !!a && ((a.s === s && a.id == opTpl(s, 'cisu').id) || (!!a.atk && D().ds === s && D().dop == opTpl(s, 'cisu').id));
    },
    ploy: (s, n, back) => {
      if (!isCi(s)) return;
      const x = S.cfg.p[s].ploys.find(y => y.n === n),
        a = g().act;
      if (n === 'Suspect & Eliminate') return void (back && foeOps(s).forEach(o => tokGive(o, 'cisu', 0)));
      if (n === 'Faith & Fury' && a && a.atk) a.atk.ciff = back ? 0 : 1;
      if (!back && x && x.t === 'F' && hook1('freeP', s, x)) onceDo(s, 'cihe');
    },
    rrDone: (k, grp, s) => {
      if (k === 'cihe') onceDo(s, 'cihe');
    },
    did: (a, o, k) => {
      if (k === 'chg' && isCi(a.s) && isTeamOp(o) && !ciI(o)) log(`${o.name}: ${ciUp(o)}`);
    },
    tested: (a, k, o, r) => {
      if (k !== 'stun' || !a || !isCi(a.s) || !eqHas(a.s, 'Psyk-out Grenades') || r < 3) return;
      hurt(o, isPsyk(g().ops.findIndex(l => l.includes(o)), o) ? r : Math.ceil(r / 2), 'Psyk-out Grenades');
    },
    shot: (att, o, as, ds, A, X) => {
      if (isCi(ds) && X.ig6) ciRelUse(ds);
      if (isCi(as) && att && att.tpl === 'cicr' && as !== ds && X.dmg > 0 && !o.inc && /flamer/i.test(D().aw.n) && (att.ciT || 0) !== g().tp) {
        att.ciT = g().tp;
        opsAsk(as, 'Inspirational Pyre');
      }
    },
    fought: (F, A0, D0) => {
      const d = D(),
        t = atkNow();
      [0, 1].forEach(i => (F.ig6 || [])[i] && isCi(i ? d.ds : d.as) && ciRelUse(i ? d.ds : d.as));
      if (t && t.ciff && A0) harmAsk('ciff', d.as, A0, { not: (D0 || {}).id });
      [[A0, D0, d.as], [D0, A0, d.ds]].forEach(([o, x, s]) => {
        if (o && x && o.tpl === 'cimo' && isCi(s) && x.inc && ciZ(s)[1] === 'a' && ciZ(s)[0] === x.id) o.ciP = 1;
        if (o && x && isCi(s) && o.inc && x.inc && isTeamOp(o) && dFx(rFpKey(o === A0 ? 0 : 1, 'Glory to the Martyrs'))) ciUp(o);
      });
    },
    ...pendH({
      civm: ynH(p => `Was Vocifera Mortis needed, because the incapacitated operative was neither visible to nor within 6" of ${opAt(p.s, p.op).name}?`, 'Yes, used for this battle', 'No', (p, y) => {
        if (y) onceDo(p.s, 'civm');
        log(`Vocifera Mortis: ${y ? 'used' : 'not used'}`);
      }),
    }),
    d3: d3Hook({ cirs: (a, x, r) => `Restoration: ${x.name} regains ${heal(x, r + 2)} wounds` }),
    inc: (s, o) => {
      if (isCi(s) && isTeamOp(o) && ciI(o)) opsAsk(s, 'Martyrdom');
      const [f, x] = killer(s, o) || [];
      if (f != null && f !== s && isCi(f) && x && !x.inc && isTeamOp(x) && o.mw > 5 && !ciI(x)) log(`${x.name}: ${ciUp(x)}`);
    },
  }),
});
/* ================= CODE ================= */
/* token ciin = Inspiring, ciar, ciwr = Benedictions for the battle;   o.ciN = Null range;   G.ciZ[s] = [enemy operative, 'a' accepted | 'd' declined];   o.ciP = its ultimatum is fulfilled;   G.ciR[s] = dice ignored by Saintly Relics */
const isCi = s => isT(s, 'celestian-insidiants') && !gbNpo(s);
const ciI = o => hasTok(o, 'ciin');
const ciUp = o => tokOn(o, 'ciin', 'becomes Inspiring');
const ciZ = s => (((g() || {}).ciZ || [])[s] || ['', '']);
const ciHe = s => ownOps(s).some(o => o.tpl === 'cisu' && ciI(o)) && onceTP(s, 'cihe') !== g().tp;
const ciRel = s => onceLeft(s, 'Saintly Relics') && ((g().ciR || [])[s] || 0) < 2;
function ciRelUse(s) {
  onceSet(s, 'Saintly Relics', 1);
  (g().ciR = g().ciR || [0, 0])[s]++;
}
/* Vocifera Mortis can still be used */
const ciVoc = s => eqHas(s, 'Vocifera Mortis') && !onceTP(s, 'civm');
const ciBen = o => [o.tpl !== 'cisu' && !hasTok(o, 'ciar') && 'a', !hasTok(o, 'ciwr') && 'w', o.w < o.mw && 'r', 'x'].filter(Boolean).map(k => [k, `${CIBN[k][0]}: ${CIBN[k][1]}`]);
function ciBless(s, o, v) {
  if (v === 'a') tokGive(o, 'ciar');
  if (v === 'w') tokGive(o, 'ciwr');
  if (v === 'r') g().act ? d3Add(g().act, { k: 'cirs', d: 3, id: o.id, lab: `Restoration: D3+2 for ${o.name}` }) : heal(o, d3() + 2);
  if (v === 'x') g().act ? tmFree(s, o, 'Exigence', {}) : posMove(o);
  return CIBN[v].join(': ');
}
/* Fervent Hate against the enemy operative of this attack: 0 IMPERIUM, 1 Ceaseless, 2 CHAOS or psyker, Relentless */
function ciHate(c) {
  const i = c ? c.side : D().mode === 'fight' && !isCi(D().as) ? 1 : 0,
    x = dOp(1 - i),
    s = i ? D().as : D().ds,
    f = facOf(s, x);
  return f === 'IMPERIUM' ? 0 : f === 'CHAOS' || isPsyk(s, x) ? 2 : 1;
}

/* teams/exaction-squad: Exaction Squad: datacards, ploys, equipment; Marked for Justice, Repress, Nuncio-aquila, Cyber-mastiff, Execution Order, Manacles */
const EXSH = '^(combat shotgun|executioner shotgun|scoped shotpistol|shotpistol)',
  EXPA = [['g', 'Aggressive', 'Relentless in fights'], ['s', 'Swift', 'Move +2"'], ['d', 'Defensive', 'Save stat 1 better']];
addTeam('exaction-squad', {
  ctl: [{ n: 'Nuncio-aquila', foe: -1, d: 3, at: s => (ctlMk(s, /^exnu$/).length ? ctlMk(s, /^exnu$/) : ctlAt(s, ['expr'])) }],
  brief: 1,
  data: {
    arch: ['Seek & Destroy', 'Security'],
    about: 'Lawkeepers of the Adeptus Arbites with shotguns, shields and a cyber-mastiff. They mark one enemy after the other and hold their ground in fights.',
    size: 11,
    sel: '1 Proctor-Exactant and 10 other operatives. Gunners up to twice (different weapons), Subductors up to four times, Vigilants any number, all others once.',
    ops: [
      {
        k: 'expr', n: 'Arbites Proctor-exactant', apl: 2, mv: 6, sv: 4, w: 9, base: 28, lead: 1, must: 1, lo: [[['Combat shotgun'], ['Repression baton']], [['Shotpistol'], ['Dominator maul & assault shield']]], wp: [['Combat shotgun (close range)', 'R', 4, 2, 4, 4, 'Range 6"'], ['Combat shotgun (long range)', 'R', 4, 4, 2, 2, ''], ['Shotpistol', 'R', 4, 3, 3, 3, 'Range 8"'], ['Dominator maul & assault shield', 'M', 4, 3, 4, 4, 'Lethal 5+, Shock, Repress'], ['Repression baton', 'M', 3, 3, 2, 3, '']],
        ab: [
          ['Assault Shield', 'With the dominator maul & assault shield its Save stat is 3+.'],
          ['Nuncio-aquila', 'Enemy operatives within 3" of your Nuncio-aquila marker (or of the Proctor while the marker is not in the killzone) spend 1 additional AP for Pick Up Marker and mission actions. If at least one of them there contests a marker, their total APL for control of it counts as 1 lower.'],
          ['Deploy Nuncio-aquila (0AP)', 'Place the Aquila marker within 6" horizontally of it, or move it up to 6" horizontally. It is removed together with the Proctor. Not within enemy control range.'],
        ],
      },
      {
        k: 'exca', n: 'Arbites Castigator', apl: 2, mv: 6, sv: 4, w: 8, base: 28, wp: [['Combat shotgun (close range)', 'R', 4, 3, 4, 4, 'Range 6"'], ['Combat shotgun (long range)', 'R', 4, 5, 2, 2, ''], ['Excruciator maul', 'M', 4, 3, 5, 5, 'Rending, Shock']],
        ab: [
          ['Engendered Focus', 'You can ignore changes to its stats and those of its weapons, except its Save stat.'],
          ['Zealous Dedication', 'When an attack dice inflicts 3 or more damage on it, a D6 of 5+ lowers that damage by 1.'],
          ['Castigator’s Arrest', 'An enemy operative within its control range cannot Fall Back, if it is the only one there.'],
        ],
      },
      {
        k: 'exch', n: 'Arbites Chirurgant', apl: 2, mv: 6, sv: 4, w: 8, base: 28, wp: [['Combat shotgun (close range)', 'R', 4, 3, 4, 4, 'Range 6"'], ['Combat shotgun (long range)', 'R', 4, 5, 2, 2, ''], ['Repression baton', 'M', 3, 4, 2, 3, '']],
        ab: [
          ['Medic!', 'Once per Turning Point, when another of your operatives visible to and within 3" of it would be incapacitated and neither of them is within enemy control range: it stays in play with 1 wound and performs a free Dash into the control range of the Chirurgant. Both have −1 APL until the end of their next activation; if it was the active operative, its activation ends. Not if the Chirurgant is a target of that attack, too.'],
          ['Medikit (1AP)', 'One of your operatives within its control range regains up to 2D3 lost wounds, but not one that was saved by Medic! in this Turning Point. Not within enemy control range.'],
        ],
      },
      {
        k: 'exgu', n: 'Arbites Gunner', apl: 2, mv: 6, sv: 4, w: 8, base: 28, slots: 2, lo: [[['Grenade launcher', 'Heavy stubber', 'Webber']]], loMax: ['Grenade launcher', 'Heavy stubber', 'Webber'].map(n => [[n], 1, `only one Gunner with the ${n.toLowerCase()}`]), wp: [['Grenade launcher', 'R', 5, 4, 4, 5, 'Piercing 1'], ['Heavy stubber (focused)', 'R', 5, 4, 4, 5, 'Heavy (Dash only)'], ['Heavy stubber (sweeping)', 'R', 4, 4, 4, 5, 'Heavy (Dash only), Torrent 1"'], ['Webber', 'R', 4, 3, 4, 5, 'Range 12", Severe, Stun'], ['Repression baton', 'M', 3, 4, 2, 3, '']],
      },
      {
        k: 'exle', n: 'Arbites Leashmaster', apl: 2, mv: 6, sv: 4, w: 8, base: 28, wp: [['Combat shotgun (close range)', 'R', 4, 3, 4, 4, 'Range 6"'], ['Combat shotgun (long range)', 'R', 4, 5, 2, 2, ''], ['Shotpistol', 'R', 4, 4, 3, 3, 'Range 8"'], ['Repression baton', 'M', 3, 4, 2, 3, '']],
        ab: [
          ['Handler', 'When it is activated you can activate the ready Cyber-mastiff at the same time. Their actions follow each other in any order.'],
          ['Attack Pattern', `STRATEGIC GAMBIT in the first Turning Point: the Cyber-mastiff has two of these for the battle. ${EXPA.map(x => `${x[1]}: ${x[2]}`).join('. ')}.`],
          ['R-VR Command (0AP)', 'Change one of the attack patterns of the Cyber-mastiff.'],
        ],
      },
      {
        k: 'exdo', n: 'R-VR Cyber-mastiff', apl: 2, mv: 6, sv: 4, w: 8, base: 25, solo: 1, wp: [['Mechanical bite', 'M', 4, 4, 3, 5, 'Lethal 5+']],
        ab: [
          ['Beast', 'It can only perform Apprehend, Charge, Dash, Fall Back, Fight, Guard, Reposition, Pick Up Marker and Place Marker, and only uses the weapon of its datacard.'],
          ['Apprehend (0AP)', 'An enemy operative within its control range: as long as it stays there, or until the action is performed again, the Hit stats of its weapons are 1 worse (not cumulative with being injured) and it cannot Fall Back.'],
        ],
      },
      {
        k: 'exma', n: 'Arbites Malocator', apl: 2, mv: 6, sv: 4, w: 8, base: 28, wp: [['Combat shotgun (close range)', 'R', 4, 3, 4, 4, 'Range 6"'], ['Combat shotgun (long range)', 'R', 4, 5, 2, 2, ''], ['Repression baton', 'M', 3, 4, 2, 3, '']],
        ab: [
          ['Acute Focus', 'Once in each of its activations Pick Up Marker, Place Marker, Veriscant or a mission action costs it 1 less AP.'],
          ['Veriscant (1AP)', 'An enemy operative visible to it: until its next activation, or until it is incapacitated or performs this action again, your operatives have Lethal 5+ and Severe when they shoot, fight or retaliate against it. Not within enemy control range.'],
        ],
      },
      {
        k: 'exmk', n: 'Arbites Marksman', apl: 2, mv: 6, sv: 4, w: 8, base: 28, wp: [['Executioner shotgun (concealed)', 'R', 4, 2, 4, 0, 'Devastating 4, Heavy, Silent, Concealed Position'], ['Executioner shotgun (mobile)', 'R', 4, 3, 4, 4, ''], ['Executioner shotgun (stationary)', 'R', 4, 2, 4, 0, 'Devastating 4, Heavy'], ['Repression baton', 'M', 3, 4, 2, 3, '']],
        ab: [
          ['Concealed Position', 'The concealed profile can only be used for its first Shoot action of the battle.'],
          ['Optics (1AP)', 'Until its next activation the concealed and stationary profiles of its executioner shotgun have Lethal 5+, and enemy operatives cannot be obscured when it shoots with that shotgun. Not within enemy control range.'],
        ],
      },
      {
        k: 'exre', n: 'Arbites Revelatum', apl: 2, mv: 6, sv: 4, w: 8, base: 28, wp: [['Scoped shotpistol (short range)', 'R', 4, 3, 3, 3, 'Range 8", Lethal 5+'], ['Scoped shotpistol (long range)', 'R', 4, 3, 3, 3, ''], ['Repression baton', 'M', 3, 4, 2, 3, '']],
        ab: [
          ['First in the Field', 'STRATEGIC GAMBIT in the first Turning Point: if it is wholly within your drop zone, it performs a free Reposition.'],
          ['Spot (1AP)', 'An enemy operative visible to and within 8" of it: until the end of the Turning Point your operatives have Seek Light against it, and it cannot be obscured. Not within enemy control range.'],
        ],
      },
      { k: 'exsu', n: 'Arbites Subductor', apl: 2, mv: 6, sv: 3, w: 8, base: 28, multi: 4, wp: [['Shotpistol', 'R', 4, 4, 3, 3, 'Range 8"'], ['Shock maul & assault shield', 'M', 4, 4, 4, 4, 'Shock, Repress']], ab: [['Stubborn Subjugator', 'You can ignore changes to the Hit stat of its melee weapons.']] },
      { k: 'exvi', n: 'Arbites Vigilant', apl: 2, mv: 6, sv: 4, w: 8, base: 28, multi: 1, wp: [['Combat shotgun (close range)', 'R', 4, 3, 4, 4, 'Range 6"'], ['Combat shotgun (long range)', 'R', 4, 5, 2, 2, ''], ['Repression baton', 'M', 3, 4, 2, 3, '']], ab: [['Close Quarters Vigilance', 'It can shoot (no Guard) within control range of an enemy operative if it has not performed Charge in this activation, also when it counteracts. It can still Charge afterwards.']] },
      { k: 'exvo', n: 'Arbites Vox-signifier', apl: 2, mv: 6, sv: 4, w: 8, base: 28, wp: [['Combat shotgun (close range)', 'R', 4, 3, 4, 4, 'Range 6"'], ['Combat shotgun (long range)', 'R', 4, 5, 2, 2, ''], ['Repression baton', 'M', 3, 4, 2, 3, '']], ab: [['Signal (1AP)', 'SUPPORT. One other of your operatives visible to it has +1 APL until the end of its next activation. Not within enemy control range.']] },
    ],
    fac: [
      ['Ruthless Efficiency', 'When your operatives shoot (not with frag or krak grenades), your other operatives within the control range of an enemy do not prevent it from being selected as the target.'],
      ['Marked for Justice', 'STRATEGIC GAMBIT. Select an enemy operative as your mark for this Turning Point. Your operatives have Punishing when they shoot, fight or retaliate against it. When it is incapacitated, you can select a new mark.'],
      ['Repress', 'With such a weapon each block can block two unresolved successes, and when the operative retaliates, you resolve the first attack dice.'],
    ],
    ploys: [
      ['Guilt Reveals Itself', 'S', 'Enemy operatives within 4" of your operative (instead of 2") cannot be in cover when you select a valid target. Unless they are within 2", they keep their cover save.'],
      ['Inviolate Jurisdiction', 'S', 'When one of your operatives within 2" of an objective marker or an enemy operative is shot at, you can re-roll one defence dice.'],
      ['Dispense Justice', 'S', 'When your operative fights or retaliates and has not moved further than its Move stat in this activation, or counteracts, its melee weapons have Ceaseless.'],
      ['Terminal Decree', 'S', 'Ranged weapons have Balanced against an enemy operative within 6", those of the Gunners always.'],
      ['Long Arm of the Emperor’s Law', 'F', 'The Range of the weapon is 3" longer for this action.', 'When your operative shoots with a weapon that has a Range, not with a frag or krak grenade.'],
      ['Exact Punishment', 'F', 'Your operative performs a free Shoot or Fight action against that enemy operative.', 'After an enemy operative within 6" has shot at or fought one of your operatives, and yours is not incapacitated.'],
      ['Brutal Backup', 'F', 'Another of your operatives performs a free Fight action against an enemy operative within control range of the active one.', 'In the activation of one of your operatives, before or after an action.'],
      ['Execution Order', 'F', 'The next time your opponent would activate that enemy operative, you can interrupt and activate a ready operative first. It has to shoot or fight that enemy before any other. Then the enemy operative goes on with its activation.', 'When an enemy operative performs a mission action, or at the end of the Firefight phase for one that controls an objective marker.'],
    ],
    eq: [
      ['Reinforced Mirror-Visor', 'You can ignore changes to the APL stat of your operatives, and Shock has no effect on them.'],
      ['Manacles', 'When an enemy operative would Fall Back within control range of one of your operatives, and it is the only one there: roll two D6, or one if its Wounds stat is higher. With a 4+ it cannot Fall Back in this activation (no AP are spent), and Manacles are used up for this Turning Point.'],
      ['Strobing Phosphor-Lumen', 'Enemy operatives cannot re-roll attack dice with a result of 1 against an operative of yours within 2" of them.'],
      ['Special Issue Shells', 'Up to twice per Turning Point, when one of your operatives shoots with any shotgun or shotpistol, that weapon has one of these: Saturate; Piercing 1 against a Save stat of 3+ or better; Torrent 1" with no more than one secondary target.'],
    ],
  },
  tokens: [
    { k: 'medic', n: 'Medic!', t: 'Not again before the next Turning Point.', sym: 'cross', col: '#ff7d72', on: 'own', op: ['exch'], used: 1, tp: 1, c: 'A', ab: 1 },
    { k: 'exmj', n: 'Marked for Justice', t: 'The mark: Exaction Squad has Punishing against it in this Turning Point.', sym: 'aim', col: '#ff7d72', on: 'foe', tp: 1, bad: 1, c: 'R' },
    { k: 'exap', n: 'Apprehended', t: 'While it is within control range of the Cyber-mastiff: Hit stats 1 worse (not with being injured), no Fall Back.', sym: 'fang', col: '#ffb36b', on: 'foe', bad: 1, c: 'A', get: (s, o) => lstOn('exap', o) },
    { k: 'exve', n: 'Veriscant', t: 'Exaction Squad has Lethal 5+ and Severe against it until the next activation of the Malocator.', sym: 'eye', col: '#c79bff', on: 'foe', bad: 1, c: 'A', get: (s, o) => lstOn('exve', o) },
    { k: 'exsp', n: 'Spot', t: 'Exaction Squad has Seek Light against it, and it cannot be obscured, until the end of the Turning Point.', sym: 'radio', col: '#7fd6ff', on: 'foe', tp: 1, bad: 1, c: 'A' },
    { k: 'exop', n: 'Optics', t: 'Until its next activation: Lethal 5+ (concealed, stationary), targets are not obscured.', sym: 'eye', col: '#7fd8ff', on: 'own', op: ['exmk'], act: 1, c: 'A', ab: 1 },
    { k: 'exeo', n: 'Execution Order', t: 'The next time it would be activated, an Exaction Squad operative can be activated first.', sym: 'skull', col: '#ffd34d', on: 'foe', bad: 1, c: 'F' },
    ...EXPA.map(x => ({ k: 'exp' + x[0], n: x[1], t: `Attack pattern: ${x[2]}.`, sym: { g: 'fang', s: 'move', d: 'shield' }[x[0]], col: '#ffd9a0', on: 'own', op: ['exdo'], c: 'A', kw: 'ta|exaction-squad|exle|1' })),
    { k: 'exsi', n: 'Special Issue Shells', t: 'Used twice in this Turning Point.', sym: 'SI', col: '#d9c08a', on: 'own', used: 1, c: 'E', get: (s, o) => tpN(s, 'exsi') > 1 && teamTok(s, o) },
    { k: 'exmn', n: 'Manacles', t: 'Used in this Turning Point.', sym: 'Ma', col: '#c9d6e0', on: 'own', used: 1, c: 'E', get: (s, o) => onceTP(s, 'exmn') === g().tp && teamTok(s, o) },
  ],
  markers: [{ k: 'exnu', n: 'Nuncio-aquila Marker', sh: 'Aquila', t: 'Enemy operatives within 3" of it: Pick Up Marker and mission actions cost 1 more AP, their total APL for control of a marker counts as 1 lower.', sym: 'flag', col: '#ffd34d', r: 3, ask: 1, h: 'within 6" horizontally of the Proctor, or of its last place', on: s => !!((g() || {}).exN || [])[s] && !!opTpl(s, 'expr'), info: 'ta|exaction-squad|expr|1' }],
  MOM: {
    'Long Arm of the Emperor’s Law': { at: 'target', by: 'a', m: 's', if: () => (/grenade$/i.test(D().aw.n || '') && !/launcher/i.test(D().aw.n || '') ? 'Not with a grenade' : /\bRange/.test((findWp('aw', D().aw.n) || [])[6] || '') ? '' : 'Only for a weapon with a Range') },
    'Exact Punishment': { at: 'after' },
    'Brutal Backup': { at: 'act', if: a => (a.ca || a.int ? NOCA : ownOps(a.s).length > 1 ? '' : 'No other operative left') },
    'Execution Order': { at: 'any', if: s => (!g().act && g().step !== 'endtp' ? 'After a mission action of an enemy operative' : g().act && (g().act.s === s || !g().act.acts.some(x => /^(mis|op$|op:)/.test(x[0]))) ? 'After a mission action of an enemy operative' : foeOps(s).some(o => hasTok(o, 'exeo')) ? 'Not until that enemy operative was activated or incapacitated' : '') },
  },
  XR: { Repress: 'Each block can block two unresolved successes. When this operative retaliates, you resolve the first attack dice.' },
  UACT: { expr: [['exnu', 'Deploy Nuncio-aquila']], exch: [['exmd', 'Medikit']], exle: [['exrv', 'R-VR Command']], exdo: [['exap', 'Apprehend']], exma: [['exve', 'Veriscant']], exmk: [['exop', 'Optics']], exre: [['exsp', 'Spot']], exvo: [['exsg', 'Signal']] },
  UAX: {
    exnu: { do: a => (((g().exN = g().exN || [0, 0])[a.s] = 1), mkNew(a.s, 'exnu'), 'place or move the Nuncio-aquila marker, up to 6"') },
    exmd: UAX.mdk,
    exrv: { near: 1, to: a => ownOps(a.s).filter(x => x.tpl === 'exdo' && EXPA.some(e => hasTok(x, 'exp' + e[0]))), do: (a, o, x) => (opsAsk(a.s, 'R-VR Command', { cur: x.id }), x.name) },
    exap: { near: 1, why: a => (a.cr === 1 ? '' : 'only with an enemy operative within control range'), to: a => foeOps(a.s, a.ctrl), do: (a, o, x) => lstCast(a, o, 'exap', x, 'Hit stats 1 worse and no Fall Back') },
    exve: { to: a => foeOps(a.s, a.ctrl), do: (a, o, x) => lstCast(a, o, 'exve', x, 'Lethal 5+ and Severe against it') },
    exop: { do: (a, o) => tokOn(o, 'exop', 'Lethal 5+ and no obscured targets until its next activation') },
    exsp: markUa('exsp', 'Seek Light against it, and it cannot be obscured'),
    exsg: commsUa(1, null, 'Signal'),
  },
  MEDK: { exch: { w: 1 } },
  LASTACT: {
    'Exact Punishment': { team: 'exaction-squad', ploy: 1, live: 1, only: ['sht', 'fgt'], no: [], t: () => 'one free Shoot or Fight action against that enemy operative.' },
    'Brutal Backup': { team: 'exaction-squad', ploy: 1, live: 1, only: ['fgt'], no: [], t: () => 'one free Fight action against the enemy operative within control range of the active one.' },
  },
  OPSQ: {
    'Marked for Justice': { t: 'Your mark is incapacitated. Which enemy operative is the new one for this Turning Point?', who: 'foe', max: 1, do: (s, o) => tokOn(o, 'exmj', 'Punishing against it') },
    'Execution Order': { t: 'Which enemy operative? It performed the mission action, or controls an objective marker.', who: 'foe', max: 1, if: (s, o) => !g().act || g().act.id == o.id, do: (s, o) => tokOn(o, 'exeo', 'an Exaction Squad operative can be activated before it') },
    'Brutal Backup': { t: 'Which other operative fights?', max: 1, if: (s, o) => !g().act || g().act.id != o.id, do: (s, o) => (tmFree(s, o, 'Brutal Backup', {}), (g().act.cr = 1), 'free Fight action') },
    'R-VR Command': { t: 'Which attack pattern is replaced?', max: 1, opts: (s, o) => EXPA.filter(x => hasTok(o, 'exp' + x[0])).flatMap(x => EXPA.filter(y => !hasTok(o, 'exp' + y[0])).map(y => [x[0] + y[0], `${x[1]} → ${y[1]}`])), do: (s, o, p, v) => (tokGive(o, 'exp' + v[0], 0), tokOn(o, 'exp' + v[1], EXPA.find(x => x[0] === v[1])[1])) },
    Handler: { t: 'The Cyber-mastiff is activated at the same time.', max: 1, if: (s, o) => o.tpl === 'exdo' && o.st === 'R', do: (s, o) => pairDo('Handler', o) },
  },
  FREEFX: { 'Zealous Dedication': [['s', 'd', { drn: ['Zealous Dedication', 3, 5] }], ['f', 'ad', { drn: ['Zealous Dedication', 3, 5] }]] },
  rules: [
    { n: 'Marked for Justice', m: 's', r: 'a', if: c => hasTok(c.x, 'exmj'), fx: { wr: { pun: 1 } } },
    { n: 'Marked for Justice', m: 'f', r: 'ad', if: c => hasTok(c.x, 'exmj'), fx: { wr: { pun: 1 } } },
    { n: 'Repress', m: 'f', r: 'a', wp: 'assault shield', fx: { bl2: 1 } },
    { n: 'Repress', m: 'f', r: 'd', wp: 'assault shield', fx: { bl2: 1, first: 1 } },
    { n: 'Inviolate Jurisdiction', m: 's', r: 'd', ploy: 1, ask: 'it is within 2" of an objective marker or an enemy operative', fx: { rr: ['exij', 'one'] } },
    { n: 'Dispense Justice', m: 'f', r: 'a', ploy: 1, ask: c => (!c.a || c.a.ca || !movedIn(c.a) ? '' : 'it has not moved further than its Move stat in this activation'), fx: { wr: { cea: 1 } } },
    { n: 'Dispense Justice', m: 'f', r: 'd', ploy: 1, fx: { wr: { cea: 1 } } },
    { n: 'Terminal Decree', m: 's', r: 'a', ploy: 1, ask: 'the target is within 6"', self: ['exgu'], fx: { wr: { bal: 1 } } },
    { n: 'Assault Shield', m: 's', r: 'd', op: ['expr'], if: c => loHas(c.o).includes('Dominator maul & assault shield'), fx: { sv: 1 } },
    { n: 'Zealous Dedication', m: 'sf', r: 'ad', op: ['exca'], if: c => !c.shoot || !!c.side, fx: { drn: ['Zealous Dedication', 3, 5] } },
    { n: 'Engendered Focus', m: 'sf', r: 'ad', op: ['exca'], if: c => !c.shoot || !c.side, fx: { nohit: 1, nostat: 1 } },
    { n: 'Stubborn Subjugator', m: 'f', r: 'ad', op: ['exsu'], fx: { nohit: 1 } },
    { n: 'Attack Pattern', m: 'f', r: 'ad', op: ['exdo'], if: c => hasTok(c.o, 'expg'), fx: { wr: { rel: 1 } } },
    { n: 'Attack Pattern', m: 's', r: 'd', op: ['exdo'], if: c => hasTok(c.o, 'expd'), fx: { sv: 1 } },
    { n: 'Apprehend', m: 's', r: 'd', if: c => lstE(c.s, 'exap') === (c.x || {}).id && !hurtX(c), fx: { fhit: 1 } },
    { n: 'Apprehend', m: 'f', r: 'ad', if: c => lstE(c.s, 'exap') === (c.x || {}).id && !hurtX(c), fx: { fhit: 1 } },
    { n: 'Veriscant', m: 's', r: 'a', if: c => lstE(c.s, 'exve') === (c.x || {}).id, fx: { wr: { leth: 5, sev: 1 } } },
    { n: 'Veriscant', m: 'f', r: 'ad', if: c => lstE(c.s, 'exve') === (c.x || {}).id, fx: { wr: { leth: 5, sev: 1 } } },
    { n: 'Optics', m: 's', r: 'a', op: ['exmk'], wp: '^executioner', if: c => hasTok(c.o, 'exop'), fx: c => (/mobile/.test(c.w.n) ? { noobs: 1 } : { noobs: 1, wr: { leth: 5 } }) },
    { n: 'Spot', m: 's', r: 'a', if: c => hasTok(c.x, 'exsp'), fx: { wr: { seekl: 1 }, noobs: 1 } },
    { n: 'Reinforced Mirror-Visor', m: 'f', r: 'ad', eq: 1, if: c => xHas(c, 'sho'), fx: { nosho: 1 } },
    { n: 'Strobing Phosphor-Lumen', m: 's', r: 'd', eq: 1, ask: 'the enemy operative is within 2"', fx: { norr1: 1 } },
    { n: 'Strobing Phosphor-Lumen', m: 'f', r: 'ad', eq: 1, fx: { norr1: 1 } },
    {
      n: 'Special Issue Shells', key: 'exsi', k: 'exsi', m: 's', r: 'a', eq: 1, per: 'tp', x: 2, wp: EXSH,
      vars: [
        ['s', 'Saturate', { wr: { sat: 1 } }],
        ['p', 'Piercing 1 (target with Save 3+ or better)', { wr: { prc: 1 } }, c => !c.x || foeSv(c.xs, c.x) < 4],
        ['t', 'Torrent 1", one secondary target', { wr: { tor: 1 } }],
      ],
    },
  ],
  gambits: [
    { k: 'exmj', n: 'Marked for Justice', t: 'Which enemy operative is your mark for this Turning Point?', pick: s => opPick(foeOps(s)), do: (s, v) => { const x = foeOps(s).find(y => y.id == v); return `${x.name}: ${tokOn(x, 'exmj', 'Punishing against it')}`; } },
    { k: 'expt', n: 'Attack Pattern', tp: [1], if: s => !!opTpl(s, 'exle') && !!opTpl(s, 'exdo'), t: 'Two attack patterns of the Cyber-mastiff for the battle:', pick: () => [['gs', 'Aggressive + Swift'], ['gd', 'Aggressive + Defensive'], ['sd', 'Swift + Defensive']], do: (s, v) => ([...v].forEach(x => tokGive(opTpl(s, 'exdo'), 'exp' + x)), [...v].map(x => EXPA.find(y => y[0] === x)[1]).join(' and ')) },
    { k: 'exfi', n: 'First in the Field', op: ['exre'], tp: [1], t: 'If the Revelatum is wholly within your drop zone, it performs a free Reposition.', lab: 'Free Reposition', do: s => (posMove(opTpl(s, 'exre')), 'the Revelatum performs a free Reposition') },
  ],
  btns: [
    { k: 'exhd', n: 'Handler', op: ['exle'], per: 'act', if: a => ownAct(a) && !a.acts.length && !a.pair && (opTpl(a.s, 'exdo') || {}).st === 'R', lab: 'Handler: activate the Cyber-mastiff at the same time', do: a => (opsAsk(a.s, 'Handler'), '') },
    { k: 'exar', n: 'Castigator’s Arrest', foe: 1, tog: { on: a => a.exar, set: (a, o, s, v) => (a.exar = v ? 1 : 0) }, if: (a, o, s) => !a.int && a.cr === 1 && !!opTpl(s, 'exca'), lab: 'Within control range of the Castigator, as the only one: no Fall Back' },
    { k: 'exnq', n: 'Nuncio-aquila', foe: 1, tog: { on: a => a.exnq, set: (a, o, s, v) => (a.exnq = v ? 1 : 0) }, if: (a, o, s) => !!opTpl(s, 'expr'), lab: (a, o, s) => `Within 3" of the ${((g().exN || [])[s]) ? 'Nuncio-aquila marker' : 'Proctor-Exactant'}: Pick Up Marker and mission actions +1AP` },
    {
      k: 'exmn', n: 'Manacles', foe: 1,
      if: (a, o, s) => eqHas(s, 'Manacles') && a.cr === 1 && !a.exmn && !a.int && onceTP(s, 'exmn') !== g().tp,
      t: (a, o) => `If ${o.name} wants to Fall Back and is the only one within control range of one of your operatives:`,
      pick: () => [['2', '🎲 Roll 2D6', 'its Wounds stat is not higher'], ['1', '🎲 Roll 1D6', 'its Wounds stat is higher'], ['y', 'Real dice: 4+'], ['n', 'Real dice: no 4+']],
      do: (a, o, v, s) => {
        const R = /\d/.test(v) ? Array.from({ length: +v }, () => d6()) : [],
          ok = v === 'y' || R.some(r => r > 3);
        a.exmn = ok ? 1 : 2;
        if (ok) onceDo(s, 'exmn');
        return `${R.length ? R.join(', ') + ': ' : ''}${ok ? 'no Fall Back in this activation' : 'no effect'}`;
      },
    },
    { k: 'exin', n: 'Execution Order', foe: 1, per: 'act', if: (a, o, s) => ownAct(a) && !a.acts.length && hasTok(o, 'exeo') && alive(s).some(x => x.st === 'R' && inKz(x)), t: 'Which ready operative is activated first? It has to shoot or fight this enemy operative before any other, otherwise its activation is cancelled.', pick: (a, o, s) => opPick(ownOps(s).filter(x => x.st === 'R')), do: (a, o, v, s) => exInt(a, o, v, s) },
  ],
  hints: [
    { n: 'Close Quarters Vigilance', op: ['exvi'], if: a => a.cr === 1 && !didAct(a, 'chg'), t: 'it can shoot although an enemy operative is within its control range.' },
    { n: 'Attack Pattern', op: ['exdo'], if: (a, o) => EXPA.some(x => hasTok(o, 'exp' + x[0])), t: (a, o) => EXPA.filter(x => hasTok(o, 'exp' + x[0])).map(x => x[2]).join(', ') + '.' },
    { n: 'Execution Order', if: a => !!a.amb && !a.amb.ok, t: a => `it has to shoot or fight ${opAt(a.amb.s, a.amb.id).name} first. If that is not possible, end the activation: it does not count.` },
  ],
  hooks: {
    noApl: (a, o) => isTeamOp(o) && (o.tpl === 'exca' || (isEx(a.s) && eqHas(a.s, 'Reinforced Mirror-Visor'))),
    shtCr: (a, o) => o.tpl === 'exvi' && !didAct(a, 'chg'),
    injIgn: (s, o) => (o.tpl === 'exca' ? 'Engendered Focus' : ''),
    mvUp: (s, o) => (hasTok(o, 'exps') && o.tpl === 'exdo' ? 2 : 0),
    less: (a, o, k, c) => {
      if (a.exnq && !isEx(a.s) && MISO.test(k)) return [c + 1];
      return o.tpl === 'exma' && ownAct(a) && (MISK.test(k) || k === 'ua:exve') && !(misDone(a) || didAct(a, 'ua:exve')) ? [Math.max(0, c - 1)] : null;
    },
    cost: (a, k) => (k === 'exve' && ownAct(a) && !(misDone(a) || didAct(a, 'ua:exve')) ? [0] : null),
    actWhy: (a, o, k) => {
      if (k === 'fb' && !isEx(a.s) && a.exar) return 'Castigator’s Arrest';
      if (k === 'fb' && a.exmn === 1) return 'Manacles';
      if (k === 'fb' && lstOn('exap', o) && a.cr !== 0) return 'Apprehended by the Cyber-mastiff';
      if (o.tpl === 'exdo' && !/^(chg|dash|fb|fgt|guard|rep|pick|place|ua:exap|door)$/.test(k)) return 'Beast: it cannot perform this action';
      return '';
    },
    start: (a, o) => {
      if (o.tpl === 'exma' && !a.ca && !a.int && g().lst && g().lst[a.s]) delete g().lst[a.s].exve;
    },
    only: a => (a && a.int && /^(Exact Punishment)$/.test(a.int.n) && a.int.foe) || null,
    fired: (a, d, t) => {
      if (!a) return;
      const s = d.ds,
        o = opAt(s, d.dop);
      if (s < 2 && isEx(s) && s !== a.s && o && !o.inc && o.w && isTeamOp(o) && !a.int && S.cfg.p[s].ploys.some(x => x.n === 'Exact Punishment' && !spent(s, x) && (freeP(s, x) || g().cp[s] >= +x.c)))
{
        g().exP = { op: o.id, foe: [a.s, a.id] };
        abPend('ploy', s, 'Exact Punishment', `${opAt(a.s, a.id).name} has attacked ${o.name}. Is it within 6"?`, {});
      }
      if (a.exM) {
        a.exM = 0;
        if (foeOps(isEx(0) ? 0 : 1).length) opsAsk(isEx(0) ? 0 : 1, 'Marked for Justice');
      }
    },
    ploy: (s, n, back, a, o) => {
      if (!isEx(s)) return;
      if (n === 'Execution Order' && back) foeOps(s).forEach(x => tokGive(x, 'exeo', 0));
      if (n === 'Exact Punishment' && !back && g().exP) {
        const p = g().exP,
          x = opAt(s, p.op);
        if (x && !x.inc) tmFree(s, x, n, { foe: p.foe });
      }
    },
    inc: (s, o) => {
      if (hasTok(o, 'exmj')) {
        tokGive(o, 'exmj', 0);
        const t = [0, 1].find(x => x !== s && isEx(x)),
          a = g().act;
        if (t != null) a && a.atk ? (a.exM = 1) : opsAsk(t, 'Marked for Justice');
      }
      if (hasTok(o, 'exeo')) tokGive(o, 'exeo', 0);
      if (o.tpl === 'expr' && g().exN) g().exN[s] = 0;
    },
  },
});
/* ================= CODE ================= */
/* G.exN[s] = 1: the Nuncio-aquila marker is in the killzone;   a.exnq = the enemy is near it, a.exar = Castigator's Arrest, a.exmn = Manacles 1 held, 2 not;   a.exM = a new mark is selected after the attack */
const isEx = s => isT(s, 'exaction-squad') && !gbNpo(s);
/* Execution Order: the activation of the enemy operative waits */
function exInt(a, o, v, s) {
  tokGive(o, 'exeo', 0);
  const x = opAt(s, v);
  ambAct(s, x, 'Execution Order');
  return `${x.name} is activated first`;
}

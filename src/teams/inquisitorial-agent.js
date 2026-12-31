/* teams/inquisitorial-agent: Inquisitorial Agents: datacards, ploys, equipment; requisitioned operatives of other kill teams, Quarry, Absolute Authority, Inquisitorial Tomes, Scry, Chasten */
/* groups of requisitioned operatives: [name, keys of the operatives, how many, rules that come with them although they are not tied to an operative, tokens, markers, questions, text] */
const IQRQ = {
  dk: ['Death Korps', ['dkbr', 'dkco', 'dkgf', 'dkgg', 'dkgm', 'dkgp', 'dkmd', 'dksa', 'dksn', 'dktr', 'dkve', 'dkvo', 'dkze'], 6, [], ['spot'], ['dkmine'], [], '6 operatives of Death Korps: each one once, any number of Troopers, no more than three Gunners and Snipers together. No Watchmaster, no Spotter, no Guardsman Orders.', 'death-korps'],
  ex: ['Exaction Squad', ['exca', 'exch', 'exgu', 'exle', 'exma', 'exmk', 'exre', 'exdo', 'exsu', 'exvi', 'exvo'], 5, ['Repress', 'Apprehend', 'Veriscant', 'Spot', 'Attack Pattern', 'Castigator’s Arrest'], ['exap', 'exve', 'exsp'], [], ['R-VR Command', 'Handler'], '5 operatives of the Exaction Squad: each one once, one Gunner, up to two Subductors, any number of Vigilants. No Proctor-Exactant. Ruthless Efficiency and Repress apply to them.', 'exaction-squad'],
  nb: ['Imperial Navy Breachers', ['nbar', 'nbax', 'nbca', 'nben', 'nbgh', 'nbgr', 'nbha', 'nbsu', 'nbvj', 'nbgu'], 5, ['Void Armour', 'Spot', 'Breachwall'], ['nbsp'], ['nbb1', 'nbb2', 'nbb3', 'nbws'], ['Interference Pulse'], '5 selections of the Imperial Navy Breachers: each one once, one Gunner, any number of Armsmen. C.A.T. Unit (only with a Surveyor) and Gheistskull (only with a Void-Jammer) count as half a selection each. No Sergeant. Void Armour applies to them.', 'imperial-navy-breacher'],
  kr: ['Kasrkin', ['krmd', 'krde', 'krgu', 'krre', 'krsh', 'krtr', 'krvo'], 5, ['Auspex Scan'], ['krau', 'krsm', 'krst'], ['krmm'], [], '5 operatives of the Kasrkin: each one once, any number of Troopers, no more than two Gunners and Sharpshooters together. No Sergeant, no Skill at Arms, no Rapid Fire.', 'kasrkin'],
  ss: ['Sisters of Silence', ['iqsp', 'iqsi', 'iqsw'], 5, [], [], [], [], '5 Sisters of Silence, any mix of Prosecutors, Vigilators and Witchseekers.'],
  ts: ['Tempestus Scions', ['iqsg', 'iqsm', 'iqst', 'iqsv'], 5, [], [], [], [], '5 Tempestus Scions: each one once, up to two different Gunners, any number of Troopers.'],
};
const IQNO = ['Second in Command', 'Relay Orders', 'Veteran Guardsman', 'Reconnoitre Killzone'];
/* what the lists of those kill teams say about these operatives; Void Armour only for them */
const iqFrom = T => Object.values(IQRQ).filter(r => r[8]).flatMap(r => (T[r[8]] || []).filter(e => !e.ploy && !e.eq && !e.fp && ((e.op && e.op.some(k => r[1].includes(k))) || r[3].includes(e.n) || r[4].concat(r[5]).includes(e.k))).map(e => (e.n === 'Void Armour' && !e.op ? Object.assign({}, e, { if: c => !!c.o && r[1].includes(c.o.tpl) && e.if(c) }) : e)));
const iqOps = Object.entries(IQRQ).filter(([, r]) => r[8]).flatMap(([q, r]) => r[1].map(k => TD[r[8]].ops.find(o => o.k === k)).map(o => Object.assign({}, o, { req: q, ab: (o.ab || []).filter(x => !IQNO.includes(x[0])) }, o.k === 'exsu' && { multi: 2 }, o.k === 'exgu' && { slots: 1 }, o.k === 'nbgu' && { slots: 1 })));
const iqNull = ['Psychic Null', 'PSYCHIC ranged weapons inflict no damage on it, and PSYCHIC actions cannot affect it. An operative within 6" of it cannot use PSYCHIC ranged weapons, actions or additional rules, and its PSYCHIC melee weapons have no weapon rules and Dmg stats of no more than 3/4.'];
addTeam('inquisitorial-agent', {
  ctl: [
    { n: 'Icon Bearer', op: ['iqmy'], me: 1 },
    { n: 'Machine', op: ['iqts'], me: -1 },
    { n: 'Irrefutable Report', op: ['iqas'], win: 1 },
  ],
  brief: 1,
  data: {
    arch: ['Infiltration', 'Recon', 'Security', 'Seek & Destroy'],
    about: 'Specialists of an Inquisitor, half of them often requisitioned from other Imperial kill teams. They hunt a quarry and stop the ploys of the opponent.',
    size: 12,
    sizeF: i => ((S.cfg.p[i].roster.find(r => /^dk/.test(r.tpl)) || iqReq(i) === 'dk') ? 13 : 12),
    show: (o, i) => !o.req || o.req === iqReq(i),
    half: ['nbca', 'nbgh'],
    halfT: 'C.A.T. Unit and Gheistskull count as half a selection each',
    sel: '1 Interrogator, 1 Tome-Skull and 5 agents, each one once. Then 5 more agents (up to two Gun Servitors with different weapons), or requisitioned operatives of one group: 5, of the Death Korps 6. No more than one weapon with Piercing 2 and three with Piercing in total.',
    legal: (R, own, i) => iqLegal(R, own, i),
    ops: [
      {
        k: 'iqin', n: 'Interrogator Agent', apl: 2, mv: 6, sv: 5, w: 8, base: 25, lead: 1, must: 1, grpA: 1, grpG: 'Interrogator or Tome-Skull', wp: [['Extended stock relic autopistol', 'R', 4, 3, 2, 4, 'Range 12", Lethal 5+'], ['Fists', 'M', 3, 4, 2, 3, '']],
        ab: [
          ['Inquisitorial Tomes', 'STRATEGIC GAMBIT. This operative has one of the two rules Denunciation and Sanctification, your Tome-Skull has the other one.'],
          ['Denunciation', 'Your weapons have +1 Atk against enemy operatives within 2" of the operative with this rule.'],
          ['Sanctification', 'Weapons of enemy operatives have 1 less Atk (never below 2) against your operatives within 2" of the operative with this rule.'],
        ],
      },
      {
        k: 'iqts', n: 'Tome-Skull', apl: 2, mv: 6, sv: 5, w: 5, base: 25, must: 1, solo: 1, noKill: 1, grpA: 1, grpG: 'Interrogator or Tome-Skull', wp: [],
        ab: [
          ['Consecrated Tome', 'It can have one of the rules of the Inquisitorial Tomes, also when the Interrogator is no longer in play.'],
          ['Machine', 'It can only perform Charge, Dash, Fall Back and Reposition, and it cannot retaliate or assist. For control of a marker its APL stat counts as 1 lower. With a Conceal order and in cover it is never a valid target, except within 2".'],
          ['Expendable', 'It is ignored for the Kill Op of your opponent, and for victory conditions and VP about operatives that escape, survive or are incapacitated.'],
          ['Group Activation', 'The Interrogator is activated right after it, before your opponent, and the other way round.'],
        ],
      },
      {
        k: 'iqas', n: 'Autosavant Agent', apl: 2, mv: 6, sv: 4, w: 7, base: 25, solo: 1, wp: [['Mechanical appendages', 'M', 3, 5, 1, 2, '']],
        ab: [
          ['Scrivener', 'When your opponent uses a ploy again that it has used before in this battle (not Command Re-roll), you gain 1CP, no more than 2CP per Turning Point.'],
          ['Irrefutable Report', 'It always controls an objective marker or one of your mission markers that it contests, before all other rules.'],
          ['Lightly Armed', 'It cannot use weapons that are not on its datacard, or perform unique actions.'],
        ],
      },
      {
        k: 'iqdw', n: 'Death World Veteran Agent', apl: 2, mv: 6, sv: 5, w: 7, base: 25, wp: [['Autopistol', 'R', 4, 4, 2, 3, 'Range 8"'], ['Knife', 'M', 1, 2, 5, 7, 'Lethal 5+'], ['Polearm', 'M', 4, 3, 4, 5, '']],
        ab: [
          ['Hunter', 'It can perform Charge with a Conceal order.'],
          ['Weathered', 'Once per Turning Point, when it fights or retaliates, it can ignore the damage of one normal success.'],
        ],
      },
      {
        k: 'iqen', n: 'Enlightener Agent', apl: 2, mv: 6, sv: 5, w: 7, base: 25, wp: [['Autopistol', 'R', 4, 4, 2, 3, 'Range 8"'], ['Paired blades', 'M', 4, 3, 3, 5, 'Balanced, Rending']],
        ab: [
          ['No Escape', 'When an enemy operative within its control range wants to Fall Back you can roll a D6: −1 if that operative has a higher Wounds stat than this one, +1 if it is wounded. On a 4+ it cannot, and the AP are lost.'],
          ['Extract Information', 'You gain 1CP when an enemy operative is incapacitated within its control range.'],
        ],
      },
      {
        k: 'iqhe', n: 'Hexorcist Agent', apl: 2, mv: 6, sv: 5, w: 7, base: 25, wp: [['Shotgun', 'R', 4, 3, 3, 3, 'Range 6"'], ['Fists', 'M', 3, 4, 2, 3, '']],
        ab: [
          ['Hexorcise', 'Your opponent cannot re-roll attack or defence dice for enemy operatives visible to and within 6" of it.'],
          ['Chasten (1AP)', 'Select an enemy operative that is a valid target for it within 6", and one rule or unique action of that datacard (no weapon rule). That operative does not have it until the end of its next activation. Not within enemy control range.'],
        ],
      },
      {
        k: 'iqmy', n: 'Mystic Agent', apl: 2, mv: 6, sv: 5, w: 7, base: 25, wp: [['Autopistol', 'R', 4, 2, 2, 3, 'Range 8", Seek'], ['Fists', 'M', 3, 5, 2, 3, '']],
        ab: [
          ['Icon Bearer', 'For control of a marker its APL stat counts as 1 higher.'],
          ['Lightly Armed', 'It cannot use weapons that are not on its datacard.'],
          ['Scry (1AP)', 'PSYCHIC. One of your operatives within 6" of it has Guidance or Protection until the next activation of the Mystic. Not within enemy control range.'],
          ['Guidance', 'When it shoots, fights or retaliates, one fail counts as a normal success, or one normal success as a critical one.'],
          ['Protection', 'When it is shot at, one failed save counts as a normal success, or one normal save as a critical one.'],
        ],
      },
      {
        k: 'iqpe', n: 'Penal Legionnaire Agent', apl: 2, mv: 6, sv: 5, w: 7, base: 25, wp: [['Hand flamer', 'R', 4, 2, 3, 3, 'Range 6", Saturate, Torrent 1"'], ['Chainsword', 'M', 4, 4, 4, 5, '']],
        ab: [
          ['Chem-mask', 'You can ignore changes to its APL stat, and changes to its stats from being injured. Shock and Stun of enemy weapons do not affect it.'],
          ['Cruel', 'Its weapons have Relentless against a wounded enemy operative.'],
        ],
      },
      {
        k: 'iqpi', n: 'Pistolier Agent', apl: 2, mv: 6, sv: 5, w: 7, base: 25, wp: [['Scoped plasma pistol (standard)', 'R', 4, 3, 3, 5, 'Range 12", Piercing 1'], ['Scoped plasma pistol (supercharge)', 'R', 4, 3, 4, 5, 'Range 12", Hot, Lethal 5+, Piercing 1'], ['Suppressed autopistol', 'R', 4, 3, 2, 3, 'Range 8", Silent'], ['Fists', 'M', 3, 4, 2, 3, '']],
        ab: [
          ['Pistolier', 'You can ignore changes to the Hit stat of its ranged weapons.'],
          ['Pistol Barrage (1AP)', 'Two free Shoot actions, one with the scoped plasma pistol and one with the suppressed autopistol. Not with a Conceal order, and not in the same activation as another Shoot action.'],
        ],
      },
      {
        k: 'iqqk', n: 'Questkeeper Agent', apl: 2, mv: 6, sv: 5, w: 7, base: 25, wp: [['Autopistol', 'R', 4, 4, 2, 3, 'Range 8"'], ['Eviscerator', 'M', 4, 4, 5, 6, 'Brutal']],
        ab: [
          ['Irrepressible Purpose', 'When it is incapacitated in a fight, it strikes with one of its unresolved successes before it is removed.'],
          ['Zealot', 'When an attack dice inflicts 3 or more damage on it, roll a D6: on a 5+ the damage is 1 lower.'],
        ],
      },
      {
        k: 'iqgs', n: 'Requisitioned Gun Servitor', apl: 1, mv: 5, sv: 4, w: 11, base: 32, multi: 2, lo: [[['Heavy bolter', 'Multi-melta', 'Plasma cannon']]], loMax: ['Heavy bolter', 'Multi-melta', 'Plasma cannon'].map(n => [[n], 1, `only one Gun Servitor with the ${n.toLowerCase()}`]), wp: [['Heavy bolter (focused)', 'R', 5, 4, 4, 5, 'Heavy (Dash only), Piercing Crits 1'], ['Heavy bolter (sweeping)', 'R', 4, 4, 4, 5, 'Heavy (Dash only), Piercing Crits 1, Torrent 1"'], ['Multi-melta', 'R', 4, 4, 6, 3, 'Devastating 4, Heavy (Dash only), Piercing 2'], ['Plasma cannon (standard)', 'R', 4, 4, 4, 6, 'Blast 2", Heavy (Dash only), Piercing 1'], ['Plasma cannon (supercharge)', 'R', 4, 4, 5, 6, 'Blast 2", Heavy (Dash only), Hot, Lethal 5+, Piercing 1'], ['Servo claw', 'M', 3, 4, 4, 5, '']],
        ab: [['Lobotomised', 'It has +1 APL for its activation if it is visible to and within 3" of another of your operatives (not a Gun Servitor), or the other way round.']],
      },
      ...iqOps,
      { k: 'iqsp', n: 'Sister of Silence Prosecutor', apl: 2, mv: 6, sv: 3, w: 8, base: 32, multi: 1, req: 'ss', wp: [['Boltgun', 'R', 4, 3, 3, 4, ''], ['Gun butt', 'M', 4, 4, 2, 3, '']], ab: [iqNull] },
      { k: 'iqsi', n: 'Sister of Silence Vigilator', apl: 2, mv: 6, sv: 3, w: 8, base: 32, multi: 1, req: 'ss', wp: [['Executioner greatblade', 'M', 4, 3, 4, 6, 'Lethal 5+']], ab: [iqNull] },
      { k: 'iqsw', n: 'Sister of Silence Witchseeker', apl: 2, mv: 6, sv: 3, w: 8, base: 32, multi: 1, req: 'ss', wp: [['Flamer', 'R', 4, 2, 3, 3, 'Range 8", Saturate, Torrent 2"'], ['Gun butt', 'M', 4, 4, 2, 3, '']], ab: [iqNull] },
      { k: 'iqsg', n: 'Tempestus Scion Gunner', apl: 2, mv: 6, sv: 4, w: 8, base: 25, req: 'ts', slots: 2, lo: [[['Flamer', 'Grenade launcher', 'Hot-shot volley gun', 'Meltagun', 'Plasma gun']]], loMax: ['Flamer', 'Grenade launcher', 'Hot-shot volley gun', 'Meltagun', 'Plasma gun'].map(n => [[n], 1, `only one Gunner with the ${n.toLowerCase()}`]), wp: [['Flamer', 'R', 4, 2, 3, 3, 'Range 8", Saturate, Torrent 2"'], ['Grenade launcher (frag)', 'R', 4, 3, 2, 4, 'Blast 2"'], ['Grenade launcher (krak)', 'R', 4, 3, 4, 5, 'Piercing 1'], ['Hot-shot volley gun (focused)', 'R', 5, 3, 3, 4, 'Piercing Crits 1'], ['Hot-shot volley gun (sweeping)', 'R', 4, 3, 3, 4, 'Piercing Crits 1, Torrent 1"'], ['Meltagun', 'R', 4, 3, 6, 3, 'Range 6", Devastating 4, Piercing 2'], ['Plasma gun (standard)', 'R', 4, 3, 4, 6, 'Piercing 1'], ['Plasma gun (supercharge)', 'R', 4, 3, 5, 6, 'Hot, Lethal 5+, Piercing 1'], ['Gun butt', 'M', 3, 4, 2, 3, '']] },
      {
        k: 'iqsm', n: 'Tempestus Scion Medic', apl: 2, mv: 6, sv: 4, w: 8, base: 25, req: 'ts', wp: [['Hot-shot lasgun', 'R', 4, 3, 3, 4, ''], ['Gun butt', 'M', 3, 4, 2, 3, '']],
        ab: [
          ['Medic!', 'Once per Turning Point, when another of your operatives visible to and within 3" of it would be incapacitated and neither of them is within enemy control range: it stays in play with 1 wound and performs a free Dash into the control range of the Medic. Both have −1 APL until the end of their next activation; if it was the active operative, its activation ends. Not if the Medic is a target of that attack, too.'],
          ['Medikit (1AP)', 'One of your operatives within its control range regains up to 2D3 lost wounds, but not one that was saved by Medic! in this Turning Point. Not within enemy control range.'],
        ],
      },
      { k: 'iqst', n: 'Tempestus Scion Trooper', apl: 2, mv: 6, sv: 4, w: 8, base: 25, multi: 1, req: 'ts', wp: [['Hot-shot lasgun', 'R', 4, 3, 3, 4, ''], ['Gun butt', 'M', 3, 4, 2, 3, '']], ab: [['Adaptive Equipment', 'Once per Turning Point one of your Troopers can perform the Smoke Grenade action, and one the Stun Grenade action. This does not count for the limits of the equipment.']] },
      { k: 'iqsv', n: 'Tempestus Scion Vox-Operator', apl: 2, mv: 6, sv: 4, w: 8, base: 25, req: 'ts', wp: [['Hot-shot lasgun', 'R', 4, 3, 3, 4, ''], ['Gun butt', 'M', 3, 4, 2, 3, '']], ab: [['Signal (1AP)', 'SUPPORT. One other of your operatives has +1 APL until the end of its next activation. It can perform this action twice in one activation. Not within enemy control range.']] },
    ],
    fac: [
      ['Inquisitorial Requisition', 'Instead of the second five agents you can take operatives of one other group. They count as Inquisitorial Agents, so the rules of this kill team apply to them. They do not bring ploys, equipment or faction rules of their old kill team, except for the ones named for their group.'],
      ...Object.values(IQRQ).map(r => ['Requisition: ' + r[0], r[7]]),
      ['Ruthless Efficiency', 'Only requisitioned operatives of the Exaction Squad: when they shoot (not with frag or krak grenades), your other operatives within the control range of an enemy do not prevent it from being selected as the target.'],
      ['Void Armour', 'Only requisitioned Imperial Navy Breachers: when they are shot at with Blast or Torrent you can re-roll one defence dice.'],
    ],
    ploys: [
      ['Denounce', 'S', 'Select an enemy operative and roll a D3. In this Firefight phase it cannot be activated or perform actions until that many other enemy operatives have been activated, or it is the last one. It costs 1CP more for each earlier use in this battle.'],
      ['Intense Scrutiny', 'S', 'Enemy operatives within 4" of an operative of yours are not in cover from it when you select a valid target (normally 2"). They keep their cover save unless it is within 2".'],
      ['Quarry', 'S', 'Select an enemy operative: weapons of your operatives have Ceaseless against it until the end of the Turning Point. When it is incapacitated you can select a new one.'],
      ['Irrefutable Jurisdiction', 'S', 'When an operative of yours within 3" of an objective marker is shot at, you can re-roll one defence dice, or all with the same result if it contests that marker.'],
      ['Absolute Authority', 'F', 'That ploy is not used and its CP are refunded. It cannot be used again in this Turning Point. You can stop each ploy only once per battle. Against a Strategy Ploy it costs 1CP more.', 'When your opponent uses a ploy that costs CP (not Command Re-roll). The app asks you then.'],
      ['Relentless in Pursuit', 'F', 'It performs a free Reposition that ends within 2" of that enemy operative, or a free Charge that ends within control range of it.', 'After a move of an enemy operative that was within 2" of a ready operative of yours.'],
      ["The Emperor's Will", 'F', 'Until the end of its activation you can ignore any changes to its stats and to those of its weapons.', 'When one of your operatives is activated.'],
      ['Intimidating Presence', 'F', 'The action costs 1 more AP. If your opponent cannot or does not want to pay it, the action is not performed.', 'When an enemy operative visible to and within 3" of one of your operatives (6" of the Mystic) performs Pick Up Marker or a mission action.'],
    ],
    eq: [
      ['Inquisitorial Rosette', 'Once per battle, when one of your operatives is activated and you have used Quarry in this Turning Point, you can select a new quarry.'],
      ['Combat Daggers', 'Your operatives have a combat dagger (3 Atk, 4+, 3/4). Sisters of Silence have +1 Atk with it.'],
      ['Armoured Bodysuits', 'When an operative of yours with a Save stat of 5+ is shot at (not the Tome-Skull), one result of 4 counts as a normal save.'],
      ['Servo-skull', 'Once per battle one of your operatives can perform a mission action for 1 less AP.'],
    ],
    xw: { 'f:Combat Daggers': ['Combat dagger', 'M', 3, 4, 3, 4, '', {}] },
  },
  tokens: [
    { k: 'iqqu', n: 'Quarry', t: 'Weapons of the Inquisitorial Agents have Ceaseless against it until the end of the Turning Point.', sym: 'aim', col: '#ff7d72', on: 'foe', tp: 1, bad: 1, c: 'S' },
    { k: 'iqde', n: 'Denunciation', t: 'Enemy operatives within 2" of it: your weapons have +1 Atk against them.', sym: 'De', col: '#ff9a4d', on: 'own', op: ['iqin', 'iqts'], c: 'A' },
    { k: 'iqsa', n: 'Sanctification', t: 'Your operatives within 2" of it: weapons of the enemy have 1 less Atk against them.', sym: 'Sa', col: '#ffd34d', on: 'own', op: ['iqin', 'iqts'], c: 'A' },
    { k: 'iqgu', n: 'Guidance', t: 'One fail counts as a normal success, or one normal success as a critical one.', sym: 'eye', col: '#c79bff', on: 'own', c: 'A', get: (s, o) => (lstE(s, 'iqgu') === o.id ? 1 : 0) },
    { k: 'iqpr', n: 'Protection', t: 'One failed save counts as a normal success, or one normal save as a critical one.', sym: 'shield', col: '#c79bff', on: 'own', c: 'A', get: (s, o) => (lstE(s, 'iqpr') === o.id ? 1 : 0) },
    { k: 'iqch', n: 'Chasten', t: 'It does not have the selected rule until the end of its next activation.', sym: 'cross', col: '#8fd0ff', on: 'foe', bad: 1, c: 'A', get: (s, o) => (o.chas ? 1 : 0) },
    { k: 'iqwe', n: 'Weathered', t: 'Used in this Turning Point.', sym: 'shield', col: '#ffb36b', on: 'own', op: ['iqdw'], used: 1, tp: 1, c: 'A', ab: 1 },
    { k: 'iqro', n: 'Inquisitorial Rosette', t: 'Used, not again in this battle.', sym: 'Ro', col: '#ffd34d', on: 'own', used: 1, c: 'E', get: (s, o) => (onceTP(s, 'iqro') ? teamTok(s, o) : 0) },
    { k: 'iqss', n: 'Servo-skull', t: 'Used, not again in this battle.', sym: 'skull', col: '#c9d6e0', on: 'own', used: 1, c: 'E', get: (s, o) => (onceTP(s, 'iqss') ? teamTok(s, o) : 0) },
    { k: 'iqsk', n: 'Smoke Grenade', t: 'Adaptive Equipment: used in this Turning Point.', sym: 'SM', col: '#b9c3cf', on: 'own', used: 1, c: 'A', get: (s, o) => eaTok(s, o, 'iqst', 'smoke') },
    { k: 'iqsu', n: 'Stun Grenade', t: 'Adaptive Equipment: used in this Turning Point.', sym: 'ST', col: '#ffe27a', on: 'own', used: 1, c: 'A', get: (s, o) => eaTok(s, o, 'iqst', 'stun') },
    { k: 'medic', n: 'Medic!', t: 'Not again before the next Turning Point.', sym: 'cross', col: '#ff7d72', on: 'own', op: ['iqsm', 'dkmd', 'exch', 'krmd'], used: 1, tp: 1, c: 'A', ab: 1 },
    ...iqFrom(TOKT).filter(D => D.k !== 'medic' && D.k !== 'relay'),
  ],
  markers: iqFrom(TMKT),
  MOM: {
    'Absolute Authority': { at: 'after' },
    'Relentless in Pursuit': { at: 'foe', if: a => (a.acts && ['rep', 'dash', 'fb', 'chg'].includes((a.acts[a.acts.length - 1] || [])[0]) ? '' : 'Right after a move of an enemy operative') },
    "The Emperor's Will": { at: 'start', keep: 1, if: a => (a.ca || a.int ? NOCA : '') },
    'Intimidating Presence': { at: 'foe', keep: 1 },
  },
  UACT: { iqhe: [['iqch', 'Chasten']], iqmy: [['iqsc', 'Scry']], iqpi: [['iqpb', 'Pistol Barrage']], iqsm: [['mdk', 'Medikit']], iqsv: [['iqsn', 'Signal']] },
  UAX: {
    iqch: { to: a => foeOps(a.s, a.ctrl).filter(x => !x.chas), do: (a, o, x) => (opsAsk(a.s, 'Chasten', { cur: x.id }), x.name) },
    iqsc: { to: a => ownOps(a.s), do: (a, o, x) => (opsAsk(a.s, 'Scry', { cur: x.id }), x.name) },
    iqpb: barrage('iqpi', 'plasma', 'suppressed', 'scoped plasma pistol and suppressed autopistol').ua,
    iqsn: commsUa(2, null, 'Signal'),
  },
  MEDK: { iqsm: { w: 1 } },
  LASTACT: { 'Relentless in Pursuit': { team: 'inquisitorial-agent', ploy: 1, live: 1, only: ['rep', 'chg'], no: [], t: () => 'one free Reposition that ends within 2" of that enemy operative, or a free Charge that ends within control range of it.' } },
  OPSQ: Object.assign(
    {
      Denounce: { t: 'Which enemy operative cannot be activated until D3 others have been?', who: 'foe', max: 1, opts: () => [['r', '🎲 Roll a D3'], ['1', 'Real dice: 1'], ['2', 'Real dice: 2'], ['3', 'Real dice: 3']], do: (s, o, p, v) => scrSet(o, v === 'r' ? d3() : +v, 'Denounce') },
      Quarry: { t: 'Which enemy operative is your quarry until the end of the Turning Point?', who: 'foe', max: 1, do: (s, o) => tokOn(o, 'iqqu', 'your quarry, Ceaseless against it') },
      'Relentless in Pursuit': { t: 'Which ready operative? The enemy operative was within 2" of it.', max: 1, if: (s, o) => o.st === 'R', do: (s, o) => (tmFree(s, o, 'Relentless in Pursuit', {}), 'free Reposition or Charge') },
      Chasten: { t: 'Which rule does it lose until the end of its next activation?', who: 'foe', max: 1, opts: (s, o) => iqRules(o).map(n => [n, n]), do: (s, o, p, v) => ((o.chas = v), `loses ${v}`) },
      Scry: {
        t: 'Which effect?',
        max: 1,
        opts: () => [['iqgu', 'Guidance'], ['iqpr', 'Protection']],
        do: (s, o, p, v) => {
          const a = g().act;
          if (g().lst && g().lst[s]) ['iqgu', 'iqpr'].forEach(k => delete g().lst[s][k]);
          lstCast(a, actOp(), v, o, '');
          return v === 'iqgu' ? 'Guidance' : 'Protection';
        },
      },
    },
    ...Object.values(IQRQ).filter(r => r[8]).flatMap(r => r[6].map(k => ({ [k]: OPSQ[r[8]][k] }))),
  ),
  FREEFX: { 'Inquisitorial Tomes': { 'Denunciation: +1 Atk': [['s', 'a', { atk: 1 }], ['f', 'ad', { atk: 1 }]], 'Sanctification: enemy −1 Atk': [['s', 'd', { fatk: -1 }], ['f', 'ad', { fatk: -1 }]] } },
  rules: [
    { n: 'Quarry', m: 's', r: 'a', if: c => hasTok(c.x, 'iqqu'), fx: { wr: { cea: 1 } } },
    { n: 'Quarry', m: 'f', r: 'ad', if: c => hasTok(c.x, 'iqqu'), fx: { wr: { cea: 1 } } },
    { n: 'Irrefutable Jurisdiction', key: 'iqij', m: 's', r: 'd', ploy: 1, vars: [['a', 'within 3" of an objective marker: re-roll one dice', { rr: ['iqij', 'one'] }], ['b', 'it contests that marker: re-roll all dice of one result', { rr: ['iqij', 'val'] }]] },
    { n: "The Emperor's Will", m: 'sf', r: 'a', if: c => fpOn(c.a, "The Emperor's Will"), fx: { nohit: 1, nostat: 1 } },
    { n: 'Combat Daggers', m: 'f', r: 'ad', op: ['iqsp', 'iqsi', 'iqsw'], wp: '^combat dagger', fx: { atk: 1 } },
    { n: 'Armoured Bodysuits', m: 's', r: 'd', eq: 1, if: c => !!c.o && c.o.tpl !== 'iqts' && foeSv(c.s, c.o) === 5, fx: { n3: 4 } },
    { n: 'Denunciation', key: 'iqde', m: 's', r: 'a', if: c => !!iqTome(c.s, 'iqde'), ask: c => `the enemy operative is within 2" of ${iqTome(c.s, 'iqde').name}`, fx: { atk: 1 } },
    { n: 'Denunciation', key: 'iqde', m: 'f', r: 'ad', if: c => !!iqTome(c.s, 'iqde'), ask: c => (hasTok(c.o, 'iqde') ? '' : `the enemy operative is within 2" of ${iqTome(c.s, 'iqde').name}`), fx: { atk: 1 } },
    { n: 'Sanctification', key: 'iqsa', m: 's', r: 'd', if: c => !!iqTome(c.s, 'iqsa'), ask: iqSan, fx: c => ({ fatk: +c.xw.atk > 2 ? -1 : 0 }) },
    { n: 'Sanctification', key: 'iqsa', m: 'f', r: 'ad', if: c => !!iqTome(c.s, 'iqsa'), ask: iqSan, fx: c => ({ fatk: +c.xw.atk > 2 ? -1 : 0 }) },
    { n: 'Hexorcise', m: 'sf', r: 'ad', if: c => !!opTpl(c.s, 'iqhe'), self: ['iqhe'], ask: 'the enemy operative is visible to and within 6" of the Hexorcist', fx: { norrd: 1 } },
    { n: 'Guidance', key: 'iqgu', m: 's', r: 'a', if: c => lstE(c.s, 'iqgu') === (c.o || {}).id, vars: [['f', 'one fail → normal success', { f2s: 1 }], ['c', 'one normal success → critical', { n2c: 1 }]] },
    { n: 'Guidance', key: 'iqgu', m: 'f', r: 'ad', if: c => lstE(c.s, 'iqgu') === (c.o || {}).id, vars: [['f', 'one fail → normal success', { f2s: 1 }], ['c', 'one normal success → critical', { n2c: 1 }]] },
    { n: 'Protection', key: 'iqpr', m: 's', r: 'd', if: c => lstE(c.s, 'iqpr') === (c.o || {}).id, vars: [['f', 'one failed save → normal save', { n3: 'any' }], ['c', 'one normal save → critical', { d2c: 1 }]] },
    { n: 'Chem-mask', m: 'f', r: 'ad', op: ['iqpe'], if: c => xHas(c, 'sho'), fx: { nosho: 1 } },
    { n: 'Cruel', m: 's', r: 'a', op: ['iqpe'], if: c => !!c.x && c.x.w < c.x.mw, fx: { wr: { rel: 1 } } },
    { n: 'Cruel', m: 'f', r: 'ad', op: ['iqpe'], if: c => !!c.x && c.x.w < c.x.mw, fx: { wr: { rel: 1 } } },
    { n: 'Pistolier', m: 's', r: 'a', op: ['iqpi'], fx: { nohit: 1 } },
    { n: 'Irrepressible Purpose', m: 'f', r: 'ad', op: ['iqqk'], fx: { fan: 1 } },
    { n: 'Zealot', m: 's', r: 'd', op: ['iqqk'], fx: { drn: ['Zealot', 3, 5] } },
    { n: 'Zealot', m: 'f', r: 'ad', op: ['iqqk'], fx: { drn: ['Zealot', 3, 5] } },
    { n: 'Psychic Null', m: 's', r: 'd', op: ['iqsp', 'iqsi', 'iqsw'], if: c => isPsyW(c.xw), fx: { less: [1, 99, 99] } },
    { n: 'Psychic Null', m: 'f', r: 'ad', op: ['iqsp', 'iqsi', 'iqsw'], if: c => isPsyW(c.xw), t: 'The PSYCHIC weapon of the enemy has no weapon rules and Dmg of no more than 3/4.', fx: c => ({ norul: 1, less: [4, Math.max(0, c.xw.nd - 3), Math.max(0, c.xw.cd - 4)] }) },
    ...iqFrom(RULES),
  ],
  gambits: [
    {
      k: 'iqto', n: 'Inquisitorial Tomes', op: ['iqin'],
      t: 'Denunciation: +1 Atk against enemy operatives within 2". Sanctification: your operatives within 2" are attacked with 1 less Atk.',
      did: s => ownOps(s).filter(o => hasTok(o, 'iqde') || hasTok(o, 'iqsa')).map(o => `${o.name}: ${hasTok(o, 'iqde') ? 'Denunciation' : 'Sanctification'}`).join(', '),
      pick: s => [['d', 'Interrogator: Denunciation', opTpl(s, 'iqts') ? 'Tome-Skull: Sanctification' : ''], ['s', 'Interrogator: Sanctification', opTpl(s, 'iqts') ? 'Tome-Skull: Denunciation' : '']],
      do: (s, v) => {
        [opTpl(s, 'iqin'), opTpl(s, 'iqts')].forEach((o, i) => {
          if (!o) return;
          const d = (v === 'd') === !i;
          tokGive(o, 'iqde', d ? 1 : 0);
          tokGive(o, 'iqsa', d ? 0 : 1);
        });
        return `the Interrogator has ${v === 'd' ? 'Denunciation' : 'Sanctification'}`;
      },
    },
    ...iqFrom(GAMB),
  ],
  btns: [
    { k: 'iqro', n: 'Inquisitorial Rosette', per: 'battle', if: (a, o, s) => ownAct(a) && !a.acts.length && eqHas(s, 'Inquisitorial Rosette') && ployOn(s, 'Quarry') && foeOps(s).length > 1, lab: 'Select a new quarry (Inquisitorial Rosette, once per battle)', do: (a, o, v, s) => { foeOps(s).forEach(x => tokGive(x, 'iqqu', 0)); opsAsk(s, 'Quarry'); return ''; } },
    { k: 'iqss', n: 'Servo-skull', tog: { on: a => a.iqss, set: (a, o, s, v) => (a.iqss = v ? 1 : 0) }, if: (a, o, s) => eqHas(s, 'Servo-skull') && !onceTP(s, 'iqss') && !a.int, lab: 'Servo-skull: a mission action for 1 less AP, once per battle' },
    { k: 'iqlo', n: 'Lobotomised', op: ['iqgs'], tog: 1, if: a => ownAct(a) && !a.acts.length, lab: 'Within 3" of another operative (no Gun Servitor): +1 APL' },
    { k: 'iqne', n: 'No Escape', foe: 1, per: 'act', if: (a, o, s) => !a.atk && a.cr === 1 && !didAct(a, 'fb') && !!opTpl(s, 'iqen'), t: (a, o) => `If it wants to Fall Back within control range of the Enlightener: D6${iqNe(o) ? ` ${iqNe(o) > 0 ? '+1' : '−1'}` : ''}, on a 4+ it cannot, and the AP are lost.`, die: 6, do: (a, o, v, s, r) => { const ok = r + iqNe(o) > 3; if (ok) actAdd('no:fb', tmCost(a, o, 'fb', 2), 'Fall Back (stopped)'); return ok ? 'it cannot perform Fall Back' : 'no effect'; } },
    ...iqFrom(ABTN),
  ],
  hints: [
    { n: 'Intense Scrutiny', if: (a, o, s) => ployOn(s, 'Intense Scrutiny'), t: 'enemy operatives within 4" are not in cover when you select a target. They keep the cover save beyond 2".' },
    { n: 'Irrefutable Report', op: ['iqas'], t: 'it always controls an objective or mission marker that it contests.' },
    { n: 'Psychic Null', foe: 1, if: (a, o, s) => isPsyk(a.s, o) && ownOps(s).some(x => IQRQ.ss[1].includes(x.tpl)), t: 'no PSYCHIC ranged weapons within 6" of a Sister of Silence, and PSYCHIC actions do not affect the Sisters.' },
    ...iqFrom(HINT),
  ],
  hooks: kits(barrage('iqpi', 'plasma', 'suppressed', 'scoped plasma pistol and suppressed autopistol').hooks, {
    sel: i => (isT(i, 'inquisitorial-agent') ? ruleSel([['More agents', '']].concat(Object.values(IQRQ).map(r => [r[0], nib('Requisition: ' + r[0], i)])), (S.cfg.p[i].y || {}).req || 'More agents', `data-fr="y:req" data-i="${i}"`, 'Second half of the kill team', nib('Inquisitorial Requisition', i)) : ''),
    hide: smallHide(s => isIq(s), o => o.tpl === 'iqts', 'Machine'),
    chgC: (a, o) => o.tpl === 'iqdw' && isTeamOp(o),
    apl: (a, o) => (a && a.iqlo && a.id == o.id ? [['A', 'Lobotomised', 1, 'until the end of this activation']] : []),
    noApl: (a, o) => (o.tpl === 'iqpe' && isTeamOp(o)) || iqWill(o),
    injIgn: (s, o) => (o.tpl === 'iqpe' ? 'Chem-mask' : iqWill(o) ? "The Emperor's Will" : ''),
    noMove: (s, o) => iqWill(o),
    wpWhy: (a, o, x) => (['iqas', 'iqmy', 'iqts'].includes(o.tpl) && x[0] === 'Combat dagger' ? 'Lightly Armed' : ''),
    less: (a, o, k, c) => {
      if (a.iqss && isIq(a.s) && MISK.test(k) && !/^(pick|place)/.test(k)) return [Math.max(0, c - 1)];
      return MISO.test(k) && !a.iqip && (a.fp || []).some(x => x[0] !== a.s && x[1] === 'Intimidating Presence') ? [c + 1] : null;
    },
    did: (a, o, k) => {
      if (!MISO.test(k)) return;
      a.iqip = 1;
      if (a.iqss && isIq(a.s) && !/^pick/.test(k)) {
        onceDo(a.s, 'iqss');
        a.iqss = 0;
      }
    },
    actWhy: (a, o, k) => {
      if (o.tpl === 'iqts' && !/^(chg|dash|fb|rep)$/.test(k)) return 'Machine: it cannot perform this action';
      return o.chas && /^ua:/.test(k) && (uaOf(a.s, o).find(x => 'ua:' + x[0] === k) || [0, ''])[1] === o.chas ? 'Chasten' : '';
    },
    start: (a, o) => {
      if (o.tpl === 'iqmy' && ownAct(a) && g().lst && g().lst[a.s]) ['iqgu', 'iqpr'].forEach(k => delete g().lst[a.s][k]);
    },
    ended: (a, o) => {
      if (o.chas && ownAct(a)) delete o.chas;
      if (a.iqM) iqNew();
    },
    fired: a => a && a.iqM && iqNew(),
    deploy: () => [0, 1].filter(s => isIq(s)).forEach(s => iqPrice(s)),
    ready: () => [0, 1].filter(s => isIq(s)).forEach(s => iqPrice(s)),
    ployNo: (s, x) => (((g() || {}).iqB || []).some(b => b[0] === s && b[1] === x.n && b[2] === g().tp) ? 'Absolute Authority: not again in this Turning Point' : ''),
    ployAsk: (s, x, c, w) => {
      const G = g(),
        t = 1 - s,
        aa = isIq(t) && ployBy(t, 'Absolute Authority');
      if (!aa || G.used[t][aa.id] || G.cp[t] < (x.t === 'S' ? 2 : 1) || (G.iqB || []).some(b => b[0] === s && b[1] === x.n)) return false;
      tmAskQ(t, 'iqaa', 'Absolute Authority', { o: s, p: x.id, w: w || '', pn: x.n, c: x.t === 'S' ? 2 : 1 });
      G.pend.unshift(G.pend.pop());
      return true;
    },
    ploy: (s, n, back) => {
      const G = g();
      if (isIq(1 - s)) {
        const N = (G.iqP = G.iqP || [{}, {}])[1 - s];
        if (back) N[n] = Math.max(0, (N[n] || 0) - 1);
        else {
          if (N[n] && opTpl(1 - s, 'iqas') && tpN(1 - s, 'iqsv') < 2) {
            tpAdd(1 - s, 'iqsv');
            G.cp[1 - s]++;
            log(`Scrivener: ${pname(1 - s)} gains 1CP`);
          }
          N[n] = (N[n] || 0) + 1;
        }
      }
      if (!isIq(s)) return;
      if (n === 'Denounce') {
        (G.iqD = G.iqD || [0, 0])[s] += back ? -1 : 1;
        if (back) foeOps(s).filter(o => o.scrN === 'Denounce').forEach(o => delete o.scr);
      }
      if (n === 'Quarry' && back) foeOps(s).forEach(o => tokGive(o, 'iqqu', 0));
    },
    inc: (s, o) => {
      const G = g(),
        a = G.act,
        t = 1 - s;
      if (s > 1 ? !isIq(0) : !isIq(t)) return;
      const q = s > 1 ? 0 : t;
      if (hasTok(o, 'iqqu')) {
        tokGive(o, 'iqqu', 0);
        a && a.atk ? (a.iqM = q + 1) : foeOps(q).length && opsAsk(q, 'Quarry');
      }
      if (opTpl(q, 'iqen')) tmAskQ(q, 'iqxi', 'Extract Information', { on: o.name });
    },
    ...pendH({
      iqaa: ynH(p => `${pname(p.o)} wants to use ${p.pn}. Stop it for ${p.c}CP? The ploy is not used, its CP stay with ${pname(p.o)}, and it cannot be used again in this Turning Point.`, p => `Stop it (${p.c}CP)`, 'Allow it', (p, y) => {
        const G = g(),
          aa = ployBy(p.s, 'Absolute Authority');
        if (!y) return usePloy(p.o, p.p, p.w, 1);
        G.cp[p.s] -= p.c;
        G.used[p.s][aa.id] = 1;
        (G.paid = G.paid || [{}, {}])[p.s][aa.id] = { c: p.c };
        (G.iqB = G.iqB || []).push([p.o, p.pn, G.tp]);
        log(`${pname(p.s)} uses Absolute Authority (${p.c}CP): ${p.pn} is not used`);
      }),
      iqxi: ynH(p => `${p.on} is incapacitated. Was it within control range of the Enlightener?`, 'Yes: +1CP', 'No', (p, y) => {
        if (!y) return;
        g().cp[p.s]++;
        log(`Extract Information: ${pname(p.s)} gains 1CP`);
      }),
    }),
  }),
});
/* ================= CODE ================= */
/* S.cfg.p[i].y.req = name of the group that is requisitioned;   o.chas = rule that an enemy operative lost by Chasten;   G.iqD[s] = uses of Denounce;   G.iqB = ploys stopped by Absolute Authority [player, name, Turning Point];
   G.iqP[s] = how often the opponent has used each ploy;   a.iqM = the quarry was incapacitated in this attack (player + 1);   a.iqip = the action with Intimidating Presence is over */
const isIq = s => isT(s, 'inquisitorial-agent') && !gbNpo(s);
BRUS.iqdw = ['Weathered', 'iqwe'];
DETM['inquisitorial-agent'] = ['dkmine', 'Mine'];
function iqReq(i) {
  const n = (S.cfg.p[i].y || {}).req;
  return Object.keys(IQRQ).find(k => IQRQ[k][0] === n) || '';
}
function iqLegal(R, own, i) {
  const w = [],
    td = TD['inquisitorial-agent'],
    dc = r => td.ops.find(o => o.k === r.tpl) || {},
    n = k => R.filter(r => r.tpl === k).length,
    G = [...new Set(R.map(r => dc(r).req).filter(Boolean))],
    ag = R.filter(r => !dc(r).req && !/^iq(in|ts)$/.test(r.tpl)).length,
    q = G[0];
  if (G.length > 1) w.push(['Requisitioned operatives of only one group', 0]);
  if (q && !own && ag !== 5) w.push([`With requisitioned operatives: 5 agents (selected: ${ag})`, ag < 5]);
  if (q && n('iqgs') > 1) w.push(['Only one Gun Servitor with requisitioned operatives', 0]);
  if (n('dkgf') + n('dkgg') + n('dkgm') + n('dkgp') + n('dksn') > 3) w.push(['No more than three Death Korps Gunners and Snipers together', 0]);
  if (n('krgu') + n('krsh') > 2) w.push(['No more than two Kasrkin Gunners and Sharpshooters together', 0]);
  if (n('nbca') && !n('nbsu')) w.push(['A C.A.T. Unit needs a Surveyor', 0]);
  if (n('nbgh') && !n('nbvj')) w.push(['A Gheistskull needs a Void-Jammer', 0]);
  /* weapons with Piercing (not Piercing Crits); profiles of one weapon count once */
  const P = R.flatMap(r => {
    const L = loHas(r),
      o = dc(r),
      W = {};
    (o.wp || []).filter(x => !o.lo || L.some(l => x[0].startsWith(l))).forEach(x => {
      const m = /Piercing (\d)/.exec(x[6] || ''),
        b = x[0].replace(/ \(.*/, '');
      if (m) W[b] = Math.max(W[b] || 0, +m[1]);
    });
    return Object.values(W);
  });
  if (P.filter(x => x > 1).length > 1) w.push(['No more than one weapon with Piercing 2', 0]);
  if (P.length > 3) w.push(['No more than three weapons with Piercing', 0]);
  return w;
}
const iqTome = (s, k) => ownOps(s).find(o => hasTok(o, k));
function iqSan(c) {
  return hasTok(c.o, 'iqsa') ? '' : `it is within 2" of ${iqTome(c.s, 'iqsa').name}`;
}
/* The Emperor's Will in the activation of this operative */
const iqWill = o => !!(g() && g().act && o && g().act.id == o.id && fpOn(g().act, "The Emperor's Will"));
const iqNe = o => (o.mw > 7 ? -1 : 0) + (o.w < o.mw ? 1 : 0);
/* rules of the datacard that Chasten can take away */
function iqRules(o) {
  const s = g().ops.findIndex(l => l.includes(o)),
    L = ((!o.nem && !o.dc && tplOf(s, o)) || {}).ab || [];
  const n = L.map(x => x[0].replace(/ \(\dAP\)$/, '')).filter(x => !/^Expendable/.test(x));
  return n.length ? n : ['the rule that you name'];
}
function iqPrice(s) {
  const x = ployBy(s, 'Denounce');
  if (x) x.c = 1 + ((g().iqD || [])[s] || 0);
}
function iqNew() {
  const q = g().act.iqM - 1;
  g().act.iqM = 0;
  if (foeOps(q).length) opsAsk(q, 'Quarry');
}

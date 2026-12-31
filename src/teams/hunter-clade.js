/* teams/hunter-clade: Hunter Clade: datacards, ploys, equipment; Doctrina Imperatives with a Primary Mode, Control Edict, Rad-Saturation, Omnissiah's Imperative, Extremis Mind-link */
/* Doctrina Imperatives: key, name, Optimisation, Deprecation */
const HCIM = [
  ['p', 'Protector Imperative', 'ranged weapons have Ceaseless', 'Hit stat of melee weapons 1 worse (not with being injured)'],
  ['c', 'Conqueror Imperative', 'melee weapons have Ceaseless', 'Hit stat of ranged weapons 1 worse (not with being injured)'],
  ['b', 'Bulwark Imperative', 'Normal Dmg of 3 or more inflicts 1 less damage', 'Move −1"'],
  ['a', 'Aggressor Imperative', 'Move +1"', 'Save stat 1 worse'],
  ['n', 'Neutral Imperative', 'none', 'none'],
];
const HCOX = { p: 'ranged weapons have Severe', c: 'in its Fight action it resolves another attack dice right after the first one', b: 'Save stat 1 better and one more defence dice', a: 'the first 2" of one climb up are free', n: 'no effect' };
const HCRA = ['hcra', 'hcrd', 'hcrg', 'hcrs', 'hcrw'],
  HCVA = ['hcva', 'hcvd', 'hcvg', 'hcvs', 'hcvw'],
  HCIN = ['hcip', 'hciw'],
  HCRU = ['hcrp', 'hcsw'],
  HCLD = ['hcra', 'hcva', 'hcip', 'hcrp'];
const HCAL = r => [[[r]], [['Master-crafted radium pistol'], ['Power weapon']], [['Arc pistol', 'Phosphor blast pistol'], ['Arc maul', 'Taser goad']]];
const HCTP = ['Targeting Protocol', 'If it has not moved in this activation, or if it counteracts, the ranged weapons of its datacard have Lethal 5+. It can still move after shooting.'],
  HCRD = ['Rad-Saturation', 'Weapons of an enemy operative within 2" of your Vanguard operatives have a Hit stat 1 worse, not cumulative with being injured.'],
  HCCP = ['Control Protocol', 'Command Override costs 0CP for an operative visible to this one.'],
  HCWS = ['Wasteland Stalker', 'When it is shot at and can retain cover saves, you can retain one more, or one of them as a critical success. Not together with the better cover saves from Vantage terrain.'],
  HCSI = ['Signal (1AP)', 'SUPPORT. One other of your operatives visible to and within 6" of it has +1 APL until the end of its next activation. Not within enemy control range.'],
  HCSP = ['Spot (1AP)', 'SUPPORT. Select an enemy operative visible to it. Until the end of the Turning Point it cannot be obscured when your operatives within 3" of this one shoot it. Not within enemy control range.'];
addTeam('hunter-clade', {
  ctl: [{ n: 'Scrapcode Overload', foe: -1, d: 3, at: s => alive(s).filter(o => hasTok(o, 'hcso')).map(mPl).filter(Boolean) }],
  brief: 1,
  data: {
    arch: ['Recon', 'Seek & Destroy'],
    about: 'Skitarii and Sicarians of the Adeptus Mechanicus. A new imperative in each Turning Point makes them better in one way and worse in another.',
    size: 10,
    sel: '1 leader (Princeps or Alpha) and 9 others: Gunners and Warriors more than once. No more than one Diktat, one Surveyor, one weapon of each kind for Gunners, five Sicarians, and seven Gunners, Infiltrators and Ruststalkers together.',
    leadFree: 0,
    grp: [
      [['hcrd', 'hcvd'], 1, 'Only one Diktat'],
      [['hcrs', 'hcvs'], 1, 'Only one Surveyor'],
      [['hcip', 'hciw', 'hcrp', 'hcsw'], 5, 'No more than five Sicarian operatives'],
      [['hciw', 'hcsw', 'hcrg', 'hcvg'], 7, 'No more than seven Gunners, Infiltrator and Ruststalker Warriors together'],
    ],
    loMax: ['Arc rifle', 'Plasma caliver', 'Transuranic arquebus'].map(n => [[n], 1, `only one ${n.toLowerCase()}`]),
    ops: [
      {
        k: 'hcrp', n: 'Sicarian Ruststalker Princeps', apl: 2, mv: 6, sv: 4, w: 11, base: 40, lead: 1, wp: [['Chordclaw & transonic blades', 'M', 5, 3, 4, 6, 'Balanced, Rending']],
        ab: [['Canticle of Destruction', 'When a Ruststalker of yours within 3" of it fights, its first strike with a critical success inflicts 1 more damage.'], HCWS, HCCP],
      },
      {
        k: 'hcip', n: 'Sicarian Infiltrator Princeps', apl: 2, mv: 6, sv: 4, w: 11, base: 40, lead: 1, lo: [[['Flechette blaster', 'Stubcarbine'], ['Power weapon', 'Taser goad']]], wp: [['Flechette blaster', 'R', 5, 3, 2, 2, 'Range 8", Saturate, Silent'], ['Stubcarbine', 'R', 4, 3, 3, 4, 'Ceaseless'], ['Power weapon', 'M', 4, 3, 4, 6, 'Lethal 5+'], ['Taser goad', 'M', 4, 3, 3, 4, 'Lethal 5+, Shock']],
        ab: [['Canticle of Shroudpsalm', 'Your Infiltrators within 3" of it with a Conceal order in cover are never a valid target, except within 2".'], HCCP],
      },
      {
        k: 'hcra', n: 'Skitarii Ranger Alpha', apl: 2, mv: 6, sv: 4, w: 8, base: 25, lead: 1, lo: HCAL('Galvanic rifle'), wp: [['Arc pistol', 'R', 4, 3, 4, 5, 'Range 8", Piercing 1, Stun'], ['Galvanic rifle', 'R', 4, 3, 3, 4, 'Heavy (Reposition only), Piercing Crits 1'], ['Master-crafted radium pistol', 'R', 4, 3, 2, 4, 'Range 8", Balanced, Rending'], ['Phosphor blast pistol', 'R', 4, 3, 3, 4, 'Range 8", Blast 1", Severe'], ['Arc maul', 'M', 4, 4, 4, 5, 'Shock'], ['Gun butt', 'M', 3, 4, 2, 3, ''], ['Power weapon', 'M', 4, 4, 4, 6, 'Lethal 5+'], ['Taser goad', 'M', 4, 4, 3, 4, 'Lethal 5+, Shock']],
        ab: [['Canticle of Elimination', 'Ranged weapons of your Rangers within 3" of it have Punishing.'], HCTP, HCCP],
      },
      {
        k: 'hcva', n: 'Skitarii Vanguard Alpha', apl: 2, mv: 6, sv: 4, w: 8, base: 25, lead: 1, lo: HCAL('Radium carbine'), wp: [['Arc pistol', 'R', 4, 3, 4, 5, 'Range 8", Piercing 1, Stun'], ['Master-crafted radium pistol', 'R', 4, 3, 2, 4, 'Range 8", Balanced, Rending'], ['Phosphor blast pistol', 'R', 4, 3, 3, 4, 'Range 8", Blast 1", Severe'], ['Radium carbine', 'R', 4, 3, 2, 4, 'Rending'], ['Arc maul', 'M', 4, 4, 4, 5, 'Shock'], ['Gun butt', 'M', 3, 4, 2, 3, ''], ['Power weapon', 'M', 4, 4, 4, 6, 'Lethal 5+'], ['Taser goad', 'M', 4, 4, 3, 4, 'Lethal 5+, Shock']],
        ab: [['Canticle of the Glow', 'Weapons of an enemy operative within 3" of it that is under the effects of Rad-Saturation also have 1 less Atk.'], HCRD, HCCP],
      },
      { k: 'hciw', n: 'Sicarian Infiltrator Warrior', apl: 2, mv: 6, sv: 4, w: 10, base: 40, multi: 1, lo: [[['Flechette blaster', 'Stubcarbine'], ['Power weapon', 'Taser goad']]], wp: [['Flechette blaster', 'R', 5, 3, 2, 2, 'Range 8", Saturate, Silent'], ['Stubcarbine', 'R', 4, 3, 3, 4, 'Ceaseless'], ['Power weapon', 'M', 4, 3, 4, 6, 'Lethal 5+'], ['Taser goad', 'M', 4, 3, 3, 4, 'Lethal 5+, Shock']] },
      { k: 'hcsw', n: 'Sicarian Ruststalker Warrior', apl: 2, mv: 6, sv: 4, w: 10, base: 40, multi: 1, lo: [[['Chordclaw & transonic razor', 'Transonic blades']]], wp: [['Chordclaw & transonic razor', 'M', 5, 3, 4, 5, 'Balanced'], ['Transonic blades', 'M', 5, 3, 4, 6, 'Rending']], ab: [HCWS] },
      { k: 'hcrd', n: 'Skitarii Ranger Diktat', apl: 2, mv: 6, sv: 4, w: 7, base: 25, wp: [['Galvanic rifle', 'R', 4, 3, 3, 4, 'Heavy (Reposition only), Piercing Crits 1'], ['Gun butt', 'M', 3, 4, 2, 3, '']], ab: [HCTP, HCSI] },
      { k: 'hcrg', n: 'Skitarii Ranger Gunner', apl: 2, mv: 6, sv: 4, w: 7, base: 25, multi: 3, lo: [[['Arc rifle', 'Plasma caliver', 'Transuranic arquebus']]], wp: [['Arc rifle', 'R', 4, 3, 4, 5, 'Piercing 1, Stun'], ['Plasma caliver (standard)', 'R', 4, 3, 4, 6, 'Piercing 1'], ['Plasma caliver (supercharge)', 'R', 4, 3, 5, 6, 'Hot, Lethal 5+, Piercing 1'], ['Transuranic arquebus (mobile)', 'R', 4, 3, 4, 3, 'Devastating 2, Heavy (Dash only), Piercing 1'], ['Transuranic arquebus (stationary)', 'R', 4, 2, 4, 3, 'Devastating 3, Heavy, Piercing 1, Severe'], ['Gun butt', 'M', 3, 4, 2, 3, '']], ab: [HCTP] },
      { k: 'hcrs', n: 'Skitarii Ranger Surveyor', apl: 2, mv: 6, sv: 4, w: 7, base: 25, wp: [['Galvanic rifle', 'R', 4, 3, 3, 4, 'Heavy (Reposition only), Piercing Crits 1'], ['Gun butt', 'M', 3, 4, 2, 3, '']], ab: [HCTP, HCSP] },
      { k: 'hcrw', n: 'Skitarii Ranger Warrior', apl: 2, mv: 6, sv: 4, w: 7, base: 25, multi: 1, wp: [['Galvanic rifle', 'R', 4, 3, 3, 4, 'Heavy (Reposition only), Piercing Crits 1'], ['Gun butt', 'M', 3, 4, 2, 3, '']], ab: [HCTP] },
      { k: 'hcvd', n: 'Skitarii Vanguard Diktat', apl: 2, mv: 6, sv: 4, w: 7, base: 25, wp: [['Radium carbine', 'R', 4, 3, 2, 4, 'Rending'], ['Gun butt', 'M', 3, 4, 2, 3, '']], ab: [HCRD, HCSI] },
      { k: 'hcvg', n: 'Skitarii Vanguard Gunner', apl: 2, mv: 6, sv: 4, w: 7, base: 25, multi: 3, lo: [[['Arc rifle', 'Plasma caliver', 'Transuranic arquebus']]], wp: [['Arc rifle', 'R', 4, 3, 4, 5, 'Piercing 1, Stun'], ['Plasma caliver (standard)', 'R', 4, 3, 4, 6, 'Piercing 1'], ['Plasma caliver (supercharge)', 'R', 4, 3, 5, 6, 'Hot, Lethal 5+, Piercing 1'], ['Transuranic arquebus (mobile)', 'R', 4, 3, 4, 3, 'Devastating 2, Heavy (Dash only), Piercing 1'], ['Transuranic arquebus (stationary)', 'R', 4, 2, 4, 3, 'Devastating 3, Heavy, Piercing 1, Severe'], ['Gun butt', 'M', 3, 4, 2, 3, '']], ab: [HCRD] },
      { k: 'hcvs', n: 'Skitarii Vanguard Surveyor', apl: 2, mv: 6, sv: 4, w: 7, base: 25, wp: [['Radium carbine', 'R', 4, 3, 2, 4, 'Rending'], ['Gun butt', 'M', 3, 4, 2, 3, '']], ab: [HCRD, HCSP] },
      { k: 'hcvw', n: 'Skitarii Vanguard Warrior', apl: 2, mv: 6, sv: 4, w: 7, base: 25, multi: 1, wp: [['Radium carbine', 'R', 4, 3, 2, 4, 'Rending'], ['Gun butt', 'M', 3, 4, 2, 3, '']], ab: [HCRD] },
    ],
    fac: [
      ['Doctrina Imperatives', 'STRATEGIC GAMBIT. Select one imperative for your operatives until the next Ready step. Each has an Optimisation and a Deprecation. Before the battle one of them becomes your Primary Mode: once per battle, when you select it, its Deprecation is ignored.'],
      ...HCIM.map(x => [x[1], `Optimisation: ${x[2]}. Deprecation: ${x[3]}.`]),
    ],
    ploys: [
      ['Debilitating Irradiation', 'S', 'When an enemy operative under the effects of Rad-Saturation shoots, fights or retaliates against one of your Vanguard operatives, the Normal Dmg of its weapons is 1 lower (never below 3).'],
      ['Neurostatic Interference', 'S', 'Your opponent cannot re-roll attack dice of enemy operatives within 6" of your Infiltrators.'],
      ['Scouting Protocol', 'S', 'Not in the first Turning Point. Each of your Rangers with a Conceal order more than 6" from enemy operatives performs a free Dash.'],
      ['Accelerant Agents', 'S', 'Each of your Ruststalkers can perform two Fight actions in its activation, one of them for free.'],
      ['Control Edict', 'F', 'Select your ready leader and another ready operative visible to and within 3" of it, no more than one of them a Sicarian. Activate one of them, and the other one right after it, before your opponent.', 'When it is your turn to activate an operative.'],
      ['Scrapcode Overload', 'F', 'Until the next activation of this Infiltrator: for control of a marker the total APL of the enemies that contest it counts as 1 lower if one of them is within 3" of it.', 'When one of your Infiltrators is activated, or when it or an enemy operative within 3" of it would perform Pick Up Marker or a mission action.'],
      ['Command Override', 'F', 'It has another imperative of your choice until the next Ready step.', 'When one of your operatives is activated.'],
      ['Omnissiah’s Imperative', 'F', `An additional rule until the next Ready step, by its current imperative. ${HCIM.slice(0, 4).map(x => `${x[1].split(' ')[0]}: ${HCOX[x[0]]}.`).join(' ')}`, 'In the activation of one of your operatives, or after the attack dice were rolled when it shoots or is shot at.'],
    ],
    eq: [
      ['Rad Bombardment', 'STRATEGIC GAMBIT, once per battle, not in the first Turning Point. Select an objective marker or the enemy drop zone, and roll a D6 for each enemy operative within control range of the marker or within the drop zone, −1 if its base is partly underneath Vantage terrain. 4+: −1 APL until the end of its next activation. 6: also D3 damage.'],
      ['Redundancy Systems', 'Once per Turning Point, when one of your operatives is activated outside of enemy control range, it regains up to D3+2 lost wounds.', { tp: 1 }],
      ['Refractor Field', 'Once per Turning Point, when one of your operatives is shot at: Piercing is 1 lower for this attack.'],
      ['Extremis Mind-link', 'Once per battle Control Edict costs 0CP, and the two operatives are activated at the same time.'],
    ],
  },
  tokens: [
    ...HCIM.slice(0, 4).map(x => ({ k: 'hci' + x[0], n: x[1], t: `Optimisation: ${x[2]}. Deprecation: ${x[3]}.`, sym: { p: 'aim', c: 'blade', b: 'shield', a: 'move' }[x[0]], col: '#ff8a5a', on: 'own', c: 'R', get: (s, o) => (hcIm(s, o) === x[0] ? 1 : 0) })),
    { k: 'hcoi', n: 'Omnissiah’s Imperative', t: 'It has the additional rule of its imperative until the next Ready step.', sym: 'star', col: '#ffd34d', on: 'own', c: 'F' },
    { k: 'hcso', n: 'Scrapcode Overload', t: 'For control of a marker the total APL of the enemies that contest it counts as 1 lower if one of them is within 3" of it, until its next activation.', sym: 'file', col: '#8fd0ff', on: 'own', op: HCIN, act: 1, c: 'F' },
    { k: 'hcst', n: 'Spot', t: 'It cannot be obscured for Hunter Clade operatives within 3" of the Surveyor, until the end of the Turning Point.', sym: 'eye', col: '#7fd6ff', on: 'foe', tp: 1, bad: 1, c: 'A' },
    eqTok('hcre', 'Redundancy Systems', 'cross', '#8fe08a'),
    { k: 'hcrf', n: 'Refractor Field', t: 'Used in this Turning Point.', sym: 'shield', col: '#7fd6ff', on: 'own', used: 1, c: 'E', get: (s, o) => (onceTP(s, 'hcrf') === g().tp ? teamTok(s, o) : 0) },
  ],
  PLOYX: { 'Scouting Protocol': { no1: 1 } },
  MOM: {
    'Control Edict': { at: 'pick', if: s => (hcPair(s).length ? '' : 'Your leader and another operative have to be ready') },
    'Scrapcode Overload': { at: 'any', if: s => (g().act && !g().act.atk && ownOps(s).some(o => HCIN.includes(o.tpl)) ? '' : 'During an activation, for one of your Infiltrators') },
    'Command Override': { at: 'start', if: a => (a.ca || a.int ? NOCA : '') },
    'Omnissiah’s Imperative': { at: 'act atk', m: 's', if: (a, o, s) => { const x = hcWho(a, s); return !x ? 'Not now' : a.ca && !(a.atk && !a.atk.hand) ? NOCA : hasTok(x, 'hcoi') ? 'It has this rule already' : HCOX[hcIm(a.atk && !a.atk.hand && D().ds !== a.s && hcWho(a, D().ds) === x ? D().ds : a.s, x)] || hcIm(sideOf(x), x) ? '' : 'It has no imperative'; } },
  },
  APE: { hcrb: ['Rad Bombardment', 'E'] },
  UACT: { hcrd: [['hcsg', 'Signal']], hcvd: [['hcsg', 'Signal']], hcrs: [['hcst', 'Spot']], hcvs: [['hcst', 'Spot']] },
  UAX: { hcsg: commsUa(1, null, 'Signal'), hcst: markUa('hcst', 'cannot be obscured for operatives within 3" of the Surveyor') },
  OPSQ: {
    'Scouting Protocol': { t: 'Which Rangers more than 6" from enemy operatives perform a free Dash?', all: 1, if: (s, o) => HCRA.includes(o.tpl) && o.order === 'C', do: (s, o) => (posMove(o), 'free Dash action') },
    'Control Edict': {
      t: 'Which other ready operative, visible to and within 3" of your leader? And who is activated first?',
      max: 1,
      if: (s, o) => hcPair(s).includes(o),
      opts: s => (g().hcM === s + 1 ? [['p', 'Both at the same time']] : [['l', 'Leader first'], ['o', 'This one first']]),
      do: (s, o, p, v) => {
        const l = ownOps(s).find(x => HCLD.includes(x.tpl) && x.st === 'R');
        if (v === 'p') {
          delete g().hcM;
          startAct(s, l.id, false, true);
          return pairDo('Extremis Mind-link', o);
        }
        const [a, b] = v === 'l' ? [l, o] : [o, l];
        g().force = { s, id: a.id, n: 'Control Edict' };
        g().hcC = { s, id: a.id, b: b.id };
        return `${a.name} first, then ${b.name}`;
      },
    },
    'Scrapcode Overload': { t: 'Which Infiltrator?', max: 1, if: (s, o) => HCIN.includes(o.tpl), do: (s, o) => tokOn(o, 'hcso', 'the APL of enemies within 3" counts less for control of markers') },
    'Command Override': { own: 1, t: 'Which imperative does it have until the next Ready step?', max: 1, opts: (s, o) => HCIM.filter(x => x[0] !== hcIm(s, o)).map(x => [x[0], x[1]]), do: (s, o, p, v) => ((o.hcO = v), HCIM.find(x => x[0] === v)[1]) },
    'Rad Bombardment': {
      t: 'Which enemy operatives are within control range of the marker or within the drop zone? A D6 for each of them.',
      who: 'foe',
      all: 1,
      opts: () => [['0', '🎲 Roll'], ['1', '🎲 Roll −1 (underneath Vantage)'], ['a', 'Real dice: 4 or 5'], ['b', 'Real dice: 6'], ['c', 'Real dice: 1 to 3']],
      do: (s, o, p, v) => {
        const r = { a: 4, b: 6, c: 1 }[v] || d6() - +v;
        if (r > 3) apeAdd(o, 'hcrb');
        const n = r > 5 ? d3() : 0;
        if (n) harmDmg(sideOf(o), o, n, 'Rad Bombardment');
        return `${r}: ${r > 3 ? 'APL −1' : 'no effect'}${n ? ` and ${n} damage` : ''}`;
      },
    },
  },
  FREEFX: { 'Canticle of Shroudpsalm': 0, 'Doctrina Imperatives': { Protector: [['s', 'a', { wr: { cea: 1 } }], ['f', 'ad', { hit: 1 }]], Conqueror: [['f', 'ad', { wr: { cea: 1 } }], ['s', 'a', { hit: 1 }]], Bulwark: [['s', 'd', { less: [3, 1, 0] }], ['f', 'ad', { less: [3, 1, 0] }]], Aggressor: [['s', 'd', { sv: -1 }]] }, 'Omnissiah’s Imperative': { Protector: [['s', 'a', { wr: { sev: 1 } }]], Conqueror: [['f', 'a', { agn: 1 }]], Bulwark: [['s', 'd', { sv: 1, ddn: 1 }]] } },
  rules: [
    { n: 'Protector Imperative', m: 's', r: 'a', if: c => hcIm(c.s, c.o) === 'p', fx: { wr: { cea: 1 } } },
    { n: 'Protector Imperative', m: 'f', r: 'ad', if: c => hcDep(c.s, c.o) === 'p' && !isInj(c.o || {}), fx: { hit: 1 } },
    { n: 'Conqueror Imperative', m: 'f', r: 'ad', if: c => hcIm(c.s, c.o) === 'c', fx: { wr: { cea: 1 } } },
    { n: 'Conqueror Imperative', m: 's', r: 'a', if: c => hcDep(c.s, c.o) === 'c' && !isInj(c.o || {}), fx: { hit: 1 } },
    { n: 'Bulwark Imperative', m: 's', r: 'd', if: c => hcIm(c.s, c.o) === 'b', fx: { less: [3, 1, 0] } },
    { n: 'Bulwark Imperative', m: 'f', r: 'ad', if: c => hcIm(c.s, c.o) === 'b', fx: { less: [3, 1, 0] } },
    { n: 'Aggressor Imperative', m: 's', r: 'd', if: c => hcDep(c.s, c.o) === 'a', fx: { sv: -1 } },
    { n: 'Omnissiah’s Imperative', m: 's', r: 'a', if: c => hasTok(c.o, 'hcoi') && hcIm(c.s, c.o) === 'p', fx: { wr: { sev: 1 } } },
    { n: 'Omnissiah’s Imperative', m: 'f', r: 'a', if: c => hasTok(c.o, 'hcoi') && hcIm(c.s, c.o) === 'c', fx: { agn: 1 } },
    { n: 'Omnissiah’s Imperative', m: 's', r: 'd', if: c => hasTok(c.o, 'hcoi') && hcIm(c.s, c.o) === 'b', fx: { sv: 1, ddn: 1 } },
    { n: 'Rad-Saturation', key: 'hcrs', m: 's', r: 'd', if: c => ownOps(c.s).some(o => HCVA.includes(o.tpl)), ask: 'the enemy operative is within 2" of your Vanguard operatives', fx: c => (isInj(c.x || {}) ? {} : { fhit: 1 }) },
    { n: 'Rad-Saturation', key: 'hcrs', m: 'f', r: 'ad', if: c => ownOps(c.s).some(o => HCVA.includes(o.tpl)), self: HCVA, ask: 'the enemy operative is within 2" of your Vanguard operatives', fx: c => (isInj(c.x || {}) ? {} : { fhit: 1 }) },
    { n: 'Debilitating Irradiation', key: 'hcrs', m: 's', r: 'd', ploy: 1, op: HCVA, ask: 'the enemy operative is within 2" of your Vanguard operatives', fx: { less: [4, 1, 0] } },
    { n: 'Debilitating Irradiation', m: 'f', r: 'ad', ploy: 1, op: HCVA, fx: { less: [4, 1, 0] } },
    { n: 'Canticle of the Glow', key: 'hcgl', m: 's', r: 'd', if: c => !!opTpl(c.s, 'hcva'), ask: 'the enemy operative is within 3" of the Alpha and affected by Rad-Saturation', fx: { fatk: -1 } },
    { n: 'Canticle of the Glow', key: 'hcgl', m: 'f', r: 'ad', if: c => !!opTpl(c.s, 'hcva'), self: ['hcva'], ask: 'the enemy operative is within 3" of the Alpha and affected by Rad-Saturation', fx: { fatk: -1 } },
    { n: 'Neurostatic Interference', key: 'hcni', m: 's', r: 'd', ploy: 1, if: c => !!opTpl(c.s, ...HCIN), ask: 'the enemy operative is within 6" of one of your Infiltrators', fx: { norr: 1 } },
    { n: 'Neurostatic Interference', key: 'hcni', m: 'f', r: 'ad', ploy: 1, if: c => !!opTpl(c.s, ...HCIN), self: HCIN, ask: 'the enemy operative is within 6" of one of your Infiltrators', fx: { norr: 1 } },
    { n: 'Canticle of Destruction', m: 'f', r: 'a', op: HCRU, if: c => !!opTpl(c.s, 'hcrp'), self: ['hcrp'], ask: 'it is within 3" of the Princeps', fx: { fc1: 1 } },
    { n: 'Wasteland Stalker', m: 's', r: 'd', op: HCRU, fx: { cov: 2 } },
    { n: 'Canticle of Shroudpsalm', m: 's', r: 'd', op: HCIN, if: c => !!opTpl(c.s, 'hcip') && c.o.order === 'C', self: ['hcip'], ask: 'it is within 3" of the Princeps', t: 'It is no valid target in cover, except within 2".', fx: { hcsh: 1 } },
    { n: 'Canticle of Elimination', m: 's', r: 'a', op: HCRA, if: c => !!opTpl(c.s, 'hcra'), self: ['hcra'], ask: 'it is within 3" of the Alpha', fx: { wr: { pun: 1 } } },
    { n: 'Targeting Protocol', m: 's', r: 'a', op: HCRA, if: c => onCard(c) && (!c.a || c.a.ca || !movedIn(c.a)), fx: { wr: { leth: 5 } } },
    { n: 'Spot', m: 's', r: 'a', if: c => hasTok(c.x, 'hcst'), self: ['hcrs', 'hcvs'], ask: 'it is within 3" of the Surveyor', fx: { noobs: 1 } },
    { n: 'Refractor Field', k: 'hcrf', m: 's', r: 'd', eq: 1, per: 'tp', if: c => !!(c.xw.r.prc || c.xw.r.prcc), ask: 'use it: Piercing 1 lower (once per Turning Point)', fx: { prcm: 1 } },
  ],
  gambits: [
    {
      k: 'hcdi', n: 'Doctrina Imperatives',
      t: s => `Select the imperative of your operatives until the next Ready step.${hcPm(s) ? ` Primary Mode: ${hcPm(s)}.` : ''}`,
      did: s => (HCIM.find(x => x[0] === (g().hcD || [])[s]) || [0, ''])[1],
      pick: s => HCIM.flatMap(x => [[x[0], x[1], '', 'tr|hunter-clade|' + x[1]]].concat(hcPm(s) === x[1] && !onceTP(s, 'hcpm') ? [[x[0] + '!', x[1], 'Primary Mode, without its Deprecation (once per battle)']] : [])),
      do: (s, v) => {
        (g().hcD = g().hcD || ['', ''])[s] = v[0];
        if (v[1]) {
          onceDo(s, 'hcpm');
          (g().hcI = g().hcI || [0, 0])[s] = 1;
        }
        return HCIM.find(x => x[0] === v[0])[1] + (v[1] ? ' without its Deprecation' : '');
      },
    },
    { k: 'hcrb', n: 'Rad Bombardment', per: 'battle', tp: [2, 3, 4], if: s => eqHas(s, 'Rad Bombardment'), t: 'One objective marker or the enemy drop zone: a D6 for each enemy operative there.', lab: 'Rad Bombardment', do: s => (opsAsk(s, 'Rad Bombardment'), 'a D6 for each enemy operative there') },
  ],
  btns: [
    { k: 'hcre', n: 'Redundancy Systems', if: (a, o, s) => ownAct(a) && !a.acts.length && a.cr !== 1 && o.w < o.mw && onceLeft(s, 'Redundancy Systems'), t: 'Not within enemy control range: it regains D3+2 lost wounds, once per Turning Point.', die: 3, lab: 'Regain D3+2 wounds', do: (a, o, v, s, r) => (onceSet(s, 'Redundancy Systems', 1), `${o.name} regains ${heal(o, r + 2)} wounds`) },
  ],
  hints: [
    { n: 'Omnissiah’s Imperative', if: (a, o, s) => hasTok(o, 'hcoi') && hcIm(s, o) === 'a', t: 'the first 2" of one climb up are free.' },
    { n: 'Accelerant Agents', op: HCRU, if: (a, o, s) => ployOn(s, 'Accelerant Agents') && ownAct(a), t: 'two Fight actions are possible, the first one is free.' },
  ],
  hooks: {
    sel: i => (isT(i, 'hunter-clade') ? ruleSel(HCIM.slice(0, 4).map(x => [x[1], nib(x[1], i)]), hcPm(i), `data-fr="y:hcpm" data-i="${i}"`, 'Primary Mode', nib('Doctrina Imperatives', i)) : ''),
    selWhy: i => (isT(i, 'hunter-clade') && !gbNpo(i) && !hcPm(i) ? 'Select the Primary Mode of the Hunter Clade' : ''),
    hide: c => (!FRM && isHc(D().ds) && rVal(1, 'hcsh') && c.tord === 'C' && c.cover !== 'none' && !c.near2 && !atkFar() && !areaOn() ? ['Canticle of Shroudpsalm', 'With a Conceal order and in cover it is never a valid target (except within 2")'] : null),
    ready: () => {
      const G = g();
      delete G.hcD;
      delete G.hcI;
      G.ops.flat().forEach(o => {
        delete o.hcO;
        if (hasTok(o, 'hcoi')) tokGive(o, 'hcoi', 0);
      });
    },
    mvUp: (s, o) => (hcIm(s, o) === 'a' ? 1 : 0),
    mvDn: (s, o) => (hcDep(s, o) === 'b' ? [['Bulwark Imperative', 1]] : []),
    twice: (a, o, k) => k === 'fgt' && HCRU.includes(o.tpl) && ownAct(a) && ployOn(a.s, 'Accelerant Agents'),
    less: (a, o, k) => (k === 'fgt' && HCRU.includes(o.tpl) && ownAct(a) && isHc(a.s) && ployOn(a.s, 'Accelerant Agents') && !didAct(a, 'fgt') ? [0] : null),
    ways: (s, x) =>
      !isHc(s)
        ? []
        : x.n === 'Command Override' && opTpl(s, ...HCLD)
          ? [{ k: 'hccp', n: 'Command Override: visible to your leader', c: 0 }]
          : x.n === 'Control Edict' && eqHas(s, 'Extremis Mind-link') && !onceTP(s, 'hcml')
            ? [{ k: 'hcml', n: 'Control Edict: Extremis Mind-link', c: 0 }]
            : [],
    way: (s, x, w, on) => {
      if (w.k !== 'hcml') return w.k === 'hccp';
      const G = g();
      if (on) onceDo(s, 'hcml');
      else if (G.once) delete G.once[s].hcml;
      if (on) G.hcM = s + 1;
      else delete G.hcM;
      return true;
    },
    start: (a, o) => {
      const C = g().hcC;
      if (!C || a.s !== C.s || a.id != C.id || !ownAct(a)) return;
      delete g().hcC;
      a.dir = C.b;
      a.dirN = 'Control Edict';
    },
    ploy: (s, n, back, a, o) => {
      if (!isHc(s)) return;
      if (n === 'Omnissiah’s Imperative') {
        const x = hcWho(a, s);
        if (x) tokGive(x, 'hcoi', back ? 0 : 1);
      }
      if (n === 'Command Override') back ? o && delete o.hcO : opsAsk(s, n, { cur: o.id });
      if (n === 'Control Edict' && back) {
        delete g().force;
        delete g().hcC;
      }
    },
  },
});
/* ================= CODE ================= */
/* G.hcD[s] = imperative of the kill team in this Turning Point, G.hcI[s] = 1: without its Deprecation;   o.hcO = own imperative (Command Override);   S.cfg.p[i].y.hcpm = Primary Mode;
   G.hcC = { s, id first, b second operative of Control Edict };   G.hcM = player + 1 while Extremis Mind-link is being used */
const isHc = s => isT(s, 'hunter-clade') && !gbNpo(s);
const hcPm = i => (S.cfg.p[i].y || {}).hcpm || '';
function hcIm(s, o) {
  return isHc(s) && o && isTeamOp(o) ? o.hcO || ((g() || {}).hcD || [])[s] || '' : '';
}
const hcDep = (s, o) => (o && !o.hcO && ((g() || {}).hcI || [])[s] ? '' : hcIm(s, o));
/* the operative that Omnissiah's Imperative is for: the active one, or the one that is shot at */
function hcWho(a, s) {
  if (!a) return null;
  if (a.atk && !a.atk.hand) return D().mode !== 'shoot' ? null : dOp(D().as === s ? 0 : 1);
  return a.s === s ? actOp() : null;
}
/* ready operatives that can be activated together with the ready leader */
function hcPair(s) {
  const l = isHc(s) && ownOps(s).find(o => HCLD.includes(o.tpl) && o.st === 'R'),
    si = o => HCIN.concat(HCRU).includes(o.tpl);
  return l ? ownOps(s).filter(o => o !== l && o.st === 'R' && !(si(l) && si(o))) : [];
}

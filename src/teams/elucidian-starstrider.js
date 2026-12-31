/* teams/elucidian-starstrider: Elucidian Starstriders: datacards, ploys, equipment; Warrant of Trade, Privateer Support Assets, Crewmen, Loyal Companion, Voltagheist */
const ESNA = ['esvm', 'esvo'];
/* Privateer Support Assets: rows like in a datacard */
const ESPA = [
  ['Archeotech beam', 'R', 4, 3, 6, 7, 'Heavy (Reposition only), Piercing 2, Silent'],
  ['Plasma battery', 'R', 5, 4, 5, 6, 'Heavy (Reposition only), Lethal 5+, Piercing 1, Silent'],
  ['Macrocannon', 'R', 5, 4, 4, 5, 'Heavy (Reposition only), Piercing Crits 1, Saturate, Silent, Torrent 2"'],
  ['Guided shell', 'R', 5, 4, 3, 4, 'Blast 2", Heavy (Reposition only), Silent'],
  ['Cluster bomb', 'R', 5, 4, 2, 3, 'Blast 3", Heavy (Reposition only), Silent'],
];
const esAs = n => ESPA.some(x => x[0] === n);
addTeam('elucidian-starstrider', {
  brief: 1,
  data: {
    arch: ['Recon', 'Security'],
    about: 'The fixed crew of a Rogue Trader. Privileges change the rules of the battle four times, and their ship fires from orbit.',
    size: 10,
    sel: 'Always the same operatives: Elucia Vhane, Canid, Death Cult Executioner, Lectro-Maester, Rejuvenat Adept, Voidmaster and 4 Voidsmen, one of them with the rotor cannon.',
    min: { esvo: 4 },
    legal: (R, own) => (!own && R.filter(r => r.tpl === 'esvo').length > 3 && !R.some(r => loHas(r).includes('Rotor cannon')) ? [['One Voidsman has the rotor cannon', 1]] : []),
    ops: [
      {
        k: 'esev', n: 'Elucia Vhane', apl: 3, mv: 6, sv: 4, w: 8, base: 25, lead: 1, must: 1, wp: [['Heirloom relic pistol', 'R', 4, 3, 4, 5, 'Range 8", Piercing Crits 1, Seek Light'], ['Monomolecular cane-rapier', 'M', 4, 3, 3, 6, 'Lethal 5+']],
        ab: [
          ['Digital Lasers', 'When it performs the Fight action you can inflict 1 damage on the enemy operative before rolling the attack dice.'],
          ['Merciless', 'Its weapons have Balanced against an enemy operative that was wounded when the action began, or Ceaseless if they have Balanced already.'],
          ['Disruption Field', 'Piercing is ignored when it is shot at.'],
          ['Reputation to Maintain', 'The first time in the battle that it incapacitates an enemy operative you gain 1CP, or you can use a fifth rule of the Warrant of Trade.'],
        ],
      },
      {
        k: 'esca', n: 'Canid', apl: 2, mv: 8, sv: 5, w: 7, base: 25, must: 1, solo: 1, wp: [['Vicious bite', 'M', 4, 3, 3, 4, 'Rending']],
        ab: [
          ['Beast', 'It can only perform Charge, Dash, Fall Back, Fight, Gather, Guard, Reposition, Pick Up Marker and Place Marker, and it cannot use weapons that are not on its datacard.'],
          ['Loyal Companion', 'If an enemy operative fights and could also select this operative, you can make it fight this one. After the Charge of an enemy operative that ends within control range of another operative of yours within 3" of this one, it can perform a free Charge to that enemy operative (its order changes to Engage), if no enemy operative is within its control range.'],
          ['Gather (1AP)', 'It performs a free Dash or Reposition. During that move it can perform a free Pick Up Marker or Place Marker action, and then use the rest of the distance.'],
        ],
      },
      {
        k: 'esdc', n: 'Death Cult Executioner', apl: 3, mv: 6, sv: 5, w: 8, base: 25, must: 1, wp: [['Dartmask', 'R', 4, 3, 1, 1, 'Range 6", Lethal 5+, Silent, Stun'], ['Power weapon', 'M', 5, 3, 4, 6, 'Lethal 5+']],
        ab: [
          ['Rapid Reflexes', 'Piercing is ignored when it is shot at.'],
          ['Bladed Stance', 'In a fight you can use one of its successes to block before the normal order.'],
          ['Zealot', 'When it is incapacitated in a fight, it strikes with one of its unresolved successes before it is removed.'],
          ['Trained Assassin (1AP)', 'Change its order. Not within enemy control range.'],
        ],
      },
      {
        k: 'eslm', n: 'Lectro-Maester', apl: 2, mv: 6, sv: 4, w: 8, base: 25, must: 1, wp: [['Voltaic pistol', 'R', 4, 3, 4, 4, 'Range 8", 1" Devastating 1, Rending'], ['Gun butt', 'M', 3, 4, 2, 3, '']],
        ab: [
          ['Missionary of the Martian Creed', 'Once in each of its activations Pick Up Marker, Place Marker or a mission action costs it 1 less AP.'],
          ['Voltaghiest Array', 'When an operative of yours within 4" of it is shot at, you can re-roll one defence dice.'],
          ['Calibrate Voltagheist (0AP)', 'Until its next activation it has Voltagheist Charge or Voltagheist Field. Not within enemy control range.'],
          ['Voltagheist Charge', 'Its voltaic pistol has Lethal 4+.'],
          ['Voltagheist Field', 'An enemy operative that ends a Charge, Dash, Fall Back or Reposition visible to and within 4" of it suffers D6 damage.'],
        ],
      },
      {
        k: 'esra', n: 'Rejuvenat Adept', apl: 2, mv: 6, sv: 4, w: 8, base: 25, must: 1, wp: [['Laspistol', 'R', 4, 4, 2, 3, 'Range 8"'], ['Scalpel claw', 'M', 3, 4, 3, 4, 'Rending']],
        ab: [
          ['Medic!', 'Once per Turning Point, when another of your operatives visible to and within 3" of it would be incapacitated and neither of them is within enemy control range: it stays in play with 3 wounds and performs a free Dash into the control range of this one. If it was the active operative, its activation ends. Not if the Rejuvenat Adept is a target of that attack, too.'],
          ['Normaliser Helm', 'For your operatives within 6" of it you can ignore the changes to the stats from being injured.'],
          ['Healing Serum (1AP)', 'One of your operatives within its control range regains up to D3+3 lost wounds, but not one that was saved by Medic! in this Turning Point. Not within enemy control range.'],
        ],
      },
      {
        k: 'esvm', n: 'Voidmaster', apl: 2, mv: 6, sv: 5, w: 8, base: 25, must: 1, wp: [['Artificer shotgun (close range)', 'R', 4, 3, 4, 4, 'Range 6"'], ['Artificer shotgun (long range)', 'R', 4, 5, 2, 2, ''], ['Relic laspistol', 'R', 4, 3, 2, 4, 'Range 8", Lethal 5+'], ['Gun butt', 'M', 3, 4, 2, 3, '']],
        ab: [
          ['Disciplinarian', 'SUPPORT. Ranged weapons (no Privateer Support Asset) of Voidsmen within 3" of it have Balanced, or Ceaseless if they have Balanced already.'],
          ['Hardy', 'Once per battle you can ignore the damage of one normal success that would be inflicted on it.'],
          ['Uncompromising Fire (1AP)', 'Two free Shoot actions, one with the relic laspistol and one with the artificer shotgun (close range). Not with a Conceal order, and not in the same activation as another Shoot action.'],
        ],
      },
      {
        k: 'esvo', n: 'Voidsman', apl: 2, mv: 6, sv: 5, w: 7, base: 25, must: 1, multi: 4, lo: [[['Lasgun', 'Rotor cannon']]], loMax: [[['Lasgun'], 3, 'only three Voidsmen with the lasgun'], [['Rotor cannon'], 1, 'only one Voidsman with the rotor cannon']], wp: [['Lasgun', 'R', 4, 4, 2, 3, ''], ['Rotor cannon (focused)', 'R', 5, 4, 4, 5, 'Heavy (Dash only), Rending'], ['Rotor cannon (sweeping)', 'R', 4, 4, 4, 5, 'Heavy (Dash only), Rending, Torrent 1"'], ['Gun butt', 'M', 3, 4, 2, 3, '']],
        ab: [['Crewmen', 'Once per Turning Point, if you have not used a Privateer Support Asset in it, a Voidsman with a Conceal order can counteract. It can then only shoot with a Privateer Support Asset.']],
      },
    ],
    fac: [
      ['Warrant of Trade', 'You can use up to four of these rules per battle, each one only once: Consideration, Coordinate, Coerce, Explore, Bribe, Seize and Adaptable Terms.'],
      ['Consideration', 'After revealing the equipment you select one more option.'],
      ['Coordinate', 'You gain 1CP at the end of the selection of operatives.'],
      ['Coerce', 'Your opponent sets up all operatives before you set up any. Also your opponent sets up all equipment first, or you set up all of yours first.'],
      ['Explore', 'STRATEGIC GAMBIT in the first Turning Point. D3 of your operatives wholly within your drop zone perform a free Reposition that ends wholly within 4" of it.'],
      ['Bribe', 'When it is your turn to activate an operative, you skip that activation.'],
      ['Seize', 'You re-roll your dice for the initiative.'],
      ['Adaptable Terms', 'Only in Approved Ops: at the end of the second Turning Point you select a new Tac Op or a new Primary Op. The VP of the old Tac Op are lost.'],
      ['Privateer Support Assets', `Once per Firefight phase, when Elucia Vhane, the Voidmaster or a Voidsman shoots, it can use one of these weapons, each of them only once per battle: ${ESPA.map(x => x[0]).join(', ')}. The target only has a cover save if a part of its base is underneath Vantage terrain. It still has to be a valid target.`],
    ],
    ploys: [
      ['Lethal Proximity', 'S', 'Ranged weapons of your operatives (no Privateer Support Asset) have Balanced against a target within 6".'],
      ['Stake Claim', 'S', 'Place your Claim marker. When your operatives shoot (no Privateer Support Asset), fight or retaliate against an enemy operative within 3" of it, one fail counts as a normal success, or one normal success as a critical one. The marker is removed at the end of the Turning Point.'],
      ['Undaunted Explorers', 'S', 'The first attack dice in this Turning Point that inflicts damage on each of your operatives inflicts only half of it (rounding up, minimum 2).'],
      ['Quick March', 'S', 'When one of your operatives performs Reposition in its activation it can have +1" Move, if it ends closer to the enemy drop zone. Then it cannot use a Privateer Support Asset in this activation.'],
      ['Combined Arms', 'F', 'Re-roll any of your attack dice. Not with a Privateer Support Asset.', 'After rolling your attack dice against an operative that another one of yours has shot in this Turning Point.'],
      ['Survivalist', 'F', 'It regains up to D3+2 lost wounds, and changes to its APL stat are ignored in this activation.', 'When one of your operatives is activated.'],
      ['Great Endurance', 'F', '+1 APL until the end of this activation.', 'In the activation of the Voidmaster or a Voidsman.'],
      ['Well-Drilled', 'F', 'Select another ready one of them, visible to and within 3" of it. It can be activated right after this one, before your opponent.', 'When the Voidmaster or a Voidsman is activated.'],
    ],
    eq: [
      ['Armoured Undersuit', 'When an operative of yours with a Save stat of 5+ is shot at (not Canid), one result of 4 counts as a normal save.'],
      ['Hot Shot Capacitor Packs', 'Twice per Turning Point, when one of your operatives shoots with a laspistol, lasgun or relic laspistol: until the end of the Turning Point that weapon has +1 to both Dmg stats, Hot and Piercing Crits 1.'],
      ['Improved Coordinates Uplink', 'A Privateer Support Asset against a target within 6" of the Voidmaster or a Voidsman: the target cannot be obscured, and the weapon has Saturate.'],
      ['Rapid Gunnery', 'Once per battle you can select a Privateer Support Asset that was used before.'],
    ],
  },
  tokens: [
    { k: 'esue', n: 'Undaunted Explorers', t: 'It has suffered its halved damage in this Turning Point.', sym: 'Un', col: '#c9b98a', on: 'own', used: 1, tp: 1, c: 'S' },
    { k: 'eshs', n: 'Hot Shot Capacitor Packs', t: 'Its las weapon has +1 to both Dmg stats, Hot and Piercing Crits 1 until the end of the Turning Point.', sym: 'flame', col: '#ff9a4d', on: 'own', tp: 1, c: 'E' },
    { k: 'escg', n: 'Voltagheist Charge', t: 'Its voltaic pistol has Lethal 4+ until its next activation.', sym: 'atom', col: '#7fd6ff', on: 'own', op: ['eslm'], act: 1, c: 'A', ab: 1 },
    { k: 'esfi', n: 'Voltagheist Field', t: 'An enemy operative that ends a move visible to and within 4" of it suffers D6 damage, until its next activation.', sym: 'shield', col: '#7fd6ff', on: 'own', op: ['eslm'], act: 1, c: 'A', ab: 1 },
    { k: 'medic', n: 'Medic!', t: 'Not again before the next Turning Point.', sym: 'cross', col: '#ff7d72', on: 'own', op: ['esra'], used: 1, tp: 1, c: 'A', ab: 1 },
    { k: 'espa', n: 'Privateer Support Assets', t: 'Used in this Turning Point.', sym: 'drop', col: '#ffd34d', on: 'own', used: 1, c: 'R', get: (s, o) => (onceTP(s, 'espa') === g().tp ? teamTok(s, o) : 0) },
    { k: 'eswt', n: 'Warrant of Trade', t: 'Number of its rules that you have used in this battle, no more than 4 (5 with Reputation to Maintain).', sym: 'file', col: '#e3c27a', on: 'own', num: 1, c: 'R', get: (s, o) => (teamTok(s, o) ? esN(s) : 0) },
  ],
  markers: [{ k: 'escm', n: 'Claim Marker', sh: 'Claim', t: 'Against enemy operatives within 3" of it one fail counts as a normal success, or one normal success as a critical one.', sym: 'flag', col: '#ffd34d', r: 3, ploy: 'Stake Claim', tp: 1, info: 'tp|elucidian-starstrider|Stake Claim' }],
  MOM: {
    'Combined Arms': { at: 'atk', by: 'a', m: 's', bar: 1, if: () => (esAs((D().aw || {}).n) ? 'Not with a Privateer Support Asset' : esShot() ? '' : 'No other operative of yours has shot this target in this Turning Point') },
    Survivalist: { at: 'start', keep: 1, if: a => (a.ca || a.int ? NOCA : '') },
    'Great Endurance': { at: 'act', keep: 1, if: (a, o) => (a.ca || a.int ? NOCA : ESNA.includes(o.tpl) ? '' : 'Only for the Voidmaster and Voidsmen') },
    'Well-Drilled': { at: 'start', if: (a, o) => (a.ca || a.int || a.dir || a.grp || (a.fc && a.fc.id) ? 'Not now' : !ESNA.includes(o.tpl) ? 'Only for the Voidmaster and Voidsmen' : ownOps(a.s).some(x => x.id != o.id && x.st === 'R' && ESNA.includes(x.tpl)) ? '' : 'No other one is ready') },
  },
  RRPLOY: { 'elucidian-starstrider:Combined Arms': ['escf', 'elucidian-starstrider', m => m === 's' && esShot() && !esAs((D().aw || {}).n)] },
  UACT: { esca: [['esga', 'Gather']], esdc: [['esta', 'Trained Assassin']], eslm: [['escv', 'Calibrate Voltagheist']], esra: [['eshe', 'Healing Serum']], esvm: [['esuf', 'Uncompromising Fire']] },
  UAX: {
    esga: { do: (a, o) => (posMove(o), 'free Dash or Reposition, with a free Pick Up Marker or Place Marker') },
    esta: { do: (a, o) => ((o.order = o.order === 'E' ? 'C' : 'E'), `order changed to ${o.order === 'E' ? 'Engage' : 'Conceal'}`) },
    escv: { do: (a, o) => (opsAsk(a.s, 'Calibrate Voltagheist', { cur: o.id }), '') },
    eshe: { to: (a, o) => UAX.mdk.to(a, o), do: (a, o, x) => (d3Add(a, { k: 'eshe', d: 3, id: x.id, lab: `Healing Serum: D3+3 for ${x.name}` }), x.name) },
    esuf: barrage('esvm', 'relic laspistol', 'shotgun \\(close', 'relic laspistol and artificer shotgun (close range)').ua,
  },
  MEDK: { esra: { w: 3, noAp: 1 } },
  IHN: { esvm: 'Hardy' },
  HARM: { esfi: { n: 'Voltagheist Field', i: 'ta|elucidian-starstrider|eslm|4', t: 'The enemy operative has ended its move visible to and within 4" of the Lectro-Maester and suffers D6 damage.', who: 'foe', d: 6, no: 'Cancel' } },
  SWAP: { 'Loyal Companion': { t: 'Canid, within control range of the enemy operative that fights', l: s => ownOps(s).filter(o => o.tpl === 'esca') } },
  LASTACT: { 'Loyal Companion': { team: 'elucidian-starstrider', ploy: 1, live: 1, ord: 1, only: ['chg'], no: [], t: () => 'one free Charge that ends within control range of that enemy operative. Its order changes to Engage.' } },
  OPSQ: {
    Explore: { t: 'Which D3 operatives wholly within your drop zone perform a free Reposition? It ends wholly within 4" of the drop zone.', d3: 1, do: (s, o) => (posMove(o), 'free Reposition action') },
    'Well-Drilled': { t: 'Which other one, visible to and within 3" of it, can be activated right after it?', max: 1, if: (s, o) => o.st === 'R' && ESNA.includes(o.tpl) && !(g().act && g().act.id == o.id), do: (s, o) => ((g().act.dir = o.id), (g().act.dirN = 'Well-Drilled'), 'activated next') },
    'Calibrate Voltagheist': { t: 'Which effect until its next activation?', max: 1, opts: () => [['escg', 'Charge: Lethal 4+'], ['esfi', 'Field: D6 damage']], do: (s, o, p, v) => (tokGive(o, 'escg', 0), tokGive(o, 'esfi', 0), tokOn(o, v, v === 'escg' ? 'Lethal 4+' : 'D6 damage within 4"')) },
  },
  FREEFX: { 'Privateer Support Assets': 0, 'elucidian-starstrider:Combined Arms': [['s', 'a', { rr: ['escf', 'any'] }]], 'Hot Shot Capacitor Packs': [['s', 'a', { dmg: [1, 1], wr: { hot: 1, prcc: 1 } }]], Merciless: { Balanced: [['s', 'a', { wr: { bal: 1 } }], ['f', 'ad', { wr: { bal: 1 } }]], Ceaseless: [['s', 'a', { wr: { cea: 1 } }], ['f', 'ad', { wr: { cea: 1 } }]] }, Disciplinarian: { Balanced: [['s', 'a', { wr: { bal: 1 } }]], Ceaseless: [['s', 'a', { wr: { cea: 1 } }]] } },
  rules: [
    { n: 'Lethal Proximity', m: 's', r: 'a', ploy: 1, if: c => !esAs(c.w.n), ask: 'the target is within 6"', fx: { wr: { bal: 1 } } },
    { n: 'Stake Claim', key: 'escl', m: 's', r: 'a', ploy: 1, if: c => !esAs(c.w.n), vars: ESCL() },
    { n: 'Stake Claim', key: 'escl', m: 'f', r: 'ad', ploy: 1, vars: ESCL() },
    { n: 'Undaunted Explorers', m: 's', r: 'd', ploy: 1, if: c => !hasTok(c.o, 'esue'), fx: { hf1: 1 } },
    { n: 'Undaunted Explorers', m: 'f', r: 'ad', ploy: 1, if: c => !hasTok(c.o, 'esue'), fx: { hf1: 1 } },
    { n: 'Armoured Undersuit', m: 's', r: 'd', eq: 1, if: c => !!c.o && c.o.tpl !== 'esca' && foeSv(c.s, c.o) === 5, fx: { n3: 4 } },
    { n: 'Hot Shot Capacitor Packs', m: 's', r: 'a', wp: '^(laspistol|lasgun|relic laspistol)', if: c => hasTok(c.o, 'eshs'), fx: { dmg: [1, 1], wr: { hot: 1, prcc: 1 } } },
    { n: 'Hot Shot Capacitor Packs', key: 'eshp', k: 'eshp', m: 's', r: 'a', eq: 1, per: 'tp', x: 2, wp: '^(laspistol|lasgun|relic laspistol)', if: c => !hasTok(c.o, 'eshs'), ask: 'use it until the end of the Turning Point: +1 to both Dmg stats, Hot and Piercing Crits 1', on: c => tokGive(c.o, 'eshs'), fx: { dmg: [1, 1], wr: { hot: 1, prcc: 1 } } },
    { n: 'Improved Coordinates Uplink', m: 's', r: 'a', eq: 1, if: c => esAs(c.w.n), ask: 'the target is within 6" of the Voidmaster or a Voidsman', fx: { noobs: 1, wr: { sat: 1 } } },
    { n: 'Privateer Support Assets', key: 'esvt', m: 's', r: 'a', if: c => esAs(c.w.n), ask: 'a part of the base of the target is underneath Vantage terrain (cover save)', t: 'The target has a cover save, because a part of its base is underneath Vantage terrain.', fx: { esv: 1 } },
    { n: 'Digital Lasers', key: 'esdl', m: 'f', r: 'a', op: ['esev'], if: c => !!c.x && !(atkNow() || {}).esdl, ask: 'inflict 1 damage at the start of this fight', fx: {}, on: c => { if (atkNow()) { atkNow().esdl = 1; atkNow().esW0 = c.x.w < c.x.mw; } harmDmg(c.xs, c.x, 1, 'Digital Lasers'); D().dW = c.x.w; if (c.x.inc) atkEnd(); } },
    { n: 'Merciless', m: 's', r: 'a', op: ['esev'], if: c => !!c.x && esWd(c.x), fx: c => ({ wr: c.w.r.bal ? { cea: 1 } : { bal: 1 } }) },
    { n: 'Merciless', m: 'f', r: 'ad', op: ['esev'], if: c => !!c.x && esWd(c.x), fx: c => ({ wr: c.w.r.bal ? { cea: 1 } : { bal: 1 } }) },
    { n: 'Disruption Field', m: 's', r: 'd', op: ['esev'], fx: { noprc: 1 } },
    { n: 'Rapid Reflexes', m: 's', r: 'd', op: ['esdc'], fx: { noprc: 1 } },
    { n: 'Bladed Stance', m: 'f', r: 'ad', op: ['esdc'], fx: { bs: 1 } },
    { n: 'Zealot', m: 'f', r: 'ad', op: ['esdc'], fx: { fan: 1 } },
    { n: 'Voltaghiest Array', m: 's', r: 'd', if: c => !!opTpl(c.s, 'eslm'), self: ['eslm'], ask: 'it is within 4" of the Lectro-Maester', fx: { rr: ['esva', 'one'] } },
    { n: 'Voltagheist Charge', m: 's', r: 'a', op: ['eslm'], wp: '^voltaic', if: c => hasTok(c.o, 'escg'), fx: { wr: { leth: 4 } } },
    { n: 'Normaliser Helm', key: 'esnh', m: 's', r: 'a', if: c => esHlp(c), self: ['esra'], ask: 'it is within 6" of the Rejuvenat Adept (injured has no effect)', fx: { noinj: 1 } },
    { n: 'Normaliser Helm', key: 'esnh', m: 'f', r: 'ad', if: c => esHlp(c), self: ['esra'], ask: 'it is within 6" of the Rejuvenat Adept (injured has no effect)', fx: { noinj: 1 } },
    { n: 'Disciplinarian', m: 's', r: 'a', op: ['esvo'], if: c => !!opTpl(c.s, 'esvm') && !esAs(c.w.n), ask: 'it is within 3" of the Voidmaster', fx: c => ({ wr: c.w.r.bal || (ployOn(c.s, 'Lethal Proximity') && dOpt(0)['r0']) ? { cea: 1 } : { bal: 1 } }) },
  ],
  gambits: [{ k: 'esex', n: 'Explore', per: 'battle', tp: [1], if: s => esCan(s, 'Explore'), t: 'Warrant of Trade: D3 operatives wholly within your drop zone perform a free Reposition.', lab: 'Explore', do: s => (esUse(s, 'Explore'), opsAsk(s, 'Explore'), 'D3 free Reposition actions') }],
  btns: [
    { k: 'esqm', n: 'Quick March', tog: 1, if: (a, o, s) => ownAct(a) && ployOn(s, 'Quick March') && !didAct(a, 'rep') && !a.acts.some(x => esAs(x[6])), lab: 'Quick March: +1" Move for this Reposition, no Privateer Support Asset' },
    { k: 'eslc', n: 'Loyal Companion', foe: 1, if: (a, o, s) => justCh(a) && !a.eslc && !!opTpl(s, 'esca'), lab: 'Loyal Companion: Canid performs a free Charge to it', do: (a, o, v, s) => { a.eslc = 1; const c = opTpl(s, 'esca'); c.order = 'E'; tmFree(s, c, 'Loyal Companion', { foe: [a.s, a.id] }); return 'Canid performs a free Charge'; } },
    { k: 'esfd', n: 'Voltagheist Field', foe: 1, if: (a, o, s) => justMoved(a) && !a.atk && (a.esfd || 0) < a.acts.length && hasTok(opTpl(s, 'eslm'), 'esfi'), lab: 'Voltagheist Field: it is visible to and within 4" of the Lectro-Maester', do: (a, o, v, s) => { a.esfd = a.acts.length; harmAsk('esfi', s, null, { c: [a.s, a.id], fix: 1 }); return ''; } },
  ],
  hints: [
    { n: 'Gather', op: ['esca'], if: a => fkGa(a, FKGM, 'ua:esga'), t: 'perform the free Dash or Reposition now.' },
    { n: 'Gather', op: ['esca'], if: a => fkGa(a, FKGP, 'ua:esga'), t: 'one Pick Up Marker or Place Marker is free, at any point of the free move. Then it can move the rest of the distance.' },
    { n: 'Privateer Support Assets', op: ['esev', ...ESNA], if: (a, o, s) => esPa(s).length > 0, t: (a, o, s) => `one can be used in this Turning Point: ${esPa(s).map(x => x[0]).join(', ')}.` },
    { n: 'Normaliser Helm', if: (a, o, s) => isInj(o) && !!opTpl(s, 'esra'), t: 'within 6" of the Rejuvenat Adept it is not slowed down by being injured.' },
  ],
  hooks: kits(
    guardSwap(s => isEs(s), 'esca', 'Loyal Companion', 'eslo', 'If Canid could also be selected for this Fight action, it has to fight Canid instead.', { m: 'f', any: 1 }),
    barrage('esvm', 'relic laspistol', 'shotgun \\(close', 'relic laspistol and artificer shotgun (close range)').hooks,
    {
      sel: i => (!isT(i, 'elucidian-starstrider') ? '' : ['Consideration', 'Coordinate', 'Coerce'].map((n, k) => ruleSel([['Not used', ''], ['Use it', '']], (S.cfg.p[i].y || {})['es' + k] || 'Not used', `data-fr="y:es${k}" data-i="${i}"`, 'Warrant of Trade: ' + n, nib(n, i))).join('')),
      eqMore: i => (isT(i, 'elucidian-starstrider') && (S.cfg.p[i].y || {}).es0 === 'Use it' ? 1 : 0),
      deploy: () => [0, 1].filter(s => isEs(s) && (S.cfg.p[s].y || {}).es1 === 'Use it').forEach(s => (g().cp[s]++, log(`Coordinate: ${pname(s)} gains 1CP`))),
      ini: s => (isEs(s) && esCan(s, 'Seize') ? ['Seize', 'Warrant of Trade'] : ''),
      rd: s =>
        isEs(s) && g().tp === 3 && esCan(s, 'Adaptable Terms')
          ? [{ k: 'esat' + s, s, n: 'Adaptable Terms', info: 'tr|elucidian-starstrider|Adaptable Terms', h: B => `<h4 class="ask">${esc(pname(s))}: did you select a new Tac Op or Primary Op at the end of the second Turning Point?</h4><p class="sm">Change it by hand in the Score tab.</p><div class="acts">${B('y', 'Adaptable Terms used')}${B('n', 'Not used')}</div>`, val: v => (v === 'y' ? 'used' : 'not used'), do: v => (v === 'y' && esUse(s, 'Adaptable Terms'), v) }]
          : [],
      pickH: t => (isEs(t) && esCan(t, 'Bribe') && ready(t).length ? `<div class="box"><div class="row nwr"><button data-a="f:esbr" data-s="${t}">Bribe: skip this activation (Warrant of Trade, once per battle)</button>${nib('Bribe', t)}</div></div>` : ''),
      click: (k, t) => {
        const s = +t.dataset.s,
          G = g();
        if (k !== 'esbr' || !isEs(s) || G.act || !esCan(s, 'Bribe')) return false;
        push();
        esUse(s, 'Bribe');
        G.turn = 1 - s;
        log(`${pname(s)}: Bribe, the activation is skipped`);
        return true;
      },
      wps: (s, o) => (isEs(s) && isTeamOp(o) && ['esev', ...ESNA].includes(o.tpl) ? esPa(s) : []),
      wpWhy: (a, o, x) => {
        if (!isEs(a.s) || !isTeamOp(o)) return '';
        if (esAs(x[0]) && a.esqm) return 'Quick March: not in this activation';
        if (a.ca && !a.int && o.tpl === 'esvo' && o.order === 'C' && !esAs(x[0])) return 'Crewmen: only a Privateer Support Asset';
        return o.tpl === 'esca' && x[0] !== 'Vicious bite' ? 'Beast' : '';
      },
      coverAs: () => (isEs(D().as) && esAs((D().aw || {}).n) ? ['Privateer Support Assets', !!rVal(0, 'esv')] : null),
      caAny: (s, o) => (isEs(s) && o.tpl === 'esvo' && esPa(s).length && onceTP(s, 'espa') !== g().tp ? 'Crewmen: with a Conceal order only a Shoot action with a Privateer Support Asset.' : ''),
      actWhy: (a, o, k) => {
        if (o.tpl === 'esca' && !/^(chg|dash|fb|fgt|door|guard|rep|pick|place|ua:esga)$/.test(k)) return 'Beast: it cannot perform this action';
        return isEs(a.s) && a.ca && !a.int && o.tpl === 'esvo' && o.order === 'C' && k !== 'sht' ? 'Crewmen: only Shoot with a Privateer Support Asset' : '';
      },
      less: (a, o, k, c) => (o.tpl === 'esca' && [FKGM, FKGP].some(re => re.test(k) && fkGa(a, re, 'ua:esga')) ? [0] : o.tpl === 'eslm' && ownAct(a) && MISK.test(k) && !misDone(a) ? [Math.max(0, c - 1)] : null),
      mvUp: (s, o) => (isEs(s) && g().act && g().act.s === s && g().act.id == o.id && g().act.esqm ? 1 : 0),
      apl: (a, o) => (a && isEs(a.s) && a.id == o.id && fpOn(a, 'Great Endurance') ? [['F', 'Great Endurance', 1, 'until the end of this activation']] : []),
      noApl: (a, o) => !!a && isEs(a.s) && a.id == o.id && fpOn(a, 'Survivalist'),
      ploy: (s, n, back, a, o) => {
        if (!isEs(s)) return;
        if (n === 'Survivalist' && !back && a && o.w < o.mw) d3Add(a, { k: 'essu', d: 3, id: o.id, lab: `Survivalist: D3+2 for ${o.name}` });
        if (n === 'Well-Drilled' && back && a) delete a.dir;
      },
      d3: d3Hook({ eshe: (a, x, r) => `Healing Serum: ${x.name} regains ${heal(x, r + 3)} wounds`, essu: (a, x, r) => `Survivalist: ${x.name} regains ${heal(x, r + 2)} wounds` }),
      fired: (a, d) => {
        const n = (d.aw || {}).n;
        if (d.mode !== 'shoot' || !isEs(d.as) || !esAs(n)) return;
        const u = ((g().esA = g().esA || [[], []])[d.as] = (g().esA[d.as] || []).slice());
        u.push(n);
        onceDo(d.as, 'espa');
      },
      shot: (att, o, as, ds, A, X) => {
        if (isEs(ds) && isTeamOp(o) && X.dmg > 0 && ployOn(ds, 'Undaunted Explorers')) tokGive(o, 'esue');
        if (isEs(as) && att && as !== ds) o.esSh = { tp: g().tp, ids: ((o.esSh || {}).tp === g().tp ? o.esSh.ids : []).concat(att.id) };
      },
      fought: (F, A0, D0) => {
        const d = D();
        [[A0, d.as, 0], [D0, d.ds, 1]].forEach(([o, s, i]) => o && isEs(s) && isTeamOp(o) && F.dmg[i] > 0 && ployOn(s, 'Undaunted Explorers') && tokGive(o, 'esue'));
      },
      inc: (s, o) => {
        const [f, x] = killer(s, o) || [];
        if (f == null || f === s || !isEs(f) || !x || x.tpl !== 'esev' || onceTP(f, 'esrm')) return;
        onceDo(f, 'esrm');
        tmAskQ(f, 'esrm', 'Reputation to Maintain', {});
      },
      ...pendH({ esrm: ynH('Elucia Vhane has incapacitated an enemy operative for the first time. What do you want?', 'Gain 1CP', 'A fifth rule of the Warrant of Trade', (p, y) => (y ? (g().cp[p.s]++, log(`Reputation to Maintain: ${pname(p.s)} gains 1CP`)) : ((g().esX = g().esX || [0, 0])[p.s] = 1))) }),
    },
  ),
});
/* ================= CODE ================= */
/* S.cfg.p[i].y.es0, es1, es2 = Consideration, Coordinate, Coerce;   G.esW[s] = used rules of the Warrant of Trade, G.esX[s] = 1: a fifth one is possible;   G.esA[s] = used Privateer Support Assets;
   o.esSh = { tp, ids } who has shot this enemy operative in this Turning Point */
const isEs = s => isT(s, 'elucidian-starstrider') && !gbNpo(s);
function ESCL() {
  return [
    ['f', 'within 3" of the marker: one fail → normal success', { f2s: 1 }],
    ['c', 'within 3" of the marker: one normal success → critical', { n2c: 1 }],
  ];
}
function esWs(s) {
  const y = S.cfg.p[s].y || {};
  return ['Consideration', 'Coordinate', 'Coerce'].filter((n, k) => y['es' + k] === 'Use it').concat(((g() || {}).esW || [])[s] || [], ((g() || {}).hs || [])[s] ? ['Seize'] : []);
}
/* already wounded when the action started: the damage of Digital Lasers does not count */
const esWd = x => ('esW0' in (atkNow() || {}) ? atkNow().esW0 : x.w < x.mw);
const esN = s => esWs(s).length;
const esCan = (s, n) => isEs(s) && !esWs(s).includes(n) && esN(s) < 4 + ((g().esX || [])[s] || 0);
function esUse(s, n) {
  const W = (g().esW = g().esW || [[], []]);
  W[s] = W[s].concat(n);
}
/* assets that can still be used: once per Turning Point, each one once per battle, one of them twice with Rapid Gunnery */
const esPa = s => {
  const u = ((g() || {}).esA || [])[s] || [],
    twice = eqHas(s, 'Rapid Gunnery') && new Set(u).size === u.length;
  return onceTP(s, 'espa') === g().tp && !(D().mode === 'shoot' && esAs((D().aw || {}).n) && atkNow()) ? [] : ESPA.filter(x => twice || !u.includes(x[0])).map(x => x.slice());
};
/* another operative of this kill team has shot the target in this Turning Point */
function esShot() {
  const x = dOp(1);
  return !!(x && x.esSh && x.esSh.tp === g().tp && x.esSh.ids.some(i => i != D().aop));
}
function esHlp(c) {
  return !!opTpl(c.s, 'esra') && isInj(c.o || {});
}

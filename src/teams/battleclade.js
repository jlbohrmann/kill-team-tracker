/* teams/battleclade: Battleclade: datacards, ploys, equipment; Noospheric Network (Transfer Power, Network Counteract), Omniscanner, Seeker of Divine Arcana */
const BCTP = ['bcta', 'bcsu']; // TECH-PRIEST; all others are SERVITORS
addTeam('battleclade', {
  ctl: [{ n: 'Prioritised Acquisition', if: s => ployOn(s, 'Prioritised Acquisition'), own: 1, sel: 1 }],
  brief: 1,
  data: {
    arch: ['Infiltration', 'Recon'],
    about: 'Two Tech-Priests command a unit of servitors. A servitor can pass on its power, so that another one counteracts right after its activation.',
    size: 10,
    sel: '1 Technoarcheologist, 1 Servitor Underseer and 8 servitors: Auto-Proxy, Breacher, Technomedic and each Gun Servitor (heavy arc rifle, heavy bolter) once, any number of Combat Servitors (no more than 1 meltagun and 3 incendine igniters).',
    ops: [
      {
        k: 'bcta', n: 'Battleclade Technoarcheologist', apl: 3, mv: 6, sv: 3, w: 9, base: 32, lead: 1, must: 1, wp: [['Eradication pistol', 'R', 4, 3, 4, 2, 'Range 8", 1" Devastating 3, Lethal 5+'], ['Servo-arc claw', 'M', 4, 3, 3, 4, 'Severe, Shock']],
        ab: [
          ['Seeker of Divine Arcana', 'STRATEGIC GAMBIT. It changes its order and/or performs one free action: Omniscanner, Fall Back, Place Marker, Pick Up Marker, Reposition or a mission action. Without a marker, Fall Back and Reposition have to end within your drop zone or with an objective or mission marker of yours within its control range.'],
          ['Omniscanner (1AP)', 'One enemy operative visible to it or within 8" of it gains your Omniscanner token: weapons of your operatives have Ceaseless against it. Not within enemy control range.'],
        ],
      },
      {
        k: 'bcsu', n: 'Battleclade Servitor Underseer', apl: 3, mv: 6, sv: 3, w: 9, base: 32, must: 1, wp: [['Master-crafted radium pistol', 'R', 4, 3, 2, 4, 'Range 8", Balanced, Rending'], ['Dataspikes', 'M', 3, 5, 2, 3, '']],
        ab: [
          ['Datacoronal Accumulator (1AP)', 'SUPPORT. Count the objective markers that your operatives within 6" of it or of the Auto-Proxy contest, then roll a D3: with a result no higher than that number you gain 1CP. Not within enemy control range.'],
          ['Network Override (1AP)', 'SUPPORT. One servitor within 6" of it or of the Auto-Proxy performs Network Counteract at once (without Transfer Power) or a free Dash. Twice per activation for two different servitors. Not within enemy control range.'],
        ],
      },
      {
        k: 'bcap', n: 'Battleclade Auto-Proxy Servitor', apl: 2, mv: 5, sv: 4, w: 8, base: 25, wp: [['Taser goad', 'M', 4, 4, 3, 4, 'Lethal 5+, Shock']],
        ab: [
          ['Achillan Eye', 'Ranged weapons of your operatives have Saturate against enemy operatives visible to it. Not while it is within enemy control range.'],
          ['Gaze of the Omnissiah (1AP)', 'One enemy operative visible to it: until the end of the Turning Point ranged weapons of your operatives have Seek Light against it and it cannot be obscured. Not within enemy control range.'],
        ],
      },
      { k: 'bcbr', n: 'Battleclade Breacher Servitor', apl: 2, mv: 5, sv: 4, w: 8, base: 25, wp: [['Lascutter (close range)', 'R', 4, 3, 4, 5, 'Range 2", Lethal 5+, Piercing 2'], ['Lascutter (short range)', 'R', 4, 3, 4, 5, 'Range 6", Lethal 5+'], ['Hydraulic pincer & lascutter', 'M', 4, 4, 4, 6, 'Lethal 5+']], ab: [['Breach (1AP)', 'Place a Breach marker within its control range, as close as possible to a terrain feature there. Operatives within 1" of the marker treat parts of this terrain feature no more than 1" thick as Accessible. Not within enemy control range.']] },
      { k: 'bccs', n: 'Battleclade Combat Servitor', apl: 2, mv: 5, sv: 4, w: 8, base: 25, multi: 1, lo: [[['Incendine igniter', 'Meltagun', 'Phosphor blaster']]], loMax: [[['Meltagun'], 1, 'only one Combat Servitor with a meltagun'], [['Incendine igniter'], 3, 'no more than three Combat Servitors with an incendine igniter']], wp: [['Incendine igniter', 'R', 4, 2, 4, 4, 'Range 6", Saturate, Torrent 1"'], ['Meltagun', 'R', 4, 4, 6, 3, 'Range 6", Devastating 4, Piercing 2'], ['Phosphor blaster', 'R', 4, 4, 3, 4, 'Blast 1", Severe'], ['Servo-claw', 'M', 3, 4, 3, 4, '']], ab: [] },
      { k: 'bcgs', n: 'Battleclade Gun Servitor', apl: 2, mv: 5, sv: 4, w: 11, base: 32, slots: 2, lo: [[['Heavy arc rifle', 'Heavy bolter']]], loMax: [[['Heavy arc rifle'], 1, 'only one Gun Servitor with a heavy arc rifle'], [['Heavy bolter'], 1, 'only one Gun Servitor with a heavy bolter']], wp: [['Heavy arc rifle', 'R', 5, 4, 4, 6, 'Heavy (Dash only), Piercing 1, Stun'], ['Heavy bolter (focused)', 'R', 5, 4, 4, 5, 'Heavy (Dash only), Piercing Crits 1'], ['Heavy bolter (sweeping)', 'R', 4, 4, 4, 5, 'Heavy (Dash only), Piercing Crits 1, Torrent 1"'], ['Augmetic claw', 'M', 3, 4, 4, 5, 'Brutal']], ab: [] },
      {
        k: 'bcte', n: 'Battleclade Technomedic Servitor', apl: 2, mv: 5, sv: 4, w: 8, base: 25, wp: [['Servo-chirurgic claw', 'M', 4, 4, 3, 4, 'Rending']],
        ab: [
          ['Mechanosuture Array', 'Once per Turning Point, when another of your operatives visible to and within 3" of it would be incapacitated and neither of them is within enemy control range: it stays in play with 1 wound and can perform a free Dash that ends within control range of the Technomedic. In its own activation, that activation ends. Not if both were targets of the shot.'],
          ['Expedient Repair (1AP)', 'One of your operatives within its control range regains up to D3+3 lost wounds, but not one that Mechanosuture Array has saved in this Turning Point. Not within enemy control range.'],
        ],
      },
    ],
    fac: [
      ['Noospheric Network', 'Once in its activation a servitor can spend 1AP for Transfer Power. After that activation another servitor performs Network Counteract before your opponent goes on: select its order, then it performs one 1AP action for free, moving no more than 2". It does not have to be expended or have an Engage order, and a ready one can still be activated later. No operative does it twice or counteracts as well in a Turning Point. Both need an APL stat of 2 or more.'],
    ],
    ploys: [
      ['Noospheric Possession', 'S', 'SUPPORT. Weapons of your servitors within 6" of the Auto-Proxy or the Underseer have Accurate 1.'],
      ['Duty of Reclamation', 'S', 'Once per action, one free Command Re-roll of an attack or defence dice for an operative of yours that contests an objective marker or one of your mission markers.'],
      ['Incantation of the Iron Soul', 'S', 'When an attack dice inflicts 3 or more damage on one of your operatives, a D6 of 4+ lowers that damage by 1.'],
      ['Prioritised Acquisition', 'S', 'Select one objective marker or one of your mission markers. For control of it the total APL of your operatives there counts as 1 higher. Within 3" of it, melee weapons of your operatives have +1 Atk (no more than 4).'],
      ['System Exorcism', 'F', 'Remove one effect or change of a stat that your opponent has caused on it, then activate it. No lost wounds, no effects of being injured, no rules of the mission pack.', 'When you would activate one of your operatives.'],
      ['Remote Access', 'F', 'Once in this activation: a mission action with a marker within 4" that no enemy operative contests, instead of one within its control range, or Operate Hatch with the access point within 4".', 'In the activation of a Tech-Priest.'],
      ['Auto-Ferric Supplication', 'F', 'Piercing is ignored for this attack.', 'When a Tech-Priest is shot at, before the attack dice.'],
      ['Servile Surrogacy', 'F', 'A servitor visible to and within 3" of it becomes the target instead, even if it could not be selected as normal. It is only in cover or obscured if the first one was.', 'When a Tech-Priest is selected as the target of a shot or to be fought against, not with Blast or Torrent.'],
    ],
    eq: [
      ['Covert Guises', 'Roll a D3 when it is revealed. STRATEGIC GAMBIT in the first Turning Point: so many operatives wholly within your drop zone perform a free Reposition that ends wholly within 3" of it. The Technoarcheologist performs only one Reposition in this Strategy phase.'],
      ['Electromantic Capacitors', 'Melee weapons of your operatives have Shock, and Severe when they retaliate.'],
      ['Concealed Apparatus', 'Once per battle one Combat or Gun Servitor can use another weapon of its datacard that it did not select.'],
      ['Neurocyclic Reserve Cells', 'Once per Turning Point Transfer Power costs 0AP.', { tp: 1 }],
    ],
  },
  tokens: [
    { k: 'medic', n: 'Mechanosuture Array', t: 'Not again before the next Turning Point.', sym: 'cross', col: '#ff7d72', on: 'own', op: ['bcte'], used: 1, tp: 1, c: 'A', ab: 1 },
    { k: 'bcom', n: 'Omniscanner', t: 'Weapons of the Battleclade have Ceaseless against it.', sym: 'aim', col: '#ff9a4d', on: 'foe', c: 'A' },
    { k: 'bcgz', n: 'Gaze of the Omnissiah', t: 'Seek Light against it, and it cannot be obscured, until the end of the Turning Point.', sym: 'eye', col: '#ff7d72', on: 'foe', tp: 1, c: 'A' },
    eqTok('bcnc', 'Neurocyclic Reserve Cells', 'Ce', '#8fd0ff'),
  ],
  markers: [{ k: 'bcbk', brk: 1, n: 'Breach Marker', sh: 'Breach', t: 'Operatives within 1" of it treat parts of this terrain feature no more than 1" thick as Accessible (outlined in orange on the map).', sym: 'wall', col: '#ffb35a', r: 1, ask: 1, h: 'within control range of the Breacher, close to a terrain feature', on: s => !!((g() || {}).bcK || [])[s], info: 'ta|battleclade|bcbr|0' }],
  MOM: {
    'System Exorcism': { at: 'pick' },
    'Remote Access': { at: 'act', keep: 1, if: (a, o) => (a.ca || a.int ? NOCA : BCTP.includes(o.tpl) ? '' : 'Only for a Tech-Priest') },
    'Auto-Ferric Supplication': { at: 'target', by: 'd', m: 's', if: () => (BCTP.includes((dOp(1) || {}).tpl) ? '' : 'Only for a Tech-Priest') },
    'Servile Surrogacy': { at: 'target', by: 'd', if: () => (!BCTP.includes((dOp(1) || {}).tpl) ? 'Only for a Tech-Priest' : isBlastNow() ? 'Not against Blast or Torrent' : atkSwap('Servile Surrogacy').length ? '' : 'No servitor left') },
  },
  SWAP: { 'Servile Surrogacy': { t: 'A servitor visible to and within 3" of', l: s => ownOps(s).filter(o => !BCTP.includes(o.tpl)) } },
  UACT: { bcta: [['bcos', 'Omniscanner']], bcsu: [['bcdc', 'Datacoronal Accumulator'], ['bcno', 'Network Override']], bcap: [['bcgo', 'Gaze of the Omnissiah']], bcbr: [['bcbh', 'Breach']], bcte: [['bcer', 'Expedient Repair']] },
  UTX: { bctp: 'Noospheric Network: after this activation another servitor performs Network Counteract. Once per activation, only with an APL stat of 2 or more.' },
  UAX: {
    bctp: { n: 'Transfer Power', near: 1, why: (a, o) => (aplOf(a.s, o) < 2 ? 'only with an APL stat of 2 or more' : ''), do: a => ((a.bcT = 1), 'after this activation another servitor performs Network Counteract') },
    bcos: markUa('bcom', 'Ceaseless against it'),
    bcgo: markUa('bcgz', 'Seek Light against it, not obscured'),
    bcdc: { do: a => (tmAskQ(a.s, 'bcdc', 'Datacoronal Accumulator'), 'count the markers') },
    bcno: {
      again: 1,
      why: a => ((a.bcO || []).length > 1 ? 'no more than twice in one activation' : ''),
      to: a => ownOps(a.s).filter(x => !BCTP.includes(x.tpl) && !(a.bcO || []).includes(x.id)),
      do: (a, o, x) => ((a.bcO = (a.bcO || []).concat(x.id)), opsAsk(a.s, 'Network Override', { cur: x.id }), x.name),
    },
    bcbh: { do: a => (((g().bcK = g().bcK || [0, 0])[a.s] = 1), mkNew(a.s, 'bcbk'), 'place the Breach marker') },
    bcer: { to: a => ownOps(a.s).filter(x => x.w < x.mw && x.mdTP !== g().tp), do: (a, o, x) => (d3Add(a, { k: 'bcer', d: 3, id: x.id, lab: `Expedient Repair: D3+3 for ${x.name}` }), x.name) },
  },
  MEDK: { bcte: { w: 1, noAp: 1, n: 'Mechanosuture Array' } },
  LASTACT: { 'Network Counteract': { team: 'battleclade', ploy: 1, live: 1, ord: 1, no: ['ua:bctp'], t: () => 'one free 1AP action, in which it moves no more than 2". Its order can change first.' } },
  OPSQ: {
    'Network Override': { t: 'What does it do?', max: 1, opts: (s, o) => [bcCan(s, o) && ['c', 'Network Counteract'], ['d', 'free Dash action']].filter(Boolean), do: (s, o, p, v) => (v === 'c' ? bcNet(s, o) : (posMove(o), 'free Dash action')) },
    'Covert Guises': { t: 'Up to D3 operatives wholly within your drop zone perform a free Reposition action that ends wholly within 3" of your drop zone.', d3: 1, do: (s, o) => (posMove(o), 'free Reposition action') },
    'System Exorcism': { t: 'Which operative? It is activated next.', max: 1, if: (s, o) => o.st === 'R', opts: (s, o) => Object.keys(o.ape || {}).map(k => [k, `Remove ${APE[k][0]} (−1 APL)`]).concat(o.scr > 0 ? [['scr', 'It can be activated again']] : [], [['x', 'Another effect (remove it by hand)']]), do: (s, o, p, v) => { if (v === 'scr') o.scr = 0; else if (v !== 'x') delete o.ape[v]; g().force = { s, id: o.id, n: 'System Exorcism' }; return 'one effect removed'; } },
    Omniscanner: { t: 'Which enemy operative, visible to the Technoarcheologist or within 8" of it?', who: 'foe', max: 1, if: (s, o) => !hasTok(o, 'bcom'), do: (s, o) => tokOn(o, 'bcom', 'Ceaseless against it') },
  },
  rules: [
    { n: 'Noospheric Possession', m: 'sf', r: 'a', ploy: 1, if: c => !!c.o && !BCTP.includes(c.o.tpl), self: ['bcap'], ask: 'it is within 6" of the Auto-Proxy or the Underseer', fx: { wr: { acc: 1 } } },
    { n: 'Noospheric Possession', m: 'f', r: 'd', ploy: 1, if: c => !!c.o && !BCTP.includes(c.o.tpl), self: ['bcap'], ask: 'it is within 6" of the Auto-Proxy or the Underseer', fx: { wr: { acc: 1 } } },
    { n: 'Duty of Reclamation', m: 'sf', r: 'ad', ploy: 1, ask: 'it contests an objective marker or one of your mission markers', fx: { rr: ['bcdr', 'one'] } },
    { n: 'Incantation of the Iron Soul', m: 'sf', r: 'ad', ploy: 1, if: c => !c.shoot || !!c.side, fx: { drn: ['Incantation of the Iron Soul', 3, 4] } },
    { n: 'Prioritised Acquisition', m: 'f', r: 'ad', ploy: 1, ask: 'it is within 3" of the selected marker', fx: { atk: 1, max: 4 } },
    { n: 'Auto-Ferric Supplication', m: 's', r: 'd', fp: 'atk', fx: { noprc: 1 } },
    { n: 'Electromantic Capacitors', m: 'f', r: 'ad', eq: 1, fx: { wr: { sho: 1 } } },
    { n: 'Electromantic Capacitors', m: 'f', r: 'd', eq: 1, fx: { wr: { sev: 1 } } },
    { n: 'Omniscanner', m: 's', r: 'a', if: c => hasTok(c.x, 'bcom'), fx: { wr: { cea: 1 } } },
    { n: 'Omniscanner', m: 'f', r: 'ad', if: c => hasTok(c.x, 'bcom'), fx: { wr: { cea: 1 } } },
    { n: 'Achillan Eye', m: 's', r: 'a', if: c => !!opTpl(c.s, 'bcap'), self: ['bcap'], ask: 'the target is visible to the Auto-Proxy, and that one is not within enemy control range', fx: { wr: { sat: 1 } } },
    { n: 'Gaze of the Omnissiah', m: 's', r: 'a', if: c => hasTok(c.x, 'bcgz'), fx: { wr: { seekl: 1 }, noobs: 1 } },
  ],
  gambits: [
    {
      k: 'bcsd', n: 'Seeker of Divine Arcana', op: ['bcta'], t: 'The Technoarcheologist performs one free action and/or changes its order. Without a marker it has to end Fall Back and Reposition within your drop zone or beside an objective or mission marker.',
      pick: () => [['s', 'Omniscanner'], ['r', 'Reposition or Fall Back'], ['p', 'Place or Pick Up Marker'], ['m', 'Mission action'], ['o', 'Only change its order']],
      do: (s, v) => {
        const o = opTpl(s, 'bcta');
        if (v === 'o') return bcOrd(o);
        if (v === 's') opsAsk(s, 'Omniscanner');
        if (v === 'r') posMove(o);
        tmAskQ(s, 'bcor', 'Seeker of Divine Arcana', { op: o.id });
        return { s: 'free Omniscanner', r: 'free Reposition or Fall Back', p: 'free Place or Pick Up Marker (enter the marker under Effects)', m: 'free mission action (enter its result in the tab of the operation)' }[v];
      },
    },
    { k: 'bccg', n: 'Covert Guises', tp: [1], if: s => eqHas(s, 'Covert Guises'), t: 'D3 operatives wholly within your drop zone perform a free Reposition that ends wholly within 3" of it.', lab: 'Select the operatives', do: s => (opsAsk(s, 'Covert Guises'), '') },
  ],
  btns: [
    { k: 'bcnw', n: 'Network Counteract', if: (a, o, s) => ownAct(a) && a.bcT === 1 && !a.atk && bcNext(s, o).length > 0, t: 'As the last thing in this activation: which servitor counteracts?', pick: (a, o, s) => opPick(bcNext(s, o)), do: (a, o, v, s) => { a.bcT = 2; return bcNet(s, opAt(s, v)); } },
    { k: 'bcca', n: 'Concealed Apparatus', op: ['bccs', 'bcgs'], per: 'battle', if: (a, o, s) => ownAct(a) && eqHas(s, 'Concealed Apparatus') && !a.bcW, lab: 'Concealed Apparatus: use another weapon of its datacard in this activation', do: a => ((a.bcW = 1), 'its other weapons can be selected') },
  ],
  hints: [{ n: 'Remote Access', if: a => fpOn(a, 'Remote Access'), t: 'one mission action with a marker within 4" that no enemy contests, or Operate Hatch with the access point within 4".' }],
  hooks: {
    uas: (s, o) => (isBc(s) && isTeamOp(o) && !BCTP.includes(o.tpl) && ownAct(g().act) && g().act.s === s && g().act.id == o.id ? [['bctp', 'Transfer Power']] : []),
    cost: (a, k) => (k === 'bctp' && onceLeft(a.s, 'Neurocyclic Reserve Cells') ? [0] : null),
    did: (a, o, k) => {
      if (k === 'ua:bctp' && onceLeft(a.s, 'Neurocyclic Reserve Cells')) onceSet(a.s, 'Neurocyclic Reserve Cells', 1);
    },
    ending: (a, o) => {
      if (!ownAct(a) || a.bcT !== 1 || a.bcE || !isBc(a.s) || !bcNext(a.s, o).length) return false;
      a.bcE = 1;
      toast('Network Counteract: select a servitor, or end the activation without it.');
      return true;
    },
    actWhy: a => (isBc(a.s) && ownAct(a) && a.bcT === 2 ? 'Network Counteract came last: the activation ends' : ''),
    wps: (s, o) => {
      const a = g() && g().act;
      if (!a || !a.bcW || a.s !== s || a.id != o.id) return [];
      return tplOf(s, o).wp.filter(x => x[1] === 'R' && !loWeapons(tplOf(s, o), o, tplOf(s, o).wp).includes(x));
    },
    d3: d3Hook({
      bcer: (a, x, r) => `Expedient Repair: ${x.name} regains ${heal(x, r + 3)} wounds`,
      bcdc: (a, x, r, q) => {
        if (r > q.m) return `Datacoronal Accumulator: ${r}, no CP`;
        g().cp[a.s]++;
        return `Datacoronal Accumulator: ${r}, 1CP gained`;
      },
    }),
    ...pendH({
      bcor: ynH('Does the Technoarcheologist also change its order?', p => `Yes: ${ORDN[opAt(p.s, p.op).order === 'E' ? 'C' : 'E']}`, 'No', (p, y) => y && log(`Technoarcheologist: ${bcOrd(opAt(p.s, p.op))}`)),
      bcdc: {
        h: (p, b) => `<h3 style="color:${col(p.s)}">Datacoronal Accumulator${nib('Datacoronal Accumulator', p.s)}</h3><h4 class="ask">How many objective markers do your operatives within 6" of the Underseer or the Auto-Proxy contest?</h4><div class="acts">${[0, 1, 2, 3].map(n => b(n, n > 2 ? '3 or more' : n)).join('')}</div>`,
        do: (p, v) => (+v ? d3Add(g().act, { k: 'bcdc', d: 3, m: +v, lab: `Datacoronal Accumulator: 1CP with ${v} or less` }) : log('Datacoronal Accumulator: no CP')),
      },
    }),
  },
});
/* ================= CODE ================= */
/* a.bcT = 1 Transfer Power is paid, 2 Network Counteract was performed;   a.bcO = operatives of Network Override;   a.bcW = Concealed Apparatus;   G.bcK[s] = 1: a Breach marker is placed;   o.ca = it has counteracted in this Turning Point */
const isBc = s => isT(s, 'battleclade') && !gbNpo(s);
const bcCan = (s, o) => !BCTP.includes(o.tpl) && !o.ca && aplOf(s, o) > 1;
const bcNext = (s, o) => ownOps(s).filter(x => x.id != o.id && bcCan(s, x));
function bcNet(s, x) {
  x.ca = true;
  tmFree(s, x, 'Network Counteract', {});
  g().act.ok = 0;
  return `${x.name} counteracts`;
}
function bcOrd(o) {
  o.order = o.order === 'E' ? 'C' : 'E';
  return `order changed to ${ORDN[o.order]}`;
}

/* teams/exodite-dragon-masters: Exodite Dragon Masters: datacards, ploys, equipment; Sprint and Turn, SPEED, reserve and two activations of MOUNTED operatives, upgrades */
const EDMO = ['edcl', 'edle', 'edst'],
  EDFT = '^(drakesteed )?fangs';
/* upgrades of the three MOUNTED operatives, up to two of each list: [name, text] */
const EDUP = {
  edcl: [
    ['Moonsong Cull', 'Once in each of its activations, right after a Sprint forwards and a Fight in which it incapacitated the enemy operative, and no longer within enemy control range: a free Sprint forwards with the distance that is left, without a pivot. Its SPEED counts both together.'],
    ['Spectral Nimbus', 'Once per Turning Point, when it fights or retaliates, after your opponent has rolled the attack dice and before re-rolls: only results of 6 can be critical successes for your opponent.'],
    ['Focused Reflection', 'When it is shot at from within 6" and you block with critical saves, the enemy operative suffers 1 damage for each of them after the action.'],
    ['Speartip of the Clan', 'When it fights: with SPEED 4+ its first normal strike inflicts 1 more damage, with SPEED 7+ the melee weapons of its datacard have +1 Normal Dmg.'],
    ['Bladed Stance', 'When it fights or retaliates with its moonblades you can use one success to block before the normal order.'],
  ],
  edle: [
    ['Nomad Executioner', 'It can perform the Shoot action during its Sprint and then use the rest of the distance. For this shot it still has the SPEED from before the Sprint: enter Shoot first, then Sprint.'],
    ['Elusive Phantasm', 'At the end of each Firefight phase, not within enemy control range: a free Sprint or Turn of no more than 3", if it has movement left. Its SPEED does not change.'],
    ['Fated Shot', 'Once per Turning Point, when it shoots with its long rifle: either the target cannot be obscured, or your other operatives within control range of an enemy operative do not prevent it from being a valid target.'],
    ['Nexus Sentinel', 'Once per Turning Point it can perform the Guard action in every killzone if it has SPEED 3-. Its point-blank shots on Guard have no worse Hit stat.'],
    ['Gloaming Mantle', 'When it is shot at from more than 8" away: without a cover save one defence dice is a normal success without rolling, otherwise one cover save counts as critical.'],
  ],
  edst: [
    ['Wails of the World', '1AP, PSYCHIC, once per Turning Point, not within enemy control range. An enemy operative visible to it and each other one within 2" of that one: −2" Move until the end of its next activation (not cumulative with being injured), and a roll of 2D3: the difference between the result and its new Move stat is inflicted as damage. Not for MOUNTED operatives.'],
    ['Cleansing of the Pale Moon', '1AP, PSYCHIC, not within enemy control range. Remove one effect or change of a stat that your opponent has caused from one of your operatives visible to it (no lost wounds, not being injured).'],
    ['Sow the Seeds', 'Once per Turning Point, in its activation: select an objective marker that it controls. It contests this marker with an APL of 1 from any distance and controls it for mission actions and VP, until an enemy operative controls the marker, it is incapacitated or uses this rule again.'],
    ['Wind’s Grace', '1AP, PSYCHIC, once per Turning Point, not within enemy control range. The SPEED of one of your operatives visible to it is one level higher until its first activation in the next Turning Point.'],
    ['Earthen Wrath', 'It has a ranged weapon: 4 Atk, 3+, 4/3 Dmg, Devastating 2, Saturate, and Lethal 5+ against a target in cover.'],
  ],
};
const EDUN = { edcl: 'Clanblade', edle: 'Leystalker', edst: 'Stonesinger' };
addTeam('exodite-dragon-masters', {
  ctl: [{ n: 'Sow the Seeds', if: s => ctlOps(s, ['edst']).some(o => hasTok(o, 'edse')), sel: 1, far: 1 }],
  brief: 1,
  data: {
    arch: ['Recon', 'Seek & Destroy'],
    about: 'Three riders on drakesteeds and two Drakolithes. The riders come from reserve, are activated twice per Turning Point and are harder to hit at high speed.',
    size: 5,
    sel: 'Always the same operatives: Clanblade, Leystalker, Stonesinger and 2 Drakolithes. Each rider has up to two of its five upgrades.',
    min: { eddr: 2 },
    ops: [
      {
        k: 'edcl', n: 'Dragon Master Clanblade', apl: 4, mv: 12, sv: 3, w: 24, base: '75x42', lead: 1, must: 1, wp: [['Solar carbine', 'R', 4, 3, 3, 3, 'Devastating 1'], ['Drakesteed fangs & talons', 'M', 6, 3, 3, 5, 'Brutal'], ['Moonblades', 'M', 5, 3, 4, 6, 'Lethal 5+']],
        ab: [['Scaleshield', 'When it is shot at and no attack dice are critical successes, Piercing is 1 lower.'], ['Clanblade Upgrades', 'Up to two different upgrades for the battle.']],
      },
      {
        k: 'edle', n: 'Dragon Master Leystalker', apl: 4, mv: 12, sv: 3, w: 24, base: '75x42', must: 1, wp: [['Long rifle (mobile)', 'R', 4, 3, 3, 3, 'Devastating 1'], ['Long rifle (stationary)', 'R', 4, 2, 3, 3, 'Devastating 3, Aimed'], ['Drakesteed fangs & talons', 'M', 6, 3, 3, 5, 'Brutal'], ['Hunting blade', 'M', 3, 3, 3, 5, 'Lethal 5+']],
        ab: [['Implacable Darkscale', 'Being injured does not change the Hit stat of its drakesteed fangs & talons.'], ['Leystalker Upgrades', 'Up to two different upgrades for the battle.']],
      },
      {
        k: 'edst', n: 'Dragon Master Stonesinger', apl: 4, mv: 12, sv: 3, w: 24, base: '75x42', must: 1, wp: [['Solar carbine', 'R', 4, 3, 3, 3, 'Devastating 1'], ['Venomcrest spit', 'R', 4, 3, 3, 4, 'Range 8", Severe, Torrent 2"'], ['Drakesteed fangs & talons', 'M', 6, 3, 3, 5, 'Brutal'], ['Stone stave', 'M', 4, 3, 3, 5, 'PSYCHIC, Lethal 5+, Shock, Stun']],
        ab: [['Song of Renewal (1AP)', 'PSYCHIC. One of your operatives visible to it regains up to 2D3 lost wounds, or each of your operatives regains up to D3. Once per Turning Point, not within enemy control range.'], ['Stonesinger Upgrades', 'Up to two different upgrades for the battle.']],
      },
      {
        k: 'eddr', solo: 1, n: 'Drakolithe', apl: 2, mv: 8, sv: 5, w: 7, base: 32, must: 1, multi: 2, wp: [['Fangs & talons', 'M', 4, 3, 3, 4, 'Rending']],
        ab: [
          ['Preternatural Evasion', 'After a Charge, Fall Back or Reposition it has SPEED 4+ if it ends more than 2" from where it was, or SPEED 7+ if more than 5". It goes back to SPEED 3- at the end of an activation in which it has not gained SPEED.'],
          ['Beast', 'It can only perform Charge, Dash, Fall Back, Fight, Guard and Reposition, and Pick Up Marker, Place Marker and mission actions while your Leystalker is in play. It cannot use weapons that are not on its datacard.'],
        ],
      },
    ],
    fac: [
      ['Drakesteed Agility', 'MOUNTED operatives use Sprint and Turn instead of Charge, Dash, Fall Back and Reposition. For the rules of others Sprint counts as Reposition and Turn as Dash, or both as Charge if it ends within enemy control range. That is not possible with a Conceal order, and neither of them when counteracting.'],
      ['Sprint', '0AP. Straight forwards or backwards in full inches, up to 9" forwards or 3" backwards per activation and 12" per Turning Point, with one pivot of up to 45° before or after one of the parts. It moves through operatives and through terrain less than 2" tall, and does not climb.'],
      ['Turn', '1AP. A pivot of up to 45°.'],
      ['Draconic Cavalry Tactics', 'Only the Drakolithes are set up before the battle. In the first Firefight phase each MOUNTED operative is set up at your killzone edge when it is activated, which counts as Turn. MOUNTED operatives are activated twice per Turning Point, with no more than 3AP each time and no more than their APL stat together. Light, low and not wholly intervening terrain gives them no cover and does not obscure them. When they fight, their control range can be 1" horizontally and 4" vertically.'],
      ['Mercurial Speed', 'Every operative has a SPEED: 3-, 4+ or 7+. A MOUNTED operative has the SPEED of the inches of its last Sprint forwards, and 3- after a Sprint backwards or an activation without Sprint. When it is shot at, one defence dice is a normal success without rolling with SPEED 4+, a critical one with SPEED 7+.'],
      ...Object.keys(EDUP).flatMap(k => EDUP[k].map(x => [x[0], `${EDUN[k]} upgrade. ${x[1]}`])),
    ],
    ploys: [
      ['Wind-swift Precision', 'S', 'Ranged weapons of your operatives with SPEED 4+ or more have Balanced.'],
      ['Draconic Fury', 'S', 'When your operatives fight, their melee weapons have Balanced with SPEED 4+, or Ceaseless with SPEED 7+.'],
      ['Sinuous Flux', 'S', 'Your opponent cannot re-roll attack dice when shooting one of your operatives with SPEED 4+ or more from more than 6" away.'],
      ['Ride Them Down', 'S', 'Once in each activation of a MOUNTED operative, at the end of a Sprint of 4" or more: 1 damage to an enemy operative within its control range, or D3 if it was 7" or more or if it is the Clanblade.'],
      ['Survivalist Spirit', 'F', 'Being injured does not change the stats of its weapons until the start of its next activation.', 'In the activation or counteraction of a MOUNTED operative, before or after an action.'],
      ['Leap', 'F', 'Instead of moving it is set up again within 1" horizontally of its place, not measured through terrain more than 2" tall and not on high Vantage terrain. This counts as 4" of its movement, and it has SPEED 3-.', 'When a MOUNTED operative performs the Sprint action.'],
      ['Feral Hunger', 'F', 'Re-roll any of your attack dice.', 'After rolling your attack dice, when one of your operatives fights a wounded enemy operative with fangs & talons.'],
      ['Riding Mastery', 'F', 'During this Sprint it can perform Pick Up Marker, Place Marker or a mission action, and then use the rest of the distance.', 'When a MOUNTED operative performs the Sprint action in its activation.'],
    ],
    eq: [
      ['Dragonscale Mesh', 'Once per Turning Point, when a MOUNTED operative is shot at, one normal save counts as critical.', { tp: 1 }],
      ['Clan Talismans', 'Once per Turning Point, when a MOUNTED operative shoots, fights or retaliates and you have rolled two or more fails: one is discarded and another one becomes a normal success.', { tp: 1, seal: 1 }],
      ['Lileathan Crystal Matrices', 'Once per Turning Point, when one of your operatives shoots with a solar carbine or long rifle: Piercing 1 until the end of this activation.'],
      ['Spirit Stones', 'You gain 1CP when a MOUNTED operative of yours is incapacitated.'],
    ],
  },
  tokens: [
    { k: 'edsp', n: 'Mercurial Speed', t: 'With SPEED 4+ one defence dice is a normal success without rolling, with SPEED 7+ a critical one.', sym: 'move', col: '#7fd6ff', on: 'own', c: 'R', lv: ['3-', '4+', '7+'], get: (s, o) => edS(o) },
    { k: 'edrs', f: 'away', n: 'In reserve', t: 'It is not in the killzone. It is set up at your killzone edge when it is activated in the first Turning Point.', sym: 'dig', col: '#c9d6e0', on: 'own', op: EDMO, c: 'R', get: (s, o) => (o.away ? 1 : 0) },
    { k: 'eda2', n: 'Draconic Cavalry Tactics', t: 'It was activated once in this Turning Point and is activated a second time.', sym: 'II', col: '#ffd34d', on: 'own', op: EDMO, c: 'R', get: (s, o) => (o.st === 'R' && edAp(o) > 0 ? 1 : 0) },
    { k: 'edwg', n: 'Wind’s Grace', t: 'Its SPEED is one level higher until the first activation of the Stonesinger in the next Turning Point.', sym: 'wing', col: '#8fe08a', on: 'own', c: 'R', get: (s, o) => (edWg(o) ? 1 : 0) },
    { k: 'edww', n: 'Wails of the World', t: '−2" Move until the end of its next activation, not cumulative with being injured.', sym: 'voice', col: '#c79bff', on: 'foe', bad: 1, c: 'R' },
    { k: 'edsv', n: 'Survivalist Spirit', t: 'Being injured does not change the stats of its weapons until the start of its next activation.', sym: 'star', col: '#ffb35a', on: 'own', op: EDMO, act: 1, c: 'F' },
    { k: 'edse', n: 'Sow the Seeds', t: 'It controls an objective marker of its choice from any distance until an enemy operative controls that marker.', sym: 'fang', col: '#8fe08a', on: 'own', op: ['edst'], c: 'R' },
    eqTok('eddm', 'Dragonscale Mesh', 'shield', '#7fe0a0'),
  ],
  MOM: {
    'Survivalist Spirit': { at: 'act', if: (a, o) => (EDMO.includes(o.tpl) ? '' : 'Only for MOUNTED operatives') },
    Leap: { at: 'act', keep: 1, if: (a, o) => (a.ca || a.int ? NOCA : !EDMO.includes(o.tpl) ? 'Only for MOUNTED operatives' : didAct(a, 'ua:edsp') ? 'Before its Sprint' : '') },
    'Riding Mastery': { at: 'act', keep: 1, if: (a, o) => (a.ca || a.int ? NOCA : !EDMO.includes(o.tpl) ? 'Only for MOUNTED operatives' : '') },
    'Feral Hunger': { at: 'roll', by: 'a', m: 'f', bar: 1, if: () => (edHun() ? '' : 'Only with fangs & talons against a wounded enemy operative') },
  },
  RRPLOY: { 'Feral Hunger': ['edfh', 'exodite-dragon-masters', m => m === 'f' && edHun()] },
  XR: { Aimed: 'Not in an activation in which it has moved more than 3", and it cannot move more than 3" in an activation in which it has used this weapon. Guard stays possible.', 'Earthen Wrath': 'Lethal 5+ if the target is in cover.' },
  UACT: { edst: [['edso', 'Song of Renewal'], ['edsa', 'Song of Renewal: everyone']] },
  UACTT: [['edsp', 'Sprint'], ['edtu', 'Turn']],
  UAC: { edsp: 0 },
  UTX: { edsp: 'Straight forwards (up to 9") or backwards (up to 3"), with one pivot of up to 45°. No more than 12" per Turning Point.', edtu: 'A pivot of up to 45°.', edsa: 'Each of your operatives regains up to D3 lost wounds. Once per Turning Point together with the other form of the action, not within enemy control range.', edwa: EDUP.edst[0][1], edcm: EDUP.edst[1][1], edwi: EDUP.edst[3][1], edgu: EDUP.edle[3][1] },
  UAX: {
    edsp: { on: (s, o) => EDMO.includes(o.tpl), near: 1, why: (a, o) => (a.ca || a.int ? 'not when counteracting' : ''), do: (a, o) => (edAsk(a, o), '') },
    edtu: { on: (s, o) => EDMO.includes(o.tpl), near: 1, why: a => (a.ca || a.int ? 'not when counteracting' : ''), do: (a, o) => (tmAskQ(a.s, 'edtu', 'Turn', { id: o.id }), 'pivot of up to 45°') },
    edso: { why: a => (onceTP(a.s, 'edso') === g().tp ? 'only once per Turning Point' : ''), to: a => ownOps(a.s).filter(x => x.w < x.mw), do: (a, o, x) => (onceDo(a.s, 'edso'), d3Add(a, { k: 'edso', d: 3, n: 2, id: x.id, lab: `Song of Renewal: 2D3 for ${x.name}` }), x.name) },
    edsa: { why: a => (onceTP(a.s, 'edso') === g().tp ? 'only once per Turning Point' : !ownOps(a.s).some(x => x.w < x.mw) ? 'nobody has lost wounds' : ''), do: a => (onceDo(a.s, 'edso'), ownOps(a.s).filter(x => x.w < x.mw && !x.away).forEach(x => d3Add(a, { k: 'edso', d: 3, id: x.id, lab: `Song of Renewal: D3 for ${x.name}` })), 'everyone regains D3 wounds') },
    edwa: { why: a => (onceTP(a.s, 'edwa') === g().tp ? 'only once per Turning Point' : ''), do: (a, o) => (onceDo(a.s, 'edwa'), harmAsk('edwa', a.s, o), '') },
    edcm: { to: a => ownOps(a.s), do: (a, o, x) => { const t = (x.tok || {}).poison; if (t) tokGive(x, 'poison', 0); return `${x.name}: one effect of the opponent ${t ? 'is removed (Poison)' : 'is removed. Take it back by hand on its card'}`; } },
    edwi: { why: a => (onceTP(a.s, 'edwi') === g().tp ? 'only once per Turning Point' : ''), to: a => ownOps(a.s), do: (a, o, x) => (onceDo(a.s, 'edwi'), ((g().edW = (g().edW || [0, 0]).slice())[a.s] = { id: x.id, by: o.id, tp: g().tp }), `${x.name}: SPEED one level higher`) },
    edgu: { why: (a, o) => (onceTP(a.s, 'edgu') === g().tp ? 'only once per Turning Point' : edS(o) ? 'only with SPEED 3-' : UAX.grd.why(a, o)), do: (a, o) => (onceDo(a.s, 'edgu'), UAX.grd.do(a, o)) },
  },
  HARM: {
    edr1: { n: 'Ride Them Down', i: 'tp|exodite-dragon-masters|Ride Them Down', t: 'One enemy operative within its control range suffers 1 damage.', who: 'foe', p: 1 },
    edr3: { n: 'Ride Them Down, D3', i: 'tp|exodite-dragon-masters|Ride Them Down', t: 'One enemy operative within its control range suffers D3 damage.', who: 'foe', d: 3 },
    edwa: { n: 'Wails of the World', i: 'tr|exodite-dragon-masters|Wails of the World', t: 'The selected enemy operative and each other one within 2" of it have −2" Move and roll 2D3: the difference to the new Move stat is the damage. Not for MOUNTED operatives.', who: 'foe', many: 1, d: 3, dn: () => 2, no: 'Cancel', lab: (p, o) => `${o.name}: 2D3 against its Move stat`, hit: (p, s, o, r) => { if (EDMO.includes(o.tpl)) return 'MOUNTED: no effect'; tokGive(o, 'edww'); const n = Math.abs(r - edMv(s, o)); if (n) harmDmg(s, o, n, 'Wails of the World'); return `2D3 = ${r}, Move ${edMv(s, o)}": ${n} damage${o.inc ? ', incapacitated' : ''}`; } },
  },
  FREEFX: { 'Mercurial Speed': { 'SPEED 4+': [['s', 'd', { as1: 1 }]], 'SPEED 7+': [['s', 'd', { as1: 2 }]] }, 'Draconic Fury': { 'SPEED 4+': [['f', 'a', { wr: { bal: 1 } }]], 'SPEED 7+': [['f', 'a', { wr: { cea: 1 } }]] }, 'Speartip of the Clan': { 'SPEED 4+': [['f', 'a', { fn1: 1 }]], 'SPEED 7+': [['f', 'a', { dmg: [1, 0] }]] } },
  rules: [
    { n: 'Mercurial Speed', m: 's', r: 'd', if: c => edS(c.o) > 0, fx: c => ({ as1: edS(c.o) }) },
    { n: 'Wind-swift Precision', m: 's', r: 'a', ploy: 1, if: c => edS(c.o) > 0, fx: { wr: { bal: 1 } } },
    { n: 'Draconic Fury', m: 'f', r: 'a', ploy: 1, if: c => edS(c.o) > 0, fx: c => ({ wr: edS(c.o) > 1 ? { cea: 1 } : { bal: 1 } }) },
    { n: 'Sinuous Flux', m: 's', r: 'd', ploy: 1, if: c => edS(c.o) > 0, ask: 'the enemy operative is more than 6" away', fx: { norr: 1 } },
    { n: 'Survivalist Spirit', m: 's', r: 'a', if: c => hasTok(c.o, 'edsv'), fx: { noinj: 1 } },
    { n: 'Survivalist Spirit', m: 'f', r: 'ad', if: c => hasTok(c.o, 'edsv'), fx: { noinj: 1 } },
    { n: 'Implacable Darkscale', m: 'f', r: 'ad', op: ['edle'], wp: EDFT, fx: { noinj: 1 } },
    { n: 'Scaleshield', m: 's', r: 'd', op: ['edcl'], if: c => !!(c.xw.r.prc || c.xw.r.prcc) && noCrit(), fx: { prcm: 1 } },
    { n: 'Lileathan Crystal Matrices', m: 's', r: 'a', wp: '^(solar carbine|long rifle)', if: c => !!c.a && c.a.edLc === c.w.n, fx: { wr: { prc: 1 } } },
    { n: 'Lileathan Crystal Matrices', k: 'edlc', m: 's', r: 'a', eq: 1, per: 'tp', wp: '^(solar carbine|long rifle)', if: c => !(c.a && c.a.edLc), ask: 'use it: Piercing 1 until the end of the activation', fx: { wr: { prc: 1 } }, on: c => c.a && (c.a.edLc = c.w.n) },
    { n: 'Spectral Nimbus', m: 'f', r: 'ad', if: c => !!dFx('ednb' + c.side), fx: { only6: 1 } },
    { n: 'Speartip of the Clan', m: 'f', r: 'a', if: c => edU(c.s, c.o, 'Speartip of the Clan') && edS(c.o) > 0 && onCard(c), fx: c => (edS(c.o) > 1 ? { dmg: [1, 0] } : { fn1: 1 }) },
    { n: 'Bladed Stance', m: 'f', r: 'ad', wp: '^moonblades', if: c => edU(c.s, c.o, 'Bladed Stance'), fx: { bs: 1 } },
    { n: 'Fated Shot', k: 'edfs', m: 's', r: 'a', per: 'tp', wp: '^long rifle', if: c => edU(c.s, c.o, 'Fated Shot'), vars: [['o', 'the target cannot be obscured', { noobs: 1 }], ['c', 'your operatives within its control range do not prevent it', {}]] },
    { n: 'Gloaming Mantle', m: 's', r: 'd', if: c => edU(c.s, c.o, 'Gloaming Mantle'), ask: 'the enemy operative is more than 8" away', fx: { nc1: 1, edgm: 1 } },
    { n: 'Earthen Wrath', m: 's', r: 'a', wp: '^earthen wrath', if: c => inCover(c), fx: { wr: { leth: 5 } } },
  ],
  btns: [
    { k: 'edrt', n: 'Ride Them Down', op: EDMO, if: (a, o, s) => ownAct(a) && ployOn(s, 'Ride Them Down') && !a.atk && (a.edM || 0) > 0 && a.cr === 1 && (a.acts[a.acts.length - 1] || [])[0] === 'ua:edsp', lab: a => `Ride Them Down: ${edR3(a) ? 'D3' : '1'} damage to an enemy operative within its control range`, do: (a, o, v, s) => (harmAsk(edR3(a) ? 'edr3' : 'edr1', s, o), '') },
    { k: 'edmc', n: 'Moonsong Cull', op: ['edcl'], if: (a, o, s) => ownAct(a) && !a.atk && edU(s, o, 'Moonsong Cull') && a.edK && a.acts.length > 1 && a.acts[a.acts.length - 1][0] === 'fgt' && a.acts[a.acts.length - 2][0] === 'ua:edsp', lab: 'Moonsong Cull: free Sprint forwards with the rest of the distance', do: (a, o) => (posMove(o), edAsk(a, o, 1), 'free Sprint forwards') },
    { k: 'edsw', n: 'Sow the Seeds', op: ['edst'], per: 'tp', if: (a, o, s) => ownAct(a) && !a.atk && edU(s, o, 'Sow the Seeds'), lab: 'Sow the Seeds: an objective marker that it controls', do: (a, o) => tokOn(o, 'edse', 'it controls the marker from any distance') },
  ],
  hints: [
    { n: 'Draconic Cavalry Tactics', op: EDMO, if: a => ownAct(a), t: (a, o) => (edAp(o) ? `second activation: ${Math.floor(edAp(o))}AP already spent.` : 'first of two activations, no more than 3AP. Both together no more than its APL stat and 12" of movement.') },
    { n: 'Upgrades', op: EDMO, if: (a, o, s) => EDUP[o.tpl].some(x => edU(s, o, x[0])), t: (a, o, s) => EDUP[o.tpl].filter(x => edU(s, o, x[0])).map(x => x[0]).join(' and ') + '.' },
    { n: 'Nomad Executioner', op: ['edle'], if: (a, o, s) => ownAct(a) && edU(s, o, 'Nomad Executioner') && !didAct(a, 'ua:edsp'), t: 'it can shoot during its Sprint: enter Shoot first, then Sprint.' },
  ],
  hooks: kits(
    talisman(s => isEd(s) && EDMO.includes((dOp(1) || {}).tpl), 'Dragonscale Mesh', 'eddm'),
    {
      sel: i => (isT(i, 'exodite-dragon-masters') ? EDMO.map(k => `<h3>${EDUN[k]} Upgrades</h3>${[0, 1].map(n => ruleSel([['None', '']].concat(EDUP[k].filter(x => x[0] !== edY(i, k, 1 - n)).map(x => [x[0], nib(x[0], i)])), edY(i, k, n) || 'None', `data-fr="y:${k}${n}" data-i="${i}"`, `${n ? 'Second' : 'First'} upgrade`)).join('')}`).join('') : ''),
      deploy: () => [0, 1].filter(isEd).forEach(s => {
        g().ops[s].filter(o => EDMO.includes(o.tpl)).forEach(o => {
          o.away = 'in reserve';
          delete o.at;
        });
        log(`${pname(s)}: the MOUNTED operatives are in reserve`);
      }),
      ask: (a, o) => (o.away && isEd(a.s) && !a.ca ? { pre: 1, w: 'First it is set up.', h: `<div class="box"><h3>${esc(o.name)}: set up${nib('Draconic Cavalry Tactics', a.s)}</h3><p class="sm">On the killzone floor, its base touching your killzone edge. This counts as the Turn action (1AP).</p><div class="acts"><button data-a="f:edin" data-v="E">With an Engage order</button><button data-a="f:edin" data-v="C">With a Conceal order</button></div></div>` } : null),
      wps: (s, o) => (edU(s, o, 'Earthen Wrath') ? [['Earthen Wrath', 'R', 4, 3, 4, 3, 'Devastating 2, Saturate, Earthen Wrath*']] : []),
      wpWhy: (a, o, x) => (o.tpl === 'eddr' && !new RegExp(EDFT, 'i').test(x[0]) ? 'Beast' : o.tpl === 'edle' && /stationary/.test(x[0]) && ownAct(a) && (a.edM || 0) > 0 ? 'Aimed: it has moved more than 3"' : ''),
      uas: (s, o) => [edU(s, o, 'Wails of the World') && ['edwa', 'Wails of the World'], edU(s, o, 'Cleansing of the Pale Moon') && ['edcm', 'Cleansing of the Pale Moon'], edU(s, o, 'Wind’s Grace') && ['edwi', 'Wind’s Grace'], edU(s, o, 'Nexus Sentinel') && ['edgu', 'Guard']].filter(Boolean),
      actWhy: (a, o, k) => {
        if (!isEd(a.s)) return '';
        if (EDMO.includes(o.tpl) && /^(rep|dash|fb|chg)$/.test(k)) return 'Drakesteed Agility: Sprint and Turn instead';
        if (o.tpl !== 'eddr' || /^(chg|dash|fb|fgt|door|guard|rep)$/.test(k)) return '';
        return !MISK.test(k) ? 'Beast: it cannot perform this action' : opTpl(a.s, 'edle') ? '' : 'Beast: only while the Leystalker is in play';
      },
      did: (a, o, k) => {
        if (isEd(a.s) && o.tpl === 'eddr' && /^(chg|fb|rep)$/.test(k)) tmAskQ(a.s, 'eddk', 'Preternatural Evasion', { id: o.id });
      },
      start: (a, o) => {
        const W = (g().edW || [])[a.s];
        if (ownAct(a) && isEd(a.s) && W && W.by === o.id && W.tp < g().tp) g().edW[a.s] = 0;
      },
      aplMax: (a, o) => (EDMO.includes(o.tpl) && isEd(a.s) && ownAct(a) ? [edAp(o) ? Math.max(0, Math.min(3, o.apl - Math.floor(edAp(o)))) : 3] : null),
      acted: o => {
        const a = g().act;
        if (!a || a.id != o.id || a.ca || !isEd(a.s) || !isTeamOp(o)) return;
        if (!a.edG) o.edV = 0;
        if (!EDMO.includes(o.tpl)) return;
        const n = edAp(o),
          ap = Math.floor(n) + actAP();
        o.edP = [g().tp, Math.max(ap, 0.1)];
        if (!n && !o.inc) {
          o.st = 'R';
          log(`${o.name}: it stays ready for its second activation (${Math.max(0, o.apl - ap)}AP left)`);
        }
      },
      ended: (a, o) => {
        if (hasTok(o, 'edww') && !a.ca && !a.int) tokGive(o, 'edww', 0);
      },
      mvDn: (s, o) => (hasTok(o, 'edww') && !isInj(o) ? [['Wails of the World', 2]] : []),
      cond: c => (D().mode === 'shoot' && isEd(D().ds) && EDMO.includes((dOp(1) || {}).tpl) && c.cover === 'light' ? Object.assign({}, c, { cover: 'none', cvw: ['Draconic Cavalry Tactics', 'Light terrain gives it no cover'] }) : null),
      saves: (cs, cc) => (cs && rVal(1, 'edgm') ? { cs: cs - 1, cc: cc + 1, l: ['Gloaming Mantle', 'One cover save counts as critical'] } : null),
      eqNo: (k, o) => k === 'seal' && !!o && o.tpl === 'eddr',
      react: t => (t.st === 'roll' && D().mode === 'fight' ? [0, 1].map(i => [i, i ? D().ds : D().as]).filter(([i, s]) => edU(s, dOp(i), 'Spectral Nimbus') && onceTP(s, 'ednb') !== g().tp).map(([i, s]) => ({ s, n: 'Spectral Nimbus', h: `<h3>${esc(pname(s))}: use Spectral Nimbus?${nib('Spectral Nimbus', s)}</h3><p class="sm">Only results of 6 are critical successes for your opponent in this fight.</p><div class="row"><button class="pri" data-a="f:ednb" data-s="${s}" data-v="${i}">Use Spectral Nimbus</button></div>` })) : []),
      click: (x, b) => {
        const a = g() && g().act;
        if (x === 'ednb') {
          const s = +b.dataset.s;
          if (!atkNow() || !isEd(s)) return false;
          push();
          onceDo(s, 'ednb');
          (D().fx = D().fx || {})['ednb' + b.dataset.v] = 1;
          return true;
        }
        const o = x === 'edin' && a && actOp();
        if (!o || !o.away) return false;
        push();
        delete o.away;
        o.order = b.dataset.v;
        Object.assign(a, { ok: 1, cr: 0 });
        actAdd('ua:edtu', 1, 'Turn (set up)');
        a.acts[a.acts.length - 1][3] = 1;
        log(`${o.name} is set up at the killzone edge`);
        return true;
      },
      ploy: (s, n, back) => {
        const o = actOp();
        if (isEd(s) && n === 'Survivalist Spirit' && o) tokGive(o, 'edsv', back ? 0 : 1);
      },
      shot: (att, o, as, ds, A, X) => {
        const n = X.k.filter(k => k === 'c').length;
        if (n && A.C + A.N && isEd(ds) && as !== ds && edU(ds, o, 'Focused Reflection') && att) tmAskQ(ds, 'edfr', 'Focused Reflection', { f: [as, att.id], num: Math.min(n, A.C + A.N) });
      },
      inc: (s, o) => {
        if (isEd(s) && EDMO.includes(o.tpl) && eqHas(s, 'Spirit Stones')) {
          g().cp[s]++;
          log(`${pname(s)}: Spirit Stones, 1CP gained`);
        }
        const [f, x] = killer(s, o) || [];
        if (f != null && f !== s && isEd(f) && x && g().act && g().act.id == x.id && D().mode === 'fight') g().act.edK = 1;
      },
      endtp: () => [0, 1].forEach(s => { const o = isEd(s) && opTpl(s, 'edle'); if (o && edU(s, o, 'Elusive Phantasm')) log(`${o.name}: Elusive Phantasm, a free Sprint or Turn of no more than 3" now, if it is not within enemy control range`); }),
      d3: d3Hook({ edso: (a, x, r) => `Song of Renewal: ${x.name} regains ${heal(x, r)} wounds` }),
      ...pendH({
        edsp: {
          h: (p, b) => {
            const o = opAt(p.s, p.id),
              lp = fpOn(g().act, 'Leap'),
              slow = !p.mc && (lp || g().act.acts.some(x => /stationary/.test(x[6] || '')));
            return `<h3 style="color:${col(p.s)}">${esc(o.name)}: ${p.mc ? 'both Sprints together' : lp ? 'Leap' : 'Sprint'}${nib(lp ? 'Leap' : 'Sprint', p.s)}</h3><h4 class="ask">${slow ? 'Where does it end?' : 'How far forwards, and where does it end?'}</h4>${[[0, lp ? 'Leap, SPEED 3-' : slow ? 'No more than 3"' : 'Less than 4", or backwards'], [1, '4" to 6"'], [2, '7" or more']].slice(0, slow ? 1 : 3).map(([v, t]) => `<div class="acts">${b(v + 'n', `${t}: away from enemy operatives`)}${o.order === 'E' ? b(v + 'c', `${t}: within enemy control range`) : ''}</div>`).join('')}`;
          },
          do: (p, v) => {
            const a = g().act,
              o = opAt(p.s, p.id);
            o.edV = +v[0];
            a.edM = +v[0];
            a.edG = 1;
            a.cr = v[1] === 'c' ? 1 : 0;
            log(`${o.name}: SPEED ${['3-', '4+', '7+'][+v[0]]}${v[1] === 'c' ? ', within enemy control range' : ''}`);
          },
        },
        edtu: ynH(() => 'Is it within control range of an enemy operative after the pivot?', 'Yes', 'No', (p, y) => (g().act.cr = y ? 1 : 0)),
        eddk: {
          h: (p, b) => `<h3 style="color:${col(p.s)}">Preternatural Evasion${nib(p.n, p.s)}</h3><h4 class="ask">How far is ${esc(opAt(p.s, p.id).name)} from where it was?</h4><div class="acts">${b(0, 'No more than 2"')}${b(1, 'More than 2": SPEED 4+')}${b(2, 'More than 5": SPEED 7+')}</div>`,
          do: (p, v) => {
            const o = opAt(p.s, p.id);
            if (!+v) return;
            o.edV = +v;
            if (g().act) g().act.edG = 1;
            log(`${o.name}: SPEED ${['3-', '4+', '7+'][+v]}`);
          },
        },
        edfr: ynH(p => 'Was the enemy operative within 6" of the Clanblade?', p => `Yes: ${p.num} damage to it`, 'No', (p, y) => { const o = y && opAt(...p.f); if (o && !o.inc) harmDmg(p.f[0], o, p.num, 'Focused Reflection'); }),
      }),
    },
  ),
});
/* ================= CODE ================= */
/* o.edV = SPEED (0 = 3-, 1 = 4+, 2 = 7+);   o.edP = [Turning Point, AP spent in its first activation, at least 0.1];   o.away = 'in reserve';   a.edM = SPEED of its Sprint in this activation;   a.edG = it has gained its SPEED in this activation;
   G.edW[s] = { id, by, tp } Wind's Grace;   S.cfg.p[i].y.edcl0, edcl1 ... = upgrades;   a.edLc = weapon with Crystal Matrices;   a.edK = it has incapacitated an enemy operative in a fight */
const isEd = s => isT(s, 'exodite-dragon-masters') && !gbNpo(s);
const edY = (i, k, n) => { const v = (S.cfg.p[i].y || {})[k + n]; return v && v !== 'None' ? v : ''; };
const edU = (s, o, n) => !!o && isEd(s) && EDMO.includes(o.tpl) && [0, 1].some(i => edY(s, o.tpl, i) === n);
const edAp = o => (o.edP && o.edP[0] === g().tp ? o.edP[1] : 0);
const edWg = o => !!g() && (g().edW || []).some((W, s) => W && W.id === o.id && !!opAt(s, W.by) && !opAt(s, W.by).inc);
const edS = o => (o && (EDMO.includes(o.tpl) || o.tpl === 'eddr') ? Math.min(2, (o.edV || 0) + (edWg(o) ? 1 : 0)) : 0);
const edHun = () => { const x = dOp(1); return !!x && x.w < x.mw && new RegExp(EDFT, 'i').test((D().aw || {}).n || ''); };
const edR3 = a => a.edM > 1 || (actOp() || {}).tpl === 'edcl';
const edAsk = (a, o, mc) => tmAskQ(a.s, 'edsp', 'Sprint', { id: o.id, mc });
/* its Move stat after Wails of the World */
const edMv = (s, o) => { const m = (tplOf(s, o) || {}).mv; return m ? moveNow(s, o, m) : 4; };

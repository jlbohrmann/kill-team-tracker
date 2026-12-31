/* teams/gellerpox-infected: Gellerpox Infected: datacards, ploys, equipment; Techno-Curse (selection, symptoms), Mutoid Vermin, Engineered, Swipe, Tentacled Grasp */
/* the curses: name: text */
const GXTC = {
  Barrelwarp: 'Enemy operatives within 2" of one of your operatives (no Mutoid Vermin), or within 3" of a Glitchling: 1 less Atk with ranged weapons.',
  'Screaming Rustspikes': 'Enemy operatives within control range of one of your operatives (no Mutoid Vermin), when they fight or retaliate against your operatives: each fail they discard inflicts 1 damage on them.',
  'Viral Vox-static': 'Enemy operatives within 3" of one of your operatives (no Mutoid Vermin), or within 4" of a Glitchling: their APL stat cannot be raised, and what raised it is ignored.',
};
/* Engineered: name: [effect, text] */
const GXEN = {
  '+1 Normal Dmg': [{ dmg: [1, 0] }, 'Fleshmelded weapons: Normal Dmg 5 instead of 4.'],
  '+1 Critical Dmg': [{ dmg: [0, 1] }, 'Fleshmelded weapons: Critical Dmg 6 instead of 5.'],
  Balanced: [{ wr: { bal: 1 } }, 'Fleshmelded weapons have Balanced.'],
  Brutal: [{ wr: { bru: 1 } }, 'Fleshmelded weapons have Brutal.'],
  'Lethal 5+': [{ wr: { leth: 5 } }, 'Fleshmelded weapons have Lethal 5+.'],
  Rending: [{ wr: { ren: 1 } }, 'Fleshmelded weapons have Rending.'],
};
OPTX['gellerpox-infected'] = Object.assign(Object.fromEntries(Object.entries(GXTC).map(([k, t]) => [k, ['Techno-Curse', t]])), Object.fromEntries(Object.entries(GXEN).map(([k, x]) => [k, ['Engineered', x[1]]])));
const GXHU = ['gxvu', 'gxbl', 'gxfl', 'gxlu'], // NIGHTMARE HULK
  GXVE = ['gxcu', 'gxey', 'gxsl']; // MUTOID VERMIN
const GXGA = ['Group Activation', 'After its activation another ready Mutoid Vermin is activated before your opponent, but never more than two in succession.'];
addTeam('gellerpox-infected', {
  ctl: [
    { n: 'Mutoid Vermin', op: ['gxcu', 'gxey', 'gxsl'], no: 1 },
    { n: 'Horrifying Shrieking', foe: -1, d: 3, at: s => ctlAt(s, ['gxfl']) },
  ],
  brief: 1,
  data: {
    arch: ['Security', 'Seek & Destroy'],
    about: 'Four huge Nightmare Hulks with a crowd of mutants and glitchlings. A Techno-Curse of your choice weakens every enemy near them.',
    size: 11,
    sel: 'Always the same: Vulgrar Thrice-Cursed, Bloatspawn, Fleshscreamer, Lumberghast, 4 Glitchlings and 3 Mutants (1 with heavy axe, 2 with improvised weapon). Four Mutoid Vermin join with the equipment of that name.',
    min: { gxgl: 4, gxmu: 3 },
    ops: [
      {
        k: 'gxvu', n: 'Vulgrar Thrice-Cursed', apl: 2, mv: 5, sv: 5, w: 21, base: 40, lead: 1, must: 1, wp: [['Pyregut (standard)', 'R', 5, 2, 3, 3, 'Range 6", Saturate, Torrent 2"'], ['Pyregut (deluge)', 'R', 5, 2, 3, 3, 'Range 4", Saturate, Seek Light'], ['Fleshmelded weapons', 'M', 5, 3, 4, 5, 'Engineered']],
        ab: [
          ['Nightmare Hulk', 'With a Conceal order it cannot use Light terrain for cover, so it can be a target (it keeps its cover save). No unique actions.'],
          ['Spread the Glorious Gifts', 'STRATEGIC GAMBIT, once per battle: an objective marker that it controls gains your Techno-curse token (no enemy operative within control range of the marker or of Vulgrar). Enemy operatives with the marker within their control range are affected by your Techno-Curse, and Screaming Rustspikes inflicts 2 damage instead of 1, Viral Vox-static also lowers their APL by 1 in their activations.'],
          ['Engineered', 'Two improvements of the fleshmelded weapons for the battle: +1 Normal Dmg, +1 Critical Dmg, Balanced, Brutal, Lethal 5+ or Rending.'],
        ],
      },
      {
        k: 'gxbl', n: 'Bloatspawn', apl: 2, mv: 5, sv: 5, w: 20, base: 40, must: 1, wp: [['Mutant tentacles', 'R', 5, 4, 3, 4, 'Range 3", Torrent 1"'], ['Mutant claw & tentacles (slashing)', 'M', 6, 4, 3, 4, ''], ['Mutant claw & tentacles (swiping)', 'M', 4, 4, 3, 4, 'Swipe']],
        ab: [
          ['Nightmare Hulk', 'With a Conceal order it cannot use Light terrain for cover, so it can be a target (it keeps its cover save). No unique actions. Pick Up Marker and mission actions cost it 1 additional AP (not Breach and Operate Hatch).'],
          ['Tentacled Grasp', 'When an enemy operative would perform Fall Back within its control range, roll a D6, +1 if that operative has a Wounds stat of 8 or less. On a 4+ it cannot perform the action in this activation, and its AP are lost.'],
        ],
      },
      {
        k: 'gxfl', n: 'Fleshscreamer', apl: 2, mv: 5, sv: 5, w: 20, base: 40, must: 1, wp: [['Mutant fist and cleaver (lopping blow)', 'M', 1, 3, 8, 9, 'Lethal 5+'], ['Mutant fist and cleaver (slashing)', 'M', 5, 4, 5, 6, '']],
        ab: [
          ['Nightmare Hulk', 'With a Conceal order it cannot use Light terrain for cover, so it can be a target (it keeps its cover save). No unique actions. Pick Up Marker and mission actions cost it 1 additional AP (not Breach and Operate Hatch).'],
          ['Horrifying Shrieking', 'Pick Up Marker and mission actions cost enemy operatives within 3" of it 1 additional AP. For control of a marker the total APL of the enemies that contest it counts as 1 lower if one of them is within 3" of it.'],
        ],
      },
      {
        k: 'gxlu', n: 'Lumberghast', apl: 2, mv: 5, sv: 5, w: 20, base: 40, must: 1, wp: [['Mutant claw', 'M', 4, 4, 6, 7, 'Brutal']],
        ab: [
          ['Nightmare Hulk', 'With a Conceal order it cannot use Light terrain for cover, so it can be a target (it keeps its cover save). No unique actions. Pick Up Marker and mission actions cost it 1 additional AP (not Breach and Operate Hatch).'],
          ['Spiked Charger', 'When it ends its move in a Charge, each enemy operative within its control range suffers D3 damage.'],
        ],
      },
      {
        k: 'gxgl', n: 'Glitchling', apl: 2, mv: 6, sv: 6, w: 3, base: 25, multi: 4, grpA: 1, solo: 1, wp: [['Diseased effluence', 'R', 4, 4, 2, 2, 'Range 6"'], ['Diseased nippers', 'M', 3, 4, 1, 2, '']],
        ab: [
          ['Daemonic', 'Piercing is ignored when it is shot at.'],
          ['Small', 'It only uses the weapons of its datacard and performs no unique actions. With a Conceal order and in cover it is never a valid target, except within 2".'],
          ['Group Activation', 'After its activation another ready Glitchling is activated before your opponent, but never more than two in succession.'],
        ],
      },
      {
        k: 'gxmu', n: 'Mutant', apl: 2, mv: 5, sv: 5, w: 7, base: 25, multi: 3, grpA: 1, lo: [[['Heavy axe', 'Improvised weapon']]], loMax: [[['Heavy axe'], 1, 'one Mutant with a heavy axe']], wp: [['Frag grenade', 'R', 4, 4, 2, 4, 'Range 6", Blast 2", Limited 1, Saturate'], ['Heavy axe', 'M', 3, 4, 4, 5, 'Brutal'], ['Improvised weapon', 'M', 4, 4, 3, 4, 'Ceaseless']],
        ab: [
          ['Group Activation', 'After its activation another ready Mutant is activated before your opponent, but never more than two in succession.'],
          ['Gellercaust Masks', 'When an attack dice would inflict Critical Dmg on it, you can choose Normal Dmg instead.'],
        ],
      },
      { k: 'gxcu', n: 'Cursemite', apl: 2, mv: 6, sv: 6, w: 2, base: 25, noSel: 1, solo: 1, noKill: 1, grpA: 1, grpG: 'Mutoid Vermin', wp: [['Bloodsucking proboscis', 'M', 2, 4, 2, 3, 'Rending, Feast']], ab: [GXGA] },
      { k: 'gxey', n: 'Eyestinger Swarm', apl: 2, mv: 6, sv: 6, w: 2, base: 25, noSel: 1, solo: 1, noKill: 1, grpA: 1, grpG: 'Mutoid Vermin', wp: [['Swarm', 'R', 5, 6, 0, 0, 'Range 6", Stun'], ['Sting', 'M', 5, 5, 1, 2, 'Shock']], ab: [GXGA] },
      { k: 'gxsl', n: 'Sludge-Grub', apl: 2, mv: 4, sv: 6, w: 2, base: 25, noSel: 1, solo: 1, noKill: 1, grpA: 1, grpG: 'Mutoid Vermin', wp: [['Acid spit', 'R', 4, 4, 2, 2, 'Range 6", 1" Devastating 1, Piercing 1'], ['Fanged maw', 'M', 2, 4, 1, 3, '']], ab: [GXGA, ['Caustic Demise', 'When it is incapacitated, roll a D6 for each enemy operative visible to and within 2" of it: 1 damage on a 4+.']] },
    ],
    fac: [
      ['Techno-Curse', `Select one after the operatives, for the battle. ${Object.entries(GXTC).map(([k, t]) => `${k}: ${t}`).join(' ')}`],
      ['Mutoid Vermin', 'Cursemites, Eyestinger Swarms and Sludge-Grubs only perform Charge, Dash, Fall Back (1 AP less), Fight, Reposition and Shoot, with the weapons of their datacards. They cannot contest markers and do not count for the Kill Op or for any scoring. Operatives can move through them, and they alone do not stop an enemy operative from moving.'],
      ['Nightmare Hulks', 'Vulgrar, Bloatspawn, Fleshscreamer and Lumberghast cannot use Light terrain for cover with a Conceal order (their cover save stays) and perform no unique actions. Pick Up Marker and mission actions cost them 1 additional AP, except Vulgrar (not Breach and Operate Hatch).'],
      ['Revoltingly Resilient', 'When an attack dice inflicts 3 or more damage on a Nightmare Hulk or a Mutant, a D6 of 4+ lowers that damage by 1.'],
    ],
    ploys: [
      ['Plagueridden Determination', 'S', 'When an operative of yours with an Engage order is shot at (no Mutoid Vermin), you can re-roll one defence dice.'],
      ['Drawn to the Hum', 'S', 'Select one objective marker. Your operatives have 1" more Move for a Reposition or Charge in their activation that ends within 2" of it.'],
      ['Blessings of Infection', 'S', 'When your operatives fight or retaliate: with three or more fails you can discard one to retain another one as a normal success, or with three or more successes discard one fail to turn a normal success into a critical one.'],
      ['Rust Emanations', 'S', 'When your operatives fight or retaliate (no Mutoid Vermin), your opponent cannot retain results of 3 as successes.'],
      ['Revolting Technology', 'F', 'The ranged weapon has Hot for this attack. If it had it already, you add or subtract 1 from the D6 of that rule (the app takes what hurts most).', 'When an enemy operative shoots at one of your operatives.'],
      ['Putrescent Demise', 'F', 'Each enemy operative visible to and within 2" of it suffers 1 damage, or D3 if it was a Nightmare Hulk.', 'When one of your operatives is incapacitated (no Mutoid Vermin), before it is removed.'],
      ['Barge', 'F', 'Until the end of this activation or counteraction it can move through enemy operatives and their control range, and perform Charge and Reposition while within enemy control range.', 'In the activation or counteraction of a Nightmare Hulk, before or after an action.'],
      ['Frightening Onslaught', 'F', 'It performs another Fight action for free at once, also against another enemy operative.', 'After a Fight action of a Nightmare Hulk that is still in play.'],
    ],
    eq: [
      ['Mutoid Vermin', 'Four Mutoid Vermin of your choice (Cursemite, Eyestinger Swarm, Sludge-Grub) join your kill team for the battle.'],
      ['Mutated Symptoms', 'Once per battle, when one of your operatives is activated, it gains a second Techno-Curse until the end of the Turning Point.'],
      ['Polluted Stockpile', 'When it is revealed, roll 2D6: on a 7+ you remove one equipment option of your opponent, otherwise your opponent removes one of their choice. It cannot be selected again. Not after the step Select Operatives.', { first: 1 }],
      ['Plague Bellows', 'When a Nightmare Hulk is shot at from more than 6" away, one defence dice with a result of 3 is a normal success.'],
    ],
  },
  tokens: [
    { k: 'gxsy', n: 'Mutated Symptoms', t: 'It has a second Techno-Curse until the end of the Turning Point.', sym: 'C2', col: '#a8d65c', on: 'own', c: 'E', get: (s, o) => !!gxOwn(o) },
  ],
  markers: [{ k: 'gxtc', n: 'Techno-curse Token', sh: 'Curse', t: 'Enemy operatives with this objective marker within their control range are affected by the Techno-Curse and its additional effect.', sym: 'poison', col: '#a8d65c', r: 1, ask: 1, h: 'on the objective marker that Vulgrar controls', on: s => !!((g() || {}).gxS || [])[s], info: 'ta|gellerpox-infected|gxvu|1' }],
  MOM: {
    'Revolting Technology': { at: 'target', by: 'd', m: 's' },
    'Putrescent Demise': { at: 'inc', op: o => !GXVE.includes(o.tpl) },
    Barge: { at: 'act', keep: 1, if: (a, o) => (GXHU.includes(o.tpl) ? '' : 'Only for a Nightmare Hulk') },
    'Frightening Onslaught': { at: 'act', keep: 1, if: (a, o) => (GXHU.includes(o.tpl) ? ((a.acts[a.acts.length - 1] || [])[0] === 'fgt' ? '' : 'Only after a Fight action') : 'Only for a Nightmare Hulk') },
  },
  XR: { Engineered: 'It has the two improvements that you selected for the battle.', Swipe: 'After a Fight action with this profile it can fight again for free with this profile, once against each enemy operative within its control range.', Feast: '+1 Atk and Lethal 5+ against a wounded operative.' },
  HARM: {
    gxpd: { n: 'Putrescent Demise, 1 damage', i: 'tp|gellerpox-infected|Putrescent Demise', t: 'Each enemy operative visible to and within 2" of it suffers 1 damage.', who: 'foe', many: 1, p: 1 },
    gxp3: { n: 'Putrescent Demise, Nightmare Hulk', i: 'tp|gellerpox-infected|Putrescent Demise', t: 'Each enemy operative visible to and within 2" of it suffers D3 damage.', who: 'foe', many: 1, d: 3 },
    gxsc: { n: 'Spiked Charger', i: 'ta|gellerpox-infected|gxlu|1', t: 'Each enemy operative within its control range suffers D3 damage.', who: 'foe', many: 1, d: 3, act: 1 },
    gxcd: { n: 'Caustic Demise', i: 'ta|gellerpox-infected|gxsl|1', t: 'A D6 for each enemy operative visible to and within 2" of it: 1 damage on a 4+.', who: 'foe', many: 1, d: 6, hit: (p, s, o, r) => (r > 3 ? harmDo(p, s, o, 1) : `D6 = ${r}, no effect`) },
  },
  FREEFX: { Engineered: Object.fromEntries(Object.entries(GXEN).map(([k, x]) => [k, [['f', 'ad', x[0]]]])) },
  rules: [
    { n: 'Barrelwarp', m: 's', r: 'd', if: c => gxHas(c, 'Barrelwarp'), ask: 'the enemy operative is within 2" of one of your operatives, 3" of a Glitchling', fx: { fatk: -1 } },
    { n: 'Screaming Rustspikes', m: 'f', r: 'ad', if: c => gxHas(c, 'Screaming Rustspikes'), self: GXHU.concat('gxgl', 'gxmu'), ask: 'the enemy operative is within control range of another operative (no Mutoid Vermin) of yours', fx: { cut1: 1 } },
    { n: 'Spread the Glorious Gifts', m: 'f', r: 'ad', if: c => !!(g().gxS || [])[c.s] && gxHas(c, 'Screaming Rustspikes'), ask: 'the marker with the Techno-curse token is within control range of the enemy operative', fx: { cut1: 1 } },
    { n: 'Engineered', m: 'f', r: 'ad', op: ['gxvu'], if: c => !!GXEN[opX(c.o, 'e1')], fx: c => GXEN[opX(c.o, 'e1')][0] },
    { n: 'Engineered', m: 'f', r: 'ad', op: ['gxvu'], if: c => !!GXEN[opX(c.o, 'e2')], fx: c => GXEN[opX(c.o, 'e2')][0] },
    { n: 'Revoltingly Resilient', m: 'sf', r: 'ad', op: GXHU.concat('gxmu'), if: c => !c.shoot || !!c.side, fx: { drn: ['Revoltingly Resilient', 3, 4] } },
    { n: 'Nightmare Hulks', m: 's', r: 'd', op: GXHU, if: c => c.d.cond.tord === 'C', fx: { fsl: 1 } },
    { n: 'Plagueridden Determination', m: 's', r: 'd', ploy: 1, if: c => !!c.o && c.o.order === 'E' && !GXVE.includes(c.o.tpl), fx: { rr: ['gxpd', 'one'] } },
    { n: 'Blessings of Infection', m: 'f', r: 'ad', ploy: 1, fx: { f2s: 3, f2c: 1 } },
    { n: 'Rust Emanations', m: 'f', r: 'ad', ploy: 1, if: c => !!c.o && !GXVE.includes(c.o.tpl), fx: { no3: 1 } },
    { n: 'Revolting Technology', m: 's', r: 'd', fp: 'atk', fx: { fwr: { hot: 1 } } },
    { n: 'Plague Bellows', m: 's', r: 'd', eq: 1, op: GXHU, ask: 'the enemy operative is more than 6" away', fx: { n3: 1 } },
    { n: 'Gellercaust Masks', m: 'sf', r: 'ad', op: ['gxmu'], if: c => !c.shoot || !!c.side, fx: { hdy: 1 } },
    { n: 'Daemonic', m: 's', r: 'd', op: ['gxgl'], fx: { noprc: 1 } },
    { n: 'Feast', m: 'f', r: 'ad', op: ['gxcu'], if: c => !!c.x && c.x.w < c.x.mw, fx: { atk: 1, wr: { leth: 5 } } },
  ],
  gambits: [{ k: 'gxsg', n: 'Spread the Glorious Gifts', op: ['gxvu'], per: 'battle', t: 'An objective marker that Vulgrar controls gains your Techno-curse token. No enemy operative within control range of the marker or of Vulgrar.', lab: 'The marker gains the token', do: s => (((g().gxS = g().gxS || [0, 0])[s] = 1), mkNew(s, 'gxtc'), 'the marker has the Techno-curse token') }],
  btns: [
    { k: 'gxms', n: 'Mutated Symptoms', per: 'battle', if: (a, o, s) => ownAct(a) && !a.acts.length && eqHas(s, 'Mutated Symptoms'), t: 'A second Techno-Curse for this operative until the end of the Turning Point:', pick: (a, o, s) => Object.keys(GXTC).filter(k => k !== gxC(s)).map(k => [k, k]), do: (a, o, v) => ((o.gxC = [v, g().tp]), `also ${v}`) },
    { k: 'gxsc', n: 'Spiked Charger', op: ['gxlu'], if: a => justCh(a) && !a.gxsc, lab: 'Spiked Charger: D3 damage on each enemy operative there', do: (a, o) => { a.gxsc = 1; harmAsk('gxsc', a.s, o); return ''; } },
    { k: 'gxtg', n: 'Tentacled Grasp', foe: 1, per: 'act', if: (a, o, s) => !a.atk && a.cr === 1 && !didAct(a, 'fb') && !a.gxtg && !!opTpl(s, 'gxbl'), t: (a, o) => `If it wants to Fall Back within control range of the Bloatspawn: D6${o.mw < 9 ? ' +1' : ''}, on a 4+ it cannot, and the AP are lost.`, die: 6, do: (a, o, v, s, r) => { const ok = r + (o.mw < 9 ? 1 : 0) > 3; a.gxtg = 1; if (ok) actAdd('no:fb', tmCost(a, o, 'fb', 2), 'Fall Back (stopped)'); return ok ? 'it cannot perform Fall Back' : 'no effect'; } },
    { k: 'gxfs', n: 'Horrifying Shrieking', foe: 1, tog: 1, if: (a, o, s) => !a.atk && !!opTpl(s, 'gxfl'), lab: 'Within 3" of the Fleshscreamer: Pick Up Marker and mission actions cost 1 more AP' },
    { k: 'gxvv', n: 'Viral Vox-static', foe: 1, tog: 1, if: (a, o, s) => !a.atk && (gxC(s) === 'Viral Vox-static' || ownOps(s).some(x => gxOwn(x) === 'Viral Vox-static')), lab: 'Within 3" of one of these operatives (4" of a Glitchling): its APL cannot be raised' },
    { k: 'gxvm', n: 'Spread the Glorious Gifts', foe: 1, tog: 1, if: (a, o, s) => ownAct(a) && !!(g().gxS || [])[s] && gxC(s) === 'Viral Vox-static', lab: 'Activated within control range of the marker with the token: −1 APL and no raised APL' },
  ],
  hints: [
    { n: 'Drawn to the Hum', if: (a, o, s) => ployOn(s, 'Drawn to the Hum') && ownAct(a), t: '+1" for a Reposition or Charge that ends within 2" of the selected objective marker.' },
    { n: 'Barge', if: a => fpOn(a, 'Barge'), t: 'it moves through enemy operatives and their control range, and can start there.' },
    { n: 'Swipe', op: ['gxbl'], if: a => gxSw(a), t: 'another Fight action with the swiping profile is free, once against each enemy operative within its control range.' },
    { n: 'Frightening Onslaught', if: a => gxFo(a), t: 'the next Fight action is free.' },
    { n: 'Mutoid Vermin', if: (a, o) => GXVE.includes(o.tpl), t: 'it cannot contest markers and does not count for any scoring.' },
    { n: 'Mutoid Vermin', foe: 1, if: (a, o, s) => ownOps(s).some(x => GXVE.includes(x.tpl)), t: 'operatives can move through Mutoid Vermin. Alone they do not stop Reposition, Dash or Charge.' },
  ],
  hooks: {
    reveal: () => {
      const s = gxPol();
      return s == null ? '' : gxPolHtml(s);
    },
    setup: () => ((g().gxP || [])).map((q, s) => (q && q.k ? `<p class="sm"><b>Polluted Stockpile</b>${nib('Polluted Stockpile', s)} 2D6 = ${q.r}: ${esc(pname(1 - s))} has lost ${esc(q.k)}.</p>` : '')).join(''),
    setupWhy: () => (gxPol() == null ? '' : 'First resolve Polluted Stockpile.'),
    click: (k, t) => gxPolDo(k, t),
    sel: i => (isT(i, 'gellerpox-infected') ? xSel(i, 'tc', 'Techno-Curse', Object.keys(GXTC), ['gxvu'], 'tf|gellerpox-infected|0', gxI) + xSel(i, 'e1', 'Engineered, first improvement', Object.keys(GXEN), ['gxvu'], 'ta|gellerpox-infected|gxvu|2', gxI) + xSel(i, 'e2', 'Engineered, second improvement', r => Object.keys(GXEN).filter(k => k !== opX(r, 'e1')), ['gxvu'], 'ta|gellerpox-infected|gxvu|2', gxI) : ''),
    ready: () =>
      [0, 1].filter(isGx).forEach(s => {
        const G = g();
        G.gxV = G.gxV || [0, 0];
        if (G.gxV[s] || !eqHas(s, 'Mutoid Vermin')) return;
        G.gxV[s] = 1;
        tmAskQ(s, 'gxmv', 'Mutoid Vermin', { l: [] });
      }),
    hide: smallHide(s => isGx(s), o => o.tpl === 'gxgl', 'Small'),
    noAplUp: a => !!(a && (a.gxvv || a.gxvm)),
    apl: a => (a && a.gxvm ? [['A', 'Spread the Glorious Gifts', -1, 'until the end of this activation']] : []),
    crOk: (a, o, k) => isGx(a.s) && fpOn(a, 'Barge') && /^(chg|rep)$/.test(k),
    actWhy: (a, o, k) => {
      if (!isGx(a.s) || !isTeamOp(o)) return '';
      if (GXHU.includes(o.tpl) && /^ua:(?!ammo)/.test(k)) return 'Nightmare Hulks perform no unique actions';
      return GXVE.includes(o.tpl) && !/^(chg|dash|fb|fgt|door|rep|sht)$/.test(k) ? 'Mutoid Vermin cannot perform this action' : '';
    },
    less: (a, o, k, c) => {
      if (a.gxfs && MISO.test(k)) return [c + 1];
      if (!isGx(a.s) || !isTeamOp(o)) return null;
      if (GXVE.includes(o.tpl) && k === 'fb') return [Math.max(0, c - 1)];
      if (GXHU.slice(1).includes(o.tpl) && MISO.test(k)) return [c + 1];
      return k === 'fgt' && (gxSw(a) || gxFo(a)) ? [0] : null;
    },
    twice: (a, o, k) => isGx(a.s) && k === 'fgt' && (gxSw(a) || gxFo(a)),
    hot: (r, h) => {
      const d = D();
      if (FRM || !isGx(d.ds) || !dFx(rFpKey(1, 'Revolting Technology')) || !d.aw.r.hot) return null;
      const m = [r - 1, r, r + 1].filter(x => x > 0 && x < 7 && x < h);
      return m.length ? [Math.max(...m)] : null;
    },
    ploy: (s, n, back) => {
      if (!isGx(s)) return;
      const a = g().act;
      if (n === 'Frightening Onslaught' && a) back ? delete a.gxF : (a.gxF = a.acts.filter(x => x[0] === 'fgt').length);
      if (n === 'Putrescent Demise' && !back) {
        const p = (g().pend || []).find(q => q.k === 'ploy' && q.s === s && q.n === n),
          o = p && opAt(s, p.op);
        if (o) harmAsk(GXHU.includes(o.tpl) ? 'gxp3' : 'gxpd', s, o, { txt: o.name + ' is incapacitated.' });
      }
    },
    inc: (s, o) => {
      if (isGx(s) && o.tpl === 'gxsl') harmAsk('gxcd', s, o, { txt: 'A Sludge-Grub is incapacitated.' });
    },
    ...pendH({
      gxmv: {
        h: (p, b) => `<h3 style="color:${col(p.s)}">${esc(pname(p.s))}: Mutoid Vermin${nib('Mutoid Vermin', p.s)}</h3><h4 class="ask">Which four operatives join? ${4 - p.l.length} left</h4>${p.l.length ? `<p class="sm">${esc(p.l.join(', '))}</p>` : ''}<div class="acts">${GXVE.map(k => b(k, esc(TD['gellerpox-infected'].ops.find(o => o.k === k).n))).join('')}</div>`,
        do: (p, v) => {
          p.l.push(opNew(p.s, v).name);
          if (p.l.length < 4) g().pend.unshift(p);
          else log(`${pname(p.s)}: ${p.l.join(', ')} join`);
        },
      },
    }),
  },
});
/* ================= CODE ================= */
/* x.tc of Vulgrar = Techno-Curse, x.e1, x.e2 = Engineered;   o.gxC = [second curse, Turning Point];   G.gxS[s] = 1: a marker has the token;   G.gxV[s] = the Mutoid Vermin were asked for;   a.gxF = fights before Frightening Onslaught */
const isGx = s => isT(s, 'gellerpox-infected') && !gbNpo(s);
/* ---------- Polluted Stockpile: G.gxP[s] = { r: 2D6, k: name of the option that was removed } ---------- */
const GXP = 'Polluted Stockpile';
/* the player whose 2D6 is due, the one with the initiative first; also if the opponent has removed this very option in the meantime */
const gxPol = () => {
  const G = g(),
    a = G.setupWin || 0;
  return G.step === 'pre-deploy' ? [a, 1 - a].find(s => isGx(s) && !gbNpo(1 - s) && !((G.gxP || [])[s] || {}).k && (eqHas(s, GXP) || ((G.eqOut || [])[s] || []).includes('f:' + GXP)) && eqOpts(1 - s).length) : null;
};
function gxPolHtml(s) {
  const f = 1 - s,
    { r } = (g().gxP || [])[s] || {},
    by = r > 6 ? s : f,
    b = (v, t, c) => `<button class="${c || 'mini'}" data-a="f:gxp" data-s="${s}" data-v="${v}">${t}</button>`;
  return `<div class="box prim"><h3 style="color:${col(s)}">${esc(pname(s))}: ${GXP}${nib(GXP, s)}</h3>${
    r
      ? `<p class="sm">2D6 = <b>${r}</b></p><h4 class="ask">${esc(pname(by))}: which equipment option does ${by === f ? 'your kill team' : esc(pname(f))} lose?</h4><div class="acts">${eqOpts(f).map(([l, n]) => `<span class="pw">${b(esc(l.join('+')), esc(n), 'eqx')}${l.map(k => ib(k.startsWith('f:') ? 'fe|' + S.cfg.p[f].team + '|' + k.slice(2) : 'eq|' + k, eqName(k) + ' explain')).join('')}</span>`).join('')}</div>`
      : `<p class="sm">On a 7+ ${esc(pname(s))} removes one equipment option of ${esc(pname(f))}, otherwise ${esc(pname(f))} selects which one.</p><div class="d3b">${b('r', '🎲 Roll 2D6', 'pri')}<span class="sm mut">or the total of real dice:</span>${Array.from({ length: 11 }, (_, i) => b(i + 2, i + 2)).join('')}</div>`
  }</div>`;
}
function gxPolDo(k, t) {
  const s = +t.dataset.s,
    v = t.dataset.v,
    G = g();
  if (k !== 'gxp' || gxPol() !== s) return false;
  const q = (G.gxP || [])[s],
    x = q && eqOpts(1 - s).find(([l]) => l.join('+') === v);
  if (q && !x) return false;
  push();
  G.gxP = (G.gxP || [null, null]).slice();
  if (!q) {
    G.gxP[s] = { r: v === 'r' ? d6() + d6() : +v };
    log(`${pname(s)}: ${GXP}, 2D6 = ${G.gxP[s].r}`);
    return true;
  }
  G.gxP[s] = { r: q.r, k: x[1] };
  eqLose(1 - s, x[0]);
  log(`${pname(1 - s)} loses the equipment option ${x[1]} (${GXP})`);
  return true;
}
const gxI = v => ib(optKey('gellerpox-infected', v), v + ' explain');
const gxC = s => opX(g().ops[s].find(o => o.tpl === 'gxvu'), 'tc');
const gxOwn = o => (o && o.gxC && o.gxC[1] === g().tp ? o.gxC[0] : '');
const gxHas = (c, v) => gxC(c.s) === v || ownOps(c.s).some(o => gxOwn(o) === v);
/* Swipe: every Fight action so far was made with this profile */
const gxSw = a => {
  const L = a.acts.filter(x => x[0] === 'fgt');
  return L.length > 0 && a.acts[a.acts.length - 1][0] === 'fgt' && /swiping/.test(L[L.length - 1][6] || '');
};
const gxFo = a => fpOn(a, 'Frightening Onslaught') && a.acts.length > 0 && a.acts.filter(x => x[0] === 'fgt').length === a.gxF && a.acts[a.acts.length - 1][0] === 'fgt';

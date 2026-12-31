/* teams/blades-of-khaine: Blades of Khaine: datacards, ploys, equipment; Aspect Techniques of Dire Avengers, Howling Banshees and Striking Scorpions, runes */
/* Aspect Techniques: key, aspect, name, text */
const BKT = [
  ['sh', 'd', 'The Slicing Hurricane', 'During its Reposition action it can perform the Shoot action with a shuriken catapult, shuriken pistol or twin shuriken catapult, and then use the rest of the distance.'],
  ['dt', 'd', 'Death of a Thousand Blades', 'When it shoots with a shuriken catapult or twin shuriken catapult: Torrent 2" for this action, with no more than one secondary target.'],
  ['va', 'd', 'Vigilance of the Avenger', 'When it shoots with a shuriken catapult or twin shuriken catapult: Lethal 5+ for this action.'],
  ['ui', 'd', 'Unstinting, Immovable', 'When it is shot at and you have rolled two or more fails: one is discarded and another one becomes a normal save.'],
  ['rh', 'd', 'Raging Heat of the Dying Flame', 'In its activation: until the start of its next activation being injured does not change its stats or those of its weapons.'],
  ['wo', 'h', 'The Woe', 'After a Charge and a Fight in which it incapacitated the enemy operative, without any other action and no longer within enemy control range: a free Charge with the distance that is left of the first one.'],
  ['rt', 'h', 'Rain of Tears', 'When it fights and has struck with a critical success without incapacitating the enemy operative: the fight ends and it performs a free Fall Back of up to 3".'],
  ['ac', 'h', 'Acrobatic', 'In an action in which it moves: vertical distances are ignored, and it can move through enemy operatives and within their control range. In a Charge it moves no more than its Move stat.'],
  ['st', 'h', 'Scream-that-Steals', 'When it fights or retaliates, at the start of the Resolve Attack Dice step: it blocks with one of its successes before the normal order.'],
  ['sk', 'h', 'Shriek-that-Kills', 'When it shoots it can use this weapon: 5 Atk, 3+, 1/2 Dmg, Range 6", Saturate, Seek Light, Stun, Torrent 1".'],
  ['ps', 's', 'Patient Stalk, Sudden Blow', 'In a Reposition with a Conceal order it can move within control range of enemy operatives, and one enemy operative that it moved within control range of suffers D3+2 damage.'],
  ['sf', 's', 'Strike and Fade', 'When it has incapacitated an enemy operative in a fight and is no longer within 3" of enemy operatives: its order becomes Conceal and it performs a free Dash.'],
  ['se', 's', 'Scorpion’s Eye', 'When it shoots with a shuriken pistol: Seek Light for this action.'],
  ['ms', 's', 'Merciless Strikes', 'When it fights and strikes with its first critical success: its weapon has Shock for this fight.'],
  ['og', 's', 'One with the Gloom', 'In its activation: until the start of its next activation, with a Conceal order and in cover, it is never a valid target, except within 2".'],
];
const BKASP = { d: ['Dire Avenger', 'Security'], h: ['Howling Banshee', 'Recon'], s: ['Striking Scorpion', 'Infiltration'] };
const bkA = o => ({ bkda: 'd', bkdw: 'd', bkhe: 'h', bkhw: 'h', bkse: 's', bksw: 's' })[(o || {}).tpl] || '';
const BKX = ['Exarch', 'It can perform two Shoot or two Fight actions in its activation.'],
  BKDT = ['Defence Tactics', 'Its weapons have Balanced while it contests an objective marker or one of your mission markers, or when it shoots an enemy operative that does.'],
  BKBM = ['Banshee Mask', 'When it fights, melee weapons of the enemy operative have a Hit stat 1 worse, not cumulative with being injured.'],
  BKMB = ['Mandiblasters', 'When it performs the Fight action you can inflict 2 damage on the enemy operative before rolling the attack dice.'];
addTeam('blades-of-khaine', {
  brief: 1,
  data: {
    arch: ['Infiltration', 'Recon', 'Security', 'Seek & Destroy'],
    archF: i => bkArch(i),
    about: 'Aspect Warriors of three shrines. Aspect Techniques, one per activation, give each shrine its own way to shoot, strike and vanish.',
    size: 8,
    sel: '1 Exarch and 7 Warriors, of the three aspects in any mixture. Archetypes: Seek & Destroy, and Security, Recon or Infiltration by the aspect that you have most of.',
    ops: [
      { k: 'bkda', n: 'Dire Avenger Exarch', apl: 3, mv: 7, sv: 3, w: 9, base: 28, lead: 1, lo: [[['Shuriken catapult'], ['Fists']], [['Twin shuriken catapult'], ['Gun butts']], [['Shuriken pistol', 'Shimmershield'], ['Diresword', 'Power weapon']]], wp: [['Shuriken catapult', 'R', 4, 3, 3, 4, 'Rending'], ['Shuriken pistol', 'R', 4, 3, 3, 4, 'Range 8", Rending'], ['Twin shuriken catapult', 'R', 4, 3, 3, 4, 'Ceaseless, Rending'], ['Diresword', 'M', 5, 3, 4, 5, 'Lethal 5+, Rending'], ['Fists', 'M', 4, 3, 2, 4, ''], ['Gun butts', 'M', 3, 4, 2, 3, ''], ['Power weapon', 'M', 5, 3, 4, 6, 'Lethal 5+']], ab: [BKDT, BKX, ['Shimmershield', 'Only if selected: Piercing is ignored when an operative of yours visible to and within 2" of it is shot at.']] },
      { k: 'bkhe', n: 'Howling Banshee Exarch', apl: 3, mv: 7, sv: 3, w: 9, base: 28, lead: 1, lo: [[['Mirrorswords']], [['Shuriken pistol'], ['Executioner', 'Power weapon', 'Triskele']], [['Triskele'], ['Power weapon']]], wp: [['Shuriken pistol', 'R', 4, 3, 3, 4, 'Range 8", Rending'], ['Triskele (throw)', 'R', 4, 3, 2, 3, 'Range 8", Rending, Torrent 2"'], ['Executioner', 'M', 5, 3, 3, 7, 'Lethal 5+'], ['Mirrorswords', 'M', 5, 3, 4, 6, 'Ceaseless, Lethal 5+'], ['Power weapon', 'M', 5, 3, 4, 6, 'Lethal 5+'], ['Triskele (slice)', 'M', 5, 3, 4, 5, 'Rending']], ab: [BKBM, BKX] },
      { k: 'bkse', n: 'Striking Scorpion Exarch', apl: 3, mv: 7, sv: 3, w: 9, base: 28, lead: 1, lo: [[['Shuriken pistol'], ['Biting blade', 'Scorpion’s claw and chainsword']], [['Twin shuriken pistols'], ['Twin chainswords']]], wp: [['Shuriken pistol', 'R', 4, 3, 3, 4, 'Range 8", Rending'], ['Twin shuriken pistols', 'R', 4, 4, 3, 4, 'Range 8", Ceaseless, Rending'], ['Biting blade', 'M', 5, 3, 5, 6, 'Rending'], ['Scorpion’s claw and chainsword', 'M', 5, 3, 4, 6, 'Brutal, Lethal 5+'], ['Twin chainswords', 'M', 5, 3, 4, 5, 'Ceaseless, Rending']], ab: [BKMB, BKX] },
      { k: 'bkdw', n: 'Dire Avenger Warrior', apl: 3, mv: 7, sv: 4, w: 8, base: 28, multi: 1, wp: [['Shuriken catapult', 'R', 4, 3, 3, 4, 'Rending'], ['Fists', 'M', 4, 3, 2, 4, '']], ab: [BKDT] },
      { k: 'bkhw', n: 'Howling Banshee Warrior', apl: 3, mv: 7, sv: 4, w: 8, base: 28, multi: 1, wp: [['Shuriken pistol', 'R', 4, 3, 3, 4, 'Range 8", Rending'], ['Power weapon', 'M', 4, 3, 4, 6, 'Lethal 5+']], ab: [BKBM] },
      { k: 'bksw', n: 'Striking Scorpion Warrior', apl: 3, mv: 7, sv: 3, w: 8, base: 28, multi: 1, wp: [['Shuriken pistol', 'R', 4, 3, 3, 4, 'Range 8", Rending'], ['Chainsword', 'M', 4, 3, 4, 5, 'Rending']], ab: [BKMB] },
    ],
    fac: [
      ['Aspect Techniques', 'Each technique belongs to one aspect and can only be used for operatives of that aspect. No more than one per activation or counteraction, and each one once per Turning Point (twice if all your operatives have the same aspect).'],
      ...BKT.map(x => [x[2], `${BKASP[x[1]][0]}. ${x[3]}`]),
    ],
    ploys: [
      ['Forewarned', 'S', 'When a ready operative of yours is shot at, you can re-roll all defence dice with the same result.'],
      ['Ruthless Poise', 'S', 'Melee weapons of your operatives have Ceaseless when they fight a ready enemy operative.'],
      ['Khaine’s Vengeance', 'S', 'Ranged weapons of your operatives have Ceaseless against an expended enemy operative.'],
      ['Dance of Death', 'S', 'Two of your operatives visible to and within 6" of each other swap their places.'],
      ['Bladewind', 'F', 'It can perform two Fight actions in this activation.', 'In the activation of one of your operatives.'],
      ['Starfall', 'F', 'It can perform two Shoot actions in this activation.', 'In the activation of one of your operatives.'],
      ['Fading Light', 'F', 'Fall Back costs it 1 less AP in this activation.', 'In the activation of one of your operatives, before or after an action.'],
      ['Contempt', 'F', 'Your opponent cannot re-roll the attack dice.', 'When one of your operatives is shot at or retaliates, after your opponent has rolled the attack dice and before re-rolls.'],
    ],
    eq: [
      ['Rune of Prophecy', 'Once per battle, after rolling for initiative, you add D3 to your result or subtract D3 from it.'],
      ['Rune of Shielding', 'Once per battle you can ignore the damage of one normal success against one of your operatives.'],
      ['Rune of Foresight', 'Roll a D3 when it is revealed: in the Strategy phase of the Turning Point with that number you gain 1 additional CP.'],
      ['Wraithbone Talisman', 'Once per Turning Point, when one of your operatives shoots, fights or retaliates and you have rolled two or more fails: one is discarded and another one becomes a normal success.', { tp: 1, seal: 1 }],
    ],
  },
  tokens: [
    { k: 'bkrh', n: 'Raging Heat of the Dying Flame', t: 'Being injured does not change its stats until the start of its next activation.', sym: 'flame', col: '#ffb35a', on: 'own', op: ['bkda', 'bkdw'], act: 1, c: 'R' },
    { k: 'bkog', n: 'One with the Gloom', t: 'With a Conceal order and in cover it is never a valid target, except within 2", until the start of its next activation.', sym: 'eye', col: '#7fe0a0', on: 'own', op: ['bkse', 'bksw'], act: 1, c: 'R' },
    { k: 'bkat', n: 'Aspect Techniques', t: 'Number of techniques used in this Turning Point.', sym: 'blade', col: '#e3c27a', on: 'own', num: 1, c: 'R', get: (s, o) => (teamTok(s, o) ? Object.values(bkU(s)).reduce((n, x) => n + x, 0) : 0) },
  ],
  MOM: {
    Bladewind: { at: 'act', keep: 1, if: a => (a.ca || a.int ? NOCA : '') },
    Starfall: { at: 'act', keep: 1, if: a => (a.ca || a.int ? NOCA : '') },
    'Fading Light': { at: 'act', keep: 1, if: a => (a.ca || a.int ? NOCA : '') },
    Contempt: { at: 'atk roll', by: 'd' },
  },
  HARM: { bkps: { n: 'Patient Stalk, Sudden Blow', i: 'tr|blades-of-khaine|Patient Stalk, Sudden Blow', t: 'One enemy operative that it has moved within control range of suffers D3+2 damage.', who: 'foe', d: 3, p: 2, no: 'Nobody' } },
  OPSQ: { 'Dance of Death': { t: 'Which two operatives, visible to and within 6" of each other, swap their places?', max: 2, do: (s, o) => (posMove(o), 'swaps its place') } },
  FREEFX: { 'Aspect Techniques': { 'Death of a Thousand Blades': [['s', 'a', { wr: { tor: 2 } }]], 'Vigilance of the Avenger': [['s', 'a', { wr: { leth: 5 } }]], 'Unstinting, Immovable': [['s', 'd', { n3: 'any' }]], 'Raging Heat of the Dying Flame': [['s', 'a', { noinj: 1 }], ['f', 'ad', { noinj: 1 }]], 'Scream-that-Steals': [['f', 'ad', { bs: 1 }]], 'Scorpion’s Eye': [['s', 'a', { wr: { seekl: 1 } }]], 'Merciless Strikes': [['f', 'a', { wr: { sho: 1 } }]] } },
  rules: [
    { n: 'Forewarned', m: 's', r: 'd', ploy: 1, if: c => !!c.o && c.o.st === 'R', fx: { rr: ['bkfw', 'val'] } },
    { n: 'Ruthless Poise', m: 'f', r: 'a', ploy: 1, if: c => !!c.x && c.x.st === 'R', fx: { wr: { cea: 1 } } },
    { n: 'Khaine’s Vengeance', m: 's', r: 'a', ploy: 1, if: c => !!c.x && c.x.st === 'X', fx: { wr: { cea: 1 } } },
    { n: 'Contempt', m: 'sf', r: 'd', fp: 'atk', fx: { norr: 1 } },
    { n: 'Defence Tactics', key: 'bkdt', m: 's', r: 'a', op: ['bkda', 'bkdw'], ask: 'it or the target contests an objective marker or your mission marker', fx: { wr: { bal: 1 } } },
    { n: 'Defence Tactics', key: 'bkdt', m: 'f', r: 'ad', op: ['bkda', 'bkdw'], ask: 'it contests an objective marker or one of your mission markers', fx: { wr: { bal: 1 } } },
    { n: 'Shimmershield', m: 's', r: 'd', if: c => !!c.xw.r.prc && ownOps(c.s).some(o => o.tpl === 'bkda' && loHas(o).includes('Shimmershield')), ask: 'it is visible to and within 2" of the Dire Avenger Exarch with the shimmershield, or it is that Exarch', fx: { noprc: 1 } },
    { n: 'Banshee Mask', m: 'f', r: 'a', op: ['bkhe', 'bkhw'], if: c => !isInj(c.x || {}), fx: { fhit: 1 } },
    { n: 'Mandiblasters', key: 'bkmb', m: 'f', r: 'a', op: ['bkse', 'bksw'], if: c => !!c.x && !(atkNow() || {}).bkmb, ask: 'inflict 2 damage at the start of this fight', fx: {}, on: c => { if (atkNow()) atkNow().bkmb = 1; harmDmg(c.xs, c.x, 2, 'Mandiblasters'); D().dW = c.x.w; if (c.x.inc) atkEnd(); } },
    { n: 'Aspect Techniques', key: 'bkcv', m: 's', r: 'a', op: ['bkda', 'bkdw'], wp: '^(twin )?shuriken catapult', if: c => bkCan(c.s, 'dt') || bkCan(c.s, 'va') || !!(atkNow() || {}).bkv, vars: [['dt', 'Death of a Thousand Blades: Torrent 2", one secondary target', { wr: { tor: 2 } }, c => bkOk(c.s, 'dt')], ['va', 'Vigilance of the Avenger: Lethal 5+', { wr: { leth: 5 } }, c => bkOk(c.s, 'va')]], on: (c, v) => { if (atkNow()) atkNow().bkv = v; bkUse(c.s, v); } },
    { n: 'Scorpion’s Eye', key: 'bkey', m: 's', r: 'a', op: ['bkse', 'bksw'], wp: '^shuriken pistol', if: c => bkOk(c.s, 'se'), ask: 'use this Aspect Technique: Seek Light', fx: { wr: { seekl: 1 } }, on: c => { if (atkNow()) atkNow().bkv = 'se'; bkUse(c.s, 'se'); } },
    { n: 'Raging Heat of the Dying Flame', m: 's', r: 'a', if: c => hasTok(c.o, 'bkrh'), fx: { noinj: 1 } },
    { n: 'Raging Heat of the Dying Flame', m: 'f', r: 'ad', if: c => hasTok(c.o, 'bkrh'), fx: { noinj: 1 } },
    { n: 'Unstinting, Immovable', m: 's', r: 'd', if: () => !!dFx('bkui'), fx: { n3: 'any' } },
    { n: 'Scream-that-Steals', m: 'f', r: 'ad', if: c => !!dFx('bkst' + c.side), fx: { bs: 1 } },
    { n: 'Merciless Strikes', m: 'f', r: 'a', if: () => !!dFx('bkms0'), fx: { wr: { sho: 1 } } },
  ],
  btns: [
    { k: 'bksh', n: 'The Slicing Hurricane', op: ['bkda', 'bkdw'], if: (a, o, s) => !a.atk && bkCan(s, 'sh') && didAct(a, 'rep') && o.order === 'E', lab: 'The Slicing Hurricane: shoot during this Reposition', do: (a, o, v, s) => (bkUse(s, 'sh'), (a.bkSH = 1), 'Shoot in the middle of the Reposition, then use the rest of the distance') },
    { k: 'bkrh', n: 'Raging Heat of the Dying Flame', op: ['bkda', 'bkdw'], if: (a, o, s) => ownAct(a) && !a.atk && bkCan(s, 'rh'), lab: 'Raging Heat of the Dying Flame: ignore being injured', do: (a, o, v, s) => (bkUse(s, 'rh'), tokOn(o, 'bkrh', 'being injured does not change its stats until its next activation')) },
    { k: 'bkac', n: 'Acrobatic', op: ['bkhe', 'bkhw'], if: (a, o, s) => !a.atk && bkCan(s, 'ac'), lab: 'Acrobatic: in this move', do: (a, o, v, s) => (bkUse(s, 'ac'), 'it ignores vertical distances and can move through enemy operatives') },
    { k: 'bkwo', n: 'The Woe', op: ['bkhe', 'bkhw'], if: (a, o, s) => ownAct(a) && !a.atk && bkCan(s, 'wo') && a.bkK && a.acts.length === 2 && a.acts[0][0] === 'chg' && a.acts[1][0] === 'fgt', lab: 'The Woe: free Charge with the rest of the distance', do: (a, o, v, s) => (bkUse(s, 'wo'), posMove(o), (a.cr = 1), 'free Charge with the distance that was left') },
    { k: 'bkps', n: 'Patient Stalk, Sudden Blow', op: ['bkse', 'bksw'], if: (a, o, s) => !a.atk && bkCan(s, 'ps') && o.order === 'C' && (a.acts[a.acts.length - 1] || [])[0] === 'rep', lab: 'Patient Stalk, Sudden Blow: D3+2 damage to an enemy operative that it passed', do: (a, o, v, s) => (bkUse(s, 'ps'), harmAsk('bkps', s, o), '') },
    { k: 'bkog', n: 'One with the Gloom', op: ['bkse', 'bksw'], if: (a, o, s) => ownAct(a) && !a.atk && bkCan(s, 'og'), lab: 'One with the Gloom: no valid target in cover', do: (a, o, v, s) => (bkUse(s, 'og'), tokOn(o, 'bkog', 'with a Conceal order and in cover it is no valid target until its next activation')) },
  ],
  hints: [{ n: 'Aspect Techniques', if: (a, o, s) => !!bkA(o) && BKT.some(x => bkCan(s, x[0]) && x[1] === bkA(o)), t: (a, o, s) => `possible in this Turning Point: ${BKT.filter(x => x[1] === bkA(o) && bkCan(s, x[0])).map(x => x[2]).join('; ')}.` }],
  hooks: {
    hide: smallHide(s => isBk(s), o => hasTok(o, 'bkog'), 'One with the Gloom'),
    twice: (a, o, k) => {
      if (k === 'chg' || !isBk(a.s) || !ownAct(a) || !isTeamOp(o)) return false;
      if (fpOn(a, k === 'fgt' ? 'Bladewind' : 'Starfall')) return true;
      return /^bk(da|he|se)$/.test(o.tpl) && a.acts.filter(x => x[0] === (k === 'fgt' ? 'sht' : 'fgt')).length < 2;
    },
    less: (a, o, k, c) => (k === 'fb' && isBk(a.s) && fpOn(a, 'Fading Light') ? [Math.max(0, c - 1)] : null),
    injIgn: (s, o) => (hasTok(o, 'bkrh') ? 'Raging Heat of the Dying Flame' : ''),
    wps: (s, o) => (isBk(s) && bkA(o) === 'h' && isTeamOp(o) && (bkCan(s, 'sk') || (atkNow() || {}).bkv === 'sk') ? [['Shriek-that-kills', 'R', 5, 3, 1, 2, 'Range 6", Saturate, Seek Light, Stun, Torrent 1"']] : []),
    wpWhy: (a, o, x) => (a.bkSH && !didAct(a, 'sht') && !/shuriken/i.test(x[0]) ? 'The Slicing Hurricane: only a shuriken weapon' : ''),
    fired: (a, d) => {
      if (d.mode === 'shoot' && isBk(d.as) && (d.aw || {}).n === 'Shriek-that-kills') bkUse(d.as, 'sk');
    },
    react: t => {
      const d = D(),
        F = (d.res || {}).f,
        L = [],
        q = (s, k, v, x, y) => L.push({ s, n: x, h: `<h3>${esc(pname(s))}: use ${esc(x)}?${nib(x, s)}</h3><p class="sm">${esc(y)}</p><div class="row"><button class="pri" data-a="f:bkt" data-s="${s}" data-k="${k}" data-v="${v}">Use ${esc(x)}</button></div>` }),
        N = k => BKT.find(x => x[0] === k);
      if (d.mode === 'shoot' && t.st === 'def' && bkA(dOp(1)) === 'd' && bkCan(d.ds, 'ui') && !dFx('bkui') && rrDice('d').filter(x => !x.auto && rrCls('d', x) === 'f').length > 1) q(d.ds, 'ui', 'bkui', N('ui')[2], 'One failed save becomes a normal one.');
      if (d.mode === 'fight' && t.st === 'roll') [0, 1].forEach(i => bkA(dOp(i)) === 'h' && bkCan(i ? d.ds : d.as, 'st') && !dFx('bkst' + i) && q(i ? d.ds : d.as, 'st', 'bkst' + i, N('st')[2], 'After the re-rolls: it blocks with one success before the normal order.'));
      if (d.mode === 'fight' && t.st === 'strike' && F && !F.turn && critNow() && bkA(dOp(0)) === 's' && bkCan(d.as, 'ms') && !F.log.some(x => !x.s && x.k === 'c')) q(d.as, 'ms', 'bkms0', N('ms')[2], 'The weapon has Shock from this strike on.');
      /* Rune of Shielding: the damage of one normal success is ignored */
      if (/^(res|strike)$/.test(t.st)) {
        const i = atkVictimSide(),
          s = atkVictim();
        if (isBk(s) && dOp(i) && isTeamOp(dOp(i)) && eqHas(s, 'Rune of Shielding') && !onceTP(s, 'bkrs') && !((dFx('ros') || [])[i]) && atkNum('normal')) q(s, 'rs', i, 'Rune of Shielding', 'The damage of one normal success is ignored, once per battle.');
      }
      return L;
    },
    click: (x, b) => {
      const s = +b.dataset.s,
        k = b.dataset.k;
      if (x === 'bkrt') {
        if (!atkNow() || !bkCan(s, 'rt')) return false;
        push();
        bkUse(s, 'rt');
        atkNow().bkRT = 1;
        D().res.f.log.push('Rain of Tears: the fight ends.');
        D().res.f.done = true;
        return true;
      }
      if (x !== 'bkt' || !atkNow() || !isBk(s)) return false;
      push();
      const f = (D().fx = D().fx || {});
      if (k === 'rs') {
        onceDo(s, 'bkrs');
        f.ros = (f.ros || [0, 0]).slice();
        f.ros[+b.dataset.v] = 1;
        f.rosN = 'Rune of Shielding';
        return true;
      }
      if (!bkCan(s, k)) return false;
      bkUse(s, k);
      f[b.dataset.v] = 1;
      return true;
    },
    fight: F => {
      const l = F.log[F.log.length - 1],
        s = D().as;
      return atkNow() && !F.done && l && l.s === 0 && l.k === 'c' && isBk(s) && bkA(dOp(0)) === 'h' && bkCan(s, 'rt') ? `<div class="row"><button data-a="f:bkrt" data-s="${s}">Rain of Tears: end the fight, free Fall Back of up to 3"</button>${nib('Rain of Tears', s)}</div>` : '';
    },
    fought: (F, A0) => {
      if (!(atkNow() || {}).bkRT || !A0 || A0.inc) return;
      posMove(A0);
      if (g().act) g().act.cr = 0;
      log(`${A0.name}: free Fall Back of up to 3" (Rain of Tears)`);
    },
    inc: (s, o) => {
      const [f, x] = killer(s, o) || [],
        a = g().act;
      if (f == null || f === s || !isBk(f) || !x || x.inc || D().mode !== 'fight') return;
      if (a && a.id == x.id) a.bkK = 1;
      if (bkA(x) === 's' && bkCan(f, 'sf')) tmAskQ(f, 'bksf', 'Strike and Fade', { id: x.id });
    },
    ...pendH({
      bksf: ynH(p => `Is ${opAt(p.s, p.id).name} no longer within 3" of enemy operatives, and does it use Strike and Fade?`, 'Conceal order and free Dash', 'No', (p, y) => {
        const o = opAt(p.s, p.id);
        if (!y || !o || o.inc) return;
        bkUse(p.s, 'sf');
        o.order = 'C';
        posMove(o);
        log(`${o.name}: Strike and Fade, Conceal order and a free Dash`);
      }),
    }),
    ini: s => (isBk(s) && eqHas(s, 'Rune of Prophecy') && !onceTP(s, 'bkrp') ? ['Rune of Prophecy', 'Once per battle.', [['p', 'add D3', d => d + d3()], ['m', 'subtract D3', d => d - d3()]], () => onceDo(s, 'bkrp')] : null),
    rd: s => (isBk(s) && g().tp === 1 && eqHas(s, 'Rune of Foresight') ? [rdDie(s, { k: 'bkrf', n: 'Rune of Foresight', info: 'fe|blades-of-khaine|Rune of Foresight', die: 3, t: 'You gain 1 additional CP in the Turning Point with this number.', say: r => `D3 = ${r}: 1 additional CP in Turning Point ${r}`, do: r => { (g().bkF = g().bkF || [0, 0])[s] = +r; if (+r === 1) g().cp[s]++; } })] : []),
    ready: () => [0, 1].filter(s => isBk(s) && g().tp > 1 && (g().bkF || [])[s] === g().tp).forEach(s => (g().cp[s]++, log(`${pname(s)}: Rune of Foresight, 1 additional CP`))),
  },
});
/* ================= CODE ================= */
/* G.bkU[s] = { tp, technique: number of uses in it };   a.bkT = { player: 1 } a technique was used in this activation;   atk.bkv = technique selected for this shot;   a.bkSH = The Slicing Hurricane;   a.bkK = it has incapacitated an enemy operative in a fight;   G.bkF[s] = Turning Point of Rune of Foresight */
const isBk = s => isT(s, 'blades-of-khaine') && !gbNpo(s);
const bkU = s => {
  const u = ((g() || {}).bkU || [])[s] || {};
  return u.tp === g().tp ? u.n : {};
};
const bkCan = (s, k) => {
  const a = g() && g().act;
  if (!isBk(s) || !a || (a.bkT || {})[s]) return false;
  return (bkU(s)[k] || 0) < (new Set(g().ops[s].filter(isTeamOp).map(bkA)).size === 1 ? 2 : 1);
};
const bkOk = (s, k) => (atkNow() || {}).bkv === k || (!(atkNow() || {}).bkv && bkCan(s, k));
function bkUse(s, k) {
  const G = g();
  if (!bkCan(s, k)) return;
  const n = Object.assign({}, bkU(s), { [k]: (bkU(s)[k] || 0) + 1 });
  (G.bkU = (G.bkU || [0, 0]).slice())[s] = { tp: G.tp, n };
  G.act.bkT = Object.assign({}, G.act.bkT, { [s]: 1 });
  log(`${pname(s)}: Aspect Technique ${BKT.find(x => x[0] === k)[2]}`);
}
/* Seek & Destroy and the archetypes of the aspects that the kill team has most of; all four as long as nobody is selected */
function bkArch(i) {
  const n = {};
  (S.cfg.p[i].roster || []).forEach(r => bkA(r) && (n[bkA(r)] = (n[bkA(r)] || 0) + 1));
  const m = Math.max(0, ...Object.values(n));
  return m ? ARCH.filter(x => x === 'Seek & Destroy' || Object.keys(n).some(k => n[k] === m && BKASP[k][1] === x)) : ARCH.slice();
}

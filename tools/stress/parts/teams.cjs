/* Stories about the Raveners and the Death Korps: actions, activations, gambits, tokens, limits. How a story works: status.cjs */
const { tell } = require('./status.cjs'),
  { roster } = require('./effects.cjs');
const AoD = 'angel-of-death',
  RV = 'raveners',
  DK = 'death-korps';
const gam = async (s, side, tp) => {
  await s.run('go', 'gambit', tp, { skip: 1 });
  await again(s, side);
};
/* the player is up again after the pass of the opponent */
const again = async (s, side) => {
  for (let i = 0; i < 4 && (await s.run('gambit')).turn !== side; i++) await s.run('press', '#step [data-a=gb-pass]');
};
const btn = (s, k, x) => s.run('press', `#step [data-a="f:${k}"]${x || ''}`);
const has = async (s, k, x) => (await s.run('count', `#step [data-a="f:${k}"]${x || ''}`)) > 0;
const tap = (s, i) => s.run('press', `#step [data-a="f:dko"][data-v="${i}"]`);

const RAVENERS = [
  ['raveners.burrow', 'Burrow and Predatory Instincts: down, up with −2" Move, only Burrow while underground, two Fight actions', async s => {
    await s.meet([RV, 'rvwa'], [AoD, 'iw'], { active: 0 });
    let o = await s.op(s.a);
    const mv = o.move;
    await s.run('act', 'unique:Burrow', 0, 1);
    o = await s.op(s.a);
    s.is([o.under, (await s.run('state')).act.ap], [true, 1], 'underground, AP after Burrow in enemy control range');
    const l = await s.run('actions');
    s.is(Object.entries(l).filter(([, x]) => !x[2]).map(([k]) => k), [], 'possible after Burrow (same action not twice)');
    await s.run('end');
    await s.run('activate', s.a, 'Engage');
    s.is(Object.entries(await s.run('actions')).filter(([, x]) => !x[2]).map(([k]) => k), ['unique:Burrow'], 'possible while underground');
    await s.run('act', 'unique:Burrow');
    o = await s.op(s.a);
    s.is([o.under, o.move], [false, mv - 2], 'in the killzone, Move after coming up');
    await s.run('end');
    s.is((await s.op(s.a)).move, mv, 'Move after the activation');
    await s.run('activate', s.a, 'Engage');
    await s.run('act', 'fgt', 0, 1);
    s.is((await s.run('actions')).fgt[2], '', 'second Fight action');
    s.ok((await s.run('range')).near.sht, 'Shoot possible within enemy control range');
    await s.run('act', 'fgt', 0, 1);
    s.ok((await s.run('actions')).fgt[2], 'third Fight action possible');
    await s.run('end');
    await s.run('activate', s.a, 'Engage');
    await s.run('act', 'sht', 0, 0);
    s.is((await s.run('actions')).sht[2], 'performed', 'second Shoot action');
  }],
  ['raveners.counter', 'Predatory Instincts: counteracts with a Conceal order, may change it, one free Burrow besides the action, no mission action after it', async s => {
    await s.meet([RV, 'rvwa'], [AoD, 'iw'], { put: [{ order: 'Conceal' }] });
    s.ok(await s.run('counter', s.a), 'cannot counteract with a Conceal order');
    await btn(s, 'pord');
    s.is((await s.op(s.a)).order, 'Engage', 'order after changing it');
    await s.run('act', 'unique:Burrow');
    s.is([(await s.op(s.a)).under, (await s.run('state')).act.ap], [true, 0], 'underground without AP');
    await s.run('end');
    s.is((await s.op(s.a)).countered, true, 'has counteracted');
    await s.run('put', s.a, { fresh: 1, under: 1 });
    await s.run('go', 'fire', 2, {});
    await s.run('counter', s.a);
    await s.run('act', 'unique:Burrow');
    s.is((await s.run('actions')).fgt[2], '', 'Fight after the free Burrow');
    s.ok((await s.run('actions')).pick[2], 'Pick Up Marker (a mission action) after the free Burrow');
  }],
  ['raveners.poison', 'Poison of the Raveners: a token only from critical successes; D3 damage on activation, the token stays', async s => {
    await s.meet([RV, 'rvfe'], [AoD, 'iw'], { active: 0 });
    await s.run('hit', { mode: 'shoot', att: s.a, def: s.b, weapon: 'Toxic glands', a: [5, 5, 1, 1, 1], d: [1, 1, 1], c: { cover: 'none' } });
    let o = await s.op(s.b);
    s.is([o.w < 14, o.tok.rpois], [true, undefined], 'wounded, token after normal successes');
    await s.run('end');
    await s.run('put', s.b, { fresh: 1 });
    await s.run('activate', s.a, 'Engage');
    await s.run('hit', { mode: 'shoot', att: s.a, def: s.b, weapon: 'Toxic glands', a: [6, 1, 1, 1, 1], d: [1, 1, 1], c: { cover: 'none' } });
    s.is((await s.op(s.b)).tok.rpois, 1, 'token after a critical success');
    await s.run('end');
    await s.run('put', s.b, { w: 10 });
    await s.run('activate', s.b);
    s.is((await s.op(s.b)).w, 10, 'damage before the D3 roll');
    await s.run('d3', 2);
    o = await s.op(s.b);
    s.is([o.w, o.tok.rpois], [8, 1], 'wounds and token after a D3 of 2');
    await s.run('end');
    await s.run('put', s.b, { w: 1 });
    await s.run('activate', s.b);
    await s.run('d3', 1);
    s.is([(await s.op(s.b)).dead, (await s.run('state')).act], [true, null], 'incapacitated, no active operative');
  }],
  ['raveners.flesh', 'Metamorphic Flesh: regains D3 lost wounds on activation, not when counteracting', async s => {
    await s.meet([RV, 'rvwa'], [AoD, 'iw'], { equip: [['Metamorphic Flesh']], put: [{ w: 5 }] });
    await s.run('activate', s.a, 'Engage');
    await s.run('d3', 3);
    s.is((await s.op(s.a)).w, 8, 'wounds after a D3 of 3');
    await s.run('end');
    await s.run('counter', s.a);
    s.is(await s.run('asks'), [], 'D3 asked when counteracting');
  }],
  ['raveners.lunge', 'Toxic Lunge: D3+2 damage and a Poison token; possible underground; not with Burrowing Strike', async s => {
    await s.meet([RV, 'rvfe'], [AoD, 'iw'], { active: 0 });
    await s.run('act', 'unique:Toxic Lunge', 1);
    await s.run('target', s.b);
    await s.run('d3', 2);
    let o = await s.op(s.b);
    s.is([o.w, o.tok.rpois], [10, 1], 'wounds and token');
    await s.run('end');
    await s.run('put', s.a, { under: 1 });
    await s.run('activate', s.a, 'Engage');
    s.is(Object.entries(await s.run('actions')).filter(([, x]) => !x[2]).map(([k]) => k).sort(), ['unique:Burrow', 'unique:Toxic Lunge'], 'possible while underground');
    await s.run('act', 'unique:Burrow');
    s.is(await s.run('ploy', 0, 'Burrowing Strike'), '', 'Burrowing Strike after Burrow');
    await s.run('refuse');
    s.ok((await s.run('actions'))['unique:Toxic Lunge'][2], 'Toxic Lunge after Burrowing Strike in the same activation');
  }],
  ['raveners.sac', 'Distend Dorsal Sac lasts until the venom bolt has been shot or the operative burrows', async s => {
    await s.meet([RV, 'rvve'], [AoD, 'iw'], { active: 0 });
    await s.run('act', 'unique:Distend Dorsal Sac');
    s.is((await s.op(s.a)).sac, true, 'active');
    await s.run('end');
    s.is((await s.op(s.a)).sac, true, 'active after the activation');
    await s.run('activate', s.a, 'Engage');
    await s.run('act', 'sht', 0, 0);
    await s.run('hit', { mode: 'shoot', att: s.a, def: s.b, weapon: 'Venom bolt (focused)', a: [5, 1, 1, 1, 1], d: [6, 6, 6], c: { cover: 'none' } });
    await s.run('end');
    s.is((await s.op(s.a)).sac, false, 'active after shooting with the venom bolt');
    await s.run('activate', s.a, 'Engage');
    await s.run('act', 'unique:Distend Dorsal Sac');
    await s.run('act', 'unique:Burrow');
    s.is((await s.op(s.a)).sac, false, 'active after Burrow');
  }],
  ['raveners.hunter', 'Hypersensory Hunter: Charge with a Conceal order after Burrow in the same activation', async s => {
    await s.meet([RV, 'rvtr'], [AoD, 'iw'], { put: [{ under: 1 }], active: 0, order: 'Conceal' });
    await s.run('act', 'unique:Burrow');
    s.is((await s.run('actions')).chg[2], '', 'Charge with Conceal after Burrow');
    await s.run('end');
    await s.run('activate', s.a, 'Conceal');
    s.ok((await s.run('actions')).chg[2], 'Charge with Conceal without Burrow');
  }],
  ...[0, 1].map(hits => ['raveners.ambush.' + (hits ? 'done' : 'cancelled'), `Subterranean Ambush interrupts an enemy activation${hits ? '; afterwards the opponent activates next' : ' and is cancelled without an attack'}; once per Turning Point`, async s => {
    await s.meet([RV, 'rvtr'], [AoD, 'iw'], { put: [{ under: 1 }], active: 1 });
    s.ok(!(await has(s, 'amb')), 'offered before the enemy operative has moved');
    await s.run('act', 'rep');
    await btn(s, 'amb');
    s.is((await s.run('state')).act.id, s.a, 'active operative');
    await s.run('tapOrder', 'Engage');
    await s.run('act', 'unique:Burrow');
    if (hits) {
      await s.run('near', 0);
      await s.run('act', 'sht', 1, 0);
      s.is(await s.run('aims'), [s.b], 'only this enemy operative is a target');
      await s.run('press', '#step [data-a=at-hand]');
      await s.run('hit', { mode: 'shoot', att: s.a, def: s.b, weapon: 'Pincer tail', a: [5, 1, 1, 1], d: [1, 1, 1], c: { cover: 'none' } });
    }
    await s.run('finish');
    const x = await s.run('state'),
      o = await s.op(s.a);
    s.is([x.act && x.act.id, o.ready, o.under], [s.b, !hits, !hits], 'the enemy activation goes on; Tremorscythe ready, underground');
    await s.run('finish');
    s.is((await s.run('state')).turn, hits ? 1 : 0, 'player who activates next');
    if (!hits) return;
    await s.run('put', s.a, { under: 1, ready: 1 });
    await s.run('activate', s.b);
    await s.run('act', 'rep');
    s.ok(!(await has(s, 'amb')), 'possible a second time in the same Turning Point');
  }]),
  ['raveners.tunnel', 'Tunnel: one marker as a gambit in each of the first four Turning Points; Synaptic Link: 1CP, nothing or damage', async s => {
    await s.meet([RV, 'rvpr'], [AoD, 'iw'], {});
    await gam(s, 0, 2);
    await btn(s, 'tun', '[data-s="0"]');
    await again(s, 0);
    s.ok(!(await has(s, 'tun')), 'a second marker in the same Turning Point');
    const cp = (await s.run('state')).cp[0];
    await s.run('press', '#step [data-a=d3][data-k="syn|0"][data-v="4"]');
    s.is((await s.run('state')).cp[0], cp + 1, 'CP after a 4 in Turning Point 2');
    await gam(s, 0, 3);
    const w = (await s.op(s.a)).w;
    await s.run('press', '#step [data-a=d3][data-k="syn|0"][data-v="2"]');
    s.is((await s.op(s.a)).w, w - 2, 'wounds after a 2 in Turning Point 3');
    s.ok(!(await s.run('count', '#step [data-a=d3][data-k="syn|0"]')), 'Synaptic Link a second time');
  }],
  ['raveners.writhe', 'Writhe Out of Sight: a Ravener in the killzone goes underground in the Gambit step', async s => {
    await s.meet([RV, 'rvwa'], [AoD, 'iw'], {});
    await gam(s, 0, 2);
    s.is(await s.run('ploy', 0, 'Writhe Out of Sight'), '', 'use of the ploy');
    await s.run('press', `#step [data-a=pch][data-v="${s.a}"]`);
    s.is((await s.op(s.a)).under, true, 'underground');
  }],
  ['raveners.setup', 'Set-up: all but two Raveners can start underground; at the end of the battle they are incapacitated', async s => {
    await s.run('start', { teams: [RV, AoD], rosters: [['rvpr', 'rvfe', 'rvtr', 'rvve', 'rvwr'], ['asg', 'aig', 'iw', 'es', 'hig', 'aiw']] }, 'pre-deploy');
    const ids = (await s.run('state')).ops[0].map(o => o.id);
    let n = 0;
    for (const id of ids) if (await has(s, 'ugs', `[data-id="${id}"]:not([disabled])`)) (await btn(s, 'ugs', `[data-id="${id}"]`), n++);
    s.is([n, (await s.run('state')).ops[0].filter(o => o.under).length], [3, 3], 'underground of five');
    for (const x of [0, 1]) await s.run('press', `#step .pri[data-a="o:dep"][data-s="${x}"]`);
    s.is(await s.run('count', '[data-a=next][disabled]'), 1, 'waits for Tunnel marker 0');
    await btn(s, 'tun0', '[data-s="0"]');
    s.is([await has(s, 'tun0'), await s.run('count', '[data-a=next][disabled]')], [false, 0], 'Tunnel marker 0 is placed, the battle can begin');
    await s.run('go', 'end', 4, { skip: 1 });
    s.is((await s.run('state')).ops[0].filter(o => o.dead).length, 3, 'incapacitated at the end of the battle');
  }],
  ['raveners.senses', 'Heightened Senses: once per battle the own dice of the initiative roll-off again', async s => {
    await s.meet([RV, 'rvwa'], [AoD, 'iw'], { equip: [['Heightened Senses']], put: [{ under: 1 }] });
    await s.run('go', 'init', 2, { skip: 1 });
    await s.run('dice', [2, 5]);
    await s.run('press', '#step [data-a=ro-roll]');
    await s.run('dice', [6]);
    await btn(s, 'hs');
    s.is((await s.run('roll')).d, [6, 5], 'dice after the re-roll');
    s.ok(!(await has(s, 'hs')), 'a second time');
  }],
  ['raveners.ploys', 'Slithering Evasion: Fall Back 1AP less, Charge within control range. Death Frenzy: D3 to each enemy operative within control range, 2D3 with the Dorsal Sac', async s => {
    await s.meet([RV, 'rvve'], [AoD, 'iw'], { active: 0 });
    await s.run('cp', [5, 5]);
    s.is(await s.run('ploy', 0, 'Slithering Evasion'), '', 'use of the ploy');
    const l = await s.run('range'),
      a = await s.run('actions');
    s.is([l.near.chg, l.near.fb, a.fb[1]], ['', '', 1], 'Charge and Fall Back within control range, AP of Fall Back');
    await s.run('act', 'unique:Distend Dorsal Sac');
    await s.run('end');
    await s.run('activate', s.b, 'Engage');
    await s.run('put', s.a, { w: 3 });
    await s.run('hit', { mode: 'shoot', att: s.b, def: s.a, weapon: 'Bolt rifle', a: [6, 6, 6, 6], d: [1, 1, 1], c: { cover: 'none' } });
    s.ok(/Death Frenzy/.test(await s.run('text', '#step')), 'Death Frenzy is not asked for');
    s.is(await s.run('ploy', 0, 'Death Frenzy'), '', 'use of the ploy');
    s.ok(/2D3/.test(await s.run('text', '#step', 1)) || (await s.run('tapFor', 'f:tg', s.b), /2D3/.test(await s.run('text', '#step', 1))), '2D3 with the active Dorsal Sac');
  }],
];

const KORPS = [
  ['death-korps.orders', 'Guardsmen Orders, Inspirational Leadership, Adaptive Orders: gambit of the Watchmaster for the operatives within 6", the newest order replaces the older one, Move! Move! Move! only for Reposition, until the end of the Turning Point', async s => {
    await s.meet([DK, 'dktr'], [AoD, 'iw'], {});
    await gam(s, 0, 2);
    await btn(s, 'dkg');
    await tap(s, 'k:aim');
    s.is([await s.run('count', '#step [data-a="f:dko"].on'), await s.run('count', '#step [data-a="f:dko"][data-v="ok"][disabled]')], [1, 0], 'marked at the start (only the Watchmaster), order cannot be issued yet');
    s.is(await s.run('count', `#step [data-a="f:dko"].on[data-v="i:${await s.run('idOf', 0, 'dkwm')}"]`), 1, 'the Watchmaster itself is marked');
    await tap(s, 'i:' + s.a);
    await tap(s, 'ok');
    if (await has(s, 'dko', '[data-v="vn"]')) await tap(s, 'vn');
    s.is([(await s.op(s.a)).tok.aim, (await s.op(await s.run('idOf', 0, 'dksn'))).tok.aim], [1, undefined], 'order of an operative within 6" and of one further away');
    s.ok(!(await has(s, 'dkg')), 'a second order as a gambit');
    await s.run('go', 'fire', 2, {});
    const wm = await s.run('idOf', 0, 'dkwm');
    await s.run('cp', [2, 2]);
    await s.run('activate', wm, 'Engage');
    s.is(await s.run('ploy', 0, 'Inspirational Leadership'), '', 'Inspirational Leadership');
    await tap(s, 'k:mov');
    await tap(s, 'i:' + s.a);
    await tap(s, 'ok');
    if (await has(s, 'dko', '[data-v="vn"]')) await tap(s, 'vn');
    s.is([(await s.op(s.a)).tok.aim, (await s.op(s.a)).tok.mov, (await s.run('state')).cp[0]], [undefined, 1, 1], 'old and new order, CP (the Watchmaster has already issued one as a gambit)');
    await s.nextTP();
    s.is((await s.op(s.a)).tok.mov, undefined, 'order in the next Turning Point');
    await s.run('activate', wm, 'Engage');
    const cp = (await s.run('state')).cp[0];
    await s.run('ploy', 0, 'Inspirational Leadership');
    s.is((await s.run('state')).cp[0], cp, 'Adaptive Orders: CP when no order was issued as a gambit');
  }],
  ['death-korps.relay', 'Relay Orders: everybody receives the order, APL −1 for the Vox-operator until the end of its next activation, once per Turning Point. Comm-Beads: one operative', async s => {
    await s.meet([DK, 'dkvo'], [AoD, 'iw'], { equip: [['Comm-Beads']] });
    const wm = await s.run('idOf', 0, 'dkwm'),
      sn = await s.run('idOf', 0, 'dksn');
    await s.run('activate', wm, 'Engage');
    await s.run('ploy', 0, 'Inspirational Leadership');
    await tap(s, 'k:fix');
    await tap(s, 'one');
    await tap(s, 'i:' + s.a);
    await tap(s, 'ok');
    await tap(s, 'vy');
    s.is([(await s.op(sn)).tok.fix, (await s.op(s.a)).aplNow], [1, 1], 'order of an operative out of range, APL of the Vox-operator');
    await s.run('end');
    await s.run('activate', s.a, 'Engage');
    s.is((await s.op(s.a)).aplNow, 1, 'APL in its next activation');
    await s.run('end');
    s.is((await s.op(s.a)).aplNow, 2, 'APL afterwards');
  }],
  ['death-korps.group', 'Group Activation: a second Trooper right after the first one, then the opponent. Directive: the selected operative right after the Confidant', async s => {
    await s.run('start', { teams: [DK, AoD], rosters: [['dkwm', 'dkco', 'dktr', 'dktr', 'dktr', 'dkmd', 'dkbr', 'dksa', 'dksn', 'dksp', 'dkve', 'dkvo', 'dkze', 'dktr'], ['asg', 'aig', 'iw', 'es', 'hig', 'aiw']] }, 'fire');
    const st = await s.run('state'),
      T = st.ops[0].filter(o => o.tpl === 'dktr').map(o => o.id),
      can = () => s.run('offered');
    s.a = T[0];
    await s.run('activate', T[0], 'Engage');
    await s.run('finish');
    s.is([(await s.run('state')).turn, (await can()).sort()], [0, T.slice(1).sort()], 'player and operatives after the first Trooper');
    await s.run('activate', T[1], 'Engage');
    await s.run('finish');
    s.is((await s.run('state')).turn, 1, 'player after the second Trooper');
    await s.run('activate', st.ops[1][0].id, 'Engage');
    await s.run('finish');
    const co = await s.run('idOf', 0, 'dkco'),
      sn = await s.run('idOf', 0, 'dksn');
    await s.run('activate', co, 'Engage');
    await s.run('near', 0);
    await btn(s, 'dir', `[data-id="${sn}"]`);
    await s.run('finish');
    s.is([(await s.run('state')).turn, await can()], [0, [sn]], 'player and operatives after the Directive');
    await s.run('activate', sn, 'Engage');
    await s.run('finish');
    s.is((await s.run('state')).turn, 1, 'player after the operative of the Directive');
  }],
  ['death-korps.medic', 'Medic!: stays in play with 1 wound, both APL −1, once per Turning Point; the Medikit does not heal it in this Turning Point', async s => {
    await s.meet([DK, 'dktr'], [AoD, 'iw'], { active: 1 });
    const md = await s.run('idOf', 0, 'dkmd'),
      hit = id => s.run('hit', { mode: 'shoot', att: s.b, def: id, weapon: 'Bolt rifle', a: [6, 6, 6, 6], d: [1, 1, 1], c: { cover: 'none' } });
    await hit(s.a);
    s.ok(await has(s, 'pend'), 'Medic! is not asked for');
    await btn(s, 'pend');
    const o = await s.op(s.a);
    s.is([o.dead, o.w, o.aplNow, (await s.op(md)).aplNow], [false, 1, 1, 1], 'incapacitated, wounds, APL of both');
    await s.run('end');
    await s.run('activate', s.b, 'Engage');
    const sn = await s.run('idOf', 0, 'dksn');
    await hit(sn);
    s.is([(await s.op(sn)).dead, (await s.run('state')).pend.some(p => /Medic/.test(p))], [true, false], 'incapacitated, asked a second time in the same Turning Point');
    await s.run('end');
    await s.run('activate', md, 'Engage');
    await s.run('act', 'unique:Medikit', 1);
    s.ok(!(await s.run('targets')).includes(s.a), 'the Medikit heals the saved operative');
  }],
  ['death-korps.medicno', 'Medic! refused: the operative is incapacitated and the ploys of this moment are asked. In Death, Atonement: one free action', async s => {
    await s.meet([DK, 'dktr'], [AoD, 'iw'], { active: 1 });
    await s.run('cp', [3, 3]);
    await s.run('hit', { mode: 'shoot', att: s.b, def: s.a, weapon: 'Bolt rifle', a: [6, 6, 6, 6], d: [1, 1, 1], c: { cover: 'none' } });
    await btn(s, 'pendx');
    s.is([(await s.op(s.a)).dead, /Atonement/.test(await s.run('text', '#step'))], [true, true], 'incapacitated, In Death, Atonement asked');
    await s.run('ploy', 0, 'In Death, Atonement');
    s.is((await s.run('state')).act.id, s.a, 'the incapacitated operative acts');
    await s.run('tapOrder', 'Engage');
    await s.run('act', 'dash');
    await s.run('finish');
    s.is((await s.run('state')).act.id, s.b, 'the enemy activation goes on');
  }],
  ['death-korps.actions', 'Medikit 2D3; Spot marks one enemy operative until the end of the Turning Point; Signal: +1 APL until the end of the next activation', async s => {
    await s.meet([DK, 'dkmd'], [AoD, 'iw'], {});
    const sp = await s.run('idOf', 0, 'dksp'),
      vo = await s.run('idOf', 0, 'dkvo'),
      tr = await s.run('idOf', 0, 'dksn');
    await s.run('put', tr, { w: 1 });
    await s.run('activate', s.a, 'Engage');
    await s.run('act', 'unique:Medikit', 1);
    await s.run('target', tr);
    await s.run('d3', 5);
    s.is((await s.op(tr)).w, 6, 'wounds after a 2D3 of 5');
    await s.run('end');
    await s.run('activate', sp, 'Engage');
    await s.run('act', 'unique:Spot', 1);
    await s.run('target', s.b);
    s.is((await s.op(s.b)).tok.spot, 1, 'Spot token');
    await s.run('end');
    await s.run('activate', vo, 'Engage');
    await s.run('act', 'unique:Signal', 1);
    s.ok(!(await s.run('targets')).includes(vo), 'Signal on itself');
    await s.run('target', tr);
    await s.run('end');
    s.is((await s.op(tr)).aplNow, 3, 'APL after Signal');
    await s.run('activate', tr, 'Engage');
    await s.run('end');
    s.is((await s.op(tr)).aplNow, 2, 'APL after the next activation');
    await s.nextTP();
    s.is((await s.op(s.b)).tok.spot, undefined, 'Spot token in the next Turning Point');
  }],
  ['death-korps.gas', 'Gas Bombardment and Chronometer: gambits once per battle; the gas: APL −1; no Chronometer and Regroup in the same Turning Point', async s => {
    await s.meet([DK, 'dktr'], [AoD, 'iw'], { equip: [['Gas Bombardment', 'Chronometer']] });
    await gam(s, 0, 2);
    await btn(s, 'gasm');
    await again(s, 0);
    await btn(s, 'chr');
    await again(s, 0);
    s.ok(await s.run('ployState', 0, 'Regroup').then(x => /Chronometer/.test(x.why)), 'Regroup after the Chronometer');
    s.is([await has(s, 'gasm'), await has(s, 'chr')], [false, false], 'a second time');
    await s.run('go', 'fire', 2, {});
    await s.run('activate', s.b, 'Engage');
    await s.run('near', 0);
    const n = (await s.op(s.b)).aplNow;
    await btn(s, 'gas');
    s.is((await s.op(s.b)).aplNow, n - 1, 'APL within 3" of the Gas marker');
    await s.run('go', 'fire', 3, {});
    await s.run('activate', s.b, 'Engage');
    s.ok(!(await has(s, 'gas')), 'the Gas marker is still there in the next Turning Point');
  }],
  ['death-korps.sapper', 'Mine Layer: the Sapper starts with the Mine marker; Detonate: not while it carries it, every operative as a target, Limited 1', async s => {
    await s.meet([DK, 'dksa'], [AoD, 'iw'], { active: 0 });
    await s.run('act', 'sht', 1, 0);
    const w = await s.run('weapons', 0);
    s.is((w.find(x => x[0] === 'Remote detonator') || [0, true])[1], true, 'remote detonator while the marker is carried');
    await s.run('press', '#step [data-a=at-cancel]');
    s.is((await s.run('actions')).place[2], '', 'Place Marker');
    await s.run('act', 'place');
    await s.run('act', 'sht', 1, 0);
    await s.run('arm', 0, 'Remote detonator');
    const aims = await s.run('aims');
    s.ok(aims.includes(s.b) && aims.includes(await s.run('idOf', 0, 'dkwm')), 'friends and foes are targets: ' + aims);
  }],
  ['death-korps.sniper', 'Concealed Position: only the first Shoot action of the battle', async s => {
    const conc = async () => (await s.run('weapons', 0)).find(x => /concealed/.test(x[0]));
    await s.meet([DK, 'dksn'], [AoD, 'iw'], { active: 0 });
    await s.run('act', 'sht', 1, 0);
    s.is((await conc())[1], false, 'first Shoot action');
    await s.run('press', '#step [data-a=at-hand]');
    await s.run('end');
    await s.run('activate', s.a, 'Engage');
    await s.run('act', 'sht', 1, 0);
    s.is(((await conc()) || [0, true])[1], true, 'second Shoot action');
  }],
  ['death-korps.veteran', 'Veteran Guardsman: one order at the start of its activation. In Life, Shame: every order, only with Engage', async s => {
    await s.meet([DK, 'dkve'], [AoD, 'iw'], { active: 0, order: 'Conceal' });
    await s.run('near', 0);
    await btn(s, 'vet', '[data-k="mov"]');
    s.is(Object.keys((await s.op(s.a)).tok), ['mov'], 'orders');
    s.ok(await s.run('ployState', 0, 'In Life, Shame').then(x => x.why), 'In Life, Shame with a Conceal order');
    await s.run('end');
    await s.run('activate', s.a, 'Engage');
    s.is(await s.run('ploy', 0, 'In Life, Shame'), '', 'use of the ploy');
    s.is(Object.keys((await s.op(s.a)).tok).sort(), ['aim', 'dig', 'fix', 'mov'], 'orders after the ploy');
  }],
  ['death-korps.second', 'Second in Command: after the loss of the Watchmaster the Confidant issues orders as a gambit, then no Directive. Bring it Down!: gambit, one enemy operative, stays selected', async s => {
    await s.meet([DK, 'dkco'], [AoD, 'iw'], {});
    await gam(s, 0, 2);
    await btn(s, 'btd', `[data-id="${s.b}"]`);
    await again(s, 0);
    s.ok(!(await has(s, 'btd')), 'Bring it Down! a second time');
    s.ok(/Bring it Down/.test(JSON.stringify(await s.run('bar', s.b))), 'Bring it Down! is not shown on the enemy operative');
    await s.run('go', 'fire', 2, {});
    await s.run('put', await s.run('idOf', 0, 'dkwm'), { w: 0 });
    await gam(s, 0, 3);
    await btn(s, 'dkg');
    s.ok(/Confidant/.test(await s.run('text', '#step')), 'the Confidant issues the order');
    await tap(s, 'k:dig');
    await tap(s, 'ok');
    if (await has(s, 'dko', '[data-v="vn"]')) await tap(s, 'vn');
    await s.run('go', 'fire', 3, {});
    await s.run('activate', s.a, 'Engage');
    s.ok(!(await has(s, 'dir')), 'Directive after Second in Command');
  }],
];
/* the first Gambit step of the battle, the first player is up; s.a and s.b as with meet() */
const first = async (s, a, b, o) => {
  const d = s.t.data,
    eq = l => Object.fromEntries((l || []).map(n => [d.equip.some(e => e.k === n) ? n : 'f:' + n, 1]));
  await s.run('start', { teams: [a[0], b[0]], rosters: [roster(d, a[0], a[1]), roster(d, b[0], b[1])], equip: [eq((o || {}).equip), {}], tactics: [['Mobile', 'Hardy'], ['Mobile', 'Hardy']] }, 'gambit', {});
  s.a = await s.run('idOf', 0, a[1]);
  s.b = await s.run('idOf', 1, b[1]);
  await s.run('cp', [6, 6]);
};
const HELP = { gam, again, btn, has, first };
const GROUPS = { raveners: [RAVENERS, 'stories about the Raveners'], 'death-korps': [KORPS, 'stories about the Death Korps'] };
/* a team with a file of its own in stories/ */
Object.entries({
  'tempestus-aquilons': ['aquilons', 'Tempestus Aquilons'],
  'vespid-stingwings': ['vespids', 'Vespid Stingwings'],
  deathwatch: ['deathwatch', 'Deathwatch'],
  'legion-of-the-damned': ['legion', 'Legion of the Damned'],
  'phobos-strike-team': ['phobos', 'Phobos Strike Team'],
  'scout-squad': ['scouts', 'Scout Squad'],
  'wolf-scouts': ['wolves', 'Wolf Scouts'],
  legionary: ['legionaries', 'Legionaries'],
  'nemesis-claw': ['nightlords', 'Nemesis Claw'],
  murderwing: ['murderwing', 'Murderwing'],
  warpcoven: ['warpcoven', 'Warpcoven'],
  'canoptek-circle': ['canoptek', 'Canoptek Circle'],
  'hierotek-circle': ['hierotek', 'Hierotek Circle'],
  'hernkyn-yaegir': ['yaegirs', 'Hernkyn Yaegirs'],
  chaos: ['chaos-teams', 'Blooded, Chaos Cult, Fellgor Ravagers and Gellerpox Infected'],
  imperium: ['imperium-teams', 'the Imperium teams of v71'],
  xenos: ['xenos-teams', 'the Aeldari and Ork teams of v71'],
  'hearthkyn-salvager': ['hearthkyn', 'Hearthkyn Salvagers'],
  wyrmblade: ['wyrmblade', 'Wyrmblade'],
  'brood-brother': ['brood', 'Brood Brothers'],
  pathfinders: ['pathfinders', 'Pathfinders'],
  'xv26-stealth-battlesuits': ['stealthsuits', 'XV26 Stealth Battlesuits'],
  'farstalker-kinband': ['farstalkers', 'Farstalker Kinband'],
}).forEach(([k, [f, n]]) => (GROUPS[k] = [require(`../stories/${f}.cjs`)(HELP), 'stories about the ' + n]));
/* teams with everything in one file: kits/<team>.cjs */
require('../effects.cjs').KITS.filter(k => k.stories).forEach(k => (GROUPS[k.team] = [k.stories(HELP), 'stories about ' + k.name]));
module.exports.parts = Object.entries(GROUPS).map(([g, [stories, what]]) => ({
  name: 'teams ' + g,
  what,
  async run(t) {
    await tell(t, await t.app(), stories, 'teams');
  },
}));
module.exports.stories = Object.values(GROUPS).flatMap(x => x[0]);
module.exports.HELP = HELP;

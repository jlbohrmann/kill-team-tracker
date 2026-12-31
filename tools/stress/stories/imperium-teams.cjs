/* Stories about the eleven Imperium teams added in v71 (parts/teams.cjs) */
const AoD = 'angel-of-death',
  BC = 'battleclade',
  CI = 'celestian-insidiants',
  IQ = 'inquisitorial-agent',
  SP = 'spectre-squad',
  ES = 'elucidian-starstrider',
  HC = 'hunter-clade',
  KR = 'kasrkin',
  NV = 'novitiates',
  EX = 'exaction-squad',
  NB = 'imperial-navy-breacher',
  RT = 'ratlings';
module.exports = H => {
  const { gam, btn, has } = H,
    { st, text, acts, own, aim, roll, shoot, cast, go, kill, pend, who, done, stop } = require('../tale.cjs')(H);
  return [
    ['imperium.network', 'Battleclade, Transfer Power: after the activation another servitor performs one free action, then the opponent goes on', async s => {
      await s.meet([BC, 'bccs'], [AoD, 'iw'], {});
      await go(s, s.a);
      await cast(s, 'Transfer Power');
      s.is((await st(s)).act.ap, 1, 'AP left');
      await s.run('act', 'dash', 0, 0);
      await stop(s);
      const x = await own(s, 'bcgs');
      await btn(s, 'abt', `[data-v="${x}"]`);
      await s.run('press', '#step [data-a=order]');
      s.ok(/one free 1AP action/.test(await text(s)), 'no free action');
      s.is((await s.op(x)).countered, true, 'it has counteracted');
      await s.run('near', 0);
      await s.run('act', 'dash', 0, 0);
      await stop(s).catch(() => 0);
      s.is((await acts(s)).rep[2], 'Network Counteract came last: the activation ends', 'the first servitor afterwards');
      await stop(s);
      s.is((await st(s)).turn, 1, 'then the opponent');
    }],
    ['imperium.martyr', 'Celestian Insidiants, Martyrdom: a Benediction for another operative when an Inspiring one is incapacitated', async s => {
      await s.meet([CI, 'cimo'], [AoD, 'iw'], {});
      await go(s, s.a);
      await s.run('act', 'chg');
      s.ok(/Inspiring/.test(await text(s)), 'not Inspiring after a Charge');
      await s.run('end');
      await kill(s, s.a);
      const x = await own(s, 'ciwa');
      await pend(s, x);
      await pend(s, 'a');
      s.is((await s.op(x)).aplNow, 3, 'APL with Ardour');
    }],
    ['imperium.authority', 'Inquisitorial Agents, Absolute Authority: the ploy of the opponent is not used, its CP stay', async s => {
      await s.meet([IQ, 'iqin'], [AoD, 'iw'], {});
      await s.run('cp', [6, 6]);
      await go(s, s.a);
      await aim(s, null);
      await roll(s, [6, 5, 5, 1]);
      await s.run('next');
      await s.run('dice', [4, 4, 1]);
      s.is(await s.run('ploy', 1, 'Transhuman Physiology'), '', 'ploy');
      
      await pend(s, 'y');
      s.is((await st(s)).cp, [5, 6], 'CP');
      s.ok(await s.run('ploy', 1, 'Transhuman Physiology'), 'the ploy can be used again');
    }],
    ['imperium.fieldcraft', 'Spectre Squad, Elite Fieldcraft: interrupts after an enemy action, costs a point', async s => {
      await s.meet([SP, 'sptr'], [AoD, 'iw'], {});
      await go(s, s.b);
      await s.run('act', 'rep', 0, 0);
      const x = await own(s, 'spgn');
      await btn(s, 'abt', `[data-v="${x}"]`).catch(() => btn(s, 'abt', `[data-id="${x}"]`));
      s.ok(/free Dash or Reposition/.test(await text(s)), 'no free action');
      await stop(s);
      const t = await text(s);
      s.ok(/Intercessor Warrior 1/.test(t) && /Action points: 2 of 3/.test(t), 'the activation does not go on');
      s.is(await has(s, 'abt', `[data-v="${x}"]`), false, 'the same activation is interrupted twice without points');
    }],
    ['imperium.bribe', 'Elucidian Starstriders, Bribe: skips one activation, once per battle', async s => {
      await s.meet([ES, 'esvo'], [AoD, 'iw'], {});
      s.is((await st(s)).turn, 0, 'whose turn');
      await btn(s, 'esbr');
      s.is((await st(s)).turn, 1, 'whose turn after Bribe');
      await go(s, s.b); await s.run('end');
      s.is([(await st(s)).turn, await has(s, 'esbr')], [0, false], 'whose turn then, offered again');
    }],
    ['imperium.edict', 'Hunter Clade, Control Edict: the leader and another operative one after the other', async s => {
      await s.meet([HC, 'hcra'], [AoD, 'iw'], {});
      await s.run('cp', [6, 6]);
      s.is(await s.run('ploy', 0, 'Control Edict'), '', 'ploy');
      await pend(s, await own(s, 'hcrw'));
      await s.run('press', '#step [data-a="f:pend"]');
      s.is((await s.run('controls', '^Activate', '#step')).length, 1, 'only the leader can be activated');
      await go(s, s.a);
      await s.run('end');
      s.is([(await st(s)).turn, (await s.run('controls', '^Activate', '#step')).length], [0, 1], 'then only the other one, before the opponent');
      await go(s, await own(s, 'hcrw'));
      await s.run('end');
      s.is((await st(s)).turn, 1, 'then the opponent');
    }],
    ['imperium.faith', 'Novitiates, Acts of Faith: points in the Ready step, offered after the dice', async s => {
      await s.meet([NV, 'nvmi'], [AoD, 'iw'], {});
      await go(s, s.a);
      await aim(s, null);
      await roll(s, [6, 5, 1, 1]);
      s.is(await s.run('count', '#step [data-a="f:nvac"]'), 2, 'Blessing and Intervention');
      await btn(s, 'nvac', '[data-v=i]');
      s.ok(/1 critical · 2 normal · 1 fail/.test(await text(s)), 'one fail becomes a normal success');
      s.is(await has(s, 'nvac'), false, 'a second Act of Faith in the same attack');
    }],
    ['imperium.skill', 'Kasrkin, Skill at Arms', async s => {
      await s.meet([KR, 'krtr'], [AoD, 'iw'], {});
      await gam(s, 0, 2);
      await s.run('controls', '.', '#step');
      await s.run('press', '#step [data-a="f:gmb"]');
      await s.run('go', 'fire', 2, { skip: 1 });
      await go(s, s.a);
      const t = await text(s);
      s.ok(/Light ’Em Up/.test(t) && /Strike Fast/.test(t), 'the two skills are not shown');
      s.is((await s.op(s.a)).move, 6, 'Move stat');
    }],
    ['imperium.mark', 'Exaction Squad, Marked for Justice and Exact Punishment', async s => {
      await s.meet([EX, 'exvi'], [AoD, 'iw'], {});
      await gam(s, 0, 2);
      await btn(s, 'gmb', `[data-k=exmj][data-v="${s.b}"]`);
      await s.run('go', 'fire', 2, { skip: 1 });
      await s.run('cp', [6, 6]);
      s.is((await s.op(s.b)).tok.exmj, 1, 'mark');
      await go(s, s.b);
      await aim(s, null, 'sht', s.a);
      await shoot(s, [4, 1, 1, 1], [6, 6, 6]);
      s.is(await s.run('ploy', 0, 'Exact Punishment'), '', 'Exact Punishment');
      s.ok(/Exact Punishment: one free Shoot or Fight action/.test(await text(s)), 'no free action');
      await stop(s);
      s.is([(await st(s)).act.ap, await s.run('count', '#step [data-a="f:pendx"]')], [1, 0], 'the enemy operative goes on: AP used, asked again');
    }],
    ['imperium.breach', 'Imperial Navy Breachers, Command Breach: move the marker or change the order', async s => {
      await s.meet([NB, 'nbse'], [AoD, 'iw'], { ploys: [['Attack Order'], []] });
      await go(s, s.a);
      await btn(s, 'abt', '[data-v=d]');
      const t = await text(s);
      s.ok(/Defence Order/.test(t) && !/Attack Order Marker/.test(t), 'the order has not changed');
      s.is([await has(s, 'abt', '[data-v=a]'), (await st(s)).cp[0]], [false, 3], 'a second time in the activation, CP');
    }],
    ['imperium.hide', 'Ratlings, Shoot and Hide', async s => {
      await s.meet([RT, 'rtsn'], [AoD, 'iw'], {});
      await s.run('cp', [6, 6]);
      await go(s, s.a);
      await aim(s, null);
      await shoot(s, [6, 6, 6, 6], [1, 1, 1]);
      s.is(await s.run('ploy', 0, 'Shoot and Hide'), '', 'ploy');
      s.is([(await s.op(s.a)).order, (await st(s)).cp[0]], ['Conceal', 5], 'order, CP');
    }],
  ];
};

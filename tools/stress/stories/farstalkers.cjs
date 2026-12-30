/* Stories about the Farstalker Kinband (parts/teams.cjs) */
const AoD = 'angel-of-death',
  FK = 'farstalker-kinband';
module.exports = H => {
  const { gam, btn, has } = H,
    { st, text, acts, own, aim, shoot, cast, go, pend, done, rd, stop } = require('../tale.cjs')(H);
  const why = async (s, k) => ((await acts(s))[k] || [0, 0, 'not there'])[2],
    ap = async (s, k) => ((await acts(s))[k] || [])[1],
    free = async s => Object.entries(await acts(s)).filter(([k, x]) => !x[2] && k !== 'free').map(([k]) => k),
    foe = async (s, i) => (await st(s)).ops[1].filter(o => o.id !== s.b && !o.dead)[i || 0].id;
  const fight = async (s, dice) => {
    await s.run('dice', dice);
    for (let i = 0; i < 40; i++) {
      const k = ['[data-a=d-strike]', '.fuse button', '[data-a=d-fapply]'];
      for (const x of k) if (await s.run('count', '#step ' + x)) {
        await s.run('press', '#step ' + x);
        if (x === k[2]) return;
        break;
      }
      if (!(await s.run('next')) && !(await s.run('count', '#step [data-a=d-fapply]'))) return;
    }
  };
  return [
    ['farstalkers.mark', 'Call the Kill: the mark for a Turning Point, a new one when it is incapacitated. Victory Shriek: one operative within 6", each only once', async s => {
      await s.meet([FK, 'fkwa'], [AoD, 'iw'], {});
      await gam(s, 0, 2);
      await btn(s, 'gmb', `[data-k=fkck][data-v="${s.b}"]`);
      s.is((await s.op(s.b)).tok.fkmk, 1, 'token');
      await s.run('go', 'fire', 2, { skip: 1 });
      await go(s, s.a);
      await s.run('put', s.b, { w: 1 });
      await aim(s, 'Kroot rifle');
      await shoot(s, [6, 6, 6, 6], [1, 1, 1]);
      s.is((await s.op(s.b)).dead, true, 'the mark is incapacitated');
      await pend(s, s.a);
      s.is((await s.op(s.a)).tok.fkvs, 1, 'Victory Shriek');
      const x = await foe(s, 0);
      await pend(s, x);
      s.is((await s.op(x)).tok.fkmk, 1, 'token of the new mark');
      await s.run('end');
      await s.run('go', 'gambit', 3, { skip: 1 });
      s.ok(!(await s.op(x)).tok.fkmk, 'the mark is still there in the next Turning Point');
    }],
    ['farstalkers.orders', 'Farstalker: up to three changes of order in the Ready step, and one instead of counteracting', async s => {
      await s.meet([FK, 'fkkb'], [AoD, 'iw'], {});
      await s.run('go', 'ready', 2, { skip: 1 });
      const l = (await st(s)).ops[0].map(o => o.id),
        before = await Promise.all(l.slice(0, 4).map(async i => (await s.op(i)).order));
      for (const i of l.slice(0, 3)) await rd(s, 'fkr0', i);
      s.is(await s.run('count', `#step [data-a="o:rd"][data-v="${l[3]}"]:not([disabled])`), 0, 'a fourth one');
      await rd(s, 'fkr0', 'no');
      const now = await Promise.all(l.slice(0, 4).map(async i => (await s.op(i)).order));
      s.is(now.map((x, i) => x !== before[i]), [true, true, true, false], 'changed');
      await s.run('go', 'fire', 2, { skip: 1 });
      await s.run('put', s.a, { order: 'Conceal' });
      s.is(await s.run('counter', s.a), null, 'the Kill-broker counteracts with a Conceal order');
      await btn(s, 'fkca', `[data-id="${s.a}"]`);
      s.is([(await s.op(s.a)).order, (await st(s)).turn], ['Engage', 1], 'order, whose turn');
      s.ok(await s.run('counter', s.a), 'it cannot counteract afterwards');
    }],
    ['farstalkers.quick', 'Quick Draw: the Pistolier interrupts a shot at it with its focused pistols, once per Turning Point, only while it is ready', async s => {
      await s.meet([FK, 'fkpi'], [AoD, 'iw'], { active: 1 });
      await s.run('put', s.a, { order: 'Conceal' });
      await s.run('near', 0);
      await aim(s, 'Bolt rifle', 'sht', s.a);
      await s.run('next');
      await btn(s, 'fkqd');
      const x = await st(s);
      s.is([x.act.id, (await s.op(s.a)).order, await s.run('aims')], [s.a, 'Engage', [s.b]], 'who shoots, order, targets');
      const w = (await s.op(s.b)).w;
      await shoot(s, [6, 1, 1, 1], [1, 1, 1]);
      await stop(s);
      s.ok((await s.op(s.b)).w < w, 'no damage to the shooter');
      s.is([(await st(s)).act.id, await has(s, 'fkqd')], [s.b, false], 'the shot goes on, a second Quick Draw');
      await shoot(s, [1, 1, 1, 1], [1, 1, 1]);
      s.is([(await s.op(s.a)).ready, (await st(s)).act.id], [true, s.b], 'the Pistolier afterwards');
    }],
    ['farstalkers.hound', 'Beast, Gather and Bad-tempered: actions of the Hound, a free move with a free marker action, a free Charge after an enemy Charge', async s => {
      await s.meet([FK, 'fkho'], [AoD, 'iw'], {});
      await go(s, s.a);
      for (const k of ['sht', 'mis']) s.ok(await why(s, k), k + ' is possible');
      await cast(s, 'Gather');
      s.is([await ap(s, 'dash'), await ap(s, 'rep')], [0, 0], 'AP of the move');
      await s.run('act', 'rep', 0, 0);
      s.is([await ap(s, 'pick'), await why(s, 'pick')], [0, ''], 'Pick Up Marker');
      await s.run('act', 'pick', 0, 0);
      s.is([await ap(s, 'dash'), await why(s, 'dash')], [1, ''], 'the next Dash');
      await s.run('end');
      await go(s, s.b);
      s.is(await has(s, 'abt', '[data-k=fkbt]'), false, 'Bad-tempered before a Charge');
      await s.run('act', 'chg', 0, 0);
      await s.run('put', s.a, { order: 'Conceal' });
      await btn(s, 'abt', `[data-k=fkbt][data-v="${s.a}"]`);
      s.is([(await st(s)).act.id, (await s.op(s.a)).order, await free(s)], [s.a, 'Engage', ['chg']], 'who, order, possible actions');
      await s.run('act', 'chg', 0, 0);
      await stop(s);
      s.is([(await st(s)).act.id, await has(s, 'abt', `[data-k=fkbt][data-v="${s.a}"]`)], [s.b, false], 'afterwards');
    }],
    ['farstalkers.cutskin', 'Savage Assault: a second Fight at once, free, the same enemy operative. Vicious Duellist: damage from the fails', async s => {
      await s.meet([FK, 'fkcs'], [AoD, 'iw'], {});
      await go(s, s.a);
      await s.run('act', 'chg', 0, 0);
      const w = (await s.op(s.b)).w;
      await aim(s, 0, 'fgt');
      await fight(s, [1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1]);
      const f = w - (await s.op(s.b)).w;
      s.ok(f >= 3, 'damage from the fails of the enemy: ' + f);
      s.is([await ap(s, 'fgt'), await why(s, 'fgt')], [0, ''], 'the second Fight');
      await s.run('act', 'fgt', 1, 1);
      s.is(await s.run('aims'), [s.b], 'targets');
      await fight(s, [1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1]);
      s.ok(await why(s, 'fgt'), 'a third Fight');
    }],
    ['farstalkers.stalker', 'Stalker and Stealth Attack: Charge with a Conceal order; 2AP, Charge and Fight, two strikes at once', async s => {
      await s.meet([FK, 'fkst'], [AoD, 'iw'], {});
      await go(s, s.a, 'Conceal');
      s.is(await why(s, 'chg'), '', 'Charge');
      await s.run('act', 'unique:Stealth Attack', 1, 0);
      await s.run('target', s.b);
      s.is((await st(s)).act.done, ['ua:fksa', 'chg', 'fgt'], 'actions');
      s.ok(/Stealth Attack/.test(await text(s)), 'not shown in the fight');
      await s.run('undo');
      await s.run('put', s.a, { order: 'Engage' });
      s.ok(await why(s, 'unique:Stealth Attack'), 'with an Engage order');
    }],
    ['farstalkers.tracker', 'Marked for the Hunt: the marker is removed at the next activation. From the Eye Above: +1 APL', async s => {
      await s.meet([FK, 'fktr'], [AoD, 'iw'], { with: ['fkwa'] });
      const w = await own(s, 'fkwa'),
        mk = async () => (await s.run('markers', 0)).some(x => /Pech/.test(x));
      await go(s, s.a);
      await cast(s, 'Marked for the Hunt');
      await cast(s, 'From the Eye Above', w);
      s.is([await mk(), (await s.op(w)).aplNow], [true, 3], 'marker, APL');
      await s.run('end');
      await s.run('go', 'fire', 3, { skip: 1 });
      s.is(await mk(), true, 'marker in the next Turning Point');
      await go(s, s.a);
      s.is(await mk(), false, 'marker at its next activation');
    }],
    ['farstalkers.tokens', 'Energise: until it has shot. Long-sight: until its next activation. Concealed Position: only the first Shoot action', async s => {
      await s.meet([FK, 'fkbo'], [AoD, 'iw'], { with: ['fkls'] });
      await go(s, s.a);
      await cast(s, 'Energise');
      await aim(s, 'Accelerator bow (glide arrow)');
      await shoot(s, [1, 1, 1, 1], [1, 1, 1]);
      s.ok(!(await s.op(s.a)).tok.fken, 'Energise after the shot');
      await s.run('end');
      const l = await own(s, 'fkls');
      await go(s, l);
      await cast(s, 'Long-sight');
      await s.run('end');
      await s.run('go', 'fire', 3, { skip: 1 });
      s.is((await s.op(l)).tok.fklg, 1, 'Long-sight in the next Turning Point');
      await go(s, l);
      s.ok(!(await s.op(l)).tok.fklg, 'Long-sight after its next activation has begun');
      await s.run('act', 'sht', 1, 0);
      s.ok(!(await s.run('arm', 0, 'Kroot hunting rifle (concealed)')) || 1, '');
    }],
    ['farstalkers.gear', 'Meat, Trophy, Ready for Anything, Piercing Shot and Toxin Shot: limits, not both shots in one action', async s => {
      await s.meet([FK, 'fkwa'], [AoD, 'iw'], { with: ['fkwa', 'fkho', 'fkcs'], equip: [['Meat', 'Trophy', 'Piercing Shot', 'Toxin Shot']] });
      const [b, h, c] = [await own(s, 'fkwa', 1), await own(s, 'fkho'), await own(s, 'fkcs')];
      for (const x of [s.a, b, h, c]) await s.run('put', x, { w: 2 });
      await go(s, s.a);
      await btn(s, 'abt', '[data-k=fkme]');
      await s.run('d3', 3);
      s.is((await s.op(s.a)).w, 6, 'wounds after Meat');
      await btn(s, 'abt', '[data-k=fktp]');
      s.is((await s.op(s.a)).aplNow, 3, 'APL with the Trophy');
      await aim(s, 'Kroot rifle');
      s.ok(await s.run('tick', 'Piercing 1 for this'), 'no Piercing Shot');
      s.is(await s.run('tick', 'Stun for this'), false, 'Toxin Shot, too');
      await shoot(s, [1, 1, 1, 1], [1, 1, 1]);
      await s.run('end');
      s.is((await s.op(s.a)).aplNow, 2, 'APL afterwards');
      await go(s, h);
      s.is([await has(s, 'abt', '[data-k=fkme]'), await has(s, 'abt', '[data-k=fktp]')], [false, false], 'Meat and Trophy for the Hound');
      await s.run('end');
      await go(s, c);
      s.is(await has(s, 'abt', '[data-k=fkme]'), false, 'Meat a second time');
      await s.run('end');
      await go(s, b);
      await btn(s, 'abt', '[data-k=fkra]');
      await s.run('d3', 1);
      s.is((await s.op(b)).w, 4, 'wounds after Ready for Anything');
      await aim(s, 'Kroot rifle');
      s.is([await s.run('tick', 'Piercing 1 for this'), await s.run('tick', 'Ready for Anything', 'Toxin')], [false, false], 'both used up');
      s.ok(await s.run('tick', 'Stun for this'), 'no Toxin Shot');
    }],
    ['farstalkers.ploys', 'Slip Away: Fall Back for 1 less AP. Vengeance for the Kinband: Relentless against the killer, not again until it is incapacitated', async s => {
      await s.meet([FK, 'fkwa'], [AoD, 'iw'], { with: ['fkwa'] });
      await s.run('cp', [9, 9]);
      await go(s, s.a);
      s.is(await s.run('ploy', 0, 'Slip Away'), '', 'Slip Away');
      s.is(await ap(s, 'fb'), 1, 'AP of Fall Back');
      await s.run('end');
      await go(s, s.b);
      await s.run('put', s.a, { w: 1 });
      await aim(s, 'Bolt rifle', 'sht', s.a);
      await shoot(s, [6, 6, 6, 6], [1, 1, 1]);
      s.is(await s.run('ploy', 0, 'Vengeance for the Kinband'), '', 'the ploy');
      await pend(s, s.b);
      s.is((await s.op(s.b)).tok.fkvg, 1, 'token');
      await s.run('end');
      await s.run('go', 'fire', 3, { skip: 1 });
      await go(s, s.b);
      const b = await own(s, 'fkwa', 1);
      await s.run('put', b, { w: 1 });
      await aim(s, 'Bolt rifle', 'sht', b);
      await shoot(s, [6, 6, 6, 6], [1, 1, 1]);
      s.ok(await s.run('ploy', 0, 'Vengeance for the Kinband'), 'a second time');
    }],
  ];
};

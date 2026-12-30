/* Stories about the XV26 Stealth Battlesuits (parts/teams.cjs) */
const AoD = 'angel-of-death',
  XV = 'xv26-stealth-battlesuits';
module.exports = H => {
  const { gam, btn, has } = H,
    { st, text, acts, own, aim, through, roll, shoot, cast, go, pend, done, rd, stop } = require('../tale.cjs')(H);
  const why = async (s, k) => ((await acts(s))[k] || [0, 0, 'not there'])[2],
    free = async s => Object.entries(await acts(s)).filter(([k, x]) => !x[2] && k !== 'free').map(([k]) => k);
  return [
    ['stealthsuits.drones', 'Drone: only its own actions, until XV26 Drone Controller has selected it. Photon Grenade Launcher: no limit per Turning Point', async s => {
      await s.meet([XV, 'xvgd'], [AoD, 'iw'], { with: ['xvmd', 'xvsh'] });
      const m = await own(s, 'xvmd');
      await s.run('go', 'gambit', 2, { skip: 1 });
      await gam(s, 0, 2);
      await btn(s, 'gmb', `[data-k=xvdc][data-v="${m}"]`);
      await s.run('go', 'fire', 2, {});
      await go(s, m);
      s.is([await why(s, 'pick'), !!(await why(s, 'sht'))], ['', true], 'Pick Up Marker of the selected drone, Shoot without a weapon');
      await s.run('end');
      await go(s, s.a);
      s.ok(await why(s, 'pick'), 'Pick Up Marker of the other drone');
      const mv = (await s.op(s.b)).move;
      await cast(s, 'Photon Grenade Launcher', s.b);
      await s.run('d3', 2);
      s.is((await s.op(s.b)).move, mv, 'Move after a 2');
      await s.run('end');
      await s.run('go', 'fire', 3, { skip: 1 });
      await go(s, m);
      s.ok(await why(s, 'pick'), 'Pick Up Marker in the activation after the next one');
    }],
    ['stealthsuits.good', 'For the Greater Good: Kauyon gives 1 more after two losses of battlesuits, no DRONES, up to Accurate 3', async s => {
      await s.meet([XV, 'xvsh'], [AoD, 'iw'], { active: 0 });
      await s.run('near', 0);
      const n = async () => {
        await s.run('aim', { mode: 'shoot', att: s.a, def: s.b, weapon: 'Burst cannon (focused)', c: { cover: 'none' } });
        return /For the Greater Good/.test(await s.run('text', '#p-dice'));
      };
      for (const k of ['xvmd', 'xvde']) await s.run('put', await own(s, k), { w: 0 });
      s.is(await n(), false, 'after a drone and one battlesuit');
      await s.run('put', await own(s, 'xvin'), { w: 0 });
      s.is(await n(), true, 'after two battlesuits');
    }],
    ['stealthsuits.counter', 'Covert Protocols: counteracts with a Conceal order, only markers and mission actions. Hardwired Target Locks: Engage and only Shoot', async s => {
      await s.meet([XV, 'xvin'], [AoD, 'iw'], {});
      await s.run('put', s.a, { order: 'Conceal' });
      s.ok(await s.run('counter', s.a), 'the Infiltrator cannot counteract');
      await s.run('near', 0);
      s.ok((await free(s)).every(k => /^(pick|place|mis|op:|free)/.test(k)), 'possible actions: ' + (await free(s)));
      await s.run('end');
      const l = await own(s, 'xvde');
      await s.run('put', l, { order: 'Conceal' });
      s.is(await s.run('counter', l), null, 'another one without the equipment');
      await s.meet([XV, 'xvde'], [AoD, 'iw'], { equip: [['Hardwired Target Locks']] });
      await s.run('put', s.a, { order: 'Conceal' });
      s.ok(await s.run('counter', s.a), 'cannot counteract with the equipment');
      await s.run('near', 0);
      s.is([(await s.op(s.a)).order, await free(s)], ['Engage', ['sht']], 'order, possible actions');
      await s.run('end');
      const i = await own(s, 'xvin');
      await s.run('put', i, { order: 'Conceal' });
      await s.run('counter', i);
      await s.run('near', 0);
      s.ok(await why(s, 'sht'), 'the Infiltrator shoots with a Conceal order');
      await btn(s, 'abt', '[data-k=xvtl]');
      s.is([(await s.op(i)).order, await free(s)], ['Engage', ['sht']], 'the Infiltrator with the equipment');
    }],
    ['stealthsuits.fields', 'Stealth Fields: Fall Back costs 1 less AP with a Conceal order. System Jam: 2AP with a Conceal order', async s => {
      await s.meet([XV, 'xvne'], [AoD, 'iw'], {});
      await s.run('activate', s.a, 'Conceal');
      s.is([(await acts(s)).fb[1], (await acts(s))['unique:System Jam'][1]], [1, 2], 'AP with a Conceal order');
      await s.run('put', s.a, { order: 'Engage' });
      s.is([(await acts(s)).fb[1], (await acts(s))['unique:System Jam'][1]], [2, 1], 'AP with an Engage order');
      await s.run('near', 0);
      const a = (await s.op(s.b)).aplNow;
      await cast(s, 'System Jam', s.b);
      s.is((await s.op(s.b)).aplNow, a - 1, 'APL');
    }],
    ['stealthsuits.marker', 'Focused Markerlight: once per Turning Point and target. Prepare Ambush: the marker is removed after the Shoot action', async s => {
      const P = [['Prepare Ambush'], []];
      await s.meet([XV, 'xvde'], [AoD, 'iw'], { ploys: P, start: { ploys: P }, active: 0 });
      await s.run('near', 0);
      s.ok((await s.run('markers', 0)).includes('Ambush Marker'), 'no Ambush marker');
      await cast(s, 'Focused Markerlight', s.b);
      s.is((await s.op(s.b)).tok.xvfm, 1, 'token');
      await aim(s, 'Burst cannon (focused)');
      for (const n of ['Focused Markerlight', 'Prepare Ambush']) s.ok(await s.run('tick', n), 'no box ' + n);
      await shoot(s, [1, 1, 1, 1, 1], [1, 1, 1]);
      s.is([!!(await s.op(s.b)).tok.xvfm, (await s.run('markers', 0)).includes('Ambush Marker')], [false, false], 'token and marker afterwards');
    }],
    ['stealthsuits.bonds', 'Bonds of Unity: changes of the APL are ignored, and Move or Hit from being injured', async s => {
      const P = [['Bonds of Unity'], []];
      await s.meet([XV, 'xvin'], [AoD, 'iw'], { ploys: P, start: { ploys: P } });
      await s.run('put', s.a, { w: 3 });
      await go(s, s.a);
      const mv = (await s.op(s.a)).move;
      await btn(s, 'abt', '[data-k=xvbu][data-v=m]');
      s.is([mv, (await s.op(s.a)).move], [4, 6], 'Move before and after');
      await s.run('undo');
      await btn(s, 'abt', '[data-k=xvbu][data-v=h]');
      s.is((await s.op(s.a)).move, 4, 'Move with Hit selected');
      await aim(s, 'Burst cannon (focused)');
      await roll(s, [4, 4, 4, 4, 4]);
      s.ok(/Hit 4\+/.test(await text(s)), 'Hit is worse');
    }],
    ['stealthsuits.thrusters', 'Vectored Retro-Thrusters: a free Fall Back after an enemy Charge, then the enemy can Reposition. Not for a DRONE', async s => {
      await s.meet([XV, 'xvin'], [AoD, 'iw'], { active: 1, with: ['xvgd'] });
      await s.run('cp', [6, 6]);
      await s.run('near', 0);
      s.ok(await s.run('ploy', 0, 'Vectored Retro-Thrusters'), 'before a Charge');
      await s.run('act', 'chg', 0, 0);
      s.is(await s.run('ploy', 0, 'Vectored Retro-Thrusters'), '', 'after a Charge');
      s.is(await has(s, 'pend', `[data-v="${await own(s, 'xvgd')}"]`), false, 'a DRONE is offered');
      await pend(s, s.a);
      s.is([(await st(s)).act.id, await free(s)], [s.a, ['fb']], 'who acts, possible actions');
      await s.run('act', 'fb', 0, 1);
      await stop(s);
      await btn(s, 'pend', '[data-v=y]');
      s.is([(await st(s)).act.id, (await st(s)).act.done], [s.b, ['chg']], 'the activation of the enemy goes on');
    }],
    ['stealthsuits.ploys', 'Ghostshroud: Conceal after the activation, once per operative. Engage Jet Pack: also when it counteracts, not for a DRONE', async s => {
      await s.meet([XV, 'xvin'], [AoD, 'iw'], { with: ['xvgd'] });
      await s.run('cp', [9, 9]);
      await go(s, s.a);
      s.is(await s.run('ploy', 0, 'Engage Jet Pack'), '', 'Engage Jet Pack');
      s.ok(/one climb and one drop/.test(await text(s)), 'no note about Engage Jet Pack');
      await s.run('act', 'rep', 0, 0);
      s.is(await s.run('ploy', 0, 'Ghostshroud'), '', 'Ghostshroud');
      s.ok(await why(s, 'sht'), 'Shoot afterwards');
      await stop(s);
      s.is((await s.op(s.a)).order, 'Conceal', 'order');
      await s.run('go', 'fire', 2, { skip: 1 });
      await s.run('cp', [9, 9]);
      await go(s, s.a);
      await s.run('act', 'rep', 0, 0);
      s.ok(await s.run('ploy', 0, 'Ghostshroud'), 'a second time for the same operative');
      await s.run('end');
      await go(s, await own(s, 'xvgd'));
      s.ok(await s.run('ploy', 0, 'Engage Jet Pack'), 'Engage Jet Pack for a DRONE');
    }],
    ['stealthsuits.sensors', 'Multispectrum Sensor Package: free Dash or change of order when an enemy operative is activated, once per Turning Point', async s => {
      await s.meet([XV, 'xvne'], [AoD, 'iw'], { active: 1, with: ['xvde'] });
      await s.run('put', s.a, { order: 'Engage' });
      await s.run('near', 0);
      await btn(s, 'abt', '[data-k=xvms]');
      await pend(s, s.a);
      await pend(s, 'o');
      const d = await own(s, 'xvde');
      await pend(s, d);
      await pend(s, 'd');
      await done(s);
      s.is((await s.op(s.a)).order, 'Conceal', 'order');
      await s.run('end');
      await go(s, (await st(s)).ops[1].find(o => o.id !== s.b).id);
      s.is(await has(s, 'abt', '[data-k=xvms]'), false, 'a second time');
    }],
    ['stealthsuits.beacon', 'Homing Beacon: D6 +1 for each objective marker, 5+ gives 1CP; discarded when an enemy operative picks it up', async s => {
      await s.meet([XV, 'xvlo'], [AoD, 'iw'], { active: 0 });
      await s.run('near', 0);
      await s.run('go', 'ready', 2, { skip: 1 });
      s.ok(!(await s.run('count', '#step [data-a="o:rd"][data-k=xvh0]')), 'asked while it is still carried');
      await s.run('put', s.a, { tok: { carry: 0 } });
      const c = (await st(s)).cp[0];
      await rd(s, 'xvh0', 'y');
      s.is((await st(s)).cp[0], c + 1, 'CP');
    }],
    ['stealthsuits.gear', 'XV26 Multitrackers: a wider Torrent, once per Turning Point. Counter-network Jammers: gambit', async s => {
      await s.meet([XV, 'xvin'], [AoD, 'iw'], { equip: [['XV26 Multitrackers', 'Counter-network Jammers']], active: 0 });
      await s.run('near', 0);
      await aim(s, 'Burst cannon (sweeping)');
      s.ok(await s.run('tick', 'XV26 Multitrackers', 'Torrent 3"'), 'no choice of Torrent');
      s.ok(/Torrent 3"/.test(await text(s)), 'Torrent 3" is not shown');
      await shoot(s, [1, 1, 1, 1], [1, 1, 1]);
      await s.run('go', 'gambit', 2, { skip: 1 });
      await gam(s, 0, 2);
      await btn(s, 'gmb', '[data-k=xvcj]');
      s.ok((await st(s)).log.some(x => /Jammers/.test(x)), 'not in the log');
    }],
  ];
};

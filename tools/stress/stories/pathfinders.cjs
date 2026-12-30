/* Stories about the Pathfinders (parts/teams.cjs) */
const AoD = 'angel-of-death',
  PF = 'pathfinders';
module.exports = H => {
  const { gam, btn, has } = H,
    { st, text, acts, own, aim, roll, shoot, cast, go, kill, pend, done, stop, through } = require('../tale.cjs')(H);
  const ml = async (s, id) => (await s.op(id)).tok.pfml || 0,
    foe = async (s, i) => (await st(s)).ops[1].filter(o => o.id !== s.b && !o.dead)[i || 0].id,
    why = async (s, k) => (await acts(s))[k][2],
    targets = async (s, k) => {
      await s.run('act', 'unique:' + k, 0, 0);
      const l = await s.run('targets');
      await s.run('undo');
      return l;
    };
  return [
    ['pathfinders.markerlight', 'Markerlight and Markerlights: the token, the same target for Shoot, no more than five; it loses one per activation with its first move', async s => {
      await s.meet([PF, 'pfsl'], [AoD, 'iw'], { active: 0, with: ['pfsl'] });
      await s.run('near', 0);
      await cast(s, 'Markerlight', s.b);
      s.is(await ml(s, s.b), 1, 'tokens');
      await s.run('act', 'sht', 1, 0);
      s.is(await s.run('aims'), [s.b], 'targets of Shoot');
      await s.run('undo');
      await s.run('put', s.b, { tok: { pfml: 5 } });
      await s.run('end');
      await go(s, s.b);
      await s.run('act', 'rep', 0, 0);
      s.is(await ml(s, s.b), 4, 'tokens after Reposition');
      await s.run('act', 'dash', 0, 0);
      s.is(await ml(s, s.b), 4, 'tokens after Dash');
      await s.run('undo');
      await s.run('undo');
      s.is(await ml(s, s.b), 5, 'tokens after undo');
      await s.run('end');
      await go(s, await own(s, 'pfsl', 1));
      await cast(s, 'Markerlight', s.b);
      s.is(await ml(s, s.b), 5, 'a sixth token');
    }],
    ['pathfinders.markerdrones', 'High-intensity Markerlight (drone and equipment, twice), Analyse, Orbital Survey Uplink, Fearless on the Frontline', async s => {
      await s.meet([PF, 'pfkd'], [AoD, 'iw'], { active: 0, with: ['pfrd', 'pfsl', 'pfsl'], equip: [['High-intensity Markerlight', 'Orbital Survey Uplink']] });
      await s.run('near', 0);
      await cast(s, 'Markerlight', s.b);
      s.is([await ml(s, s.b), await has(s, 'abt', '[data-k=pfhi]')], [2, false], 'tokens of the MV7, a second High-intensity');
      s.ok(await why(s, 'sht'), 'the MV7 can shoot');
      await s.run('end');
      await go(s, await own(s, 'pfrd'));
      await cast(s, 'Markerlight', s.b);
      const x = await foe(s, 0);
      await pend(s, x);
      if (await has(s, 'pendx')) await done(s);
      s.is([await ml(s, s.b), await ml(s, x)], [3, 1], 'tokens after Analyse');
      await s.run('end');
      const l = [await own(s, 'pfsl', 0), await own(s, 'pfsl', 1)];
      await s.run('put', x, { tok: { pfml: 0 } });
      await s.run('activate', l[0], 'Engage');
      await s.run('near', 1);
      await cast(s, 'Markerlight', x);
      await btn(s, 'abt', '[data-k=pfhi]');
      s.is(await ml(s, x), 2, 'tokens within control range of an enemy operative and with the equipment');
      await s.run('end');
      await go(s, l[1]);
      await cast(s, 'Markerlight (Orbital Survey Uplink)', x);
      s.is([await ml(s, x), await has(s, 'abt', '[data-k=pfhi]')], [3, false], 'tokens with the Uplink');
    }],
    ['pathfinders.art', 'Art of War: Mont’ka +1" Move, Kauyon a free Markerlight action with a Conceal order, each once per battle. Veteran: the other one', async s => {
      await s.meet([PF, 'pfsu'], [AoD, 'iw'], { with: ['pfbl', 'pfsl'] });
      await s.run('go', 'gambit', 2, { skip: 1 });
      await gam(s, 0, 2);
      await btn(s, 'gmb', '[data-k=pfaw][data-v=m]');
      s.is((await s.op(s.a)).move, 7, 'Move with Mont’ka');
      await s.run('go', 'fire', 2, {});
      const b = await own(s, 'pfbl');
      await go(s, b, 'Conceal');
      s.is((await acts(s))['unique:Markerlight'][1], 1, 'AP of Markerlight with Mont’ka');
      await btn(s, 'abt', '[data-k=pfve]');
      s.is([(await s.op(b)).move, (await acts(s))['unique:Markerlight'][1]], [6, 0], 'Move and AP of the Blooded with Kauyon');
      await s.run('go', 'gambit', 3, { skip: 1 });
      await gam(s, 0, 2);
      s.is([await has(s, 'gmb', '[data-k=pfaw][data-v=m]'), await has(s, 'gmb', '[data-k=pfaw][data-v=k]')], [false, true], 'options left');
    }],
    ['pathfinders.drones', 'Drone: only its own actions. Drone Controller: +2" Move. Remote Pilot: a free action of a drone, also another one, not the same twice', async s => {
      await s.meet([PF, 'pfdc'], [AoD, 'iw'], { active: 0, with: ['pfsd', 'pfgd'] });
      await s.run('near', 0);
      const d = await own(s, 'pfsd');
      s.is([(await s.op(d)).move, (await s.op(s.a)).move], [8, 6], 'Move');
      const free = async k => {
        await cast(s, 'Remote Pilot', d);
        await s.run('tapOrder', 'Engage').catch(() => 0);
        const w = await why(s, k);
        if (!w) await s.run('act', k, 0, 0);
        else await stop(s);
        for (let i = 0; i < 3 && (await st(s)).act.id !== s.a; i++) await stop(s);
        return w;
      };
      s.is(await free('pick'), '', 'Pick Up Marker');
      s.is((await st(s)).act.id, s.a, 'who acts afterwards');
      s.ok(await free('pick'), 'Pick Up Marker again');
      await s.run('end');
      await go(s, d);
      s.is([!!(await why(s, 'pick')), !!(await why(s, 'sht')), !!(await why(s, 'rep'))], [true, true, false], 'Pick Up Marker, Shoot, Reposition of the Shield Drone');
    }],
    ['pathfinders.saviour', 'Saviour Protocols: a drone takes the shot, 0CP with the Drone Controller or for the Shield Drone', async s => {
      await s.meet([PF, 'pfsu'], [AoD, 'iw'], { active: 1, with: ['pfgd', 'pfsd'] });
      await s.run('cp', [6, 6]);
      await aim(s, 'Bolt rifle', 'sht', s.a);
      await s.run('next');
      s.ok(/Use for 0CP/.test(await text(s)), 'price with the Drone Controller');
      await s.run('put', await own(s, 'pfdc'), { w: 0 });
      s.is(await s.run('ploy', 0, 'Saviour Protocols', 'Shield Drone'), '', 'the ploy for the Shield Drone');
      const d = await own(s, 'pfsd');
      s.is([await s.run('aims'), (await st(s)).cp[0]], [[d], 6], 'who can take it, CP');
      await s.run('pickTarget', d);
      await through(s);
      s.is([(await s.op(d)).w < 7, (await s.op(s.a)).w], [true, 8], 'the drone has lost wounds, wounds of the first target');
    }],
    ['pathfinders.generator', 'Shield Generator: ignores one Normal Dmg, once per Turning Point', async s => {
      await s.meet([PF, 'pfsd'], ['plague-marines', 'champ'], { active: 1 });
      const x = { mode: 'shoot', att: s.b, def: s.a, weapon: 'Plasma pistol (standard)', a: [4, 4, 1, 1], d: [1, 1, 1], c: { cover: 'none' } };
      await s.run('aim', x);
      s.is((await s.run('help', 'Shield Generator', 1)).length, 1, 'boxes');
      await s.run('shotNow', x);
      await s.run('press', '#p-dice [data-a=d-apply]');
      s.is((await s.op(s.a)).w, 4, 'wounds after ignoring one of two normal successes');
      await s.run('aim', x);
      s.is((await s.run('help', 'Shield Generator', 1)).length, 0, 'boxes in the next attack');
    }],
    ['pathfinders.fusillade', 'Point-Blank Fusillade: retaliates with a ranged weapon, first when ready with an Engage order', async s => {
      await s.meet([PF, 'pfsl'], [AoD, 'iw'], { active: 1 });
      await s.run('cp', [6, 6]);
      await s.run('put', s.a, { order: 'Engage' });
      await s.run('act', 'fgt', 1, 1);
      if ((await s.run('aims')).includes(s.a)) await s.run('pickTarget', s.a);
      await s.run('next').catch(() => 0);
      s.is(await s.run('ploy', 0, 'Point-Blank Fusillade'), '', 'the ploy');
      await s.run('dice', [1, 1, 1, 1, 6, 6, 6, 6]);
      for (let i = 0; i < 4 && !/ is up/.test(await text(s)); i++) await s.run('next');
      const x = await text(s);
      s.is([/Pulse carbine/.test(x), /Shas’la Pathfinder 1 is up/.test(x)], [true, true], 'weapon, who resolves first');
    }],
    ['pathfinders.ploys', 'Recon Sweep: not in the first Turning Point. A Worthy Cause: a free mission action before the first activation, no DRONE', async s => {
      await s.meet([PF, 'pfsl'], [AoD, 'iw'], { with: ['pfgd'] });
      await s.run('go', 'gambit', 1, { skip: 1 }).catch(() => 0);
      await s.run('go', 'fire', 2, { skip: 1 });
      await s.run('cp', [6, 6]);
      s.is(await s.run('ploy', 0, 'A Worthy Cause'), '', 'A Worthy Cause');
      await pend(s, s.a);
      if (await has(s, 'pendx')) await done(s);
      s.is((await st(s)).act.id, s.a, 'who acts');
      s.is(Object.entries(await acts(s)).filter(([k, x]) => !x[2] && /^(sht|fgt|rep|dash|chg)$/.test(k)), [], 'other actions');
      await stop(s);
      s.is([(await st(s)).act, (await s.op(s.a)).ready], [null, true], 'still ready');
    }],
    ['pathfinders.photon', 'Photon Grenade: −2" Move on a 3+ until the end of its next activation, once per Turning Point. System Jam: −1 APL. Signal: +1 APL', async s => {
      await s.meet([PF, 'pfti'], [AoD, 'iw'], { active: 0, equip: [['Photon Grenade']], with: ['pfco'] });
      await s.run('near', 0);
      const m = (await s.op(s.b)).move,
        a = (await s.op(s.b)).aplNow;
      await cast(s, 'Photon Grenade', s.b);
      await s.run('d3', 3);
      await cast(s, 'System Jam', s.b);
      s.is([(await s.op(s.b)).move, (await s.op(s.b)).aplNow], [m - 2, a - 1], 'Move and APL');
      await s.run('end');
      const c = await own(s, 'pfco');
      await go(s, c);
      s.ok(await why(s, 'unique:Photon Grenade'), 'a second Photon Grenade');
      await cast(s, 'Signal', s.a);
      s.is((await s.op(s.a)).aplNow, 3, 'APL after Signal');
      await s.run('end');
      await go(s, s.b);
      s.is((await s.op(s.b)).move, m - 2, 'Move in its next activation');
      await s.run('end');
      s.is((await s.op(s.b)).move, m, 'Move afterwards');
    }],
    ['pathfinders.medic', 'Medic!: not for a DRONE. Medikit. Group Activation: a second Shas’la is next', async s => {
      await s.meet([PF, 'pfsl'], [AoD, 'iw'], { active: 1, with: ['pfmd', 'pfsl', 'pfgd'] });
      const m = await own(s, 'pfmd'),
        d = await own(s, 'pfgd'),
        u = await own(s, 'pfsl', 1);
      await kill(s, d);
      s.is((await s.op(d)).dead, true, 'the drone');
      if (await has(s, 'pendx')) await done(s);
      await kill(s, s.a);
      await pend(s, m).catch(() => btn(s, 'pend'));
      s.is([(await s.op(s.a)).dead, (await s.op(s.a)).w], [false, 1], 'incapacitated, wounds');
      for (let i = 0; i < 3 && (await has(s, 'pendx')); i++) await done(s);
      if ((await st(s)).act && (await st(s)).act.id !== s.b) await stop(s);
      await s.run('end');
      await go(s, u);
      await s.run('end');
      s.is([await s.run('offered'), (await st(s)).turn], [[s.a], 0], 'who is next');
    }],
  ];
};

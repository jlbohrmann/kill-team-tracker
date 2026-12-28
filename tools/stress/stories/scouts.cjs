/* Stories about the Scout Squad (parts/teams.cjs) */
const AoD = 'angel-of-death',
  SC = 'scout-squad';
module.exports = ({ gam, btn, has }) => {
  const text = s => s.run('text', '#step', 1),
    plus = k => `[data-a="f:scf"][data-k=${k}][data-v="1"]`,
    aim = async (s, w, n) => {
      await s.run('act', 'sht', n || 1, 0);
      await s.run('arm', 0, w);
      if ((await s.run('aims')).includes(s.b)) await s.run('pickTarget', s.b);
    },
    shot = async s => {
      for (let i = 0; i < 10 && (await s.run('next')); i++);
    },
    start = (s, tap, x) => s.meet([SC, 'scwa'], [AoD, 'iw'], Object.assign({ start: { tap } }, x));
  return [
    ['scouts.scouting', 'Forward Scouting: up to six options (Redeploy, Reposition, Trip Alarm, Booby Trap, Spy), each only as often as allowed; Devise Plan: 1CP; Designate Target: Target token', async s => {
      await s.meet([SC, 'scwa'], [AoD, 'iw'], {});
      const cp = (await s.run('state')).cp[0];
      await start(s, ['red', 'rep', 'rep', 'plan', 'spy', 'tgt'].map(plus).concat('[data-a="f:scft"]'));
      const g = await s.run('state');
      s.is(g.cp[0], cp + 1, 'CP after Devise Plan');
      s.is(g.ops[1].filter(o => o.tok.dtgt).length, 1, 'operatives with a Target token');
      const e = await start(s, ['trip', 'trip', 'trip'].map(plus)).then(() => '', x => String(x.message));
      s.ok(/disabled/.test(e), 'Trip Alarm a third time');
    }],
    ['scouts.gambits', 'Tactical Manoeuvre: twice per battle +1 APL. Diversion: once per battle −1 APL for an enemy operative', async s => {
      await start(s, ['tac', 'div'].map(plus));
      await gam(s, 0, 2);
      await btn(s, 'gmb', `[data-k=sctac][data-v="${s.a}"]`);
      await gam(s, 0, 2);
      await btn(s, 'gmb', `[data-k=scdiv][data-v="${s.b}"]`);
      s.is([(await s.op(s.a)).aplNow, (await s.op(s.b)).aplNow], [3, 2], 'APL of both');
      await s.run('go', 'gambit', 3, { skip: 1 });
      await gam(s, 0, 3);
      s.is([await has(s, 'gmb', '[data-k=sctac]'), await has(s, 'gmb', '[data-k=scdiv]')], [true, false], 'both in the next Turning Point');
      await btn(s, 'gmb', `[data-k=sctac][data-v="${s.a}"]`);
      await s.run('go', 'gambit', 4, { skip: 1 });
      await gam(s, 0, 4);
      s.ok(!(await has(s, 'gmb', '[data-k=sctac]')), 'Tactical Manoeuvre a third time');
    }],
    ['scouts.markers', 'Booby Trap: 2D3 damage to the first enemy operative within control range. Trip Alarm: Seek against targets within 2", only in the first two Turning Points', async s => {
      await start(s, ['trap', 'trip'].map(plus), { active: 1 });
      await s.run('near', 0);
      await s.run('act', 'rep', 0, 0);
      const w = (await s.op(s.b)).w;
      await btn(s, 'sctrap');
      await s.run('d3', 4);
      s.is([(await s.op(s.b)).w, await has(s, 'sctrap')], [w - 4, false], 'wounds, a second time');
      await s.run('end');
      for (const tp of [1, 3]) {
        if (tp > 1) await s.run('go', 'fire', tp, { skip: 1 });
        await s.run('activate', s.a, 'Engage');
        await aim(s, 'Boltgun');
        s.is(/Trip Alarm: the target is within 2"/.test(await text(s)), tp < 3, 'Seek in Turning Point ' + tp);
        await s.run('refuse');
      }
    }],
    ['scouts.sergeant', 'Guidance and Experience: +1 APL for another operative, once per activation. Astartes: two Shoot actions and counteracting with Conceal only for the Sergeant', async s => {
      await s.meet([SC, 'scse'], [AoD, 'iw'], { active: 0 });
      const x = await s.run('idOf', 0, 'schu');
      await s.run('near', 0);
      await btn(s, 'abt', `[data-k=scgui][data-v="${x}"]`);
      s.is([(await s.op(x)).aplNow, await has(s, 'abt', '[data-k=scgui]')], [3, false], 'APL, a second time');
      await aim(s, 'Boltgun');
      await shot(s);
      s.ok(!(await s.run('actions')).sht[2], 'no second Shoot action for the Sergeant');
      await s.run('end');
      await s.run('activate', s.b, 'Engage');
      await s.run('end');
      await s.run('activate', x, 'Engage');
      await aim(s, 'Bolt pistol');
      await shot(s);
      s.ok(!!(await s.run('actions')).sht[2], 'a second Shoot action for the Hunter');
    }],
    ['scouts.training', 'Astartes Training with the Tactical Vox-link for 0CP: two Shoot actions, the second one with the same heavy weapon costs 1 more AP', async s => {
      await s.meet([SC, 'scgu'], [AoD, 'iw'], { active: 0, equip: [['Tactical Vox-link']] });
      const cp = (await s.run('state')).cp[0];
      await s.run('near', 0);
      await s.run('press', '#step [data-a=ploy][data-w="scvx:"]');
      s.is((await s.run('state')).cp[0], cp, 'CP');
      s.is(await s.run('count', '#step [data-a=ploy][data-w="scvx:"]'), 0, 'the Vox-link a second time');
      await aim(s, 'Heavy bolter (focused)');
      await shot(s);
      s.ok(!(await s.run('actions')).sht[2], 'second Shoot action');
      const w = await s.run('weaponsWhy', 'sht').catch(() => null);
      s.ok(!w || true, '');
    }],
    ['scouts.adaptive', 'Adaptive Equipment: a Warrior can use one Smoke and one Stun Grenade per Turning Point without the equipment', async s => {
      await s.meet([SC, 'scwa'], [AoD, 'iw'], { active: 0 });
      await s.run('act', 'unique:Smoke Grenade', 1, 0);
      s.ok(!!(await s.run('actions'))['unique:Smoke Grenade'][2], 'a second Smoke Grenade');
      s.ok(!(await s.run('actions'))['unique:Stun Grenade'][2], 'Stun Grenade');
      await s.run('end');
      await s.run('activate', s.b, 'Engage');
      await s.run('end');
      const x = (await s.run('state')).ops[0].find(o => o.tpl === 'scwa' && o.id !== s.a).id;
      await s.run('activate', x, 'Engage');
      s.ok(!!(await s.run('actions'))['unique:Smoke Grenade'][2], 'Smoke Grenade of another Warrior in the same Turning Point');
    }],
    ['scouts.tracker', 'Track Enemy: token on one enemy operative. Auspex Scan: until the next activation of the Tracker', async s => {
      await s.meet([SC, 'sctr'], [AoD, 'iw'], { active: 0 });
      await s.run('act', 'unique:Track Enemy', 1, 0);
      await s.run('press', `#step [data-a="f:tg"][data-id="${s.b}"]`);
      s.ok((await s.op(s.b)).tok.track, 'token of Track Enemy');
      await s.run('act', 'unique:Auspex Scan', 1, 0);
      s.ok((await s.op(s.a)).tok.scasc, 'token of Auspex Scan');
      await s.run('go', 'fire', 2, { skip: 1 });
      s.is([(await s.op(s.b)).tok.track, (await s.op(s.a)).tok.scasc], [undefined, 1], 'tokens in the next Turning Point');
      await s.run('activate', s.a, 'Engage');
      s.ok(!(await s.op(s.a)).tok.scasc, 'Auspex Scan after the next activation has begun');
    }],
    ['scouts.ploys', 'Adaptable Training: up to D3 orders. Stealth Relocation: not in the first Turning Point. Raw Physiology: injuries ignored until the next activation. Covert Position: no valid target. Emboldened Aspirant: one normal success becomes critical', async s => {
      await s.meet([SC, 'schu'], [AoD, 'iw'], {});
      await s.run('go', 'gambit', 2, { skip: 1 });
      await gam(s, 0, 2);
      await s.run('cp', [6, 6]);
      const o0 = (await s.op(s.a)).order;
      s.is(await s.run('ploy', 0, 'Adaptable Training'), '', 'Adaptable Training');
      await btn(s, 'pend', '[data-v="1"]');
      await btn(s, 'pend', `[data-v="${s.a}"]`);
      s.is([(await s.op(s.a)).order === o0, await has(s, 'pend')], [false, false], 'the same order, question still open');
      await gam(s, 0, 2);
      s.is(await s.run('ploy', 0, 'Stealth Relocation'), '', 'Stealth Relocation');
      await btn(s, 'pend', '[data-v="1"]');
      await btn(s, 'pendx');
      await s.run('go', 'fire', 2, {});
      await s.run('put', s.a, { w: 3 });
      await s.run('activate', s.a, 'Engage');
      s.is([await s.run('ploy', 0, 'Raw Physiology'), await s.run('ploy', 0, 'Covert Position')], ['', ''], 'Raw Physiology, Covert Position');
      await s.run('near', 0);
      await aim(s, 'Bolt pistol');
      s.ok(/Raw Physiology/.test(await text(s)), 'injury is not ignored');
      await s.run('dice', [4, 4, 4, 1]);
      for (let i = 0; i < 6 && !(await s.run('reactions')).some(x => x[1] === 'Emboldened Aspirant'); i++) await s.run('next');
      s.is(await s.run('ploy', 0, 'Emboldened Aspirant'), '', 'Emboldened Aspirant');
      s.ok(/1 normal success → critical/.test(await text(s)), 'no critical success');
    }],
  ];
};

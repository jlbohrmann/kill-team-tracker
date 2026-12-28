/* Stories about the Vespid Stingwings (parts/teams.cjs): Communion points, Neutron Charge, Skytorch Assault, Neutron Fragment and Fallout, ploys, equipment */
const AoD = 'angel-of-death',
  VS = 'vespid-stingwings';
module.exports = ({ gam, again, btn, has }) => {
  const text = s => s.run('text', '#step', 1),
    /* Communion points as the active box says */
    pts = async s => {
      if (await s.run('count', '#step .crq [data-v="0"]')) await s.run('near', 0);
      return +(/Communion points: (\d)/.exec(await text(s)) || [0, -1])[1];
    },
    /* Turning Point 2 with n points (2 to 4): D3 = n - 1 and the Oversight Drone */
    meet = async (s, k, n, o) => {
      await s.meet([VS, k], [AoD, 'iw'], Object.assign({}, o, { active: undefined }));
      await s.run('go', 'ready', 2, { skip: 1 });
      await s.run('press', `#step [data-a="o:rd"][data-k="com0"][data-v="${n - 1}"]`);
      await s.run('go', 'fire', 2, { ploys: (o || {}).strat || [[], []] });
      if ((o || {}).active !== undefined) await s.run('activate', [s.a, s.b][o.active], 'Engage');
    },
    shot = (s, x) => s.run('hit', Object.assign({ mode: 'shoot', att: s.a, def: s.b, a: [5, 5, 1, 1], d: [1, 1, 1], c: { cover: 'none' } }, x));
  return [
    ['vespids.points', 'Communion: D3 points in the Ready step, +1 with the Oversight Drone in the killzone, old points are lost. Neurostimulant: two D3, the higher one', async s => {
      await meet(s, 'vswa', 4, { active: 0 });
      s.is(await pts(s), 4, 'points: D3 of 3 and the Drone');
      await s.run('end');
      await s.run('put', await s.run('idOf', 0, 'vsdr'), { w: 0 });
      await s.run('go', 'ready', 3, { skip: 1 });
      s.is(await s.run('count', '[data-a=next][disabled]'), 1, 'the Ready step waits for the D3');
      await s.run('press', '#step [data-a="o:rd"][data-k="com0"][data-v="1"]');
      await s.run('go', 'fire', 3, {});
      await s.run('activate', s.a, 'Engage');
      s.is(await pts(s), 1, 'points: D3 of 1 without the Drone');
      await meet(s, 'vswa', 2, { equip: [['Neurostimulant']] });
      await s.run('go', 'ready', 3, { skip: 1 });
      await s.run('dice', [1, 5]); // the D3 are rolled as D6
      s.ok(/two D3/.test(await text(s)), 'two D3 are not offered');
    }],
    ['vespids.shoot', 'Communion when shooting: the closest enemy operative for free, another one for 1 point; one re-roll for 1 point', async s => {
      await meet(s, 'vssh', 3, { active: 0 });
      await s.run('near', 0);
      await s.run('act', 'sht', 1, 0);
      await s.run('arm', 0, 'Neutron sting');
      if ((await s.run('aims')).includes(s.b)) await s.run('pickTarget', s.b);
      s.is(await s.run('count', '#step [data-a=at-next]:not([disabled])'), 0, 'waits for the answer about the closest enemy operative');
      await btn(s, 'csh', '[data-v="1"]');
      await s.run('dice', [5, 1, 1, 1]);
      await s.run('next');
      await s.run('dice', [6, 6, 6]);
      const com = () => s.run('count', '#step [data-a=d-rrs][data-g=a][data-k=com]');
      s.is(await com(), 1, 're-roll for a point');
      await s.run('press', '#step [data-a=d-rrs][data-g=a][data-k=com]');
      await s.run('press', '#step [data-a=d-rrgo]');
      s.is(await com(), 0, 'a second re-roll for a point');
      for (let i = 0; i < 6 && (await s.run('next')); i++);
      s.is(await pts(s), 1, 'points left after the target and the re-roll');
    }],
    ['vespids.warrior', 'Warrior Instincts: Accurate 1 only if no point is spent for the target', async s => {
      await meet(s, 'vswa', 3, { active: 0 });
      await s.run('act', 'sht', 1, 0);
      await s.run('arm', 0, 'Neutron blaster');
      if ((await s.run('aims')).includes(s.b)) await s.run('pickTarget', s.b);
      await btn(s, 'csh', '[data-v="0"]');
      s.ok(/1 auto/.test(await text(s)), 'Accurate 1 with the closest enemy operative');
      await btn(s, 'csh', '[data-v="1"]');
      s.ok(!/1 auto/.test(await text(s)), 'Accurate 1 although a point is spent');
    }],
    ['vespids.mission', 'Communion: Pick Up Marker costs a point, taken back it comes back; impossible without points. Convergence Stimulant: once per Turning Point without a point', async s => {
      await meet(s, 'vswa', 2, { active: 0 });
      await s.run('near', 0);
      await s.run('act', 'pick', 0, 0);
      s.is(await pts(s), 1, 'points after Pick Up Marker');
      await s.run('takeBack', 'Pick Up Marker');
      s.is(await pts(s), 2, 'points after it is taken back');
      for (let i = 0; i < 2; i++) await btn(s, 'cmx', '[data-v="-1"]');
      s.ok((await s.run('actions')).pick[2], 'Pick Up Marker without points');
      await meet(s, 'vswa', 2, { active: 0, equip: [['Convergence Stimulant']] });
      await s.run('near', 0);
      await s.run('act', 'pick', 0, 0);
      s.is([await pts(s), /Convergence Stimulant/.test(await text(s))], [2, true], 'points with the Convergence Stimulant');
      await btn(s, 'cpw', '[data-v="pt"]');
      s.is(await pts(s), 1, 'points when the player pays with a point instead');
    }],
    ['vespids.charge', 'Communion after a Charge: the closest enemy operative for free, another one for a point', async s => {
      await meet(s, 'vswa', 2, { active: 0 });
      await s.run('near', 0);
      await s.run('press', '#step [data-a=do][data-k=chg]');
      s.is(await s.run('count', '#step [data-a=do]'), 0, 'the question comes before the next action');
      await btn(s, 'cch', '[data-v="1"]');
      s.is(await pts(s), 1, 'points after another target');
    }],
    ['vespids.helm', 'Communion Helm: the first point of the Strain Leader in each activation is free; or another operative performs a free mission action for 2 points', async s => {
      await meet(s, 'vssl', 3, { active: 0 });
      await s.run('near', 0);
      await s.run('act', 'pick', 0, 0);
      s.is(await pts(s), 3, 'points after Pick Up Marker of the Strain Leader');
      s.is(await has(s, 'hlm'), false, 'its second use in the same activation');
      await meet(s, 'vssl', 3, { active: 0 });
      await s.run('near', 0);
      if (await has(s, 'hlm')) {
        await btn(s, 'hlm');
        const x = await s.run('idOf', 0, 'vswa');
        s.is(await has(s, 'hlg', `[data-id="${await s.run('idOf', 0, 'vsdr')}"]`), false, 'the Oversight Drone performs it');
        await btn(s, 'hlg', `[data-id="${x}"]`);
        const st = await s.run('state');
        s.is(st.act.id, x, 'the other operative acts');
        await s.run('near', 0);
        const can = Object.entries(await s.run('actions')).filter(([, y]) => !y[2]).map(([k]) => k);
        s.ok(can.length && can.every(k => !/^(rep|dash|chg|fb|sht|fgt|pick|place|guard)$/.test(k)), 'only mission actions: ' + can);
        await s.run('press', '#step [data-a=endact]');
        s.is([(await s.run('state')).act.id, await pts(s)], [s.a, 3], 'nothing done: the point comes back');
      } else s.no('Communion Helm is not offered');
    }],
    ['vespids.commune', 'Commune: the selected Strategy Ploy for 0CP while the Strain Leader is in the killzone', async s => {
      await s.meet([VS, 'vssl'], [AoD, 'iw'], {});
      await gam(s, 0, 2);
      const cp = (await s.run('state')).cp[0];
      s.is(await s.run('ploy', 0, 'Sting', 'Commune'), '', 'Sting with Commune');
      s.is((await s.run('state')).cp[0], cp, 'CP');
      await s.run('put', s.a, { w: 0 });
      await gam(s, 0, 3);
      s.ok(await s.run('ploy', 0, 'Sting', 'Commune').then(x => x, () => 'no button'), 'Commune without the Strain Leader');
    }],
    ['vespids.neutron', 'Neutron Charge: Piercing 1 after any move until the end of the Turning Point. FLY', async s => {
      await meet(s, 'vswa', 2, { active: 0 });
      await s.run('act', 'dash', 0, 0);
      s.is((await s.op(s.a)).tok.nch, 1, 'token after a Dash');
      await s.run('takeBack', 'Dash');
      s.is(!!(await s.op(s.a)).tok.nch, false, 'token after the Dash is taken back');
      await s.run('act', 'rep', 0, 0);
      await s.run('finish');
      s.is((await s.op(s.a)).tok.nch, 1, 'token after the activation');
      await s.nextTP();
      s.is(!!(await s.op(s.a)).tok.nch, false, 'token in the next Turning Point');
    }],
    ['vespids.fragment', 'Neutron Fragment: one token for each shot that hits; D3 damage for each token on activation, the tokens stay', async s => {
      await meet(s, 'vslo', 2, { active: 0 });
      await shot(s, { weapon: 'Neutron rail rifle (standard)' });
      s.is((await s.op(s.b)).tok.nfr, 1, 'one token');
      await s.run('end');
      await s.run('put', s.b, { tok: { nfr: 2 }, w: 14 });
      await s.run('activate', s.b, 'Engage');
      s.is(await s.run('asks'), ['Neutron Fragment: 2D3 damage'], 'dice on activation');
      await s.run('d3', 5);
      const o = await s.op(s.b);
      s.is([o.w, o.tok.nfr], [9, 2], 'wounds and tokens');
    }],
    ['vespids.fallout', 'Neutron Bombardment and Neutron Fallout: a marker for each shot of the Skyblast; D3 damage once in each activation of an enemy operative near it', async s => {
      await meet(s, 'vssk', 2, { active: 0 });
      s.is((await s.run('markers', 0)).filter(n => /Fallout/.test(n)).length, 0, 'markers before the shot');
      await s.run('act', 'sht', 1, 0);
      await s.run('press', '#step [data-a=at-hand]');
      await s.run('press', '#step [data-a=at-done]');
      s.is((await s.run('markers', 0)).filter(n => /Fallout/.test(n)).length, 1, 'markers after the shot');
      await s.run('finish');
      await s.run('activate', s.b, 'Engage');
      await s.run('near', 0);
      const w = (await s.op(s.b)).w;
      await btn(s, 'fal');
      await s.run('press', '#step [data-a=d3][data-v="2"]');
      s.is([(await s.op(s.b)).w, await has(s, 'fal')], [w - 2, false], 'damage, and a second time in this activation');
    }],
    ['vespids.sky', 'Skytorch Assault: 2AP, Reposition and Shoot in one, only the skytorch, everybody in the torch zone, no target is selected; not with Conceal, within control range or after Reposition; the skytorch is not for the normal Shoot action', async s => {
      await meet(s, 'vssw', 2, { active: 0 });
      s.ok((await s.run('range')).near['unique:Skytorch Assault'], 'within control range');
      await s.run('near', 0);
      await s.run('act', 'sht', 1, 0);
      s.is((await s.run('weapons', 0)).map(x => [x[0], x[1]]), [['Flamer (standard)', false], ['Flamer (skytorch)', true]], 'weapons of the normal Shoot action');
      await s.run('press', '#step [data-a=at-cancel]');
      await s.run('act', 'unique:Skytorch Assault', 1, 0);
      const aims = await s.run('aims');
      s.is([(await s.run('state')).act.ap, aims.includes(s.b), aims.includes(await s.run('idOf', 0, 'vswa'))], [2, true, true], 'AP, friends and foes are targets');
      await s.run('dice', [5, 5, 5, 5, 1, 1, 1]);
      const t = await s.run('guidedShot', s.b);
      s.ok(/Skytorch: another operative hit/.test(t), 'the next operative in the torch zone: ' + t.slice(0, 300));
      await s.run('start', { teams: [VS, AoD], rosters: [['vssl', 'vsdr', 'vssw', 'vslo', 'vssh', 'vssk', 'vswa', 'vswa', 'vswa', 'vswa', 'vswa'], ['asg', 'aig', 'iw', 'es', 'hig', 'aiw']] }, 'fire');
      const id = await s.run('idOf', 0, 'vssw');
      await s.run('activate', id, 'Conceal');
      s.ok((await s.run('actions'))['unique:Skytorch Assault'][2], 'with a Conceal order');
      await s.run('finish');
      await s.run('activate', id, 'Engage');
      await s.run('act', 'rep', 0, 0);
      s.ok((await s.run('actions'))['unique:Skytorch Assault'][2], 'after Reposition');
    }],
    ['vespids.drone', 'Aerial Guidance: until the start of the next activation of the Oversight Drone, Lethal 5+ and Saturate within 6". Evasive Drone: only its own actions', async s => {
      await meet(s, 'vsdr', 2, { active: 0 });
      s.ok((await s.run('range')).near['unique:Aerial Guidance'], 'within control range');
      await s.run('near', 0);
      const l = await s.run('actions');
      s.is(Object.entries(l).filter(([k, x]) => !x[2] && k !== 'free').map(([k]) => k).sort(), ['chg', 'dash', 'door', 'fb', 'fgt', 'rep', 'unique:Aerial Guidance'], 'possible actions');
      await s.run('act', 'unique:Aerial Guidance', 0, 0);
      await s.run('finish');
      const w = await s.run('idOf', 0, 'vssh');
      await s.run('activate', w, 'Engage');
      await s.run('act', 'sht', 1, 0);
      await s.run('arm', 0, 'Neutron sting');
      if ((await s.run('aims')).includes(s.b)) await s.run('pickTarget', s.b);
      s.ok(/Critical on 6/.test(await text(s)), 'without the box');
      await s.run('press', '#step [data-df="opt.0.aeg"]');
      s.ok(/Critical on 5\\+/.test(await text(s)) || /Critical on 5/.test(await text(s)), 'Lethal 5+ within 6"');
      await s.run('end');
      await s.run('activate', s.a, 'Engage');
      s.ok(!/until the start of its next activation, friendly/.test(await text(s)), 'still active');
      await s.run('finish');
      await s.run('activate', w, 'Engage');
      await s.run('act', 'sht', 1, 0);
      s.is(await s.run('count', '#step [data-df="opt.0.aeg"]'), 0, 'after the next activation of the Drone');
    }],
    ['vespids.agility', 'Aerial Agility: against an operative that has moved, a D6 for each Normal Dmg attack dice, one is ignored on a 5+', async s => {
      await meet(s, 'vswa', 2, { active: 1, strat: [['Aerial Agility'], []], tactics: [[], ['Mobile', 'Hardy']] });
      const go = async (moved, resist) => {
        await s.run('put', s.a, { w: 9 });
        await s.run('put', s.b, { fresh: 1 });
        await s.run('activate', s.b, 'Engage');
        if (moved) await s.run('act', 'dash', 0, 0);
        await s.run('hit', { mode: 'shoot', att: s.b, def: s.a, weapon: 'Bolt rifle', a: [5, 5, 1, 1], d: [1, 1, 1], c: { cover: 'none' }, resist });
        const w = (await s.op(s.a)).w;
        await s.run('end');
        return 9 - w;
      };
      s.is([await go(0, 6), await go(1, 4), await go(1, 5)], [6, 6, 3], 'damage: not moved, D6 of 4, D6 of 5 (only one dice is ignored)');
    }],
    ['vespids.ploys', 'Ocelli, Neutron Overload, Vicious Venom: asked at their moment of the attack; Darting Flight: D3" further, then no Shoot or Fight', async s => {
      await meet(s, 'vswa', 2, { active: 0 });
      await s.run('put', s.b, { order: 'Engage' });
      await s.run('cp', [5, 5]);
      await s.run('act', 'dash', 0, 0);
      await s.run('act', 'sht', 1, 0);
      await s.run('arm', 0, 'Neutron blaster');
      if ((await s.run('aims')).includes(s.b)) await s.run('pickTarget', s.b);
      await btn(s, 'csh', '[data-v="0"]');
      s.is(await s.run('reactions'), [[0, 'Ocelli']], 'question before the dice');
      s.is(await s.run('ploy', 0, 'Ocelli'), '', 'use of Ocelli');
      s.ok(/2 auto/.test(await text(s)), 'Accurate: Warrior Instincts and Vantage terrain');
      await s.run('dice', [6, 6, 6, 6]);
      await s.run('next');
      await s.run('dice', [1, 1, 1]);
      for (let i = 0; i < 4 && !(await s.run('reactions')).length; i++) await s.run('next');
      s.is(await s.run('reactions'), [[0, 'Neutron Overload']], 'question before the damage');
      const w = (await s.op(s.b)).w;
      s.is(await s.run('ploy', 0, 'Neutron Overload'), '', 'use of Neutron Overload');
      const dm = async () => +(/Apply (\d+) damage/.exec(await text(s)) || [0, -1])[1];
      await btn(s, 'fxd', '[data-k="over"][data-v="1"]');
      const d1 = await dm();
      await btn(s, 'fxd', '[data-k="over"][data-v="3"]');
      s.is((await dm()) - d1, 2, 'damage with a D3 of 3 instead of 1');
      const d3 = await dm();
      while (await s.run('next'));
      s.is((await s.op(s.b)).w, Math.max(0, w - d3), 'wounds of the target');
    }],
    ['vespids.dart', 'Darting Flight: with the Reposition, D3" further, no Shoot or Fight for the rest of the Turning Point', async s => {
      await meet(s, 'vswa', 2, { active: 0 });
      await s.run('cp', [5, 5]);
      s.ok((await s.run('ployState', 0, 'Darting Flight')).why, 'before the Reposition');
      await s.run('act', 'rep', 0, 0);
      s.is(await s.run('ploy', 0, 'Darting Flight'), '', 'use of the ploy');
      await s.run('d3', 2);
      s.ok(/2" further/.test(await text(s)), 'distance');
      const l = await s.run('actions');
      s.is([!!l.sht[2], !!l.fgt[2], l.dash[2]], [true, true, ''], 'Shoot, Fight, Dash');
    }],
    ['vespids.venom', 'Vicious Venom: D3 more damage for a critical strike of the attacker', async s => {
      await meet(s, 'vswa', 2, { active: 0 });
      await s.run('cp', [5, 5]);
      await s.run('act', 'fgt', 1, 1);
      if ((await s.run('aims')).includes(s.b)) await s.run('pickTarget', s.b);
      await s.run('dice', [6, 1, 1, 1, 1, 1, 1, 1]);
      for (let i = 0; i < 4 && !(await s.run('count', '#step [data-a=d-fpick]')); i++) await s.run('next');
      await s.run('press', '#step [data-a=d-fpick]');
      if (await s.run('count', '#step [data-a=at-strike],#step [data-a=d-strike]')) await s.run('press', '#step [data-a=at-strike],#step [data-a=d-strike]');
      s.is(await s.run('reactions'), [[0, 'Vicious Venom']], 'question before the strike');
    }],
  ];
};

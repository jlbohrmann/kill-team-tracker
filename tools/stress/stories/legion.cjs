/* Stories about the Legion of the Damned (parts/teams.cjs) */
const AoD = 'angel-of-death',
  LD = 'legion-of-the-damned';
module.exports = ({ gam, btn, has }) => {
  const text = s => s.run('text', '#step', 1);
  const FOES = ['cap', 'asg', 'es', 'hi', 'iw', 'aiw'],
    TEAM = ['ldse', 'ldan', 'ldgu', 'ldin', 'ldsp', 'ldsp', 'ldsp', 'ldsp'];
  /* the enemy operative is shot until it is incapacitated */
  const kill = async (s, w) => {
    await s.run('put', s.b, { w: 1 });
    await s.run('act', 'sht', 1, 0);
    await s.run('arm', 0, w);
    if ((await s.run('aims')).includes(s.b)) await s.run('pickTarget', s.b);
    await s.run('dice', [6, 6, 6, 6, 6, 1, 1, 1, 1]);
    for (let i = 0; i < 8 && !(await s.op(s.b)).dead; i++) await s.run('next');
    s.ok((await s.op(s.b)).dead, 'the enemy operative is not incapacitated');
  };
  return [
    ['legion.reserve', 'Arrive in Time of Need: the Sergeant and one more start, the others materialise after them, two per Turning Point, then the rest is expended', async s => {
      await s.run('start', { teams: [LD, AoD], rosters: [TEAM, FOES] }, 'gambit', { reserve: 1 });
      const st = async () => (await s.run('state')).ops[0],
        L = await st(),
        ids = L.map(o => o.id);
      s.is(L.filter(o => o.away).length, 6, 'operatives in reserve');
      await gam(s, 0, 1);
      await btn(s, 'gmb', '[data-k=ldmk]');
      s.is((await s.run('markers', 0)).length, 2, 'Manifestation markers');
      await s.run('go', 'fire', 1, {});
      s.is(await s.run('offered'), L.filter(o => !o.away).map(o => o.id), 'who can be activated first');
      for (const o of L.filter(x => !x.away)) {
        await s.run('activate', o.id, 'Engage');
        await s.run('finish');
        await s.run('turn', 0);
      }
      const R = L.filter(o => o.away);
      s.is((await s.run('offered')).length, 6, 'who can materialise');
      await s.run('press', `#step [data-a=act][data-id="${R[0].id}"]`);
      await btn(s, 'ldmat', '[data-v=m1]');
      s.is([(await s.op(R[0].id)).order, (await s.run('state')).act.ap, (await s.run('markers', 0)).length], ['Engage', 1, 1], 'order, AP spent, markers left');
      await s.run('finish');
      await s.run('turn', 0);
      await s.run('press', `#step [data-a=act][data-id="${R[1].id}"]`);
      await btn(s, 'ldmat', '[data-v=C]');
      s.is([(await s.op(R[1].id)).order, (await s.run('markers', 0)).length], ['Conceal', 0], 'order and markers in the drop zone');
      await s.run('finish');
      s.is((await st()).filter(o => o.away && o.ready).length, 0, 'ready operatives in reserve after two');
      s.is(ids.length, 8, 'operatives');
    }],
    ['legion.vanguard', 'Burning Vanguard: Heavy is ignored after materialising. Flaming Vengeance: it counts as Dash, or the level is 1 higher', async s => {
      await s.meet([LD, 'ldin'], [AoD, 'iw'], {});
      const sp = await s.run('idOf', 0, 'ldsp');
      await s.run('go', 'fire', 2, { skip: 1 });
      for (const o of (await s.run('state')).ops.flat()) await s.run('put', o.id, { ready: 1 });
      await s.run('put', s.a, { away: 'in reserve' });
      await s.run('put', sp, { away: 'in reserve' });
      for (const o of (await s.run('state')).ops[0].filter(x => x.id !== s.a && x.id !== sp)) await s.run('put', o.id, { ready: 0 });
      await s.run('press', `#step [data-a=act][data-id="${s.a}"]`);
      await btn(s, 'ldmat', '[data-v=E]');
      await s.run('near', 0);
      await s.run('act', 'dash', 0, 0);
      s.ok(!(await s.run('actions')).sht[2], 'cannot shoot after a Dash');
      await s.run('end');
      await s.run('turn', 0);
      await s.run('press', `#step [data-a=act][data-id="${sp}"]`);
      await btn(s, 'ldfv', '[data-v=l]');
      await btn(s, 'ldfv', '[data-v=d]');
      await btn(s, 'ldmat', '[data-v=E]');
      await s.run('near', 0);
      const l = await s.run('actions');
      s.is([!!l.rep[2], !!l.dash[2]], [false, true], 'Reposition possible, Dash not');
    }],
    ['legion.level', 'Pyromortis: APL 3 and counteraction with any order from level 2, two Shoot actions (one with a bolt weapon) and +1 Dmg from level 3; the Sergeant is one level ahead; Grasp of Reality', async s => {
      await s.meet([LD, 'ldgu'], [AoD, 'iw'], {});
      const se = await s.run('idOf', 0, 'ldse');
      s.is([(await s.op(s.a)).aplNow, (await s.op(se)).aplNow], [2, 3], 'APL in the first Turning Point');
      await s.nextTP();
      s.is((await s.op(s.a)).aplNow, 3, 'APL in the second Turning Point');
      await s.run('put', s.a, { order: 'Conceal' });
      s.ok(await s.run('counter', s.a), 'cannot counteract with a Conceal order');
      await s.run('end');
      await s.run('put', se, { order: 'Conceal' });
      await s.run('counter', se);
      await s.run('near', 0);
      await btn(s, 'abt', '[data-k=ldgr]');
      s.is((await s.op(se)).order, 'Engage', 'order after Grasp of Reality');
      await s.run('end');
      await s.run('go', 'fire', 3, { skip: 1 });
      await s.run('put', s.a, { ready: 1 });
      await s.run('activate', s.a, 'Engage');
      await s.run('act', 'sht', 0, 0);
      s.ok(!(await s.run('actions')).sht[2], 'a second Shoot action');
      await s.run('act', 'fgt', 0, 1);
      await s.run('field', 'dop', s.b);
      await s.run('openFight', { a: [5, 5, 5, 5], b: [1, 1, 1, 1] });
      const w = (await s.run('fightLook')).left[1];
      await s.run('fightDo', 'n', 'strike');
      s.is(w - (await s.run('fightLook')).left[1], 4, 'damage of a normal strike at level 3');
    }],
    ['legion.test', 'Dematerialise test at level 4: D3 for each enemy incapacitated in this activation; after a 1 the operative is incapacitated', async s => {
      for (const v of [0, 1]) {
        await s.meet([LD, 'ldgu'], [AoD, 'iw'], {});
        await s.run('go', 'fire', 4, { skip: 1 });
        await s.run('activate', s.a, 'Engage');
        await kill(s, 'Meltagun');
        for (let i = 0; i < 4 && (await s.run('count', '#step [data-a="f:pendx"]')); i++) await btn(s, 'pendx');
        await s.run('press', '#step [data-a=endact]');
        if (!(await has(s, 'lddm'))) await s.run('press', '#step [data-a=endact].pri');
        s.ok(await has(s, 'lddm'), 'no dematerialise test');
        await btn(s, 'lddm', `[data-v="${v}"]`);
        if (v) {
          await btn(s, 'pendx');
          await btn(s, 'lddm', '[data-v=x]');
        } else await s.run('press', '#step [data-a=endact]');
        s.is([(await s.op(s.a)).dead, !!(await s.run('state')).act], [!!v, false], 'incapacitated, activation still open');
      }
    }],
    ['legion.ploys', 'Burning Malice: points re-roll one dice with fewer successes than the level. The Emperor’s Wrath. Undying Revenants. Strike Fear after an enemy was incapacitated', async s => {
      await s.meet([LD, 'ldgu'], [AoD, 'iw'], { put: [{ w: 5 }] });
      await gam(s, 0, 2);
      await s.run('cp', [6, 6]);
      s.is(await s.run('ploy', 0, 'Burning Malice'), '', 'Burning Malice');
      await gam(s, 0, 2);
      s.is(await s.run('ploy', 0, 'Undying Revenants'), '', 'Undying Revenants');
      await s.run('press', `#step [data-a=pch][data-v="${s.a}"]`);
      s.is((await s.op(s.a)).w, 7, 'wounds after Undying Revenants');
      await s.run('go', 'fire', 2, {});
      await s.run('activate', s.a, 'Engage');
      await s.run('act', 'sht', 1, 0);
      await s.run('arm', 0, 'Bolt pistol');
      if ((await s.run('aims')).includes(s.b)) await s.run('pickTarget', s.b);
      await s.run('dice', [5, 1, 1, 2]);
      for (let i = 0; i < 3 && !(await s.run('count', '#step [data-a=d-rrs][data-k=mal]')); i++) await s.run('next');
      s.is(await s.run('count', '#step [data-a=d-rrs][data-k=mal]'), 1, 'Burning Malice is offered');
      s.is(await s.run('ploy', 0, 'The Emperor’s Wrath'), '', 'The Emperor’s Wrath');
      s.is(await s.run('count', '#step [data-a=d-rrs][data-k=cea]'), 1, 'Ceaseless from The Emperor’s Wrath');
    }],
    ['legion.bolts', 'Damnation Bolts: Lethal 5+ with a boltgun or bolt pistol if the level is not lower than the APL of the target. Spectral Forms: a reminder for the next move', async s => {
      for (const tp of [2, 3]) {
        await s.meet([LD, 'ldan'], [AoD, 'iw'], {});
        await s.run('go', 'gambit', tp, { skip: 1 });
        await gam(s, 0, tp);
        await s.run('cp', [6, 6]);
        s.is(await s.run('ploy', 0, 'Damnation Bolts'), '', 'use of the ploy');
        await s.run('go', 'fire', tp, {});
        await s.run('activate', s.a, 'Engage');
        s.is(await s.run('ploy', 0, 'Spectral Forms'), '', 'Spectral Forms');
        await s.run('near', 0);
        s.ok(/its next move is 2" shorter/.test(await text(s)), 'reminder of Spectral Forms');
        await s.run('act', 'sht', 1, 0);
        await s.run('arm', 0, 'Boltgun');
        if ((await s.run('aims')).includes(s.b)) await s.run('pickTarget', s.b);
        s.is(/Critical on 5\+/.test(await text(s)), tp === 3, `Lethal 5+ against APL 3 in Turning Point ${tp}`);
        await s.run('refuse');
      }
    }],
    ['legion.fear', 'Strike Fear: another enemy operative has −1 APL. Eternal Martyrs: D3 damage around and to itself, then only the end of the activation', async s => {
      await s.meet([LD, 'ldgu'], [AoD, 'iw'], { active: 0 });
      await s.run('cp', [6, 6]);
      await s.run('put', s.b, { w: 1 });
      await s.run('act', 'sht', 1, 0);
      await s.run('arm', 0, 'Meltagun');
      if ((await s.run('aims')).includes(s.b)) await s.run('pickTarget', s.b);
      await s.run('dice', [6, 6, 6, 6, 1, 1, 1]);
      for (let i = 0; i < 6 && !/Strike Fear/.test(await text(s)); i++) await s.run('next');
      await s.run('press', '#step [data-a=ploy].pri');
      const x = (await s.run('state')).ops[1].find(o => !o.dead);
      await s.run('press', `#step [data-a="f:pend"][data-id="${x.id}"]`);
      s.is((await s.op(x.id)).aplNow, 2, 'APL of the other enemy operative');
      s.is(await s.run('ploy', 0, 'Eternal Martyrs'), '', 'Eternal Martyrs');
      if (await has(s, 'pendx')) await btn(s, 'pendx');
      const w = (await s.op(s.a)).w;
      await s.run('d3', 2);
      s.is((await s.op(s.a)).w, w - 2, 'own wounds');
      s.ok((await s.run('actions')).dash[2], 'another action after Eternal Martyrs');
    }],
    ['legion.gear', 'Imperial Tarot Scryer: 1CP, ends after three equal results. Ghostly Flames: D3 damage after an enemy Charge, once per Turning Point. Vexilla Mortis', async s => {
      await s.meet([LD, 'ldgu'], [AoD, 'iw'], { equip: [['Imperial Tarot Scryer', 'Ghostly Flames']] });
      await s.run('activate', s.b, 'Engage');
      await s.run('act', 'chg', 0, 1);
      const w = (await s.op(s.b)).w;
      await btn(s, 'abt', '[data-k=ldgf]');
      await btn(s, 'abt', '[data-k=ldgf][data-r="2"]');
      s.is([(await s.op(s.b)).w, await has(s, 'abt', '[data-k=ldgf]')], [w - 2, false], 'wounds, a second time');
      await s.run('finish');
      await s.run('activate', s.a, 'Engage');
      await s.run('near', 0);
      await btn(s, 'abt', '[data-k=ldvx]');
      s.is((await s.op(s.a)).aplNow, 3, 'APL with Vexilla Mortis in the first Turning Point');
    }],
  ];
};

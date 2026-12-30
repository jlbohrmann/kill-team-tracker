/* Stories about the Hernkyn Yaegirs (parts/teams.cjs) */
const AoD = 'angel-of-death',
  HY = 'hernkyn-yaegir';
module.exports = H => {
  const { gam, btn, has } = H,
    { st, text, acts, own, aim, through, roll, shoot, go, kill, pend, who, done, rd, stop } = require('../tale.cjs')(H);
  return [
    ['yaegirs.points', 'Resourceful: 2 points and 1 more for the Theyn (Veteran Adventurer); one per activation, +1 APL or D3+1 wounds. Intrepid: 4 wounds, +1 APL until the next activation; gone at the end', async s => {
      await s.meet([HY, 'hybo'], [AoD, 'iw'], {});
      const w = await own(s, 'hywa'),
        t = await own(s, 'hyth');
      await s.run('go', 'ready', 2, { skip: 1 });
      await rd(s, 'hyr0', '21');
      await s.run('go', 'fire', 2, {});
      await s.run('put', s.a, { w: 3 });
      await go(s, s.a);
      await btn(s, 'abt', '[data-k=hyh3]');
      await btn(s, 'abt', '[data-k=hyh3][data-r="2"]');
      s.is([(await s.op(s.a)).w, await has(s, 'abt', '[data-k=hyap]')], [6, false], 'wounds after a D3 of 2, a second point');
      await s.run('end');
      await go(s, w);
      await btn(s, 'abt', '[data-k=hyap]');
      s.is((await s.op(w)).aplNow, 3, 'APL of the Warrior');
      await s.run('end');
      s.is((await s.op(w)).aplNow, 3, 'APL of the Warrior after its activation');
      await go(s, t);
      await btn(s, 'abt', '[data-k=hyap]');
      s.is((await s.op(t)).aplNow, 3, 'APL of the Theyn');
      await s.run('end');
      s.is((await s.op(t)).aplNow, 2, 'APL of the Theyn after its activation');
      await go(s, s.a);
      s.is([await has(s, 'abt', '[data-k=hyap]'), await has(s, 'abt', '[data-k=hyh3]')], [false, false], 'after the third point');
    }],
    ['yaegirs.gambits', 'Dauntless Explorers: only in the first Turning Point. Wroughtlock Negotiation: free Shoot action, nothing else', async s => {
      await gam2(s);
      s.is([await has(s, 'gmb', '[data-k=hyde]'), await has(s, 'gmb', '[data-k=hywl]')], [true, true], 'gambits of the first Turning Point');
      await btn(s, 'gmb', '[data-k=hyde]');
      await s.run('go', 'gambit', 2, { skip: 1 });
      await gam(s, 0, 2);
      s.ok(!(await has(s, 'gmb', '[data-k=hyde]')), 'Dauntless Explorers in the second Turning Point');
      await btn(s, 'gmb', '[data-k=hywl]');
      s.is((await st(s)).act.id, s.a, 'who acts');
      await s.run('press', '#step [data-a=at-ord]');
      await s.run('tapOrder', 'Engage');
      s.is(Object.entries(await acts(s)).filter(([, x]) => !x[2]).map(([k]) => k), ['sht'], 'possible actions');
      await aim(s, 'Wroughtlock revolvers');
      await shoot(s, [6, 6, 6, 6], [1, 1, 1]);
      if (await has(s, 'pendx')) await done(s); // Brazen Killer
      if ((await st(s)).act) await stop(s);
      s.is([(await st(s)).act, (await st(s)).step, (await s.op(s.a)).ready], [null, 'gambit', true], 'back in the Gambit step, still ready');
    }],
    ['yaegirs.bombast', 'Brazen Killer: D6 for the others near the one that was incapacitated, a result above the APL stat gives −1 APL', async s => {
      await s.meet([HY, 'hybo'], [AoD, 'iw'], { put: [{}, { w: 1 }], active: 0 });
      const x = (await st(s)).ops[1].filter(o => o.id !== s.b);
      await s.run('hit', { mode: 'shoot', att: s.a, def: s.b, weapon: 'Wroughtlock revolvers', a: [6, 6, 6, 6], d: [1, 1, 1], c: { cover: 'none' } });
      for (const [i, v] of [[0, 4], [1, 3]]) {
        await who(s, x[i].id);
        await s.run('d3', v);
      }
      await done(s);
      s.is([(await s.op(x[0].id)).aplNow, (await s.op(x[1].id)).aplNow], [2, 3], 'APL after a 4 and a 3');
    }],
    ['yaegirs.mines', 'Minefield: five markers, three HY-Pex mines and two blanks; 3 damage and more with a D6 below the Save stat, the action ends. Turned over again in the Ready step', async s => {
      await s.meet([HY, 'hyir'], [AoD, 'iw'], { active: 1 });
      await s.run('near', 0);
      await s.run('act', 'rep', 0, 0);
      const w = (await s.op(s.b)).w;
      await btn(s, 'abt', '[data-k=hymi][data-v="m2"]');
      await s.run('d3', 2);
      s.is((await s.op(s.b)).w, w - 5, 'wounds after a 2 against a Save of 3+');
      s.is(await has(s, 'abt', '[data-k=hymi][data-v="m2"]'), false, 'marker 2 once more');
      await s.run('act', 'dash', 0, 0);
      await btn(s, 'abt', '[data-k=hymi][data-v="b1"]');
      s.is((await s.op(s.b)).w, w - 5, 'wounds after a blank');
      await s.run('end');
      await s.run('go', 'ready', 2, { skip: 1 });
      await rd(s, 'hyr0', '00');
      await rd(s, 'hym0', '2');
      await s.run('go', 'fire', 2, {});
      await go(s, s.b);
      await s.run('act', 'rep', 0, 0);
      s.is([await has(s, 'abt', '[data-k=hymi][data-v="m2"]'), await has(s, 'abt', '[data-k=hymi][data-v="b2"]'), await has(s, 'abt', '[data-k=hymi][data-v="b1"]')], [true, false, false], 'marker 2 is a known mine, marker 1 is still flipped');
    }],
    ['yaegirs.conviction', 'Outright Conviction: the first time it stays in play with 1 wound, not the second time', async s => {
      await s.meet([HY, 'hyth'], [AoD, 'iw'], { put: [{ w: 2 }], active: 1 });
      await kill(s, s.a);
      s.is([(await s.op(s.a)).dead, (await s.op(s.a)).w], [false, 1], 'the first time: incapacitated, wounds');
      await s.run('end');
      await go(s, s.b);
      await kill(s, s.a);
      s.is((await s.op(s.a)).dead, true, 'the second time');
    }],
    ['yaegirs.ploys', 'Stalker: Charge with a Conceal order. In Position: no valid target with a Conceal order in cover. Bonds that Bind: the selected operative is next', async s => {
      await s.meet([HY, 'hybl'], [AoD, 'iw'], { ploys: [['In Position'], []], start: { ploys: [['In Position'], []] } });
      await s.run('cp', [6, 6]);
      await go(s, s.a, 'Conceal');
      s.is((await acts(s)).chg[2], '', 'Charge with a Conceal order');
      s.is(await s.run('ploy', 0, 'Bonds that Bind'), '', 'Bonds that Bind');
      const x = await own(s, 'hywa');
      await btn(s, 'hybd', `[data-id="${x}"]`);
      await s.run('end');
      s.is(await s.run('offered'), [x], 'who can be activated next');
      await s.run('put', s.a, { order: 'Conceal' });
      await s.run('activate', s.b, 'Engage');
      await s.run('aim', { mode: 'shoot', att: s.b, def: s.a, weapon: 'Bolt rifle', c: { cover: 'light', conceal: 1, vantage: 2 } });
      s.ok(await s.run('says', 'In Position'), 'In Position is not applied');
    }],
    ['yaegirs.kin', 'No Kin Left Behind: the Fallen Kin marker, a fail or a normal success is changed. Firestorm Bolt Shells: Blast 1", once per Turning Point', async s => {
      await s.meet([HY, 'hywa'], [AoD, 'iw'], { active: 1, put: [{ w: 1 }], equip: [['Firestorm Bolt Shells']] });
      await s.run('cp', [6, 6]);
      await kill(s, s.a);
      s.is(await s.run('ploy', 0, 'No Kin Left Behind'), '', 'the ploy');
      s.ok((await s.run('markers', 0)).includes('Fallen Kin Marker'), 'no marker');
      await s.run('end');
      const t = await own(s, 'hyth');
      await go(s, t);
      await aim(s, 'Bolt shotgun (short range)');
      s.ok(/Firestorm/.test(await text(s)), 'Firestorm Bolt Shells are not offered');
      await s.run('press', '#step select[data-df^="opt.0."]').catch(() => 0);
      await s.run('select', '#step select[data-df^="opt.0."]', 'c');
      await roll(s, [4, 1, 1, 1]);
      s.ok(/No Kin Left Behind/.test(await text(s)) && /1 normal success → critical/.test(await text(s)), 'normal success is not changed');
      await through(s);
    }],
    ['yaegirs.stalwart', 'Stalwart Defence: after an enemy Charge another operative shoots, only at that enemy and without Blast', async s => {
      await s.meet([HY, 'hygu'], [AoD, 'iw'], { active: 1, put: [{ order: 'Engage' }] });
      await s.run('cp', [6, 6]);
      await s.run('near', 0);
      s.ok(await s.run('ploy', 0, 'Stalwart Defence'), 'before a Charge');
      await s.run('act', 'chg', 0, 0);
      s.is(await s.run('ploy', 0, 'Stalwart Defence'), '', 'after the Charge');
      await pend(s, s.a);
      s.is((await st(s)).act.id, s.a, 'who acts');
      await s.run('act', 'sht', 1, 0);
      const w = await s.run('weapons', 0);
      s.is(w.filter(x => !x[1]).map(x => x[0]), ['APM launcher (armour piercing)'], 'weapons');
      s.is(await s.run('aims'), [s.b], 'targets');
      await s.run('press', '#step [data-a=at-cancel]');
      await stop(s);
      s.is((await st(s)).act.id, s.b, 'the enemy goes on');
    }],
  ];
  async function gam2(s) {
    await s.meet([HY, 'hybo'], [AoD, 'iw'], {});
    await s.run('start', { teams: [HY, AoD], tactics: [['Mobile', 'Sharpshooter'], ['Mobile', 'Sharpshooter']] }, 'gambit');
    s.a = await own(s, 'hybo');
    s.b = await own(s, 'iw', 0, 1).catch(() => '') || (await st(s)).ops[1][0].id;
    await H.again(s, 0);
  }
};

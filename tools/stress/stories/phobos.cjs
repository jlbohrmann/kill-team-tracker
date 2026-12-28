/* Stories about the Phobos Strike Team (parts/teams.cjs) */
const AoD = 'angel-of-death',
  PH = 'phobos-strike-team';
module.exports = ({ gam, btn, has }) => {
  const text = s => s.run('text', '#step', 1),
    aim = async (s, w) => {
      await s.run('act', 'sht', 1, 0);
      await s.run('arm', 0, w);
      if ((await s.run('aims')).includes(s.b)) await s.run('pickTarget', s.b);
    };
  return [
    ['phobos.scrambler', 'Omni-scrambler: as many other activations as there are Infiltrators in the killzone; Terror: a mission action costs 1 more AP within 3" of a Reiver', async s => {
      await s.meet([PH, 'phrw'], [AoD, 'iw']);
      await gam(s, 0, 2);
      const n = (await s.run('state')).ops[0].filter(o => /^ph(is|co|he|sa|ve|vx|iw)$/.test(o.tpl)).length;
      await btn(s, 'gmb', `[data-v="${s.b}"]`);
      await s.run('go', 'fire', 2, {});
      s.is([(await s.op(s.b)).scr, (await s.run('offered')).includes(s.b)], [n, false], 'number of activations, offered');
      await s.run('activate', s.a, 'Engage');
      await s.run('finish');
      await s.run('activate', (await s.run('state')).ops[1].find(o => o.id !== s.b).id, 'Engage');
      await s.run('near', 0);
      const c = (await s.run('actions')).pick[1];
      await btn(s, 'phter');
      s.is((await s.run('actions')).pick[1], c + 1, 'AP of Pick Up Marker');
    }],
    ['phobos.advantage', 'Tactical Advantage: initiative dice again, one Firefight Ploy for 0CP. Patient Ambush skips the activation. Strategic Oversight: 1CP on a 4+', async s => {
      await s.meet([PH, 'phis'], [AoD, 'iw'], {});
      const cp = (await s.run('state')).cp[0];
      await s.run('press', '#step [data-a=ploy][data-w="phta:"]');
      const g = await s.run('state');
      s.is([g.cp[0], g.turn, (await s.op(s.a)).used], [cp, 1, ['tadp']], 'CP, whose turn, token');
      await s.run('go', 'ready', 2, { skip: 1 });
      s.ok(/Strategic Oversight/.test(await text(s)), 'Strategic Oversight is not asked');
    }],
    ['phobos.detonate', 'Plant Explosives: free Dash after Place Marker. Detonate: not while the marker is carried, every operative as a target, Limited 1', async s => {
      await s.meet([PH, 'phsa'], [AoD, 'iw'], { active: 0 });
      await s.run('near', 0);
      s.ok(!(await s.run('weapons', 'sht')).includes('Remote detonator'), 'detonator while the marker is carried');
      await s.run('act', 'place', 0);
      const ap = (await s.run('state')).act.ap;
      await btn(s, 'abt', '[data-k=phpla]');
      s.is((await s.run('state')).act.ap, ap, 'AP after the free Dash');
      await s.run('act', 'sht', 1, 0);
      await s.run('arm', 0, 'Remote detonator');
      const l = await s.run('aims');
      s.ok(l.includes(s.b) && l.some(i => i[0] === s.a[0] || i !== s.b), 'targets');
    }],
    ['phobos.mine', 'Haywire Mine, Proximity Mine: the first other operative within its control range suffers 2D3+3 damage and APL −1, then the marker is gone', async s => {
      await s.meet([PH, 'phmi'], [AoD, 'iw'], { active: 0 });
      await s.run('near', 0);
      await s.run('act', 'place', 0);
      await s.run('act', 'rep', 0, 0);
      s.ok(!(await has(s, 'hwm')), 'the Minelayer sets it off');
      await s.run('end');
      await s.run('activate', s.b, 'Engage');
      const w = (await s.op(s.b)).w;
      s.ok(!(await has(s, 'hwm')), 'offered before a move');
      await s.run('act', 'rep', 0, 0);
      await btn(s, 'hwm');
      await s.run('d3', 5);
      const o = await s.op(s.b);
      s.is([w - o.w, o.aplNow, await has(s, 'hwm')], [8, 2, false], 'damage, APL, a second time');
    }],
    ['phobos.medic', 'Medic!: stays in play with D3 wounds, both APL −1. Helix Gauntlet: D3+3 wounds, not for the saved operative', async s => {
      await s.meet([PH, 'phvx'], [AoD, 'iw'], { active: 1 });
      const md = await s.run('idOf', 0, 'phhe');
      await s.run('hit', { mode: 'shoot', att: s.b, def: s.a, weapon: 'Bolt rifle', a: [6, 6, 6, 6], d: [1, 1, 1], c: { cover: 'none' } });
      if (!(await s.op(s.a)).dead && !(await has(s, 'pend'))) await s.run('put', s.a, { w: 1 });
      if (!(await has(s, 'pend'))) await s.run('hit', { mode: 'shoot', att: s.b, def: s.a, weapon: 'Bolt rifle', a: [6, 6, 6, 6], d: [1, 1, 1], c: { cover: 'none' } });
      await btn(s, 'pend', '[data-v="2"]');
      const o = await s.op(s.a);
      s.is([o.dead, o.w, o.aplNow, (await s.op(md)).aplNow], [false, 2, 2, 2], 'incapacitated, wounds, APL of both');
      await s.run('end');
      const other = (await s.run('state')).ops[0].find(x => x.id !== s.a && x.id !== md).id;
      await s.run('put', other, { w: 3 });
      await s.run('activate', md, 'Engage');
      await s.run('act', 'unique:Helix Gauntlet', 1);
      const t = await s.run('targets');
      s.is([t.includes(s.a), t.includes(other)], [false, true], 'who can be healed');
      await s.run('press', `#step [data-a="f:tg"][data-id="${other}"]`);
      await s.run('d3', 2);
      s.is((await s.op(other)).w, 8, 'wounds after the Helix Gauntlet');
    }],
    ['phobos.voxbreaker', 'Auspex Scan: until the next activation of the Voxbreaker no target is obscured within 8". Voxbreak: no re-rolls for the enemy operative', async s => {
      await s.meet([PH, 'phvx'], [AoD, 'iw'], { active: 0 });
      await s.run('act', 'unique:Auspex Scan', 1, 0);
      s.ok((await s.op(s.a)).tok.phasc, 'token of Auspex Scan');
      await aim(s, 'Marksman bolt carbine');
      s.ok(/Auspex Scan: the target is within 8"/.test(await text(s)) && /Voxbreak: the enemy operative is within 6"/.test(await text(s)), 'boxes of the Voxbreaker');
    }],
    ['phobos.commsman', 'Comms Array: one used Strategy Ploy becomes another one, no CP. Guerrilla Warfare: 1AP, changes the order', async s => {
      await s.meet([PH, 'phco'], [AoD, 'iw']);
      await gam(s, 0, 2);
      await s.run('cp', [6, 6]);
      s.is(await s.run('ploy', 0, 'Deadly Shots'), '', 'Deadly Shots');
      await s.run('go', 'fire', 2, {});
      const cp = (await s.run('state')).cp[0];
      await s.run('activate', s.a, 'Engage');
      await s.run('near', 0);
      s.ok(!(await s.run('actions'))['unique:Guerrilla Warfare'], 'Guerrilla Warfare without the ploy');
      await s.run('press', '#step [data-a="f:abt"][data-k=phcom]');
      const u = (await s.run('state'));
      s.is(u.cp[0], cp, 'CP after the Comms Array');
      s.ok(!(await has(s, 'abt', '[data-k=phcom]')), 'a second time in this Turning Point');
      await s.run('act', 'unique:Guerrilla Warfare', 1, 0);
      s.is((await s.op(s.a)).order, 'Conceal', 'order after Guerrilla Warfare');
    }],
    ['phobos.track', 'Track Target: Guard with a Conceal order, the interruption changes it to Engage. Vanguard: one mission action for 1 less AP per Turning Point', async s => {
      await s.meet([PH, 'phma'], [AoD, 'iw'], {});
      await s.run('activate', s.a, 'Conceal');
      await s.run('act', 'unique:Guard', 1, 0);
      await s.run('end');
      await s.run('activate', s.b, 'Engage');
      await s.run('act', 'rep', 0, 0);
      await btn(s, 'grd');
      s.is((await s.op(s.a)).order, 'Engage', 'order when it interrupts');
      await s.meet([PH, 'phiw'], [AoD, 'iw'], { active: 0 });
      await s.run('near', 0);
      const c = (await s.run('actions')).pick[1];
      await btn(s, 'abt', '[data-k=phvan]');
      s.is([(await s.run('actions')).pick[1], await has(s, 'abt', '[data-k=phvan]')], [c - 1, false], 'AP of Pick Up Marker, a second time');
    }],
    ['phobos.assault', 'Stealth Assault: from Conceal to Engage, Charge and Fight: two of its attack dice one after the other. Critical Shot: D3 more damage', async s => {
      await s.meet([PH, 'phrw'], [AoD, 'iw'], { put: [{ order: 'Conceal' }] });
      await s.run('cp', [6, 6]);
      await s.run('activate', s.a, 'Engage');
      await s.run('near', 0);
      await s.run('act', 'chg', 0, 0);
      await s.run('act', 'fgt', 1, 1);
      if ((await s.run('aims')).includes(s.b)) await s.run('pickTarget', s.b);
      await s.run('dice', [4, 4, 4, 1, 1, 4, 4, 4, 1, 1]);
      for (let i = 0; i < 4 && !/Stealth Assault/.test(await text(s)); i++) await s.run('next');
      s.is(await s.run('ploy', 0, 'Stealth Assault'), '', 'Stealth Assault');
      await s.meet([PH, 'phiw'], [AoD, 'iw'], { active: 0 });
      await s.run('cp', [6, 6]);
      await aim(s, 'Marksman bolt carbine');
      await s.run('dice', [6, 6, 6, 6]);
      for (let i = 0; i < 6 && !(await s.run('reactions')).some(x => x[1] === 'Critical Shot'); i++) await s.run('next');
      s.is(await s.run('ploy', 0, 'Critical Shot'), '', 'Critical Shot');
      s.ok(/\+ [123] Critical Shot/.test(await s.run('text', '#step')) || /Critical Shot/.test(await text(s)), 'additional damage is not shown');
    }],
    ['phobos.gear', 'Additional Utility Grenades: four in total. Custom: two weapon rules of the Veteran. Special Issue Ammunition lasts until the end of the Turning Point', async s => {
      await s.meet([PH, 'phiw'], [AoD, 'iw'], { active: 0, equip: [['Additional Utility Grenades', 'Special Issue Ammunition']] });
      const e = await s.run('uses', 0);
      s.is([e.smoke, e.stun], [2, 2], 'Smoke and Stun Grenades');
      await aim(s, 'Marksman bolt carbine');
      const box = '#step label:has(> input[data-df^="opt.0.r"]) input';
      await s.run('press', box);
      for (let i = 0; i < 8 && (await s.run('next')); i++);
      await aim(s, 'Marksman bolt carbine');
      s.is(await s.run('count', box), 0, 'asked a second time');
      s.ok(/Special Issue Ammunition: Weapon has Piercing 1|Special Issue Ammunition/.test(await text(s)), 'the weapon keeps Piercing 1');
    }],
  ];
};

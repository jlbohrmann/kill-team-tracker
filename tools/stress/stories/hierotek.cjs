/* Stories about the Hierotek Circle (parts/teams.cjs) */
const AoD = 'angel-of-death',
  HK = 'hierotek-circle';
module.exports = ({ gam, btn, has }) => {
  const text = s => s.run('text', '#step', 1),
    st = s => s.run('state'),
    acts = s => s.run('actions'),
    own = async (s, tpl, i) => (await st(s)).ops[0].filter(o => o.tpl === tpl)[i || 0].id,
    aim = async (s, w, k, t) => {
      await s.run('act', k || 'sht', 1, k === 'fgt' ? 1 : 0);
      if (w) await s.run('arm', 0, w);
      if ((await s.run('aims')).includes(t || s.b)) await s.run('pickTarget', t || s.b);
    },
    through = async s => {
      for (let i = 0; i < 16; i++) if (!(await s.run('next'))) return;
    },
    shoot = async (s, a, d) => {
      await s.run('dice', a);
      await s.run('next');
      await s.run('dice', d);
      await through(s);
    },
    cast = async (s, n, id) => {
      await s.run('act', 'unique:' + n, 0, 0);
      if (id) await s.run('target', id);
    },
    pend = (s, v) => btn(s, 'pend', `[data-v="${v}"]`),
    rd = (s, k, v) => s.run('press', `#step [data-a="o:rd"][data-k="${k}"][data-v="${v}"]`),
    kill = (s, id) => s.run('hit', { mode: 'shoot', att: s.b, def: id, weapon: 'Bolt rifle', a: [6, 6, 6, 6], d: [1, 1, 1], c: { cover: 'none' } }),
    weak = { w: 1, tok: {} };
  return [
    ['hierotek.reanimation', 'Reanimation Protocols: marker the first time only; Ready step: 1-2 go on with the next one, 3+ comes back with 1 wound, ready, order of choice; the kill grade goes down. Living Metal before it', async s => {
      await s.meet([HK, 'hkgu'], [AoD, 'iw'], { active: 1, put: [weak] });
      const x = await own(s, 'hkdm'),
        y = await own(s, 'hkap');
      await kill(s, s.a);
      s.is([(await s.op(s.a)).dead, (await s.run('markers', 0)).length], [true, 1], 'incapacitated, markers');
      await s.run('end');
      await s.run('put', x, { w: 1 });
      await s.run('activate', s.b, 'Engage');
      await kill(s, x);
      await s.run('end');
      await s.run('put', y, { w: 4 });
      const k = await s.run('kills', 1);
      s.is(k, 2, 'incapacitated operatives');
      await s.run('go', 'ready', 2, { skip: 1 });
      s.ok(/D3\+1 lost wounds/.test(await text(s)), 'Living Metal is not asked');
      await rd(s, 'hklm0', 'm');
      await rd(s, 'hkl' + y + 0, 3);
      s.is((await s.op(y)).w, 8, 'wounds after Living Metal');
      await rd(s, 'hkrp00', x);
      await rd(s, 'hkrr00', 2);
      s.is((await s.op(x)).dead, true, 'after a 2');
      await rd(s, 'hkrr10', 3);
      await rd(s, 'hkro10', 'C');
      const o = await s.op(s.a);
      s.is([o.dead, o.w, o.ready, o.order, (await s.run('markers', 0)).length, await s.run('kills', 1)], [false, 1, true, 'Conceal', 1, 1], 'back: incapacitated, wounds, ready, order, markers left, kills');
      await s.run('go', 'fire', 2, {});
      await s.run('activate', s.b, 'Engage');
      await kill(s, s.a);
      s.is([(await s.op(s.a)).dead, (await s.run('markers', 0)).length], [true, 1], 'the second time: no marker');
    }],
    ['hierotek.plasmacytes', 'Plasmacyte Reanimator: Reanimate on a 3+, or automatic for 2AP; expended if it already was. Scuttler: Fall Back for 1 AP. Accelerate: +1 APL', async s => {
      await s.meet([HK, 'hkgu'], [AoD, 'iw'], { active: 1, put: [weak] });
      const re = await own(s, 'hkre'),
        ac = await own(s, 'hkac'),
        dm = await own(s, 'hkdm');
      await kill(s, s.a);
      await s.run('end');
      await s.run('activate', re, 'Engage');
      await s.run('near', 1);
      s.is((await acts(s)).fb[1], 1, 'AP of Fall Back');
      await s.run('near', 0);
      await cast(s, 'Reanimate', s.a);
      await s.run('d3', 2);
      s.is([(await s.op(s.a)).dead, (await st(s)).act.ap], [true, 1], 'after a 2');
      await s.run('end');
      await s.run('put', re, { fresh: 1 });
      await s.run('put', s.a, { ready: false });
      await s.run('activate', re, 'Engage');
      await cast(s, 'Reanimate, automatic', s.a);
      await pend(s, 'E');
      const o = await s.op(s.a);
      s.is([o.dead, o.w, o.ready, (await st(s)).act.ap], [false, 1, false, 2], 'automatic: incapacitated, wounds, ready, AP');
      await s.run('end');
      await s.run('activate', ac, 'Engage');
      await cast(s, 'Accelerate', dm);
      s.is((await s.op(dm)).aplNow, 3, 'APL of the Deathmark');
    }],
    ['hierotek.command', 'Interstitial Command: free 1AP action, the same action is not possible a second time in this Turning Point. Despotek: not Accelerate. Apprentek Assistance: one unique action of the Cryptek per Turning Point', async s => {
      await s.meet([HK, 'hkch'], [AoD, 'iw'], { active: 0 });
      const g = await own(s, 'hkgu'),
        ds = await own(s, 'hkds'),
        ac = await own(s, 'hkac'),
        ap = await own(s, 'hkap');
      await cast(s, 'Interstitial Command', g);
      await s.run('near', 0);
      await s.run('act', 'dash', 0, 0);
      await s.run('press', '#step [data-a=endact]');
      s.is((await st(s)).act.id, s.a, 'back to the Chronomancer');
      await s.run('end');
      await s.run('activate', g, 'Engage');
      await s.run('near', 0);
      s.is([!!(await acts(s)).dash[2], !!(await acts(s)).rep[2]], [true, false], 'Dash and Reposition in its own activation: impossible');
      await s.run('end');
      await s.run('activate', ds, 'Engage');
      await cast(s, 'Interstitial Command', ac);
      await s.run('near', 0);
      s.ok((await acts(s))['unique:Accelerate'][2], 'Accelerate with the command of the Despotek');
      await s.run('act', 'dash', 0, 0);
      await s.run('press', '#step [data-a=endact]');
      await s.run('end');
      await s.run('activate', ap, 'Engage');
      await cast(s, 'Chronometron', ap);
      s.ok((await acts(s))['unique:Countertemporal Nanomine'][2], 'a second unique action of the Apprentek');
    }],
    ['hierotek.chronomancer', 'Timesplinter: only expended ones, not in Turning Point 1, once per Turning Point. Countertemporal Nanomine: marker, −2" Move. Chronometron: 1 less Atk until the next activation', async s => {
      await s.meet([HK, 'hkch'], [AoD, 'iw'], { active: 0 });
      await s.run('near', 0);
      s.ok((await acts(s)).Timesplinter || (await acts(s))['unique:Timesplinter'][2], 'Timesplinter in Turning Point 1');
      await cast(s, 'Countertemporal Nanomine');
      await cast(s, 'Chronometron', s.a);
      s.is(await s.run('markers', 0), ['Countertemporal Nanomine marker'], 'marker');
      await s.run('end');
      await s.run('activate', s.b, 'Engage');
      const m = (await s.op(s.b)).move;
      await s.run('near', 0);
      await btn(s, 'abt', '[data-k=hknd]');
      s.is((await s.op(s.b)).move, m - 2, 'Move near the marker');
      await aim(s, 'Bolt rifle', 'sht', s.a);
      await s.run('dice', [1, 1, 1, 1]);
      await s.run('next');
      s.is((await s.run('rolled', 'a')).length, 3, 'attack dice against the Chronomancer');
      await through(s);
      await s.run('end');
      await s.run('put', s.a, { ready: true });
      await s.run('activate', s.a, 'Engage');
      s.is([(await s.run('markers', 0)).length, /Chronometron/.test(JSON.stringify(await s.run('bar', s.a)))], [0, false], 'marker and token after its next activation has begun');
    }],
    ['hierotek.psychomancer', 'Harbinger of Despair: +1 AP for Pick Up Marker near the marker. Nightmare Shroud. Vision of Madness: D6 of at least the APL, the operative cannot be activated now', async s => {
      await s.meet([HK, 'hkps'], [AoD, 'iw'], { active: 0 });
      await s.run('near', 0);
      await cast(s, 'Harbinger of Despair');
      await cast(s, 'Vision of Madness', s.b);
      await cast(s, 'Nightmare Shroud');
      await s.run('end');
      s.is((await s.run('offered')).includes(s.b), false, 'offered before the dice');
      await btn(s, 'hkvm', '[data-v="3"]');
      s.is((await s.run('offered')).includes(s.b), false, 'offered after a 3 with APL 3');
      const x = (await st(s)).ops[1].find(o => o.id !== s.b).id;
      await s.run('activate', x, 'Engage');
      await s.run('near', 0);
      const c = (await acts(s)).pick[1];
      await btn(s, 'abt', '[data-k=hkdn]');
      s.is((await acts(s)).pick[1], c + 1, 'AP of Pick Up Marker');
      await aim(s, '', 'sht', s.a);
      s.ok(/Nightmare Shroud/.test(await text(s)), 'Nightmare Shroud is not asked');
      await through(s);
      await s.run('end');
      await s.run('expend', 0);
      if (await s.run('count', '#step [data-a=passca]')) await s.run('press', '#step [data-a=passca]');
      await btn(s, 'hkvm', '[data-v="2"]');
      s.is((await s.run('offered')).includes(s.b), true, 'offered after a 2');
      await s.run('activate', s.b, 'Engage');
      s.ok(!/Madness/.test(JSON.stringify(await s.run('bar', s.b))), 'the token is still there');
    }],
    ['hierotek.technomancer', 'Canoptek Repair: D3+3 wounds, once per Turning Point. Augment Weapon: two rules for one weapon. Reinforce Metal', async s => {
      await s.meet([HK, 'hkte'], [AoD, 'iw'], { active: 0, put: [{ w: 5 }, { w: 14 }] });
      await s.run('near', 0);
      await cast(s, 'Canoptek Repair', s.a);
      await s.run('d3', 2);
      s.is((await s.op(s.a)).w, 10, 'wounds');
      await cast(s, 'Augment Weapon', s.a);
      await pend(s, 'Staff of light (ranged)');
      await pend(s, 'sat,sev');
      await cast(s, 'Reinforce Metal', s.a);
      await s.run('end');
      await s.run('put', s.a, { ready: true });
      await s.run('activate', s.a, 'Engage');
      s.ok(!/Reinforce Metal/.test(JSON.stringify(await s.run('bar', s.a))), 'still there in the next activation');
      s.ok((await acts(s))['unique:Canoptek Repair'][2], 'Canoptek Repair a second time');
    }],
    ['hierotek.deathmark', 'Deathmarked token after the Shoot action. Multi-dimensional Vision until the next activation. Dimensional Ambush: Guard with a Conceal order', async s => {
      await s.meet([HK, 'hkdm'], [AoD, 'iw'], { active: 0, put: [{}, { w: 14 }] });
      await s.run('near', 0);
      await cast(s, 'Multi-dimensional Vision');
      await aim(s, 'Synaptic disintegrator');
      await shoot(s, [1, 1, 1, 1], [1, 1, 1]);
      s.is([(await s.op(s.b)).tok.hkdt, (await s.op(s.a)).tok.hkmv], [1, 1], 'tokens');
      await s.run('end');
      await s.run('put', s.a, { ready: true });
      await s.run('cp', [6, 6]);
      await s.run('activate', s.a, 'Conceal');
      s.is((await s.op(s.a)).tok.hkmv || 0, 0, 'Vision in the next activation');
      s.ok(!(await acts(s))['unique:Guard'], 'Guard without the ploy');
      s.is(await s.run('ploy', 0, 'Dimensional Ambush'), '', 'use of the ploy');
      await s.run('near', 0);
      await s.run('act', 'unique:Guard', 1, 0);
      await s.run('end');
      await s.run('activate', s.b, 'Engage');
      await s.run('act', 'rep', 0, 0);
      await btn(s, 'grd');
      s.is((await s.op(s.a)).order, 'Engage', 'order when it interrupts');
    }],
    ['hierotek.ploys', 'Living Lightning: tesla carbine with Blast 2". Cortical Control: reminder. Reanimated Function: a Reanimation marker with APL 1. Command Underlings: two choices', async s => {
      await s.meet([HK, 'hkgu'], [AoD, 'iw'], { active: 0, put: [{ lo: ['Tesla carbine'] }] });
      await s.run('cp', [6, 6]);
      s.is(await s.run('ploy', 0, 'Living Lightning'), '', 'Living Lightning');
      await s.run('act', 'sht', 1, 0);
      const w = (await s.run('weapons', 0)).map(x => x[0]);
      s.ok(w.includes('Tesla carbine (Living Lightning)'), 'profile with Blast: ' + w);
      await s.run('end');
      const ap = await own(s, 'hkap');
      await s.run('activate', ap, 'Engage');
      s.is(await s.run('ploy', 0, 'Cortical Control'), '', 'Cortical Control');
      s.ok(/only needs visibility/.test(await text(s)), 'reminder');
      await s.run('end');
      await s.run('put', s.a, { w: 1 });
      await s.run('activate', s.b, 'Engage');
      await kill(s, s.a);
      s.is(await s.run('ploy', 0, 'Reanimated Function'), '', 'Reanimated Function');
      await s.run('end');
await s.run('activate', ap, 'Engage'); await s.run('near', 0);
      s.ok(/counts as an operative with APL 1/.test(await text(s)), 'reminder of the marker');
    }],
    ['hierotek.gear', 'Tesseract Cube: 1CP on a 4+, two at most. Tesla Weave: D3+1 damage after a Charge, once per Turning Point. Magnification Conduits, Phase Shifter', async s => {
      await s.meet([HK, 'hkte'], [AoD, 'aiw'], { active: 1, equip: [['Tesseract Cube', 'Tesla Weave', 'Magnification Conduits', 'Phase Shifter']] });
      const w = (await s.op(s.b)).w;
      s.is(await has(s, 'abt', '[data-k=hktw]'), false, 'Tesla Weave before a Charge');
      await s.run('near', 0);
      await s.run('act', 'chg', 0, 0);
      await btn(s, 'abt', '[data-k=hktw]');
      await s.run('d3', 2);
      s.is([(await s.op(s.b)).w, await has(s, 'abt', '[data-k=hktw]')], [w - 3, false], 'wounds, a second time');
      await s.run('end');
      await s.run('go', 'ready', 2, { skip: 1 });
      const cp = (await st(s)).cp[0];
      await rd(s, 'hktc0', 4);
      s.is((await st(s)).cp[0], cp + 1, 'CP after a 4');
      await s.run('go', 'ready', 3, { skip: 1 });
      await rd(s, 'hktc0', 1);
      await s.run('go', 'ready', 4, { skip: 1 });
      s.is((await s.run('count', '#step [data-k=hktc0]')) > 0, false, 'offered after a 1');
      await s.run('go', 'fire', 4, {});
      await s.run('activate', s.a, 'Engage');
      await s.run('near', 0);
      await aim(s, 'Staff of light (ranged)');
      s.ok(/Magnification Conduits/.test(await text(s)), 'Magnification Conduits are not asked');
    }],
  ];
};

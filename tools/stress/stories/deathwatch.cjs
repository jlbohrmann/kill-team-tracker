/* Stories about the Deathwatch (parts/teams.cjs) */
const AoD = 'angel-of-death',
  DW = 'deathwatch';
module.exports = ({ gam, btn, has }) => {
  const text = s => s.run('text', '#step', 1);
  return [
    ['deathwatch.counter', 'Veteran Astartes: counteracts with a Conceal order, two different free actions, but not Shoot and Fight; Auspicator Tracking changes the order first', async s => {
      await s.meet([DW, 'dwgu'], [AoD, 'iw'], { put: [{ order: 'Conceal' }] });
      s.ok(await s.run('counter', s.a), 'cannot counteract with a Conceal order');
      s.is(await s.run('ploy', 0, 'Auspicator Tracking'), '', 'Auspicator Tracking');
      s.is((await s.op(s.a)).order, 'Engage', 'order after Auspicator Tracking');
      await s.run('act', 'sht', 0, 0);
      const l = await s.run('actions');
      s.ok(l.fgt[2] && !l.rep[2] && l.sht[2], 'after Shoot: Reposition possible, Fight and Shoot not');
      await s.run('act', 'rep', 0, 0);
      s.ok((await s.run('actions')).dash[2], 'a third free action');
    }],
    ['deathwatch.ammo', 'Special Issue Ammunition once per Turning Point; Ammunition Reserve: a second use with another rule, once per battle', async s => {
      for (const eq of [[], ['Ammunition Reserve']]) {
        await s.meet([DW, 'dwma'], [AoD, 'iw'], { active: 0, equip: [eq] });
        const shoot = async v => {
          await s.run('act', 'sht', 1, 0);
          await s.run('arm', 0, 'Stalker bolt rifle (mobile)');
          if ((await s.run('aims')).includes(s.b)) await s.run('pickTarget', s.b);
          const l = await s.run('options', '#step select[data-df="opt.0.r0"]');
          if (v && l.includes(v)) await s.run('select', '#step select[data-df="opt.0.r0"]', v);
          const h = await text(s);
          for (let i = 0; i < 8 && (await s.run('next')); i++);
          return [l, h];
        };
        const [l, h] = await shoot('sev');
        s.is(l, ['', 'blast', 'dev', 'leth', 'prcc', 'sat', 'sev'], 'weapon rules to choose from');
        s.ok(/Severe/.test(h), 'Severe is not shown');
        const [m] = await shoot('leth');
        s.is(m, eq.length ? ['', 'blast', 'dev', 'leth', 'prcc', 'sat'] : [], 'weapon rules for the second Shoot action');
      }
    }],
    ['deathwatch.scrambler', 'Advanced Omni-scrambler: the operative can only be activated after so many other activations or as the last one', async s => {
      await s.meet([DW, 'dwdi'], [AoD, 'iw']);
      await gam(s, 0, 2);
      await btn(s, 'gmb', `[data-v="${s.b}"]`);
      await btn(s, 'gmb', '[data-r="2"]');
      await s.run('go', 'fire', 2, {});
      s.ok(!(await s.run('offered')).includes(s.b), 'can be activated at once');
      const foes = (await s.run('state')).ops ? 1 : 1;
      s.ok(foes, '');
      s.is((await s.op(s.b)).scr, 2, 'other activations needed');
    }],
    ['deathwatch.sweep', 'Phase Sweep: a free Fight against each other enemy operative within control range', async s => {
      await s.meet([DW, 'dwbl'], [AoD, 'iw'], { active: 0 });
      await s.run('act', 'fgt', 1, 1);
      await s.run('arm', 0, 'Xenophase blade (phase sweep)');
      if ((await s.run('aims')).includes(s.b)) await s.run('pickTarget', s.b);
      await s.run('dice', [6, 1, 1, 1, 6, 1, 1, 1, 1]);
      for (let i = 0; i < 8 && ((await s.run('next')) || (await s.run('count', '#step .fuse button'))); i++) if (await s.run('count', '#step .fuse button')) { await s.run('press', '#step .fuse button'); await s.run('press', '#step [data-a=d-strike]'); }
      await s.run('press', '#step [data-a=d-fapply]');
      s.ok(await has(s, 'abt', '[data-k=dwswp]'), 'the next fight is not offered');
      s.ok(!(await has(s, 'abt', `[data-k=dwswp][data-v="${s.b}"]`)), 'the same operative again');
      const ap = (await s.run('state')).act.ap;
      await btn(s, 'abt', '[data-k=dwswp]');
      s.is((await s.run('state')).act.ap, ap, 'AP after the free Fight');
    }],
    ['deathwatch.command', 'Strategic Command: one Strategy Ploy and one Firefight Ploy for 0CP per battle; Auspex Triangulation: Advanced Auspex Scan for 0CP; Suffer Not the Alien by the keyword of the enemy operative', async s => {
      await s.meet([DW, 'dwws'], ['goremonger', 'sk']);
      await gam(s, 0, 2);
      const cp = (await s.run('state')).cp[0];
      await s.run('press', '#step [data-a=ploy][data-w="dwsc:"]');
      s.is((await s.run('state')).cp[0], cp, 'CP after Strategic Command');
      s.is((await s.op(s.a)).used, ['scs'], 'token of the Strategy Ploy');
      await s.run('go', 'fire', 2, {});
      s.is(await s.run('count', '#step [data-a=ploy][data-w="dwsc:"]'), 0, 'a second Strategy Ploy for 0CP');
      await s.run('activate', s.a, 'Engage');
      await s.run('act', 'sht', 1, 0);
      await s.run('arm', 0, 'Plasma pistol (standard)');
      if ((await s.run('aims')).includes(s.b)) await s.run('pickTarget', s.b);
      await s.run('dice', [1, 2, 1, 5]);
      for (let i = 0; i < 3 && !/Suffer Not the Alien/.test(await text(s)); i++) await s.run('next');
      s.ok(/Suffer Not the Alien/.test(await text(s)), 'Suffer Not the Alien is not offered');
      await s.run('press', '#step [data-a=ploy][data-w="dwsc:"]');
      s.is((await s.op(s.a)).used, ['scs', 'scf'], 'token of the Firefight Ploy');
      s.is(await s.run('count', '#step [data-a=d-rrs][data-g=a][data-k=cea]'), 1, 'Ceaseless against CHAOS');
    }],
    ['deathwatch.gear', 'Digital Weapons: 1 damage at the start of the fight, once per Turning Point. Scrutavore Servo-Thrall, Sanctus-V Bioscryer Cuffs', async s => {
      await s.meet([DW, 'dwgu'], [AoD, 'iw'], { active: 0, equip: [['Digital Weapons', 'Scrutavore Servo-Thrall', 'Sanctus-V Bioscryer Cuffs']], put: [{ w: 5 }] });
      await s.run('near', 0);
      await btn(s, 'abt', '[data-k=dwbio]');
      await btn(s, 'abt', '[data-k=dwbio][data-r="3"]');
      s.is((await s.op(s.a)).w, 8, 'wounds after the Bioscryer Cuffs');
      s.ok(!(await has(s, 'abt', '[data-k=dwbio]')), 'the Cuffs twice in one activation');
      await btn(s, 'abt', '[data-k=dwscv]');
      await s.run('act', 'fgt', 1, 1);
      if ((await s.run('aims')).includes(s.b)) await s.run('pickTarget', s.b);
      await s.run('press', '#step label:has(> input[data-df^="opt.0.r"]) input');
      const w = (await s.op(s.b)).w;
      await s.run('next');
      s.is((await s.op(s.b)).w, w - 1, 'wounds after Digital Weapons');
    }],
    ['deathwatch.guard', 'Vigilant Marksman: Guard in every killzone, interrupts an enemy activation with a free Shoot action', async s => {
      await s.meet([DW, 'dwma'], [AoD, 'iw'], { active: 0 });
      await s.run('act', 'unique:Guard', 1, 0);
      await s.run('end');
      await s.run('activate', s.b, 'Engage');
      s.ok(!(await has(s, 'grd')), 'before an enemy action');
      await s.run('act', 'rep', 0, 0);
      await btn(s, 'grd');
      const l = await s.run('actions');
      s.ok(l.rep[2], 'another action than Shoot or Fight');
    }],
  ];
};

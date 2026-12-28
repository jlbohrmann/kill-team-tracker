/* Stories about the Wolf Scouts (parts/teams.cjs) */
const AoD = 'angel-of-death',
  WF = 'wolf-scouts',
  STORM = { put: [{ game: { wfS: [1, 1] } }] };
module.exports = ({ gam, btn, has }) => {
  const text = s => s.run('text', '#step', 1),
    aim = async (s, w, k, n) => {
      await s.run('act', k || 'sht', n || 1, k === 'fgt' ? 1 : 0);
      await s.run('arm', 0, w);
      if ((await s.run('aims')).includes(s.b)) await s.run('pickTarget', s.b);
    },
    through = async s => {
      for (let i = 0; i < 14 && (await s.run('next')); i++);
    };
  return [
    ['wolves.storm', 'Elemental Storm: gambit in every Turning Point, marker on the map; Charge with a Conceal order; the box in the activation counts for the attack', async s => {
      await s.meet([WF, 'wfgu'], [AoD, 'iw'], {});
      s.is((await s.run('markers', 0)).includes('Storm Marker'), false, 'marker before the gambit');
      await gam(s, 0, 2);
      await btn(s, 'gmb', '[data-k=wfele]');
      s.is([(await s.run('markers', 0)).includes('Storm Marker'), await has(s, 'gmb', '[data-k=wfele]')], [true, false], 'marker, gambit a second time');
      await s.run('go', 'fire', 2, {});
      await s.run('activate', s.a, 'Conceal');
      s.is((await s.run('actions')).chg[2], '', 'Charge with a Conceal order');
      await s.run('end');
      await s.run('go', 'fire', 3, { skip: 1 });
      await s.run('activate', s.a, 'Engage');
      await s.run('near', 0);
      await btn(s, 'wfst');
      await aim(s, 'Plasma gun (supercharge)');
      for (let i = 0; i < 5 && !/Command Re-roll/.test(await text(s)); i++) await s.run('next');
      s.ok(/The weapon does not have Hot/.test(await text(s)), "Tempest's Fury is not applied");
      await through(s);
      s.is(await s.run('count', '#step [data-a=at-hot]'), 0, 'Hot is asked');
      s.is((await s.run('actions')).sht[1], 1, 'AP of a second Shoot action');
    }],
    ['wolves.astartes', 'Hunting Astartes: a plasma weapon twice costs 1 more AP, not two PSYCHIC weapons; counteracting: within the STORM the order can change first', async s => {
      await s.meet([WF, 'wfsk'], [AoD, 'iw'], Object.assign({ active: 0 }, STORM));
      await s.run('near', 0);
      await aim(s, 'Jaws of the World Wolf');
      await through(s);
      await s.run('act', 'sht', 1, 0);
      const l = await s.run('weapons', 0);
      s.is(l.map(x => x[1]), [false, true, true], 'Bolt pistol, Jaws, Thunderclap blocked');
      await s.run('refuse');
      await s.meet([WF, 'wfhu'], [AoD, 'iw'], Object.assign({}, STORM, { put: [{ game: { wfS: [1, 1] }, order: 'Conceal' }] }));
      s.ok(await s.run('counter', s.a), 'cannot counteract with a Conceal order');
      await btn(s, 'pord');
      s.is((await s.op(s.a)).order, 'Engage', 'order');
      await s.run('end');
      s.is((await s.op(s.a)).countered, true, 'has counteracted');
    }],
    ['wolves.runes', 'Cast the Runes: 1 to 4 = a Command Re-roll for 0CP in that Turning Point, any 5 or 6: 1CP once. Lupine Guile: initiative dice again', async s => {
      await s.meet([WF, 'wfsk'], [AoD, 'iw'], { start: { tap: [2, 2, 5].map(n => `[data-a="f:wfru"][data-v="${n}"]`) } });
      await s.run('go', 'fire', 2, { skip: 1 });
      await s.run('activate', s.a, 'Engage');
      await s.run('near', 0);
      const cp = (await s.run('state')).cp[0];
      await aim(s, 'Bolt pistol');
      await s.run('dice', [1, 1, 5, 5]);
      for (let i = 0; i < 5 && !/Command Re-roll/.test(await text(s)); i++) await s.run('next');
      s.ok(/Cast the Runes: one dice/.test(await text(s)), 'Cast the Runes is not offered');
      s.is((await s.run('state')).cp[0], cp, 'CP');
    }],
    ['wolves.skjald', 'Call the Storm: moves the Storm marker, or one operative is obscured until the next activation of the Skjald', async s => {
      await s.meet([WF, 'wfsk'], [AoD, 'iw'], { active: 0 });
      await s.run('near', 0);
      s.ok(/no Storm marker/.test((await s.run('actions'))['unique:Call the Storm: obscured'][2]), 'obscured without a Storm marker');
      await s.run('act', 'unique:Call the Storm: Storm marker', 0, 0);
      s.ok((await s.run('markers', 0)).includes('Storm Marker'), 'marker');
      s.ok((await s.run('actions'))['unique:Call the Storm: obscured'][2], 'both in one activation');
      await s.run('end');
      await s.run('go', 'fire', 2, { skip: 1 });
      await s.run('activate', s.a, 'Engage');
      await s.run('act', 'unique:Call the Storm: obscured', 0, 0);
      await s.run('press', `#step [data-a="f:tg"][data-id="${s.a}"]`);
      await s.run('end');
      await s.run('activate', s.b, 'Engage');
      await s.run('act', 'sht', 1, 0);
      await s.run('pickTarget', s.a);
      s.ok(/Call the Storm: it is wholly within your STORM and more than 3"/.test(await text(s)), 'box in the attack');
    }],
    ['wolves.wolf', 'Fenrisian Wolf (Instinctive Predator): only its own actions, Charge with a Conceal order; Pounce once per battle: APL −1 and no Charge, Fall Back, Reposition until the end of its next activation', async s => {
      await s.meet([WF, 'wffw'], [AoD, 'iw'], {});
      await gam(s, 0, 2);
      await btn(s, 'gmb', '[data-k=wfpou][data-v=rep]');
      await s.run('go', 'fire', 2, {});
      s.is((await s.op(s.a)).aplNow, 1, 'APL after Pounce');
      await s.run('activate', s.a, 'Conceal');
      let l = await s.run('actions');
      s.is([l.chg[2], l.rep[2], l.dash[2]], ['Pounce', 'Pounce', ''], 'Charge, Reposition, Dash');
      s.is(l.pick[2], 'Instinctive Predator', 'Pick Up Marker');
      await s.run('end');
      s.is((await s.op(s.a)).aplNow, 2, 'APL after the activation');
      await gam(s, 0, 3);
      s.ok(!(await has(s, 'gmb', '[data-k=wfpou]')), 'Pounce a second time');
      await s.run('go', 'fire', 3, {});
      await s.run('activate', s.a, 'Conceal');
      l = await s.run('actions');
      s.is(l.chg[2], '', 'Charge with a Conceal order');
    }],
    ['wolves.frosteye', "Storm-veiled Execution: Guard only within the STORM, also with a Conceal order. Hunter's Senses: one of two until the next activation", async s => {
      await s.meet([WF, 'wffr'], [AoD, 'iw'], Object.assign({ active: 0 }, STORM));
      await s.run('tapOrder', 'Conceal').catch(() => 0);
      await s.run('near', 0);
      s.ok(/STORM/.test((await s.run('actions'))['unique:Guard'][2]), 'Guard outside the STORM');
      await btn(s, 'wfst');
      await s.run('act', "unique:Hunter's Senses: Severe", 0, 0);
      s.ok((await s.run('actions'))["unique:Hunter's Senses: Saturate"][2], 'both in one activation');
      await s.run('act', 'unique:Guard', 0, 0);
      const o = await s.op(s.a);
      s.is([o.guard, o.tok.wfh1], [true, 1], 'on guard, Severe');
      await s.run('end');
      await s.run('activate', s.b, 'Engage');
      await s.run('act', 'rep', 0, 0);
      await btn(s, 'grd');
      s.is((await s.run('state')).act.id, s.a, 'the Frosteye interrupts');
      await s.run('press', '#step [data-a=endact]');
      s.is((await s.run('state')).act.id, s.b, 'the interrupted activation goes on');
    }],
    ['wolves.leader', 'Grizzled Veteran: once per battle it survives with 1 wound; then neither Counterattack nor Savage Fighters after that action', async s => {
      await s.meet([WF, 'wfpl'], [AoD, 'iw'], { active: 1, put: [{ w: 2 }] });
      await aim2(s);
      s.is([(await s.op(s.a)).w, (await s.op(s.a)).dead, await has(s, 'pend')], [1, false, false], 'wounds, incapacitated, question');
      s.is(await s.run('count', '#step [data-a=ploy][data-s="0"].pri'), 0, 'Counterattack is asked');
    }],
    ['wolves.lokyar', 'Touched by Lokyar: any attack dice again when it fights, not for the Fenrisian Wolf', async s => {
      for (const [k, w, n] of [['wftr', 'Combat blade', 1], ['wffw', 'Fangs', 0]]) {
        await s.meet([WF, k], [AoD, 'iw'], { active: 0 });
        await s.run('cp', [6, 6]);
        await aim(s, w, 'fgt');
        await s.run('dice', [1, 1, 5, 5, 5, 1, 1, 1, 1]);
        let seen = 0;
        for (let i = 0; i < 6 && !seen; i++) {
          seen = (await s.run('reactions')).some(x => x[1] === 'Touched by Lokyar') ? 1 : 0;
          if (!seen) await s.run('next');
        }
        s.is(seen, n, 'offered for ' + k);
        if (!seen) continue;
        await s.run('ploy', 0, 'Touched by Lokyar');
        s.ok(/Touched by Lokyar.{0,60}Command Re-roll/.test(await text(s)), 'no re-roll below the dice');
      }
    }],
    ['wolves.counter', 'Savage Fighters: D3+1 damage after retaliating. Counterattack: after an enemy Fight action, a free Fight against that operative, then the enemy activation goes on', async s => {
      await s.meet([WF, 'wftr'], [AoD, 'iw'], {});
      await s.run('go', 'gambit', 2, { skip: 1 });
      await gam(s, 0, 2);
      await s.run('cp', [6, 6]);
      s.is(await s.run('ploy', 0, 'Savage Fighters'), '', 'Savage Fighters');
      await s.run('go', 'fire', 2, {});
      await s.run('cp', [6, 6]);
      await s.run('activate', s.b, 'Engage');
      await aim2(s, [1, 1, 1, 1, 1, 1, 1, 1, 1, 1]);
      s.ok(/Savage Fighters/.test(await text(s)), 'Savage Fighters is not asked');
      const w = (await s.op(s.b)).w;
      await s.run('d3', 2);
      s.is((await s.op(s.b)).w, w - 3, 'wounds after D3+1');
      s.ok(/use Counterattack/.test(await text(s)), 'Counterattack is not asked');
      const cp = (await s.run('state')).cp[0];
      await s.run('press', '#step .box [data-a=ploy][data-s="0"].pri');
      await btn(s, 'pend', `[data-v="${s.a}"]`);
      const g = await s.run('state');
      s.is([g.cp[0], g.act.id], [cp - 1, s.a], 'CP, who fights');
      s.is(await s.run('aims'), [s.b], 'only possible target');
      await s.run('pickTarget', s.b);
      await s.run('dice', [1, 1, 1, 1, 1, 1, 1, 1, 1, 1]);
      await through(s);
      await s.run('press', '#step [data-a=d-fapply]');
      await s.run('press', '#step [data-a=endact]');
      s.is((await s.run('state')).act.id, s.b, 'the enemy activation goes on');
    }],
    ['wolves.mine', 'Haywire Mine of the Trapmaster: 2D3+3 damage, D3+6 when the marker is wholly within the STORM. Healing Balms: D3+3 wounds, once per Turning Point. Spiritual Chirurgy: Move when injured', async s => {
      await s.meet([WF, 'wftr'], [AoD, 'iw'], Object.assign({ active: 0 }, STORM));
      await s.run('near', 0);
      await s.run('act', 'place', 0);
      await s.run('end');
      await s.run('activate', s.b, 'Engage');
      const w = (await s.op(s.b)).w;
      await s.run('act', 'rep', 0, 0);
      await btn(s, 'hwm', '[data-st="1"]');
      await s.run('d3', 2);
      s.is([(await s.op(s.b)).w, (await s.op(s.b)).aplNow], [w - 8, 2], 'wounds, APL');
      await s.meet([WF, 'wffa'], [AoD, 'iw'], { active: 0, put: [{ w: 3 }] });
      s.is((await s.op(s.a)).move, 7, 'Move of an injured operative with Spiritual Chirurgy');
      await s.run('near', 0);
      await s.run('act', 'unique:Healing Balms', 0, 0);
      await s.run('press', `#step [data-a="f:tg"][data-id="${s.a}"]`);
      await s.run('d3', 1);
      s.is((await s.op(s.a)).w, 7, 'wounds after Healing Balms');
      s.ok(/once per Turning Point|performed/.test((await s.run('actions'))['unique:Healing Balms'][2]), 'a second time');
    }],
  ];
  /* the enemy fights the first operative with these dice */
  async function aim2(s, dice) {
    await s.run('act', 'fgt', 1, 1);
    if ((await s.run('aims')).includes(s.a)) await s.run('pickTarget', s.a);
    await s.run('dice', dice || [6, 6, 6, 6, 1, 1, 1, 1, 1, 1]);
    /* everybody strikes with the first success */
    for (let i = 0; i < 30; i++) {
      if (await s.run('count', '#step [data-a=d-strike]')) await s.run('press', '#step [data-a=d-strike]');
      else if (await s.run('count', '#step .fuse button')) await s.run('press', '#step .fuse button');
      else if (await s.run('count', '#step [data-a=d-fapply]')) return s.run('press', '#step [data-a=d-fapply]');
      else if (!(await s.run('next'))) return;
    }
  }
};

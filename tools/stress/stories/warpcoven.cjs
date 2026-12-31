/* Stories about the Warpcoven (parts/teams.cjs) */
const AoD = 'angel-of-death',
  WC = 'warpcoven',
  bn = b => ({ x: { bn: b } });
module.exports = ({ gam, btn, has }) => {
  const text = s => s.run('text', '#step', 1),
    st = s => s.run('state'),
    acts = s => s.run('actions'),
    aim = async (s, w, k, t) => {
      await s.run('act', k || 'sht', 1, k === 'fgt' ? 1 : 0);
      if (w) await s.run('arm', 0, w);
      if ((await s.run('aims')).includes(t || s.b)) await s.run('pickTarget', t || s.b);
    },
    /* everybody strikes with the first success until the fight is over; see() is asked first in every round: true = it has pressed something */
    fight = async (s, dice, see) => {
      await s.run('dice', dice);
      for (let i = 0; i < 50; i++) {
        if (see && (await see())) continue;
        if (await s.run('count', '#step [data-a=d-strike]')) await s.run('press', '#step [data-a=d-strike]');
        else if (await s.run('count', '#step .fuse button')) await s.run('press', '#step .fuse button');
        else if (await s.run('count', '#step [data-a=d-fapply]')) return s.run('press', '#step [data-a=d-fapply]');
        else if (!(await s.run('next'))) return;
      }
    },
    through = async (s, see) => {
      for (let i = 0; i < 16; i++) if (!(see && (await see())) && !(await s.run('next'))) return;
    },
    shoot = async (s, a, d, see) => {
      await s.run('dice', a);
      await s.run('next');
      await s.run('dice', d);
      await through(s, see);
    },
    cast = async (s, n, id) => {
      await s.run('act', 'unique:' + n, 0, 0);
      if (id) await s.run('target', id);
    },
    pend = (s, v) => btn(s, 'pend', `[data-v="${v}"]`),
    WIN = [6, 6, 6, 6, 6, 1, 1, 1, 1, 1, 1, 1];
  return [
    ['warpcoven.astartes', 'Astartes: a PSYCHIC ranged weapon once per activation; a counteracting Sorcerer performs two different actions, not Shoot and Fight; a Tzaangor needs an Engage order', async s => {
      await s.meet([WC, 'wcsd'], [AoD, 'iw'], { active: 0, put: [{}, { w: 14 }] });
      await s.run('near', 0);
      await aim(s, 'Doombolt');
      await shoot(s, [1, 1, 1, 1], [1, 1, 1]);
      await s.run('act', 'sht', 1, 0);
      const w = Object.fromEntries((await s.run('weapons', 0)).map(x => [x[0], x[1]]));
      s.ok(w.Doombolt, 'doombolt a second time');
      s.is(w['Inferno bolt pistol'], false, 'inferno bolt pistol afterwards');
      await s.meet([WC, 'wcsd'], [AoD, 'iw'], { put: [{ order: 'Conceal' }] });
      s.ok(await s.run('counter', s.a), 'cannot counteract with a Conceal order');
      await s.run('near', 0);
      await s.run('act', 'rep', 0, 0);
      s.is([(await acts(s)).pick[2], !!(await acts(s)).rep[2]], ['', true], 'a second, different action when counteracting');
      await s.meet([WC, 'wctw'], [AoD, 'iw'], { put: [{ order: 'Conceal' }] });
      s.is(!!(await s.run('counter', s.a)), false, 'a Tzaangor with a Conceal order counteracts');
    }],
    ['warpcoven.boons', 'Time-Walk +1" Move; Mutant Appendage: Pick Up Marker near an enemy, once for 1 AP less; Echoes from the Warp: other order when counteracting; Immaterial Flight once per Turning Point', async s => {
      await s.meet([WC, 'wcsd'], [AoD, 'iw'], { active: 0, put: [bn('Time-Walk')] });
      s.is((await s.op(s.a)).move, 7, 'Move with Time-Walk');
      await s.meet([WC, 'wcsd'], [AoD, 'iw'], { active: 0, put: [bn('Mutant Appendage')] });
      await s.run('near', 1);
      await btn(s, 'abt', '[data-k=wcma]');
      s.is([(await acts(s)).pick[1], (await acts(s)).pick[2]], [0, ''], 'Pick Up Marker near an enemy: AP, reason against it');
      await s.meet([WC, 'wcsd'], [AoD, 'iw'], { put: [Object.assign({ order: 'Conceal' }, bn('Echoes from the Warp'))] });
      await s.run('counter', s.a);
      await btn(s, 'pord');
      s.is((await s.op(s.a)).order, 'Engage', 'order after Echoes from the Warp');
      await s.meet([WC, 'wcsd'], [AoD, 'iw'], { active: 0, put: [bn('Immaterial Flight')] });
      await s.run('near', 0);
      await s.run('act', 'rep', 0, 0);
      await btn(s, 'abt', '[data-k=wcif]');
      s.ok(/wholly within 6" horizontally/.test(await text(s)), 'distance of Immaterial Flight');
      s.is(await has(s, 'abt', '[data-k=wcif]'), false, 'a second time');
    }],
    ['warpcoven.astral', 'Astral Bombardment: doombolt with 2" Devastating 2. Sorcerous Scrolls: once per battle another Boon that nobody else has', async s => {
      await s.meet([WC, 'wcsd'], [AoD, 'iw'], { active: 0, put: [bn('Astral Bombardment'), { w: 14 }] });
      await s.run('near', 0);
      await aim(s, 'Doombolt');
      await shoot(s, [6, 1, 1, 1], [1, 1, 1]);
      s.ok(/2 damage within 2" of/.test(await text(s)), 'Devastating for operatives around the target is not asked');
      const x = await s.run('idOf', 1, 'aiw'),
        w = (await s.op(x)).w;
      await btn(s, 'pend', `[data-id="${x}"]`);
      s.is((await s.op(x)).w, w - 2, 'wounds of the other operative');
      await s.meet([WC, 'wcsd'], [AoD, 'iw'], { active: 0, put: [bn('Time-Walk')], equip: [['Sorcerous Scrolls']] });
      const y = await s.run('idOf', 0, 'wcst');
      await s.run('put', y, bn('Warp Swell'));
      await s.run('near', 0);
      s.is([await has(s, 'abt', '[data-k=wcsc][data-v="Warp Swell"]'), await has(s, 'abt', '[data-k=wcsc][data-v="Time-Walk"]')], [false, false], 'Boons that are taken');
      await btn(s, 'abt', '[data-k=wcsc][data-v="Mutant Appendage"]');
      s.is([(await s.op(s.a)).move, await has(s, 'abt', '[data-k=wcma]')], [6, true], 'Move, new Boon');
      s.is(await has(s, 'abt', '[data-k=wcsc]'), false, 'a second time');
    }],
    ['warpcoven.destiny', 'Protected By Fate: re-roll any defence dice until the next activation of the Sorcerer. Ravage Destiny: results of 6 are re-rolled', async s => {
      await s.meet([WC, 'wcsd'], [AoD, 'iw'], { active: 0 });
      await s.run('near', 0);
      await cast(s, 'Protected By Fate', s.a);
      await cast(s, 'Ravage Destiny', s.b);
      s.ok(/Ravage Destiny/.test(JSON.stringify(await s.run('bar', s.b))), 'no token on the enemy operative');
      await s.run('end');
      await s.run('activate', s.b, 'Engage');
      await s.run('near', 0);
      await aim(s, '', 'sht', s.a);
      await s.run('dice', [6, 6, 3, 3, 1, 5]);
      await s.run('next');
      s.is((await s.run('rolled', 'a')).map(x => x[1]), [false, true, true, false], 're-rolled attack dice (6, 6, 3)');
      await s.run('dice', [1, 1, 1]);
      await s.run('next');
      s.ok(/Protected By Fate/.test(await text(s)), 'no re-roll of defence dice');
      await through(s);
      await s.run('end');
      await s.run('put', s.a, { fresh: 1 });
      await s.run('activate', s.a, 'Engage');
      s.ok(!/Ravage Destiny/.test(JSON.stringify(await s.run('bar', s.b))), 'the token is still there after the next activation has begun');
    }],
    ['warpcoven.tempyrion', 'Reconstitution Ritual: 2D3 wounds, once per Turning Point. Temporal Flux: marker, question at the end of the next activation', async s => {
      await s.meet([WC, 'wcst'], [AoD, 'iw'], { active: 0 });
      const x = await s.run('idOf', 0, 'wcrw') || (await st(s)).ops[0].find(o => o.id !== s.a).id;
      await s.run('put', x, { w: 5 });
      await s.run('near', 0);
      await cast(s, 'Reconstitution Ritual', x);
      await s.run('d3', 4);
      s.is((await s.op(x)).w, 9, 'wounds');
      await cast(s, 'Temporal Flux', x);
      s.ok((await s.run('markers', 0)).includes('Temporal Flux marker'), 'no marker');
      s.ok((await acts(s))['unique:Temporal Flux'][2], 'a second marker');
      await s.run('end');
      await s.run('activate', x, 'Engage');
      await s.run('near', 0);
      await s.run('press', '#step [data-a=endact]');
      if (await s.run('count', '#step .box [data-a=endact]')) await s.run('press', '#step .box [data-a=endact]');
      await pend(s, 'y');
      s.ok(!(await s.run('markers', 0)).includes('Temporal Flux marker'), 'the marker is still there');
      s.ok(/set up again at the marker/.test(await text(s)), 'no message');
    }],
    ['warpcoven.warpfire', 'Mindburn token after a critical success, until the end of the next activation. Alight: Ceaseless for everybody', async s => {
      await s.meet([WC, 'wcsw'], [AoD, 'iw'], { active: 0, put: [{}, { w: 14 }] });
      await s.run('near', 0);
      await aim(s, 'Mindburn');
      await shoot(s, [6, 1, 1, 1, 1], [1, 1, 1]);
      s.is((await s.op(s.b)).tok.wcmb, 1, 'token');
      await cast(s, 'Alight', s.b);
      await s.run('act', 'sht', 1, 0);
      await s.run('arm', 0, 'Inferno bolt pistol');
      if ((await s.run('aims')).includes(s.b)) await s.run('pickTarget', s.b);
      s.ok(/Alight/.test(await text(s)), 'Ceaseless of Alight is not named');
      await shoot(s, [1, 1, 1, 1], [1, 1, 1]);
      await s.run('end');
      await s.run('activate', s.b, 'Engage');
      await s.run('end');
      s.is((await s.op(s.b)).tok.wcmb || 0, 0, 'token after the next activation');
    }],
    ['warpcoven.rubrics', 'Sorcerous Automata: −1 APL without a Sorcerer near, by itself when none is left. Gunner: second Shoot action with the same weapon costs 1 more AP', async s => {
      await s.meet([WC, 'wcgu'], [AoD, 'iw'], { active: 0, put: [{}, { w: 14 }] });
      s.is((await s.op(s.a)).aplNow, 3, 'APL');
      await s.run('near', 0);
      await btn(s, 'abt', '[data-k=wcau]');
      s.is((await s.op(s.a)).aplNow, 2, 'APL without a Sorcerer near');
      await btn(s, 'abt', '[data-k=wcau]');
      await aim(s, 'Soulreaper cannon (focused)');
      await shoot(s, [1, 1, 1, 1, 1], [1, 1, 1]);
      await s.run('act', 'sht', 1, 0);
      await s.run('arm', 0, 'Soulreaper cannon (sweeping)');
      if ((await s.run('aims')).includes(s.b)) await s.run('pickTarget', s.b);
      await shoot(s, [1, 1, 1, 1], [1, 1, 1]);
      s.is((await st(s)).act.ap, 3, 'AP spent');
      await s.meet([WC, 'wcri'], [AoD, 'iw'], {});
      for (const k of ['wcsd', 'wcst', 'wcsw']) {
        const id = await s.run('idOf', 0, k);
        if (id) await s.run('put', id, { w: 0 });
      }
      await s.run('activate', s.a, 'Engage');
      s.is((await s.op(s.a)).aplNow, 2, 'APL when no Sorcerer is left');
    }],
    ['warpcoven.tzaangors', 'Savage Brutality: a second free Fight at once. Brayhorn: 0AP, +1" Move. Relic Hunters: once per battle 1 AP less', async s => {
      await s.meet([WC, 'wctc'], [AoD, 'iw'], { active: 0, put: [{ w: 10 }, { w: 14 }] });
      await aim(s, 'Greataxe', 'fgt');
      await fight(s, [1, 1, 1, 1, 1, 1, 1, 1, 1, 1]);
      s.is([(await acts(s)).fgt[1], (await acts(s)).fgt[2]], [0, ''], 'second Fight action: AP, reason against it');
      await aim(s, 'Greataxe', 'fgt');
      await fight(s, [1, 1, 1, 1, 1, 1, 1, 1, 1, 1]);
      s.is([!!(await acts(s)).fgt[2], (await st(s)).act.ap], [true, 1], 'a third Fight action, AP spent');
      await s.meet([WC, 'wcth'], [AoD, 'iw'], { active: 0 });
      await s.run('near', 0);
      await cast(s, 'Brayhorn');
      s.is([(await s.op(s.a)).move, (await st(s)).act.ap], [7, 0], 'Move, AP spent');
      await s.meet([WC, 'wctw'], [AoD, 'iw'], { active: 0 });
      await s.run('near', 0);
      await btn(s, 'abt', '[data-k=wcrh]');
      s.is((await acts(s)).pick[1], 0, 'AP of Pick Up Marker');
    }],
    ['warpcoven.fate', 'Fate Itself Is My Weapon: two reserved dice, one replaces an attack dice, the other one is lost below 9', async s => {
      await s.meet([WC, 'wcsd'], [AoD, 'iw'], { active: 0, ploys: [['Fate Itself Is My Weapon'], []], put: [{}, { w: 14 }] });
      s.ok(/Reserved dice 1/.test(JSON.stringify(await s.run('bar', (await st(s)).ops[0][0].id))), 'the reserved dice are not shown');
      await s.run('put', s.a, { game: { wcD: [[6, 2], null] } });
      await s.run('near', 0);
      await aim(s, 'Inferno bolt pistol');
      await s.run('dice', [4, 1, 1, 1]);
      await s.run('next');
      await btn(s, 'wcfi', '[data-i="0"][data-v="1"]');
      s.is((await s.run('rolled', 'a')).map(x => x[0]).sort(), [1, 1, 4, 6], 'attack dice');
      s.is(await has(s, 'wcfi'), false, 'a second dice for the same sequence');
      await through(s);
      await aim(s, 'Doombolt');
      await s.run('dice', [4, 1, 1, 1]);
      await s.run('next');
      s.is(await has(s, 'wcfi'), false, 'the other dice is lost below 9');
    }],
    ['warpcoven.damage', 'All Is Dust: one Normal Dmg dice inflicts 1. Arcane Robes: a critical success inflicts Normal Dmg, once per Turning Point', async s => {
      const use = (s2, sel) => async () => {
        if (!(await s2.run('count', sel))) return false;
        n++;
        await s2.run('press', sel);
        return true;
      };
      let n = 0;
      await s.meet([WC, 'wcri'], [AoD, 'iw'], { active: 1 });
      await aim(s, 'Bolt rifle', 'sht', s.a);
      await shoot(s, [4, 4, 1, 1], [1, 1, 1], use(s, '#step .react [data-a=ploy]'));
      s.is([n, 14 - (await s.op(s.a)).w], [1, 8], 'All Is Dust: times asked, damage of 4 + 3 + 3, one Normal Dmg dice inflicts 1');
      n = 0;
      await s.meet([WC, 'wcsd'], [AoD, 'iw'], { active: 1, equip: [['Arcane Robes']] });
      await aim(s, 'Bolt rifle', 'sht', s.a);
      await shoot(s, [6, 6, 1, 1], [1, 1, 1], use(s, '#step [data-a="f:wcro"]'));
      s.is([n, 15 - (await s.op(s.a)).w], [1, 10], 'Arcane Robes: times asked, damage of 4 + 4 + 3, one critical success inflicts Normal Dmg');
      n = 0;
      await s.meet([WC, 'wcsd'], [AoD, 'aiw'], { active: 1, equip: [['Arcane Robes']] });
      await s.run('act', 'fgt', 1, 1);
      if ((await s.run('aims')).includes(s.a)) await s.run('pickTarget', s.a);
      await fight(s, [6, 6, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1], use(s, '#step [data-a="f:wcro"]'));
      s.is([n, 15 - (await s.op(s.a)).w], [1, 9], 'Arcane Robes in a fight: times asked, damage of two critical strikes');
    }],
    ['warpcoven.ploys', 'Capricious Plan: free Dash after a Charge, or the other order, then the activation is over. Psychic Cabal: action or weapon of another Sorcerer', async s => {
      await s.meet([WC, 'wcsd'], [AoD, 'iw'], { active: 0 });
      await s.run('near', 0);
      await s.run('act', 'rep', 0, 0);
      s.is(await s.run('ploy', 0, 'Capricious Plan'), '', 'use of the ploy');
      await pend(s, 'd');
      s.is([!!(await acts(s)).sht[2], (await st(s)).act.ap], [true, 1], 'Shoot afterwards, AP spent');
      await s.meet([WC, 'wcsd'], [AoD, 'iw'], { active: 0 });
      await s.run('near', 0);
      s.is(await s.run('ploy', 0, 'Capricious Plan'), '', 'use of the ploy');
      await pend(s, 'o');
      s.is((await s.op(s.a)).order, 'Conceal', 'order');
      await s.meet([WC, 'wcsd'], [AoD, 'iw'], { active: 0, put: [{}, { w: 14 }] });
      const y = await s.run('idOf', 0, 'wcst');
      await s.run('near', 0);
      s.is(await s.run('ploy', 0, 'Psychic Cabal'), '', 'use of the ploy');
      await pend(s, y + '|w|Fluxblast');
      await aim(s, 'Fluxblast');
      await shoot(s, [1, 1, 1, 1], [1, 1, 1]);
      await s.run('end');
      await s.run('put', y, { fresh: 1 });
      await s.run('activate', y, 'Engage');
      await s.run('near', 0);
      await s.run('act', 'sht', 1, 0);
      const w = Object.fromEntries((await s.run('weapons', 0)).map(x => [x[0], x[1]]));
      s.ok(w.Fluxblast, 'the other Sorcerer uses the weapon in the same Turning Point');
    }],
    ['warpcoven.herd', 'Mutant Herd: two Tzaangors are activated at once, action by action, then the opponent goes on', async s => {
      await s.meet([WC, 'wctw'], [AoD, 'iw'], { with: ['wctc'] });
      const x = await s.run('idOf', 0, 'wctc');
      await s.run('activate', s.a, 'Engage');
      await s.run('near', 0);
      s.is(await s.run('ploy', 0, 'Mutant Herd'), '', 'use of the ploy');
      await pend(s, x);
      await s.run('act', 'rep', 0, 0);
      await btn(s, 'wcsw');
      s.is((await st(s)).act.id, x, 'the other Tzaangor is active');
      await s.run('tapOrder', 'Engage');
      await s.run('near', 0);
      await s.run('act', 'dash', 0, 0);
      await btn(s, 'wcsw');
      s.is([(await st(s)).act.id, (await st(s)).act.ap], [s.a, 1], 'back to the first one, AP spent');
      await s.run('press', '#step [data-a=endact]');
      if ((await st(s)).act.id === s.a) await s.run('press', '#step .box [data-a=endact]');
      s.is([(await st(s)).act.id, (await st(s)).act.ap], [x, 1], 'the other one goes on');
      await s.run('end');
      s.is((await st(s)).act, null, 'both activations are over');
    }],
  ];
};

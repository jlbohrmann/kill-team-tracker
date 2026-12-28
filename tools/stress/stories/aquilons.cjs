/* Stories about the Tempestus Aquilons (parts/teams.cjs): Drop Insertion, Gunfight, abilities, ploys, equipment */
const AoD = 'angel-of-death',
  TA = 'tempestus-aquilons';
const TEAM = ['aqte', 'aqss', 'aqgr', 'aqgu', 'aqgm', 'aqma', 'aqpr', 'aqtr', 'aqtr', 'aqtr', 'aqtr'],
  FOES = ['asg', 'aig', 'iw', 'es', 'hig', 'aiw'];
module.exports = ({ gam, again, btn, has }) => {
  const up = async (s, id) => btn(s, 'abv', `[data-id="${id}"]`),
    text = s => s.run('text', '#step', 1),
    /* the set-up: these operatives are above, the Drop markers are placed */
    drop = async (s, n, x) => {
      await s.run('start', Object.assign({ teams: [TA, AoD], rosters: [TEAM, FOES] }, x || {}), 'pre-deploy');
      const ids = (await s.run('state')).ops[0].map(o => o.id).slice(0, n);
      for (const id of ids) await up(s, id);
      await btn(s, 'dmk', '[data-s="0"]');
      s.b = (await s.run('state')).ops[1][2].id;
      return ids;
    },
    land = async (s, id) => {
      await s.run('press', `#step [data-a=act][data-id="${id}"]`);
      await btn(s, 'land', '[data-v="E"]');
    };
  return [
    ['aquilons.setup', 'Drop Insertion, set-up: only whole thirds can be above, one Drop marker for each, before the battle begins', async s => {
      await s.run('start', { teams: [TA, AoD], rosters: [TEAM, FOES] }, 'pre-deploy');
      const ids = (await s.run('state')).ops[0].map(o => o.id);
      for (const x of [0, 1]) await s.run('press', `#step .pri[data-a="o:dep"][data-s="${x}"]`);
      s.is(await s.run('count', '[data-a=next][disabled]'), 0, 'nobody above: the battle can begin');
      await up(s, ids[0]);
      s.is(await s.run('count', '[data-a=next][disabled]'), 1, 'one above: not a whole third');
      for (const id of ids.slice(1, 4)) await up(s, id);
      s.is([await s.run('count', '[data-a=next][disabled]'), await has(s, 'dmk')], [1, true], 'four above: waits for the Drop marker');
      await btn(s, 'dmk', '[data-s="0"]');
      s.is([await s.run('count', '[data-a=next][disabled]'), (await s.run('markers', 0)).filter(n => /Drop Marker/.test(n)).length], [0, 1], 'four above with one Drop marker');
      for (const id of ids.slice(4, 7)) await up(s, id);
      s.is(await s.run('count', '[data-a=next][disabled]'), 1, 'seven above: waits for the second Drop marker');
      s.is(await s.run('count', '#step [data-a="f:abv"]:not([disabled]):not(.on)'), 0, 'an eighth operative above');
    }],
    ['aquilons.land', 'Drop Insertion, Swift Landing: an operative above lands (counts as Reposition, costs its AP, order of choice, goes on) and is obscured until the end of the next activation', async s => {
      const ids = await drop(s, 4);
      await s.run('go', 'fire', 1, {});
      await s.run('turn', 0);
      await s.run('press', `#step [data-a=act][data-id="${ids[3]}"]`);
      s.ok(/within 3" horizontally/i.test(await text(s)), 'distance to the Drop marker');
      await btn(s, 'land', '[data-v="E"]');
      let a = (await s.run('state')).act;
      s.is([a.ap, (await s.op(ids[3])).order], [1, 'Engage'], 'AP and order after landing');
      const l = await s.run('actions');
      s.is([!!l.rep[2], !!l.chg[2], l.dash[2], l.sht[2]], [true, true, '', ''], 'Reposition and Charge impossible, Dash and Shoot possible');
      await s.run('finish');
      await s.run('activate', s.b, 'Engage');
      const shot = id => s.run('hit', { mode: 'shoot', att: s.b, def: id, weapon: 'Bolt rifle', a: [6, 6, 1, 1], d: [1, 1, 1], c: { cover: 'none' } });
      const w = (await s.op(ids[3])).w;
      await shot(ids[3]);
      s.is((await s.op(ids[3])).w, w - 3, 'obscured: one success discarded, the crit is a normal success');
      await s.run('finish');
      await s.run('turn', 1);
      await s.run('put', s.b, { fresh: 1 });
      await s.run('activate', s.b, 'Engage');
      await shot(ids[3]);
      s.is((await s.op(ids[3])).dead, true, 'not obscured any more in the activation after the next one');
    }],
    ['aquilons.above', 'Drop Insertion: at the end of Turning Point 1 fewer than half can be above; one Drop marker less in Turning Points 2 and 3; those above at the end of Turning Point 2 are incapacitated', async s => {
      const ids = await drop(s, 7);
      await s.run('go', 'fire', 1, {});
      for (const id of ids.slice(0, 5)) {
        await s.run('turn', 0);
        await s.run('press', `#step [data-a=act][data-id="${id}"]`);
        s.is(await has(s, 'exp', ':not([disabled])'), true, 'can stay above');
        await btn(s, 'exp');
      }
      await s.run('turn', 0);
      await s.run('press', `#step [data-a=act][data-id="${ids[5]}"]`);
      s.is(await has(s, 'exp', ':not([disabled])'), false, 'a sixth one of eleven stays above');
      await btn(s, 'land', '[data-v="C"]');
      await s.run('finish');
      await s.run('turn', 0);
      await land(s, ids[6]);
      await s.run('finish');
      await s.run('go', 'ready', 2, { skip: 1 });
      s.is(await s.run('count', '#step [data-a="o:rd"][data-k="drm0"]'), 2, 'which Drop marker is removed');
      await s.run('press', '#step [data-a="o:rd"][data-k="drm0"]');
      s.is((await s.run('markers', 0)).filter(n => /Drop Marker/.test(n)).length, 1, 'Drop markers in Turning Point 2');
      await s.run('go', 'init', 3, { skip: 1 });
      const st = (await s.run('state')).ops[0];
      s.is(st.filter(o => o.dead).map(o => o.id).sort(), ids.slice(0, 5).sort(), 'incapacitated at the end of Turning Point 2');
      await s.run('go', 'gambit', 3, { skip: 1 });
      s.is((await s.run('markers', 0)).filter(n => /Drop Marker/.test(n)).length, 0, 'Drop markers in Turning Point 3');
    }],
    ['aquilons.gambits', 'Drop Insertion and Rapid Insertion as gambits: Drop markers in Turning Points 1 and 2, Troopers only in the first one', async s => {
      await drop(s, 4);
      await s.run('go', 'gambit', 1, {});
      await again(s, 0);
      s.is([await has(s, 'dmv'), await has(s, 'rap')], [true, true], 'both gambits in Turning Point 1');
      await btn(s, 'dmv');
      const prim = x => s.run('press', `#step [data-a=prim][data-s="${x}"]`);
      await prim(1);
      s.is([await has(s, 'dmv'), await has(s, 'rap')], [false, true], 'Drop markers a second time');
      await btn(s, 'rap');
      await again(s, 0);
      s.is(await has(s, 'rap'), false, 'Rapid Insertion a second time');
      await prim(0);
      await s.run('go', 'gambit', 2, { skip: 1 });
      await again(s, 0);
      s.is([await has(s, 'dmv'), await has(s, 'rap')], [false, false], 'Turning Point 2: the only Drop marker is removed, no Rapid Insertion');
    }],
    ['aquilons.augury', 'Drop Augury: once per battle before an operative that is above lands. Adjust Coordinates: right after landing, then no Dash, Shoot or Fight in this Turning Point', async s => {
      const ids = await drop(s, 4, { equip: [{ 'f:Drop Augury': 1 }, {}] });
      await s.run('go', 'fire', 1, {});
      await s.run('cp', [3, 3]);
      await s.run('turn', 0);
      await s.run('press', `#step [data-a=act][data-id="${ids[3]}"]`);
      await btn(s, 'aug');
      s.is(await has(s, 'aug'), false, 'Drop Augury a second time');
      await btn(s, 'land', '[data-v="E"]');
      s.is(await s.run('ploy', 0, 'Adjust Coordinates'), '', 'use of Adjust Coordinates');
      const l = await s.run('actions');
      s.is(['dash', 'sht', 'fgt'].map(k => !!l[k][2]), [true, true, true], 'Dash, Shoot and Fight are excluded');
      await s.run('finish');
      await s.run('turn', 0);
      await s.run('press', `#step [data-a=act][data-id="${ids[2]}"]`);
      s.is(await has(s, 'aug'), false, 'Drop Augury in a second activation');
    }],
    ['aquilons.gunfight', 'Gunfight: the Gunfighter shoots back with 1 dice for each fail plus 1, only with the focused profile at the shooter, order Engage, also when it was incapacitated; then the activation goes on', async s => {
      await s.meet([TA, 'aqgu'], [AoD, 'iw'], { active: 1, put: [{ order: 'Conceal' }], tactics: [[], ['Mobile', 'Hardy']] });
      await s.run('act', 'sht', 0, 0);
      await s.run('hit', { mode: 'shoot', att: s.b, def: s.a, weapon: 'Bolt rifle', a: [6, 5, 1, 1], d: [1, 1, 1], c: { cover: 'none', conceal: 0 } });
      s.ok(/Shoot back with 3 dice/.test(await text(s)), 'question of Gunfight with 3 dice (2 fails)');
      await btn(s, 'pend');
      const st = await s.run('state');
      s.is([st.act.id, (await s.op(s.a)).order], [s.a, 'Engage'], 'the Gunfighter shoots with an Engage order');
      s.is([(await s.run('weapons', 0)).filter(x => !x[1]).map(x => x[0]), await s.run('aims')], [['Hot-shot laspistols (focused)'], [s.b]], 'weapon and target');
      s.is((await s.run('atk'))[0], 3, 'attack dice');
      await s.run('press', '#step [data-a=at-hand]');
      await s.run('press', '#step [data-a=at-done]');
      await s.run('finish');
      s.is([(await s.run('state')).act.id, (await s.op(s.a)).dead], [s.b, false], 'the enemy activation goes on, the Gunfighter is still in play');
      await s.run('end');
      await s.run('put', s.a, { w: 2 });
      await s.run('activate', s.b, 'Engage');
      await s.run('act', 'sht', 0, 0);
      await s.run('hit', { mode: 'shoot', att: s.b, def: s.a, weapon: 'Bolt rifle', a: [6, 6, 6, 6], d: [1, 1, 1], c: { cover: 'none' } });
      s.ok(/Shoot back with 1 dice/.test(await text(s)), 'question with 1 dice after no fails, although it is incapacitated');
      await btn(s, 'pend');
      await s.run('press', '#step [data-a=at-hand]');
      await s.run('press', '#step [data-a=at-done]');
      await s.run('finish');
      s.is([(await s.op(s.a)).dead, (await s.run('state')).act.id], [true, s.b], 'removed after its shot');
    }],
    ['aquilons.salvo', 'Salvo: up to two targets, each with its own dice. Turret: two Shoot actions. Machine: only Dash, Fall Back, Reposition and Shoot', async s => {
      await s.meet([TA, 'aqgu'], [AoD, 'iw'], { active: 0 });
      await s.run('act', 'sht', 1, 0);
      await s.run('arm', 0, 'Hot-shot laspistols (salvo)');
      const t = await s.run('guidedShot', s.b);
      s.ok(/Salvo: shoot a second target/.test(t), 'second target: ' + t.slice(0, 200));
      await s.run('start', { teams: [TA, AoD], rosters: [TEAM, FOES] }, 'fire');
      const id = await s.run('idOf', 0, 'aqss');
      await s.run('activate', id, 'Engage');
      await s.run('near', 0);
      const l = await s.run('actions');
      s.is(Object.entries(l).filter(([k, x]) => !x[2] && k !== 'free').map(([k]) => k).sort(), ['dash', 'fb', 'rep', 'sht'], 'actions of the Servo-sentry (Fall Back only within control range)');
      await s.run('act', 'sht', 0, 0);
      s.is((await s.run('actions')).sht[2], '', 'second Shoot action');
      await s.run('act', 'sht', 0, 0);
      s.ok((await s.run('actions')).sht[2], 'third Shoot action');
    }],
    ['aquilons.dynamic', 'Dynamic: free Dash of the Precursor after Fight, also after a Charge', async s => {
      await s.meet([TA, 'aqpr'], [AoD, 'iw'], { active: 0 });
      await s.run('act', 'chg', 0, 0);
      await s.run('act', 'fgt', 0, 1);
      await s.run('near', 0);
      const ap = (await s.run('state')).act.ap;
      await btn(s, 'dyn');
      s.is([(await s.run('state')).act.ap, await has(s, 'dyn')], [ap, false], 'free, and only once');
    }],
    ['aquilons.command', 'Command: +1 APL for another operative, not for the Servo-sentry, until the end of its next activation; Command within enemy control range', async s => {
      await s.meet([TA, 'aqte'], [AoD, 'iw'], { active: 0 });
      s.is(!!(await s.run('range')).near['unique:Command'], true, 'within enemy control range');
      await s.run('near', 0);
      await s.run('act', 'unique:Command', 1);
      const l = await s.run('targets'),
        x = await s.run('idOf', 0, 'aqtr');
      s.is([l.includes(s.a), l.includes(await s.run('idOf', 0, 'aqss')), l.includes(x)], [false, false, true], 'targets');
      await s.run('target', x);
      await s.run('end');
      s.is((await s.op(x)).aplNow, 3, 'APL');
      await s.run('activate', x, 'Engage');
      await s.run('cp', [3, 3]);
      s.ok((await s.run('ployState', 0, 'Tempestus Exemplars')).why, 'Tempestus Exemplars with an APL stat of 3');
      await s.run('end');
      s.is((await s.op(x)).aplNow, 2, 'APL after its next activation');
    }],
    ['aquilons.veteran', 'Tempestus Veteran: once per battle a Firefight Ploy of the Tempestor for 0CP', async s => {
      await s.meet([TA, 'aqte'], [AoD, 'iw'], { active: 0, put: [{ w: 3 }] });
      await s.run('cp', [2, 2]);
      s.is(await s.run('ploy', 0, 'Progena', 'Tempestus Veteran'), '', 'Progena with Tempestus Veteran');
      s.is((await s.run('state')).cp[0], 2, 'CP');
      await s.run('d3', 4);
      s.is((await s.op(s.a)).w, 7, 'wounds after a 2D3 of 4');
      await s.run('end');
      await s.nextTP();
      await s.run('activate', s.a, 'Engage');
      s.ok(!/Tempestus Veteran/.test((await s.run('text', '#step')).replace(/Abilities.*?Command/, '')), 'a second time');
    }],
    ['aquilons.progena', 'Progena: lower APL is ignored during this activation. Tempestus Exemplars: Pick Up Marker for 1 less AP, once', async s => {
      await s.meet([TA, 'aqtr'], [AoD, 'iw'], {});
      await s.run('cp', [3, 3]);
      await s.run('minus', s.a, 'stun');
      await s.run('activate', s.a, 'Engage');
      s.is((await s.op(s.a)).aplNow, 1, 'APL with Stun');
      s.is(await s.run('ploy', 0, 'Progena'), '', 'use of Progena');
      s.is((await s.op(s.a)).aplNow, 2, 'APL with Progena');
      s.is(await s.run('ploy', 0, 'Tempestus Exemplars'), '', 'use of Tempestus Exemplars');
      await s.run('near', 0);
      const l = await s.run('actions');
      s.is([l.pick[1], l.dash[1]], [0, 1], 'AP of Pick Up Marker and Dash');
      await s.run('act', 'pick', 0, 0);
      s.is((await s.run('state')).act.ap, 0, 'AP spent');
      s.is((await s.run('actions')).place[1], 1, 'AP of a second such action');
    }],
    ['aquilons.sudden', 'Sudden Offensive: only the first half of the operatives that are activated (rounded up)', async s => {
      await s.run('start', { teams: [TA, AoD], rosters: [TEAM, FOES] }, 'fire', { ploys: [['Sudden Offensive'], []] });
      const ids = (await s.run('state')).ops[0].map(o => o.id);
      for (const [i, id] of ids.entries()) {
        await s.run('activate', id, 'Engage');
        await s.run('near', 0);
        if (i === 5 || i === 6) s.is(/only the first 6/.test(await text(s)), i === 6, `activation ${i + 1} of 11`);
        await s.run('finish');
      }
    }],
    ['aquilons.eye', 'Eye Above: one enemy operative and those within 3" of it gain a Detected token; in a fight one block cancels two successes', async s => {
      await s.meet([TA, 'aqte'], [AoD, 'iw'], {});
      await gam(s, 0, 2);
      await s.run('cp', [3, 3]);
      s.is(await s.run('ploy', 0, 'Eye Above'), '', 'use of the ploy');
      await s.run('press', `#step [data-a=pch][data-v="${s.b}"]`);
      const L = (await s.run('state')).ops[1].map(o => o.id).filter(i => i !== s.b),
        x = L[0];
      await btn(s, 'eye', `[data-id="${x}"]`);
      s.is([(await s.op(s.b)).tok.eyed, (await s.op(x)).tok.eyed, (await s.op(L[1])).tok.eyed], [1, 1, undefined], 'Detected tokens');
      await s.run('go', 'fire', 2, {});
      await s.run('activate', s.a, 'Engage');
      const f = (await s.run('act', 'fgt'), await s.run('field', 'dop', s.b), await s.run('openFight', { a: [5, 5, 5], b: [5, 5, 5, 5] }));
      await s.run('fightDo', 'n', 'n');
      const g = await s.run('fightLook');
      s.is([f.tok[1][1], g.tok[1][1]], [4, 2], 'successes of the enemy after one block');
    }],
    ['aquilons.stimms', 'Combat Stimms: Move stat while injured', async s => {
      await s.meet([TA, 'aqtr'], [AoD, 'iw'], { equip: [['Combat Stimms']], put: [{ w: 2 }], active: 0 });
      s.is((await s.op(s.a)).move, 6, 'Move with 2 of 8 wounds');
    }],
    ['aquilons.overseer', 'Remote Overseer: once per battle the own dice of the initiative roll-off again', async s => {
      await s.meet([TA, 'aqtr'], [AoD, 'iw'], { equip: [['Remote Overseer']] });
      await s.run('go', 'init', 2, { skip: 1 });
      await s.run('dice', [2, 5]);
      await s.run('press', '#step [data-a=ro-roll]');
      await s.run('dice', [6]);
      await btn(s, 'hs');
      s.is([(await s.run('roll')).d, await has(s, 'hs')], [[6, 5], false], 'dice after the re-roll, a second time');
    }],
  ];
};

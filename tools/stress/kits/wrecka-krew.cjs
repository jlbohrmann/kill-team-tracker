/* Wrecka Krew: written from the official rules. Fields: effects.cjs, coverage.cjs, parts/status.cjs */
const AoD = 'angel-of-death',
  ME = 'wrecka-krew',
  RL = 'Rokkit launcha',
  SH = 'Smash hammer';
module.exports = ({ both }) => ({
  name: 'Wrecka Krew',
  always: {
    'Reckless Temperament': x => x.op === 'wkde' && (x.def || x.fight) && (x.order === 'Conceal' ? { hard4: 1 } : { dmg4: 1 }), // with a Conceal order only the Normal Dmg
    'Armoured Up': x => x.op === 'wkkr' && (x.def || x.fight) && { enemy: { onlySix: 1 } },
  },
  effects: [
    ...both({ rule: 'Waaagh!', op: 'wkfi', w: SH, strat: ['Waaagh!'], reroll: 'one' }),
    { rule: 'Waaagh!', note: 'not for shooting', op: 'wkgu', w: RL, mode: 'shoot', role: 'att', strat: ['Waaagh!'], reroll: 'none' },
    { rule: 'Destruction', op: 'wkgu', w: RL, mode: 'shoot', role: 'att', strat: ['Destruction'], c: { cover: 'light', near: 0 }, own: [{ rules: { saturate: 1 } }] },
    { rule: 'Tuff Gitz', op: 'wkfi', mode: 'shoot', role: 'def', strat: ['Tuff Gitz'], foeNot: ['piercing'], c: { cover: 'none' }, reroll: 'one', dice: 'd' },
    { rule: 'Tuff Gitz', note: 'Conceal', op: 'wkfi', mode: 'shoot', role: 'def', order: 'Conceal', strat: ['Tuff Gitz'], c: { cover: 'heavy', conceal: 1, near: 0, vantage: 0 }, foeRule: ['seek'], reroll: 'none', dice: 'd' },
    { rule: 'Extra Armour', op: 'wkfi', mode: 'shoot', role: 'def', equip: 'Extra Armour', own: [{ save: -1 }] },
    { rule: 'Extra Armour', note: 'Bomb Squig', op: 'wksq', mode: 'shoot', role: 'def', equip: 'Extra Armour', noChange: 1 },
    { rule: 'Drill Rokkits', op: 'wkgu', w: RL, mode: 'shoot', role: 'att', equip: 'Drill Rokkits', c: { cover: 'none' }, own: [{ rules: { piercing: 1 } }], choice: 1 },
    { rule: 'Kaboom!', apart: ['Drill Rokkits'], op: 'wkgu', w: RL, mode: 'shoot', role: 'att', fire: ['Kaboom!'], late: 1, own: [{ rules: { severe: 1 } }] },
    { rule: 'Shokkwave', note: 'enemy', op: 'wkro', w: RL, mode: 'shoot', role: 'def', game: { wkP: [2, 0] }, foe: [{ hit: 1 }], choice: 1 },
    ...both({ rule: 'Shokkwave', op: 'wkro', w: 'Fists', game: { wkP: [2, 0] }, foe: [{ hit: 1 }], control: 'the enemy operative is within', choice: 1 }),
  ],
  moves: {
    bold: ['wksq'],
    as: { 'Pulsa Rokkit': ['sht'] },
    /* Heavy (Reposition only) */
    not: { 'Pulsa Rokkit': ['dash', 'fb', 'chg'] },
    more: { wkro: [['Pulsa Rokkit', '1AP']] },
  },
  text: {},
  tokens: { 'Wrecka Points (Values 1 & 2)': 'Wrecka points', 'Pulsa Point token': 'Pulsa Marker', 'Breach marker': 'Breach Marker 1' },
  stories: H => {
    const { st, text, acts, own, aim, roll, shoot, go, kill, gmb, abt, can, why, ap, gf, left, aplOf, ploy, ployNo, pend, who, say, through, fight } = require('../tale.cjs')(H),
      { gam, btn, has } = H;
    const pts = async s => ((await gf(s, 'wk')) || [0])[0];
    return [
      ['wrecka.tanked', 'Tanked Up: +1 APL for the first Charge, Shoot or Fight with an Engage order until the start of its next activation; not with Conceal, not the Bomb Squig', async s => {
        await s.meet([ME, 'wkro'], [AoD, 'iw'], {});
        await go(s, s.a);
        s.is(await aplOf(s, s.a), 2, 'APL before');
        await s.run('act', 'sht', 0, 0);
        s.is(await aplOf(s, s.a), 3, 'APL after Shoot');
        await s.run('act', 'dash', 0, 0);
        s.is(await why(s, 'pick') === undefined || (await ap(s)) === 2, true, 'AP');
        await s.run('end');
        s.is(await aplOf(s, s.a), 3, 'APL after the activation');
        await s.nextTP();
        s.is(await aplOf(s, s.a), 3, 'APL in the next Turning Point');
        await go(s, s.a);
        s.is(await aplOf(s, s.a), 2, 'APL at the start of the next activation');
        await s.run('end');
        const q = await own(s, 'wksq');
        await go(s, q);
        await s.run('act', 'chg', 0, 0);
        s.is(await aplOf(s, q), 2, 'APL of the Bomb Squig after a Charge');
      }],
      ['wrecka.points', 'Wrecka Rampage and Wrecka Boss: one point for each 6 and for Shoot and Fight of the Boss Nob, never more than 6, spent for a fail; not for the Bomb Squig', async s => {
        await s.meet([ME, 'wkbn'], [AoD, 'iw'], {});
        await go(s, s.a);
        await aim(s, null);
        s.is(await pts(s), 1, 'points after Shoot of the Boss Nob');
        await roll(s, [6, 6, 6, 5, 5, 5]);
        await s.run('dice', [6, 6, 6]);
        await through(s);
        s.is(await pts(s), 4, 'points after three results of 6');
        await s.run('end');
        await s.run('put', s.a, { game: { wk: [5, 0] } });
        const g = await own(s, 'wkgu');
        await go(s, g);
        await aim(s, null);
        await roll(s, [6, 6, 6, 5, 5, 5]);
        await s.run('dice', [6, 6, 6]);
        await through(s);
        s.is(await pts(s), 6, 'no more than 6 points');
      }],
      ['wrecka.streak', 'Kompetitive Streak: one point when the Gunner shoots at an operative that another one has already shot this Turning Point', async s => {
        await s.meet([ME, 'wkro'], [AoD, 'iw'], {});
        await go(s, s.a);
        await aim(s, RL);
        await shoot(s, [5, 1, 1, 1, 1, 1], [6, 6, 6]);
        await s.run('end');
        const n = await pts(s),
          g = await own(s, 'wkgu');
        await go(s, g);
        await aim(s, RL);
        await roll(s, [5, 5, 5, 5, 5, 5]);
        s.is(await pts(s), n + 1, 'points');
      }],
      ['wrecka.ploys', 'Amped Up: D3+1 wounds for those with an Engage order. Glyphs: the first Waaagh! costs 0CP. Proppa Scrap: two Fight actions for a Breaka Boy, not for a Tankbusta', async s => {
        await s.meet([ME, 'wkfi'], [AoD, 'iw'], { equip: [['Glyphs']] });
        const r = await own(s, 'wkro');
        await s.run('put', s.a, { w: 2, order: 'Engage' });
        await s.run('put', r, { w: 2, order: 'Conceal' });
        await gam(s, 0, 2);
        await s.run('cp', [6, 6]);
        s.is(await s.run('ploy', 0, 'Waaagh!'), '', 'Waaagh!');
        s.is((await st(s)).cp[0], 6, 'CP after the first Waaagh! with Glyphs');
        await H.again(s, 0);
        s.is(await s.run('ploy', 0, 'Amped Up'), '', 'Amped Up');
        s.is([(await left(s, s.a)) >= 4 && (await left(s, s.a)) <= 6, await left(s, r)], [true, 2], 'wounds with Engage, with Conceal');
        await s.run('go', 'fire', 2, { skip: 1 });
        await s.run('cp', [6, 6]);
        await go(s, r);
        s.ok(await ployNo(s, 0, 'Proppa Scrap'), 'Proppa Scrap for a Tankbusta');
        await s.run('end');
        await go(s, s.a);
        await s.run('act', 'fgt', 0, 1);
        s.ok(await why(s, 'fgt'), 'a second Fight action without the ploy');
        s.is(await ploy(s, 0, 'Proppa Scrap'), '', 'Proppa Scrap');
        s.is(await why(s, 'fgt'), '', 'a second Fight action');
        await s.run('act', 'fgt', 0, 1);
        s.ok(await why(s, 'fgt'), 'a third Fight action');
      }],
      ['wrecka.demolition', 'Demolition Job: after Shoot or Fight a marker; within 3" of it one Wrecka point is free, also with no points; removed in the Ready step', async s => {
        await s.meet([ME, 'wkgu'], [AoD, 'iw'], {});
        await s.run('cp', [6, 6]);
        await go(s, s.a);
        await aim(s, RL);
        await shoot(s, [5, 1, 1, 1, 1, 1], [6, 6, 6]);
        s.is(await ploy(s, 0, 'Demolition Job'), '', 'ploy');
        s.is((await gf(s, 'wkD'))[0], 1, 'marker');
        await s.run('end');
        await s.run('put', s.a, { game: { wk: [0, 0] } });
        const r = await own(s, 'wkro');
        await go(s, r);
        await aim(s, RL);
        await roll(s, [5, 5, 1, 1, 1, 1]);
        s.is(await s.run('count', '#step [data-a="f:wksp"]'), 1, 'only the free point is offered');
        await btn(s, 'wksp');
        s.ok(/3 normal/.test(await text(s)), 'one fail becomes a normal success');
        await s.run('dice', [1, 1, 1]);
        await through(s);
        s.is(await pts(s), 0, 'points left');
        await s.run('end');
        await s.nextTP();
        s.is((await gf(s, 'wkD'))[0], 0, 'marker after the Ready step');
      }],
      ['wrecka.pulsa', 'Pulsa Rokkit and Shokkwave: a Shoot action without a target, D3 damage for each operative within reach, −2" Move, one point less in each Ready step', async s => {
        await s.meet([ME, 'wkro'], [AoD, 'iw'], {});
        await go(s, s.a);
        await s.run('act', 'unique:Pulsa Rokkit', 0, 0);
        await pend(s, '3');
        s.is((await gf(s, 'wkP'))[0], 3, 'points of the marker');
        const w = await left(s, s.b);
        await who(s, s.b);
        await s.run('d3', 2);
        s.is(await left(s, s.b), w - 2, 'wounds after D3 = 2');
        await btn(s, 'pendx').catch(() => 0);
        s.ok(await why(s, 'sht'), 'another Shoot action');
        s.is(await aplOf(s, s.a), 3, 'Tanked Up');
        await s.run('end');
        await go(s, s.b);
        const m = (await s.op(s.b)).move;
        await abt(s, 'wkPu');
        s.is((await s.op(s.b)).move, m - 2, 'Move within reach of the marker');
        await s.run('end');
        await s.nextTP();
        s.is((await gf(s, 'wkP'))[0], 2, 'points after the Ready step');
      }],
      ['wrecka.detonate', 'Tankhammer (detonate): D6+6 for the target instead of its damage, one Wrecka point, the action ends, only once', async s => {
        await s.meet([ME, 'wkde'], [AoD, 'iw'], {});
        await go(s, s.a);
        const n = await pts(s);
        await fight(s, 'Tankhammer (detonate)', 0, [4, 4, 1, 1], [1, 1, 1, 1, 1], /Another operative/);
        await s.run('d3', 5);
        s.is(await left(s, s.b), 3, 'wounds after 5 + 6 damage');
        s.is(await pts(s), n + 1, 'points');
      }],
      ['wrecka.squig', 'Bomb Squig: Stoopid, always Engage, no other actions; Explosive: also within enemy control range; Boom! when incapacitated; Break Stuff: a Breach marker', async s => {
        await s.meet([ME, 'wksq'], [AoD, 'iw'], {});
        await s.run('activate', s.a);
        await s.run('near', 1).catch(() => 0);
        s.is((await s.op(s.a)).order, 'Engage', 'order');
        const l = await acts(s);
        s.is(l.sht[2], '', 'Shoot within enemy control range');
        s.is(Object.keys(l).filter(k => !l[k][2] && !/^(chg|dash|fgt|rep|sht|door|free)$/.test(k)), [], 'other actions');
        await s.run('end');
        const f = await own(s, 'wkfi');
        await go(s, f);
        await s.run('act', 'unique:Break Stuff', 0, 0);
        await pend(s, 'm');
        s.is([(await gf(s, 'wkB'))[0], await ap(s)], [1, 1], 'Breach markers, AP');
        await s.run('end');
        await kill(s, s.a);
        s.ok(/4\+/.test(await text(s)), 'Boom! is not asked');
      }],
      ['wrecka.scratch', 'Just a Scratch: the Normal Dmg of one attack dice is ignored, not for the Bomb Squig', async s => {
        await s.meet([ME, 'wkfi'], [AoD, 'iw'], {});
        await s.run('cp', [6, 6]);
        await go(s, s.b);
        await aim(s, 'Bolt rifle', 'sht', s.a);
        await roll(s, [4, 4, 1, 1]);
        await s.run('dice', [1, 1, 1]);
        for (let i = 0; i < 6 && (await ployNo(s, 0, 'Just a Scratch')); i++) await s.run('next');
        const w = await left(s, s.a);
        s.is(await ploy(s, 0, 'Just a Scratch'), '', 'ploy');
        await through(s);
        s.is(await left(s, s.a), w - 7, 'wounds: Accurate 1, two normal successes, one of them critical with Severe: 4 + 3 instead of 4 + 3 + 3');
      }],
      ['wrecka.oil', 'Engine Oil: an injured operative ignores the changes in one activation per Turning Point', async s => {
        await s.meet([ME, 'wkfi'], [AoD, 'iw'], { equip: [['Engine Oil']] });
        const m = (await s.op(s.a)).move;
        await s.run('put', s.a, { w: 3 });
        await go(s, s.a);
        s.is((await s.op(s.a)).move, m - 2, 'Move when injured');
        await abt(s, 'wkeo');
        s.is((await s.op(s.a)).move, m, 'Move with Engine Oil');
        await s.run('end');
        const r = await own(s, 'wkro');
        await s.run('put', r, { w: 3 });
        await go(s, r);
        s.is(await can(s, 'abt', 'wkeo'), false, 'a second time in this Turning Point');
      }],
    ];
  },
});

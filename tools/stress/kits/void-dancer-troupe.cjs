/* Void-dancer Troupe: written from the official rules. Fields: effects.cjs, coverage.cjs, parts/status.cjs */
const AoD = 'angel-of-death',
  ME = 'void-dancer-troupe',
  SP = 'Shuriken pistol',
  saga = (k, x) => Object.assign({ game: { vdA: [k, ''] }, tok: { vdac: 1 } }, x);
module.exports = ({ both }) => ({
  name: 'Void-dancer Troupe',
  after: (o, x) => {
    if (x.w.x.includes('Humbling Cruelty') && x.hurt > 0 && !x.foe.dead) x.foe.tok.vdhc = 1;
  },
  always: {
    'Harlequin’s Panoply': x => x.shoot && x.def && { panoply: 1 },
  },
  effects: [
    saga('Epic', { rule: 'Saedath', note: 'Epic', as: 'Epic', op: 'vdpl', w: 'Blade', mode: 'fight', role: 'att', reroll: 'one' }),
    saga('Epic', { rule: 'Saedath', note: 'Epic, retaliating', as: 'Epic', op: 'vdpl', w: 'Blade', mode: 'fight', role: 'def', reroll: 'none' }),
    saga('Epic', { rule: 'Saedath', note: 'Epic, shooting', as: 'Epic', op: 'vdpl', w: SP, mode: 'shoot', role: 'att', reroll: 'none' }),
    saga('Melodrama', { rule: 'Saedath', note: 'Melodrama', as: 'Melodrama', op: 'vdpl', w: SP, mode: 'shoot', role: 'att', reroll: 'one' }),
    { rule: 'Prismatic Blur', op: 'vdpl', mode: 'shoot', role: 'def', strat: ['Prismatic Blur'], moved: 1, c: { cover: 'none' }, foeNot: ['piercing', 'piercingCrits'], reroll: 'one', dice: 'd' },
    { rule: 'Prismatic Blur', note: 'not moved', op: 'vdpl', mode: 'shoot', role: 'def', strat: ['Prismatic Blur'], c: { cover: 'none' }, reroll: 'none', dice: 'd' },
    { rule: 'Shrieker Toxin Rounds', op: 'vdpl', w: SP, mode: 'shoot', role: 'att', equip: 'Shrieker Toxin Rounds', own: [{ rules: { devastating: 1 } }], choice: 1 },
    { rule: 'Shrieker Toxin Rounds', note: 'other weapons', op: 'vdpl', w: 'Neuro disruptor', mode: 'shoot', role: 'att', equip: 'Shrieker Toxin Rounds', noChange: 1 },
    { rule: 'Wraithbone Talisman', op: 'vdpl', w: SP, mode: 'shoot', role: 'att', equip: 'Wraithbone Talisman', own: [{ oneMore: 1 }], choice: 1 },
    ...both({ rule: 'Wraithbone Talisman', op: 'vdpl', w: 'Blade', equip: 'Wraithbone Talisman', own: [{ oneMore: 1 }], choice: 1 }),
    { rule: 'Humbling Cruelty', op: 'vdpl', mode: 'shoot', role: 'def', foeTok: { vdhc: 1 }, foe: [{ asInjured: 1 }] },
    ...both({ rule: 'Humbling Cruelty', op: 'vdpl', w: 'Blade', foeTok: { vdhc: 1 }, foe: [{ asInjured: 1 }] }),
    { rule: 'Murderous Entrance', op: 'vdpl', w: 'Blade', mode: 'fight', role: 'att', act: ['chg'], fire: ['Murderous Entrance'], own: [{ strikeTwice: 1 }] },
  ].filter(e => e.rule !== 'Murderous Entrance'), // used in the middle of the fight: story voiddancers.entrance
  stories: H => {
    const { st, text, acts, own, aim, roll, shoot, cast, go, kill, gmb, abt, can, why, ap, tok, gf, left, aplOf, ploy, ployNo, pend, who, say, through, strikes, firstStrike, fdice } = require('../tale.cjs')(H),
      { gam, first } = H;
    return [
      ['voiddancers.saedath', 'Saedath: in the first Turning Point an allegory and one operative with the pivotal role, later one accolade per Turning Point; Lead the Performance changes the allegory once per battle', async s => {
        await first(s, [ME, 'vdle'], [AoD, 'iw']);
        await gmb(s, 'vdal', 'Epic');
        await say(s, s.a);
        s.is([(await gf(s, 'vdA'))[0], await tok(s, s.a, 'vdpi')], ['Epic', 1], 'allegory and pivotal role');
        await gam(s, 0, 2);
        s.is(await can(s, 'gmb', 'vdal'), false, 'a second allegory');
        const p = await own(s, 'vdpl');
        await gmb(s, 'vdga', p);
        s.is(await tok(s, p, 'vdac'), 1, 'accolade in the second Turning Point');
        await gam(s, 0, 3);
        await gmb(s, 'vdlp');
        s.is((await gf(s, 'vdA'))[0], 'Melodrama', 'allegory after Lead the Performance');
        await gam(s, 0, 4);
        s.is(await can(s, 'gmb', 'vdlp'), false, 'Lead the Performance a second time');
      }],
      ['voiddancers.performance', 'Saedath, Melodrama: the operative with the pivotal role incapacitates an enemy operative while shooting: another one gains the accolade, once per Turning Point', async s => {
        await s.meet([ME, 'vdpl'], [AoD, 'iw'], { put: [{ game: { vdA: ['Melodrama', ''] }, tok: { vdpi: 1 } }] });
        await s.run('put', s.b, { w: 1 });
        await go(s, s.a);
        await aim(s, SP);
        await shoot(s, [6, 6, 6, 6], [1, 1, 1]);
        const l = await own(s, 'vdle');
        await say(s, l);
        s.is(await tok(s, l, 'vdac'), 1, 'accolade');
      }],
      ['voiddancers.death', 'Death Mask: 1CP for the third operative with an accolade that is incapacitated. Understudy’s Mask: a new pivotal role when that operative is gone', async s => {
        await s.meet([ME, 'vdpl'], [AoD, 'iw'], { equip: [['Death Mask', 'Understudy’s Mask']], put: [{ game: { vdA: ['Epic', ''], vdT: [2, 0] }, tok: { vdpi: 1 } }] });
        const c = (await st(s)).cp[0];
        await kill(s, s.a);
        s.is((await st(s)).cp[0], c + 1, 'CP after the third one');
        const l = await own(s, 'vdle');
        await go(s, l);
        await abt(s, 'vdum');
        s.is(await tok(s, l, 'vdpi'), 1, 'pivotal role');
      }],
      ['voiddancers.moves', 'Rising Crescendo: Dash after Charge, but no Charge after Dash. Darting Salvo is named', async s => {
        await s.meet([ME, 'vdpl'], [AoD, 'iw'], { ploys: [['Rising Crescendo', 'Darting Salvo'], []] });
        await go(s, s.a);
        s.ok(/Darting Salvo/.test(await text(s)), 'Darting Salvo is not named');
        await s.run('act', 'chg', 0, 0);
        s.is(await why(s, 'dash'), '', 'Dash after Charge');
        await s.run('end');
        const l = await own(s, 'vdle');
        await go(s, l);
        await s.run('act', 'dash', 0, 0);
        s.ok(await why(s, 'chg'), 'Charge after Dash');
      }],
      ['voiddancers.jest', 'Cegorach’s Jest: a strike with a normal success; a D6 below the Hit stat turns it into a block of one dice', async s => {
        await s.meet([ME, 'vdpl'], [AoD, 'iw'], { ploys: [['Cegorach’s Jest'], []] });
        await go(s, s.b);
        await aim(s, 'Fists', 'fgt', s.a);
        await fdice(s, [4, 4, 1, 1], [4]);
        await firstStrike(s);
        const w = await left(s, s.a);
        await s.run('press', '#step [data-a="f:vdje"][data-v="1"]');
        await strikes(s);
        s.is(await left(s, s.a), w - 3, 'wounds: only the second strike');
      }],
      ['voiddancers.entrance', 'Murderous Entrance: after a Charge and a strike, another normal success strikes before the enemy operative. The Curtain Falls: the fight ends after a critical strike, a free Fall Back', async s => {
        await s.meet([ME, 'vdpl'], [AoD, 'iw'], {});
        await s.run('cp', [6, 6]);
        await go(s, s.a);
        await aim(s, 'Blade', 'fgt');
        await fdice(s, [4, 4, 1, 1, 1], [1]);
        await firstStrike(s);
        s.ok(await ployNo(s, 0, 'Murderous Entrance'), 'without a Charge');
        await strikes(s);
        await s.run('end');
        await s.run('put', s.b, { w: 14 });
        const l = await own(s, 'vdle');
        await go(s, l);
        await s.run('act', 'chg', 0, 0);
        await aim(s, 'Blade', 'fgt');
        await fdice(s, [4, 4, 1, 1, 1], [4, 4]);
        await firstStrike(s);
        const w = await left(s, s.b);
        s.is(await ploy(s, 0, 'Murderous Entrance'), '', 'Murderous Entrance after a Charge');
        await strikes(s, /4 of 14 wounds left[\s\S]*has struck|6 of 14 wounds/);
        s.is(await left(s, l), 9, 'the enemy operative has struck before the second dice');
        s.is(w, 14, 'wounds before the strike');
        await strikes(s);
        s.is(await left(s, s.b), 6, 'wounds after two strikes of 4');
      }],
      ['voiddancers.curtain', 'The Curtain Falls: only after a critical strike that does not incapacitate, the fight ends', async s => {
        await s.meet([ME, 'vdpl'], [AoD, 'iw'], {});
        await s.run('cp', [6, 6]);
        await go(s, s.a);
        await aim(s, 'Blade', 'fgt');
        await fdice(s, [6, 6, 1, 1, 1], [4, 4]);
        await firstStrike(s);
        s.is(await ploy(s, 0, 'The Curtain Falls'), '', 'ploy');
        await strikes(s);
        s.is([await left(s, s.a), await left(s, s.b)], [8, 8], 'wounds after one critical strike of 6');
      }],
      ['voiddancers.target', 'Elusive Target: until its next activation. Domino Field: one successful save blocks all attack dice with the same result', async s => {
        await s.meet([ME, 'vdpl'], [AoD, 'iw'], { tactics: [[], ['Mobile', 'Hardy']] });
        await s.run('cp', [6, 6]);
        await go(s, s.a);
        s.is(await ploy(s, 0, 'Elusive Target'), '', 'Elusive Target');
        await s.run('act', 'dash', 0, 0);
        await s.run('end');
        s.is(await tok(s, s.a, 'vdet'), 1, 'token after the activation');
        await go(s, s.b);
        await aim(s, 'Bolt rifle', 'sht', s.a);
        await roll(s, [5, 5, 5, 1]);
        await s.run('dice', [5, 1, 1]);
        for (let i = 0; i < 6 && (await ployNo(s, 0, 'Domino Field')); i++) await s.run('next');
        const w = await left(s, s.a);
        s.is(await ploy(s, 0, 'Domino Field'), '', 'Domino Field');
        await through(s);
        s.is(await left(s, s.a), w, 'wounds after three results of 5 against a save of 5');
      }],
      ['voiddancers.seer', 'Fog of Dreams: a ready enemy operative cannot be activated until that many others were, once per Turning Point. Mirror of Minds: D3 for each pair, no more than 8', async s => {
        await s.meet([ME, 'vdsh'], [AoD, 'iw'], {});
        await go(s, s.a);
        await cast(s, 'Fog of Dreams', s.b);
        await s.run('d3', 2);
        s.is((await s.op(s.b)).scr, 2, 'other activations needed');
        s.ok(await why(s, 'unique:Fog of Dreams'), 'a second time');
        const w = await left(s, s.b);
        await cast(s, 'Mirror of Minds', s.b);
        await pend(s, '3');
        await s.run('d3', 9).catch(() => 0);
        s.is(await left(s, s.b), w - 8, 'wounds after 3D3 = 9, no more than 8');
        await s.run('end');
        s.ok(!(await s.run('offered')).includes(s.b), 'it can be activated at once');
      }],
      ['voiddancers.luck', 'Luck of the Laughing God: a Firefight Ploy for 0CP for a Player, once per Turning Point, the same ploy only once per battle. Humbling Cruelty: a token after damage, until the end of its next activation', async s => {
        await s.meet([ME, 'vdpl'], [AoD, 'iw'], {});
        await s.run('cp', [6, 6]);
        await go(s, s.a);
        const f = '#step [data-a=ploy][data-w="vdlu:"]';
        s.ok((await s.run('count', f)) > 0, 'no ploy for 0CP');
        await s.run('press', f);
        s.is((await st(s)).cp[0], 6, 'CP');
        s.is(await s.run('count', f), 0, 'a second one in this Turning Point');
        await s.run('end');
        const d = await own(s, 'vddj');
        await go(s, d);
        await aim(s, 'Shrieker cannon (focused)');
        await shoot(s, [4, 1, 1, 1, 1], [1, 1, 1]);
        s.is(await tok(s, s.b, 'vdhc'), 1, 'token');
        const m = (await s.op(s.b)).move;
        await s.run('end');
        await go(s, s.b);
        s.is((await s.op(s.b)).move, m, 'Move');
        await s.run('end');
        s.ok(!(await tok(s, s.b, 'vdhc')), 'token after its activation');
        s.is((await s.op(s.b)).move, m + 2, 'Move without the token');
      }],
    ];
  },
});

/* Kommandos: written from the official rules. Fields: effects.cjs, coverage.cjs, parts/status.cjs */
const AoD = 'angel-of-death',
  ME = 'kommandos';
module.exports = ({ both }) => ({
  name: 'Kommandos',
  always: {
    'Sneaky Zogger': x => x.op === 'kogr' && x.shoot && x.def && { hide: 1 },
  },
  effects: [
    { rule: 'Dakka! Dakka! Dakka!', op: 'koda', w: 'Dakka shoota (long range)', mode: 'shoot', role: 'att', strat: ['Dakka! Dakka! Dakka!'], own: [{ rules: { punishing: 1 } }] },
    ...both({ rule: 'Waaagh!', op: 'kobo', w: 'Choppa', strat: ['Waaagh!'], reroll: 'one' }),
    { rule: 'Skulk About', op: 'kobo', mode: 'shoot', role: 'def', order: 'Conceal', strat: ['Skulk About'], c: { cover: 'heavy', conceal: 1, near: 0, vantage: 0 }, foeRule: ['seek'], own: [{ autoSave: 1 }] },
    { rule: 'Skulk About', note: 'Engage', op: 'kobo', mode: 'shoot', role: 'def', strat: ['Skulk About'], noChange: 1 },
    { rule: 'Choppas', op: 'kobu', w: 'Choppa', mode: 'fight', role: 'att', equip: 'Choppas', weapon: 1 },
    { rule: 'Dynamite', op: 'kobo', w: 'Dynamite', mode: 'shoot', role: 'att', equip: 'Dynamite', weapon: 1 },
    { rule: 'Harpoon', op: 'kobo', w: 'Harpoon', mode: 'shoot', role: 'att', equip: 'Harpoon', weapon: 1 },
  ],
  moves: {
    bold: ['kosq'],
    two: (x, k) => (x.op.k === 'kobn' && k === 'fgt' ? 2 : 1),
    handy: ['koco'],
    as: { 'Grappling Hook': ['rep'] },
    not: { 'Grappling Hook': ['chg', 'fb'] },
    loud: ['Dakka Dash'],
    /* during a Reposition or Charge */
    costU: (x, n) => (n === 'Breach' && /^(rep|chg|unique:Move with Barricade)$/.test(x.last) ? 0 : null),
    during: (x, n) => n === 'Breach' && /^(rep|chg)$/.test(x.last),
    cost: (x, k) => (x.used.includes('Dakka Dash') && !x.counter && /^(dash|sht)$/.test(k) && !x.done.slice(x.doneAt['Dakka Dash']).includes(k) ? 0 : null),
  },
  text: {
    'Grappling Hook': 'movement on terrain; the action: actions kommandos',
    'Collapsible Stocks': 'range of the weapon, measured on the table; named in the activation (story kommandos.grenades)' },
  tokens: { 'Breach marker': 'Breach Marker 1' },
  stories: H => {
    const { st, text, acts, own, aim, roll, shoot, cast, go, kill, why, ap, tok, left, aplOf, ploy, ployNo, engage, open, pend, say, through, fight, strikes, firstStrike, fdice } = require('../tale.cjs')(H),
      { gam, first } = H;
    return [
      ['kommandos.slittas', 'Throat Slittas: Charge with a Conceal order, not for the Bomb Squig (Stoopid, always Engage). Sneaky Zogger: the Grot always has Conceal', async s => {
        await s.meet([ME, 'kobo'], [AoD, 'iw'], {});
        await go(s, s.a, 'Conceal');
        s.is([await why(s, 'chg'), !!(await why(s, 'sht'))], ['', true], 'Charge and Shoot with a Conceal order');
        await s.run('end');
        const q = await own(s, 'kosq'),
          r = await own(s, 'kogr');
        await s.run('activate', q);
        await s.run('near', 0);
        s.is((await s.op(q)).order, 'Engage', 'order of the Bomb Squig');
        const l = await acts(s);
        s.is(Object.keys(l).filter(k => !l[k][2] && !/^(chg|dash|rep|sht|fgt|door|free)$/.test(k)), [], 'other actions of the Bomb Squig');
        await s.run('end');
        await s.run('activate', r);
        await s.run('near', 0);
        s.is([(await s.op(r)).order, await why(s, 'chg')], ['Conceal', ''], 'order of the Grot, Charge');
        await s.run('act', 'unique:Grappling Hook', 0, 0);
        s.ok((await why(s, 'rep')) && (await why(s, 'chg')), 'Grappling Hook is treated as a Reposition action');
      }],
      ['kommandos.nob', 'Krumpin’ Time: two Fight actions. Get It Dun! and Listen In: +1 APL for one other operative, not for the Bomb Squig, not while counteracting', async s => {
        await s.meet([ME, 'kobn'], [AoD, 'iw'], {});
        const c = await own(s, 'koco'),
          b = await own(s, 'kobo'),
          q = await own(s, 'kosq');
        await go(s, s.a);
        await s.run('act', 'unique:Get It Dun!', 0, 0);
        s.is((await s.run('targets')).includes(q), false, 'the Bomb Squig can be selected');
        await s.run('target', b);
        s.is(await aplOf(s, b), 3, 'APL');
        await s.run('act', 'fgt', 0, 1);
        s.is(await why(s, 'fgt'), '', 'a second Fight action');
        await s.run('act', 'fgt', 0, 1);
        s.ok(await why(s, 'fgt'), 'a third Fight action');
        await s.run('end');
        await go(s, c);
        await cast(s, 'Listen In', s.a);
        s.is(await aplOf(s, s.a), 4, 'APL of the Boss Nob');
        await s.run('end');
        await go(s, b);
        await s.run('end');
        s.is(await aplOf(s, b), 2, 'APL after its next activation');
      }],
      ['kommandos.plan', 'I Got a Plan, Ladz: the first marker or mission action of the Comms Boy costs 1 less AP. Shake It Off: changes to the APL stat are ignored', async s => {
        await s.meet([ME, 'koco'], [AoD, 'iw'], {});
        await s.run('cp', [6, 6]);
        await go(s, s.a);
        s.is(await ploy(s, 0, 'Shake It Off'), '', 'Shake It Off');
        const n = await ap(s);
        await s.run('act', 'pick', 0, 0);
        s.is(await ap(s), n, 'AP after Pick Up Marker');
        await s.run('end').catch(() => 0);
        s.is(await tok(s, s.a, 'kosh'), 1, 'token');
        await s.nextTP();
        s.ok(!(await tok(s, s.a, 'kosh')), 'token in the next Turning Point');
      }],
      ['kommandos.dash', 'Dakka Dash: 1AP for a free Dash and a free Shoot, not with Conceal', async s => {
        await s.meet([ME, 'koda'], [AoD, 'iw'], {});
        await go(s, s.a, 'Conceal');
        s.ok(await why(s, 'unique:Dakka Dash'), 'with a Conceal order');
        await s.run('end');
        await go(s, s.a);
        await s.run('act', 'unique:Dakka Dash', 0, 0);
        await s.run('act', 'dash', 0, 0);
        await s.run('act', 'sht', 0, 0);
        s.is(await ap(s), 1, 'AP used');
        s.is(await why(s, 'rep'), '', 'one AP is left for Reposition');
      }],
      ['kommandos.breach', 'Breach: 1 AP less during a Charge or Reposition, a Breach marker is placed; a Fight of the Slasha Boy: Dat All You Got? D3 damage', async s => {
        await s.meet([ME, 'kobr'], [AoD, 'iw'], {});
        await go(s, s.a);
        await s.run('act', 'rep', 0, 0);
        await s.run('act', 'unique:Breach', 0, 0);
        s.is(await ap(s), 1, 'AP after Reposition and Breach');
        await s.run('end');
        const l = await own(s, 'kosl');
        await go(s, l);
        await fight(s, 'Twin choppas', 0, [1, 1, 1, 1], [1, 1, 1, 1, 1], /Dat All You Got/);
        s.ok(/Dat All You Got/.test(await text(s)), 'no question about D3 damage');
      }],
      ['kommandos.grenades', 'Taktical Wot-notz: Smoke and Stun Grenade once per Turning Point. Collapsible Stocks: no Range for the slugga', async s => {
        await s.meet([ME, 'kobo'], [AoD, 'iw'], { equip: [['Collapsible Stocks']] });
        await go(s, s.a);
        s.ok(/no Range/.test(await text(s)), 'Collapsible Stocks is not named');
        s.is([await why(s, 'unique:Smoke Grenade'), await why(s, 'unique:Stun Grenade')], ['', ''], 'grenades');
        await s.run('act', 'unique:Smoke Grenade', 0, 0);
        await s.run('end');
        const c = await own(s, 'kobu');
        await go(s, c);
        s.ok((await why(s, 'unique:Smoke Grenade')) !== '', 'a second Smoke Grenade');
      }],
      ['kommandos.sneak', 'Sssshhhh!: a free Dash, not in the first Turning Point. Kunnin’ But Brutal: only with Conceal after a Charge, first strike with a normal success', async s => {
        await first(s, [ME, 'kobo'], [AoD, 'iw']);
        s.ok(await ployNo(s, 0, 'Sssshhhh!'), 'in the first Turning Point');
        await gam(s, 0, 2);
        await s.run('cp', [6, 6]);
        s.is(await ploy(s, 0, 'Sssshhhh!'), '', 'in the second Turning Point');
        await s.run('go', 'fire', 2, { skip: 1 });
        await s.run('cp', [6, 6]);
        await go(s, s.a, 'Conceal');
        await s.run('act', 'chg', 0, 0);
        const w = await left(s, s.b);
        await aim(s, 'Choppa', 'fgt');
        await fdice(s, [4, 1, 1, 1], [1]);
        await firstStrike(s);
        s.is(await ploy(s, 0, 'Kunnin’ but Brutal'), '', 'ploy at the first strike');
        await strikes(s);
        s.is(await left(s, s.b), w - 5, 'Critical Dmg of the choppa');
      }],
      ['kommandos.scratch', 'Just a Scratch: the Normal Dmg of one attack dice is ignored, not for the Grot', async s => {
        await s.meet([ME, 'kobo'], [AoD, 'iw'], {});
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
      ['kommandos.boom', 'Boom!: the Bomb Squig explodes on a 4+ when it is incapacitated, unless it has used its explosives', async s => {
        await s.meet([ME, 'kosq'], [AoD, 'iw'], {});
        await kill(s, s.a);
        s.ok(/4\+/.test(await text(s)), 'no question');
        await pend(s, 'y');
        await engage(s, 1);
        s.is(await open(s), ['sht'], 'free action');
      }],
    ];
  },
});

/* Novitiates: written from the official rules. Fields: effects.cjs, coverage.cjs, parts/status.cjs */
const AoD = 'angel-of-death',
  ME = 'novitiates',
  AG = 'Autogun',
  NB = 'Novitiate blade',
  FULL = { cover: 'light', conceal: 1, near: 0, vantage: 0 };
/* Absolution Through Destruction: a free Fight right after a Fight, not more than two in succession */
const twin = (x, k) => x.op.k === 'nvpe' && k === 'fgt' && x.last === 'fgt' && x.done.filter(y => y === 'fgt').length === 1;

const { PSYKER } = require('../psyker.cjs');
module.exports = ({ both }) => ({
  name: 'Novitiates',
  always: {
    'Anti-PSYKER': x => (x.w.x || []).includes('Anti-PSYKER') && (x.att || x.fight) && PSYKER.test(x.foeOp || '') && { dmg: 1, rules: { lethal: 5 } },
    Riposte: x => x.op === 'nvdu' && x.fight && x.w.n === 'Duelling blades' && { riposte: 1 },
    'Null Rod': x => x.op === 'nvco' && (x.def || x.fight) && { psyNull: 1 },
    'Zealous Rage': x => x.op === 'nvpe' && x.fight && !x.def && { rules: { ceaseless: 1 } },
  },
  effects: [
    { rule: 'Ardent Vengeance', op: 'nvmi', w: AG, mode: 'shoot', role: 'att', strat: ['Ardent Vengeance'], foeReady: 0, own: [{ rules: { punishing: 1 } }] },
    { rule: 'Ardent Vengeance', op: 'nvmi', w: NB, mode: 'fight', role: 'att', strat: ['Ardent Vengeance'], foeReady: 0, own: [{ rules: { punishing: 1 } }] },
    { rule: 'Ardent Vengeance', note: 'ready enemy operative', op: 'nvmi', w: AG, mode: 'shoot', role: 'att', strat: ['Ardent Vengeance'], foeReady: 1, noChange: 1 },
    { rule: 'Defenders of the Faith', op: 'nvmi', mode: 'shoot', role: 'def', strat: ['Defenders of the Faith'], own: [{ halfFirst: 1 }], choice: 1 },
    ...both({ rule: 'Defenders of the Faith', op: 'nvmi', w: NB, strat: ['Defenders of the Faith'], own: [{ halfFirst: 1 }], choice: 1 }),
    { rule: 'Glorious Hymnal', op: 'nvmi', w: AG, with: ['nvpr'], mode: 'shoot', role: 'att', own: [{ rules: { severe: 1 } }], choice: 1 },
    ...both({ rule: 'Glorious Hymnal', op: 'nvmi', w: NB, with: ['nvpr'], own: [{ rules: { severe: 1 } }], choice: 1 }),
    { rule: 'Auto-broadcaster', op: 'nvmi', with: ['nvdi'], game: { nvB: [1, 0] }, mode: 'shoot', role: 'def', foeReroll: 'none', choice: 1 },
    ...both({ rule: 'Auto-broadcaster', op: 'nvmi', w: NB, with: ['nvdi'], game: { nvB: [1, 0] }, foeReroll: 'none', choice: 1 }),
    { rule: 'Zealous Rage', op: 'nvpe', w: 'Penitent eviscerator', mode: 'fight', role: 'att', reroll: 'value' },
    { rule: 'Zealous Rage', note: 'retaliating', op: 'nvpe', w: 'Penitent eviscerator', mode: 'fight', role: 'def', reroll: 'none' },
  ],
  moves: {
    handy: ['nvpn'],
    may: (x, k) => (twin(x, k) ? '' : undefined),
    cost: (x, k) => (twin(x, k) ? 0 : null),
  },
  text: {
    'Guidance1 Faith Point': 'story novitiates.faith',
    'Blessing2 Faith Points': 'story novitiates.faith',
    'Intervention3 Faith Points': 'story novitiates.faith',
  },
  tokens: {
    'Faith Points (Values 1 & 2)': 'Faith points',
    'Auto-broadcaster marker': 'Auto-broadcaster Marker' },
  stories: H => {
    const { st, text, acts, own, aim, roll, shoot, cast, go, kill, abt, can, why, ap, tok, gf, left, aplOf, ploy, ployNo, pend, who, say, through, strikes, fight, fdice, besides } = require('../tale.cjs')(H),
      { gam, btn, first } = H;
    const fp = async s => ((await gf(s, 'nvF')) || [0])[0],
      act = (s, v) => btn(s, 'nvac', `[data-v="${v}"]`);
    return [
      ['novitiates.faith', 'Acts of Faith, Guidance, Blessing, Intervention: 1, 2 and 3 Faith points, one act per sequence, two with Icon of Faith. Sanctified Rounds: Piercing Crits 1 after a paid act', async s => {
        await s.meet([ME, 'nvmi'], [AoD, 'iw'], { equip: [['Icon of Faith', 'Sanctified Rounds']] });
        const n = await fp(s);
        await go(s, s.a);
        await aim(s, AG);
        await roll(s, [6, 5, 1, 1]);
        s.ok(/Guidance/.test(await text(s)), 'Guidance is not offered');
        await act(s, 'i');
        s.is(await fp(s), n - 3, 'Faith points after Intervention');
        s.ok(/1 critical · 2 normal · 1 fail/.test(await text(s)) && /Piercing Crits 1/.test(await text(s)), 'successes, Piercing Crits 1');
        s.is([await can(s, 'nvac', 0, '[data-v="i"]'), await can(s, 'nvac', 0, '[data-v="b"]')], [false, n - 3 >= 2], 'the same act again, another one with Icon of Faith');
      }],
      ['novitiates.defence', 'Acts of Faith when it is shot at. Blessed Rejuvenation: D3 wounds for the operative at the end. Militant Faith: the points come back if the enemy operative is incapacitated', async s => {
        await s.meet([ME, 'nvmi'], [AoD, 'iw'], { ploys: [['Blessed Rejuvenation'], []] });
        const n = await fp(s);
        await go(s, s.b);
        await aim(s, 'Bolt rifle', 'sht', s.a);
        await roll(s, [4, 1, 1, 1]);
        await s.run('dice', [4, 1, 1]);
        for (let i = 0; i < 4 && !(await can(s, 'nvac')); i++) await s.run('next');
        await act(s, 'b');
        s.is(await fp(s), n - 2, 'Faith points after Blessing');
        await through(s);
        const w = await left(s, s.a);
        s.is(w, 7 - 3, 'wounds: the critical save blocks the critical success');
        await s.run('d3', 2);
        s.is(await left(s, s.a), w + 2, 'wounds after Blessed Rejuvenation');
        await s.run('end');
        await s.run('put', s.b, { w: 1 });
        await go(s, s.a);
        const m = await fp(s);
        await aim(s, AG);
        await roll(s, [6, 5, 5, 1]);
        await act(s, 'b');
        await s.run('dice', [1, 1, 1]);
        await through(s);
        s.is(await fp(s), m, 'Faith points after the enemy operative was incapacitated');
      }],
      ['novitiates.chastisers', 'Auto-chastisers: 1 to 3 damage for an Act of Faith without points, once per Turning Point. Holy Embrocations: injured does not change Move', async s => {
        await s.meet([ME, 'nvmi'], [AoD, 'iw'], { equip: [['Auto-chastisers', 'Holy Embrocations']] });
        const n = await fp(s);
        await go(s, s.a);
        await aim(s, AG);
        await roll(s, [5, 5, 1, 1]);
        const l = (await s.run('controls', '.', '#step')).filter(x => x.act === 'f:nvac').map(x => x.text);
        s.ok(l.length > 2, 'offers: ' + l.join('|'));
        await btn(s, 'nvac', '[data-v^="b"]:not([data-v="b"])');
        s.is([await left(s, s.a), await fp(s)], [5, n], 'wounds, Faith points after Blessing');
        await shoot(s, [], [1, 1, 1]).catch(() => through(s));
        await s.run('end');
        await s.run('put', s.a, { w: 2 });
        s.is([(await s.op(s.a)).injured, (await s.op(s.a)).move], [true, 6], 'injured, Move');
      }],
      ['novitiates.support', 'Stirring Rhetoric: +1 APL, no more than 3. Whip Into Frenzy: +1 APL, +1" Move, two Fight actions, not for the Superior. Auto-broadcaster 0AP', async s => {
        await s.meet([ME, 'nvex'], [AoD, 'iw'], { with: ['nvmi', 'nvdi', 'nvsu'] });
        const m = await own(s, 'nvmi'),
          d = await own(s, 'nvdi'),
          u = await own(s, 'nvsu');
        await go(s, s.a);
        await s.run('act', 'unique:Whip into Frenzy', 0, 0);
        s.is((await s.run('targets')).includes(u), false, 'the Superior can be selected');
        await s.run('target', m);
        s.is([await aplOf(s, m), (await s.op(m)).move], [3, 7], 'APL, Move');
        await s.run('end');
        await go(s, d);
        await cast(s, 'Auto-Broadcaster');
        s.is(await ap(s), 0, 'AP of Auto-broadcaster');
        await s.run('act', 'unique:Stirring Rhetoric', 0, 0);
        s.is((await s.run('targets')).includes(u), false, 'the Superior (APL 3) can be selected');
        await s.run('target', s.a);
        s.is(await aplOf(s, s.a), 3, 'APL after Stirring Rhetoric');
        await s.run('end');
        await s.run('activate', m, 'Engage');
        await s.run('near', 1);
        await s.run('act', 'fgt', 0, 1);
        s.is(await why(s, 'fgt'), '', 'a second Fight action');
        await s.run('act', 'fgt', 0, 1);
        s.ok(await why(s, 'fgt'), 'a third Fight action');
        await s.run('end');
        s.is(await aplOf(s, m), 2, 'APL after its activation');
      }],
      ['novitiates.penitent', 'Absolution Through Destruction: a free Fight action right after a Fight action, no more than two in succession', async s => {
        await s.meet([ME, 'nvpe'], [AoD, 'iw'], {});
        await s.run('activate', s.a, 'Engage');
        await s.run('near', 1);
        await s.run('act', 'fgt', 0, 1);
        s.is(await why(s, 'fgt'), '', 'a second Fight action');
        await s.run('act', 'fgt', 0, 1);
        s.is(await ap(s), 1, 'AP after two Fight actions');
        s.ok(await why(s, 'fgt'), 'a third Fight action');
      }],
      ['novitiates.points', 'Raise Icon: 1 Faith point, more with an objective marker, once per Turning Point. Relic Seeker: 1 less AP once. Divine Acquisition: points of the Turning Point. Icon Bearer', async s => {
        await s.meet([ME, 'nvre'], [AoD, 'iw'], { with: ['nvpn'] });
        const n = await fp(s);
        await go(s, s.a);
        await cast(s, 'Raise Icon');
        await pend(s, 'y');
        s.is(await fp(s), n + 2, 'Faith points in the first Turning Point');
        s.ok(await why(s, 'unique:Raise Icon'), 'a second time');
        await s.run('end');
        await go(s, await own(s, 'nvpn'));
        await s.run('act', 'mis', 0, 0);
        s.is(await ap(s), 0, 'AP of the first mission action');
        await abt(s, 'nvdq');
        s.is(await fp(s), n + 3, 'Faith points after Divine Acquisition');
        s.is(await can(s, 'abt', 'nvdq'), false, 'a second time');
        s.is((await acts(s)).pick[1], 1, 'AP of the second marker action');
      }],
      ['novitiates.medic', 'Medic! and Chirurgeon’s Tools: 2D3 wounds', async s => {
        await s.meet([ME, 'nvmi'], [AoD, 'iw'], { with: ['nvho'] });
        const m = await own(s, 'nvho');
        await kill(s, s.a);
        await btn(s, 'pend');
        const o = await s.op(s.a);
        s.is([!!o.dead, o.w, o.aplNow, (await s.op(m)).aplNow], [false, 1, 1, 1], 'incapacitated, wounds, APL of both');
        await s.run('end');
        const v = await own(s, 'nvsu');
        await s.run('put', v, { w: 1 });
        await go(s, m);
        await cast(s, 'Chirurgeon’s Tools', v);
        await s.run('d3', 5);
        s.is(await left(s, v), 6, 'wounds after 2D3 = 5');
      }],
      ['novitiates.martyr', 'Glorious Martyrdom: 1 Faith point and D3 damage for each enemy operative within 2"', async s => {
        await s.meet([ME, 'nvmi'], [AoD, 'iw'], {});
        await s.run('cp', [6, 6]);
        const n = await fp(s);
        await kill(s, s.a);
        if (await can(s, 'pendx')) await btn(s, 'pendx');
        s.is(await ploy(s, 0, 'Glorious Martyrdom'), '', 'ploy');
        const w = await left(s, s.b);
        await who(s, s.b);
        await s.run('d3', 2);
        s.is([await left(s, s.b), await fp(s)], [w - 2, n + 1], 'wounds, Faith points');
      }],
      ['novitiates.inferno', 'Blazing Inferno: a Blaze token after a critical success with a Ministorum flamer, for 0CP with Purge with Flame; D3 damage when it is activated, removed for −1 APL', async s => {
        await s.meet([ME, 'nvpu'], [AoD, 'iw'], {});
        const c = (await st(s)).cp[0];
        await go(s, s.a);
        await aim(s, 'Ministorum flamer');
        await roll(s, [6, 1, 1, 1]);
        await s.run('dice', [1, 1, 1]);
        for (let i = 0; i < 6 && (await ployNo(s, 0, 'Blazing Inferno')); i++) await s.run('next');
        s.is(await ploy(s, 0, 'Blazing Inferno'), '', 'ploy');
        await through(s);
        s.is([(await st(s)).cp[0], await tok(s, s.b, 'nvbz')], [c, 1], 'CP, token');
        await s.run('end');
        await s.run('activate', s.b, 'Engage');
        const w = await left(s, s.b);
        await s.run('d3', 2);
        await s.run('near', 0);
        s.is(await left(s, s.b), w - 2, 'wounds after D3 = 2');
        await abt(s, 'nvbx');
        s.is([await aplOf(s, s.b), !!(await tok(s, s.b, 'nvbz'))], [2, false], 'APL, token');
      }],
      ['novitiates.aura', 'Blinding Aura: another target has to be selected. Guided By Faith: Seek Light within 6"', async s => {
        await s.meet([ME, 'nvmi'], [AoD, 'iw'], {});
        await s.run('cp', [6, 6]);
        await go(s, s.a);
        await aim(s, AG);
        await s.run('next');
        s.is(await ploy(s, 0, 'Guided by Faith'), '', 'Guided by Faith');
        s.ok(/Guided by Faith/.test(await text(s)), 'Guided by Faith is shown at the dice');
        await shoot(s, [1, 1, 1, 1], [1, 1, 1]);
        await s.run('end');
        await go(s, s.b);
        await aim(s, 'Bolt rifle', 'sht', s.a);
        await s.run('next');
        s.is(await ploy(s, 0, 'Blinding Aura'), '', 'Blinding Aura');
        s.ok(/No other valid target/.test(await text(s)), 'question about another target');
        await btn(s, 'nvnt');
        s.ok((await why(s, 'sht')) !== undefined && (await ap(s)) === 1, 'the Shoot action was performed');
      }],
      ['novitiates.example', 'Inspirational Example and Unflinching Example: 1 Faith point for an incapacitated enemy operative, 2 with a Wounds stat of 12 or more', async s => {
        await s.meet([ME, 'nvsu'], [AoD, 'iw'], { put: [{}, { w: 1 }], with: ['nvpr'] });
        const n = await fp(s);
        await go(s, s.a);
        await fight(s, 'Power weapon', 0, [6, 6, 6, 6], [1, 1, 1, 1]);
        s.is(await fp(s), n + 2, 'Faith points of the Superior');
        await s.run('end').catch(() => 0);
      }],
      ['novitiates.psyker', 'Anti-PSYKER: +1 to both Dmg stats and Lethal 5+ against a PSYKER. Null Rod: PSYCHIC ranged weapons inflict no damage', async s => {
        await s.meet([ME, 'nvco'], ['corsair-voidscarred', 'cvws'], {});
        await go(s, s.a);
        await aim(s, 'Condemnor stakethrower');
        await roll(s, [5, 1, 1, 1]);
        s.ok(/1 critical · 0 normal/.test(await text(s)), 'a 5 is a critical success');
        await s.run('dice', [1, 1, 1]);
        await through(s);
        s.is(await left(s, s.b), 8 - 2 - 4, 'wounds: Devastating 2 and Critical Dmg 3 + 1');
        await s.run('end');
        await go(s, s.b);
        await aim(s, 'Lightning strike', 'sht', s.a);
        await shoot(s, [6, 4, 4, 4], [1, 1, 1]);
        s.is(await left(s, s.a), 7, 'wounds of the Condemnor');
      }],
      ['novitiates.duellist', 'Riposte: a block with a critical success inflicts the Critical Dmg', async s => {
        await s.meet([ME, 'nvdu'], [AoD, 'iw'], {});
        await go(s, s.a);
        await aim(s, 'Duelling blades', 'fgt');
        await fdice(s, [6, 1, 1, 1], [4, 1, 1, 1]);
        for (let i = 0; i < 8 && !(await s.run('count', '#step .fuse button')); i++) await s.run('next');
        await s.run('press', '#step .fuse button');
        await s.run('press', '#step [data-a=d-block]');
        await strikes(s);
        s.is([await left(s, s.a), await left(s, s.b)], [7, 14 - 5], 'wounds after the block');
      }],
      ['novitiates.advance', 'Righteous Advance: up to a third perform a free Dash, not in the first Turning Point', async s => {
        await first(s, [ME, 'nvmi'], [AoD, 'iw']);
        s.ok(await ployNo(s, 0, 'Righteous Advance'), 'in the first Turning Point');
        await gam(s, 0, 2);
        await s.run('cp', [6, 6]);
        s.is(await ploy(s, 0, 'Righteous Advance'), '', 'in the second Turning Point');
        await say(s, s.a);
        s.ok(/free Dash/.test(await s.run('text', 'body', 1)), 'free Dash');
      }],
    ];
  },
});

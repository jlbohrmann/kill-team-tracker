/* Chaos Cult: written from the official rules. Fields: effects.cjs, coverage.cjs, parts/status.cjs */
const AoD = 'angel-of-death',
  ME = 'chaos-cult',
  P = 'Pistol',
  CM = 'Crude melee weapon',
  BA = 'Blasphemous appendages',
  HM = 'Hideous mutations';
const gift = (a, b) => ({ ccG: [[a || '', b || ''], ['', '']] });
module.exports = ({ both }) => ({
  name: 'Chaos Cult',
  always: {
    'Unnatural Regeneration': x => /^cc(mu|to)$/.test(x.op) && (x.def || x.fight) && { resist: { min: 3, on: 5 } },
    Brute: x => x.op === 'ccto' && x.shoot && x.def && { noLight: 1 },
  },
  effects: [
    { rule: 'Exaltation in Pain', op: 'ccde', w: P, mode: 'shoot', role: 'att', strat: ['Exaltation in Pain'], wounds: 2, own: [{ noInjury: 1 }] },
    ...both({ rule: 'Exaltation in Pain', op: 'ccde', w: CM, strat: ['Exaltation in Pain'], wounds: 2, own: [{ noInjury: 1 }] }),
    { rule: 'Exaltation in Pain', note: 'wounded', op: 'ccde', mode: 'shoot', role: 'def', strat: ['Exaltation in Pain'], wounds: 6, reroll: 'one', dice: 'd' },
    { rule: 'Exaltation in Pain', note: 'not wounded', op: 'ccde', mode: 'shoot', role: 'def', strat: ['Exaltation in Pain'], reroll: 'none', dice: 'd' },
    ...both({ rule: 'Fervent Onslaught', op: 'ccde', w: CM, strat: ['Fervent Onslaught'], own: [{ rules: { accurate: 1 } }] }),
    ...both({ rule: 'Fervent Onslaught', note: 'Mutant', op: 'ccmu', w: BA, strat: ['Fervent Onslaught'], own: [{ rules: { accurate: 2 } }] }),
    ...both({ rule: 'Sickening Aura', op: 'ccto', w: HM, strat: ['Sickening Aura'], foe: [{ asInjured: 1 }] }),
    { rule: 'Sickening Aura', op: 'ccde', with: ['ccmu'], mode: 'shoot', role: 'def', strat: ['Sickening Aura'], foe: [{ asInjured: 1 }], choice: 1 },
    { rule: 'Unnatural Regeneration', op: 'ccmu', mode: 'shoot', role: 'def', extra: 'ALWAYS', own: [{ resist: { min: 3, on: 5 } }] },
    ...both({ rule: 'Unnatural Regeneration', op: 'ccto', w: HM, extra: 'ALWAYS', own: [{ resist: { min: 3, on: 5 } }] }),
    { rule: 'Accursed Gifts', as: 'Chitinous', note: 'Chitinous', op: 'ccmu', mode: 'shoot', role: 'def', game: gift('c'), own: [{ save: -1 }] },
    ...both({ rule: 'Accursed Gifts', note: 'Sinewed', op: 'ccto', w: HM, game: gift('w', 's'), wounds: 3, own: [{ noInjury: 1, rules: { brutal: 1 } }] }),
    ...both({ rule: 'Accursed Gifts', note: 'Barbed', op: 'ccmu', w: BA, game: gift('b'), own: [{ noAssist: 1 }] }),
    ...both({ rule: 'Ruinous Icon', note: 'Invigoration', control: 'Invigoration|Ruinous Icon', op: 'ccde', w: CM, with: ['ccic'], lst: ['ccri', { v: 'i' }], own: [{ dmg4: 1 }], choice: 1 }),
    { rule: 'Ruinous Icon', note: 'Invigoration', control: 'Invigoration|Ruinous Icon', op: 'ccde', mode: 'shoot', role: 'def', with: ['ccic'], lst: ['ccri', { v: 'i' }], own: [{ dmg4: 1 }], choice: 1 },
    { rule: 'Ruinous Icon', note: 'Deterioration', control: 'Deterioration|Ruinous Icon', op: 'ccde', w: P, mode: 'shoot', role: 'att', with: ['ccic'], lst: ['ccri', { v: 'd' }], own: [{ dmg: 1 }], choice: 1 },
    ...both({ rule: 'Ruinous Icon', note: 'Deterioration', control: 'Deterioration|Ruinous Icon', op: 'ccde', w: CM, with: ['ccic'], lst: ['ccri', { v: 'd' }], own: [{ dmg: 1 }], choice: 1 }),
    { rule: 'Vile Blessing', op: 'ccmu', mode: 'shoot', role: 'def', equip: 'Vile Blessing', own: [{ ignoreNormal: 1 }], choice: 1 },
    { rule: 'Vile Blessing', op: 'ccbb', w: 'Commune blade', mode: 'fight', role: 'att', equip: 'Vile Blessing', own: [{ ignoreNormal: 1 }], choice: 1 },
  ],
  moves: {
    slow: ['ccmu'],
    may: (x, k) => (x.op.k === 'ccto' && /^(pick|place)$/.test(k) ? 'Accursed Torment' : undefined),
    unique: (x, n) => (x.op.k === 'ccto' && n === 'Ammo Resupply' ? 'Accursed Torment' : undefined),
  },
  text: {
    'Creatures of Nightmare': 'control of markers: tools/test-measure.cjs, distances on the table',
  },
  tokens: {},
  stories: H => {
    const { st, text, acts, own, aim, roll, shoot, cast, go, kill, gmb, abt, can, why, ap, tok, gf, of, left, aplOf, ploy, ployNo, say, through, pend, btn, done, finish, stop, fight, engage, open } = Object.assign({ btn: H.btn }, require('../tale.cjs')(H)),
      { gam, first, again } = H;
    return [
      ['cult.gifts', 'Accursed Gifts: Fleet +1" Move, Horned 1 damage after a Charge (D3 for a Torment). Baleful Script changes a gift. Abhorrent Mutation: a gift for one operative, not for the Dark Commune', async s => {
        await s.meet([ME, 'ccde'], [AoD, 'iw'], { equip: [['Baleful Script']] });
        await s.run('cp', [6, 6]);
        await gam(s, 0, 2);
        await gmb(s, 'ccmt');
        await say(s, s.a);
        await pend(s, 'm');
        await done(s);
        await pend(s, 'f');
        s.is([(await st(s)).ops[0].find(o => o.id === s.a).tpl, (await s.op(s.a)).move], ['ccmu', 7], 'Mutant with Fleet');
        await again(s, 0);
        await gmb(s, 'ccbs', '0:h');
        s.is([(await s.op(s.a)).move, ((await gf(s, 'ccG')) || [[]])[0][0]], [6, 'h'], 'after Baleful Script');
        s.is(await can(s, 'gmb', 'ccbs'), false, 'Baleful Script a second time');
        await s.run('go', 'fire', 2, { skip: 1 });
        await go(s, s.a);
        await s.run('act', 'chg', 0, 0);
        const w = await left(s, s.b);
        await abt(s, 'ccho');
        await say(s, s.b);
        s.is(await left(s, s.b), w - 1, 'wounds after Horned');
        s.is(await can(s, 'abt', 'ccho'), false, 'Horned a second time');
        await s.run('end');
        const pass = async () => {
          await go(s, (await st(s)).ops[1].find(o => o.ready).id);
          await s.run('end');
        };
        await pass();
        const d = await own(s, 'ccde'),
          x = await own(s, 'ccic');
        await go(s, d);
        s.is(await ploy(s, 0, 'Abhorrent Mutation'), '', 'Abhorrent Mutation');
        await pend(s, 'f');
        s.is((await s.op(d)).move, 7, 'Move of the Devotee');
        await s.run('end');
        await pass();
        await go(s, x);
        s.ok(await ployNo(s, 0, 'Abhorrent Mutation'), 'for the Dark Commune');
      }],
      ['cult.leader', 'Incite Slaughter: a free Fight action. Incite Urgency: a free Charge or Dash action', async s => {
        await s.meet([ME, 'ccdg'], [AoD, 'iw'], {});
        const d = await own(s, 'ccde');
        await s.run('put', d, { order: 'Engage' });
        await go(s, s.a);
        await cast(s, 'Incite Slaughter', d);
        await engage(s, 1);
        s.is((await open(s)).filter(k => !/^(free|door)$/.test(k)), ['fgt'], 'Incite Slaughter');
        await stop(s);
        await cast(s, 'Incite Urgency', d);
        await engage(s, 0);
        s.is((await open(s)).filter(k => k !== 'free'), ['chg', 'dash'], 'Incite Urgency');
        await stop(s);
        s.is(await ap(s), 2, 'AP');
      }],
      ['cult.witch', 'Heinous Deluge: −1 APL until the end of its next activation. Malefic Vortex: 1 damage when it is placed and in each Ready step', async s => {
        await s.meet([ME, 'ccmw'], [AoD, 'iw'], {});
        await go(s, s.a);
        await cast(s, 'Heinous Deluge', s.b);
        s.is(await aplOf(s, s.b), 2, 'APL');
        const w = await left(s, s.b);
        await cast(s, 'Malefic Vortex');
        await say(s, s.b);
        await done(s).catch(() => 0);
        s.is(await left(s, s.b), w - 1, 'wounds');
        await finish(s);
        await go(s, s.b);
        await s.run('end');
        s.is(await aplOf(s, s.b), 3, 'APL after its activation');
        await gam(s, 0, 2);
        s.ok(/Malefic Vortex/.test(await text(s)), 'question in the Ready step');
        await say(s, s.b);
        s.is(await left(s, s.b), w - 2, 'wounds in the Ready step');
      }],
      ['cult.mutants', 'Accursed Mutant: marker and mission actions cost 1 more AP. Accursed Torment: none of them. Unleash the Daemon: two Fight actions, one of them free', async s => {
        await s.meet([ME, 'ccmu'], [AoD, 'iw'], { with: ['ccto'] });
        await s.run('cp', [6, 6]);
        const t = await own(s, 'ccto');
        await go(s, s.a);
        s.is((await acts(s)).pick[1], 2, 'Mutant, Pick Up Marker');
        await s.run('end');
        await go(s, t);
        s.is([await why(s, 'pick'), await why(s, 'mis')].map(Boolean), [true, true], 'Torment');
        await s.run('near', 1);
        s.is(await ploy(s, 0, 'Unleash the Daemon'), '', 'Unleash the Daemon');
        s.is((await acts(s)).fgt[1], 0, 'AP of the first Fight action');
        await fight(s, HM, s.b, [1, 1, 1, 1, 1], [1, 1, 1, 1]);
        await s.run('near', 1).catch(() => 0);
        s.is([await why(s, 'fgt'), (await acts(s)).fgt[1]], ['', 1], 'the second Fight action');
        await fight(s, HM, s.b, [1, 1, 1, 1, 1], [1, 1, 1, 1]);
        await s.run('near', 1).catch(() => 0);
        s.ok(await why(s, 'fgt'), 'a third Fight action');
      }],
      ['cult.demise', 'Frenzied Demise: D3 damage by a Mutant, D6 by a Torment. Mutation: a Devotee that incapacitates an enemy operative in a fight', async s => {
        await s.meet([ME, 'ccmu'], [AoD, 'iw'], { with: ['ccto', 'ccde'], put: [{ w: 1 }] });
        await s.run('cp', [6, 6]);
        const t = await own(s, 'ccto'),
          d = await own(s, 'ccde');
        await s.run('put', t, { w: 1 });
        await kill(s, s.a);
        s.is(await ploy(s, 0, 'Frenzied Demise'), '', 'Frenzied Demise');
        const w = await left(s, s.b);
        await say(s, s.b);
        await s.run('d3', 3);
        s.is(await left(s, s.b), w - 3, 'wounds after D3 = 3');
        await done(s).catch(() => 0);
        await s.run('put', s.b, { w: 1 });
        await s.run('activate', d, 'Engage');
        await s.run('near', 1);
        await fight(s, CM, s.b, [6, 1, 1, 1], [1, 1, 1, 1], /Mutation/);
        await say(s, d).catch(() => 0);
        await pend(s, 'm');
        s.is((await st(s)).ops[0].find(o => o.id === d).tpl, 'ccmu', 'the Devotee mutates');
      }],
      ['cult.torment', 'Frenzied Demise of a Torment: D6 damage', async s => {
        await s.meet([ME, 'ccto'], [AoD, 'iw'], { put: [{ w: 1 }] });
        await s.run('cp', [6, 6]);
        await kill(s, s.a);
        s.is(await ploy(s, 0, 'Frenzied Demise'), '', 'Frenzied Demise');
        const w = await left(s, s.b);
        await say(s, s.b);
        await s.run('d3', 5);
        s.is(await left(s, s.b), w - 5, 'wounds after D6 = 5');
      }],
      ['cult.blades', 'Cut Them Down: D3+1 damage before an enemy operative falls back, 2D3+2 with two Blessed Blades. Attuned In Purpose: both Blades are active at the same time', async s => {
        await s.meet([ME, 'ccbb'], [AoD, 'iw'], { with: ['ccbb'] });
        await s.run('activate', s.b, 'Engage');
        await s.run('near', 1);
        const w = await left(s, s.b);
        await abt(s, 'cccu', '2');
        await say(s, s.b).catch(() => 0);
        await s.run('d3', 4);
        s.is(await left(s, s.b), w - 6, 'wounds after 2D3 = 4');
        await s.run('end');
        await go(s, s.a);
        await abt(s, 'ccat');
        s.ok(/Attuned In Purpose/.test((await st(s)).log.slice(0, 3).join(' ')), 'both are activated');
        s.is((await st(s)).ops[0].filter(o => o.tpl === 'ccbb').length, 2, 'Blessed Blades');
      }],
      ['cult.icon', 'Ruinous Icon: until the next activation of the Iconarch. Faithful Follower: another operative (no Dark Commune) takes the attack', async s => {
        await s.meet([ME, 'ccic'], [AoD, 'iw'], {});
        await s.run('cp', [6, 6]);
        const v = async () => (((await gf(s, 'lst')) || [{}])[0].ccri || {}).v || '';
        await go(s, s.a);
        await cast(s, 'Ruinous Icon');
        await pend(s, 'd');
        s.is(await v(), 'd', 'Deterioration');
        await s.run('end');
        await go(s, s.b);
        await aim(s, 'Bolt rifle', 'sht', s.a);
        await s.run('dice', [4, 1, 1, 1]);
        await s.run('next');
        s.is(await ploy(s, 0, 'Faithful Follower'), '', 'Faithful Follower');
        const l = await s.run('aims'),
          d = await own(s, 'ccde');
        s.is([l.includes(d), l.includes(await own(s, 'ccmw'))], [true, false], 'who can take the attack');
        await s.run('pickTarget', d);
        await s.run('dice', [1, 1, 1]);
        await through(s);
        s.is([await left(s, s.a), await left(s, d)], [8, 0], 'wounds');
        await s.run('end');
        await s.run('put', s.a, { fresh: 1 });
        await go(s, s.a);
        s.is(await v(), '', 'the effect ends with its next activation');
      }],
      ['cult.guises', 'Covert Guises: D3 Devotees perform a free Reposition in the first Turning Point', async s => {
        await first(s, [ME, 'ccde'], [AoD, 'iw'], { equip: [['Covert Guises']] });
        await gmb(s, 'cccg');
        s.ok(/Covert Guises/.test(await text(s)), 'question');
        await say(s, 1);
        const c = async id => (await s.run('count', `#step [data-id="${id}"], #step [data-v="${id}"]`)) > 0;
        s.is([await c(s.a), await c(await own(s, 'ccic'))], [true, false], 'only Devotees');
        await say(s, s.a);
        s.is(await c(await own(s, 'ccde', 1)), false, 'no second one with D3 = 1');
      }],
      ['cult.blessing', 'Vile Blessing: once per battle, not for a Devotee', async s => {
        await s.meet([ME, 'ccmu'], [AoD, 'iw'], { equip: [['Vile Blessing']] });
        await go(s, s.b);
        await aim(s, 'Bolt rifle', 'sht', s.a);
        await roll(s, [4, 4, 1, 1]);
        await s.run('dice', [1, 1, 1]);
        for (let i = 0; i < 4 && !/Vile Blessing/.test(await text(s)); i++) await s.run('next');
        s.ok(/Vile Blessing/.test(await text(s)), 'offered for a Mutant');
      }],
      ['cult.talisman', 'Unholy Talisman: one normal save counts as critical, once per Turning Point', async s => {
        await s.meet([ME, 'ccde'], [AoD, 'iw'], { equip: [['Unholy Talisman']] });
        await go(s, s.b);
        await aim(s, 'Bolt rifle', 'sht', s.a);
        await roll(s, [4, 1, 1, 1]);
        await s.run('dice', [5, 1, 1]);
        for (let i = 0; i < 4 && !(await can(s, 'ccut')); i++) await s.run('next');
        await btn(s, 'ccut');
        await through(s);
        s.is(await left(s, s.a), 4, 'wounds: the critical success is blocked');
      }],
    ];
  },
});

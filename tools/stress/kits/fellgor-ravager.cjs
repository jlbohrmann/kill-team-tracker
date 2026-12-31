/* Fellgor Ravagers: written from the official rules. Fields: effects.cjs, coverage.cjs, parts/status.cjs */
const AoD = 'angel-of-death',
  ME = 'fellgor-ravager',
  AP = 'Autopistol',
  CV = 'Cleaver';
const count = (x, k) => x.done.filter(y => y === k).length;
const savage = (x, k) => x.op.k === 'fgma' && !x.counter && k === 'fgt' && x.last === 'fgt' && count(x, 'fgt') === 1;
const unc = (x, k) => x.used.includes('Uncompromising Attack') && /^(fgt|sht)$/.test(k) && !x.done.includes(k); // not a second one in the same activation

module.exports = ({ both }) => ({
  name: 'Fellgor Ravagers',
  /* Frenzy: the first time it would be incapacitated it stays in play and gains the token */
  after: (o, x) => {
    if (o.miracle) o.tok.fgfr = 1;
  },
  always: {
    'Whip Control': x => x.op === 'fghe' && x.fight && !((x.c || {}).assist || [0, 0])[x.att ? 1 : 0] && { enemy: { atk: -1 } },
    'Blade Whirl': x => x.op === 'fgfx' && x.fight && { blockFirst: 1 },
    'Toxic Blessings': x => x.op === 'fgtx' && (x.fight || x.def) && { resist: { min: 3, on: 5, normal: 1 }, noShock: 1 },
    'War Gong': x => x.op === 'fgdk' && (x.fight || x.def) && { critAsNormal: 1 },
    'Vicious Blows': x => x.op === 'fgva' && x.fight && !x.def && { rules: { ceaseless: 1 } },
  },
  effects: [
    { rule: 'Reckless Determination', op: 'fgwa', mode: 'shoot', role: 'def', strat: ['Reckless Determination'], ready: 0, c: { cover: 'none' }, own: [{ autoSave: 1 }] },
    { rule: 'Reckless Determination', note: 'ready', op: 'fgwa', mode: 'shoot', role: 'def', strat: ['Reckless Determination'], ready: 1, c: { cover: 'none' }, noChange: 1 },
    { rule: 'Gore Marks', op: 'fgwa', w: CV, mode: 'fight', role: 'att', equip: 'Gore Marks', reroll: 'one' },
    { rule: 'Chaos Sigil', op: 'fgwa', mode: 'shoot', role: 'def', equip: 'Chaos Sigil', foeRule: ['piercing'], own: [{ piercing: -1 }], choice: 1 },
    { rule: 'Mantle of Darkness', op: 'fgwa', with: ['fgsh'], lst: ['fgmd'], mode: 'shoot', role: 'def', order: 'Conceal', c: { cover: 'light', conceal: 1, near: 0, vantage: 2 }, foeRule: ['seek', 'seekLight'], own: [{ hide: 1 }], choice: 1 },
    { rule: 'Mantle of Darkness', note: 'the Shaman itself', op: 'fgsh', lst: ['fgmd'], mode: 'shoot', role: 'def', order: 'Conceal', c: { cover: 'light', conceal: 1, near: 0, vantage: 2 }, foeRule: ['seek', 'seekLight'], own: [{ hide: 1 }] },
    { rule: 'War Gong', op: 'fgwa', with: ['fgdk'], mode: 'shoot', role: 'def', own: [{ critAsNormal: 1 }], choice: 1 },
    ...both({ rule: 'War Gong', op: 'fgwa', w: CV, with: ['fgdk'], own: [{ critAsNormal: 1 }], choice: 1 }),
    ...both({ rule: 'Whip Control', op: 'fgwa', w: CV, with: ['fghe'], foe: [{ atk: -1 }], choice: 1 }),
    ...both({ rule: 'Headtaker', op: 'fggo', w: 'Skullcleaver', one: { fgC: 2 }, own: [{ dmgC: 2 }] }),
    { rule: 'Vicious Blows', op: 'fgva', w: 'Mancrusher', mode: 'fight', role: 'att', reroll: 'value' },
    { rule: 'Vicious Blows', note: 'retaliating', op: 'fgva', w: 'Mancrusher', mode: 'fight', role: 'def', reroll: 'none' },
  ],
  moves: {
    slow: ['fgma'],
    loud: ['Cleaver Flurry', 'Sweeping Blow'],
    two: (x, k) => (x.op.k === 'fggo' && k === 'fgt' ? 2 : 1),
    /* Savage: a free Fight right after the first one; Uncompromising Attack: a free Fight and a free Shoot */
    may: (x, k) => (savage(x, k) || (!x.counter && unc(x, k) && !(k === 'sht' && x.order === 'Conceal')) ? '' : undefined),
    cost: (x, k) => (savage(x, k) || (!x.counter && unc(x, k)) ? 0 : null),
  },
  text: {},
  tokens: {
    'Pelting Firepower token': 'Shot in this Turning Point',
  },
  stories: H => {
    const { st, text, acts, own, aim, roll, shoot, cast, go, kill, gmb, abt, can, why, ap, tok, gf, left, aplOf, ploy, ployNo, say, through, pend, btn, done, finish, fight, fdice, firstStrike, strikes, besides } = Object.assign({ btn: H.btn }, require('../tale.cjs')(H)),
      { gam, first } = H;
    const fr = async (s, id) => !!(await tok(s, id, 'fgfr'));
    return [
      ['fellgor.frenzy', 'Frenzy: Engage order, injured, no Pick Up Marker, unique or mission actions; two normal strikes incapacitate it. Warrior Frenzy: not injured', async s => {
        await s.meet([ME, 'fgsh'], [AoD, 'iw'], { put: [{ w: 1 }], with: ['fgwa'] });
        await kill(s, s.a);
        s.is([await fr(s, s.a), (await s.op(s.a)).order, (await s.op(s.a)).injured, !!(await s.op(s.a)).dead], [true, 'Engage', true, false], 'token, order, injured, incapacitated');
        await go(s, s.a);
        s.ok([await why(s, 'pick'), await why(s, 'mis'), await why(s, 'unique:Mantle of Darkness')].every(Boolean), 'forbidden actions');
        await s.run('act', 'dash', 0, 0);
        await finish(s);
        s.is((await s.op(s.a)).dead, true, 'incapacitated at the end of its activation');
        const w = await own(s, 'fgwa');
        await kill(s, w);
        s.is([await fr(s, w), (await s.op(w)).injured], [true, false], 'Warrior: token, injured');
        await kill(s, w);
        s.is((await s.op(w)).dead, true, 'a critical hit of a shot incapacitates it');
      }],
      ['fellgor.normal', 'Frenzy: one normal hit of a shot does not incapacitate it, two do', async s => {
        await s.meet([ME, 'fgwa'], ['death-korps', 'dktr'], { put: [{ w: 1, tok: { fgfr: 1 } }] });
        const hit = a => s.run('hit', { mode: 'shoot', att: s.b, def: s.a, weapon: 'Lasgun', a, d: [1, 1, 1], c: { cover: 'none' } });
        await s.run('put', s.a, { tok: { fgfr: 1 } });
        s.ok(!(await s.op(s.a)).dead, 'in play');
        await hit([4, 1, 1, 1]);
        s.ok(!(await s.op(s.a)).dead, 'after a shot with one normal success');
        await hit([4, 4, 1, 1]);
        s.is((await s.op(s.a)).dead, true, 'after two normal hits');
      }],
      ['fellgor.temper', 'Violent Temperament: all attack dice are re-rolled. Ambush: a normal success becomes critical when the order was changed from Conceal to Engage. Animalistic Fury: 1 more damage', async s => {
        await s.meet([ME, 'fgwa'], [AoD, 'iw'], { ploys: [['Violent Temperament', 'Ambush'], []], put: [{ order: 'Conceal' }] });
        await s.run('cp', [6, 6]);
        await s.run('activate', s.a, 'Engage');
        await s.run('near', 1);
        const w = await left(s, s.b);
        await aim(s, CV, 'fgt');
        await fdice(s, [4, 1, 1, 1], [1, 1, 1, 1]);
        await s.run('next');
        s.ok(/Violent Temperament/.test(await text(s)) && /Ambush/.test(await text(s)), 'both at the dice');
        s.ok(/1 critical · 0 normal/.test(await text(s)), 'successes with Ambush');
        await firstStrike(s);
        s.is(await ploy(s, 0, 'Animalistic Fury'), '', 'Animalistic Fury');
        await strikes(s);
        s.is(await left(s, s.b), w - 6, 'wounds after 5 + 1');
      }],
      ['fellgor.pelting', 'Pelting Firepower: Ceaseless against an enemy operative that another one has shot, Relentless after two', async s => {
        await s.meet([ME, 'fgwa'], [AoD, 'iw'], { ploys: [['Pelting Firepower'], []], with: ['fgtx', 'fggn'] });
        const say2 = async (id, re, m) => {
          await go(s, id);
          await aim(s, AP);
          await roll(s, [1, 1, 1, 1]);
          s.is(re.test(await text(s)), true, m);
          await s.run('dice', [1, 1, 1]);
          await through(s);
          await s.run('end');
        };
        await say2(s.a, /^(?!.*(Ceaseless|Relentless))/s, 'the first one: no rule');
        await say2(await own(s, 'fgtx'), /Ceaseless/, 'the second one: Ceaseless');
        await say2(await own(s, 'fggn'), /Relentless/, 'the third one: Relentless');
      }],
      ['fellgor.moves', 'Wild Rage: +1" Move, 0CP once with Brass Adornments. Ruthless Rampage: free Charge after a Fight action. War Paint: injured does not change Move', async s => {
        await s.meet([ME, 'fgwa'], [AoD, 'iw'], { equip: [['Brass Adornments', 'War Paint']], put: [{ w: 2 }] });
        await s.run('cp', [3, 3]);
        s.is([(await s.op(s.a)).injured, (await s.op(s.a)).move], [true, 6], 'injured, Move');
        await s.run('activate', s.a, 'Engage');
        s.is(await ploy(s, 0, 'Wild Rage'), '', 'Wild Rage');
        s.is([(await s.op(s.a)).move, (await st(s)).cp[0]], [7, 3], 'Move, CP');
        await s.run('near', 1);
        await s.run('act', 'fgt', 0, 1);
        await s.run('press', '#step [data-a=at-cr]').catch(() => 0);
        await s.run('near', 0).catch(() => 0);
        s.is(await ploy(s, 0, 'Ruthless Rampage'), '', 'Ruthless Rampage');
        s.is([await why(s, 'chg'), (await acts(s)).chg[1]], ['', 0], 'Charge, AP');
      }],
      ['fellgor.fluxbray', 'Cleaver Flurry: 2AP, a free Reposition, D3+1 damage. Not with a Conceal order. Sweeping Blow of the Vandal: also with a Frenzy token', async s => {
        await s.meet([ME, 'fgfx'], [AoD, 'iw'], { with: ['fgva'] });
        await go(s, s.a);
        const w = await left(s, s.b);
        await cast(s, 'Cleaver Flurry');
        await say(s, s.b);
        await s.run('d3', 2);
        await done(s).catch(() => 0);
        s.is([await left(s, s.b), await ap(s)], [w - 3, 2], 'wounds after D3 = 2, AP');
        await s.run('end');
        const v = await own(s, 'fgva');
        await s.run('activate', v, 'Conceal');
        await s.run('near', 0);
        s.ok(await why(s, 'unique:Sweeping Blow'), 'with a Conceal order');
        await s.run('end');
        await s.run('put', v, { fresh: 1, tok: { fgfr: 1 } });
        await go(s, v);
        s.is(await why(s, 'unique:Sweeping Blow'), '', 'with a Frenzy token');
      }],
      ['fellgor.gnarlscar', 'Uncompromising Attack: a free Fight and a free Shoot action with the autopistol. Sagacious: changes its order at the end', async s => {
        await s.meet([ME, 'fggn'], [AoD, 'iw'], {});
        await s.run('activate', s.a, 'Engage');
        await s.run('near', 1);
        await cast(s, 'Uncompromising Attack');
        s.is([(await acts(s)).fgt[1], (await acts(s)).sht[1], await why(s, 'sht')], [0, 0, ''], 'AP of Fight and Shoot, Shoot within control range');
        await s.run('act', 'fgt', 0, 1);
        await s.run('act', 'sht', 0, 1);
        s.is(await ap(s), 1, 'AP');
        await s.run('near', 1);
        await abt(s, 'fgsa');
        s.is((await s.op(s.a)).order, 'Conceal', 'order');
      }],
      ['fellgor.gorehorn', 'Champion: two Fight actions. Headtaker: D3 wounds and as much Critical Dmg', async s => {
        await s.meet([ME, 'fggo'], [AoD, 'iw'], { put: [{ w: 5 }, { w: 1 }] });
        await s.run('activate', s.a, 'Engage');
        await s.run('near', 1);
        await fight(s, 'Skullcleaver', s.b, [6, 1, 1, 1], [1, 1, 1, 1]);
        await done(s); // Bloodsense
        await s.run('d3', 2);
        s.is([await left(s, s.a), await s.run('of', s.a, 'fgC')], [7, 2], 'wounds, Critical Dmg');
        await s.run('near', 1).catch(() => 0);
        s.is(await why(s, 'fgt'), '', 'a second Fight action');
      }],
      ['fellgor.mangler', 'Berserker: no Shoot action, marker and mission actions cost 1 more AP. Savage: a free Fight action after the first one. Tactual Hunter: strikes twice after a critical strike against an expended operative', async s => {
        await s.meet([ME, 'fgma'], [AoD, 'iw'], { put: [{}, { ready: 0 }] });
        await s.run('activate', s.a, 'Engage');
        await s.run('near', 1);
        s.is([!!(await why(s, 'sht')), (await acts(s)).pick[1]], [true, 2], 'Shoot, AP of Pick Up Marker');
        const w = await left(s, s.b);
        await aim(s, 'Vicious claws', 'fgt');
        s.ok(/Tactual Hunter/.test(await text(s)), 'Tactual Hunter');
        await fdice(s, [6, 4, 1, 1], [4, 1, 1, 1]);
        await strikes(s);
        s.is(await left(s, s.b), w - 10, 'wounds after both strikes');
        s.is([await why(s, 'fgt'), (await acts(s)).fgt[1]], ['', 0], 'a second Fight action, AP');
        await s.run('act', 'fgt', 0, 1);
        s.ok(await why(s, 'fgt'), 'a third Fight action');
      }],
      ['fellgor.shaman', 'Apoplectic Rejuvenation: 2D3 wounds, not with a Frenzy token. Mantle of Darkness and Gong Knell until the next activation. Incite Fury: +1 APL, not for Shaman or Ironhorn', async s => {
        await s.meet([ME, 'fgsh'], [AoD, 'iw'], { with: ['fgwa', 'fghe', 'fgdk', 'fgih'] });
        const w = await own(s, 'fgwa'),
          k = await own(s, 'fgdk');
        await s.run('put', w, { w: 3 });
        await go(s, s.a);
        await cast(s, 'Apoplectic Rejuvenation', w);
        await s.run('d3', 4);
        s.is(await left(s, w), 7, 'wounds after 2D3 = 4');
        await cast(s, 'Mantle of Darkness');
        s.is((((await gf(s, 'lst')) || [{}])[0].fgmd || {}).id, s.a, 'Mantle of Darkness is in use');
        await s.run('end');
        await go(s, await own(s, 'fghe'));
        await s.run('act', 'unique:Incite Fury', 0, 0);
        s.is([(await s.run('targets')).includes(s.a), (await s.run('targets')).includes(await own(s, 'fgih'))], [false, false], 'Shaman, Ironhorn');
        await s.run('target', w);
        s.is(await aplOf(s, w), 3, 'APL');
        await s.run('end');
        await go(s, k);
        await cast(s, 'Gong Knell');
        await s.run('end');
        await go(s, s.b);
        await aim(s, 'Bolt rifle', 'sht', k);
        s.ok(/Gong Knell/.test(await text(s)), 'Gong Knell in the attack');
      }],
      ['fellgor.attack', 'Call the Attack: free Dash actions, not with a Frenzy token. Bloodsense: the next operative after an incapacitated enemy operative. Pox Bomb', async s => {
        await first(s, [ME, 'fgih'], [AoD, 'iw']);
        await s.run('cp', [6, 6]);
        await gmb(s, 'fgca');
        await say(s, s.a).catch(async () => say(s, await own(s, 'fgwa')));
        await done(s);
        await s.run('go', 'fire', 1, {});
        await s.run('put', s.b, { w: 1 });
        await s.run('activate', s.a, 'Engage');
        await s.run('near', 1);
        await fight(s, 'Bludgeon', s.b, [6, 1, 1, 1], [1, 1, 1, 1], /Bloodsense/);
        s.is(await ploy(s, 0, 'Bloodsense'), '', 'Bloodsense');
        const x = (await st(s)).ops[0].filter(o => o.id !== s.a && o.ready)[0].id;
        await say(s, x);
        await s.run('near', 0).catch(() => 0);
        await finish(s);
        s.is((await st(s)).turn, 0, 'whose turn');
      }],
      ['fellgor.whip', 'Whip Control: Fall Back costs 1 more AP', async s => {
        await s.meet([ME, 'fghe'], [AoD, 'iw'], {});
        await s.run('activate', s.b, 'Engage');
        await s.run('near', 1);
        const n = (await acts(s)).fb[1];
        await abt(s, 'fgwc');
        s.is((await acts(s)).fb[1], n + 1, 'AP of Fall Back');
      }],
    ];
  },
});

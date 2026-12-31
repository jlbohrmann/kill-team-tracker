/* Spectre Squad: written from the official rules. Fields: effects.cjs, coverage.cjs, parts/status.cjs */
const AoD = 'angel-of-death',
  ME = 'spectre-squad',
  LC = 'Lascarbine',
  GB = 'Gun butt',
  FULL = { cover: 'light', conceal: 1, near: 0, vantage: 2 };
module.exports = ({ both }) => ({
  name: 'Spectre Squad',
  always: {
    'Suppressive Fire': x => x.op === 'spst' && x.fight && x.order !== 'Conceal' && x.order !== 'C' && !(x.acts || []).includes('chg') && !((x.c || {}).assist || [0, 0])[x.att ? 1 : 0] && { enemy: { atk: -1 } }, // with an Engage order
    'Camo Cloaks': x => x.op !== 'spbe' && x.shoot && x.def && { cover: 'one' },
  },
  effects: [
    { rule: 'Hidden Engagement', op: 'sptr', w: LC, mode: 'shoot', role: 'att', strat: ['Hidden Engagement'], reroll: 'one', choice: 1 },
    { rule: 'Ambushing Volley', op: 'sptr', w: LC, mode: 'shoot', role: 'att', strat: ['Ambushing Volley'], button: 'Ambushing Volley', own: [{ rules: { devastating: 1 } }] },
    { rule: 'Ambushing Volley', note: 'more Devastating', op: 'spgn', w: 'Meltagun', mode: 'shoot', role: 'att', strat: ['Ambushing Volley'], button: 'Ambushing Volley', own: [{ rules: { devastating: 5 } }] },
    { rule: 'Ambushing Volley', note: 'suppressive', op: 'spst', w: 'Autostubber (suppressive)', mode: 'shoot', role: 'att', strat: ['Ambushing Volley'], button: 'Ambushing Volley', noChange: 1 },
    { rule: 'Weapon Assist', op: 'sptr', w: LC, with: ['splo'], mode: 'shoot', role: 'att', reroll: 'one', choice: 1 },
    { rule: 'Suppressive Fire', op: 'sptr', with: ['spst'], mate: ['spst', { order: 'Engage' }], mode: 'shoot', role: 'def', foe: [{ atk: -1 }], choice: 1 },
    ...both({ rule: 'Suppressive Fire', op: 'sptr', w: GB, with: ['spst'], mate: ['spst', { order: 'Engage' }], foe: [{ atk: -1 }], choice: 1 }),
    { rule: 'Sniper Overwatch', op: 'sptr', w: 'Sniper Overwatch', mode: 'shoot', role: 'att', equip: 'Sniper Overwatch', weapon: 1 },
    { rule: 'Tvid-feed Triangulation', op: 'sptr', w: LC, mode: 'shoot', role: 'att', equip: 'Tvid-feed Triangulation', c: { obscured: 1 }, own: [{ noObscured: 1 }], choice: 1 },
    { rule: 'Advanced Camouflage', op: 'sptr', mode: 'shoot', role: 'def', equip: 'Advanced Camouflage', tok: { spac: 1 }, order: 'Conceal', c: FULL, foeRule: ['seek', 'seekLight'], own: [{ hide: 1 }] },
    { rule: 'Grenadier', op: 'spgr', w: 'Krak grenade', grenade: 1, mode: 'shoot', role: 'att', own: [{ hit: -1 }] },
  ],
  moves: {
    idle: ['spbe'],
    not: { 'Load Weapon': ['chg', 'dash', 'sht'] },
    unique: (x, n) => (x.counter && n === 'Load Weapon' ? 'not when counteracting' : undefined),
  },
  text: {
    'Prepared Killzone': 'one more option of equipment in the setup',
    'Pre-Deploy': 'set-up on the table',
    'Scout Terrain': 'movement on terrain, named in the activation',
  },
  tokens: {
    'Coolheaded token': 'Cool-Headed',
    'Patience token': '=used up is counted by the app: once per Turning Point',
  },
  stories: H => {
    const { st, text, acts, own, aim, roll, shoot, cast, go, kill, gmb, abt, can, why, ap, tok, gf, left, aplOf, ploy, ployNo, say, through, fdice, firstStrike, strikes, done, stop, rd } = require('../tale.cjs')(H),
      { gam, btn, first } = H;
    const pts = async s => ((await gf(s, 'spF')) || [0])[0];
    return [
      ['spectre.interrupt', 'Elite Fieldcraft: once per activation, each operative once per Turning Point. Cool-Headed: 0 points for a Trooper once. Sharp Reactions: against a Conceal order. Issue Mission: an expended operative', async s => {
        await s.meet([ME, 'sptr'], [AoD, 'iw'], { with: ['spse', 'spgn'], put: [{ game: { spF: [2, 0] } }] });
        await s.run('cp', [6, 6]);
        await s.run('activate', s.b, 'Conceal');
        await s.run('near', 0);
        await s.run('act', 'rep', 0, 0);
        s.is(await can(s, 'abt', 'spin'), false, 'against a Conceal order');
        s.is(await ploy(s, 0, 'Sharp Reactions'), '', 'Sharp Reactions');
        await abt(s, 'spin', s.a);
        s.is(await pts(s), 2, 'points after a Trooper');
        await stop(s);
        s.is(await can(s, 'abt', 'spin'), false, 'twice in one activation');
        await s.run('end');
        const c = await own(s, 'spse'),
          g = await own(s, 'spgn');
        await go(s, g);
        await s.run('end');
        await go(s, c);
        await cast(s, 'Issue Mission', g);
        s.is(await tok(s, g, 'spim'), 1, 'token Issue Mission');
        await s.run('end');
        const b = (await st(s)).ops[1].filter(o => o.id !== s.b && !o.dead)[0].id;
        await go(s, b);
        await s.run('act', 'rep', 0, 0);
        s.is(await can(s, 'abt', 'spin', `[data-v="${s.a}"]`), false, 'the same operative again');
        await abt(s, 'spin', g);
        s.is(await pts(s), 1, 'points after the Gunner');
      }],
      ['spectre.moves', 'Disappear: a free Reposition, then not again. Dodge: Fall Back for 1 less AP. Silent Killers: Charge with a Conceal order, 3 more damage once', async s => {
        await first(s, [ME, 'sptr'], [AoD, 'iw']);
        await s.run('cp', [6, 6]);
        s.is(await ploy(s, 0, 'Disappear'), '', 'Disappear');
        await say(s, s.a);
        await s.run('go', 'fire', 1, {});
        await s.run('activate', s.a, 'Conceal');
        await s.run('near', 0);
        s.ok(await why(s, 'rep'), 'Reposition after Disappear');
        const f = (await acts(s)).fb[1];
        s.is(await ploy(s, 0, 'Dodge'), '', 'Dodge');
        s.is((await acts(s)).fb[1], f - 1, 'AP of Fall Back');
        s.ok(await why(s, 'chg'), 'Charge with a Conceal order');
        s.is(await ploy(s, 0, 'Silent Killers'), '', 'Silent Killers');
        s.is(await why(s, 'chg'), '', 'Charge with Silent Killers');
        await s.run('act', 'chg', 0, 0);
        const w = await left(s, s.b);
        await aim(s, GB, 'fgt');
        await s.run('tick', 'Silent Killers');
        await fdice(s, [6, 6, 1], [1, 1, 1, 1]);
        await strikes(s);
        s.is(await left(s, s.b), w - 6, 'wounds after one strike with 3 + 3');
      }],
      ['spectre.patience', 'Patience: skips an activation, not before the first one of the opponent. Relentless for the last operative', async s => {
        await s.meet([ME, 'sptr'], [AoD, 'iw'], { ploys: [['Patience'], []] });
        s.is(await can(s, 'sppa'), false, 'before the first activation of the opponent');
        await go(s, s.b);
        await s.run('end');
        await btn(s, 'sppa');
        s.is((await st(s)).turn, 1, 'whose turn');
        const b = (await st(s)).ops[1].filter(o => o.id !== s.b && !o.dead)[0].id;
        await go(s, b);
        await s.run('end');
        s.is(await can(s, 'sppa'), false, 'a second time');
      }],
      ['spectre.last', 'Patience: Relentless for the last operative that is activated', async s => {
        await s.meet([ME, 'sptr'], [AoD, 'iw'], { ploys: [['Patience'], []] });
        for (const o of (await st(s)).ops[0]) if (o.id !== s.a) await s.run('put', o.id, { ready: 0 });
        await go(s, s.a);
        await aim(s, LC);
        await roll(s, [1, 2, 3, 3]);
        s.ok(/Patience|Relentless/.test(await text(s)), 'Relentless');
      }],
      ['spectre.loader', 'Load Weapon: a free Shoot action, not together with Charge, Dash or Shoot. Weapons Team: Heavy (Dash only) for the missile launcher. Signal: +1 APL', async s => {
        await s.meet([ME, 'splo'], [AoD, 'iw'], { with: ['sphg', 'spvo', 'spbe'] });
        const h = await own(s, 'sphg');
        await go(s, s.a);
        await cast(s, 'Load Weapon', h);
        s.ok(/free Shoot/.test(await text(s)), 'free Shoot action');
        await stop(s);
        s.ok((await Promise.all([why(s, 'sht')])).every(Boolean) && (await why(s, 'dash')), 'Shoot and Dash after Load Weapon');
        await s.run('end');
        await go(s, await own(s, 'spvo'));
        await s.run('act', 'unique:Signal', 0, 0);
        s.is((await s.run('targets')).includes(await own(s, 'spbe')), false, 'the Beacon can be selected');
        await s.run('target', h);
        s.is(await aplOf(s, h), 3, 'APL after Signal');
        await s.run('end');
        await go(s, h);
        await abt(s, 'spwt');
        await s.run('act', 'dash', 0, 0);
        s.is(await why(s, 'sht'), '', 'Shoot after a Dash');
        await s.run('act', 'sht', 1, 0);
        s.is(await s.run('arm', 0, 'Missile launcher (krak)').then(() => 1, () => 0), 1, 'missile launcher after a Dash');
      }],
      ['spectre.beacon', 'Expendable: the Vox-Relay Beacon can only perform Signal, it cannot counteract', async s => {
        await s.meet([ME, 'spbe'], [AoD, 'iw'], { with: ['sptr'] });
        await go(s, s.a);
        const l = Object.entries(await acts(s)).filter(([k, x]) => !x[2] && k !== 'free').map(([k]) => k);
        s.is(l, ['unique:Signal'], 'possible actions');
        await cast(s, 'Signal', await own(s, 'sptr'));
        s.is(await aplOf(s, await own(s, 'sptr')), 3, 'APL');
        await s.run('end');
        s.ok(!(await s.run('counter', s.a)), 'it counteracts');
      }],
      ['spectre.medic', 'Medic! and Medikit: 2D3 wounds, not for an operative saved by Medic! in this Turning Point', async s => {
        await s.meet([ME, 'sptr'], [AoD, 'iw'], { with: ['spme', 'spgn'] });
        const m = await own(s, 'spme'),
          g = await own(s, 'spgn');
        await kill(s, s.a);
        await btn(s, 'pend');
        s.is([(await s.op(s.a)).w, await aplOf(s, s.a), await aplOf(s, m)], [1, 1, 1], 'wounds, APL of both');
        await stop(s).catch(() => 0);
        await s.run('put', g, { w: 2 });
        await go(s, m);
        await s.run('act', 'unique:Medikit', 0, 0);
        s.is([(await s.run('targets')).includes(s.a), (await s.run('targets')).includes(g)], [false, true], 'the saved one, another one');
        await s.run('target', g);
        await s.run('d3', 4);
        s.is([await left(s, g), await ap(s)], [6, 0], 'wounds after 2D3 = 4, AP');
      }],
      ['spectre.mine', 'Melta Mine: carried by the Grenadier, a free Dash after Place Marker. Proximity Mine: 2D6+3 damage once', async s => {
        await s.meet([ME, 'spgr'], [AoD, 'iw'], {});
        await go(s, s.a);
        await s.run('act', 'place', 0, 0);
        s.is((await acts(s)).dash[1], 0, 'AP of the Dash');
        await s.run('end');
        await go(s, s.b);
        await s.run('act', 'rep', 0, 0);
        const w = await left(s, s.b);
        await btn(s, 'hwm');
        await s.run('d3', 4);
        s.is(w - (await left(s, s.b)), 7, 'damage with 2D6 = 4');
        s.is(await can(s, 'hwm'), false, 'a second time');
      }],
      ['spectre.flare', 'Starshell Flare: a free Stun Grenade action, not again after an APL stat was changed. Fieldcraft points: 2 with the Vox-Operator', async s => {
        await first(s, [ME, 'spvo'], [AoD, 'iw'], { equip: [['Starshell Flare']] });
        const n = await aplOf(s, s.b);
        await gmb(s, 'spsf');
        await say(s, s.b);
        await say(s, 'y');
        await done(s).catch(() => 0);
        s.is(await aplOf(s, s.b), n - 1, 'APL');
        await gam(s, 0, 2);
        s.is(await can(s, 'gmb', 'spsf'), false, 'in the next Turning Point');
      }],
      ['spectre.defence', 'Prepared Defence: ready or with a Conceal order, blocks can block two successes', async s => {
        await s.meet([ME, 'sptr'], [AoD, 'aiw'], {});
        await s.run('cp', [6, 6]);
        await s.run('activate', s.b, 'Engage');
        await s.run('near', 1);
        await aim(s, 'Chainsword', 'fgt', s.a);
        await fdice(s, [4, 4, 1, 1, 1], [5, 1, 1]);
        for (let i = 0; i < 6 && (await ployNo(s, 0, 'Prepared Defence')); i++) await s.run('next');
        s.is(await ploy(s, 0, 'Prepared Defence'), '', 'ploy');
        s.ok(await s.run('tick', 'Prepared Defence', 'b'), 'selection of the effect');
      }],
      ['spectre.camouflage', 'Advanced Camouflage: 1AP action, until its next activation', async s => {
        await s.meet([ME, 'sptr'], [AoD, 'iw'], { equip: [['Advanced Camouflage']] });
        await go(s, s.a);
        await cast(s, 'Advanced Camouflage');
        s.is([await tok(s, s.a, 'spac'), await ap(s)], [1, 1], 'token, AP');
      }],
    ];
  },
});

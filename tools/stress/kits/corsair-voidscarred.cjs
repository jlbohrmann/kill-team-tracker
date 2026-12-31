/* Corsair Voidscarred: written from the official rules. Fields: effects.cjs, coverage.cjs, parts/status.cjs */
const AoD = 'angel-of-death',
  ME = 'corsair-voidscarred',
  SR = 'Shuriken rifle',
  PW = 'Power weapon',
  LR = /^(Shuriken|Ranger long) rifle/;
module.exports = ({ both }) => ({
  name: 'Corsair Voidscarred',
  always: {
    'Faolchú’s Bond': x => x.op === 'cvkh' && x.fight && x.def && x.ready && { firstResolve: 1 },
    Rifles: x => x.shoot && !x.def && LR.test(x.w.n) && !(x.acts || []).some(a => /^(rep|chg|fb)$/.test(a)) && { rules: { accurate: 1 } },
    'Camo Cloak': x => x.op === 'cvfd' && x.shoot && x.def && { noSaturate: 1, cover: 'one' },
    'Bladed Stance': x => x.op === 'cvku' && x.fight && { blockFirst: 1 },
  },
  effects: [
    { rule: 'Rifles', op: 'cvwa', w: SR, mode: 'shoot', role: 'att', own: [{ rules: { accurate: 1 } }], extra: 'ALWAYS' },
    { rule: 'Rifles', note: 'after a Reposition', op: 'cvwa', w: SR, mode: 'shoot', role: 'att', act: ['rep'], noChange: 1 },
    { rule: 'Piratical Profiteers', op: 'cvwa', w: SR, mode: 'shoot', role: 'att', strat: ['Piratical Profiteers'], reroll: 'one', choice: 1 },
    ...both({ rule: 'Piratical Profiteers', op: 'cvwa', w: PW, strat: ['Piratical Profiteers'], reroll: 'one', choice: 1 }),
    { rule: 'Mobile Engagement', op: 'cvwa', mode: 'shoot', role: 'def', strat: ['Mobile Engagement'], moved: 1, reroll: 'one', dice: 'd' },
    { rule: 'Mobile Engagement', note: 'has not moved', op: 'cvwa', mode: 'shoot', role: 'def', strat: ['Mobile Engagement'], reroll: 'none', dice: 'd' },
    { rule: 'Outcasts', op: 'cvwa', w: SR, mode: 'shoot', role: 'att', strat: ['Outcasts'], own: [{ rules: { punishing: 1 } }], choice: 1 },
    ...both({ rule: 'Outcasts', op: 'cvwa', w: PW, strat: ['Outcasts'], own: [{ rules: { punishing: 1 } }], choice: 1 }),
    { rule: 'Contemptuous Adventurer', op: 'cvwa', w: SR, mode: 'shoot', role: 'att', fire: ['Contemptuous Adventurer'], reroll: 'any' },
    { rule: 'Contemptuous Adventurer', op: 'cvwa', w: PW, mode: 'fight', role: 'att', fire: ['Contemptuous Adventurer'], reroll: 'any' },
    { rule: 'Diuturnal Mantles', note: 'Blast', op: 'cvwa', mode: 'shoot', role: 'def', equip: 'Diuturnal Mantles', foeRule: ['blast'], reroll: 'one', dice: 'd' },
    { rule: 'Diuturnal Mantles', note: 'Torrent', op: 'cvwa', mode: 'shoot', role: 'def', equip: 'Diuturnal Mantles', foeRule: ['torrent'], reroll: 'one', dice: 'd' },
    { rule: 'Diuturnal Mantles', note: 'another weapon', op: 'cvwa', mode: 'shoot', role: 'def', equip: 'Diuturnal Mantles', foeNot: ['torrent', 'blast'], reroll: 'none', dice: 'd' },
    { rule: 'Mistfield', op: 'cvwa', mode: 'shoot', role: 'def', equip: 'Mistfield', foeRule: ['piercing'], own: [{ piercing: -1 }], choice: 1 },
  ],
  moves: {
    /* one free Dash; the Felarch: any 1AP action instead (x.free = it has had one) */
    cost: (x, k) => (x.counter ? null : x.op.k === 'cvfe' ? (k !== 'fb' && !x.free ? 0 : null) : k === 'dash' ? 0 : null),
    not: { 'Pistol Barrage': ['sht'] },
    /* Blademaster: Dash after a Charge */
    may: (x, k) => (x.op.k === 'cvku' && k === 'dash' && !x.counter && x.done.includes('chg') && !x.done.includes('dash') && !x.done.includes('fb') && !x.heavy ? '' : undefined),
    loud: ['Pistol Barrage'],
    barrage: ['Pistol Barrage'],
  },
  text: {},
  tokens: {
    'Faolchú\'s Bond token': '=used up is counted by the app: once per Turning Point',
  },
  stories: H => {
    const { st, text, acts, own, aim, roll, shoot, cast, go, kill, gmb, abt, can, why, ap, tok, gf, of: field, left, aplOf, ploy, ployNo, pend, who, say, through, strikes, fight, fdice, besides, engage, open } = require('../tale.cjs')(H),
      { gam, btn, first } = H;
    return [
      ['voidscarred.dash', 'Aeldari Raiders: a free Dash. Veteran Raider: the first 1AP action of the Felarch is free instead', async s => {
        await s.meet([ME, 'cvwa'], [AoD, 'iw'], {});
        await go(s, s.a);
        await s.run('act', 'dash', 0, 0);
        s.is(await ap(s), 0, 'AP after a Dash');
        await s.run('act', 'rep', 0, 0);
        s.is(await ap(s), 1, 'AP after a Reposition');
        await s.run('end');
        await go(s, await own(s, 'cvfe'));
        await s.run('act', 'rep', 0, 0);
        s.is(await ap(s), 0, 'AP of the Felarch after its first action');
        await s.run('act', 'dash', 0, 0);
        s.is(await ap(s), 1, 'AP of the Felarch after its second action');
      }],
      ['voidscarred.plunderers', 'Plunderers: up to D3 operatives with a free Dash, not in the first Turning Point; no Dash in their activation', async s => {
        await first(s, [ME, 'cvwa'], [AoD, 'iw']);
        s.ok(await ployNo(s, 0, 'Plunderers'), 'in the first Turning Point');
        await gam(s, 0, 2);
        await s.run('cp', [6, 6]);
        s.is(await ploy(s, 0, 'Plunderers'), '', 'Plunderers');
        await pend(s, '1');
        await say(s, s.a);
        await s.run('go', 'fire', 2, { skip: 1 });
        await go(s, s.a);
        s.ok(/Plunderers/.test(await why(s, 'dash')), 'Dash in its activation');
      }],
      ['voidscarred.fallback', 'Capricious Flight: Fall Back for 1AP. Light Fingers: Pick Up Marker near an enemy operative. Prowling Raiders: both for 0CP with a Warrior', async s => {
        await s.meet([ME, 'cvwa'], [AoD, 'iw'], {});
        const c = (await st(s)).cp[0];
        await s.run('activate', s.a, 'Engage');
        await s.run('near', 1);
        s.is([await ploy(s, 0, 'Light Fingers'), await ploy(s, 0, 'Capricious Flight')], ['', ''], 'ploys');
        s.is((await st(s)).cp[0], c, 'CP');
        s.is([await why(s, 'pick'), await why(s, 'mis'), (await acts(s)).fb[1]], ['', '', 1], 'Pick Up Marker, mission action, AP of Fall Back');
        await s.run('act', 'fb', 0, 1);
        s.is(await ap(s), 1, 'AP after Fall Back');
      }],
      ['voidscarred.contempt', 'Contemptuous Adventurer: only for the first operative of the Turning Point. Opportunistic Fighters: 2D3 damage per operative when an enemy operative falls back', async s => {
        await s.meet([ME, 'cvwa'], [AoD, 'iw'], {});
        await s.run('cp', [6, 6]);
        await go(s, await own(s, 'cvfe'));
        await s.run('end');
        await go(s, s.a);
        s.ok(await ployNo(s, 0, 'Contemptuous Adventurer'), 'for the second operative');
        await s.run('end');
        await s.run('activate', s.b, 'Engage');
        await s.run('near', 1);
        await s.run('act', 'fb', 0, 1);
        s.is(await ploy(s, 0, 'Opportunistic Fighters'), '', 'Opportunistic Fighters');
        await pend(s, '2');
        const w = await left(s, s.b);
        await s.run('d3', 7);
        s.is(await left(s, s.b), w - 7, 'wounds after 4D3 = 7');
      }],
      ['voidscarred.charts', 'Star Charts: D3 higher than the Turning Point gives 1CP, then used up. Erudite Hunter: Reposition or Charge after a move of the enemy operative', async s => {
        await first(s, [ME, 'cvkh'], [AoD, 'iw'], { equip: [['Star Charts']] });
        const c = (await st(s)).cp[0];
        await gmb(s, 'cvst');
        await gmb(s, 'cvst', undefined, 2).catch(() => 0);
        s.is((await st(s)).cp[0], c + 1, 'CP after a 2');
        s.is(await can(s, 'gmb', 'cvst'), false, 'a second time');
        await gam(s, 0, 2);
        await gmb(s, 'cveh', s.b).catch(async () => (await gmb(s, 'cveh'), gmb(s, 'cveh', s.b)));
        await s.run('go', 'fire', 2, { skip: 1 });
        await go(s, s.b);
        await s.run('act', 'rep', 0, 0);
        await abt(s, 'cveh');
        await engage(s, 0);
        s.is((await open(s)).filter(k => k !== 'free'), ['chg', 'rep'], 'free actions');
      }],
      ['voidscarred.onestep', 'One Step Ahead: a D6 higher than the APL stat: free Shoot or Fight, then -1 APL until the end of its next activation, once per battle', async s => {
        await s.meet([ME, 'cvfe'], [AoD, 'iw'], {});
        await s.run('put', s.a, { order: 'Engage' });
        await go(s, s.b);
        await s.run('act', 'rep', 0, 0);
        await abt(s, 'cvos');
        await abt(s, 'cvos', undefined, 5).catch(() => 0);
        await engage(s, 0);
        s.is((await open(s)).filter(k => !/^(free|door|fgt)$/.test(k)), ['sht'], 'free actions, no enemy operative near');
        await aim(s, 'Shuriken rifle');
        await shoot(s, [1, 1, 1, 1], [1, 1, 1]);
        s.is(await aplOf(s, s.a), 1, 'APL of the Felarch');
      }],
      ['voidscarred.weaver', 'Soul Heal 2D3, Soul Channel +1 APL for another operative. Runes of Guidance: 3" more once per Turning Point', async s => {
        await s.meet([ME, 'cvsw'], [AoD, 'iw'], { equip: [['Runes of Guidance']], with: ['cvwa'] });
        const w = await own(s, 'cvwa');
        await s.run('put', w, { w: 2 });
        await go(s, s.a);
        await abt(s, 'cvrg');
        s.is(await can(s, 'abt', 'cvrg'), false, 'Runes of Guidance a second time');
        await cast(s, 'Soul Channel', w);
        s.is(await aplOf(s, w), 3, 'APL');
        await cast(s, 'Soul Heal', w);
        await s.run('d3', 5);
        s.is(await left(s, w), 7, 'wounds');
      }],
      ['voidscarred.seeker', 'Warding Shield: the first normal success with damage is ignored. Warp Fold: two operatives swap; if one has moved, the other cannot Charge, Fall Back or Reposition', async s => {
        await s.meet([ME, 'cvws'], [AoD, 'iw'], { with: ['cvwa', 'cvfe'] });
        const w = await own(s, 'cvwa'),
          f = await own(s, 'cvfe');
        await go(s, f);
        await s.run('act', 'rep', 0, 0);
        await s.run('end');
        await go(s, s.a);
        await cast(s, 'Warding Shield', w);
        await s.run('act', 'unique:Warp Fold', 0, 0);
        await say(s, f);
        await say(s, w);
        await btn(s, 'pendx').catch(() => 0);
        await s.run('end');
        await go(s, w);
        s.ok(/Warp Fold/.test(await why(s, 'rep')) && /Warp Fold/.test(await why(s, 'chg')), 'Reposition and Charge after Warp Fold');
        s.is(await why(s, 'dash'), '', 'Dash');
        await s.run('end');
        await go(s, s.b);
        await aim(s, 'Bolt rifle', 'sht', w);
        await roll(s, [4, 4, 1, 1]);
        await s.run('dice', [1, 1, 1]);
        for (let i = 0; i < 5 && !(await can(s, 'cvwd')); i++) await s.run('next');
        await btn(s, 'cvwd');
        await through(s);
        s.is(await left(s, w), 8 - 4 - 3, 'wounds: one critical (Severe), one of two normal successes');
        await s.run('end');
        s.is((await gf(s, 'lst'))[0].cvsh, undefined, 'the shield is used up');
      }],
      ['voidscarred.duellist', 'Pistol Barrage: 1AP for a shot with each pistol, not with Conceal and not after Shoot. Quick on the Trigger: Shoot within control range', async s => {
        await s.meet([ME, 'cvsd'], [AoD, 'iw'], {});
        await s.run('activate', s.a, 'Engage');
        await s.run('near', 1);
        s.is(await why(s, 'sht'), '', 'Shoot within control range');
        await s.run('act', 'unique:Pistol Barrage', 0, 0);
        s.is(await ap(s), 1, 'AP');
        await aim(s, 'Fusion pistol');
        await shoot(s, [1, 1, 1, 1], [1, 1, 1]);
        await s.run('act', 'sht', 1, 0);
        const l = (await s.run('controls', '.', '#step')).filter(x => x.act === 'd-wp' && !x.off).map(x => x.text).join('|');
        s.ok(/Shuriken/.test(l) && !/Fusion/.test(l), 'weapons of the second shot: ' + l);
        await s.run('arm', 0, 'Shuriken pistol');
        if ((await s.run('aims')).includes(s.b)) await s.run('pickTarget', s.b);
        await shoot(s, [1, 1, 1, 1], [1, 1, 1]);
        s.is(await ap(s), 1, 'AP after both shots');
        s.ok(await why(s, 'sht'), 'a third Shoot action');
      }],
      ['voidscarred.melee', 'Blademaster: Dash after a Charge. Faolchú’s Bond: the ready Kurnite Hunter resolves first when it retaliates, once per Turning Point', async s => {
        await s.meet([ME, 'cvku'], [AoD, 'aiw'], { with: ['cvkh'], tactics: [[], ['Aggressive', 'Resolute']] });
        const k = await own(s, 'cvkh');
        await go(s, s.a);
        await s.run('act', 'chg', 0, 0);
        s.is(await why(s, 'dash'), '', 'Dash after a Charge');
        await s.run('end').catch(() => 0);
        await go(s, s.b);
        for (const n of [1, 0]) {
          await aim(s, 'Chainsword', 'fgt', k);
          await fdice(s, [4, 1, 1, 1, 1], [4, 1, 1, 1]);
          for (let j = 0; j < 8 && !(await s.run('count', '#step .fuse button')); j++) await s.run('next');
          s.is(/2 is up/.test(await text(s)), !!n, n ? 'the Hunter resolves first' : 'the second time in this Turning Point');
          await strikes(s);
        }
      }],
      ['voidscarred.runner', 'Blink Pack: warp jump. Slicing Attack: D3+2 damage after a Reposition', async s => {
        await s.meet([ME, 'cvsr'], [AoD, 'iw'], {});
        await go(s, s.a);
        s.ok(/Blink Pack/.test(await text(s)), 'Blink Pack is not named');
        await s.run('act', 'rep', 0, 0);
        await abt(s, 'cvsl');
        await who(s, s.b);
        const w = await left(s, s.b);
        await s.run('d3', 2);
        s.is(await left(s, s.b), w - 4, 'wounds after D3+2 = 4');
        s.is(await can(s, 'abt', 'cvsl'), false, 'a second time');
      }],
    ];
  },
});

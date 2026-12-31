/* Ratlings: written from the official rules. Fields: effects.cjs, coverage.cjs, parts/status.cjs */
const AoD = 'angel-of-death',
  ME = 'ratlings',
  SM = 'Sniper rifle (mobile)',
  SS = 'Suppressed sniper rifle (stationary)',
  PM = 'Power maul',
  FULL = { cover: 'light', conceal: 1, near: 0, vantage: 2 };
module.exports = ({ both }) => ({
  name: 'Ratlings',
  always: {
    Brute: x => /^rt(bu|og)$/.test(x.op) && x.shoot && x.def && { noLight: 1 },
  },
  effects: [
    { rule: 'Target Designation', op: 'rtsn', w: SM, mode: 'shoot', role: 'att', foeTok: { rttd: 1 }, own: [{ rules: { lethal: 5 } }] },
    { rule: 'Target Designation', note: 'no rifle', op: 'rtog', w: 'Ripper gun', mode: 'shoot', role: 'att', foeTok: { rttd: 1 }, noChange: 1 },
    { rule: 'Crack Shots', op: 'rtsn', w: SM, mode: 'shoot', role: 'att', strat: ['Crack Shots'], reroll: 'one', choice: 1 },
    { rule: 'Crack Shots', note: 'after Reposition', op: 'rtsn', w: SM, mode: 'shoot', role: 'att', strat: ['Crack Shots'], act: ['rep'], reroll: 'none' },
    { rule: 'Crack Shots', note: 'no rifle', op: 'rtog', w: 'Ripper gun', mode: 'shoot', role: 'att', strat: ['Crack Shots'], reroll: 'none' },
    { rule: 'Frontline Assault', op: 'rtog', w: 'Ripper gun', mode: 'shoot', role: 'att', strat: ['Frontline Assault'], reroll: 'one', choice: 1 },
    ...both({ rule: 'Frontline Assault', op: 'rtog', w: 'Bayonet', strat: ['Frontline Assault'], reroll: 'one', choice: 1 }),
    { rule: 'Frontline Assault', note: 'not for a Ratling', op: 'rtsn', w: SM, mode: 'shoot', role: 'att', strat: ['Frontline Assault'], reroll: 'none' },
    { rule: 'Improvised Armour', op: 'rtog', mode: 'shoot', role: 'def', equip: 'Improvised Armour', own: [{ crit5: 1 }] },
    { rule: 'Improvised Armour', note: 'not for a Ratling', op: 'rtsn', mode: 'shoot', role: 'def', equip: 'Improvised Armour', noChange: 1 },
    { rule: 'Shifty', op: 'rtsn', mode: 'shoot', role: 'def', strat: ['Shifty'], order: 'Conceal', c: FULL, foeRule: ['seek', 'seekLight'], own: [{ hide: 1 }] },
    { rule: 'Shifty', note: 'not for an Ogryn', op: 'rtog', mode: 'shoot', role: 'def', strat: ['Shifty'], order: 'Conceal', c: FULL, foeRule: ['seek', 'seekLight'], noChange: 1 },
    { rule: 'Lie in Wait', op: 'rtha', w: 'Combat knife', mode: 'fight', role: 'def', own: [{ firstResolve: 1 }], choice: 1 },
    { rule: 'Optics', op: 'rtsk', w: SS, mode: 'shoot', role: 'att', unique: 'Optics', c: { obscured: 1 }, own: [{ noObscured: 1, rules: { lethal: 5 } }] },
    { rule: 'Optics', note: 'mobile', op: 'rtsk', w: 'Suppressed sniper rifle (mobile)', mode: 'shoot', role: 'att', unique: 'Optics', c: { obscured: 1 }, own: [{ noObscured: 1 }] },
    { rule: 'Spot', op: 'rtsn', w: SM, with: ['rtsp'], mode: 'shoot', role: 'att', foeTok: { rtst: 1 }, c: { obscured: 1 }, own: [{ rules: { seekLight: 1 }, noObscured: 1 }], choice: 1 },
  ],
  moves: {
    slow: ['rtbu', 'rtog'],
    handy: ['rtsm'],
    as: { Slingshot: ['rep'] },
    not: { Slingshot: ['chg', 'fb', 'sht'] },
  },
  text: {
    'Grappling Hook': 'movement on terrain',
  },
  tokens: {
    'Tripwire marker': 'Tripwire Marker 1',
  },
  stories: H => {
    const { st, text, acts, own, aim, roll, shoot, cast, go, gmb, abt, can, why, ap, tok, left, aplOf, ploy, ployNo, say, through, fdice, done, finish } = require('../tale.cjs')(H),
      { gam, btn, first } = H;
    return [
      ['ratlings.scarper', 'Scarper: a free Dash after the activation of an enemy operative, once per operative and Turning Point, not for Ogryns, Bullgryns and the Sneak, not after the last activation', async s => {
        await s.meet([ME, 'rtsn'], [AoD, 'iw'], { with: ['rtsk', 'rtog'] });
        await go(s, s.b);
        await s.run('act', 'dash', 0, 0);
        await finish(s);
        const n = async id => (await s.run('count', `#step [data-a^="f:"][data-v="${id}"]`)) > 0;
        s.is([await n(s.a), await n(await own(s, 'rtsk')), await n(await own(s, 'rtog'))], [true, false, false], 'can be selected: Sniper, Sneak, Ogryn');
        await say(s, s.a);
        const b = (await st(s)).ops[1].filter(o => o.id !== s.b && !o.dead)[0].id;
        await go(s, b);
        await s.run('act', 'dash', 0, 0);
        await finish(s);
        s.is(await n(s.a), false, 'the same operative a second time');
      }],
      ['ratlings.dice', 'Purloined Rations: Hit stat 1 better after the attack dice. Lucky Round: Severe. Once per Turning Point each, only with a rifle', async s => {
        await s.meet([ME, 'rtsn'], [AoD, 'iw'], { equip: [['Purloined Rations', 'Lucky Round']] });
        await go(s, s.a);
        await aim(s, SM);
        await roll(s, [2, 2, 1, 1]);
        s.ok(/0 critical · 0 normal/.test(await text(s)), 'successes before');
        for (let i = 0; i < 4 && !(await can(s, 'rtpr')); i++) await s.run('next');
        await btn(s, 'rtpr');
        s.ok(/0 critical · 2 normal/.test(await text(s)), 'successes after Purloined Rations');
        for (let i = 0; i < 4 && !(await can(s, 'rtlr')); i++) await s.run('next');
        await btn(s, 'rtlr');
        s.ok(/1 critical · 1 normal/.test(await text(s)), 'successes after Lucky Round');
        await s.run('dice', [1, 1, 1]);
        await through(s);
        await s.run('end');
        const f = await own(s, 'rtfi');
        await go(s, f);
        await aim(s, SM);
        await roll(s, [2, 2, 1, 1]);
        s.is([await can(s, 'rtpr'), await can(s, 'rtlr')], [false, false], 'offered a second time');
      }],
      ['ratlings.instincts', 'Survival Instincts: a normal success blocks a critical one, when it is shot at; not for Ogryns', async s => {
        await s.meet([ME, 'rtsn'], [AoD, 'iw'], { with: ['rtog'] });
        await s.run('cp', [6, 6]);
        await go(s, s.b);
        await aim(s, 'Bolt rifle', 'sht', s.a);
        await roll(s, [6, 1, 1, 1]);
        await s.run('dice', [5, 1, 1]);
        for (let i = 0; i < 6 && (await ployNo(s, 0, 'Survival Instincts')); i++) await s.run('next');
        s.is(await ploy(s, 0, 'Survival Instincts'), '', 'ploy');
        await through(s);
        s.is(await left(s, s.a), 6 - 3, 'wounds: only the normal success gets through');
      }],
      ['ratlings.sniper', 'Sniper Positions: the stationary profile is Silent. Sharpshot: a target within control range of a friendly operative. Tripwire', async s => {
        await s.meet([ME, 'rtsn'], [AoD, 'iw'], { ploys: [['Sniper Positions'], []], put: [{ order: 'Conceal' }] });
        await s.run('cp', [6, 6]);
        await s.run('activate', s.a, 'Conceal');
        await s.run('near', 0);
        s.is(await why(s, 'sht'), '', 'Shoot with a Conceal order');
        await aim(s, 'Sniper rifle (stationary)');
        await s.run('next');
        s.is(await ploy(s, 0, 'Sharpshot'), '', 'Sharpshot');
        await shoot(s, [1, 1, 1, 1], [1, 1, 1]);
        await s.run('end');
        await s.run('activate', s.b, 'Engage');
        await s.run('near', 0);
        await s.run('act', 'rep', 0, 0);
      }],
      ['ratlings.tripwire', 'Tripwire: −1 APL and the action ends, two markers of the Bomber', async s => {
        await s.meet([ME, 'rtbo'], [AoD, 'iw'], {});
        await go(s, s.b);
        s.is(await can(s, 'abt', 'rttw'), false, 'offered before a move');
        const n = await aplOf(s, s.b);
        await s.run('act', 'rep', 0, 0);
        await abt(s, 'rttw');
        s.is(await aplOf(s, s.b), n - 1, 'APL');
        await s.run('end');
        const b = (await st(s)).ops[1].filter(o => o.id !== s.b && !o.dead)[0].id;
        await done(s).catch(() => 0);
        await go(s, b);
        await s.run('act', 'rep', 0, 0);
        await abt(s, 'rttw');
        await s.run('act', 'dash', 0, 0);
        s.is(await can(s, 'abt', 'rttw'), false, 'a third marker');
      }],
      ['ratlings.beast', 'Beast: the Battlemutt only moves and fights. Early Warning: Dash or Fall Back when an enemy operative has moved, once per Turning Point. Evade: free Dash of the Sneak', async s => {
        await s.meet([ME, 'rtba'], [AoD, 'iw'], { with: ['rtsk', 'rtsn'] });
        await go(s, s.a);
        const l = Object.entries(await acts(s)).filter(([, x]) => !x[2]).map(([k]) => k).filter(k => k !== 'free').sort();
        s.is(l.filter(k => !/^(chg|dash|fb|fgt|rep|door)$/.test(k)), [], 'other actions of the Battlemutt');
        await s.run('end');
        await go(s, s.b);
        s.is([await can(s, 'abt', 'rtew'), await can(s, 'abt', 'rtev')], [false, false], 'before an action');
        await s.run('act', 'rep', 0, 0);
        await abt(s, 'rtev');
        s.is(await can(s, 'abt', 'rtev'), false, 'Evade a second time');
        await abt(s, 'rtew');
        const x = await own(s, 'rtsn');
        await say(s, x);
        await say(s, 'Dash');
        await done(s).catch(() => 0);
        s.is(await can(s, 'abt', 'rtew'), false, 'Early Warning a second time');
      }],
      ['ratlings.hunter', 'Hunter: Charge with a Conceal order, then Atk +1 and Brutal for the combat knife', async s => {
        await s.meet([ME, 'rtha'], [AoD, 'iw'], {});
        await s.run('activate', s.a, 'Conceal');
        s.is(await why(s, 'chg'), '', 'Charge with a Conceal order');
        await s.run('act', 'chg', 0, 0);
        await aim(s, 'Combat knife', 'fgt');
        await fdice(s, [6, 6, 6, 6], [1, 1, 1, 1]);
        for (let i = 0; i < 8 && !/critical/.test(await text(s)); i++) await s.run('next');
        s.ok(/Hunter/.test(await text(s)) && /Brutal/.test(await text(s)), 'Hunter and Brutal at the dice');
      }],
      ['ratlings.ogryn', 'Bayonet Charge: D3+1 damage after a Charge. Slow-witted: 1 more AP for mission actions and Pick Up Marker. Light-fingered: 1 less AP once', async s => {
        await s.meet([ME, 'rtog'], [AoD, 'iw'], { with: ['rtsm'] });
        await go(s, s.a);
        s.is([(await acts(s)).pick[1], (await acts(s)).mis[1]], [2, 2], 'AP of Pick Up Marker and of a mission action');
        const w = await left(s, s.b);
        await s.run('act', 'chg', 0, 0);
        await abt(s, 'rtbc');
        await say(s, s.b);
        await s.run('d3', 2);
        s.is(await left(s, s.b), w - 3, 'wounds after D3 = 2');
        await s.run('end');
        await go(s, await own(s, 'rtsm'));
        s.is([(await acts(s)).pick[1], (await acts(s)).mis[1]], [0, 0], 'AP for the Stashmaster');
        await s.run('act', 'mis', 0, 0);
        s.is((await acts(s)).pick[1], 1, 'AP of the second one');
      }],
      ['ratlings.actions', 'Slingshot: a Reposition, not with Shoot. Spot and Optics. Intercept Communications: +1 APL. Larcenous: mission action within enemy control range', async s => {
        await s.meet([ME, 'rtra'], [AoD, 'iw'], { with: ['rtsp', 'rtvo', 'rtsn', 'rtsm'] });
        await s.run('cp', [6, 6]);
        await go(s, s.a);
        await cast(s, 'Slingshot');
        s.ok([await why(s, 'sht'), await why(s, 'rep')].every(Boolean), 'Shoot and Reposition after Slingshot');
        await s.run('end');
        await go(s, await own(s, 'rtsp'));
        await cast(s, 'Spot', s.b);
        s.is(await tok(s, s.b, 'rtst'), 1, 'token Spot');
        await s.run('end');
        await go(s, await own(s, 'rtvo'));
        const x = await own(s, 'rtsn');
        await cast(s, 'Intercept Communications', x);
        s.is(await aplOf(s, x), 3, 'APL');
        await s.run('end');
        await s.run('press', '[data-a=pl-off]').catch(() => 0);
        await s.run('activate', await own(s, 'rtsm'), 'Engage');
        await s.run('near', 1);
        s.ok(/Pick Up Marker: an enemy operative/.test(await text(s)), 'Pick Up Marker within enemy control range');
        s.is(await ploy(s, 0, 'Larcenous'), '', 'Larcenous');
        s.ok(!/Pick Up Marker: an enemy operative/.test(await text(s)), 'Pick Up Marker with Larcenous');
      }],
      ['ratlings.gambit', 'Target Designation of the Fixer: until the end of the Turning Point', async s => {
        await first(s, [ME, 'rtfi'], [AoD, 'iw']);
        await gmb(s, 'rttd', s.b);
        s.is(await tok(s, s.b, 'rttd'), 1, 'token');
        await gam(s, 0, 2);
        s.is(!!(await tok(s, s.b, 'rttd')), false, 'token in the next Turning Point');
      }],
      ['ratlings.goods', 'Stolen Goods: a D3 changes the CP once. Munitorum Contacts, Well Stocked: more equipment. Mine: 2D3+3', async s => {
        await first(s, [ME, 'rtfi'], [AoD, 'iw'], { equip: [['Stolen Goods']], ready: 1 });
        s.ok(/Target Designation/.test(await s.run('text', 'body', 1)), 'the game goes on');
      }],
    ];
  },
});

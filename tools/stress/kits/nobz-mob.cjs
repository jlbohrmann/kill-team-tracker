/* Nobz Mob: written from the official rules. Fields: effects.cjs, coverage.cjs, parts/status.cjs */
const AoD = 'angel-of-death',
  ME = 'nobz-mob',
  KS = 'Kustom shoota';
module.exports = ({ both }) => ({
  name: 'Nobz Mob',
  /* Riled: when damage would be inflicted on it or its dice are collected. The Klaw Boss remembers whom it has damaged */
  after: (o, x) => {
    if (!o.dead && !/^nz[bkg]g$/.test(x.op) && x.valid) o.tok.nzri = 1;
    if (x.op === 'nzkl' && x.hurt > 0 && !x.foe.dead) x.foe.tok.nzkw = 1;
  },
  always: {
    'Ammo Runt': x => /^nz[bkg]g$/.test(x.op) && x.shoot && x.def && { hide: 1 },
    'Armoured Up': x => x.op === 'nzha' && (x.def || x.fight) && { enemy: { onlySix: 1 } },
    '’Ard Git': x => x.op === 'nzko' && x.fight && { dmg3: 1 },
    Kustom: x => x.op === 'nznb' && x.fight && x.w.n === 'Kustom choppa' && { rules: { lethal: 5 } }, // the first of the three as long as nothing else was selected
  },
  effects: [
    { rule: 'Dakka! Dakka! Dakka!', op: 'nzki', w: KS, mode: 'shoot', role: 'att', strat: ['Dakka! Dakka! Dakka!'], own: [{ rules: { punishing: 1 } }] },
    ...both({ rule: 'Waaagh!', op: 'nzha', w: '’Uge choppa', strat: ['Waaagh!'], reroll: 'one' }),
    { rule: '’Eavy Armour', op: 'nzki', mode: 'shoot', role: 'def', equip: '’Eavy Armour', own: [{ save: -1 }] },
    { rule: '’Eavy Armour', note: 'Grot', op: 'nzgg', mode: 'shoot', role: 'def', equip: '’Eavy Armour', noChange: 1 },
    { rule: 'Bosspoles', op: 'nzki', w: KS, mode: 'shoot', role: 'att', equip: 'Bosspoles', wounds: 5, own: [{ noWorse: 1 }] },
    { rule: 'Bosspoles', note: 'a Hit stat of 3+ gets worse', op: 'nzki', w: 'Gitstikka', mode: 'fight', role: 'att', equip: 'Bosspoles', wounds: 5, noChange: 1 },
    { rule: 'Bosspoles', note: 'Grot', op: 'nzgg', w: 'Fists', mode: 'fight', role: 'att', equip: 'Bosspoles', wounds: 2, noChange: 1 },
    { rule: 'Mek Speshul', op: 'nzki', w: KS, mode: 'shoot', role: 'att', equip: 'Mek Speshul', own: [{ dmg: 1 }], choice: 1 },
    { rule: 'Mek Speshul', note: 'not the kustom big shoota', op: 'nzki', w: 'Kustom big shoota (focused)', mode: 'shoot', role: 'att', equip: 'Mek Speshul', noChange: 1 },
    { rule: 'Green Menace', op: 'nzki', w: 'Kustom choppa', mode: 'fight', role: 'att', own: [{ again: 1 }], choice: 1 },
  ],
  moves: {
    two: (x, k) => (/^(fgt|sht)$/.test(k) && !/^nz(bg|kg|gg)$/.test(x.op.k) ? 2 : 1),
    as: { Hack: ['fgt'], Klobber: ['fgt'] },
    times: () => ({ Hack: 2, Klobber: 2 }),
    loud: ['Hack', 'Klobber'],
  },
  text: { Sneaky: 'moves through enemy operatives, on the table; the Charge with Conceal and within enemy control range is in the story nobz.grots' },
  tokens: {
    'Burn marker': '=placed and removed in the same action; the app asks for the operatives one after the other',
    'Burn marker': '=no marker needed: the operatives are selected one after the other' },
  stories: H => {
    const { st, text, acts, own, aim, roll, shoot, cast, go, kill, gmb, abt, can, why, ap, tok, gf, left, aplOf, ploy, ployNo, engage, open, pend, who, say, through, fight, strikes, firstStrike, fdice } = require('../tale.cjs')(H),
      { gam } = H;
    return [
      ['nobz.riled', 'Might Makes Right: two Fight actions; a token after an attack, removed with Engage for D6 less damage; Stop Mukkin’ About! gives one', async s => {
        await s.meet([ME, 'nzki'], [AoD, 'iw'], {});
        const n = await own(s, 'nznb');
        await gam(s, 0, 2);
        await gmb(s, 'nzst', n);
        s.is(await tok(s, n, 'nzri'), 1, 'token of the Boss Nob');
        await s.run('go', 'fire', 2, { skip: 1 });
        await go(s, s.a);
        await s.run('act', 'fgt', 0, 1);
        s.is(await why(s, 'fgt'), '', 'a second Fight action');
        await s.run('act', 'fgt', 0, 1);
        s.ok(await why(s, 'fgt'), 'a third Fight action');
        await s.run('end');
        await go(s, s.b);
        await aim(s, 'Bolt rifle', 'sht', s.a);
        await shoot(s, [6, 6, 1, 1], [1, 1, 1]);
        s.is(await tok(s, s.a, 'nzri'), 1, 'token after being shot at');
      }],
      ['nobz.runt', 'Ammo Runt: two Shoot actions near a Grot, one of them with a shoota weapon', async s => {
        await s.meet([ME, 'nzko'], [AoD, 'iw'], {});
        await go(s, s.a);
        await s.run('act', 'sht', 0, 0);
        s.is(await why(s, 'sht'), '', 'a second Shoot action');
        await s.run('act', 'sht', 0, 0);
        s.ok(await why(s, 'sht'), 'a third Shoot action');
      }],
      ['nobz.stuck', 'Get Stuck In: a free Fight, Hack or Klobber for one boss with an Engage order', async s => {
        await s.meet([ME, 'nzha'], [AoD, 'iw'], {});
        await s.run('put', s.a, { mates: 'Engage', order: 'Engage' });
        await gam(s, 0, 2);
        await s.run('cp', [6, 6]);
        s.is(await ploy(s, 0, 'Get Stuck In'), '', 'ploy');
        s.is(await s.run('count', `#step [data-id="${await own(s, 'nzbg')}"][data-a="f:pend"]`), 0, 'a Grot can be selected');
        await say(s, s.a);
        const t = await text(s);
        s.ok(/Hack/.test(t) && /Fight/.test(t) && !/Klobber/.test(t), 'selection for the Hacka Boss: Fight or Hack');
      }],
      ['nobz.hack', 'Hack: 2D3 for each other operative within 2"; Klobber: D3 and −1 APL; both count as Fight actions and need an Engage order', async s => {
        await s.meet([ME, 'nzha'], [AoD, 'iw'], { with: ['nzko'] });
        await go(s, s.a, 'Conceal');
        s.ok(await why(s, 'unique:Hack'), 'Hack with a Conceal order');
        await s.run('end');
        await go(s, s.a);
        const w = await left(s, s.b);
        await s.run('act', 'unique:Hack', 0, 1);
        await who(s, s.b);
        await s.run('d3', 5);
        s.is(await left(s, s.b), w - 5, 'wounds after 2D3 = 5');
        await s.run('act', 'fgt', 0, 1);
        s.ok((await why(s, 'fgt')) && (await why(s, 'unique:Hack')), 'three of Fight and Hack in one activation');
        await s.run('end');
        const k = await own(s, 'nzko');
        await go(s, k);
        const a0 = await aplOf(s, s.b);
        await s.run('act', 'unique:Klobber', 0, 1);
        if (await s.run('count', `#step [data-a="f:pend"][data-id="${s.b}"]`)) await who(s, s.b);
        await s.run('d3', 1);
        s.is([await left(s, s.b), await aplOf(s, s.b)], [w - 6, a0 - 1], 'wounds and APL after Klobber');
        s.is([(await why(s, 'dash')), await why(s, 'rep')], ['', ''], 'Dash and Reposition with only klobbered enemy operatives');
        await s.run('end');
        await go(s, s.b);
        await s.run('end');
        s.is(await aplOf(s, s.b), a0, 'APL after its next activation');
      }],
      ['nobz.klaw', 'Klaw Hands: no Shoot and no mission actions. Grab ’Em: D6, a 4+ stops a Fall Back. Skav Squig: −1 APL on a D6 above the APL stat, once per battle', async s => {
        await s.meet([ME, 'nzkl'], [AoD, 'iw'], { equip: [['Skav Squig']] });
        await go(s, s.a);
        s.is(Object.entries(await acts(s)).filter(([k, x]) => !x[2] && !/^(chg|dash|fb|fgt|rep|door|free)$/.test(k)).map(x => x[0]), [], 'other actions');
        await s.run('end');
        await s.run('activate', s.b, 'Engage');
        await s.run('near', 1);
        const a0 = await aplOf(s, s.b);
        await abt(s, 'nzsv');
        await abt(s, 'nzsv', undefined, '6');
        s.is(await aplOf(s, s.b), a0 - 1, 'APL after Skav Squig with a 6');
        await abt(s, 'nzgb');
        await abt(s, 'nzgb', undefined, '6');
        s.ok(await why(s, 'fb'), 'Fall Back after Grab ’Em with a 6');
        await s.run('end');
        const c = await own(s, 'cap', 0, 1);
        await go(s, c);
        s.is(await can(s, 'abt', 'nzsv'), false, 'Skav Squig a second time');
      }],
      ['nobz.grots', 'Sneaky and Devious Fighter: the Knife Grot charges with Conceal, also within enemy control range, and ends a fight after its strike. Oi! Dat’s Mine!: 2D3 damage for the Gun Grot', async s => {
        await s.meet([ME, 'nzkg'], [AoD, 'iw'], {});
        await s.run('activate', s.a, 'Conceal');
        await s.run('near', 1);
        s.is(await why(s, 'chg'), '', 'Charge with Conceal within enemy control range');
        await s.run('end');
        await go(s, s.a);
        await aim(s, 'Knife (stab)', 'fgt');
        await fdice(s, [6], [1]);
        await strikes(s, /Devious Fighter: end/);
        await s.run('press', '#step [data-a="f:nzdf"]').catch(() => s.no('Devious Fighter is not offered'));
        await strikes(s);
        await s.run('end');
        const g = await own(s, 'nzgg');
        await go(s, g);
        await aim(s, 'Kombi-rokkit (shoota)');
        await shoot(s, [1, 1, 1, 1, 1], [1, 1, 1]);
        s.ok(/Oi! Dat’s Mine!/.test(await text(s)), 'no question about 2D3 damage');
        await s.run('d3', 4);
        s.is(await left(s, g), 1, 'wounds of the Gun Grot');
      }],
      ['nobz.try', 'Let Me Try Dat One!: a shot without damage is repeated with the kombi-rokkit (shoota), once per Turning Point, not an additional action', async s => {
        await s.meet([ME, 'nzki'], [AoD, 'iw'], {});
        await go(s, s.a);
        await aim(s, KS);
        await shoot(s, [1, 1, 1, 1, 1], [1, 1, 1]);
        s.is(await can(s, 'abt', 'nzlm'), true, 'offered after a shot without damage');
        const n = await ap(s);
        await abt(s, 'nzlm');
        await s.run('act', 'sht', 1, 0);
        s.ok(/Kombi-rokkit \(shoota\)/.test(await text(s)), 'weapon of the repeated shot');
      }],
      ['nobz.bomb', 'Boom! of the Bomb Grot and Kaboom! of the Skorcha Boss when they are incapacitated. Explody Sticks: grenades until the bag of bombs is used', async s => {
        await s.meet([ME, 'nzbg'], [AoD, 'iw'], { with: ['nzsk'] });
        await go(s, s.a);
        await s.run('act', 'sht', 1, 0);
        const w = (await s.run('controls', '.', '#step')).filter(x => x.act === 'd-wp').map(x => x.text).join('|');
        s.ok(/Frag/i.test(w) && /Krak/i.test(w), 'grenades: ' + w);
        await s.run('press', '#step [data-a=at-cancel]');
        await s.run('end');
        await kill(s, s.a);
        s.ok(/Boom!/.test(await text(s)), 'Boom! is not asked');
        await pend(s, 'n').catch(() => 0);
        const k = await own(s, 'nzsk');
        await s.run('put', k, { w: 3 });
        await kill(s, k);
        s.ok(/Kaboom!/.test(await text(s)), 'Kaboom! is not asked');
      }],
      ['nobz.ploys', 'Duff Up: no blocks. Lucky Grot: a dice becomes the result of another one, no re-rolls. ’Ere We Go!: a free Charge after an incapacitating fight', async s => {
        await s.meet([ME, 'nzha'], [AoD, 'iw'], {});
        await s.run('cp', [6, 6]);
        await go(s, s.a);
        await aim(s, '’Uge choppa', 'fgt');
        await fdice(s, [5, 5, 1, 1, 1], [5, 5]);
        for (let i = 0; i < 6 && (await ployNo(s, 0, 'Duff Up')); i++) await s.run('next');
        s.is(await ploy(s, 0, 'Duff Up'), '', 'Duff Up');
        for (let i = 0; i < 6 && !(await s.run('count', '#step .fuse button')); i++) await s.run('next');
        await s.run('press', '#step .fuse button');
        s.is(await s.run('count', '#step [data-a=d-block]:not([disabled])'), 0, 'a block is possible');
        await strikes(s);
        await s.run('end').catch(() => 0);
        const g = await own(s, 'nzgg');
        await go(s, g);
        await aim(s, 'Kombi-rokkit (shoota)');
        await roll(s, [6, 1, 1, 1, 1]);
        s.is(await ploy(s, 0, 'Lucky Grot'), '', 'Lucky Grot');
        s.is((await s.run('rolled', 'a')).map(x => x[0]).filter(x => x === 6).length, 2, 'results of 6');
      }],
      ['nobz.go', '’Ere We Go!: only after a Charge and a Fight that has incapacitated the enemy operative', async s => {
        await s.meet([ME, 'nzha'], [AoD, 'iw'], {});
        await s.run('cp', [6, 6]);
        await s.run('put', s.b, { w: 3 });
        await go(s, s.a);
        await s.run('act', 'chg', 0, 0);
        s.ok(await ployNo(s, 0, '’Ere We Go!'), 'before the fight');
        await fight(s, '’Uge choppa', 0, [6, 6, 1, 1, 1], [1, 1, 1, 1]);
        s.is(await ploy(s, 0, '’Ere We Go!'), '', 'ploy');
        const n = await ap(s);
        await s.run('near', 0).catch(() => 0);
        s.is(await why(s, 'chg'), '', 'a second Charge');
        await s.run('act', 'chg', 0, 0);
        s.is(await ap(s), n, 'AP of the free Charge');
      }],
    ];
  },
});

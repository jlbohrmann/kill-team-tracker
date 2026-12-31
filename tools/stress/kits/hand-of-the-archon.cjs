/* Hand of the Archon: written from the official rules. Fields: effects.cjs, coverage.cjs, parts/status.cjs */
const AoD = 'angel-of-death',
  ME = 'hand-of-the-archon',
  SR = 'Splinter rifle',
  AB = 'Array of blades';
module.exports = ({ both }) => ({
  name: 'Hand of the Archon',
  /* Power From Pain: the action of an operative has injured or incapacitated an enemy operative */
  after: (o, x) => {
    const w0 = x.it.state.w,
      half = x.it.op.w / 2;
    if (x.att && !o.dead && x.hurt > 0 && (x.foe.dead || (x.foe.w < half && w0 >= half))) o.tok.hapt = x.foe.dead && x.it.op.w >= 12 ? 2 : 1;
  },
  always: {
    Rifles: x => x.shoot && x.att && x.w.n === SR && !x.moved && { rules: { accurate: 1 } },
    Tangle: x => x.op === 'hadu' && x.fight && x.w.n === 'Razorflail' && { blockTwo: 1 },
    'Insensible to Pain': x => x.op === 'hafl' && (x.def || x.fight) && { dmg3: 1 },
    Painbringer: x => x.ros && x.ros.includes('hael') && (x.def || x.fight) && { resist: { min: 3, on: 6 } }, // first Combat Drug in the list
  },
  effects: [
    { rule: 'Rifles', note: 'after a Reposition', op: 'haag', w: SR, mode: 'shoot', role: 'att', act: ['rep'], noChange: 1 },
    ...both({ rule: 'Blade Artists', op: 'haag', w: AB, strat: ['Blade Artists'], own: [{ rules: { rending: 1 } }] }),
    { rule: 'From Darkness, Death', op: 'haag', w: SR, mode: 'shoot', role: 'att', strat: ['From Darkness, Death'], own: [{ n2c: 1 }], choice: 1 },
    { rule: 'From Darkness, Death', op: 'haag', w: AB, mode: 'fight', role: 'att', strat: ['From Darkness, Death'], own: [{ n2c: 1 }], choice: 1 },
    { rule: 'Merciless Sadists', op: 'haag', w: SR, mode: 'shoot', role: 'att', strat: ['Merciless Sadists'], foeInjured: 1, reroll: 'one' },
    { rule: 'Merciless Sadists', op: 'haag', w: AB, mode: 'fight', role: 'att', strat: ['Merciless Sadists'], foeInjured: 1, reroll: 'one' },
    { rule: 'Merciless Sadists', note: 'not wounded', op: 'haag', w: SR, mode: 'shoot', role: 'att', strat: ['Merciless Sadists'], reroll: 'none' },
    { rule: 'Denizens of Night', op: 'haag', mode: 'shoot', role: 'def', strat: ['Denizens of Night'], foeNot: ['piercing', 'saturate'], reroll: 'one', dice: 'd', choice: 1 },
    { rule: 'Prey On the Wounded', op: 'haag', w: SR, mode: 'shoot', role: 'att', foeInjured: 1, fire: ['Prey On the Wounded'], late: 1, reroll: 'any' },
    ...both({ rule: 'Toxin Coating', op: 'haag', w: AB, equip: 'Toxin Coating', own: [{ rules: { lethal: 5 } }], choice: 1 }),
    ...both({ rule: 'Wicked Blades', op: 'haag', w: AB, equip: 'Wicked Blades', own: [{ atk: 1 }] }),
    { rule: 'Wicked Blades', note: 'other weapons', op: 'hafl', w: 'Pain sculptors', mode: 'fight', role: 'att', equip: 'Wicked Blades', noChange: 1 },
    { rule: 'Refined Poison', op: 'haag', w: SR, mode: 'shoot', role: 'att', equip: 'Refined Poison', own: [{ dmgN: 1 }], choice: 1 },
    { rule: 'Refined Poison', note: 'other weapons', op: 'hagu', w: 'Blaster', mode: 'shoot', role: 'att', equip: 'Refined Poison', noChange: 1 },
    { rule: 'Invigorations', note: 'Stimulated Senses', as: 'Stimulated Senses', op: 'haag', w: SR, mode: 'shoot', role: 'att', tok: { hapt: 1 }, reroll: 'value' },
    { rule: 'Mark', op: 'hask', w: 'Shardcarbine', mode: 'shoot', role: 'att', foeTok: { hamk: 1 }, c: { obscured: 1 }, own: [{ noObscured: 1 }] },
  ],
  moves: {
    two: (x, k) => ((x.op.k === 'hadu' && k === 'fgt') || (x.op.k === 'hask' && k === 'sht' && !x.used.includes('Mark')) ? 2 : 1),
  },
  text: {
    'Torturous Vision': 'story archon.pain',
  },
  tokens: {
    'Pain tokens (Values 1 & 2)': 'Pain',
    'Toxin Coating token': '=used up is counted by the app: twice per Turning Point',
    'Refined Poison token': '=used up is counted by the app: twice per Turning Point',
    'Hypex token': 'Combat Drug',
    'Painbringer token': 'Combat Drug',
    Hypex: 'Combat Drug', 'Painbringer': 'Combat Drug', Adrenalight: 'Combat Drug', 'Pain token': 'Pain', 'Poison token': 'Poison' },
  stories: H => {
    const { st, text, acts, own, aim, roll, shoot, cast, go, kill, gmb, abt, can, why, ap, tok, gf, of: field, left, aplOf, ploy, ployNo, pend, who, say, through, strikes, fight, firstStrike, fdice } = require('../tale.cjs')(H),
      { gam, btn, first } = H;
    return [
      ['archon.pain', 'Power From Pain: 1 token for an injured, 2 for an incapacitated enemy operative with 12 or more wounds; Sadistic Competition: an Agent without a token gains one, too', async s => {
        await s.meet([ME, 'haar'], [AoD, 'iw'], { with: ['haag'] });
        await s.run('put', s.b, { w: 8 });
        await go(s, s.a);
        await aim(s, SR);
        await roll(s, [4, 1, 1, 1]);
        s.is(await tok(s, s.a, 'hapt'), 1, 'Torturous Vision: a token when the target is selected');
        await shoot(s, [4, 1, 1, 1], [1, 1, 1]);
        s.is(await tok(s, s.a, 'hapt'), 2, 'tokens after an enemy operative was injured');
        s.ok(/Sadistic Competition/.test(await text(s)), 'Sadistic Competition is not offered');
      }],
      ['archon.invigorations', 'Invigorations: Dark Animus +1 APL until its next activation, only one per activation; Accelerated Rejuvenation D3+1 wounds; Vitalised Surge a free Dash after it has incapacitated', async s => {
        await s.meet([ME, 'haag'], [AoD, 'iw'], { put: [{ tok: { hapt: 3 }, w: 2 }] });
        await go(s, s.a);
        await abt(s, 'hada');
        s.is([await aplOf(s, s.a), await tok(s, s.a, 'hapt'), await can(s, 'abt', 'haar')], [3, 2, false], 'APL, tokens, another invigoration');
        await s.run('end');
        await s.run('put', s.b, { w: 1 });
        await go(s, s.a);
        s.is(await aplOf(s, s.a), 2, 'APL in the next activation');
        await s.run('act', 'rep', 0, 0);
        await aim(s, SR);
        await shoot(s, [6, 6, 6, 6], [1, 1, 1]);
        for (let i = 0; i < 3 && (await st(s)).pend.length; i++) await s.run('press', '#step [data-a="f:pendx"]').catch(() => 0);
        const n = await ap(s);
        await abt(s, 'havs');
        s.ok(await why(s, 'dash'), 'the free Dash was not performed');
        s.is(await ap(s), n, 'AP after the free Dash');
        await s.run('end');
        await s.run('put', s.a, { w: 2 });
        await go(s, s.a);
        await abt(s, 'haar');
        await abt(s, 'haar', undefined, '2').catch(() => 0);
        s.is(await left(s, s.a), 5, 'wounds after D3 = 2, +1');
      }],
      ['archon.cunning', 'Cunning: 1CP for passing at the first opportunity with the Archsybarite in the killzone', async s => {
        await s.meet([ME, 'haar'], [AoD, 'iw'], {});
        await gam(s, 0, 2);
        const c = (await st(s)).cp[0];
        await s.run('press', '#step [data-a=gb-pass]');
        s.is((await st(s)).cp[0], c + 1, 'CP');
      }],
      ['archon.duellist', 'Crimson Duellist: two Fight actions. Brutal Display after it has incapacitated: another enemy operative cannot perform mission actions this Turning Point', async s => {
        await s.meet([ME, 'hadu'], [AoD, 'iw'], {});
        await s.run('put', s.b, { w: 2 });
        await go(s, s.a);
        await fight(s, 'Razorflail', 0, [6, 6, 1, 1], [1]);
        const c = await own(s, 'cap', 0, 1);
        if (!(await s.run('count', `#step [data-a="f:pend"][data-id="${c}"]`))) await btn(s, 'pendx'); // Sadistic Competition comes first
        await say(s, c);
        s.is(await tok(s, c, 'habd'), 1, 'token');
        await s.run('press', '#step [data-a="f:pendx"]').catch(() => 0);
        s.is(await why(s, 'fgt'), '', 'a second Fight action');
        await s.run('end');
        await go(s, c);
        s.ok(await why(s, 'mis'), 'a mission action after Brutal Display');
      }],
      ['archon.yaelindra', 'Torment Grenade: poison test 3+, +1 with a Save stat of 4+ or worse: D3 damage and a Poison token, D3 damage at each activation. Stinger: D3 for others near the incapacitated one', async s => {
        await s.meet([ME, 'hady'], [AoD, 'iw'], {});
        const w = await left(s, s.b);
        await go(s, s.a);
        await s.run('act', 'unique:Torment Grenade', 0, 0);
        await who(s, s.b);
        await s.run('d3', 3);
        await btn(s, 'pendx');
        await s.run('d3', 2);
        s.is([await left(s, s.b), await tok(s, s.b, 'hapo')], [w - 2, 1], 'wounds and token after a 3');
        await s.run('press', '#step [data-a="f:pendx"]').catch(() => 0);
        await s.run('put', s.b, { w: 1 });
        await aim(s, 'Stinger pistol');
        await shoot(s, [6, 6, 6, 6], [1, 1, 1]);
        if (!/Stinger:|2" of the incap/.test(await text(s))) await btn(s, 'pendx');
        s.ok(/2" of the incapacitated one suffers D3/.test(await text(s)), 'Stinger is not asked');
      }],
      ['archon.poison', 'Torment Grenade: an operative with a Poison token suffers D3 damage when it is activated', async s => {
        await s.meet([ME, 'hady'], [AoD, 'iw'], { put: [null, { tok: { hapo: 1 } }] });
        const w = await left(s, s.b);
        await s.run('activate', s.b, 'Engage');
        await s.run('d3', 3);
        s.is(await left(s, s.b), w - 3, 'wounds');
      }],
      ['archon.elixicant', 'Combat Drugs and Administer Drug: 2D3 wounds or another drug for one operative; Hypex: being injured does not change the Move stat; Adrenalight: a Pain token in the Ready step', async s => {
        await s.meet([ME, 'hael'], [AoD, 'iw'], { put: [{ cfg: { hadr: 'Adrenalight' } }] });
        const g = await own(s, 'hagu');
        await s.run('put', g, { w: 2 });
        const m = (await s.op(g)).move;
        await go(s, s.a);
        await s.run('act', 'unique:Administer Drug: another drug', 0, 0);
        await say(s, g);
        await say(s, 'Hypex');
        s.is((await s.op(g)).move, m + 2, 'Move when injured, with Hypex');
        s.ok(await why(s, 'unique:Administer Drug'), 'a second time in one activation');
        await s.run('end');
      }],
      ['archon.assassin', 'Merciless Hunter: two Shoot actions, exactly one with the razorwing, not together with Mark. Flay: a Pain token for a critical strike', async s => {
        await s.meet([ME, 'hask'], [AoD, 'iw'], {});
        await go(s, s.a);
        await aim(s, 'Razorwing');
        await shoot(s, [1, 1, 1, 1], [1, 1, 1]);
        s.is(await why(s, 'sht'), '', 'a second Shoot action');
        await s.run('act', 'sht', 1, 0);
        const w = (await s.run('controls', '.', '#step')).filter(x => x.act === 'd-wp' && !x.off).map(x => x.text).join('|');
        s.ok(/Shardcarbine/.test(w), 'weapons of the second shot: ' + w);
        await s.run('press', '#step [data-a=at-cancel]');
        await s.run('end');
        await go(s, s.a);
        await cast(s, 'Mark', s.b);
        s.is(await tok(s, s.b, 'hamk'), 1, 'Mark');
        await s.run('act', 'sht', 0, 0);
        s.ok(await why(s, 'sht'), 'two Shoot actions after Mark');
        await s.run('end');
        const f = await own(s, 'hafl');
        await go(s, f);
        await fight(s, 'Pain sculptors', 0, [6, 1, 1, 1], [1], /Flay/);
        s.ok(/Flay/.test(await text(s)), 'Flay is not asked');
      }],
      ['archon.omen', 'Omen: one of your operatives can re-roll its results of 1, an enemy operative has to re-roll its results of 6', async s => {
        await s.meet([ME, 'haag'], [AoD, 'iw'], { put: [{ tok: { haof: 1 } }, { tok: { haom: 1 } }] });
        await go(s, s.a);
        await aim(s, SR);
        await roll(s, [2, 1, 1, 4]);
        s.ok(/Omen/.test(await text(s)), 'no re-roll of the results of 1');
        await s.run('dice', [6, 6, 6, 2, 2, 2]);
        for (let j = 0; j < 4 && !(await s.run('rolled', 'd')).length; j++) await s.run('next');
        s.is((await s.run('rolled', 'd')).filter(x => x[0] === 6).length, 0, 'results of 6 of the enemy operative');
      }],
      ['archon.ploys', 'Cruel Deception: Fall Back for 1 less AP. Heinous Arrogance: skip an activation. Devious Scheme: the same Firefight Ploy costs the opponent 1CP more. Chain Snare', async s => {
        await s.meet([ME, 'haag'], [AoD, 'iw'], { equip: [['Chain Snare']] });
        await s.run('cp', [6, 6]);
        s.is(await ployNo(s, 0, 'Heinous Arrogance'), '', 'Heinous Arrogance on the own turn');
        await go(s, s.a);
        s.is((await acts(s)).fb[1], 2, 'AP of Fall Back');
        s.is(await ploy(s, 0, 'Cruel Deception'), '', 'Cruel Deception');
        s.is((await acts(s)).fb[1], 1, 'AP of Fall Back with Cruel Deception');
        await s.run('end');
        await s.run('turn', 0);
        await ploy(s, 0, 'Heinous Arrogance');
        s.is((await st(s)).turn, 1, 'the opponent is up');
        await s.run('activate', s.b, 'Engage');
        await s.run('near', 1);
        s.ok(/Chain Snare/.test(await text(s)), 'Chain Snare is not offered');
      }],
      ['archon.scheme', 'Devious Scheme: only after the opponent has paid for a Firefight Ploy; then this one costs 1CP more the next time', async s => {
        await s.meet([ME, 'haag'], ['kommandos', 'kobn'], {});
        await s.run('cp', [6, 6]);
        s.ok(await ployNo(s, 0, 'Devious Scheme'), 'before a ploy of the opponent');
        await go(s, s.b);
        s.is(await ploy(s, 1, 'Shake It Off'), '', 'ploy of the opponent');
        s.is(await ploy(s, 0, 'Devious Scheme'), '', 'Devious Scheme');
        await s.run('end');
        await s.nextTP();
        await s.run('cp', [6, 6]);
        await go(s, s.b);
        await ploy(s, 1, 'Shake It Off');
        s.is((await st(s)).cp[1], 4, 'CP of the opponent after the second time');
        s.is(await ployNo(s, 0, 'Devious Scheme'), '', 'possible again');
      }],
    ];
  },
});

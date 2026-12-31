/* Celestian Insidiants: written from the official rules. Fields: effects.cjs, coverage.cjs, parts/status.cjs */
const AoD = 'angel-of-death',
  ME = 'celestian-insidiants',
  BP = 'Bolt pistol',
  GB = 'Gun butt',
  SD = 'Staff of declamation',
  XV = ['xv26-stealth-battlesuits', 'pathfinders', 'farstalker-kinband', 'vespid-stingwings', 'canoptek-circle', 'hierotek-circle'],
  IMP = [AoD, 'death-korps', 'kasrkin', 'deathwatch'];
const { PSYKER } = require('../psyker.cjs');
module.exports = ({ both }) => ({
  name: 'Celestian Insidiants',
  /* Inspiring: before a Charge, or by incapacitating an enemy operative with a Wounds stat of 6 or more */
  after: (o, x) => {
    if (!o.dead && x.foe.dead && x.it.op.w >= 6) o.tok.ciin = 1;
  },
  always: {
    'Anti-PSYKER': x => (x.w.x || []).includes('Anti-PSYKER') && (x.att || x.fight) && PSYKER.test(x.foeOp || '') && { rules: { lethal: 5 } },
    Inspiration: x => (x.st || {}).ciin && (x.att || x.fight) && { rules: { severe: 1 } },
    'Weapons of the Witch Hunters': x => (x.def || x.fight) && { psyNull: 1 },
    Shield: x => x.op === 'ciab' && x.fight && /defensive/.test(x.w.n) && { blockTwo: 1 },
    'Null Field': x => x.op === 'cice' && x.fight && { enemy: { asInjured: 1 } }, // it is within its own null range
    'Bladed Stance': x => x.op === 'cimo' && x.fight && { blockFirst: 1 },
  },
  effects: [
    { rule: 'Inspiration', op: 'cire', w: BP, mode: 'shoot', role: 'att', tok: { ciin: 1 }, own: [{ rules: { severe: 1 } }] },
    ...both({ rule: 'Inspiration', op: 'cire', w: GB, tok: { ciin: 1 }, own: [{ rules: { severe: 1 } }] }),
    { rule: 'Inspired Strikes', op: 'ciwa', w: BP, mode: 'shoot', role: 'att', tok: { ciin: 1 }, own: [{ dmgC: 1, rules: { severe: 1 } }] },
    { rule: 'Wrath', op: 'cire', w: BP, mode: 'shoot', role: 'att', tok: { ciwr: 1 }, reroll: 'value' },
    ...both({ rule: 'Wrath', op: 'cire', w: GB, tok: { ciwr: 1 }, reroll: 'value' }),
    { rule: 'Suspect & Eliminate', op: 'cire', w: BP, mode: 'shoot', role: 'att', foeTok: { cisu: 1 }, own: [{ rules: { punishing: 1 } }] },
    { rule: 'Suspect & Eliminate', op: 'cire', w: GB, mode: 'fight', role: 'att', foeTok: { cisu: 1 }, own: [{ rules: { punishing: 1 } }] },
    { rule: 'Suspect & Eliminate', note: 'not when it retaliates', op: 'cire', w: GB, mode: 'fight', role: 'def', foeTok: { cisu: 1 }, noChange: 1 },
    { rule: 'Suffering & Sacrifice', op: 'cire', w: BP, mode: 'shoot', role: 'att', strat: ['Suffering & Sacrifice'], wounds: 8, reroll: 'one' },
    ...both({ rule: 'Suffering & Sacrifice', op: 'cire', w: GB, strat: ['Suffering & Sacrifice'], wounds: 8, reroll: 'one' }),
    { rule: 'Suffering & Sacrifice', note: 'not wounded', op: 'cire', w: BP, mode: 'shoot', role: 'att', strat: ['Suffering & Sacrifice'], reroll: 'none' },
    { rule: 'Wrathful Determination', op: 'cire', mode: 'shoot', role: 'def', strat: ['Wrathful Determination'], reroll: 'one', dice: 'd' },
    ...both({ rule: 'Holy Resilience', op: 'ciwa', w: 'Null mace', strat: ['Holy Resilience'], tok: { ciin: 1 }, own: [{ dmg4: -1, rules: { severe: 1 }, dmgC: 1 }], foeDmg: 4, foeTeam: IMP }),
    { rule: 'Fervent Hate', note: 'Ceaseless', op: 'cire', w: BP, mode: 'shoot', role: 'att', fire: ['Fervent Hate'], late: 1, reroll: 'value', foeTeam: XV },
    { rule: 'Fervent Hate', note: 'CHAOS, Relentless', op: 'cire', w: BP, mode: 'shoot', role: 'att', fire: ['Fervent Hate'], late: 1, reroll: 'any', foeTeam: ['plague-marines', 'goremonger', 'legionary'] },
    { rule: 'Null Field', op: 'cire', with: ['cice'], mode: 'shoot', role: 'def', foe: [{ asInjured: 1 }], choice: 1 },
    ...both({ rule: 'Null Field', op: 'cire', w: GB, with: ['cice'], foe: [{ asInjured: 1 }], choice: 1 }),
  ],
  text: {},
  tokens: {
    'Ardour Benediction token': 'Ardour',
    'Wrath Benediction token': 'Wrath',
    'Vocifera Mortis token': '=asked after the Benediction, once per battle',
    'Psyk-Out Grenades token': '=counted as Stun Grenades',
    'Holy Defender token': '=used up is counted by the app: once per Turning Point',
    'Nullification token': '=used up is counted by the app: once per Turning Point',
    'Inspirational Pyre token': '=used up is counted by the app: once per Turning Point',
    'Holy Example token': '=used up is counted by the app: once per Turning Point',
  },
  stories: H => {
    const { st, text, acts, own, aim, roll, shoot, cast, go, kill, gmb, abt, can, why, ap, tok, gf, left, aplOf, ploy, ployNo, say, through, fight, fdice, strikes, firstStrike, done } = require('../tale.cjs')(H),
      { gam, btn, first } = H;
    const insp = async (s, id) => !!(await tok(s, id, 'ciin'));
    return [
      ['insidiants.mentor', 'Inspiration: Spiritual Mentor once per Turning Point. Speak of Her Deeds: a Benediction, but no Exigence. Ardour, Wrath, Restoration', async s => {
        await s.meet([ME, 'cisu'], [AoD, 'iw'], { with: ['cide', 'ciwa', 'cire'] });
        const d = await own(s, 'cide'),
          w = await own(s, 'ciwa'),
          r = await own(s, 'cire');
        await go(s, s.a);
        await cast(s, 'Spiritual Mentor', w);
        s.is(await insp(s, w), true, 'Inspiring');
        s.ok(await why(s, 'unique:Spiritual Mentor'), 'a second time');
        await s.run('end');
        await s.run('put', r, { w: 3 });
        await go(s, d);
        await cast(s, 'Speak of Her Deeds', w);
        s.is(await insp(s, w), false, 'no longer Inspiring');
        await say(s, r);
        s.is(await s.run('count', '#step [data-a^="f:"][data-v="x"]'), 0, 'Exigence is offered');
        await say(s, 'r');
        await s.run('d3', 2);
        s.is(await left(s, r), 3 + 4, 'wounds after Restoration with D3 = 2');
      }],
      ['insidiants.exigence', 'Martyrdom: Exigence is a free Dash or a Charge', async s => {
        await s.meet([ME, 'ciwa'], [AoD, 'iw'], { equip: [['Vocifera Mortis']], put: [{ tok: { ciin: 1 } }] });
        const r = await own(s, 'cire');
        await go(s, s.b);
        await kill(s, s.a);
        await say(s, r);
        await say(s, 'x');
        s.ok(/Exigence/.test(await text(s)), 'free action');
      }],
      ['insidiants.vocifera', 'Vocifera Mortis: the operative that receives a Benediction can be anywhere, once per battle', async s => {
        await s.meet([ME, 'ciwa'], [AoD, 'iw'], { equip: [['Vocifera Mortis']], put: [{ tok: { ciin: 1 } }] });
        const r = await own(s, 'cire');
        await go(s, s.b);
        await kill(s, s.a);
        s.ok(/can be anywhere/.test(await text(s)), 'named in the question');
        await say(s, r);
        await say(s, 'w');
        s.ok(/Was Vocifera Mortis needed/.test(await text(s)), 'question about Vocifera Mortis');
        await say(s, 'y');
        await s.run('put', r, { tok: { ciin: 1 } });
        await kill(s, r);
        const x = await text(s);
        s.is([/receives a Benediction/.test(x), /can be anywhere/.test(x)], [true, false], 'Martyrdom again, but without Vocifera Mortis');
      }],
      ['insidiants.kill', 'Inspiration: incapacitates an enemy operative with a Wounds stat of 6 or more', async s => {
        await s.meet([ME, 'cire'], [AoD, 'iw'], { put: [{}, { w: 1 }] });
        await go(s, s.a);
        await aim(s, BP);
        await shoot(s, [6, 6, 6, 6], [1, 1, 1]);
        s.is(await insp(s, s.a), true, 'Inspiring');
      }],
      ['insidiants.free', 'Holy Example: a Firefight Ploy or a Command Re-roll for 0CP once per Turning Point. Accusing Exorcist: Suspect & Eliminate for 0CP', async s => {
        await s.meet([ME, 'cisu'], [AoD, 'iw'], { put: [{ tok: { ciin: 1 } }], with: ['cide'] });
        await s.run('cp', [3, 3]);
        await go(s, s.a);
        s.is(await ploy(s, 0, 'Unshakeable Pursuit'), '', 'ploy');
        s.is([(await st(s)).cp[0], (await s.op(s.a)).move], [3, 7], 'CP, Move');
        await s.run('end');
        await gam(s, 0, 2);
        await s.run('put', await own(s, 'cide'), { tok: { ciin: 1 } });
        const c = (await st(s)).cp[0];
        s.is(await ploy(s, 0, 'Suspect & Eliminate'), '', 'Suspect & Eliminate');
        await say(s, s.b);
        await done(s).catch(() => 0);
        s.is([(await st(s)).cp[0], await tok(s, s.b, 'cisu')], [c, 1], 'CP, token Suspicion');
      }],
      ['insidiants.witch', 'Weapons of the Witch Hunters: PSYCHIC ranged weapons inflict no damage; PSYCHIC melee weapons have no rules and Dmg of no more than 3/4. Anti-PSYKER: Lethal 5+', async s => {
        await s.meet([ME, 'cire'], ['corsair-voidscarred', 'cvws'], {});
        await go(s, s.a);
        await aim(s, 'Condemnor stakethrower');
        await roll(s, [5, 1, 1, 1]);
        s.ok(/1 critical · 0 normal/.test(await text(s)), 'a 5 is a critical success');
        await s.run('dice', [6, 6, 6, 6]);
        await through(s);
        await s.run('end');
        await go(s, s.b);
        await aim(s, 'Lightning strike', 'sht', s.a);
        await shoot(s, [6, 4, 4, 4], [1, 1, 1]);
        s.is(await left(s, s.a), 9, 'wounds after Lightning strike');
        await s.run('end');
        await s.run('activate', s.b, 'Engage');
        await s.run('near', 1);
        await fight(s, 'Witch staff', s.a, [6, 4, 1, 1], [1, 1, 1, 1]);
        s.is(await left(s, s.a), 9 - 4 - 3, 'wounds after Witch staff');
      }],
      ['insidiants.glory', 'Glory to the Martyrs: strikes with one success when it is incapacitated. Faith & Fury: D3 damage around it', async s => {
        await s.meet([ME, 'cire'], [AoD, 'aiw'], { put: [{ w: 1 }] });
        await s.run('cp', [6, 6]);
        await s.run('activate', s.b, 'Engage');
        await s.run('near', 1);
        const w = await left(s, s.b);
        await aim(s, 'Chainsword', 'fgt', s.a);
        await fdice(s, [6, 1, 1, 1, 1], [6, 6, 1]);
        await firstStrike(s);
        s.is(await ploy(s, 0, 'Glory to the Martyrs'), '', 'ploy');
        await strikes(s);
        s.is([await left(s, s.a), await left(s, s.b)], [0, w - 3], 'wounds of both');
      }],
      ['insidiants.fury', 'Faith & Fury: a critical strike also inflicts D3 damage on other enemy operatives within 2"', async s => {
        await s.meet([ME, 'cimo'], [AoD, 'iw'], {});
        await s.run('cp', [6, 6]);
        await s.run('activate', s.a, 'Engage');
        await s.run('near', 1);
        await aim(s, 'Blessed broadsword', 'fgt');
        await fdice(s, [6, 1, 1, 1], [1, 1, 1, 1]);
        await firstStrike(s);
        s.is(await ploy(s, 0, 'Faith & Fury'), '', 'ploy');
        const x = (await st(s)).ops[1].filter(o => o.id !== s.b && !o.dead)[0],
          w = await left(s, x.id);
        await strikes(s, /Faith & Fury.*suffers/);
        await say(s, x.id);
        await s.run('d3', 2);
        await done(s).catch(() => 0);
        s.is(await left(s, x.id), w - 2, 'wounds of the other one after D3 = 2');
      }],
      ['insidiants.pursuit', 'Unshakeable Pursuit: being injured does not change the Move stat, +1" while it is Inspiring, only in its activation', async s => {
        await s.meet([ME, 'ciwa'], [AoD, 'iw'], {});
        await s.run('cp', [6, 6]);
        await go(s, s.a);
        await s.run('put', s.a, { w: 1 });
        const L = [(await s.op(s.a)).move];
        s.is(await ploy(s, 0, 'Unshakeable Pursuit'), '', 'ploy');
        L.push((await s.op(s.a)).move);
        await s.run('act', 'chg', 0, 0);
        L.push((await s.op(s.a)).move);
        await s.run('end');
        L.push((await s.op(s.a)).move);
        s.is(L, [4, 6, 7, 4], 'Move: injured, with the ploy, Inspiring by the Charge, after the activation');
      }],
      ['insidiants.null', 'Nullifying Ritual: the Null range grows by 1", once per Turning Point. Null Field: −2" Move', async s => {
        await s.meet([ME, 'cice'], [AoD, 'iw'], {});
        await go(s, s.a);
        await cast(s, 'Nullifying Ritual');
        s.is(await s.run('of', s.a, 'ciN'), 2, 'Null range');
        s.ok(await why(s, 'unique:Nullifying Ritual'), 'a second time');
        await s.run('end');
        await go(s, s.b);
        const m = (await s.op(s.b)).move;
        await abt(s, 'cinl');
        s.is((await s.op(s.b)).move, m - 2, 'Move within the Null Field');
      }],
      ['insidiants.ultimatum', 'Zealous Ultimatum: accepted, +1 Atk against this enemy operative; once per battle', async s => {
        await first(s, [ME, 'cimo'], [AoD, 'iw']);
        await gmb(s, 'cizu', s.b + ':a');
        s.is(await can(s, 'gmb', 'cizu'), false, 'a second time');
        await s.run('go', 'fire', 1, {});
        await s.run('activate', s.a, 'Engage');
        await s.run('near', 1);
        await aim(s, 'Blessed broadsword', 'fgt');
        s.ok(/Zealous Ultimatum/.test(await text(s)) || (await s.run('dice', [6, 6, 6, 6, 6]), await s.run('next'), /Zealous Ultimatum/.test(await text(s))), 'Zealous Ultimatum in the fight');
      }],
      ['insidiants.declined', 'Zealous Ultimatum: declined, the enemy operative has 1 less Atk in fights', async s => {
        await first(s, [ME, 'cimo'], [AoD, 'aiw']);
        await gmb(s, 'cizu', s.b + ':d');
        await s.run('go', 'fire', 1, {});
        await s.run('activate', s.b, 'Engage');
        await s.run('near', 1);
        await aim(s, 'Chainsword', 'fgt', s.a);
        for (let i = 0; i < 4 && !/Zealous Ultimatum/.test(await text(s)); i++) await s.run('next');
        s.ok(/Zealous Ultimatum/.test(await text(s)), 'Zealous Ultimatum in the fight');
      }],
      ['insidiants.pyre', 'Inspirational Pyre: another operative becomes Inspiring when the hand flamer wounds. Devotion of the Reliquarius', async s => {
        await s.meet([ME, 'cicr'], [AoD, 'iw'], { with: ['cire', 'ciwa'] });
        const r = await own(s, 'cire'),
          w = await own(s, 'ciwa');
        await go(s, s.a);
        await aim(s, 'Hand flamer (deluge)');
        await shoot(s, [6, 1, 1, 1], [1, 1, 1]);
        await say(s, r);
        s.is(await insp(s, r), true, 'the Reliquarius is Inspiring');
        await s.run('end');
        await go(s, r);
        await s.run('act', 'dash', 0, 0);
        await abt(s, 'cidv');
        await say(s, w);
        s.is(await insp(s, w), true, 'the Warrior is Inspiring');
      }],
      ['insidiants.defender', 'Holy Defender: the Abjuror takes the attack, once per Turning Point', async s => {
        await s.meet([ME, 'ciwa'], [AoD, 'iw'], { with: ['ciab'] });
        const b = await own(s, 'ciab');
        await go(s, s.b);
        await aim(s, 'Bolt rifle', 'sht', s.a);
        await s.run('dice', [4, 1, 1, 1]); // for the case that the next step rolls already
        for (let i = 0; i < 4 && !(await can(s, 'cihd')); i++) await s.run('next');
        await btn(s, 'cihd');
        await say(s, b).catch(() => s.run('pickTarget', b));
        await shoot(s, [4, 1, 1, 1], [1, 1, 1]);
        s.is([await left(s, s.a), await left(s, b)], [9, 11 - 7], 'wounds of the target and of the Abjuror');
      }],
      ['insidiants.gear', 'Auto-flagellator: half of a D6 as damage, Inspiring on a 4+. Saintly Relics: a 6 ignores the damage of one attack dice. Psyk-out Grenades: two Stun Grenades', async s => {
        await s.meet([ME, 'ciwa'], [AoD, 'iw'], { equip: [['Auto-flagellator', 'Saintly Relics', 'Psyk-out Grenades']] });
        s.is(((await gf(s, 'eq')) || [{}])[0].stun, 2, 'Stun Grenades');
        await go(s, s.a);
        await abt(s, 'ciaf');
        await abt(s, 'ciaf', undefined, 4);
        s.is([await left(s, s.a), await insp(s, s.a)], [7, true], 'wounds, Inspiring after a 4');
        await s.run('end');
        await go(s, s.b);
        await aim(s, 'Bolt rifle', 'sht', s.a);
        await roll(s, [4, 1, 1, 1]);
        for (let i = 0; i < 6 && !/Saintly Relics/.test(await text(s)); i++) await s.run('next');
        s.ok(/Saintly Relics/.test(await text(s)), 'Saintly Relics in the attack');
      }],
    ];
  },
});

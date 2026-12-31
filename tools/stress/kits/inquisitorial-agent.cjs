/* Inquisitorial Agents: written from the official rules. Fields: effects.cjs, coverage.cjs, parts/status.cjs */
const AoD = 'angel-of-death',
  ME = 'inquisitorial-agent',
  AP = 'Autopistol',
  FI = 'Fists',
  EV = 'Eviscerator',
  GB = 'Gun butt',
  CD = 'Combat dagger',
  SIS = /^iqs[piw]$/;
const TOME = t => ({ with: ['iqin'], mate: ['iqin', { tok: { [t]: 1 } }] });
module.exports = ({ both }) => ({
  name: 'Inquisitorial Agents',
  always: {
    'Psychic Null': x => SIS.test(x.op) && (x.def || x.fight) && { psyNull: 1 },
    'Chem-mask': x => x.op === 'iqpe' && (x.def || x.att || x.fight) && { noInjury: 1, noShock: 1 },
    Cruel: x => x.op === 'iqpe' && (x.att || x.fight) && x.foeHurt && { rules: { relentless: 1 } },
    Pistolier: x => x.op === 'iqpi' && x.shoot && x.att && { noInjury: 1, noWorse: 1 },
    'Irrepressible Purpose': x => x.op === 'iqqk' && x.fight && { lastStrike: 1 },
    Zealot: x => x.op === 'iqqk' && (x.def || x.fight) && { resist: { min: 3, on: 5 } },
    Machine: x => x.op === 'iqts' && ((x.fight && { atk: -9 }) || (x.shoot && x.def && { hide: 1 })),
  },
  effects: [
    { rule: 'Quarry', op: 'iqen', w: AP, mode: 'shoot', role: 'att', foeTok: { iqqu: 1 }, reroll: 'value' },
    ...both({ rule: 'Quarry', op: 'iqhe', w: FI, foeTok: { iqqu: 1 }, reroll: 'value' }),
    { rule: 'Irrefutable Jurisdiction', op: 'iqen', mode: 'shoot', role: 'def', strat: ['Irrefutable Jurisdiction'], field: ['opt.1.iqij', 'a'], reroll: 'one', dice: 'd', choice: 1 },
    { rule: 'Irrefutable Jurisdiction', note: 'contests the marker', op: 'iqen', mode: 'shoot', role: 'def', strat: ['Irrefutable Jurisdiction'], field: ['opt.1.iqij', 'b'], reroll: 'value', dice: 'd', choice: 1 },
    { rule: 'The Emperor’s Will', op: 'iqen', w: AP, mode: 'shoot', role: 'att', wounds: 2, fire: ['The Emperor\'s Will'], own: [{ noInjury: 1, noWorse: 1, noStat: 1 }] },
    { rule: 'Combat Daggers', op: 'iqen', w: CD, mode: 'fight', role: 'att', equip: 'Combat Daggers', weapon: 1 },
    { rule: 'Armoured Bodysuits', op: 'iqen', mode: 'shoot', role: 'def', equip: 'Armoured Bodysuits', own: [{ failSave: 4 }] },
    { rule: 'Armoured Bodysuits', note: 'Save 3+', op: 'iqsp', mode: 'shoot', role: 'def', equip: 'Armoured Bodysuits', noChange: 1 },
    { rule: 'Inquisitorial Tomes', control: 'Denunciation', note: 'Denunciation', op: 'iqen', w: AP, mode: 'shoot', role: 'att', ...TOME('iqde'), own: [{ atk: 1 }], choice: 1 },
    ...both({ rule: 'Inquisitorial Tomes', control: 'Denunciation', note: 'Denunciation', op: 'iqhe', w: FI, ...TOME('iqde'), own: [{ atk: 1 }], choice: 1 }),
    ...both({ rule: 'Inquisitorial Tomes', control: 'Denunciation', note: 'the Interrogator', op: 'iqin', w: FI, tok: { iqde: 1 }, own: [{ atk: 1 }] }),
    { rule: 'Inquisitorial Tomes', control: 'Sanctification', note: 'Sanctification', op: 'iqen', mode: 'shoot', role: 'def', ...TOME('iqsa'), foe: [{ atk: -1 }], choice: 1 },
    ...both({ rule: 'Inquisitorial Tomes', control: 'Sanctification', note: 'the Interrogator', op: 'iqin', w: FI, tok: { iqsa: 1 }, foe: [{ atk: -1 }] }),
    { rule: 'Hexorcise', op: 'iqhe', mode: 'shoot', role: 'def', foeReroll: 'none', choice: 1 },
    ...both({ rule: 'Hexorcise', op: 'iqhe', w: FI, foeReroll: 'none' }),
    { rule: 'Scry', control: 'Guidance', note: 'Guidance, fail', op: 'iqen', w: AP, mode: 'shoot', role: 'att', lst: ['iqgu'], field: ['opt.0.iqgu', 'f'], own: [{ f2n: 1 }], choice: 1 },
    { rule: 'Scry', control: 'Guidance', note: 'Guidance, critical', op: 'iqen', w: AP, mode: 'shoot', role: 'att', lst: ['iqgu'], field: ['opt.0.iqgu', 'c'], own: [{ n2c: 1 }], choice: 1 },
    { rule: 'Scry', control: 'Guidance', note: 'Guidance, fail', op: 'iqhe', w: FI, mode: 'fight', role: 'att', lst: ['iqgu'], field: ['opt.0.iqgu', 'f'], own: [{ f2n: 1 }], choice: 1 },
    { rule: 'Scry', control: 'Guidance', note: 'Guidance, critical', op: 'iqhe', w: FI, mode: 'fight', role: 'def', lst: ['iqgu'], field: ['opt.1.iqgu', 'c'], own: [{ n2c: 1 }], choice: 1 },
    { rule: 'Scry', control: 'Protection', note: 'Protection, fail', op: 'iqen', mode: 'shoot', role: 'def', lst: ['iqpr'], field: ['opt.1.iqpr', 'f'], own: [{ failSave: 'any' }], choice: 1 },
    { rule: 'Scry', control: 'Protection', note: 'Protection, critical', op: 'iqen', mode: 'shoot', role: 'def', lst: ['iqpr'], field: ['opt.1.iqpr', 'c'], own: [{ saveCrit: 1 }], choice: 1 },
    ...both({ rule: 'Chem-mask', op: 'iqpe', w: 'Chainsword', extra: 'ALWAYS', foeRule: ['shock'], own: [{ noShock: 1 }] }),
    { rule: 'Cruel', op: 'iqpe', w: 'Hand flamer', mode: 'shoot', role: 'att', foeInjured: 1, reroll: 'any' },
    ...both({ rule: 'Cruel', op: 'iqpe', w: 'Chainsword', foeInjured: 1, reroll: 'any' }),
    ...both({ rule: 'Irrepressible Purpose', op: 'iqqk', w: EV, extra: 'ALWAYS', own: [{ lastStrike: 1 }] }),
    { rule: 'Zealot', op: 'iqqk', mode: 'shoot', role: 'def', extra: 'ALWAYS', own: [{ resist: { min: 3, on: 5 } }] },
    { rule: 'Psychic Null', op: 'iqsp', mode: 'shoot', role: 'def', extra: 'ALWAYS', foePsy: 1, own: [{ psyNull: 1 }] },
    ...both({ rule: 'Psychic Null', op: 'iqsi', w: 'Executioner greatblade', extra: 'ALWAYS', foePsy: 1, own: [{ psyNull: 1 }] }),
  ],
  moves: {
    handy: ['exma'],
    handyU: { exma: ['Veriscant'] }, // the action with 1 less AP can also be this one
    times: x => ({ 'Battle Comms': 2, Signal: x.op.k === 'iqsv' ? 2 : 1 }),
    slips: ['nben'],
    may: (x, k) => (x.op.k === 'nbca' && k === 'fb' ? 'no action within enemy control range' : undefined),
    not: { 'Pistol Barrage': ['sht'] },
    loud: ['Pistol Barrage'],
    barrage: ['Pistol Barrage'],
  },
  text: {},
  tokens: { 'Denounce token': '=the app counts the activations left before this operative', 'Tome-skull marker': 'Denunciation' },
  stories: H => {
    const { st, text, acts, own, aim, roll, shoot, cast, go, kill, gmb, abt, can, why, ap, tok, gf, left, aplOf, ploy, ployNo, say, through, pend, btn, done, finish, stop, fight, fdice, firstStrike, engage, open, of } = Object.assign({ btn: H.btn }, require('../tale.cjs')(H)),
      { gam, first, again } = H;
    const EW = "The Emperor's Will";
    return [
      ['inquisition.gambits', 'Inquisitorial Tomes: one for the Interrogator, the other one for the Tome-Skull (Consecrated Tome). Denounce: D3, 1CP more each time. Quarry, a new one with the Inquisitorial Rosette', async s => {
        await s.meet([ME, 'iqin'], [AoD, 'iw'], { with: ['iqts'], equip: [['Inquisitorial Rosette']] });
        await gam(s, 0, 2);
        await s.run('cp', [6, 6]);
        const k = await own(s, 'iqts');
        await gmb(s, 'iqto', 'd');
        s.is([(await s.op(s.a)).tok.iqde, (await s.op(k)).tok.iqsa], [1, 1], 'tomes');
        await again(s, 0);
        s.is(await ploy(s, 0, 'Denounce'), '', 'Denounce');
        await say(s, s.b);
        await pend(s, '2');
        s.is([await of(s, s.b, 'scr'), (await st(s)).cp[0]], [2, 5], 'others that have to be activated first, CP');
        await again(s, 0);
        s.is(await ploy(s, 0, 'Quarry'), '', 'Quarry');
        await say(s, s.b);
        s.is((await s.op(s.b)).tok.iqqu, 1, 'quarry');
        await s.run('go', 'fire', 2, { skip: 1 });
        await go(s, s.a);
        await abt(s, 'iqro');
        const x = (await st(s)).ops[1].find(o => o.id !== s.b).id;
        await say(s, x);
        s.is([(await s.op(x)).tok.iqqu || 0, (await s.op(s.b)).tok.iqqu || 0], [1, 0], 'the new quarry');
        await s.run('end');
        await gam(s, 0, 3);
        const cp = (await st(s)).cp[0];
        s.is(await ploy(s, 0, 'Denounce'), '', 'Denounce');
        s.is((await st(s)).cp[0], cp - 2, 'CP of the second use');
      }],
      ['inquisition.pursuit', 'Relentless in Pursuit: a free Reposition or Charge after a move of an enemy operative. Intimidating Presence: Pick Up Marker and mission actions cost 1 more AP', async s => {
        await s.meet([ME, 'iqen'], [AoD, 'iw'], {});
        await s.run('cp', [6, 6]);
        await s.run('put', s.a, { order: 'Engage' });
        await go(s, s.b);
        s.ok(await ployNo(s, 0, 'Relentless in Pursuit'), 'before a move');
        const n = (await acts(s)).pick[1];
        s.is(await ploy(s, 0, 'Intimidating Presence'), '', 'Intimidating Presence');
        s.is([(await acts(s)).pick[1], (await acts(s)).mis[1]], [n + 1, 2], 'AP');
        await s.run('act', 'rep', 0, 0);
        s.is(await ploy(s, 0, 'Relentless in Pursuit'), '', 'Relentless in Pursuit');
        await say(s, s.a);
        await engage(s, 0);
        s.is((await open(s)).filter(k => k !== 'free'), ['chg', 'rep'], 'free action');
        await stop(s);
        s.is((await st(s)).act.id, s.b, 'the activation of the enemy operative goes on');
      }],
      ['inquisition.will', 'The Emperor’s Will: no changes of its stats in this activation. Intense Scrutiny: shown when a target is selected. Combat Daggers: +1 Atk for the Sisters, not for Lightly Armed operatives', async s => {
        await s.meet([ME, 'iqen'], [AoD, 'iw'], { ploys: [['Intense Scrutiny'], []], put: [{ w: 2 }], equip: [['Combat Daggers']], with: ['iqmy'] });
        await s.run('cp', [6, 6]);
        await go(s, s.a);
        s.is((await s.op(s.a)).move, 4, 'Move, injured');
        s.is(await ploy(s, 0, EW), '', EW);
        s.is((await s.op(s.a)).move, 6, 'Move with the ploy');
        await s.run('act', 'sht', 1, 0);
        s.ok(/Intense Scrutiny/.test(await text(s)), 'Intense Scrutiny');
        await s.run('press', '#step [data-a=at-cancel]');
        await s.run('end');
        await s.run('activate', await own(s, 'iqmy'), 'Engage');
        await s.run('near', 1);
        await s.run('act', 'fgt', 1, 1);
        s.is(await s.run('count', '#step [data-a="at-wp"]:not([disabled])').catch(() => 0) > 9, false, 'weapons of the Mystic');
      }],
      ['inquisition.savant', 'Scrivener: 1CP for each later use of a ploy by the opponent. Lightly Armed: no weapons besides its own. Irrefutable Report', async s => {
        await s.meet([ME, 'iqas'], [AoD, 'iw'], {});
        await gam(s, 0, 2);
        await s.run('cp', [6, 0]);
        await s.run('go', 'fire', 2, { skip: 1 });
        await s.run('cp', [0, 6]);
        await go(s, s.a);
        s.ok(/Irrefutable Report/.test(await text(s)), 'Irrefutable Report');
        await s.run('end');
        for (const n of [0, 1]) {
          await s.run('cp', [0, 6]);
          await go(s, (await st(s)).ops[1].find(o => o.ready).id);
          await aim(s, null, 'sht', s.a);
          await s.run('end');
          s.is((await st(s)).cp[0], 0, 'CP without a ploy');
        }
      }],
      ['inquisition.escape', 'No Escape: D6 against a Fall Back. Extract Information: 1CP. Weathered: ignores one normal success, once per Turning Point', async s => {
        await s.meet([ME, 'iqen'], [AoD, 'iw'], { with: ['iqdw'] });
        await s.run('activate', s.b, 'Engage');
        await s.run('near', 1);
        await abt(s, 'iqne').catch(() => 0);
        await abt(s, 'iqne', undefined, 5);
        s.ok(await why(s, 'fb'), 'No Escape');
        await s.run('end');
        await s.run('put', s.b, { w: 1 });
        await s.run('activate', s.a, 'Engage');
        await s.run('near', 1);
        const cp = (await st(s)).cp[0];
        await fight(s, 'Paired blades', s.b, [6, 1, 1, 1], [1, 1, 1, 1]);
        await pend(s, 'y');
        s.is((await st(s)).cp[0], cp + 1, 'CP');
        await s.run('end');
        const x = (await st(s)).ops[1].find(o => !o.dead && o.ready).id,
          d = await own(s, 'iqdw');
        await s.run('activate', x, 'Engage');
        await s.run('near', 1);
        await aim(s, null, 'fgt', d);
        await fdice(s, [4, 1, 1, 1], [1, 1, 1, 1]);
        await firstStrike(s);
        s.ok(/use Weathered/.test(await text(s)), 'Weathered');
      }],
      ['inquisition.chasten', 'Chasten: an enemy operative loses one rule until the end of its next activation', async s => {
        await s.meet([ME, 'iqhe'], [AoD, 'iw'], {});
        await go(s, s.a);
        await cast(s, 'Chasten', s.b);
        await s.run('press', '#step [data-a="f:pend"][data-v]');
        s.ok(await of(s, s.b, 'chas'), 'the rule');
        await s.run('end');
        await go(s, s.b);
        await s.run('end');
        s.ok(!(await of(s, s.b, 'chas')), 'after its activation');
      }],
      ['inquisition.barrage', 'Pistol Barrage: two free Shoot actions with different weapons, not with a Conceal order or after a Shoot action', async s => {
        await s.meet([ME, 'iqpi'], [AoD, 'iw'], {});
        await go(s, s.a);
        await cast(s, 'Pistol Barrage');
        s.is((await acts(s)).sht[1], 0, 'AP of Shoot');
        await aim(s, 'Suppressed autopistol');
        await shoot(s, [1, 1, 1, 1], [1, 1, 1]);
        s.is([await why(s, 'sht'), (await acts(s)).sht[1]], ['', 0], 'the second one');
        await aim(s, 'Scoped plasma pistol (standard)');
        await shoot(s, [1, 1, 1, 1], [1, 1, 1]);
        s.ok(await why(s, 'sht'), 'a third one');
        s.is(await ap(s), 1, 'AP');
      }],
      ['inquisition.scions', 'Tempestus Scions. Signal: +1 APL, twice in an activation. Adaptive Equipment: Smoke and Stun Grenade. Medikit: 2D3 wounds', async s => {
        await s.meet([ME, 'iqsv'], [AoD, 'iw'], { with: ['iqst', 'iqsm', 'iqen'], cfg: { req: 'Tempestus Scions' } });
        const t = await own(s, 'iqst'),
          m = await own(s, 'iqsm');
        await go(s, s.a);
        await cast(s, 'Signal', t);
        await cast(s, 'Signal', m);
        s.is([await aplOf(s, t), await aplOf(s, m), await ap(s)], [3, 3, 2], 'APL, AP');
        await s.run('end');
        await go(s, t);
        s.ok(/Smoke Grenade/.test(await text(s)) && /Stun Grenade/.test(await text(s)), 'Adaptive Equipment');
        await s.run('end');
        await s.run('put', t, { w: 2 });
        await go(s, m);
        await cast(s, 'Medikit', t);
        await s.run('d3', 4);
        s.is(await left(s, t), 6, 'wounds');
      }],
      ['inquisition.servitor', 'Lobotomised: +1 APL near another operative. Servo-skull: a mission action for 1 less AP, once per battle. Machine: the Tome-Skull has few actions', async s => {
        await s.meet([ME, 'iqgs'], [AoD, 'iw'], { equip: [['Servo-skull']], with: ['iqts'] });
        await go(s, s.a);
        s.is(await aplOf(s, s.a), 1, 'APL');
        await abt(s, 'iqlo');
        s.is(await aplOf(s, s.a), 2, 'APL with Lobotomised');
        await abt(s, 'iqss');
        s.is((await acts(s)).mis[1], 0, 'AP of a mission action');
        await s.run('act', 'mis', 0, 0);
        await finish(s);
        await go(s, await own(s, 'iqts'));
        s.is([!!(await why(s, 'pick')), !!(await why(s, 'mis')), await why(s, 'rep')], [true, true, ''], 'Tome-Skull');
        s.is(await can(s, 'abt', 'iqss'), false, 'Servo-skull a second time');
      }],
      ['inquisition.scry', 'Scry: Guidance or Protection until the next activation of the Mystic. Icon Bearer', async s => {
        await s.meet([ME, 'iqmy'], [AoD, 'iw'], { with: ['iqen'] });
        const e = await own(s, 'iqen'),
          L = async () => Object.keys(((await gf(s, 'lst')) || [{}])[0]);
        await go(s, s.a);
        await cast(s, 'Scry', e);
        await pend(s, 'iqgu');
        s.is(await L(), ['iqgu'], 'Guidance');
        await s.run('end');
        await s.run('put', s.a, { ready: 1 });
        await go(s, s.a);
        s.is(await L(), [], 'after the start of its next activation');
      }],
      ['inquisition.requisition', 'Inquisitorial Requisition: operatives of the Exaction Squad keep the rules of their datacards', async s => {
        await s.meet([ME, 'exdo'], [AoD, 'iw'], { with: ['exvo', 'exma'], cfg: { req: 'Exaction Squad' } });
        const v = await own(s, 'exvo');
        await s.run('activate', s.a, 'Engage');
        s.ok(/Beast/.test(await why(s, 'mis')), 'Beast');
        await s.run('near', 1);
        await s.run('act', 'unique:Apprehend', 0, 1);
        await s.run('target', s.b);
        await s.run('end');
        await go(s, v);
        await cast(s, 'Signal', s.a);
        s.is(await aplOf(s, s.a), 3, 'APL');
        await s.run('end');
        await go(s, await own(s, 'exma'));
        await cast(s, 'Veriscant', s.b);
        s.ok((((await gf(s, 'lst')) || [{}])[0].exve || {}).id === s.b, 'Veriscant');
      }],
    ];
  },
});

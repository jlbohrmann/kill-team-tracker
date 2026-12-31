/* Exaction Squad: written from the official rules. Fields: effects.cjs, coverage.cjs, parts/status.cjs */
const AoD = 'angel-of-death',
  ME = 'exaction-squad',
  CR = 'Combat shotgun (close range)',
  LR = 'Combat shotgun (long range)',
  RB = 'Repression baton',
  MA = 'Shock maul & assault shield',
  EX = 'Executioner shotgun (stationary)';
module.exports = ({ both }) => ({
  name: 'Exaction Squad',
  always: {
    Repress: x => x.fight && /assault shield/.test(x.w.n) && (x.def ? { blockTwo: 1, firstResolve: 1 } : { blockTwo: 1 }),
    'Zealous Dedication': x => x.op === 'exca' && (x.def || x.fight) && { resist: { min: 3, on: 5 } },
    'Engendered Focus': x => x.op === 'exca' && (x.att || x.fight) && { noInjury: 1, noWorse: 1, noStat: 1 },
    'Stubborn Subjugator': x => x.op === 'exsu' && x.fight && { noInjury: 1, noWorse: 1 },
  },
  effects: [
    { rule: 'Marked for Justice', op: 'exvi', w: CR, mode: 'shoot', role: 'att', foeTok: { exmj: 1 }, own: [{ rules: { punishing: 1 } }] },
    ...both({ rule: 'Marked for Justice', op: 'exvi', w: RB, foeTok: { exmj: 1 }, own: [{ rules: { punishing: 1 } }] }),
    ...both({ rule: 'Repress', op: 'exsu', w: MA, extra: 'ALWAYS', own: [{ blockTwo: 1 }] }),
    { rule: 'Inviolate Jurisdiction', op: 'exvi', mode: 'shoot', role: 'def', strat: ['Inviolate Jurisdiction'], reroll: 'one', dice: 'd', choice: 1 },
    ...both({ rule: 'Dispense Justice', op: 'exvi', w: RB, strat: ['Dispense Justice'], reroll: 'value' }),
    { rule: 'Terminal Decree', op: 'exvi', w: CR, mode: 'shoot', role: 'att', strat: ['Terminal Decree'], reroll: 'one', choice: 1 },
    { rule: 'Terminal Decree', note: 'Gunner', op: 'exgu', w: 'Webber', mode: 'shoot', role: 'att', strat: ['Terminal Decree'], reroll: 'one' },
    { rule: 'Assault Shield', op: 'expr', mode: 'shoot', role: 'def', one: { lo: ['Shotpistol', 'Dominator maul & assault shield'] }, own: [{ save: -1 }] },
    { rule: 'Zealous Dedication', op: 'exca', mode: 'shoot', role: 'def', extra: 'ALWAYS', own: [{ resist: { min: 3, on: 5 } }] },
    ...both({ rule: 'Engendered Focus', op: 'exca', w: 'Excruciator maul', wounds: 2, extra: 'ALWAYS', own: [{ noInjury: 1 }] }),
    ...both({ rule: 'Stubborn Subjugator', op: 'exsu', w: MA, wounds: 2, extra: 'ALWAYS', own: [{ noInjury: 1 }] }),
    ...both({ rule: 'Attack Pattern', note: 'Aggressive', op: 'exdo', w: 'Mechanical bite', tok: { expg: 1 }, reroll: 'any' }),
    { rule: 'Attack Pattern', note: 'Defensive', op: 'exdo', mode: 'shoot', role: 'def', tok: { expd: 1 }, own: [{ save: -1 }] },
    { rule: 'Reinforced Mirror-visor', control: 'Reinforced Mirror-Visor', op: 'exvi', w: RB, mode: 'fight', role: 'att', equip: 'Reinforced Mirror-Visor', foeRule: ['shock'], own: [{ noShock: 1 }] },
    { rule: 'Reinforced Mirror-visor', control: 'Reinforced Mirror-Visor', op: 'exvi', w: RB, mode: 'fight', role: 'def', equip: 'Reinforced Mirror-Visor', foeRule: ['shock'], own: [{ noShock: 1 }] },
    { rule: 'Strobing Phosphor-lumen', control: 'Strobing Phosphor-Lumen', op: 'exvi', mode: 'shoot', role: 'def', equip: 'Strobing Phosphor-Lumen', foeReroll: 'ones', choice: 1 },
    ...both({ rule: 'Strobing Phosphor-lumen', control: 'Strobing Phosphor-Lumen', op: 'exvi', w: RB, equip: 'Strobing Phosphor-Lumen', foeReroll: 'ones' }),
    { rule: 'Special Issue Shells', note: 'Saturate', op: 'exvi', w: CR, mode: 'shoot', role: 'att', equip: 'Special Issue Shells', c: { cover: 'light' }, field: ['opt.0.exsi', 's'], own: [{ rules: { saturate: 1 } }], choice: 1 },
    { rule: 'Special Issue Shells', note: 'Piercing 1', op: 'exvi', w: LR, mode: 'shoot', role: 'att', equip: 'Special Issue Shells', foeTeam: ['angel-of-death'], field: ['opt.0.exsi', 'p'], own: [{ rules: { piercing: 1 } }], choice: 1 },
  ],
  moves: {
    handy: ['exma'],
    handyU: { exma: ['Veriscant'] }, // the action with 1 less AP can also be this one
  },
  text: {},
  tokens: { 'Apprehend token': 'Apprehended' },
  stories: H => {
    const { st, text, acts, own, aim, roll, shoot, cast, go, kill, gmb, abt, can, why, ap, tok, gf, left, aplOf, ploy, ployNo, say, through, pend, btn, done, finish, stop, fight, engage, open } = Object.assign({ btn: H.btn }, require('../tale.cjs')(H)),
      { gam, first, again } = H;
    return [
      ['exaction.law', 'Ruthless Efficiency and Guilt Reveals Itself: shown when a target is selected. Long Arm of the Emperor’s Law: only for a weapon with a Range. Special Issue Shells: twice per Turning Point', async s => {
        await s.meet([ME, 'exvi'], [AoD, 'iw'], { ploys: [['Guilt Reveals Itself'], []], equip: [['Special Issue Shells']] });
        await s.run('cp', [6, 6]);
        await go(s, s.a);
        await s.run('act', 'sht', 1, 0);
        s.ok(/Guilt Reveals Itself/.test(await text(s)), 'Guilt Reveals Itself');
        await s.run('arm', 0, LR);
        await s.run('pickTarget', s.b);
        await s.run('next');
        s.ok(await ployNo(s, 0, 'Long Arm of the Emperor’s Law'), 'Long Arm without a Range');
        await shoot(s, [1, 1, 1, 1], [1, 1, 1]);
        await s.run('end');
        const x = await own(s, 'exch');
        await go(s, x);
        await aim(s, CR);
        await s.run('next');
        s.is(await ploy(s, 0, 'Long Arm of the Emperor’s Law'), '', 'Long Arm of the Emperor’s Law');
      }],
      ['exaction.backup', 'Brutal Backup: another operative performs a free Fight action against the enemy operative within control range', async s => {
        await s.meet([ME, 'exvi'], [AoD, 'iw'], {});
        await s.run('cp', [6, 6]);
        await s.run('activate', s.a, 'Engage');
        await s.run('near', 1);
        s.is(await ploy(s, 0, 'Brutal Backup'), '', 'Brutal Backup');
        const x = await own(s, 'exsu');
        await say(s, x);
        await engage(s, 1);
        s.is((await open(s)).filter(k => !/^(free|door)$/.test(k)), ['fgt'], 'free action');
        await stop(s);
        s.is([(await st(s)).act.id, await ap(s)], [s.a, 0], 'the activation goes on, AP used');
      }],
      ['exaction.order', 'Execution Order: after a mission action, an Exaction Squad operative is activated before that enemy operative and has to attack it first', async s => {
        await s.meet([ME, 'exvi'], [AoD, 'iw'], {});
        await s.run('cp', [6, 6]);
        await go(s, s.b);
        s.ok(await ployNo(s, 0, 'Execution Order'), 'without a mission action');
        await s.run('act', 'mis', 0, 0);
        s.is(await ploy(s, 0, 'Execution Order'), '', 'Execution Order');
        await say(s, s.b).catch(() => 0);
        s.is((await s.op(s.b)).tok.exeo, 1, 'token');
        await s.run('end');
        s.is((await s.op(s.b)).tok.exeo, 1, 'token after its activation');
        await s.run('put', s.b, { ready: 1 });
        await go(s, s.b);
        await abt(s, 'exin', s.a);
        s.is((await st(s)).act.id, s.a, 'the active operative');
        s.ok(/Execution Order/.test(await text(s)), 'it has to attack first');
      }],
      ['exaction.manacles', 'Manacles: 2D6 against a Fall Back, once per Turning Point after a success. Castigator’s Arrest: no Fall Back', async s => {
        await s.meet([ME, 'exvi'], [AoD, 'iw'], { equip: [['Manacles']], with: ['exca'] });
        await s.run('activate', s.b, 'Engage');
        await s.run('near', 1);
        s.is(await why(s, 'fb'), '', 'Fall Back');
        await abt(s, 'exar');
        s.ok(/Castigator/.test(await why(s, 'fb')), 'Castigator’s Arrest');
        await abt(s, 'exar');
        await abt(s, 'exmn', 'y');
        s.is(await why(s, 'fb'), 'Manacles', 'Fall Back with Manacles');
        await s.run('end');
        const x = (await st(s)).ops[1].find(o => o.id !== s.b).id;
        await s.run('activate', x, 'Engage');
        await s.run('near', 1);
        s.is(await can(s, 'abt', 'exmn'), false, 'Manacles a second time');
      }],
      ['exaction.proctor', 'Nuncio-aquila: Pick Up Marker and mission actions of enemy operatives cost 1 more AP. Deploy Nuncio-aquila: 0AP, the marker', async s => {
        await s.meet([ME, 'expr'], [AoD, 'iw'], {});
        await go(s, s.a);
        await cast(s, 'Deploy Nuncio-aquila');
        s.is([await ap(s), ((await gf(s, 'exN')) || [0])[0]], [0, 1], 'AP, marker');
        await finish(s).catch(() => s.run('end'));
        await go(s, s.b);
        const n = (await acts(s)).pick[1];
        await abt(s, 'exnq');
        s.is((await acts(s)).pick[1], n + 1, 'AP of Pick Up Marker');
      }],
      ['exaction.leash', 'Attack Pattern: two for the battle, Swift +2" Move. R-vr Command changes one. Handler: both are active at the same time. First in the Field: a free Reposition', async s => {
        await first(s, [ME, 'exle'], [AoD, 'iw'], { with: ['exdo', 'exre'] });
        await gmb(s, 'expt', 'gs');
        const d = await own(s, 'exdo');
        s.is([(await s.op(d)).move, (await s.op(d)).tok.expg], [8, 1], 'Move, Aggressive');
        await s.run('press', '#step [data-a=prim]');
        await again(s, 0);
        await gmb(s, 'exfi');
        await s.run('go', 'fire', 1, {});
        await go(s, s.a);
        await cast(s, 'R-VR Command', d);
        await say(s, 'sd');
        s.is([(await s.op(d)).move, !!(await s.op(d)).tok.expd, await ap(s)], [6, true, 0], 'Swift → Defensive, AP');
        await s.run('end');
        await s.run('put', s.a, { fresh: 1, ready: 1 });
        await go(s, s.a);
        await abt(s, 'exhd');
        await say(s, d);
        s.ok(/Handler/.test((await st(s)).log.slice(0, 3).join(' ')), 'both are activated');
      }],
      ['exaction.mastiff', 'Beast: no Shoot or mission actions. Apprehend: Hit stats 1 worse, no Fall Back', async s => {
        await s.meet([ME, 'exdo'], [AoD, 'iw'], {});
        await s.run('activate', s.a, 'Engage');
        s.is([!!(await why(s, 'mis')), await why(s, 'pick')], [true, ''], 'Beast');
        await s.run('near', 1);
        await s.run('act', 'unique:Apprehend', 0, 1);
        await s.run('target', s.b);
        await s.run('end');
        await s.run('activate', s.b, 'Engage');
        await s.run('near', 1);
        s.ok(/Apprehended/.test(await why(s, 'fb')), 'Fall Back');
        await aim(s, null, 'fgt', s.a);
        s.ok(/Apprehend/.test(await text(s)), 'in the fight');
      }],
      ['exaction.malocator', 'Acute Focus: Veriscant or a mission action for 1 less AP, once per activation. Veriscant: Lethal 5+ and Severe until its next activation', async s => {
        await s.meet([ME, 'exma'], [AoD, 'iw'], {});
        await go(s, s.a);
        s.is([(await acts(s)).pick[1], (await acts(s)).mis[1]], [0, 0], 'AP of Pick Up Marker and mission actions');
        await cast(s, 'Veriscant', s.b);
        s.is([await ap(s), (await acts(s)).pick[1]], [0, 1], 'AP after Veriscant, AP of Pick Up Marker');
        await s.run('end');
        await go(s, await own(s, 'exvi'));
        await aim(s, CR);
        s.ok(/Veriscant/.test(await text(s)) && /Lethal 5\+/.test(await text(s)), 'in the attack of another operative');
        await shoot(s, [5, 1, 1, 1], [1, 1, 1]);
        s.is(await left(s, s.b), 14 - 4, 'wounds: 5 is a critical success');
      }],
      ['exaction.medic', 'Medikit: 2D3 wounds. Signal: +1 APL. Optics: Lethal 5+, no obscured target. Spot: Seek Light', async s => {
        await s.meet([ME, 'exch'], [AoD, 'iw'], { with: ['exvi', 'exvo', 'exmk', 'exre'] });
        const v = await own(s, 'exvi');
        await s.run('put', v, { w: 2 });
        await go(s, s.a);
        await cast(s, 'Medikit', v);
        await s.run('d3', 4);
        s.is(await left(s, v), 6, 'wounds');
        await s.run('end');
        await go(s, await own(s, 'exvo'));
        await cast(s, 'Signal', v);
        s.is(await aplOf(s, v), 3, 'APL');
        await s.run('end');
        const m = await own(s, 'exmk');
        await go(s, m);
        await cast(s, 'Optics');
        await aim(s, EX);
        s.ok(/Critical on 5\+/.test(await text(s)), 'Optics in the attack');
        await s.run('press', '#step [data-a=at-cancel]');
        await s.run('end');
        await go(s, await own(s, 'exre'));
        await cast(s, 'Spot', s.b);
        s.is((await s.op(s.b)).tok.exsp, 1, 'Spot');
      }],
      ['exaction.vigilant', 'Close Quarters Vigilance: it can shoot within control range of an enemy operative, not after a Charge. Reinforced Mirror-visor: no changes of the APL', async s => {
        await s.meet([ME, 'exvi'], [AoD, 'iw'], { equip: [['Reinforced Mirror-Visor']] });
        await s.run('minus', s.a, 'stun').catch(() => 0);
        s.is(await aplOf(s, s.a), 2, 'APL with Stun');
        await s.run('activate', s.a, 'Engage');
        await s.run('near', 1);
        s.is(await why(s, 'sht'), '', 'Shoot within control range');
        await s.run('near', 0);
        await s.run('act', 'chg', 0, 0);
        await s.run('near', 1);
        s.ok(/Shoot: an enemy operative is within control range/.test(await text(s)), 'Shoot after a Charge');
      }],
      ['exaction.mark', 'Marked for Justice: a new mark when the old one is incapacitated', async s => {
        await s.meet([ME, 'exvi'], [AoD, 'iw'], {});
        await s.run('put', s.b, { w: 1, tok: { exmj: 1 } });
        await go(s, s.a);
        await aim(s, CR);
        await shoot(s, [6, 6, 6, 6], [1, 1, 1]);
        const x = (await st(s)).ops[1].find(o => !o.dead).id;
        await say(s, x);
        s.is((await s.op(x)).tok.exmj, 1, 'the new mark');
      }],
    ];
  },
});

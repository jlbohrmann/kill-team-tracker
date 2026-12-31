/* Imperial Navy Breachers: written from the official rules. Fields: effects.cjs, coverage.cjs, parts/status.cjs */
const AoD = 'angel-of-death',
  ME = 'imperial-navy-breacher',
  CR = 'Navis shotgun (close range)',
  LR = 'Navis shotgun (long range)',
  HT = 'Navis hatchet';
const O = v => ({ nbO: [v, ''] });
module.exports = ({ both }) => ({
  name: 'Imperial Navy Breachers',
  always: {
    Shield: x => x.op === 'nben' && x.fight && /^Shield bash/.test(x.w.n) && { blockTwo: 1 },
    Emboldened: x => x.op === 'nbax' && x.fight && (x.acts || []).includes('chg') && { resist: { min: 3, on: 5 } },
    Machine: x => /^nb(ca|gh)$/.test(x.op) && ((x.fight && { atk: -9 }) || (x.shoot && x.def && { hide: 1 })),
  },
  effects: [
    { rule: 'Void Armour', op: 'nbar', mode: 'shoot', role: 'def', foeRule: ['blast', 'torrent'], foeNot: [], foeName: /^(?!.*sweeping)/, reroll: 'one', dice: 'd' },
    { rule: 'Void Armour', note: 'sweeping', op: 'nbar', mode: 'shoot', role: 'def', foeName: /sweeping/, reroll: 'none', dice: 'd' },
    { rule: 'Attack Order', op: 'nbar', w: CR, mode: 'shoot', role: 'att', game: O('a'), reroll: 'value', choice: 1 },
    ...both({ rule: 'Attack Order', op: 'nbar', w: HT, game: O('a'), reroll: 'value', choice: 1 }),
    { rule: 'Defence Order', op: 'nbar', mode: 'shoot', role: 'def', game: O('d'), reroll: 'value', dice: 'd', choice: 1 },
    { rule: 'Close Assault', op: 'nbar', w: CR, mode: 'shoot', role: 'att', strat: ['Close Assault'], own: [{ dmg: 1, oneMore: 1 }], choice: 1 },
    { rule: 'Close Assault', note: 'Endurant', op: 'nben', w: 'Navis heavy shotgun (close range)', mode: 'shoot', role: 'att', strat: ['Close Assault'], own: [{ dmg: 1, oneMore: 1 }], choice: 1 },
    { rule: 'Close Assault', note: 'another weapon', op: 'nbax', w: 'Autopistol', mode: 'shoot', role: 'att', strat: ['Close Assault'], own: [{ oneMore: 1 }], choice: 1 },
    { rule: 'Close Assault', op: 'nbar', w: HT, mode: 'fight', role: 'att', strat: ['Close Assault'], own: [{ oneMore: 1 }] },
    { rule: 'Brace for Counterattack', op: 'nbar', mode: 'shoot', role: 'def', strat: ['Brace for Counterattack'], own: [{ resistAlways: { min: 3, floor: 2 } }], choice: 1 },
    ...both({ rule: 'Brace for Counterattack', op: 'nbar', w: HT, strat: ['Brace for Counterattack'], own: [{ resistAlways: { min: 3, floor: 2 } }], choice: 1 }),
    { rule: 'Blitz', op: 'nbar', w: CR, mode: 'shoot', role: 'att', fire: ['Blitz'], late: 1, own: [{ rules: { accurate: 1, severe: 1 } }] },
    { rule: 'Blitz', op: 'nbar', w: HT, mode: 'fight', role: 'att', fire: ['Blitz'], late: 1, own: [{ rules: { accurate: 1, severe: 1 } }] },
    { rule: 'Emboldened', op: 'nbax', mode: 'shoot', role: 'def', tok: { nbem: 1 }, own: [{ resist: { min: 3, on: 5 } }] },
    ...both({ rule: 'Emboldened', op: 'nbax', w: 'Power weapon', tok: { nbem: 1 }, own: [{ resist: { min: 3, on: 5 } }] }),
    { rule: 'Rebreathers', op: 'nbar', w: HT, mode: 'fight', role: 'att', equip: 'Rebreathers', foeRule: ['shock'], own: [{ noShock: 1 }] },
    { rule: 'Rebreathers', op: 'nbar', w: HT, mode: 'fight', role: 'def', equip: 'Rebreathers', foeRule: ['shock'], own: [{ noShock: 1 }] },
    { rule: 'Slugs', op: 'nbar', w: LR, mode: 'shoot', role: 'att', equip: 'Slugs', own: [{ hit: -1, dmg: 1, rules: { accurate: 1 } }], choice: 1 },
    ...both({ rule: 'Shield', op: 'nben', w: 'Shield bash', extra: 'ALWAYS', own: [{ blockTwo: 1 }] }),
  ],
  moves: {
    slips: ['nben'],
    may: (x, k) => (x.op.k === 'nbca' && k === 'fb' ? 'no action within enemy control range' : undefined),
  },
  text: {},
  tokens: { 'Breach marker': 'Breach Marker 1' },
  stories: H => {
    const { st, text, acts, own, aim, roll, shoot, cast, go, kill, gmb, abt, can, why, ap, tok, gf, left, aplOf, ploy, ployNo, say, through, pend, btn, done, finish, stop, fight, engage, open } = Object.assign({ btn: H.btn }, require('../tale.cjs')(H)),
      { gam, first, again } = H;
    return [
      ['breachers.clear', 'Breach and Clear: another ready operative is activated right after it, once per Turning Point. Overwhelm Target: +1 APL. Lock It Down: a token', async s => {
        await s.meet([ME, 'nbar'], [AoD, 'iw'], { with: ['nbax', 'nbgu', 'nbha'] });
        await s.run('cp', [6, 6]);
        const x = await own(s, 'nbax');
        await go(s, s.a);
        s.ok(await ployNo(s, 0, 'Overwhelm Target'), 'Overwhelm Target without Breach and Clear');
        await abt(s, 'nbbc', x);
        s.is(await ploy(s, 0, 'Overwhelm Target'), '', 'Overwhelm Target');
        s.is(await aplOf(s, s.a), 3, 'APL');
        s.is(await ploy(s, 0, 'Lock It Down'), '', 'Lock It Down');
        s.is((await s.op(s.a)).tok.nblk, 1, 'token');
        await s.run('end');
        s.is(await aplOf(s, s.a), 2, 'APL after the activation');
        s.is((await st(s)).turn, 0, 'whose turn');
        await go(s, x);
        s.is(await can(s, 'abt', 'nbbc'), false, 'a second time');
      }],
      ['breachers.orders', 'Attack Order and Defence Order: not both in one Strategy phase, 0CP with the Sergeant-At-Arms. System Override Device: Breach or Operate Hatch for 1 less AP', async s => {
        await s.meet([ME, 'nbse'], [AoD, 'iw'], { equip: [['System Override Device']] });
        await s.run('cp', [3, 3]);
        await gam(s, 0, 2);
        const cp = (await st(s)).cp[0];
        s.is(await ploy(s, 0, 'Attack Order'), '', 'Attack Order');
        s.is((await st(s)).cp[0], cp, 'CP');
        await again(s, 0);
        s.ok(await ployNo(s, 0, 'Defence Order'), 'Defence Order');
        await s.run('go', 'fire', 2, { skip: 1 });
        await go(s, s.a);
        await abt(s, 'nbso');
        s.ok(/System Override Device/.test(await text(s)), 'System Override Device');
      }],
      ['breachers.hands', 'Deck Hand: during an activation. Weld Shut and Breach Point: markers', async s => {
        await s.meet([ME, 'nbha'], [AoD, 'iw'], {});
        await s.run('cp', [6, 6]);
        await go(s, s.a);
        s.is(await ploy(s, 0, 'Deck Hand'), '', 'Deck Hand');
        s.ok(/Deck Hand/.test(await text(s)), 'note');
        await cast(s, 'Weld Shut');
        await cast(s, 'Breach Point');
        s.is([((await gf(s, 'nbW')) || [0])[0], ((await gf(s, 'nbB')) || [0])[0]], [1, 1], 'markers');
      }],
      ['breachers.endurant', 'Disengage: Fall Back for 1 less AP. Breachwall: shown to the opponent. Combat Stimms: injured does not change Move', async s => {
        await s.meet([ME, 'nben'], [AoD, 'iw'], { equip: [['Combat Stimms']], put: [{ w: 2 }] });
        s.is((await s.op(s.a)).move, 4, 'Move');
        await s.run('activate', s.a, 'Engage');
        await s.run('near', 1);
        s.is((await acts(s)).fb[1], 1, 'AP of Fall Back');
        await s.run('end');
        await go(s, s.b);
        s.ok(/Breachwall/.test(await text(s)), 'Breachwall in the activation of an enemy operative');
      }],
      ['breachers.drones', 'Machine: the C.A.T. Unit and the Gheistskull have few actions. Spot: Seek Light. Boost: once per battle, not in the first Turning Point. Expendable', async s => {
        await s.meet([ME, 'nbca'], [AoD, 'iw'], { with: ['nbgh', 'nbsu'] });
        await go(s, s.a);
        s.is([!!(await why(s, 'pick')), !!(await why(s, 'mis')), await why(s, 'rep')], [true, true, ''], 'C.A.T. Unit');
        await cast(s, 'Spot', s.b);
        s.is((await s.op(s.b)).tok.nbsp, 1, 'Spot');
        await s.run('end');
        const h = await own(s, 'nbgh');
        await go(s, h);
        s.ok(/first Turning Point/.test(await why(s, 'unique:Boost')), 'Boost in the first Turning Point');
        await s.run('end');
        await gam(s, 0, 2);
        await s.run('go', 'fire', 2, { skip: 1 });
        await go(s, h);
        await cast(s, 'Boost');
        s.ok(/4" further/.test(await text(s)), 'note');
        await s.run('end');
        await gam(s, 0, 3);
        await s.run('go', 'fire', 3, { skip: 1 });
        await go(s, h);
        s.ok(/once per battle/.test(await why(s, 'unique:Boost')), 'Boost a second time');
      }],
      ['breachers.surveyor', 'Wayfind: +1 APL, not for the drones. Remote Control: a free action of the C.A.T. Unit', async s => {
        await s.meet([ME, 'nbsu'], [AoD, 'iw'], { with: ['nbca', 'nbax'] });
        const x = await own(s, 'nbax'),
          c = await own(s, 'nbca');
        await s.run('put', c, { order: 'Engage' });
        await go(s, s.a);
        await s.run('act', 'unique:Wayfind', 0, 0);
        s.is((await s.run('targets')).includes(c), false, 'C.A.T. Unit');
        await s.run('target', x);
        s.is(await aplOf(s, x), 3, 'APL');
        await cast(s, 'Remote Control');
        await engage(s, 0);
        s.is((await open(s)).filter(k => /^(dash|rep|chg|sht)$/.test(k)), ['chg', 'dash', 'rep'], 'free action');
        await stop(s);
      }],
      ['breachers.jammer', 'Interference Pulse: 3+ (2+ for a valid target) subtracts 1 from the APL. Detonate: only with a Gheistskull, which is the target', async s => {
        await s.meet([ME, 'nbvj'], [AoD, 'iw'], { with: ['nbgh'] });
        await go(s, s.a);
        await cast(s, 'Interference Pulse', s.b);
        await pend(s, '1');
        await s.run('d3', 2);
        s.is(await aplOf(s, s.b), 2, 'APL after 2 + 1');
        await s.run('act', 'sht', 1, 0);
        await s.run('arm', 0, 'Gheistskull detonator');
        s.is(await s.run('aims'), [await own(s, 'nbgh')], 'targets');
      }],
      ['breachers.blitz', 'Blitz: Accurate 1 for the first operative that shoots or fights, Severe for the first one that is activated; not for a later one', async s => {
        await s.meet([ME, 'nbar'], [AoD, 'iw'], { with: ['nbax'] });
        await s.run('cp', [6, 6]);
        await go(s, s.a);
        await aim(s, CR);
        await shoot(s, [1, 1, 1, 1], [1, 1, 1]);
        await s.run('end');
        await go(s, (await st(s)).ops[0].find(o => o.tpl === 'nbar' && o.ready).id); // Group Activation
        await aim(s, CR);
        await s.run('next');
        s.ok(await ployNo(s, 0, 'Blitz'), 'the second operative');
      }],
    ];
  },
});

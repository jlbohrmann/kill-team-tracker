/* Battleclade: written from the official rules. Fields: effects.cjs, coverage.cjs, parts/status.cjs */
const AoD = 'angel-of-death',
  ME = 'battleclade',
  RP = 'Master-crafted radium pistol',
  PB = 'Phosphor blaster',
  TG = 'Taser goad',
  RESIST = { resist: { min: 3, on: 4 } };
module.exports = ({ both }) => ({
  name: 'Battleclade',
  always: {},
  effects: [
    { rule: 'Noospheric Possession', op: 'bccs', w: PB, with: ['bcap'], mode: 'shoot', role: 'att', strat: ['Noospheric Possession'], own: [{ rules: { accurate: 1 } }], choice: 1 },
    ...both({ rule: 'Noospheric Possession', op: 'bcte', w: 'Servo-chirurgic claw', with: ['bcap'], strat: ['Noospheric Possession'], own: [{ rules: { accurate: 1 } }], choice: 1 }),
    { rule: 'Noospheric Possession', note: 'not for a Tech-Priest', op: 'bcsu', w: RP, with: ['bcap'], mode: 'shoot', role: 'att', strat: ['Noospheric Possession'], noChange: 1 },
    { rule: 'Duty of Reclamation', op: 'bcte', w: 'Servo-chirurgic claw', mode: 'fight', role: 'att', strat: ['Duty of Reclamation'], reroll: 'one', choice: 1 },
    { rule: 'Duty of Reclamation', op: 'bcte', mode: 'shoot', role: 'def', strat: ['Duty of Reclamation'], reroll: 'one', dice: 'd', choice: 1 },
    { rule: 'Incantation of the Iron Soul', op: 'bcte', mode: 'shoot', role: 'def', strat: ['Incantation of the Iron Soul'], own: [RESIST] },
    ...both({ rule: 'Incantation of the Iron Soul', op: 'bcte', w: 'Servo-chirurgic claw', strat: ['Incantation of the Iron Soul'], own: [RESIST] }),
    ...both({ rule: 'Prioritised Acquisition', op: 'bccs', w: 'Servo-claw', strat: ['Prioritised Acquisition'], own: [{ atk: 1 }], choice: 1 }),
    { rule: 'Prioritised Acquisition', note: 'no more than 4', op: 'bcte', w: 'Servo-chirurgic claw', mode: 'fight', role: 'att', strat: ['Prioritised Acquisition'], noChange: 1 },
    { rule: 'Auto-ferric Supplication', op: 'bcsu', mode: 'shoot', role: 'def', fire: ['Auto-Ferric Supplication'], late: 1, foeRule: ['piercing', 'piercingCrits'], own: [{ noPiercing: 1 }] },
    { rule: 'Electromantic Capacitors', op: 'bcsu', w: 'Dataspikes', mode: 'fight', role: 'att', equip: 'Electromantic Capacitors', own: [{ rules: { shock: 1 } }] },
    { rule: 'Electromantic Capacitors', note: 'retaliating', op: 'bcsu', w: 'Dataspikes', mode: 'fight', role: 'def', equip: 'Electromantic Capacitors', own: [{ rules: { shock: 1, severe: 1 } }] },
    { rule: 'Omniscanner', op: 'bccs', w: PB, mode: 'shoot', role: 'att', foeTok: { bcom: 1 }, reroll: 'value' },
    ...both({ rule: 'Omniscanner', op: 'bcte', w: 'Servo-chirurgic claw', foeTok: { bcom: 1 }, reroll: 'value' }),
    { rule: 'Achillan Eye', op: 'bccs', w: PB, with: ['bcap'], mode: 'shoot', role: 'att', c: { cover: 'light', near: 0 }, own: [{ rules: { saturate: 1 } }], choice: 1 },
    { rule: 'Gaze of the Omnissiah', op: 'bccs', w: PB, foeTok: { bcgz: 1 }, mode: 'shoot', role: 'att', c: { obscured: 1 }, own: [{ rules: { seekLight: 1 }, noObscured: 1 }] },
  ],
  moves: {
    more: Object.fromEntries(['bcap', 'bcbr', 'bccs', 'bcgs', 'bcte'].map(k => [k, [['Transfer Power', '1AP']]])),
    absent: (x, n) => x.counter && n === 'Transfer Power',
    times: () => ({ 'Network Override': 2 }),
  },
  text: {},
  tokens: {
    'Prioritised Acquisition token': '=the marker is selected in the question about its control',
    'Network Counteract token': '=the app starts the free action at once',
  },
  stories: H => {
    const { st, text, acts, own, aim, roll, shoot, cast, go, kill, gmb, abt, can, why, ap, tok, gf, left, aplOf, ploy, ployNo, say, through, pend, btn, done, finish, stop } = Object.assign({ btn: H.btn }, require('../tale.cjs')(H)),
      { gam, first } = H;
    return [
      ['clade2.network', 'Noospheric Network: Transfer Power costs 1AP once per activation, not with an APL stat below 2; then one other servitor performs Network Counteract. Neurocyclic Reserve Cells: 0AP once per Turning Point', async s => {
        await s.meet([ME, 'bccs'], [AoD, 'iw'], { equip: [['Neurocyclic Reserve Cells']], with: ['bcte', 'bcsu'] });
        await go(s, s.a);
        await cast(s, 'Transfer Power');
        s.is(await ap(s), 0, 'AP with Neurocyclic Reserve Cells');
        s.ok(await why(s, 'unique:Transfer Power'), 'a second time in one activation');
        const t = await own(s, 'bcte');
        s.is(await can(s, 'abt', 'bcnw', `[data-v="${await own(s, 'bcsu')}"]`), false, 'a Tech-Priest counteracts');
        await abt(s, 'bcnw', t);
        s.ok(/Technomedic Servitor/.test(await text(s)) && /Network Counteract/.test(await text(s)), 'the other servitor');
        await stop(s).catch(() => 0);
        await s.run('end');
        await go(s, t);
        s.is(await why(s, 'unique:Transfer Power'), '', 'it is still activated as normal');
        await cast(s, 'Transfer Power');
        s.is(await ap(s), 1, 'AP the second time in the Turning Point');
        s.is(await can(s, 'abt', 'bcnw', `[data-v="${t}"]`), false, 'an operative that has counteracted');
        await s.run('end');
        const g = await own(s, 'bcap').catch(() => 0);
        if (g) {
          await s.run('minus', g, 'stun');
          await go(s, g);
          s.ok(await why(s, 'unique:Transfer Power'), 'with an APL stat of 1');
        }
      }],
      ['clade2.override', 'Network Override: Network Counteract or a free Dash, twice with different servitors. Datacoronal Accumulator: a D3 for 1CP', async s => {
        await s.meet([ME, 'bcsu'], [AoD, 'iw'], { with: ['bcte', 'bccs'] });
        const t = await own(s, 'bcte'),
          c = await own(s, 'bccs');
        await go(s, s.a);
        await cast(s, 'Network Override', t);
        await say(s, 'd');
        await s.run('act', 'unique:Network Override', 0, 0);
        s.is((await s.run('targets')).includes(t), false, 'the same servitor again');
        await s.run('target', c);
        await say(s, 'd');
        s.ok(await why(s, 'unique:Network Override'), 'a third time');
        const n = (await st(s)).cp[0];
        await cast(s, 'Datacoronal Accumulator');
        await say(s, 2).catch(() => pend(s, 2));
        await s.run('d3', 2);
        s.is((await st(s)).cp[0], n + 1, 'CP with a 2 and two markers');
      }],
      ['clade2.medic', 'Mechanosuture Array: 1 wound left, no change of the APL. Expedient Repair: D3+3 wounds, not for an operative that was saved in this Turning Point', async s => {
        await s.meet([ME, 'bccs'], [AoD, 'iw'], { with: ['bcte', 'bcgs'] });
        const t = await own(s, 'bcte'),
          g = await own(s, 'bcgs');
        await kill(s, s.a);
        await btn(s, 'pend');
        s.is([await left(s, s.a), await aplOf(s, s.a), await aplOf(s, t)], [1, 2, 2], 'wounds, APL of both');
        await stop(s).catch(() => 0);
        await s.run('put', g, { w: 2 });
        await go(s, t);
        await s.run('act', 'unique:Expedient Repair', 0, 0);
        s.is([(await s.run('targets')).includes(s.a), (await s.run('targets')).includes(g)], [false, true], 'the saved one, another one');
        await s.run('target', g);
        await s.run('d3', 2);
        s.is(await left(s, g), 7, 'wounds after D3 = 2');
      }],
      ['clade2.arcana', 'Seeker of Divine Arcana: free Omniscanner, order changed. Covert Guises: only in the first Turning Point', async s => {
        await first(s, [ME, 'bcta'], [AoD, 'iw'], { equip: [['Covert Guises']] });
        s.is(await can(s, 'gmb', 'bccg'), true, 'Covert Guises in the first Turning Point');
        const o = (await s.op(s.a)).order;
        await gmb(s, 'bcsd', 's');
        await say(s, s.b);
        await say(s, 'y').catch(() => pend(s, 'y'));
        s.is([await tok(s, s.b, 'bcom'), (await s.op(s.a)).order === o], [1, false], 'token, order changed');
        await gam(s, 0, 2);
        s.is([await can(s, 'gmb', 'bccg'), await can(s, 'gmb', 'bcsd'), await tok(s, s.b, 'bcom')], [false, true, 1], 'the second Turning Point');
      }],
      ['clade2.ploys', 'System Exorcism removes a change of the APL. Remote Access only for a Tech-Priest. Servile Surrogacy: a servitor takes the attack', async s => {
        await s.meet([ME, 'bcsu'], [AoD, 'iw'], { with: ['bccs'] });
        await s.run('cp', [6, 6]);
        const c = await own(s, 'bccs');
        await s.run('minus', c, 'stun');
        s.is(await aplOf(s, c), 1, 'APL with Stun');
        s.is(await ploy(s, 0, 'System Exorcism'), '', 'System Exorcism');
        await say(s, c);
        await say(s, 'stun');
        s.is(await aplOf(s, c), 2, 'APL after System Exorcism');
        await go(s, c);
        s.ok(await ployNo(s, 0, 'Remote Access'), 'Remote Access for a servitor');
        await s.run('end');
        await go(s, s.b);
        await aim(s, 'Bolt rifle', 'sht', s.a);
        await s.run('dice', [4, 1, 1, 1]);
        await s.run('next');
        s.is(await ploy(s, 0, 'Servile Surrogacy'), '', 'Servile Surrogacy');
        await s.run('pickTarget', c);
        await s.run('dice', [1, 1, 1]);
        await through(s);
        s.is([await left(s, s.a), await left(s, c)], [9, 8 - 7], 'wounds of the target and of the servitor');
        await s.run('end');
        await go(s, s.a);
        s.is(await ploy(s, 0, 'Remote Access'), '', 'Remote Access');
      }],
      ['clade2.apparatus', 'Concealed Apparatus: another weapon of the datacard once per battle. Breach: a marker', async s => {
        await s.meet([ME, 'bccs'], [AoD, 'iw'], { equip: [['Concealed Apparatus']], with: ['bcbr'] });
        await go(s, s.a);
        await abt(s, 'bcca');
        s.is(await can(s, 'abt', 'bcca'), false, 'a second time');
        await s.run('end');
        await go(s, await own(s, 'bcbr'));
        await cast(s, 'Breach');
        s.is(((await gf(s, 'bcK')) || [0])[0], 1, 'Breach marker');
      }],
    ];
  },
});

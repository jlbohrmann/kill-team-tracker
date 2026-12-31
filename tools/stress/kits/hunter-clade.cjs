/* Hunter Clade: written from the official rules. Fields: effects.cjs, coverage.cjs, parts/status.cjs */
const AoD = 'angel-of-death',
  ME = 'hunter-clade',
  GR = 'Galvanic rifle',
  RC = 'Radium carbine',
  DI = 'Doctrina Imperatives',
  OI = 'Omnissiah’s Imperative',
  D = (v, x) => Object.assign({ hcD: [v, ''] }, x);
module.exports = ({ both }) => ({
  name: 'Hunter Clade',
  always: {
    'Canticle of Elimination': x => x.op === 'hcra' && x.shoot && x.att && { rules: { punishing: 1 } },
    'Canticle of Shroudpsalm': x => x.op === 'hcip' && x.shoot && x.def && { hide: 1 },
    'Rad-Saturation': x => /^hcv[a-z]$/.test(x.op) && x.fight && { enemy: { asInjured: 1 } }, // within its own range
    'Canticle of the Glow': x => x.op === 'hcva' && x.fight && { enemy: { atk: -1 } },
    'Canticle of Destruction': x => x.op === 'hcrp' && x.fight && !x.def && { firstCrit: 1 },
    'Wasteland Stalker': x => /^hc(rp|sw)$/.test(x.op) && x.shoot && x.def && { cover: 'one' },
    'Targeting Protocol': x => /^hcr[adgsw]$/.test(x.op) && x.shoot && !x.def && !(x.acts || []).some(a => /^(rep|dash|chg|fb)$/.test(a)) && { rules: { lethal: 5 } },
  },
  effects: [
    { rule: DI, note: 'Protector, shooting', as: 'Protector', op: 'hcrw', w: GR, mode: 'shoot', role: 'att', game: D('p'), reroll: 'value' },
    ...both({ rule: DI, note: 'Protector, melee', control: 'Protector', op: 'hciw', w: 'Power weapon', game: D('p'), own: [{ asInjured: 1 }] }),
    { rule: DI, note: 'Conqueror, shooting', control: 'Conqueror', op: 'hcrw', w: GR, mode: 'shoot', role: 'att', game: D('c'), own: [{ asInjured: 1 }] },
    ...both({ rule: DI, note: 'Conqueror, melee', as: 'Conqueror', op: 'hciw', w: 'Power weapon', game: D('c'), reroll: 'value' }),
    { rule: DI, note: 'Bulwark', control: 'Bulwark', op: 'hcrw', mode: 'shoot', role: 'def', game: D('b'), own: [{ nd3: 1 }] },
    ...both({ rule: DI, note: 'Bulwark, melee', control: 'Bulwark', op: 'hciw', w: 'Power weapon', game: D('b'), own: [{ nd3: 1 }] }),
    { rule: DI, note: 'Aggressor', control: 'Aggressor', op: 'hcrw', mode: 'shoot', role: 'def', game: D('a'), own: [{ save: 1 }] },
    { rule: DI, note: 'Primary Mode without Deprecation', control: 'Conqueror', op: 'hcrw', w: GR, mode: 'shoot', role: 'att', game: D('c', { hcI: [1, 0] }), noChange: 1 },
    { rule: OI, note: 'Protector', op: 'hcrw', w: GR, mode: 'shoot', role: 'att', game: D('p'), fire: [OI], own: [{ rules: { severe: 1 } }] },
    { rule: OI, note: 'Conqueror', op: 'hcsw', w: 'Transonic blades', mode: 'fight', role: 'att', game: D('c'), fire: [OI], own: [{ again: 1 }] },
    { rule: OI, note: 'Bulwark', op: 'hcrw', mode: 'shoot', role: 'def', game: D('b'), tok: { hcoi: 1 }, base: [{ nd3: 1 }], own: [{ save: -1, dice: 1 }] },
    { rule: 'Rad-Saturation', op: 'hcvw', mode: 'shoot', role: 'def', own: [{ enemy: { asInjured: 1 } }], choice: 1 },
    ...both({ rule: 'Rad-Saturation', op: 'hcvw', w: 'Gun butt', extra: 'ALWAYS', own: [{ enemy: { asInjured: 1 } }] }),
    { rule: 'Debilitating Irradiation', apart: ['Rad-Saturation'], who: /^hcv/, op: 'hcvw', mode: 'shoot', role: 'def', strat: ['Debilitating Irradiation'], control: 'Rad-Saturation|Debilitating', own: [{ enemy: { asInjured: 1 } }, { statLess: [4, 1, 0] }], choice: 1 },
    ...both({ rule: 'Debilitating Irradiation', apart: ['Rad-Saturation'], who: /^hcv/, op: 'hcvw', w: 'Gun butt', strat: ['Debilitating Irradiation'], foeName: /power|chain|fist|claw|maul|sword|blade/i, foeDmg: 4, own: [{ statLess: [4, 1, 0] }] }),
    { rule: 'Canticle of the Glow', op: 'hcvw', with: ['hcva'], mode: 'shoot', role: 'def', own: [{ enemy: { atk: -1 } }], choice: 1 },
    ...both({ rule: 'Canticle of the Glow', op: 'hciw', w: 'Power weapon', with: ['hcva'], own: [{ enemy: { atk: -1 } }], choice: 1 }),
    { rule: 'Neurostatic Interference', op: 'hcrw', with: ['hciw'], mode: 'shoot', role: 'def', strat: ['Neurostatic Interference'], foeReroll: 'none', choice: 1 },
    ...both({ rule: 'Neurostatic Interference', op: 'hciw', w: 'Power weapon', strat: ['Neurostatic Interference'], foeReroll: 'none' }),
    { rule: 'Canticle of Destruction', op: 'hcsw', w: 'Transonic blades', with: ['hcrp'], mode: 'fight', role: 'att', own: [{ firstCrit: 1 }], choice: 1 },
    { rule: 'Canticle of Elimination', op: 'hcrw', w: GR, with: ['hcra'], mode: 'shoot', role: 'att', own: [{ rules: { punishing: 1 } }], choice: 1 },
    { rule: 'Canticle of Shroudpsalm', op: 'hciw', with: ['hcip'], mode: 'shoot', role: 'def', order: 'Conceal', c: { cover: 'light', conceal: 1, near: 0, vantage: 2 }, foeRule: ['seek', 'seekLight'], own: [{ hide: 1 }], choice: 1 },
    { rule: 'Targeting Protocol', op: 'hcrw', w: GR, mode: 'shoot', role: 'att', own: [{ rules: { lethal: 5 } }], extra: 'ALWAYS' },
    { rule: 'Targeting Protocol', note: 'after a Reposition', op: 'hcrw', w: GR, mode: 'shoot', role: 'att', act: ['rep'], noChange: 1 },
    { rule: 'Spot', op: 'hcvw', w: RC, with: ['hcvs'], mode: 'shoot', role: 'att', foeTok: { hcst: 1 }, c: { obscured: 1 }, own: [{ rules: { seekLight: 1 }, noObscured: 1 }], choice: 1 },
    { rule: 'Refractor Field', op: 'hcrw', mode: 'shoot', role: 'def', equip: 'Refractor Field', foeRule: ['piercing'], own: [{ piercing: -1 }], choice: 1 },
  ],
  text: {},
  tokens: {},
  stories: H => {
    const { st, text, acts, own, aim, roll, shoot, cast, go, kill, gmb, abt, can, why, ap, tok, gf, of: field, left, aplOf, ploy, ployNo, pend, who, say, through, strikes, fight, fdice } = require('../tale.cjs')(H),
      { gam, btn, first } = H;
    return [
      ['clade.imperative', 'Doctrina Imperatives, Protector Imperative, Conqueror Imperative, Bulwark Imperative, Aggressor Imperative, Neutral Imperative: one per Turning Point, Move 1" more or less', async s => {
        await first(s, [ME, 'hcrw'], [AoD, 'iw']);
        await gmb(s, 'hcdi', 'a').catch(async () => (await gmb(s, 'hcdi'), gmb(s, 'hcdi', 'a')));
        s.is((await s.op(s.a)).move, 7, 'Move with the Aggressor Imperative');
        await gam(s, 0, 2);
        s.is((await s.op(s.a)).move, 6, 'Move in the next Turning Point before a selection');
        await gmb(s, 'hcdi', 'b').catch(async () => (await gmb(s, 'hcdi'), gmb(s, 'hcdi', 'b')));
        s.is((await s.op(s.a)).move, 5, 'Move with the Bulwark Imperative');
      }],
      ['clade.edict', 'Control Edict: the leader and another operative one after the other. Extremis Mind-link: 0CP, both at the same time, once per battle', async s => {
        await s.meet([ME, 'hcra'], [AoD, 'iw'], { equip: [['Extremis Mind-link']], with: ['hcrw'] });
        await s.run('cp', [6, 6]);
        s.is(await ployNo(s, 0, 'Control Edict'), '', 'Control Edict');
        const l = await s.run('ployState', 0, 'Control Edict');
        s.ok(/Mind-link/.test(JSON.stringify(l) + (await s.run('text', 'body', 1))), 'Extremis Mind-link is not offered');
      }],
      ['clade.override', 'Command Override: another imperative for the active operative, 0CP if it is visible to the leader (Control Protocol). Accelerant Agents: two Fight actions, one is free', async s => {
        await s.meet([ME, 'hcsw'], [AoD, 'iw'], { ploys: [['Accelerant Agents'], []], with: ['hcrp'] });
        await s.run('cp', [6, 6]);
        await s.run('activate', s.a, 'Engage');
        await s.run('near', 1);
        s.is(await ploy(s, 0, 'Command Override'), '', 'Command Override');
        await pend(s, 'a').catch(async () => (await say(s, s.a), pend(s, 'a')));
        s.is((await s.op(s.a)).move, 7, 'Move with the Aggressor Imperative');
        await s.run('act', 'fgt', 0, 1);
        s.is([await ap(s), await why(s, 'fgt')], [0, ''], 'AP after the first Fight action, a second one');
        await s.run('act', 'fgt', 0, 1);
        s.is(await ap(s), 1, 'AP after the second Fight action');
      }],
      ['clade.support', 'Signal: +1 APL for another operative. Redundancy Systems: D3+2 wounds at the start of an activation, once per Turning Point', async s => {
        await s.meet([ME, 'hcrd'], [AoD, 'iw'], { equip: [['Redundancy Systems']], with: ['hcrw'] });
        const w = await own(s, 'hcrw');
        await go(s, s.a);
        await cast(s, 'Signal', w);
        s.is(await aplOf(s, w), 3, 'APL');
        await s.run('end');
        await s.run('put', w, { w: 1 });
        await go(s, w);
        await abt(s, 'hcre');
        await abt(s, 'hcre', undefined, 2).catch(() => 0);
        s.is(await left(s, w), 5, 'wounds after D3+2 = 4');
        s.is(await can(s, 'abt', 'hcre'), false, 'a second time');
      }],
      ['clade.scouting', 'Scouting Protocol: free Dash for Rangers with Conceal, not in the first Turning Point. Rad Bombardment: 4+ APL −1, 6 also D3 damage, once per battle, from the second Turning Point on', async s => {
        await first(s, [ME, 'hcrw'], [AoD, 'iw'], { equip: [['Rad Bombardment']] });
        s.is([!!(await ployNo(s, 0, 'Scouting Protocol')), await can(s, 'gmb', 'hcrb')], [true, false], 'in the first Turning Point');
        await gam(s, 0, 2);
        await s.run('cp', [6, 6]);
        s.is(await ployNo(s, 0, 'Scouting Protocol'), '', 'Scouting Protocol');
        await gmb(s, 'hcrb');
        const n = await aplOf(s, s.b);
        await say(s, s.b);
        await say(s, 'a');
        await btn(s, 'pendx').catch(() => 0);
        s.is(await aplOf(s, s.b), n - 1, 'APL after a 4');
        s.is(await can(s, 'gmb', 'hcrb'), false, 'a second time');
      }],
      ['clade.overload', 'Scrapcode Overload: for an Infiltrator, also in the activation of an enemy operative', async s => {
        await s.meet([ME, 'hciw'], [AoD, 'iw'], {});
        await s.run('cp', [6, 6]);
        await go(s, s.b);
        s.is(await ploy(s, 0, 'Scrapcode Overload'), '', 'ploy');
        if (!(await tok(s, s.a, 'hcso'))) await say(s, s.a);
        s.is(await tok(s, s.a, 'hcso'), 1, 'token');
      }],
    ];
  },
});

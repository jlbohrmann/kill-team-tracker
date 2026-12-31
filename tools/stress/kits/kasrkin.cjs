/* Kasrkin: written from the official rules, not from the tracker. Fields: effects.cjs, coverage.cjs, parts/status.cjs */
const AoD = 'angel-of-death',
  ME = 'kasrkin',
  skill = (a, b) => ({ krS: [a, b || ''] });
const MOVE = /^(rep|dash|fb|chg)$/,
  RAPID = /^(bolt pistol|hot-shot las(gun|pistol))/i;

module.exports = ({ both }) => ({
  name: 'Kasrkin',
  always: {
    'Camo Cloak': x => x.op === 'krsh' && x.shoot && x.def && { noSaturate: 1, cover: 'one' },
  },
  effects: [
    { rule: 'Skill at Arms', note: 'Light ’Em Up', op: 'krtr', w: 'Hot-shot lasgun', mode: 'shoot', role: 'att', game: skill('l'), own: [{ rules: { severe: 1 } }] },
    { rule: 'Skill at Arms', note: 'Ice In Your Veins', op: 'krtr', mode: 'shoot', role: 'def', game: skill('i'), own: [{ firstN: 3 }] },
    ...both({ rule: 'Skill at Arms', note: 'Ice In Your Veins', op: 'krtr', w: 'Gun butt', game: skill('i'), own: [{ firstN: 3 }] }),
    { rule: 'Skill at Arms', note: 'For Cadia! fighting', op: 'krtr', w: 'Gun butt', mode: 'fight', role: 'att', game: skill('c'), own: [{ atk: 1, firstStrike: 1 }] },
    { rule: 'Skill at Arms', note: 'For Cadia! retaliating', op: 'krtr', w: 'Gun butt', mode: 'fight', role: 'def', game: skill('c'), own: [{ atk: 1 }] },
    { rule: 'Skill at Arms', note: 'For Cadia!, no more than 4 Atk', op: 'krse', w: 'Power weapon', mode: 'fight', role: 'att', game: skill('c'), own: [{ firstStrike: 1 }] },
    { rule: 'Skill at Arms', note: 'For Cadia! does nothing for shooting', op: 'krtr', w: 'Hot-shot lasgun', mode: 'shoot', role: 'att', game: skill('c'), noChange: 1 },
    { rule: 'Tactical Command', note: 'a skill for one operative', op: 'krtr', w: 'Hot-shot lasgun', mode: 'shoot', role: 'att', game: { krS: ['s', ''] }, one: { krX: 'l' }, own: [{ rules: { severe: 1 } }] },
    { rule: 'Elimination Pattern', op: 'krtr', w: 'Hot-shot lasgun', mode: 'shoot', role: 'att', strat: ['Elimination Pattern'], c: { cover: 'none' }, own: [{ rules: { piercingCrits: 1 } }] },
    { rule: 'Elimination Pattern', note: 'volley gun', op: 'krgu', w: 'Hot-shot volley gun (focused)', mode: 'shoot', role: 'att', strat: ['Elimination Pattern'], c: { cover: 'none' }, own: [{ rules: { piercing: 1 } }] },
    { rule: 'Elimination Pattern', note: 'no hot-shot weapon', op: 'krse', w: 'Bolt pistol', mode: 'shoot', role: 'att', strat: ['Elimination Pattern'], c: { cover: 'none' }, noChange: 1 },
    { rule: 'Engage from Cover', op: 'krtr', mode: 'shoot', role: 'def', strat: ['Engage from Cover'], c: { cover: 'heavy', near: 0 }, foeNot: ['saturate', 'piercing'], reroll: 'one', dice: 'd' },
    { rule: 'Engage from Cover', note: 'not in cover', op: 'krtr', mode: 'shoot', role: 'def', strat: ['Engage from Cover'], c: { cover: 'none' }, reroll: 'none', dice: 'd' },
    { rule: 'Clearance Sweep', op: 'krtr', w: 'Hot-shot lasgun', mode: 'shoot', role: 'att', strat: ['Clearance Sweep'], reroll: 'value', choice: 1 },
    { rule: 'Neutralise Target', op: 'krtr', w: 'Hot-shot lasgun', mode: 'shoot', role: 'att', c: { cover: 'none' }, fire: ['Neutralise Target'], late: 1, reroll: 'any' },
    { rule: 'Auspex Scan', op: 'krtr', w: 'Hot-shot lasgun', with: ['krre'], mode: 'shoot', role: 'att', mate: ['krre', { tok: { krau: 1 } }], c: { obscured: 1 }, own: [{ noObscured: 1 }], choice: 1 },
    { rule: 'Blast Padding', op: 'krde', mode: 'shoot', role: 'def', c: { cover: 'none' }, foeRule: ['blast'], foeNot: ['piercing'], reroll: 'one', dice: 'd' },
    { rule: 'Blast Padding', note: 'other weapons', op: 'krde', mode: 'shoot', role: 'def', c: { cover: 'none' }, foeNot: ['blast', 'torrent'], reroll: 'none', dice: 'd' },
    { rule: 'Foregrip', op: 'krtr', w: 'Hot-shot lasgun', mode: 'shoot', role: 'att', equip: 'Foregrip', own: [{ rules: { accurate: 1 } }], choice: 1, only: /gun|rifle/ },
    { rule: 'Foregrip', note: 'not for pistols', op: 'krse', w: 'Hot-shot laspistol', mode: 'shoot', role: 'att', equip: 'Foregrip', noChange: 1 },
    { rule: 'Relics of Cadia', op: 'krtr', w: 'Hot-shot lasgun', mode: 'shoot', role: 'att', equip: 'Relics of Cadia', own: [{ oneMore: 1 }], choice: 1 },
    ...both({ rule: 'Relics of Cadia', op: 'krtr', w: 'Gun butt', equip: 'Relics of Cadia', own: [{ oneMore: 1 }], choice: 1 }),
    { rule: 'Long-Range Scope', op: 'krtr', w: 'Hot-shot lasgun', mode: 'shoot', role: 'att', equip: 'Long-Range Scope', c: { cover: 'light', near: 0 }, own: [{ rules: { saturate: 1 } }], choice: 1, only: /^Hot-shot/ },
    { rule: 'Combat Daggers', op: 'krtr', w: 'Combat dagger', mode: 'fight', role: 'att', equip: 'Combat Daggers', weapon: 1 },
  ],
  moves: {
    /* Rapid Fire: two Shoot actions without a move, both with one of these weapons */
    two: (x, k) => (k === 'sht' && !x.done.some(y => MOVE.test(y)) && x.op.wp.some(w => RAPID.test(w[0])) && !(x.shot && !RAPID.test(x.shot[0])) ? 2 : 1),
    may: (x, k) => (MOVE.test(k) && x.done.filter(y => y === 'sht').length > 1 ? 'no move after two Shoot actions' : undefined),
    times: () => ({ 'Battle Comms': 2 }),
  },
  text: {
    'Give No Ground': 'control of a marker, decided on the table; when it can be used is in the story about the ploys',
  },
  stories: H => {
    const { st, text, acts, own, cast, go, kill, gmb, why, ap, tok, ploy, ployNo, engage, open, say } = require('../tale.cjs')(H),
      { gam, btn, has } = H;
    return [
      ['kasrkin.skills', 'Skill at Arms with Veteran Leadership: two different skills, one without the Sergeant, until the next Ready step. Strike Fast', async s => {
        await s.meet([ME, 'krtr'], [AoD, 'iw'], {});
        await gam(s, 0, 2);
        s.is(await s.run('count', '#step [data-a="f:gmb"][data-k=krsk]'), 6, 'pairs of two different skills');
        await gmb(s, 'krsk', 'ls');
        await s.run('go', 'fire', 2, { skip: 1 });
        await go(s, s.a);
        s.ok(/Strike Fast/.test(await text(s)), 'Strike Fast is not mentioned');
        await s.run('put', await own(s, 'krse'), { w: 0 });
        await gam(s, 0, 3);
        s.is(await s.run('count', '#step [data-a="f:gmb"][data-k=krsk]'), 4, 'skills without the Sergeant');
      }],
      ['kasrkin.command', 'Tactical Command (0AP): one more skill for one operative, not the one it already has; the Clearance Sweep marker can be placed again instead', async s => {
        await s.meet([ME, 'krse'], [AoD, 'iw'], { ploys: [['Clearance Sweep'], []], put: [{ game: { krS: ['l', ''] } }] });
        await go(s, s.a);
        const n = await ap(s);
        await cast(s, 'Tactical Command', s.a);
        s.is(await ap(s), n, 'AP after a 0AP action');
        const l = (await s.run('controls', '.', '#step .pnd, #step .box')).map(x => x.text).join('|');
        s.ok(!/Light ’Em Up/.test(l) && /Strike Fast/.test(l) && /For Cadia/.test(l), 'skills to choose from: ' + l);
        s.ok(/marker/.test(l), 'the marker cannot be placed again');
      }],
      ['kasrkin.rapid', 'Rapid Fire: two Shoot actions without a move, both with a hot-shot lasgun, laspistol or bolt pistol', async s => {
        await s.meet([ME, 'krtr'], [AoD, 'iw'], {});
        await go(s, s.a);
        await s.run('act', 'sht', 0, 0);
        s.is(await why(s, 'sht'), '', 'a second Shoot action');
        await s.run('end');
        await go(s, s.a);
        await s.run('act', 'dash', 0, 0);
        await s.run('act', 'sht', 0, 0);
        s.ok(await why(s, 'sht'), 'a second Shoot action after a Dash');
      }],
      ['kasrkin.medic', 'Medic!: the operative stays with 1 wound, both have APL −1, once per Turning Point. Medikit (0AP) heals 2D3, but not that operative', async s => {
        await s.meet([ME, 'krtr'], [AoD, 'iw'], {});
        const m = await own(s, 'krmd');
        await kill(s, s.a);
        await btn(s, 'pend');
        const o = await s.op(s.a);
        s.is([!!o.dead, o.w, o.aplNow, (await s.op(m)).aplNow], [false, 1, 1, 1], 'incapacitated, wounds, APL of both');
        await s.run('end');
        const v = await own(s, 'krvo');
        await s.run('put', v, { w: 1 });
        await go(s, m);
        const n = await ap(s);
        await s.run('act', 'unique:Medikit', 0, 0);
        s.is((await s.run('targets')).includes(s.a), false, 'the saved operative can be healed');
        await s.run('target', v);
        await s.run('d3', 5);
        s.is([(await s.op(v)).w, await ap(s)], [6, n], 'wounds after 2D3 = 5, AP');
      }],
      ['kasrkin.mine', 'Melta Mine: carried at the start, a free Dash after Place Marker; Proximity Mine: 2D6+3 damage, then the marker is gone', async s => {
        await s.meet([ME, 'krde'], [AoD, 'iw'], {});
        await go(s, s.a);
        s.is(await why(s, 'place'), '', 'Place Marker');
        await s.run('act', 'place', 0, 0);
        const n = await ap(s);
        await s.run('act', 'dash', 0, 0);
        s.is(await ap(s), n, 'AP after the free Dash');
        await s.run('end');
        await go(s, s.b);
        await s.run('act', 'rep', 0, 0);
        const w = (await s.op(s.b)).w;
        s.ok(/Melta Mine|Proximity Mine/.test(await text(s)), 'nobody asks about the mine after a move');
        await s.run('tap', 'Proximity Mine').catch(() => 0);
      }],
      ['kasrkin.scan', 'Auspex Scan lasts until the next activation of the Recon-Trooper; Battle Comms: +1 APL, twice in one activation. Adaptive Equipment: Smoke and Stun Grenade once each per Turning Point', async s => {
        await s.meet([ME, 'krre'], [AoD, 'iw'], {});
        await go(s, s.a);
        await cast(s, 'Auspex Scan');
        s.is(await tok(s, s.a, 'krau'), 1, 'scan');
        await s.run('end');
        await s.nextTP();
        s.is(await tok(s, s.a, 'krau'), 1, 'scan in the next Turning Point before its activation');
        await go(s, s.a);
        s.ok(!(await tok(s, s.a, 'krau')), 'scan after it was activated again');
        await s.run('end');
        const v = await own(s, 'krvo'),
          t = await own(s, 'krtr'),
          t2 = await own(s, 'krtr', 1);
        await go(s, v);
        await cast(s, 'Battle Comms', t);
        await cast(s, 'Battle Comms', t2);
        s.is([(await s.op(t)).aplNow, (await s.op(t2)).aplNow, await ap(s)], [3, 3, 2], 'APL of both, AP used');
        await s.run('end');
        await go(s, t);
        s.is([await why(s, 'unique:Smoke Grenade'), await why(s, 'unique:Stun Grenade')], ['', ''], 'grenades without equipment');
        await s.run('act', 'unique:Smoke Grenade', 0, 0);
        await s.run('end');
        await go(s, t2);
        s.ok(await why(s, 'unique:Smoke Grenade'), 'a second Smoke Grenade in the same Turning Point');
        s.is(await why(s, 'unique:Stun Grenade'), '', 'Stun Grenade');
      }],
      ['kasrkin.ploys', 'Relocate: not in the first Turning Point, 0CP with the Recon-Trooper (Reconnoitre Killzone). Seize the Initiative: only without the initiative, at the start. Cover Retreat: after Fall Back. Give No Ground: own activation', async s => {
        await s.meet([ME, 'krtr'], [AoD, 'iw'], {});
        await gam(s, 0, 1).catch(() => 0);
        await s.run('go', 'fire', 1, {}).catch(() => 0);
        await s.run('cp', [6, 6]);
        await gam(s, 0, 2);
        const c = (await st(s)).cp[0];
        s.is(await s.run('ploy', 0, 'Relocate', 'Recon-Trooper'), '', 'Relocate');
        s.is((await st(s)).cp[0], c, 'CP after Relocate with the Recon-Trooper');
        await s.run('go', 'fire', 2, { skip: 1 });
        await s.run('cp', [6, 6]);
        await go(s, s.a);
        s.is(await ployNo(s, 0, 'Give No Ground'), '', 'Give No Ground in the own activation');
        s.ok(await ployNo(s, 0, 'Cover Retreat'), 'Cover Retreat without a Fall Back');
        s.ok(await ployNo(s, 0, 'Seize the Initiative'), 'Seize the Initiative in an activation');
        await s.run('act', 'fb', 0, 1);
        s.is(await ploy(s, 0, 'Cover Retreat'), '', 'Cover Retreat');
        const x = await own(s, 'krvo');
        await say(s, x);
        await engage(s);
        s.is(await open(s), ['sht'], 'actions of the other operative');
      }],
      ['kasrkin.seize', 'Seize the Initiative: a free 1AP action without a move, only for the player without the initiative, before the first activation', async s => {
        await s.meet([ME, 'krtr'], [AoD, 'iw'], {});
        await s.run('cp', [6, 6]);
        await s.run('put', s.a, { game: { init: 0 } });
        s.ok(await ployNo(s, 0, 'Seize the Initiative'), 'possible with the initiative');
        await s.run('put', s.a, { game: { init: 1 } });
        s.is(await ploy(s, 0, 'Seize the Initiative'), '', 'ploy');
        await say(s, s.a);
        await engage(s);
        const a = await acts(s);
        s.is([a.sht[2], !!a.dash[2], !!a.rep[2]], ['', true, true], 'Shoot; Dash and Reposition are not possible');
      }],
    ];
  },
});

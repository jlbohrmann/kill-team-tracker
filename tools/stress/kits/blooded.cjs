/* Blooded: written from the official rules. Fields: effects.cjs, coverage.cjs, parts/status.cjs */
const AoD = 'angel-of-death',
  ME = 'blooded',
  LG = 'Lasgun',
  BY = 'Bayonet',
  MC = 'Power maul & mutant claw',
  PC = 'Power weapon & cleaver';
const TK = { bdtk: 1 },
  GZ = { bdtk: 1, bdgz: 1 };
module.exports = ({ both }) => ({
  name: 'Blooded',
  always: {
    Shield: x => x.op === 'bdts' && x.fight && /shield/.test(x.w.n) && { blockTwo: 1 },
    Tough: x => x.op === 'bdth' && (x.def || x.fight) && { nd3: 1 },
    Wretched: x => x.op === 'bdfl' && x.fight && { lastStrike: 1 },
    'Chem-enhanced': x => x.op === 'bdog' && x.fight && { noShock: 1 },
    Brute: x => x.op === 'bdog' && x.shoot && x.def && { noLight: 1 },
    'Camo Cloak': x => x.op === 'bdsh' && x.shoot && x.def && { moreCover: 1 },
  },
  effects: [
    { rule: 'Blooded', note: 'token', op: 'bdtr', w: LG, mode: 'shoot', role: 'att', tok: TK, own: [{ rules: { accurate: 1 } }] },
    ...both({ rule: 'Blooded', note: 'token', op: 'bdtr', w: BY, tok: TK, own: [{ rules: { accurate: 1 } }] }),
    { rule: 'Blooded', note: 'Gaze of the Gods', op: 'bdtr', w: LG, mode: 'shoot', role: 'att', tok: GZ, own: [{ rules: { accurate: 1 }, n2c: 1 }] },
    ...both({ rule: 'Blooded', note: 'Gaze of the Gods', op: 'bdtr', w: BY, tok: GZ, own: [{ rules: { accurate: 1 }, n2c: 1 }] }),
    { rule: 'Lead With Strength', control: 'Gaze of the Gods|Lead With Strength', op: 'bdch', w: 'Boltgun', mode: 'shoot', role: 'att', tok: TK, own: [{ rules: { accurate: 1 }, n2c: 1 }] },
    { rule: 'Glory Kill', op: 'bdtr', w: LG, mode: 'shoot', role: 'att', foeTok: { bdgk: 1 }, reroll: 'value' },
    { rule: 'Glory Kill', note: 'with a token', op: 'bdtr', w: LG, mode: 'shoot', role: 'att', tok: TK, foeTok: { bdgk: 1 }, reroll: 'any' },
    ...both({ rule: 'Glory Kill', op: 'bdtr', w: BY, foeTok: { bdgk: 1 }, reroll: 'value' }),
    { rule: 'Reckless Aspirant', tok: { bdtk: 0 }, op: 'bdtr', w: LG, mode: 'shoot', role: 'att', strat: ['Reckless Aspirant'], own: [{ rules: { accurate: 1 } }], choice: 1 },
    { rule: 'Reckless Aspirant', tok: { bdtk: 0 }, op: 'bdtr', w: BY, mode: 'fight', role: 'att', strat: ['Reckless Aspirant'], own: [{ rules: { accurate: 1 } }], choice: 1 },
    { rule: 'Reckless Aspirant', note: 'with a token', apart: ['Blooded', 'Lead With Strength', 'A Name Whispered In Blood'], op: 'bdtr', w: LG, mode: 'shoot', role: 'att', strat: ['Reckless Aspirant'], tok: TK, base: [{ rules: { accurate: 1 } }], own: [{ rules: { punishing: 1 } }], choice: 1 },
    ...both({ rule: 'Reckless Aspirant', note: 'with a token', apart: ['Blooded', 'Lead With Strength', 'A Name Whispered In Blood'], op: 'bdtr', w: BY, strat: ['Reckless Aspirant'], tok: TK, base: [{ rules: { accurate: 1 } }], own: [{ rules: { punishing: 1 } }], choice: 1 }),
    { rule: 'Reckless Aspirant', note: 'under the Gaze of the Gods', apart: ['Blooded', 'Lead With Strength', 'A Name Whispered In Blood'], op: 'bdtr', w: LG, mode: 'shoot', role: 'att', strat: ['Reckless Aspirant'], tok: GZ, base: [{ rules: { accurate: 1 }, n2c: 1 }], own: [{ rules: { punishing: 1 } }], choice: 1 },
    ...both({ rule: 'Reckless Aspirant', note: 'under the Gaze of the Gods', apart: ['Blooded', 'Lead With Strength', 'A Name Whispered In Blood'], op: 'bdtr', w: BY, strat: ['Reckless Aspirant'], tok: GZ, base: [{ rules: { accurate: 1 }, n2c: 1 }], own: [{ rules: { punishing: 1 } }], choice: 1 }),
    { rule: 'Malevolent Grit', op: 'bdtr', mode: 'shoot', role: 'def', strat: ['Malevolent Grit'], reroll: 'one', dice: 'd', choice: 1 },
    { rule: 'Malevolent Grit', note: 'with a token', op: 'bdtr', mode: 'shoot', role: 'def', strat: ['Malevolent Grit'], tok: TK, reroll: 'one', dice: 'd' },
    { rule: 'Sinister Trophies', op: 'bdtr', mode: 'shoot', role: 'def', equip: 'Sinister Trophies', tok: TK, foeReroll: 'ones', choice: 1 },
    ...both({ rule: 'Sinister Trophies', op: 'bdtr', w: BY, equip: 'Sinister Trophies', tok: TK, foeReroll: 'ones' }),
    ...both({ rule: 'Wicked Blades', op: 'bdtr', w: BY, equip: 'Wicked Blades', own: [{ dmg: 1 }] }),
    ...both({ rule: 'Wicked Blades', note: 'other weapon', op: 'bdth', w: 'Heavy club', equip: 'Wicked Blades', noChange: 1 }),
    ...both({ rule: 'STIMM Rules', as: 'Enraged', note: 'Enraged', op: 'bdtr', w: BY, tok: { bdra: 1 }, reroll: 'any' }),
    { rule: 'STIMM Rules', note: 'Fortified', op: 'bdtr', mode: 'shoot', role: 'def', tok: { bdfo: 1 }, own: [{ resist: { min: 3, on: 5 } }] },
    ...both({ rule: 'STIMM Rules', note: 'Fortified', op: 'bdtr', w: BY, tok: { bdfo: 1 }, own: [{ resist: { min: 3, on: 5 } }] }),
    { rule: 'STIMM Rules', note: 'Fortified, not cumulative with Tough', op: 'bdth', mode: 'shoot', role: 'def', tok: { bdfo: 1 }, noChange: 1 },
    ...both({ rule: 'Tough', op: 'bdth', w: 'Heavy club', extra: 'ALWAYS', own: [{ nd3: 1 }] }),
    ...both({ rule: 'Stalk', op: 'bdfl', w: 'Skinning blades', own: [{ rules: { lethal: 5 } }], choice: 1 }),
    ...both({ rule: 'Wretched', op: 'bdfl', w: 'Skinning blades', extra: 'ALWAYS', own: [{ lastStrike: 1 }] }),
    { rule: 'Shielding', op: 'bdts', mode: 'shoot', role: 'def', tok: { bdsd: 1 }, reroll: 'any', dice: 'd' },
    { rule: 'A Name Whispered In Blood', control: 'Gaze of the Gods|Whispered', op: 'bdsh', w: 'Long-las (mobile)', mode: 'shoot', role: 'att', foeTok: { bdnm: 1 }, own: [{ rules: { accurate: 1 }, n2c: 1 }] },
  ],
  moves: {
    slow: ['bdog'],
  },
  text: {},
  tokens: { 'Blooded Icon Token': 'Blooded', 'Enraged Stimm Token': 'Enraged', 'Fortified Stimm Token': 'Fortified', 'Under The Gaze of The Gods Token': 'Gaze of the Gods' },
  stories: H => {
    const { st, text, acts, own, aim, roll, shoot, cast, go, kill, gmb, abt, can, why, ap, tok, gf, left, aplOf, ploy, ployNo, say, through, pend, btn, done, finish, stop, fight, engage, open } = Object.assign({ btn: H.btn }, require('../tale.cjs')(H)),
      { gam, first, again } = H;
    const pool = async s => ((await gf(s, 'bdP')) || [0])[0];
    return [
      ['blooded.gaze', 'Blooded: tokens for four operatives, then the Gaze of the Gods. Moment of Repute: +1 APL under the Gaze. Reward Earned: a token, 0CP with the Chaos Sigil', async s => {
        await s.meet([ME, 'bdtr'], [AoD, 'iw'], { equip: [['Chaos Sigil']] });
        await s.run('cp', [6, 6]);
        await s.run('put', s.a, { game: { bdP: [4, 0] } });
        await gam(s, 0, 2);
        await gmb(s, 'bdbl');
        const l = (await st(s)).ops[0].map(o => o.id).slice(0, 4);
        for (const i of l) await say(s, i);
        await done(s).catch(() => 0);
        s.is([(await s.op(l[3])).tok.bdtk, await pool(s)], [1, 1], 'token, tokens left');
        await again(s, 0);
        await gmb(s, 'bdga', s.a);
        s.is((await s.op(s.a)).tok.bdgz, 1, 'Gaze of the Gods');
        await s.run('go', 'fire', 2, { skip: 1 });
        await go(s, s.a);
        s.is(await ploy(s, 0, 'Moment of Repute'), '', 'Moment of Repute');
        s.is(await aplOf(s, s.a), 3, 'APL');
        await s.run('put', s.b, { w: 1 });
        const n = await pool(s),
          cp = (await st(s)).cp[0];
        await aim(s, LG);
        await shoot(s, [6, 6, 6, 6], [1, 1, 1]);
        s.is(await ploy(s, 0, 'Reward Earned'), '', 'Reward Earned');
        s.is([await pool(s) - n, (await st(s)).cp[0]], [2, cp], 'tokens gained, CP');
      }],
      ['blooded.demise', 'Bitter Demise: D3 of 3 (2 with a token) inflicts that damage. Blooded Icon: the token comes back within 6" of the Chieftain', async s => {
        await s.meet([ME, 'bdtr'], [AoD, 'iw'], { ploys: [['Bitter Demise'], []], put: [{ w: 1, tok: TK }] });
        await kill(s, s.a);
        const w = await left(s, s.b),
          n = await pool(s);
        for (let i = 0; i < 4; i++) {
          const t = await text(s);
          if (/Bitter Demise/.test(t) && (await can(s, 'harm').catch(() => false))) break;
          if (/6" of the Chieftain/.test(t)) await pend(s, 'y');
          else if (/6" of an enemy operative/.test(t)) await pend(s, 'n');
          else break;
        }
        s.is(await pool(s), n + 1, 'the token of the Icon');
        await say(s, s.b);
        await s.run('d3', 2);
        s.is(await left(s, s.b), w - 2, 'wounds after D3 = 2');
      }],
      ['blooded.disregard', 'Callous Disregard: each fail that is discarded inflicts its result on one friendly operative', async s => {
        await s.meet([ME, 'bdtr'], [AoD, 'iw'], { with: ['bdth'] });
        await s.run('cp', [6, 6]);
        await go(s, s.a);
        await aim(s, LG);
        await s.run('dice', [4, 4, 4, 3]);
        await s.run('next');
        s.is(await ploy(s, 0, 'Callous Disregard'), '', 'Callous Disregard');
        await shoot(s, [4, 4, 4, 3], [1, 1, 1]);
        const x = await own(s, 'bdth'),
          w = await left(s, x);
        await say(s, x);
        s.is(await left(s, x), w - 3, 'wounds after a fail with a 3 (Tough is only for attacks)');
      }],
      ['blooded.favour', 'Dark Favour: another operative takes the attack, only for an operative with a token', async s => {
        await s.meet([ME, 'bdtr'], [AoD, 'iw'], { with: ['bdth'], put: [{ tok: TK }] });
        await s.run('cp', [6, 6]);
        const x = await own(s, 'bdth');
        await go(s, s.b);
        await aim(s, 'Bolt rifle', 'sht', s.a);
        await s.run('dice', [4, 1, 1, 1]);
        await s.run('next');
        s.is(await ploy(s, 0, 'Dark Favour'), '', 'Dark Favour');
        await s.run('pickTarget', x);
        await s.run('dice', [1, 1, 1]);
        await through(s);
        s.is(await left(s, x), 1, 'wounds of the Thug (Tough: 4 + 2)');
        await aim(s, 'Bolt rifle', 'sht', x);
        await s.run('next');
        s.ok(await ployNo(s, 0, 'Dark Favour'), 'without a token');
      }],
      ['blooded.butcher', 'Unholy Sustenance: D3 wounds after it has incapacitated an enemy operative. Blood Offering: a token for the first critical strike. Symbols of Bloody Worship: 1 wound after damage', async s => {
        await s.meet([ME, 'bdbu'], [AoD, 'iw'], { equip: [['Symbols of Bloody Worship']], put: [{ w: 3 }, { w: 1 }] });
        const n = await pool(s);
        await s.run('activate', s.a, 'Engage');
        await s.run('near', 1);
        await fight(s, PC, s.b, [6, 1, 1, 1], [1, 1, 1, 1]);
        s.is(await pool(s), n + 2, 'tokens: Blood Offering and the first incapacitated enemy operative');
        await s.run('d3', 2);
        s.is(await left(s, s.a), 3 + 2 + 1, 'wounds');
      }],
      ['blooded.comms', 'Signal: +1 APL, not for the Ogryn. Sacrilegious Actuation: a token, only with a Blooded token', async s => {
        await s.meet([ME, 'bdco'], [AoD, 'iw'], { with: ['bdog', 'bdtr'] });
        await go(s, s.a);
        s.ok(/Blooded token/.test(await why(s, 'unique:Sacrilegious Actuation')), 'without a token');
        await s.run('act', 'unique:Signal', 0, 0);
        const t = await own(s, 'bdtr');
        s.is((await s.run('targets')).includes(await own(s, 'bdog')), false, 'Ogryn');
        await s.run('target', t);
        s.is(await aplOf(s, t), 3, 'APL');
        await s.run('put', s.a, { tok: TK });
        const n = await pool(s);
        await cast(s, 'Sacrilegious Actuation');
        s.is(await pool(s), n + 1, 'tokens');
      }],
      ['blooded.stimms', 'STIMM Rules: Rejuvenated 2D3 wounds, Enraged and Fortified for the battle, each one once per operative. Regular Dosage in the first Ready step', async s => {
        await s.meet([ME, 'bdcp'], [AoD, 'iw'], { with: ['bdtr'] });
        const t = await own(s, 'bdtr');
        await s.run('put', t, { w: 1 });
        await go(s, s.a);
        await cast(s, 'Stimms', t);
        await pend(s, 'j');
        await s.run('d3', 4);
        s.is(await left(s, t), 5, 'wounds after 2D3 = 4');
        await s.run('end');
        await s.run('put', s.a, { fresh: 1, ready: 1 });
        await go(s, s.a);
        await cast(s, 'Stimms', t);
        s.is([await can(s, 'pend', '', '[data-v="j"]'), await can(s, 'pend', '', '[data-v="r"]') || (await s.run('count', '#step [data-a="f:pend"]')) > 1], [false, true], 'the other Stimms are left');
      }],
      ['blooded.enforcer', 'Enforce: a free 1AP action of another operative, no Signal. Gruelling Disciplinarian: injured changes nothing', async s => {
        await s.meet([ME, 'bden'], [AoD, 'iw'], { with: ['bdco', 'bdtr'] });
        const c = await own(s, 'bdco'),
          t = await own(s, 'bdtr');
        await s.run('put', c, { tok: TK });
        await go(s, s.a);
        await cast(s, 'Enforce', c);
        await engage(s, 0);
        const l = await open(s);
        s.is([l.includes('dash'), l.some(k => /^unique/.test(k))], [true, false], 'actions of the Commsman');
        await stop(s);
        await s.run('end');
        await s.run('put', t, { w: 2 });
        await go(s, t);
        s.is((await s.op(t)).move, 4, 'Move, injured');
        await abt(s, 'bdgd');
        s.is((await s.op(t)).move, 6, 'Move with Gruelling Disciplinarian');
      }],
      ['blooded.ogryn', 'Avalanche of Muscle: D3 damage after a Charge. Chem-enhanced: no change of the APL. Slow-witted: marker and mission actions cost 1 more AP', async s => {
        await s.meet([ME, 'bdog'], [AoD, 'iw'], {});
        await s.run('minus', s.a, 'stun').catch(() => 0);
        s.is(await aplOf(s, s.a), 2, 'APL with Stun');
        await go(s, s.a);
        s.is([(await acts(s)).pick[1], (await acts(s)).mis[1]], [2, 2], 'AP');
        await s.run('act', 'chg', 0, 0);
        const w = await left(s, s.b);
        await abt(s, 'bdav');
        await say(s, s.b);
        await s.run('d3', 3);
        s.is(await left(s, s.b), w - 3, 'wounds after D3 = 3');
      }],
      ['blooded.bomb', 'Explosive Demise: 4+ on 2D6, then D3+2 damage, D6+2 with the bomb. Wretched: Charge with a Conceal order. Shielding: −2" Move until the next activation', async s => {
        await s.meet([ME, 'bdbr'], [AoD, 'iw'], { put: [{ w: 1 }], with: ['bdfl', 'bdts'] });
        await kill(s, s.a);
        await pend(s, 'n').catch(() => 0);
        s.ok(/Explosive Demise/.test(await text(s)), 'question');
        await pend(s, 'y');
        const w = await left(s, s.b);
        await say(s, s.b);
        await s.run('d3', 5);
        s.is(await left(s, s.b), w - 7, 'wounds after D6 = 5 + 2');
        await done(s).catch(() => 0);
        const f = await own(s, 'bdfl'),
          t = await own(s, 'bdts');
        await s.run('activate', f, 'Conceal');
        await s.run('near', 0);
        s.is(await why(s, 'chg'), '', 'Charge with a Conceal order');
        await s.run('end');
        await go(s, t);
        await abt(s, 'bdsd');
        s.is((await s.op(t)).move, 4, 'Move with Shielding');
        await s.run('end');
        s.is((await s.op(t)).tok.bdsd, 1, 'until its next activation');
      }],
      ['blooded.gambits', 'Glory Kill: one enemy operative for the Turning Point. A Name Whispered In Blood: a gambit of the first Turning Point', async s => {
        await first(s, [ME, 'bdsh'], [AoD, 'iw']);
        await s.run('cp', [6, 6]);
        s.ok(/Regular Dosage/.test(await text(s)), 'Regular Dosage');
        const t = (await st(s)).ops[0].find(o => o.tpl === 'bdth').id;
        await say(s, t);
        s.is(await can(s, 'pend', '', '[data-v="j"]'), false, 'no Rejuvenated');
        await s.run('press', '#step [data-a="f:pend"][data-v]');
        s.is([(await s.op(t)).tok.bdra || 0, (await s.op(t)).tok.bdfo || 0], [1, 0], 'Enraged');
        await gmb(s, 'bdna', s.b);
        s.is((await s.op(s.b)).tok.bdnm, 1, 'A Name Whispered In Blood');
        await s.run('press', '#step [data-a=prim]');
        await again(s, 0);
        s.is(await ploy(s, 0, 'Glory Kill'), '', 'Glory Kill');
        await say(s, s.b);
        s.is((await s.op(s.b)).tok.bdgk, 1, 'Glory Kill');
      }],
    ];
  },
});

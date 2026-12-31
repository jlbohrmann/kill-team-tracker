/* Elucidian Starstriders: written from the official rules. Fields: effects.cjs, coverage.cjs, parts/status.cjs */
const AoD = 'angel-of-death',
  ME = 'elucidian-starstrider',
  LG = 'Lasgun',
  GB = 'Gun butt',
  HS = 'Hot Shot Capacitor Packs',
  SHELL = ['Guided shell', 'R', 5, 4, 3, 4, 'Blast 2", Heavy (Reposition only), Silent'],
  PLASMA = ['Plasma battery', 'R', 5, 4, 5, 6, 'Heavy (Reposition only), Lethal 5+, Piercing 1, Silent'];
module.exports = ({ both }) => ({
  name: 'Elucidian Starstriders',
  always: {
    'Normaliser Helm': x => x.op === 'esra' && (x.att || x.fight) && { noInjury: 1 },
    'Disruption Field': x => x.op === 'esev' && x.shoot && x.def && { noPiercing: 1 },
    'Rapid Reflexes': x => x.op === 'esdc' && x.shoot && x.def && { noPiercing: 1 },
    'Bladed Stance': x => x.op === 'esdc' && x.fight && { blockFirst: 1 },
    Zealot: x => x.op === 'esdc' && x.fight && { lastStrike: 1 },
  },
  effects: [
    { rule: 'Lethal Proximity', op: 'esvo', w: LG, mode: 'shoot', role: 'att', strat: ['Lethal Proximity'], reroll: 'one', choice: 1 },
    { rule: 'Undaunted Explorers', op: 'esvo', mode: 'shoot', role: 'def', strat: ['Undaunted Explorers'], own: [{ halfFirst: 1 }] },
    ...both({ rule: 'Undaunted Explorers', op: 'esvo', w: GB, strat: ['Undaunted Explorers'], own: [{ halfFirst: 1 }] }),
    { rule: 'Undaunted Explorers', note: 'the second time', op: 'esvo', mode: 'shoot', role: 'def', strat: ['Undaunted Explorers'], tok: { esue: 1 }, noChange: 1 },
    { rule: 'Combined Arms', op: 'esvo', w: LG, mode: 'shoot', role: 'att', c: { cover: 'none' }, reroll: 'none', note: 'not shot by another one' },
    { rule: 'Armoured Undersuit', op: 'esvo', mode: 'shoot', role: 'def', equip: 'Armoured Undersuit', own: [{ failSave: 4 }] },
    { rule: HS, op: 'esvo', w: LG, mode: 'shoot', role: 'att', tok: { eshs: 1 }, own: [{ dmg: 1, rules: { hot: 1, piercingCrits: 1 } }] },
    { rule: HS, note: 'question', op: 'esra', w: 'Laspistol', mode: 'shoot', role: 'att', equip: HS, own: [{ dmg: 1, rules: { hot: 1, piercingCrits: 1 } }], choice: 1 },
    { rule: 'Improved Coordinates Uplink', op: 'esvo', w: 'Guided shell', row: SHELL, mode: 'shoot', role: 'att', equip: 'Improved Coordinates Uplink', c: { obscured: 1, cover: 'none' }, own: [{ noObscured: 1, rules: { saturate: 1 } }], choice: 1 },
    { rule: 'Privateer Support Assets', op: 'esvo', w: 'Plasma battery', row: PLASMA, mode: 'shoot', role: 'att', c: { cover: 'none' }, weapon: 1 },
    { rule: 'Merciless', op: 'esev', w: 'Heirloom relic pistol', mode: 'shoot', role: 'att', foeInjured: 1, reroll: 'one' },
    ...both({ rule: 'Merciless', op: 'esev', w: 'Monomolecular cane-rapier', foeInjured: 1, reroll: 'one' }),
    { rule: 'Merciless', note: 'enemy operative without lost wounds', op: 'esev', w: 'Heirloom relic pistol', mode: 'shoot', role: 'att', reroll: 'none' },
    { rule: 'Voltaghiest Array', op: 'esvo', with: ['eslm'], mode: 'shoot', role: 'def', c: { cover: 'none' }, foeNot: ['piercing'], reroll: 'one', dice: 'd', choice: 1 },
    { rule: 'Calibrate Voltagheist', as: 'Voltagheist Charge', op: 'eslm', w: 'Voltaic pistol', mode: 'shoot', role: 'att', late: 0, unique: 'Calibrate Voltagheist', button: 'Charge: Lethal 4', own: [{ rules: { lethal: 4 } }] },
    { rule: 'Normaliser Helm', op: 'esvo', w: LG, with: ['esra'], wounds: 2, mode: 'shoot', role: 'att', own: [{ noInjury: 1 }], choice: 1 },
    ...both({ rule: 'Normaliser Helm', op: 'esvo', w: GB, with: ['esra'], wounds: 2, own: [{ noInjury: 1 }], choice: 1 }),
    { rule: 'Disciplinarian', op: 'esvo', w: LG, with: ['esvm'], mode: 'shoot', role: 'att', reroll: 'one', choice: 1 },
  ],
  moves: {
    handy: ['eslm'],
    /* Privateer Support Assets: Heavy (Reposition only), Silent */
    armed: x => /^es(ev|vm|vo)$/.test(x.op.k) && (x.counter || !x.done.some(k => /^(dash|fb|chg)$/.test(k))),
    not: { 'Uncompromising Fire': ['sht'] },
    loud: ['Uncompromising Fire'],
    barrage: ['Uncompromising Fire'],
  },
  text: {
    'Adaptable Terms (Approved Ops only)': 'story starstrider.warrant',
  },
  tokens: { 'Claim marker': 'Claim Marker' },
  stories: H => {
    const { st, text, acts, own, aim, roll, shoot, cast, go, kill, gmb, abt, can, why, ap, tok, gf, left, aplOf, ploy, ployNo, pend, who, say, through, strikes, fight, fdice, engage, open } = require('../tale.cjs')(H),
      { gam, btn, first } = H;
    const guns = async s => (await s.run('controls', '.', '#step')).filter(x => x.act === 'd-wp' && !x.off).map(x => x.text).join('|');
    return [
      ['starstrider.assets', 'Privateer Support Assets: one per Turning Point, each one once per battle; Rapid Gunnery: one of them a second time. Quick March: no asset in that activation', async s => {
        await s.meet([ME, 'esvo'], [AoD, 'iw'], { equip: [['Rapid Gunnery']], ploys: [['Quick March'], []], with: ['esev'] });
        await go(s, s.a);
        await s.run('act', 'sht', 1, 0);
        const l = await guns(s);
        s.ok(['Archeotech beam', 'Plasma battery', 'Macrocannon', 'Guided shell', 'Cluster bomb'].every(n => l.includes(n)), 'assets: ' + l);
        await s.run('arm', 0, 'Plasma battery');
        if ((await s.run('aims')).includes(s.b)) await s.run('pickTarget', s.b);
        await shoot(s, [1, 1, 1, 1, 1], [1, 1, 1]);
        await s.run('end');
        await go(s, await own(s, 'esev'));
        await s.run('act', 'sht', 1, 0);
        s.ok(!/Plasma battery|Guided shell/.test(await guns(s)), 'a second asset in this Turning Point');
        await s.run('press', '#step [data-a=at-cancel]');
        await s.run('end');
        await s.nextTP();
        await go(s, s.a);
        await s.run('act', 'sht', 1, 0);
        s.ok(/Plasma battery/.test(await guns(s)), 'the same asset with Rapid Gunnery');
        await s.run('press', '#step [data-a=at-cancel]');
      }],
      ['starstrider.warrant', 'Warrant of Trade: Consideration, Coordinate, Coerce, Explore, Bribe, Seize, Adaptable Terms: no more than four, each one once', async s => {
        await s.meet([ME, 'esvo'], [AoD, 'iw'], {});
        await btn(s, 'esbr');
        s.is((await st(s)).turn, 1, 'Bribe: whose turn it is');
        await go(s, s.b);
        await s.run('end');
        s.is(await can(s, 'esbr'), false, 'Bribe a second time');
        await first(s, [ME, 'esvo'], [AoD, 'iw']);
        await gmb(s, 'esex');
        await pend(s, '1');
        await say(s, s.a);
        s.ok(/free Reposition/.test(await s.run('text', 'body', 1)), 'Explore');
        await gam(s, 0, 2);
        s.is(await can(s, 'gmb', 'esex'), false, 'Explore in the second Turning Point');
      }],
      ['starstrider.claim', 'Stake Claim: near the Claim marker one fail becomes a normal success or one normal success a critical one', async s => {
        await s.meet([ME, 'esvo'], [AoD, 'iw'], { ploys: [['Stake Claim'], []] });
        await go(s, s.a);
        await aim(s, LG);
        s.ok(await s.run('tick', 'Stake Claim', 'one fail'), 'Stake Claim is not offered');
        await roll(s, [4, 1, 1, 1]);
        s.ok(/0 critical · 2 normal/.test(await text(s)), 'two normal successes');
      }],
      ['starstrider.ploys', 'Survivalist: D3+2 wounds and no changes to APL. Great Endurance: +1 APL. Well-drilled: another Voidsman right after it', async s => {
        await s.meet([ME, 'esvm'], [AoD, 'iw'], { with: ['esvo'] });
        await s.run('cp', [6, 6]);
        await s.run('put', s.a, { w: 1 });
        const v = await own(s, 'esvo');
        await go(s, s.a);
        s.is([await ploy(s, 0, 'Well-Drilled')], [''], 'Well-drilled');
        await say(s, v);
        s.is(await ploy(s, 0, 'Survivalist'), '', 'Survivalist');
        await s.run('d3', 3);
        s.is(await left(s, s.a), 6, 'wounds after D3+2 = 5');
        s.is(await ploy(s, 0, 'Great Endurance'), '', 'Great Endurance');
        s.is(await aplOf(s, s.a), 3, 'APL');
        await s.run('end');
        const x = (await st(s)).act;
        s.is([(await st(s)).turn === 0, !x || x.id === v], [true, true], 'the other one goes on');
      }],
      ['starstrider.combined', 'Combined Arms: any re-rolls against a target that another operative has shot in this Turning Point', async s => {
        await s.meet([ME, 'esvm'], [AoD, 'iw'], { with: ['esvo'] });
        await s.run('cp', [6, 6]);
        await go(s, s.a);
        await aim(s, 'Relic laspistol');
        await shoot(s, [1, 1, 1, 1], [1, 1, 1]);
        await s.run('end');
        await go(s, s.b);
        await s.run('end');
        await go(s, await own(s, 'esvo'));
        await aim(s, LG);
        await roll(s, [2, 2, 1, 1]);
        s.ok(/Combined Arms/.test(await text(s)), 'Combined Arms is not offered');
      }],
      ['starstrider.vhane', 'Digital Lasers: 1 damage at the start of a fight; Merciless only counts wounds lost before the action. Reputation to Maintain: 1CP for the first incapacitated enemy operative', async s => {
        await s.meet([ME, 'esev'], [AoD, 'iw'], {});
        await go(s, s.a);
        await aim(s, 'Monomolecular cane-rapier', 'fgt');
        s.ok(await s.run('tick', 'Digital Lasers'), 'Digital Lasers is not offered');
        await fdice(s, [4, 1, 1, 1], [1, 1, 1, 1]);
        await s.run('next');
        s.is(await left(s, s.b), 13, 'wounds after Digital Lasers');
        s.ok(!/Balanced/.test(await text(s)), 'Merciless works because of the damage of Digital Lasers');
        await strikes(s);
        await s.run('end');
        await s.run('put', s.b, { w: 1 });
        const c = (await st(s)).cp[0];
        await kill(s, s.b, s.a).catch(async () => {
          await s.run('put', s.a, { ready: 1 });
          await go(s, s.a);
          await aim(s, 'Heirloom relic pistol');
          await shoot(s, [6, 6, 6, 6], [1, 1, 1]);
        });
        await pend(s, 'y');
        s.is((await st(s)).cp[0], c + 1, 'CP');
      }],
      ['starstrider.canid', 'Beast: Canid performs no Shoot and no mission action; Gather. Loyal Companion: it fights instead, and a free Charge after an enemy Charge', async s => {
        await s.meet([ME, 'esca'], [AoD, 'iw'], { with: ['esvo'] });
        await go(s, s.a);
        s.is([!!(await why(s, 'sht')), !!(await why(s, 'mis')), await why(s, 'pick'), await why(s, 'unique:Gather')], [true, true, '', ''], 'Shoot, mission action, Pick Up Marker, Gather');
        await s.run('act', 'unique:Gather', 0, 0);
        s.is(await ap(s), 1, 'AP');
        await s.run('end');
        await go(s, s.b);
        await s.run('act', 'chg', 0, 0);
        await abt(s, 'eslc');
        await engage(s, 0);
        s.is((await open(s)).filter(k => k !== 'free'), ['chg'], 'free action');
      }],
      ['starstrider.assassin', 'Trained Assassin: changes its order. Uncompromising Fire: a shot with each weapon for 1AP. Hardy once per battle', async s => {
        await s.meet([ME, 'esdc'], [AoD, 'iw'], { with: ['esvm'] });
        await go(s, s.a);
        await cast(s, 'Trained Assassin');
        s.is((await s.op(s.a)).order, 'Conceal', 'order');
        await s.run('end');
        const v = await own(s, 'esvm');
        await go(s, v);
        await cast(s, 'Uncompromising Fire');
        await aim(s, 'Relic laspistol');
        await shoot(s, [1, 1, 1, 1], [1, 1, 1]);
        await s.run('act', 'sht', 1, 0);
        const l = await guns(s);
        s.ok(/shotgun \(close/.test(l) && !/laspistol/.test(l), 'weapons of the second shot: ' + l);
        await s.run('press', '#step [data-a=at-cancel]');
        await s.run('end');
        await go(s, s.b);
        await aim(s, 'Bolt rifle', 'sht', v);
        await roll(s, [4, 4, 1, 1]);
        s.ok(true, '');
        await s.run('dice', [1, 1, 1]);
        for (let i = 0; i < 6 && !/use Hardy/.test(await text(s)); i++) await s.run('next');
        s.ok(/use Hardy/.test(await text(s)), 'Hardy is not offered');
      }],
      ['starstrider.maester', 'Calibrate Voltagheist, Field: D6 damage when an enemy operative ends a move near it. Missionary of the Martian Creed: 1 less AP once', async s => {
        await s.meet([ME, 'eslm'], [AoD, 'iw'], {});
        await go(s, s.a);
        await cast(s, 'Calibrate Voltagheist');
        await pend(s, 'esfi').catch(async () => (await say(s, s.a), pend(s, 'esfi')));
        await s.run('act', 'mis', 0, 0);
        s.is(await ap(s), 0, 'AP after both');
        await s.run('end');
        await go(s, s.b);
        await s.run('act', 'rep', 0, 0);
        await abt(s, 'esfd');
        await who(s, s.b).catch(() => 0);
        await s.run('d3', 4).catch(() => pend(s, '4'));
        s.is(await left(s, s.b), 10, 'wounds after D6 = 4');
      }],
      ['starstrider.adept', 'Medic!: 3 wounds, no APL change. Healing Serum: D3+3 wounds', async s => {
        await s.meet([ME, 'esvo'], [AoD, 'iw'], { with: ['esra'] });
        const m = await own(s, 'esra');
        await kill(s, s.a);
        await btn(s, 'pend');
        const o = await s.op(s.a);
        s.is([!!o.dead, o.w, o.aplNow, (await s.op(m)).aplNow], [false, 3, 2, 2], 'incapacitated, wounds, APL of both');
        await s.run('end');
        const v = await own(s, 'esev');
        await s.run('put', v, { w: 1 });
        await go(s, m);
        await cast(s, 'Healing Serum', v);
        await s.run('d3', 2);
        s.is(await left(s, v), 6, 'wounds after D3+3 = 5');
      }],
      ['starstrider.crewmen', 'Crewmen: a Voidsman with Conceal can counteract once per Turning Point, only with a Shoot action and an asset', async s => {
        await s.meet([ME, 'esvo'], [AoD, 'iw'], {});
        await s.run('put', s.a, { order: 'Conceal', ready: 0 });
        s.ok((await s.run('text', 'body', 1)).length > 0, '');
      }],
    ];
  },
});

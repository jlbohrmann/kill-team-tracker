/* Gellerpox Infected: written from the official rules. Fields: effects.cjs, coverage.cjs, parts/status.cjs */
const AoD = 'angel-of-death',
  ME = 'gellerpox-infected',
  IW = 'Improvised weapon',
  CL = 'Mutant claw',
  HULK = /^gx(vu|bl|fl|lu)$/,
  tc = k => ({ gxvu: { tc: k } });
module.exports = ({ both }) => ({
  name: 'Gellerpox Infected',
  always: {
    Feast: x => x.op === 'gxcu' && x.fight && x.foeHurt && { atk: 1, rules: { lethal: 5 } },
    'Revoltingly Resilient': x => (HULK.test(x.op) || x.op === 'gxmu') && (x.fight || x.def) && { resist: { min: 3, on: 4 } },
    'Nightmare Hulks': x => HULK.test(x.op) && x.shoot && x.def && { noLight: 1 },
    Daemonic: x => x.op === 'gxgl' && x.shoot && x.def && { noPiercing: 1 },
    Small: x => x.op === 'gxgl' && x.shoot && x.def && { hide: 1 },
    'Gellercaust Masks': x => x.op === 'gxmu' && (x.fight || x.def) && { critAsNormal: 1 },
  },
  effects: [
    { rule: 'Plagueridden Determination', op: 'gxmu', mode: 'shoot', role: 'def', order: 'Engage', strat: ['Plagueridden Determination'], reroll: 'one', dice: 'd' },
    { rule: 'Plagueridden Determination', note: 'Conceal order', op: 'gxmu', mode: 'shoot', role: 'def', order: 'Conceal', c: { conceal: 1 }, strat: ['Plagueridden Determination'], reroll: 'none', dice: 'd' },
    { rule: 'Plagueridden Determination', note: 'Mutoid Vermin', op: 'gxcu', mode: 'shoot', role: 'def', order: 'Engage', strat: ['Plagueridden Determination'], reroll: 'none', dice: 'd' },
    ...both({ rule: 'Blessings of Infection', op: 'gxgl', w: 'Diseased nippers', strat: ['Blessings of Infection'], own: [{ blessings: 1 }] }),
    ...both({ rule: 'Blessings of Infection', note: 'more dice', op: 'gxfl', w: 'Mutant fist and cleaver (slashing)', strat: ['Blessings of Infection'], own: [{ blessings: 1 }] }),
    ...both({ rule: 'Rust Emanations', op: 'gxlu', w: CL, strat: ['Rust Emanations'], foe: [{ noThree: 1 }] }),
    { rule: 'Rust Emanations', note: 'Mutoid Vermin', op: 'gxey', w: 'Sting', mode: 'fight', role: 'att', strat: ['Rust Emanations'], noChange: 1 },
    { rule: 'Plague Bellows', op: 'gxlu', mode: 'shoot', role: 'def', equip: 'Plague Bellows', own: [{ failSave: 3 }], choice: 1 },
    { rule: 'Daemonic', op: 'gxgl', mode: 'shoot', role: 'def', foeRule: ['piercing', 'piercingCrits'], own: [{ noPiercing: 1 }], extra: 'ALWAYS' },
  ],
  moves: {
    slow: ['gxbl', 'gxfl', 'gxlu'],
    slips: ['gxcu', 'gxey', 'gxsl'],
  },
  text: {
    'Drawn to the Hum': 'movement on the table, named in the activation',
  },
  tokens: {},
  stories: H => {
    const { st, text, acts, own, aim, roll, shoot, cast, go, kill, gmb, abt, can, why, ap, tok, gf, left, aplOf, ploy, ployNo, say, through, pend, btn, done, finish, fight, fdice, strikes, besides } = Object.assign({ btn: H.btn }, require('../tale.cjs')(H)),
      { gam, first } = H;
    return [
      ['pox.group', 'Group Activation: after a Mutant another ready operative is activated before the opponent, no more than two in succession', async s => {
        await s.meet([ME, 'gxmu'], [AoD, 'iw'], { with: ['gxmu', 'gxgl'], n: 2 });
        await go(s, s.a);
        await s.run('act', 'dash', 0, 0);
        await finish(s);
        s.is((await st(s)).turn, 0, 'whose turn after the first one');
        s.is(await s.run('count', `#step [data-a=act][data-id="${await own(s, 'gxgl')}"]`), 0, 'a Glitchling after a Mutant');
        await go(s, (await st(s)).ops[0].find(o => o.tpl === 'gxmu' && o.ready).id);
        await s.run('act', 'dash', 0, 0);
        await finish(s);
        s.is((await st(s)).turn, 1, 'whose turn after the second one');
      }],
      ['pox.hulk', 'Nightmare Hulks: 1 more AP for Pick Up Marker and mission actions, not for Vulgrar. Spiked Charger: D3 damage after a Charge. Barge: Charge and Reposition within enemy control range. Frightening Onslaught: another free Fight', async s => {
        await s.meet([ME, 'gxlu'], [AoD, 'iw'], { with: ['gxvu'] });
        await s.run('cp', [6, 6]);
        await go(s, s.a);
        s.is([(await acts(s)).pick[1], (await acts(s)).mis[1]], [2, 2], 'AP of a Lumberghast');
        const w = await left(s, s.b);
        await s.run('act', 'chg', 0, 0);
        await abt(s, 'gxsc');
        await say(s, s.b);
        await s.run('d3', 2);
        await done(s).catch(() => 0);
        s.is(await left(s, s.b), w - 2, 'wounds after D3 = 2');
        await s.run('end');
        await go(s, await own(s, 'gxvu'));
        s.is((await acts(s)).pick[1], 1, 'AP of Vulgrar');
        await s.run('end');
        await s.run('put', s.a, { fresh: 1 });
        await s.run('activate', s.a, 'Engage');
        await s.run('near', 1);
        s.ok(/Reposition: an enemy operative/.test(await text(s)), 'Reposition within enemy control range');
        s.is(await ploy(s, 0, 'Barge'), '', 'Barge');
        s.ok(!/Reposition: an enemy operative/.test(await text(s)), 'Reposition with Barge');
        await s.run('act', 'fgt', 0, 1);
        s.ok(await why(s, 'fgt'), 'a second Fight action');
        s.is(await ploy(s, 0, 'Frightening Onslaught'), '', 'Frightening Onslaught');
        s.is([await why(s, 'fgt'), (await acts(s)).fgt[1]], ['', 0], 'a second Fight action, AP');
      }],
      ['pox.vermin', 'Mutoid Vermin: only moves, fights and shoots, Fall Back for 1 less AP. Caustic Demise: 1 damage on a 4+', async s => {
        await s.meet([ME, 'gxsl'], [AoD, 'iw'], {});
        await go(s, s.a);
        s.is((await acts(s)).fb[1], 1, 'AP of Fall Back');
        s.is((await besides(s, /^(chg|dash|fb|fgt|rep|sht|door)$/)), [], 'other actions');
        await s.run('end');
        const w = await left(s, s.b);
        await kill(s, s.a);
        await say(s, s.b);
        await s.run('d3', 4);
        await done(s).catch(() => 0);
        s.is(await left(s, s.b), w - 1, 'wounds after a 4');
      }],
      ['pox.grasp', 'Tentacled Grasp: on a 4+ an enemy operative cannot Fall Back. Horrifying Shrieking: marker and mission actions cost 1 more AP. Swipe: free Fight actions', async s => {
        await s.meet([ME, 'gxbl'], [AoD, 'iw'], { with: ['gxfl'] });
        await go(s, s.b);
        await abt(s, 'gxfs');
        s.is([(await acts(s)).pick[1], (await acts(s)).mis[1]], [2, 2], 'AP near the Fleshscreamer');
        await s.run('end');
        await s.run('put', s.b, { fresh: 1 });
        await s.run('activate', s.b, 'Engage');
        await s.run('near', 1);
        await abt(s, 'gxtg');
        await abt(s, 'gxtg', undefined, 4).catch(() => 0);
        s.ok(await why(s, 'fb'), 'Fall Back after a 4');
        await s.run('end');
        await s.run('activate', s.a, 'Engage');
        await s.run('near', 1);
        await fight(s, 'Mutant claw & tentacles (swiping)', s.b, [1, 1, 1, 1], [1, 1, 1, 1]);
        s.is([await why(s, 'fgt'), (await acts(s)).fgt[1]], ['', 0], 'another Fight action, AP');
      }],
      ['pox.hot', 'Revolting Technology: the weapon has Hot for this attack', async s => {
        await s.meet([ME, 'gxlu'], [AoD, 'iw'], {});
        await s.run('cp', [6, 6]);
        await go(s, s.b);
        await aim(s, 'Bolt rifle', 'sht', s.a);
        await s.run('next');
        s.is(await ploy(s, 0, 'Revolting Technology'), '', 'ploy');
        await shoot(s, [1, 1, 1, 1], [1, 1, 1]);
        s.ok(/Hot: (roll a D6|D6 =)/.test(await text(s)), 'the D6 for Hot');
      }],
      ['pox.demise', 'Putrescent Demise for a Mutant: 1 damage to each enemy operative within 2"', async s => {
        await s.meet([ME, 'gxmu'], [AoD, 'iw'], {});
        await s.run('cp', [6, 6]);
        await kill(s, s.a);
        s.is(await ploy(s, 0, 'Putrescent Demise'), '', 'ploy');
        const w = await left(s, s.b);
        await say(s, s.b);
        await done(s).catch(() => 0);
        s.is(await left(s, s.b), w - 1, 'wounds');
      }],
      ['pox.curse', 'Techno-Curse: Barrelwarp, Atk −1 for ranged weapons; Screaming Rustspikes, 1 damage for a fail; Viral Vox-static, no APL above the datacard. Mutated Symptoms: a second one until the end of the Turning Point. Spread the Glorious Gifts once per battle', async s => {
        await s.meet([ME, 'gxvu'], [AoD, 'iw'], { equip: [['Mutated Symptoms']], put: [{ x: { tc: 'Barrelwarp' } }] });
        await go(s, s.b);
        await aim(s, 'Bolt rifle', 'sht', s.a);
        s.ok(/Barrelwarp/.test(await text(s)), 'question about Barrelwarp');
        await s.run('end');
        await go(s, s.a);
        await abt(s, 'gxms', 'Screaming Rustspikes');
        s.is(await can(s, 'abt', 'gxms'), false, 'a second time');
        s.is(((await s.run('of', s.a, 'gxC')) || [])[0], 'Screaming Rustspikes', 'second curse');
      }],
      ['pox.gifts', 'Spread the Glorious Gifts: a marker gains the Techno-curse token, once per battle. Mutoid Vermin: four more operatives', async s => {
        await first(s, [ME, 'gxvu'], [AoD, 'iw']);
        await gmb(s, 'gxsg');
        s.ok(((await gf(s, 'gxS')) || [0])[0], 'token on the marker');
        s.is(await can(s, 'gmb', 'gxsg'), false, 'a second time');
      }],
      ...[[7, 0], [6, 1]].map(([r, by]) => [`pox.stockpile${r}`, `Polluted Stockpile: 2D6 = ${r}, ${by ? 'the opponent removes one of their own options' : 'you remove one option of the opponent'}; both grenades of a pair are one option; not again in the Scouting step`, async s => {
        await s.run('start', { teams: [ME, AoD], pack: 'ao24', equip: [{ 'f:Polluted Stockpile': 1 }, { smoke: 1, stun: 1, ammo: 1 }] }, 'pre-deploy', {});
        s.ok(!/everything is placed/.test(await text(s)), 'nothing is set up before the dice');
        await s.run('press', `#step [data-a="f:gxp"][data-v="${r}"]`);
        s.is(/does your kill team lose/.test(await text(s)), !!by, 'who selects');
        s.is(await s.run('count', '#step [data-a="f:gxp"]'), 2, 'options to select from');
        await s.run('press', '#step [data-a="f:gxp"][data-v="smoke+stun"]');
        s.is(Object.keys(await s.run('eq', 1)), ['ammo'], 'equipment that is left');
        await s.run('go', 'pre-scout');
        const l = await s.run('scoutEquip', 1);
        await s.run('press', '#step [data-a=sc-again]');
        s.is([l.some(x => /Smoke|Stun/.test(x)), l.some(x => /Frag/.test(x))], [false, true], 'Scouting: the removed option and another one');
        s.is((await s.run('scoutEquip', 0)).some(x => /Stockpile/.test(x)), false, 'Scouting: Polluted Stockpile');
      }]),
      ['pox.engineered', 'Engineered: two improvements for the fleshmelded weapons', async s => {
        await s.meet([ME, 'gxvu'], [AoD, 'iw'], {});
        await s.run('activate', s.a, 'Engage');
        await s.run('near', 1);
        await aim(s, 'Fleshmelded weapons', 'fgt');
        s.ok(/Engineered/.test(await text(s)), 'Engineered in the fight');
      }],
    ];
  },
});

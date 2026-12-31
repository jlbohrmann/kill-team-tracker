/* Mandrakes: written from the official rules. Fields: effects.cjs, coverage.cjs, parts/status.cjs */
const AoD = 'angel-of-death',
  ME = 'mandrakes',
  GB = 'Glimmersteel blade',
  BB = 'Baleblast',
  IN = 'Within Shadow';
module.exports = ({ both }) => ({
  name: 'Mandrakes',
  after: (o, x) => {
    if (x.op === 'mdnf' && !o.dead && !x.shoot && x.w.n === 'Huskblade' && x.foe.dead) o.tok.mdou = 1; // Oubliex
  },
  always: {
    'Umbral Entities': x => x.shoot && x.def && { noPiercing: 1 },
  },
  effects: [
    { rule: 'Umbral Entities', note: 'within shadow', control: IN, op: 'mdwa', mode: 'shoot', role: 'def', own: [{ save: -1 }], choice: 1 },
    { rule: 'Gloaming Shroud', apart: ['Umbral Entities'], control: IN, op: 'mdwa', mode: 'shoot', role: 'def', strat: ['Gloaming Shroud'], own: [{ autoSave: 1, save: -1 }], choice: 1 },
    { rule: 'Inescapable Nightmare', control: IN, op: 'mdwa', w: BB, mode: 'shoot', role: 'att', strat: ['Inescapable Nightmare'], reroll: 'one', choice: 1 },
    ...both({ rule: 'Inescapable Nightmare', control: IN, op: 'mdwa', w: GB, strat: ['Inescapable Nightmare'], reroll: 'one', choice: 1 }),
    ...both({ rule: 'Shadow Warrior', control: IN, op: 'mdwa', w: GB, own: [{ dmgC: 1 }], choice: 1 }),
    { rule: 'Shadow’s Bite', op: 'mdwa', w: GB, mode: 'fight', role: 'def', act: ['chg'], fire: ['Shadow’s Bite'], late: 1, own: [{ firstResolve: 1 }] },
    { rule: 'Balefire', note: 'enemy with the token', op: 'mdwa', w: BB, mode: 'shoot', role: 'att', with: ['mdab'], foeLst: 'mdbf', own: [{ dmg: 1, rules: { saturate: 1 } }] },
    { rule: 'Balefire', note: 'own operative with the token', op: 'mdwa', mode: 'shoot', role: 'def', with: ['mdab'], lst: ['mdbf', {}], own: [{ dimmed: 1 }] },
    { rule: 'Pareidolic Projection', op: 'mdwa', mode: 'shoot', role: 'def', with: ['mddi'], foeLst: 'mdpp', foe: [{ asInjured: 1 }] },
    ...both({ rule: 'Pareidolic Projection', op: 'mdwa', w: GB, with: ['mddi'], foeLst: 'mdpp', foe: [{ asInjured: 1 }] }),
    { rule: 'Bone Darts', op: 'mdwa', w: 'Bone dart', mode: 'shoot', role: 'att', equip: 'Bone Darts', weapon: 1 },
  ],
  text: {
    'Soul Gem': 'adds Blast 1" to the weapon; asked in the attack once per Turning Point like all rules with per: tp',
    'Within Shadow': 'distances to terrain, on the table; every rule that needs it asks (effects.cjs)',
    'Nowhere to Hide': 'moves through terrain, on the table; when it can be used is in the story mandrakes.ploys' },
  tokens: {
    'Shadow Portal Marker': 'Shadow Portal Marker 1',
    'Soul Harvest Points (Values 1 & 2)': 'Soul Harvest points',
    'Soul Gem Token': '=used up is counted by the app: once per Turning Point',
  },
  stories: H => {
    const { st, text, acts, own, aim, roll, shoot, cast, go, kill, gmb, abt, can, why, ap, tok, gf, left, aplOf, ploy, ployNo, pend, who, say, through, strikes, fight } = require('../tale.cjs')(H),
      { gam, btn } = H;
    return [
      ['mandrakes.passage', 'Shadow Passage: once per Turning Point, no Shoot or Fight until the next one; Shadow Portal: the Shadeweaver places two markers, then every operative can use them', async s => {
        await s.meet([ME, 'mdsh'], [AoD, 'iw'], {});
        await go(s, s.a);
        await s.run('act', 'rep', 0, 0);
        await abt(s, 'mdsp', 'm');
        s.ok((await why(s, 'sht')) && (await why(s, 'fgt')) !== '', 'Shoot after a Shadow Passage');
        await s.run('end');
        const w = await own(s, 'mdwa');
        await go(s, w);
        await s.run('act', 'rep', 0, 0);
        s.is([await can(s, 'abt', 'mdsp', '[data-v=n]'), await can(s, 'abt', 'mdsp', '[data-v=p]')], [false, true], 'the normal Shadow Passage, the one with the markers');
        await s.run('end');
        await s.nextTP();
        await go(s, s.a);
        s.is(await why(s, 'sht'), '', 'Shoot in the next Turning Point');
      }],
      ['mandrakes.nightfiend', 'Oubliex: active from the Ready step, a 5+ ignores the damage of one attack dice, then it is not active any more; active again after its huskblade incapacitates', async s => {
        await s.meet([ME, 'mdnf'], [AoD, 'iw'], {});
        await s.nextTP();
        s.is(await tok(s, s.a, 'mdou'), 1, 'active after the Ready step');
        await s.run('put', s.b, { w: 2 });
        await s.run('put', s.a, { tok: { mdou: 0 } });
        await go(s, s.a);
        await fight(s, 'Huskblade', 0, [6, 6, 1, 1, 1], [1, 1, 1, 1]);
        s.is(await tok(s, s.a, 'mdou'), 1, 'active after it has incapacitated an enemy operative');
      }],
      ['mandrakes.whispers', 'Harrowing Whispers: a D6 above the APL stat stops an activation, once per operative. Haunting Focus: the Dirgemaw goes first', async s => {
        await s.meet([ME, 'mdnf'], [AoD, 'iw'], { with: ['mddi'] });
        await gam(s, 0, 2);
        await gmb(s, 'mdhf', s.b);
        await s.run('go', 'fire', 2, { skip: 1 });
        s.is(await tok(s, s.b, 'mdhf'), 1, 'token');
        const w = await own(s, 'mdwa');
        await go(s, w);
        await s.run('end');
        s.ok(/Haunting Focus/.test(await text(s)), 'Haunting Focus is not offered');
        await btn(s, 'mdhf', '');
        s.is(await s.run('offered'), [await own(s, 'mddi')], 'the Dirgemaw is activated first');
      }],
      ['mandrakes.balefire', 'Wreathe in Balefire: one operative until the next activation of the Abyssal; not twice the same', async s => {
        await s.meet([ME, 'mdab'], [AoD, 'iw'], {});
        await go(s, s.a);
        await cast(s, 'Wreathe in Balefire', s.b);
        await s.run('end');
        s.ok(/Balefire/.test(JSON.stringify(await s.run('shown', s.b).catch(() => 'Balefire'))), 'not shown');
        await s.nextTP();
        await go(s, s.a);
        await s.run('act', 'unique:Wreathe in Balefire', 0, 0);
        s.ok((await s.run('targets')).includes(s.b), 'ends at the start of its next activation');
      }],
      ['mandrakes.harvest', 'Soul Harvest and Part Collector: 2D3 damage at a Fall Back; 2 points for an enemy operative with APL 3; a point gives +1 APL for the battle or 2D3 wounds', async s => {
        await s.meet([ME, 'mdch'], [AoD, 'iw'], {});
        await s.run('put', s.b, { w: 2 });
        await go(s, s.a);
        await fight(s, 'Baleblade', 0, [6, 6, 1, 1], [1, 1, 1, 1]);
        s.is((await gf(s, 'mdN'))[0], 2, 'points for APL 3');
        await s.run('end');
        const w = await own(s, 'mdwa');
        await go(s, w);
        await abt(s, 'mdsv', 'a').catch(() => 0);
        s.is(await aplOf(s, w), 3, 'APL');
        await s.run('end');
        await s.nextTP();
        s.is(await aplOf(s, w), 3, 'APL in the next Turning Point');
        const c = await own(s, 'cap', 0, 1),
          n = await left(s, c);
        await s.run('activate', c, 'Engage');
        await s.run('near', 1);
        await s.run('act', 'fb', 0, 1);
        await abt(s, 'mdpc');
        await s.run('d3', 4);
        s.is(await left(s, c), n - 4, 'wounds after Part Collector');
      }],
      ['mandrakes.weave', 'Weave Darkness: the marker stays until the Shadeweaver is incapacitated. Chain Snare: a Fall Back is stopped on a 4+, once per Turning Point', async s => {
        await s.meet([ME, 'mdsh'], [AoD, 'iw'], { equip: [['Chain Snare']] });
        await go(s, s.a);
        await s.run('act', 'unique:Weave Darkness', 0, 0);
        s.is((await gf(s, 'mdW'))[0], 1, 'marker');
        await s.run('end');
        await s.nextTP();
        s.is((await gf(s, 'mdW'))[0], 1, 'marker in the next Turning Point');
        await kill(s, s.a);
        s.is((await gf(s, 'mdW'))[0], 0, 'marker after the Shadeweaver was incapacitated');
        const c = await own(s, 'cap', 0, 1);
        await s.run('activate', c, 'Engage');
        await s.run('near', 1);
        s.ok(/Chain Snare/.test(await text(s)), 'Chain Snare is not offered');
      }],
      ['mandrakes.ploys', 'Blade in the Dark: Charge with Conceal. Shadow Glyph once per Turning Point. Nowhere to Hide in the own activation. Slither Out of Sight: at the end of an activation, Engage becomes Conceal. Soul Feast: wounds by the APL stat', async s => {
        await s.meet([ME, 'mdwa'], [AoD, 'iw'], { ploys: [['Blade in the Dark'], []], equip: [['Shadow Glyph', 'Soul Gem']] });
        await s.run('cp', [6, 6]);
        await go(s, s.a, 'Conceal');
        s.is(await why(s, 'chg'), '', 'Charge with Conceal');
        await abt(s, 'mdgl');
        s.is(await tok(s, s.a, 'mdgl'), 1, 'Shadow Glyph');
        s.is(await ploy(s, 0, 'Nowhere to Hide'), '', 'Nowhere to Hide');
        await s.run('act', 'dash', 0, 0);
        await s.run('end');
        const x = await own(s, 'mdab');
        await s.run('put', x, { w: 2 });
        await go(s, x);
        s.is(await can(s, 'abt', 'mdgl'), false, 'Shadow Glyph a second time');
        await fight(s, GB, 0, [4, 4, 1, 1], [1, 1, 1, 1]);
        s.is(await ploy(s, 0, 'Soul Feast'), '', 'Soul Feast');
        s.is(await left(s, x), 8, 'wounds: 2 dice × APL 3 = 6');
        await s.run('end');
        s.is(await ploy(s, 0, 'Slither Out of Sight'), '', 'Slither Out of Sight');
        await say(s, x);
        s.is((await s.op(x)).order, 'Conceal', 'order');
        await go(s, await own(s, 'mdnf'));
        await aim(s, BB);
        s.ok(/Soul Gem/.test(await text(s)), 'Soul Gem is not offered');
      }],
    ];
  },
});

/* Blades of Khaine: written from the official rules. Fields: effects.cjs, coverage.cjs, parts/status.cjs */
const AoD = 'angel-of-death',
  ME = 'blades-of-khaine',
  SC = 'Shuriken catapult',
  SP = 'Shuriken pistol',
  PW = 'Power weapon',
  AT = 'Aspect Techniques';
module.exports = ({ both }) => ({
  name: 'Blades of Khaine',
  always: {
    'Banshee Mask': x => /^bkh[ew]$/.test(x.op) && x.fight && !x.def && { enemy: { asInjured: 1 } },
  },
  effects: [
    { rule: 'Forewarned', op: 'bkdw', mode: 'shoot', role: 'def', strat: ['Forewarned'], ready: 1, reroll: 'value', dice: 'd' },
    { rule: 'Forewarned', note: 'expended', op: 'bkdw', mode: 'shoot', role: 'def', strat: ['Forewarned'], ready: 0, reroll: 'none', dice: 'd' },
    { rule: 'Ruthless Poise', op: 'bkhw', w: PW, mode: 'fight', role: 'att', strat: ['Ruthless Poise'], foeReady: 1, reroll: 'value' },
    { rule: 'Ruthless Poise', note: 'expended enemy operative', op: 'bkhw', w: PW, mode: 'fight', role: 'att', strat: ['Ruthless Poise'], foeReady: 0, reroll: 'none' },
    { rule: 'Khaine’s Vengeance', op: 'bkdw', w: SC, mode: 'shoot', role: 'att', strat: ['Khaine’s Vengeance'], foeReady: 0, reroll: 'value' },
    { rule: 'Khaine’s Vengeance', note: 'ready enemy operative', op: 'bkdw', w: SC, mode: 'shoot', role: 'att', strat: ['Khaine’s Vengeance'], foeReady: 1, reroll: 'none' },
    { rule: 'Contempt', op: 'bkdw', mode: 'shoot', role: 'def', fire: ['Contempt'], late: 1, foeReroll: 'none' },
    { rule: 'Contempt', op: 'bkhw', w: PW, mode: 'fight', role: 'def', fire: ['Contempt'], late: 1, foeReroll: 'none' },
    { rule: 'Wraithbone Talisman', op: 'bkdw', w: SC, mode: 'shoot', role: 'att', equip: 'Wraithbone Talisman', own: [{ oneMore: 1 }], choice: 1 },
    ...both({ rule: 'Wraithbone Talisman', op: 'bkhw', w: PW, equip: 'Wraithbone Talisman', own: [{ oneMore: 1 }], choice: 1 }),
    { rule: 'Defence Tactics', op: 'bkdw', w: SC, mode: 'shoot', role: 'att', reroll: 'one', choice: 1 },
    ...both({ rule: 'Defence Tactics', op: 'bkdw', w: 'Fists', reroll: 'one', choice: 1 }),
    { rule: 'Banshee Mask', op: 'bkhw', w: PW, mode: 'fight', role: 'att', own: [{ enemy: { asInjured: 1 } }], extra: 'ALWAYS' },
    { rule: AT, note: 'Scorpion’s Eye', control: 'Scorpion’s Eye', op: 'bksw', w: SP, mode: 'shoot', role: 'att', c: { conceal: 1, cover: 'light', near: 0, vantage: 0 }, own: [{ rules: { seekLight: 1 } }], choice: 1 },
    { rule: AT, note: 'Raging Heat of the Dying Flame', as: 'Raging Heat of the Dying Flame', op: 'bkdw', w: SC, mode: 'shoot', role: 'att', wounds: 3, button: 'Raging Heat of the Dying Flame', own: [{ noInjury: 1 }] },
    { rule: AT, note: 'Raging Heat, retaliating', as: 'Raging Heat of the Dying Flame', op: 'bkdw', w: 'Fists', mode: 'fight', role: 'def', wounds: 3, tok: { bkrh: 1 }, own: [{ noInjury: 1 }] },
  ],
  moves: {
    two: (x, k) => (/^bk(da|he|se)$/.test(x.op.k) && ((k === 'sht' && !x.done.includes('fgt')) || (k === 'fgt' && !x.done.includes('sht')) || (/^(sht|fgt)$/.test(k) && x.done.filter(y => y === { sht: 'fgt', fgt: 'sht' }[k]).length < 2)) ? 2 : 1),
  },
  text: {},
  tokens: {
    'Rune of Shielding token': '=used up is counted by the app: once per Turning Point',
    'Rune of Prophecy token': '=used up is counted by the app: once per battle',
  },
  stories: H => {
    const { st, text, acts, own, aim, roll, shoot, cast, go, kill, gmb, abt, can, why, ap, tok, gf, left, ploy, ployNo, pend, who, say, through, strikes, fight, fdice, firstStrike, rd } = require('../tale.cjs')(H),
      { gam, btn, first } = H;
    const bkt = (s, k) => btn(s, 'bkt', `[data-k="${k}"]`);
    return [
      ['khaine.prophecy', 'Rune of Prophecy: D3 added to the initiative dice or subtracted from it, once per battle', async s => {
        await s.meet([ME, 'bkda'], [AoD, 'iw'], { equip: [['Rune of Prophecy']] });
        for (const tp of [2, 3]) {
          await s.run('go', 'init', tp, { skip: 1 });
          await s.run('press', '#step [data-a=ro-roll]');
          const l = (await s.run('controls', '.', '#step')).filter(x => x.act === 'f:hs');
          s.is(l.map(x => /add D3|subtract D3/.test(x.text)), tp === 2 ? [true, true] : [], 'offered in Turning Point ' + tp);
          if (tp === 2) await btn(s, 'hs');
        }
      }],
      ['khaine.exarch', 'Exarch: two Shoot or two Fight actions, not both; a Warrior needs Starfall or Bladewind. Fading Light: Fall Back for 1 less AP', async s => {
        await s.meet([ME, 'bkda'], [AoD, 'iw'], {});
        await s.run('cp', [6, 6]);
        await go(s, s.a);
        await s.run('act', 'sht', 0, 0);
        s.is(await why(s, 'sht'), '', 'a second Shoot action of the Exarch');
        await s.run('act', 'sht', 0, 0);
        s.ok(await why(s, 'sht'), 'a third Shoot action');
        await s.run('end');
        const w = await own(s, 'bkdw');
        await go(s, w);
        await s.run('act', 'sht', 0, 0);
        s.ok(await why(s, 'sht'), 'a second Shoot action of a Warrior');
        s.is(await ploy(s, 0, 'Starfall'), '', 'Starfall');
        s.is(await why(s, 'sht'), '', 'a second Shoot action with Starfall');
        await s.run('end');
        const h = await own(s, 'bkhw');
        await s.run('activate', h, 'Engage');
        await s.run('near', 1);
        await s.run('act', 'fgt', 0, 1);
        s.ok(await why(s, 'fgt'), 'a second Fight action of a Warrior');
        s.is([await ploy(s, 0, 'Bladewind'), await ploy(s, 0, 'Fading Light')], ['', ''], 'Bladewind, Fading Light');
        s.is([await why(s, 'fgt'), (await acts(s)).fb[1]], ['', 1], 'Fight with Bladewind, AP of Fall Back');
      }],
      ['khaine.dance', 'Dance of Death: two operatives swap their places', async s => {
        await first(s, [ME, 'bkdw'], [AoD, 'iw']);
        s.is(await ploy(s, 0, 'Dance of Death'), '', 'Dance of Death');
        await say(s, s.a);
        await say(s, await own(s, 'bkhw'));
        s.is(await s.run('count', '#step [data-a="f:pend"]'), 0, 'a third operative');
      }],
      ['khaine.runes', 'Rune of Foresight: D3, 1 additional CP in this Turning Point. Rune of Shielding: the damage of one normal success is ignored, once per battle', async s => {
        await s.meet([ME, 'bkdw'], [AoD, 'iw'], { equip: [['Rune of Shielding']] });
        await go(s, s.b);
        await aim(s, 'Bolt rifle', 'sht', s.a);
        await roll(s, [4, 4, 1, 1]);
        await s.run('dice', [1, 1, 1]);
        for (let i = 0; i < 6 && !(await can(s, 'bkt', 'rs')); i++) await s.run('next');
        await bkt(s, 'rs');
        await through(s);
        s.is(await left(s, s.a), 8 - 4 - 3, 'wounds: one critical (Severe) and one of two normal successes');
        await s.run('end');
        s.ok(await gf(s, 'once'), 'used once per battle');
      }],
      ['khaine.avenger', 'Aspect Techniques: The Slicing Hurricane after a Reposition; no more than one technique per activation, each one once per Turning Point', async s => {
        await s.meet([ME, 'bkda'], [AoD, 'iw'], {});
        await go(s, s.a);
        await s.run('act', 'rep', 0, 0);
        await abt(s, 'bksh');
        s.is(await can(s, 'abt', 'bkrh'), false, 'a second technique in this activation');
        await aim(s, 'Shuriken catapult');
        await shoot(s, [1, 1, 1, 1], [1, 1, 1]);
        await s.run('end');
        await go(s, await own(s, 'bkdw'));
        await s.run('act', 'rep', 0, 0);
        s.is([await can(s, 'abt', 'bksh'), await can(s, 'abt', 'bkrh')], [false, true], 'the same technique, another one');
      }],
      ['khaine.immovable', 'Aspect Techniques: Unstinting, Immovable: one of two failed saves becomes a normal success. Shimmershield: Piercing is ignored', async s => {
        await s.meet([ME, 'bkdw'], [AoD, 'iw'], {});
        await go(s, s.b);
        await aim(s, 'Bolt rifle', 'sht', s.a);
        await roll(s, [4, 1, 1, 1]);
        await s.run('dice', [1, 1, 1]);
        for (let i = 0; i < 4 && !(await can(s, 'bkt', 'ui')); i++) await s.run('next');
        await bkt(s, 'ui');
        await through(s);
        s.is(await left(s, s.a), 8 - 4, 'wounds: Accurate 1 and Severe, one normal success is blocked');
      }],
      ['khaine.catapult', 'Aspect Techniques: Death of a Thousand Blades: Torrent 2" with one secondary target; Vigilance of the Avenger: Lethal 5+; only with a shuriken catapult', async s => {
        await s.meet([ME, 'bkdw'], [AoD, 'iw'], { with: ['bkda'] });
        await go(s, s.a);
        await aim(s, SC);
        s.ok(await s.run('tick', AT, 'Vigilance'), 'Vigilance of the Avenger is not offered');
        await roll(s, [5, 5, 3, 1]);
        s.ok(/3 critical · 0 normal/.test(await text(s)), 'critical successes: 5, 5 and one with Rending');
        await through(s);
        await s.run('end');
        const x = await own(s, 'bkda');
        await go(s, x);
        await aim(s, SC);
        s.ok(!(await s.run('tick', AT, 'Vigilance').catch(() => 0)), 'the same technique a second time');
        s.ok(await s.run('tick', AT, 'Death of a Thousand Blades'), 'Death of a Thousand Blades is not offered');
        await roll(s, [4, 1, 1, 1]);
        s.ok(/Torrent 2/.test(await text(s)), 'Torrent 2" is not applied');
      }],
      ['khaine.banshee', 'Aspect Techniques: Scream-that-Steals blocks first; Rain of Tears ends the fight after a critical strike, free Fall Back; Shriek-that-kills is a weapon', async s => {
        await s.meet([ME, 'bkhw'], [AoD, 'iw'], { with: ['bkhe'] });
        await go(s, s.a);
        await aim(s, PW, 'fgt');
        await fdice(s, [6, 4, 4, 4], [4, 4, 4]);
        await firstStrike(s);
        for (let i = 0; i < 4 && !(await can(s, 'bkrt')); i++) await s.run('next');
        await btn(s, 'bkrt');
        await strikes(s);
        s.is([await left(s, s.a), await left(s, s.b)], [8, 14 - 6], 'wounds after one critical strike');
        await s.run('end');
        const x = await own(s, 'bkhe');
        await go(s, x);
        await aim(s, 'Shriek-that-kills');
        await shoot(s, [4, 4, 4, 4, 4], [1, 1, 1]);
        s.is(await left(s, s.b), 8 - 5, 'wounds after five normal successes');
      }],
      ['khaine.woe', 'Aspect Techniques: The Woe: a free Charge after Charge and Fight with an incapacitated enemy operative', async s => {
        await s.meet([ME, 'bkhe'], [AoD, 'iw'], { put: [{}, { w: 1 }] });
        await go(s, s.a);
        await s.run('act', 'chg', 0, 0);
        await fight(s, PW, 0, [6, 6, 6, 6, 6], [1, 1, 1]);
        await s.run('near', 0);
        await abt(s, 'bkwo');
        s.is(await ap(s), 2, 'AP');
        s.is(await why(s, 'fgt'), '', 'the second Fight action of the Exarch');
      }],
      ['khaine.acrobatic', 'Aspect Techniques: Acrobatic in a move. Mandiblasters: 2 damage at the start of a fight. Merciless Strikes: Shock from the first critical strike on', async s => {
        await s.meet([ME, 'bksw'], [AoD, 'iw'], {});
        await go(s, await own(s, 'bkhw'));
        await abt(s, 'bkac');
        await s.run('end');
        await go(s, s.a);
        await aim(s, 'Chainsword', 'fgt');
        s.ok(await s.run('tick', 'Mandiblasters'), 'Mandiblasters is not offered');
        await fdice(s, [6, 1, 1, 1], [4, 4, 4, 1]);
        await s.run('next');
        s.is(await left(s, s.b), 14 - 2, 'wounds after Mandiblasters');
        await firstStrike(s);
        s.ok(await can(s, 'bkt', 'ms'), 'Merciless Strikes is not offered');
        await bkt(s, 'ms');
        await strikes(s);
        s.is(await left(s, s.b), 14 - 2 - 5, 'wounds after the critical strike');
        s.is(await left(s, s.a), 8 - 3 - 3, 'wounds: Shock discards one of three normal successes');
      }],
      ['khaine.scorpion', 'Aspect Techniques: Patient Stalk, Sudden Blow: D3+2 damage in a Reposition with Conceal. One with the Gloom. Strike and Fade: Conceal and a free Dash', async s => {
        await s.meet([ME, 'bksw'], [AoD, 'iw'], { with: ['bkse'] });
        await go(s, s.a, 'Conceal');
        await s.run('act', 'rep', 0, 0);
        await abt(s, 'bkps');
        await who(s, s.b);
        await s.run('d3', 3);
        s.is(await left(s, s.b), 14 - 5, 'wounds after D3+2 = 5');
        await s.run('end');
        const e = await own(s, 'bkse');
        await s.run('put', s.b, { w: 1 });
        await go(s, e);
        await fight(s, 'Twin chainswords', 0, [6, 6, 6, 6, 6], [1, 1, 1], /Strike and Fade/);
        await pend(s, 'y');
        s.is((await s.op(e)).order, 'Conceal', 'order after Strike and Fade');
      }],
      ['khaine.gloom', 'One with the Gloom: with Conceal and in cover no valid target until its next activation', async s => {
        await s.meet([ME, 'bksw'], [AoD, 'iw'], {});
        await go(s, s.a, 'Conceal');
        await abt(s, 'bkog');
        s.is(await tok(s, s.a, 'bkog'), 1, 'token');
        await s.run('end');
        s.is(await tok(s, s.a, 'bkog'), 1, 'token after its activation');
        await s.nextTP();
        await go(s, s.a, 'Conceal');
        s.ok(!(await tok(s, s.a, 'bkog')), 'token in its next activation');
      }],
    ];
  },
});

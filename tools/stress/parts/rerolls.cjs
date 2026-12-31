/* Re-rolls, for the player who attacks and for the one who defends. Official rules (Core Rules, Dice; Command Re-roll; Weapon Rules):
   a dice is never re-rolled twice, automatically retained dice cannot be re-rolled, a rule for several dice can be used dice by dice
   (the result of one re-roll is seen before the next one is decided), Command Re-roll is the only ploy without a limit per Turning Point. */
const { tell } = require('./status.cjs');
const AoD = 'angel-of-death',
  PM = 'plague-marines',
  GM = 'goremonger',
  SA = 'sanctifiers';
/* a roll of the active operative a against b: s.a, s.b as in the stories of status.cjs. dice: {a, d} or {a, b} */
async function roll(s, mode, a, b, w, dice, o) {
  await s.meet(a, b, Object.assign({ active: 0, tactics: [['Mobile', 'Hardy'], ['Mobile', 'Hardy']] }, o));
  await s.run('act', mode === 'shoot' ? 'sht' : 'fgt');
  await s.run('aim', { mode, att: s.a, def: s.b, c: mode === 'shoot' ? { cover: 'none' } : {} });
  await s.run('arm', 0, w[0]);
  if (w[1]) await s.run('arm', 1, w[1]);
  if (o && o.rule) await s.run('press', `#p-dice [data-a=d-rule][data-w=aw][data-k=${o.rule}]`); // a weapon rule switched on by hand
  await s.run('shotNow', dice);
}
const done = async (s, grp) => (await s.run('rolled', grp)).map(x => (x[1] ? 1 : 0)).join('');
const names = async (s, grp, i) => (await s.run('rerolls', grp, i)).map(x => x[0]);
/* the four rolls: [who, mode, dice of the group, side of the player] */
const ROLLS = [
  ['attacker, shooting', 'shoot', 'a', 0, [AoD, 'iw'], [PM, 'icon'], ['Bolt rifle'], { a: [1, 2, 4, 5], d: [1, 2, 4] }],
  ['defender, being shot at', 'shoot', 'd', 1, [AoD, 'iw'], [PM, 'icon'], ['Bolt rifle'], { a: [1, 2, 4, 5], d: [1, 2, 4] }],
  ['attacker, fighting', 'fight', 'a', 0, [AoD, 'cap'], [PM, 'icon'], ['Power fist', 'Plague knife'], { a: [1, 2, 4, 5, 5], b: [1, 2, 4, 5, 5] }],
  ['defender, retaliating', 'fight', 'b', 1, [AoD, 'cap'], [PM, 'icon'], ['Power fist', 'Plague knife'], { a: [1, 2, 4, 5, 5], b: [1, 2, 4, 5, 5] }],
];
const STORIES = [
  ['command', 'Command Re-roll: one dice for 1CP, as often as there are CP, for both players', async s => {
    for (const [who, mode, grp, side, a, b, w, dice] of ROLLS) {
      await roll(s, mode, a, b, w, dice);
      await s.run('cp', [2, 2]);
      for (const [i, cp] of [[0, 1], [1, 0]]) {
        const why = await s.run('rerollSet', grp, [i], 'Command Re-roll');
        if (why) {
          s.no(`${who}: Command Re-roll for dice ${i + 1}: ${why}`);
          break;
        }
        const c = (await s.run('state')).cp;
        s.is([c[side], c[1 - side]], [cp, 2], `${who}: CP of both players after ${i + 1} re-roll${i ? 's' : ''}`);
        s.is((await s.run('rolled', grp))[i][1], true, `${who}: dice ${i + 1} is re-rolled`);
      }
      s.is((await names(s, grp, 2)).filter(n => /Command/.test(n)), [], `${who}: offered without CP`);
    }
  }],
  ['only', 'Only rules that these operatives really have are offered; without any of them just the Command Re-roll', async s => {
    for (const [who, mode, grp, , a, b, w, dice] of ROLLS) {
      await roll(s, mode, a, b, w, dice);
      await s.run('cp', [2, 2]);
      s.is((await names(s, grp, 0)).filter(n => !/^Command Re-roll/.test(n)), [], `${who}: other rules offered`);
    }
  }],
  ['ammo', 'Ammo Cache: after Ammo Resupply one attack dice whenever this operative shoots with a weapon of its datacard, until the next Turning Point', async s => {
    const go = async (id, resupply, weapon) => {
        await s.run('activate', id, 'Engage');
        if (resupply) await s.run('act', 'unique:Ammo Resupply');
        await s.run('act', 'sht');
        await s.run('aim', { mode: 'shoot', att: id, def: s.b, c: { cover: 'none' }, weapon });
        await s.run('shotNow', { a: [1, 2, 4, 5], d: [1, 2, 4] });
      },
      offered = async (grp, i) => (await names(s, grp, i)).some(n => /Ammo/.test(n));
    await s.meet([AoD, 'iw'], [PM, 'icon'], { equip: [['ammo', 'krak']], tactics: [['Mobile', 'Hardy'], []] });
    await go(s.a, 0, 'Bolt rifle');
    s.is(await offered('a', 0), false, 'offered without Ammo Resupply');
    await go(s.a, 1, 'Bolt rifle');
    s.is(await offered('d', 0), false, 'offered for a defence dice');
    s.is(await s.run('rerollSet', 'a', [0], 'Ammo Cache'), '', 'first dice');
    s.is(await offered('a', 1), false, 'offered for a second dice of the same roll');
    await go(s.a, 0, 'Krak grenade');
    s.is(await offered('a', 0), false, 'offered for a weapon that is not on the datacard');
    await s.run('counter', s.a);
    await s.run('act', 'sht');
    await s.run('aim', { mode: 'shoot', att: s.a, def: s.b, c: { cover: 'none' }, weapon: 'Bolt rifle' });
    await s.run('shotNow', { a: [1, 2, 4, 5], d: [1, 2, 4] });
    s.is(await offered('a', 0), true, 'offered in its next Shoot action of the Turning Point');
    await s.nextTP();
    await go(s.a, 0, 'Bolt rifle');
    s.is(await offered('a', 0), false, 'offered in the next Turning Point without the action');
  }],
  ['fails', 'The shortcut that re-rolls the failed dice: Balanced one failed dice, Ceaseless all dice of the most frequent failed result, Relentless all failed dice', async s => {
    const own = { balanced: [2, 4, 1, 1], ceaseless: [2, 2, 1, 5], relentless: [1, 2, 4, 5] },
      key = { balanced: 'bal', ceaseless: 'cea', relentless: 'rel' },
      want = { balanced: 1, ceaseless: 2 }; // Relentless: all fails
    for (const rule of Object.keys(own)) {
      /* a weapon that has the rule itself */
      const all = s.t.data.teams.flatMap(x => x.ops.flatMap(o => o.wp.filter(w => new RegExp('\\b' + rule, 'i').test(w[6]) && w[2] >= 4 && !/Accurate/.test(w[6])).map(w => ({ team: x.key, o, w }))));
      const list = all.slice(0, 2);
      if (!list.length) list.push({ team: AoD, o: { k: 'iw' }, w: ['Bolt rifle', 'R', 4, 3, 3, 4, rule], hand: key[rule] });
      for (const { team, o, w, hand } of list) {
        const shoot = w[1] === 'R',
          foe = team === AoD ? [PM, 'icon'] : [AoD, 'iw'],
          hit = +w[3];
        await roll(s, shoot ? 'shoot' : 'fight', [team, o.k], foe, [w[0], shoot ? '' : foe[0] === PM ? 'Plague knife' : 'Fists'], { a: own[rule].concat(6, 6, 6), d: [1, 2, 4], b: [1, 2, 4, 5] }, hand && { rule: hand });
        const bad = own[rule].slice(0, 4).map(v => v < hit),
          how = await s.run('rerollFails', key[rule]);
        if (!how) {
          s.no(`${w[0]} (${w[6]}): no such button`);
          continue;
        }
        const l = await s.run('rolled', 'a'),
          again = l.map(x => x[1]);
        s.is([again.filter(Boolean).length, again.every((x, i) => !x || bad[i])], [want[rule] || bad.filter(Boolean).length, true], `${w[0]} (${w[6]}, Hit ${hit}+) with ${own[rule].join(' ')}: number of dice re-rolled, only failed ones`);
        if (how === 'button') s.is(await s.run('rerollFails', key[rule]), '', `${w[0]}: the button is there a second time`);
      }
    }
  }],
  ['twice', 'No dice is re-rolled twice, whatever the rule', async s => {
    for (const [who, mode, grp, , a, b, w, dice] of ROLLS) {
      await roll(s, mode, a, b, w, dice);
      await s.run('cp', [3, 3]);
      if (!(await s.run('rerollSet', grp, [0], 'Command Re-roll'))) s.is(await names(s, grp, 0), [], `${who}: rules offered for a dice that was re-rolled`);
    }
  }],
  ['balanced', 'Balanced: one dice; afterwards a Command Re-roll for another one is possible', async s => {
    await roll(s, 'shoot', [AoD, 'iw'], [PM, 'icon'], ['Bolt rifle'], { a: [1, 2, 4, 5], d: [1, 2, 4] }, { ploys: [['Combat Doctrine'], []], choice: { 'Combat Doctrine': 'Devastator' } });
    s.is(await s.run('rerollSet', 'a', [0], 'Combat Doctrine'), '', 'first dice');
    const l = await names(s, 'a', 1);
    s.is([l.some(n => /Combat Doctrine/.test(n)), l.some(n => /Command/.test(n))], [false, true], 'Combat Doctrine and Command Re-roll offered for the second dice');
  }],
  ['ceaseless', 'Ceaseless: any dice of one result, not a second result', async s => {
    const go = () => roll(s, 'shoot', [PM, 'war'], [AoD, 'iw'], ['Boltgun'], { a: [2, 2, 1, 5], d: [1, 2, 4] }, { ploys: [['Lumbering Death'], []] });
    await go();
    s.is(await s.run('rerollSet', 'a', [0, 1], 'Lumbering Death'), '', 'both dice with a 2');
    s.is(await done(s, 'a'), '1100', 'dice that were re-rolled');
    s.is((await names(s, 'a', 2)).filter(n => /Lumbering/.test(n)), [], 'offered again for another result');
  }],
  ['ceaseless.some', 'Ceaseless: the player may re-roll only some of the dice with that result', async s => {
    await roll(s, 'shoot', [PM, 'war'], [AoD, 'iw'], ['Boltgun'], { a: [4, 4, 1, 5], d: [1, 2, 4] }, { ploys: [['Lumbering Death'], []] });
    const why = await s.run('rerollSet', 'a', [0], 'Lumbering Death');
    s.is([why, await done(s, 'a')], ['', '1000'], 'one of two dice with a 4');
  }],
  ['relentless', 'Relentless: several dice, one after the other: the result of one re-roll is seen before the next is decided', async s => {
    await roll(s, 'fight', [GM, 'sk'], [AoD, 'iw'], ['Great chainaxe', 'Fists'], { a: [1, 2, 4, 5], b: [1, 2, 4, 5] }, { ploys: [['Enhanced Violence'], []], put: [{ gore: 2 }] });
    s.is(await s.run('rerollSet', 'a', [0], 'Relentless'), '', 'first dice');
    s.is(await s.run('rerollSet', 'a', [1], 'Relentless'), '', 'second dice after the result of the first one is known');
    s.is(await done(s, 'a'), '1100', 'dice that were re-rolled');
  }],
  ['relentless.defender', 'Several defence dice, one after the other (Augmented Endurance with a full Gore Tank)', async s => {
    await roll(s, 'shoot', [AoD, 'iw'], [GM, 'sk'], ['Bolt rifle'], { a: [4, 4, 4, 5], d: [1, 2, 3] }, { ploys: [[], ['Augmented Endurance']], put: [null, { gore: 2 }] });
    s.is(await s.run('rerollSet', 'd', [0], 'Augmented Endurance'), '', 'first dice');
    s.is(await s.run('rerollSet', 'd', [1], 'Augmented Endurance'), '', 'second dice after the result of the first one is known');
    s.is(await done(s, 'd'), '110', 'dice that were re-rolled');
  }],
  ['defender.value', 'The Emperor Protects: all defence dice of one result', async s => {
    await roll(s, 'shoot', [AoD, 'iw'], [SA, 'prea'], ['Bolt rifle'], { a: [4, 4, 4, 5], d: [2, 2, 3] }, { ploys: [[], ['The Emperor Protects']] });
    s.is(await s.run('rerollSet', 'd', [0, 1], 'Emperor Protects'), '', 'both dice with a 2');
    s.is(await done(s, 'd'), '110', 'dice that were re-rolled');
  }],
  ['auto', 'Accurate: an automatically retained dice cannot be re-rolled', async s => {
    await roll(s, 'shoot', [AoD, 'iw'], [PM, 'icon'], ['Bolt rifle'], { a: [1, 2, 4, 5], d: [1, 2, 4] }, { tactics: [['Mobile', 'Sharpshooter'], ['Mobile', 'Hardy']] });
    const l = await s.run('rolled', 'a'),
      i = l.findIndex(x => x[2]);
    if (i < 0) return s.no('Sharpshooter gives Accurate 1, but no dice is retained automatically');
    s.is(await names(s, 'a', i), [], 'rules offered for the retained dice');
  }],
  ['late', 'Attack dice cannot be re-rolled once the fight is being resolved', async s => {
    const [, mode, , , a, b, w, dice] = ROLLS[2];
    await roll(s, mode, a, b, w, dice);
    await s.run('cp', [3, 3]);
    await s.run('openFight', { a: [5, 5, 5, 1, 1], b: [5, 5, 1, 1] });
    s.is([await names(s, 'a', 3), await names(s, 'b', 2)], [[], []], 'rules offered during the fight');
  }],
];
/* the dice that the tracker rolls itself; everywhere else the test sets the results */
const OWN = [
  ['fair', 'Every value of a D6 is equally likely', async s => {
    s.is(await s.run('spread'), [42, 42, 42, 42, 42, 42], 'how often each value comes up in 252 rolls that cover every case once');
  }],
  ['d3', 'D3: a D6 halved and rounded up', async s => {
    for (let v = 1; v <= 6; v++) {
      await s.meet([SA, 'conf'], [AoD, 'iw'], { put: [null, { tok: { blaze: 1 } }], active: 1 });
      await s.run('dice', [v]);
      await s.run('d3');
      s.is((await s.op(s.b)).w, 14 - Math.ceil(v / 2), `wounds after Blaze with a D6 of ${v}`);
    }
  }],
  ['2d3', '2D3: the sum of two D3', async s => {
    await s.meet([SA, 'salv'], [AoD, 'iw'], { active: 0 });
    const id = await s.run('idOf', 0, 'prea');
    await s.run('put', id, { w: 1 });
    await s.run('act', 'unique:Medikit');
    await s.run('target', id);
    await s.run('dice', [5, 1]);
    await s.run('d3');
    s.is((await s.op(id)).w, 5, 'wounds after a Medikit with 5 and 1 on the D6');
  }],
  ['sum', 'D3+3', async s => {
    await s.meet([PM, 'icon'], [AoD, 'iw'], { active: 1 });
    await s.run('show', 'dice');
    for (const [v, r] of [[1, 4], [4, 5], [6, 6]]) {
      await s.run('dice', [v]);
      s.ok((await s.run('quickRoll', 'D3+3')).includes('= ' + r), `quick roll: not ${r} with a D6 of ${v}`);
    }
  }],
];
const part = (name, what, stories, prefix) => ({ name, what, run: async t => tell(t, await t.app(), stories, prefix) });
module.exports = {
  stories: STORIES.concat(OWN),
  parts: [
    part('rerolls', 're-rolls of the attacker and the defender: who, how often, which dice', STORIES, 'reroll'),
    part('dice', 'the dice that the tracker rolls itself: every value equally often, D3, sums', OWN, 'roll'),
  ],
};

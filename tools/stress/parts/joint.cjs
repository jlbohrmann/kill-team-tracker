/* Joint Ops of the Core Book: a kill team against NPOs without a Nemesis. Expected results: official mission pack (Wahapedia, The Missions) */
const { tell } = require('./status.cjs');
const AoD = 'angel-of-death';
/* a game against these NPOs: list of names as on the datacards, e.g. 'Trooper, Brawler' */
async function against(s, mission, npos, to, opt) {
  const card = n => (s.t.data.core.find(c => c.n === n) || s.t.data.core[0]).k;
  await s.run('start', { mode: 'pve', mission, teams: [AoD, ''], npo: npos.map((n, i) => ({ id: 'n' + i, card: card(n), name: n + ' ' + (i + 1) })) }, to || 'fire', opt || {});
}
const TB = 'Trooper, Brawler',
  TM = 'Trooper, Marksman',
  HB = 'Heavy, Brawler',
  HM = 'Heavy, Marksman';
const kill = async (s, l) => {
  for (const i of l) await s.run('put', 'n' + i, { w: 0, tok: { poison: 1 } });
};
/* are reinforcements offered now? The NPOs come after the player in the Gambit step */
const offered = async s => {
  if ((await s.run('can', 'Bring back')) !== '' && (await s.run('state')).init === 0) await s.run('press', '#step [data-a=gb-pass]');
  return (await s.run('can', 'Bring back')) === '';
};
const STORIES = [
  ['initiative', 'The players have 2CP at the start; NPOs that win the roll-off take the initiative; NPOs have no CP', async s => {
    await against(s, 'breach', [TB, TM], 'gambit', { winner: 1 });
    let x = await s.run('state');
    s.is([x.init, x.cp[0], x.cp[1]], [1, 3, 0], 'after the NPOs won in TP 1: initiative, CP of the player, CP of the NPOs');
    await s.run('go', 'gambit', 2, { skip: 1, winner: 0 });
    x = await s.run('state');
    s.is([x.init, x.cp[1]], [0, 0], 'TP 2: initiative, CP of the NPOs');
  }],
  ['counter', 'NPOs counteract (Engage order), once per Turning Point', async s => {
    await against(s, 'breach', [TB, TM]);
    await s.run('put', 'n0', { order: 'Engage' });
    const x = await s.run('counter', 'n0');
    s.ok(x && x.act && x.act.counter, 'an expended NPO with an Engage order cannot counteract');
    if (x) await s.run('end');
    s.is(await s.run('counter', 'n0'), null, 'a second counteraction in the same Turning Point');
    await s.run('put', 'n1', { order: 'Conceal' });
    s.is(await s.run('counter', 'n1'), null, 'counteraction with a Conceal order');
  }],
  ['reinforce', 'Sabotage and Escape: from half of the NPOs incapacitated, two of them (not Heavy) or one Heavy return in each Strategy phase, ready, Conceal order, all wounds, without tokens', async s => {
    for (const mission of ['breach', 'sabotage', 'escape']) {
      await against(s, mission, [TB, TM, TB, TM, HB, HM]);
      await kill(s, [0, 1]);
      await s.run('go', 'gambit', 2, { skip: 1 });
      s.is(await offered(s), false, `${mission}: reinforcements with 2 of 6 NPOs incapacitated`);
      await s.run('go', 'fire', 2, {});
      await kill(s, [2]);
      await s.run('go', 'gambit', 3, { skip: 1 });
      const due = await offered(s);
      s.is(due, mission !== 'breach', `${mission}: reinforcements with 3 of 6 NPOs incapacitated`);
      if (!due) continue;
      await s.run('tap', 'Bring back');
      const back = [];
      for (const i of [0, 1, 2]) back.push(await s.run('op', 'n' + i));
      const l = back.filter(o => !o.dead);
      s.is([l.length, l.every(o => o.w === o.mw && o.order === 'Conceal' && o.ready)], [2, true], `${mission}: number of NPOs that return, all of them ready with all wounds and a Conceal order`);
      s.ok(l.every(o => !Object.keys(o.tok).length), `${mission}: an NPO comes back with the tokens it had before (${l.flatMap(o => Object.keys(o.tok)).join(', ')})`);
      s.is(await offered(s), false, `${mission}: reinforcements a second time in the same Turning Point`);
    }
    await against(s, 'sabotage', [TB, HB, HM]);
    await kill(s, [1, 2]);
    await s.run('go', 'gambit', 2, { skip: 1 });
    await offered(s);
    await s.run('tap', 'Bring back');
    const h = [await s.run('op', 'n1'), await s.run('op', 'n2')];
    s.is(h.filter(o => !o.dead).length, 1, 'two Heavy NPOs incapacitated: number of Heavy NPOs that return');
  }],
  ['end', 'The battle ends when all NPOs (Breach) or all operatives of the players are incapacitated, not after TP 4', async s => {
    await against(s, 'breach', [TB, TM], 'endtp', { skip: 1 });
    await s.run('go', 'gambit', 5, { skip: 1 });
    s.is((await s.run('state')).tp, 5, 'Turning Point after the fourth');
    await s.run('go', 'fire', 5, {});
    await kill(s, [0, 1]);
    const won = /mission won|victory|you win|end (of )?the battle/i;
    s.ok(won.test(await s.run('text', '#step')), 'Breach: all NPOs are incapacitated, but nothing says that the battle ends with a victory');
    await against(s, 'breach', [TB, TM]);
    for (const o of (await s.run('state')).ops[0]) await s.run('put', o.id, { w: 0 });
    s.ok(/mission lost|defeat|you lose|end (of )?the battle/i.test(await s.run('text', '#step')), 'all operatives of the player are incapacitated, but nothing says that the battle ends with a defeat');
  }],
  ['wounds', 'NPOs: combined Wounds up to 90 (Breach, Sabotage) or 77 (Escape); the setup shows the limit', async s => {
    for (const [mission, max] of [['breach', 90], ['sabotage', 90], ['escape', 77]]) {
      await s.run('setup', { mode: 'pve', mission, teams: [AoD, ''], npo: [{ id: 'n1', card: s.t.data.core[0].k, name: 'A' }] });
      s.ok((await s.run('text', '#setup', true)).includes('/' + max + ' wounds'), `${mission}: the limit of ${max} wounds is not shown`);
    }
  }],
];
module.exports = {
  stories: STORIES,
  name: 'joint rules',
  what: 'Joint Ops of the Core Book: initiative, counteraction of NPOs, reinforcements, end of the battle',
  async run(t) {
    await tell(t, await t.app(), STORIES, 'joint');
  },
};

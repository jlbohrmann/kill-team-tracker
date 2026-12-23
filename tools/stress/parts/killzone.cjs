/* Rules of the killzone that change dice, fights or actions. The tracker does not know where an operative stands: a control to tap or a
   reminder in the dice helper is the right answer. A rule of a new killzone needs a story here (or an entry in TEXT of coverage.cjs). */
const { tell } = require('./status.cjs');
const AoD = 'angel-of-death',
  PM = 'plague-marines',
  SA = 'sanctifiers';
const STORIES = [
  ['condensed', 'Condensed Stronghold: Blast, Torrent and x" Devastating weapons have Lethal 5+ against a target in a stronghold', async s => {
    await s.meet([SA, 'prea'], [PM, 'icon'], { active: 0 });
    await s.run('act', 'sht');
    await s.run('aim', { mode: 'shoot', att: s.a, def: s.b });
    await s.run('arm', 0, 'Hand flamer');
    s.ok((await s.run('controls', 'stronghold')).length || (await s.run('says', 'stronghold')), 'the dice helper neither asks nor reminds that the target may be in a stronghold');
    const crits = async on => {
      await s.run('field', 'cond.strg', on);
      return (await s.run('shotsNow', [{ a: [5, 5, 3, 1], d: [1, 1, 1] }]))[0].C;
    };
    s.is([await crits(false), await crits(true)], [0, 2], 'critical successes of 5 5 3 1 with the hand flamer: target outside, in a stronghold');
  }],
  ['condensed.weapons', 'Condensed Stronghold: asked for every weapon with Blast, Torrent (also Torrent 0") or x" Devastating, and only for these', async s => {
    for (const f of s.t.data.teams) for (const o of f.ops) {
      const guns = o.wp.filter(w => w[1] === 'R');
      if (!guns.length) continue;
      await s.meet([f.key, o.k], [PM, 'icon'], { active: 0 });
      await s.run('act', 'sht');
      const offer = await s.run('aim', { mode: 'shoot', att: s.a, def: s.b });
      for (const w of guns) {
        const x = offer.find(y => y[0].replace(/\*/g, '') === w[0].replace(/\*/g, ''));
        if (!x || x[1]) continue;
        await s.run('arm', 0, x[0]);
        s.is((await s.run('controls', 'stronghold')).length > 0, /(^|, )(Blast|Torrent|\d" Devastating) /.test(w[6]), `${o.n}, ${w[0]} (${w[6] || 'no rules'}): the box for the stronghold is offered`);
      }
    }
  }],
  ['condensed.targets', 'Condensed Stronghold counts for each target on its own; Torrent asks for other targets, Twin Torrent for one more, Torrent 0" for none', async s => {
    const foes = async () => (await s.run('state')).ops[1].filter(o => !o.dead).map(o => o.id);
    await s.meet([SA, 'cfl'], [PM, 'icon'], { active: 0 });
    await s.run('act', 'sht', 1);
    const l = await foes();
    await s.run('press', '#step [data-a=d-wp][data-n="Twin hand flamers (focused)"]');
    await s.run('press', `#step [data-a=at-tg][data-id="${l[0]}"]`);
    await s.run('press', '#step [data-df="cond.strg"]');
    s.ok(/Critical on 5\+/.test(await s.run('text', '#atk')), 'the guided attack does not use the box');
    s.ok(/another operative hit/.test(await s.run('guidedShot')), 'Torrent 2": no question about other targets');
    await s.run('press', `#step [data-a=at-tg][data-id="${l[1]}"]`);
    s.ok(!/Critical on 5\+/.test(await s.run('text', '#atk')), 'the second target counts as in a stronghold although only the first one was');
    await s.meet([SA, 'cfl'], [PM, 'icon'], { active: 0 });
    await s.run('act', 'sht', 1);
    const m = await foes();
    await s.run('press', '#step [data-a=d-wp][data-n="Twin hand flamers (twin torrent)"]');
    s.ok(/second target/.test(await s.run('guidedShot', m[0])), 'Twin Torrent: the second target is not offered');
    s.ok(!/another operative|second target/.test(await s.run('guidedShot', m[1])), 'Twin Torrent: a third target is offered');
  }],
  ['garrisoned', 'Garrisoned Stronghold: an operative in a stronghold that retaliates against one outside resolves first', async s => {
    await s.meet([AoD, 'aiw'], [PM, 'icon'], { active: 0 });
    await s.run('act', 'fgt');
    await s.run('aim', { mode: 'fight', att: s.a, def: s.b });
    if ((await s.run('controls', 'stronghold')).length) {
      const turn = async on => {
        await s.run('clear');
        await s.run('field', 'cond.strg', on);
        return (await s.run('openFight', { a: [4, 4, 4, 1, 1, 1], b: [4, 4, 1, 1, 1, 1] })).turn;
      };
      return s.is([await turn(false), await turn(true)], [0, 1], 'who resolves first (0 = attacker): normally, with only the defender in a stronghold');
    }
    await s.run('openFight', { a: [4, 4, 4, 1, 1, 1], b: [4, 4, 1, 1, 1, 1] });
    s.ok((await s.run('controls', 'stronghold|resolves? first|goes first|strikes first')).length || (await s.run('says', 'stronghold')), 'the dice helper neither asks nor reminds who is in a stronghold; the attacker always begins');
  }],
  ['door', 'Door Fight: 1AP, treated as a Fight action', async s => {
    await s.meet([SA, 'miss'], [PM, 'icon'], { active: 0 });
    const x = await s.run('actions');
    if (!x.door) return s.no('there is no action for a Door Fight');
    s.is(x.door[1], 1, 'AP of a Door Fight');
    await s.run('act', 'door');
    s.ok((await s.run('actions')).fgt[2], 'after a Door Fight a second Fight action is possible');
    await s.meet([SA, 'miss'], [PM, 'icon'], { active: 0 });
    await s.run('act', 'fgt');
    s.ok((await s.run('actions')).door[2], 'after a Fight action a Door Fight is possible');
  }],
  ['save.twice', 'Map editor: a second tap on Save while the map is being saved', async s => {
    await s.meet([SA, 'prea'], [PM, 'icon']);
    s.is(await s.run('saveTwice'), [], 'errors of the program');
  }],
];
module.exports = {
  stories: STORIES,
  name: 'killzone',
  what: 'rules of the killzone that change dice, fights or actions',
  async run(t) {
    await tell(t, await t.app(), STORIES, 'killzone');
  },
};

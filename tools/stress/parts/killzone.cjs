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
  }],
  ['garrisoned', 'Garrisoned Stronghold: an operative in a stronghold that retaliates against one outside resolves first', async s => {
    await s.meet([AoD, 'aiw'], [PM, 'icon'], { active: 0 });
    await s.run('act', 'fgt');
    await s.run('aim', { mode: 'fight', att: s.a, def: s.b });
    if ((await s.run('controls', 'stronghold')).length) return;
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

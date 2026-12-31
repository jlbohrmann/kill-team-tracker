/* Counteracting: every operative of every kill team with both orders. Only an Engage order allows it, unless a rule of the operative says otherwise.
   The table was written from the official team rules, not from the tracker. A new team without an entry must not counteract with a Conceal order */
const { roster } = require('./effects.cjs');
/* "can counteract regardless of its order": all = every operative of the team, or only these datacards; tp = from this Turning Point */
const CONCEAL = {
  'elucidian-starstrider': ['esvo'], // Crewmen: only to use a Privateer Support Asset
  'angel-of-death': 'all', deathwatch: 'all', 'phobos-strike-team': 'all', 'plague-marines': 'all', legionary: 'all', murderwing: 'all', 'nemesis-claw': 'all', 'wolf-scouts': 'all', raveners: 'all',
  'scout-squad': ['scse'], // Sergeant: Astartes
  warpcoven: ['Sorcerer', 'Rubric'], // HERETIC ASTARTES, by name
  'xv26-stealth-battlesuits': ['xvin'], // Infiltrator: Covert Protocols
  'legion-of-the-damned': 'all', // Pyromortis level 2 = Turning Point 2; the level of the Sergeant is 1 higher (Grasp of Reality)
};
/* "cannot counteract", whatever its order */
const NEVER = { 'spectre-squad': ['spbe'] };
const FROM = { 'legion-of-the-damned': 2 };
const may = (team, op, tp) => {
  const c = CONCEAL[team];
  if (!c || tp < (FROM[team] || 1) - (/Sergeant/.test(op.n) && team === 'legion-of-the-damned' ? 1 : 0)) return false;
  return c === 'all' || c.some(x => x === op.k || (x.length > 4 && op.n.includes(x)));
};
async function run(t) {
  const app = await t.app(),
    d = t.data;
  for (const team of d.teams) {
    const left = new Set(team.ops.map(o => o.k)),
      foe = team.key === 'death-korps' ? 'goremonger' : 'death-korps';
    for (const op of team.ops) {
      if (!left.has(op.k)) continue;
      const F = d.teams.find(x => x.key === foe);
      await app.run('start', { teams: [team.key, foe], rosters: [roster(d, team.key, op.k), roster(d, foe, F.ops[0].k)], tactics: [['Mobile', 'Sharpshooter'], ['Mobile', 'Sharpshooter']] }, 'fire', {});
      for (const tp of [1, 2]) {
        if (tp === 2) {
          if (!FROM[team.key]) break;
          await app.run('go', 'fire', 2, { skip: true });
        }
        for (const order of ['E', 'C']) {
          const l = await app.run('counterList', 0, order);
          for (const [, k, got] of l) {
            const x = team.ops.find(o => o.k === k);
            if (!x) continue;
            left.delete(k);
            const want = !(NEVER[team.key] || []).includes(k) && (order === 'E' || may(team.key, x, tp));
            t.check(got === want, `counter.order.${team.key}`, `${team.name}, ${x.n}, ${order === 'E' ? 'Engage' : 'Conceal'} order, Turning Point ${tp}: ${got ? 'offered' : 'not offered'} for counteracting`);
          }
        }
      }
      t.check(!left.has(op.k), 'suite.counter.missing', `${team.name}: ${op.n} was not in the game`);
    }
  }
  /* a Nemesis beside Space Marines does not have their rule */
  const c = 'counter.order.nemesis';
  await app.run('start', { mode: 'nvs', nv: 'no1', teams: ['angel-of-death', 'plague-marines'], rosters: [d.teams.find(x => x.key === 'angel-of-death').ops.slice(0, 2).map(o => o.k), d.teams.find(x => x.key === 'plague-marines').ops.slice(0, 2).map(o => o.k)], nem: [{}, {}] }, 'fire', {});
  const N = (await app.run('counterList', 0, 'C')).filter(x => x[1] === 'nemesis'),
    E = (await app.run('counterList', 0, 'E')).filter(x => x[1] === 'nemesis');
  t.check(N.length > 0, 'suite.counter.nemesis', 'no Nemesis in the game');
  N.forEach(x => t.check(!x[2], c, 'Nemesis with a Conceal order is offered for counteracting'));
  E.forEach(x => t.check(x[2], c, 'Nemesis with an Engage order is not offered for counteracting'));
}
module.exports = { name: 'counter', what: 'counteracting: every operative with both orders', run };

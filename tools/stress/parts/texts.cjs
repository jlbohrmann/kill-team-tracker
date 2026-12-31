/* Everything there is to read: the pages of the setup, all tabs of a running game in every mode, pack and mission, and every info box behind an
   "i" or a keyword. Each box has to open, nothing broken ("undefined") may be visible, and no word may be left in German. */
const { games, setup } = require('./battle.cjs'),
  { rosters } = require('../duel.cjs');

/* the teams in SHARES parts, the modes, packs and missions in GAMES parts: they run side by side */
const SHARES = 5,
  GAMES = 3;
const part = (share, game) => ({
  name: game ? `texts games ${share + 1}` : `texts teams ${share + 1}`,
  order: 1,
  what: 'all pages, tabs and info boxes of every team, mode, pack and mission: they open, nothing is broken, nothing is left in German',
  async run(t) {
    const app = await t.app(),
      d = t.data,
      boxes = new Set();
    const look = async (who, tab) => {
      const i = who ? await app.run('infos', [...boxes], tab) : await app.run('linked');
      i.keys.forEach(k => boxes.add(k));
      t.count(i.n);
      /* a German word is a list: the sentence about it, the word */
      i.bad.forEach(e => t.find(Array.isArray(e) ? 'text.german' : 'text.broken', (who ? who + ': ' : '') + [].concat(e)[0], [].concat(e)[1]));
      app.errors.splice(0).forEach(e => t.find('text.error', (who ? who + ': ' : '') + e));
    };
    await look(''); // all names and terms that can be linked
    /* the boxes of each team: all operatives selected one after the other */
    for (const f of (game ? [] : d.teams.filter((y, i) => i % SHARES === share)).filter(y => !process.env.STRESS_TEAM || new RegExp(process.env.STRESS_TEAM).test(y.key))) {
      t.seen(f.name);
      boxes.clear(); // the same box can say something else for another team
      const L = rosters(f);
      for (const l of L) {
        await app.run('setup', { teams: [f.key, f.key], rosters: [l, l] });
        await look('setup, ' + f.name);
        if (l === L[0]) for (const i of [0, 1]) (await app.run('equipTicks', i)).forEach(([n, ok]) => t.check(ok, 'setup.equipment', `setup, player ${i + 1}, ${f.name}: "${n}" cannot be ticked or unticked`));
        await app.run('start', { teams: [f.key, f.key], rosters: [l, l], equip: [0, 1].map(() => Object.fromEntries(f.eq.map(n => ['f:' + n, 1]))) }, 'fire', {});
        await look('game, ' + f.name);
        /* the dice helper after a shot from a Vantage point; Hot shows its own roll */
        const st = await app.run('state'),
          w = o => f.ops.find(y => y.k === o.tpl).wp.some(y => y[1] === 'R'),
          shooters = st.ops[0].filter(w);
        for (const o of shooters) {
          const guns = await app.run('aim', { mode: 'shoot', att: o.id, def: st.ops[1][0].id, c: { cover: 'light', vantage: 2, conceal: 1 } });
          for (const [n] of guns) {
            await app.run('arm', 0, n);
            await app.run('shotNow', { a: [6, 5, 1, 1, 1, 1], d: [6, 5, 1] });
            if ((await app.run('controls', 'Hot test')).length) await app.run('tap', 'Roll Hot test', '#p-dice');
            await look(`dice helper, ${o.name}, ${n}`, 'dice');
            await app.run('clear');
          }
        }
      }
    }
    boxes.clear();
    const modes = new Set();
    for (const g of game ? games(t).filter((x, i) => i % GAMES === share) : []) {
      t.seen(g.name);
      const x = setup(t, g.x);
      if (!modes.has(g.x.mode)) {
        modes.add(g.x.mode);
        (await app.run('choices', x, t.quick ? 5 : 1000)).forEach(([what, ok, why]) => t.check(ok, why ? 'setup.map' : 'setup.choice', `setup, ${g.name}: ${why ? `${what}: ${why}` : `"${what}" cannot be chosen`}`, why || what.split(':')[0]));
        app.errors.splice(0).forEach(e => t.find('text.error', `setup, ${g.name}, one choice after the other: ${e}`));
      }
      await app.run('setup', x);
      await look('setup, ' + g.name);
      for (const step of ['gambit', 'fire']) {
        await app.run('start', x, step, {});
        await look(`${g.name}, ${step === 'fire' ? 'Firefight phase' : 'Strategy phase'}`);
      }
    }
  },
});
module.exports = { parts: Array.from({ length: SHARES }, (_, i) => part(i)).concat(Array.from({ length: GAMES }, (_, i) => part(i, 1))) };

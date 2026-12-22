/* Victory points and initiative: kill grades for every size of kill team, the limits of the ops, the Primary Op, the winner, the
   initiative cards. The reference is written from the mission packs (official/core.json). */
const team = n => Array(n).fill('x'),
  grade = (F, pack, n, k) => ((F.killOpChanged[pack] || {})[n] || F.killOp[n]).filter(x => k >= x).length,
  packs = t => t.data.packs.filter(k => t.data.packData[k].crit.length);

const grades = {
  name: 'scoring grades',
  what: 'Kill Op in every mission pack: every size of kill team, every number of incapacitated operatives',
  async run(t) {
    const app = await t.app(),
      F = t.official.core;
    /* every size of the enemy kill team, every number of incapacitated operatives */
    for (const pack of packs(t)) {
      for (let n = 5; n <= 14; n++) {
        if (t.quick && n % 3) continue;
        await app.run('start', { pack, teams: ['custom', 'custom'], rosters: [team(6), team(n)] }, 'fire', {});
        for (let k = 0; k <= n; k++) {
          if (k) await app.run('kill', 1, 1);
          const vp = (await app.run('state')).vp;
          t.check(vp[0] === grade(F, pack, n, k) && !vp[1], 'scoring.grade', () => `${pack}, ${k} of ${n} enemy operatives incapacitated: ${vp.join(' : ')} VP instead of ${grade(F, pack, n, k)} : 0`);
        }
      }
    }
  },
};
const battles = {
  name: 'scoring battles',
  what: 'random battles: limits of the ops, Primary Op, winner',
  async run(t) {
    const app = await t.app(),
      F = t.official.core;
    /* whole battles: VP entered in every Turning Point, losses on both sides, Primary Op */
    for (let i = 0; i < (t.quick ? 6 : t.long ? 80 : 24); i++) {
      const pack = packs(t)[i % packs(t).length],
        P = t.data.packData[pack],
        size = [t.int(5, 14), t.int(5, 14)],
        lost = size.map(n => t.int(0, n)),
        prim = [0, 1].map(() => t.pick(['c', 't', 'k'])),
        got = { c: [[], []], t: [[], []] };
      await app.run('start', { pack, teams: ['custom', 'custom'], rosters: size.map(team) }, 'fire', { prim });
      for (let tp = 1; tp <= 4; tp++) {
        await app.run('go', 'endtp', tp, { prim, skip: 1 });
        for (const s of [0, 1]) for (const k of P.tac ? ['c', 't'] : ['c']) {
          const n = tp === 1 ? 0 : t.int(0, 4);
          got[k][s].push(n);
          t.check(await app.run('score', s, k, n), 'scoring.entry', () => `${pack}, Turning Point ${tp}: ${n}VP cannot be entered`);
        }
      }
      for (const s of [0, 1]) await app.run('kill', s, lost[s]);
      await app.run('go', 'end', 4, { skip: 1 });
      const g = [0, 1].map(s => grade(F, pack, size[1 - s], lost[1 - s])),
        max = l => Math.min(6, l.reduce((a, b) => a + b, 0)),
        want = [0, 1].map(s => {
          const v = { c: max(got.c[s]), t: P.tac ? max(got.t[s]) : 0, k: Math.min(6, g[s] + (g[s] > g[1 - s] ? 1 : 0)) };
          return v.c + v.t + v.k + (P.prim ? Math.ceil(v[prim[s]] / 2) : 0);
        }),
        r = await app.run('result'),
        said = `${pack}, kill teams of ${size.join(' and ')}, lost ${lost.join(' and ')}, Crit Op ${got.c.map(l => l.join('+')).join(' and ')}, Tac Op ${got.t.map(l => l.join('+')).join(' and ')}, Primary Op ${prim.join(' and ')}`;
      t.seen(pack + prim);
      t.log(r.vp);
      t.check(String(r.vp) === String(want), 'scoring.total', () => `${said}: ${r.vp.join(' : ')} VP instead of ${want.join(' : ')}`);
      const win = want[0] === want[1] ? 'Draw' : (want[0] > want[1] ? 'Anna' : 'Ben') + ' wins';
      t.check(r.text.includes(win) && r.text.includes(want.join(' : ')), 'scoring.winner', () => `${said}: "${win}" ${want.join(' : ')} is not shown`);
    }
  },
};
const initiative = {
  name: 'scoring initiative',
  what: 'roll-off, ties and initiative cards in every mission pack',
  async run(t) {
    const app = await t.app();
    /* initiative: who gets which card, who wins a tie */
    for (const pack of packs(t)) {
      const cards = t.data.packData[pack].cards;
      for (let i = 0; i < (t.quick ? 1 : 4); i++) {
        const w0 = t.int(0, 1),
          want = [[], []];
        await app.run('start', { pack, teams: ['custom', 'custom'], rosters: [team(6), team(6)] }, 'pre-deploy', { winner: w0 });
        if (cards) want[1 - w0].push('rr');
        const same = async at => {
          const got = await app.run('cards');
          t.check(String(got.map(l => l.join('+'))) === String(want.map(l => l.slice().sort().join('+'))), 'scoring.cards', () => `${pack}, ${at}: cards ${JSON.stringify(got)} instead of ${JSON.stringify(want)}`);
        };
        await same('after the setup');
        let ini = w0;
        for (let tp = 1; tp <= 4; tp++) {
          await app.run('go', 'init', tp, { winner: w0, skip: 1 });
          if (tp === 1 && !cards) continue; // Approved Ops 2024: the scouting decides
          const tie = t.int(0, 3) === 0,
            w = tie ? 1 - ini : t.int(0, 1),
            first = t.int(0, 1);
          await app.run('press', tie ? '#step [data-a=rolltie]' : `#step [data-a=rollwin][data-s="${w}"]`);
          if ((await app.run('state')).init !== first) await app.run('press', `#step [data-a=setinit][data-s="${first}"]`); // a second tap takes the choice back
          if (cards && tp < 4) want[1 - w].push('c' + tp);
          await same(`Turning Point ${tp}, player ${w + 1} wins the roll-off${tie ? ' (tie)' : ''}`);
          t.check((await app.run('state')).init === first, 'scoring.initiative', () => `${pack}, Turning Point ${tp}: the player chosen by the winner does not have the initiative`);
          ini = first;
        }
      }
    }
  },
};
module.exports.parts = [grades, battles, initiative];

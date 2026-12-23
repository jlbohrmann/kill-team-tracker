/* Is the tracker (and this test) ready for new content? A kill team, a mission pack, a killzone, a piece of equipment and a game mode that do
   not exist are added the way EXTENDING.md describes, then set up, played with random taps in every kind of game and attacked with every weapon.
   1. the examples of EXTENDING.md exactly as printed: whoever copies one of them must get a working game
   2. a complete team with everything a built-in team can have
   3. a team of which only the name is known
   4. a broken entry, an entry with an existing name, and a saved game whose content was removed again */
const fs = require('fs'),
  path = require('path');
const { games, setup } = require('./battle.cjs'),
  { attacks } = require('./attack.cjs'),
  { roster } = require('../duel.cjs');

/* the examples in the code blocks of the guide; a block that is only a part of a team ("tokens: [...]") is kept apart */
function guide() {
  const text = fs.readFileSync(path.join(__dirname, '..', '..', '..', 'EXTENDING.md'), 'utf8'),
    X = { teams: [], packs: {}, killzones: {}, equip: [], modes: {} },
    more = {};
  [...text.matchAll(/```js\n([\s\S]*?)```/g)].forEach(([, code]) => {
    if (/window\.KTX/.test(code)) new Function('window', code)({ KTX: X });
    else Object.assign(more, new Function(`return {${code}}`)());
  });
  return { X, more };
}
/* a complete team; names that no other team uses */
const TEAM = {
  group: 'Stress test',
  slug: 'stress-team',
  name: 'Stress Team',
  data: {
    upd: 'Dec. 2026', arch: ['Security', 'Seek & Destroy'], size: 6, sel: 'One leader and five others.',
    fac: [['Test Doctrine', 'A faction rule. In the Gambit step nothing happens.'], ['Second Doctrine', 'Another one.']],
    ops: [
      { k: 'xa', n: 'Test Leader', apl: 3, mv: 6, sv: 3, w: 15, lead: 1, wp: [['Test pistol', 'R', 4, 3, 3, 4, 'Range 8", Lethal 5+'], ['Test sword', 'M', 5, 3, 4, 6, 'Balanced, Brutal']], ab: [['Test Ability', 'Once per battle something happens.']] },
      { k: 'xb', n: 'Test Trooper', apl: 2, mv: 6, sv: 5, w: 8, multi: 1, wp: [['Test rifle', 'R', 4, 4, 3, 4, 'Accurate 1, Punishing'], ['Test cannon', 'R', 5, 4, 4, 5, 'Heavy, Piercing 1, Blast 1"'], ['Test fists', 'M', 3, 4, 2, 3, '-']], ab: [] },
      { k: 'xc', n: 'Test Medic', apl: 2, mv: 6, sv: 4, w: 9, wp: [['Test needle', 'R', 4, 3, 2, 3, 'Silent, Devastating 1, Stun'], ['Test knife', 'M', 4, 3, 3, 4, 'Rending, Shock']], ab: [['Test Kit (1AP)', 'A friendly operative regains wounds.']] },
    ],
    ploys: [['Test Advance', 'S', 'A Strategy Ploy.'], ['Test Shield', 'F', 'A Firefight Ploy.']],
    eq: [['Test Banner', 'Faction equipment.']],
  },
  tokens: [
    { k: 'xrage', n: 'Test Rage', t: 'A level.', sym: 'tank', col: '#ff5a4d', on: 'own', lv: ['0', '1', '2'], start: 0 },
    { k: 'xmark', n: 'Test Mark', t: 'A token on enemies.', sym: 'Tm', col: '#6fc3ff', on: 'foe', bad: 1 },
  ],
  markers: [{ k: 'xbeacon', n: 'Test Beacon', t: 'A marker.', sym: 'star', col: '#ffd34d', r: 3 }],
};
const copy = x => JSON.parse(JSON.stringify(x));
/* replaces every pair {de, en} by its English text */
const english = x =>
  Object.keys(x).forEach(k => {
    const v = x[k];
    if (!v || typeof v !== 'object') return;
    if (typeof v.en === 'string' && Object.keys(v).every(l => l === 'de' || l === 'en')) x[k] = v.en;
    else english(v);
  });
const only = team => ({ teams: [team], packs: {}, killzones: {}, equip: [], modes: {} });

/* Sets up and plays with the new team; returns what goes wrong, [] = nothing. x: {ktx, key, want: content that has to appear, kinds: games to play} */
async function problems(t, x) {
  const app = await t.app({ ktx: x.ktx }),
    L = [],
    say = (where, what) => L.push(`${where}: ${what}`),
    errors = where => [...new Set(app.errors.splice(0))].forEach(e => say(where, e)),
    d = await app.run('data'),
    me = d.teams.find(o => o.key === x.key);
  errors('start of the tracker');
  Object.entries(x.want || {}).forEach(([k, l]) => l.forEach(n => (d[k].some(o => (o.key || o.k || o) === n) ? t.count() : say('start of the tracker', `"${n}" does not appear in the list of ${k}`))));
  if (me) {
    /* the operatives can be selected in the setup, all info boxes open */
    const l = roster(me, []),
      r = await app.run('pickTeam', { teams: [x.key, 'angel-of-death'] }, 0, l);
    t.count();
    if (r.n.slice().sort().join() !== l.slice().sort().join()) say('setup', `selected ${r.n.join(', ') || 'nobody'} instead of ${l.join(', ')}`);
    await app.run('setup', { teams: [x.key, 'angel-of-death'] });
    const i = await app.run('infos');
    t.count(i.n);
    i.bad.forEach(e => say('setup', [].concat(e)[0]));
    errors('setup');
  }
  for (const g of games({ data: d }).filter((o, i) => !x.kinds || x.kinds(o, i))) {
    const c = setup({ data: d, pick: t.pick, rnd: t.rnd }, g.x, [/^(pve|njo)$/.test(g.x.mode) ? 0 : t.int(0, 1), x.key]);
    t.seen(x.key + g.name);
    try {
      await app.run('start', c, 'fire', {});
      const i = await app.run('infos');
      t.count(i.n);
      i.bad.forEach(e => say(g.name, [].concat(e)[0]));
      const r = await app.run('play', t.quick ? 40 : t.long ? 600 : 120);
      t.count(r.taps);
      r.found.filter(f => /^(error|stuck|text)$/.test(f.id)).forEach(f => say(g.name, `${f.what} (last taps: ${f.how.join(' > ')})`));
    } catch (e) {
      say(g.name, String(e.message).split('\n')[0]);
    }
    errors(g.name);
    if (L.length > 8) break; // enough to see the cause
  }
  if (me && x.fight && !L.length) await attacks(t, app, me, x.fight(d.teams));
  errors('attacks');
  await app.close();
  return L;
}

/* the examples of EXTENDING.md, a team of which only the name is known, broken entries, content that is removed again */
const examples = {
  name: 'extension guide',
  what: 'the examples of EXTENDING.md exactly as printed, broken entries, content that is removed again',
  async run(t) {
    const plain = await t.app(),
      own = await plain.run('teamFields');
    await plain.close();
    const G = guide(),
      gt = G.X.teams[0];
    if (!t.check(gt && Object.keys(G.X.packs)[0] && Object.keys(G.X.killzones)[0] && G.X.equip[0] && Object.keys(G.X.modes)[0], 'extension.guide', 'EXTENDING.md no longer has an example of each kind of content')) return;
    const want = { teams: [gt.slug], packs: Object.keys(G.X.packs), killzones: Object.keys(G.X.killzones), equip: G.X.equip.map(e => e[0]), modes: Object.keys(G.X.modes) },
      ktx = copy(Object.assign({}, G.X, { teams: [Object.assign({}, gt, G.more)] })),
      kinds = (o, i) => o.x.mode in G.X.modes || o.x.pack in G.X.packs || i % 5 === 0;
    const run = (o, k) => problems(t, { ktx: o, key: gt.slug, want, kinds: k || kinds }),
      printed = await run(ktx);
    t.count();
    let bad = printed;
    if (printed.length) {
      /* the cause: does it work with one of these changes? */
      const less = own.filter(f => !(f in gt.data)),
        repairs = {
          fields: [`the example team has no ${less.map(f => `"${f}"`).join(', ')}, and the guide does not say that it is needed`, x => less.forEach(f => (x.teams[0].data[f] = []))],
          pairs: ["texts as a pair {de: '…', en: '…'} do not work everywhere", english],
        },
        with_ = names => {
          const x = copy(ktx);
          names.forEach(n => repairs[n][1](x));
          return x;
        };
      bad = await run(with_(Object.keys(repairs)));
      for (const n of bad.length ? [] : Object.keys(repairs)) {
        const l = await run(with_(Object.keys(repairs).filter(k => k !== n)), o => o.x.mode in G.X.modes);
        if (l.length) t.find('extension.guide.' + n, `the examples of EXTENDING.md as printed: ${repairs[n][0]}. ${l[0]}`);
      }
      bad.slice(0, 3).forEach(b => t.find('extension.guide', `the examples of EXTENDING.md as printed: ${b}`));
    }
    Object.keys(G.X.modes).concat(Object.keys(G.X.packs)).forEach(k => t.seen(k));
    /* only the name of a team */
    (await problems(t, { ktx: only({ group: 'Xenos', slug: 'stress-name', name: 'Stress Name' }), key: 'stress-name', want: { otherTeams: ['stress-name'] }, kinds: (o, i) => i % 6 === 0 }))
      .slice(0, 5).forEach(b => t.find('extension.name', `a team without stored data: ${b}`));

    /* a broken entry must not take others with it; built-in content is never overwritten */
    const mixed = only(TEAM);
    mixed.teams = [{ slug: 'stress-broken', name: 'Broken', data: { ops: [null] } }, { slug: 'angel-of-death', name: 'Overwritten', data: { ops: [] } }, copy(TEAM)];
    const app = await t.app({ ktx: mixed }),
      d = await app.run('data');
    t.check(d.teams.some(x => x.key === TEAM.slug), 'extension.broken', 'one broken team in the list: the correct teams after it are missing as well');
    const aod = d.teams.find(x => x.key === 'angel-of-death');
    t.check(aod.name !== 'Overwritten' && aod.ops.length > 5, 'extension.overwrite', 'an entry with the key of a built-in team changes that team');
    app.errors.length = 0; // the warning about the broken entry is intended
    await app.close();

    /* the content is removed again while a setup or a game with it is stored */
    if (bad.length) return;
    const a = await t.app({ ktx: Object.assign(copy(ktx), { teams: [copy(TEAM)] }) }),
      x = { mode: Object.keys(G.X.modes)[0], pack: Object.keys(G.X.packs)[0], teams: [TEAM.slug, 'angel-of-death'] };
    for (const step of ['setup', 'fire']) {
      if (step === 'setup') await a.run('setup', x);
      else await a.run('start', x, 'fire', {});
      await a.reload(true);
      t.count();
      const why = [];
      try {
        const r = await a.run('play', 30);
        r.found.filter(f => f.id === 'error' || f.id === 'text').forEach(f => why.push(f.what));
      } catch (e) {
        why.push(String(e.message).split('\n')[0]);
      }
      why.push(...a.errors.splice(0));
      if (why.length) t.find('extension.saved', `a ${step === 'setup' ? 'setup' : 'running game'} was stored with a team, a pack and a mode that no longer exist: ${why[0]}`);
      await a.reload();
    }
    a.errors.length = 0;
    await a.close();
  },
};
/* a complete team: all kinds of games, all its weapons against other teams with the reference of the dice rules */
const complete = {
  name: 'extension team',
  what: 'a complete invented team in all kinds of games, all its weapons with the reference of the dice rules',
  async run(t) {
    const fight = l => (t.quick ? [t.pick(l)] : [l.find(o => o.key === TEAM.slug), t.pick(l.filter(o => o.key !== TEAM.slug))]);
    (await problems(t, { ktx: only(TEAM), key: TEAM.slug, want: { teams: [TEAM.slug] }, fight })).slice(0, 5).forEach(b => t.find('extension.team', `a complete new team: ${b}`));
  },
};
module.exports = { parts: [examples, complete] };

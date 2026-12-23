/* Whole games with random taps in every mode, mission pack and mission: random kill teams, equipment, ploys, orders, attacks, corrections by
   hand. After every tap some rules must hold (T.rules in app.cjs); in between: undo and redo, cancelled activations, closing and opening the
   tracker, taking back a long piece of the game at once. */
const { rosters } = require('../duel.cjs');

const KIND = {
  error: 'a tap causes an error in the program',
  stuck: 'the game cannot go on',
  wounds: 'wounds and incapacitated always fit together',
  apl: 'the APL changes by no more than 1 in total',
  ap: 'no more AP are spent than the operative has',
  move: 'Move never goes below 4"',
  gore: 'the Gore Tank has three levels',
  cp: 'CP never go below 0',
  vp: 'no more than 6VP from one op',
  late: 'VP are counted in every Turning Point',
  active: 'the active operative is in the game',
  deadready: 'an incapacitated operative is not ready any more',
  twice: 'no operative is activated twice in a Turning Point',
  cancel: 'a cancelled activation leaves nothing behind',
  undo: 'undo gives back the state before',
  noundo: 'every tap that changes the game can be taken back',
  back: 'taking back many taps leads to the state before them',
  undolog: 'undo also takes back the entry in the log',
  redo: 'redo gives back the state after',
  text: 'no broken text on the screen',
  german: 'no German word on the screen',
};
/* all kinds of games that the tracker knows; a new mode, pack or mission is played without any change here */
function games(t) {
  const d = t.data,
    L = [];
  d.modes.forEach(mode => {
    const own = d.nemMissions.filter(m => m.mode === mode);
    if (own.length) own.forEach(m => L.push({ name: `${mode} ${m.k}`, x: { mode, nm: m.k, nv: m.k } }));
    else if (mode === 'pve') d.missions.forEach(mission => L.push({ name: `${mode} ${mission}`, x: { mode, mission } }));
    else d.packs.filter(p => p !== 'joint').forEach(pack => L.push({ name: `${mode} ${pack}`, x: { mode, pack } }));
  });
  return L;
}
/* random kill teams with random equipment and Chapter Tactics; own = [side, team]: this team has to take part */
function setup(t, x, own) {
  const d = t.data,
    keys = d.teams.map(k => k.key),
    teams = [t.pick(keys), x.mode === 'pve' || x.mode === 'njo' ? '' : t.pick(keys)].map((k, i) => (own && own[0] === i ? own[1] : k)),
    small = x.mode === 'nvs',
    side = t.pick([...new Set(Object.values(d.npoSide))]),
    npos = Object.keys(d.npoSide).filter(k => d.npoSide[k] === side && !(d.npo.find(o => o.k === k) || {}).fixed),
    eq = team => {
      const f = team ? d.teams.find(k => k.key === team) : null,
        all = d.equip.map(e => e.k).concat(f ? f.eq.map(n => 'f:' + n) : []),
        o = {};
      for (let i = 0; i < 4; i++) o[t.pick(all)] = 1;
      return o;
    };
  return Object.assign({
    teams,
    rosters: teams.map(k => {
      const f = d.teams.find(y => y.key === k);
      if (!f) return k ? ['a', 'b', 'c', 'd', 'e'] : undefined; // a team whose operatives the players enter themselves
      const l = t.pick(rosters(f));
      return small ? l.slice(0, 3) : l;
    }),
    equip: teams.map(eq),
    tactics: [0, 1].map(() => [t.pick(d.tactics), t.pick(d.tactics)]),
    nalg: side,
    nnpo: [0, 1, 2].map(() => ({ k: t.pick(npos) })),
    npo: d.core.concat(d.core.slice(0, 2)).map((c, i) => ({ id: 'n' + i, card: c.k, name: c.n + ' ' + (i + 1) })),
  }, x);
}
/* causes that also have a check of their own keep its id */
const CAUSE = { dead: 'state.activeDead', german: 'text.german', gore: 'status.gore.transfusion.late', late: 'nemesis.mission.long' };
const part = i => ({
  name: `battle ${i + 1}`,
  what: 'whole games with random taps in every mode, pack and mission; undo, saving and opening again',
  order: 2,
  async run(t) {
    const app = await t.app(),
      L = games(t).filter((g, j) => j % PARTS === i),
      n = t.quick ? 120 : t.long ? 4000 : 450;
    for (const g of L) for (let left = n; left > 0; ) {
      const x = setup(t, g.x),
        who = `${g.name}, ${x.teams.map(k => k || 'NPOs').join(' against ')}`,
        find = (kind, text, on) => t.find(CAUSE[kind] || 'battle.' + kind, `${KIND[kind] ? KIND[kind] + ': ' : ''}${text}`, on);
      t.seen(g.name);
      try {
        await app.run('start', x, 'gambit', {});
      } catch (e) {
        find('start', `${who}: the game does not start: ${String(e.message).split('\n')[0]}`);
        break;
      }
      let over = false,
        late = false, // VP that are no number (a finding of its own) get another value when the game is stored
        taps = 0,
        fights = 0,
        last = {};
      const seen = new Set();
      const play = async max => {
        const r = await app.run('play', max);
        t.count(r.taps);
        taps += Math.max(1, r.taps);
        left -= Math.max(1, r.taps);
        Object.keys(r.seen).forEach(k => {
          t.seen(k);
          seen.add(k);
        });
        r.found.forEach(f => find(f.id, `${f.what} (${who}, TP ${f.tp}, ${f.step}; last taps: ${f.how.join(' > ')})`, f.on));
        over = !r.end || r.end.over || r.end.tp > LAST; // Joint Ops do not end by themselves
        late = late || r.found.some(f => f.id === 'late');
        last = r.end || last;
        fights += r.attacks;
        return r;
      };
      while (left > 0 && !over) {
        await app.run('mark');
        const r = await play(Math.min(150, left));
        /* everything back at once */
        if (!over && t.rnd() < 0.4) {
          const [kind, why] = await app.run('back');
          t.count();
          if (kind) find(kind, `${who}: after taking back the last ${r.taps} taps: ${why}`);
          await play(60);
        }
        /* the browser has stored the whole game; the tracker shows the same after it was closed and opened */
        const st = await app.run('stored');
        t.check(st.same, 'battle.stored', `${who}: the stored game is not the current one (${Math.round(st.size / 1000)} kB, ${st.undo} steps of undo)`);
        t.check(st.size < 1e6, 'battle.size', `${who}: the stored game has ${st.size} characters after ${st.undo} steps in Turning Point ${last.tp}; an iPhone stores about 2,500,000`);
        const a = await app.run('screen');
        await app.reload();
        const b = await app.run('screen');
        t.check(a === b || late, 'battle.reload', () => `${who}: the screen is different after the tracker was closed and opened again: ${dif(a, b)}`);
        late = false;
      }
      t.log(`${g.name}: ${[...seen].sort().join(', ')}`);
      if (t.o.verbose) console.log(`${who}: ${taps} taps, ${fights} attacks, up to TP ${last.tp} ${last.step}`);
    }
  },
});
const dif = (a, b) => {
  let i = 0;
  while (i < a.length && a[i] === b[i]) i++;
  return `"…${a.slice(Math.max(0, i - 40), i + 60)}…" and "…${b.slice(Math.max(0, i - 40), i + 60)}…"`;
};
const PARTS = 4,
  LAST = 6; // no game takes more Turning Points
module.exports = { parts: Array.from({ length: PARTS }, (_, i) => part(i)), games, setup };

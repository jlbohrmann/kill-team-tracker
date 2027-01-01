/* Two rules at once: every rule of the attacker together with every rule of the target, and two rules on the same operative, for example
   a strategy ploy and an ability. Only rules that the tracker applies when they are alone (parts "effects ..."), so a difference here is
   a fault of the combination. */
const { always, EFFECTS } = require('../effects.cjs'),
  { Situation, situation, enemies, suits, putOf, rowOf, roster } = require('./effects.cjs');

const word = x => (x.control || x.rule).replace(/[()]/g, '.'),
  /* what several rules need, together; null = they need different things */
  merge = (l, inGame) => {
    const m = {};
    for (const x of l)
      for (const [k, v] of Object.entries(x || {})) {
        if (v === undefined || v === null) continue;
        if (m[k] === undefined) m[k] = v;
        else if (inGame && Array.isArray(v) && v.length === 2 && v.every((y, i) => !y || !m[k][i] || y === m[k][i])) m[k] = v.map((y, i) => y || m[k][i]); // one value for each player
        else if (typeof v === 'object' && typeof m[k] === 'object' && !Array.isArray(v)) {
          m[k] = merge([m[k], v], k === 'game');
          if (!m[k]) return null;
        } else if (JSON.stringify(v) !== JSON.stringify(m[k])) return null;
      }
    return m;
  },
  first = (l, k) => (l.find(x => x[k] !== undefined) || {})[k];

/* on = rules of player 1 and of player 2: [[e, ...], [f, ...]]; e belongs to the attacker or, with e.role 'def', to the target */
class Pair extends Situation {
  constructor(t, app, on, foe) {
    super(t, app, on[0][0], foe);
    this.on = on;
    this.name = on.flat().map(x => x.rule).join(' + ');
    this.tactics = first(on[0], 'tactics') || this.tactics;
    this.tok = [0, 1].map(i => Object.assign({}, ...on[i].map(x => x.tok), ...on[1 - i].map(x => x.foeTok)));
    const c = merge(on.flat().map(x => x.c).concat(foe.c)),
      /* values of the game are written as [player with the rule, other player] */
      turn = y => (y.game ? Object.assign({}, y, { game: Object.fromEntries(Object.entries(y.game).map(([k, v]) => [k, Array.isArray(v) && v.length === 2 ? [v[1], v[0]] : v])) }) : y),
      need = on.map((l, i) => l.map(x => putOf(i ? turn(x) : x, i ? this.op : this.fop)));
    this.foe = Object.assign({}, foe, { c: c || {} });
    this.put = [0, 1].map(i => merge(need[i].map(y => y[0]).concat(need[1 - i].map(y => y[1]))));
    /* each player has set its own half of the same field of the game: put both halves together */
    const [p, q] = this.put.map(y => (y && y.game) || {});
    Object.keys(p).filter(k => q[k] && [p[k], q[k]].every(v => Array.isArray(v) && v.length === 2)).forEach(k => (p[k] = q[k] = [p[k][0], q[k][1]]));
    this.ros = [roster(t.data, this.e.team, this.e.op, on[0].flatMap(x => x.with || [])), roster(t.data, foe.team, foe.op, on[1].flatMap(x => x.with || []))];
    /* two rules that ask for different things (Conceal and Engage, obscured and not) are never on together */
    this.apart = !c || this.put.includes(null);
  }
  async start() {
    const { app, t, on, e, foe, tok } = this,
      strat = on.map(l => l.filter(x => x.strat).map(x => x.strat)),
      acts = [...new Set(on.flat().flatMap(x => (x.act || []).concat(x.unique ? 'unique:' + x.unique : [])))];
    this.ids = await app.run('scene', {
      game: { teams: [e.team, foe.team], rosters: this.ros, equip: on.map(l => Object.fromEntries(l.filter(x => x.equip).map(x => ['f:' + x.equip, 1]))), tactics: [this.tactics, this.ftactics] },
      opt: { ploys: strat.map(l => l.map(x => x[0])), choice: Object.fromEntries(strat.flat().filter(x => x[1])) },
      ops: [e.op, foe.op],
      put: this.put,
      active: this.ownAtt ? 0 : 1,
      acts,
    });
    for (const [i, x] of on.flatMap((l, i) => l.map(y => [i, y]))) if (x.mate) await app.run('put', await app.run('idOf', i, x.mate[0]), x.mate[1]);
    this.acts = acts;
    this.moved = acts.some(a => /^(chg|fb|rep)$/.test(a));
  }
  first() {
    return super.aim();
  }
  async use() {
    for (const [i, l] of this.on.entries())
      for (const x of l) {
        if (x.fire && x.by !== 'before') {
          const why = await this.app.run('ploy', i, x.fire[0]);
          if (why) return `${x.fire[0]}: ${why}`;
          if (x.fire[1]) await this.app.run('choose', i, 'Combat Doctrine', x.fire[1]);
        }
        if (x.button) await this.app.run('tap', x.button);
      }
    return '';
  }
  /* conditions, weapons and the taps that a rule needs; from the second time on the operatives can be wounded */
  async aim(again) {
    for (const [i, l] of this.on.entries()) {
      const w = (i ? this.fop : this.op).w;
      if (again && this.put[i].w === undefined) await this.app.run('put', this.ids[i], { w: this.t.rnd() < 0.5 ? w : Math.max(1, Math.ceil(w / 2) - 1) });
    }
    await super.aim();
    /* a rule against the dice of the enemy comes last: it can depend on what the enemy has switched on */
    const taps = this.on.flatMap((l, i) => l.filter(y => y.level === 'tap' || y.on).map(x => [x, (i === 0) === this.ownAtt ? 0 : 1])).sort((a, b) => !!a[0].foe - !!b[0].foe);
    for (const [x, side] of taps) {
      if (x.on) await this.app.run('help', x.on, side);
      if (x.level !== 'tap') continue;
      if (x.by === 'field') await this.app.run('field', ...x.field);
      else await this.app.run('help', word(x), x.foe ? null : side);
    }
  }
  mods(own, x, effect) {
    const i = own ? 0 : 1,
      base = always(Object.assign(x, { foeTok: this.tok[1 - i], moved: x.att && this.moved, acts: x.att ? this.acts : [], ros: this.ros[i] })).concat(...this.on[i].map(y => y.base || []));
    return effect ? base.concat(...this.on[i].filter(y => y.extra !== 'ALWAYS').map(y => y.own || []), ...this.on[1 - i].map(y => y.foe || [])) : base;
  }
}

/* With 50 kill teams there are far too many pairs for one run: every run takes a part of them, --seed N others, --long all.
   own = two rules on the same operative, cross = one of the attacker and one of the target */
const SHARES = 3,
  AMOUNT = t => (t.long ? { own: 1e9, cross: 1e9 } : t.quick ? { own: 25, cross: 25 } : { own: 100, cross: 100 });
const mix = (t, l) => l.map(x => [t.rnd(), x]).sort((a, b) => a[0] - b[0]).map(x => x[1]);
const only = l => (!process.env.STRESS_TEAM || l.some(x => new RegExp(process.env.STRESS_TEAM).test(x.team))) && (!process.env.STRESS_PAIR || new RegExp(process.env.STRESS_PAIR).test(l.map(x => x.rule).join(' + ')));
const part = (mode, share) => ({
  name: `pairs ${mode} ${share + 1}`,
  order: 1,
  what: `two rules at once when ${mode === 'shoot' ? 'shooting' : 'fighting'}: rules of the attacker with rules of the target, and two rules on one operative`,
  async run(t) {
    const app = await t.app(),
      L = EFFECTS.filter(x => x.mode === mode && !x.reroll && !x.foeReroll && !x.noChange),
      known = new Map();
    /* does this rule work alone (me = with the operative and the weapon of this other rule), and how is it switched on? */
    const alone = async (e, me = e) => {
      const key = L.indexOf(e) + ' ' + L.indexOf(me);
      if (known.has(key)) return known.get(key);
      const here = me === e ? e : Object.assign({}, e, { op: me.op, w: me.w, row: me.row, grenade: me.grenade, wAs: me.wAs, with: [...new Set((e.with || []).concat(me.with || []))], c: Object.assign({}, me.c, e.c) }),
        all = enemies(t, here).filter(y => (!me.foeTeam || me.foeTeam.includes(y.team)) && suits(me, y.team, y.op, y.w));
      let r = null;
      for (let i = 0; i < 6 && !r && all.length; i++) r = await situation(t, app, here, t.pick(all)).catch(() => null);
      const y = r && /^(auto|tap)$/.test(r.level) ? Object.assign({}, here, { level: r.level, by: r.by }) : null;
      known.set(key, y);
      return y;
    };
    const team = x => x.strat || x.fire || x.equip, // for every operative of the kill team
      cross = L.filter(x => x.role === 'att').flatMap(e => L.filter(f => f.role === 'def' && !(e.strat && f.strat && e.strat[0] === f.strat[0] && e.strat[1] !== f.strat[1])).map(f => [[e], [f]])),
      own = [];
    L.forEach((e, i) => L.forEach((g, j) => {
      if (e === g || g.team !== e.team || g.role !== e.role || e.rule === g.rule || (e.only1 && e.only1 === g.only1) || (g.apart || []).includes(e.rule) || (e.apart || []).includes(g.rule) || !team(g) || (g.only && !g.only.test(e.w)) || (g.who && !g.who.test(e.op)) || (team(e) && j < i) || (e.tactics && g.tactics)) return;
      own.push([[e, g], []]);
    }));
    const n = AMOUNT(t),
      take = (l, m) => mix(t, l.filter((x, i) => i % SHARES === share && only(x.flat()))).slice(0, m),
      jobs = take(own, n.own).concat(take(cross, n.cross));
    t.log(`${own.length} pairs on one operative, ${cross.length} of two operatives, ${jobs.length} played`);
    let played = 0;
    const allowed = (y, f) => (!y.foeTeam || y.foeTeam.includes(f.team)) && suits(y, f.team, f.op, f.w);
    for (const job of jobs) {
      const on = [];
      for (const l of job) {
        on.push([]);
        for (const y of l) on[on.length - 1].push(await alone(y, l[0]));
      }
      if (on.flat().some(y => !y)) continue; // checked in the parts "effects ..."
      const [e, x] = on.flat(),
        name = `${e.rule} + ${x.rule}`,
        notes = [e.note, x.note && `(${x.note})`].filter(Boolean).join(" ");
      t.seen(name + e.note + x.note);
      const foe = on[1].length ? { team: x.team, op: x.op, w: rowOf(t, x) || null, tactics: x.tactics } : t.pick(enemies(t, e).filter(y => (!x.foeTeam || x.foeTeam.includes(y.team)) && suits(x, y.team, y.op, y.w)));
      if (!foe || (on[1].length && !(allowed(e, foe) && allowed(x, { team: e.team, op: e.op, w: rowOf(t, e) })))) continue;
      /* the rule needs a Charge: mounted Dragon Masters never charge (Sprint and Turn instead) */
      if ([e, x].some(y => (y.act || []).includes('chg')) && /^ed(cl|le|st)$/.test(on[1].length || e.role === 'att' ? e.op : foe.op)) continue;
      const s = new Pair(t, app, on, foe),
        /* a difference: does each rule work alone with exactly these operatives and weapons? */
        lone = async () => {
          const l = [];
          for (const [i, y] of on.flatMap((q, j) => q.map(z => [j, z]))) {
            const me = i ? x : e, // the operative that has the rule
              here = Object.assign({}, y, { op: me.op, w: me.w, row: me.row, grenade: me.grenade, wAs: me.wAs, with: (y.with || []).concat(me.with || []), c: Object.assign({}, s.foe.c, y.c) }),
              f = on[1].length ? (i ? { team: e.team, op: e.op, w: rowOf(t, e), tactics: e.tactics } : { team: x.team, op: x.op, w: rowOf(t, x) || null, tactics: x.tactics }) : foe;
            const q = await situation(t, app, here, f).catch(err => ({ level: 'none', ex: String(err.message).split('\n')[0] }));
            if (!q || !/^(auto|tap)$/.test(q.level)) l.push(`${y.rule} alone with ${me.op} ${(rowOf(t, me) || [''])[0]}: ${q ? q.level + ', ' + q.ex : 'no difference'}`);
          }
          return l.length ? ` [${l.join('; ')}]` : ' [each alone is right]';
        },
        bad = async ex => t.find(`effect.pair.${name}`, `${notes ? notes + ", " : ""}${mode === 'shoot' ? (e.role === 'att' ? 'shooting' : 'being shot at') : e.role === 'att' ? 'fighting' : 'retaliating'}: ${ex}${await lone()}`);
      if (s.apart) continue;
      played++;
      try {
        await s.start();
        await s.first(); // most Firefight Ploys can only be used in an attack
        const why = await s.use();
        if (why) {
          await bad('the tracker does not allow both: ' + why);
          continue;
        }
        for (let i = 0; i < (t.quick ? 1 : t.long ? 12 : 3); i++) {
          await s.aim(i);
          const m = await s.measure(mode === 'shoot' ? 30 : 15);
          t.log(m.log);
          if (m.w < m.n) {
            await bad(`${m.n - m.w} of ${m.n} results are wrong, for example ${m.ex}`);
            break;
          }
        }
      } catch (err) {
        await bad(String(err.message).split('\n')[0].replace(/^page.evaluate: Error: /, ''));
      }
    }
  },
});
module.exports.Pair = Pair;
module.exports.parts = ['shoot', 'fight'].flatMap(mode => Array.from({ length: SHARES }, (_, i) => part(mode, i)));

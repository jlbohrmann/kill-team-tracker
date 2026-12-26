/* Two rules at once: every rule of the attacker together with every rule of the target, and two rules on the same operative, for example
   a strategy ploy and an ability. Only rules that the tracker applies when they are alone (parts "effects ..."), so a difference here is
   a fault of the combination. */
const { always, EFFECTS } = require('../effects.cjs'),
  { Situation, situation, enemies, roster } = require('./effects.cjs');

const word = x => (x.control || x.rule).replace(/[()]/g, '.'),
  first = (l, k) => (l.find(x => x[k] !== undefined) || {})[k];

/* on = rules of player 1 and of player 2: [[e, ...], [f, ...]]; e belongs to the attacker or, with e.role 'def', to the target */
class Pair extends Situation {
  constructor(t, app, on, foe) {
    super(t, app, on[0][0], foe);
    this.on = on;
    this.name = on.flat().map(x => x.rule).join(' + ');
    this.tactics = first(on[0], 'tactics') || this.tactics;
    this.tok = [0, 1].map(i => Object.assign({}, ...on[i].map(x => x.tok), ...on[1 - i].map(x => x.foeTok)));
    this.foe = Object.assign({}, foe, { c: Object.assign({}, ...on.flat().map(x => x.c), foe.c) });
  }
  async start() {
    const { app, t, on, e, foe, tok } = this,
      strat = on.map(l => l.filter(x => x.strat).map(x => x.strat)),
      acts = [...new Set(on.flat().flatMap(x => (x.act || []).concat(x.unique ? 'unique:' + x.unique : [])))];
    this.ids = await app.run('scene', {
      game: { teams: [e.team, foe.team], rosters: [roster(t.data, e.team, e.op, on[0].flatMap(x => x.with || [])), roster(t.data, foe.team, foe.op, on[1].flatMap(x => x.with || []))], equip: on.map(l => Object.fromEntries(l.filter(x => x.equip).map(x => ['f:' + x.equip, 1]))), tactics: [this.tactics, this.ftactics] },
      opt: { ploys: strat.map(l => l.map(x => x[0])), choice: Object.fromEntries(strat.flat().filter(x => x[1])) },
      ops: [e.op, foe.op],
      /* what a rule needs on its own operative and on the enemy operative */
      put: on.map((l, i) => ({ ...Object.fromEntries(['under', 'burrowed'].map(k => [k, l.some(x => x[k])]).filter(x => x[1])), ...Object.fromEntries(['fellBack', 'shotBy', 'bring'].map(k => [k, on[1 - i].some(x => x[k])]).filter(x => x[1])), w: first(l, 'wounds'), tok: tok[i], gore: first(l, 'gore') })),
      active: this.ownAtt ? 0 : 1,
      acts,
    });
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
        }
        if (x.button) await this.app.run('tap', x.button);
      }
    return '';
  }
  /* conditions, weapons and the taps that a rule needs; from the second time on the operatives can be wounded */
  async aim(again) {
    for (const [i, l] of this.on.entries()) {
      const w = (i ? this.fop : this.op).w;
      if (again && !first(l, 'wounds')) await this.app.run('put', this.ids[i], { w: this.t.rnd() < 0.5 ? w : Math.max(1, Math.ceil(w / 2) - 1) });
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
      base = always(Object.assign(x, { foeTok: this.tok[1 - i], moved: x.att && this.moved })).concat(...this.on[i].map(y => y.base || []));
    return effect ? base.concat(...this.on[i].filter(y => y.extra !== 'ALWAYS').map(y => y.own || []), ...this.on[1 - i].map(y => y.foe || [])) : base;
  }
}

module.exports.parts = ['shoot', 'fight'].map(mode => ({
  name: 'pairs ' + mode,
  order: 1,
  what: `two rules at once when ${mode === 'shoot' ? 'shooting' : 'fighting'}: every rule of the attacker with every rule of the target, and two rules on one operative`,
  async run(t) {
    const app = await t.app(),
      L = [];
    /* which rules work alone, and how they are switched on */
    for (const e of EFFECTS.filter(x => x.mode === mode && !x.reroll && !x.foeReroll && !x.noChange)) {
      const all = enemies(t, e);
      let r = null;
      for (let i = 0; i < 6 && !r; i++) r = await situation(t, app, e, t.pick(all)).catch(() => null);
      if (r && /^(auto|tap)$/.test(r.level)) L.push(Object.assign({}, e, { level: r.level, by: r.by }));
    }
    const att = L.filter(x => x.role === 'att'),
      row = x => t.data.teams.find(y => y.key === x.team).ops.find(o => o.k === x.op).wp.find(w => w[0] === x.w),
      team = x => x.strat || x.fire || x.equip, // for every operative of the kill team
      jobs = att.flatMap(e => L.filter(f => f.role === 'def' && !(e.strat && f.strat && e.strat[0] === f.strat[0] && e.strat[1] !== f.strat[1])).map(f => [[e], [f]]));
    L.forEach((e, i) => L.forEach((g, j) => {
      if (e === g || g.team !== e.team || g.role !== e.role || e.rule === g.rule || !team(g) || (g.only && !g.only.test(e.w)) || (team(e) && j < i) || (e.tactics && g.tactics)) return;
      jobs.push([[e, g], []]);
    }));
    for (const on of jobs) {
      const [e, x] = on.flat(),
        name = `${e.rule} + ${x.rule}`;
      t.seen(name + e.note + x.note);
      const foe = on[1].length ? { team: x.team, op: x.op, w: x.w ? row(x) : null, tactics: x.tactics } : t.pick(enemies(t, Object.assign({}, x, e))),
        s = new Pair(t, app, on, foe),
        bad = ex => t.find(`effect.pair.${name}`, `${e.note ? e.note + ', ' : ''}${mode === 'shoot' ? (e.role === 'att' ? 'shooting' : 'being shot at') : e.role === 'att' ? 'fighting' : 'retaliating'}: ${ex}`);
      try {
        await s.start();
        await s.first(); // most Firefight Ploys can only be used in an attack
        const why = await s.use();
        if (why) {
          bad('the tracker does not allow both: ' + why);
          continue;
        }
        for (let i = 0; i < (t.quick ? 1 : t.long ? 12 : 3); i++) {
          await s.aim(i);
          const m = await s.measure(mode === 'shoot' ? 30 : 15);
          t.log(m.log);
          if (m.w < m.n) {
            bad(`${m.n - m.w} of ${m.n} results are wrong, for example ${m.ex}`);
            break;
          }
        }
      } catch (err) {
        bad(String(err.message).split('\n')[0].replace(/^page.evaluate: Error: /, ''));
      }
    }
  },
}));

/* Every ploy, ability, faction rule and piece of equipment that changes dice, in a real game: the rule is switched on with the buttons of
   the tracker, then many dice are compared with the reference with and without the rule. Result per rule:
     auto      applied by itself                 tap    applied after one more tap in the dice helper (checkbox or "Set ..." button)
     reminder  only a text, the players change the dice themselves
     none      not even mentioned in the dice helper
     wrong     something is applied, but not what the official text says */
const R = require('../rules.cjs'),
  { always, EFFECTS } = require('../effects.cjs'),
  D = require('../duel.cjs'),
  { compare } = require('./fight.cjs');
const QUIRKS = ['severeOff', 'rendAuto', 'tieCrit', 'resistDev'],
  FQUIRKS = ['severeOff', 'rendAuto', 'noIdleBlock'],
  KEYS = ['valid', 'hit', 'atk', 'auto', 'C', 'N', 'dev', 'dice', 'coverN', 'coverC', 'CS', 'NS', 'dmg'];
const LEVEL = { auto: 'applied by itself', tap: 'applied after one more tap', reminder: 'only a text, not applied', none: 'neither applied nor mentioned in the dice helper', wrong: 'applied in a wrong way' };

/* a kill team that contains this operative */
const roster = (d, team, op, more) => !d.teams.some(y => y.key === team) ? [] : D.roster(d.teams.find(y => y.key === team), [op].concat(more || []));
/* what a rule needs on its own operative and on the enemy operative */
const putOf = (e, fop) => [{ order: e.order, pts: e.pts, game: e.game, lst: e.lst, mates: e.mates, x: e.x, moved: e.moved, ready: e.ready, under: e.under, burrowed: e.burrowed, w: e.wounds, tok: e.tok, gore: e.gore, one: e.one, cfg: e.cfg }, { ready: e.foeReady, fellBack: e.fellBack, shotBy: e.shotBy, bring: e.bring, tok: e.foeTok, lstOf: e.foeLst, one: e.foeOne, w: e.foeInjured ? Math.max(1, Math.ceil(fop.w / 2) - 1) : undefined }];
/* the weapon row that a rule is played with */
const rowOf = (t, e) => {
  const x = t.data.teams.find(y => y.key === e.team),
    own = e.row ? e.row : e.grenade !== undefined ? t.official.core.grenades[e.grenade] : x.ops.find(o => o.k === e.op).wp.concat(x.xw).find(w => w[0] === e.w),
    mine = own && own.slice(0, 7);
  return mine && e.wAs === 'R' ? [mine[0], 'R', mine[2], mine[3], mine[4], mine[5], ['Range 2"'].concat(String(mine[6]).split(', ').filter(y => y && y !== 'Brutal')).join(', ')] : mine;
};
/* one situation in the tracker; returns what the dice helper computes for the given dice, before and after help */
class Situation {
  constructor(t, app, e, foe) {
    Object.assign(this, { t, app, e, foe });
    this.ownAtt = e.role === 'att';
    this.shoot = e.mode === 'shoot';
    const d = t.data,
      op = (team, k) => d.teams.find(x => x.key === team).ops.find(o => o.k === k);
    this.op = op(e.team, e.op);
    this.fop = op(foe.team, foe.op);
    this.tactics = e.tactics || (e.team === 'angel-of-death' ? ['Mobile', 'Resolute'] : []);
    this.ftactics = foe.tactics || ['Mobile', 'Resolute'];
  }
  /* weapon rows of the attacker and (in a fight) the defender */
  rows() {
    const mine = rowOf(this.t, this.e);
    return this.ownAtt ? [mine, this.shoot ? null : this.foe.w] : [this.foe.w, this.shoot ? null : mine];
  }
  async start() {
    const { app, e, foe, t } = this,
      eq = e.equip ? { ['f:' + e.equip]: 1 } : {};
    this.ids = await app.run('scene', {
      game: { teams: [e.team, foe.team], rosters: [roster(t.data, e.team, e.op, e.with), roster(t.data, foe.team, foe.op)], equip: [eq, {}], tactics: [this.tactics, this.ftactics] },
      opt: { ploys: e.strat ? [[e.strat[0]], []] : [[], []], choice: e.strat && e.strat[1] ? { [e.strat[0]]: e.strat[1] } : {} },
      ops: [e.op, foe.op],
      put: putOf(e, this.fop),
      active: this.ownAtt ? 0 : 1,
      acts: (e.act || []).concat(e.unique ? ['unique:' + e.unique] : []),
    });
    if (e.mate) await app.run('put', await app.run('idOf', 0, e.mate[0]), e.mate[1]); // values of another operative of the kill team
  }
  /* firefight ploys and buttons; returns a reason if the tracker does not allow it */
  async use() {
    const { app, e } = this;
    if (e.fire) {
      const why = await app.run('ploy', 0, e.fire[0]);
      if (why) return why;
      if (e.fire[1]) await app.run('choose', 0, 'Combat Doctrine', e.fire[1]);
    }
    if (e.button) await app.run('tap', e.button);
    return '';
  }
  async aim() {
    const { app, e, foe, t } = this,
      [me, it] = this.ids,
      [wa, wb] = this.rows();
    this.c = Object.assign(this.shoot ? { cover: t.pick(['none', 'light', 'heavy']), near: 0, obscured: 0, conceal: 0, vantage: t.pick([0, 0, 1, 2]), improved: 'extra', stealthy: t.pick(['extra', 'crit']) } : { assist: [t.int(0, 1), t.int(0, 1)] }, e.c, foe.c);
    const att = this.ownAtt ? me : it,
      def = this.ownAtt ? it : me;
    if (this.shoot) await app.run('put', def, { order: this.c.conceal ? 'Conceal' : 'Engage' });
    else if (e.foeOrder) await app.run('put', it, { order: e.foeOrder });
    await app.run('aim', { mode: e.mode, att, def, weapon: wa && wa[0], defWeapon: wb && wb[0], c: this.c });
    if (e.on) await app.run('help', e.on, this.ownAtt ? 0 : 1);
    this.info = [await app.run('op', me), await app.run('op', it)];
  }
  /* the operatives of a player in this game */
  rosterOf(own) {
    const { t, e, foe } = this;
    return own ? roster(t.data, e.team, e.op, e.with) : roster(t.data, foe.team, foe.op);
  }
  /* modifiers of one side: what is always on, and the rule (effect). x = what always() has to know */
  mods(own, x, effect) {
    const { e } = this;
    if (e.extra === 'ALWAYS') return always(own && !effect ? Object.assign(x, { op: '', w: { n: '', x: [], r: {} }, tactics: [], foeTok: {}, foeHurt: false }) : x);
    return always(x).concat((own && e.base) || [], (effect && (own ? e.own : e.foe)) || []);
  }
  /* the two sides for the reference; effect = with the modifiers of the rule */
  spec(dice, effect) {
    const { e, foe } = this,
      [wa, wb] = this.rows(),
      att = this.ownAtt ? 0 : 1,
      side = i => {
        const own = i === 0,
          isAtt = i === att,
          row = isAtt ? wa : wb,
          w = row ? R.weapon(row) : { n: '', x: [], r: {} };
        const mods = this.mods(own, { c: this.c, acts: (isAtt && e.act && [].concat(e.act)) || [], foeHurt: this.info[1 - i].w < (own ? this.fop : this.op).w, foeInjured: this.info[1 - i].injured, foeStat: (own ? this.fop : this.op).w, foeOp: own ? foe.op : e.op, team: own ? e.team : foe.team, op: own ? e.op : foe.op, ros: this.rosterOf(own), att: isAtt, def: !isAtt, shoot: this.shoot, fight: !this.shoot, w, order: this.info[i].order, ready: this.info[i].ready, tactics: own ? this.tactics : this.ftactics, moved: isAtt && (e.act || []).some(a => /^(chg|fb|rep)$/.test(a)), foeTok: (own ? e.foeTok : e.tok) || {} }, effect);
        return { w, stat: (own ? this.op : this.fop).w, injured: this.info[i].injured, apl: this.info[i].aplNow || 4, save: +(own ? this.op : this.fop).sv || parseInt((own ? this.op : this.fop).sv, 10), wounds: this.info[i].w, mods, assist: (this.c.assist || [0, 0])[isAtt ? 0 : 1] };
      };
    return { att: side(att), def: side(1 - att), c: this.c, dice };
  }
  dice(n) {
    const { t } = this;
    return Array.from({ length: n }, () => (this.shoot ? { a: t.roll(9), d: t.roll(6), resist: t.int(1, 6) } : { a: t.roll(9), b: t.roll(9), r: Array.from({ length: 12 }, t.rnd), resist: t.int(1, 6) }));
  }
  /* compares with the reference: with = like the rule says, without = as if the rule did not exist */
  async measure(n) {
    const { app, t } = this,
      list = this.dice(n),
      got = await app.run(this.shoot ? 'shotsNow' : 'fightsNow', list);
    let w = 0,
      o = 0,
      dif = 0,
      ex = '';
    list.forEach((s, i) => {
      t.count();
      const fits = eff => {
        const spec = this.spec(s, eff);
        if (!this.shoot) {
          let x = null;
          return R.explain(q => (x = compare(spec, got[i], q)), () => !x || x.k === 'said', FQUIRKS) && { said: x };
        }
        const poison = spec.att.w.x.includes('Poison') || (eff && (this.e.own || []).some(m => m.x));
        return !!R.explain(q => R.shoot(spec, q), x => KEYS.every(k => x[k] === got[i][k]) && (!poison || !this.e.own || !this.e.own.some(m => m.x) || got[i].poison === undefined || got[i].poison === x.poison), QUIRKS);
      };
      const a = fits(true),
        b = fits(false);
      a && w++;
      b && o++;
      if (this.shoot) JSON.stringify(R.shoot(this.spec(s, true))) !== JSON.stringify(R.shoot(this.spec(s, false))) && dif++;
      else dif++;
      if (!a && !ex) ex = this.show(s, got[i]);
      if (a && a.said) t.find('fight.announced', `${this.show(s, got[i])} (${this.name || this.e.rule})`, a.said.ignored ? 'damage that is ignored' : this.name || this.e.rule);
    });
    return { n, w, o, dif, ex, log: this.shoot ? got.map(x => [x.C, x.N, x.dice, x.CS, x.NS, x.dmg, +x.valid]) : got.map(x => x.log.map(y => y.after.left.join('/')).join(' ')) };
  }
  show(s, g) {
    const spec = this.spec(s, true),
      [wa, wb] = this.rows();
    if (this.shoot) {
      const x = R.shoot(spec);
      return `${wa[0]} at ${this.ownAtt ? this.fop.n : this.op.n}, dice ${s.a.slice(0, x.atk - x.auto).join(' ')} against ${s.d.slice(0, x.roll).join(' ') || 'none'}: ${KEYS.filter(k => x[k] !== g[k]).map(k => `${k} ${g[k]} instead of ${x[k]}`).join(', ') || 'same numbers, other allocation'}`;
    }
    const b = compare(spec, g, { noIdleBlock: 1 });
    return `${wa[0]} against ${wb[0]} (${this.foe.team} ${this.foe.op}), dice ${s.a.slice(0, wa[2]).join(' ')} against ${s.b.slice(0, wb[2]).join(' ')}: ${b ? b.t : ''}`;
  }
  /* re-rolls that the tracker offers for the dice of the group */
  async offered(grp) {
    const { app } = this;
    const ones = this.e.foeReroll === 'ones'; // the rule only forbids to re-roll results of 1
    await app.run('shotNow', ones ? { a: Array(9).fill(1), d: Array(6).fill(1), b: Array(9).fill(1) } : { a: [2, 2, 3, 1, 2, 2, 3, 1, 2], d: [1, 1, 2, 1, 1, 1], b: [2, 2, 3, 1, 2, 2, 3, 1, 2] });
    const l = await app.run('rerolls', grp);
    await app.run('clear');
    return l;
  }
}

/* can this enemy operative with this weapon (row or null) show the effect of the rule e? */
function suits(e, team, k, w) {
  if (w && e.foeRule && !e.foeRule.some(r => R.weapon(w).r[r])) return false;
  if (w && e.foeNot && e.foeNot.some(r => R.weapon(w).r[r])) return false;
  if (w && e.foePsy && !/PSYCHIC/.test(w[6])) return false;
  if (w && e.foeDmg && w[5] < e.foeDmg) return false;
  if (w && e.foeName && !e.foeName.test(w[0])) return false;
  if (w && e.foeAtk && w[2] < e.foeAtk) return false;
  if (e.reroll && e.mode === 'fight' && /^(rvpr|ncsc)$/.test(k)) return false; // Neuropredatory Crest, Screecher: no re-rolls against it
  if (w && e.reroll && e.mode === 'shoot' && /Piercing [23]/.test(w[6])) return false; // with a cover save no dice are left to re-roll
  if (e.foeInjured && e.noChange && /^(esra|drill|iqpe)$/.test(k)) return false; // ignores being injured, so the rule counts after all
  if (e.choice && team === e.team) return false; // both players would have the same box
  if (e.fire && team === 'inquisitorial-agent') return false; // Absolute Authority: the opponent is asked first
  if (e.team === 'warpcoven' && /^(celestian-insidiants|novitiates)$/.test(team)) return false; // their Psychic Null takes the rules from PSYCHIC weapons
  if (/^iqs[piw]$/.test(k) && e.team === 'warpcoven') return false;
  if (k === 'mdnf') return false; // its active Oubliex can ignore a dice
  if (team === 'celestian-insidiants' && (e.act || []).includes('chg') && e.role === 'def') return false; // a Charge makes it Inspiring: Severe
  if (w && w[0] === 'Fuel tank') return false; // only when its owner is incapacitated
  if (w && /Heavy/.test(w[6]) && e.act) return false;
  if (w && /Wreathed/.test(w[6]) && e.c && e.c.cover && e.c.cover !== 'none') return false; // nor in cover
  if (w && /Wreathed/.test(w[6]) && /^(Cloud of Flies|In Midnight Clad|Slice the Veil)$/.test(e.rule)) return false; // nobody is obscured from it
  if (w && /Detonate|Skytorch|Pulsa|Kaboom/.test(w[6])) return false; // only after the Mine marker was placed; only for Skytorch Assault
  if (k === 'cher' && e.mode === 'shoot' && e.role === 'att') return false; // can hardly be selected as a target
  return true;
}
/* enemies that can show the effect: [{team, op, w: weapon row or null}] */
function enemies(t, e) {
  const need = e.mode === 'fight' ? 'M' : e.role === 'att' ? null : 'R',
    L = [];
  const only = process.env.STRESS_FOE; // regular expression: only enemies of these teams, while others are not finished
  t.data.teams.filter(x => (!only || new RegExp(only).test(x.key)) && (!e.foeTeam || e.foeTeam.includes(x.key))).forEach(x => x.ops.forEach(o => (need ? o.wp.filter(w => w[1] === need) : [null]).forEach(w => {
    if (suits(e, x.key, o.k, w)) L.push({ team: x.key, op: o.k, w });
  })));
  return L;
}
/* one part per team, so that they run side by side */
module.exports.parts = [...new Set(EFFECTS.map(e => e.team))].map(team => ({
  name: 'effects ' + team,
  what: 'every ploy, ability, faction rule and equipment of this team that changes dice, switched on in a real game',
  async run(t) {
    const app = await t.app();
    t.results = [];
    for (const e of EFFECTS.filter(x => x.team === team)) {
      const id = [e.team, e.rule, e.note, e.mode, e.role].filter(Boolean).join(', ');
      t.seen(e.team + e.rule);
      const L = enemies(t, e),
        /* one enemy operative of each of 6 teams, other ones with every --seed; of every team in the long run */
        T = [...new Set(L.map(y => y.team))].map(k => [t.rnd(), k]).sort((p, q) => p[0] - q[0]).map(x => x[1]),
        list = t.quick ? [t.pick(L)] : (t.long ? T : T.slice(0, 6)).map(k => t.pick(L.filter(y => y.team === k)));
      let level = '',
        ex = '',
        rank = ['auto', 'tap', 'reminder', 'none', 'wrong'];
      /* the dice of some enemies never show a difference: then another one is taken */
      for (let i = 0; i < list.length || (!level && i < 6); i++) {
        const foe = list[i] || t.pick(L);
        let r;
        try {
          r = await situation(t, app, e, foe);
        } catch (err) {
          r = { level: 'none', ex: String(err.message).split('\n')[0].replace(/^page.evaluate: Error: /, '') };
        }
        if (!r) continue;
        if (rank.indexOf(r.level) > rank.indexOf(level)) {
          level = r.level;
          ex = r.ex;
        }
      }
      t.log(id + ': ' + level);
      t.results.push(Object.assign({ level, ex }, e));
      if (!level) t.find('suite.effect', `${id}: no dice showed a difference; the entry in effects.cjs needs other weapons or conditions`);
      const fine = e.noChange || e.reroll === 'none' ? level === 'auto' : level === 'auto' || (level === 'tap' && e.choice);
      if (level && !fine) t.find(`effect.${level}.${e.team}.${e.rule}`, `${e.note ? e.note + ', ' : ''}${e.mode === 'shoot' ? (e.role === 'att' ? 'shooting' : 'being shot at') : e.role === 'att' ? 'fighting' : 'retaliating'}: ${LEVEL[level]}${ex ? '. ' + ex : ''}`);
    }
  },
}));
async function situation(t, app, e, foe, Kind) {
  const s = new (Kind || Situation)(t, app, e, foe),
    n = t.long ? 80 : e.mode === 'shoot' ? 50 : 25,
    name = (e.control || e.rule).replace(/[()]/g, '.'),
    at = e.foe ? null : e.role === 'att' ? 0 : 1; // a rule that acts on the enemy operative can have its box there
  await s.start();
  const before = async () => {
    await s.aim();
    return app.run('says', name);
  };
  /* re-rolls */
  if (e.reroll || e.foeReroll) {
    if (e.fire && e.late) await s.aim(); // a ploy that needs the target
    const why = await s.use();
    if (why) return { level: 'none', ex: 'the tracker does not allow it: ' + why };
    await s.aim();
    const grp = e.dice || (e.role === 'att' ? 'a' : 'b'),
      g = e.foeReroll ? (e.role === 'att' ? 'b' : 'a') : grp,
      want = e.reroll || e.foeReroll,
      l = await s.offered(g),
      mine = l.filter(x => new RegExp(e.as || (e.rule === 'Adjust Doctrine' ? 'Combat Doctrine' : e.rule), 'i').test(x[0]));
    t.count();
    if (e.foeReroll) {
      if (!l.length) return { level: 'auto' };
      const h = await app.run('help', name),
        rest = await s.offered(g);
      if (h.length && !rest.length) return { level: 'tap' };
      return { level: (await app.run('says', name)) ? 'reminder' : 'none', ex: 're-rolls are still offered: ' + rest.map(x => x[0]).join(', ') };
    }
    if (want === 'none') return mine.length ? { level: 'wrong', ex: 're-roll offered although the rule gives none: ' + mine.map(x => x[0]).join(', ') } : { level: 'auto' };
    if (mine.some(x => x[1] === want) && mine.every(x => x[1] === want)) return { level: 'auto' };
    /* a smaller re-roll that a box makes better */
    if (mine.length && e.choice && (await app.run('help', name, at)).length && (await s.offered(g)).some(x => new RegExp(e.as || e.rule, 'i').test(x[0]) && x[1] === want)) return { level: 'tap' };
    if (mine.length) return { level: 'wrong', ex: 'offered re-roll: ' + mine.map(x => x[0] + ' (' + x[1] + ')').join(', ') + ', official: ' + want };
    const h = await app.run('help', name, at),
      l2 = await s.offered(g);
    if (h.length && l2.some(x => x[1] === want)) return { level: 'tap' };
    if (e.field) {
      await app.run('field', e.field[0], e.field[1]);
      if ((await s.offered(g)).some(x => x[1] === want)) return { level: 'tap' };
    }
    return { level: (await app.run('says', name)) ? 'reminder' : 'none', ex: `no such re-roll is offered (enemy: ${[foe.team, foe.op, (foe.w || foe.wp || [])[0]].join(' ')})` };
  }
  /* what the dice helper says and offers before the firefight ploy is used */
  let pre = false;
  if (e.fire) pre = await before();
  const why = await s.use();
  if (why) return { level: 'none', ex: 'the tracker does not allow it: ' + why };
  await s.aim();
  let m = await s.measure(n);
  /* rare dice: try again before giving up */
  for (let i = 0; i < 24 && !m.dif && !e.noChange && !e.weapon; i++) m = await s.measure(n);
  t.log(m.log);
  /* a rule that gives a weapon: it is enough that the weapon is offered and right */
  if (e.weapon) return m.w === n ? { level: 'auto' } : { level: 'wrong', ex: m.ex };
  if (!m.dif && !e.noChange) return null;
  if (e.noChange) return m.w === n ? { level: 'auto' } : { level: 'wrong', ex: m.ex };
  if (m.w === n) return m.o === n ? null : { level: 'auto' };
  if (m.o < n) return { level: 'wrong', ex: m.ex };
  /* not applied by itself: use what the dice helper offers */
  const says = await app.run('says', name),
    h = await app.run('help', name, at);
  let how = h.length ? 'after' : '';
  if (h.length) {
    const m2 = await s.measure(n);
    if (m2.w === n) return { level: 'tap', ex: h.join(', ') };
    if (m2.o < n) return { level: 'wrong', ex: `with "${h.join(', ')}": ${m2.ex}` };
  }
  if (e.field && says) {
    await app.run('field', e.field[0], e.field[1]);
    const m3 = await s.measure(n);
    if (m3.w === n) return { level: 'tap', by: 'field', ex: 'by the setting that the text asks for' };
  }
  /* a firefight ploy: perhaps the button is only there before the ploy is used */
  if (e.fire && pre && !how) {
    const s2 = new (Kind || Situation)(t, app, e, foe);
    await s2.start();
    await s2.aim();
    const h2 = await app.run('help', name, at);
    if (h2.length) {
      let m4 = await s2.measure(n);
      for (let i = 0; i < 24 && m4.w < n && m4.o === n; i++) m4 = await s2.measure(n); // the same answer with every enemy
      if (m4.w === n) return { level: 'tap', by: 'before', ex: `only before the ploy is used: ${h2.join(', ')}` };
      if (m4.o < n) return { level: 'wrong', ex: `with "${h2.join(', ')}" (only offered before the ploy is used): ${m4.ex}` };
    }
    return { level: says ? 'reminder' : 'reminder', ex: says ? m.ex : 'the text disappears from the dice helper as soon as the ploy is used. ' + m.ex };
  }
  return { level: says ? 'reminder' : 'none', ex: m.ex };
}
Object.assign(module.exports, { Situation, situation, enemies, suits, putOf, rowOf, LEVEL });
module.exports.roster = roster;

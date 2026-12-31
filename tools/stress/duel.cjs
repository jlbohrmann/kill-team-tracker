/* A complete attack of one operative against another one in a real game: the two sides for the reference rules, and what must have
   changed afterwards (wounds, tokens, statuses, Gore Tank, CP), written from the official texts. */
const R = require('./rules.cjs'),
  { ALWAYS, FROM, KITS } = require('./effects.cjs');
/* the rules that are always on for an operative: rules = [[name, modifier], ...] */
const alwaysOn = x => {
  const rules = Object.entries(Object.assign({}, x.team === 'inquisitorial-agent' && ALWAYS[FROM[x.op.slice(0, 2)]], ALWAYS[x.team])).map(([n, f]) => [n, f(x)]).filter(r => r[1]);
  return { rules, mods: rules.map(r => r[1]) };
};

/* places of the kill team that these operatives take (some count as two or three, some as half a place) */
const places = (team, l) => l.reduce((n, k) => n + ((team.ops.find(o => o.k === k) || {}).cnt || 1), 0);
/* a complete kill team that contains these operatives: one leader, those that are always included, everybody else once, then those that
   may be taken more often; two of an operative that counts as half a place */
function roster(team, ops) {
  const size = team.size || 6,
    lead = team.ops.filter(o => o.lead).map(o => o.k),
    rest = team.ops.filter(o => !o.lead && o.must).concat(team.ops.filter(o => !o.lead && !o.must)),
    l = ops.slice(),
    fits = o => places(team, l) + Math.max(o.cnt || 1, 1) <= size,
    add = o => l.push(...Array(o.cnt < 1 ? Math.min(2, o.most || 1) : 1).fill(o.k));
  if (lead.length && !l.some(k => lead.includes(k))) l.push(lead[0]);
  rest.forEach(o => o.cnt < 1 && o.most > 1 && l.filter(k => k === o.k).length === 1 && l.push(o.k));
  rest.forEach(o => !l.includes(o.k) && fits(o) && add(o));
  for (let more = true; more; ) {
    more = false;
    rest.forEach(o => {
      if (fits(o) && l.filter(k => k === o.k).length < (o.most || 1)) {
        add(o);
        more = true;
      }
    });
  }
  return l;
}
/* complete kill teams that together contain every operative */
function rosters(team) {
  const lead = team.ops.filter(o => o.lead).map(o => [o.k]),
    heads = lead.length ? lead : [[]],
    must = team.ops.filter(o => !o.lead && o.must).map(o => o.k),
    out = [];
  let todo = team.ops.filter(o => !o.lead).map(o => o.k);
  for (let i = 0; i < heads.length || todo.length; i++) {
    const l = heads[i % heads.length].concat(must);
    todo.forEach(k => !l.includes(k) && places(team, l.concat(k)) <= (team.size || 6) && l.push(k));
    const full = roster(team, l);
    todo = todo.filter(k => !full.includes(k));
    out.push(full);
  }
  return out;
}
/* a legal kill team: without the operatives that count as more or less than one selection */
const legal = all => {
  const team = Object.assign({}, all, { ops: all.ops.filter(o => !o.no) }); // no: only in the battle, or requisitioned from another kill team
  return team.cnt ? roster(Object.assign({}, team, { ops: team.ops.filter(o => !team.cnt[o.k]) }), []) : rosters(team)[0];
};
/* x: {mode, att: {team, op, tactics, state}, def: {...}, w, dw (weapon rows), c, acts}; state = values of the operative in the game */
function spec(x, dice) {
  const shoot = x.mode === 'shoot',
    side = (me, foe, isAtt) => {
      const row = isAtt ? x.w : x.dw,
        w = row ? R.weapon(row) : { n: '', x: [], r: {}, atk: 0, hit: 6, nd: 0, cd: 0 };
      return {
        w, stat: me.op.w, injured: me.state.injured, save: +me.op.sv || parseInt(me.op.sv, 10), wounds: me.state.w, apl: me.op.apl, assist: ((x.c && x.c.assist) || [0, 0])[isAtt ? 0 : 1],
        ...alwaysOn({ team: me.team, op: me.op.k, ros: me.ros, att: isAtt, def: !isAtt, shoot, fight: !shoot, w, tactics: me.tactics || [], st: me.state.tok || {}, order: me.state.order, ready: me.state.ready, c: x.c || {}, acts: (isAtt && x.acts) || [], moved: isAtt && (x.acts || []).some(a => /^(chg|fb|rep)$/.test(a)), foeTok: foe.state.tok || {}, foeInjured: foe.state.injured, foeStat: foe.op.w, foeOp: foe.op.k, foeHurt: foe.state.hurt ?? foe.state.w < foe.op.w }),
      };
    };
  return { att: side(x.att, x.def, true), def: side(x.def, x.att, false), c: x.c, dice };
}
/* What one side's weapon did to the operative it was used against.
   e: {me, it, w, dmg (all damage), hurt (damage from attack dice), crit (damage from critical successes), kept (critical successes retained), fight, dead} */
const EFFECTS = [
  { k: 'poison', n: 'Poison token', on: e => e.me.team !== 'raveners' && e.w.x.includes('Poison') && e.hurt },
  { k: 'rpois', n: 'Ravener Poison token', on: e => e.me.team === 'raveners' && e.w.x.includes('Poison') && e.crit },
  { k: 'terr', n: 'Terrorchem token', on: e => e.w.x.includes('Terrorchem') && ((e.crit && e.w.cd > 0) || (e.kept && !!e.w.r.devastating)) },
  { k: 'blaze', n: 'Blaze token', on: e => e.w.x.includes('Blaze') && e.crit },
  { k: 'wcmb', n: 'Mindburn token', on: e => e.w.x.includes('Mindburn') && e.crit && !e.dead },
  { k: 'nfr', n: 'Neutron Fragment token', on: e => e.w.x.includes('Neutron Fragment') && e.hurt && !e.dead },
  { k: 'stun', n: 'Stun (APL −1)', on: e => e.w.r.stun && e.kept, minus: 1 },
  { k: 'bleed', n: 'Bleeding token', on: e => e.me.team === 'goremonger' && e.me.op.k === 'inc' && /dual autopistols/i.test(e.w.n) && e.dmg > 0 },
];
/* the state of both operatives and the CP afterwards. fin = the fight in the reference after its last step */
function after(x, sp, q, fin) {
  const shoot = x.mode === 'shoot',
    r = shoot ? R.shoot(sp, q) : null,
    A = x.att,
    B = x.def,
    lost = shoot ? [0, r.dmg] : [A.state.w - fin.left[0], B.state.w - fin.left[1]],
    out = [A, B].map((o, i) => {
      let w = Math.max(0, o.state.w - lost[i]),
        miracle = false;
      if (!w && lost[i] && (/^(mira|wfpl|hyth)$/.test(o.op.k) || (o.team === 'fellgor-ravager' && !o.state.tok.fgfr))) {
        w = 1;
        miracle = true;
      }
      return { w, dead: !w, tok: Object.assign({}, o.state.tok), minus: [], gore: o.state.gore, miracle };
    }),
    cp = [0, 0];
  [0, 1].forEach(i => {
    if (shoot && i) return;
    const me = i ? B : A,
      it = i ? A : B,
      o = out[1 - i],
      sd = i ? sp.def : sp.att,
      w = sd.w,
      e = { me, it, w: Object.assign({}, w, { r: R.rulesOf(sd) }), fight: !shoot, dmg: lost[1 - i], dead: o.dead, hurt: shoot ? r.remC + r.remN > 0 : fin.inflicted[i], crit: shoot ? r.remC > 0 : fin.crit[i], kept: (shoot ? r.C : fin.A[i].C) > 0 };
    if (!o.dead)
      EFFECTS.forEach(f => {
        if (!f.on(e)) return;
        if (f.minus) o.minus.push(f.k);
        else o.tok[f.k] = 1;
      });
    if (me.team === 'brood-brother' && !i && !o.dead) o.tok.bbcf = 1; // Crossfire: shooting or fighting, not retaliating
    if (it.team === 'hearthkyn-salvager' && me.team !== it.team && o.dead && out[i].w) out[i].tok.hsgt = (+out[i].tok.hsgt || 0) + 1; // Grudge
    /* a weapon with Blaze removes the Doused token, whatever kind of attack it is */
    if (me.team === 'sanctifiers' && w.x.includes('Blaze')) delete o.tok.doused;
    if (me.team === 'goremonger') {
      let up = 0;
      if (!shoot && o.dead) up++; // within its control range
      if (me.op.k === 'bt' && /ritual blade/i.test(w.n) && lost[1 - i] > 0) up++;
      const m = out[i];
      m.gore = Math.min(2, m.gore + up);
      if (me.op.k === 'sk' && /chainaxe/i.test(w.n) && o.dead) cp[i]++;
    }
  });
  /* tokens and rules of single teams (after in kits/<team>.cjs) */
  [A, B].forEach((o, i) => {
    const f = (KITS.find(k => k.team === o.team) || {}).after,
      it = i ? A : B;
    if (f) f(out[i], { op: o.op.k, me: o, it, foe: out[1 - i], acts: (!i && x.acts) || [], shoot, att: !i, w: (i ? sp.def : sp.att).w, lost: lost[i], hurt: lost[1 - i], valid: !shoot || r.valid });
  });
  return { r, out, cp };
}
/* names without capitals and signs */
const norm = s => String(s).toLowerCase().replace(/’/g, "'").replace(/\baux\./g, 'auxiliary').replace(/[^a-z0-9+]+/g, ' ').trim();
/* the operative of team x (tracker) with this official name; the tracker leaves out the name of the team: "Preacher", not "Sanctifier Preacher" */
function card(x, name) {
  const short = n => norm(n).split(' ').filter(w => !norm(x.name + ' ' + x.key).split(' ').some(k => k.replace(/s$/, '') === w.replace(/s$/, ''))).join(' ');
  return x.ops.find(y => short(y.n) === short(name)) || x.ops.filter(y => short(name).endsWith(short(y.n)) || short(y.n).endsWith(short(name))).sort((p, q) => q.n.length - p.n.length)[0];
}
module.exports = { norm, card, places, roster, rosters, legal, spec, after, EFFECTS };

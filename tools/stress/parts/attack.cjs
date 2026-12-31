/* Complete attacks in real games: every weapon of every operative against operatives of every team, with random wounds, orders, tokens,
   cover, assists, Chapter Tactics and earlier actions. First many dice are compared (all rules that are always on), then one attack is
   applied and the state of both operatives checked: wounds, tokens, Stun, Gore Tank, CP, reminders, end of the activation.
   One part per attacking team; new teams are found by themselves. */
const R = require('../rules.cjs'),
  D = require('../duel.cjs'),
  { compare } = require('./fight.cjs');
const QUIRKS = ['severeOff', 'rendAuto', 'tieCrit', 'resistDev'],
  FQUIRKS = ['severeOff', 'rendAuto', 'noIdleBlock'],
  KEYS = ['valid', 'hit', 'atk', 'auto', 'C', 'N', 'dev', 'dice', 'coverN', 'coverC', 'CS', 'NS', 'dmg'];
const TACTICS = ['Aggressive', 'Dueller', 'Resolute', 'Stealthy', 'Mobile', 'Hardy', 'Sharpshooter', 'Siege Specialist'];
/* rules that the dice helper shows by another name */
const ALIAS = { Painbringer: 'Combat Drugs', 'Sanctification Orbs': 'Doused' };
const ACTN = { chg: 'Charge', rep: 'Reposition', dash: 'Dash' };

const teams = ['angel-of-death', 'plague-marines', 'goremonger', 'sanctifiers', 'raveners', 'death-korps', 'tempestus-aquilons', 'vespid-stingwings', 'deathwatch', 'legion-of-the-damned', 'phobos-strike-team', 'scout-squad', 'wolf-scouts', 'legionary', 'nemesis-claw', 'murderwing', 'warpcoven', 'canoptek-circle', 'hierotek-circle', 'hernkyn-yaegir', 'hearthkyn-salvager', 'wyrmblade', 'brood-brother', 'pathfinders', 'xv26-stealth-battlesuits', 'farstalker-kinband', 'battleclade', 'celestian-insidiants', 'inquisitorial-agent', 'ratlings', 'spectre-squad', 'elucidian-starstrider', 'exaction-squad', 'hunter-clade', 'imperial-navy-breacher', 'kasrkin', 'novitiates', 'blooded', 'chaos-cult', 'fellgor-ravager', 'gellerpox-infected', 'blades-of-khaine', 'corsair-voidscarred', 'exodite-dragon-masters', 'hand-of-the-archon', 'mandrakes', 'void-dancer-troupe', 'kommandos', 'nobz-mob', 'wrecka-krew'];
/* teams that are added later: one part for all of them together, found when the page is open (add their names above to play them side by side) */
module.exports.parts = teams.concat('').map(team => ({
  name: 'attack ' + (team || 'other teams'),
  what: team ? 'complete attacks of this team with everything that is always on; wounds, tokens and statuses afterwards' : 'the same for teams that were added later',
  async run(t) {
    const app = await t.app(),
      all = t.data.teams;
    for (const me of all.filter(x => (team ? x.key === team : !teams.includes(x.key)))) await attacks(t, app, me, all);
  },
}));

module.exports.attacks = attacks;
module.exports.teams = teams;
async function attacks(t, app, me, all) {
  /* the names of all rules of all teams */
  const rules = new Set(all.flatMap(f => f.fac.concat(f.ploys.map(y => y[0]), f.eq, f.ops.flatMap(o => o.ab.concat(o.act)))).concat(t.data.tactics).map(D.norm));
  const done = new Set(),
    used = {};
  for (const ros of D.rosters(me)) {
    const ops = [...new Set(ros)].filter(k => !done.has(k)).map(k => me.ops.find(o => o.k === k));
    ops.forEach(o => done.add(o.k));
    if (!ops.length) continue;
    /* the complete run plays a few enemy teams each time (another --seed takes others), --long all of them; STRESS_FOE = regular expression */
    const only = process.env.STRESS_FOE,
      free = all.filter(x => x !== me),
      foes = only ? all.filter(x => new RegExp(only).test(x.key)) : t.long ? all : Array.from({ length: Math.min(free.length, t.quick ? 1 : 4) }, () => free.splice(t.int(0, free.length - 1), 1)[0]);
    for (const foe of foes) {
      const fr = t.pick(D.rosters(foe)),
        two = () => { const a = t.pick(TACTICS); let b; do b = t.pick(TACTICS); while (b === a); let c; do c = t.pick(TACTICS); while (c === a || c === b); return [a, b, c]; },
        tactics = [two(), two()];
      await app.run('start', { teams: [me.key, foe.key], rosters: [ros, fr], tactics }, 'fire');
      for (const op of ops) for (const w of op.wp) {
        if (/^(Pulsa rokkit|Fuel tank|Gheistskull detonator|Explosives)$/.test(w[0])) continue; // only after a marker, or when its owner is incapacitated: played in kits/
        if (/Skytorch/.test(w[6])) continue; // not for the Shoot action, only for Skytorch Assault: played in stories/vespids.cjs
        /* every operative is a target sooner or later */
        const k = [...new Set(fr)].sort((a, b) => (used[foe.key + a] || 0) - (used[foe.key + b] || 0))[0],
          fop = foe.ops.find(o => o.k === k);
        used[foe.key + k] = (used[foe.key + k] || 0) + 1;
        const x = { me, op, w, foe, fop, tactics, rules, ros: [ros, fr], ids: [ros.indexOf(op.k), fr.indexOf(k)] };
        await duel(t, app, x);
        for (const extreme of ['miss', 'best']) await duel(t, app, Object.assign({ extreme }, x));
      }
    }
  }
}
/* conditions of an attack: cover, Vantage terrain ... or the operatives that assist */
function conditions(t, x) {
  const odd = p => (t.rnd() < p && !x.extreme ? 1 : 0),
    c = x.w[1] === 'R'
      ? { cover: t.pick(['none', 'light', 'heavy']), near: odd(0.15), obscured: odd(0.3), conceal: odd(0.3), vantage: t.pick([0, 0, 0, 1, 2]), improved: t.pick(['extra', 'crit']), stealthy: t.pick(['extra', 'crit']) }
      : { assist: [t.int(0, 2), t.int(0, 2)] };
  if (/Wreathed/.test(x.w[6])) Object.assign(c, { cover: 'none', obscured: 0, conceal: 0, vantage: 0 }); // hits the operatives around it, never in cover or obscured; nobody within 1" stands 2" lower
  return c;
}
function situation(t, x) {
  const { me, op, w, foe, fop } = x,
    shoot = w[1] === 'R',
    melee = fop.wp.filter(y => y[1] === 'M'),
    dw = shoot ? null : t.pick(melee),
    odd = p => t.rnd() < p && !x.extreme, // an extreme attack meets operatives without wounds and tokens, so that everything it does can be seen
    tok = (team, on) => {
      const r = {};
      if (team === 'plague-marines' && odd(0.4)) r.poison = 1;
      if (team === 'sanctifiers' && odd(0.25)) r.blaze = 1;
      if (team === 'sanctifiers' && on && odd(0.4)) r.doused = 1;
      if (team === 'goremonger' && odd(0.25)) r.bleed = 1;
      return r;
    },
    heavy = /Heavy \(Dash/.test(w[6]) ? 'dash' : /Heavy/.test(w[6]) ? '' : 'rep',
    acts = /^ed(cl|le|st)$/.test(op.k) ? [] : shoot ? (heavy && odd(0.3) ? [heavy] : []) : odd(0.4) ? ['chg'] : [],
    c = conditions(t, x);
  return {
    mode: shoot ? 'shoot' : 'fight', att: 'p0' + x.ids[0], def: 'p1' + x.ids[1], weapon: w[0], defWeapon: dw && dw[0], dw, c, acts,
    put: [[op, foe.key], [fop, me.key, 1]].map(([o, enemy, on]) => ({ w: odd(0.5) || x.extreme ? o.w : t.int(1, o.w), tok: tok(enemy, on), gore: t.int(0, 2) })),
  };
}
async function duel(t, app, x) {
  const { me, op, w, foe, fop, tactics } = x,
    s = situation(t, x),
    shoot = s.mode === 'shoot',
    dice = () => (shoot ? { a: t.roll(9), d: t.roll(6), resist: t.int(1, 6) } : { a: t.roll(9), b: t.roll(9), r: Array.from({ length: 12 }, t.rnd), resist: t.int(1, 6) }),
    bulk = Array.from({ length: x.extreme ? 0 : shoot ? (t.long ? 80 : 20) : t.long ? 12 : 4 }, dice),
    hit = dice();
  /* other conditions for every fifth shot; other assists and few wounds in all fights but the first */
  bulk.forEach((d, i) => {
    if (shoot ? i % 5 : !i) return;
    if (i) d.c = Object.assign(conditions(t, x), { conceal: s.c.conceal });
    if (!shoot) d.w = [op, fop].map(o => (t.rnd() < 0.5 ? t.int(1, 4) : t.int(1, o.w)));
  });
  /* the attack without any success, and with nothing but critical successes against nothing at all */
  if (x.extreme) hit.a.fill(x.extreme === 'miss' ? 1 : 6);
  if (x.extreme) (shoot ? hit.d : hit.b).fill(x.extreme === 'miss' ? 6 : 1);
  t.seen(me.key + op.k + w[0]);
  const base = { mode: s.mode, w, dw: s.dw, c: s.c, acts: s.acts },
    sides = st => Object.assign({ att: { team: me.key, op, ros: x.ros[0], tactics: tactics[0], state: st[0] }, def: { team: foe.key, op: fop, ros: x.ros[1], tactics: tactics[1], state: st[1] } }, base);
  /* a target that cannot be selected is compared as well, but no attack is applied to it */
  const g = await app.run('duel', Object.assign({ bulk, hit }, s)),
    full = sides(g.before),
    where = `${op.n} (${me.key}${me.key === 'angel-of-death' ? ', ' + tactics[0].slice(0, /^(asg|isg)$/.test(op.k) ? 3 : 2).join(' + ') : ''}, ${g.before[0].w}/${op.w} wounds) with ${w[0]}${s.acts.length ? ' after ' + s.acts.map(a => ACTN[a]).join() : ''} ${shoot ? 'at' : 'against'} ${fop.n} (${foe.key}${foe.key === 'angel-of-death' ? ', ' + tactics[1].slice(0, /^(asg|isg)$/.test(fop.k) ? 3 : 2).join(' + ') : ''}, ${g.before[1].w}/${fop.w} wounds${Object.keys(g.before[1].tok).length ? ', ' + Object.keys(g.before[1].tok).join(', ') : ''})${s.dw ? ' with ' + s.dw[0] : ''}${shoot ? ', ' + words(s.c) : `, assists ${s.c.assist.join(' : ')}`}`;
  /* 1. all dice */
  let c = s.c;
  bulk.forEach((d, i) => {
    t.count();
    if (d.c) c = d.c;
    const st = d.w ? g.before.map((o, j) => Object.assign({}, o, { w: d.w[j], hurt: o.w < o.mw })) : g.before,
      sp = D.spec(Object.assign(sides(st), { c }), d),
      got = g.bulk[i];
    if (shoot) {
      t.log([got.C, got.N, got.CS, got.NS, got.dmg, +got.valid]);
      const run = q => R.shoot(sp, q),
        same = y => KEYS.every(k => y[k] === got[k]) && (!sp.att.w.x.includes('Blaze') || !!got.remC === y.blaze),
        b = run({});
      if (same(b)) return;
      const q = R.explain(run, same, QUIRKS),
        bad = KEYS.filter(k => b[k] !== got[k]);
      (q ? q.map(k => 'dice.' + k) : [`attack.dice.${me.key}.${bad[0]}`]).forEach(id => t.find(id, `${where}${c === s.c ? '' : ', then ' + words(c)}, dice ${d.a.slice(0, b.atk - b.auto).join(' ')}, defence ${d.d.slice(0, b.roll).join(' ') || 'none'}: ${bad.map(k => `${k} ${got[k]} instead of ${b[k]}`).join(', ') || 'a critical success gets through although it could be blocked at the same damage'}`));
    } else {
      t.log(got.log.map(y => y.after.left.join('/')).join(' '));
      const bad = compare(sp, got, {});
      if (!bad) return;
      const q = R.explain(y => compare(sp, got, y), y => !y, FQUIRKS);
      (q ? q.map(k => 'dice.' + k) : [`attack.fight.${me.key}.${bad.k}`]).forEach(id => t.find(id, `${where}${d.w ? `, then ${d.w.join(' : ')} wounds and assists ${c.assist.join(' : ')}` : ''}, dice ${d.a.join(' ')} against ${d.b.join(' ')}: ${bad.t}`));
    }
  });
  /* 2. the attack that was applied */
  const sp = D.spec(full, hit),
    got = [g.hit.att, g.hit.def],
    result = q => {
      let fin = null;
      if (!shoot) {
        fin = R.fightStart(sp, q);
        g.hit.res.log.forEach(m => R.fightDo(fin, m.did));
      }
      const e = D.after(full, sp, q, fin),
        L = [];
      e.out.forEach((o, i) => {
        const a = got[i],
          n = [op.n, fop.n][i],
          keys = l => Object.keys(l).filter(k => l[k]).sort().join(' + ') || 'none';
        if (a.w !== o.w) return void L.push(['wounds', `${n} has ${a.w} wounds left instead of ${o.w}`]);
        if (o.miracle) L.push(['miracle', '']);
        if (a.dead !== o.dead) L.push(['incapacitated', `${n} is ${a.dead ? '' : 'not '}incapacitated with ${a.w} wounds`]);
        if (o.dead || (shoot && !e.r.valid)) return;
        const dif = [...new Set(Object.keys(a.tok).concat(Object.keys(o.tok)))].find(k => !a.tok[k] !== !o.tok[k] && !(/^(hsgt|ciin|hapt)$/.test(k) && g.pend.length)); // Grudge, Inspiring, Pain: once it is settled that the operative is incapacitated
        if (dif) L.push([dif + (me.key === foe.key && o.tok[dif] ? '.mirror' : ''), `tokens of ${n}: ${keys(a.tok)} instead of ${keys(o.tok)}`]);
        if (a.minus.slice().sort().join() !== o.minus.slice().sort().join()) L.push(['stun', `APL −1 of ${n}: ${a.minus.join() || 'none'} instead of ${o.minus.join() || 'none'}`]);
        if (a.gore != null && a.gore !== o.gore) L.push(['gore', `Gore Tank of ${n}: level ${a.gore} instead of ${o.gore}`]);
      });
      const cp = [0, 1].map(i => g.cp[1][i] - g.cp[0][i]);
      if (cp.join() !== e.cp.join()) L.push(['cp', `CP changed by ${cp.join(' : ')} instead of ${e.cp.join(' : ')}`]);
      return { L: L.filter(l => l[1]), e };
    };
  t.count();
  const b = result({});
  t.log([got.map(o => [o.w, o.tok, o.minus, o.gore]), g.pend]);
  const show = `${where}, dice ${hit.a.join(' ')} against ${(hit.d || hit.b).join(' ')}`;
  if (b.L.length) {
    const q = R.explain(result, r => !r.L.length, shoot ? QUIRKS : FQUIRKS);
    if (q) q.forEach(k => t.find('dice.' + k, `${show}: ${b.L[0][1]}`));
    else b.L.forEach(l => t.find(`state.${l[0]}`, `${show}: ${l[1]}`));
    return;
  }
  /* 3. reminders that belong to it */
  const e = b.e,
    dead = e.out.map(o => o.dead),
    had = (i, k) => g.before[i].tok[k],
    lost = i => g.before[i].w - e.out[i].w > 0;
  [0, 1].forEach(i => {
    const [mine, its] = i ? [foe, me] : [me, foe],
      o = i ? fop : op,
      says = re => g.pend.some(p => re.test(p));
    /* i = the side whose operative did it */
    if (mine.key === 'plague-marines' && had(1 - i, 'poison') && lost(1 - i) && !(o.k === 'champ' && dead[i])) t.check(says(/Grandfather/), 'state.reminder.Grandfather’s Blessing', () => show + ': an operative with a Poison token lost wounds, but the Champion’s healing is not offered');
    if (mine.key === 'goremonger' && o.k === 'inc' && shoot && !i && dead[1]) t.check(says(/Incite the Hunt/), 'state.reminder.Incite the Hunt', () => show + ': not offered after a kill from a distance');
    if (mine.key === 'sanctifiers' && dead[i]) t.check(says(/Imperial Cult Devotion/), 'state.reminder.Imperial Cult Devotion', () => show + ': a ready Sanctifier was incapacitated, but the free action is not offered');
    void its;
  });
  /* 4. the dice helper names no rule that neither of the two operatives has */
  const has = [[op, me, tactics[0]], [fop, foe, tactics[1]]].flatMap(([o, f, l]) => o.ab.concat(f.fac, o.k === 'es' ? 'Stealthy' : [], f.key === 'angel-of-death' ? l.slice(0, /^(asg|isg)$/.test(o.k) ? 3 : 2) : [], f.key === 'wolf-scouts' ? 'Spiritual Chirurgy' : [], o.wp.some(w => /Shield/.test(w[6])) ? 'Shield' : [], f.key === 'hand-of-the-archon' ? 'Combat Drugs' : [], /^ex/.test(o.k) ? 'Repress' : [])).map(D.norm);
  g.hit.res.named.flatMap(n => n.split(' + ')).forEach(n => t.check(!x.rules.has(D.norm(n)) || has.includes(D.norm(n)), 'attack.named', () => `${where}: the dice helper names "${n}", but neither operative has this rule`, n));
  /* and it names every rule that acts by itself and changes this attack */
  const text = D.norm(g.hit.res.text),
    end = y => {
      if (shoot) return JSON.stringify(R.shoot(y, {}));
      const f = R.fightStart(y, {});
      return JSON.stringify([f.left, f.tok, f.turn]);
    };
  ['att', 'def'].forEach(k => sp[k].rules.forEach(([n, m]) => {
    if (end(sp) !== end(Object.assign({}, sp, { [k]: Object.assign({}, sp[k], { mods: sp[k].mods.filter(y => y !== m) }) })))
      t.check(text.includes(D.norm(n)) || (ALIAS[n] && text.includes(D.norm(ALIAS[n]))), 'attack.unnamed', () => `${where}: "${n}" changes this attack, but the dice helper does not name it`, n);
  }));
  /* 5. an operative that is incapacitated in its own activation ends it */
  if (!shoot && dead[0]) t.check(!g.hit.act || (g.pend || []).some(p => /Then it stays in play with (1 wound|3 wounds|D3 wounds)/.test(p)) /* Medic! is still to be answered */, 'state.activeDead', () => show + ': the active operative is incapacitated, but its activation goes on');
}
const words = c => [c.conceal ? 'target with Conceal order' : 'target with Engage order', c.cover === 'none' ? 'no cover' : c.cover + ' cover', c.near ? 'within 2"' : '', c.obscured ? 'obscured' : '', c.vantage ? `shooter ${c.vantage * 2}" higher` : ''].filter(Boolean).join(', ');

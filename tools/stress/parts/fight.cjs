/* Fights with every melee weapon against every other kind of melee weapon, played to the end with random choices of the buttons that the
   tracker offers. After every step: whose turn it is, which strikes and blocks are possible, and the wounds, against the reference; and
   whether the button that was tapped did what it announced. */
const R = require('../rules.cjs');
const QUIRKS = ['severeOff', 'rendAuto', 'noIdleBlock'];

module.exports = {
  name: 'fight',
  what: 'fighting: all melee weapons, random dice and choices, step by step',
  async run(t) {
    const app = await t.app(),
      weapons = t.weapons('M'),
      jobs = [],
      n = t.quick ? 3 : 12,
      wounds = () => (t.rnd() < 0.2 ? t.int(1, 2) : t.int(3, 16)); // some fights are over after the first strike
    let said = 0;
    weapons.forEach(({ row, from }) => {
      for (let i = 0; i < n; i++) {
        const foe = weapons[Math.floor(t.rnd() * weapons.length)];
        jobs.push({ from, wa: row, wb: foe.row, wounds: [wounds(), wounds()], injured: [t.rnd() < 0.3, t.rnd() < 0.3], assist: [t.int(0, 2), t.int(0, 2)], garrisoned: t.rnd() < 0.2, a: t.roll(8), b: t.roll(8), r: Array.from({ length: 12 }, t.rnd), resist: 1 });
      }
    });
    for (let i = 0; i < jobs.length; i += 250) {
      const part = jobs.slice(i, i + 250),
        got = await app.run('fights', part.map(({ from, ...s }) => s));
      part.forEach((s, j) => {
        t.seen(s.from + ': ' + s.wa[0]);
        const spec = {
          att: { w: R.weapon(s.wa), injured: s.injured[0], assist: s.assist[0], wounds: s.wounds[0] },
          def: { w: R.weapon(s.wb), injured: s.injured[1], assist: s.assist[1], wounds: s.wounds[1] },
          dice: s,
          garrisoned: s.garrisoned,
        };
        t.log(got[j].log.map(x => x.after.left.join('/')).join(' '));
        const bad = compare(spec, got[j], {});
        t.count(1 + got[j].log.length);
        said += got[j].log.filter(m => m.said !== null).length;
        if (!bad) return;
        const q = R.explain(q => compare(spec, got[j], q), x => !x, QUIRKS);
        (q ? q.map(k => 'dice.' + k) : ['dice.fight.' + bad.k]).forEach(id => t.find(id, `${s.wa[0]} (${s.wa[6] || 'no rules'}) against ${s.wb[0]} (${s.wb[6] || 'no rules'})${s.garrisoned ? ', only the defender in a stronghold' : ''}, dice ${s.a.join(' ')} against ${s.b.join(' ')}: ${bad.t}`));
      });
    }
    if (!said) t.find('suite.said', 'the test cannot read the buttons of a fight any more: adapt "said" in app.cjs to the new words');
  },
};
/* replays the fight in the reference; returns the first difference. k 'said' = everything is right except what a button announced
   (ignored: it announced damage that a rule such as Iron Halo then ignores) */
function compare(spec, got, q) {
  const f = R.fightStart(spec, q),
    same = (a, what) => {
      const l = f.left.map(x => Math.max(0, x)),
        g = a.left.map(x => Math.max(0, x)),
        tk = f.tok.map(x => [x.c, x.n]);
      if (l.join() !== g.join()) return { k: 'wounds', t: `${what}: wounds ${g.join(' : ')} instead of ${l.join(' : ')}` };
      if (f.done !== a.done) return { k: 'end', t: `${what}: the fight ${a.done ? 'ends too early' : 'should be over'}` };
      if (!f.done && f.turn !== a.turn) return { k: 'turn', t: `${what}: ${a.turn ? 'the defender' : 'the attacker'} resolves the next dice instead of the other side` };
      if (!f.done && JSON.stringify(tk) !== JSON.stringify(a.tok)) return { k: 'dice', t: `${what}: successes left (critical, normal) ${JSON.stringify(a.tok)} instead of ${JSON.stringify(tk)}` };
      return null;
    };
  let bad = same(got.start, 'start'),
    said = null,
    was = got.start.left;
  if (bad) return bad;
  for (const [i, m] of got.log.entries()) {
    const key = l => l.map(x => x.join(' ')).sort().join(', '),
      can = R.fightMoves(f);
    if (key(can) !== key(m.can)) return { k: 'options', t: `step ${i + 1}: offered "${key(m.can)}", allowed "${key(can)}"` };
    R.fightDo(f, m.did);
    bad = same(m.after, `step ${i + 1} (${m.did.join(' ')})`);
    if (bad) return bad;
    /* rules such as Disgustingly Resilient are rolled after the tap and can lower the damage */
    const foe = 1 - m.by,
      left = Math.max(0, m.after.left[foe]),
      mods = [spec.att, spec.def][foe].mods || [],
      less = mods.some(x => x.resist || x.resistAlways),
      ignored = mods.some(x => x.ignoreNormal) && m.did.join(' ') === 'n strike' && left === Math.max(0, was[foe]);
    if (!said && m.said !== null && (m.did[1] !== 'strike' ? m.said !== m.did[1] : less ? left < m.said : left !== m.said))
      said = { k: 'said', ignored, t: `step ${i + 1}: the button for "${m.did.join(' ')}" announces "${m.said}", the result is ${m.did[1] === 'strike' ? left + ' wounds left' : 'another one'}` };
    was = m.after.left;
  }
  return got.stuck ? { k: 'stuck', t: 'no button although the fight goes on' } : said;
}
module.exports.compare = compare;

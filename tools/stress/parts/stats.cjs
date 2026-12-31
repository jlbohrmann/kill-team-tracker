/* The numbers on the datacards: every operative, weapon, NPO, Nemesis weapon, ploy, piece of equipment and op of the tracker against the
   official facts in tools/stress/official/. */
const R = require('../rules.cjs'),
  { norm, card } = require('../duel.cjs');
const list = s => String(s || '').split(',').map(x => x.trim()).filter(Boolean);
const row = (w, skip) => `${w[1] === 'M' ? 'melee' : 'ranged'} ${w[2]} dice ${w[3]}+ ${w[4]}/${w[5]} ${list(w[6]).map(x => (/^psychic$/i.test(x) ? 'PSYCHIC' : x)).filter(x => !skip || !skip(x)).sort().join(', ') || 'no rules'}`;
/* a weapon with a ranged and a melee profile of the same name */
const key = w => norm(w[0].replace(/ \((melee|ranged)\)$/, '')) + (w[1] === 'M' ? ' (melee)' : ' (ranged)');

module.exports = {
  name: 'stats',
  what: 'numbers on all datacards, names of rules, ploys, equipment and ops against the official facts',
  async run(t) {
    const app = await t.app(),
      d = t.data,
      F = t.official;
    /* size of the base in mm, '25/32' = depends on the model, '75x42' = oval */
    const base = (id, o, g) => o.base && t.check(String(g.base).replace(/ ?mm$/, '') === o.base, id + '.base', `${o.n}, size of the base: ${g.base} instead of ${o.base} mm`);
    const same = (id, what, got, want) => t.check(String(got) === String(want), id, `${what}: ${got} instead of ${want}`);
    /* two lists of names: what is missing, what is too much */
    const names = (id, what, got, want) => {
      const a = got.map(norm),
        b = want.map(norm);
      want.forEach((x, i) => t.check(a.includes(b[i]), id + '.missing', `${what}: "${x}" is missing`));
      got.forEach((x, i) => t.check(b.includes(a[i]), id + '.extra', `${what}: "${x}" does not exist officially`));
    };
    /* ab: names of the abilities; a weapon rule that the card explains as an ability counts as shown */
    const weapons = (id, who, got, want, ab) => {
      want.forEach(w => {
        const g = got.find(x => key(x) === key(w)),
          skip = x => (/^Limited/.test(x) && id === 'stats.team') || (!!ab && ab.some(a => norm(a) === norm(x)));
        if (t.check(g, id + '.weapon.missing', `${who}: "${w[0]}" is missing`)) same(id + '.weapon', who + ', ' + w[0], row(g, skip), row(w, skip));
        const u = R.weapon(w).unknown;
        t.check(!u.length, 'suite.weaponrule', `${who}, ${w[0]}: the reference does not know the weapon rule "${u.join(', ')}"; add it to tools/stress/rules.cjs`);
      });
      got.forEach(w => t.check(want.some(x => key(x) === key(w)), id + '.weapon.extra', `${who}: "${w[0]}" does not exist officially`));
      got.forEach(w => t.check(!R.weapon(w).unknown.length, 'suite.weaponrule', `${who}, ${w[0]}: the reference does not know the weapon rule "${R.weapon(w).unknown.join(', ')}"; add it to tools/stress/rules.cjs`));
    };

    /* kill teams */
    for (const y of d.teams) {
      const f = F.teams[y.key];
      /* one datacard for each weapon of a gunner: "Gunner (flamer)", "Gunner (meltagun)" are the official Gunner together */
      const x = Object.assign({}, y, { ops: [] });
      y.ops.forEach(o => {
        const n = o.n.replace(/^(Gunner) \(.*\)$/, '$1'),
          z = x.ops.find(q => q.n === n);
        if (z) z.wp = z.wp.concat(o.wp.filter(w => !z.wp.some(q => q[0] === w[0])));
        else x.ops.push(Object.assign({}, o, { n }));
      });
      t.seen(x.name);
      if (!t.check(f, 'suite.nofacts', `${x.name}: no official facts yet. Get them with: python3 -I tools/stress/official.py ${x.key}`)) continue;
      same('stats.team', x.name + ', number of operatives', x.size, f.size);
      names('stats.team', x.name + ', archetypes', x.arch, f.arch);
      names('stats.ploy', x.name + ', ploys', x.ploys.map(p => p.join(' ')), f.ploys.map(p => p.slice(0, 2).join(' ')));
      for (const [n, ty] of x.ploys) {
        const box = await app.run('info', ['tp', x.key, n].join('|'));
        same('stats.ploy.box', `${x.name}, first word in the info box of ${n}`, String((box || {}).s).split(' ')[0], ty === 'F' ? 'Firefight' : 'Strategy');
      }
      names('stats.equipment', x.name + ', equipment', x.eq, f.eq.map(e => e[0]));
      weapons('stats.team', x.name + ', equipment', x.xw, f.xw);
      f.ops.forEach(o => {
        const g = card(x, o.n);
        if (!t.check(g, 'stats.operative.missing', `${x.name}: operative "${o.n}" is missing`)) return;
        g.found = 1;
        t.seen(o.n);
        [['apl', 'APL'], ['mv', 'Move'], ['sv', 'Save'], ['w', 'Wounds']].forEach(([k, n]) => same('stats.operative', `${o.n}, ${n}`, parseInt(g[k], 10), o[k]));
        base('stats.operative', o, g);
        weapons('stats.operative', o.n, g.wp, o.wp);
        const own = g.ab.concat(g.act).map(n => norm(n.replace(/\(\d ?AP\)|\*/g, ''))),
          shown = n => own.some(x => x.includes(norm(n)) || (x.length > 8 && norm(n).startsWith(x)));
        o.ab.forEach(a => {
          /* rules that stand behind a weapon are explained with the weapon */
          const onWeapon = o.wp.some(w => list(w[6]).includes(a[0]));
          t.check(shown(a[0]) || d.teamRules.includes(a[0]) || (onWeapon && d.words.includes(a[0])), onWeapon ? 'stats.weaponrule.team' : 'stats.ability.missing', `${o.n}: "${a[0]}" is not explained on the datacard`, a[0]);
        });
        const all = o.ab.concat(o.act).map(a => norm(a[0])).concat(x.tokens.map(y => norm(y.n)));
        own.forEach(n => t.check(all.some(y => y === n || y.startsWith(n) || n.startsWith(y)), 'stats.ability.extra', `${o.n}: "${n}" is not in the official facts (new rule, wrong name, or official.py does not find it)`));
        o.act.forEach(a => t.check(own.some(n => n.includes(norm(a[0]))), 'stats.action.missing', `${o.n}: unique action "${a[0]}" is not on the datacard`));
        o.act.forEach(a => t.check(g.act.some(n => norm(n) === norm(a[0]) || norm(n.split(':')[0]) === norm(a[0])), 'stats.action.nobutton', `${o.n}: unique action "${a[0]}" has no action button`));
      });
      /* operatives requisitioned from another kill team: compared with the facts of that team */
      x.ops.filter(o => !o.found).forEach(o => {
        const q = Object.values(F.teams).filter(y => y !== f).flatMap(y => y.ops).find(q => card({ ops: [o] }, q.n) && ['apl', 'mv', 'sv', 'w'].every(k => parseInt(o[k], 10) === q[k]) && q.wp.every(w => o.wp.some(g => key(g) === key(w))));
        if (!q) return;
        o.found = 1;
        weapons('stats.operative', `${x.name}, ${o.n}`, o.wp, q.wp);
      });
      x.ops.filter(o => !o.found).forEach(o => t.find('stats.operative.extra', `${x.name}: operative "${o.n}" does not exist officially`));
    }
    /* NPOs */
    const npoRules = [];
    F.npo.cards.forEach(o => {
      const g = d.npo.find(y => norm(y.n) === norm(o.n));
      t.seen(o.n);
      if (!t.check(g, 'stats.npo.missing', `NPO "${o.n}" is missing`)) return;
      g.found = 1;
      [['apl', 'APL'], ['mv', 'Move'], ['sv', 'Save'], ['w', 'Wounds']].filter(([k]) => o[k] !== undefined).forEach(([k, n]) => same('stats.npo', `${o.n}, ${n}`, parseInt(g[k], 10), o[k]));
      base('stats.npo', o, g);
      if (o.pts !== undefined) same('stats.npo', o.n + ', points', g.pts, o.pts);
      weapons('stats.npo', o.n, g.wp.map(w => [w[0].replace(/\*$/, ''), ...w.slice(1)]), o.wp, g.ab);
      const own = g.ab.map(norm);
      npoRules.push(...o.ab.filter(a => a[0] !== 'Core Nemesis Rules' && !own.some(n => n.includes(norm(a[0])))).map(a => [o.n, a[0], 'is not on the datacard']));
      npoRules.push(...o.act.map(a => [o.n, a[0], 'is not explained anywhere']));
    });
    const ex = await app.run('explained', npoRules.map(x => x[1]));
    npoRules.forEach((x, i) => t.check(ex[i], 'stats.npo.ability', `${x[0]}: "${x[1]}" ${x[2]}`));
    d.npo.filter(o => !o.found).forEach(o => t.find('stats.npo.extra', `NPO "${o.n}" does not exist officially`));
    F.core.npo.forEach(o => {
      const g = d.core.find(y => norm(y.n) === norm(o.n));
      t.seen(o.n);
      if (!t.check(g, 'stats.npo.missing', `NPO "${o.n}" is missing`)) return;
      [['apl', 'APL'], ['mv', 'Move'], ['sv', 'Save'], ['w', 'Wounds']].forEach(([k, n]) => same('stats.npo', `${o.n}, ${n}`, parseInt(g[k], 10), o[k]));
      weapons('stats.npo', o.n, g.wp, o.wp);
    });
    /* Nemesis operatives */
    weapons('stats.nemesis', 'Nemesis', d.nemWeapons.filter(w => w[2]), F.npo.weapons.filter(w => w[2]));
    names('stats.nemesis.trait', 'Nemesis traits', d.nemTraits, F.npo.traits.map(x => x[0]));
    names('stats.nemesis.allegiance', 'Nemesis allegiances', d.allegiances.map(x => x[1]), F.npo.allegiances.map(x => x[1]));
    Object.values(d.nemSizes).forEach(z => {
      const f = F.core.nemesis.sizes[z.n];
      if (t.check(f, 'stats.nemesis', `Nemesis size ${z.n} does not exist`)) same('stats.nemesis', `Nemesis, ${z.n}`, [z.ctl, z.mv, z.sv, z.w, z.ws], [f.control, f.move, f.save, f.wounds, f.selections]);
    });
    Object.entries(F.core.nemesis.teamSize).forEach(([n, l]) => same('stats.nemesis', `${n} operatives, kill team size beside a Nemesis`, d.nemTable[n], l));
    /* packs, universal equipment, weapon rules, actions */
    d.packs.forEach(k => {
      const f = F.core.packs[k],
        p = d.packData[k];
      t.seen(p.n);
      Object.entries(F.core.killOp).forEach(([n, l]) => same('stats.killop', `${p.n}, Kill Op against ${n} operatives`, p.kill[n - 5], ((F.core.killOpChanged[k] || {})[n] || l)));
      if (!f) return;
      names('stats.crit', p.n + ', Crit Ops', p.crit, f.crit);
      if (f.tac) Object.entries(f.tac).forEach(([a, l]) => names('stats.tac', `${p.n}, ${a}`, (p.tac || {})[a] || [], l));
    });
    const eq = d.equip.map(e => norm(e.n.replace(/\(2x\)|^\w+: /g, '')));
    F.core.equipment.forEach(e => (e.of || [e.n]).forEach(n => t.check(eq.includes(norm(n)), 'stats.equipment.missing', `universal equipment: "${n}" is missing`)));
    F.core.weaponRules.filter(r => r !== 'Range').forEach(r => t.check(d.rules.map(norm).includes(norm(r)), 'stats.weaponrule', `weapon rule "${r}" has no explanation`));
    Object.entries(F.core.actions).forEach(([n, ap]) => {
      const g = d.actions.find(a => norm(a[1]) === norm(n));
      if (t.check(g, 'stats.action', `action "${n}" is missing`)) same('stats.action', n + ', AP', g[2], ap);
    });
    t.log(d);
    return app;
  },
};

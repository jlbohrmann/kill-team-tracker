/* Shooting with every ranged weapon that exists, in every combination of cover, order, Vantage, obscured, distance and injury,
   with random dice: the tracker's result against the reference (rules.cjs). Works without a game, so only weapon and core rules count here. */
const R = require('../rules.cjs');
/* known deviations of the tracker (switches of the reference) */
const QUIRKS = ['severeOff', 'rendAuto', 'tieCrit'];
const KEYS = ['valid', 'hit', 'atk', 'auto', 'C', 'N', 'dev', 'dice', 'coverN', 'coverC', 'CS', 'NS', 'dmg'];

module.exports = {
  name: 'shoot',
  what: 'shooting: all ranged weapons, all conditions, random dice',
  async run(t) {
    const app = await t.app(),
      weapons = t.weapons('R'),
      conds = [];
    for (const cover of ['none', 'light', 'heavy']) for (const near of [0, 1]) for (const obscured of [0, 1]) for (const conceal of [0, 1]) for (const vantage of [0, 1, 2])
      for (const improved of conceal && vantage && cover === 'light' ? ['extra', 'crit'] : ['extra']) conds.push({ cover, near, obscured, conceal, vantage, improved });
    const jobs = [],
      n = t.quick ? 1 : 5;
    weapons.forEach(({ row, from }) => conds.forEach(k => {
      for (let i = 0; i < n; i++) jobs.push({ from, w: row, c: Object.assign({ stronghold: +(t.rnd() < 0.3), smoke: t.rnd() < 0.25 ? t.pick(['t', 's']) : '' }, k), injured: t.rnd() < 0.3, save: 2 + Math.floor(t.rnd() * 5), a: t.roll(8), d: t.roll(6), resist: 1 });
    }));
    for (let i = 0; i < jobs.length; i += 4000) {
      const part = jobs.slice(i, i + 4000),
        got = await app.run('shots', part.map(({ w, c, injured, save, a, d, resist }) => ({ w, c, injured, save, a, d, resist })));
      part.forEach((s, j) => {
        const w = R.weapon(s.w),
          spec = { att: { w, injured: s.injured }, def: { save: s.save, apl: 2 }, c: s.c, dice: s },
          run = q => R.shoot(spec, q),
          same = x => KEYS.every(k => x[k] === got[j][k]) && (!w.x.includes('Blaze') || !!got[j].remC === x.blaze) && (!x.stun || got[j].C > 0);
        t.count();
        t.seen(s.from + ': ' + s.w[0]);
        t.log([got[j].C, got[j].N, got[j].dev, got[j].dice, got[j].CS, got[j].NS, got[j].dmg, +got[j].valid]);
        const base = run({});
        if (same(base)) return;
        const q = R.explain(run, same, QUIRKS),
          show = `${s.w[0]} (${s.w[2]} dice, ${s.w[3]}+, ${s.w[4]}/${s.w[5]}, ${s.w[6] || 'no rules'})${s.injured ? ', injured' : ''}, ${words(s.c)}, dice ${s.a.slice(0, base.atk - base.auto).join(' ')}${base.auto ? ' and ' + base.auto + ' from Accurate' : ''}, defence ${s.d.slice(0, base.roll).join(' ') || 'none'} on ${s.save}+`,
          diff = KEYS.filter(k => base[k] !== got[j][k]).map(k => `${NAMES[k]} ${got[j][k]} instead of ${base[k]}`).join(', ') || 'a critical success gets through although it could be blocked at the same damage';
        (q ? q.map(k => 'dice.' + k) : ['dice.shoot.' + KEYS.find(k => base[k] !== got[j][k])]).forEach(id => t.find(id, `${show}: ${diff}`));
      });
    }
  },
};
const NAMES = { valid: 'valid target', hit: 'Hit', atk: 'attack dice', auto: 'automatic successes', C: 'critical successes', N: 'normal successes', dev: 'Devastating damage', dice: 'defence dice', coverN: 'normal cover saves', coverC: 'critical cover saves', CS: 'critical saves', NS: 'normal saves', dmg: 'damage' };
const words = c => [c.conceal ? 'target with Conceal order' : 'target with Engage order', c.cover === 'none' ? 'no cover' : c.cover + ' cover', c.near ? 'within 2"' : '', c.obscured ? 'obscured' : '', c.smoke ? (c.smoke === 't' ? 'target' : 'shooter') + ' in smoke' : '', c.vantage ? `shooter ${c.vantage * 2}" higher` : '', c.stronghold ? 'target in a stronghold' : ''].filter(Boolean).join(', ');

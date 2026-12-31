/* Does a player see the state of an operative at once: on the PC without tapping, on the phone in the game or in the Operatives tab of the bar at the bottom? Every status that the tracker can store is
   switched on at three moments: while the players choose who is activated, for the active operative, and for an operative that stands by
   while an enemy is active (is it a good target?). The visible page before and after is compared, so nothing here depends on how the
   page is built. Statuses come from the tables of the tracker: new ones are checked by themselves. */
const D = require('../duel.cjs');
const SIZES = {
  phone: { viewport: { width: 390, height: 844 }, mobile: 1 },
  desktop: { viewport: { width: 1280, height: 900 } },
};
/* states that every operative has; must = a word that has to appear */
const BASIC = [
  { n: 'Wounds', put: { w: 1 }, must: /\b1\/\d+/ },
  { n: 'Incapacitated', put: { w: 0 }, must: /incapacitated|dead|out/i },
  { n: 'Conceal order', put: { order: 'Conceal' }, must: /conceal/i },
  { n: 'Expended', put: { ready: 0 }, must: /expended|activated/i },
];
const WHEN = [
  ['choose', 'while the next operative is chosen'],
  ['active', 'during its own activation'],
  ['other', 'while an enemy operative is active'],
];
const less = (a, b) => {
  const l = b.slice();
  a.forEach(x => {
    const i = l.indexOf(x);
    if (i >= 0) l.splice(i, 1);
  });
  return l;
};
const SHARES = 3; // parts of the teams that run side by side
const part = (size, share) => ({
  name: `screens ${size} ${share + 1}`,
  what: `are all statuses of an operative visible at once, screen of a ${size}?`,
  async run(t) {
    const app = await t.app(Object.assign({ layout: 1 }, SIZES[size])),
      d = t.data,
      all = await app.run('statuses');
    for (const own of d.teams.filter((x, i) => i % SHARES === share)) {
      const foe = d.teams.find(x => x.key !== own.key && all.every(s => s.team !== x.key || s.on !== 'own')) || d.teams.find(x => x.key !== own.key),
        list = all.filter(s => s.team === own.key || (!s.team && own === d.teams[0])).concat(own === d.teams[0] ? BASIC : []);
      for (const [when, moment] of WHEN)
        for (const s of list) {
          await app.run('start', { teams: [own.key, foe.key], rosters: [D.roster(own, s.op || []), D.roster(foe, [])] }, 'fire', {});
          await app.run('show', 'ops');
          const ops = (await app.run('state')).ops,
            side = s.on === 'foe' ? 1 : 0,
            on = ops[side],
            op = s.op ? on.find(o => s.op.includes(o.tpl)) : on[1], // some statuses belong to one operative
            id = op.id;
          if (when === 'active') {
            if (s.put && s.n !== 'Wounds') continue; // order, ready and incapacitated change with the activation itself
            await app.run('activate', id, 'Engage');
          } else {
            await app.run('put', id, { order: 'Engage' });
            if (when === 'other') await app.run('activate', ops[1 - side][0].id, 'Engage');
          }
          if (s.lv) await app.run('put', id, { gore: 0 });
          const a = await app.run('glance');
          if (s.put) await app.run('put', id, s.put);
          else await app.run('give', id, s);
          const seen = less(a, await app.run('glance')),
            word = s.must || new RegExp(s.n.split(' ')[0] + (s.apl ? '|APL' : ''), 'i');
          t.seen(s.n + when);
          t.log(`${size} ${when} ${s.n}: ${seen.join(' ; ').slice(0, 200)}`);
          t.check(
            seen.some(x => word.test(x)) || (!!s.tok && !!(op.tok || {})[s.tok] && a.some(x => word.test(x))), // or it was there from the start (Oubliex)
            `screen.${when}.${s.apl ? 'APL −1' : s.n}`,
            `${s.n} on ${op.name} ${moment}, ${size}: ${seen.length ? 'only this changes on the screen: ' + seen.join(', ').slice(0, 160) : 'nothing changes on the screen, only after tapping'}`,
          );
        }
      /* strategy ploys that are in use: both players must be able to see them, whoever is active */
      for (const [ploy] of own.ploys.filter(p => p[1] === 'S')) {
        const x = { teams: [own.key, foe.key], rosters: [D.roster(own, []), D.roster(foe, [])] },
          use = { ploys: [[ploy], []] };
        try {
          await app.run('start', x, 'fire', use);
        } catch (e) {
          if (!/cannot be used/.test(e.message)) throw e; // not in the first Turning Point
          await app.run('start', x, 'fire', {});
          await app.run('go', 'fire', 2, use);
        }
        await app.run('show', 'ops');
        const ops = (await app.run('state')).ops;
        /* an operative that the ploy is for: not every one, such as drones */
        const shows = async o => (await app.run('effects', o.id)).ploys.some(n => n.startsWith(ploy)),
          who = [];
        for (const side of [0, 1]) for (const o of ops[side].slice(1).concat(ops[side][0])) if (!who[side] && (await shows(o))) who[side] = o;
        if (!who.length) {
          const { ploys } = t.official.teams[own.key] || { ploys: [] },
            lasts = ((ploys.find(p => p[0] === ploy) || [])[2] || []).some(x => /^(dice|weaponrule|ignore|stat)$/.test(x));
          t.check(!lasts, 'screen.ploy.missing', `${ploy} is in use and changes attacks or values until the end of the Turning Point, but it is not in the overview of any operative`);
          continue;
        }
        for (const side of [0, 1]) {
          if (side) await app.run('end');
          await app.run('activate', (who[side] || ops[side][1]).id, 'Engage');
          const seen = (await app.run('glance')).some(x => x.includes(ploy));
          t.seen(ploy + side);
          t.log(`${size} ${side} ${ploy}: ${seen}`);
          t.check(seen, `screen.ploy.${side ? 'enemy' : 'own'}`, `${ploy} is in use, ${side ? 'an enemy operative' : 'an operative of the team'} is active, ${size}: its name is nowhere on the screen without tapping`);
        }
      }
    }
  },
});
module.exports = { parts: Object.keys(SIZES).flatMap(size => Array.from({ length: SHARES }, (_, i) => part(size, i))) };

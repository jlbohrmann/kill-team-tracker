/* Short words for the stories about a kill team (stories/*.cjs): the active operative, an attack, a unique action, answers */
module.exports = ({ btn }) => {
  const st = s => s.run('state'),
    X = {
      st,
      text: s => s.run('text', '#step', 1),
      acts: s => s.run('actions'),
      own: async (s, tpl, i, p) => (await st(s)).ops[p || 0].filter(o => o.tpl === tpl)[i || 0].id,
      /* starts a guided attack with this weapon against this target */
      aim: async (s, w, k, t) => {
        await s.run('act', k || 'sht', 1, k === 'fgt' ? 1 : 0);
        if (w) await s.run('arm', 0, w);
        if ((await s.run('aims')).includes(t || s.b)) await s.run('pickTarget', t || s.b);
      },
      through: async s => {
        for (let i = 0; i < 16; i++) if (!(await s.run('next'))) return;
      },
      /* rolls the attack dice; the attack then waits for what the players use */
      roll: async (s, a) => {
        await s.run('dice', a);
        for (let i = 0; i < 4 && !(await s.run('rolled', 'a')).length; i++) await s.run('next');
      },
      shoot: async (s, a, d) => {
        await X.roll(s, a);
        await s.run('dice', d);
        await X.through(s);
      },
      /* a whole fight of the active operative: always strikes with the first dice. until = stops as soon as the page says this */
      fight: async (s, w, t, a, b, until) => {
        await X.aim(s, w, 'fgt', t);
        await X.fdice(s, a, b);
        await X.strikes(s, until);
      },
      /* dice of both sides: the app rolls three defence dice in between, which a fight does not use */
      fdice: (s, a, b) => s.run('dice', a.concat([1, 1, 1], b, Array(8).fill(1))),
      /* until the first strike is chosen, before its damage */
      firstStrike: async s => {
        for (let i = 0; i < 8 && !(await s.run('count', '#step .fuse button')); i++) await s.run('next');
        await s.run('press', '#step .fuse button');
        await s.run('press', '#step [data-a=d-strike]');
      },
      strikes: async (s, until) => {
        for (let i = 0; i < 40; i++) {
          if (until && until.test(await X.text(s))) return true;
          if (await s.run('count', '#step [data-a=d-fapply]')) await s.run('press', '#step [data-a=d-fapply]');
          else if (await s.run('count', '#step .fuse button')) {
            await s.run('press', '#step .fuse button');
            if (await s.run('count', '#step [data-a=d-strike]')) await s.run('press', '#step [data-a=d-strike]');
          } else if (!(await s.run('next'))) return !!until && until.test(await X.text(s));
        }
      },
      /* the actions of a list that are possible besides these ones */
      besides: async (s, re) => Object.entries(await s.run('actions')).filter(([k, x]) => !x[2] && k !== 'free' && !re.test(k)).map(([k]) => k),
      cast: async (s, n, id) => {
        await s.run('act', 'unique:' + n, 0, 0);
        if (id) await s.run('target', id);
      },
      go: async (s, id, order) => {
        await s.run('activate', id, order || 'Engage');
        await s.run('near', 0);
      },
      /* s.b = Intercessor with a Bolt rifle incapacitates this operative */
      kill: (s, id, by) => s.run('hit', { mode: 'shoot', att: by || s.b, def: id, weapon: 'Bolt rifle', a: [6, 6, 6, 6], d: [1, 1, 1], c: { cover: 'none' } }),
      pend: (s, v) => btn(s, 'pend', `[data-v="${v}"]`),
      who: (s, id) => btn(s, 'pend', `[data-id="${id}"]`),
      done: s => btn(s, 'pendx'),
      rd: (s, k, v) => s.run('press', `#step [data-a="o:rd"][data-k="${k}"][data-v="${v}"]`),
      stop: s => s.run('press', '#step [data-a=endact]'),
      /* ends the activation with the button: no marker went off, the AP that are left are not used */
      finish: async s => {
        if (await s.run('count', '#step [data-a="f:trapno"]')) await s.run('press', '#step [data-a="f:trapno"]');
        const id = ((await st(s)).act || {}).id;
        for (let i = 0; i < 3 && ((await st(s)).act || {}).id === id; i++) await s.run('press', '#step [data-a^=endact]');
      },
      /* a gambit or a button of an activation with its key, selection v and dice r ('' = any) */
      gmb: (s, k, v, r) => btn(s, 'gmb', `[data-k="${k}"]${v === undefined ? '' : `[data-v="${v}"]`}${r ? `[data-r="${r}"]` : ''}`),
      abt: (s, k, v, r) => btn(s, 'abt', `[data-k="${k}"]${v === undefined ? '' : `[data-v="${v}"]`}${r ? `[data-r="${r}"]` : ''}`),
      can: async (s, a, k, x) => (await s.run('count', `#step [data-a="f:${a}"]${k ? `[data-k="${k}"]` : ''}${x || ''}`)) > 0,
      /* why an action is not possible now ('' = it is possible, undefined = the operative does not have it) */
      why: async (s, k) => ((await s.run('actions'))[k] || [0, 0, undefined])[2],
      ap: async s => ((await st(s)).act || {}).ap, // AP used so far
      /* a free action: with an Engage order, no enemy operative within control range (near = 1: with one); the actions that are possible */
      engage: async (s, near) => {
        if (await s.run('count', '#step [data-a=at-ord]')) await s.run('press', '#step [data-a=at-ord]');
        await s.run('tapOrder', 'Engage');
        await s.run('near', near ? 1 : 0).catch(() => 0);
      },
      open: async s => Object.entries(await s.run('actions')).filter(([, x]) => !x[2]).map(([k]) => k).sort(),
      /* answers the question about an operative, whatever kind of button it has */
      say: async (s, v) => {
        const n = q => s.run('count', `#step [data-a^="f:"]${q}`),
          q = (await n(`[data-id="${v}"]`)) ? `[data-id="${v}"]` : `[data-v="${v}"]`;
        await s.run('press', `#step [data-a^="f:"]${q}`);
      },
      gf: (s, k) => s.run('gf', k), // field of the game
      of: (s, id, k) => s.run('of', id, k), // field of an operative
      left: async (s, id) => (await s.op(id)).w,
      aplOf: async (s, id) => (await s.op(id)).aplNow,
      tok: async (s, id, k) => (await s.run('op', id)).tok[k],
      ploy: (s, p, n) => s.run('ploy', p, n),
      /* why a ploy cannot be used now, '' = it can */
      ployNo: async (s, p, n) => (await s.run('ployState', p, n)).why,
    };
  return X;
};

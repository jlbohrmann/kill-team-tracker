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
    };
  return X;
};

/* core/extensions: Reads window.KTX (EXTENDING.md) and repairs old saves (ktMigrate) */
/* ===== Extensions: window.KTX (EXTENSIONS block at the top of the file) adds kill teams, mission packs, killzones, equipment and modes without changing the engine ===== */
const xL = v =>
  v && typeof v === 'object' && !Array.isArray(v) && Object.keys(v).length && Object.keys(v).every(k => k === 'de' || k === 'en')
    ? (v.en ?? v.de)
    : v;
function applyExt() {
  const X = window.KTX;
  if (!X || typeof X !== 'object') return;
  const run = (n, f) => {
    try {
      f();
    } catch (e) {
      console.warn('KTX ' + n, e);
    }
  };
  run('teams', () =>
    (X.teams || []).forEach(t0 => {
      const t = xL(t0);
      if (!t || !t.slug || TEAM[t.slug]) return;
      let g0 = TEAMS.find(x => x[0] === t.group);
      if (!g0) {
        g0 = [t.group || 'Other', []];
        TEAMS.push(g0);
      }
      g0[1].push([xL(t.name) || t.slug, t.slug]);
      g0[1].sort((a, b) => a[0].localeCompare(b[0]));
      TEAM[t.slug] = xL(t.name) || t.slug;
      if (t.data) {
        const d = Object.assign({ upd: '', arch: [], size: 0, sel: '', ops: [], ploys: [], eq: [] }, xL(t.data));
        d.ops.forEach(o => {
          o.wp = o.wp || [];
          o.ab = o.ab || [];
        });
        TD[t.slug] = d;
      }
      if (Array.isArray(t.tokens)) TOKT[t.slug] = t.tokens.filter(x => x && x.k && x.n);
      if (Array.isArray(t.markers)) TMKT[t.slug] = t.markers.filter(x => x && x.k && x.n);
      if (t.pdf) GWPDF[t.slug] = t.pdf;
    }),
  );
  run('packs', () =>
    Object.entries(X.packs || {}).forEach(([k, p0]) => {
      if (PACKS[k]) return;
      const p = xL(p0);
      PACKS[k] = Object.assign({ url: 'the-rules/the-missions', kill: KT_A, prim: true, cards: true, crit: [], tac: null }, p);
      if (!p.hidden) PACKLIST.push(k);
    }),
  );
  run('killzones', () =>
    Object.entries(X.killzones || {}).forEach(([k, z]) => {
      if (KZ[k]) return;
      KZ[k] = Object.assign({ url: 'the-rules/killzones', d: '', act: [], rules: [] }, xL(z));
    }),
  );
  run('equip', () =>
    (X.equip || []).forEach(e0 => {
      const e = xL(e0);
      if (Array.isArray(e) && e.length >= 4 && !EQUIP.find(x => x[0] === e[0])) EQUIP.push(e);
    }),
  );
  run('modes', () =>
    Object.entries(X.modes || {}).forEach(([k, m0]) => {
      const m = xL(m0);
      if (MODES[k] || !m || !MODES[m.like]) return;
      MODES[k] = Object.assign({}, m);
      MODEOPT.push([k, m.n || k]);
    }),
  );
}
function ktMigrate() {
  const C = S.cfg;
  if (!MODES[C.mode]) C.mode = 'pvp';
  if (!PACKS[C.pack] || !PACKLIST.includes(C.pack)) C.pack = 'ao26';
  if (!KZ[C.kz]) {
    C.kz = 'volkus';
    C.layout = '';
  }
  if (!Array.isArray(C.ok)) C.ok = [false, false];
  if (!Array.isArray(C.p) || C.p.length < 2) C.p = [defP(0), defP(1)];
  C.p.forEach((p, i) => {
    const d = defP(i);
    Object.keys(d).forEach(k => {
      if (p[k] == null) p[k] = d[k];
    });
    ploySync(i);
  });
  if (S.stab !== 'p0' && S.stab !== 'p1') S.stab = 'gen';
}

/* core/extensions: Reads window.KTX (EXTENDING.md) and repairs old saves (ktMigrate) */
/* ===== Extensions: window.KTX (EXTENSIONS block at the top of the file) adds kill teams, mission packs, killzones, equipment and modes without changing the engine ===== */
/* a text can be a pair {de, en}, at any depth: the English one is used while German is switched off */
const xL = v => {
  if (Array.isArray(v)) return v.map(xL);
  if (Object.prototype.toString.call(v) !== '[object Object]') return v;
  const k = Object.keys(v);
  return k.length && k.every(x => x === 'de' || x === 'en') ? (v.en ?? v.de) : Object.fromEntries(k.map(x => [x, xL(v[x])]));
};
/* A faulty entry is skipped with a warning in the console, the others are added all the same. So everything that can fail comes before the
   first change of a built-in list. */
function applyExt() {
  const X = window.KTX;
  if (!X || typeof X !== 'object') return;
  const each = (kind, f) =>
    Object.entries(X[kind] || {}).forEach(([k, v]) => {
      try {
        f(xL(v), k);
      } catch (e) {
        console.warn(`KTX: ${kind} ${(v && v.slug) || k} was skipped`, e);
      }
    });
  each('teams', t => {
    if (!t || !t.slug || TEAM[t.slug]) return;
    const { slug, group = 'Other', name = slug, pdf, alg, ...T } = t,
      named = l => (l || []).filter(x => x && x.k && x.n);
    if (T.tokens) T.tokens = named(T.tokens);
    if (T.markers) T.markers = named(T.markers);
    addTeam(slug, T);
    let g0 = TEAMS.find(x => x[0] === group);
    if (!g0) {
      g0 = [group, []];
      TEAMS.push(g0);
    }
    g0[1].push([String(name), slug]);
    g0[1].sort((a, b) => a[0].localeCompare(b[0]));
    TEAM[slug] = String(name);
    if (pdf) GWPDF[slug] = pdf;
    if (alg) TALG[slug] = alg;
  });
  each('packs', (p, k) => {
    if (!p || PACKS[k]) return;
    addPack(k, p);
    /* after the built-in ones: the newest of those stays the default */
    if (!p.hidden) PACKLIST.push(PACKLIST.shift());
  });
  each('killzones', (z, k) => {
    if (z && !KZ[k]) KZ[k] = Object.assign({ url: 'the-rules/killzones', d: '', act: [], rules: [] }, z);
  });
  each('equip', e => {
    if (Array.isArray(e) && e.length >= 4 && !EQUIP.find(x => x[0] === e[0])) EQUIP.push(e);
  });
  each('modes', (m, k) => {
    if (!m || MODES[k] || !MODES[m.like]) return;
    MODES[k] = m;
    MODEOPT.push([k, m.n || k]);
  });
}
function ktMigrate() {
  const C = S.cfg;
  if (!MODES[C.mode]) C.mode = 'pvp';
  if (!PACKS[C.pack] || !PACKLIST.includes(C.pack)) C.pack = PACKLIST[0];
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

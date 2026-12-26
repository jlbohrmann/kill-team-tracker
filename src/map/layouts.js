/* map/layouts: The official maps (Approved Ops, Nemesis) and the map of this game */
/* ================= LAYOUTS ================= */
const packShort = p => (PACKS[p] || {}).sh || (PACKS[p] || {}).n || p;
function laySlots(kz) {
  const r = [];
  /* oldest pack first */
  PACKLIST.slice()
    .reverse()
    .forEach(p => {
      for (let i = 1; OFFX(p + '-' + kz + '-' + i); i++) r.push([p + '-' + kz + '-' + i, packShort(p) + ' · map ' + i, p]);
    });
  if (typeof NMIS !== 'undefined')
    Object.keys(NMIS).forEach(k => {
      const id = 'nem-' + kz + '-' + k;
      if (OFFX(id)) {
        const M = NMIS[k];
        r.push([id, 'Nemesis · ' + M.pk + ' ' + M.nr + ': ' + M.n, 'nem']);
      }
    });
  return r;
}
function nLayId() {
  if (!nem()) return '';
  const id = nmId(),
    M = NMIS[id];
  return M ? 'nem-' + (M.kz || 'volkus') + '-' + id : '';
}
/* the map of this game: a Nemesis mission has its own, otherwise the chosen one. Approved Ops start with map 1 of their year; '' = not chosen yet (map/mini-map) */
function effLay() {
  const id = nem() ? nLayId() : S.cfg.layout,
    one = S.cfg.pack + '-' + S.cfg.kz + '-1';
  return OFFX(id) && mapFits(id) ? id : OFFX(one) && !nem() && !mapAny() ? one : '';
}
function layName(id) {
  if (!id) return 'not chosen yet';
  const kz = id.split('-')[1];
  const s = laySlots(kz).find(x => x[0] === id);
  return s ? s[1] : id;
}
const OLET = 'ABCDEFGHIJKLMN',
  OTY = {
    A: 'stronghold',
    B: 'strongholdB',
    C: 'large',
    D: 'large',
    E: 'small',
    F: 'small',
    G: 'heavy',
    H: 'heavy',
    I: 'light',
    J: 'light',
    K: 'light',
    L: 'sterr',
    M: 'sterr',
    N: 'sterr',
  },
  OFFC = {};
function offLay(id) {
  if (OFFC[id]) return OFFC[id];
  const pl = OFFL[id] || OFFL2[id];
  if (pl && !pl.g) {
    /* the map places the fixed pieces of volkus-pieces.js; placed: 1 marks this kind of layout (g stays empty) */
    const L = {
      off: 1,
      placed: 1,
      p: pl.p.map(([i, x, y, r, z]) => (z ? { id: i, t: OTY[i], x, y, r, z } : { id: i, t: OTY[i], x, y, r })),
      g: [],
      mk: pl.mk.map(([x, y, c]) => ({ x, y, o: c })),
      dz: { ax: pl.dz[0], d: pl.dz[1], sw: !!pl.dz[2] },
    };
    ['zn', 'ov', 'el'].forEach(k => pl[k] && (L[k] = pl[k]));
    OFFC[id] = L;
    return L;
  }
  const o = OFFL[id];
  if (o) {
    const g = [];
    for (let i = 0; i < o.g.length; i += 6)
      g.push([o.g[i] / 4, o.g[i + 1] / 4, o.g[i + 2] / 4, o.g[i + 3] / 4, 'TWV'[o.g[i + 4]], OLET[o.g[i + 5]]]);
    OFFC[id] = {
      off: 1,
      p: o.p.map(([i, x, y, z]) => (z ? { id: i, t: OTY[i], x, y, z } : { id: i, t: OTY[i], x, y })),
      g,
      mk: o.mk.map(([x, y, c]) => ({ x, y, o: c })),
      dz: { ax: o.dz[0], d: o.dz[1], sw: !!o.dz[2] },
    };
    return OFFC[id];
  }
  const o2 = typeof OFFL2 !== 'undefined' && OFFL2[id];
  if (!o2) return null;
  const CL = 'TWVDBHPG',
    q = o2.q,
    ids = o2.p.map(e => e[0]),
    g = [];
  for (let i = 0; i < o2.g.length; i += 6)
    g.push([o2.g[i] / q, o2.g[i + 1] / q, o2.g[i + 2] / q, o2.g[i + 3] / q, CL[o2.g[i + 4]], ids[o2.g[i + 5]]]);
  const L = {
    off: 1,
    p: o2.p.map(e => {
      const r = { id: e[0], t: e[1], x: e[2], y: e[3] };
      if (e[4] != null) r.lb = e[4];
      return r;
    }),
    g,
    mk: o2.mk.map(([x, y, c]) => ({ x, y, o: c })),
    dz: { ax: o2.dz[0], d: o2.dz[1], sw: !!o2.dz[2] },
  };
  if (o2.w) {
    L.bw = o2.w;
    L.bh = o2.h;
  }
  if (o2.zn) L.zn = o2.zn;
  if (o2.ov) L.ov = o2.ov;
  if (o2.el) L.el = o2.el;
  OFFC[id] = L;
  return L;
}
const OFFX = id => !!(OFFL[id] || (typeof OFFL2 !== 'undefined' && OFFL2[id]));
const NOLAY = { p: [], g: [], mk: [], dz: { ax: 'x', d: 4, sw: false }, empty: 1 };
function curLay() {
  return offLay(effLay()) || NOLAY;
}

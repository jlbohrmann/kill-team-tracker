/* map/layouts: Layout registry: official maps, custom layouts, saving */
/* ================= LAYOUTS ================= */
const PKS = { ao24: 'AO 2024', ao25: 'AO 2025', ao26: 'AO 2026' };
function laySlots(kz) {
  const r = [];
  Object.keys(LAYMAP).forEach(p => {
    const n = LAYMAP[p][kz] || 0;
    for (let i = 1; i <= n; i++) r.push([p + '-' + kz + '-' + i, PKS[p] + ' · map ' + i, p]);
  });
  if (typeof NMIS !== 'undefined')
    Object.keys(NMIS).forEach(k => {
      const id = 'nem-' + kz + '-' + k;
      if (OFFX(id)) {
        const M = NMIS[k];
        r.push([id, 'Nemesis · ' + M.pk + ' ' + M.nr + ': ' + M.n, 'nem']);
      }
    });
  for (let i = 1; i <= 3; i++) r.push(['eigen-' + kz + '-' + i, 'Custom layout ' + i, 'eigen']);
  return r;
}
function nLayId() {
  if (!nem()) return '';
  const id = nmId(),
    M = NMIS[id];
  return M ? 'nem-' + (M.kz || 'volkus') + '-' + id : '';
}
/* the map of this game: a Nemesis mission has its own, otherwise the chosen one; '' = not chosen yet (map/mini-map) */
function effLay() {
  const id = nem() ? nLayId() : S.cfg.layout;
  return id && hasLay(id) && mapFits(id) ? id : '';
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
let LAYS = {},
  DBL = null;
const hasLay = id => !!(id && (LAYS[id] || OFFX(id)));
function layTag(id) {
  return LAYS[id] ? (OFFX(id) ? ' ✓ changed by you' : ' ✓ recreated') : OFFX(id) ? ' ✓ official map' : '';
}
const clone = o => JSON.parse(JSON.stringify(o));
const emptyLay = () => ({ p: [], g: [], mk: [], dz: { ax: 'x', d: 4, sw: false }, empty: 1 });
const NOLAY = emptyLay();
function curLay() {
  const id = effLay();
  return (id && (LAYS[id] || offLay(id))) || NOLAY;
}
async function initLayDB() {
  try {
    const u = window.claude && window.claude.use;
    if (!u) return;
    const db = await u('db');
    if (!db) return;
    DBL = db;
    db.collection('layouts').onSnapshot(
      snap => {
        let ch = false;
        (snap.docs || []).forEach(d => {
          try {
            const v = d.data();
            const id = (v && v.id) || d.id;
            if (v && v.json && id) {
              LAYS[id] = JSON.parse(v.json);
              ch = true;
            } else if (v && v.json === '' && id && LAYS[id]) {
              delete LAYS[id];
              ch = true;
            }
          } catch (e) {}
        });
        if (ch) {
          ls.set('kt-layouts-v1', LAYS);
          const ae = document.activeElement;
          if (!(ae && /INPUT|SELECT|TEXTAREA/.test(ae.tagName))) render();
        }
      },
      () => {},
    );
  } catch (e) {}
}
async function dropLay(id) {
  delete LAYS[id];
  ls.set('kt-layouts-v1', LAYS);
  if (!DBL) return 'local';
  try {
    await DBL.doc('layouts/' + id).set({ id, json: '', updated: Date.now() });
    return 'db';
  } catch (e) {
    return 'local';
  }
}
async function saveLay(id, lay) {
  LAYS[id] = clone(lay);
  ls.set('kt-layouts-v1', LAYS);
  if (!DBL) return 'local';
  try {
    await DBL.doc('layouts/' + id).set({ id, json: JSON.stringify(lay), updated: Date.now() });
    return 'db';
  } catch (e) {
    return 'local';
  }
}

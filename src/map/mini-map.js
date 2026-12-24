/* map/mini-map: Which maps a game offers, small pictures of them (choice of the map and of the drop zone), and which player has which side */
/* ---------- which maps belong to this game ---------- */
/* Approved Ops: the official maps of the pack, map 1 is selected until another one is chosen (effLay). Nemesis: the map of the mission. Preliminary Ops
   and the Joint Ops of the Core Book have no maps for this killzone: every official map can be chosen, or 'none', and nothing is selected before */
const mapAny = () => !nem() && (pve() || S.cfg.pack === 'prelim');
function mapFits(id) {
  const [p, kz] = id.split('-');
  if (kz !== S.cfg.kz) return false;
  if (nem()) return id === nLayId();
  return mapAny() ? p in PKS : p === S.cfg.pack;
}
const mapSlots = () => laySlots(S.cfg.kz).filter(x => mapFits(x[0]) && OFFX(x[0]));
const mapNone = () => mapAny() && S.cfg.layout === 'none';
const mapWhy = () => (effLay() || mapNone() || !mapSlots().length ? '' : 'Choose the map first.');
/* ---------- who has which side ---------- */
/* player on the low side of the map (left or bottom edge), null = not decided; o = player with the orange side of the printed map */
const lowSide = (L, o) => (o == null || !L.dz ? null : !!L.dz.sw !== (o === 1) ? 1 : 0);
const dzNow = () => (g() && !nem() ? g().dzo : null);
/* colours on the map: red = player 1, blue = player 2, green = NPOs, purple = third side, sand = nobody's or not decided yet */
const NEU = '236,226,200';
const SIDEC = [['224,72,62', '190,56,46'], ['65,169,201', '36,120,152'], ['197,139,224', '128,78,156'], ['156,194,91', '84,120,36']];
const sideC = s => SIDEC[s === 1 && pve() ? 3 : s];
const sideRgb = s => (s == null || s < 0 ? NEU : sideC(s)[0]);
/* darker, behind white writing */
const sideDark = s => sideC(s)[1];
/* names of the two sides at the edges of the map (l, r, t, b), in the colour of the player (c); s = whose side it is */
function dzEl(L) {
  if (nem() || !L || !L.dz || L.zn || L.empty) return null;
  const lo = lowSide(L, dzNow()),
    y = L.dz.ax === 'y',
    e = { c: {}, s: {} };
  [y ? 'b' : 'l', y ? 't' : 'r'].forEach((k, i) => {
    e.s[k] = lo == null ? null : i ? 1 - lo : lo;
    e[k] = lo == null ? 'DROP ZONE' : pname(e.s[k]).toUpperCase();
    e.c[k] = sideRgb(e.s[k]);
  });
  return e;
}
/* ---------- the picture ---------- */
const MMC = {};
/* id = layout, o = player with the orange side of the printed map, null = not decided */
function miniMap(id, o) {
  const L = offLay(id);
  if (!L) return '';
  const w = L.bw || 30,
    h = L.bh || 22,
    lo = lowSide(L, o),
    a = sideRgb(lo),
    b = sideRgb(lo == null ? null : 1 - lo),
    R = (x0, y0, x1, y1, c) => `<rect x="${x0}" y="${h - y1}" width="${x1 - x0}" height="${y1 - y0}" fill="rgba(${c})"/>`;
  let z = '';
  if (L.zn) {
    const pal = sidePal(o);
    z = L.zn.map(q => (pal[q[4]] ? `<rect x="${q[0]}" y="${h - q[3]}" width="${q[2] - q[0]}" height="${q[3] - q[1]}" fill="${pal[q[4]]}"/>` : '')).join('');
  } else {
    const d = +L.dz.d || 3,
      T = ',' + ZNA.terr,
      D = ',' + ZNA.dz;
    z =
      L.dz.ax === 'y'
        ? R(0, d, w, h / 2, a + T) + R(0, h / 2, w, h - d, b + T) + R(0, 0, w, d, a + D) + R(0, h - d, w, h, b + D)
        : R(d, 0, w / 2, h, a + T) + R(w / 2, 0, w - d, h, b + T) + R(0, 0, d, h, a + D) + R(w - d, 0, w, h, b + D);
  }
  /* terrain from above, low parts first: upper floors and walls cover them */
  let t = MMC[id];
  if (!t) {
    const P = {},
      n = v => +v.toFixed(2);
    L.p
      .filter(q => VPC[q.id])
      .flatMap(q => vpSolids(q, q.z || 0))
      .sort((p, q) => p.z1 - q.z1)
      .forEach(s =>
        s.R.forEach(([x0, y0, x1, y1, m]) => {
          const c = vpMapCol(m, s.z1);
          P[c] = (P[c] || '') + `M${n(x0)} ${n(h - y1)}h${n(x1 - x0)}v${n(y1 - y0)}h${n(x0 - x1)}z`;
        }),
      );
    t = Object.entries(P)
      .map(([c, d]) => `<path d="${d}" fill="${c}"/>`)
      .join('');
    t += L.mk.map(m => `<circle cx="${m.x}" cy="${n(h - m.y)}" r="1" fill="#e9d77a" stroke="#1a1c19" stroke-width=".3"/>`).join('');
    MMC[id] = t;
  }
  return `<svg class="mmap" viewBox="0 0 ${w} ${h}" aria-hidden="true"><rect width="${w}" height="${h}" fill="#4a4637"/>${z}${t}</svg>`;
}
/* ---------- choice of the map ---------- */
let MAPTAB = '' /* pack whose maps are shown when several packs are possible */,
  MAPCHG = false; // the player wants to change the map in the setup of the battle
function mapShown() {
  const L = mapSlots(),
    G = [...new Set(L.map(x => x[2]))],
    cur = L.find(x => x[0] === effLay()),
    tab = G.includes(MAPTAB) ? MAPTAB : cur ? cur[2] : G.includes('ao26') ? 'ao26' : G[0];
  return { G, tab, l: L.filter(x => x[2] === tab) };
}
function mapPick() {
  const { G, tab, l } = mapShown(),
    cur = effLay();
  if (!l.length) return '';
  return `<div class="box mpk"><h3>Map${ib('su|map', 'About the maps')}</h3>${
    G.length > 1 ? `<div class="wr" role="group">${G.map(k => `<button type="button" data-a="map-tab" data-v="${k}" class="${k === tab ? 'on' : ''}">${esc(PKS[k] || k)}</button>`).join('')}</div>` : ''
  }<div class="mpg">${l
    .map(([id, n]) => `<button type="button" data-a="map" data-v="${id}" class="mpb${id === cur ? ' on' : ''}" aria-pressed="${id === cur}" aria-label="${esc(n)}">${miniMap(id, dzNow())}<span>Map ${id.split('-')[2]}</span></button>`)
    .join('')}</div><div class="row">${l.length > 1 ? '<button type="button" data-a="map-rnd">🎲 Random map</button>' : ''}${
    mapAny() ? `<button type="button" data-a="map" data-v="none" class="${mapNone() ? 'on' : ''}">No map</button>` : ''
  }</div></div>`;
}
/* setup of the battle: the choice, or the chosen map in one line */
const mapStep = () =>
  !MAPCHG && (effLay() || mapNone())
    ? `<p class="row">Map: <b>${effLay() ? esc(layName(effLay())) : 'none'}</b><button type="button" class="mini" data-a="map-chg">Change map</button></p>${plMkBox()}`
    : mapPick();
/* a game that goes on without a map: the choice stands in the Killzone tab (otherwise in the setup and in the first step) */
const mapLate = () => !effLay() && !mapNone() && !!g() && S.view === 'game' && g().step !== 'pre-setup';
/* the map of a Nemesis mission: nothing to choose */
const mapOne = () => (effLay() ? `<div class="mpg one"><div class="mpb">${miniMap(effLay(), nOrange())}</div></div>` : '');
function mapSet(id) {
  const G = g(),
    keep = MAPCHG && id === (effLay() || S.cfg.layout); // “Change map”, then the same map again
  MAPCHG = false;
  if (keep) return;
  /* the drop zone was chosen and operatives were placed for the other map */
  if (G && G.step === 'pre-setup' && (G.dzo != null || posOn().length)) {
    push();
    G.dzo = null;
    G.ops.flat().forEach(o => delete o.at);
  }
  S.cfg.layout = S.cfg.layout === id ? '' : id;
}
function onMapClick(a, v) {
  if (a === 'map-tab') MAPTAB = v;
  else if (a === 'map-chg') MAPCHG = true;
  else if (a === 'map-rnd') {
    const l = mapShown().l.filter(x => x[0] !== effLay()),
      x = l[Math.floor(Math.random() * l.length)];
    mapSet(x[0]);
    toast(x[1]);
  } else mapSet(v);
}
function mapNote() {
  const kz = esc(KZ[S.cfg.kz].n);
  return `<p>${
    nem()
      ? 'Every mission of the Nemesis Dossier has its own map.'
      : pve()
        ? `The Joint Ops missions of the Core Book have official maps only for Killzone: Gallowdark. For ${kz} you can choose any official map of Approved Ops, or “No map” if you set up the terrain freely.`
        : mapAny()
          ? `Preliminary Ops has no maps for ${kz}. You can choose any official map of Approved Ops, or “No map” if you set up the terrain freely.`
          : `${esc(PK().n)} contains ${mapSlots().length} maps for ${kz}. Map 1 is selected until you choose another one.`
  }</p><p>Terrain, drop zones and objective markers follow the official maps. The Killzone tab shows the map in 3D and from above.</p>`;
}
/* ---------- choice of the drop zone, in the setup of the battle ---------- */
/* two pictures of the map with the sides in the colours of the players: l = [player with the orange side, text], cur = the chosen one */
const dzPics = (act, l, cur) =>
  `<div class="mpg two">${l.map(([o, t]) => `<button type="button" data-a="${act}" data-v="${o}" class="mpb${cur === o ? ' on' : ''}" aria-pressed="${cur === o}">${miniMap(effLay(), o)}<span>${t}</span></button>`).join('')}</div>`;
const sideName = s => `<b style="color:${col(s)}">${esc(pname(s))}</b>`;
function dzPick() {
  const G = g(),
    L = curLay();
  if (nem() || !effLay() || (!pve() && G.setupWin == null)) return '';
  const w = pve() ? 0 : G.setupWin,
    n = sideName;
  return `<div class="box"><h3>Drop zones</h3><p class="sm">${pve() ? `Which drop zone do you take? ${n(1)} get the other one.` : `${n(w)} has the initiative and selects a drop zone. ${n(1 - w)} gets the other one.`}</p>${dzPics(
    'ss-dz',
    [0, 1].map(o => {
      const lo = lowSide(L, o);
      return [o, L.dz.ax === 'y' ? `${n(1 - lo)} above, ${n(lo)} below` : `${n(lo)} left, ${n(1 - lo)} right`];
    }),
    G.dzo,
  )}</div>`;
}
const dzWhy = () => {
  const G = g();
  return nem() || !effLay() || G.dzo != null || (!pve() && G.setupWin == null) ? '' : pve() ? 'Select your drop zone.' : pname(G.setupWin) + ' (initiative) must select a drop zone first.';
};

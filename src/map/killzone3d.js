/* map/killzone3d: 3D and top-down map: drawing, input, measuring, layout editor */
const K = (() => {
  const cv = $('kz'),
    cx = cv.getContext('2d');
  let PN = [0, 0],
    tPN = [0, 0],
    panM = false,
    pm = null,
    dTags = [],
    mTags = [],
    dHit = [];
  let dims = false,
    meas = false,
    PL = null /* the thing that is being placed (rules/placing): {s, k, M, x, y, z, r, lv: chosen height, back: from the step} */,
    PLst = 0.1 /* inches per press of an arrow button */,
    dragP = null,
    mA = null,
    mB = null,
    ED = null,
    dragE = null,
    W = 600,
    H = 420,
    dpr = 1,
    yaw = 0,
    pitch = 0.72,
    dist = 40,
    tYaw = yaw,
    tPitch = pitch,
    tDist = dist,
    spin = false,
    ortho = false,
    lbl = true,
    mk = true,
    sel = null,
    pieces = [],
    faces = [],
    dirty = true,
    last = 0,
    idle = 0;
  const MAT = {
    stone: [138, 132, 116],
    dark: [95, 90, 79],
    slab: [168, 160, 140],
    rust: [132, 78, 52],
    rub: [110, 104, 90],
    lrub: [124, 118, 98],
    chip: [158, 151, 134],
    door: [70, 58, 46],
    gate: [172, 106, 52],
    fire: [150, 110, 70],
    metal: [104, 110, 118],
    hatch: [176, 150, 82],
    breach: [86, 160, 104],
    pillar: [70, 74, 82],
    sarc: [72, 92, 86],
    pad: [44, 50, 54],
    gantry: [108, 128, 116],
    haz: [112, 128, 170],
    bar: [142, 152, 160],
    bar2: [104, 112, 120],
    lad: [214, 180, 104],
  };
  const BIG = new Set(['stronghold', 'strongholdB', 'large', 'small', 'bunker', 'aruinL', 'aruinS', 'mruin', 'cond', 'sarc']);
  const KZB = { gallowdark: [27.7, 23.85], tombworld: [27.7, 23.85] };
  const DESC = {
    stronghold: [
      'Stronghold',
      [
        'Upper levels: Ceiling and Vantage',
        'Door: Accessible and Heavy',
        'Fire Steps: Vantage, Insignificant, Exposed',
        'Broken vent and all gaps in the upper floors: Blocking (errata Nov. 2026)',
        'Stronghold A: the three barrels are Blocking and Heavy; the small broken parapets at the edge of the Vantage surface are Insignificant and Exposed (no base can be placed on them)',
        'Everything else: Heavy',
        'Condensed and Garrisoned Stronghold apply here',
      ],
    ],
    strongholdB: [
      'Stronghold B',
      [
        'Like Stronghold A, plus a highest level',
        'The gap on the lower Vantage surface is Accessible',
        'Only one friendly operative can be on the highest level, and only on one side',
      ],
    ],
    large: [
      'Large ruin',
      [
        'Upper level: Ceiling and Vantage, for lines of sight as high as the first level of a stronghold',
        'Parapet on top: Light',
        'Door: Accessible and Heavy',
        'Intact windows: Barred and Heavy',
        'Everything else: Heavy',
      ],
    ],
    small: ['Small ruin', ['Heavy']],
    heavy: ['Heavy Rubble', ['Heavy']],
    light: ['Light Rubble', ['Light']],
    sterr: [
      'Fire step',
      [
        'Low platform inside a stronghold (L and N in stronghold B, M in stronghold A)',
        'Vantage, Insignificant and Exposed',
        'Climbing on and off costs nothing, and it never gives cover or obscures',
        'It is part of the stronghold: Condensed and Garrisoned Stronghold also apply on it',
      ],
    ],
    gwall: [
      'Wall',
      [
        'Heavy and Wall: no moving or seeing through it',
        'Distances are measured around the wall (except to areas such as drop zones)',
        'In Gallowdark only corners and ends of the wall count for cover and obscuring',
      ],
    ],
    ghatch: [
      'Wall with hatchway',
      [
        'The wall itself is Heavy and Wall',
        'Hatchways start closed: then the access point and hatch are Heavy and Wall',
        'When open, the access point is Accessible, Insignificant and Exposed',
        'Operate Hatch (1AP): open or close it if the access point is within control range, even in the middle of a Dash or Reposition',
        "Not while within control range of an enemy operative, and don't close it if an enemy operative has the open access point within control range",
      ],
    ],
    gbreach: [
      'Wall with breach point',
      [
        'Breach points start closed: the access point and breach wall are Heavy and Wall',
        'Breach (2AP) opens it permanently. 1 less AP with “breach marker”, “grenadier” or “mine” on the datacard or a weapon with Piercing 2 (not Blast or Torrent)',
        'Operatives directly behind it with the access point within control range: D6 each, on a 4+ APL −1 and damage',
        'When open, the access point is Accessible, Insignificant and Exposed',
      ],
    ],
    gpillar: ['Pillars and wall ends', ['Part of the walls: Heavy and Wall']],
    sarc: ['Sarcophagus', ['Light-Terrain']],
    debris: ['Debris', ['Light-Terrain']],
    tpad: [
      'Teleport-Pad',
      [
        'The key lists round platforms as teleport pads (T). On the 2026 maps they are marked “A”',
        "Exposed, Insignificant and Vantage. Only one operative on it; it doesn't touch the killzone floor",
        'From TP 2: when performing a Charge, Fall Back or Reposition, it can instead be relocated to the other pad (once per activation)',
        'Equipment not within 2"',
      ],
    ],
    gantS: ['Short gantry', ['Floor: Accessible and Vantage', 'Supports: Heavy', 'Touching gantries count as one terrain feature']],
    gantM: ['Medium gantry', ['Floor: Accessible and Vantage', 'Supports: Heavy', 'Touching gantries count as one terrain feature']],
    gantL: ['Long gantry', ['Floor: Accessible and Vantage', 'Supports: Heavy', 'Touching gantries count as one terrain feature']],
    cond: [
      'Thermometric Condenser',
      [
        'Roof: Accessible and Vantage',
        'Inner edge of the roof: Exposed and Insignificant',
        'Battlements on the roof: Light',
        'Everything else: Heavy',
      ],
    ],
    hazard: [
      'Hazardous Area',
      [
        'No base can touch it',
        'From ground level, a ground-level target is invalid if 4" of hazardous area is intervening',
        'From Vantage to the ground (and vice versa), the footprint of a gantry blocks targeting',
      ],
    ],
    bunker: [
      'Bunker',
      [
        'Upper level: Vantage, for lines of sight as high as that of the large ruin',
        'Window openings: Blocking, but visibility to and from them',
        'Reinforced Rampart: Heavy, the lowest part also Insignificant. An operative on the inside of it has Searchlight',
        'Can only be entered via “Garrisoning a Bunker”, no more than four operatives from one side',
        'Garrisoned operatives: better cover saves and Bunker Fight',
        'Everything else: Heavy',
      ],
    ],
    aruinL: [
      'Large ruin',
      [
        'Upper level: Ceiling and Vantage, for lines of sight as high as the upper level of a bunker',
        'Door: Accessible and Heavy',
        'Open window above the vent: Barred',
        'Gaps in vents and closed windows: Blocking',
        'Everything else: Heavy',
      ],
    ],
    aruinS: ['Small ruin', ['Heavy', 'Gaps in closed windows: Blocking']],
    hwreck: ['Heavy Wreck', ['Heavy']],
    lwreck: ['Light Wreck', ['Light']],
    ldebris: ['Light Debris', ['Light', 'Gaps in vents and barricades: Blocking']],
    mruin: [
      'Manufactorum ruin',
      [
        'Upper level: Vantage and Ceiling',
        'Door: Accessible and Heavy',
        'Upper parapet: Light',
        'Small gaps in the upper floor: Blocking',
        'Everything else: Heavy',
      ],
    ],
    rcorner: ['Ruin corner', ['Light']],
    capac: ['Capacitor Cluster', ['Heavy']],
    genshrine: ['Generator Shrine', ['Heavy and Electrified: climbing it inflicts D3+1 damage']],
    pylon: ['Galvanic Pylon', ['Pipes and cables between the pylons: Ceiling', 'Everything else: Heavy']],
    shock: ['Shock Array', ['Electrified and Obscuring', 'Neither Light nor Heavy, provides no cover']],
    barricade: ['Rockcrete Barricade', ['Light', 'Feet: Exposed and Insignificant']],
  };
  const t = 0.35;
  const SH = B => {
    const a = [
      [-3, -2.5, 0, 3, -2.5 + t, 2.2, 'stone'],
      [-3, 2.5 - t, 0, 3, 2.5, 2.2, 'stone'],
      [-3, -2.5, 0, -3 + t, 2.5, 2.2, 'stone'],
      [3 - t, -2.5, 0, 3, -0.6, 2.2, 'stone'],
      [3 - t, 0.6, 0, 3, 2.5, 2.2, 'stone'],
      [2.6, -0.6, 1.9, 3, 0.6, 2.2, 'door'],
      [-3, -2.5, 2.2, 3, 2.5, 2.45, 'slab'],
      [-3, 2.5 - t, 2.45, 3, 2.5, 3.1, 'dark'],
      [-3, -2.5, 2.45, -3 + t, 2.5, 3.1, 'dark'],
      [-2.6, -2.5 + t, 0.95, 2.6, -1.7, 1.15, 'fire'],
    ];
    if (B) a.push([-2.6, -0.4, 2.45, 0.4, 2.1, 4.3, 'stone'], [-2.6, -0.4, 4.3, 0.4, 2.1, 4.55, 'slab']);
    return a;
  };
  const GEO = {
    stronghold: SH(false),
    strongholdB: SH(true),
    large: [
      [-2.5, 1.8, 0, 2.5, 2.2, 4.6, 'stone'],
      [-2.5, -2, 0, -2.1, 2.2, 4.6, 'stone'],
      [-2.5, 0, 2.6, 1, 2.2, 2.85, 'slab'],
      [1, 0, 2.6, 1.15, 2.2, 3.3, 'rust'],
      [-2.5, -2, 0, -0.5, -1.7, 1.6, 'dark'],
      [-0.4, 1.8, 0, 0.6, 2.2, 0.01, 'door'],
    ],
    small: [
      [-2, 1.2, 0, 2, 1.55, 2.5, 'stone'],
      [-2, -1.5, 0, -1.65, 1.55, 2.5, 'stone'],
    ],
    heavy: [
      [-1.5, -0.8, 0, 0, 0.8, 1.5, 'rub'],
      [0, -0.6, 0, 1.2, 0.7, 1.1, 'rub'],
      [-0.6, 0.2, 1.5, 0.5, 0.8, 1.9, 'dark'],
    ],
    light: [
      [-1.2, -0.6, 0, 0.2, 0.6, 0.55, 'lrub'],
      [0.2, -0.4, 0, 1.2, 0.5, 0.4, 'lrub'],
    ],
  };
  function inst(q) {
    const g = GEO[q.t];
    const a = ((q.r || 0) * Math.PI) / 180,
      c = Math.cos(a),
      s = Math.sin(a);
    const R = (x, y) => [q.x + x * c - y * s, q.y + x * s + y * c];
    const boxes = g.map(b => {
      const [x0, y0, z0, x1, y1, z1, m] = b;
      return { C: [R(x0, y0), R(x1, y0), R(x1, y1), R(x0, y1)], z0, z1, m, c, s };
    });
    const all = boxes.flatMap(b => b.C);
    return {
      id: q.id,
      type: q.t,
      lb: q.id,
      cx: q.x,
      cy: q.y,
      r: q.r || 0,
      boxes,
      top: Math.max(...g.map(b => b[5])),
      bb: [
        Math.min(...all.map(p => p[0])),
        Math.min(...all.map(p => p[1])),
        Math.max(...all.map(p => p[0])),
        Math.max(...all.map(p => p[1])),
      ],
    };
  }
  const lay = () => (ED ? ED.lay : curLay());
  const BW = () => {
      const L = lay();
      return L.bw || (KZB[S.cfg.kz] || [30, 22])[0];
    },
    BH = () => {
      const L = lay();
      return L.bh || (KZB[S.cfg.kz] || [30, 22])[1];
    };
  const GANT = { G: [2.75, 3.0, 'gantry'] };
  const RZ = {
    stronghold: { T: [2.2, 2.45, 'slab'], W: [0, 3.1, 'stone'] },
    strongholdB: { T: [2.2, 2.45, 'slab'], W: [0, 3.1, 'stone'], V: [2.2, 4.55, 'stone'] },
    large: { T: [2.6, 2.85, 'slab'], W: [0, 4.6, 'stone'] },
    small: { W: [0, 2.5, 'stone'] },
    heavy: { T: [0, 1.4, 'rub'] },
    light: { T: [0, 0.5, 'lrub'] },
    sterr: { T: [0, 1, 'dark'] },
    gwall: { W: [0, 3, 'metal'] },
    ghatch: { W: [0, 3, 'metal'], D: [0, 2.6, 'hatch'] },
    gbreach: { W: [0, 3, 'metal'], B: [0, 2.9, 'breach'], D: [0, 2.6, 'hatch'] },
    gpillar: { P: [0, 3.25, 'pillar'] },
    debris: { T: [0, 1.1, 'rub'] },
    sarc: { T: [0, 1.6, 'sarc'] },
    tpad: { V: [0, 0.25, 'pad'] },
    gantS: GANT,
    gantM: GANT,
    gantL: GANT,
    cond: { T: [0, 4, 'rust'] },
    hazard: { H: [0, 0.03, 'haz'] },
    bunker: { W: [0, 3.3, 'stone'], T: [0, 2.9, 'dark'], D: [0, 2.4, 'door'] },
    aruinL: { W: [0, 4.6, 'stone'], T: [2.6, 2.85, 'slab'], D: [0, 2.4, 'door'] },
    aruinS: { W: [0, 3, 'stone'], D: [0, 2.4, 'door'] },
    hwreck: { T: [0, 1.8, 'rust'] },
    lwreck: { T: [0, 1, 'rub'] },
    ldebris: { T: [0, 0.6, 'lrub'] },
    mruin: { W: [0, 4.2, 'stone'], T: [2.6, 2.85, 'slab'] },
    rcorner: { T: [0, 2.6, 'stone'] },
    capac: { T: [0, 1.8, 'dark'] },
    genshrine: { T: [0, 2.6, 'rust'] },
    pylon: { T: [0, 2.4, 'metal'] },
    shock: { T: [0, 1.5, 'fire'] },
    barricade: { T: [0, 1, 'stone'] },
  };
  function rinst(q, G) {
    const z = RZ[q.t] || {},
      dz = q.z || 0,
      DF = doorFix(
        G.filter(r => r[5] === q.id),
        /^(stronghold|strongholdB|large|small|aruinL|aruinS|bunker|mruin)$/.test(q.t),
      ),
      mine = DF.r,
      key = new Set(),
      R4 = v => Math.round(v * 4);
    mine.forEach(r => {
      for (let i = R4(r[0]); i < R4(r[2]); i++) for (let j = R4(r[1]); j < R4(r[3]); j++) key.add(r[4] + i + ',' + j);
    });
    const full = (c, i0, i1, j0, j1) => {
      if (i1 <= i0 || j1 <= j0) return false;
      for (let i = i0; i < i1; i++) for (let j = j0; j < j1; j++) if (!key.has(c + i + ',' + j)) return false;
      return true;
    };
    const boxes = [];
    mine.forEach(r => {
      const s = z[r[4]];
      if (!s) return;
      const [x0, y0, x1, y1, c] = r,
        I0 = R4(x0),
        I1 = R4(x1),
        J0 = R4(y0),
        J1 = R4(y1);
      boxes.push({
        C: [
          [x0, y0],
          [x1, y0],
          [x1, y1],
          [x0, y1],
        ],
        z0: s[0] + dz,
        z1: s[1] + dz,
        m: s[2],
        c: 1,
        s: 0,
        ras: 1,
        sk: [full(c, I0, I1, J0 - 1, J0), full(c, I0, I1, J1, J1 + 1), full(c, I0 - 1, I0, J0, J1), full(c, I1, I1 + 1, J0, J1)],
      });
    });
    if (!boxes.length) return null;
    let all = boxes.flatMap(b => b.C);
    if (/^gant/.test(q.t)) {
      const x0 = Math.min(...all.map(p => p[0])),
        y0 = Math.min(...all.map(p => p[1])),
        x1 = Math.max(...all.map(p => p[0])),
        y1 = Math.max(...all.map(p => p[1]));
      const L = [
        [x0 + 0.15, y0 + 0.15],
        [x1 - 0.55, y0 + 0.15],
        [x0 + 0.15, y1 - 0.55],
        [x1 - 0.55, y1 - 0.55],
      ];
      if (Math.max(x1 - x0, y1 - y0) > 6) {
        const mx = (x0 + x1) / 2 - 0.2,
          my = (y0 + y1) / 2 - 0.2;
        if (x1 - x0 > y1 - y0) L.push([mx, y0 + 0.15], [mx, y1 - 0.55]);
        else L.push([x0 + 0.15, my], [x1 - 0.55, my]);
      }
      L.forEach(([a, b]) =>
        boxes.push({
          C: [
            [a, b],
            [a + 0.4, b],
            [a + 0.4, b + 0.4],
            [a, b + 0.4],
          ],
          z0: 0,
          z1: 2.75,
          m: 'pillar',
          c: 1,
          s: 0,
          ras: 1,
        }),
      );
    }
    return {
      id: q.id,
      type: q.t,
      lb: q.lb != null ? q.lb : q.id,
      cx: q.x,
      cy: q.y,
      r: q.r || 0,
      ras: 1,
      boxes,
      doors: DF.d,
      top: Math.max(...boxes.map(b => b.z1)),
      bb: [
        Math.min(...all.map(p => p[0])),
        Math.min(...all.map(p => p[1])),
        Math.max(...all.map(p => p[0])),
        Math.max(...all.map(p => p[1])),
      ],
    };
  }
  /* piece with a fixed shape (volkus-pieces.js), placed by centre and rotation */
  function pinst(q) {
    const V = VPC[q.id],
      dz = q.z || 0;
    if (!V) return null;
    const bb = (a, b) => [Math.min(a[0], b[0]), Math.min(a[1], b[1]), Math.max(a[0], b[0]), Math.max(a[1], b[1])];
    const boxes = vpSolids(q, dz).map(b => Object.assign(b, { c: 1, s: 0, fix: 1 }));
    return {
      id: q.id,
      type: q.t,
      lb: q.id,
      cx: q.x,
      cy: q.y,
      r: q.r || 0,
      ras: 1,
      fix: 1,
      floors: (V.floors || []).map(z => z + dz),
      boxes,
      doors: (V.doors || []).map(([x, y, w]) => {
        const [a, b] = vpAt(q, x, y);
        return { x: a, y: b, k: 'd', w };
      }),
      top: Math.max(...boxes.map(b => b.z1)),
      bb: bb(vpAt(q, 0, 0), vpAt(q, V.sz[0], V.sz[1])),
    };
  }
  function build() {
    const L = lay();
    pieces = L.placed
      ? L.p
          .filter(q => !q.h)
          .map(pinst)
          .filter(Boolean)
      : L.g
      ? L.p
          .filter(q => !q.h)
          .map(q => rinst(q, L.g))
          .filter(Boolean)
      : (L.p || []).filter(q => !q.h && GEO[q.t]).map(inst);
    dirty = true;
  }
  function movePiece(q, nx, ny) {
    const L = ED.lay;
    if (L.g) {
      const dx = snap(nx - q.x),
        dy = snap(ny - q.y);
      if (!dx && !dy) return;
      L.g.forEach(r => {
        if (r[5] === q.id) {
          r[0] += dx;
          r[2] += dx;
          r[1] += dy;
          r[3] += dy;
        }
      });
      q.x = +(q.x + dx).toFixed(2);
      q.y = +(q.y + dy).toFixed(2);
    } else {
      q.x = nx;
      q.y = ny;
    }
  }
  function rotPiece(q, deg) {
    const L = ED.lay;
    if (!L.g) {
      q.r = ((((q.r || 0) + deg) % 360) + 360) % 360;
      return;
    }
    if (deg % 90) return;
    if (L.placed) {
      q.r = ((((q.r || 0) + deg) % 360) + 360) % 360;
      return;
    }
    const k = (((deg / 90) % 4) + 4) % 4,
      cx0 = snap(q.x),
      cy0 = snap(q.y);
    const R = (x, y) => {
      for (let i = 0; i < k; i++) {
        const nx = cx0 - (y - cy0),
          ny = cy0 + (x - cx0);
        x = nx;
        y = ny;
      }
      return [x, y];
    };
    L.g.forEach(r => {
      if (r[5] !== q.id) return;
      const a = R(r[0], r[1]),
        b = R(r[2], r[3]);
      r[0] = Math.min(a[0], b[0]);
      r[2] = Math.max(a[0], b[0]);
      r[1] = Math.min(a[1], b[1]);
      r[3] = Math.max(a[1], b[1]);
    });
    q.r = ((((q.r || 0) + deg) % 360) + 360) % 360;
  }
  const sub = (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]],
    dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2],
    cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]],
    norm = a => {
      const l = Math.hypot(...a) || 1;
      return [a[0] / l, a[1] / l, a[2] / l];
    };
  function cam() {
    const T = [BW() / 2 + PN[0], BH() / 2 + PN[1], 0];
    const cp = Math.cos(pitch);
    const e = [T[0] + dist * cp * Math.sin(yaw), T[1] - dist * cp * Math.cos(yaw), T[2] + dist * Math.sin(pitch)];
    const f = norm(sub(T, e));
    const r = norm(cross(f, [0, 0, 1]));
    const u = cross(r, f);
    return { e, f, r, u };
  }
  let C0 = cam();
  const FOC = () => Math.min(W, H * 1.45) * 1.05;
  /* names of the killzone edges: in the Nemesis missions the owners of the sides */
  const EL = () => nemEl(lay()) || dzEl(lay()) || lay().el,
    elBg = (el, k) => el.c && el.c[k] && `rgba(${el.c[k]},.95)`,
    elFg = (el, k) => (elBg(el, k) ? '#14160f' : undefined);
  const MV = mapView(
    () => [W, H],
    () => [BW(), BH()],
    () => {
      const el = EL() || {},
        m = dims ? 44 : 14;
      return [el.l || el.r ? (dims ? 66 : 34) : m, el.t || el.b ? (dims ? 48 : 32) : m];
    },
  );
  const OM = MV.calc;
  /* the point under a pixel at the height z */
  function floorAt(sx, sy, z = 0) {
    if (ortho) return MV.from(OM(), sx, sy);
    C0 = cam();
    const F = FOC(),
      a = (sx - W / 2) / F,
      b = -(sy - H / 2) / F;
    const dr = [0, 1, 2].map(i => C0.f[i] + C0.r[i] * a + C0.u[i] * b);
    if (dr[2] >= 0) return null;
    const t = (z - C0.e[2]) / dr[2];
    return t < 0 ? null : [C0.e[0] + t * dr[0], C0.e[1] + t * dr[1]];
  }
  let OMc = null;
  function proj(p) {
    if (ortho) {
      const [x, y] = MV.to(OMc || OM(), p[0], p[1]);
      return [x, y, 1000 - (p[2] || 0)];
    }
    const E = C0.e,
      A = C0.f,
      R = C0.r,
      U = C0.u,
      x = p[0] - E[0],
      y = p[1] - E[1],
      h = p[2] - E[2],
      z = x * A[0] + y * A[1] + h * A[2],
      F = FOC() / z;
    return [W / 2 + (x * R[0] + y * R[1] + h * R[2]) * F, H / 2 - (x * U[0] + y * U[1] + h * U[2]) * F, z];
  }
  function seg(a, b, c, w, dash) {
    const A = proj(a),
      B = proj(b);
    cx.strokeStyle = c;
    cx.lineWidth = w || 1.5;
    cx.setLineDash(dash || []);
    cx.beginPath();
    cx.moveTo(A[0], A[1]);
    cx.lineTo(B[0], B[1]);
    cx.stroke();
    cx.setLineDash([]);
  }
  function tag(p, s, c, bg) {
    const q = proj(p);
    cx.font = '600 12px Barlow,sans-serif';
    cx.textAlign = 'center';
    const w = cx.measureText(s).width + 8;
    // a label that is cut by the picture's edge moves inside (3D view on a phone)
    if (q[0] > -w && q[0] < W + w) q[0] = Math.max(w / 2 + 2, Math.min(W - w / 2 - 2, q[0]));
    labs.push([q[0] - w / 2, q[1] - 9, w, 17]);
    cx.fillStyle = bg || 'rgba(18,20,17,.82)';
    cx.fillRect(q[0] - w / 2, q[1] - 9, w, 17);
    cx.fillStyle = c || '#ece6d6';
    cx.fillText(s, q[0], q[1] + 4);
  }
  /* a flat round marker; z = height of the ground under it */
  function mkDisc(x, y, r, bc, dark, z = 0) {
    const pts = [];
    for (let k = 0; k < 12; k++) {
      const an = (k / 12) * Math.PI * 2;
      pts.push([x + Math.cos(an) * r, y + Math.sin(an) * r]);
    }
    if (!ortho)
      for (let k = 0; k < 12; k++) {
        const p = pts[k],
          q = pts[(k + 1) % 12];
        const n = norm([(p[0] + q[0]) / 2 - x, (p[1] + q[1]) / 2 - y, 0]);
        const c = [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2, z + 0.15];
        if (dot(n, sub(C0.e, c)) <= 0) continue;
        const sh = 0.6 + 0.4 * Math.max(0, dot(n, LV));
        faces.push({
          P: [
            [p[0], p[1], z],
            [q[0], q[1], z],
            [q[0], q[1], z + 0.3],
            [p[0], p[1], z + 0.3],
          ].map(proj),
          d: Math.hypot(...sub(c, C0.e)),
          col: `rgb(${(bc[0] * 0.85 * sh) | 0},${(bc[1] * 0.85 * sh) | 0},${(bc[2] * 0.85 * sh) | 0})`,
          pid: 'm',
          sc: dark ? 'rgba(230,226,214,.7)' : 0,
        });
      }
    faces.push({
      P: pts.map(p => proj([p[0], p[1], z + 0.3])),
      d: ortho ? -1 : Math.hypot(...sub([x, y, z + 0.3], C0.e)) - 0.01,
      col: `rgb(${bc[0]},${bc[1]},${bc[2]})`,
      pid: 'm',
      sc: dark ? 'rgba(230,226,214,.8)' : 'rgba(20,18,14,.6)',
    });
  }
  function ring(x, y, r, c, w, dash, z = 0) {
    const P = [];
    for (let k = 0; k <= 40; k++) {
      const an = (k / 40) * Math.PI * 2;
      P.push(proj([x + Math.cos(an) * r, y + Math.sin(an) * r, z + 0.04]));
    }
    cx.strokeStyle = c;
    cx.lineWidth = w || 1;
    cx.setLineDash(dash || []);
    cx.beginPath();
    P.forEach((q, i) => (i ? cx.lineTo(q[0], q[1]) : cx.moveTo(q[0], q[1])));
    cx.stroke();
    cx.setLineDash([]);
  }
  let UNIT = (() => {
    try {
      return localStorage.getItem('kt-unit') === 'cm' ? 'cm' : 'in';
    } catch (e) {
      return 'in';
    }
  })();
  const CM = () => UNIT === 'cm';
  const fin = v => (Math.round(v * 10) / 10).toFixed(1).replace('.0', '').replace('.', ',') + '"';
  const fcm = v => {
    const c = Math.round(v * 25.4) / 10;
    return (c >= 100 ? String(Math.round(c)) : c.toFixed(1).replace('.0', '')).replace('.', ',') + ' cm';
  };
  const f1 = v => (CM() ? fcm(v) : fin(v));
  const ftk = v => (CM() ? String(Math.round(v * 2.54)) : fin(v));
  const lenTxt = t =>
    CM()
      ? String(t).replace(/(\d+(?:,\d+)?)"\s*×\s*(\d+(?:,\d+)?)"(?:\s*\((\d+)\s*×\s*(\d+)\s*mm\))?/g, (m, a, b, ma, mb) =>
          ma
            ? String(ma / 10).replace('.', ',') + ' × ' + String(mb / 10).replace('.', ',') + ' cm'
            : fcm(+a.replace(',', '.')).replace(' cm', '') + ' × ' + fcm(+b.replace(',', '.')),
        )
      : t;
  const toIn = x => (CM() ? x / 2.54 : x),
    fromIn = x => (CM() ? Math.round(x * 25.4) / 10 : x);
  const cline = () => ((lay().dz || {}).ax === 'y' ? 'y' : 'x');
  function clDist(bb) {
    const [x0, y0, x1, y1] = bb,
      mx = BW() / 2,
      my = BH() / 2;
    return cline() === 'x' ? (x1 < mx ? mx - x1 : x0 > mx ? x0 - mx : 0) : y1 < my ? my - y1 : y0 > my ? y0 - my : 0;
  }
  /* edge names and scale: drawn before all other labels, which then keep clear of them */
  function edges() {
    const bw = BW(),
      bh = BH();
    if (dims) {
      const stp = CM() ? 10 / 2.54 : 6;
      const xs = [];
      for (let x = 0; x <= bw + 0.01; x += stp) xs.push(x);
      if (Math.abs(xs[xs.length - 1] - bw) > ((0.5 * stp) / 6) * (CM() ? 1.6 : 1)) xs.push(bw);
      const ys = [];
      for (let y = stp; y <= bh + 0.01; y += stp) ys.push(y);
      if (Math.abs(ys[ys.length - 1] - bh) > ((0.5 * stp) / 6) * (CM() ? 1.6 : 1)) ys.push(bh);
      const off = ortho ? 0.9 : 1.2;
      xs.forEach(x => {
        seg([x, 0, 0], [x, -0.5, 0], '#d9d3c0');
        tag([x, -off, 0], ftk(x));
      });
      ys.forEach(y => {
        seg([0, y, 0], [-0.5, y, 0], '#d9d3c0');
        tag([-(ortho ? 1.1 : 1.4), y, 0], ftk(y));
      });
      const el = EL() || {};
      if (!ortho) {
        tag([bw / 2, -2.4, 0], f1(bw) + ' · ' + (el.b || 'Edge A'), elFg(el, 'b'), elBg(el, 'b'));
        tag([bw / 2, bh + 1.2, 0], el.t || 'Edge B', elFg(el, 't'), elBg(el, 't'));
        if (el.l) tag([-3.4, bh / 2, 0], el.l, elFg(el, 'l'), elBg(el, 'l'));
        if (el.r) tag([bw + 2, bh / 2, 0], el.r, elFg(el, 'r'), elBg(el, 'r'));
      } else {
        const o = OM();
        const dy = 22 / o.sc;
        vtag([bw / 2, -off - dy, 0], f1(bw) + ' · ' + (el.b || 'Edge A'), o.a, elFg(el, 'b'), elBg(el, 'b'));
        vtag([bw / 2, bh + (0.55 * 22) / o.sc + 0.15, 0], el.t || 'Edge B', o.a, elFg(el, 't'), elBg(el, 't'));
      }
    } else if (!ortho) {
      const el = EL() || {};
      if (el.b) tag([bw / 2, -1.2, 0], el.b, elFg(el, 'b'), elBg(el, 'b'));
      if (el.t) tag([bw / 2, bh + 1.2, 0], el.t, elFg(el, 't'), elBg(el, 't'));
      if (el.l) tag([-1.8, bh / 2, 0], el.l, elFg(el, 'l'), elBg(el, 'l'));
      if (el.r) tag([bw + 1.8, bh / 2, 0], el.r, elFg(el, 'r'), elBg(el, 'r'));
    }
    if (ortho) {
      const el = EL();
      if (el) {
        const o = OM();
        if (!dims) {
          if (el.b) vtag([bw / 2, -14 / o.sc, 0], el.b, o.a, elFg(el, 'b'), elBg(el, 'b'));
          if (el.t) vtag([bw / 2, bh + 14 / o.sc, 0], el.t, o.a, elFg(el, 't'), elBg(el, 't'));
        }
        const lx = (dims ? 50 : 17) / o.sc;
        if (el.l) vtag([-lx, bh / 2, 0], el.l, o.a - Math.PI / 2, elFg(el, 'l'), elBg(el, 'l'));
        if (el.r) vtag([bw + (dims ? 24 : 17) / o.sc, bh / 2, 0], el.r, o.a + Math.PI / 2, elFg(el, 'r'), elBg(el, 'r'));
      }
    }
  }
  function overlay() {
    const bw = BW(),
      bh = BH(),
      p = pieces.find(x => x.id === sel);
    if (p && dims) {
      const [x0, y0, x1, y1] = p.bb,
        hc = '#ff8f86';
      seg([x0, y0 - 0.6, 0.05], [x1, y0 - 0.6, 0.05], hc, 2);
      seg([x0, y0 - 0.9, 0.05], [x0, y0 - 0.3, 0.05], hc, 2);
      seg([x1, y0 - 0.9, 0.05], [x1, y0 - 0.3, 0.05], hc, 2);
      tag([(x0 + x1) / 2, y0 - 1.2, 0.05], f1(x1 - x0), '#fff', 'rgba(150,40,34,.9)');
      seg([x1 + 0.6, y0, 0.05], [x1 + 0.6, y1, 0.05], hc, 2);
      seg([x1 + 0.3, y0, 0.05], [x1 + 0.9, y0, 0.05], hc, 2);
      seg([x1 + 0.3, y1, 0.05], [x1 + 0.9, y1, 0.05], hc, 2);
      tag([x1 + 1.4, (y0 + y1) / 2, 0.05], f1(y1 - y0), '#fff', 'rgba(150,40,34,.9)');
      if (!ortho) {
        seg([x1, y0, 0], [x1, y0, p.top], hc, 2);
        tag([x1, y0, p.top / 2], 'H ' + f1(p.top), '#fff', 'rgba(150,40,34,.9)');
      }
      const ex = x0 < bw - x1 ? [[0, (y0 + y1) / 2], [x0, (y0 + y1) / 2], x0] : [[x1, (y0 + y1) / 2], [bw, (y0 + y1) / 2], bw - x1];
      seg([ex[0][0], ex[0][1], 0.05], [ex[1][0], ex[1][1], 0.05], '#e9d77a', 1.5, [5, 4]);
      tag([(ex[0][0] + ex[1][0]) / 2, ex[0][1], 0.05], f1(ex[2]), '#1a1c19', 'rgba(233,215,122,.95)');
      const ey = y0 < bh - y1 ? [[(x0 + x1) / 2, 0], [(x0 + x1) / 2, y0], y0] : [[(x0 + x1) / 2, y1], [(x0 + x1) / 2, bh], bh - y1];
      seg([ey[0][0], ey[0][1], 0.05], [ey[1][0], ey[1][1], 0.05], '#e9d77a', 1.5, [5, 4]);
      tag([ey[0][0], (ey[0][1] + ey[1][1]) / 2, 0.05], f1(ey[2]), '#1a1c19', 'rgba(233,215,122,.95)');
    }
    if (ED) {
      lay().mk.forEach((m, i) => tag([m.x, m.y, 0.9], 'M' + (i + 1), '#1a1c19', 'rgba(233,215,122,.95)'));
      if (p)
        tag([p.cx, p.cy, p.top + 1.6], 'X ' + p.cx + ' · Y ' + p.cy + (p.ras ? '' : ' · ' + p.r + '°'), '#fff', 'rgba(30,110,140,.95)');
    }
    if (meas && mA) {
      [1, 2, 3, 6].forEach(r => ring(mA[0], mA[1], r, 'rgba(65,169,201,.55)', 1, [4, 4]));
      [1, 2, 3, 6].forEach(r => tag([mA[0] + r, mA[1], 0.05], r + '"', '#cfeaf3', 'rgba(18,20,17,.7)'));
      ring(mA[0], mA[1], 0.25, '#41a9c9', 3);
      if (mB) {
        ring(mB[0], mB[1], 0.25, '#41a9c9', 3);
        seg([mA[0], mA[1], 0.06], [mB[0], mB[1], 0.06], '#41a9c9', 3);
        tag([(mA[0] + mB[0]) / 2, (mA[1] + mB[1]) / 2, 0.06], f1(Math.hypot(mB[0] - mA[0], mB[1] - mA[1])), '#fff', 'rgba(30,110,140,.95)');
      }
    }
  }
  const LV = norm([-0.45, -0.7, 0.85]);
  function shade(m, n, hi, zt) {
    const c = MAT[m] || MAT.stone;
    let k = ortho ? 0.74 + 0.07 * Math.min(4.6, zt || 0) : 0.5 + 0.5 * Math.max(0, dot(n, LV));
    let r = c[0] * k,
      g = c[1] * k,
      b = c[2] * k;
    if (hi) {
      r = r * 0.6 + 224 * 0.4;
      g = g * 0.6 + 72 * 0.4;
      b = b * 0.6 + 62 * 0.4;
    }
    return `rgb(${Math.min(255, r) | 0},${Math.min(255, g) | 0},${Math.min(255, b) | 0})`;
  }
  function boxFaces(b, pid, hi) {
    const { C, z0, z1, m, c, s } = b;
    const P3 = (i, z) => [C[i][0], C[i][1], z];
    const nr = (nx, ny) => [nx * c - ny * s, nx * s + ny * c, 0];
    if (b.f) {
      if (ortho) {
        const top = (Q, m) => faces.push({ P: Q.map(p => proj([p[0], p[1], z1])), d: 1000 - z1, col: hi ? '#e07a68' : vpMapCol(m, z1), pid, ns: m === 'slab' });
        if (b.T) top(b.T, m);
        else b.R.forEach(([x0, y0, x1, y1, w]) => top([[x0, y0], [x1, y0], [x1, y1], [x0, y1]], w));
      } else
        vpFaces(b, C0.e, (f, d) => {
          const P = f.p.map(proj);
          if (P.some(p => p[2] <= 0.1)) return;
          faces.push({ P, H: f.h && f.h.length ? f.h.map(h => h.map(proj)) : null, d, col: shade(f.m, f.s || f.n, hi), D: f.D, q: f.q, pid, ns: f.top || f.q });
        });
      return;
    }
    if (ortho) {
      const P = [0, 1, 2, 3].map(i => proj(P3(i, z1)));
      faces.push({ P, d: 1000 - z1, col: shade(m, [0, 0, 1], hi, z1), pid, ns: b.ras || b.ns, sc: b.ras || b.ns ? 0 : 'rgba(20,18,14,.6)' });
      return;
    }
    const list = [
      [
        [P3(0, z1), P3(1, z1), P3(2, z1), P3(3, z1)],
        [0, 0, 1],
      ],
      [[P3(0, z0), P3(1, z0), P3(1, z1), P3(0, z1)], nr(0, -1)],
      [[P3(2, z0), P3(3, z0), P3(3, z1), P3(2, z1)], nr(0, 1)],
      [[P3(3, z0), P3(0, z0), P3(0, z1), P3(3, z1)], nr(-1, 0)],
      [[P3(1, z0), P3(2, z0), P3(2, z1), P3(1, z1)], nr(1, 0)],
    ];
    list.forEach(([pts, n], k) => {
      if (k && b.sk && b.sk[k - 1]) return;
      const ce = [0, 1, 2].map(i => (pts[0][i] + pts[1][i] + pts[2][i] + pts[3][i]) / 4);
      if (dot(n, sub(C0.e, ce)) <= 0) return;
      const P = pts.map(proj);
      if (P.some(p => p[2] <= 0.1)) return;
      faces.push({ P, d: Math.hypot(...sub(ce, C0.e)), col: shade(m, n, hi), pid, ns: (b.ras || b.ns) && !k });
    });
  }

  /* ---------- equipment, markers and tokens of the players (rules/placing) ---------- */
  /* simple models of the terrain features among the equipment: boxes [x0, y0, z0, x1, y1, z1, material, opacity], y < 0 = side of their player */
  const EQM = {
    razor: [[-1.9, -0.25, 0, 1.9, 0.25, 0.7, 'coil', 0.16], [-2, -0.06, 0, -1.9, 0.06, 0.8, 'bar2'], [1.9, -0.06, 0, 2, 0.06, 0.8, 'bar2']],
    lbar: [[-1.25, -0.25, 0, -0.95, 0.25, 0.12, 'bar2'], [0.95, -0.25, 0, 1.25, 0.25, 0.12, 'bar2'], [-1.5, -0.08, 0.12, 1.5, 0.08, 1.25, 'bar']],
    hbar: [[-1.5, -0.25, 0, 1.5, 0.25, 1.9, 'bar2'], [-1.3, -0.15, 1.9, 1.3, 0.15, 2.25, 'bar']],
    pbar: [[-1.15, -0.125, 0, -0.95, 0.125, 0.1, 'bar2'], [0.95, -0.125, 0, 1.15, 0.125, 0.1, 'bar2'], [-1.4, 0.03, 0.1, 1.4, 0.125, 1.25, 'bar'], [-0.3, -0.08, 0.55, 0.3, 0.03, 0.75, 'lad']],
    ladder: [[-0.5, -0.07, 0, -0.38, 0.07, 3.75, 'lad'], [0.38, -0.07, 0, 0.5, 0.07, 3.75, 'lad']].concat([1, 2, 3, 4, 5, 6, 7, 8].map(i => [-0.38, -0.04, i * 0.42 - 0.04, 0.38, 0.04, i * 0.42 + 0.04, 'lad'])),
  };
  const thingId = (m, M) => (M.obj != null ? 'mk:' + M.obj : 'tmk:' + m.s + '|' + m.k);
  /* outline of its footprint, k inches larger */
  const thingOut = (m, M, k) => {
    const F = plFoot(M, m);
    return F.c ? Array.from({ length: 16 }, (_, i) => [m.x + Math.cos((i * Math.PI) / 8) * (F.r + k), m.y + Math.sin((i * Math.PI) / 8) * (F.r + k)]) : plFoot(Object.assign({}, M, { b: [M.b[0] + 2 * k, M.b[1] + 2 * k, 1] }), m).P;
  };
  function thing({ m, M, act }, late) {
    const z = m.z || 0,
      id = thingId(m, M),
      hot = act || sel === id,
      own = sideRgb(M.obj != null ? null : m.s),
      /* map view: something under an upper floor is drawn on top of it, but pale */
      pale = ortho && plLevels(m.x, m.y).some(l => l > z + 1),
      add = (z0, z1, d, f) => {
        const n0 = faces.length;
        f();
        const o = { a: [1e9, 1e9, z0, -1e9, -1e9, z1] };
        for (let k = n0; k < faces.length; k++) {
          const q = faces[k];
          q.pid = id;
          if (ortho) q.d = d;
          else q.ob = o;
        }
        return o.a;
      },
      box = (a, P) => P.forEach(p => ((a[0] = Math.min(a[0], p[0])), (a[1] = Math.min(a[1], p[1])), (a[3] = Math.max(a[3], p[0])), (a[4] = Math.max(a[4], p[1])))),
      flat = (k, h, col) => {
        const P = thingOut(m, M, k);
        box(
          add(z, z + h, -0.5 - h, () => faces.push({ P: P.map(p => proj([p[0], p[1], z + h])), d: Math.hypot(...sub([m.x, m.y, z + h], C0.e)), col, ns: 1 })),
          P,
        );
      };
    /* a plate in the colour of its player */
    if (hot) flat(0.32, 0.01, 'rgba(255,255,255,.95)');
    flat(0.17, 0.02, `rgba(${own},${pale ? 0.55 : 1})`);
    if (!M.b) {
      const c = [1, 3, 5].map(i => parseInt(M.col.slice(i, i + 2), 16)),
        R = M.R || PLR;
      box(add(z + 0.02, z + 0.32, -1, () => mkDisc(m.x, m.y, R, c, false, z + 0.02)), thingOut(m, M, 0));
      if (pale) faces[faces.length - 1].col = `rgba(${c},.6)`;
    } else {
      const a = ((m.r || 0) * Math.PI) / 180,
        c = Math.cos(a),
        s = Math.sin(a);
      EQM[M.eq].forEach(([x0, y0, z0, x1, y1, z1, mat, o]) => {
        const at = (u, v) => [m.x + u * c - v * s, m.y + u * s + v * c],
          C = plRect(x0, y0, x1, y1).map(p => at(...p)),
          coil = mat === 'coil',
          n0 = faces.length;
        box(add(z + 0.02 + z0, z + 0.02 + z1, -1 - z1 / 10, () => boxFaces({ C, z0: z + 0.02 + z0, z1: z + 0.02 + z1, m: coil ? 'bar' : mat, c, s, ras: coil }, id, false)), C);
        if (o || pale) for (let k = n0; k < faces.length; k++) faces[k].col = faces[k].col.replace('rgb(', 'rgba(').replace(')', `,${o || 0.6})`);
        /* razor wire: loops that lean along the wire */
        if (coil)
          add(z + 0.02 + z0, z + 0.02 + z1, -1.2, () => {
            for (let u = x0 + 0.2; u < x1 - 0.1; u += 0.29) {
              const P = Array.from({ length: 14 }, (_, i) => (i * Math.PI) / 7).map(t => [...at(u + 0.2 * Math.cos(t), y1 * Math.cos(t)), z + 0.02 + ((z0 + z1) / 2) * (1 + Math.sin(t))]);
              faces.push({ P: P.map(proj), d: Math.hypot(...sub([...at(u, 0), z + z1 / 2], C0.e)), col: 'rgba(0,0,0,0)', sc: pale ? 'rgba(222,228,232,.6)' : 'rgba(222,228,232,.95)' });
            }
          });
      });
    }
    /* the area its rule covers */
    if (M.r) {
      const f = () => ring(m.x, m.y, (M.R || PLR) + M.r, M.col, 2, [6, 5], z);
      if (z > 0.3 || ortho) late.push(f);
      else f();
    }
  }
  /* the symbols of the tokens (TSYM) as paths: [filled, outlined] */
  const SYP = {};
  function symPath(k) {
    if (SYP[k] || !TSYM[k]) return SYP[k];
    const F = new Path2D(),
      O = new Path2D();
    (TSYM[k](1, 1).match(/<(path|rect|circle)[^>]*>/g) || []).forEach(t => {
      const a = n => (t.match(new RegExp(' ' + n + '="([^"]*)"')) || [])[1],
        p = new Path2D(a('d') || '');
      if (/^<circle/.test(t)) p.arc(+a('cx'), +a('cy'), +a('r'), 0, 7);
      if (/^<rect/.test(t)) p.rect(+a('x'), +a('y'), +a('width'), +a('height'));
      O.addPath(p);
      if (/currentColor/.test(t)) F.addPath(p);
    });
    return (SYP[k] = [F, O]);
  }
  const TGC = s => (s < 0 ? ['rgba(233,215,122,.95)', '#1a1c19'] : [s ? 'rgba(40,130,165,.95)' : 'rgba(190,56,46,.95)', '#fff']);
  /* symbol of a thing in the colour of its player: on a marker, above a terrain feature */
  function thingSym(o) {
    const { m, M, act } = o,
      id = thingId(m, M),
      z = m.z || 0,
      b = W < 560 ? 16 : 19,
      q = proj([m.x, m.y, z + (M.b ? M.b[2] : 0.32)]),
      P = symPath(M.sym);
    let y = q[1] - b / 2;
    if (M.b) y = labY(q[0] - b / 2, Math.min(...thingOut(m, M, 0.17).map(p => proj([p[0], p[1], z + M.b[2]])[1])) - b - 1, b, b);
    else labs.push([q[0] - b / 2, y, b, b]);
    const x = q[0] - b / 2;
    [cx.fillStyle, cx.strokeStyle] = TGC(m.s);
    cx.fillRect(x, y, b, b);
    cx.fillStyle = cx.strokeStyle;
    if (P) {
      cx.save();
      cx.translate(x + 2, y + 2);
      cx.scale((b - 4) / 24, (b - 4) / 24);
      cx.lineWidth = 2.2;
      cx.lineCap = cx.lineJoin = 'round';
      cx.fill(P[0]);
      cx.stroke(P[1]);
      cx.restore();
    } else {
      cx.font = '700 11px Barlow,sans-serif';
      cx.textAlign = 'center';
      cx.fillText(String(M.sym || M.n).slice(0, 2), q[0], y + b / 2 + 4);
    }
    o.t = [x, y, b];
    mTags.push([x, y, b, b, id]);
    if (!act) dHit.push([...proj([m.x, m.y, z + 0.3]).slice(0, 2), id]);
  }
  /* its name beside the symbol, while there is room; always when it is selected or being placed */
  function thingName({ m, M, act, t }) {
    const id = thingId(m, M),
      on = act || sel === id,
      st = plState(m.s, M),
      s = (W < 560 && !on ? M.sh || M.n : M.n) + (st ? ' · ' + st : ''),
      [x, y, b] = t;
    if (!lbl && !on) return;
    cx.font = `700 ${W < 560 && !on ? 10 : 11.5}px Barlow,sans-serif`;
    cx.textAlign = 'center';
    const w = cx.measureText(s).width + 8,
      X = [x + b, x - w].find(v => v >= 0 && v + w <= W && labFree(v + 1, y, w - 2, b)) ?? (on ? (x + b + w <= W ? x + b : x - w) : null);
    if (X == null) return;
    labs.push([X, y, w, b]);
    const [bg, c] = TGC(m.s);
    cx.fillStyle = bg;
    cx.fillRect(X - 0.5, y, w + 0.5, b);
    cx.fillStyle = c;
    cx.fillText(s, X + w / 2, y + b / 2 + 4);
    if (on) {
      cx.strokeStyle = '#fff';
      cx.lineWidth = 1.5;
      cx.strokeRect(Math.min(x, X), y, w + b, b);
    }
    mTags.push([X, y, w, b, id]);
  }
  /* ---------- placing: the thing follows the finger, the arrows and the height buttons ---------- */
  const plPx = () => proj([PL.x, PL.y, PL.z + (PL.M.wall && !ortho ? 1.6 : 0.1)]);
  /* its handle: the finger can move it without covering it */
  const gripPx = () => {
    const q = plPx(),
      d = q[1] + 54 > H - 22 ? -58 : 54;
    return [Math.max(22, Math.min(W - 22, q[0])), Math.max(22, Math.min(H - 22, q[1] + d))];
  };
  function drawGrip() {
    const q = plPx(),
      g = gripPx();
    cx.strokeStyle = 'rgba(255,255,255,.85)';
    cx.lineWidth = 2;
    cx.setLineDash([3, 3]);
    cx.beginPath();
    cx.moveTo(q[0], q[1]);
    cx.lineTo(g[0], g[1]);
    cx.stroke();
    cx.setLineDash([]);
    cx.beginPath();
    cx.arc(g[0], g[1], 18, 0, Math.PI * 2);
    cx.fillStyle = 'rgba(236,230,214,.95)';
    cx.fill();
    cx.strokeStyle = `rgb(${sideRgb(PL.s < 0 ? null : PL.s)})`;
    cx.lineWidth = 3;
    cx.stroke();
    cx.strokeStyle = '#1a1c19';
    cx.lineWidth = 2;
    cx.beginPath();
    [[0, -1], [1, 0], [0, 1], [-1, 0]].forEach(([x, y]) => {
      cx.moveTo(g[0], g[1]);
      cx.lineTo(g[0] + x * 11, g[1] + y * 11);
      cx.moveTo(g[0] + x * 7 - y * 4, g[1] + y * 7 - x * 4);
      cx.lineTo(g[0] + x * 11, g[1] + y * 11);
      cx.lineTo(g[0] + x * 7 + y * 4, g[1] + y * 7 + x * 4);
    });
    cx.stroke();
  }
  /* under pixel (px, py); tap = the surface that is seen there, otherwise the height stays as long as it can */
  function plMoveTo(px, py, tap) {
    C0 = cam();
    OMc = ortho ? OM() : null;
    const M = PL.M;
    dirty = true;
    if (M.wall) {
      const P = plSnap(0, 0, ortho ? PL.lv : null, (p, R) => {
        const q = proj([p.x, p.y, R.z + (ortho ? 0 : 1.6)]),
          a = (p.r * Math.PI) / 180;
        return Math.hypot(q[0] - px, q[1] - py) + (!ortho && Math.sin(a) * (C0.e[0] - p.x) - Math.cos(a) * (C0.e[1] - p.y) < 0 ? 40 : 0);
      });
      if (P) Object.assign(PL, { x: P.x, y: P.y, z: P.z, r: P.r });
      return;
    }
    let q = null,
      z = 0;
    if (M.b || ortho) {
      q = floorAt(px, py);
      z = PL.lv == null ? 99 : PL.lv;
    } else
      for (const h of (tap ? [] : [PL.z]).concat([...new Set(plGeo().F.map(f => plR2(f.z1)))].sort((a, b) => b - a), 0)) {
        const p = floorAt(px, py, h);
        if (p && (!h || plLevels(p[0], p[1]).some(l => Math.abs(l - h) < 0.02))) {
          q = p;
          z = h;
          break;
        }
      }
    if (q) plXY(q[0], q[1], z);
  }
  /* it stays inside the killzone */
  function plXY(x, y, z) {
    const b = plBox(plFoot(PL.M, Object.assign({}, PL, { x: 0, y: 0 })));
    PL.x = plR2(clamp(x, -b[0], BW() - b[2]));
    PL.y = plR2(clamp(y, -b[1], BH() - b[3]));
    PL.z = plLevel(PL.x, PL.y, z, PL.M);
    dirty = true;
  }
  /* direction on the board, along its edges, that an arrow button means in this view */
  function plDir(k) {
    const a = OM().a,
      f = ortho ? [-Math.sin(a), Math.cos(a)] : cam().f,
      u = Math.abs(f[0]) > Math.abs(f[1]) ? [Math.sign(f[0]), 0] : [0, Math.sign(f[1])];
    return { u, d: [-u[0], -u[1]], r: [u[1], -u[0]], l: [-u[1], u[0]] }[k];
  }
  function plArrow(k) {
    const p = plStep(PL.M, PL, plDir(k), PLst);
    if (PL.M.wall) Object.assign(PL, { x: p.x, y: p.y, z: p.z, r: p.r });
    else plXY(p.x, p.y, PL.lv == null && ortho ? 99 : PL.z);
  }
  /* the heights to choose from at this place */
  function plHeights() {
    const M = PL.M;
    if (M.b && !M.wall) return [];
    const l = M.wall ? [...new Set(plRails().filter(R => R.p.some(p => Math.hypot(p.x - PL.x, p.y - PL.y) < 3)).map(R => R.z))].sort((a, b) => a - b) : plLevels(PL.x, PL.y);
    return l.length > 1 ? l : [];
  }
  /* v = 'player|key'; x.map = in the map view, x.back = return to the step afterwards */
  function place(v, x = {}) {
    const [s, k] = v.split('|'),
      M = plDef(+s, k);
    if (ED || !M || !plMap()) return;
    if (meas) cmd('meas');
    const m = tmkGet(+s, k),
      P = M.obj != null && !mkNow()[M.obj].off ? mkNow()[M.obj] : m && m.x != null ? m : plStart(+s, M) || { x: BW() / 2, y: BH() / 2 };
    PL = { s: +s, k, M, x: P.x, y: P.y, z: P.z || 0, r: P.r || 0, lv: null, back: x.back };
    sel = null;
    if (x.map && !ortho) {
      ortho = true;
      btn();
    }
    dirty = true;
    info();
    /* a view that was moved or zoomed may not show it */
    C0 = cam();
    OMc = ortho ? OM() : null;
    const [px, py] = plPx();
    if (px < 20 || px > W - 20 || py < 20 || py > H - 20) cmd('ctr');
    /* map and panel are both on the screen */
    if (innerWidth <= 980) {
      /* directly below the banner */
      $('kzwrap').style.scrollMarginTop = (getComputedStyle($('top')).position === 'sticky' ? $('top').offsetHeight : 0) + 48 + 'px';
      $('kzwrap').scrollIntoView({ block: 'start' });
    }
    else $('kzplace').scrollIntoView({ block: 'nearest' });
  }

  const OVS = {
    dk: ['rgba(240,234,218,.62)', 1.7, [8, 6]],
    th: ['rgba(240,234,218,.3)', 1, null],
    rd: ['#f06c3c', 1.9, [6, 5]],
    gd: ['rgba(214,214,214,.5)', 1.4, [8, 6]],
    ob: ['#f05a2a', 2.6, null],
    tl: ['#45a9c0', 1.9, null],
    gr: ['#46b85a', 2.4, null],
  };
  const OVB = { rd: 'rgba(222,84,42,.96)', tl: 'rgba(22,112,134,.96)', gr: 'rgba(42,150,64,.96)' };
  function pl(P, c, w, dash, close) {
    const Q = P.map(p => proj([p[0], p[1], 0.03]));
    cx.strokeStyle = c;
    cx.lineWidth = w;
    cx.setLineDash(dash || []);
    cx.beginPath();
    Q.forEach((q, i) => (i ? cx.lineTo(q[0], q[1]) : cx.moveTo(q[0], q[1])));
    if (close) cx.closePath();
    cx.stroke();
    cx.setLineDash([]);
  }
  function disc(x, y, r, fill, stroke, w, dash) {
    const P = [];
    for (let k = 0; k <= 36; k++) {
      const an = (k / 36) * Math.PI * 2;
      P.push(proj([x + Math.cos(an) * r, y + Math.sin(an) * r, 0.05]));
    }
    cx.beginPath();
    P.forEach((q, i) => (i ? cx.lineTo(q[0], q[1]) : cx.moveTo(q[0], q[1])));
    cx.closePath();
    if (fill) {
      cx.fillStyle = fill;
      cx.fill();
    }
    if (stroke) {
      cx.strokeStyle = stroke;
      cx.lineWidth = w || 2;
      cx.setLineDash(dash || []);
      cx.stroke();
      cx.setLineDash([]);
    }
  }
  function arrowHead(a, b, c) {
    const A = proj([a[0], a[1], 0.03]),
      B = proj([b[0], b[1], 0.03]);
    const an = Math.atan2(B[1] - A[1], B[0] - A[0]),
      L = 8;
    cx.fillStyle = c;
    cx.beginPath();
    cx.moveTo(B[0], B[1]);
    cx.lineTo(B[0] - L * Math.cos(an - 0.45), B[1] - L * Math.sin(an - 0.45));
    cx.lineTo(B[0] - L * Math.cos(an + 0.45), B[1] - L * Math.sin(an + 0.45));
    cx.closePath();
    cx.fill();
  }
  function ovGround(O) {
    O.forEach(o => {
      const st = OVS[o[o[0] === 'p' ? 2 : 5]] || OVS.dk;
      if (o[0] === 'l')
        pl(
          [
            [o[1], o[2]],
            [o[3], o[4]],
          ],
          st[0],
          st[1],
          st[2],
        );
      else if (o[0] === 'r')
        pl(
          [
            [o[1], o[2]],
            [o[3], o[2]],
            [o[3], o[4]],
            [o[1], o[4]],
          ],
          st[0],
          st[1] + 0.4,
          null,
          1,
        );
      else if (o[0] === 'p') pl(o[1], st[0], st[1] + 0.3, [7, 5]);
      else if (o[0] === 'a') {
        const r = 0.75,
          dx = o[3] - o[1],
          dy = o[4] - o[2],
          d = Math.hypot(dx, dy),
          ux = dx / d,
          uy = dy / d,
          a = [o[1] + ux * r, o[2] + uy * r],
          b = [o[3] - ux * r, o[4] - uy * r];
        pl([a, b], '#f06c3c', 1.8, [2, 4]);
        arrowHead(a, b, '#f06c3c');
        arrowHead(b, a, '#f06c3c');
      }
    });
  }
  function ovTop(O) {
    O.forEach(o => {
      if (o[0] === 'c') {
        disc(o[1], o[2], 0.62, '#f7f5ef', '#f06c3c', 2.2, o[4] ? [4, 3] : null);
        const q = proj([o[1], o[2], 0.05]);
        cx.font = '700 12px Barlow,sans-serif';
        cx.textAlign = 'center';
        cx.fillStyle = '#d4501f';
        cx.fillText(o[3], q[0], q[1] + 4);
      } else if (o[0] === 'k') {
        disc(o[1], o[2], o[3], '#121416', 'rgba(236,230,214,.5)', 1);
        const q = proj([o[1], o[2], 0.05]);
        cx.font = '700 14px Barlow,sans-serif';
        cx.textAlign = 'center';
        cx.fillStyle = '#fff';
        cx.fillText(o[4], q[0], q[1] + 5);
      } else if (o[0] === 'x') {
        const h = 0.3;
        [
          [
            [o[1] - h, o[2] - h],
            [o[1] + h, o[2] + h],
          ],
          [
            [o[1] - h, o[2] + h],
            [o[1] + h, o[2] - h],
          ],
        ].forEach(([a, b]) => {
          const A = proj([a[0], a[1], 3.3]),
            B = proj([b[0], b[1], 3.3]);
          cx.strokeStyle = 'rgba(240,240,236,.9)';
          cx.lineWidth = 1.6;
          cx.beginPath();
          cx.moveTo(A[0], A[1]);
          cx.lineTo(B[0], B[1]);
          cx.stroke();
        });
      } else if (o[0] === 't') tag([o[1], o[2], 0.05], o[3], '#fff', OVB[o[4]] || OVB.rd);
    });
  }
  function vtag(p, s, ang, c, bg) {
    const q = proj(p);
    cx.save();
    cx.translate(q[0], q[1]);
    /* never upside down */
    cx.rotate(Math.cos(ang) < -1e-6 ? ang + Math.PI : ang);
    cx.font = '600 12px Barlow,sans-serif';
    cx.textAlign = 'center';
    const w = cx.measureText(s).width + 8;
    cx.fillStyle = bg || 'rgba(18,20,17,.82)';
    cx.fillRect(-w / 2, -9, w, 17);
    cx.fillStyle = c || '#ece6d6';
    cx.fillText(s, 0, 4);
    cx.restore();
  }
  function draw() {
    if (!cv.isConnected || $('p-kz').hidden) return;
    C0 = cam();
    OMc = ortho ? OM() : null;
    cx.setTransform(dpr, 0, 0, dpr, 0, 0);
    cx.clearRect(0, 0, W, H);
    labNew();
    const L = lay(),
      bw = BW(),
      bh = BH(),
      dz = L.dz || { ax: 'x', d: 4 },
      lo = ED ? null : lowSide(L, dzNow()),
      ca = sideRgb(lo),
      cb = sideRgb(lo == null ? null : 1 - lo),
      d = +dz.d || 3,
      zone = (x0, y0, x1, y1, z, c) => poly([[x0, y0, z], [x1, y0, z], [x1, y1, z], [x0, y1, z]].map(proj), c);
    poly(
      [
        [0, 0, 0],
        [bw, 0, 0],
        [bw, bh, 0],
        [0, bh, 0],
      ].map(proj),
      '#4a4637',
      '#2b281f',
    );
    if (L.zn) {
      const pal = nemZn();
      L.zn.forEach(z => pal[z[4]] && zone(z[0], z[1], z[2], z[3], 0.01, pal[z[4]]));
    } else if (!L.empty) {
      const y = dz.ax === 'y';
      [
        [ca, y ? [0, 0, bw, bh / 2] : [0, 0, bw / 2, bh], y ? [0, 0, bw, d] : [0, 0, d, bh]],
        [cb, y ? [0, bh / 2, bw, bh] : [bw / 2, 0, bw, bh], y ? [0, bh - d, bw, bh] : [bw - d, 0, bw, bh]],
      ].forEach(([c, terr, dzo]) => {
        zone(...terr, 0.005, `rgba(${c},${ZNA.terr})`);
        zone(...dzo, 0.01, `rgba(${c},${ZNA.dzOn})`);
      });
    }
    cx.strokeStyle = 'rgba(255,255,255,' + (ED ? 0.14 : 0.06) + ')';
    cx.lineWidth = 1;
    cx.beginPath();
    for (let x = 2; x < bw; x += 2) {
      const a = proj([x, 0, 0]),
        b = proj([x, bh, 0]);
      cx.moveTo(a[0], a[1]);
      cx.lineTo(b[0], b[1]);
    }
    for (let y = 2; y < bh; y += 2) {
      const a = proj([0, y, 0]),
        b = proj([bw, y, 0]);
      cx.moveTo(a[0], a[1]);
      cx.lineTo(b[0], b[1]);
    }
    cx.stroke();
    if (L.ov) ovGround(L.ov);
    else if (!L.empty) {
      cx.setLineDash([6, 6]);
      cx.strokeStyle = 'rgba(236,230,214,.35)';
      cx.beginPath();
      const ce =
        cline() === 'x'
          ? [
              [bw / 2, 0],
              [bw / 2, bh],
            ]
          : [
              [0, bh / 2],
              [bw, bh / 2],
            ];
      let a = proj([ce[0][0], ce[0][1], 0.02]),
        b = proj([ce[1][0], ce[1][1], 0.02]);
      cx.moveTo(a[0], a[1]);
      cx.lineTo(b[0], b[1]);
      cx.stroke();
      cx.setLineDash([]);
    }
    faces = [];
    pieces.forEach(p =>
      p.boxes.forEach(bx => {
        const n0 = faces.length;
        boxFaces(bx, p.id, sel === p.id);
        const xs = bx.C.map(c => c[0]),
          ys = bx.C.map(c => c[1]);
        obTag(faces, n0, [Math.min(...xs), Math.min(...ys), bx.z0, Math.max(...xs), Math.max(...ys), bx.zs ? bx.zs[1] : bx.z1]);
      }),
    );
    const late = [],
      act = o => PL && PL.s === o.m.s && PL.k === o.m.k,
      things = ED ? [] : (mk ? tmkOn().filter(o => o.M.obj == null && !act(o)) : []).concat(PL ? [{ m: PL, M: PL.M, act: 1 }] : []),
      marks = (ED ? L.mk.map((m, i) => ({ i, n: 'Objective ' + (i + 1), x: m.x, y: m.y, z: 0 })) : mk ? mkNow() : []).filter(m => !m.off && !(PL && PL.M.obj === m.i));
    marks.forEach(({ x, y, z, i: mi }) => {
        const r = 0.79,
          n0 = faces.length,
          ms = !ED && mksGet(mi);
        if (ms && ms.o != null)
          ring(x, y, r + 0.28, ms.o ? 'rgba(65,169,201,.95)' : 'rgba(224,72,62,.95)', 4, ms.st === 'con' ? [6, 4] : null, z);
        else ring(x, y, r + 0.22, 'rgba(255,248,220,.75)', 2, null, z);
        mkDisc(x, y, r, [233, 215, 122], false, z);
        for (let k = n0; k < faces.length; k++) faces[k].pid = 'mk:' + mi;
        obTag(faces, n0, [x - r, y - r, z, x + r, y + r, z + 0.3]);
    });
    things.forEach(o => thing(o, late));
    if (ortho)
      pieces.forEach(p => {
        if (!p.fix) return;
        p.boxes.forEach(b => {
          b.R.forEach(([x0, y0, x1, y1, m]) => {
            if (m === 'gate') faces.push({ P: [[x0, y0], [x1, y0], [x1, y1], [x0, y1]].map(c => proj([c[0], c[1], 9])), d: -0.5, col: vpMapCol(m), pid: p.id, sc: 'rgba(20,18,14,.8)' });
          });
        });
      });
    faces = dSort(faces, ortho ? [BW() / 2, BH() / 2, 1e6] : C0.e);
    const FO = FOC();
  vpDraw(cx, faces, f => {
    poly(f.P, f.col, f.sc || (f.ns ? f.col : 'rgba(20,18,14,.55)'), f.H);
    if (f.D) vpPaint(cx, f.D, proj, FO, f.col);
  });
    late.forEach(f => f());
    if (L.ov) ovTop(L.ov);
    dTags = [];
    mTags = [];
    edges();
    dHit = [];
    things.forEach(thingSym);
    if (lbl && !ED) {
      pieces.forEach(p =>
        (p.doors || []).forEach((d, i) => {
          const s = d.k === 'h' ? 'Hatch' : d.k === 'b' ? 'Breach' : 'Door';
          const q = proj([d.x, d.y, d.k === 'd' ? 2.3 : 2.9]);
          cx.font = '600 11px Barlow,sans-serif';
          cx.textAlign = 'center';
          const w = cx.measureText(s).width + 8,
            on = sel === 'door:' + p.id + ':' + i,
            y = labY(q[0] - w / 2, q[1] - 8, w, 15);
          cx.fillStyle = on ? 'rgba(150,40,34,.95)' : 'rgba(70,58,46,.92)';
          cx.fillRect(q[0] - w / 2, y, w, 15);
          cx.strokeStyle = '#d9b77a';
          cx.lineWidth = 1;
          cx.strokeRect(q[0] - w / 2 + 0.5, y + 0.5, w - 1, 14);
          cx.fillStyle = '#f3e6c8';
          cx.fillText(s, q[0], y + 11);
          dTags.push([q[0] - w / 2, y, w, 15, 'door:' + p.id + ':' + i]);
          dHit.push([q[0], y + 8, 'door:' + p.id + ':' + i]);
        }),
      );
    }
    if (!ED)
      pieces.forEach(p =>
        (p.doors || []).forEach((d, i) => {
          const id = 'door:' + p.id + ':' + i;
          dHit.push([...proj([d.x, d.y, ortho ? 0 : 1]).slice(0, 2), id]);
        }),
      );
    if ((lbl || sel) && !ED)
      marks.forEach(m => {
        const i = m.i,
          st = mksTxt(i);
        const s = m.n + (st ? ' · ' + st : '');
        const q = proj([m.x, m.y, m.z + 0.95]);
        cx.font = '700 11.5px Barlow,sans-serif';
        cx.textAlign = 'center';
        const w = cx.measureText(s).width + 10,
          ms = mksGet(i),
          on = sel === 'mk:' + i,
          y = labY(q[0] - w / 2, q[1] - 9, w, 17);
        cx.fillStyle =
          ms && ms.o != null
            ? ms.o
              ? 'rgba(40,130,165,.95)'
              : 'rgba(190,56,46,.95)'
            : on
              ? 'rgba(150,40,34,.95)'
              : 'rgba(233,215,122,.95)';
        cx.fillRect(q[0] - w / 2, y, w, 17);
        cx.fillStyle = (ms && ms.o != null) || on ? '#fff' : '#1a1c19';
        cx.fillText(s, q[0], y + 13);
        mTags.push([q[0] - w / 2, y, w, 17, 'mk:' + i]);
      });
    if (lbl) {
      cx.font = '600 13px Barlow,sans-serif';
      cx.textAlign = 'center';
      /* top-down view: names only while they fit beside each other (zoom in on a phone), otherwise the letters */
      const o0 = proj([0, 0, 0]),
        o1 = proj([1, 0, 0]),
        room = !ortho || Math.hypot(o1[0] - o0[0], o1[1] - o0[1]) >= 12;
      pieces.forEach(p => {
        const isSel = sel === p.id;
        let n;
        if (!p.ras) {
          if (!BIG.has(p.type) && !isSel && !ED) return;
          n = DESC[p.type][0];
        } else {
          const big = BIG.has(p.type);
          if (!p.lb && !isSel) return;
          n = (big && room) || isSel ? (p.lb ? p.lb + ' · ' : '') + (DESC[p.type] || ['?'])[0].replace(/ B$/, '') : p.lb;
        }
        const q = proj([p.cx, p.cy, p.top + 0.6]);
        let w = cx.measureText(n).width + 10;
        /* no room for the name: the letter alone */
        if (p.lb && n !== p.lb && !isSel && !labFree(q[0] - w / 2, q[1] - 15, w, 19)) w = cx.measureText((n = p.lb)).width + 10;
        const y = labY(q[0] - w / 2, q[1] - 15, w, 19);
        cx.fillStyle = 'rgba(18,20,17,.78)';
        cx.fillRect(q[0] - w / 2, y, w, 19);
        cx.fillStyle = isSel ? '#ff8f86' : '#ece6d6';
        cx.fillText(n, q[0], y + 14);
      });
    }
    things.forEach(thingName);
    overlay();
    if (PL) drawGrip();
    if (L.empty && !ED) {
      const msg = mapNone() ? 'Own terrain, no map' : 'No map selected yet';
      cx.fillStyle = 'rgba(18,20,17,.8)';
      cx.font = '600 18px Barlow,sans-serif';
      const w = cx.measureText(msg).width + 24;
      cx.fillRect(W / 2 - w / 2, H / 2 - 18, w, 34);
      cx.fillStyle = '#ece6d6';
      cx.textAlign = 'center';
      cx.fillText(msg, W / 2, H / 2 + 5);
    }
    /* what a tap or a drag does now; nothing else is written on the map */
    const lg = ED ? 'Editing: ' + layName(ED.id) + ' · drag terrain and markers' : meas ? 'Measure: tap two points on the floor' : '';
    $('kzleg').textContent = lg;
    $('kzleg').hidden = !lg;
  }
  function poly(P, fill, stroke, H) {
    cx.beginPath();
    (H ? [P, ...H] : [P]).forEach(Q => {
      cx.moveTo(Q[0][0], Q[0][1]);
      for (let i = 1; i < Q.length; i++) cx.lineTo(Q[i][0], Q[i][1]);
      cx.closePath();
    });
    cx.fillStyle = fill;
    cx.fill('evenodd');
    if (stroke) {
      cx.strokeStyle = stroke;
      cx.lineWidth = 1;
      cx.stroke();
    }
  }
  function inPoly(x, y, P) {
    let c = false;
    for (let i = 0, j = P.length - 1; i < P.length; j = i++) {
      if (P[i][1] > y !== P[j][1] > y && x < ((P[j][0] - P[i][0]) * (y - P[i][1])) / (P[j][1] - P[i][1]) + P[i][0]) c = !c;
    }
    return c;
  }
  function pick(x, y) {
    for (const t of dTags.concat(mTags)) if (x >= t[0] && x <= t[0] + t[2] && y >= t[1] && y <= t[1] + t[3]) return t[4];
    const near = doorNear(dHit, x, y);
    if (near) return near;
    for (let i = faces.length - 1; i >= 0; i--) {
      if (faces[i].pid !== 'm' && inPoly(x, y, faces[i].P)) return faces[i].pid;
    }
    return null;
  }
  function resize() {
    const r = cv.getBoundingClientRect();
    if (!r.width) return;
    dpr = Math.min(2, window.devicePixelRatio || 1) * (VPLOD.min ? 0.5 : 1);
    W = r.width;
    H = r.height;
    cv.width = W * dpr;
    cv.height = H * dpr;
    dirty = true;
  }
  const speed = vpSpeed();
  function loop(ts) {
    const dt = Math.min(100, ts - (last || ts));
    last = ts;
    idle += dt;
    if (spin && !ortho && !meas && !ED && idle > 2500 && !drag) {
      tYaw += dt * 0.00012;
    }
    const k = ease(0.15, dt);
    const dy = tYaw - yaw,
      dp = tPitch - pitch,
      dd = tDist - dist;
    if (Math.abs(dy) + Math.abs(dp) + Math.abs(dd) * 0.1 > 6e-4) {
      yaw += dy * k;
      pitch += dp * k;
      dist += dd * k;
      dirty = true;
    }
    if (Math.abs(tPN[0] - PN[0]) + Math.abs(tPN[1] - PN[1]) > 6e-3) {
      PN[0] += (tPN[0] - PN[0]) * k;
      PN[1] += (tPN[1] - PN[1]) * k;
      dirty = true;
    }
    if (ortho && MV.step(ease(0.25, dt))) dirty = true;
    if (speed(ts, dirty && !ortho)) resize();
    if (dirty) {
      dirty = false;
      draw();
    }
    requestAnimationFrame(loop);
  }
  const snap = v => Math.round(v * 4) / 4,
    clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  let drag = null,
    pts = new Map(),
    pinch = 0;
  const relXY = ([x, y]) => {
    const r = cv.getBoundingClientRect();
    return [x - r.left, y - r.top];
  };
  const rel = e => relXY([e.clientX, e.clientY]);
  const ubtn = () => {
    const b = $('kzunit');
    if (b) {
      b.textContent = 'Unit: ' + (CM() ? 'cm' : 'inches');
      b.classList.toggle('on', CM());
    }
  };
  const btn = () => {
    ubtn();
    $('kzmap').classList.toggle('on', ortho);
    $('kz3d').classList.toggle('on', !ortho);
    $('kzspin').textContent = 'Rotation: ' + (spin ? 'on' : 'off');
    $('kzspin').hidden = ortho;
    const pb = $('kzpan');
    if (pb) {
      pb.textContent = 'Move: ' + (panM ? 'on' : 'off');
      pb.classList.toggle('on', panM);
      pb.hidden = ortho;
    }
    const cb2 = $('kzctr');
    if (cb2) cb2.textContent = 'Recenter';
  };
  fingerGuard(cv, pts, () => {
    drag = null;
    dragE = null;
    dragP = null;
    pm = null;
    pinch = 0;
    MV.end();
  });
  /* 3D: zoom by f; the ground under pixel (x, y) stays where it is */
  const zoom3 = (f, x = W / 2, y = H / 2) => {
    const d = tDist;
    tDist = clamp(d / f, 8, 70);
    const q = ((1 - tDist / d) * d) / dist;
    panBy((W / 2 - x) * q, (H / 2 - y) * q);
  };
  cv.addEventListener('pointerdown', e => {
    pts.set(e.pointerId, [e.clientX, e.clientY]);
    drag = { x: e.clientX, y: e.clientY, mv: 0 };
    idle = 0;
    dragE = null;
    dragP = null;
    if (pts.size === 2) {
      const [a, b] = [...pts.values()];
      pinch = Math.hypot(a[0] - b[0], a[1] - b[1]);
      return;
    }
    if (PL) {
      /* on the thing or its handle: the finger drags it and keeps its distance from it */
      const [sx, sy] = rel(e);
      C0 = cam();
      OMc = ortho ? OM() : null;
      const q = plPx(),
        g = gripPx(),
        grip = Math.hypot(sx - g[0], sy - g[1]) < 30;
      if (grip || Math.hypot(sx - q[0], sy - q[1]) < 24 || inPoly(sx, sy, thingOut(PL, PL.M, 0.3).map(p => proj([p[0], p[1], PL.z])))) dragP = { x: sx - q[0], y: sy - q[1], grip };
      return;
    }
    if (ED) {
      const [sx, sy] = rel(e);
      C0 = cam();
      OMc = ortho ? OM() : null;
      const mi = ED.lay.mk.findIndex(m => {
        const q = proj([m.x, m.y, 0.3]);
        return Math.hypot(q[0] - sx, q[1] - sy) < 16;
      });
      if (mi >= 0) {
        dragE = { m: mi };
        return;
      }
      const id = pick(sx, sy);
      if (id) {
        const f = floorAt(sx, sy);
        const q = ED.lay.p.find(p => p.id === id);
        if (f && q) {
          dragE = { p: id, off: [f[0] - q.x, f[1] - q.y] };
          sel = id;
          dirty = true;
        }
      }
    }
  });
  cv.addEventListener('pointermove', e => {
    if (!pts.has(e.pointerId)) return;
    pts.set(e.pointerId, [e.clientX, e.clientY]);
    idle = 0;
    if (pts.size === 2) {
      const [a, b] = [...pts.values()];
      const d = Math.hypot(a[0] - b[0], a[1] - b[1]);
      if (ortho) MV.fingers(...[a, b].map(relXY));
      else if (pinch) zoom3(d / pinch, ...relXY([(a[0] + b[0]) / 2, (a[1] + b[1]) / 2]));
      pinch = d;
      const mx = (a[0] + b[0]) / 2,
        my = (a[1] + b[1]) / 2;
      if (pm && !ortho) panBy(mx - pm[0], my - pm[1]);
      pm = [mx, my];
      if (drag) drag.mv = 99;
      dragE = null;
      return;
    }
    if (!drag) return;
    const dx = e.clientX - drag.x,
      dy = e.clientY - drag.y;
    drag.mv += Math.abs(dx) + Math.abs(dy);
    drag.x = e.clientX;
    drag.y = e.clientY;
    if (dragP) {
      if (drag.mv < 4) return;
      const [sx, sy] = rel(e);
      plMoveTo(sx - dragP.x, sy - dragP.y);
      plLive();
      return;
    }
    if (dragE) {
      const [sx, sy] = rel(e);
      const f = floorAt(sx, sy);
      if (!f) return;
      const bw = BW(),
        bh = BH();
      if (dragE.m != null) {
        const m = ED.lay.mk[dragE.m];
        m.x = clamp(snap(f[0]), 0, bw);
        m.y = clamp(snap(f[1]), 0, bh);
      } else {
        const q = ED.lay.p.find(p => p.id === dragE.p);
        movePiece(
          q,
          clamp(ED.lay.g ? f[0] - dragE.off[0] : snap(f[0] - dragE.off[0]), 0, bw),
          clamp(ED.lay.g ? f[1] - dragE.off[1] : snap(f[1] - dragE.off[1]), 0, bh),
        );
      }
      build();
      return;
    }
    if (ortho) {
      if (drag.mv < 6) return;
      if (e.shiftKey || e.buttons & 6) MV.turn(dx * 0.008);
      else MV.move(dx, dy);
      return;
    }
    if (panM || e.shiftKey || e.buttons & 6) {
      panBy(dx, dy);
      return;
    }
    tYaw -= dx * 0.008;
    tPitch = Math.max(0.18, Math.min(1.5, tPitch + dy * 0.006));
  });
  function panBy(dx, dy) {
    const C = cam(),
      s = dist / FOC(),
      l = (Math.hypot(C.f[0], C.f[1]) || 1) * Math.max(0.4, Math.sin(pitch)),
      fx = C.f[0] / l,
      fy = C.f[1] / l,
      bw = BW(),
      bh = BH();
    tPN[0] = clamp(tPN[0] - C.r[0] * dx * s + fx * dy * s, -bw / 2, bw / 2);
    tPN[1] = clamp(tPN[1] - C.r[1] * dx * s + fy * dy * s, -bh / 2, bh / 2);
    idle = 0;
  }
  cv.addEventListener('contextmenu', e => e.preventDefault());
  /* the rule box of a door. It opens with the click that follows the tap: opened earlier, that click would land on the box and close it */
  function popDoor(id) {
    let t = 0;
    const go = () => {
      clearTimeout(t);
      cv.removeEventListener('click', go);
      showInfo('vdr|' + id);
    };
    cv.addEventListener('click', go);
    t = setTimeout(go, 400);
  }
  const up = e => {
    const was = dragE;
    dragE = null;
    if (was) {
      if (drag && drag.mv < 6 && was.p) {
        sel = was.p;
      }
      info();
      pts.delete(e.pointerId);
      if (!pts.size) {
        drag = null;
        pinch = 0;
      }
      dirty = true;
      return;
    }
    if (PL && drag && (dragP || drag.mv < 6) && pts.size === 1) {
      /* a tap: it jumps there */
      if (drag.mv < 6 && !(dragP && dragP.grip)) plMoveTo(...rel(e), true);
      dragP = null;
      info();
      pts.delete(e.pointerId);
      drag = null;
      pinch = 0;
      return;
    }
    if (meas && drag && drag.mv < 6 && pts.size === 1) {
      const [sx, sy] = rel(e);
      const q = floorAt(sx, sy);
      if (q) {
        q[0] = clamp(q[0], 0, BW());
        q[1] = clamp(q[1], 0, BH());
        if (!mA || mB) {
          mA = q;
          mB = null;
        } else mB = q;
        dirty = true;
        info();
      }
      pts.delete(e.pointerId);
      if (!pts.size) {
        drag = null;
        pinch = 0;
      }
      return;
    }
    if (drag && drag.mv < 6 && pts.size === 1) {
      const [sx, sy] = rel(e);
      const id = pick(sx, sy);
      const door = /^door:/.test(id || '');
      sel = id === sel && !ED && !door ? null : id;
      dirty = true;
      info();
      if (door) popDoor(id);
    }
    pts.delete(e.pointerId);
    if (!pts.size) {
      drag = null;
      pinch = 0;
    } else if (drag) [drag.x, drag.y] = [...pts.values()][0]; // the finger that stays goes on from where it is
  };
  cv.addEventListener('pointerup', e => {
    pm = null;
    if (ortho) MV.end();
    up(e);
  });
  cv.addEventListener('pointercancel', e => {
    pm = null;
    if (ortho) MV.end();
    pts.delete(e.pointerId);
    drag = null;
    dragE = null;
    dragP = null;
  });
  addEventListener('keydown', e => {
    const k = { ArrowUp: 'u', ArrowDown: 'd', ArrowLeft: 'l', ArrowRight: 'r' }[e.key];
    if (!k || !PL || S.tab !== 'kz' || $('p-kz').hidden || !$('info').hidden || /^(INPUT|SELECT|TEXTAREA)$/.test((document.activeElement || {}).tagName)) return;
    e.preventDefault();
    cmd('pl-mv', { dataset: { v: k } });
  });
  cv.addEventListener(
    'wheel',
    e => {
      e.preventDefault();
      idle = 0;
      if (ortho) {
        MV.zoom(1 - Math.sign(e.deltaY) * 0.12, ...rel(e));
        return;
      }
      zoom3(1 - Math.sign(e.deltaY) * 0.08, ...rel(e));
    },
    { passive: false },
  );
  const num = (ke, v, st, mn, mx, extra) =>
    `<input type="number" data-ke="${ke}" value="${v}" step="${st}" min="${mn}" max="${mx}" style="width:84px" ${extra || ''}>`;
  const numL = (ke, v, st, mn, mx) =>
    CM() ? num(ke, fromIn(v), 0.1, Math.floor(mn * 2.54), Math.ceil(mx * 2.54 * 10) / 10, 'data-cm="1"') : num(ke, v, st, mn, mx);
  const uS = () => (CM() ? ' cm' : '"');
  const dname = q => (DESC[q.t] || ['Terrain'])[0];
  /* layouts that can be edited: the maps of this game, and own ones */
  const edSlots = () => laySlots(S.cfg.kz).filter(x => (x[2] === 'eigen' ? !nem() : mapFits(x[0])));
  function editHtml() {
    const L = ED.lay,
      q = L.p.find(p => p.id === sel),
      slots = edSlots(),
      bw = BW(),
      bh = BH();
    return `<h3>Edit layout</h3>
  <label class="f">Save slot<select data-ke="slot">${slots.map(s => `<option value="${s[0]}" ${s[0] === ED.id ? 'selected' : ''}>${esc(s[1])}${layTag(s[0])}</option>`).join('')}</select></label>
  ${L.g ? '<p class="hint">This map comes from the map image. You can move pieces, rotate them in 90° steps or leave them out, e.g. if your table differs slightly. “Load official map” restores the original.</p>' : ''}
  <p class="hint">Tap and drag terrain or markers, or enter the values. X runs from 0 to ${f1(bw)} from the left edge, Y from 0 to ${f1(bh)} from edge A. ${CM() ? 'One grid square is 2" (5.08 cm); dragging uses 0.25" steps (6.35 mm). Values in cm.' : 'One grid square is 2"; dragging uses 0.25" steps.'} In the map view you work like on the map.</p>
  <div class="box"><h3>${q ? esc(dname(q)) : 'Select terrain'}</h3>${
    q
      ? `<div class="row"><label class="ckl">X ${numL('px', q.x, 0.25, 0, bw)}${uS()}</label><label class="ckl">Y ${numL('py', q.y, 0.25, 0, bh)}${uS()}</label>${L.g ? '' : `<label class="ckl">Angle ${num('pr', q.r || 0, 15, -360, 360)}°</label>`}</div>
   <div class="row" style="margin-top:6px">${L.g ? '<button data-kz="ed-rot" data-v="-90">↺ 90°</button><button data-kz="ed-rot" data-v="90">↻ 90°</button><button data-kz="ed-rot" data-v="180">180°</button>' : '<button data-kz="ed-rot" data-v="-15">↺ 15°</button><button data-kz="ed-rot" data-v="15">↻ 15°</button><button data-kz="ed-rot" data-v="90">↻ 90°</button>'}<button data-kz="ed-hide">${q.h ? 'Reinstate' : 'Not used'}</button></div>`
      : '<p class="hint">Tap a terrain feature in the model or in the list.</p>'
  }
   <div class="wr" style="margin-top:8px">${L.p
     .map(p => {
       const same = L.p.filter(x => x.t === p.t);
       const nr = same.length > 1 ? ' ' + (same.indexOf(p) + 1) : '';
       const lb = p.lb != null ? p.lb : p.id;
       return `<button data-kz="ed-sel" data-v="${esc(p.id)}" class="${p.id === sel ? 'on' : ''}" style="${p.h ? 'opacity:.45;text-decoration:line-through' : ''}">${L.g && lb ? esc(lb) + ' · ' : ''}${esc(dname(p))}${L.g && lb ? '' : nr}</button>`;
     })
     .join('')}</div></div>
  <div class="box"><h3>Drop zones</h3><div class="row"><label class="ckl">At the <select data-ke="dzax" style="width:auto"><option value="x" ${L.dz.ax === 'x' ? 'selected' : ''}>short edges (${f1(bh)})</option><option value="y" ${L.dz.ax === 'y' ? 'selected' : ''}>long edges (${f1(bw)})</option></select></label>
   <label class="ckl">Depth ${numL('dzd', L.dz.d, 0.5, 1, 11)}${uS()}</label></div></div>
  <div class="box"><h3>Objective markers (${L.mk.length})</h3>${L.mk.map((m, i) => `<div class="row" style="margin:4px 0"><b class="sm" style="min-width:28px">M${i + 1}</b><label class="ckl">X ${numL('mx-' + i, m.x, 0.25, 0, bw)}${uS()}</label><label class="ckl">Y ${numL('my-' + i, m.y, 0.25, 0, bh)}${uS()}</label><button data-kz="ed-delm" data-v="${i}" aria-label="Remove marker" style="min-height:36px;padding:0 10px">✕</button></div>`).join('')}<button data-kz="ed-addm">+ Marker</button></div>
  <div class="row"><button class="pri" data-kz="ed-save">Save</button><button data-kz="ed-cancel">Cancel</button>${offLay(ED.id) ? '<button data-kz="ed-off">Load official map</button>' : ''}</div>
  ${ED.msg ? `<p class="hint">${esc(ED.msg)}</p>` : ''}`;
  }
  /* while it is dragged only the conditions are written anew */
  const plLive = () => {
    const e = $('plhint');
    if (!e || !PL) return;
    e.innerHTML = plHints(PL);
    $('plok').textContent = plOkTxt(PL);
  };
  function kzSelInfo(id) {
    const a = id.split(':');
    const back = `<p class="sm"><button data-kz="desel" style="min-height:36px">Close</button></p>`;
    if (a[0] === 'tmk') return plSelHtml(a[1]) + back;
    if (a[0] === 'mk') {
      const i = +a[1],
        m = mkNow()[i];
      if (!m) return back;
      const G = g(),
        st = mksTxt(i);
      return `<h3>${esc(m.n)}</h3><p class="sm">X ${f1(m.x)} · Y ${f1(m.y)} · 40 mm marker (radius about 0.8")${st ? ' · <b>' + esc(st) + '</b>' : ''}</p><ul class="sm"><li>An operative contests a marker if the marker is within its control range (1").</li><li>A player controls it if the total APL of their operatives contesting it is greater than the opponent's.</li><li>Crit Op: ${esc(S.cfg.crit || '—')}${S.cfg.crit ? ' – ' + 'see the scoring tab for its rules.' : ''}</li></ul>${G ? mksRow(i) + `<p class="hint">Change who holds it and its state; the map shows the player's colour.</p>` : `<p class="hint">During a game you can set here who holds the marker and its state (secured, looted …).</p>`}${plDef(-1, 'obj' + i) ? `<p><button data-kz="tmk-put" data-v="-1|obj${i}">Move it</button></p>` : ''}${back}`;
    }
    const D = doorInfo(id);
    return D ? `<h3>${esc(D.t)}</h3><p class="sm">${D.s}</p>${D.h}${back}` : back;
  }
  /* rules of a door, hatchway or breach point; id = door:<piece>:<number> */
  function doorInfo(id) {
    const a = id.split(':'),
      p = pieces.find(x => x.id === a[1]),
      d = p && p.doors && p.doors[+a[2]];
    if (!d) return null;
    if (d.k === 'h' || d.k === 'b') {
      const D = DESC[d.k === 'h' ? 'ghatch' : 'gbreach'];
      return { t: D[0], s: 'Terrain', h: `<ul class="rl">${D[1].map(x => `<li>${esc(x)}</li>`).join('')}</ul>` };
    }
    return {
      t: 'Door',
      s: esc((p.lb ? p.lb + ' · ' : '') + (DESC[p.type] || ['?'])[0].replace(/ B$/, '') + ' · Terrain'),
      h: `${S.cfg.kz === 'volkus' ? vdoorHtml() : '<ul class="rl"><li>Accessible and Heavy terrain.</li></ul>'}<p class="hint isrc">${lnk('the-rules/killzones/', 'Full text on Wahapedia')}</p>`,
    };
  }
  function info() {
    const el = $('kzinfo');
    const kz = KZ[S.cfg.kz];
    const bw = BW(),
      bh = BH();
    /* it no longer exists (undo, new game) */
    if (PL && (!(PL.M = plDef(PL.s, PL.k)) || !plMap())) PL = null;
    $('kzplace').hidden = !PL;
    el.hidden = !!PL;
    if ($('p-kz').classList.toggle('pl-on', !!PL) !== !!info.pl) {
      info.pl = !!PL;
      resize();
    }
    if (ED) {
      el.innerHTML = editHtml();
      return;
    }
    if (PL) {
      $('kzplace').innerHTML = plPanel(PL, plHeights(), PLst);
      return;
    }
    if (meas) {
      const dd = mA && mB ? Math.hypot(mB[0] - mA[0], mB[1] - mA[1]) : null;
      el.innerHTML = `<h3>Measure</h3><p class="sm">Tap point A and then point B on the board. A third tap starts a new measurement. The rings around A show 1", 2", 3" and 6". Measurements are horizontal on the floor.</p>${
        dd != null
          ? `<p style="font-family:var(--hd);font-size:34px;margin:4px 0">${f1(dd)}</p>${CM() ? `<p class="hint" style="margin-top:-2px">= ${fin(dd)} · rules distances stay in inches</p>` : ''}<div class="row">${[
              [1, 'Control range'],
              [2, '2"'],
              [3, 'Dash'],
              [6, '6"'],
            ]
              .map(
                ([v, l]) =>
                  `<span class="chip" style="${dd <= v ? 'border-color:var(--ok);color:var(--ok)' : ''}">${dd <= v ? '✓' : '✗'} ≤${v}" ${l !== v + '"' ? l : ''}</span>`,
              )
              .join('')}</div>`
          : mA
            ? '<p class="sm">Point A set. Now tap point B.</p>'
            : ''
      }<p class="hint">Measured in the model. Measure on the table for actual moves.${S.cfg.kz === 'gallowdark' || S.cfg.kz === 'tombworld' ? ' In this killzone distances are measured around walls.' : ''}</p>`;
      return;
    }
    if (typeof sel === 'string' && /^(door|mk|tmk):/.test(sel)) {
      el.innerHTML = kzSelInfo(sel);
      return;
    }
    const p = pieces.find(x => x.id === sel);
    if (!p) {
      el.innerHTML = (mapLate() ? mapPick() : '') + tmkBox() + `<h3>Killzone ${esc(kz.n)}</h3><ul class="sm">${kz.rules.map(r => `<li><b>${esc(r[0])}:</b> ${esc(r[1])}</li>`).join('')}</ul><p class="sm">${lnk(kz.url, 'Killzone rules on Wahapedia')}</p>`;
      return;
    }
    const d = DESC[p.type] || ['Terrain', []],
      base = p.type === 'strongholdB' ? DESC.stronghold[1].concat(d[1].slice(1)) : d[1];
    const [x0, y0, x1, y1] = p.bb;
    el.innerHTML = `<h3>${p.ras && p.lb ? esc(p.lb) + ' · ' : ''}${esc(d[0])}</h3>${p.fix ? '<p class="hint">The same piece on every Volkus map, only its place and rotation change. Simplified shape, sizes measured from a model of the terrain set.</p>' : p.ras ? '<p class="hint">Footprint and position from the official map, height estimated.</p>' : ''}<p class="sm"><b>Dimensions in the model (approximate):</b> ${f1(x1 - x0)} × ${f1(y1 - y0)}, height ${f1(p.top)}${p.r % 90 ? ' (rotated, outer dimensions)' : ''}${p.floors && p.floors.length ? ` · ${/^sterr$/.test(p.type) ? 'top' : 'upper floor' + (p.floors.length > 1 ? 's' : '')} at ${p.floors.map(f1).join(' and ')}` : ''}</p><p class="sm"><b>Distance to the edges:</b> left ${f1(x0)} · right ${f1(bw - x1)} · edge A ${f1(y0)} · edge B ${f1(bh - y1)} · centreline ${f1(clDist(p.bb))}</p><ul class="sm">${base.map(x => `<li>${esc(x)}</li>`).join('')}</ul><p class="sm">${lnk(kz.url, 'Full text on Wahapedia')} · <button data-kz="desel" style="min-height:34px;padding:2px 10px">Deselect</button></p>`;
  }
  function edField(t) {
    if (!ED) return;
    const L = ED.lay,
      k = t.dataset.ke,
      v0 = t.type === 'checkbox' ? t.checked : t.value;
    const v = t.dataset.cm && v0 !== '' ? String(+v0 / 2.54) : v0;
    const q = L.p.find(p => p.id === sel);
    const bw = BW(),
      bh = BH();
    if (k === 'slot') {
      ED.id = v;
      const L0 = LAYS[v] || offLay(v);
      ED.lay = clone(L0 || emptyLay());
      ED.lay.dz = Object.assign({ ax: 'x', d: 4, sw: false }, ED.lay.dz);
      delete ED.lay.empty;
      ED.msg = '';
      sel = null;
      build();
      info();
      return;
    }
    if (k === 'px' && q) movePiece(q, clamp(+v || 0, 0, bw), q.y);
    if (k === 'py' && q) movePiece(q, q.x, clamp(+v || 0, 0, bh));
    if (k === 'pr' && q && !L.g) q.r = (((+v || 0) % 360) + 360) % 360;
    if (k === 'dzax') L.dz.ax = v;
    if (k === 'dzd') L.dz.d = clamp(+v || 3, 1, 11);
    if (/^m[xy]-/.test(k)) {
      const i = +k.split('-')[1];
      if (L.mk[i]) L.mk[i][k[1]] = clamp(+v || 0, 0, k[1] === 'x' ? bw : bh);
    }
    build();
    if (t.tagName === 'SELECT' || t.type === 'checkbox') info();
  }
  $('kzinfo').addEventListener('change', e => {
    if (e.target.dataset.ke) edField(e.target);
  });
  $('kzinfo').addEventListener('input', e => {
    const t = e.target;
    if (t.dataset.ke && t.type === 'number' && t.value !== '') edField(t);
  });
  async function cmd(c, el) {
    idle = 0;
    const v = el && el.dataset.v;
    if (c === 'map') {
      ortho = true;
      btn();
      info();
    }
    if (c === 'ctr') {
      if (ortho) MV.reset();
      else {
        tPN = [0, 0];
        tPitch = 0.72;
        tDist = 40;
        tYaw = Math.round(tYaw / (2 * Math.PI)) * 2 * Math.PI;
      }
      dirty = true;
    }
    if (c === 'zin' || c === 'zout') {
      const f = c === 'zin' ? 1.4 : 1 / 1.4;
      if (ortho) MV.zoom(f);
      else zoom3(f);
      return;
    }
    if (c === 'turn') {
      if (ortho) MV.quarter();
      else tYaw += Math.PI / 2;
      return;
    }
    if (c === 'pan') {
      if (ortho) return;
      panM = !panM;
      btn();
    }
    if (c === 'iso') {
      ortho = false;
      tPN = [0, 0];
      tPitch = 0.72;
      tDist = 40;
      tYaw = Math.round(tYaw / (2 * Math.PI)) * 2 * Math.PI;
      btn();
      info();
    }
    if (c === 'spin') {
      if (ortho) return;
      spin = !spin;
      btn();
    }
    if (c === 'lbl') {
      lbl = !lbl;
      $('kzlbl').textContent = 'Labels: ' + (lbl ? 'on' : 'off');
    }
    if (c === 'mk') {
      mk = !mk;
      $('kzmk').textContent = 'Markers: ' + (mk ? 'on' : 'off');
    }
    if (c === 'desel') {
      sel = null;
      info();
    }
    if (c === 'dims') {
      dims = !dims;
      $('kzdim').textContent = 'Dimensions: ' + (dims ? 'on' : 'off');
    }
    if (c === 'unit') {
      UNIT = CM() ? 'in' : 'cm';
      try {
        localStorage.setItem('kt-unit', UNIT);
      } catch (e) {}
      ubtn();
      info();
    }
    if (c === 'tmk-put') return place(v);
    if (/^pl-/.test(c)) {
      if (!PL) return;
      if (c === 'pl-mv') plArrow(v);
      if (c === 'pl-st') PLst = +v;
      if (c === 'pl-rot') PL.r = (PL.r + +v + 360) % 360;
      if (c === 'pl-lv') {
        PL.lv = +v;
        if (PL.M.wall) Object.assign(PL, (({ x, y, z, r }) => ({ x, y, z, r }))(plSnap(PL.x, PL.y, PL.lv)));
        else PL.z = plLevel(PL.x, PL.y, PL.lv, PL.M);
      }
      dirty = true;
      if (/^pl-(ok|no|x)$/.test(c)) {
        const q = PL;
        PL = null;
        if (c === 'pl-ok') tmkPut(q.s, q.k, q.x, q.y, q.z, q.r);
        if (c === 'pl-no') plSkip(q.s, q.k);
        plAfter(q, c);
        return;
      }
      info();
      return;
    }
    if (c === 'tmk-sel') {
      sel = sel === v ? null : v;
      dirty = true;
      info();
      return;
    }
    if (c === 'tmk-del') {
      const [s, k] = v.split('|');
      sel = null;
      dirty = true;
      tmkDel(+s, k);
      render();
      return;
    }
    if (c === 'meas') {
      if (ED) return;
      PL = null;
      meas = !meas;
      mA = mB = null;
      $('kzmeas').textContent = meas ? 'Stop measuring' : 'Measure';
      $('kzmeas').classList.toggle('pri', meas);
      info();
    }
    if (c === 'edit') {
      PL = null;
      if (meas) cmd('meas');
      const id = effLay() || (edSlots().find(x => x[2] === 'eigen') || edSlots()[0])[0];
      ED = { id, lay: clone(LAYS[id] || offLay(id) || emptyLay()), msg: '' };
      delete ED.lay.empty;
      ED.lay.dz = Object.assign({ ax: 'x', d: 4, sw: false }, ED.lay.dz);
      sel = null;
      ortho = true;
      MV.reset(true);
      btn();
      $('kzedit').textContent = 'Editing …';
      $('kzedit').classList.add('pri');
      build();
      info();
    }
    if (!ED) {
      dirty = true;
      return;
    }
    const L = ED.lay,
      q = L.p.find(p => p.id === sel);
    if (c === 'ed-sel') {
      sel = v;
    }
    if (c === 'ed-rot' && q) {
      rotPiece(q, +v);
    }
    if (c === 'ed-hide' && q) {
      q.h = !q.h;
    }
    if (c === 'ed-addm') {
      L.mk.push({ x: snap(BW() / 2), y: snap(BH() / 2) });
    }
    if (c === 'ed-delm') {
      L.mk.splice(+v, 1);
    }
    if (c === 'ed-off') {
      const o = offLay(ED.id);
      if (o) {
        ED.lay = clone(o);
        sel = null;
      }
    }
    if (c === 'ed-cancel' || c === 'ed-save') {
      if (ED.busy) return; // the map is being saved
      if (c === 'ed-save') {
        ED.busy = 1;
        const o = offLay(ED.id),
          same = o && JSON.stringify(o) === JSON.stringify(ED.lay);
        const where = same ? await dropLay(ED.id) : await saveLay(ED.id, ED.lay);
        S.cfg.layout = ED.id;
        if (typeof toast === 'function')
          toast(
            same
              ? 'Official map restored.'
              : where === 'db'
                ? 'Layout saved, available on all your devices.'
                : 'Layout saved (on this device only).',
          );
      }
      ED = null;
      sel = null;
      $('kzedit').textContent = 'Edit layout';
      $('kzedit').classList.remove('pri');
      build();
      info();
      if (c === 'ed-save') render();
      return;
    }
    build();
    info();
  }
  window.KTK = {
    putAt: (v, x, y, z, r) => {
      tmkPut(+v.split('|')[0], v.split('|')[1], x, y, z, r);
      dirty = true;
      render();
    },
    pl: () => PL && { x: PL.x, y: PL.y, z: PL.z, r: PL.r, v: PL.s + '|' + PL.k },
    plTo: (x, y, z) => {
      plXY(x, y, z || 0);
      info();
    },
    grip: () => gripPx(),
    tags: () => mTags.slice(),
    setSel: v => {
      sel = v;
      dirty = true;
      info();
    },
    doors: () => pieces.map(p => [p.id, p.type, (p.doors || []).map(d => d.k + (d.w ? d.w : '')).join(' ')]),
    cmd: c => cmd(c),
    /* labels of the doors on the canvas (tools/test-map.cjs) */
    doorPx: () => dHit.filter((q, i) => /^door/.test(q[2]) && i === dHit.findIndex(z => z[2] === q[2])),
    /* board inches to canvas pixels (used by tools/test-map.cjs and test-placing.cjs) */
    at: (x, y, z) => (ortho ? MV.to(OM(), x, y) : proj([x, y, z || 0])),
  };
  new ResizeObserver(resize).observe(cv);
  requestAnimationFrame(loop);
  return {
    build,
    resize,
    info,
    cmd,
    redraw: () => {
      dirty = true;
    },
    btn,
    place,
    placing: () => !!PL,
    door: doorInfo,
    desc: DESC,
  };
})();

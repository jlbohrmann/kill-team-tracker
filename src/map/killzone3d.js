/* map/killzone3d: 3D and top-down map: drawing, input, measuring, placing */
const K = (() => {
  const cv = $('kz'),
    cx = cv.getContext('2d');
  let PN = [0, 0],
    tPN = [0, 0],
    dTags = [],
    mTags = [],
    dHit = [];
  let dims = false,
    meas = false,
    placing = null /* how it was drawn, in pixels: {lab: name [x, y, w, h], at: its middle, foot: outline, area: distance of its rule} (tools/test-placing.cjs) */,
    PL = null /* the thing that is being placed (rules/placing): {s, k, M, x, y, z, r, lv: chosen level, fz: height set with the arrows up and down (undefined = it stands on a surface), back: from the step} */,
    PLst = 0.1 /* inches per press of an arrow button */,
    dragP = null,
    mA = null,
    mB = null,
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
    lbl = false /* types of the terrain, doors, names */,
    ter = false /* letters of the terrain. Default: only the markers and equipment are shown (mk), without names */,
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
        'For control range, the door and all parts less than 2" high are ignored when determining visibility',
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
        'Door: Accessible and Heavy, ignored when determining visibility for control range; its viewpoint is Blocking',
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
  const BW = () => curLay().bw || (KZB[S.cfg.kz] || [30, 22])[0],
    BH = () => curLay().bh || (KZB[S.cfg.kz] || [30, 22])[1];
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
  let built = null;
  function build(id) {
    if (id === true) built = null;
    const L = typeof id === 'string' ? offLay(id) : curLay();
    if (L !== built) pieces = L.p.map(q => (L.placed ? pinst(q) : rinst(q, L.g))).filter(Boolean);
    built = L; // the same map keeps its terrain, also in the memory of the graphics chip
    touch();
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
  const EL = () => nemEl(curLay()) || dzEl(curLay()) || curLay().el,
    elBg = (el, k) => el.c && el.c[k] && `rgba(${el.c[k]},.95)`,
    elFg = (el, k) => (elBg(el, k) ? '#14160f' : undefined),
    /* map view: behind the name of a side its incapacitated operatives (rules/positions) */
    elT = (el, k) => el[k] && el[k] + (el.s && el.s[k] != null ? posGone(el.s[k]) : '');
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
      return [x, y, 1000 - (p[2] || 0), p];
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
    return [W / 2 + (x * R[0] + y * R[1] + h * R[2]) * F, H / 2 - (x * U[0] + y * U[1] + h * U[2]) * F, z, p];
  }
  function seg(a, b, c, w, dash) {
    const A = proj(a),
      B = proj(b);
    cx.strokeStyle = c;
    cx.lineWidth = w || 1.5;
    cx.setLineDash(dash || []);
    cx.beginPath();
    vpLine(cx, [A, B], proj);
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
    vpLine(cx, P, proj);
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
  const cline = () => ((curLay().dz || {}).ax === 'y' ? 'y' : 'x');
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
        vtag([bw / 2, -off - dy, 0], f1(bw) + ' · ' + (elT(el, 'b') || 'Edge A'), o.a, elFg(el, 'b'), elBg(el, 'b'));
        vtag([bw / 2, bh + (0.55 * 22) / o.sc + 0.15, 0], elT(el, 't') || 'Edge B', o.a, elFg(el, 't'), elBg(el, 't'));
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
          if (el.b) vtag([bw / 2, -14 / o.sc, 0], elT(el, 'b'), o.a, elFg(el, 'b'), elBg(el, 'b'));
          if (el.t) vtag([bw / 2, bh + 14 / o.sc, 0], elT(el, 't'), o.a, elFg(el, 't'), elBg(el, 't'));
        }
        const lx = (dims ? 50 : 17) / o.sc;
        if (el.l) vtag([-lx, bh / 2, 0], elT(el, 'l'), o.a - Math.PI / 2, elFg(el, 'l'), elBg(el, 'l'));
        if (el.r) vtag([bw + (dims ? 24 : 17) / o.sc, bh / 2, 0], elT(el, 'r'), o.a + Math.PI / 2, elFg(el, 'r'), elBg(el, 'r'));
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
      faces.push({ P, d: Math.hypot(...sub(ce, C0.e)), col: shade(m, n, hi), pid, ns: (b.ras || b.ns) && !k });
    });
  }

  /* ---------- equipment, markers and tokens of the players (rules/placing) ---------- */
  /* simple models of the terrain features among the equipment: boxes [x0, y0, z0, x1, y1, z1, material, opacity], y < 0 = side of their player */
  const EQM = {
    razor: [[-1.33, -0.2, 0.12, 1.33, 0.2, 1.2, 'coil', 0.12], [-1.41, -0.2, 0, 1.41, 0.2, 0.12, 'rub'], ...[-1.32, 0, 1.32].map(x => [x - 0.07, -0.07, 0.12, x + 0.07, 0.07, 1.42, 'bar2'])],
    lbar: [[-0.4, -0.2, 0, -0.22, 0.2, 0.12, 'bar2'], [0.22, -0.2, 0, 0.4, 0.2, 0.12, 'bar2'], [-0.98, -0.07, 0.12, 0.98, 0.07, 0.98, 'bar']],
    hbar: [[-0.78, -0.25, 0, 0.78, 0.25, 0.35, 'bar2'], [-0.72, -0.15, 0.35, 0.72, 0.15, 1.77, 'bar']],
    pbar: [[-0.39, -0.31, 0, -0.29, 0.31, 0.14, 'bar2'], [0.29, -0.31, 0, 0.39, 0.31, 0.14, 'bar2'], [-0.39, -0.05, 0.14, 0.39, 0.05, 1.6, 'bar'], [-0.22, -0.05, 1.6, 0.22, 0.05, 1.73, 'bar']],
    ladder: [[-0.39, -0.07, 0, -0.31, 0.07, 3.74, 'lad'], [0.31, -0.07, 0, 0.39, 0.07, 3.74, 'lad']].concat([1, 2, 3, 4, 5, 6, 7, 8].map(i => [-0.31, -0.04, i * 0.45 - 0.2, 0.31, 0.04, i * 0.45 - 0.14, 'lad'])),
  };
  const thingId = (m, M) => (M.obj != null ? 'mk:' + M.obj : 'tmk:' + m.s + '|' + m.k);
  /* outline of its footprint, k inches larger */
  const thingOut = (m, M, k) => {
    const F = plFoot(M.oval ? Object.assign({}, M, { d: M.d.map(v => v + 2 * k) }) : M, m);
    if (M.oval) return F.P;
    return F.c ? Array.from({ length: 16 }, (_, i) => [m.x + Math.cos((i * Math.PI) / 8) * (F.r + k), m.y + Math.sin((i * Math.PI) / 8) * (F.r + k)]) : plFoot(Object.assign({}, M, { b: [M.b[0] + 2 * k, M.b[1] + 2 * k, 1] }), m).P;
  };
  /* an upright body with the convex outline P; c = [red, green, blue], a = opacity */
  function post(P, z0, z1, c, a) {
    const col = k => `rgba(${c.map(v => Math.round(v * k))},${a})`,
      n = P.length,
      x = P.reduce((t, p) => t + p[0], 0) / n,
      y = P.reduce((t, p) => t + p[1], 0) / n;
    if (!ortho)
      P.forEach((p, i) => {
        const q = P[(i + 1) % n],
          v = norm([q[1] - p[1], p[0] - q[0], 0]),
          e = [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2, (z0 + z1) / 2];
        if (dot(v, sub(C0.e, e)) <= 0) return;
        const Q = [[...p, z0], [...q, z0], [...q, z1], [...p, z1]].map(proj);
        faces.push({ P: Q, d: Math.hypot(...sub(e, C0.e)), col: col(0.55 + 0.45 * Math.max(0, dot(v, LV))) });
      });
    faces.push({ P: P.map(p => proj([...p, z1])), d: Math.hypot(...sub([x, y, z1], C0.e)) - 0.01, col: col(1) });
  }
  /* an operative: its base in true size, in the 3D view with a simple body of [bottom, top, radius, brightness]: heights for one that is 2.08" tall
     (shared/heights), radius for a 32 mm base */
  const FIG = [[0.14, 0.95, 0.36, 0.72], [0.95, 1.75, 0.44, 1], [1.75, 2.08, 0.2, 1.15]];
  const figK = M => Math.min(...M.d) / 1.26;
  const figH = M => M.tall / 2.08;
  function figure(m, M, put, act, pale) {
    const z = m.z || 0,
      a = pale ? 0.6 : 1,
      /* its place is old: faded */
      c = (ortho ? sideDark : sideRgb)(m.s).split(',').map(v => (m.mv && !act ? v * 0.35 + 70 : +v)),
      O = thingOut(m, M, 0),
      I = thingOut(m, M, -0.09);
    if (ortho) {
      put(z, z + 0.1, -3, O, () => post(O, z, z + 0.1, [245, 243, 236], a));
      return put(z, z + 0.1, -3.1, I, () => post(I, z, z + 0.1, c, a));
    }
    put(z, z + 0.14, 0, O, () => {
      post(O, z, z + 0.14, c, a);
      post(I, z + 0.13, z + 0.141, [46, 49, 42], a);
    });
    FIG.forEach(([z0, z1, r, k]) => {
      const R = r * figK(M),
        P = Array.from({ length: 8 }, (_, i) => [m.x + Math.cos(((i + 0.5) * Math.PI) / 4) * R, m.y + Math.sin(((i + 0.5) * Math.PI) / 4) * R]);
      put(z + z0 * figH(M), z + z1 * figH(M), 0, P, () => post(P, z + (z0 === 0.14 ? 0.142 : z0 * figH(M)), z + z1 * figH(M), c.map(v => Math.min(255, v * k)), a));
    });
  }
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
    if (M.op) {
      if (hot) flat(0.16, 0.01, 'rgba(255,255,255,.95)');
      return figure(m, M, (z0, z1, d, P, f) => box(add(z0, z1, d, f), P), act, pale);
    }
    /* a plate in the colour of its player */
    if (hot) flat(0.32, 0.01, 'rgba(255,255,255,.95)');
    flat(0.17, 0.02, `rgba(${own},${pale ? 0.55 : 1})`);
    if (M.oval) {
      const c = [1, 3, 5].map(i => parseInt(M.col.slice(i, i + 2), 16)),
        O = thingOut(m, M, 0);
      box(add(z + 0.02, z + 0.02 + M.h0, -1, () => post(O, z + 0.02, z + 0.02 + M.h0, c, pale ? 0.6 : 1)), O);
    } else if (!M.b) {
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
    /* walls that a Breach marker makes passable: an orange outline */
    if (M.brk && !act)
      late.push(() =>
        plBreach(m).forEach(([a, b, z0, z1]) => {
          const P = [[...a, z0], [...b, z0], [...b, z1], [...a, z1]].map(proj);
          if (P.some(p => !p)) return;
          cx.beginPath();
          P.forEach((p, i) => cx[i ? 'lineTo' : 'moveTo'](p[0], p[1]));
          cx.closePath();
          cx.fillStyle = 'rgba(255,150,40,.28)';
          cx.fill();
          cx.strokeStyle = '#ff9628';
          cx.lineWidth = ortho ? 4 : 2.5;
          cx.setLineDash([5, 3]);
          cx.stroke();
          cx.setLineDash([]);
        }),
      );
    /* the area its rule covers; while it is being placed: placeNow */
    if (M.r && !act) {
      const f = () => {
        if (!M.oval) return ring(m.x, m.y, (M.R || PLR) + M.r, M.col, 2, [6, 5], z);
        cx.strokeStyle = M.col;
        cx.lineWidth = 2;
        cx.setLineDash([6, 5]);
        cx.beginPath();
        thingOut(m, M, M.r).forEach((p, i) => cx[i ? 'lineTo' : 'moveTo'](...proj([...p, z + 0.04]).slice(0, 2)));
        cx.closePath();
        cx.stroke();
        cx.setLineDash([]);
      };
      if (z > 0.3 || ortho) late.push(f);
      else f();
    }
  }
  /* the symbols of the tokens (TSYM) and orders as paths: [filled, outlined] (shared/symbols) */
  const symPath = k => svgPaths(k, /^order/.test(k) ? () => ordSym(k[5]) : TSYM[k]);
  const TGC = s => (s < 0 ? ['rgba(233,215,122,.95)', '#1a1c19'] : [`rgba(${sideDark(s)},.95)`, '#fff']);
  const drawSym = (P, x, y, b) => svgDraw(cx, P, x, y, b);
  /* number of an operative: on its base in the map view, above its head in the 3D view */
  function opSym(o) {
    const { m, M, act } = o,
      id = thingId(m, M),
      z = m.z || 0,
      q = proj([m.x, m.y, z + (ortho ? 0.1 : 2.08 * figH(M))]),
      b = W < 560 ? 16 : 19,
      e = proj([m.x, m.y + Math.min(...M.d) / 2, z + 0.1]),
      r = Math.hypot(e[0] - q[0], e[1] - q[1]),
      w = ortho ? 2 * r : b,
      /* the base is higher than its number by so much on each side */
      up = Math.max(0, (w - b) / 2),
      x = q[0] - w / 2,
      top = q[1] - b - 3,
      y = ortho ? q[1] - b / 2 : (labY(x, top, b, b, 1) ?? top);
    if (ortho) labs.push([x, y - up, w, b + 2 * up, 1]);
    else {
      cx.fillStyle = TGC(m.s)[0];
      cx.fillRect(x, y, b, b);
    }
    cx.fillStyle = '#fff';
    cx.font = `700 ${ortho ? Math.round(Math.max(9, Math.min(18, r * 1.3))) : 12}px Barlow,sans-serif`;
    cx.textAlign = 'center';
    cx.textBaseline = 'middle';
    cx.fillText(M.i, q[0], y + b / 2 + 0.5);
    cx.textBaseline = 'alphabetic';
    o.t = [x, y, w, b, up];
    mTags.push([x, y, w, b, id]);
    if (!act) dHit.push([...proj([m.x, m.y, z + (ortho ? 0.3 : 1)]).slice(0, 2), id]);
  }
  /* symbol of a thing in the colour of its player: on a marker, above a terrain feature */
  function thingSym(o) {
    if (o.M.op) return opSym(o);
    if (o.act) return placeNow(o);
    const { m, M, act } = o,
      id = thingId(m, M),
      z = m.z || 0,
      b = W < 560 ? 16 : 19,
      q = proj([m.x, m.y, z + (M.b ? M.b[2] : M.oval ? M.h0 : 0.32)]),
      P = symPath(M.sym);
    let y = M.b ? Math.min(...thingOut(m, M, 0.17).map(p => proj([p[0], p[1], z + M.b[2]])[1])) - b - 1 : q[1] - b / 2;
    if (M.b) y = labY(q[0] - b / 2, y, b, b) ?? y;
    else labs.push([q[0] - b / 2, y, b, b]);
    const x = q[0] - b / 2;
    [cx.fillStyle, cx.strokeStyle] = TGC(m.s);
    cx.fillRect(x, y, b, b);
    cx.fillStyle = cx.strokeStyle;
    if (P) drawSym(P, x + 2, y + 2, b - 4);
    else {
      cx.font = '700 11px Barlow,sans-serif';
      cx.textAlign = 'center';
      cx.fillText(String(M.sym || M.n).slice(0, 2), q[0], y + b / 2 + 4);
    }
    o.t = [x, y, b, b];
    mTags.push([x, y, b, b, id]);
    if (!act) dHit.push([...proj([m.x, m.y, z + 0.3]).slice(0, 2), id]);
  }
  /* the thing that is being placed: its exact place stays free. A marker has its symbol on the spot, terrain shows its true outline; around it the
     distance of its rule (M.r, M.rg), and the name above everything. The place of all this is kept free first, o.now draws it at the end */
  function placeNow(o) {
    const { m, M } = o,
      z = m.z || 0,
      rg = M.r || (M.rg && M.rg[0]) || 0,
      top = M.b ? M.b[2] : M.oval ? M.h0 : 0.32,
      px = (P, h) => vpCut(P.map(p => proj([p[0], p[1], h])), proj).map(p => p.slice(0, 2)),
      foot = px(thingOut(m, M, 0.06), z + (ortho || !M.b ? top : 0.04)),
      area = rg ? px(plRound(thingOut(m, M, 0), rg), z + 0.04) : [],
      c = proj([m.x, m.y, z + (ortho ? 0 : top)]),
      R = M.b ? 0 : 11,
      all = foot.concat(area, M.b && !ortho ? px(thingOut(m, M, 0), z + top) : [], R ? [[c[0] - R, c[1] - R], [c[0] + R, c[1] + R]] : []),
      [x0, x1] = [Math.min, Math.max].map(f => f(...all.map(p => p[0]))),
      [y0, y1] = [Math.min, Math.max].map(f => f(...all.map(p => p[1]))),
      P = symPath(M.sym),
      h = 20,
      i = P ? 20 : 0;
    cx.font = '700 12px Barlow,sans-serif';
    const w = cx.measureText(M.n).width + 12 + i,
      X = clamp(c[0] - w / 2, 2, Math.max(2, W - w - 2)),
      up = y0 - h - 7 >= 0,
      Y = up ? y0 - h - 7 : Math.min(H - h - 2, y1 + 7);
    labs.push([X, Y, w, h, 1], [x0, y0, x1 - x0, y1 - y0, 1]);
    placing = { lab: [X, Y, w, h], at: c.slice(0, 2), foot, area };
    o.now = () => {
      const line = (Q, st, lw, dash) => {
          if (Q.length < 3) return cx.beginPath();
          cx.beginPath();
          Q.forEach((p, j) => cx[j ? 'lineTo' : 'moveTo'](p[0], p[1]));
          cx.closePath();
          cx.setLineDash(dash || []);
          cx.strokeStyle = st;
          cx.lineWidth = lw;
          cx.stroke();
          cx.setLineDash([]);
        },
        [bg, fg] = TGC(m.s);
      if (rg) {
        line(area, 'rgba(20,18,14,.75)', 4);
        cx.fillStyle = 'rgba(255,255,255,.13)';
        cx.fill();
        line(area, '#fff', 1.8, [6, 4]);
      }
      line(foot, 'rgba(20,18,14,.8)', 4);
      line(foot, '#fff', 2);
      cx.textAlign = 'center';
      /* the symbol, its middle is the middle of the marker */
      if (!M.b) {
        cx.beginPath();
        cx.arc(c[0], c[1], R, 0, 7);
        cx.fillStyle = bg;
        cx.fill();
        cx.strokeStyle = '#fff';
        cx.lineWidth = 2;
        cx.stroke();
        cx.fillStyle = cx.strokeStyle = fg;
        if (P) drawSym(P, c[0] - 7.5, c[1] - 7.5, 15);
        else {
          cx.font = '700 11px Barlow,sans-serif';
          cx.fillText(String(M.sym || M.n).slice(0, 2), c[0], c[1] + 4);
        }
      }
      /* the distance, on the line */
      if (rg) {
        const t = rg + '"',
          q = !area.length ? c : area.reduce((a, b) => (b[0] > a[0] ? b : a)),
          tw = 20,
          tx = Math.min(q[0] + 3, W - tw - 2);
        cx.fillStyle = 'rgba(18,20,17,.92)';
        cx.fillRect(tx, q[1] - 8, tw, 16);
        cx.fillStyle = '#fff';
        cx.font = '700 12px Barlow,sans-serif';
        cx.fillText(t, tx + tw / 2, q[1] + 4);
      }
      /* the name, with a line to the thing */
      const e = up ? [Y + h, y0] : [Y, y1];
      cx.strokeStyle = '#fff';
      cx.lineWidth = 1.5;
      cx.beginPath();
      cx.moveTo(c[0], e[0]);
      cx.lineTo(c[0], e[1]);
      cx.stroke();
      cx.fillStyle = bg;
      cx.fillRect(X, Y, w, h);
      cx.strokeRect(X, Y, w, h);
      cx.fillStyle = cx.strokeStyle = fg;
      if (P) drawSym(P, X + 5, Y + 3, 14);
      cx.font = '700 12px Barlow,sans-serif';
      cx.fillText(M.n, X + i + (w - i) / 2, Y + 14.5);
    };
  }
  /* the line at the distance k around the outline P: round at the corners, as it is measured */
  const plRound = (P, k) =>
    Array.from({ length: 72 }, (_, i) => {
      const a = (i * Math.PI) / 36,
        u = [Math.cos(a), Math.sin(a)],
        q = P.reduce((b, p) => (p[0] * u[0] + p[1] * u[1] > b[0] * u[0] + b[1] * u[1] + 1e-9 ? p : b));
      return [q[0] + u[0] * k, q[1] + u[1] * k];
    });
  /* its name beside the symbol, while there is room; always when it is selected or being placed. An operative: order, name, wounds as a line */
  function thingName({ m, M, act, t, now }) {
    if (now) return now();
    const id = thingId(m, M),
      on = act || sel === id,
      o = M.op,
      st = o ? (m.mv && !act ? 'moved' : '') : plState(m.s, M),
      s1 = M.sh || M.n,
      [x, y0, b, h, up = 0] = t,
      i = o ? h - 1 : 0;
    if (!lbl && !on) return;
    cx.font = `700 ${W < 560 && !on ? 10 : 11.5}px Barlow,sans-serif`;
    cx.textAlign = 'center';
    const long = s => cx.measureText(s + (st ? ' · ' + st : '')).width + 8 + i,
      /* the short name where the full one has no room */
      n = (o || W < 560) && !on ? s1 : [M.n, s1].find(s => long(s) <= Math.max(x, W - x - b)) || s1,
      s = n + (st ? ' · ' + st : ''),
      w = long(n),
      free = ([X, Y]) => X >= 0 && X + w <= W && Y >= 0 && Y + h <= H && labFree(X + 1, Y, w - 2, h),
      side = [[x + b, y0], [x - w, y0]],
      mid = clamp(x + (b - w) / 2, 0, Math.max(0, W - w)),
      /* right or left of it; an operative also above or below */
      at = side.concat(o && !on && ortho ? [[mid, y0 + h + up], [mid, y0 - h - up]] : []).find(free) || (on ? side.find(([X]) => X >= 0 && X + w <= W) || [mid, y0 > h + up + 4 ? y0 - h - up - 2 : y0 + h + up + 2] : null);
    if (!at) return;
    const [X, y] = at;
    labs.push([X, y, w, h]);
    const [bg, c] = TGC(m.s);
    cx.fillStyle = bg;
    cx.fillRect(X - 0.5, y, w + 0.5, h);
    if (o) {
      cx.fillStyle = 'rgba(0,0,0,.45)';
      cx.fillRect(X, y + h - 2, w, 2);
      cx.fillStyle = isInj(o) ? '#ffd27a' : '#fff';
      cx.fillRect(X, y + h - 2, (w * o.w) / o.mw, 2);
    }
    cx.fillStyle = cx.strokeStyle = c;
    if (o) drawSym(symPath('order' + o.order), X + 3, y + 2, h - 6);
    cx.fillText(s, X + i + (w - i) / 2, y + h / 2 + (o ? 3 : 4));
    if (on) {
      cx.strokeStyle = '#fff';
      cx.lineWidth = 1.5;
      if ((o && ortho) || y !== y0) cx.strokeRect(X, y, w, h);
      else cx.strokeRect(Math.min(x, X), y, w + b, h);
    }
    mTags.push([X, y, w, h, id]);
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
    touch();
    if (M.wall) {
      const P = plSnap(0, 0, ortho ? PL.lv : null, (p, R) => {
        const q = proj([p.x, p.y, R.z + (ortho ? 0 : 1.6)]),
          a = (p.r * Math.PI) / 180;
        return Math.hypot(q[0] - px, q[1] - py) + (!ortho && Math.sin(a) * (C0.e[0] - p.x) - Math.cos(a) * (C0.e[1] - p.y) < 0 ? 40 : 0);
      });
      if (P) Object.assign(PL, { x: P.x, y: P.y, z: P.z, r: P.r, fz: undefined });
      return;
    }
    let q = null,
      z = 0;
    /* a tap finds a surface again; equipment keeps the height that was set for it */
    if (tap && !M.b && !ortho) PL.fz = undefined;
    if (M.b || ortho || PL.fz != null) {
      q = floorAt(px, py, PL.fz || 0);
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
    PL.z = PL.fz != null ? PL.fz : plLevel(PL.x, PL.y, z, PL.M);
    touch();
  }
  /* direction on the board, along its edges, that an arrow button means in this view */
  function plDir(k) {
    const a = OM().a,
      f = ortho ? [-Math.sin(a), Math.cos(a)] : cam().f,
      u = Math.abs(f[0]) > Math.abs(f[1]) ? [Math.sign(f[0]), 0] : [0, Math.sign(f[1])];
    return { u, d: [-u[0], -u[1]], r: [u[1], -u[0]], l: [-u[1], u[0]] }[k];
  }
  function plArrow(k) {
    if (PL.M.wall) {
      const z = plFootZ(),
        p = plStep(PL.M, Object.assign({}, PL, { z }), plDir(k), PLst);
      return void Object.assign(PL, { x: p.x, y: p.y, z: plR2(p.z + PL.z - z), r: p.r });
    }
    const p = plStep(PL.M, PL, plDir(k), PLst);
    plXY(p.x, p.y, PL.lv == null && ortho ? 99 : PL.z);
  }
  /* the surface a ladder stands on, below or above the height that was set with the arrows */
  const plFootZ = () => {
    const l = plRails().filter(R => R.p.some(p => Math.hypot(p.x - PL.x, p.y - PL.y) < 0.15)).map(R => R.z);
    return l.length ? l.reduce((a, b) => (Math.abs(b - PL.z) < Math.abs(a - PL.z) ? b : a)) : plSnap(PL.x, PL.y).z;
  };
  /* the heights to choose from at this place */
  function plHeights() {
    const M = PL.M;
    const l = M.wall ? [...new Set(plRails().filter(R => R.p.some(p => Math.hypot(p.x - PL.x, p.y - PL.y) < 3)).map(R => R.z))].sort((a, b) => a - b) : plLevels(PL.x, PL.y);
    return l.length > 1 ? l : [];
  }
  /* several operatives one after another: l = their keys */
  const placeAll = l => l.length && place(l[0], { map: 1, q: l.slice(1), n: 1, N: l.length });
  function placeNext({ q, n, N }) {
    const i = q.findIndex(v => plDef(+v[0], v.slice(2)));
    if (i >= 0) place(q[i], { map: 1, q: q.slice(i + 1), n: n + 1 + i, N });
  }
  /* v = 'player|key'; x.map = in the map view, x.back = return to the step afterwards, x.q = the next ones (this is number x.n of x.N) */
  function place(v, x = {}) {
    const [s, k] = v.split('|'),
      M = plDef(+s, k);
    if (!M || !(plMap() || M.op)) return;
    if (meas) cmd('meas');
    const m = tmkGet(+s, k),
      P = M.obj != null && !mkNow()[M.obj].off ? mkNow()[M.obj] : m && m.x != null ? m : plStart(+s, M) || { x: BW() / 2, y: BH() / 2 };
    PL = { s: +s, k, M, x: P.x, y: P.y, z: P.z || 0, r: P.r || 0, lv: null, back: x.back, q: x.q, n: x.n, N: x.N };
    /* it was set to a height of its own */
    if (PL.z && (M.b || !plLevels(PL.x, PL.y).some(l => Math.abs(l - PL.z) < 0.02)) && !(M.wall && Math.abs(plFootZ() - PL.z) < 0.02)) PL.fz = PL.z;
    sel = null;
    if (x.map && !ortho) {
      ortho = true;
      btn();
    }
    touch();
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
      noHold();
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
    vpLine(cx, Q, proj, close);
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
    const w = cx.measureText(s).width + 8,
      [k, n] = [Math.cos(ang), Math.sin(ang)].map(Math.abs),
      /* no other label covers it */
      [a, b] = [w * k + 17 * n, w * n + 17 * k];
    labs.push([q[0] - a / 2, q[1] - b / 2, a, b]);
    cx.fillStyle = bg || 'rgba(18,20,17,.82)';
    cx.fillRect(-w / 2, -9, w, 17);
    cx.fillStyle = c || '#ece6d6';
    cx.fillText(s, 0, 4);
    cx.restore();
  }
  /* faces of the terrain, for the drawing without the graphics chip and to find the piece under a finger */
  function terrainFaces() {
    pieces.forEach(p =>
      p.boxes.forEach(bx => {
        const n0 = faces.length,
          xs = bx.C.map(c => c[0]),
          ys = bx.C.map(c => c[1]);
        boxFaces(bx, p.id, sel === p.id);
        obTag(faces, n0, [Math.min(...xs), Math.min(...ys), bx.z0, Math.max(...xs), Math.max(...ys), bx.zs ? bx.zs[1] : bx.z1]);
      }),
    );
  }
  /* terrain in the memory of the graphics chip (shared/gl-view): new only for another map or selection */
  let TGL = null,
    tglOf = [];
  function terrainGl() {
    const now = [pieces, pieces.some(p => p.id === sel) ? sel : null, GLV.age];
    if (now.some((v, i) => v !== tglOf[i])) {
      TGL = GLV.terrain(pieces.flatMap(p => p.boxes.filter(b => b.f).map(b => [b, f => shade(f.m, f.s || f.n, sel === p.id)])), TGL);
      tglOf = now;
    }
    /* simple boxes (killzones without detailed pieces) are sent each time */
    pieces.forEach(p => p.boxes.forEach(b => b.f || boxFaces(b, p.id, sel === p.id)));
  }
  GLV.redraw(touch);
  function draw() {
    if (!cv.isConnected || $('p-kz').hidden) return;
    C0 = cam();
    OMc = ortho ? OM() : null;
    cx.setTransform(dpr, 0, 0, dpr, 0, 0);
    cx.clearRect(0, 0, W, H);
    labNew();
    const L = curLay(),
      bw = BW(),
      bh = BH(),
      dz = L.dz || { ax: 'x', d: 4 },
      ca = zoneRgb(lowZone(L)),
      cb = zoneRgb(1 - lowZone(L)),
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
    cx.strokeStyle = 'rgba(255,255,255,.06)';
    cx.lineWidth = 1;
    cx.beginPath();
    for (let x = 2; x < bw; x += 2) {
      vpLine(cx, [proj([x, 0, 0]), proj([x, bh, 0])], proj);
    }
    for (let y = 2; y < bh; y += 2) {
      vpLine(cx, [proj([0, y, 0]), proj([bw, y, 0])], proj);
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
      vpLine(cx, [a, b], proj);
      cx.stroke();
      cx.setLineDash([]);
    }
    faces = [];
    const gl = !ortho && GLV.on();
    if (gl) terrainGl();
    else terrainFaces();
    const late = [],
      nT = faces.length,
      act = o => PL && PL.s === o.m.s && PL.k === o.m.k,
      things = (mk ? tmkOn().filter(o => o.M.obj == null).concat(posOn()).filter(o => !act(o)) : []).concat(PL ? [{ m: PL, M: PL.M, act: 1 }] : []),
      marks = (mk ? mkNow() : []).filter(m => !m.off && !(PL && PL.M.obj === m.i));
    marks.forEach(({ x, y, z, i: mi }) => {
        const r = 0.79,
          n0 = faces.length,
          ms = mksGet(mi);
        if (ms && ms.o != null)
          ring(x, y, r + 0.28, `rgba(${sideRgb(ms.o)},.95)`, 4, ms.st === 'con' ? [6, 4] : null, z);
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
    if (gl) GLV.draw(cx, C0, FOC(), dist, W, H, dpr, TGL, faces);
    else {
      /* map view: everything that stands on the terrain is drawn after it, also under an upper floor */
      faces = ortho ? dSort(faces.slice(0, nT), [BW() / 2, BH() / 2, 1e6]).concat(faces.slice(nT).sort((p, q) => q.d - p.d)) : dSort(faces, C0.e);
      const FO = FOC();
      vpDraw(cx, faces, f => {
        poly(f.P, f.col, f.sc || (f.ns ? f.col : 'rgba(20,18,14,.55)'), f.H);
        if (f.D) vpPaint(cx, f.D, proj, FO, f.col);
      });
    }
    late.forEach(f => f());
    if (L.ov) ovTop(L.ov);
    dTags = [];
    mTags = [];
    edges();
    dHit = [];
    things.forEach(thingSym);
    if (lbl) {
      pieces.forEach(p =>
        (p.doors || []).forEach((d, i) => {
          const s = d.k === 'h' ? 'Hatch' : d.k === 'b' ? 'Breach' : 'Door';
          const q = proj([d.x, d.y, d.k === 'd' ? 2.3 : 2.9]);
          cx.font = '600 11px Barlow,sans-serif';
          cx.textAlign = 'center';
          const w = cx.measureText(s).width + 8,
            on = sel === 'door:' + p.id + ':' + i,
            y = labY(q[0] - w / 2, q[1] - 8, w, 15);
          if (y == null) return;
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
    pieces.forEach(p =>
      (p.doors || []).forEach((d, i) => {
        const id = 'door:' + p.id + ':' + i;
        dHit.push([...proj([d.x, d.y, ortho ? 0 : 1]).slice(0, 2), id, 1.6]);
      }),
    );
    /* without its label a tap on the marker itself opens it */
    marks.forEach(m => dHit.push([...proj([m.x, m.y, m.z]).slice(0, 2), 'mk:' + m.i, 1.6]));
    /* labels off: only the selected marker has its name */
    marks.filter(m => lbl || sel === 'mk:' + m.i).forEach(m => {
        const i = m.i,
          st = mksTxt(i);
        const q = proj([m.x, m.y, m.z + 0.95]),
          ms = mksGet(i),
          on = sel === 'mk:' + i;
        cx.font = '700 11.5px Barlow,sans-serif';
        cx.textAlign = 'center';
        let s, w;
        /* no room for the name: its number alone */
        [m.n, m.n.split(' ').pop()].some(n => {
          s = n + (st ? ' · ' + st : '');
          w = cx.measureText(s).width + 10;
          return on || labRow(q[0] - w / 2, q[1] - 9, w, 17) != null;
        });
        const y = labY(q[0] - w / 2, q[1] - 9, w, 17) ?? (on ? q[1] - 9 : null);
        if (y == null) return;
        cx.fillStyle =
          ms && ms.o != null
            ? `rgba(${sideDark(ms.o)},.95)`
            : on
              ? 'rgba(150,40,34,.95)'
              : 'rgba(233,215,122,.95)';
        cx.fillRect(q[0] - w / 2, y, w, 17);
        cx.fillStyle = (ms && ms.o != null) || on ? '#fff' : '#1a1c19';
        cx.fillText(s, q[0], y + 13);
        mTags.push([q[0] - w / 2, y, w, 17, 'mk:' + i]);
      });
    if (lbl || ter) {
      cx.textAlign = 'center';
      /* Terrain = letters, Labels = names. Both on: letter and name, on a phone the letter alone where the name has no room (zoom in) */
      const small = W < 560,
        bh = small ? 16 : 19;
      cx.font = `600 ${small ? 11 : 13}px Barlow,sans-serif`;
      pieces.slice().sort((a, b) => BIG.has(b.type) - BIG.has(a.type)).forEach(p => {
        const isSel = sel === p.id;
        let n;
        if (!p.ras) {
          if (!BIG.has(p.type) && !isSel) return;
          n = DESC[p.type][0];
        } else {
          const L = ter && p.lb ? p.lb : '',
            T = lbl || isSel ? (DESC[p.type] || ['?'])[0].replace(/ B$/, '') : '';
          n = [L, T].filter(Boolean).join(' · ');
          if (!n) return;
        }
        const q = proj([p.cx, p.cy, p.top + 0.6]);
        let w = cx.measureText(n).width + 10;
        /* no room for the name: the letter alone */
        if (!isSel && labRow(q[0] - w / 2, q[1] - 15, w, bh) == null && n !== p.lb) {
          if (!ter || !p.lb) return;
          w = cx.measureText((n = p.lb)).width + 10;
        }
        const y = labY(q[0] - w / 2, q[1] - 15, w, bh) ?? (isSel ? q[1] - 15 : null);
        if (y == null) return;
        cx.fillStyle = 'rgba(18,20,17,.78)';
        cx.fillRect(q[0] - w / 2, y, w, bh);
        cx.fillStyle = isSel ? '#ff8f86' : '#ece6d6';
        cx.fillText(n, q[0], y + bh - 5);
      });
    }
    /* map view: the names leave the objective markers free */
    if (ortho)
      marks.forEach(m => {
        const q = proj([m.x, m.y, 0]),
          e = proj([m.x + 0.79, m.y, 0]),
          r = Math.hypot(e[0] - q[0], e[1] - q[1]);
        labs.push([q[0] - r, q[1] - r, 2 * r, 2 * r, 1]);
      });
    things.forEach(thingName);
    overlay();
    if (PL) drawGrip();
    if (L.empty && !things.length) {
      const msg = 'No map selected yet';
      cx.fillStyle = 'rgba(18,20,17,.8)';
      cx.font = '600 18px Barlow,sans-serif';
      const w = cx.measureText(msg).width + 24;
      cx.fillRect(W / 2 - w / 2, H / 2 - 18, w, 34);
      cx.fillStyle = '#ece6d6';
      cx.textAlign = 'center';
      cx.fillText(msg, W / 2, H / 2 + 5);
    }
    /* what a tap or a drag does now; nothing else is written on the map */
    const lg = meas ? 'Measure: tap two points on the floor' : '';
    $('kzleg').textContent = lg;
    $('kzleg').hidden = !lg;
  }
  function poly(P, fill, stroke, H) {
    P = vpCut(P, proj);
    if (P.length < 3) return;
    if (H) H = H.map(h => vpCut(h, proj)).filter(h => h.length > 2);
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
    const near = tapNear(dHit, x, y);
    if (near) return near;
    if (!ortho) {
      const own = faces;
      if (GLV.on()) {
        faces = own.slice();
        terrainFaces();
      }
      const f = vpTop(faces.map(f => ({ pid: f.pid, P: vpCut(f.P, proj) })), x, y, f => f.pid !== 'm');
      faces = own;
      return f ? f.pid : null;
    }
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
    const w = Math.floor(W * dpr),
      h = Math.floor(H * dpr);
    if (cv.width === w && cv.height === h) return;
    cv.width = w;
    cv.height = h;
    touch();
  }
  const speed = vpSpeed();
  /* The drawing loop only runs while the map is on the screen (or nearly) and something moves or has changed. touch() = draw again */
  let seen = false,
    run = false,
    calm = 0;
  function wake() {
    calm = 0;
    if (run || !seen) return;
    run = true;
    last = 0;
    requestAnimationFrame(loop);
  }
  function touch() {
    dirty = true;
    wake();
  }
  new IntersectionObserver(
    l => {
      seen = l[l.length - 1].isIntersecting;
      if (seen) wake();
    },
    { rootMargin: '200px' },
  ).observe(cv);
  ['pointerdown', 'pointermove', 'pointerup', 'pointercancel', 'wheel'].forEach(t => cv.addEventListener(t, wake, { passive: true }));
  function loop(ts) {
    if (!seen || (!spin && ++calm > 60)) {
      run = false;
      return;
    }
    const dt = Math.min(100, ts - (last || ts));
    last = ts;
    idle += dt;
    if (spin && !ortho && !meas && idle > 2500 && !drag) {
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
      touch();
    }
    if (Math.abs(tPN[0] - PN[0]) + Math.abs(tPN[1] - PN[1]) > 6e-3) {
      PN[0] += (tPN[0] - PN[0]) * k;
      PN[1] += (tPN[1] - PN[1]) * k;
      touch();
    }
    if (ortho && MV.step(ease(0.25, dt))) touch();
    if (speed(ts, dirty && !ortho && !GLV.on())) resize();
    if (dirty) {
      calm = 0;
      dirty = false;
      draw();
    }
    requestAnimationFrame(loop);
  }
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  let drag = null,
    pts = new Map();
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
    const cb2 = $('kzctr');
    if (cb2) cb2.textContent = 'Recenter';
  };
  fingerGuard(cv, pts, () => {
    drag = null;
    dragP = null;
    TF.end();
    MV.end();
  });
  /* 3D: zoom by f; the ground under pixel (x, y) stays where it is */
  const zoom3 = (f, x = W / 2, y = H / 2) => {
    const d = tDist;
    tDist = clamp(d / f, 8, 70);
    const q = ((1 - tDist / d) * d) / dist;
    panBy((W / 2 - x) * q, (H / 2 - y) * q);
  };
  /* 3D: two fingers zoom, turn, move or tilt */
  const tilt = dy => (tPitch = clamp(tPitch + dy * 0.006, 0.18, 1.5));
  const TF = twoFingers((f, a, t, p, d) => {
    tYaw += a;
    if (t) tilt(t);
    if (f !== 1) zoom3(f, ...p);
    panBy(...d);
  });
  cv.addEventListener('pointerdown', e => {
    pts.set(e.pointerId, [e.clientX, e.clientY]);
    drag = { x: e.clientX, y: e.clientY, mv: 0 };
    idle = 0;
    dragP = null;
    if (pts.size === 2) return;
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
  });
  cv.addEventListener('pointermove', e => {
    if (!pts.has(e.pointerId)) return;
    pts.set(e.pointerId, [e.clientX, e.clientY]);
    idle = 0;
    if (pts.size === 2) {
      (ortho ? MV.fingers : TF.step)(...[...pts.values()].map(relXY));
      if (drag) drag.mv = 99;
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
    if (ortho) {
      if (drag.mv < 6) return;
      if (e.shiftKey || e.buttons & 6) MV.turn(dx * 0.008);
      else MV.move(dx, dy);
      return;
    }
    if (drag.mv < 6) return;
    /* the mouse turns and tilts with Shift or the right button */
    if (!(e.shiftKey || e.buttons & 6)) return panBy(dx, dy);
    tYaw -= dx * 0.008;
    tilt(dy);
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
    if (PL && drag && (dragP || drag.mv < 6) && pts.size === 1) {
      /* a tap: it jumps there */
      if (drag.mv < 6 && !(dragP && dragP.grip)) plMoveTo(...rel(e), true);
      dragP = null;
      info();
      pts.delete(e.pointerId);
      drag = null;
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
        touch();
        info();
      }
      pts.delete(e.pointerId);
      if (!pts.size) {
        drag = null;
      }
      return;
    }
    if (drag && drag.mv < 6 && pts.size === 1) {
      const [sx, sy] = rel(e);
      const id = pick(sx, sy);
      const door = /^door:/.test(id || '');
      sel = id === sel && !door ? null : id;
      touch();
      info();
      if (door) popDoor(id);
    }
    pts.delete(e.pointerId);
    if (!pts.size) {
      drag = null;
    } else if (drag) [drag.x, drag.y] = [...pts.values()][0]; // the finger that stays goes on from where it is
  };
  cv.addEventListener('pointerup', e => {
    TF.end();
    if (ortho) MV.end();
    up(e);
  });
  cv.addEventListener('pointercancel', e => {
    TF.end();
    if (ortho) MV.end();
    pts.delete(e.pointerId);
    drag = null;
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
      return `<h3>${esc(m.n)}</h3>${st ? `<p class="sm"><b>${esc(st)}</b></p>` : ''}${G ? mcPanel(i) : `<p class="hint">During a game you set here who controls the marker and which operative performs the mission action.</p>`}<details class="sm fold" data-k="mkr" ${OPEN.has('mkr') ? 'open' : ''}><summary>Rules of objective markers</summary><ul class="sm"><li>An operative contests a marker if the marker is within its control range (1").</li><li>A player controls it if the total APL of their operatives contesting it is greater than the opponent's.</li><li>40 mm marker at X ${f1(m.x)} · Y ${f1(m.y)}.</li></ul></details>${plDef(-1, 'obj' + i) ? `<p><button data-kz="tmk-put" data-v="-1|obj${i}">Move it</button></p>` : ''}${back}`;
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
      h: `${S.cfg.kz === 'volkus' ? vdoorHtml() : '<ul class="rl"><li>Accessible and Heavy terrain.</li></ul>'}${srcLine(S.cfg.kz)}`,
    };
  }
  function info() {
    const el = $('kzinfo');
    const kz = KZ[S.cfg.kz];
    const bw = BW(),
      bh = BH();
    /* it no longer exists (undo, new game) */
    if (PL && (!(PL.M = plDef(PL.s, PL.k, PL.bs)) || !(plMap() || PL.M.op))) PL = null;
    if (/^tmk:/.test(sel || '') && !plSelHtml(sel.slice(4))) sel = null;
    $('kzplace').hidden = !PL;
    el.hidden = !!PL;
    if ($('p-kz').classList.toggle('pl-on', !!PL) !== !!info.pl) {
      info.pl = !!PL;
      resize();
    }
    if (PL) {
      $('kzplace').innerHTML = plPanel(PL, plHeights(), PLst);
      return;
    }
    if (meas) {
      const dd = mA && mB ? Math.hypot(mB[0] - mA[0], mB[1] - mA[1]) : null;
      el.innerHTML = `<h3>Measure</h3><p class="sm">Tap point A and then point B on the board. A third tap starts a new measurement. The rings around A show 1", 2", 3" and 6". Measurements are horizontal on the floor.</p>${
        dd != null
          ? `<p style="font-family:var(--hd);font-size:30px;margin:4px 0">${f1(dd)}</p>${CM() ? `<p class="hint" style="margin-top:-2px">= ${fin(dd)} · rules distances stay in inches</p>` : ''}<div class="row">${[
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
      el.innerHTML = (mapLate() ? mapPick() : '') + tmkBox() + `<details class="fold kzr" data-k="kzr" ${OPEN.has('kzr') ? 'open' : ''}><summary><h3>Rules of Killzone ${esc(kz.n)}</h3></summary><ul class="sm">${kz.rules.map(r => `<li><b>${esc(r[0])}:</b> ${esc(r[1])}</li>`).join('')}</ul>${srcLine(S.cfg.kz)}</details>`;
      return;
    }
    const d = DESC[p.type] || ['Terrain', []],
      base = p.type === 'strongholdB' ? DESC.stronghold[1].concat(d[1].slice(1)) : d[1];
    const [x0, y0, x1, y1] = p.bb;
    el.innerHTML = `<h3>${p.ras && p.lb ? esc(p.lb) + ' · ' : ''}${esc(d[0])}</h3>${p.ras && !p.fix ? '<p class="hint">Footprint and position from the official map, height estimated.</p>' : ''}<p class="sm"><b>Distance to the edges:</b> left ${f1(x0)} · right ${f1(bw - x1)} · edge A ${f1(y0)} · edge B ${f1(bh - y1)} · centreline ${f1(clDist(p.bb))}</p><ul class="sm">${base.map(x => `<li>${esc(x)}</li>`).join('')}</ul><p class="sm"><button data-kz="desel" style="min-height:34px;padding:2px 10px">Deselect</button></p>`;
  }
  function cmd(c, el) {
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
      touch();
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
    if (c === 'ter') {
      ter = !ter;
      $('kzter').textContent = 'Terrain: ' + (ter ? 'on' : 'off');
    }
    if (c === 'lbl') {
      lbl = !lbl;
      $('kzlbl').textContent = 'Labels: ' + (lbl ? 'on' : 'off');
    }
    if (c === 'mk') {
      mk = !mk;
      $('kzmk').textContent = 'Markers: ' + (mk ? 'on' : 'off');
    }
    /* back to the lists: nothing is selected, measured or being placed */
    if (c === 'desel') {
      sel = PL = null;
      if (meas) return cmd('meas');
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
      if (c === 'pl-up') PL.fz = PL.z = plR2(clamp(PL.z + v * PLst, 0, 12));
      if (c === 'pl-bs') {
        const l = PL.M.l,
          i = l.reduce((a, d, j) => (Math.abs(d - PL.M.mm[0]) < Math.abs(l[a] - PL.M.mm[0]) ? j : a), 0);
        PL.bs = l[clamp(i + +v, 0, l.length - 1)];
        PL.M = plDef(PL.s, PL.k, PL.bs);
        plXY(PL.x, PL.y, PL.z);
      }
      if (c === 'pl-lv') {
        PL.lv = +v;
        PL.fz = PL.M.b && !PL.M.wall && PL.lv ? PL.lv : undefined;
        if (PL.fz) PL.z = PL.fz;
        else if (PL.M.wall) Object.assign(PL, (({ x, y, z, r }) => ({ x, y, z, r }))(plSnap(PL.x, PL.y, PL.lv)));
        else PL.z = plLevel(PL.x, PL.y, PL.lv, PL.M);
      }
      touch();
      if (/^pl-(ok|no|x)$/.test(c)) {
        const q = PL;
        PL = null;
        if (c === 'pl-ok') tmkPut(q.s, q.k, q.x, q.y, q.z, q.r, q.M.l && q.M.mm[0]);
        if (c === 'pl-no' && !q.q) plSkip(q.s, q.k);
        plAfter(q, c);
        if (q.q && c !== 'pl-x') placeNext(q);
        return;
      }
      info();
      return;
    }
    if (/^ps-/.test(c)) {
      const l = [0, 1, 2].flatMap(s => posList(s).map(x => ({ v: s + '|' + x.k, s, at: x.o.at })));
      if (c === 'ps-all') return placeAll(l.filter(x => x.s === +v && !x.at).map(x => x.v));
      if (c === 'ps-upd') return placeAll(l.filter(x => x.at && x.at.mv).map(x => x.v));
      push();
      l.forEach(x => plSet(x.s, x.v.slice(2), null));
      touch();
      render();
      return;
    }
    if (c === 'tmk-sel') {
      sel = sel === v ? null : v;
      touch();
      info();
      return;
    }
    if (c === 'tmk-del') {
      const [s, k] = v.split('|');
      sel = null;
      touch();
      tmkDel(+s, k);
      render();
      return;
    }
    if (c === 'meas') {
      PL = null;
      meas = !meas;
      mA = mB = null;
      $('kzmeas').textContent = meas ? 'Stop measuring' : 'Measure';
      $('kzmeas').classList.toggle('pri', meas);
      info();
    }
    touch();
  }
  window.KTK = {
    /* tools/test-3d.cjs: the 3D view from a given place; returns the picture and all faces, also those of the terrain */
    look: (y, p, d, x = 0, z = 0) => {
      [yaw, pitch, dist, PN[0], PN[1]] = [tYaw, tPitch, tDist, tPN[0], tPN[1]] = [y, p, d, x, z];
      ortho = false;
      draw();
      const own = faces;
      if (GLV.on()) {
        faces = own.slice();
        terrainFaces();
      }
      const F = faces.map(f => ({ col: f.col, pid: f.pid, P: vpCut(f.P, proj), H: (f.H || []).map(h => vpCut(h, proj)) }));
      faces = own;
      return { cv, W, H, F };
    },
    chip: GLV,
    show: build,
    maps: () => Object.keys(OFFL),
    putAt: (v, x, y, z, r) => {
      tmkPut(+v.split('|')[0], v.split('|')[1], x, y, z, r);
      touch();
      render();
    },
    pl: () => PL && { x: PL.x, y: PL.y, z: PL.z, r: PL.r, v: PL.s + '|' + PL.k, d: PL.M.d && PL.M.d[0] },
    plTo: (x, y, z) => {
      plXY(x, y, z || 0);
      info();
    },
    grip: () => gripPx(),
    tags: () => mTags.slice(),
    /* how the thing that is being placed was drawn */
    now: () => PL && placing,
    marks: () => mkNow(),
    sel: () => sel,
    setSel: v => {
      sel = v;
      touch();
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
  /* camera, switches, selection and the thing that is being placed, as data; with v = shows them again (ui/resume) */
  function view(v) {
    if (v) {
      if ([v.c, v.pn].flat().every(Number.isFinite)) {
        [yaw, pitch, dist] = [tYaw, tPitch, tDist] = v.c;
        PN = v.pn.slice();
        tPN = v.pn.slice();
      }
      MV.view(v.mv);
      ortho = !!v.o;
      [['ter', ter], ['lbl', lbl], ['mk', mk], ['dims', dims]].forEach(([k, on]) => !!v[k] !== on && cmd(k));
      if (!!v.spin !== spin && !ortho) cmd('spin');
      sel = v.sel || null;
      const M = v.pl && plDef(v.pl.s, v.pl.k, v.pl.bs);
      if (M) PL = Object.assign({}, v.pl, { M });
      btn();
      info();
      touch();
    }
    return { c: [tYaw, tPitch, tDist], pn: tPN, mv: MV.view(), o: ortho, ter, lbl, mk, dims, spin, sel, pl: PL && Object.assign({}, PL, { M: 0 }) };
  }
  return {
    view,
    build,
    resize,
    info,
    cmd,
    redraw: () => {
      touch();
    },
    btn,
    place,
    placing: () => !!PL,
    door: doorInfo,
    desc: DESC,
  };
})();

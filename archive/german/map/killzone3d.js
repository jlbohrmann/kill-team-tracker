/* map/killzone3d: 3D and top-down map: drawing, input, measuring, layout editor */
const K = (() => {
  const cv = $('kz'),
    cx = cv.getContext('2d');
  let PN = [0, 0],
    tPN = [0, 0],
    panM = false,
    pm = null,
    dTags = [],
    mTags = [];
  let dims = true,
    meas = false,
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
    door: [70, 58, 46],
    fire: [150, 110, 70],
    metal: [104, 110, 118],
    hatch: [176, 150, 82],
    breach: [86, 160, 104],
    pillar: [70, 74, 82],
    sarc: [72, 92, 86],
    pad: [44, 50, 54],
    gantry: [108, 128, 116],
    haz: [112, 128, 170],
  };
  const BIG = new Set(['stronghold', 'strongholdB', 'large', 'bunker', 'aruinL', 'mruin', 'cond', 'sarc']);
  const KZB = { gallowdark: [27.7, 23.85], tombworld: [27.7, 23.85] };
  const DESC = {
    stronghold: [
      'Stronghold',
      [
        'Obere Ebenen: Ceiling und Vantage',
        'Tür: Accessible und Heavy',
        'Fire Steps: Vantage, Insignificant, Exposed',
        'Kaputte Lüftung und alle Lücken in den Böden oben: Blocking (Errata Nov. 2026)',
        'Stronghold A: die drei Fässer sind Blocking und Heavy, die kleinen kaputten Brüstungen am Rand der Vantage-Fläche sind Insignificant und Exposed (darauf kann kein Base stehen)',
        'Alles andere: Heavy',
        'Condensed und Garrisoned Stronghold gelten hier',
      ],
    ],
    strongholdB: [
      'Stronghold B',
      [
        'Wie Stronghold A, zusätzlich eine höchste Ebene',
        'Die Lücke auf der unteren Vantage-Fläche ist Accessible',
        'Auf der höchsten Ebene darf nur ein befreundeter Operator stehen, und nur auf einer Seite',
      ],
    ],
    large: [
      'Große Ruine',
      [
        'Obere Ebene: Ceiling und Vantage, für Sichtlinien so hoch wie die erste Ebene eines Strongholds',
        'Brüstung oben: Light',
        'Tür: Accessible und Heavy',
        'Intakte Fenster: Barred und Heavy',
        'Alles andere: Heavy',
      ],
    ],
    small: ['Kleine Ruine', ['Heavy']],
    heavy: ['Heavy Rubble', ['Heavy']],
    light: ['Light Rubble', ['Light']],
    sterr: [
      'Stronghold-Gelände',
      [
        'In der Kartenlegende als Stronghold-Gelände geführt: ein einzeln gestelltes Teil aus dem Stronghold-Bausatz',
        'Welche Merkmale gelten, hängt vom Teil ab. Siehe Volkus-Regeln auf Wahapedia',
      ],
    ],
    gwall: [
      'Wand',
      [
        'Heavy und Wall: kein Bewegen oder Sehen hindurch',
        'Distanzen werden um die Wand herum gemessen (außer zu Bereichen wie Drop Zones)',
        'In Gallowdark zählen für Deckung und Obscured nur Ecken und Enden der Wand',
      ],
    ],
    ghatch: [
      'Wand mit Hatchway',
      [
        'Die Wand selbst ist Heavy und Wall',
        'Hatchways beginnen geschlossen: dann sind Access Point und Hatch Heavy und Wall',
        'Offen ist der Access Point Accessible, Insignificant und Exposed',
        'Operate Hatch (1AP): öffnen oder schließen, wenn der Access Point in Kontrollreichweite ist, auch mitten in Dash oder Reposition',
        'Nicht in gegnerischer Kontrollreichweite, und nicht schließen, wenn ein Gegner den offenen Access Point in Kontrollreichweite hat',
      ],
    ],
    gbreach: [
      'Wand mit Breach Point',
      [
        'Breach Points beginnen geschlossen: Access Point und Breach-Wand sind Heavy und Wall',
        'Breach (2AP) öffnet ihn dauerhaft. 1AP weniger mit „breach marker“, „grenadier“ oder „mine“ auf der Datenkarte oder einer Waffe mit Piercing 2 (nicht Blast oder Torrent)',
        'Operatoren direkt dahinter mit dem Access Point in Kontrollreichweite: je W6, bei 4+ APL −1 und Schaden',
        'Offen ist der Access Point Accessible, Insignificant und Exposed',
      ],
    ],
    gpillar: ['Säulen und Wandenden', ['Teil der Wände: Heavy und Wall']],
    sarc: ['Sarkophag', ['Light-Terrain']],
    debris: ['Trümmer', ['Light-Terrain']],
    tpad: [
      'Teleport-Pad',
      [
        'Die Legende führt runde Plattformen als Teleport-Pad (T). Auf den Karten von 2026 tragen sie ein „A“',
        'Exposed, Insignificant und Vantage. Nur ein Operator darauf, er berührt den Boden nicht',
        'Ab TP 2: Bei Charge, Fall Back oder Reposition darf er stattdessen auf das andere Pad versetzt werden (einmal pro Aktivierung)',
        'Ausrüstung nicht innerhalb 2"',
      ],
    ],
    gantS: ['Kurze Gantry', ['Boden: Accessible und Vantage', 'Stützen: Heavy', 'Berührende Gantries zählen als ein Geländeteil']],
    gantM: ['Mittlere Gantry', ['Boden: Accessible und Vantage', 'Stützen: Heavy', 'Berührende Gantries zählen als ein Geländeteil']],
    gantL: ['Lange Gantry', ['Boden: Accessible und Vantage', 'Stützen: Heavy', 'Berührende Gantries zählen als ein Geländeteil']],
    cond: [
      'Thermometric Condenser',
      [
        'Dach: Accessible und Vantage',
        'Innere Kante des Dachs: Exposed und Insignificant',
        'Zinnen auf dem Dach: Light',
        'Alles andere: Heavy',
      ],
    ],
    hazard: [
      'Hazardous Area',
      [
        'Keine Base darf sie berühren',
        'Vom Boden aus ist ein Ziel am Boden ungültig, wenn 4" Hazardous Area dazwischen liegen',
        'Von Vantage zum Boden (und umgekehrt) blockiert der Grundriss einer Gantry die Zielwahl',
      ],
    ],
    bunker: [
      'Bunker',
      [
        'Obere Ebene: Vantage, für Sichtlinien so hoch wie die der großen Ruine',
        'Fensteröffnungen: Blocking, Sicht aber zu und von ihnen',
        'Reinforced Rampart: Heavy, der unterste Teil zusätzlich Insignificant. Wer innen daran steht, hat Searchlight',
        'Betreten nur über „Garrisoning a Bunker“, höchstens vier Operatoren einer Seite',
        'Garnisonierte Operatoren: bessere Cover Saves und Bunker Fight',
        'Alles andere: Heavy',
      ],
    ],
    aruinL: [
      'Große Ruine',
      [
        'Obere Ebene: Ceiling und Vantage, für Sichtlinien so hoch wie die obere Ebene eines Bunkers',
        'Tür: Accessible und Heavy',
        'Offenes Fenster über dem Lüfter: Barred',
        'Lücken in Lüftern und verschlossenen Fenstern: Blocking',
        'Alles andere: Heavy',
      ],
    ],
    aruinS: ['Kleine Ruine', ['Heavy', 'Lücken in verschlossenen Fenstern: Blocking']],
    hwreck: ['Heavy Wreck', ['Heavy']],
    lwreck: ['Light Wreck', ['Light']],
    ldebris: ['Light Debris', ['Light', 'Lücken in Lüfter und Barrikaden: Blocking']],
    mruin: [
      'Manufactorum-Ruine',
      [
        'Obere Ebene: Vantage und Ceiling',
        'Tür: Accessible und Heavy',
        'Obere Brüstung: Light',
        'Kleine Lücken im Boden oben: Blocking',
        'Alles andere: Heavy',
      ],
    ],
    rcorner: ['Ruinenecke', ['Light']],
    capac: ['Capacitor Cluster', ['Heavy']],
    genshrine: ['Generator Shrine', ['Heavy und Electrified: Klettern daran macht W3+1 Schaden']],
    pylon: ['Galvanic Pylon', ['Rohre und Kabel zwischen den Pylonen: Ceiling', 'Alles andere: Heavy']],
    shock: ['Shock Array', ['Electrified und Obscuring', 'Weder Light noch Heavy, gibt keine Deckung']],
    barricade: ['Rockcrete Barricade', ['Light', 'Füße: Exposed und Insignificant']],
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
  function build() {
    const L = lay();
    pieces = L.g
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
  const OM = () => {
    const el = lay().el || {},
      m = dims ? 44 : 14,
      mx = el.l || el.r ? (dims ? 66 : 34) : m,
      my = el.t || el.b ? (dims ? 48 : 32) : m,
      bw = BW(),
      bh = BH();
    const sc = Math.min((W - 2 * mx) / bw, (H - 2 * my) / bh);
    return { sc, ox: (W - bw * sc) / 2, oy: (H + bh * sc) / 2 };
  };
  function floorAt(sx, sy) {
    if (ortho) {
      const o = OM();
      return [(sx - o.ox) / o.sc, (o.oy - sy) / o.sc];
    }
    C0 = cam();
    const F = FOC(),
      a = (sx - W / 2) / F,
      b = -(sy - H / 2) / F;
    const dr = [0, 1, 2].map(i => C0.f[i] + C0.r[i] * a + C0.u[i] * b);
    if (dr[2] >= 0) return null;
    const t = -C0.e[2] / dr[2];
    return [C0.e[0] + t * dr[0], C0.e[1] + t * dr[1]];
  }
  let OMc = null;
  function proj(p) {
    if (ortho) {
      const o = OMc || OM();
      return [o.ox + p[0] * o.sc, o.oy - p[1] * o.sc, 1000 - (p[2] || 0)];
    }
    const d = sub(p, C0.e);
    const z = dot(d, C0.f);
    const F = FOC();
    return [W / 2 + (dot(d, C0.r) * F) / z, H / 2 - (dot(d, C0.u) * F) / z, z];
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
    cx.fillStyle = bg || 'rgba(18,20,17,.82)';
    cx.fillRect(q[0] - w / 2, q[1] - 9, w, 17);
    cx.fillStyle = c || '#ece6d6';
    cx.fillText(s, q[0], q[1] + 4);
  }
  function ring(x, y, r, c, w, dash) {
    const P = [];
    for (let k = 0; k <= 40; k++) {
      const an = (k / 40) * Math.PI * 2;
      P.push(proj([x + Math.cos(an) * r, y + Math.sin(an) * r, 0.04]));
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
  function overlay() {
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
      const el = lay().el || {};
      if (!ortho) {
        tag([bw / 2, -2.4, 0], f1(bw) + ' · ' + (el.b || 'Kante A'), '#ece6d6');
        tag([bw / 2, bh + 1.2, 0], el.t || 'Kante B');
        if (el.l) tag([bw * 0.2, -2.4, 0], '◂ ' + el.l);
        if (el.r) tag([bw * 0.8, -2.4, 0], el.r + ' ▸');
      } else {
        const o = OM();
        const dy = 22 / o.sc;
        tag([bw / 2, -off - dy, 0], f1(bw) + ' · ' + (el.b || 'Kante A'), '#ece6d6');
        tag([bw / 2, bh + (0.55 * 22) / o.sc + 0.15, 0], el.t || 'Kante B');
      }
    }
    if (ortho) {
      const el = lay().el;
      if (el) {
        const o = OM();
        if (!dims) {
          if (el.b) tag([bw / 2, -14 / o.sc, 0], el.b);
          if (el.t) tag([bw / 2, bh + 14 / o.sc, 0], el.t);
        }
        const lx = (dims ? 50 : 17) / o.sc;
        if (el.l) vtag([-lx, bh / 2, 0], el.l, -Math.PI / 2);
        if (el.r) vtag([bw + (dims ? 24 : 17) / o.sc, bh / 2, 0], el.r, Math.PI / 2);
      }
    }
    const p = pieces.find(x => x.id === sel);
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
    if (ortho) {
      const P = [0, 1, 2, 3].map(i => proj(P3(i, z1)));
      faces.push({ P, d: 1000 - z1, col: shade(m, [0, 0, 1], hi, z1), pid, ns: b.ras, sc: b.ras ? 0 : 'rgba(20,18,14,.6)' });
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
      faces.push({ P, d: Math.hypot(...sub(ce, C0.e)), col: shade(m, n, hi), pid, ns: b.ras && !k });
    });
  }

  const ZNC = { P: 'rgba(232,146,104,.46)', p: 'rgba(236,206,186,.16)', N: 'rgba(104,178,204,.46)', n: 'rgba(196,222,226,.12)' };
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
  function vtag(p, s, ang) {
    const q = proj(p);
    cx.save();
    cx.translate(q[0], q[1]);
    cx.rotate(ang);
    cx.font = '600 12px Barlow,sans-serif';
    cx.textAlign = 'center';
    const w = cx.measureText(s).width + 8;
    cx.fillStyle = 'rgba(18,20,17,.82)';
    cx.fillRect(-w / 2, -9, w, 17);
    cx.fillStyle = '#ece6d6';
    cx.fillText(s, 0, 4);
    cx.restore();
  }
  function draw() {
    if (!cv.isConnected || $('p-kz').hidden) return;
    C0 = cam();
    OMc = ortho ? OM() : null;
    cx.setTransform(dpr, 0, 0, dpr, 0, 0);
    cx.clearRect(0, 0, W, H);
    const L = lay(),
      bw = BW(),
      bh = BH(),
      dz = L.dz || { ax: 'x', d: 4 },
      c0 = 'rgba(224,72,62,.28)',
      c1 = pve() ? 'rgba(156,194,91,.28)' : 'rgba(65,169,201,.28)',
      ca = !!dz.sw !== dzFl() ? c1 : c0,
      cb = !!dz.sw !== dzFl() ? c0 : c1,
      d = +dz.d || 3;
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
    if (!L.zn && !L.empty) {
      const ta = ca.replace('.28', '.09'),
        tb = cb.replace('.28', '.09');
      if (dz.ax === 'y') {
        poly(
          [
            [0, 0, 0.005],
            [bw, 0, 0.005],
            [bw, bh / 2, 0.005],
            [0, bh / 2, 0.005],
          ].map(proj),
          ta,
        );
        poly(
          [
            [0, bh / 2, 0.005],
            [bw, bh / 2, 0.005],
            [bw, bh, 0.005],
            [0, bh, 0.005],
          ].map(proj),
          tb,
        );
      } else {
        poly(
          [
            [0, 0, 0.005],
            [bw / 2, 0, 0.005],
            [bw / 2, bh, 0.005],
            [0, bh, 0.005],
          ].map(proj),
          ta,
        );
        poly(
          [
            [bw / 2, 0, 0.005],
            [bw, 0, 0.005],
            [bw, bh, 0.005],
            [bw / 2, bh, 0.005],
          ].map(proj),
          tb,
        );
      }
    }
    if (L.zn)
      L.zn.forEach(z =>
        poly(
          [
            [z[0], z[1], 0.01],
            [z[2], z[1], 0.01],
            [z[2], z[3], 0.01],
            [z[0], z[3], 0.01],
          ].map(proj),
          ZNC[z[4]] || 'rgba(0,0,0,0)',
        ),
      );
    else if (!L.empty) {
      if (dz.ax === 'y') {
        poly(
          [
            [0, 0, 0.01],
            [bw, 0, 0.01],
            [bw, d, 0.01],
            [0, d, 0.01],
          ].map(proj),
          ca,
        );
        poly(
          [
            [0, bh - d, 0.01],
            [bw, bh - d, 0.01],
            [bw, bh, 0.01],
            [0, bh, 0.01],
          ].map(proj),
          cb,
        );
      } else {
        poly(
          [
            [0, 0, 0.01],
            [d, 0, 0.01],
            [d, bh, 0.01],
            [0, bh, 0.01],
          ].map(proj),
          ca,
        );
        poly(
          [
            [bw - d, 0, 0.01],
            [bw, 0, 0.01],
            [bw, bh, 0.01],
            [bw - d, bh, 0.01],
          ].map(proj),
          cb,
        );
      }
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
        obTag(faces, n0, [Math.min(...xs), Math.min(...ys), bx.z0, Math.max(...xs), Math.max(...ys), bx.z1]);
      }),
    );
    const MKC = { or: [232, 137, 79], g: [163, 168, 174], k: [46, 46, 46], wh: [240, 240, 234] };
    if (mk || ED)
      L.mk.forEach(({ x, y, o }, mi) => {
        const r = 0.79,
          bc = MKC[o] || [233, 215, 122],
          n0 = faces.length,
          ms = !ED && mksGet(mi);
        if (ms && ms.o != null)
          ring(x, y, r + 0.28, ms.o ? 'rgba(65,169,201,.95)' : 'rgba(224,72,62,.95)', 4, ms.st === 'con' ? [6, 4] : null);
        else ring(x, y, r + 0.22, 'rgba(255,248,220,.75)', 2);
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
            const c = [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2, 0.15];
            if (dot(n, sub(C0.e, c)) <= 0) continue;
            const sh = 0.6 + 0.4 * Math.max(0, dot(n, LV));
            faces.push({
              P: [
                [p[0], p[1], 0],
                [q[0], q[1], 0],
                [q[0], q[1], 0.3],
                [p[0], p[1], 0.3],
              ].map(proj),
              d: Math.hypot(...sub(c, C0.e)),
              col: `rgb(${(bc[0] * 0.85 * sh) | 0},${(bc[1] * 0.85 * sh) | 0},${(bc[2] * 0.85 * sh) | 0})`,
              pid: 'm',
              sc: o === 'k' ? 'rgba(230,226,214,.7)' : 0,
            });
          }
        faces.push({
          P: pts.map(p => proj([p[0], p[1], 0.3])),
          d: ortho ? -1 : Math.hypot(...sub([x, y, 0.3], C0.e)) - 0.01,
          col: `rgb(${bc[0]},${bc[1]},${bc[2]})`,
          pid: 'm',
          sc: o === 'k' ? 'rgba(230,226,214,.8)' : 'rgba(20,18,14,.6)',
        });
        for (let k = n0; k < faces.length; k++) faces[k].pid = 'mk:' + mi;
        obTag(faces, n0, [x - r, y - r, 0, x + r, y + r, 0.3]);
      });
    faces = dSort(faces, ortho ? [BW() / 2, BH() / 2, 1e6] : C0.e);
    faces.forEach(f => poly(f.P, f.col, f.sc || (f.ns ? f.col : 'rgba(20,18,14,.55)')));
    if (L.ov) ovTop(L.ov);
    dTags = [];
    mTags = [];
    if (lbl && !ED) {
      pieces.forEach(p =>
        (p.doors || []).forEach((d, i) => {
          const s = d.k === 'h' ? 'Luke' : d.k === 'b' ? 'Bresche' : 'Tür';
          const q = proj([d.x, d.y, d.k === 'd' ? 2.3 : 2.9]);
          cx.font = '600 11px Barlow,sans-serif';
          cx.textAlign = 'center';
          const w = cx.measureText(s).width + 8,
            on = sel === 'door:' + p.id + ':' + i;
          cx.fillStyle = on ? 'rgba(150,40,34,.95)' : 'rgba(70,58,46,.92)';
          cx.fillRect(q[0] - w / 2, q[1] - 8, w, 15);
          cx.strokeStyle = '#d9b77a';
          cx.lineWidth = 1;
          cx.strokeRect(q[0] - w / 2 + 0.5, q[1] - 7.5, w - 1, 14);
          cx.fillStyle = '#f3e6c8';
          cx.fillText(s, q[0], q[1] + 3);
          dTags.push([q[0] - w / 2, q[1] - 8, w, 15, 'door:' + p.id + ':' + i]);
        }),
      );
    }
    if ((lbl || sel) && !ED && (mk || ED))
      L.mk.forEach((m, i) => {
        const st = mksTxt(i);
        const s = 'Ziel ' + (i + 1) + (st ? ' · ' + st : '');
        const q = proj([m.x, m.y, 0.95]);
        cx.font = '700 11.5px Barlow,sans-serif';
        cx.textAlign = 'center';
        const w = cx.measureText(s).width + 10,
          ms = mksGet(i),
          on = sel === 'mk:' + i;
        cx.fillStyle =
          ms && ms.o != null
            ? ms.o
              ? 'rgba(40,130,165,.95)'
              : 'rgba(190,56,46,.95)'
            : on
              ? 'rgba(150,40,34,.95)'
              : 'rgba(233,215,122,.95)';
        cx.fillRect(q[0] - w / 2, q[1] - 9, w, 17);
        cx.fillStyle = (ms && ms.o != null) || on ? '#fff' : '#1a1c19';
        cx.fillText(s, q[0], q[1] + 4);
        mTags.push([q[0] - w / 2, q[1] - 9, w, 17, 'mk:' + i]);
      });
    if (lbl) {
      cx.font = '600 13px Barlow,sans-serif';
      cx.textAlign = 'center';
      pieces.forEach(p => {
        const isSel = sel === p.id;
        let n;
        if (!p.ras) {
          if (!BIG.has(p.type) && !isSel && !ED) return;
          n = DESC[p.type][0];
        } else {
          const big = BIG.has(p.type);
          if (!p.lb && !isSel) return;
          n = (big && !ortho) || isSel ? (p.lb ? p.lb + ' · ' : '') + (DESC[p.type] || ['?'])[0] : p.lb;
        }
        const q = proj([p.cx, p.cy, p.top + 0.6]);
        const w = cx.measureText(n).width + 10;
        cx.fillStyle = 'rgba(18,20,17,.78)';
        cx.fillRect(q[0] - w / 2, q[1] - 15, w, 19);
        cx.fillStyle = isSel ? '#ff8f86' : '#ece6d6';
        cx.fillText(n, q[0], q[1] - 1);
      });
    }
    overlay();
    if (L.empty) {
      cx.fillStyle = 'rgba(18,20,17,.8)';
      const msg = S.cfg.kz === 'volkus' ? '' : 'Keine Karte gewählt';
      if (msg) {
        cx.font = '600 18px Barlow,sans-serif';
        const w = cx.measureText(msg).width + 24;
        cx.fillRect(W / 2 - w / 2, H / 2 - 18, w, 34);
        cx.fillStyle = '#ece6d6';
        cx.textAlign = 'center';
        cx.fillText(msg, W / 2, H / 2 + 5);
      }
    }
    $('kzleg').style.fontStyle = !ED && isPre(effLay()) ? 'italic' : '';
    $('kzleg').textContent =
      (ED
        ? 'Bearbeiten: ' + layName(ED.id) + ' · Gelände und Marker ziehen'
        : meas
          ? 'Messen: zwei Punkte auf dem Boden antippen'
          : layName(effLay()) +
            (isPre(effLay()) ? ' (vorläufige Karte)' : '') +
            (S.cfg.layout && !hasLay(S.cfg.layout) ? ' (noch nicht nachgebaut)' : '')) +
      (ortho ? ' · Kartenansicht' : '') +
      (L.empty ? '' : L.zn ? ' · orange: ' + pname(0) + ' · blau: ' + pname(1) : dzLeg(dz));
  }
  function poly(P, fill, stroke) {
    cx.beginPath();
    cx.moveTo(P[0][0], P[0][1]);
    for (let i = 1; i < P.length; i++) cx.lineTo(P[i][0], P[i][1]);
    cx.closePath();
    cx.fillStyle = fill;
    cx.fill();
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
    for (let i = faces.length - 1; i >= 0; i--) {
      if (faces[i].pid !== 'm' && inPoly(x, y, faces[i].P)) return faces[i].pid;
    }
    return null;
  }
  function resize() {
    const r = cv.getBoundingClientRect();
    if (!r.width) return;
    dpr = Math.min(2, window.devicePixelRatio || 1);
    W = r.width;
    H = r.height;
    cv.width = W * dpr;
    cv.height = H * dpr;
    dirty = true;
  }
  function loop(ts) {
    const dt = Math.min(50, ts - (last || ts));
    last = ts;
    idle += dt;
    if (spin && !ortho && !meas && !ED && idle > 2500 && !drag) {
      tYaw += dt * 0.00012;
    }
    const k = 0.15;
    const dy = tYaw - yaw,
      dp = tPitch - pitch,
      dd = tDist - dist;
    if (Math.abs(dy) + Math.abs(dp) + Math.abs(dd) > 1e-4) {
      yaw += dy * k;
      pitch += dp * k;
      dist += dd * k;
      dirty = true;
    }
    if (Math.abs(tPN[0] - PN[0]) + Math.abs(tPN[1] - PN[1]) > 1e-3) {
      PN[0] += (tPN[0] - PN[0]) * k;
      PN[1] += (tPN[1] - PN[1]) * k;
      dirty = true;
    }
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
  const rel = e => {
    const r = cv.getBoundingClientRect();
    return [e.clientX - r.left, e.clientY - r.top];
  };
  const ubtn = () => {
    const b = $('kzunit');
    if (b) {
      b.textContent = 'Einheit: ' + (CM() ? 'cm' : 'Zoll');
      b.classList.toggle('on', CM());
    }
  };
  const btn = () => {
    ubtn();
    $('kzmap').classList.toggle('on', ortho);
    $('kz3d').classList.toggle('on', !ortho);
    $('kzspin').textContent = 'Rotation: ' + (spin ? 'an' : 'aus');
    $('kzspin').disabled = ortho;
    const pb = $('kzpan');
    if (pb) {
      pb.textContent = 'Verschieben: ' + (panM ? 'an' : 'aus');
      pb.classList.toggle('on', panM && !ortho);
      pb.disabled = ortho;
    }
    const cb2 = $('kzctr');
    if (cb2) cb2.textContent = 'Zentrieren';
  };
  cv.addEventListener('pointerdown', e => {
    cv.setPointerCapture(e.pointerId);
    pts.set(e.pointerId, [e.clientX, e.clientY]);
    drag = { x: e.clientX, y: e.clientY, mv: 0 };
    idle = 0;
    dragE = null;
    if (pts.size === 2) {
      const [a, b] = [...pts.values()];
      pinch = Math.hypot(a[0] - b[0], a[1] - b[1]);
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
      if (pinch && !ortho) {
        tDist = Math.max(18, Math.min(70, (tDist * pinch) / d));
      }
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
    if (ortho) return;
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
      l = Math.hypot(C.f[0], C.f[1]) || 1,
      fx = C.f[0] / l,
      fy = C.f[1] / l,
      bw = BW(),
      bh = BH();
    tPN[0] = clamp(tPN[0] - C.r[0] * dx * s + fx * dy * s, -bw / 2, bw / 2);
    tPN[1] = clamp(tPN[1] - C.r[1] * dx * s + fy * dy * s, -bh / 2, bh / 2);
    idle = 0;
  }
  cv.addEventListener('contextmenu', e => e.preventDefault());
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
      sel = id === sel && !ED ? null : id;
      dirty = true;
      info();
    }
    pts.delete(e.pointerId);
    if (!pts.size) {
      drag = null;
      pinch = 0;
    }
  };
  cv.addEventListener('pointerup', e => {
    pm = null;
    up(e);
  });
  cv.addEventListener('pointercancel', e => {
    pm = null;
    pts.delete(e.pointerId);
    drag = null;
    dragE = null;
  });
  cv.addEventListener(
    'wheel',
    e => {
      if (ortho) return;
      e.preventDefault();
      idle = 0;
      tDist = Math.max(18, Math.min(70, tDist * (1 + Math.sign(e.deltaY) * 0.08)));
    },
    { passive: false },
  );
  const num = (ke, v, st, mn, mx, extra) =>
    `<input type="number" data-ke="${ke}" value="${v}" step="${st}" min="${mn}" max="${mx}" style="width:84px" ${extra || ''}>`;
  const numL = (ke, v, st, mn, mx) =>
    CM() ? num(ke, fromIn(v), 0.1, Math.floor(mn * 2.54), Math.ceil(mx * 2.54 * 10) / 10, 'data-cm="1"') : num(ke, v, st, mn, mx);
  const uS = () => (CM() ? ' cm' : '"');
  const dname = q => (DESC[q.t] || ['Gelände'])[0];
  function editHtml() {
    const L = ED.lay,
      q = L.p.find(p => p.id === sel),
      slots = laySlots(S.cfg.kz),
      bw = BW(),
      bh = BH();
    return `<h3>Layout bearbeiten</h3>
  <label class="f">Speicherplatz<select data-ke="slot">${slots.map(s => `<option value="${s[0]}" ${s[0] === ED.id ? 'selected' : ''}>${esc(s[1])}${layTag(s[0])}</option>`).join('')}</select></label>
  ${L.g ? '<p class="hint">Diese Karte stammt aus dem Kartenbild. Du kannst Teile verschieben, in 90°-Schritten drehen oder weglassen, etwa wenn dein Tisch leicht abweicht. „Offizielle Karte laden“ stellt das Original wieder her.</p>' : ''}
  <p class="hint">Gelände oder Marker antippen und ziehen, oder die Werte eintragen. X läuft von 0 bis ${f1(bw)} ab der linken Kante, Y von 0 bis ${f1(bh)} ab Kante A. ${CM() ? 'Ein Gitterfeld ist 2" (5,08 cm), gezogen wird in 0,25"-Schritten (6,35 mm). Werte in cm.' : 'Ein Gitterfeld ist 2", gezogen wird in 0,25"-Schritten.'} In der Kartenansicht arbeitest du wie auf der Karte.</p>
  <div class="box"><h3>${q ? esc(dname(q)) : 'Gelände wählen'}</h3>${
    q
      ? `<div class="row"><label class="ckl">X ${numL('px', q.x, 0.25, 0, bw)}${uS()}</label><label class="ckl">Y ${numL('py', q.y, 0.25, 0, bh)}${uS()}</label>${L.g ? '' : `<label class="ckl">Winkel ${num('pr', q.r || 0, 15, -360, 360)}°</label>`}</div>
   <div class="row" style="margin-top:6px">${L.g ? '<button data-kz="ed-rot" data-v="-90">↺ 90°</button><button data-kz="ed-rot" data-v="90">↻ 90°</button><button data-kz="ed-rot" data-v="180">180°</button>' : '<button data-kz="ed-rot" data-v="-15">↺ 15°</button><button data-kz="ed-rot" data-v="15">↻ 15°</button><button data-kz="ed-rot" data-v="90">↻ 90°</button>'}<button data-kz="ed-hide">${q.h ? 'Wieder einsetzen' : 'Nicht verwendet'}</button></div>`
      : '<p class="hint">Tippe ein Geländeteil im Modell oder in der Liste an.</p>'
  }
   <div class="wr" style="margin-top:8px">${L.p
     .map(p => {
       const same = L.p.filter(x => x.t === p.t);
       const nr = same.length > 1 ? ' ' + (same.indexOf(p) + 1) : '';
       const lb = p.lb != null ? p.lb : p.id;
       return `<button data-kz="ed-sel" data-v="${esc(p.id)}" class="${p.id === sel ? 'on' : ''}" style="${p.h ? 'opacity:.45;text-decoration:line-through' : ''}">${L.g && lb ? esc(lb) + ' · ' : ''}${esc(dname(p))}${L.g && lb ? '' : nr}</button>`;
     })
     .join('')}</div></div>
  <div class="box"><h3>Drop Zones</h3><div class="row"><label class="ckl">An den <select data-ke="dzax" style="width:auto"><option value="x" ${L.dz.ax === 'x' ? 'selected' : ''}>kurzen Kanten (${f1(bh)})</option><option value="y" ${L.dz.ax === 'y' ? 'selected' : ''}>langen Kanten (${f1(bw)})</option></select></label>
   <label class="ckl">Tiefe ${numL('dzd', L.dz.d, 0.5, 1, 11)}${uS()}</label><label class="ckl"><input type="checkbox" data-ke="dzsw" ${L.dz.sw ? 'checked' : ''}> Seiten tauschen</label></div></div>
  <div class="box"><h3>Ziel-Marker (${L.mk.length})</h3>${L.mk.map((m, i) => `<div class="row" style="margin:4px 0"><b class="sm" style="min-width:28px">M${i + 1}</b><label class="ckl">X ${numL('mx-' + i, m.x, 0.25, 0, bw)}${uS()}</label><label class="ckl">Y ${numL('my-' + i, m.y, 0.25, 0, bh)}${uS()}</label><button data-kz="ed-delm" data-v="${i}" aria-label="Marker entfernen" style="min-height:36px;padding:0 10px">✕</button></div>`).join('')}<button data-kz="ed-addm">+ Marker</button></div>
  <div class="row"><button class="pri" data-kz="ed-save">Speichern</button><button data-kz="ed-cancel">Abbrechen</button>${offLay(ED.id) ? '<button data-kz="ed-off">Offizielle Karte laden</button>' : ''}</div>
  ${ED.msg ? `<p class="hint">${esc(ED.msg)}</p>` : ''}`;
  }
  function kzSelInfo(id) {
    const a = id.split(':');
    const back = `<p class="sm"><button data-kz="desel" style="min-height:36px">Schließen</button></p>`;
    if (a[0] === 'mk') {
      const i = +a[1],
        m = lay().mk[i];
      if (!m) return back;
      const G = g(),
        st = mksTxt(i);
      const MKN = { or: 'orange', g: 'grau', k: 'schwarz', wh: 'weiß' };
      return `<h3>Ziel-Marker ${i + 1}${m.o && MKN[m.o] ? ' (' + MKN[m.o] + ')' : ''}</h3><p class="sm">X ${f1(m.x)} · Y ${f1(m.y)} · 40-mm-Marker (Radius etwa 0,8")${st ? ' · <b>' + esc(st) + '</b>' : ''}</p><ul class="sm"><li>Ein Operator bestreitet einen Marker, wenn der Marker in seiner Kontrollreichweite (1") liegt.</li><li>Ein Spieler kontrolliert ihn, wenn die APL-Summe seiner Operatoren, die ihn bestreiten, größer ist als die des Gegners.</li><li>Crit Op: ${esc(S.cfg.crit || '—')}${S.cfg.crit ? ' – ' + 'die Regeln stehen im Wertungs-Tab.' : ''}</li></ul>${G ? mksRow(i) + `<p class="hint">Ändere, wer ihn hält und seinen Zustand; die Karte zeigt die Farbe des Spielers.</p>` : `<p class="hint">Während eines Spiels kannst du hier festlegen, wer den Marker hält und seinen Zustand (gesichert, geplündert …).</p>`}${back}`;
    }
    const p = pieces.find(x => x.id === a[1]),
      d = p && p.doors && p.doors[+a[2]];
    if (!d) return back;
    if (d.k === 'h' || d.k === 'b') {
      const D = DESC[d.k === 'h' ? 'ghatch' : 'gbreach'];
      return `<h3>${esc(D[0])}</h3><ul class="sm">${D[1].map(x => `<li>${esc(x)}</li>`).join('')}</ul>${back}`;
    }
    return `<h3>Tür · ${esc(p.lb ? p.lb + ' · ' : '')}${esc((DESC[p.type] || ['?'])[0])}</h3><p class="sm">Öffnung etwa ${f1(d.w || 1.75)} breit im Modell, damit 32-mm- und 40-mm-Bases hindurchpassen.</p><ul class="sm"><li>Türen in Volkus-Ruinen und Strongholds sind Accessible: Operatoren bewegen sich normal hindurch.</li><li>Der Türrahmen selbst ist Heavy-Gelände.</li>${S.cfg.kz === 'volkus' ? `<li>Door Fight (Volkus, 1AP): Nahkampf gegen einen Gegner auf der anderen Seite der Tür bis 2", als wäre er in Kontrollreichweite.</li>` : ''}</ul>${back}`;
  }
  function info() {
    const el = $('kzinfo');
    const kz = KZ[S.cfg.kz];
    const bw = BW(),
      bh = BH();
    if (ED) {
      el.innerHTML = editHtml();
      return;
    }
    if (meas) {
      const dd = mA && mB ? Math.hypot(mB[0] - mA[0], mB[1] - mA[1]) : null;
      el.innerHTML = `<h3>Messen</h3><p class="sm">Tippe Punkt A und dann Punkt B auf dem Spielbrett an. Ein dritter Tipp beginnt eine neue Messung. Die Ringe um A zeigen 1", 2", 3" und 6". Gemessen wird waagrecht auf dem Boden.</p>${
        dd != null
          ? `<p style="font-family:var(--hd);font-size:34px;margin:4px 0">${f1(dd)}</p>${CM() ? `<p class="hint" style="margin-top:-2px">= ${fin(dd)} · Regelabstände bleiben in Zoll</p>` : ''}<div class="row">${[
              [1, 'Kontrollreichweite'],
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
            ? '<p class="sm">Punkt A gesetzt. Jetzt Punkt B antippen.</p>'
            : ''
      }<p class="hint">Gemessen wird im Modell. Für echte Spielzüge am Tisch messen.${S.cfg.kz === 'gallowdark' || S.cfg.kz === 'tombworld' ? ' In dieser Killzone wird um Wände herum gemessen.' : ''}</p>`;
      return;
    }
    if (typeof sel === 'string' && /^(door|mk):/.test(sel)) {
      el.innerHTML = kzSelInfo(sel);
      return;
    }
    const p = pieces.find(x => x.id === sel);
    if (!p) {
      el.innerHTML = `<h3>Killzone ${esc(kz.n)}</h3><p class="sm">${esc(lenTxt(kz.d))} ${ortho ? 'Kartenansicht: von oben wie auf der Karte, Kante A unten.' : 'Ziehen zum Drehen, Mausrad oder zwei Finger zum Zoomen.'} Gelände antippen für Regeln und Abmessungen. Mit „Messen“ misst du beliebige Abstände auf dem Brett.</p>${layHint()}<ul class="sm">${kz.rules.map(r => `<li><b>${esc(r[0])}:</b> ${esc(r[1])}</li>`).join('')}</ul><p class="sm">${lnk(kz.url, 'Killzone-Regeln auf Wahapedia')}</p>`;
      return;
    }
    const d = DESC[p.type] || ['Gelände', []],
      base = p.type === 'strongholdB' ? DESC.stronghold[1].concat(d[1].slice(1)) : d[1];
    const [x0, y0, x1, y1] = p.bb;
    el.innerHTML = `<h3>${p.ras && p.lb ? esc(p.lb) + ' · ' : ''}${esc(d[0])}</h3>${p.ras ? '<p class="hint">Grundriss und Lage aus der offiziellen Karte, Höhe geschätzt.</p>' : ''}<p class="sm"><b>Abmessungen im Modell (angenähert):</b> ${f1(x1 - x0)} × ${f1(y1 - y0)}, Höhe ${f1(p.top)}${p.r % 90 ? ' (gedreht, Aussenmasse)' : ''}</p><p class="sm"><b>Abstand zu den Kanten:</b> links ${f1(x0)} · rechts ${f1(bw - x1)} · Kante A ${f1(y0)} · Kante B ${f1(bh - y1)} · Mittellinie ${f1(clDist(p.bb))}</p><ul class="sm">${base.map(x => `<li>${esc(x)}</li>`).join('')}</ul><p class="sm">${lnk(kz.url, 'Volltext auf Wahapedia')} · <button data-kz="desel" style="min-height:34px;padding:2px 10px">Auswahl aufheben</button></p>`;
  }
  function layHint() {
    const id = S.cfg.layout;
    const L = curLay();
    const col = L.mk.some(m => m.o === 'g' || m.o === 'k');
    const free = !L.empty && !(L.p || []).length;
    return `<p class="hint"><b>Layout:</b> ${esc(layName(id))}${id && !hasLay(id) ? ' – noch nicht nachgebaut. Mit „Layout bearbeiten“ stellst du die Karte einmal nach.' : id && LAYS[id] ? layTag(id) : id ? (free ? ' ✓ aus dem Kartenbild: Drop Zones und Ziel-Marker. Das Gelände stellt ihr selbst auf.' : ' ✓ aus dem Kartenbild auf Wahapedia nachgebaut. Grundrisse, Wände, Türen, Drop Zones und Marker folgen der Karte, die Höhen sind geschätzt. Die Buchstaben entsprechen der Kartenlegende.') : S.cfg.kz === 'volkus' ? ' – zur Orientierung. Offizielle Karten wählst du in der Aufstellung.' : ' – wähle in der Aufstellung eine Karte.'}</p>${col ? '<p class="hint">Die Ziel-Marker haben die Farben der Karte: der orange liegt auf der Seite der orangen Drop Zone (im Modell rot), der graue auf der Seite der grauen (im Modell blau), der schwarze in der Mitte.</p>' : ''}`;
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
    if (k === 'dzsw') L.dz.sw = v;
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
      tPN = [0, 0];
      if (!ortho) {
        tPitch = 0.72;
        tDist = 40;
        tYaw = Math.round(tYaw / (2 * Math.PI)) * 2 * Math.PI;
      }
      dirty = true;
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
      $('kzlbl').textContent = 'Beschriftung: ' + (lbl ? 'an' : 'aus');
    }
    if (c === 'mk') {
      mk = !mk;
      $('kzmk').textContent = 'Marker: ' + (mk ? 'an' : 'aus');
    }
    if (c === 'desel') {
      sel = null;
      info();
    }
    if (c === 'dims') {
      dims = !dims;
      $('kzdim').textContent = 'Abmessungen: ' + (dims ? 'an' : 'aus');
    }
    if (c === 'unit') {
      UNIT = CM() ? 'in' : 'cm';
      try {
        localStorage.setItem('kt-unit', UNIT);
      } catch (e) {}
      ubtn();
      info();
    }
    if (c === 'meas') {
      if (ED) return;
      meas = !meas;
      mA = mB = null;
      $('kzmeas').textContent = meas ? 'Messen beenden' : 'Messen';
      $('kzmeas').classList.toggle('pri', meas);
      info();
    }
    if (c === 'edit') {
      if (meas) cmd('meas');
      const kz = S.cfg.kz,
        sl = laySlots(kz);
      const pk = ML(S.cfg.mode) === 'pvp' && LAYMAP[S.cfg.pack] && LAYMAP[S.cfg.pack][kz] ? S.cfg.pack : null;
      const cur = S.cfg.layout && sl.some(s => s[0] === S.cfg.layout) ? S.cfg.layout : null;
      const id = cur || (pk ? pk + '-' + kz + '-1' : 'eigen-' + kz + '-1');
      ED = { id, lay: clone(LAYS[id] || offLay(id) || (kz === 'volkus' ? curLay() : emptyLay())), msg: '' };
      delete ED.lay.empty;
      ED.lay.dz = Object.assign({ ax: 'x', d: 4, sw: false }, ED.lay.dz);
      sel = null;
      ortho = true;
      btn();
      $('kzedit').textContent = 'Bearbeiten …';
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
    if (c === 'ed-def') {
      ED.lay = clone(DEFLAY);
      sel = null;
    }
    if (c === 'ed-off') {
      const o = offLay(ED.id);
      if (o) {
        ED.lay = clone(o);
        sel = null;
      }
    }
    if (c === 'ed-cancel' || c === 'ed-save') {
      if (c === 'ed-save') {
        const o = offLay(ED.id),
          same = o && JSON.stringify(o) === JSON.stringify(ED.lay);
        const where = same ? await dropLay(ED.id) : await saveLay(ED.id, ED.lay);
        S.cfg.layout = ED.id;
        if (typeof toast === 'function')
          toast(
            same
              ? 'Offizielle Karte wiederhergestellt.'
              : where === 'db'
                ? 'Layout gespeichert, auf allen deinen Geräten verfügbar.'
                : 'Layout gespeichert (nur auf diesem Gerät).',
          );
      }
      ED = null;
      sel = null;
      $('kzedit').textContent = 'Layout bearbeiten';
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
    setSel: v => {
      sel = v;
      dirty = true;
      info();
    },
    doors: () => pieces.map(p => [p.id, p.type, (p.doors || []).map(d => d.k + (d.w ? d.w : '')).join(' ')]),
    cmd: c => cmd(c),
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
    desc: DESC,
  };
})();

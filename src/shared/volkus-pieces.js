/* shared/volkus-pieces: The 14 Volkus terrain pieces A-N: one fixed shape each, used on every Volkus map and in the example game */
/* Sizes in inches, simple shapes. Every piece has its own small coordinate system: x to the right, y up, [0,0] = bottom left corner
   of its footprint (sz = [width, depth]) in the position r = 0. A map only says where the centre is and how far the piece is turned
   (r = 0/90/180/270 degrees counterclockwise), so a change here changes the piece on all maps.
   box = [x0, y0, z0, x1, y1, z1, material]; boxes of one piece must not overlap (the drawing order depends on it).
   doors = [x, y, width]; floors = heights of the levels an operative can stand on. */
const VPC = (() => {
  /* wall along x (or y) between a0 and a1 (its thickness), parts = [from, to, z0, z1, material] */
  const wx = (a0, a1, parts) => parts.map(([u0, u1, z0, z1, m]) => [u0, a0, z0, u1, a1, z1, m || 'stone']);
  const wy = (a0, a1, parts) => parts.map(([u0, u1, z0, z1, m]) => [a0, u0, z0, a1, u1, z1, m || 'stone']);
  /* barred window: thin uprights and one crossbar height, u0-u1 along the wall */
  const bars = (u0, u1, z0, z1) => {
    const n = Math.max(2, Math.round((u1 - u0) / 0.4)),
      r = [];
    for (let i = 1; i < n; i++) {
      const u = u0 + ((u1 - u0) * i) / n;
      r.push([u - 0.04, u + 0.04, z0, z1, 'metal']);
    }
    return r;
  };
  const P = {};
  /* A: stronghold, 8 x 6: ground floor, one upper floor, door in the left wall, three barrels in the back wall */
  P.A = {
    sz: [8, 6],
    floors: [3.1],
    doors: [[0.45, 4.2, 1.3]],
    box: [
      ...wx(0.05, 0.6, [
        [0.05, 0.6, 0, 3.1, 'dark'],
        [2.5, 3.3, 0, 2, 'dark'],
        [4.8, 5.6, 0, 2.7, 'dark'],
        [7.4, 7.95, 0, 2, 'dark'],
      ]),
      ...wx(0.3, 0.6, [
        [0.6, 1.9, 0, 3],
        [1.9, 2.5, 0, 2],
        [3.3, 4.8, 0, 1.3],
        [5.6, 6.4, 0, 2.7],
        [6.4, 7.4, 0, 1.7],
      ]),
      ...wy(7.4, 7.95, [
        [2.6, 3.4, 0, 1.5, 'dark'],
        [5.4, 5.95, 0, 2.3, 'dark'],
      ]),
      ...wy(7.4, 7.7, [
        [0.6, 1.7, 0, 2],
        [1.7, 2.6, 0, 1.2],
        [3.4, 4.6, 0, 1.6],
        [4.6, 5.4, 0, 1.9],
      ]),
      ...wx(5.4, 5.95, [
        [0.05, 0.6, 0, 5.7, 'dark'],
        [2.4, 3.2, 0, 4.5, 'dark'],
        [4.75, 5.55, 0, 3.1, 'dark'],
      ]),
      ...wx(5.4, 5.7, [
        [0.6, 1.1, 0, 5.4],
        [1.1, 2.4, 0, 3.5],
        ...bars(1.1, 2.4, 3.5, 4.8),
        [3.2, 4.75, 0, 3.5],
        ...bars(3.2, 4.2, 3.5, 4.2),
        [5.55, 6.8, 0, 1.5],
        [6.8, 7.4, 0, 2.1],
      ]),
      ...wy(0.05, 0.6, [[2.6, 3.4, 0, 5, 'dark']]),
      ...wy(0.3, 0.6, [
        [0.6, 1.5, 0, 3],
        [1.5, 2.2, 0, 3.5],
        [2.2, 2.6, 0, 4.6],
        [3.4, 3.55, 0, 3.5],
        [3.55, 4.85, 0, 2.4, 'gate'],
        [3.55, 4.85, 2.4, 3.5],
        ...bars(3.55, 4.85, 3.5, 4.8),
        [4.85, 5.4, 0, 5.2],
      ]),
      /* barrels: half outside, half inside the wall */
      ...[
        [1.55, 2],
        [4, 2],
        [6.3, 1.55],
      ].flatMap(([x, h]) => [
        [x - 0.55, 5.7, 0, x + 0.55, 5.95, h, 'rust'],
        [x - 0.55, 5.1, 0, x + 0.55, 5.4, h, 'rust'],
        [x - 0.35, 4.9, 0, x + 0.35, 5.1, h, 'rust'],
      ]),
      [0.6, 0.6, 3, 2.1, 1.1, 3.1, 'slab'],
      [0.6, 1.1, 3, 3, 3.45, 3.1, 'slab'],
      [0.6, 3.45, 3, 4.6, 3.95, 3.1, 'slab'],
      [0.6, 3.95, 3, 5.4, 5.4, 3.1, 'slab'],
    ],
  };
  /* B: stronghold, 8 x 8: ground floor, upper floor along the back wall, small top floor in the back left corner, door in the back wall */
  P.B = {
    sz: [8, 8],
    floors: [3.1, 6.1],
    doors: [[4, 7.55, 1.3]],
    box: [
      ...wx(0.05, 0.6, [
        [0.05, 0.6, 0, 1.7, 'dark'],
        [2.4, 3.2, 0, 2, 'dark'],
        [4.8, 5.6, 0, 1.8, 'dark'],
        [7.4, 7.95, 0, 2, 'dark'],
      ]),
      ...wx(0.3, 0.6, [
        [0.6, 2.4, 0, 1.1],
        ...bars(0.6, 2.4, 1.1, 1.6),
        [3.2, 4.8, 0, 1.7],
        [5.6, 7.4, 0, 1.1],
        ...bars(5.6, 7.4, 1.1, 1.6),
      ]),
      ...wy(7.4, 7.95, [
        [2.4, 3.2, 0, 2, 'dark'],
        [4.8, 5.6, 0, 3.6, 'dark'],
        [7.4, 7.95, 0, 4.25, 'dark'],
      ]),
      ...wy(7.4, 7.7, [
        [0.6, 2.4, 0, 1.3],
        [3.2, 4.8, 0, 1.7],
        [5.6, 7.4, 0, 1.5],
        ...bars(5.6, 7, 1.5, 2.4),
        [7, 7.4, 1.5, 2.4],
        [5.6, 7.4, 2.4, 3.8],
      ]),
      ...wy(0.05, 0.6, [
        [2.4, 3.2, 0, 1.7, 'dark'],
        [4.8, 5.6, 0, 3.4, 'dark'],
      ]),
      ...wy(0.3, 0.6, [
        [0.6, 2.4, 0, 1.3],
        [3.2, 4.8, 0, 1.65],
        [5.6, 7.4, 0, 1.5],
        ...bars(5.6, 7, 1.5, 2.4),
        [7, 7.4, 1.5, 2.4],
        [5.6, 7.4, 2.4, 3.5],
        [5.6, 6, 3.5, 4],
        ...bars(6, 7, 3.5, 5),
        [7, 7.4, 3.5, 5],
        [6, 7.4, 5, 6.4],
      ]),
      ...wx(7.4, 7.95, [
        [0.05, 0.6, 0, 7.4, 'dark'],
        [2.4, 3.2, 0, 6, 'dark'],
        [4.8, 5.6, 0, 4.1, 'dark'],
      ]),
      ...wx(7.4, 7.7, [
        [0.6, 2.4, 0, 3.5],
        [0.6, 1, 3.5, 5],
        ...bars(1, 2.2, 3.5, 5),
        [2.2, 2.4, 3.5, 5],
        [0.6, 2.4, 5, 6.7],
        [3.2, 3.35, 0, 2.4],
        [3.35, 4.65, 0, 2.4, 'gate'],
        [4.65, 4.8, 0, 2.4],
        [3.2, 4.8, 2.4, 3],
        [4.45, 4.8, 3, 4],
        [5.6, 7.4, 0, 3.5],
        ...bars(5.6, 7.4, 3.5, 3.9),
      ]),
      [0.6, 4.9, 3, 2.4, 5.8, 3.1, 'slab'],
      [2.4, 5.4, 3, 3.1, 5.8, 3.1, 'slab'],
      [5, 5.4, 3, 5.5, 5.8, 3.1, 'slab'],
      [5.5, 4.9, 3, 7.4, 5.8, 3.1, 'slab'],
      [0.6, 5.8, 3, 7.4, 7.4, 3.1, 'slab'],
      [0.6, 5.9, 6, 3, 7.4, 6.1, 'slab'],
    ],
  };
  /* C: large ruin, 6.5 x 4.5: long front wall with a barred window, short right wall with the door, one upper floor */
  P.C = {
    sz: [6.5, 4.5],
    floors: [3.55],
    doors: [[6.2, 1.6, 1.3]],
    box: [
      ...wx(0, 0.4, [
        [1.1, 1.6, 0, 4.2, 'dark'],
        [3.55, 4.05, 0, 4.5, 'dark'],
        [6.1, 6.5, 0, 5.1, 'dark'],
      ]),
      ...wx(0.2, 0.4, [
        [0, 0.7, 0, 1],
        [0.7, 1.1, 0, 3.4],
        [1.6, 3.55, 0, 4],
        [4.05, 6.1, 0, 1],
        [4.05, 4.35, 1, 2.8],
        ...bars(4.35, 5.6, 1, 2.8),
        [5.6, 6.1, 1, 2.8],
        [4.05, 6.1, 2.8, 4.2],
      ]),
      ...wy(6.1, 6.5, [[2.5, 3, 0, 4.4, 'dark']]),
      ...wy(6.1, 6.3, [
        [0.4, 0.95, 0, 4],
        [0.95, 2.25, 0, 2.4, 'gate'],
        [0.95, 2.25, 2.4, 4],
        [2.25, 2.5, 0, 4],
        [3, 3.25, 0, 3.5],
        [3.25, 4.2, 0, 1],
        [4.2, 4.5, 0, 0.4],
      ]),
      [0.8, 0.4, 3.45, 6.1, 3.4, 3.55, 'slab'],
      [1.6, 3.4, 3.45, 2.7, 3.85, 3.55, 'slab'],
      [2.7, 3.4, 3.45, 4, 3.65, 3.55, 'slab'],
    ],
  };
  /* D: large ruin, 3.75 x 5.75: short front wall with a barred window, long right wall with the door, one upper floor */
  P.D = {
    sz: [3.75, 5.75],
    floors: [3.55],
    doors: [[3.45, 1.6, 1.3]],
    box: [
      ...wx(0, 0.4, [
        [0.8, 1.3, 0, 4.6, 'dark'],
        [3.35, 3.75, 0, 5.1, 'dark'],
      ]),
      ...wx(0.2, 0.4, [
        [0, 0.5, 0, 0.9],
        [0.5, 0.8, 0, 3.8],
        [1.3, 3.35, 0, 1.2],
        [1.3, 1.65, 1.2, 2.8],
        ...bars(1.65, 2.9, 1.2, 2.8),
        [2.9, 3.35, 1.2, 2.8],
        [1.3, 3.35, 2.8, 4],
      ]),
      ...wy(3.35, 3.75, [
        [2.5, 3, 0, 4.6, 'dark'],
        [4.9, 5.4, 0, 4.3, 'dark'],
      ]),
      ...wy(3.35, 3.55, [
        [0.4, 0.95, 0, 4.25],
        [0.95, 2.25, 0, 2.4, 'gate'],
        [0.95, 2.25, 2.4, 4.25],
        [2.25, 2.5, 0, 4.25],
        [3, 4.9, 0, 4.25],
        [5.4, 5.75, 0, 3.4],
      ]),
      [0.4, 0.4, 3.45, 3.35, 3.55, 3.55, 'slab'],
      [1.8, 3.55, 3.45, 3.35, 4.05, 3.55, 'slab'],
      [2.8, 4.05, 3.45, 3.35, 5.6, 3.55, 'slab'],
    ],
  };
  /* E: small ruin, 5.5 x 3: long front wall, short right wall, tall corner, no floor */
  P.E = {
    sz: [5.5, 2.85],
    box: [
      ...wx(0, 0.5, [
        [0, 0.5, 0, 0.8, 'dark'],
        [2.55, 3.05, 0, 2, 'dark'],
        [5, 5.5, 0, 3, 'dark'],
      ]),
      ...wx(0.15, 0.4, [
        [0.5, 1, 0, 0.7],
        [1, 2.2, 0, 1],
        ...bars(1, 2.2, 1, 1.9),
        [2.2, 2.55, 0, 2],
        [3.05, 3.4, 0, 1.9],
        [3.4, 4.7, 0, 1.1],
        ...bars(3.4, 4.7, 1.1, 2),
        [4.7, 5, 0, 2.4],
      ]),
      ...wy(5.15, 5.4, [
        [0.5, 1, 0, 2.9],
        [1, 2, 0, 1],
        ...bars(1, 2, 1, 1.8),
        [2, 2.5, 0, 0.8],
      ]),
      [5, 2.5, 0, 5.5, 2.85, 0.8, 'dark'],
    ],
  };
  /* F: small ruin, 4.5 x 1.5: long front wall falling off to the right, stub on the left, tall corner, no floor */
  P.F = {
    sz: [4.5, 1.5],
    box: [
      ...wx(0, 0.5, [
        [0, 0.5, 0, 2.05, 'dark'],
        [2.5, 3.05, 0, 1.25, 'dark'],
      ]),
      ...wx(0.15, 0.4, [
        [0.5, 1.05, 0, 1.8],
        [1.05, 2.5, 0, 1.2],
        [3.05, 3.7, 0, 1],
        [3.7, 4.15, 0, 0.6],
        [4.15, 4.5, 0, 0.3],
      ]),
      ...wy(0.15, 0.4, [
        [0.5, 0.8, 0, 1.7],
        [0.8, 1.1, 0, 1.1],
        [1.1, 1.5, 0, 0.4],
      ]),
    ],
  };
  /* rubble: low heap with an upright plate */
  const heap = (w, d, m, z) => [
    [0, 0.12, 0, w, d - 0.12, z / 2, m],
    [0.2, 0.2, z / 2, w - 0.2, d - 0.2, z, m],
  ];
  /* G: heavy rubble, armour plate 1.75" high */
  P.G = {
    sz: [3.25, 1],
    box: [
      ...heap(3.25, 1, 'rub', 0.4),
      ...wx(0.4, 0.6, [
        [0.4, 2, 0.4, 1.75, 'metal'],
        [2, 2.5, 0.4, 1.6, 'metal'],
        [2.5, 2.8, 0.4, 1.2, 'metal'],
      ]),
    ],
  };
  /* H: heavy rubble, plate between two broken posts 1.8" high */
  P.H = {
    sz: [3, 1],
    box: [
      ...heap(3, 1, 'rub', 0.4),
      ...wx(0.4, 0.6, [
        [0.3, 0.6, 0.4, 1.65, 'rust'],
        [0.6, 1.9, 0.4, 1.8, 'metal'],
        [1.9, 2.2, 0.4, 1.6, 'rust'],
        [2.2, 2.5, 0.4, 1, 'rust'],
      ]),
    ],
  };
  /* I: light rubble, wide heap with a dome, 1.1" high */
  P.I = {
    sz: [3.5, 2],
    box: [
      [0, 0.6, 0, 0.5, 1.4, 0.35, 'lrub'],
      [0.5, 0.15, 0, 3, 1.85, 0.35, 'lrub'],
      [3, 0.55, 0, 3.5, 1.45, 0.35, 'lrub'],
      [0.6, 0.4, 0.35, 2.9, 1.6, 0.6, 'lrub'],
      [1.05, 0.45, 0.6, 2.35, 1.55, 0.85, 'lrub'],
      [1.3, 0.6, 0.85, 2.1, 1.4, 1.1, 'metal'],
    ],
  };
  /* J: light rubble, tilted plate up to 1.6" high */
  P.J = {
    sz: [2.35, 0.75],
    box: [
      ...heap(2.35, 0.75, 'lrub', 0.35),
      ...wx(0.3, 0.45, [
        [0.2, 0.6, 0.35, 1, 'stone'],
        [0.6, 0.9, 0.35, 1.35, 'stone'],
        [0.9, 1.45, 0.35, 1.6, 'stone'],
        [1.45, 1.8, 0.35, 1.3, 'stone'],
        [1.8, 2.15, 0.35, 0.8, 'stone'],
      ]),
    ],
  };
  /* K: light rubble, straight plate 1.25" high */
  P.K = {
    sz: [2.15, 0.75],
    box: [...heap(2.15, 0.75, 'lrub', 0.35), [0.2, 0.31, 0.35, 1.95, 0.42, 1.25, 'metal']],
  };
  /* L, M, N: the fire steps inside the strongholds: low, flat top to stand on */
  P.L = {
    sz: [3.6, 1.9],
    floors: [0.55, 0.7],
    box: [
      [0, 0.1, 0, 3.6, 1.8, 0.3, 'rub'],
      [0.25, 0.25, 0.3, 3.35, 1.65, 0.55, 'rub'],
      [1.65, 0.4, 0.55, 3, 1.5, 0.7, 'fire'],
    ],
  };
  P.M = {
    sz: [2.7, 1.7],
    floors: [0.55],
    box: [
      [0, 0.1, 0, 2.7, 1.6, 0.3, 'rub'],
      [0.25, 0.15, 0.3, 2.45, 1.3, 0.45, 'rub'],
      [0.5, 0.2, 0.45, 2.3, 1.25, 0.55, 'fire'],
    ],
  };
  P.N = {
    sz: [2.25, 1.1],
    floors: [0.5],
    box: [
      [0, 0, 0, 0.55, 1.1, 0.5, 'fire'],
      [0.6, 0.02, 0, 1.1, 1.08, 0.5, 'fire'],
      [1.15, 0.05, 0, 2.25, 1, 0.5, 'fire'],
    ],
  };
  return P;
})();
/* point of a piece -> point on the board; q = {id, x, y (centre), r} */
function vpAt(q, x, y) {
  const [w, d] = VPC[q.id].sz,
    u = x - w / 2,
    v = y - d / 2,
    k = (((Math.round((q.r || 0) / 90) % 4) + 4) % 4);
  const [a, b] = [[u, v], [-v, u], [-u, -v], [v, -u]][k];
  return [q.x + a, q.y + b];
}
/* colours of the pieces seen from above: light walls, darker floors (the top floor lighter), rubble, fire steps and doors in their own colours */
const VPMAP = { metal: '#a9b1bb', gate: '#e08a3c', rust: '#a5613f', rub: '#94765a', lrub: '#8f8a66', fire: '#b08650' };
const vpMapCol = (m, z1) => (m === 'slab' ? (z1 > 5 ? '#a19a82' : '#7f7a68') : VPMAP[m] || '#ddd5bd');

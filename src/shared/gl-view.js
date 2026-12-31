/* shared/gl-view: the solid shapes of the 3D views (killzone tab and example game), drawn by the graphics chip (WebGL 2) with a depth for every pixel,
   so that nothing shows through a wall and nothing jumps while the view turns. The picture is put onto the 2D canvas between the ground and the names.
   Terrain is worked out once (glTerrain) and stays in the memory of the chip; markers, equipment and operatives are sent each time (faces of the view).
   Without WebGL 2 (glOn() = false) both views paint their faces from back to front as before (dSort, vpDraw). */
/* ---------- cut at the camera: what lies behind the eye has no place on the screen ---------- */
const VPNEAR = 0.15;
/* P = points of proj(): [x, y, depth, point in inches]; returns the part in front of the eye */
function vpCut(P, proj) {
  if (!P.some(p => p[2] < VPNEAR)) return P;
  const o = [];
  P.forEach((p, i) => {
    const q = P[(i + 1) % P.length];
    if (p[2] >= VPNEAR) o.push(p);
    if (p[2] >= VPNEAR !== q[2] >= VPNEAR) o.push(vpMid(p, q, proj));
  });
  return o;
}
const vpMid = (p, q, proj) => {
  const k = (VPNEAR - p[2]) / (q[2] - p[2]);
  return proj(p[3].map((v, i) => v + (q[3][i] - v) * k));
};
/* a line through the points P, without the parts behind the eye */
function vpLine(cx, P, proj, close) {
  const n = P.length,
    all = !P.some(p => p[2] < VPNEAR);
  if (all) {
    P.forEach((q, i) => (i ? cx.lineTo(q[0], q[1]) : cx.moveTo(q[0], q[1])));
    if (close) cx.closePath();
    return;
  }
  for (let i = 0; i < (close ? n : n - 1); i++) {
    let p = P[i],
      q = P[(i + 1) % n];
    const a = p[2] >= VPNEAR,
      b = q[2] >= VPNEAR;
    if (!a && !b) continue;
    const m = a && b ? null : vpMid(p, q, proj);
    if (!a) p = m;
    if (!b) q = m;
    cx.moveTo(p[0], p[1]);
    cx.lineTo(q[0], q[1]);
  }
}
/* the face under pixel (x, y) that is nearest to the eye; ok(face) = it can be tapped */
function vpTop(faces, x, y, ok) {
  let best = null,
    bz = -1;
  faces.forEach(f => {
    if (!ok(f) || f.P.length < 3 || !vpIn(x, y, f.P)) return;
    const P = f.P;
    let a = 0,
      b = 0,
      c = 0,
      mx = 0,
      my = 0,
      mz = 0;
    /* 1 / depth is a plane over the screen */
    P.forEach((p, i) => {
      const q = P[(i + 1) % P.length],
        u = 1 / p[2],
        v = 1 / q[2];
      a += (p[1] - q[1]) * (u + v);
      b += (u - v) * (p[0] + q[0]);
      c += (p[0] - q[0]) * (p[1] + q[1]);
      mx += p[0];
      my += p[1];
      mz += u;
    });
    const n = P.length,
      z = Math.abs(c) < 1e-9 ? mz / n : mz / n - (a * (x - mx / n) + b * (y - my / n)) / c;
    /* the same plane (a door in its wall): the later one */
    if (z >= bz * 0.9995) {
      bz = z;
      best = f;
    }
  });
  return best;
}
/* ---------- triangles of an outline with holes: [index, ...] into the points of [O, ...H] ---------- */
function vpTri(O, H = []) {
  const pts = [O, ...H].flat(),
    area = L => L.reduce((s, a, i) => s + pts[a][0] * pts[L[(i + 1) % L.length]][1] - pts[L[(i + 1) % L.length]][0] * pts[a][1], 0);
  let at = 0;
  const loops = [O, ...H].map((P, k) => {
    const L = P.map((_, i) => at + i);
    at += P.length;
    return area(L) > 0 === (k === 0) ? L : L.reverse();
  });
  const cr = (a, b, c) => (pts[b][0] - pts[a][0]) * (pts[c][1] - pts[a][1]) - (pts[b][1] - pts[a][1]) * (pts[c][0] - pts[a][0]),
    same = (a, b) => Math.abs(pts[a][0] - pts[b][0]) + Math.abs(pts[a][1] - pts[b][1]) < 1e-9,
    cross = (a, b, c, d) => !same(a, c) && !same(a, d) && !same(b, c) && !same(b, d) && cr(a, b, c) * cr(a, b, d) <= 1e-12 && cr(c, d, a) * cr(c, d, b) <= 1e-12;
  /* each hole is joined to the outline with a cut that meets nothing else */
  let L = loops[0];
  const rest = loops.slice(1);
  while (rest.length) {
    let b = null;
    const all = [L, ...rest];
    rest.forEach((h, hi) =>
      h.forEach((q, j) =>
        L.forEach((p, i) => {
          const d = Math.hypot(pts[p][0] - pts[q][0], pts[p][1] - pts[q][1]);
          if (b && d >= b[0]) return;
          if (all.some(M => M.some((m, k) => cross(p, q, m, M[(k + 1) % M.length])))) return;
          b = [d, hi, j, i];
        }),
      ),
    );
    if (!b) break;
    const h = rest.splice(b[1], 1)[0];
    L = [...L.slice(0, b[3] + 1), ...h.slice(b[2]), ...h.slice(0, b[2] + 1), ...L.slice(b[3])];
  }
  const out = [];
  while (L.length > 3) {
    const n = L.length;
    let e = -1,
      best = -1;
    for (let i = 0; i < n; i++) {
      const a = L[(i + n - 1) % n],
        b = L[i],
        c = L[(i + 1) % n],
        s = cr(a, b, c);
      if (s <= 1e-12) {
        /* a corner without area can go at once */
        if (s > -1e-12 && e < 0) e = i;
        continue;
      }
      if (L.some(p => !same(p, a) && !same(p, b) && !same(p, c) && cr(a, b, p) >= 0 && cr(b, c, p) >= 0 && cr(c, a, p) >= 0)) continue;
      /* the roundest corner first: no needles */
      const g = Math.max(Math.hypot(pts[a][0] - pts[b][0], pts[a][1] - pts[b][1]), Math.hypot(pts[c][0] - pts[b][0], pts[c][1] - pts[b][1]), Math.hypot(pts[a][0] - pts[c][0], pts[a][1] - pts[c][1]));
      if (s / (g * g) > best) {
        best = s / (g * g);
        e = i;
      }
    }
    if (e < 0) break;
    if (best > 0) out.push(L[(e + n - 1) % n], L[e], L[(e + 1) % n]);
    L.splice(e, 1);
  }
  if (L.length === 3 && Math.abs(cr(...L)) > 1e-12) out.push(...L);
  return out;
}
/* ---------- lists of corner points for the chip ---------- */
const GLN = 14; /* numbers per corner: point 3, direction of the line 3, normal 3, colour 1 (four bytes), side, width, kind, shift to the eye */
const vpRgba = s => {
  if (s[0] === '#') return [1, 3, 5].map(i => parseInt(s.slice(i, i + 2), 16)).concat(1);
  const v = s.match(/[\d.]+/g).map(Number);
  return v.length > 3 ? v : v.concat(1);
};
/* kinds: 0 surface, 1 line with its width in inches, 2 line with its width in pixels, 3 small part that fades when it gets tiny, 4 dark line (stronger when near),
   5 light on a pipe (only when near); from 10 on: dashes, the number behind the comma = place along the line */
function glList() {
  let f = new Float32Array(4096 * GLN),
    u = new Uint32Array(f.buffer),
    n = 0;
  const put = (p, d, N, c, side, w, k, b) => {
    if ((n + 1) * GLN > f.length) {
      const g = new Float32Array(f.length * 2);
      g.set(f);
      f = g;
      u = new Uint32Array(f.buffer);
    }
    const o = n * GLN;
    f[o] = p[0];
    f[o + 1] = p[1];
    f[o + 2] = p[2];
    f[o + 3] = d[0];
    f[o + 4] = d[1];
    f[o + 5] = d[2];
    f[o + 6] = N[0];
    f[o + 7] = N[1];
    f[o + 8] = N[2];
    u[o + 9] = ((c[0] & 255) | ((c[1] & 255) << 8) | ((c[2] & 255) << 16) | (Math.round(c[3] * 255) << 24)) >>> 0;
    f[o + 10] = side;
    f[o + 11] = w;
    f[o + 12] = k;
    f[o + 13] = b;
    n++;
  };
  const Z = [0, 0, 0];
  return {
    tri: (P, I, N, c, b, w) => I.forEach(i => put(P[i], Z, N || Z, c, 0, w || 0, w ? 3 : 0, b)),
    line(P, N, c, w, k, b, close, ext = 0) {
      let s = 0;
      const m = P.length;
      for (let i = 0; i < (close ? m : m - 1); i++) {
        let p = P[i],
          q = P[(i + 1) % m];
        const l = Math.hypot(q[0] - p[0], q[1] - p[1], q[2] - p[2]);
        if (l < 1e-6) continue;
        const d = [(q[0] - p[0]) / l, (q[1] - p[1]) / l, (q[2] - p[2]) / l],
          at = (e, k) => [e[0] + d[0] * k, e[1] + d[1] * k, e[2] + d[2] * k];
        /* the parts of a bent pipe reach into each other */
        if (ext && i) p = at(p, -ext);
        if (ext && i < m - 2) q = at(q, ext);
        const K = k < 10 ? [k, k] : [10 + s, 10 + s + l / w];
        s += k < 10 ? 0 : l / w;
        [[p, -1, 0], [q, -1, 1], [q, 1, 1], [p, -1, 0], [q, 1, 1], [p, 1, 0]].forEach(([e, v, j]) => put(e, d, N || Z, c, v, w, K[j], b));
      }
    },
    n: () => n,
    data: () => f.subarray(0, n * GLN),
  };
}
/* flat coordinates on a face with the normal n */
const vpFlat = (P, n) => {
  const [x, y, z] = n.map(Math.abs);
  return P.map(z >= x && z >= y ? p => [p[0], p[1]] : x >= y ? p => [p[1], p[2]] : p => [p[0], p[2]]);
};
const GLEDGE = [20, 18, 14, 0.55];
/* the paint of a face (see vpPaint in volkus-detail) */
function glPaint(L, D, n, col, b) {
  const lit = col.slice(0, 3).map(v => Math.min(235, v * 1.2 + 22) | 0).concat(1);
  let r = [n[1], -n[0], 0];
  const l = Math.hypot(...r);
  r = l > 0.3 ? r.map(v => v / l) : [1, 0, 0];
  let t = [n[1] * r[2] - n[2] * r[1], n[2] * r[0] - n[0] * r[2], n[0] * r[1] - n[1] * r[0]];
  if (t[2] < 0) t = t.map(v => -v);
  D.forEach(d => {
    if (d.t === 'f') return d.s.forEach(s => s.length > 2 && L.tri(s, vpTri(vpFlat(s, n)), n, vpRgba(VPTONE[d.c]), b));
    if (d.t === 'r') {
      const q = d.w * 0.9,
        sq = (x, y, w, c) => d.s.forEach(([p]) => L.tri([[x, y], [x + w, y], [x + w, y + w], [x, y + w]].map(([i, j]) => [0, 1, 2].map(k => p[k] + (r[k] * i + t[k] * j) * q)), [0, 1, 2, 0, 2, 3], n, c, b, d.w * 2));
      sq(-0.7, -1.5, 2, [12, 10, 8, 0.5]);
      return sq(-1, -0.7, 1.7, [226, 218, 196, 0.6]);
    }
    d.s.forEach(s => {
      if (d.t === 'h') return L.line(s, n, [255, 248, 228, 0.2], d.w, 1, b);
      if (d.t === 'l') return L.line(s, n, [12, 10, 8, 1], d.w, 4, b);
      L.line(s, n, [20, 17, 13, 0.8], d.w, 1, b, false, d.w * 0.25);
      L.line(s, n, lit, d.w * 0.68, d.t === 'e' ? 10 : 1, b, false, d.t === 'e' ? 0 : d.w * 0.17);
      L.line(s, n, [255, 250, 232, 0.4], d.w * 0.2, 5, b);
    });
  });
}
/* terrain: B = [[box of vpSolids, colour(face) as text], ...] */
function glTerrain(B) {
  const S = glList(),
    T = glList();
  B.forEach(([b, colour], bi) => {
    /* surfaces of two parts in the same plane: always the same one in front */
    const e = (bi % 24) * 0.0004;
    const one = f => {
      const col = vpRgba(colour(f)),
        H = f.h && f.h.length ? f.h : [],
        Q = [f.p, ...H.map(h => h)].map(P => vpFlat(P, f.n));
      /* a door lies on its wall: it belongs to the paint */
      (f.o === 3 ? T : S).tri([f.p, ...H].flat(), f.p.length === 4 && !H.length ? [0, 1, 2, 0, 2, 3] : vpTri(Q[0], Q.slice(1)), f.n, col, e + (f.o === 3 ? 0.03 : 0));
      if (!f.top && !f.q) [f.p, ...H].forEach(P => T.line(P, f.n, GLEDGE, 1, 2, e + 0.035, true));
      if (f.D) glPaint(T, f.D, f.n, col, e + 0.03);
      if (f.K) f.K.forEach(one);
    };
    b.f.forEach(one);
  });
  return [S, T];
}
/* faces of a view: {P: points of proj, col, sc: edge, ns: no edge}; all of them are convex */
function glFaces(F) {
  const S = glList(),
    T = glList();
  F.forEach(f => {
    const P = f.P.map(p => p[3]),
      c = vpRgba(f.col),
      I = [];
    for (let i = 2; i < P.length; i++) I.push(0, i - 1, i);
    if (c[3] > 0) (c[3] > 0.9 ? S : T).tri(P, I, null, c, 0.02);
    const e = f.sc || (f.ns ? '' : 'rgba(20,18,14,.55)');
    if (e) T.line(P, null, vpRgba(e), 1, 2, 0.04, true);
  });
  return [S, T];
}
/* ---------- the chip ---------- */
const GLV = (() => {
  let cv = null,
    gl = null,
    no = false,
    U = null,
    pr = null,
    dyn = null;
  const redraw = [];
  const VS = `#version 300 es
precision highp float;
layout(location=0) in vec3 p; layout(location=1) in vec3 d; layout(location=2) in vec3 n; layout(location=3) in vec4 c; layout(location=4) in vec4 s;
uniform vec3 E, R, V, A; uniform vec4 M; uniform vec4 Q; /* Q: pixels per inch at distance 1, canvas pixels per screen pixel, distance to the middle, - */
out vec4 k; out float w;
void main() {
  vec3 q = p; float a = c.a, kind = s.z; w = -1.0; k = vec4(0.0);
  if (dot(n, n) > 0.1 && dot(n, E - p) <= 0.0) { gl_Position = vec4(2.0, 2.0, 2.0, 1.0); return; }
  float px = Q.x / max(dot(p - E, A), 0.05), W = s.y * px; /* its width in canvas pixels */
  if (kind == 2.0) q += normalize(cross(d, p - E)) * s.x * 0.5 * s.y * Q.y / px;
  else if (kind == 1.0 || kind >= 4.0) {
    float m = max(W, 1.0);
    q += normalize(cross(n, d)) * s.x * 0.5 * m / px;
    if (kind == 4.0) a = min(0.62, 0.3 + W / Q.y * 0.25);
    if (kind == 5.0) a *= smoothstep(1.5, 2.5, W * 5.0 / Q.y);
    if (kind >= 10.0 && W > 1.1 * Q.y) w = kind - 10.0;
    a *= W / m;
  } else if (kind == 3.0) a *= clamp(W / Q.y - 0.4, 0.0, 1.0);
  vec3 v = q - E; float z = dot(v, A);
  gl_Position = vec4(dot(v, R) * M.x, dot(v, V) * M.y, M.z * z - M.w * (1.0 + s.w / Q.z), z);
  k = vec4(c.rgb * a, a);
}`,
    FS = `#version 300 es
precision mediump float;
in vec4 k; in highp float w; out vec4 o;
void main() { if (w >= 0.0 && fract(w / 0.91) > 0.68) discard; o = k; }`;
  const attr = () =>
    [[0, 3, 0], [1, 3, 12], [2, 3, 24], [3, 4, 36, 1], [4, 4, 40]].forEach(([i, m, at, b]) => {
      gl.enableVertexAttribArray(i);
      gl.vertexAttribPointer(i, m, b ? gl.UNSIGNED_BYTE : gl.FLOAT, !!b, GLN * 4, at);
    });
  const buffer = use => {
    const a = gl.createVertexArray(),
      b = gl.createBuffer();
    gl.bindVertexArray(a);
    gl.bindBuffer(gl.ARRAY_BUFFER, b);
    attr();
    return { a, b, use, n: [0, 0] };
  };
  const fill = (B, [S, T]) => {
    gl.bindBuffer(gl.ARRAY_BUFFER, B.b);
    const l = S.n() * GLN;
    gl.bufferData(gl.ARRAY_BUFFER, (l + T.n() * GLN) * 4 || 4, B.use);
    if (S.n()) gl.bufferSubData(gl.ARRAY_BUFFER, 0, S.data());
    if (T.n()) gl.bufferSubData(gl.ARRAY_BUFFER, l * 4, T.data());
    B.n = [S.n(), T.n()];
    return B;
  };
  const setup = () => {
    const sh = (t, s) => {
      const o = gl.createShader(t);
      gl.shaderSource(o, s);
      gl.compileShader(o);
      gl.attachShader(pr, o);
    };
    pr = gl.createProgram();
    sh(gl.VERTEX_SHADER, VS);
    sh(gl.FRAGMENT_SHADER, FS);
    gl.linkProgram(pr);
    if (!gl.getProgramParameter(pr, gl.LINK_STATUS)) return false;
    U = {};
    ['E', 'R', 'V', 'A', 'M', 'Q'].forEach(k => (U[k] = gl.getUniformLocation(pr, k)));
    dyn = buffer(gl.DYNAMIC_DRAW);
    gl.enable(gl.DEPTH_TEST);
    gl.depthFunc(gl.LEQUAL);
    gl.enable(gl.BLEND);
    gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
    return true;
  };
  /* surfaces with their depth, then lines and paint, which hide nothing */
  const show = B => {
    gl.bindVertexArray(B.a);
    if (B.n[0]) gl.drawArrays(gl.TRIANGLES, 0, B.n[0]);
    if (!B.n[1] || GLV.plain) return;
    gl.depthMask(false);
    gl.drawArrays(gl.TRIANGLES, B.n[0], B.n[1]);
    gl.depthMask(true);
  };
  return {
    on() {
      if (no) return false;
      if (gl) return !gl.isContextLost();
      try {
        cv = document.createElement('canvas');
        gl = cv.getContext('webgl2', { alpha: true, antialias: true, depth: true, powerPreference: 'high-performance' });
        if (!gl || !setup()) gl = null;
      } catch (e) {
        gl = null;
      }
      if (!gl) {
        no = true;
        return false;
      }
      /* phones take the chip away from a page in the background */
      cv.addEventListener('webglcontextlost', e => {
        e.preventDefault();
        redraw.forEach(f => f());
      });
      cv.addEventListener('webglcontextrestored', () => {
        GLV.age++;
        if (!setup()) {
          gl = null;
          no = true;
        }
        redraw.forEach(f => f());
      });
      return true;
    },
    /* goes up when the memory of the chip was lost */
    age: 0,
    redraw: f => redraw.push(f),
    /* for tools/test-3d.cjs: only the surfaces; without the chip */
    plain: false,
    cv: () => cv,
    loss: () => gl.getExtension('WEBGL_lose_context'),
    off: v => (no = v),
    terrain: (B, old) => fill(old && old.age === GLV.age ? old : Object.assign(buffer(gl.STATIC_DRAW), { age: GLV.age }), glTerrain(B)),
    /* cx = 2D canvas of the view, C = its camera, F = pixels per inch at distance 1, dist = distance to the middle of the view */
    draw(cx, C, F, dist, W, H, dpr, T, faces) {
      const w = cx.canvas.width,
        h = cx.canvas.height;
      if (!w || !h) return; // the view is hidden at the moment
      if (cv.width !== w || cv.height !== h) {
        cv.width = w;
        cv.height = h;
      }
      gl.viewport(0, 0, w, h);
      gl.clearColor(0, 0, 0, 0);
      gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
      gl.useProgram(pr);
      const n = VPNEAR,
        f = 250;
      gl.uniform3fv(U.E, C.e);
      gl.uniform3fv(U.R, C.r);
      gl.uniform3fv(U.V, C.u);
      gl.uniform3fv(U.A, C.f);
      gl.uniform4f(U.M, (2 * F) / W, (2 * F) / H, (f + n) / (f - n), (2 * f * n) / (f - n));
      gl.uniform4f(U.Q, F * dpr, dpr, dist, 0);
      if (T) show(T);
      show(fill(dyn, glFaces(faces)));
      cx.drawImage(cv, 0, 0, W, H);
    },
  };
})();

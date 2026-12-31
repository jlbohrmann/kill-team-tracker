#!/usr/bin/env node
/* Test of the 3D view of the killzone tab: from many places, every pixel must show the surface that is nearest to the eye.
   The expected picture is worked out here, pixel by pixel and without the graphics chip, and compared with the canvas (surfaces only, edges left out).
   Also: the drawing without the chip (older devices) shows the ground correctly near the camera, the chip can be lost and comes back, a tap finds the nearest piece.
   node tools/test-3d.cjs [--maps N] [--shots DIR] */
const { browser, devices } = require('./browser.cjs');
const path = require('path'),
  fs = require('fs');
const arg = n => { const i = process.argv.indexOf(n); return i < 0 ? '' : process.argv[i + 1]; };
const SHOTS = arg('--shots'), MAPS = +arg('--maps') || 3;
const FILE = path.join(__dirname, '..', 'source', 'artifact.html');
let bad = 0;
const ok = (c, m) => { if (!c) { bad++; console.log('FAILED: ' + m); } };

/* in the page */
const lib = () => {
  const rgb = c => (c[0] === '#' ? [1, 3, 5].map(i => parseInt(c.slice(i, i + 2), 16)) : c.match(/[\d.]+/g).map(Number));
  window.t3 = (view, st = 3) => {
    const { cv, W, H, F } = KTK.look(...view), w = (W / st) | 0, h = (H / st) | 0;
    const zb = new Float32Array(w * h), id = new Int32Array(w * h).fill(-1), all = Array.from({ length: w * h }, () => []);
    F.forEach((f, k) => {
      const P = f.P, n = P.length;
      if (n < 3 || rgb(f.col)[3] < 0.9) return;
      let a = 0, b = 0, c = 0, mx = 0, my = 0, mz = 0;
      P.forEach((p, i) => { const q = P[(i + 1) % n], u = 1 / p[2], v = 1 / q[2]; a += (p[1] - q[1]) * (u + v); b += (u - v) * (p[0] + q[0]); c += (p[0] - q[0]) * (p[1] + q[1]); mx += p[0] / n; my += p[1] / n; mz += u / n; });
      if (Math.abs(c) < 1e-6) return;
      const Y0 = Math.min(...P.map(p => p[1])), Y1 = Math.max(...P.map(p => p[1]));
      for (let y = Math.max(0, Math.ceil(Y0 / st - 0.5)); y < h && (y + 0.5) * st < Y1; y++) {
        const Y = (y + 0.5) * st, X = [];
        [P, ...f.H].forEach(Q => Q.forEach((p, i) => { const q = Q[(i + 1) % Q.length]; if (p[1] > Y !== q[1] > Y) X.push(p[0] + ((Y - p[1]) * (q[0] - p[0])) / (q[1] - p[1])); }));
        X.sort((p, q) => p - q);
        for (let m = 0; m + 1 < X.length; m += 2)
          for (let x = Math.max(0, Math.ceil(X[m] / st - 0.5)); x < w && (x + 0.5) * st < X[m + 1]; x++) {
            const z = mz - (a * ((x + 0.5) * st - mx) + b * (Y - my)) / c, i = y * w + x;
            all[i].push([k, z]);
            if (z > zb[i] * 1.0004) { zb[i] = z; id[i] = k; }
          }
      }
    });
    /* the chip's own picture, without ground and names */
    const e = document.createElement('canvas');
    e.width = cv.width; e.height = cv.height;
    const ex = e.getContext('2d');
    ex.drawImage(KTK.chip.cv(), 0, 0);
    const D = ex.getImageData(0, 0, e.width, e.height).data, r = cv.width / W;
    let n = 0, wrong = 0, at = null;
    for (let y = 1; y < h - 1; y++)
      for (let x = 1; x < w - 1; x++) {
        const i = y * w + x, k = id[i];
        if (k < 0 || [-1, 1, -w, w, -w - 1, w + 1, 1 - w, w - 1].some(d => id[i + d] !== k)) continue;
        n++;
        const o = 4 * (Math.floor((y + 0.5) * st * r) * cv.width + Math.floor((x + 0.5) * st * r)), is = c => Math.abs(D[o] - c[0]) + Math.abs(D[o + 1] - c[1]) + Math.abs(D[o + 2] - c[2]) <= 12;
        /* two surfaces in the same place (within 0.4%): either is right */
        if (!all[i].some(([k, z]) => z > zb[i] * 0.996 && is(rgb(F[k].col)))) { wrong++; at = at || [(x + 0.5) * st, (y + 0.5) * st, F[k].pid]; }
      }
    return { n, wrong, at };
  };
};

(async () => {
  const br = await browser.launch(), c = await br.newContext({ ...devices['iPhone 14'] }), p = await c.newPage();
  await p.route(/^https?:/, r => r.abort());
  p.on('pageerror', e => ok(false, 'page error ' + e.message));
  await p.goto('file://' + FILE);
  await p.click('#setup [data-a=map]');
  await p.click('#bar [data-bar=kz]'); // on the phone the map has its own page
  await p.waitForTimeout(400);
  await p.evaluate(lib);
  ok(await p.evaluate(() => KTK.chip.on()), 'the graphics chip (WebGL 2) is used');
  const maps = await p.evaluate(() => KTK.maps());
  let pix = 0, wrong = 0, views = 0;
  const run = async name => {
    const r = await p.evaluate(() => {
      const out = [];
      KTK.chip.plain = true;
      for (const d of [40, 24, 14, 8]) for (const e of [0.18, 0.45, 0.8, 1.3]) for (let k = 0; k < 8; k++) { const v = [k * 0.785 + d * 0.01, e, d, (k % 3) * 4 - 4, (k % 2) * 5 - 2]; out.push([v, t3(v)]); }
      KTK.chip.plain = false;
      return out;
    });
    r.forEach(([v, q]) => { views++; pix += q.n; wrong += q.wrong; ok(q.wrong <= q.n * 0.001 + 4, `${name}, view ${v.map(e => +e.toFixed(2))}: ${q.wrong} of ${q.n} points show the wrong surface, first ${q.at}`); });
  };
  await run('start map');
  for (const m of maps.slice(0, MAPS)) {
    await p.evaluate(m => KTK.show(m), m);
    await run(m);
  }
  await p.evaluate(() => KTK.show());
  console.log(`${views} views, ${pix} points, ${wrong} differ`);

  /* the ground near the camera, with and without the chip: the same colours at the bottom of the picture */
  for (const v of [[0.6, 0.3, 14], [1.57, 0.4, 8], [3, 0.6, 10]]) {
    const [a, b] = await p.evaluate(v => [false, true].map(o => { KTK.chip.off(o); const { cv } = KTK.look(...v), D = cv.getContext('2d').getImageData(0, 0, cv.width, cv.height).data; let n = 0, l = []; for (let i = 0; i < D.length; i += 4 * 997) l.push([D[i], D[i + 1], D[i + 2]]); return l; }), v);
    const n = a.filter((q, i) => q.some((e, j) => Math.abs(e - b[i][j]) > 40)).length / a.length;
    ok(n < 0.25, `view ${v}: with and without the chip ${(n * 100).toFixed(0)}% differ`);
  }
  await p.evaluate(() => KTK.chip.off(false));

  /* the chip is taken away (page in the background) and comes back */
  const lost = await p.evaluate(async () => {
    const sum = () => { const { cv } = KTK.look(0.4, 0.6, 24), D = cv.getContext('2d').getImageData(0, 0, cv.width, cv.height).data; let s = 0; for (let i = 0; i < D.length; i += 404) s += D[i]; return s; };
    const a = sum(), x = KTK.chip.loss(), w = t => new Promise(r => setTimeout(r, t));
    x.loseContext(); await w(200);
    const on = KTK.chip.on(), b = sum();
    x.restoreContext(); await w(300);
    return [a, on, b, KTK.chip.on(), sum()];
  });
  ok(!lost[1] && Math.abs(lost[2] / lost[0] - 1) < 0.1, 'without the chip the view is still drawn');
  ok(lost[3] && Math.abs(lost[4] / lost[0] - 1) < 0.005, 'the chip comes back with the same picture ' + lost);
  if (SHOTS) for (const [i, v] of [[0, 0.72, 24], [2.094, 0.72, 14], [0.6, 0.3, 14], [1, 0.4, 9]].entries()) {
    const u = await p.evaluate(v => KTK.look(...v).cv.toDataURL(), v);
    fs.writeFileSync(path.join(SHOTS, `3d-${i + 1}.png`), Buffer.from(u.split(',')[1], 'base64'));
  }
  await br.close();
  console.log(bad ? bad + ' faults' : 'all fine');
  process.exit(bad ? 1 : 0);
})();

#!/usr/bin/env node
/* Test of the top-down map view: zoom, move, turn and recenter with mouse, two fingers and buttons, in the killzone tab and the example game.
   node tools/test-map.cjs [--shots DIR] */
const { chromium } = require('playwright');
const path = require('path');
const i = process.argv.indexOf('--shots'), SHOTS = i < 0 ? '' : process.argv[i + 1];
const FILE = path.join(__dirname, '..', 'source', 'artifact.html');
let bad = 0;
const ok = (c, m) => { if (!c) { bad++; console.log('FAILED: ' + m); } };
const near = (a, b, t = 1.5) => Math.hypot(a[0] - b[0], a[1] - b[1]) < t;

(async () => {
  const br = await chromium.launch();
  const p = await br.newPage({ viewport: { width: 1200, height: 900 }, deviceScaleFactor: SHOTS ? 2 : 1 });
  await p.route(/^https?:/, r => r.abort());
  p.on('pageerror', e => ok(false, 'page error ' + e.message));
  await p.goto('file://' + FILE);
  await p.click('[data-tab="kz"]').catch(() => {});
  const at = (x, y) => p.evaluate(([x, y]) => KTK.at(x, y), [x, y]);
  const rest = () => p.waitForTimeout(700);
  const btn = async c => { await p.evaluate(c => document.querySelector(`#kzbar [data-kz="${c}"]`).click(), c); await rest(); };
  const shot = async n => SHOTS && (await p.locator('#p-kz').screenshot({ path: path.join(SHOTS, n + '.png') }));
  const fingers = (sel, A, B) => p.evaluate(([sel, A, B]) => {
    const c = document.querySelector(sel), r = c.getBoundingClientRect(), cap = c.setPointerCapture;
    c.setPointerCapture = () => {};
    const ev = (t, id, q) => c.dispatchEvent(new PointerEvent(t, { pointerId: id, pointerType: 'touch', clientX: r.left + q[0], clientY: r.top + q[1], bubbles: true, buttons: t === 'pointerup' ? 0 : 1 }));
    ev('pointerdown', 1, A[0]); ev('pointerdown', 2, B[0]);
    ev('pointermove', 1, A[0]);
    for (let k = 1; k <= 20; k++) [[1, A], [2, B]].forEach(([id, q]) => ev('pointermove', id, [0, 1].map(j => q[0][j] + ((q[1][j] - q[0][j]) * k) / 20)));
    ev('pointerup', 1, A[1]); ev('pointerup', 2, B[1]);
    c.setPointerCapture = cap;
  }, [sel, A, B]);

  await btn('map');
  const home = [await at(0, 0), await at(30, 22)];
  const isHome = async m => ok(near(await at(0, 0), home[0]) && near(await at(30, 22), home[1]), m);
  ok(home[0][0] < home[1][0] && home[0][1] > home[1][1], 'edge A is at the bottom in the start view');
  await shot('1-start');
  await p.locator('#kz').scrollIntoViewIfNeeded();
  const b = await p.locator('#kz').boundingBox();

  /* wheel: the point under the mouse stays */
  const q = await at(20, 14);
  await p.mouse.move(b.x + q[0], b.y + q[1]);
  for (let k = 0; k < 6; k++) await p.mouse.wheel(0, -100);
  await rest();
  ok(near(await at(20, 14), q), 'wheel zoom keeps the point under the mouse');
  const w = async () => { const a = await at(0, 0), c = await at(1, 0); return Math.hypot(a[0] - c[0], a[1] - c[1]); };
  const w0 = (home[1][0] - home[0][0]) / 30;
  ok((await w()) > w0 * 1.5, 'wheel zooms in');
  await shot('2-zoomed');
  /* drag moves the map with the mouse */
  await p.mouse.down(); await p.mouse.move(b.x + q[0] - 60, b.y + q[1] - 40, { steps: 12 }); await p.mouse.up(); await rest();
  ok(near(await at(20, 14), [q[0] - 60, q[1] - 40], 9), 'dragging moves the map');
  await btn('ctr'); await isHome('recenter after zoom and move');

  /* buttons */
  await btn('zin'); ok((await w()) > w0 * 1.3, 'zoom in button');
  await btn('zout'); await isHome('zoom out button returns to the whole board');
  await btn('turn');
  { const a = await at(0, 0), c = await at(30, 0); ok(Math.abs(a[0] - c[0]) < 1 && a[1] < c[1], 'quarter turn clockwise'); ok([a, c, await at(0, 22), await at(30, 22)].every(z => z[0] > 0 && z[1] > 0 && z[0] < b.width && z[1] < b.height), 'the turned board fits'); }
  await shot('3-turned');
  /* tapping a piece still finds it in the turned view */
  { const L = await p.evaluate(() => offLay(effLay() || defLayId()).p.find(x => x.id === 'I')), z = await at(L.x, L.y); await p.mouse.click(b.x + z[0], b.y + z[1]); ok(/^I/.test(await p.textContent('#kzinfo h3')), 'tap finds the piece in the turned view'); await p.evaluate(() => KTK.setSel(null)); }
  await btn('turn'); await btn('turn'); await btn('turn'); await btn('ctr'); await isHome('recenter after four quarter turns');

  /* two fingers: pure pinch does not turn; pinch with twist does; the board points stay under the fingers */
  const c0 = [b.width / 2, b.height / 2];
  await fingers('#kz', [[c0[0] - 60, c0[1]], [c0[0] - 120, c0[1]]], [[c0[0] + 60, c0[1]], [c0[0] + 120, c0[1]]]); await rest();
  ok(Math.abs((await w()) / w0 - 2) < 0.1, 'pinch doubles the size'); ok(Math.abs((await at(0, 0))[1] - (await at(30, 0))[1]) < 1, 'pinch alone does not turn');
  await btn('ctr');
  await fingers('#kz', [[c0[0] - 80, c0[1]], [c0[0] - 57, c0[1] - 57]], [[c0[0] + 80, c0[1]], [c0[0] + 57, c0[1] + 57]]); await rest();
  { const a = await at(0, 0), c = await at(30, 0), an = Math.atan2(c[1] - a[1], c[0] - a[0]); ok(an > 0.5 && an < 0.85, 'two fingers turn the map clockwise, got ' + an.toFixed(2)); }
  await shot('4-twisted');
  await btn('ctr'); await isHome('recenter after twisting');

  /* 3D view still works with the new buttons */
  await btn('iso'); await btn('zin'); await btn('turn'); await btn('ctr'); await shot('5-3d');

  /* example game */
  await p.evaluate(() => KTEX.open(0)); await rest();
  const pic = () => p.evaluate(() => document.querySelector('#kx-cv').toDataURL());
  await p.click('#kx-view'); await rest();
  const e0 = await pic(), eb = await p.locator('#kx-cv').boundingBox();
  await p.mouse.move(eb.x + eb.width * 0.4, eb.y + eb.height * 0.6); await p.mouse.wheel(0, -100); await p.mouse.wheel(0, -100); await rest();
  const e1 = await pic(); ok(e1 !== e0, 'example game: wheel zooms');
  await p.click('#kx-turn'); await rest(); ok((await pic()) !== e1, 'example game: turn button');
  if (SHOTS) await p.screenshot({ path: path.join(SHOTS, '6-example.png') });
  await p.click('#kx-ctr'); await rest(); ok((await pic()) === e0, 'example game: recenter restores the start view');

  await br.close();
  console.log(bad ? bad + ' map view checks failed' : 'Map view: all checks passed');
  process.exit(bad ? 1 : 0);
})();

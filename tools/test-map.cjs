#!/usr/bin/env node
/* Test of the top-down map view: zoom, move, turn and recenter with mouse, two fingers and buttons, in the killzone tab and the example game.
   node tools/test-map.cjs [--shots DIR] [--phone=killzone|example] */
const { chromium, devices } = require('playwright');
const path = require('path');
const ONLY = (process.argv.find(a => a.startsWith('--phone=')) || '').slice(8); /* only the phone views of the killzone tab or the example: two runs side by side take half the time */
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
  await p.click('#setup [data-a=map]');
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
  await btn('zout'); await btn('zout'); await btn('zout'); await btn('zout'); await btn('zout'); { const q = await w(); ok(q < w0 * 0.55 && q > w0 * 0.45, 'zooms out to half the size and no further'); } await btn('ctr'); await isHome('recenter after zooming out');
  await btn('turn');
  { const a = await at(0, 0), c = await at(30, 0); ok(Math.abs(a[0] - c[0]) < 1 && a[1] < c[1], 'quarter turn clockwise'); ok([a, c, await at(0, 22), await at(30, 22)].every(z => z[0] > 0 && z[1] > 0 && z[0] < b.width && z[1] < b.height), 'the turned board fits'); }
  await shot('3-turned');
  /* tapping a piece still finds it in the turned view */
  { const L = await p.evaluate(() => curLay().p.find(x => x.id === 'I')), z = await at(L.x, L.y); await p.mouse.click(b.x + z[0], b.y + z[1]); ok(/^I/.test(await p.textContent('#kzinfo h3')), 'tap finds the piece in the turned view'); await p.evaluate(() => KTK.setSel(null)); }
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

  /* real touches on an iPhone screen, in all four views; also after iOS has swallowed the end of a touch */
  const cx = await br.newContext({ ...devices['iPhone 14'] }), m = await cx.newPage(), cdp = await cx.newCDPSession(m);
  await m.route(/^https?:/, r => r.abort());
  m.on('pageerror', e => ok(false, 'iPhone: page error ' + e.message));
  await m.goto('file://' + FILE);
  await m.click('#setup [data-a=map]');
  const T = (type, q) => cdp.send('Input.dispatchTouchEvent', { type, touchPoints: q.map((a, i) => ({ x: a[0], y: a[1], id: i + 1 })) });
  const touch = async (A, B, rest = 800) => {
    const F = [A, B].filter(Boolean);
    await T('touchStart', [A[0]]);
    if (B) await T('touchStart', F.map(q => q[0]));
    for (let k = 1; k <= 10; k++) { await T('touchMove', F.map(q => q[0].map((v, j) => v + ((q[1][j] - v) * k) / 10))); await m.waitForTimeout(16); }
    if (B) await T('touchEnd', [A[1]]);
    await T('touchEnd', []);
    await m.waitForTimeout(rest);
  };
  const views = [
    ['killzone 3D', '#kz', () => m.evaluate(() => document.querySelector('#kzbar [data-kz="iso"]').click()), '#kzctr'],
    ['killzone map', '#kz', () => m.evaluate(() => document.querySelector('#kzbar [data-kz="map"]').click()), '#kzctr'],
    ['example 3D', '#kx-cv', () => m.evaluate(() => KTEX.open(5, 'pvp')), '#kx-ctr'],
    ['example map', '#kx-cv', () => m.click('#kx-view'), '#kx-ctr'],
  ];
  await m.click('[data-tab="kz"]').catch(() => {});
  const doorBox = ex => m.evaluate(ex => { const e = document.querySelector(ex ? '#kx-pop' : '#info'); return e && !e.hidden ? e.innerText : ''; }, ex);
  for (const [n, sel, go, ctr] of views.filter(v => !ONLY || v[0].startsWith(ONLY))) {
    await go();
    await m.waitForTimeout(900);
    await m.locator(sel).scrollIntoViewIfNeeded();
    const r = await m.locator(sel).boundingBox(), c = [r.x + r.width / 2, r.y + r.height / 2];
    const at = () => m.evaluate(([ex, x, y]) => (ex ? KTEX : KTK).at(x, y), [sel === '#kx-cv', 15, 11]);
    const size = () => m.evaluate(ex => { const o = ex ? KTEX : KTK, a = o.at(14, 11), b = o.at(16, 11); return Math.hypot(a[0] - b[0], a[1] - b[1]); }, sel === '#kx-cv');
    const center = async () => { await m.evaluate(s => document.querySelector(s).click(), ctr); await m.waitForTimeout(900); };
    const round = async t => {
      await center();
      const s0 = await size(), top = await m.evaluate(() => scrollY);
      await touch([[c[0] - 35, c[1]], [c[0] - 70, c[1]]], [[c[0] + 35, c[1]], [c[0] + 70, c[1]]]);
      const s1 = await size();
      ok(s1 > s0 * 1.6 && s1 < s0 * 2.6, `${n}${t}: pinch zooms in, factor ${(s1 / s0).toFixed(2)}`);
      const p0 = await at();
      await touch([[c[0] - 40, c[1]], [c[0] - 5, c[1] + 25]], [[c[0] + 40, c[1]], [c[0] + 75, c[1] + 25]]);
      const p1 = await at();
      ok(near([p1[0] - p0[0], p1[1] - p0[1]], [35, 25], 14), `${n}${t}: two fingers move the map, got ${(p1[0] - p0[0]).toFixed(0)}, ${(p1[1] - p0[1]).toFixed(0)}`);
      await touch([[c[0], c[1]], [c[0] + 40, c[1] - 30]]);
      ok(!near(await at(), p1, 4), `${n}${t}: one finger drags`);
      ok((await m.evaluate(() => scrollY)) === top && (await m.evaluate(() => visualViewport.scale)) === 1, `${n}${t}: the page stays where it is`);
    };
    await round('');
    /* doors: a tap beside the label opens the rule box and it stays open; dragging from a door does not */
    {
      const ex = sel === '#kx-cv', hide = () => m.evaluate(ex => (ex ? document.querySelector('#kx-pop .x') : document.querySelector('#info .ix')).click(), ex);
      await center();
      /* where the doors are now, once the camera has come to rest (it glides, slower on a busy computer) */
      const doors = async () => {
        let a = '', d;
        for (let i = 0; i < 40; i++) {
          d = await m.evaluate(([ex, s]) => { const r = document.querySelector(s).getBoundingClientRect(); return (ex ? KTEX : KTK).doorPx().map(q => [q[0] + r.x, q[1] + r.y, q[2]]); }, [ex, sel]);
          const b = d.map(q => q.slice(0, 2).map(Math.round)).join();
          if (b === a) break;
          a = b;
          await m.waitForTimeout(150);
        }
        return d;
      };
      const D = await doors();
      ok(D.length === 4, `${n}: four doors on the map, got ${D.length}`);
      const tapped = [];
      let beside = 0;
      const free = q => m.evaluate(([s, a, b]) => document.elementFromPoint(a, b) === document.querySelector(s), [sel, ...q]);
      for (const [, , id] of D) {
        /* on the label: always the door; beside it: the door unless another label or an operative lies there */
        for (const [dx, dy] of [[0, 0], [14, 11]]) {
          const [x, y] = (await doors()).find(z => z[2] === id), q = [x + dx, y + dy];
          if (!(await free(q))) continue; /* outside the picture or under a button */
          await touch([q, q], null, 450);
          const t = await doorBox(ex), good = /Door Fight/.test(t) && /additional 1/.test(t);
          if (dx) beside += good;
          else {
            tapped.push(id);
            ok(good, `${n}: tap on door ${id} opens the door rules, got "${t.slice(0, 40)}"`);
            if (SHOTS && tapped.length === 1) await m.screenshot({ path: path.join(SHOTS, 'door-' + n.replace(' ', '-') + '.png') });
          }
          if (t) await hide();
        }
      }
      ok(beside > 1, `${n}: a tap beside the label is enough, worked for ${beside}`);
      ok(tapped.length > 1, `${n}: doors can be tapped, got ${tapped.length}`);
      const q = (await doors()).find(z => z[2] === tapped[0]).slice(0, 2);
      await touch([q, [q[0] + 40, q[1] + 20]]);
      ok(!(await doorBox(ex)), `${n}: dragging from a door opens nothing`);
      await center();
    }
    /* a finger that never says goodbye */
    await m.evaluate(([s, x, y]) => document.querySelector(s).dispatchEvent(new PointerEvent('pointerdown', { pointerId: 99, pointerType: 'touch', clientX: x, clientY: y, bubbles: true })), [sel, c[0] - 90, c[1] - 60]);
    await round(' after a lost finger');
    await center();
    if (SHOTS) await m.screenshot({ path: path.join(SHOTS, 'iphone-' + n.replace(' ', '-') + '.png') });
  }

  /* 3D: twisting turns the view with the fingers, two fingers side by side tilt it, both without moving its centre far */
  if (ONLY !== 'example') {
    await m.evaluate(() => { KTEX.close(); document.querySelector('#kzbar [data-kz="iso"]').click(); });
    await m.waitForTimeout(900);
    await m.locator('#kz').scrollIntoViewIfNeeded();
    const r = await m.locator('#kz').boundingBox(), c = [r.x + r.width / 2, r.y + r.height / 2], q = (x, y) => m.evaluate(([x, y]) => KTK.at(x, y), [x, y]);
    const deep = async () => (await q(15, 0))[1] - (await q(15, 22))[1], d0 = await deep();
    await touch([[c[0] - 40, c[1] - 40], [c[0] - 40, c[1] + 40]], [[c[0] + 40, c[1] - 40], [c[0] + 40, c[1] + 40]]);
    ok((await deep()) > d0 * 1.1, `3D: two fingers down tilt the view, ${d0.toFixed(0)} to ${(await deep()).toFixed(0)}`);
    await m.evaluate(() => document.querySelector('#kzctr').click()); await m.waitForTimeout(900);
    await touch([[c[0] - 70, c[1]], [c[0] - 50, c[1] - 50]], [[c[0] + 70, c[1]], [c[0] + 50, c[1] + 50]]);
    const a = await q(10, 11), b = await q(20, 11);
    ok(b[1] - a[1] > 20, `3D: two fingers turn the view clockwise, got ${[a, b].join(' | ')}`);
  }

  /* after moving, the picture must come back in full resolution */
  if (ONLY === 'killzone') await m.evaluate(() => KTEX.open(5, 'pvp'));
  else await m.click('#kx-view');
  await m.waitForTimeout(500);
  await m.evaluate(() => KTEX._set({ yaw: 1 }));
  await m.waitForTimeout(3500);
  ok(await m.evaluate(() => { const c = document.querySelector('#kx-cv'); return c.width >= c.getBoundingClientRect().width * 1.9; }), 'example game: full resolution at rest');

  await br.close();
  console.log(bad ? bad + ' map view checks failed' : 'Map view: all checks passed');
  process.exit(bad ? 1 : 0);
})();

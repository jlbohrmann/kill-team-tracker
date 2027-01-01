#!/usr/bin/env node
/* How the app gets a new version: a local web server with the page cache of GitHub Pages (10 minutes), first with version 1, then with version 2.
   Opened again, brought back from the background, offline, saved game.   node tools/test-update.cjs [--shots DIR] */
const { browser } = require('./browser.cjs');
const path = require('path'), fs = require('fs'), os = require('os'), http = require('http');
const i = process.argv.indexOf('--shots'), SHOTS = i < 0 ? '' : process.argv[i + 1];
const ROOT = path.join(__dirname, '..'), DIR = fs.mkdtempSync(path.join(os.tmpdir(), 'ktupd-')), APP = path.join(DIR, 'app.html');
require('child_process').execFileSync('python3', [path.join(__dirname, 'build.py'), '--app', '--out', APP]);
const page0 = fs.readFileSync(APP, 'utf8'), sw0 = fs.readFileSync(path.join(__dirname, 'sw.template.js'), 'utf8');
const TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.json': 'application/json', '.css': 'text/css', '.png': 'image/png', '.woff2': 'font/woff2', '.webmanifest': 'application/manifest+json' };
let ver = 1, up = true;
const put = f => {
  if (f === '/' || f === '/index.html') return page0.replace(/Version test</, `Version v${ver}<`).replace(/'test'/g, `'v${ver}'`);
  if (f === '/versions/v0/KillTeamTracker.html') return '<!DOCTYPE html><title>old</title><p class="vv">Version v0</p>';
  if (f === '/sw.js') return sw0.replace('__VERSION__', 'kt-v' + ver);
  if (f === '/version.json') return JSON.stringify({ app_version: ver });
  const p = path.join(ROOT, f);
  return fs.existsSync(p) && fs.statSync(p).isFile() ? fs.readFileSync(p) : null;
};
const srv = http.createServer((q, r) => {
  if (!up) return q.socket.destroy();
  const f = new URL(q.url, 'http://x').pathname, b = put(f);
  if (b === null) { r.writeHead(404); return r.end(); }
  const tag = `"${ver}"`, h = { 'content-type': TYPES[path.extname(f)] || 'text/html', 'cache-control': 'max-age=600', etag: tag };
  if (q.headers['if-none-match'] === tag) { r.writeHead(304, h); return r.end(); }
  r.writeHead(200, h); r.end(b);
});
let fails = 0;
const ok = (c, t) => { console.log((c ? 'ok    ' : 'FAIL  ') + t); if (!c) fails++; };
(async () => {
  await new Promise(r => srv.listen(0, '127.0.0.1', r));
  const URL0 = `http://127.0.0.1:${srv.address().port}/`, br = await browser.launch();
  const start = async () => {
    ver = 1; up = true;
    const c = await br.newContext({ viewport: { width: 393, height: 852 }, deviceScaleFactor: SHOTS ? 2 : 1, isMobile: true, hasTouch: true });
    for (let k = 0; k < 2; k++) { const p = await c.newPage(); await p.goto(URL0); await p.evaluate(() => navigator.serviceWorker.ready); await p.waitForTimeout(400); if (k) return [c, p]; await p.close(); }
  };
  const shown = p => p.locator('.vv').first().textContent();
  const back = p => p.evaluate(() => document.dispatchEvent(new Event('visibilitychange')));

  /* closed, new version published, opened again */
  let [c, p] = await start();
  ok((await shown(p)).includes('v1'), 'version 1 is shown first');
  await p.evaluate(() => localStorage.setItem('kt-fav-v1', '["kasrkin"]'));
  await p.close(); ver = 2;
  p = await c.newPage(); await p.goto(URL0);
  ok(await p.evaluate(() => localStorage.getItem('kt-fav-v1') === '["kasrkin"]' && !!document.querySelector('.tlf.on[data-k=kasrkin]')), 'favourite teams are still there in the new version');
  ok((await shown(p)).includes('v2'), 'opened again right after a release: shows ' + (await shown(p)));
  await p.waitForTimeout(800); await p.close(); up = false;
  p = await c.newPage(); await p.goto(URL0);
  ok((await shown(p)).includes('v2'), 'offline after the update: shows ' + (await shown(p)));
  await c.close();

  /* stays open (the phone only brings it back to the front) */
  [c, p] = await start();
  await p.click('#appmenu summary'); await p.fill('#x-name', 'Friday'); await p.click('#appmenu summary');
  await back(p); await p.waitForTimeout(500);
  ok(!(await p.locator('#x-new').isVisible().catch(() => false)), 'no message without a new version');
  ver = 2; await back(p);
  const bar = await p.locator('#x-new').waitFor({ timeout: 3000 }).then(() => true, () => false);
  ok(bar, 'brought back after a release: message about the new version');
  if (bar) {
    if (SHOTS) await p.screenshot({ path: path.join(SHOTS, 'new-version.png') });
    await Promise.all([p.waitForEvent('load'), p.click('#x-new button')]);
    ok((await shown(p)).includes('v2'), 'after "Update now": shows ' + (await shown(p)));
    ok((await p.locator('#x-name').inputValue()) === 'Friday' || (await p.evaluate(() => JSON.stringify(localStorage))).includes('Friday'), 'the saved game is still there');
    ok(!(await p.locator('#x-new').isVisible()), 'message gone after the update');
  }
  await c.close();

  /* an archived version opened from RECOVERY.md must not take the place of the app */
  [c, p] = await start();
  await p.goto(URL0 + 'versions/v0/KillTeamTracker.html'); await p.waitForTimeout(400); up = false;
  await p.goto(URL0);
  ok((await shown(p)).includes('v1'), 'offline after looking at an archived version: shows ' + (await shown(p)));
  await br.close(); srv.close();
  console.log(fails ? fails + ' failed' : 'all passed');
  process.exit(fails ? 1 : 0);
})().catch(e => { console.error(e); process.exit(1); });

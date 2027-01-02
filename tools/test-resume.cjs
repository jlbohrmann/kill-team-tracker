#!/usr/bin/env node
/* The app opens again exactly where it was left (src/ui/resume.js) on phone, iPad and PC: the page was thrown away in the background, or the app was closed.
   node tools/test-resume.cjs [--shots DIR]     (35 s; BROWSER=webkit: engine of the iPhone) */
const { browser } = require('./browser.cjs');
const path = require('path'), fs = require('fs'), os = require('os');
const i = process.argv.indexOf('--shots'), SHOTS = i < 0 ? '' : process.argv[i + 1];
const DIR = fs.mkdtempSync(path.join(os.tmpdir(), 'ktres-')), APP = path.join(DIR, 'app.html');
require('child_process').execFileSync('python3', [path.join(__dirname, 'build.py'), '--app', '--out', APP]);
fs.symlinkSync(path.join(__dirname, '..', 'fonts'), path.join(DIR, 'fonts'));
const HOOK = 'function save() {', page0 = fs.readFileSync(APP, 'utf8');
if (page0.split(HOOK).length !== 2) throw Error('hook place not found');
fs.writeFileSync(APP, page0.replace(HOOK, () => 'window.__ev = s => eval(s);\n' + HOOK));
let fails = 0, n = 0;
const ok = (c, t) => { n++; if (!c) fails++; console.log((c ? 'ok    ' : 'FAIL  ') + t); };
const near = (a, b, t, d = 3) => ok(Math.abs(a - b) <= d, `${t} (${Math.round(a)} → ${Math.round(b)})`);
(async () => {
  const br = await browser.launch(), errs = [];
  const PHONE = { viewport: { width: 393, height: 852 }, deviceScaleFactor: SHOTS ? 2 : 1, hasTouch: true, isMobile: true };
  let c, p;
  const page = async () => {
    p = await c.newPage();
    p.on('pageerror', e => errs.push(e.message));
    await p.route(/^https?:/, r => r.abort());
    await p.goto('file://' + APP);
    await p.waitForTimeout(400);
  };
  const fresh = async o => { if (c) await c.close(); c = await br.newContext(o || PHONE); await page(); };
  /* gone = without any warning (the last half second may be lost), else the app goes to the background first and everything is kept */
  const again = async gone => {
    if (gone) await p.waitForTimeout(700);
    else await p.evaluate(() => { Object.defineProperty(document, 'visibilityState', { value: 'hidden' }); Object.defineProperty(document, 'hidden', { value: true }); document.dispatchEvent(new Event('visibilitychange')); });
    await p.close({ runBeforeUnload: false });
    await page();
  };
  const ev = s => p.evaluate(s => window.__ev(s), s), shot = async t => SHOTS && p.screenshot({ path: path.join(SHOTS, t + '.png') });
  const Y = () => p.evaluate(() => scrollY), to = async y => { await p.evaluate(y => scrollTo(0, y), y); await p.waitForTimeout(150); };
  const seen = s => p.isVisible(s), top = s => p.locator(s).first().evaluate(e => e.getBoundingClientRect().top);
  const game = () => ev(`(() => { S.cfg.mode = 'pvp'; S.cfg.pack = 'ao25'; S.cfg.crit = 'Secure'; S.cfg.layout = 'ao25-volkus-1';
    S.cfg.p.forEach((q, i) => { setTeam(i, ['angel-of-death', 'goremonger'][i]); q.ct1 = 'Hardy'; q.ct2 = 'Mobile'; q.roster = TD[q.team].ops.slice(0, 6).map(o => ({ id: uid(), name: o.n, w: o.w, apl: o.apl, tpl: o.k })); });
    startGame(); const G = g(); G.init = 0; G.dz = [0, 1]; G.tp = 2; enter('fire'); render(); })()`);

  /* example game: three steps on, closed, opened again */
  const X0 = async t => {
    await p.evaluate(() => KTEX.open(0, 'nvs')); await p.waitForSelector('#kx-step h3'); await p.waitForTimeout(150); for (let k = 0; k < 3; k++) await p.click('#kx-next');
    const x = await p.innerText('#kx-step'); await again(); ok((await seen('#kx')) && (await p.innerText('#kx-step')) === x, t + ': example at the same step');
  };
  /* ---- first start: the setup, at the top ---- */
  await fresh();
  ok((await seen('#setup')) && (await Y()) === 0, 'first start shows the setup');

  /* ---- a running game: same step, same place, open boxes ---- */
  await game(); await to(430);
  let y = await Y(); ok(y > 200, 'the step is long enough for this test');
  await again(true);
  ok(await seen('#step'), 'game: the step is shown again'); near(y, await Y(), 'game: same place on the page');
  await p.click('#bar [data-bar=rules]'); await p.locator('#p-rules details.rt summary').nth(3).click(); await p.waitForTimeout(200); await to(160);
  y = await Y();
  await again();
  ok((await seen('#p-rules')) && !(await seen('#step')), 'game: the tool (Rules) is shown again, not the step');
  ok(await p.locator('#p-rules details.rt').nth(3).evaluate(e => e.open).catch(() => false), 'game: the open topic is open again'); near(y, await Y(), 'game: same place in the tool');
  if (await seen('#p-rules')) { await p.click('#bar [data-bar=""]'); await p.waitForTimeout(150); near(430, await Y(), 'game: the step is still at its own place'); }

  /* ---- search in the Rules tab and an open text ---- */
  await p.click('#bar [data-bar=rules]'); await p.fill('#rq', 'heavy'); await again();
  ok((await p.inputValue('#rq').catch(() => '')) === 'heavy' && (await seen('#rqk')), 'search words and results are back');
  await ev(`showInfo('g|kill')`); await again();
  ok((await seen('#info')) && /Kill/.test(await p.innerText('#info-t')), 'the open text is open again');
  await ev(`showInfo('reset')`); await again(); ok(!(await seen('#info')), 'a question before deleting does not come back');

  /* ---- map: view and a thing that is being placed ---- */
  await ev('hideInfo()'); await p.click('#bar [data-bar=kz]'); await p.click('#kzmap'); await p.click('#kzzin'); await p.click('#kzturn'); await p.click('#kzdisp summary'); await p.click('#kzlbl'); await p.waitForTimeout(600);
  const at = () => p.evaluate(() => KTK.at(4, 7).map(Math.round).join()), a0 = await at();
  await again(); ok((await at()) === a0 && (await p.locator('#kzmap.on').count()) === 1 && /on/.test(await p.textContent('#kzlbl')), `map: same view (${a0} → ${await at()})`);
  await ev(`K.place('0|' + posList(0)[0].k, { map: 1 })`); await p.evaluate(() => KTK.plTo(9, 6)); const pl = () => p.evaluate(() => JSON.stringify(KTK.pl())), p0 = await pl();
  await again(); ok(p0 !== 'null' && (await pl()) === p0 && (await seen('#kzplace')), 'map: what is being placed is still in the hand'); await shot('placing');

  /* ---- secret selections stay behind their cover ---- */
  await fresh();
  await ev(`(() => { S.cfg.mode = 'pvp'; S.cfg.pack = 'ao26'; S.cfg.ok = [false, false]; setTeam(0, 'angel-of-death'); S.view = 'setup'; startGame(); enter('pre-select'); render(); })()`);
  await p.click('#step [data-a=ss-go][data-v="0"]'); await p.click('[data-a=ss-open]'); await ev(`showInfo('g|kill')`);
  await again(); ok((await seen('.sscover')) && !(await seen('#info')), 'a secret selection asks again who looks at the screen');
  await ev(`(() => { S.cfg.p[0].tac = PK().tac ? Object.values(PK().tac).flat()[0][0] : ''; S.view = 'game'; SS_OPEN = null; render(); showInfo('mytac|0'); document.querySelector('#info-b .pri').click(); })()`);
  ok(await seen('#info'), 'secret Tac Op is open'); await again(); ok(!(await seen('#info')), 'a secret Tac Op is not open again');

  /* ---- tutorial ---- */
  await fresh(); await p.click('#appmenu summary'); await p.click('#mn-new [data-a=tut-pick]'); await again(); ok(await seen('#tut .kx-card'), 'the choice of the game mode is open again'); await p.click('#tut [data-v=ao26]'); await ev(`tutS().i = 14; render()`); await to(180);
  y = await Y(); const h = await p.innerText('#tut h2, #tut h3').catch(() => '');
  await again(true); ok((await seen('#tut')) && (await p.innerText('#tut h2, #tut h3').catch(() => '')) === h, 'tutorial: same chapter'); near(y, await Y(), 'tutorial: same place');

  /* ---- example game ---- */
  const X = () => p.evaluate(() => [(KTEX.place() || {}).id, document.querySelector('#kx-cnt').textContent, document.querySelector('#kx-step h3').textContent, document.querySelector('#kx-view').textContent].join(' · ')).catch(() => 'closed');
  await p.click('#appmenu summary'); await p.click('#mn-new [data-ex=open]'); await p.waitForSelector('.kx-card'); ok((await p.locator('.kx-card').count()) === 8, 'eight examples to choose from'); await again(); ok(await seen('.kx-card'), 'the choice of the examples is open again'); await p.click('.kx-card[data-go=ao26]'); await p.waitForSelector('#kx-step h3'); await p.waitForTimeout(200);
  for (let k = 0; k < 7; k++) await p.click('#kx-next');
  await p.click('#kx-view'); await p.click('#kx-zin'); await p.locator('#kx .kx-main').evaluate(e => (e.scrollTop = 420)); await p.waitForTimeout(500);
  const x0 = await X(), s0 = await p.locator('#kx .kx-main').evaluate(e => e.scrollTop);
  await again(true); await shot('example');
  ok((await seen('#kx')) && (await X()) === x0, `example: same mission, step and view (${x0} → ${await X()})`);
  if (await seen('#kx')) {
    near(s0, await p.locator('#kx .kx-main').evaluate(e => e.scrollTop), 'example: same place in the text');
    await p.click('#kx-next'); await again(); ok(/^ao26 · 9 /.test(await X()), 'example: goes on from there');
    await p.click('#kx-close');
  }
  await again(); ok(!(await seen('#kx')) && (await seen('#tut')), 'closed example stays closed, the tutorial behind it is back');

  /* ---- a place that cannot be shown does not block the app ---- */
  await p.evaluate(() => localStorage.setItem('kt-place-v1', '{"y":"x","open":5,"ex":{"id":"gone","i":9999},"info":["zz|1"],"map":7,"tool":1}')); await p.close(); await page();
  ok(await seen('#tut'), 'a damaged place is ignored');
  await p.evaluate(() => localStorage.setItem('kt-place-v1', '{"n":2,"ex":{"id":"ao26","i":3}}')); await p.close(); await page();
  ok(!(await seen('#kx')), 'a place that stopped the app twice is not opened a third time');
  /* ---- Reset everything ---- */
  await ev(`showInfo('reset')`); await p.click('#info [data-a=resetall-go]'); await p.waitForTimeout(300); await again();
  ok((await seen('#setup')) && (await Y()) === 0, 'after “Reset everything” the app starts at the setup');

  /* ---- PC: both columns ---- */
  await fresh({ viewport: { width: 1280, height: 720 } }); await game(); await p.click('.tabs [data-tab=rules]'); await p.locator('#p-rules details.rt summary').nth(2).click(); await p.waitForTimeout(200);
  await p.evaluate(() => (document.querySelector('#side').scrollTop = 260)); await p.waitForTimeout(150); const c0 = await p.evaluate(() => document.querySelector('#side').scrollTop);
  await again(); near(c0, await p.evaluate(() => document.querySelector('#side').scrollTop), 'PC: same place in the right column'); ok(c0 > 100 && (await seen('#step')), 'PC: step and tool');
  await X0('PC');
  /* ---- iPad: upright it has the bar of the phone, lying on its side the two columns ---- */
  for (const [t, w, h] of [['iPad upright', 820, 1180], ['iPad on its side', 1180, 820]]) {
    await fresh({ viewport: { width: w, height: h }, deviceScaleFactor: 1, hasTouch: true, isMobile: true }); await game();
    const up = w < 981; await p.click(up ? '#bar [data-bar=rules]' : '.tabs [data-tab=rules]'); for (const k of [2, 3, 4, 5]) await p.locator('#p-rules details.rt > summary').nth(k).click(); await p.waitForTimeout(200);
    const pos = () => p.evaluate(u => (u ? scrollY : document.querySelector('#side').scrollTop), up); await p.evaluate(u => (u ? scrollTo(0, 150) : (document.querySelector('#side').scrollTop = 150)), up); await p.waitForTimeout(150);
    const q0 = await pos(); await again(); ok(q0 > 50 && (await seen('#p-rules')) && (await seen('#step')) !== up, t + ': same screen'); near(q0, await pos(), t + ': same place');
    await X0(t);
  }
  ok(!errs.length, 'no errors ' + errs.join('; '));
  await br.close();
  console.log(fails ? `FAILED: ${fails} of ${n}` : `OK: ${n} checks (opens again where it was left)`);
  process.exit(fails ? 1 : 0);
})().catch(e => { console.log('FAILED ' + e.message); process.exit(1); });

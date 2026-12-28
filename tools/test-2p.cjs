#!/usr/bin/env node
/* Two-device prototype (src/twop): two phones and a local copy of the online service (Firebase emulators, need Java and npm).
   Sharing with a code, live watching, secrets, reload, lost connection, rules of the database, own saved games, QR code.
   node tools/test-2p.cjs [--shots DIR] [--live]     (about 1 min; the first run downloads the emulator)
   --live = against the real service of src/twop/config.js; its test games are deleted at the end */
const { chromium } = require('playwright');
const path = require('path'), fs = require('fs'), os = require('os'), http = require('http'), cp = require('child_process');
const i = process.argv.indexOf('--shots'), SHOTS = i < 0 ? '' : process.argv[i + 1];
const LIVE = process.argv.includes('--live'), Q = LIVE ? '' : '&ns=demo-kt-default-rtdb';
const ROOT = path.join(__dirname, '..'), DIR = fs.mkdtempSync(path.join(os.tmpdir(), 'kt2p-')), DBP = 9000, AUP = 9099;
const EMU = path.join(os.tmpdir(), 'kt-firebase');
fs.mkdirSync(EMU, { recursive: true });
if (!fs.existsSync(path.join(EMU, 'node_modules/firebase-tools'))) {
  fs.writeFileSync(path.join(EMU, 'package.json'), '{"private":true}');
  cp.execSync('npm i --no-audit --no-fund firebase-tools@14 jsqr', { cwd: EMU, stdio: 'ignore' });
}
fs.copyFileSync(path.join(ROOT, 'src/twop/rules.json'), path.join(EMU, 'rules.json'));
fs.writeFileSync(path.join(EMU, 'firebase.json'), JSON.stringify({ database: { rules: 'rules.json' }, emulators: { auth: { port: AUP }, database: { port: DBP }, ui: { enabled: false } } }));
const OUT = path.join(DIR, 'app.html');
cp.execFileSync('python3', [path.join(__dirname, 'build.py'), '--proto', '--out', OUT]);
const once = (s, a, b) => { if (s.split(a).length !== 2) throw Error('hook place not found: ' + a); return s.replace(a, () => b); };
let page = fs.readFileSync(OUT, 'utf8');
const DB = LIVE ? page.match(/const K2CFG = .*db: '([^']+)'/)[1] : `http://127.0.0.1:${DBP}`;
if (!LIVE) page = page.replace(/const K2CFG = [^;]*;/, () => `const K2CFG = { key: 'test', db: 'http://127.0.0.1:${DBP}', q: '&ns=demo-kt-default-rtdb', idt: 'http://127.0.0.1:${AUP}/identitytoolkit.googleapis.com', sts: 'http://127.0.0.1:${AUP}/securetoken.googleapis.com' };`);
page = once(page, 'function save() {', 'window.__ev = s => eval(s);\nfunction save() {');
let n = 0;
const ok = (c, t) => { n++; if (!c) throw Error(t); };
const wait = async (f, t, ms = 15000) => { const e = Date.now() + ms; while (Date.now() < e) { if (await f()) { n++; return; } await new Promise(r => setTimeout(r, 60)); } throw Error('waited in vain: ' + t); };
(async () => {
  const emu = LIVE ? null : cp.spawn(process.execPath, [path.join(EMU, 'node_modules/firebase-tools/lib/bin/firebase.js'), 'emulators:start', '--project', 'demo-kt', '--only', 'auth,database'], { cwd: EMU });
  let log = '';
  if (emu) [emu.stdout, emu.stderr].forEach(x => x.on('data', d => (log += d)));
  const TY = { js: 'text/javascript', css: 'text/css', png: 'image/png', webmanifest: 'application/json', woff2: 'font/woff2' };
  const srv = http.createServer((q, r) => {
    const u = new URL(q.url, 'http://x').pathname;
    if (u === '/2p/' || u === '/2p/index.html') return r.writeHead(200, { 'Content-Type': 'text/html' }).end(page);
    const f = path.join(ROOT, u === '/' ? 'index.html' : u);
    if (!fs.existsSync(f)) return r.writeHead(404).end();
    r.writeHead(200, { 'Content-Type': TY[f.split('.').pop()] || 'text/html' }).end(fs.readFileSync(f));
  }).listen(0);
  const URL0 = `http://127.0.0.1:${srv.address().port}/2p/`;
  let br;
  try {
    if (emu) {
      let gone = false;
      emu.on('exit', () => (gone = true));
      await wait(() => gone || /All emulators ready/.test(log), 'emulators ready', 40000);
      if (gone) throw Error('emulators: ' + log);
    }
    br = await chromium.launch();
    const errs = [];
    const phone = async () => {
      const c = await br.newContext({ viewport: { width: 393, height: 852 }, deviceScaleFactor: SHOTS ? 2 : 1, hasTouch: true, isMobile: true }), p = await c.newPage();
      p.on('pageerror', e => errs.push(e.stack));
      await p.goto(URL0);
      p.ev = s => p.evaluate(s => window.__ev(s), s);
      p.shot = async t => SHOTS && p.screenshot({ path: path.join(SHOTS, t + '.png') });
      return p;
    };
    const A = await phone(), B = await phone(), txt = (p, s) => p.locator(s).innerText();
    const seen = (e, t, ms) => wait(() => B.ev(e), t, ms), raw = async c => JSON.stringify(await A.evaluate(c => window.__ev(`K2N.req('GET', 'games/${c}')`), c));

    /* ---- strip, own saved games ---- */
    ok(/2-player prototype/i.test(await txt(A, '#k2s')), 'strip');
    ok((await A.evaluate(() => Object.keys(localStorage))).every(k => k.startsWith('kt2p-')), 'the prototype writes into the storage of the normal app');
    await A.click('[data-ex=open] >> visible=true');
    ok(await A.evaluate(() => { const r = document.querySelector('#k2s').getBoundingClientRect(); return document.elementFromPoint(20, 16).closest('#k2s') && document.querySelector('#kx').getBoundingClientRect().top >= r.bottom - 1; }), 'strip hidden by the example game');
    await A.shot('example');
    await A.reload();

    /* ---- the watching device has a game of its own ---- */
    await B.ev(`S.cfg.p[0].name = 'Mine'; render()`);

    /* ---- share, wrong code, join ---- */
    await A.ev(`S.cfg.mode = 'pvp'; S.cfg.pack = 'ao26'; S.cfg.crit = PACKS.ao26.crit[0][0]; S.cfg.layout = 'ao26-volkus-1'; S.cfg.p[0].name = 'Anna'; S.cfg.p[1].name = 'Ben';
      S.cfg.p.forEach((q, i) => { setTeam(i, ['angel-of-death', 'plague-marines'][i]); q.ct1 = 'Hardy'; q.ct2 = 'Mobile'; q.roster = TD[q.team].ops.slice(0, 6).map(o => ({ id: uid(), name: o.n, w: o.w, apl: o.apl, tpl: o.k })); q.equip = { mines: true }; q.tac = PK().tac[TD[q.team].arch[0]][i][0]; }); S.cfg.ok = [true, true]; render()`);
    await A.click('#k2st'); await A.shot('dialog');
    await A.click('[data-k2=share]');
    await A.waitForSelector('.k2c');
    const code = (await txt(A, '.k2c')).replace('-', ''), T = await A.ev(`[0, 1].map(tacName)`);
    ok(/^[2-9A-HJKMNP-Z]{6}$/.test(code), 'code ' + code);
    await A.waitForTimeout(400);
    await A.shot('sharing');
    await B.click('#k2st');
    await B.fill('#k2in', 'k0'); await B.click('[data-k2=join]');
    ok(/6 letters/.test(await txt(B, '#k2m')), 'no note about a wrong code');
    await B.fill('#k2in', code === 'AAAAAA' ? 'BBBBBB' : 'AAAAAA'); await B.click('[data-k2=join]');
    await wait(async () => /no shared game/.test(await txt(B, '#k2m')), 'note about an unknown code');
    ok((await B.ev('S.cfg.p[0].name')) === 'Mine', 'own game lost after a wrong code');
    await B.fill('#k2in', code.slice(0, 3).toLowerCase() + ' ' + code.slice(3)); await B.click('[data-k2=join]');
    await wait(async () => /being set up/.test(await txt(B, '#setup')), 'waiting screen');
    await wait(async () => /1 watching/.test(await txt(A, '#k2st')), 'the sharing device does not see the other one');

    /* ---- QR code ---- */
    const px = await A.evaluate(async () => {
      const s = document.querySelector('.k2q svg').outerHTML.replace('<svg', '<svg xmlns="http://www.w3.org/2000/svg" width="328" height="328"'), im = new Image();
      im.src = 'data:image/svg+xml,' + encodeURIComponent(s); await im.decode();
      const c = Object.assign(document.createElement('canvas'), { width: 328, height: 328 }), x = c.getContext('2d'); x.drawImage(im, 0, 0); return [...x.getImageData(0, 0, 328, 328).data];
    });
    const qr = require(path.join(EMU, 'node_modules/jsqr'))(Uint8ClampedArray.from(px), 328, 328);
    ok(qr && qr.data === 'https://jlbohrmann.github.io/kill-team-tracker/2p/#' + code, 'QR code: ' + (qr && qr.data));

    /* ---- secrets ---- */
    const noTac = async w => { await A.waitForTimeout(500); const r = await raw(code); T.forEach(t => ok(!r.includes(t), w + ': Tac Op in the shared data')); return r; };
    ok(!(await noTac('setup')).includes('roster'), 'rosters shared during the setup');
    await A.click('[data-k2=close] >> nth=1');
    await A.ev(`startGame(); render()`);
    await seen(`!!S.g && S.g.step === 'pre-setup'`, 'start of the game');
    await A.ev(`enter('pre-select'); render()`);
    await seen(`S.g.step === 'pre-select'`, 'step');
    const r1 = await noTac('selection'), v1 = JSON.parse(JSON.parse(r1).s);
    ok(!v1.g.ops.flat().length && !v1.cfg.p.some(p => p.roster.length || Object.keys(p.equip).length) && v1.g.start.join() === '0,0', 'selection shared before the reveal');
    await A.ev(`enter('pre-deploy'); render()`);
    await seen(`S.g.ops[0].length === 6`, 'operatives after the reveal');
    await noTac('after the reveal of the operatives');
    await A.ev(`enter('init'); g().init = 0; enter('ready'); enter('gambit'); render()`);
    if (await A.ev('!!PK().prim')) {
      await A.ev(`g().prim = ['t', 'k']; render()`);
      await seen(`!!S.g.prim[0]`, 'Primary Op selected');
      ok(JSON.parse(JSON.parse(await noTac('gambit')).s).g.prim.join() === 'x,x', 'Primary Op shared');
      ok(/selected \(hidden\)/.test(await txt(B, '#step')), 'Primary Op: text of the watching device');
    }
    await A.ev(`g().scP = ['e', null]; render()`);
    ok(JSON.parse(JSON.parse(await noTac('scouting')).s).g.scP[0] === 'x', 'scouting option shared');
    await A.ev(`g().scP = null; opReveal(0); render()`);
    await seen(`tacName(0) === ${JSON.stringify(T[0])} && tacName(1) === 'Hidden'`, 'revealed Tac Op');

    /* ---- live: time until a change arrives ---- */
    const ts = [];
    for (let k = 0; k < 5; k++) {
      const t = Date.now();
      await A.ev(`push(); g().ops[1][0].w = ${10 - k}; render()`);
      await seen(`S.g.ops[1][0].w === ${10 - k}`, 'wounds');
      ts.push(Date.now() - t);
    }
    ok(Math.max(...ts) < 2000, 'slow: ' + ts);
    await A.ev(`undo(); render()`);
    await seen(`S.g.ops[1][0].w === 7`, 'undo');
    ok((await B.ev('S.hist.length')) === 0, 'undo history shared');

    /* ---- the watching device cannot change anything, but looks at what it wants ---- */
    const g0 = await A.ev('JSON.stringify(S.g)');
    for (const t of ['ops', 'dice', 'vp', 'ploy', 'rules', 'kz']) {
      await B.click(`.tabs [data-tab=${t}]`);
      ok((await B.ev('S.tab')) === t, 'tab ' + t);
      const g1 = await B.ev('k2Now()');
      const l = await B.evaluate(() => { const q = [...document.querySelectorAll('#side button,#step button,#side input,#side select,#score button')].filter(b => b.offsetParent && !b.closest('#kzbar,.tabs') && !b.disabled); q.slice(0, 60).forEach(b => { b.click(); if (b.matches('input,select')) b.dispatchEvent(new Event('change', { bubbles: true })); document.querySelector('.ix').click(); }); return q.length; });
      ok((await B.ev('k2Now()')) === g1, `tab ${t}: ${l} buttons, one changed the game of the watching device`);
    }
    await B.evaluate(() => { const c = document.querySelector('#kz'), r = c.getBoundingClientRect(); scrollTo(0, r.top + scrollY - 200); });
    const bx = await B.locator('#kz').boundingBox();
    for (const [x, y] of [[.3, .4], [.5, .5], [.7, .6]]) await B.touchscreen.tap(bx.x + bx.width * x, bx.y + bx.height * y);
    await A.ev(`S.tab = 'vp'; push(); g().cp[0] = 5; render()`);
    await seen(`S.g.cp[0] === 5 && S.tab === 'kz'`, 'own tab of the watching device');
    ok(g0 !== '' && (await A.ev(`g().ops[1][0].w`)) === 7, 'the shared game was changed');
    await B.evaluate(() => scrollTo(0, 0));
    await B.waitForTimeout(300);
    ok(await B.evaluate(() => document.documentElement.scrollWidth <= innerWidth), 'page wider than the screen');
    await A.evaluate(() => scrollTo(0, 0)); await A.shot('host-game'); await B.waitForTimeout(3600); await B.shot('watch-game');

    /* ---- reload and lost connection on both sides ---- */
    await B.reload();
    await seen(`K2.on && S.g && S.g.cp[0] === 5`, 'watching goes on after a reload');
    await A.reload();
    await wait(() => A.ev(`K2.m === 'host' && K2.on`), 'sharing goes on after a reload');
    await A.ev(`push(); g().cp[0] = 6; render()`);
    await seen(`S.g.cp[0] === 6`, 'change after the reload');
    await A.context().setOffline(true);
    await A.ev(`push(); g().cp[0] = 7; render()`);
    await wait(async () => /no connection/.test(await txt(A, '#k2st')), 'note about the lost connection');
    await A.context().setOffline(false);
    await seen(`S.g.cp[0] === 7`, 'change made without a connection');
    ok((await B.evaluate(() => JSON.parse(localStorage.getItem('kt2p-tracker-v1')).cfg.p[0].name)) === 'Mine', 'own game of the watching device overwritten');

    /* ---- rules of the database: a watching device may not write, nobody can list games ---- */
    const st = (p, m, f, b) => p.evaluate(async ([m, f, b, DB, Q]) => (await fetch(`${DB}/${f}.json?auth=${JSON.parse(localStorage.getItem('kt2p-auth')).id}${Q}`, { method: m, body: b && JSON.stringify(b) })).status, [m, f, b, DB, Q]);
    const ub = await B.ev('K2N.uid()'), ua = await A.ev('K2N.uid()'), TS = { '.sv': 'timestamp' };
    ok((await st(B, 'PATCH', 'games/' + code, { h: ub, t: TS, s: 'x' })) === 401, 'another device can take over the game');
    ok((await st(B, 'PUT', `games/${code}/s`, 'x')) === 401, 'another device can write the game');
    ok((await st(B, 'DELETE', 'games/' + code)) === 401, 'another device can delete the game');
    ok((await st(B, 'PUT', `games/${code}/w/${ua}`, TS)) === 401, 'a device can sign on as another one');
    ok((await st(B, 'PUT', `games/ZZZZZ2/w/${ub}`, TS)) === 401, 'watching a game that does not exist leaves data');
    ok((await st(B, 'GET', 'games')) === 401, 'games can be listed');
    ok((await st(A, 'PATCH', 'games/abc', { h: ua, t: TS, s: 'x' })) === 401, 'any code possible');
    ok((await st(A, 'PATCH', 'games/' + code, { junk: 1 })) === 401, 'any data possible');

    /* ---- end of the battle, stop ---- */
    await A.ev(`enter('end'); render()`);
    await seen(`S.g.over && tacName(1) === ${JSON.stringify(T[1])}`, 'secrets at the end of the battle');
    await A.click('#k2st'); await A.click('[data-k2=end]');
    await wait(async () => /stopped sharing/.test(await txt(B, '#k2m')), 'note at the end');
    ok((await B.ev('S.cfg.p[0].name')) === 'Mine' && !(await B.ev('K2.m')), 'own game not back');
    await wait(async () => (await raw(code)) === 'null', 'shared copy not deleted');

    /* ---- link from the QR code ---- */
    await A.click('[data-k2=share]'); await A.waitForSelector('.k2c');
    const c2 = (await txt(A, '.k2c')).replace('-', '');
    await B.goto('about:blank'); await B.goto(URL0 + '#' + c2);
    await seen(`K2.got && S.g && S.g.over`, 'joining by link');
    ok(!B.url().includes('#'), 'code stays in the address');
    await B.click('#k2st'); await B.click('[data-k2=end]');
    ok((await B.ev('S.cfg.p[0].name')) === 'Mine', 'own game not back after leaving');
    await A.click('[data-k2=end]');
    await wait(async () => (await raw(c2)) === 'null', 'second shared copy not deleted');
    ok(!errs.length, errs.join('\n'));

    /* ---- normal app and prototype side by side: offline copies stay apart ---- */
    const c = await br.newContext({ serviceWorkers: 'allow' }), m = await c.newPage(), base = URL0.replace('2p/', '');
    await m.goto(base); await m.evaluate(() => navigator.serviceWorker.ready); await m.reload();
    await m.goto(URL0); await m.evaluate(() => navigator.serviceWorker.ready); await m.reload(); await m.waitForTimeout(500);
    await c.setOffline(true);
    await m.goto(base); ok((await m.title()) === 'Kill Team Tracker', 'normal app offline: ' + (await m.title()));
    await m.goto(URL0); ok((await m.title()) === 'Kill Team 2-player prototype', 'prototype offline: ' + (await m.title()));
    console.log(`ok: ${n} checks, changes arrive after ${ts.join(', ')} ms, shared data ${Math.round(r1.length / 1024)} KB at the start`);
  } finally {
    if (br) await br.close();
    srv.close();
    if (emu) emu.kill('SIGINT');
  }
})().then(() => setTimeout(() => process.exit(0), 1500), e => { console.error('FAILED: ' + e.message); setTimeout(() => process.exit(1), 1500); });

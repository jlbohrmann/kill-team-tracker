#!/usr/bin/env node
/* Two-device prototype (src/twop): two phones and a local copy of the online service (Firebase emulators, need Java and npm).
   Connecting with a code, entries on both devices, who may enter what, secrets, own dice, undo, reload, lost connection, rules of the database, QR code;
   then random games: both devices tap what they may, and must always show the same game.
   node tools/test-2p.cjs [--shots DIR] [--live] [--only play|random] [--taps N] [--seed N]    (about 1 min; the first run downloads the emulator)
   --live = against the real service of src/twop/config.js; its test games are deleted at the end (without the random games) */
const { chromium } = require('playwright');
const path = require('path'), fs = require('fs'), os = require('os'), http = require('http'), cp = require('child_process');
const i = process.argv.indexOf('--shots'), SHOTS = i < 0 ? '' : process.argv[i + 1];
const ONLY = process.argv.includes('--only') ? process.argv[process.argv.indexOf('--only') + 1] : '';
const num = (n, d) => (process.argv.includes(n) ? +process.argv[process.argv.indexOf(n) + 1] : d), TAPS = num('--taps', 170), SEED = num('--seed', 1);
const LIVE = process.argv.includes('--live'), Q0 = LIVE ? '' : '&ns=demo-kt-default-rtdb';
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
    const phone = async (u = URL0) => {
      const c = await br.newContext({ viewport: { width: 393, height: 852 }, deviceScaleFactor: SHOTS ? 2 : 1, hasTouch: true, isMobile: true }), p = await c.newPage();
      p.setDefaultTimeout(6000);
      p.on('pageerror', e => errs.push(e.stack));
      await p.goto(u);
      p.ev = s => p.evaluate(s => window.__ev(s), s);
      p.shot = async t => SHOTS && p.screenshot({ path: path.join(SHOTS, t + '.png') });
      return p;
    };

    const txt = (p, s) => p.locator(s).innerText(), tap = (p, s) => p.click(s);
    const SET = pack => `S.cfg.mode = 'pvp'; S.cfg.pack = '${pack}'; S.cfg.crit = PACKS['${pack}'].crit[0][0]; S.cfg.layout = MAP_OK('${pack}'); S.cfg.p[0].name = 'Anna'; S.cfg.p[1].name = 'Ben'; [0, 1].forEach(i => setTeam(i, ['angel-of-death', 'plague-marines'][i])); Object.assign(S.cfg.p[0], { ct1: 'Hardy', ct2: 'Mobile', ctv: 'Dueller' }); render()`;
    const PICK = (i, n) => `(() => { const q = S.cfg.p[${i}]; if (isT(${i}, 'angel-of-death')) Object.assign(q, { ct1: 'Hardy', ct2: 'Mobile', ctv: 'Dueller' }); q.cmn = 'Sting'; q.roster = TD[q.team].ops.slice(0, ${n}).map(o => ({ id: uid(), name: o.n, w: o.w, apl: o.apl, tpl: o.k })); q.equip = { mines: true }; if (PK().tac) q.tac = PK().tac[TD[q.team].arch[0]][${i}][0]; render(); })()`;
    /* both devices show the same game and nothing is on its way */
    const synced = (A, B, t = 'same game on both devices') => wait(async () => {
      const f = `JSON.stringify([K2.v, k2Eq(K2.base, k2Out()), !!k2Wait, k2Busy])`, [a, b] = await Promise.all([A.ev(f), B.ev(f)]);
      return a === b && /^\[\d+,true,false,false\]$/.test(a);
    }, t);
    const connect = async (A, B) => {
      if (!(await A.isVisible('[data-k2=share]'))) await tap(A, '[data-k2=two]');
      await tap(A, '[data-k2=share]'); await A.waitForSelector('.k2c');
      const code = await txt(A, '.k2c');
      if (!(await B.isVisible('#k2in'))) await tap(B, '[data-k2=two]');
      await B.fill('#k2in', code.slice(0, 3) + ' ' + code.slice(3)); await tap(B, '[data-k2=join]');
      await wait(() => A.ev('K2.join'), 'second device connected');
      await synced(A, B, 'same setup on both devices');
      return code;
    };
    const ts = [];
    let size = 0;
    const play = async () => {
      const A = await phone(), B = await phone(), Q = [A, B], raw = c => A.ev(`(async () => JSON.stringify([await K2N.req('GET', 'games/${c}'), await K2N.req('GET', 'games/' + k2Pair('${c}'))]))()`);
      const no = async (p, s, t) => { const g0 = await p.ev('JSON.stringify([S.cfg, S.g])'); await p.locator(s).first().dispatchEvent('click'); ok((await p.ev('JSON.stringify([S.cfg, S.g])')) === g0, t + ': the other device could enter it'); ok(/other device/.test(await txt(p, '#toast')), t + ': no note'); };

      /* ---- one device: as before ---- */
      ok(!(await A.locator('#k2s').count()) && /One device/.test(await txt(A, '#k2b .on')), 'one device is not the start');
      ok((await A.evaluate(() => Object.keys(localStorage))).every(k => k.startsWith('kt2p-')), 'the prototype writes into the storage of the normal app');
      await A.shot('one-device');
      await B.ev(`S.cfg.p[0].name = 'Mine'; render()`);

      /* ---- connect ---- */
      await A.ev(SET('ao26').replace(/MAP_OK\('ao26'\)/, `'ao26-volkus-1'`));
      await tap(A, '[data-k2=two]'); await A.locator('#k2b').scrollIntoViewIfNeeded(); await A.shot('two-devices');
      await tap(A, '[data-k2=share]'); await A.waitForSelector('.k2c');
      const code = await txt(A, '.k2c');
      ok(/^[2-9]{6}$/.test(code), 'code ' + code);
      ok(await A.ev(`Array.from({ length: 3000 }, k2Code).every(c => k2IsCode(c) && /^[A-Z][2-9A-HJKMNP-Z]{5}$/.test(k2Pair(c)))`), 'codes and second places');
      await A.locator('#k2b').scrollIntoViewIfNeeded(); await A.waitForTimeout(400); await A.shot('code');
      const px = await A.evaluate(async () => {
        const s = document.querySelector('.k2q svg').outerHTML.replace('<svg', '<svg xmlns="http://www.w3.org/2000/svg" width="328" height="328"'), im = new Image();
        im.src = 'data:image/svg+xml,' + encodeURIComponent(s); await im.decode();
        const c = Object.assign(document.createElement('canvas'), { width: 328, height: 328 }), x = c.getContext('2d'); x.drawImage(im, 0, 0); return [...x.getImageData(0, 0, 328, 328).data];
      });
      const qr = require(path.join(EMU, 'node_modules/jsqr'))(Uint8ClampedArray.from(px), 328, 328);
      ok(qr && qr.data === 'https://jlbohrmann.github.io/kill-team-tracker/2p/#' + code, 'QR code: ' + (qr && qr.data));
      await tap(B, '[data-k2=two]');
      await B.fill('#k2in', '1023'); await tap(B, '[data-k2=join]');
      ok(/6 digits/.test(await txt(B, '#k2b')), 'no note about a wrong code');
      await B.fill('#k2in', code === '222222' ? '333333' : '222222'); await tap(B, '[data-k2=join]');
      await wait(async () => /no game with the code/.test(await txt(B, '#k2b')), 'note about an unknown code');
      ok((await B.ev('S.cfg.p[0].name')) === 'Mine', 'own game lost after a wrong code');
      await B.goto('about:blank'); await B.goto(URL0 + '#' + code);
      await wait(() => A.ev('K2.join && K2.n'), 'second device connected by the link');
      ok(!B.url().includes('#'), 'code stays in the address');
      await synced(A, B, 'same setup');
      ok(/both|connected/i.test(await txt(B, '#k2b')) && /Player 1 sets up the game/.test(await txt(B, '#k2b')) && /Player 1, sets up the game/.test(await txt(A, '#k2b')), 'setup of the second device');
      await B.locator('#k2b').scrollIntoViewIfNeeded(); await B.shot('joined');

      /* ---- setup: only the first device, Player 1, chooses and starts; nobody selects a kill team yet ---- */
      for (const q of ['[data-a=map]', '[data-a=start]', '[data-a=map-rnd]']) {
        const c0 = await B.ev('JSON.stringify([S.cfg, S.g])'); await B.locator('#setup ' + q).last().dispatchEvent('click');
        ok((await B.ev('JSON.stringify([S.cfg, S.g])')) === c0 && /Player 1 sets up/.test(await txt(B, '#toast')), q + ': the second device could set up the game');
      }
      for (const p of Q) ok(!(await p.locator('#setup [data-a=ss-go],#setup .sstabs').count()), 'a kill team can be selected before the start');
      await tap(A, '[data-a=start]');
      await wait(() => B.ev(`!!S.g && S.g.step === 'pre-setup' && S.view === 'game'`), 'start of the game');
      await synced(A, B);
      await A.selectOption('#step [data-f=crit]', { index: 2 }, { force: true });
      const crit = await A.ev('S.cfg.crit');
      await wait(async () => (await B.ev('S.cfg.crit')) === crit, 'Crit Op chosen on the first device');
      await A.ev(`push(); setSetupWin(0); g().dzo = 0; enter('pre-select'); render()`);
      await wait(() => B.ev(`S.g.step === 'pre-select'`), 'step');

      /* ---- secret selection on the own device ---- */
      const noTac = async (w, l) => { await synced(A, B); const r = await raw(code); l.forEach(t => ok(!r.includes(t), w + ': "' + t + '" in the shared data')); return r; };
      for (const [i, p] of Q.entries()) {
        ok((await p.locator('#step [data-a=ss-go]').count()) === 1 && (await p.locator(`#step [data-a=ss-go][data-v="${i}"]`).count()) === 1, 'only the own kill team can be opened');
        ok(/still selecting/.test(await txt(p, `[data-ssr="${1 - i}"]`)) && (await p.locator('#step .ssel.need').count()) === 1, 'state of the other player');
      }
      await A.shot('select-now');
      await A.ev(`S.view = 'setup'; S.stab = 'p1'; render()`); ok(!(await A.isVisible('#setup [data-ss=p1]')), 'section of the other player is open');
      await tap(A, '#setup [data-a=ss-go]'); await A.ev(PICK(0, 6)); await A.shot('own-selection');
      const T = [await A.ev('tacName(0)')];
      await noTac('open selection', [T[0], '"roster":[{']);
      await tap(A, '[data-a=ss-done]');
      await wait(() => B.ev('ssOk(0)'), 'confirmed');
      ok(/finished ✓/.test(await txt(B, '[data-ssr="0"]')) && /finished the selection/.test(await txt(B, '#toast')), 'the other device does not see that the selection is finished');
      ok(/Waiting for/.test(await txt(A, '.ssel')) && !(await A.locator('.ssel.need').count()), 'own selection is done');
      await B.shot('other-finished');
      size = (await noTac('selection of one player', [T[0], '"roster":[{'])).length;
      ok(!(await B.ev('S.cfg.p[0].roster.length')) && /Anna/.test(await A.ev('canAdvance()')) === false && /Ben has not confirmed/.test(await A.ev('canAdvance()')), 'one is waiting');
      await tap(B, '[data-a=ss-go]'); await B.fill('[data-f=name][data-i="1"]', 'Benno');
      await wait(async () => (await A.ev('pname(1)')) === 'Benno', 'own name');
      await tap(B, '[data-a=ss-done]'); ok(/No operatives/.test(await txt(B, '#toast')), 'an empty selection can be confirmed');
      await B.ev(PICK(1, 6)); T.push(await B.ev('tacName(1)'));
      await tap(B, '[data-a=ss-done]');
      await wait(async () => (await A.ev('S.cfg.p[1].roster.length')) === 6 && (await B.ev('S.cfg.p[0].roster.length')) === 6, 'both selections revealed');
      await noTac('after the reveal of the operatives', T);
      await wait(() => B.ev('!canAdvance()'), 'the step is complete: ' + (await B.ev('canAdvance()')));
      await tap(B, '[data-a=next]');
      await wait(() => A.ev(`S.g.step === 'pre-deploy' && S.g.ops[0].length === 6 && S.g.ops[1].length === 6`), 'operatives in the game');
      await no(A, '[data-a="o:dep"][data-s="1"]', 'deployment of the other player');

      /* ---- Primary Op, gambits: own turn ---- */
      await A.ev(`push(); enter('init'); g().init = 0; enter('ready'); enter('gambit'); render()`);
      await synced(A, B);
      if (await A.ev('!!PK().prim')) {
        ok(/chooses in secret on the other device/.test(await txt(B, '#step')), 'Primary Op of the other player is shown'); await A.shot('primary-op'); await B.shot('primary-op-other');
        await tap(A, '[data-a=prim][data-k=t]');
        await wait(() => B.ev(`S.g.prim[0] === 'x'`), 'Primary Op hidden');
        await tap(B, '[data-a=prim][data-k=k]');
        await wait(() => A.ev(`S.g.prim[1] === 'x' && S.g.prim[0] === 't'`), 'both Primary Ops');
        await synced(A, B); ok(!/"prim":\["[tkc]|"prim":\["x","[tkc]/.test((await raw(code)).replace(/\\/g, '')), 'Primary Op in the shared data');
      }
      await no(B, '[data-a="gb-pass"]', 'gambit of the other player'); await B.shot('gambit-other');
      await tap(A, '[data-a="gb-pass"]');
      await wait(() => B.ev('gbG().t === 1'), 'turn of the second player');
      await no(A, '#score [data-a=cp][data-s="1"]', 'CP of the other player');
      for (let k = 0; k < 4; k++) {
        const t = Date.now(), i = k % 2, c = await Q[i].ev(`g().cp[${i}]`);
        await tap(Q[i], `#score [data-a=cp][data-s="${i}"][data-d="1"]`);
        await wait(() => Q[1 - i].ev(`S.g.cp[${i}] === ${c + 1}`), 'CP');
        ts.push(Date.now() - t);
      }
      ok(Math.max(...ts) < 3000, 'slow: ' + ts);

      /* ---- both at the same moment ---- */
      await synced(A, B);
      const w = await A.ev('[g().cp[0], g().cp[1]]');
      await Promise.all([tap(A, '#score [data-a=cp][data-s="0"][data-d="1"]'), tap(B, '#score [data-a=cp][data-s="1"][data-d="1"]')]);
      await synced(A, B, 'both at the same moment');
      ok((await A.ev('S.g.cp.join()')) === `${w[0] + 1},${w[1] + 1}` && (await B.ev('S.g.cp.join()')) === `${w[0] + 1},${w[1] + 1}`, 'an entry made at the same moment was lost');

      /* ---- undo: only until the other player has entered something ---- */
      await tap(B, '#score [data-a=cp][data-s="1"][data-d="1"]'); await synced(A, B);
      ok(await A.isDisabled('#b-undo'), 'undo after an entry of the other player');
      await tap(B, '#b-undo'); await wait(() => A.ev(`S.g.cp[1] === ${w[1] + 1}`), 'undo of the own step'); await synced(A, B);

      /* ---- shooting: everybody rolls the own dice ---- */
      await A.ev(`push(); enter('fire'); g().cp = [0, 0]; g().ops.flat().forEach(o => (o.order = 'E')); render()`); await synced(A, B);
      await no(B, '[data-a=act][data-s="0"]', 'operative of the other player');
      const attack = async (k, i) => {
        await Q[i].ev(`(() => { const s = ${i}; g().act = null; g().turn = s; const o = g().ops[s].find(o => !o.inc && o.st === 'R' && wpsOf(s, o).some(w => '${k}' === 'sht' ? /R/.test(w[1]) || w[1] === 'r' : 1)); startAct(s, o.id, false); g().act.ok = 1; g().act.cr = '${k}' === 'fgt' ? 1 : 0; o.order = 'E'; flowRender(); })()`);
        await tap(Q[i], `[data-a=do][data-k=${k}]`);
        const t = Q[i].locator('[data-a=at-tg]'); if (await t.count()) await t.first().click();
        await synced(A, B); ok(!!(await Q[1 - i].ev('S.g.act && S.g.act.atk && S.dice.dop')), 'the attack is not on the other device');
      };
      const drain = async () => { for (let k = 0; k < 12; k++) { let n = 0; for (const p of Q) { const b = p.locator('#atk [data-a=at-pass]:not(.k2no)'); if (await b.count()) { await b.first().click(); await synced(A, B); n++; } } if (!n) return; } };
      await attack('sht', 0);
      await no(B, '#atk [data-a=at-next]', 'attack of the other player');
      await tap(A, '#atk [data-a=at-next]'); await synced(A, B); await drain();
      ok((await A.ev(`S.g.act.atk.st`)) === 'atk' && !(await A.ev('!!S.g.act.atk.wr')), 'attack dice');
      for (let k = 0; k < 20 && !(await A.ev(`(E => E.C + E.N)(evalAtk(0, D().res.a))`)); k++) { await A.ev(`D().res.a.forEach(x => (x.v = 6)); render()`); await synced(A, B); }
      await tap(A, '#atk [data-a=at-next]'); await synced(A, B);
      if (await A.ev('!!S.g.act.atk.wr')) {
        ok(/rolls \d defence dice on the other device/.test(await txt(A, '#atk')), 'attacker waits'); ok(!(await A.ev('D().res.d.length')), 'defence dice already rolled');
        await A.locator('#atk').scrollIntoViewIfNeeded(); await A.shot('attacker-waits'); await B.locator('#atk').scrollIntoViewIfNeeded(); await B.shot('defender-rolls');
        await tap(B, '[data-a=at-k2roll]'); await synced(A, B); await drain();
        ok((await A.ev('JSON.stringify(D().res.d.map(x => x.v))')) === (await B.ev('JSON.stringify(D().res.d.map(x => x.v))')) && (await A.ev('D().res.d.length')) > 0, 'defence dice');
        await B.shot('defence-dice');
        await no(A, '#atk [data-a=at-next]', 'dice of the defender');
        await tap(B, '#atk [data-a=at-next]'); await synced(A, B); await drain();
      } else throw Error('the defender does not roll');
      await no(B, '#atk [data-a=at-next]', 'damage'); await tap(A, '#atk [data-a=at-next]'); await synced(A, B);
      await attack('fgt', 1);
      await tap(B, '#atk [data-a=at-next]'); await synced(A, B); await drain();
      ok(await A.isVisible('[data-a=at-k2roll][data-g=b]'), 'own dice in a fight'); await A.locator('#atk').scrollIntoViewIfNeeded(); await A.shot('fight-roll');
      await tap(A, '[data-a=at-k2roll]'); await synced(A, B); await drain();
      await tap(A, '#atk [data-a=at-next]'); await synced(A, B); ok((await B.ev('S.g.act.atk.st')) === 'roll', 'the fight starts before both are done');
      await tap(B, '#atk [data-a=at-next]'); await synced(A, B); await drain();
      ok(/^(fight|strike)$/.test(await A.ev('S.g.act.atk && S.g.act.atk.st')), 'fight: ' + (await A.ev('JSON.stringify(S.g.act)'))); await B.locator('#atk').scrollIntoViewIfNeeded(); await B.shot('fight');
      await B.ev(`atkEnd(); g().act = null; g().pend = []; render()`); await synced(A, B);

      /* ---- one device enters for both ---- */
      await A.ev(`k2Goto()`); await A.check('[data-k2c=both]');
      await tap(A, '[data-a=back]'); { const c = await B.ev('S.g.cp[1]'); await tap(A, '#score [data-a=cp][data-s="1"][data-d="1"]'); await wait(() => B.ev(`S.g.cp[1] === ${c + 1}`), 'entry for the other player'); }
      await A.ev(`K2.both = false; k2Link(); render()`);

      /* ---- the Tac Op is revealed ---- */
      await A.ev(`push(); opReveal(0); render()`);
      await wait(() => B.ev(`tacName(0) === ${JSON.stringify(T[0])}`), 'revealed Tac Op'); await noTac('one Tac Op revealed', [T[1]]);

      /* ---- layout, reload and lost connection on both sides ---- */
      for (const p of Q) { await p.evaluate(() => scrollTo(0, 0)); ok(await p.evaluate(() => document.documentElement.scrollWidth <= innerWidth), 'page wider than the screen'); }
      await A.waitForTimeout(3600); await A.shot('game-1'); await B.shot('game-2');
      const pr = await B.ev('S.g.prim[1]');
      await B.reload(); await wait(() => B.ev('K2.got && !!S.g'), 'the second device goes on after a reload'); await synced(A, B);
      ok((await B.ev('S.g.prim[1]')) === pr && (await B.ev('tacName(1)')) === T[1] && (await B.ev('S.g.prim[0]')) !== 't', 'own secrets after a reload');
      await A.reload(); await wait(() => A.ev(`K2.m === 'host' && K2.got && K2.on && K2.join`), 'the first device goes on after a reload'); await synced(A, B);
      const cp = async (p, i, n = 1) => { for (let k = 0; k < n; k++) await tap(p, `#score [data-a=cp][data-s="${i}"][data-d="1"]`); };
      const c0 = await A.ev('S.g.cp.join()');
      await cp(B, 1); await synced(A, B); await cp(A, 0); await synced(A, B);
      const [x, y] = c0.split(',').map(Number); ok((await B.ev('S.g.cp.join()')) === `${x + 1},${y + 1}`, 'entries after the reload');
      for (const [i, p] of Q.entries()) {
        const c = await p.ev(`S.g.cp[${i}]`);
        await p.context().setOffline(true); await cp(p, i, 2); await cp(Q[1 - i], 1 - i); await p.waitForTimeout(300);
        await p.context().setOffline(false); await wait(() => Q[1 - i].ev(`S.g.cp[${i}] === ${c + 2}`), 'entries made without a connection', 40000); await synced(A, B);
      }
      ok((await B.evaluate(() => JSON.parse(localStorage.getItem('kt2p-tracker-v1')).cfg.p[0].name)) === 'Mine', 'own game of the second device overwritten');

      /* ---- a third device only watches; rules of the database ---- */
      const W = await phone(URL0 + '#' + code);
      await wait(() => W.ev(`K2.m === 'watch' && K2.got && !!S.g`), 'third device watches');
      await tap(W, '#b-setup').catch(() => {}); await W.ev(`S.view = 'game'; render()`);
      const g1 = await W.ev('JSON.stringify(S.g)'); await W.locator('#score [data-a=cp]').first().dispatchEvent('click'); ok((await W.ev('JSON.stringify(S.g)')) === g1, 'a watching device enters something');
      const st = (p, m, f, b) => p.evaluate(async ([m, f, b, DB, Q]) => (await fetch(`${DB}/${f}.json?auth=${JSON.parse(localStorage.getItem('kt2p-auth')).id}${Q}`, { method: m, body: b && JSON.stringify(b) })).status, [m, f, b, DB, Q0]);
      const uw = await W.ev('K2N.uid()'), ua = await A.ev('K2N.uid()'), TS = { '.sv': 'timestamp' }, c2 = await A.ev(`k2Pair('${code}')`);
      for (const c of [code, c2]) {
        ok((await st(W, 'PATCH', 'games/' + c, { h: uw, t: TS, s: 'x' })) === 401, 'a third device can take over the game');
        ok((await st(W, 'PUT', `games/${c}/s`, 'x')) === 401 && (await st(W, 'DELETE', 'games/' + c)) === 401, 'a third device can write or delete the game');
      }
      ok((await st(B, 'PUT', `games/${code}/s`, 'x')) === 401, 'the second device writes into the entry of the first one');
      ok((await st(W, 'PUT', `games/${code}/w/${ua}`, TS)) === 401 && (await st(W, 'PUT', `games/ZZZZZ2/w/${uw}`, TS)) === 401, 'sign of life for another device or without a game');
      ok((await st(W, 'GET', 'games')) === 401, 'games can be listed');
      ok((await st(A, 'PATCH', 'games/abc', { h: ua, t: TS, s: 'x' })) === 401 && (await st(A, 'PATCH', 'games/' + code, { junk: 1 })) === 401, 'any data possible');

      /* ---- end of the battle: everything is revealed ---- */
      await A.ev(`push(); enter('end'); render()`);
      await wait(() => B.ev(`S.g.over && S.g.prim[0] === 't' && tacName(0) === ${JSON.stringify(T[0])}`), 'secrets of the first player at the end');
      await wait(() => A.ev(`S.g.prim[1] === 'k' && tacName(1) === ${JSON.stringify(T[1])}`), 'secrets of the second player at the end'); await synced(A, B);

      /* ---- the second device leaves, comes back, the first one ends it ---- */
      await B.ev('k2Goto()'); await tap(B, '[data-k2=one]'); await B.locator('#k2b').scrollIntoViewIfNeeded(); await B.shot('leave'); await tap(B, '[data-k2=end]');
      await wait(() => B.ev(`!K2.m && S.cfg.p[0].name === 'Mine'`), 'own game back'); await wait(() => A.ev('!K2.join'), 'the first device notices it');
      { const c = await A.ev('S.g.cp[1]'); await A.ev(`S.view = 'game'; render()`); await cp(A, 1); ok((await A.ev('S.g.cp[1]')) === c + 1, 'the first device enters for both'); }
      await B.goto('about:blank'); await B.goto(URL0 + '#' + code); await wait(() => A.ev('K2.join'), 'back again'); await synced(A, B);
      /* a new game from the menu: only Player 1, after the warning; the second device follows */
      const menu = async p => { await p.ev(`$('appmenu').open = true`); await tap(p, '#mn-game'); };
      await menu(B); ok(!(await B.isVisible('#info')) && /Player 1 sets up/.test(await txt(B, '#toast')), 'the second device replaces the game');
      await B.ev(`$('appmenu').open = false`); await menu(A); await A.shot('new-game'); ok(await A.ev('!!S.g'), 'game gone before the warning is answered');
      await tap(A, '#info [data-a=newgame]'); await wait(() => B.ev(`!S.g && S.view === 'setup' && !S.cfg.ok.some(Boolean) && K2.m === 'guest'`), 'new game on the second device'); await synced(A, B);
      await tap(A, '[data-a=start]'); await wait(() => B.ev(`!!S.g && S.g.step === 'pre-setup' && !$('step').hidden`), 'the new game opens on the second device'); await synced(A, B);
      await A.ev('k2Goto()'); await tap(A, '[data-k2=one]'); await tap(A, '[data-k2=end]');
      await wait(async () => /has ended the connection/.test(await txt(B, '#k2b')), 'note at the end'); ok((await B.ev('S.cfg.p[0].name')) === 'Mine' && (await A.ev('!!S.g && !K2.m')), 'games after the end');
      await wait(async () => (await A.ev(`(async () => JSON.stringify(await K2N.req('GET', 'games/${code}')))()`)) === 'null', 'shared copy not deleted');
      await B.ev(`K2N.req('DELETE', 'games/${c2}')`);
      ok(!errs.length, errs.join('\n'));
    };

    /* ---------- random games ---------- */
    const random = async (mode, pack, seed, taps) => {
      const A = await phone(), B = await phone(), Q = [A, B], name = (mode + ' ' + pack).trim();
      let r = seed; const R = n => (r = (r * 16807) % 2147483647) % n, steps = new Set(), both = [0, 0]; let bad = 0;
      /* other kill teams with every seed */
      const TM = ['angel-of-death', 'plague-marines', 'sanctifiers', 'goremonger', 'raveners', 'death-korps', 'tempestus-aquilons', 'vespid-stingwings', 'deathwatch', 'legion-of-the-damned', 'phobos-strike-team', 'scout-squad', 'wolf-scouts', 'legionary', 'nemesis-claw', 'murderwing', 'warpcoven'],
        tm = [TM[(SEED + pack.length + +pack.slice(-1)) % TM.length], TM[(SEED + 2 + 2 * +pack.slice(-1)) % TM.length]];
      if (tm[0] === tm[1]) tm[1] = TM[(TM.indexOf(tm[0]) + 1) % TM.length];
      if (mode === 'pvp') await A.ev(SET(pack).replace(/MAP_OK\('.*?'\)/, `''`) + `; ${JSON.stringify(tm)}.forEach((t, i) => setTeam(i, t)); S.cfg.p.forEach(q => (q.cmn = 'Sting')); if (isT(0, 'angel-of-death')) Object.assign(S.cfg.p[0], { ct1: 'Hardy', ct2: 'Mobile', ctv: 'Dueller' }); if (isT(1, 'angel-of-death')) Object.assign(S.cfg.p[1], { ct1: 'Hardy', ct2: 'Mobile', ctv: 'Dueller' }); render()`);
      else if (mode === 'pve') await A.ev(`S.cfg.mode = 'pve'; setTeam(0, 'sanctifiers'); S.cfg.npo = [{ id: 'n1', card: 'tb', name: 'Brawler' }, { id: 'n2', card: 'tm', name: 'Marksman' }]; render()`);
      else await A.ev(`S.cfg.mode = '${mode}'; [0, 1].forEach(i => setTeam(i, ['sanctifiers', 'goremonger'][i])); nC().nv = 'no2'; render()`);
      await connect(A, B);
      if (mode === 'pve') { await B.ev(PICK(0, 3)); await synced(A, B); }
      else if (mode === 'nvs') {
      for (const [i, p] of Q.entries()) await p.ev(PICK(i, 3) + (mode === 'nvs' ? `; Object.assign(nemGet(${i}), { wp: [NWP[0][0]], tr: [NTR[0][0]] }); render()` : ''));
      for (const [i, p] of Q.entries()) { await p.ev(`S.stab = 'p${i}'; render()`); await tap(p, '[data-a=ss-done]'); }
      await wait(async () => (await A.ev('k2AllOk()')) && (await A.ev('S.cfg.p[1].roster.length')) === 3 && (await B.ev('S.cfg.p[0].roster.length')) === 3, name + ': both confirmed'); await synced(A, B);
      }
      { const w = await A.ev('setupProblem()'); if (w) throw Error(name + ': ' + w); }
      await A.ev(`S.stab = 'gen'; render()`); await tap(A, '[data-a=start]'); await synced(A, B);
      let same = 0, last = '';
      for (let k = 0; k < taps; k++) {
        /* the selection of the kill teams */
        if (mode === 'pvp' && (await A.ev(`S.g.step === 'pre-select' && !k2AllOk()`))) {
          for (const [i, p] of Q.entries()) { await p.ev(`S.view = 'game'; render()`); await tap(p, '#step [data-a=ss-go]'); await p.ev(PICK(i, 3)); await tap(p, '[data-a=ss-done]'); }
          await wait(async () => (await A.ev('k2AllOk()')) && (await A.ev('S.cfg.p[1].roster.length')) === 3 && (await B.ev('S.cfg.p[0].roster.length')) === 3, name + ': both confirmed'); await synced(A, B);
        }
        const f = ([n1, n2]) => {
          const S = window.__ev('S'); if (S.view !== 'game') { S.view = 'game'; window.__ev('render()'); }
          const l = [...document.querySelectorAll('#step button,#step select')].filter(b => !b.disabled && b.offsetParent && !b.classList.contains('k2no') && !b.closest('details') && !/^(info|undoact|unact|unploy|ss-go|uneq|unxeq|sc-again|at-hand|at-cancel|pveend|newgame|rematch|tut-|tosetup|back|pl-|qr|ck|o:qx|o:startx|o:gamdel)/.test(b.dataset.a || (b.dataset.g ? '' : 'info')));
          const go = l.filter(b => /^(next|endact|at-next|gb-pass|at-k2roll|o:ok|o:dep|ro-pass|at-pass)$/.test(b.dataset.a)), L = go.length && n1 % 3 ? go : l;
          const b = L[n2 % L.length]; if (!b) return '';
          if (b.matches('select')) { if (b.options.length < 2) return ''; b.selectedIndex = 1 + (n2 % (b.options.length - 1)); b.dispatchEvent(new Event('change', { bubbles: true })); return 'select'; }
          b.click(); return b.dataset.a + (b.dataset.k ? ' ' + b.dataset.k : '');
        };
        const i = R(2), par = R(6) === 0, a = [[R(9), R(999)], [R(9), R(999)]];
        /* sometimes both tap at the same moment */
        const did = await Promise.all((par ? [0, 1] : [i]).map(j => Q[j].evaluate(f, a[j])));
        (par ? [0, 1] : [i]).forEach((j, n) => did[n] && both[j]++);
        await synced(A, B, `${name}, tap ${k} [${did}] by device ${par ? 'both' : i + 1}: ${await A.ev('S.g && S.g.step')}`).catch(async e => { throw Error(e.message + ' ' + (await A.ev('JSON.stringify([K2.v, K2.ack, k2Auto])')) + (await B.ev('JSON.stringify([K2.v, k2Wait && k2Wait.id, k2Auto])')) + (await B.ev(`(() => { const d = (a, b, p) => (k2Eq(a, b) ? [] : k2Obj(a) && k2Obj(b) ? [...new Set([...Object.keys(a), ...Object.keys(b)])].flatMap(k => d(a[k], b[k], p + '.' + k)) : [p + ': ' + JSON.stringify(a) + ' / ' + JSON.stringify(b)]); return d(K2.base, k2Out(), '').slice(0, 5).join(' | '); })()`)) + errs.join()); });
        ok(!errs.length, name + ': ' + errs.join('\n'));
        const [ga, gb] = await Promise.all(Q.map(p => p.ev(`JSON.stringify([S.g.step, S.g.tp, S.g.turn, S.g.act && S.g.act.acts.length, S.g.act && S.g.act.atk && [S.g.act.atk.st, S.g.act.atk.wr], S.g.log.length, S.g.cp, k2Pre(S.cfg, S.g) || S.g.ops.flat().map(o => [o.w, o.st, o.inc])])`)));
        ok(ga === gb, `${name}: the devices differ after ${did}: ${ga} / ${gb}`);
        steps.add(JSON.parse(ga)[0]);
        same = ga === last ? same + 1 : 0; last = ga;
        if (same > 60) throw Error(`${name}: nobody can go on: ${ga} ${await A.ev('canAdvance()')} | ${(await txt(A, '#step')).slice(0, 500)}`);
        if (JSON.parse(ga)[0] === 'end') break;
      }
      console.log(`  ${name}${mode === 'pvp' ? ' (' + tm.join(', ') + ')' : ''}: ${both.join(' + ')} taps, steps ${[...steps].join(' ')}, up to ${last.slice(0, 14)}`);
      for (const p of Q) await p.context().close();
    };
    if (ONLY !== 'random') await play();
    if (!LIVE && ONLY !== 'play') await Promise.all([random('pvp', 'ao26', SEED * 11, TAPS), random('pvp', 'ao25', SEED * 5, TAPS), random('pvp', 'ao24', SEED * 8, TAPS), random('nvs', '', SEED * 3, TAPS), random('pve', '', SEED * 13, TAPS)]);
    ok(!errs.length, errs.join('\n'));

    /* ---- normal app and prototype side by side: offline copies stay apart ---- */
    const c = await br.newContext({ serviceWorkers: 'allow' }), m = await c.newPage(), base = URL0.replace('2p/', '');
    await m.goto(base); await m.evaluate(() => navigator.serviceWorker.ready); await m.reload();
    await m.goto(URL0); await m.evaluate(() => navigator.serviceWorker.ready); await m.reload(); await m.waitForTimeout(500);
    await c.setOffline(true);
    await m.goto(base); ok((await m.title()) === 'Kill Team Tracker', 'normal app offline: ' + (await m.title()));
    await m.goto(URL0); ok((await m.title()) === 'Kill Team 2-player prototype', 'prototype offline: ' + (await m.title()));
    console.log(`ok: ${n} checks, changes arrive after ${ts.join(', ')} ms, shared data ${Math.round(size / 1024)} KB`);
  } finally {
    if (br) await br.close();
    srv.close();
    if (emu) emu.kill('SIGINT');
  }
})().then(() => setTimeout(() => process.exit(0), 1500), e => { console.error('FAILED: ' + e.message); setTimeout(() => process.exit(1), 1500); });

#!/usr/bin/env node
/* Testing mode of the app (⋯ menu, src/app/testing.js): the real game, its undo steps and the remembered rosters must come back unchanged,
   also after a reload in between; no team size hints; layout of its screens on phone and PC.
   node tools/test-testing.cjs [--shots DIR]     (whole games in the testing mode: node tools/test-stuck.cjs --testing) */
const { chromium } = require('playwright');
const path = require('path'), fs = require('fs'), os = require('os');
const i = process.argv.indexOf('--shots'), SHOTS = i < 0 ? '' : process.argv[i + 1];
const APP = path.join(fs.mkdtempSync(path.join(os.tmpdir(), 'kttest-')), 'app.html');
require('child_process').execFileSync('python3', [path.join(__dirname, 'build.py'), '--app', '--out', APP]);
const HOOK = 'function save() {', page0 = fs.readFileSync(APP, 'utf8');
if (page0.split(HOOK).length !== 2) throw Error('hook place not found');
fs.writeFileSync(APP, page0.replace(HOOK, () => 'window.__ev = s => eval(s);\n' + HOOK));
let n = 0;
const ok = (c, t) => { n++; if (!c) throw Error(t); };
(async () => {
  const br = await chromium.launch();
  for (const [size, w, h] of [['phone', 390, 844], ['pc', 1366, 850]]) {
    const errs = [], p = await br.newPage({ viewport: { width: w, height: h }, deviceScaleFactor: SHOTS ? 2 : 1 });
    await p.route(/^https?:/, r => r.abort());
    p.on('pageerror', e => errs.push(e.message));
    await p.goto('file://' + APP);
    const ev = s => p.evaluate(s => window.__ev(s), s), store = k => p.evaluate(k => localStorage.getItem(k), k);
    const menu = async () => { await p.click('#appmenu summary'); await p.click('#x-test'); };
    const wide = async t => ok(await p.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1), size + ': page scrolls sideways, ' + t);
    const shot = async t => { await wide(t); if (SHOTS) await p.screenshot({ path: path.join(SHOTS, `${size}-${t}.png`) }); };
    /* a real game in its second Turning Point, with undo steps, a secret Tac Op and a remembered full roster */
    await ev(`(() => { S.cfg.p.forEach((x, i) => { setTeam(i, ['angel-of-death', 'plague-marines'][i]); x.ct1 = 'Hardy'; x.ct2 = 'Mobile'; x.tac = 'Real op'; x.equip = { ammo: 1 };
      x.roster = TD[x.team].ops.slice(0, 5).map(o => ({ id: uid(), name: o.n, w: o.w, apl: o.apl, tpl: o.k })); saveLib(i); });
      startGame(); push(); g().cp = [4, 3]; push(); enter('init'); g().tp = 2; push(); g().ops[0][1].w = 3; render(); })()`);
    const real = await store('kt-tracker-v1'), lib = await store('kt-lib-v1');
    ok(JSON.parse(real).g.tp === 2 && JSON.parse(real).hist.length === 3 && JSON.parse(lib)['angel-of-death'].roster.length === 5, 'real game not prepared');
    const kept = async t => { ok((await store('kt-tracker-v1')) === real, size + ': real game changed, ' + t); ok((await store('kt-lib-v1')) === lib, size + ': remembered rosters changed, ' + t); };

    if (SHOTS) { await p.click('#appmenu summary'); await shot('menu'); await p.click('#appmenu summary'); }
    await menu();
    ok((await ev('S.test')) === 1 && !(await ev('S.g')), 'testing mode did not start');
    ok(!/Real op/.test(await store('kt-test-v1')), 'the secret Tac Op of the real game is in the testing mode');
    ok((await ev('S.cfg.p.map(x => x.roster.length).join()')) === '2,2', 'two operatives per team expected');
    ok(!(await p.isVisible('[data-a=resetall]')), 'Reset everything is visible');
    await shot('setup');
    /* one operative that is no leader: allowed, without a hint */
    await ev(`S.stab = 'p0'; S.cfg.p[0].roster.shift(); render()`);
    ok(!/no leader|normally fields|\/6/i.test(await p.textContent('#setup [data-ss=p0]')), 'team size hint in the testing mode');
    await shot('player');
    await ev(`setTeam(1, 'angel-of-death'); render()`);
    ok((await ev('S.cfg.p[1].roster.length')) === 0, 'a new team must start empty');
    await ev(`setTeam(1, 'plague-marines'); S.cfg.p[1].roster.push({ id: 'x', name: 'Test', w: 14, apl: 2, tpl: TD['plague-marines'].ops[1].k }); saveLib(1); render()`);
    await p.click('[data-a=start]');
    ok((await ev('S.g && S.g.step')) === 'pre-setup', 'the test game did not start');
    ok(!!(await ev('canAdvance()')) && (await p.isDisabled('[data-a=next]')), 'the hard locks must work as in a real game');
    ok((await p.locator('#tps i').count()) === 2, 'two Turning Points expected in the header');
    await shot('game');
    await kept('while testing');
    await p.reload();
    ok((await ev('S.test')) === 1 && (await ev('S.g.step')) === 'pre-setup' && (await p.isVisible('#testbar')), 'testing mode lost after a reload');
    await ev(`g().tp = 2; enter('endtp'); render()`);
    for (const s of [0, 1]) { ok(await p.isDisabled('[data-a=next]'), 'both players must confirm the VP'); await p.click('#step [data-a="o:ok"][data-s="' + s + '"]'); }
    await p.click('[data-a=next]');
    ok(await ev('S.g.over'), 'the battle must end after Turning Point 2');
    await shot('end');
    await kept('after a reload');
    await p.click('#testbar button');
    ok(!(await ev('S.test')) && !(await p.isVisible('#testbar')) && (await store('kt-test-v1')) === null, 'testing mode not left');
    const eq = async t => { const a = JSON.parse(real), b = await ev('JSON.parse(JSON.stringify(S))'); ['g', 'hist', 'redo', 'cfg', 'view'].forEach(k => ok(JSON.stringify(a[k]) === JSON.stringify(b[k]), `${size}: ${k} of the real game differs, ${t}`)); ok((await store('kt-lib-v1')) === lib && (await ev('JSON.stringify(LIB)')) === lib, size + ': remembered rosters differ, ' + t); };
    await eq('after leaving (reload in between)');
    /* without a reload; a second start begins from scratch */
    await menu();
    ok(!(await ev('S.g')), 'a second test must start from scratch');
    await menu();
    await eq('after leaving');
    await p.click('#b-undo');
    ok((await ev('g().ops[0][1].w')) > 3, 'undo of the real game');
    ok(!errs.length, 'page error: ' + errs[0]);
    await p.close();
  }
  await br.close();
  console.log(`OK: ${n} checks of the testing mode`);
})().catch(e => { console.log('FAILED ' + e.message); process.exit(1); });

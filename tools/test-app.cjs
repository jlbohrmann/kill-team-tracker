#!/usr/bin/env node
/* Parts beside the game sequence: named save file and loading it (⋯ menu of the app), score corrected by hand (Scoring tab, all modes with VP),
   marks of changed rules (rules/changes), folded killzone rules.   node tools/test-app.cjs [--shots DIR] */
const { chromium } = require('playwright');
const path = require('path'), fs = require('fs'), os = require('os');
const i = process.argv.indexOf('--shots'), SHOTS = i < 0 ? '' : process.argv[i + 1];
const DIR = fs.mkdtempSync(path.join(os.tmpdir(), 'ktapp-')), APP = path.join(DIR, 'app.html');
require('child_process').execFileSync('python3', [path.join(__dirname, 'build.py'), '--app', '--out', APP]);
fs.symlinkSync(path.join(__dirname, '..', 'fonts'), path.join(DIR, 'fonts'));
const HOOK = 'function save() {', page0 = fs.readFileSync(APP, 'utf8');
if (page0.split(HOOK).length !== 2) throw Error('hook place not found');
fs.writeFileSync(APP, page0.replace(HOOK, () => 'window.__ev = s => eval(s);\n' + HOOK));
let n = 0;
const ok = (c, t) => { n++; if (!c) throw Error(t); };
(async () => {
  const br = await chromium.launch(), errs = [];
  const p = await br.newPage({ viewport: { width: 393, height: 852 }, deviceScaleFactor: SHOTS ? 2 : 1, hasTouch: true, isMobile: true, acceptDownloads: true });
  await p.route(/^https?:/, r => r.abort());
  p.on('pageerror', e => errs.push(e.message));
  await p.goto('file://' + APP);
  const ev = s => p.evaluate(s => window.__ev(s), s), shot = async (t, sel) => SHOTS && (sel ? p.locator(sel).first() : p).screenshot({ path: path.join(SHOTS, t + '.png') });
  const game = (mode, x = '') => ev(`(() => { S.cfg.mode = '${mode}'; S.cfg.pack = 'ao25'; S.cfg.crit = 'Secure'; S.cfg.layout = 'ao25-volkus-1'; ${x}
    S.cfg.p.forEach((q, i) => { setTeam(i, ['angel-of-death', 'goremonger'][i]); q.ct1 = 'Hardy'; q.ct2 = 'Mobile'; q.roster = TD[q.team].ops.slice(0, 6).map(o => ({ id: uid(), name: o.n, w: o.w, apl: o.apl, tpl: o.k })); });
    if (nem()) { S.cfg.nnpo = [{ k: 'guardian' }, { k: 'guardian' }]; S.cfg.nem = [0, 1].map(() => ({ on: true, pre: '', name: '', nick: '', alg: 'IMPERIUM', sz: 'M', beh: 'nG', wp: ['autocannon'], mod: {}, tr: ['armoured'] })); }
    startGame(); const G = g(); G.init = 0; G.dz = [0, 1]; G.tp = 2; enter('gambit'); S.tab = 'vp'; render(); })()`);

  /* ---- score by hand ---- */
  await game('pvp');
  const vp = s => p.locator('#score .pl').nth(s).locator('.vpb').evaluate(e => parseInt(e.textContent));
  const tap = (s, k, tp, d) => p.click(`#p-vp .vpa button[data-s="${s}"][data-k="${k}"][data-tp="${tp}"][data-d="${d}"]`);
  await p.click('#p-vp details[data-k=vpa] summary');
  await tap(0, 'c', 0, 1); await tap(0, 'c', 1, 1); await tap(0, 't', 1, 1); await tap(0, 'k', 0, 1); await tap(1, 'k', 0, 1); await tap(1, 'k', 0, 1);
  ok((await vp(0)) === 4 && (await vp(1)) === 2, 'score by hand not in the header');
  ok(await p.locator('#p-vp details[data-k=vpa]').evaluate(e => e.open), 'the box closes after a tap');
  ok(await p.locator('#p-vp .vpa button[data-s="1"][data-k=c][data-tp="0"][data-d="-1"]').isDisabled(), 'VP below 0 possible');
  await shot('score', '#p-vp');
  for (let j = 0; j < 4; j++) await tap(0, 'c', 1, 1);
  ok((await vp(0)) === 8 && (await p.locator('#p-vp .vpa button[data-s="0"][data-k=c][data-tp="1"][data-d="1"]').isDisabled()), 'more than 6VP for one op');
  await ev(`(() => { push(); const n = grade(0); while (grade(0) === n) { const o = g().ops[1].find(o => !o.inc); o.w = 0; o.inc = true; } render(); })()`);
  ok((await vp(0)) === 9, 'a kill after the correction is not added');
  await p.click('#b-undo'); await p.click('#b-undo');
  ok((await vp(0)) === 7, 'undo does not take back the correction');
  for (const nv of ['strat', 'no1', 'no3']) {
    if (!(await ev(`!!NMIS['${nv}']`))) continue;
    await game('nvs', `S.cfg.nv = '${nv}';`);
    if (!(await ev(`OPEN.has('vpa')`))) await p.click('#p-vp details[data-k=vpa] summary');
    await tap(0, 'n', 1, 1); await tap(1, 'b', 0, 1); await tap(1, 'b', 0, 1);
    ok((await vp(0)) === 1 && (await vp(1)) === 2, nv + ': score by hand');
    await ev(`enter('endtp'); render()`);
    ok((await vp(0)) >= 1, nv + ': correction lost at the end of the Turning Point');
  }

  /* ---- named save ---- */
  await game('pvp');
  await p.click('#appmenu summary');
  ok((await p.locator('#x-name').inputValue()) === '', 'a new game has the name of the old one');
  await p.fill('#x-name', 'Friday: Anna/Ben');
  await shot('menu');
  const save = async () => { const [d] = await Promise.all([p.waitForEvent('download'), p.click('[data-x=export]')]); const f = path.join(DIR, 'save.json'); await d.saveAs(f); return [d.suggestedFilename(), f]; };
  const [nm, f] = await save();
  ok(/^Friday- Anna-Ben \d{4}-\d\d-\d\d\.json$/.test(nm), 'file name: ' + nm);
  await p.fill('#x-name', '..');
  ok(/^killteam-backup-\d{4}-\d\d-\d\d\.json$/.test((await save())[0]), 'file name without a usable name');
  await p.fill('#x-name', 'Friday: Anna/Ben');
  const f2 = (await save())[1];
  await ev(`S.g = null; histClear(); S.view = 'setup'; render()`);
  await p.setInputFiles('#x-file', f2);
  await p.waitForFunction(() => window.__ev('!!S.g'));
  ok((await ev('S.sname')) === 'Friday: Anna/Ben' && (await ev('g().tp')) === 2, 'loaded save');
  await p.click('#appmenu summary');
  ok((await p.locator('#x-name').inputValue()) === 'Friday: Anna/Ben', 'name not back after loading');
  ok(!(await p.locator('#appmenu').textContent()).match(/testing/i), 'testing mode still in the menu');
  await p.click('#appmenu summary');

  /* ---- changed rules: every entry opens a pop-up with its box, all keys exist, marks at the names ---- */
  const bad = await ev(`(() => { if (!GLN) glBuild(); const all = new Set(Object.values(GLN).flat().map(x => x.k).concat(KW.map(kwKey), EQUIP.map(e => 'eq|' + e[0]), Object.values(UACT).flat().map(x => 'ua|' + x[0])).map(chgKey));
    return CHG.flatMap(c => c.k.filter(k => !all.has(k)).map(k => c.n + ': ' + k)).concat(CHG.filter(c => !/^20\\d\\d-(0[1-9]|1[0-2])$/.test(c.d) || !c.neu || !c.src).map(c => c.n)); })()`);
  ok(!bad.length, 'changed rules without a pop-up: ' + bad.join(', '));
  await ev(`showInfo('eq|stun')`);
  ok(/Changed Nov\. 2026.*Before:.*Now:/s.test(await p.textContent('#info-b')), 'no box in the pop-up');
  await shot('changed-popup');
  await ev(`hideInfo(); showInfo('eq|mines')`);
  ok(!(await p.locator('#info .chgb').count()), 'mark at a rule that did not change');
  await ev(`hideInfo(); S.tab = 'rules'; render()`);
  await p.click('#p-rules details:has(.chgl) summary');
  ok((await p.locator('#p-rules .chgl > li').count()) === (await ev('CHG.length')), 'list of changed rules');
  await shot('changed-list', '#p-rules');

  /* ---- killzone rules folded, stay open once opened ---- */
  await ev(`S.tab = 'kz'; render()`);
  ok(!(await p.locator('#kzinfo .kzr').evaluate(e => e.open)), 'killzone rules open at the start');
  await shot('kz-closed', '#p-kz');
  await p.click('#kzinfo .kzr summary');
  await p.waitForFunction(() => window.__ev("OPEN.has('kzr')")); /* the toggle event comes a moment later */
  await ev('render()');
  ok((await p.locator('#kzinfo .kzr').evaluate(e => e.open)) && (await p.isVisible('#kzinfo .kzr li')), 'killzone rules do not stay open');
  await p.waitForTimeout(100);
  await shot('kz-open', '#kzinfo');
  await ev(`S.view = 'setup'; S.stab = 'gen'; render()`);
  await shot('setup-end', '#setup .nav');
  ok(!errs.length, errs.join('; '));
  await br.close();
  console.log(`OK: ${n} checks (score by hand, named save, changed rules, killzone rules)`);
})().catch(e => { console.log('FAILED ' + e.message); process.exit(1); });

#!/usr/bin/env node
/* Saved games of older versions still open. tools/saves/*.json are real saves, made by random clicks in those versions (all modes).
   node tools/test-saves.cjs [--file F]     loads each save, opens every tab, goes on playing; fails on page errors, a lost game or a changed score (15 s)
   node tools/test-saves.cjs --make 71      plays version 71 (versions/v71) and adds its saves: do this after a release that changed how a game is stored */
const { browser } = require('./browser.cjs');
const fs = require('fs'), path = require('path');
const arg = (n, d) => { const i = process.argv.indexOf('--' + n); return i < 0 ? d : process.argv[i + 1]; };
const FILE = path.resolve(arg('file', path.join(__dirname, '..', 'source', 'artifact.html'))), DIR = path.join(__dirname, 'saves');
const MODES = ['pvp', 'pve', 'njo', 'nvs'];
const cfg = mode => {
  const n = mode === 'njo' || mode === 'pve' ? 1 : 2;
  const p = ['angel-of-death', 'plague-marines'].map((team, i) => ({ name: 'Player ' + (i + 1), team, custom: '', tacArch: '', tac: '__c', tacCustom: 'Test op', equip: { ammo: 1, mines: 1 }, ploys: [{ n: 'Test', t: 'S', c: 1 }, { n: 'Test 2', t: 'F', c: 1 }], roster: i < n ? [1, 2, 3].map(k => ({ id: 'r' + i + k, name: 'Operative ' + k, w: 10, apl: 2 })) : [] }));
  const nem = [0, 1].map(() => ({ on: true, pre: '', name: '', nick: '', alg: 'IMPERIUM', sz: 'M', beh: 'nG', wp: ['autocannon'], mod: {}, tr: ['armoured'] }));
  return { mode, pack: 'ao25', kz: 'volkus', layout: 'ao25-volkus-2', crit: 'Secure', mission: 'breach', p, npo: [{ id: 'n1', card: 'tb', name: 'A' }, { id: 'n2', card: 'tm', name: 'B' }], ok: [true, true], nst: [1, 2], nv: 'strat', nm: 'jo2', nnpo: [{ k: 'guardian' }, { k: 'guardian' }], nem: mode === 'nvs' ? nem : [null, null] };
};
async function open(br, file, state, errs) {
  const p = await br.newPage({ viewport: { width: 1200, height: 900 } });
  await p.route(/^https?:/, r => r.abort());
  p.on('pageerror', e => errs.push(e.message));
  p.on('console', m => m.type() === 'warning' && !/GL Driver/.test(m.text()) && errs.push(m.text()));
  await p.addInitScript(s => {
    let x = 7; Math.random = () => (x = (x * 16807) % 2147483647) / 2147483647; window.__seed = v => (x = v);
    window.confirm = () => true;
    if (!localStorage.getItem('kt-tracker-v1')) localStorage.setItem('kt-tracker-v1', JSON.stringify(s));
  }, state);
  await p.goto('file://' + file);
  return p;
}
/* one random click, mostly on the main button; Setup, Undo and everything that ends or replaces the game are left out */
const act = (p, i, sel) => p.evaluate(([i, sel]) => {
  __seed(1 + i * 7919);
  const vis = e => e.offsetParent && !e.disabled && !e.closest('#kx,#appmenu,#top,#ban') && !/resetall|tosetup|tut-open|^tut$|^start$|newgame/.test(e.dataset.a || '') && e.dataset.f !== 'mode';
  let l = [...document.querySelectorAll('#info:not([hidden]) button')].filter(vis);
  if (!l.length) l = [...document.querySelectorAll(sel)].filter(vis);
  const pri = l.filter(e => e.classList.contains('pri') || /^(ss-done|ss-go|ss-dz|back|setupwin|map)$/.test(e.dataset.a || ''));
  if (pri.length && Math.random() < 0.7) l = pri;
  if (l.length) l[Math.floor(Math.random() * l.length)].click();
}, [i, sel]);
const saved = p => p.evaluate(() => JSON.parse(localStorage.getItem('kt-tracker-v1')));
(async () => {
  const br = await browser.launch(), mk = arg('make');
  if (mk) {
    fs.mkdirSync(DIR, { recursive: true });
    for (const mode of MODES) {
      const src = fs.readFileSync(path.join(__dirname, '..', 'versions', 'v' + mk, 'artifact.html'), 'utf8').replace('function save() {', () => 'window.__ev = s => eval(s);\nfunction save() {'), tmp = path.join(require('os').tmpdir(), `kt-save-${mk}.html`);
      fs.writeFileSync(tmp, src);
      const p = await open(br, tmp, { v: 1, view: 'setup', tab: 'kz', cfg: cfg(mode), g: null, hist: [], tut: { on: false, i: 0, ex: false } }, []);
      /* straight to the Firefight phase of TP 2, then random clicks */
      const err = await p.evaluate(() => { try { __ev('startGame()'); __ev('Object.assign(S.g, { setupWin: 0, init: 0, rollWin: 0, tp: 2, dz: [0, 1] })'); ['pre-setup', 'pre-select', 'pre-deploy', 'init', 'ready', 'fire'].forEach(x => __ev(`enter('${x}')`)); __ev('S.g.init = S.g.turn = 0; S.view = "game"; render(); save()'); } catch (e) { return e.message; } });
      if (err) console.log(`v${mk} ${mode}: ${err}`);
      let best = null;
      for (let i = 0; i < 40; i++) {
        const s = await saved(p);
        if (s.g && !s.g.over && s.g.step === 'fire') best = s;
        await act(p, i, '#step button,#step li,#score button');
      }
      await p.close();
      if (!best) { console.log(`v${mk} ${mode}: did not reach the Firefight phase, no save`); continue; }
      best.hist = (best.hist || []).slice(-2); best.redo = [];
      fs.writeFileSync(path.join(DIR, `v${mk}-${mode}.json`), JSON.stringify(best));
      console.log(`v${mk} ${mode}: TP ${best.g.tp}, ${best.g.ops.flat().length} operatives`);
    }
    return br.close();
  }
  const bad = [], l = fs.readdirSync(DIR).filter(f => f.endsWith('.json'));
  const one = async f => {
    const s = JSON.parse(fs.readFileSync(path.join(DIR, f), 'utf8')), errs = [], p = await open(br, FILE, s, errs), say = m => bad.push(f + ': ' + m);
    const n = await saved(p), key = G => JSON.stringify([G.tp, G.step, G.cp, G.ops.map(o => o.map(x => [x.name, x.w, x.inc, x.st, x.order]))]);
    if (!n.g) say('the game is gone');
    else {
      if (key(n.g) !== key(s.g)) say('the game looks different after loading');
      if (await p.evaluate(() => document.querySelector('#step').hidden)) say('the running game is not shown');
      for (const t of ['ops', 'dice', 'vp', 'ploy', 'rules', 'kz']) { await p.click(`.tabs [data-tab=${t}]`); if (/undefined|NaN/.test(await p.evaluate(t => document.querySelector('#p-' + t).innerText, t))) say(`“undefined” in the tab ${t}`); if (errs.length) break; }
      for (let i = 0; i < 60 && !errs.length; i++) await act(p, i, '#step button,#step li,#score button,#side button');
    }
    if (errs.length) say(errs[0]);
    await p.close();
  };
  await Promise.all([0, 1, 2, 3].map(async () => { while (l.length) await one(l.shift()); }));
  const n = fs.readdirSync(DIR).length;
  console.log(bad.length ? `FAILED ${bad.length}\n- ` + bad.join('\n- ') : `OK: ${n} saved games of older versions open and go on`);
  process.exitCode = bad.length ? 1 : 0;
  await br.close();
})().catch(e => { console.log('FAILED ' + e.message); process.exit(1); });

#!/usr/bin/env node
/* The page does not jump after a tap on a phone (src/ui/hold.js). Random taps in every mode, without the scroll anchoring of Chromium, as in Safari.
   A tapped control that is still there stays at its height; otherwise the page moves by 120 px at most, or to the beginning of the step when nothing
   of it would be left on the screen.   node tools/test-jump.cjs [--file F] [--taps 90] */
const { browser } = require('./browser.cjs');
const path = require('path'), fs = require('fs'), os = require('os');
const arg = (n, d) => { const i = process.argv.indexOf('--' + n); return i < 0 ? d : process.argv[i + 1]; };
const FILE = path.resolve(arg('file', path.join(__dirname, '..', 'source', 'artifact.html'))), TAPS = +arg('taps', 90);
const HOOK = 'function save() {', page0 = fs.readFileSync(FILE, 'utf8');
if (page0.split(HOOK).length !== 2) throw Error('hook place not found');
const TMP = path.join(fs.mkdtempSync(path.join(os.tmpdir(), 'ktjump-')), 'page.html');
fs.writeFileSync(TMP, page0.replace(HOOK, () => 'window.__ev = s => eval(s);\n' + HOOK));
/* runs in the page: one tap */
async function tap(i) {
  const wait = ms => new Promise(r => setTimeout(r, ms)), step = () => window.__ev("g() ? g().step + g().tp : 'setup'");
  const key = e => JSON.stringify([e.tagName, { ...e.dataset }, e.closest('#step,#setup,#side').id, e.tagName === 'SUMMARY' && e.parentElement.dataset.k]);
  /* every third tap in one of the tools (bar at the bottom) */
  const tool = t => { if (t) window.__ev(`S.tab = '${t}'; renderTab()`); window.__ev(`showTool(${!!t})`); };
  tool(i % 3 === 1 ? ['ops', 'ploy', 'dice'][i % 9 / 3 | 0] : '');
  const can = [...document.querySelectorAll('#step .ffl>summary,#step button,#setup button,#p-ops button,#p-ploy button,#p-dice button')].filter(e => (e.dataset.a || e.tagName === 'SUMMARY') && !e.disabled && e.checkVisibility()
    /* these move the page on purpose, or leave the game */
    && !/^(info|resetall|tut|undo|redo|tosetup|totop|back|rematch|newgame|rad|ss-(?!dz)|pl-|at-hand)/.test(e.dataset.a));
  const go = can.filter(e => /^(next|start)$/.test(e.dataset.a)), rest = can.filter(e => !go.includes(e)), L = (i % 3 === 0 && go.length) || !rest.length ? go : rest;
  if (!L.length) return null;
  const e = L[Math.floor(Math.random() * L.length)], a = e.dataset.a || 'line', k = key(e);
  e.scrollIntoView({ block: 'center' });
  await wait(20);
  /* opening a tool hides the title bar in the next animation frame (banShow): measure only after it, also on a busy computer */
  await new Promise(r => requestAnimationFrame(() => requestAnimationFrame(r)));
  const top = e.getBoundingClientRect().top, y = scrollY, st = step();
  e.click();
  await wait(/^(do|at-|d-)/.test(a) ? 420 : 60);
  /* hold.js puts the page back in the next animation frame, before anything is painted; on a busy computer that frame can come later than the 60 ms */
  await new Promise(r => requestAnimationFrame(() => requestAnimationFrame(r)));
  if (st !== step() || go.includes(e)) return { a, st, ok: 1 };
  const f = e.isConnected && e.checkVisibility() ? e : [...document.querySelectorAll('#step .ffl>summary,#step button,#setup button,#side button')].find(x => key(x) === k && x.checkVisibility()), s = document.querySelector('#step').getBoundingClientRect();
  const d = Math.round(f ? f.getBoundingClientRect().top - top : scrollY - y);
  return { a, st, d, ok: f ? Math.abs(d) <= 2 : Math.abs(d) <= 121 || Math.abs(s.top - 56) < 3, gone: !f };
}
(async () => {
  const br = await browser.launch(), bad = [], errs = [];
  let n = 0;
  await Promise.all(['pvp', 'pve', 'njo', 'nvs'].map(async mode => {
    const p = await br.newPage({ viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true });
    await p.route(/^https?:/, r => r.abort());
    p.on('pageerror', e => errs.push(mode + ': ' + e.message));
    await p.goto('file://' + TMP);
    await p.addStyleTag({ content: '*{overflow-anchor:none!important}' });
    await p.evaluate(m => { let s = 7; Math.random = () => (s = (s * 16807) % 2147483647) / 2147483647; window.__ev(`Object.assign(S.cfg, { mode: '${m}', pack: 'ao26', crit: 'Secure' }); S.tab = 'rules';
      S.cfg.p.forEach((q, i) => { setTeam(i, ['angel-of-death', 'plague-marines'][i]); Object.assign(q, { ct1: 'Hardy', ct2: 'Mobile', ctv: 'Dueller', tac: '__c', tacCustom: 'T', roster: TD[q.team].ops.slice(0, 6).map(o => ({ id: uid(), name: o.n, w: o.w, apl: o.apl, tpl: o.k })) }); });
      if (cpve()) S.cfg.npo = [{ id: 'n1', card: 'tb', name: 'Brawler' }, { id: 'n2', card: 'tm', name: 'Marksman' }]; if (nem()) S.cfg.nnpo = [{ k: 'guardian' }, { k: 'guardian' }]; render()`); }, mode);
    for (let i = 0; i < TAPS; i++) { const r = await p.evaluate(tap, i); if (!r) continue; n++; if (!r.ok) bad.push(`${mode} ${r.st} [${r.a}]: ${r.gone ? 'the page' : 'the tapped control'} moved by ${r.d} px`); }
  }));
  await br.close();
  if (bad.length || errs.length || n < TAPS * 2) { console.log(`FAILED ${bad.length} of ${n} taps\n` + [...new Set(bad)].concat(errs).map(x => '- ' + x).join('\n')); process.exit(1); }
  console.log(`OK: ${n} taps without a jump`);
})().catch(e => { console.log('FAILED ' + e.message); process.exit(1); });

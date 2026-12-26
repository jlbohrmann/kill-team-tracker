#!/usr/bin/env node
/* The layer for other languages (src/core/lang.js).
   node tools/test-lang.cjs              a made-up language that marks every text: plays random clicks and opens every info box; fails on errors, on visible texts
                                         that do not go through the dictionary, and when keywords are no longer tappable (20 s)
   node tools/test-lang.cjs --list       the same, prints all texts that were seen: the list for a new translation
   node tools/test-lang.cjs --lang de    with src/lang/de.js: prints the texts that were seen and have no translation yet
   Options: --file F, --steps N (clicks per mode, default 150) */
const { chromium } = require('playwright');
const path = require('path'), fs = require('fs'), os = require('os');
const arg = (n, d) => { const i = process.argv.indexOf('--' + n); return i < 0 ? d : process.argv[i + 1]; };
const FILE = path.resolve(arg('file', path.join(__dirname, '..', 'source', 'artifact.html'))), STEPS = +arg('steps', 150), REAL = arg('lang', '');
const HOOK = 'window.KT_KW = kwify;';

(async () => {
  const src = fs.readFileSync(FILE, 'utf8');
  if (src.split(HOOK).length !== 2) throw Error('hook not found: ' + HOOK);
  const file = path.join(fs.mkdtempSync(path.join(os.tmpdir(), 'ktlang-')), 'page.html');
  fs.writeFileSync(file, src.replace(HOOK, () => 'window.__ev = s => eval(s);\n' + HOOK));
  const b = await chromium.launch(), seen = new Set(), left = new Set(), errs = [], kw = [];
  await Promise.all(['pvp', 'pve', 'njo', 'nvs'].map(async (mode, nr) => {
    const p = await b.newPage({ viewport: { width: 1200, height: 900 } });
    await p.route(/^https?:/, r => r.abort());
    p.on('pageerror', e => errs.push(mode + ': ' + e.message));
    await p.addInitScript(([real, seed]) => {
      let s = seed;
      Math.random = () => (s = (s * 16807) % 2147483647) / 2147483647;
      window.confirm = () => true;
      window.open = () => null;
      window.__seen = new Set();
      localStorage.setItem('kt-lang', real || 'xx');
      /* the made-up language puts a sign in front of each text; keywords stay readable */
      if (!real) window.KTX = { teams: [], packs: {}, killzones: {}, equip: [], modes: {}, langs: { xx: { n: 'Test', t: t => (/[A-Za-z]/.test(t) && !/^\s*¤/.test(t) ? (window.__seen.add(t.trim().replace(/\s+/g, ' ')), t.replace(/^\s*/, '$&¤')) : t) } } };
    }, [REAL, 101 + nr]);
    await p.goto('file://' + file);
    await p.waitForTimeout(300);
    if (REAL && !(await p.evaluate(() => window.__ev('LANG')))) throw Error(`language "${REAL}" is not registered (src/lang/${REAL}.js, src/order.json)`);
    /* visible texts without a translation */
    const check = () => p.evaluate(real => {
      const l = [], w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
      while (w.nextNode()) {
        const n = w.currentNode, e = n.parentElement;
        if (!/[A-Za-z]/.test(n.nodeValue) || e.closest('script,style,textarea,.kw,[translate=no]') || !e.getClientRects().length) continue;
        /* the text beside a keyword was split off a text that already has its sign */
        if (real ? n.nodeValue === window.__ev('tr')(n.nodeValue) : !/¤/.test((e.closest('.kw') || e).textContent)) l.push(n.nodeValue.trim().replace(/\s+/g, ' '));
      }
      return l;
    }, REAL).then(l => l.forEach(t => left.add(t)));
    await p.evaluate(m => window.__ev(`(() => { const c = Object.assign(S.cfg, { mode: '${m}', crit: 'Secure', layout: 'ao26-volkus-1', ok: [true, true], secret: false }); c.p[0].team = 'plague-marines'; c.p[1].team = 'raveners'; render(); })()`), mode);
    for (let i = 0; i < STEPS; i++) {
      await p.evaluate(() => {
        const vis = e => e.offsetParent && !e.disabled && !e.closest('#kx,#appmenu') && !/resetall|tosetup|^tut$/.test(e.dataset.a || '') && e.dataset.f !== 'mode' && e.id !== 'lang' && e.type !== 'file';
        let l = [...document.querySelectorAll('#info:not([hidden]) button')].filter(vis);
        if (!l.length) l = [...document.querySelectorAll('button,summary,.kw,input[type=checkbox]')].filter(vis);
        const pri = l.filter(e => e.classList.contains('pri'));
        if (pri.length && Math.random() < 0.6) l = pri;
        if (l.length) l[Math.floor(Math.random() * l.length)].click();
      });
      if (i % 5 === 0) {
        await p.waitForTimeout(40);
        await check();
      }
    }
    if (!nr) {
      const keys = await p.evaluate(() => window.__ev(`glBuild(), [...KW.map(e => 'kw|' + e[0]), ...new Set(Object.values(GLN).flat().map(x => x.k))]`));
      for (const k of keys) {
        const n = await p.evaluate(k => { window.__ev('showInfo')(k); return new Promise(r => requestAnimationFrame(() => requestAnimationFrame(() => r(document.querySelectorAll('#info .kw').length)))); }, k);
        kw.push(n);
        if (kw.length % 10 === 0) await check();
      }
    }
    (await p.evaluate(() => [...window.__seen])).forEach(t => seen.add(t));
  }));
  await b.close();
  const n = kw.reduce((a, x) => a + x, 0);
  if (process.argv.includes('--list')) return console.log([...seen].sort().join('\n'));
  if (errs.length) { console.log('FAILED\n' + [...new Set(errs)].slice(0, 10).join('\n')); process.exit(1); }
  if (REAL) return console.log(`${[...left].sort().join('\n')}\n${left.size} texts without a translation in "${REAL}"`);
  if (left.size || n < 500 || seen.size < 1000) { console.log(`FAILED ${left.size} visible texts do not go through the dictionary, ${n} keywords in ${kw.length} info boxes, ${seen.size} texts\n` + [...left].slice(0, 20).join('\n')); process.exit(1); }
  console.log(`OK: ${seen.size} texts go through the dictionary, ${n} keywords tappable in ${kw.length} info boxes`);
})().catch(e => { console.log('FAILED ' + e.message); process.exit(1); });

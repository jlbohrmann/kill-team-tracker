#!/usr/bin/env node
/* Automatic test of the tracker in headless Chromium. Prints one line when everything passes.
   node tools/test.cjs                      random clicks in every game mode + the whole example game; fails on page errors
   node tools/test.cjs --compare A.html     same clicks in A.html and in source/artifact.html; fails on the first difference
   Options: --file F (page under test, default source/artifact.html), --steps N (clicks per run, default 120), --seeds N (runs per mode, default 2) */
const { chromium } = require('playwright');
const path = require('path');
const arg = (n, d) => { const i = process.argv.indexOf('--' + n); return i < 0 ? d : process.argv[i + 1]; };
const FILE = path.resolve(arg('file', path.join(__dirname, '..', 'source', 'artifact.html')));
const CMP = arg('compare') && path.resolve(arg('compare'));
const STEPS = +arg('steps', 120), SEEDS = +arg('seeds', 2);
const MODES = ['pvp', 'pve', 'njo', 'nvs'];
const rng = s => () => { s = (s + 0x6d2b79f5) | 0; let t = Math.imul(s ^ (s >>> 15), 1 | s); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };

/* a complete setup per mode, so the clicks get into the game */
const cfg = (mode, seed) => {
  const T = seed % 2 ? ['angel-of-death', 'plague-marines'] : ['goremonger', 'sanctifiers'], n = mode === 'njo' || mode === 'pve' ? 1 : 2;
  const p = T.map((team, i) => ({ name: 'Player ' + (i + 1), team, custom: '', tacArch: '', tac: '__c', tacCustom: 'Test op', equip: { ammo: 1, mines: 1 }, ploys: [{ n: 'Test', t: 'S', c: 1 }, { n: 'Test 2', t: 'F', c: 1 }], roster: i < n ? [1, 2, 3].map(k => ({ id: 'r' + i + k, name: 'Operative ' + k, w: 10, apl: 2 })) : [] }));
  const nem = [0, 1].map(() => ({ on: true, pre: '', name: '', nick: '', alg: 'IMPERIUM', sz: 'M', beh: 'nG', wp: ['autocannon'], mod: {}, tr: ['armoured'] }));
  return { mode, pack: seed % 2 ? 'ao26' : 'ao25', kz: 'volkus', layout: seed % 3 ? `ao2${seed % 2 ? 6 : 5}-volkus-${1 + (seed % 6)}` : '', crit: 'Secure', mission: 'breach', p, npo: [{ id: 'n1', card: 'tb', name: 'A' }, { id: 'n2', card: 'tm', name: 'B' }], secret: false, ok: [true, true], nst: [1, 1 + (seed % 3)], nv: 'strat', nm: 'jo' + (1 + (seed % 4)), nnpo: [{ k: 'guardian' }, { k: 'guardian' }], nem: mode === 'nvs' ? nem : [null, null] };
};
async function open(br, file, errs, state) {
  const p = await br.newPage({ viewport: { width: 1200, height: 900 } });
  await p.route(/^https?:/, r => r.abort());
  p.on('pageerror', e => errs.push(path.basename(file) + ': ' + e.message));
  p.on('console', m => { if ((m.type() === 'warning' && !/GL Driver Message/.test(m.text())) || (m.type() === 'error' && !/ERR_FAILED/.test(m.text()))) errs.push(path.basename(file) + ' console: ' + m.text()); });
  await p.addInitScript(state => {
    let s = 7; window.__seed = r => { s = 1 + Math.floor(r * 2e9); }; Math.random = () => { s = (s * 16807) % 2147483647; return s / 2147483647; };
    crypto.getRandomValues = a => { for (let i = 0; i < a.length; i++) a[i] = Math.floor(Math.random() * 4294967296); return a; };
    let t = 1.7e12; Date.now = () => (t += 1000);
    window.confirm = () => true; window.open = () => null;
    try { if (!localStorage.getItem('kt-lang')) localStorage.setItem('kt-lang', 'en'); if (state) localStorage.setItem('kt-tracker-v1', JSON.stringify(state)); } catch (e) {}
  }, state && { v: 1, view: 'setup', tab: 'kz', cfg: state, g: null, hist: [], tut: { on: false, i: 0, ex: false } });
  await p.goto('file://' + file);
  return p;
}
/* one random action on a visible control; r = random number, returns its description */
const act = (p, r) => p.evaluate(r => {
  __seed(r);
  const vis = e => e.offsetParent && !e.disabled && !e.closest('#kx,#appmenu') && e.id !== 'lang' && !/resetall|tosetup|tut-open|^tut$/.test(e.dataset.a || '') && e.dataset.f !== 'mode';
  let l = [...document.querySelectorAll('#info:not([hidden]) button')].filter(vis);
  if (!l.length) l = [...document.querySelectorAll('button,select,input,summary,a.kw,.kw')].filter(e => vis(e) && e.dataset.ex !== 'open' && e.type !== 'file');
  const pri = l.filter(e => e.classList.contains('pri') || /^(ss-done|ss-go|ss-dz|back|setupwin|map)$/.test(e.dataset.a || ''));
  if (pri.length && r < 0.6) l = pri;
  if (!l.length) return 'nothing';
  const x = (r * 7919) % 1, e = l[Math.floor(x * l.length)], d = e.tagName + ' ' + JSON.stringify(e.dataset) + ' ' + (e.textContent || '').slice(0, 40);
  if (e.tagName === 'SELECT') { e.selectedIndex = Math.floor(((r * 104729) % 1) * e.options.length); e.dispatchEvent(new Event('input', { bubbles: true })); e.dispatchEvent(new Event('change', { bubbles: true })); }
  else if (e.tagName === 'INPUT' && !/checkbox|radio/.test(e.type)) { e.value = e.type === 'number' ? '3' : 'x'; e.dispatchEvent(new Event('input', { bubbles: true })); e.dispatchEvent(new Event('change', { bubbles: true })); }
  else e.click();
  return d;
}, r);
const snap = p => p.evaluate(async () => {
  await new Promise(r => setTimeout(() => requestAnimationFrame(() => requestAnimationFrame(r)), 5)); /* keywords are marked shortly after a render */
  const b = document.body.cloneNode(true); b.querySelectorAll('script,style,#lang,#appmenu,#toast').forEach(e => e.remove());
  const v = [...document.querySelectorAll('input,select')].filter(e => e.id !== 'lang').map(e => (e.type === 'checkbox' ? e.checked : e.value)).join('|');
  /* the size of the 3D canvas depends on the speed of the computer (vpSpeed) */
  return b.innerHTML.replace(/(<canvas[^>]*) width="\d+" height="\d+"/g, '$1').replace(/>\s+</g, '><').replace(/\s+/g, ' ').trim() + '\n' + v;
});
const diff = (a, b) => { let i = 0; while (i < a.length && a[i] === b[i]) i++; return `\n  A: …${a.slice(Math.max(0, i - 80), i + 160)}\n  B: …${b.slice(Math.max(0, i - 80), i + 160)}`; };

(async () => {
  const br = await chromium.launch(), files = CMP ? [CMP, FILE] : [FILE];
  let clicks = 0, failed = false;
  const phases = new Set();
  const fail = m => { if (failed) return; failed = true; console.log('FAILED ' + m); process.exitCode = 1; };
  const run = async (mode, seed) => {
    const errs = [], ps = await Promise.all(files.map(f => open(br, f, errs, cfg(mode, seed)))), R = rng(seed * 1000 + MODES.indexOf(mode)), log = [];
    for (let i = 0; i < STEPS && !failed; i++) {
      const r = R(), d = await Promise.all(ps.map(p => act(p, r))); log.push(d[0]); clicks++; phases.add(mode + ' ' + await ps[0].evaluate(() => (document.querySelector('#step').hidden ? 'setup' : document.querySelector('#phase').textContent + ' ' + (document.querySelector('#step h2') || {}).textContent)));
      if (errs.length) return fail(`${mode} seed ${seed} click ${i}: ${errs.join('; ')}\n  last clicks: ${log.slice(-6).join(' > ')}`);
      if (CMP) { const [a, b] = await Promise.all(ps.map(snap)); if (d[0] !== d[1] || a !== b) return fail(`${mode} seed ${seed} click ${i} (${d.join(' / ')}): pages differ${diff(a, b)}`); }
    }
    await Promise.all(ps.map(p => p.close()));
  };
  /* four runs at a time */
  const jobs = MODES.flatMap(m => Array.from({ length: SEEDS }, (_, i) => [m, i + 1]));
  await Promise.all([0, 1, 2, 3].map(async () => { while (jobs.length && !failed) await run(...jobs.shift()); }));
  if (failed) return br.close();
  const errs = [], done = m => { fail(m); return br.close(); };
  const ps = await Promise.all(files.map(f => open(br, f, errs)));
  const n = await Promise.all(ps.map(p => p.evaluate(() => { document.querySelector('[data-ex=open]').click(); return KTEX._KX.compile().length; })));
  const ex = await Promise.all(ps.map(p => p.evaluate(() => { const out = [], x = document.querySelector('#kx'); for (let i = 0; i < 400; i++) { out.push(x.innerHTML.replace(/(<canvas[^>]*) width="\d+" height="\d+"/g, '$1')); const b = [...x.querySelectorAll('button')].find(b => /^Next/.test(b.textContent.trim())); if (!b || b.disabled) break; b.click(); } return { out, warn: KTEX._KX.warn || [] }; })));
  if (errs.length) return done('example game: ' + errs.join('; '));
  const last = ex[ex.length - 1];
  if (last.out.length < n[n.length - 1]) return done(`example game stopped at step ${last.out.length} of ${n[n.length - 1]}`);
  if (last.warn.length) return done('example game breaks movement rules: ' + JSON.stringify(last.warn));
  /* all example missions: every step, no page errors, no movement-rule warnings */
  const more = await ps[ps.length - 1].evaluate(async () => {
    const ids = [...document.querySelectorAll('#kx-scn option')].map(o => o.value), res = [];
    for (const id of ids) {
      KTEX.open(0, id);
      await new Promise(r => requestAnimationFrame(() => setTimeout(r, 30)));
      const n = KTEX._KX.compile().length, x = document.querySelector('#kx');
      let k = 1;
      for (; k < 400; k++) { const b = [...x.querySelectorAll('button')].find(b => /^Next/.test(b.textContent.trim())); if (!b || b.disabled) break; b.click(); }
      res.push({ id, n, k, warn: (KTEX._KX.warn || []).slice() });
    }
    return res;
  });
  if (errs.length) return done('example missions: ' + errs.join('; '));
  for (const m of more) {
    if (m.k < m.n) return done(`example ${m.id} stopped at step ${m.k} of ${m.n}`);
    if (m.warn.length) return done(`example ${m.id} breaks movement rules: ` + JSON.stringify(m.warn));
  }
  if (CMP) for (let i = 0; i < Math.max(ex[0].out.length, ex[1].out.length); i++) if (ex[0].out[i] !== ex[1].out[i]) return done(`example step ${i + 1} differs${diff(ex[0].out[i] || '', ex[1].out[i] || '')}`);
  console.log(`OK: ${clicks} random clicks in ${MODES.length} modes (${phases.size} different screens), example missions with all steps: ${more.map(m => m.id + ' ' + m.n).join(', ')}, no errors` + (CMP ? ', identical to ' + path.basename(CMP) : ''));
  if (process.argv.includes('--list')) console.log([...phases].sort().join('\n'));
  await br.close();
})().catch(e => { console.log('FAILED ' + e.message); process.exit(1); });

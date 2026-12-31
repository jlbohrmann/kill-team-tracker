#!/usr/bin/env node
/* Can every game be played to its end with the controls shown on the page? Plays each mode, mission pack and mission with random taps
   on what the current step (or the setup it sends you to) shows, starting without Crit Op, Tac Op, or confirmed selections.
   Fails when a step cannot be left, or when a selected button looks like the others (selected.cjs).   node tools/test-stuck.cjs [--file F] [--seeds N] (default 1) [--only pvp|pve|njo|nvs] [--list] [--teams all|a,b] [--max N] (taps allowed in one step, default 1500: random taps need up to about 620) */
const { browser } = require('./browser.cjs');
const path = require('path'), fs = require('fs'), os = require('os'), unmarked = require('./selected.cjs');
const arg = (n, d) => { const i = process.argv.indexOf('--' + n); return i < 0 ? d : process.argv[i + 1]; };
const FILE = path.resolve(arg('file', path.join(__dirname, '..', 'source', 'artifact.html'))), SEEDS = +arg('seeds', 1), MAX = +arg('max', 1500);
const HOOK = 'function save() {', page0 = fs.readFileSync(FILE, 'utf8');
if (page0.split(HOOK).length !== 2) throw Error('hook place not found');
const TMP = path.join(fs.mkdtempSync(path.join(os.tmpdir(), 'ktstuck-')), 'page.html');
fs.writeFileSync(TMP, page0.replace(HOOK, () => 'window.__ev = s => eval(s);\n' + HOOK));
const op = (id, name, tpl) => ({ id, name, tpl, w: 8, apl: 2 });
const cfg = (mode, x) => ({
  mode, pack: 'ao26', kz: 'volkus', layout: '', crit: '', mission: 'breach', ok: [mode === 'nvs', mode === 'nvs'], nst: [1, 1], nv: 'strat', nm: 'jo1', amb1: 12, nnpo: [{ k: 'guardian' }, { k: 'guardian' }],
  nem: [0, 1].map(() => (mode === 'nvs' ? { on: true, pre: '', name: '', nick: '', alg: 'IMPERIUM', sz: 'M', beh: 'nG', wp: ['autocannon'], mod: {}, tr: ['armoured'] } : null)),
  npo: [{ id: 'n1', card: 'tb', name: 'Brawler' }, { id: 'n2', card: 'tm', name: 'Marksman' }],
  p: [['Anna', 'angel-of-death', 'cap'], ['Ben', 'plague-marines', 'champ']].map(([name, team, t], i) => ({ name, team, custom: '', tacArch: '', tac: '', tacCustom: '', ct1: 'Hardy', ct2: 'Aggressive', equip: {}, ploys: [], roster: [op(i + 'a', 'Leader', t)] })), ...x,
});
(async () => {
  const br = await browser.launch(), p0 = await br.newPage();
  await p0.goto('file://' + TMP);
  const L = await p0.evaluate(() => window.__ev('({ packs: PACKLIST, mis: Object.keys(MISSIONS), nm: Object.keys(NMIS), nmk: NMIS, T: Object.fromEntries(Object.entries(TD).map(([k, t]) => [k, { n: t.size, ops: t.ops.map(o => [o.k, o.n, o.w, o.apl, o.multi || 1]) }])) })'));
  const jobs = [], only = arg('only', '');
  for (let s = 1; s <= SEEDS; s++) {
    L.packs.forEach(pack => jobs.push([`pvp ${pack}`, s, cfg('pvp', { pack })]));
    L.mis.forEach(mission => jobs.push(['pve ' + mission, s, cfg('pve', { mission })]));
    L.nm.forEach(nm => jobs.push(['njo ' + nm, s, cfg('njo', { nm })], ['nvs ' + nm, s, cfg('nvs', { nm })]));
  }
  /* --teams a,b or all: one game player against player for each of these kill teams, with its operatives, against the next one */
  const TM = arg('teams', '') === 'all' ? Object.keys(L.T) : arg('teams', '').split(',').filter(Boolean);
  if (TM.length) {
    jobs.length = 0;
    const side = (k, i, p) => Object.assign(p, { team: k, roster: Array.from({ length: L.T[k].n }, (_, j) => L.T[k].ops[j % L.T[k].ops.length]).map(([t, n, w, apl], j) => ({ id: 'p' + i + j, name: n + ' ' + (j + 1), tpl: t, w, apl })) });
    for (let s = 1; s <= SEEDS; s++) TM.forEach((k, i) => {
      const c = cfg('pvp', {}), b = TM.length > 1 ? TM[(i + 1) % TM.length] : 'angel-of-death';
      [k, b].forEach((t, j) => side(t, j, c.p[j]));
      jobs.push([`${k} : ${b}`, s, c]);
    });
  }
  if (only) jobs.splice(0, jobs.length, ...jobs.filter(j => new RegExp('^(' + only + ')').test(j[0])));
  await p0.close();
  const res = [];
  const run = async ([name, seed, c]) => {
    const p = await br.newPage({ viewport: { width: 1000, height: 800 } }), errs = [];
    await p.route(/^https?:/, r => r.abort());
    p.on('pageerror', e => errs.push(e.message));
    await p.addInitScript(([s, seed, key]) => {
      let x = seed * 7919; Math.random = () => { x = (x * 16807) % 2147483647; return x / 2147483647; };
      crypto.getRandomValues = a => { for (let i = 0; i < a.length; i++) a[i] = Math.floor(Math.random() * 4294967296); return a; };
      window.confirm = () => true; window.open = () => null;
      localStorage.setItem(key, JSON.stringify(s));
    }, [{ v: 1, view: 'setup', tab: 'rules', cfg: c, g: null, hist: [], tut: { on: false, i: 0, ex: false } }, seed, 'kt-tracker-v1']);
    await p.goto('file://' + TMP);
    await p.evaluate(f => { window.__unmarked = eval('(' + f + ')'); }, String(unmarked));
    const r = await p.evaluate(async MAX => {
      const ev = window.__ev, seen = new Set(), R = () => Math.random(), plain = {};
      const sb = document.querySelector('[data-a=start]');
      if (!sb || sb.disabled) return { skip: ev('setupProblem()') };
      sb.click();
      const taps = [];
      let last = '', n = 0, all = 0, max = 0, wh = '';
      for (;;) {
        const G = ev('S.g'), key = G.tp + ' ' + G.step;
        if (G.over || G.step === 'end' || G.tp > 4) return { ok: 1, all, max, wh, seen: seen.size, plain };
        if (key !== last) { last = key; n = 0; seen.add(key); }
        if (n > max) { max = n; wh = key; }
        if (++n > MAX) return { stuck: key, why: ev('canAdvance()'), all, last: taps.slice(-30), text: document.querySelector('#step').innerText.replace(/\s+/g, ' ').slice(0, 900) };
        if (++all % 40 === 0) { ev('S.hist.length = 0'); await new Promise(r => setTimeout(r)); }
        /* what the player sees: the step, or the setup section the step sent them to */
        const inf = document.querySelector('#info'), setup = !document.querySelector('#setup').hidden, root = document.querySelector(setup ? '#setup' : '#step');
        if (inf && !inf.hidden) { inf.querySelector('.ix').click(); continue; }
        for (const [, t] of window.__unmarked(document.body)) { const k = t.split(':')[0]; plain[k] = plain[k] || key + ', ' + t; }
        const l = [...root.querySelectorAll('button,select,input[type=checkbox]')].filter(e => !e.disabled && e.offsetParent && !/^(start|resetall|newgame|tut-open|pickteam|info|tosetup|unact|undoact|rdel|radd|pveend|o:qx|o:startx|o:gamdel|o:claimx)$/.test(e.dataset.a || '') && !e.dataset.ex && !/^(team|mode|pack|kz|layout)$/.test(e.dataset.f || '') && !e.dataset.ssk);
        const pick = f => { const x = l.filter(f); return x[Math.floor(R() * x.length)]; };
        const tac = setup && l.find(e => e.dataset.f === 'tac' && !e.value);
        if (tac) { const o = [...tac.options].filter(x => x.value && x.value !== '__c' && !x.disabled); tac.value = o[Math.floor(R() * o.length)].value; tac.dispatchEvent(new Event('change', { bubbles: true })); continue; }
        /* more than 4 equipment options: a player reads the hint and unticks one (random ticking hardly ever gets back to 4) */
        const eq = setup && [0, 1].some(i => /^Too much equipment/.test(ev(`ssWhy(${i})`))) && pick(e => e.dataset.f === 'eq' && e.checked);
        if (eq) { eq.click(); continue; }
        const e = (R() < 0.5 && pick(e => /^(next|back|ss-done|ss-open|endact|gb-pass)$/.test(e.dataset.a || ''))) || pick(() => true);
        if (e) taps.push([e.dataset.a, e.dataset.f, e.dataset.k, e.dataset.v].filter(Boolean).join(' '));
        if (!e) return { stuck: key, why: 'no control: ' + ev('canAdvance()'), all };
        if (e.tagName === 'SELECT') { const o = [...e.options].filter(x => !x.disabled); e.selectedIndex = o[Math.floor(R() * o.length)].index; e.dispatchEvent(new Event('input', { bubbles: true })); e.dispatchEvent(new Event('change', { bubbles: true })); }
        else e.click();
      }
    }, MAX);
    res.push([name, seed, r, errs]);
    if (process.argv.includes('--list')) console.log(JSON.stringify([name, seed, r, errs]));
    await p.close();
  };
  await Promise.all([0, 1].map(async () => { while (jobs.length) await run(jobs.shift()); }));
  await br.close();
  const bad = res.filter(([, , r, e]) => !r.ok && !r.skip || e.length), good = res.filter(x => x[2].ok), skip = [...new Set(res.filter(x => x[2].skip).map(x => x[0] + ': ' + x[2].skip))];
  if (skip.length) console.log('Not played (setup does not allow it): ' + skip.join(' | '));
  const plain = Object.assign({}, ...good.map(x => x[2].plain));
  if (Object.keys(plain).length) { console.log('FAILED selected buttons that look like the others:\n  ' + Object.values(plain).join('\n  ')); process.exitCode = 1; }
  if (bad.length || !good.length) { console.log('FAILED ' + bad.map(([n, s, r, e]) => `${n} seed ${s}: ${JSON.stringify(r)} ${e.slice(0, 2).join('; ')}`).join('\n')); process.exit(1); }
  console.log(`OK: ${good.length} games in ${new Set(good.map(x => x[0])).size} combinations played to the end, longest step ${Math.max(...good.map(x => x[2].max))} random taps`);
})().catch(e => { console.log('FAILED ' + e.message); process.exit(1); });

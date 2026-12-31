#!/usr/bin/env node
/* Scripted check of the game flow: undo/redo, gambits, action limits, ploys, re-rolls, automatic conditions, roll-offs, D3.
   node tools/test-flow.cjs [--file F] [--shots DIR]   (default file: source/artifact.html) */
const { browser } = require('./browser.cjs');
const path = require('path'),
  fs = require('fs'),
  os = require('os');
const arg = (n, d) => { const i = process.argv.indexOf('--' + n); return i < 0 ? d : process.argv[i + 1]; };
const FILE = path.resolve(arg('file', path.join(__dirname, '..', 'source', 'artifact.html'))), SHOTS = arg('shots');
/* a copy of the page that lets this script run code inside the app's own scope */
const HOOK = 'function save() {', page0 = fs.readFileSync(FILE, 'utf8');
if (page0.split(HOOK).length !== 2) throw Error('hook place not found');
const TMP = path.join(fs.mkdtempSync(path.join(os.tmpdir(), 'ktflow-')), 'page.html');
fs.writeFileSync(TMP, page0.replace(HOOK, () => 'window.__ev = s => eval(s);\n' + HOOK));
let n = 0;
const bad = [];
const ok = (c, m) => { n++; if (!c) bad.push(m); };
const op = (id, name, tpl, w, apl) => ({ id, name, tpl, w, apl });
const cfg = (mode, x) => ({
  mode, pack: 'ao26', kz: 'volkus', layout: 'ao26-volkus-1', crit: 'Secure', mission: 'breach', ok: [true, true], nst: [1, 1], nv: 'strat', nm: 'jo1', nnpo: [{ k: 'guardian' }, { k: 'guardian' }], nem: [null, null],
  npo: [{ id: 'n1', card: 'tb', name: 'Brawler' }, { id: 'n2', card: 'tm', name: 'Marksman' }],
  p: [
    { name: 'Anna', team: 'angel-of-death', custom: '', tacArch: '', tac: '__c', tacCustom: 'T', ct1: 'Hardy', ct2: 'Aggressive', equip: { ammo: 1, mines: 1 }, ploys: [['Combat Doctrine', 'S'], ['And They Shall Know No Fear', 'S'], ['Transhuman Physiology', 'F'], ['Shock Assault', 'F']].map(([a, t], i) => ({ id: 'a' + i, n: a, t, c: 1 })), roster: [op('a1', 'Captain', 'cap', 15, 3), op('a2', 'Sniper', 'es', 12, 3), op('a3', 'Third', 'aiw', 14, 3)] },
    { name: 'Ben', team: 'plague-marines', custom: '', tacArch: '', tac: '__c', tacCustom: 'T', equip: {}, ploys: [['Contagion', 'S'], ['Virulent Poison', 'F'], ['Sickening Resilience', 'F']].map(([a, t], i) => ({ id: 'b' + i, n: a, t, c: 1 })), roster: [op('b1', 'Champion', 'champ', 15, 3), op('b2', 'Fighter', 'fig', 14, 3)] },
  ], ...x,
});
(async () => {
  const br = await browser.launch(), errs = [];
  const open = async (c, vp) => {
    const ctx = await br.newContext(vp || { viewport: { width: 1200, height: 900 } }), p = await ctx.newPage();
    await p.route(/^https?:/, r => r.abort());
    p.on('pageerror', e => errs.push(e.message));
    await p.addInitScript(s => { if (!localStorage.getItem('kt-tracker-v1')) localStorage.setItem('kt-tracker-v1', JSON.stringify(s)); }, { v: 1, view: 'setup', tab: 'kz', cfg: c, g: null, hist: [], tut: { on: false, i: 0, ex: false } });
    await p.goto('file://' + TMP); await require('./both.cjs')(p);
    p.k = async (s, i = 0) => { const l = p.locator(s).nth(i); if (!(await l.count())) throw Error('not found: ' + s); await l.evaluate(e => { if (e.disabled) throw Error('disabled: ' + e.outerHTML.slice(0, 160)); e.click(); });
      /* the kill teams are given: both players have confirmed them */
      if (s === '[data-a=start]') await p.evaluate(() => window.__ev('S.cfg.ok = [true, true]; render()')); };
    p.ev = f => p.evaluate(s => window.__ev('(' + s + ')()'), String(f));
    p.g = () => p.ev(() => JSON.parse(JSON.stringify(g())));
    p.dis = s => p.locator(s).first().evaluate(e => e.disabled);
    p.has = async s => (await p.locator(s).count()) > 0;
    p.shot = async (name, sel) => { if (!SHOTS) return; const f = path.join(SHOTS, name + '.png'); if (sel) await p.locator(sel).first().screenshot({ path: f }); else await p.screenshot({ path: f }); };
    p.dep = async () => { for (let i = 0; i < 3; i++) if (await p.has('#step [data-a="o:dep"].pri')) await p.k('#step [data-a="o:dep"].pri'); }; // everything is placed
    p.act = k => `#step [data-a=do][data-k=${k}]`;
    p.why = k => p.has(`#step li[data-why][data-k="${k}"]`); // hidden, with the reason in the "Why not?" list
    p.ord = v => p.k(`#step [data-a=order][data-v=${v}]`);
    p.cr = async v => { if (await p.has('#step [data-a=at-cr]:not([data-v])')) await p.k('#step [data-a=at-cr]:not([data-v])'); await p.k(`#step .crq [data-v="${v}"]`); };
    p.off = k => p.k(`#step [data-a=undoact][data-act=${k}]`);
    return p;
  };
  const toFire = async p => {
    await p.k('[data-a=start]'); await p.k('[data-a=setupwin][data-s="0"]'); await p.k('[data-a=ss-dz]'); await p.k('[data-a=next]'); await p.k('[data-a=next]'); await p.dep(); await p.k('[data-a=next]');
    await p.k('[data-a=rollwin][data-s="0"]'); await p.k('[data-a=setinit][data-s="0"]'); await p.k('[data-a=next]'); await p.k('[data-a=next]');
  };
  /* ---------- datacards in the operative selection ---------- */
  {
    const q = await open(cfg('pvp')), miss = await q.ev(() => Object.keys(TD).flatMap(k => TD[k].ops.map(o => 'dct|' + k + '|' + o.k)).concat(Object.keys(NPOC).map(k => 'dcn|' + k)).filter(k => { const c = infoContent(k); const [y, t, n] = k.split('|'), un = y === 'dct' && !TD[t].ops.find(o => o.k === n).wp.length; return !c || (!un && !/table class="wt"/.test(c.h)) || /undefined/.test(c.h); }));
    ok(!miss.length, 'datacards missing or incomplete: ' + miss.join());
    const no = await q.ev(() => { S.stab = 'p0'; render(); return [...document.querySelectorAll('[data-ss=p0] [data-a=radt]')].filter(b => !b.parentNode.querySelector('.ib')).length; });
    ok(no === 0, 'each operative in the selection has the i'); await q.close();
  }
  /* ---------- info box of the team, Tac Ops of its archetypes ---------- */
  {
    const q = await open(cfg('pvp'));
    const bad = await q.ev(() => Object.keys(TD).filter(k => { setTeam(0, k); const d = document.createElement('div'); d.innerHTML = infoContent('su|team|0').h; const t = TD[k], f = d.querySelector('details');
      return !t.about || t.about.length > 220 || d.querySelectorAll('.arc').length !== t.arch.length || !d.textContent.includes(t.about) || !f || f.open || f.querySelectorAll('.rl>li').length !== t.fac.length; }));
    ok(!bad.length, 'info box of the team incomplete: ' + bad.join());
    const wrong = await q.ev(() => PACKLIST.filter(k => PACKS[k].tac).flatMap(pk => { S.cfg.pack = pk; S.stab = 'p0'; SS_OPEN = 0; return Object.keys(TD).filter(k => { setTeam(0, k); render(); const o = [...document.querySelectorAll('[data-ss=p0] [data-f=tac] option')].filter(x => x.value && x.value !== '__c');
      return !o.length || o.some(x => x.disabled === TD[k].arch.includes(findTac(x.value)[0])); }).map(k => pk + ' ' + k); }));
    ok(!wrong.length, 'wrong Tac Ops are greyed out: ' + wrong.join());
    ok(await q.ev(() => { const b = document.querySelector('[data-ss=p0]'), t = b.querySelector('.tl'), x = b.querySelector('[data-f=tac]'); return !!(t.compareDocumentPosition(x) & 4); }), 'the Tac Op comes below the kill team');
    const chg = await q.ev(() => { const P = S.cfg.p[0]; setTeam(0, 'angel-of-death'); const n = a => PK().tac[a][0][0]; P.tac = n('Security'); setTeam(0, 'warpcoven'); const a = P.tac === n('Security'); setTeam(0, 'raveners'); const b = P.tac === '';
      P.tac = '__c'; setTeam(0, 'warpcoven'); const c = P.tac === '__c'; P.tac = n('Infiltration'); P.roster = [{ id: 'x', name: 'x', tpl: TD.warpcoven.ops[0].k }]; const d = tacFits(0, P.tac); setTeam(0, 'custom'); return [a, b, c, !d, tacFits(0, n('Recon'))]; });
    ok(chg.every(Boolean), 'the Tac Op after a change of the team: ' + chg.join()); await q.close();
  }
  /* ---------- choice of the map and of the drop zone ---------- */
  let p = await open(cfg('pvp', { layout: '' }));
  const maps = () => p.ev(() => [...document.querySelectorAll('[data-a=map]')].filter(e => e.offsetParent).map(e => e.dataset.v + (e.classList.contains('on') ? '!' : '')).join()), n6 = k => [1, 2, 3, 4, 5, 6].map(i => `${k}-volkus-${i}`).join();
  const on1 = k => n6(k).replace('-1', '-1!'), mapLine = async () => (/Map: ?\s*(.*?)\s*Change map/s.exec(await p.locator('#step').innerText()) || [])[1];
  ok((await maps()) === on1('ao26'), 'Approved Ops offers the six maps of its pack, map 1 is selected: ' + (await maps()));
  for (const k of ['ao24', 'ao25', 'ao26']) {
    await p.locator('#setup [data-f=pack]').selectOption(k, { force: true });
    ok((await maps()) === on1(k) && (await p.ev(() => effLay())) === k + '-volkus-1', 'map 1 of the chosen year is selected: ' + (await maps()));
  }
  await p.k('#setup [data-a=map][data-v="ao26-volkus-4"]'); ok((await p.ev(() => effLay())) === 'ao26-volkus-4', 'another map can be selected');
  await p.k('#setup [data-a=map][data-v="ao26-volkus-4"]'); ok((await maps()) === on1('ao26'), 'the selected map is tapped again: map 1 is selected');
  for (let i = 0; i < 12; i++) { const was = await p.ev(() => effLay()); await p.k('#setup [data-a=map-rnd]'); if ((await p.ev(() => effLay())) === was) { ok(false, 'a random map has to be another one than the selected ' + was); break; } }
  await p.ev(() => { S.cfg.layout = ''; S.cfg.crit = 'Secure'; render(); }); // the other year has cleared the Crit Op
  await p.k('[data-a=start]'); ok((await mapLine()) === 'AO 2026 · map 1' && !/Choose the map/.test(await p.locator('#step').innerText()), 'the battle starts with map 1: ' + (await mapLine()));
  await p.k('[data-a=map-chg]'); ok((await maps()) === on1('ao26'), 'the map can be changed in the setup of the battle: ' + (await maps()));
  await p.k('#step [data-a=map][data-v="ao26-volkus-3"]'); ok((await mapLine()) === 'AO 2026 · map 3' && !(await maps()), 'the chosen map stands in one line');
  await p.k('[data-a=map-chg]'); await p.k('#step [data-a=map][data-v="ao26-volkus-3"]'); ok((await mapLine()) === 'AO 2026 · map 3' && !(await maps()), '“Change map”, then the same map again: it stays');
  ok(await p.ev(() => Object.values(dzEl(curLay())).filter(x => x === 'RED SIDE' || x === 'BLUE SIDE').length === 2), 'the sides are open before the choice');
  await p.k('[data-a=setupwin][data-s="0"]'); if ((await p.g()).setupWin !== 0) await p.k('[data-a=setupwin][data-s="0"]');
  ok((await p.dis('[data-a=next]')) && /must select a side of the map/.test(await p.locator('#step .nx').innerText()), 'the drop zone has to be selected');
  await p.shot('dz', '#step');
  const white = q => q.ev(() => [col(0), col(1), sideRgb(0), sideRgb(1), document.querySelector('#score .pl').style.getPropertyValue('--c')].join(' '));
  ok((await white(p)) === 'var(--pw) var(--pw) 238,236,228 238,236,228 var(--pw)', 'both players are white until a side is selected: ' + (await white(p)));
  for (const v of [0, 1]) {
    await p.k(`[data-a=ss-dz][data-v="${v}"]`);
    /* the red side of the map is always the orange one of the printed map; its owner is red in the whole app */
    const r = await p.ev(() => { const L = curLay(), y = L.dz.ax === 'y', e = dzEl(L), k = [y ? 'b' : 'l', y ? 't' : 'r'][L.dz.sw ? 1 : 0], t = document.querySelector('[data-a=ss-dz].on').innerText; return [e.c[k], e[k], t.replace(/\s+/g, ' '), col(S.g.dzo), col(1 - S.g.dzo), sideRgb(S.g.dzo), pname(S.g.dzo)]; });
    ok(r[0] === '224,72,62' && r[1] === r[6].toUpperCase() && r[2] === (v ? 'Blue ' : 'Red ') + 'Anna' && r[3] === 'var(--p0)' && r[4] === 'var(--p1)' && r[5] === r[0], 'name and colour of each side on the map: ' + r.join(' | '));
  }
  ok(!(await p.dis('[data-a=next]')), 'map and drop zone chosen: the game goes on');
  await p.k('[data-a=map-chg]'); await p.k('#step [data-a=map][data-v="ao26-volkus-5"]'); ok((await p.g()).dzo == null && (await p.dis('[data-a=next]')), 'another map: the drop zone is selected again');
  await p.k('[data-a=undo]'); ok((await p.g()).dzo === 1, 'undo brings the selected drop zone back');
  ok(await p.ev(() => ['ao24', 'ao25', 'ao26'].every(k => [1, 2, 3, 4, 5, 6].every(i => { const L = offLay(`${k}-volkus-${i}`); return lowSide(L, 0) === (L.dz.sw ? 1 : 0) && lowSide(L, 1) === (L.dz.sw ? 0 : 1); }))), 'the owner of the orange side is found on all maps');
  p = await open(cfg('pvp', { pack: 'prelim', layout: '' })); let l = '';
  for (const k of ['ao24', 'ao25', 'ao26']) { await p.k(`#setup [data-a=map-tab][data-v=${k}]`); l += (await maps()) + ';'; }
  ok(l === ['ao24', 'ao25', 'ao26'].map(k => n6(k) + ';').join(''), 'Preliminary Ops offers the maps of all three years, none is chosen: ' + l);
  await p.k('#setup [data-a=map-rnd]'); ok(await p.ev(() => /^ao26-volkus-\d$/.test(effLay())), 'a map can be drawn by chance');
  await p.ev(() => { S.cfg.layout = ''; render(); });
  await p.k('[data-a=start]'); ok((await p.dis('[data-a=next]')) && /Choose the map first/.test(await p.locator('#step').innerText()) && (await p.ev(() => curLay().empty === 1)), 'Preliminary Ops: the map has to be chosen first');
  ok(!(await p.has('[data-a=map][data-v=none]')), 'a game without a map is not offered');
  await p.k('#step [data-a=map-rnd]'); await p.k('[data-a=setupwin][data-s="0"]'); ok((await p.dis('[data-a=next]')) && (await p.has('#step .mpg.one')), 'the side is selected on the picture of the map');
  await p.k('[data-a=ss-dz][data-v="1"]'); ok(!(await p.dis('[data-a=next]')) && (await p.ev(() => col(0) + col(1))) === 'var(--p1)var(--p0)', 'Anna is blue');
  await p.ev(() => { delete S.g.dzo; S.g.step = 'fire'; }); ok((await p.ev(() => col(0) + col(1))) === 'var(--p0)var(--p1)', 'an older game without a choice: Player 1 is red');
  p = await open(cfg('pve', { layout: '' })); l = '';
  for (const k of ['ao24', 'ao25', 'ao26']) { await p.k(`#setup [data-a=map-tab][data-v=${k}]`); l += (await maps()) + ';'; }
  ok(l === ['ao24', 'ao25', 'ao26'].map(k => n6(k) + ';').join(''), 'games against NPOs offer every official map of Approved Ops, none is chosen: ' + l);
  /* the map editor and the layouts of one's own are gone; what was saved with them earlier is not used any more */
  p = await open(cfg('pvp', { layout: 'eigen-volkus-1' }));
  await p.ev(() => { const L = JSON.parse(JSON.stringify(offLay('ao26-volkus-2'))); L.mk = [{ x: 1, y: 1 }]; localStorage.setItem('kt-layouts-v1', JSON.stringify({ 'eigen-volkus-1': L, 'ao26-volkus-1': L })); });
  await p.reload(); ok((await maps()) === on1('ao26') && (await p.ev(() => curLay().mk.length)) === 3, 'a layout saved earlier is not offered, the official map is used: ' + (await maps()));
  p = await open(cfg('pve', { layout: 'eigen-volkus-1' })); ok((await maps()) === n6('ao26'), 'nor in games against NPOs: ' + (await maps()));
  l = await p.ev(() => [...document.querySelectorAll('[data-kz=edit], [data-ke]')].map(e => e.textContent).concat(document.documentElement.innerHTML.match(/layout editor|Custom (map )?layout|Edit layout|Own terrain, no map/gi) || []).join()); ok(!l, 'the editor is gone: ' + l);
  p = await open(cfg('njo', { layout: 'ao26-volkus-1' })); ok((await p.ev(() => effLay())) === 'nem-volkus-jo1' && !(await maps()), 'a Nemesis mission is played on its own map only');
  /* ---------- player vs player ---------- */
  p = await open(cfg('pvp'));
  await p.k('[data-a=start]');
  await p.k('[data-a=setupwin][data-s="0"]'); await p.k('[data-a=setupwin][data-s="0"]');
  ok((await p.g()).setupWin === null, 'tapping the winner again clears the setup roll-off');
  await p.k('[data-a=ro-roll]');
  let G = await p.g();
  ok(G.ro.d[0] !== G.ro.d[1] && G.ro.w === (G.ro.d[0] > G.ro.d[1] ? 0 : 1) && G.setupWin === null, 'setup roll-off: no ties, the winner has to decide');
  await p.k('[data-a=setupwin][data-s="1"]'); G = await p.g();
  ok(G.cards[1 - G.setupWin].rr === false, 'loser gains the Re-roll card');
  ok(!(await p.has('[data-g=ro]')), 'no fields for single dice in the roll-off');
  await p.k('[data-a=setupwin][data-s="0"]'); if ((await p.g()).setupWin !== 0) await p.k('[data-a=setupwin][data-s="0"]');
  G = await p.g(); ok(G.setupWin === 0, 'the winner can be tapped instead of rolling');
  await p.shot('rolloff', '#step');
  await p.k('[data-a=ss-dz]'); await p.k('[data-a=next]'); await p.k('[data-a=next]'); await p.dep(); await p.k('[data-a=next]');
  ok((await p.g()).step === 'init', 'reached the Initiative step');
  await p.ev(() => { g().ro = { d: [4, 4], n: 0 }; roApply(); render(); });
  G = await p.g(); ok(G.rollWin === null && G.ro.c.t === 1, 'tie: the only player with a card is asked first');
  await p.k('[data-a=ro-card][data-s="1"][data-k=rr]'); G = await p.g(); ok(G.cards[1].rr === true && G.ro.d[1] >= 1 && !G.ro.c && G.rollWin != null, 'Re-roll card is used, then the result is final');
  await p.shot('initiative', '#step');
  await p.k('[data-a=rollwin][data-s="0"]'); if ((await p.g()).rollWin !== 0) await p.k('[data-a=rollwin][data-s="0"]');
  ok(await p.dis('[data-a=next]'), 'the winner has to decide'); await p.k('[data-a=setinit][data-s="0"]');
  await p.k('[data-a=next]'); await p.k('[data-a=next]');
  /* gambits */
  ok(await p.dis('[data-a=next]'), 'Gambit step cannot be skipped');
  ok(await p.dis('[data-a=gb-pass]'), 'no pass before the Primary Op');
  ok(!(await p.has('#step details.ply')), 'no expandable rule boxes in the Gambit step');
  ok((await p.locator('#step .prim [data-a=prim]').count()) === 3 && /Primary Op/.test(await p.locator('#step .nx').innerText()), 'the Primary Op can be chosen at once, and Next says what is missing');
  await p.shot('primary', '#step'); await p.k('#step [data-a=prim][data-k=c]');
  G = await p.g(); ok(G.gb.t === 1 && G.prim[0] === 'c', 'Primary Op counts as a gambit, turn passes');
  await p.k('#step [data-a=prim][data-s="1"][data-k=k]');
  await p.shot('gambit', '#step');
  const cp0 = (await p.g()).cp[0];
  await p.k('#step [data-a=ploy][data-id=a0]'); G = await p.g();
  ok(G.cp[0] === cp0 - 1 && G.gb.w && G.gb.t === 0, 'Combat Doctrine waits for the doctrine');
  await p.k('#step [data-a=pch][data-v=Tactical]'); G = await p.g(); ok(G.gb.t === 1 && !G.gb.w, 'then the turn passes');
  await p.shot('gambit2', '#step');
  await p.k('#step [data-a=ploy][data-id=b0]'); await p.k('#step [data-a=unploy][data-id=b0]');
  G = await p.g(); ok(!G.used[1].b0 && G.gb.t === 1, 'a strategy ploy can be taken back');
  await p.k('[data-a=gb-pass]'); await p.k('#step [data-a=ploy][data-id=a1]');
  await p.k('[data-a=gb-pass]'); ok(await p.dis('[data-a=next]'), 'one pass is not enough'); await p.k('[data-a=gb-pass]');
  ok((await p.g()).gb.end && !(await p.dis('[data-a=next]')), 'two passes in succession end the step');
  await p.k('[data-tab=ploy]'); ok(await p.dis('#p-ploy [data-a=ploy][data-id=a2]'), 'Firefight Ploys locked in the Strategy phase');
  await p.k('[data-a=info][data-k="p|0|Combat Doctrine"]');
  const inf = await p.locator('#info-b').innerText();
  ok(/When rolling/.test(inf) && /Duration/.test(inf) && /Devastator/.test(inf) && /Adjust Doctrine/.test(inf), 'info pop-up holds all of the rule box');
  await p.k('#info .ix'); await p.k('[data-a=next]');
  /* firefight */
  ok(!/Enter wounds/.test(await p.locator('#step').innerText()), 'no Enter wounds field');
  ok((await p.locator('#step .hp').count()) === (await p.locator('#step .ffl').count()) && (await p.locator('#step .ffl').count()) === (await p.g()).ops[0].filter(o => o.st === 'R').length && !(await p.has('#step .ol:not(.ffl)')), 'ready operatives as lines with health bar, no list of the others below');
  await p.shot('pick', '#step');
  await p.k('#step [data-a=act][data-id=a1]'); await p.k('#step [data-a=unact]');
  ok((await p.g()).act === null && (await p.g()).ops[0][0].st === 'R', 'activation can be cancelled');
  await p.k('#step [data-a=act][data-id=a1]');
  ok((await p.has('#step [data-a=order]')) && !(await p.has('#step [data-a=do]')) && !(await p.has('#step [data-a=endact]')), 'the order comes first, without it nothing else is possible');
  await p.ord('C'); ok((await p.has('#step .crq')) && !(await p.has('#step [data-a=do]')), 'then the question about control range');
  await p.cr(0);
  ok(await p.why('chg') && await p.why('sht') && !(await p.has(p.act('chg'))) && !(await p.has(p.act('sht'))), 'Conceal: no Charge, no Shoot');
  ok(await p.why('fgt') && await p.why('fb') && await p.has(p.act('rep')), 'nobody within control range: no Fight, no Fall Back');
  await p.cr(1);
  ok(await p.why('rep') && await p.why('dash') && await p.why('pick') && await p.has(p.act('fgt')) && await p.has(p.act('fb')), 'enemy within control range: only Fight and Fall Back');
  await p.k('#step [data-a=at-ord]'); await p.ord('E'); await p.cr(0);
  ok(await p.has(p.act('chg')), 'Engage: Charge possible');
  const pairs = { rep: ['fb', 'chg'], dash: ['chg'], fb: ['rep', 'chg'], chg: ['rep', 'dash', 'fb'], pick: ['place'] };
  for (const [k, x] of Object.entries(pairs)) {
    await p.cr(k === 'fb' ? 1 : 0);
    await p.k(p.act(k));
    const no = new Set();
    for (const v of [1, 0]) { await p.cr(v); (await p.$$eval('#step li[data-why^="not after"]', l => l.map(e => e.dataset.k))).forEach(e => no.add(e)); }
    const off = [...no].sort().join();
    ok(off === [...x].sort().join(), `${k} excludes ${x}, got ${off}`);
    if (k === 'fb') await p.shot('actions', '#step');
    ok(!(await p.has('#step [data-a=at-ord]')), 'order fixed after an action');
    await p.off(k);
  }
  ok((await p.g()).act.acts.length === 0, 'performed actions can be tapped off');
  /* reactions */
  ok(!(await p.has('#step .react')) && !(await p.has('#step [data-a=ploy][data-id=a3]')) && !(await p.has('#step [data-a=ploy][data-id=b2]')), 'no ploys of an attack before there is one');
  /* dice */
  await p.cr(0); await p.k('#step [data-a="f:ua"][data-k=ammo]'); await p.k(p.act('sht')); await p.k('[data-a=at-hand]');
  await p.locator('[data-df=dop]').selectOption('b1');
  await p.k('[data-a=d-roll]');
  ok(!(await p.has('#p-dice .die:not(.norr):not(.auto)[title="Change value"]')), 're-roll mode is on');
  const c1 = (await p.g()).cp[0];
  await p.k('#p-dice .die[data-g=a]:not(.auto)');
  let t = await p.locator('#info-b').innerText();
  ok(/Command Re-roll/.test(t) && /Combat Doctrine: Balanced/.test(t) && /Ammo Cache/.test(t), 'picker lists all sources: ' + t.slice(0, 200));
  await p.shot('picker');
  await p.k('[data-a=d-rr][data-k=cr]'); G = await p.g();
  ok(G.cp[0] === c1 - 1 && G.used[0].cr === 1, 'Command Re-roll costs 1CP');
  if (SHOTS) { await p.setViewportSize({ width: 1200, height: 2600 }); await p.waitForTimeout(600); await p.shot('dice'); await p.setViewportSize({ width: 1200, height: 900 }); }
  ok((await p.locator('#p-dice .die.rr').count()) === 1 && (await p.locator('#p-dice .die.rr').first().evaluate(e => e.disabled)), 'a dice is only re-rolled once');
  await p.k('#b-undo'); ok((await p.g()).cp[0] === c1 && !(await p.has('#p-dice .die.rr')), 'undo reverts the re-roll and its CP');
  await p.k('#b-redo'); ok((await p.g()).cp[0] === c1 - 1 && (await p.has('#p-dice .die.rr')), 'redo repeats it');
  await p.ev(() => { const G = g(); G.cp = [0, 0]; delete G.ops[0].find(o => o.id === G.act.id).ammoTP; delete G.used[0].a0; render(); });
  ok(await p.dis('#p-dice .die[data-g=a]:not(.rr):not(.auto)'), 'no rule available: dice cannot be selected');
  /* re-rolls of the defending player: same choice, same limits */
  const setD = (mode, x, cp) => p.ev(`() => { const d = D(), G = g(), x = ${JSON.stringify(x)}; d.mode = '${mode}'; G.cp = [3, ${cp}]; d.cond.cover = 'none'; d.aw.r = {}; diceRoll(); for (const k in x) d.res[k] = x[k].map(v => ({ v })); render(); }`);
  const vals = k => p.ev(`() => D().res.${k}.map(x => [x.v, x.rr || 0])`), marked = () => p.locator('#p-dice .die.sel').evaluateAll(l => l.map(e => e.dataset.g + e.dataset.i).join());
  for (const [mode, k, x] of [['shoot', 'd', { a: [4, 4, 4, 4], d: [5, 1, 2] }], ['fight', 'b', { a: [4, 4, 4, 4], b: [5, 1, 2, 6] }]]) {
    await setD(mode, x, 2);
    await p.k(`[data-a=d-rrs][data-g=${k}][data-k=cr]`); ok((await marked()) === k + '1', `${mode}: Command Re-roll marks the defender's worst dice`);
    await p.k(`#p-dice .die[data-g=${k}][data-i="2"]`); ok((await marked()) === k + '2', `${mode}: only one dice with Command Re-roll`);
    await p.shot('defender-' + mode);
    await p.k('[data-a=d-rrgo]'); G = await p.g();
    ok(G.cp.join() === '3,1' && (await vals(k)).map(v => v[1]).join() === x[k].map((_, i) => (i === 2 ? 1 : 0)).join(), `${mode}: the defender pays 1CP and one dice is re-rolled`);
    ok(await p.dis(`#p-dice .die[data-g=${k}][data-i="2"]`), `${mode}: this dice cannot be re-rolled again`);
    await p.k(`#p-dice .die[data-g=${k}][data-i="1"]`); await p.k('[data-a=d-rr][data-k=cr]');
    ok((await p.g()).cp[1] === 0 && !(await p.has(`[data-a=d-rrs][data-g=${k}]`)) && (await p.dis(`#p-dice .die[data-g=${k}][data-i="0"]`)), `${mode}: without CP nothing is left to re-roll`);
    ok(/Ben has no CP left/.test(await p.locator('#p-dice').innerText()), `${mode}: the reason is shown`);
  }
  /* one rule, several dice (attacker, defender in a fight) */
  for (const [k, w, x] of [['b', 'dw', { a: [4, 4, 4, 4], b: [5, 1, 2, 2] }], ['a', 'aw', { a: [5, 1, 2, 2], b: [4, 4, 4, 4] }]]) {
    const rule = r => p.ev(`() => { ['bal', 'cea', 'rel'].forEach(y => delete D().${w}.r[y]); D().${w}.r.${r} = 1; render(); }`);
    await setD('fight', x, 0); await rule('cea');
    await p.k(`[data-a=d-rrs][data-g=${k}][data-k=cea]`); ok((await marked()) === `${k}2,${k}3`, 'Ceaseless marks all dice of one result');
    await p.k(`#p-dice .die[data-g=${k}][data-i="1"]`); ok((await marked()) === k + '1', 'Ceaseless: another result can be chosen');
    /* any dice of one result, one after the other (Core Rules, Dice) */
    await p.k(`#p-dice .die[data-g=${k}][data-i="2"]`); await p.k(`#p-dice .die[data-g=${k}][data-i="3"]`); ok((await marked()) === k + '2', 'Ceaseless: a dice of the result can be kept');
    await p.k('[data-a=d-rrgo]'); ok((await vals(k)).map(v => v[1]).join() === '0,0,1,0', 'Ceaseless re-rolls only the marked dice');
    ok((await p.ev(`() => { const r = rrRules('${k}').find(y => y.k === 'cea'); return rrDice('${k}').map(x => +rrFits('${k}', r, x)).join(); }`)) === '0,0,0,1', 'Ceaseless stays with the chosen result');
    await p.k(`[data-a=d-rrs][data-g=${k}][data-k=cea]`); ok((await marked()) === k + '3', 'Ceaseless: the other dice of this result can follow');
    await p.k('[data-a=d-rrgo]'); ok((await vals(k)).map(v => v[1]).join() === '0,0,1,1' && !(await p.has(`[data-a=d-rrs][data-g=${k}][data-k=cea]`)), 'Ceaseless ends with the last dice of this result');
    await p.k('#b-undo'); await p.k('#b-undo'); await p.k(`[data-a=d-rrs][data-g=${k}][data-k=cea]`);
    await p.k('[data-a=d-rrx]'); ok(!(await marked()) && (await vals(k)).every(v => !v[1]), 'cancel re-rolls nothing');
    await rule('rel');
    await p.k(`[data-a=d-rrs][data-g=${k}][data-k=rel]`); ok((await marked()) === `${k}1,${k}2,${k}3`, 'Relentless marks all fails');
    await p.k(`#p-dice .die[data-g=${k}][data-i="1"]`); await p.k(`#p-dice .die[data-g=${k}][data-i="0"]`);
    await p.shot('relentless-' + k);
    await p.k('[data-a=d-rrgo]'); ok((await vals(k)).map(v => v[1]).join() === '1,0,1,1', 'Relentless re-rolls exactly the marked dice at once');
    await p.k(`[data-a=d-rrs][data-g=${k}][data-k=rel]`); await p.k('[data-a=d-rrgo]');
    ok((await vals(k)).every(v => v[1]) && !(await p.has(`[data-a=d-rrs][data-g=${k}][data-k=rel]`)), 'Relentless stays available for the dice not re-rolled yet');
    await p.k('#b-undo'); await p.k('#b-undo'); ok((await vals(k)).every(v => !v[1]), 'undo takes back all dice of the re-roll');
    await p.ev(`() => { delete D().${w}.r.rel; render(); }`);
  }
  /* defence dice: Goremongers with a full Gore Tank re-roll several, Sanctifiers all of one result */
  const own = await p.ev(() => JSON.stringify([S.cfg.p[1], g().used[1]]));
  for (const [team, ploy, key, want] of [['goremonger', 'Augmented Endurance', 'aef', 'd1,d2'], ['sanctifiers', 'The Emperor Protects', 'emp', 'd1']]) {
    await p.ev(`() => { S.cfg.p[1].team = '${team}'; S.cfg.p[1].ploys = [{ id: 'zz', n: '${ploy}', t: 'S', c: 1 }]; g().used[1].zz = 1; const o = dOp(1); if (o) o.gore = 2; }`);
    await setD('shoot', { a: [4, 4, 4, 4], d: [5, 1, 2] }, 0);
    await p.k(`[data-a=d-rrs][data-g=d][data-k=${key}]`); ok((await marked()) === want, ploy + ' marks ' + want + ', got ' + (await marked()));
    await p.k('[data-a=d-rrgo]'); ok((await vals('d')).filter(v => v[1]).length === want.split(',').length, ploy + ' re-rolls the marked defence dice');
  }
  await p.ev(`() => { const [c, u] = JSON.parse(${JSON.stringify(own)}); S.cfg.p[1] = c; g().used[1] = u; const o = dOp(1); if (o) delete o.gore; }`);
  await p.ev(() => { D().mode = 'shoot'; g().cp = [0, 0]; render(); });
  await p.k('[data-a=d-clear]');
  /* automatic conditions */
  await p.k('[data-tab=ops]'); for (let i = 0; i < 8; i++) await p.k('#p-ops [data-a=w][data-id=b1][data-d="-1"]'); await p.k('[data-tab=dice]');
  await p.k('[data-a=d-mode][data-v=fight]'); await p.locator('[data-df=dop]').selectOption('b1');
  ok(await p.locator('[data-df="cond.injD"]').evaluate(e => e.checked && e.disabled), 'injured is ticked automatically');
  await p.k('[data-tab=ops]'); for (let i = 0; i < 2; i++) await p.k('#p-ops [data-a=w][data-id=b1][data-d="1"]'); await p.k('[data-tab=dice]');
  ok(await p.locator('[data-df="cond.injD"]').evaluate(e => !e.checked), 'and unticked when healed');
  await p.k('[data-a=d-mode][data-v=shoot]'); await p.locator('[data-df=as]').selectOption('1'); await p.locator('[data-df=ds]').selectOption('0'); await p.locator('[data-df=dop]').selectOption('a1');
  ok(await p.locator('[data-df="opt.1.dcrit5"]').evaluate(e => e.checked && e.disabled), 'critical save on 5+ is ticked automatically (Hardy)');
  /* undo to the start, redo limit */
  const st = await p.evaluate(() => JSON.parse(localStorage.getItem('kt-tracker-v1')));
  const steps = st.hist.length, size = JSON.stringify(st.hist).length;
  let u = 0; while (!(await p.dis('#b-undo')) && u < 999) { await p.k('#b-undo'); u++; }
  G = await p.g(); ok(u === steps && G.step === 'pre-setup' && G.setupWin === null, `undo back to the start (${u} of ${steps})`);
  let r = 0; while (!(await p.dis('#b-redo'))) { await p.k('#b-redo'); r++; }
  ok(r === 15, 'redo goes 15 steps, was ' + r);
  /* sniper: Silent and Heavy */
  p = await open(cfg('pvp')); await toFire(p).catch(e => bad.push('toFire ' + e.message));
  await p.ev(() => { const G = g(); if (G.step === 'gambit') { G.prim = ['c', 'c']; G.gb = { t: 0, p: 2, end: true }; render(); } }); await p.k('[data-a=next]');
  await p.k('#step [data-a=act][data-id=a2]'); await p.ord('C'); await p.cr(0); ok(await p.has(p.act('sht')), 'Silent weapon: Shoot with a Conceal order');
  await p.k(p.act('rep')); ok(await p.why('sht'), 'Heavy (Dash only): no Shoot after Reposition');
  await p.off('rep'); await p.cr(0); await p.k(p.act('dash')); ok(await p.has(p.act('sht')), 'but after Dash');
  await p.k(p.act('sht')); await p.k('[data-a=at-hand]'); await p.k('[data-a=d-roll]'); await p.k('[data-a=at-done]'); ok(await p.why('rep'), 'and no Reposition after shooting it');
  /* long game: storage stays small */
  const big = await p.ev(() => { for (let i = 0; i < 1500; i++) { push(); const o = g().ops[i % 2][i % 2]; o.w = 1 + (i % 9); log(o.name + ' step ' + i); } save(); return JSON.stringify(JSON.parse(localStorage.getItem('kt-tracker-v1')).hist).length; });
  ok(big < 1500000, 'history of 1500 steps: ' + big + ' characters');
  /* ---------- joint ops ---------- */
  p = await open(cfg('pve'), { viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, hasTouch: true, isMobile: true });
  await p.k('[data-a=start]'); ok(await p.dis('[data-a=next]'), 'Joint Ops: the player selects a drop zone first'); await p.k('[data-a=ss-dz][data-v="1"]');
  ok(await p.ev(() => { const e = dzEl(curLay()), L = curLay(), lo = lowSide(L, 1); return Object.values(e).filter(x => typeof x === 'string').sort().join() === [pname(0), pname(1)].map(x => x.toUpperCase()).sort().join() && e.c[L.dz.ax === 'y' ? 'b' : 'l'] === zoneRgb(lowZone(L)) && col(0) === 'var(--p1)' && sideRgb(1) === '156,194,91'; }), 'Joint Ops: both sides are named on the map, the player has the colour of the side, NPOs are green');
  await p.k('[data-a=next]'); await p.k('[data-a=next]'); await p.dep(); await p.k('[data-a=next]');
  await p.k('[data-a=ro-roll]'); if ((await p.g()).init !== 1) await p.k('[data-a=rollwin][data-s="1"]');
  await p.k('[data-a=next]'); await p.k('[data-a=next]');
  ok((await p.g()).gb.t === 0, 'NPOs pass by themselves'); await p.k('[data-a=gb-pass]'); ok((await p.g()).gb.end, 'pass ends the step against NPOs');
  await p.k('[data-a=next]'); await p.shot('m-pick');
  await p.k('#step [data-a=act]');
  await p.ord('E'); await p.cr(0); ok(!(await p.has('#step .react')), 'NPO active: no reaction before it does something');
  if (await p.has(p.act('sht'))) { await p.k(p.act('sht')); await p.k('#step [data-a=at-tg]'); await p.k('#step .cvq [data-v=none]'); await p.k('#step [data-a=at-next]'); } else { await p.cr(1); await p.k(p.act('fgt')); await p.k('#step [data-a=at-tg]'); await p.k('#step [data-a=at-next]'); }
  ok(await p.has('#step #atk .die'), 'the attack of the NPO is resolved in the step');
  /* first the app ends the last tap (ui/hold puts the page back in its place with the next frame), then the page is scrolled */
  await p.evaluate(() => new Promise(r => requestAnimationFrame(() => requestAnimationFrame(r))));
  await p.evaluate(() => document.querySelector('#atk').scrollIntoView({ block: 'center' }));
  /* the line is drawn with the next frame after the scroll event, which takes longer on a slow machine */
  await p.waitForFunction(() => !document.querySelector('#ban').hidden, null, { timeout: 5000 }).catch(() => 0);
  ok(!(await p.locator('#ban').evaluate(e => e.hidden)), 'status line visible after scrolling');
  await p.shot('m-react');
  ok(await p.evaluate(() => document.documentElement.scrollWidth <= innerWidth), 'no sideways scrolling on a phone');
  { /* undo and redo in the status line: they work there and do not jump to the top */
    const st = () => p.ev(() => JSON.stringify([S.hist.length, S.redo.length])), a0 = await st(), y = await p.evaluate(() => scrollY);
    ok(await p.evaluate(() => { const b = document.querySelector('#ban [data-a=undo]').getBoundingClientRect(), r = document.querySelector('#ban [data-a=redo]').getBoundingClientRect(); return b.width >= 36 && b.height >= 32 && b.left >= 0 && r.right <= innerWidth; }), 'undo and redo fit into the status line');
    await p.k('#ban [data-a=undo]'); ok((await st()) !== a0 && (await p.evaluate(() => scrollY)) > 0, 'undo in the status line, still at the same place (' + y + ')');
    await p.k('#ban [data-a=redo]'); ok((await st()) === a0, 'redo in the status line');
    await p.evaluate(() => document.querySelector('#atk').scrollIntoView({ block: 'center' })); await p.waitForTimeout(150);
  }
  await p.evaluate(() => scrollTo(0, 0)); await p.waitForTimeout(150); ok(await p.locator('#ban').evaluate(e => e.hidden), 'status line hidden at the top'); await p.shot('m-top');
  /* ---------- nemesis: D3 ---------- */
  p = await open(cfg('njo', { nm: 'jo2' }));
  await p.k('[data-a=start]');
  await p.ev(() => { const G = g(); G.tp = 2; G.init = 0; enter('gambit'); render(); });
  await p.k('[data-a=gb-pass]'); G = await p.g(); ok(G.gb.t === 1, 'NPO gambit is due in TP 2');
  const pool = G.pool; await p.shot('npo-gambit', '#step'); await p.k('[data-a=d3][data-k=gam][data-v="3"]'); G = await p.g();
  ok(G.pool === pool + 3 && G.gb.t === 1 && G.mv.rein === 1, 'entered D3 goes into the pool, then the NPOs that can be paid are set up');
  await p.k('[data-a="n:rein"]:not([disabled])'); await p.k('[data-a="n:reinok"]'); G = await p.g(); ok(G.pool < pool + 3 && G.gb.t === 0 && !G.mv.rein, 'then it is the turn of the player');
  /* ---------- nemesis: limits in the setup ---------- */
  const NM = (sz, x) => ({ on: true, pre: '', name: '', nick: '', alg: 'IMPERIUM', sz, beh: 'nG', wp: ['autocannon'], mod: {}, tr: ['armoured'], ...x });
  p = await open(cfg('njo', { nm: 'jo3', nem: [NM('M'), NM('S')], nalg: 'IMPERIUM', nnpo: [] }));
  await p.k('#setup [data-a=ss-go][data-v="0"]');
  const pos = await p.ev(() => { const h = document.querySelector('[data-ss=p0]').innerHTML; return [h.indexOf('data-nf="sz"'), h.indexOf('data-a="radt"')]; });
  ok(pos[0] > 0 && pos[0] < pos[1], 'Nemesis comes before the operatives');
  ok((await p.ev(() => nCap(0))) === 3 && (await p.dis('[data-ss=p0] [data-a=radt][data-k=aiw]')), 'team of 6 with a medium Nemesis: 3 others, then full');
  await p.shot('nem-p0', '[data-ss=p0]');
  await p.locator('[data-ss=p0] select[data-nf=sz]').selectOption('L', { force: true });
  ok(await p.ev(() => { document.querySelector('[data-a=ss-done]').click(); return /no more than 2 allowed/.test($('toast').textContent) && S.stab === 'p0' && /no more than 2 allowed/.test(setupProblem()); }), 'large Nemesis: 3 are too many');
  await p.locator('[data-ss=p0] select[data-nf=sz]').selectOption('M', { force: true });
  await p.k('[data-a=ss-done]'); await p.k('#setup [data-a=ss-go][data-v="1"]');
  for (let i = 0; i < 30; i++) if (!(await p.dis('.nadd [data-a="n:npadd"]:not([data-d])'))) await p.k('.nadd [data-a="n:npadd"]:not([data-d])');
  ok(await p.ev(() => nBudget() === 9 && nPts() <= 9 && nPts() > 6), 'NPO points stop at the budget of the small NEMESIS NPO');
  await p.shot('nem-p1', '[data-ss=p1]');
  await p.k('[data-a=ss-done]');
  /* ---------- Ambush: dice, actions, map ---------- */
  await p.k('[data-a=start]'); await p.k('[data-tab=kz]'); await p.k('#kzmap'); await p.waitForTimeout(300); await p.shot('map-jo3', '#p-kz');
  const el = () => p.ev(() => nemEl(curLay()));
  G = await el(); ok(G.l === 'YOUR SIDE' && G.r === 'NPO SIDE', 'map names both sides');
  await p.ev(() => { const G = g(); enter('fire'); G.tp = 2; G.init = 0; G.ops[1][0].setTP = 2; enter('fire'); render(); });
  await p.shot('jo3-pick', '#step');
  await p.k('#step [data-a=act][data-id=a1]'); await p.ord('E'); await p.cr(0);
  ok(/Coordinate Extraction/.test(await p.locator(p.act('mis')).innerText()), 'mission action has its own name');
  await p.k(p.act('mis')); G = await p.g(); ok(G.mv.extr && G.mv.edge, 'mission action determines the escape edge'); await p.shot('jo3-mis', '#step');
  ok(Object.values(await el()).some(x => /ESCAPE EDGE/.test(x)), 'escape edge on the map'); await p.waitForTimeout(200); await p.shot('map-jo3-escape', '#p-kz');
  await p.off('mis'); ok(!(await p.g()).mv.extr, 'taking the action back clears the edge');
  await p.ev(() => { const G = g(); G.act = null; G.turn = 1; G.cur = { w: 'main', c: 1, ty: 'npo', ap: false, obj: null, bid: 1, bw: null }; startAct(1, G.ops[1][0].id, false); render(); });
  await p.ord('E'); await p.cr(0);
  let ks = await p.$$eval('#step .acts [data-a=do],#step li[data-why]', l => l.map(e => e.dataset.k).sort().join());
  ok(ks === (await p.ev(() => behKeys(g().ops[1][0].beh).concat('free').sort().join())) && !/mis|pick|place|door/.test(ks), 'NPO: only the actions of its behaviour, got ' + ks);
  await p.shot('jo3-npo', '#step');
  const acc = f => p.ev('() => { const d = D(), o = g().ops[1]; Object.assign(d, { mode: "' + f[0] + '", as: ' + f[1] + ', ds: ' + (1 - f[1]) + ', res: null }); d.aop = g().ops[' + f[1] + '][0].id; d.dop = g().ops[' + (1 - f[1]) + '][0].id; d.aw.r = {}; d.dw.r = {}; d.cond.van = 0; return [accOf(0).A, accOf(1).A]; }');
  ok((await acc(['shoot', 1])).join() === '1,0' && (await acc(['fight', 1]))[0] === 1 && (await acc(['fight', 0]))[1] === 0, 'Ambush Advantage: Accurate 1 shooting and fighting, not retaliating');
  await acc(['shoot', 1]); await p.ev(() => { S.tab = 'dice'; render(); }); await p.shot('jo3-dice', '#p-dice');
  await p.ev(() => { g().tp = 3; }); ok((await acc(['shoot', 1]))[0] === 0, 'not in the next Turning Point');
  ok((await p.ev(() => { const d = D(), n = g().ops[0].find(o => o.nem); d.mode = 'shoot'; d.as = 1; d.ds = 0; d.dop = n.id; d.aw.r = {}; d.aw.nd = 3; d.sv = 4; const a = [defPlan({}).n, abSv()]; n.w = 1; a.push(defPlan({}).n); d.aw.nd = 4; a.push(abSv()); return a.join(); })) === '4,3,3,4', 'Extra Defence and Armoured');
  /* ---------- outflanking (Joint Ops 02) ---------- */
  p = await open(cfg('njo', { nm: 'jo2' }));
  await p.k('[data-a=start]'); await p.k('[data-a=next]'); await p.k('[data-a=next]');
  ok(await p.dis('[data-a=next]'), 'half must be outflanking'); await p.k('#step [data-a="n:res2"][data-id=a2]'); await p.dep(); ok(!(await p.dis('[data-a=next]')), 'half selected');
  await p.shot('jo2-reserve', '#step');
  await p.ev(() => { g().init = 0; enter('fire'); render(); }); await p.k('#step [data-a=act][data-id=a2]');
  G = await p.g(); ok(!G.act && G.ops[0][1].st === 'X' && G.ops[0][1].res && G.turn === 1, 'outflanking operative is expended in TP 1');
  await p.ev(() => { const G = g(); G.tp = 2; G.init = 0; G.ops[0].forEach(o => (o.st = 'R')); enter('gambit'); render(); });
  await p.shot('jo2-gambit', '#step'); await p.k('[data-a="n:flank"][data-v=l]'); G = await p.g(); ok(G.mv.rm === 3 && G.mv.flank === 'l', 'Outflank removes the nearest marker in player territory');
  await p.ev(() => { g().init = 0; enter('fire'); render(); }); await p.k('#step [data-a=act][data-id=a2]'); G = await p.g(); ok(G.act && !G.ops[0][1].res, 'set up when activated in TP 2');
  ok(!(await p.has(p.act('mis'))), 'mission without a mission action: no button'); await p.shot('jo2-setup', '#step'); await p.k('#step [data-a=unact]'); ok((await p.g()).ops[0][1].res === 1, 'cancel puts it back');
  await p.k('[data-tab=kz]'); await p.k('#kz3d'); await p.waitForTimeout(700); await p.shot('map-jo2', '#p-kz');
  /* ---------- player vs player: Fracture Defences, Territorial Gains, Ambull ---------- */
  p = await open(cfg('nvs', { nv: 'no4', nra: 0, nem: [NM('M'), NM('S', { alg: 'CHAOS' })] }));
  await p.k('[data-a=start]'); G = await el(); ok(G.l === 'BEN · HOLDING' && G.r === 'ANNA · ADVANCING', 'roles decide the side: ' + JSON.stringify(G));
  await p.k('[data-tab=kz]'); await p.k('#kzmap'); await p.waitForTimeout(300); await p.shot('map-no4', '#p-kz');
  await p.ev(() => { const G = g(); G.ops[0][0].res = 1; G.tp = 2; G.init = 0; enter('fire'); render(); });
  await p.k('#step [data-a=act][data-id=a1]'); ok((await p.g()).act.wait === 1 && !(await p.has(p.act('rep'))) && !(await p.has('#step [data-a=order]')), 'reserve: choice first'); await p.shot('no4-choice', '#step');
  await p.k('[data-a="n:resup"]'); G = await p.g(); ok(G.act.acts[0][0] === 'dash' && !G.ops[0][0].res && (await p.has('#step [data-a=order][data-v=E]')), 'set-up counts as a Dash, order still free');
  await p.ord('E'); await p.cr(0); ok(await p.why('chg'), 'no Charge after it'); await p.k('[data-a="n:dem"][data-v="2"]'); await p.k(p.act('mis')); G = await p.g();
  ok(G.act.demR.length === 2 && G.mv.left === (G.act.demR.some(x => x > 2) ? 2 : 3), 'Demolish for 2AP rolls two dice'); await p.shot('no4-act', '#step');
  p = await open(cfg('nvs', { nv: 'no1', nem: [NM('M'), NM('S', { alg: 'CHAOS' })] })); await p.k('[data-a=start]'); await p.k('[data-a=setupwin]'); await p.k('[data-a="n:dz"][data-v="1"]'); ok((await el()).b === 'BEN', 'sides can be assigned');
  await p.ev(() => { g().tp = 2; g().init = 0; enter('fire'); render(); }); await p.k('#step [data-a=act][data-id=a1]'); await p.ord('E'); await p.cr(0); await p.k(p.act('mis')); await p.k('[data-a="n:sec"][data-i="1"]'); ok((await p.g()).mks[1].o === 0, 'Secure marks the objective marker');
  await p.k('#step [data-a=endact]'); await p.k('#step [data-a=endact]'); ok(!(await p.g()).act, 'unused AP: ending is confirmed once'); await p.ev(() => { enter('endtp'); render(); }); ok((await p.g()).nvp[0][1] === 1 && (await p.dis('[data-a=next]')), 'VP from secured markers are entered and have to be confirmed'); await p.k('[data-a="n:vpok"]'); ok(!(await p.dis('[data-a=next]')), 'VP confirmed'); await p.shot('no1-end', '#step');
  p = await open(cfg('nvs', { nv: 'amb2' })); await p.k('[data-a=start]'); await p.k('[data-a=setupwin]'); ok(await p.dis('[data-a=next]'), 'drop zone must be selected'); await p.k('[data-a="n:dz"]'); ok(!(await p.dis('[data-a=next]')), 'drop zone selected');
  await p.ev(() => { g().tp = 2; g().init = 0; enter('fire'); render(); }); await p.k('#step [data-a=act][data-id=a1]'); await p.ord('E'); await p.cr(0); await p.k(p.act('mis')); G = await p.g(); ok(G.nvp[0][1] === 1 && G.dk.intr.pile.length === 4, 'Siphon Power scores and draws an Intruder card');
  await p.off('mis'); G = await p.g(); ok(G.nvp[0][1] === 0 && G.dk.intr.pile.length === 5 && G.mv.siph[0] === 0, 'taken back completely');
  ok(await p.ev(() => { const d = D(), o = g().ops[0].find(x => x.id === 'a1'); o.ammoTP = g().tp; d.as = 0; d.ds = 1; d.aop = 'a1'; d.mode = 'shoot'; d.aw = wpObj(tplOf(0, o).wp.find(w => w[1] === 'R')); diceRoll(); const a = rrRules('a').length; d.cond.sickA = true; return a > 0 && !rrRules('a').length; }), 'Sickening Emissions stops re-rolls');
  p = await open(cfg('njo', { nm: 'jo1', nnpo: [{ k: 'guardian', id: 1 }, { k: 'wych', id: 2 }], nalg: 'AELDARI' }), { viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true });
  await p.k('#setup [data-a=ss-go][data-v="1"]'); await p.shot('m-npo', '[data-ss=p1]'); ok(await p.evaluate(() => document.documentElement.scrollWidth <= innerWidth && ![...document.querySelectorAll('.nadd b,.nr b')].some(e => e.scrollWidth > e.clientWidth + 1 && getComputedStyle(e).display !== 'inline')), 'NPO selection fits a phone');
  /* ---------- active effects: colours, totals, APL limits ---------- */
  p = await open(cfg('pvp')); await toFire(p);
  await p.ev(() => { const G = g(), o = G.ops[0][0]; G.tp = 2; G.used[0].a0 = 1; G.used[1].b0 = 1; G.pch = [{ 'Combat Doctrine': 'Devastator' }, {}]; o.w = 5; o.tok = { poison: 1 }; apeAdd(o, 'stun'); apeAdd(o, 'sgr'); G.init = 0; G.turn = 0; enter('fire'); render(); });
  await p.shot('fx-cards', '#step');
  ok(await p.ev(() => { const G = g(), t = G.turn, L = []; G.turn = 1; G.act = { s: 1, id: G.ops[1][0].id, acts: [], ca: false, bk: {} }; S.tab = 'ops'; render(); for (const q of ['#p-ops']) L.push([...document.querySelectorAll(q + ' .ol:not([open])>summary')].some(e => /APL .1/.test(e.innerText))); G.act = null; G.turn = t; render(); return L.every(x => x); }), 'APL change is visible on the closed line of an operative');
  ok(await p.ev(() => { const o = g().ops[0][0]; return frApl({ s: 0, acts: [] }, o) === 2; }), 'APL is never changed by more than 1');
  ok(await p.ev(() => { const o = g().ops[0][0], n = fxOwn(0, o).concat(fxPloys(0, o)).map(x => x.c + x.n).join('|'); return /CInjured/.test(n) && /RPoison/.test(n) && /WStun\|EStun Grenade/.test(n) && /SCombat Doctrine/.test(n) && /SContagion/.test(n) && !/Nurglings/.test(n); }), 'active effects name their kind of source');
  ok(await p.ev(() => { const o = g().ops[0][0], a = moveNow(0, o, 5), b = moveNow(0, o, 7); return a === 4 && b === 5; }), 'injured Move is never below 4"');
  await p.k('#step [data-a=act][data-id=a1]');
  ok(!(await p.has('.fxb .fxtot')) && (await p.locator('.fxb .fxl').count()) >= 5, 'overview is shown in the activation'); await p.shot('fx-act', '#step');
  await p.k('#step :is(.fc,.ffl) [data-k^="fx|"]'); ok(await p.has('#info .fxtot'), 'totals are behind the Effects button'); await p.k('#info [data-a="f:ape"][data-k=stun]'); ok(!(await p.g()).ops[0][0].ape.stun, 'APL button removes the effect'); await p.k('#info [data-a="f:ape"][data-k=stun]');
  ok((await p.g()).ops[0][0].ape.stun.a === 1, 'and sets it again'); await p.k('#info .ix');
  await p.k('#step [data-a=unact]'); ok(!((await p.g()).pend || []).length, 'cancelled activation takes its question back'); ok((await p.g()).ops[0][0].ape.sgr.a === undefined, 'cancelled activation keeps the APL change');
  await p.k('#step [data-a=act][data-id=a1]'); await p.k('#step [data-a="f:pendx"]'); ok(!(await p.has('#step [data-a=unact]')), 'an answered question cannot be asked again by cancelling'); await p.ord('E'); await p.cr(0); await p.k('#step [data-a=endact]'); await p.k('#step [data-a=endact]');
  ok(!(await p.g()).ops[0][0].ape, 'APL −1 ends with the activation');
  ok(await p.ev(() => { const a = { s: 0, acts: [['fgt', 1]] }; return didAct(a, 'door') && didAct({ s: 0, acts: [['door', 1]] }, 'fgt') && !didAct(a, 'sht'); }), 'Door Fight counts as a Fight action');
  ok((await p.ev(() => ['Severe', 'Injured', 'Cover (Light)', 'Rosarius', 'Plague Bells', 'Null Skull', 'Siege Specialist (Chapter Tactic)', 'Ambush Advantage', 'Contagion'].map(srcOf).join(''))) === 'WCCFEARMS', 'names are matched to the kind of source: ' + (await p.ev(() => ['Severe', 'Injured', 'Cover (Light)', 'Rosarius', 'Plague Bells', 'Null Skull', 'Siege Specialist (Chapter Tactic)', 'Ambush Advantage', 'Contagion'].map(srcOf).join(''))));
  await p.ev(() => { showInfo('src'); }); await p.waitForTimeout(150); await p.shot('fx-legend');
  p = await open(cfg('pvp'), { viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true }); await toFire(p);
  await p.ev(() => { const G = g(), o = G.ops[0][0]; G.tp = 2; G.used[0].a0 = 1; G.used[1].b0 = 1; G.pch = [{ 'Combat Doctrine': 'Devastator' }, {}]; o.w = 5; o.tok = { poison: 1 }; apeAdd(o, 'stun'); G.init = 0; G.turn = 0; enter('fire'); render(); });
  { /* only what is active on the operative: carried equipment, abilities and used up or levelled tokens are no effects */
    const r = await p.ev(() => {
      const o = g().ops[0][0], G = g(), e = document.createElement('div'), all = () => fxOwn(0, o).concat(fxPloys(0, o));
      e.innerHTML = fxPanel(0, o);
      const t = e.querySelector('.fxu').textContent, eq = TD[S.cfg.p[0].team].eq.map(x => x[0]).concat(tplOf(0, o).ab.map(x => x[0]), EQUIP.map(x => x[1]));
      const foe = G.ops[1][0], contagion = x => fxPloys(1, x).concat(fxPloys(0, x)).some(y => y.n === 'Contagion');
      o.tok = {}; const icon = G.ops[1].some(x => x.tpl === 'icon' && !x.inc), free = all().find(x => x.n === 'Contagion'); o.tok = { poison: 1 };
      return { extra: eq.filter(n => all().some(x => x.n === n && n !== 'Stun')), on: /Always on/.test(e.textContent), cond: all().find(x => /Combat Doctrine/.test(x.n)).cond, icon, free: !!free, foe: contagion(foe), t };
    });
    ok(!r.extra.length && !r.on, 'no equipment and no abilities among the effects: ' + r.extra); ok(/6"/.test(r.cond), 'a ploy names its condition: ' + r.cond);
    ok(r.free === r.icon && !r.foe, 'Contagion only on enemies that it can affect: ' + JSON.stringify(r));
  }
  await p.shot('m-fx-cards', '#step'); await p.k('#step [data-a=act][data-id=a1]'); await p.shot('m-fx-act', '#step');
  ok(await p.evaluate(() => document.documentElement.scrollWidth <= innerWidth), 'active effects fit a phone');
  await p.ev(() => { S.tab = 'dice'; const d = D(); d.mode = 'shoot'; d.as = 0; d.ds = 1; d.aop = 'a1'; d.dop = 'b1'; render(); }); await p.shot('m-fx-dice', '#p-dice');
  await p.ev(() => { showInfo('src'); }); await p.waitForTimeout(150); await p.shot('m-fx-legend');
  /* ---------- ploys are fixed: not in the setup, complete in the game, also in old saves with missing or changed ploys ---------- */
  const old = cfg('pvp'); old.p[0].ploys = [{ id: 'keep', n: 'Combat Doctrine', t: 'F', c: 3 }, { id: 'own', n: 'My ploy', t: 'S', c: 1 }]; old.p[1].ploys = [];
  p = await open(old, { viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true });
  const setupPloys = () => p.evaluate(() => /ploy/i.test(document.getElementById('setup').innerText) || !!document.querySelector('#setup [data-a=padd], #setup [data-f=pn]'));
  for (const v of ['gen', 'p0', 'p1']) { await p.ev(`() => { S.stab = '${v}'; SS_OPEN = ${v === 'gen' ? null : +v[1]}; render(); }`); ok(!(await setupPloys()), 'no ploys in the setup: ' + v); if (v === 'p0') await p.shot('m-setup-p0', '#setup'); }
  ok(await p.ev(() => [0, 1].every(i => { const a = S.cfg.p[i].ploys, b = TD[S.cfg.p[i].team].ploys; return a.length === b.length && b.every((x, j) => a[j].n === x[0] && a[j].t === x[1] && a[j].c === 1); })), 'old save: all ploys of the team, official type and cost');
  ok(await p.ev(() => S.cfg.p[0].ploys.find(x => x.n === 'Combat Doctrine').id === 'keep'), 'old save: ploy ids stay');
  await p.ev(() => { setTeam(0, 'custom'); S.tab = 'ploy'; render(); });
  ok(await p.ev(() => !S.cfg.p[0].ploys.length), 'custom team does not inherit the ploys of the team before');
  await p.k('#p-ploy summary'); await p.waitForTimeout(100); await p.k('#p-ploy [data-a=padd][data-t=S]'); await p.locator('#p-ploy [data-f=pn]').first().fill('Own strategy'); await p.shot('m-custom-ploys', '#p-ploy');
  ok(await p.evaluate(() => document.querySelector('#p-ploy details[data-k=pe-0]').open), 'ploy entry stays open while adding');
  await toFire(p).catch(e => bad.push('custom team game: ' + e.message)); ok((await p.ev(() => ployBtns(0, 'S'))).includes('Own strategy'), 'own ploy of a custom team is usable in the game');
  await br.close();
  if (errs.length) bad.push('page errors: ' + [...new Set(errs)].join('; '));
  console.log(bad.length ? 'FAILED\n- ' + bad.join('\n- ') : `OK: ${n} checks, ${steps} steps undone (${size} characters of history)`);
  process.exitCode = bad.length ? 1 : 0;
})().catch(e => { console.log('FAILED ' + e.message.split('\n').slice(0, 3).join(' ') + (/test-flow.cjs:\d+/g[Symbol.match](e.stack || '') || []).slice(0, 3).join(' < ') + (bad.length ? '\n- ' + bad.join('\n- ') : '')); process.exit(1); });

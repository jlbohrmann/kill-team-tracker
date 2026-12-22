#!/usr/bin/env node
/* Scripted check of the game flow: undo/redo, gambits, action limits, ploys, re-rolls, automatic conditions, roll-offs, D3.
   node tools/test-flow.cjs [--file F] [--shots DIR]   (default file: source/artifact.html) */
const { chromium } = require('playwright');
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
  mode, pack: 'ao26', kz: 'volkus', layout: '', crit: 'Secure', mission: 'breach', fr: true, abl: true, secret: false, ok: [true, true], nst: [1, 1], nv: 'strat', nm: 'jo1', nnpo: [{ k: 'guardian' }, { k: 'guardian' }], nem: [null, null],
  npo: [{ id: 'n1', card: 'tb', name: 'Brawler' }, { id: 'n2', card: 'tm', name: 'Marksman' }],
  p: [
    { name: 'Anna', team: 'angel-of-death', custom: '', tacArch: '', tac: '__c', tacCustom: 'T', ct1: 'Hardy', ct2: 'Aggressive', equip: { ammo: 1, mines: 1 }, ploys: [['Combat Doctrine', 'S'], ['And They Shall Know No Fear', 'S'], ['Transhuman Physiology', 'F'], ['Shock Assault', 'F']].map(([a, t], i) => ({ id: 'a' + i, n: a, t, c: 1 })), roster: [op('a1', 'Captain', 'cap', 15, 3), op('a2', 'Sniper', 'es', 12, 3), op('a3', 'Third', 'aiw', 14, 3)] },
    { name: 'Ben', team: 'plague-marines', custom: '', tacArch: '', tac: '__c', tacCustom: 'T', equip: {}, ploys: [['Contagion', 'S'], ['Virulent Poison', 'F'], ['Sickening Resilience', 'F']].map(([a, t], i) => ({ id: 'b' + i, n: a, t, c: 1 })), roster: [op('b1', 'Champion', 'champ', 15, 3), op('b2', 'Fighter', 'fig', 14, 3)] },
  ], ...x,
});
(async () => {
  const br = await chromium.launch(), errs = [];
  const open = async (c, vp) => {
    const ctx = await br.newContext(vp || { viewport: { width: 1200, height: 900 } }), p = await ctx.newPage();
    await p.route(/^https?:/, r => r.abort());
    p.on('pageerror', e => errs.push(e.message));
    await p.addInitScript(s => { if (!localStorage.getItem('kt-tracker-v1')) localStorage.setItem('kt-tracker-v1', JSON.stringify(s)); }, { v: 1, view: 'setup', tab: 'kz', cfg: c, g: null, hist: [], tut: { on: false, i: 0, ex: false } });
    await p.goto('file://' + TMP);
    p.k = async (s, i = 0) => { const l = p.locator(s).nth(i); if (!(await l.count())) throw Error('not found: ' + s); await l.evaluate(e => { if (e.disabled) throw Error('disabled: ' + e.outerHTML.slice(0, 160)); e.click(); }); };
    p.ev = f => p.evaluate(s => window.__ev('(' + s + ')()'), String(f));
    p.g = () => p.ev(() => JSON.parse(JSON.stringify(g())));
    p.dis = s => p.locator(s).first().evaluate(e => e.disabled);
    p.has = async s => (await p.locator(s).count()) > 0;
    p.shot = async (name, sel) => { if (!SHOTS) return; const f = path.join(SHOTS, name + '.png'); if (sel) await p.locator(sel).first().screenshot({ path: f }); else await p.screenshot({ path: f }); };
    p.act = k => `#step [data-a=do][data-k=${k}]`;
    return p;
  };
  const toFire = async p => {
    await p.k('[data-a=start]'); await p.k('[data-a=setupwin][data-s="0"]'); await p.k('[data-a=ss-dz]'); await p.k('[data-a=next]'); await p.k('[data-a=next]'); await p.k('[data-a=next]');
    await p.k('[data-a=rollwin][data-s="0"]'); await p.k('[data-a=next]'); await p.k('[data-a=next]');
  };
  /* ---------- player vs player ---------- */
  let p = await open(cfg('pvp'));
  await p.k('[data-a=start]');
  await p.k('[data-a=setupwin][data-s="0"]'); await p.k('[data-a=setupwin][data-s="0"]');
  ok((await p.g()).setupWin === null, 'tapping the winner again clears the setup roll-off');
  await p.k('[data-a=ro-roll]');
  let G = await p.g();
  ok(G.ro.d[0] !== G.ro.d[1] && G.setupWin === (G.ro.d[0] > G.ro.d[1] ? 0 : 1), 'setup roll-off sets the winner, no ties');
  ok(G.cards[1 - G.setupWin].rr === false, 'loser gains the Re-roll card');
  await p.locator('[data-g=ro][data-s="0"]').selectOption('6'); await p.locator('[data-g=ro][data-s="1"]').selectOption('2');
  ok((await p.g()).setupWin === 0, 'entered dice decide the roll-off');
  await p.shot('rolloff', '#step');
  await p.k('[data-a=ss-dz]'); await p.k('[data-a=next]'); await p.k('[data-a=next]'); await p.k('[data-a=next]');
  ok((await p.g()).step === 'init', 'reached the Initiative step');
  await p.locator('[data-g=ro][data-s="0"]').selectOption('4'); await p.locator('[data-g=ro][data-s="1"]').selectOption('4');
  G = await p.g(); ok(G.rollWin === 1 && G.rollTie, 'tie: the player without the initiative wins');
  await p.k('[data-a=ro-card][data-s="1"][data-k=rr]'); G = await p.g(); ok(G.cards[1].rr === true && G.ro.d[1] >= 1, 'Re-roll card is used');
  await p.shot('initiative', '#step');
  await p.k('[data-a=rollwin][data-s="0"]'); if ((await p.g()).rollWin !== 0) await p.k('[data-a=rollwin][data-s="0"]');
  await p.k('[data-a=next]'); await p.k('[data-a=next]');
  /* gambits */
  ok(await p.dis('[data-a=next]'), 'Gambit step cannot be skipped');
  ok(await p.dis('[data-a=gb-pass]'), 'no pass before the Primary Op');
  ok(!(await p.has('#step details.ply')), 'no expandable rule boxes in the Gambit step');
  await p.k('#step [data-a=peek]'); await p.k('#step [data-a=prim][data-k=c]');
  G = await p.g(); ok(G.gb.t === 1 && G.prim[0] === 'c', 'Primary Op counts as a gambit, turn passes');
  await p.k('#step [data-a=peek][data-s="1"]'); await p.k('#step [data-a=prim][data-s="1"][data-k=k]');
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
  ok((await p.locator('#step .fc .hp').count()) === 5 && (await p.locator('#step .fc .osym').count()) === 5, 'five cards with health bar and order symbol');
  await p.shot('pick', '#step');
  await p.k('#step [data-a=act][data-id=a1]'); await p.k('#step [data-a=unact]');
  ok((await p.g()).act === null && (await p.g()).ops[0][0].st === 'R', 'activation can be cancelled');
  await p.k('#step [data-a=act][data-id=a1]');
  ok(await p.dis(p.act('chg')) && await p.dis(p.act('sht')), 'Conceal: no Charge, no Shoot');
  await p.k('#step [data-a=order][data-v=E]');
  ok(!(await p.dis(p.act('chg'))), 'Engage: Charge possible');
  const pairs = { rep: ['fb', 'chg'], dash: ['chg'], fb: ['rep', 'chg'], chg: ['rep', 'dash', 'fb'], pick: ['place'] };
  for (const [k, x] of Object.entries(pairs)) {
    await p.k(p.act(k));
    const off = await p.$$eval('#step [data-a=do]:disabled', l => l.map(e => [e.dataset.k, e.title]).filter(e => !/AP$/.test(e[1])).map(e => e[0]).sort().join());
    ok(off === [...x].sort().join(), `${k} excludes ${x}, got ${off}`);
    if (k === 'fb') await p.shot('actions', '#step');
    ok(await p.dis('#step [data-a=order][data-v=C]'), 'order fixed after an action');
    await p.k(`#step .acts [data-a=undoact][data-k=${k}]`);
  }
  ok((await p.g()).act.acts.length === 0, 'performed actions can be tapped off');
  /* reactions */
  ok(await p.has('#step .react [data-id=b2]') && !(await p.has('#step .react [data-id=b1]')), 'reaction box: only ploys that fit');
  ok(await p.has('#step [data-a=ploy][data-id=a3]') && !(await p.has('#step [data-a=ploy][data-id=a2]')), 'own ploys: only ploys that fit');
  /* dice */
  await p.k(p.act('sht'));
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
  await p.ev(() => { const G = g(); G.cp = [0, 0]; G.eq[0].ammo = 0; delete G.used[0].a0; render(); });
  ok(await p.dis('#p-dice .die[data-g=a]:not(.rr):not(.auto)'), 'no rule available: dice cannot be selected');
  await p.k('[data-a=d-clear]');
  /* automatic conditions */
  for (let i = 0; i < 8; i++) await p.k('#step [data-a=w][data-id=b1][data-d="-1"]');
  await p.k('[data-a=d-mode][data-v=fight]'); await p.locator('[data-df=dop]').selectOption('b1');
  ok(await p.locator('[data-df="cond.injD"]').evaluate(e => e.checked && e.disabled), 'injured is ticked automatically');
  for (let i = 0; i < 2; i++) await p.k('#step [data-a=w][data-id=b1][data-d="1"]');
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
  await p.k('#step [data-a=act][data-id=a2]'); ok(!(await p.dis(p.act('sht'))), 'Silent weapon: Shoot with a Conceal order');
  await p.k(p.act('rep')); ok(await p.dis(p.act('sht')), 'Heavy (Dash only): no Shoot after Reposition');
  await p.k('#step .acts [data-a=undoact][data-k=rep]'); await p.k(p.act('dash')); ok(!(await p.dis(p.act('sht'))), 'but after Dash');
  await p.k(p.act('sht')); await p.k('[data-a=d-roll]'); ok(await p.dis(p.act('rep')), 'and no Reposition after shooting it');
  /* long game: storage stays small */
  const big = await p.ev(() => { for (let i = 0; i < 1500; i++) { push(); const o = g().ops[i % 2][i % 2]; o.w = 1 + (i % 9); log(o.name + ' step ' + i); } save(); return JSON.stringify(JSON.parse(localStorage.getItem('kt-tracker-v1')).hist).length; });
  ok(big < 1500000, 'history of 1500 steps: ' + big + ' characters');
  /* ---------- joint ops ---------- */
  p = await open(cfg('pve'), { viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, hasTouch: true, isMobile: true });
  await p.k('[data-a=start]'); await p.k('[data-a=next]'); await p.k('[data-a=next]'); await p.k('[data-a=next]');
  await p.k('[data-a=ro-roll]'); if ((await p.g()).init !== 1) await p.k('[data-a=rollwin][data-s="1"]');
  await p.k('[data-a=next]'); await p.k('[data-a=next]');
  ok((await p.g()).gb.t === 0, 'NPOs pass by themselves'); await p.k('[data-a=gb-pass]'); ok((await p.g()).gb.end, 'pass ends the step against NPOs');
  await p.k('[data-a=next]'); await p.shot('m-pick');
  await p.k('#step [data-a=act]');
  ok(await p.has('#step .react [data-id=a2]') && !(await p.has('#step .react [data-id=a3]')), 'NPO active: only reactions of the player');
  await p.evaluate(() => document.querySelector('.react').scrollIntoView({ block: 'center' })); await p.waitForTimeout(150);
  ok(!(await p.locator('#ban').evaluate(e => e.hidden)), 'status line visible after scrolling');
  await p.shot('m-react');
  ok(await p.evaluate(() => document.documentElement.scrollWidth <= innerWidth), 'no sideways scrolling on a phone');
  await p.evaluate(() => scrollTo(0, 0)); await p.waitForTimeout(150); ok(await p.locator('#ban').evaluate(e => e.hidden), 'status line hidden at the top'); await p.shot('m-top');
  /* ---------- nemesis: D3 ---------- */
  p = await open(cfg('njo', { nm: 'jo2' }));
  await p.k('[data-a=start]');
  await p.ev(() => { const G = g(); G.tp = 2; G.init = 0; enter('gambit'); render(); });
  await p.k('[data-a=gb-pass]'); G = await p.g(); ok(G.gb.t === 1, 'NPO gambit is due in TP 2');
  const pool = G.pool; await p.shot('npo-gambit', '#step'); await p.k('[data-a=d3][data-k=gam][data-v="3"]'); G = await p.g();
  ok(G.pool === pool + 3 && G.gb.t === 0, 'entered D3 goes into the pool');
  await br.close();
  if (errs.length) bad.push('page errors: ' + [...new Set(errs)].join('; '));
  console.log(bad.length ? 'FAILED\n- ' + bad.join('\n- ') : `OK: ${n} checks, ${steps} steps undone (${size} characters of history)`);
  process.exitCode = bad.length ? 1 : 0;
})().catch(e => { console.log('FAILED ' + e.message.split('\n').slice(0, 3).join(' ') + (bad.length ? '\n- ' + bad.join('\n- ') : '')); process.exit(1); });

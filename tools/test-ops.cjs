#!/usr/bin/env node
/* Plays the Crit Ops and Tac Ops (src/rules/ops.js, src/ui/ops.js) with the buttons of the app and compares the VP with values worked out by hand
   from the official texts; also the choices of the Ready step and Gambit step, taking back, secrecy of the Tac Op, initiative cards and the confirmations.
   node tools/test-ops.cjs [--file F] [--only TEXT] [--shots DIR]   (default file: source/artifact.html) */
const { browser } = require('./browser.cjs');
const path = require('path'),
  fs = require('fs'),
  os = require('os');
const arg = (n, d) => { const i = process.argv.indexOf('--' + n); return i < 0 ? d : process.argv[i + 1]; };
const FILE = path.resolve(arg('file', path.join(__dirname, '..', 'source', 'artifact.html'))), SHOTS = arg('shots'), ONLY = arg('only', '').toLowerCase();
const HOOK = 'function save() {', page0 = fs.readFileSync(FILE, 'utf8');
if (page0.split(HOOK).length !== 2) throw Error('hook place not found');
const TMP = path.join(fs.mkdtempSync(path.join(os.tmpdir(), 'ktops-')), 'page.html');
fs.writeFileSync(TMP, page0.replace(HOOK, () => 'window.__ev = s => eval(s);\n' + HOOK));
let n = 0, now = '';
const bad = [], used = new Set();
const ok = (c, m) => { n++; if (!c) bad.push(now + ': ' + m); };
const same = (a, b, m) => ok(JSON.stringify(a) === JSON.stringify(b), `${m}: ${JSON.stringify(a)} instead of ${JSON.stringify(b)}`);
const player = (name, l, team, ops, tac, equip) => ({ name, team, custom: '', tacArch: '', tac, tacCustom: '', ct1: 'Hardy', ct2: 'Durable', equip: equip || {}, ploys: [], roster: ops.map((tpl, i) => ({ id: l + (i + 1), name: l.toUpperCase() + (i + 1), tpl })) });
/* helpers inside the page: every change goes through a visible button */
const HELP = () => {
  const $$ = s => [...document.querySelectorAll('#step ' + s)];
  const T = {};
  T.err = m => { throw Error(m + ' | ' + document.getElementById('step').textContent.replace(/\s+/g, ' ').slice(0, 500)); };
  T.k = s => { const e = $$(s)[0]; if (!e) T.err('not found: ' + s); if (e.disabled) T.err('disabled: ' + s); e.click(); };
  T.has = s => $$(s).length > 0;
  T.op = id => g().ops.flat().find(o => o.id === id);
  T.game = (cfg, dzo) => { S.cfg = cfg; cfg.p.forEach(x => x.roster.forEach(o => { const t = TD[x.team].ops.find(y => y.k === o.tpl); o.w = t.w; o.apl = t.apl; })); [0, 1].forEach(ploySync); startGame(); Object.assign(g(), { setupWin: 0, dzo: dzo == null ? 0 : dzo, init: 0, tp: 1, prim: ['c', 'c'] }); render(); };
  T.step = (st, tp) => { const G = g(); if (tp) G.tp = tp; G.init = 0; G.act = null; G.pend = []; if (st === 'fire') G.ops.flat().forEach(o => { if (!o.inc) { o.st = 'R'; o.ca = false; } }); enter(st); if (st !== 'init') G.init = 0; flowRender(); };
  /* one mission action; x = {m: marker, v: choice, order, cr, keep: do not end the activation} */
  T.start = (id, x = {}) => { const s = +(id[0] === 'b'); g().turn = s; T.op(id).st = 'R'; render(); T.k(`[data-a=act][data-id=${id}]`); T.k(`[data-a=order][data-v=${x.order || 'C'}]`); T.k(`.crq [data-v="${x.cr || 0}"]`); };
  /* the same while counteracting: everybody else of the player is expended */
  T.counter = id => { const s = +(id[0] === 'b'); g().ops[s].forEach(o => { o.st = 'X'; o.order = 'E'; o.ca = false; }); g().turn = s; render(); T.k(`[data-a=ca][data-id=${id}]`); T.k('.crq [data-v="0"]'); };
  T.why = k => { const e = $$(`li[data-why][data-k="op:${k}"]`)[0]; return e ? e.dataset.why : T.has(`[data-a="o:act"][data-k="${k}"]`) ? '' : 'not listed'; };
  T.pick = (k, x = {}) => {
    if (!T.has(`[data-a="o:act"][data-k="${k}"]`) && T.has('[data-a="o:tac"]')) T.k('[data-a="o:tac"]');
    T.k(`[data-a="o:act"][data-k="${k}"]`);
    if (x.m != null) T.k(`[data-a="o:mk"][data-v="${x.m}"]`);
    if (g().act.opp) T.k(x.v != null ? `[data-a="o:v"][data-v="${x.v}"]` : '[data-a="o:v"]');
  };
  T.stop = () => { while (g().act) T.k('[data-a=endact]'); };
  T.act = (id, k, x = {}) => { T.start(id, x); T.pick(k, x); if (!x.keep) T.stop(); };
  T.kill = id => { const o = T.op(id); push(); o.w = 0; o.inc = true; flowRender(); };
  /* answers of the end of the Turning Point: object key -> value; returns [Crit VP, Tac VP] per player */
  T.end = (A, tp) => {
    T.step('endtp', tp);
    let i = 0;
    const seen = {};
    while (opQOpen()) {
      const q = opQOpen();
      if (++i > 40) T.err('endless questions');
      if (!(q.k in A)) T.err('unexpected question ' + q.k);
      seen[q.k] = 1;
      if (q.multi) { A[q.k].forEach(j => T.k(`[data-a="o:mul"][data-v="${q.o[j][0]}"]`)); T.k('[data-a="o:q"][data-m]'); }
      else T.k(`[data-a="o:q"][data-k="${q.k}"][data-v="${A[q.k]}"]`);
    }
    const miss = Object.keys(A).filter(k => !seen[k]);
    if (miss.length) T.err('question not asked: ' + miss);
    return T.vp();
  };
  T.vp = () => [0, 1].map(s => [g().vp.c[s][g().tp - 1], g().vp.t[s][g().tp - 1]]);
  /* both confirm and go on */
  T.next = () => { [0, 1].forEach(s => T.k(`[data-a="o:ok"][data-s="${s}"]`)); T.k('[data-a=next]'); };
  T.gam = (...ids) => { const s = gbG().t; T.k(T.has('[data-a="o:gam"][data-v="?"]') ? '[data-a="o:gam"][data-v="?"]' : '[data-a="o:gam"]'); if (T.has('[data-a="o:gam"][data-v="1"]')) T.k('[data-a="o:gam"][data-v="1"]'); ids.forEach(id => T.k(`[data-a="o:gsel"][data-id=${id}]`)); return s; };
  window.T = T;
};
(async () => {
  const br = await browser.launch(), errs = [];
  const mk = async () => {
    const p = await (await br.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: SHOTS ? 2 : 1 })).newPage();
    p.setDefaultTimeout(5000);
    p.setDefaultNavigationTimeout(30000); // loading takes longer when other tests run beside it
    await p.route(/^https?:/, r => r.abort());
    p.on('pageerror', e => errs.push(now + ': ' + e.message));
    await p.goto('file://' + TMP);
    p.ev = (f, x) => p.evaluate(([s, x]) => window.__ev('(' + s + ')')(x), [String(f), x]);
    await p.ev(HELP);
    /* T.method(args) */
    p.T = (m, ...a) => p.ev(([m, a]) => window.T[m](...a), [m, a]);
    p.shot = async f => { if (SHOTS) await p.locator('#step').screenshot({ path: path.join(SHOTS, f + '.png') }); };
    p.text = () => p.locator('#step').innerText();
    return p;
  };
  const p = await mk();
  const AOD = ['cap', 'aig', 'iw', 'hig', 'es', 'ig'], PMO = ['champ', 'war', 'icon', 'hg', 'bomb', 'fight'];
  /* a map of the pack and sides on which marker 0 is Anna's, 1 is in the centre and 2 is Ben's */
  const game = async (pack, crit, ta, tb, x = {}) => {
    now = [pack, crit, ta, tb].filter(Boolean).join(' / ');
    [crit, ta, tb].forEach(k => k && used.add(k));
    await p.T('game', {
      mode: 'pvp', pack, kz: 'volkus', layout: pack === 'ao26' ? 'ao26-volkus-5' : pack === 'ao24' ? 'ao24-volkus-1' : 'ao25-volkus-1', crit, mission: 'breach', ok: [true, true], nst: [1, 1], nv: 'strat', nm: 'jo1', nnpo: [], nem: [null, null], npo: [],
      p: [player('Anna', 'a', x.team || 'angel-of-death', x.ops || AOD, ta || '', x.equip), player('Ben', 'b', x.team2 || 'plague-marines', x.ops2 || PMO, tb || '', x.equip2)],
    }, pack === 'ao26' ? 1 : 0);
    if (pack === 'ao24') ok(await p.ev(() => [1, 2, 3, 4, 5, 6].some(i => [0, 1].some(v => { S.cfg.layout = 'ao24-volkus-' + i; g().dzo = v; return opMkOwn(0) === 0 && opMkOwn(1) === 2; }))), 'a map with Anna, centre, Ben'), await p.ev(() => render());
  };
  const ctl = (...l) => Object.fromEntries(l.map((v, i) => ['ctl' + i, v]).filter(x => x[1] != null));
  const crits = {
    async Secure() {
      await game('ao26', 'Secure');
      same(await p.ev(() => [0, 1, 2].map(opMkName)), ['Objective 1 (Anna’s)', 'Objective 2 (centre)', 'Objective 3 (Ben’s)'], 'names of the markers');
      await p.T('step', 'fire', 1); await p.T('start', 'a1'); same(await p.T('why', 'Secure'), 'not during the first Turning Point', 'TP 1');
      await p.T('stop'); await p.T('step', 'fire', 2); await p.T('start', 'a1', { cr: 1 }); same(await p.T('why', 'Secure'), 'an enemy operative is within control range', 'control range');
      ok(!(await p.T('has', '[data-a=do][data-k=mis]')), 'no general mission action'); await p.T('stop');
      await p.T('act', 'a1', 'Secure', { m: 0 }); await p.T('act', 'a2', 'Secure', { m: 1 }); await p.T('act', 'b1', 'Secure', { m: 2 }); await p.T('act', 'b2', 'Secure', { m: 1, keep: 1 });
      same(await p.ev(() => mksTxt(1)), 'secured by Ben', 'map'); await p.shot('action');
      await p.T('k', '[data-a=undoact]'); same(await p.ev(() => mksTxt(1)), 'secured by Anna', 'action taken back'); await p.T('stop');
      same(await p.T('end', {}, 2), [[2, 0], [1, 0]], 'VP TP 2'); await p.shot('confirm'); await p.T('next');
      ok(await p.ev(() => g().step === 'init' && g().tp === 3), 'goes on after both confirmed');
    },
    async Loot() {
      await game('ao25', 'Loot'); await p.T('step', 'fire', 2);
      await p.T('act', 'a1', 'Loot', { m: 0 }); await p.T('act', 'a2', 'Loot', { m: 1 }); same(await p.T('vp'), [[2, 0], [0, 0]], 'VP at once');
      await p.T('act', 'a3', 'Loot', { m: 2 }); same(await p.T('vp'), [[2, 0], [0, 0]], 'no more than 2 per TP');
      await p.T('start', 'b1'); same(await p.T('why', 'Loot'), 'already looted in this Turning Point', 'each marker once');
      await p.ev(() => undo()); await p.T('step', 'fire', 3); await p.T('act', 'b1', 'Loot', { m: 0 }); same(await p.T('vp'), [[0, 0], [1, 0]], 'again in the next TP');
    },
    async Transmission() {
      await game('prelim', 'Transmission'); await p.T('step', 'fire', 2); await p.T('act', 'a1', 'Initiate Transmission', { m: 0 }); await p.T('act', 'b1', 'Initiate Transmission', { m: 2 }); await p.T('act', 'a2', 'Initiate Transmission', { m: 1 });
      same(await p.T('end', ctl(0, 0, 1), 2), [[2, 0], [1, 0]], 'VP');
      await p.T('k', '[data-a="o:qx"][data-k=ctl1]'); await p.T('k', '[data-a="o:q"][data-k=ctl1][data-v="2"]'); same(await p.T('vp'), [[1, 0], [1, 0]], 'answer changed');
      await p.T('next'); same(await p.T('end', {}, 3), [[0, 0], [0, 0]], 'only until the next TP');
    },
    async 'Align Data-Spirits'() {
      await game('ao26', 'Align Data-Spirits'); await p.T('step', 'ready', 2); ok(await p.T('has', '[data-a=next][disabled]'), 'Ready step waits');
      for (const v of [0, 1, 1]) await p.T('k', `[data-a="o:rd"][data-v="${v}"]`);
      ok(!(await p.T('has', '[data-a=next][disabled]')), 'then it goes on'); await p.T('step', 'fire', 2);
      await p.T('act', 'a1', 'Convert Data-Spirit', { m: 1 }); same(await p.ev(() => opAlign(1, 2)), null, 'not aligned any more'); await p.T('act', 'a2', 'Convert Data-Spirit', { m: 1 }); same(await p.ev(() => opAlign(1, 2)), 0, 'then aligned to Anna');
      same(await p.T('end', {}, 2), [[2, 0], [1, 0]], 'VP');
    },
    async 'Sacred Ground'() {
      await game('ao26', 'Sacred Ground'); same(await p.T('end', {}, 1), [[0, 0], [0, 0]], 'nothing in TP 1'); await p.T('next');
      same(await p.T('end', ctl(0, 0, 1), 2), [[2, 0], [1, 0]], 'consecrated and controlled'); await p.T('next'); await p.T('step', 'fire', 3);
      await p.T('act', 'b1', 'Desecrate', { m: 1, v: 0 }); same(await p.T('vp'), [[0, 0], [1, 0]], 'Desecrate');
      same(await p.T('end', ctl(0, 1, 0), 3), [[1, 0], [2, 0]], 'a marker of the opponent stays consecrated');
    },
    async 'Key Extraction'() {
      await game('ao26', 'Key Extraction'); await p.T('step', 'fire', 2); await p.T('act', 'a1', 'Extract Key', { keep: 1 }); same(await p.T('vp'), [[1, 0], [0, 0]], 'action'); ok(await p.T('has', 'li[data-why][data-k=dash]'), 'no Dash with the key'); await p.T('stop');
      await p.T('start', 'a2'); same(await p.T('why', 'Extract Key'), 'already performed in this battle', 'once'); await p.T('stop');
      same(await p.T('end', ctl(0, 0, 1), 2), [[2, 0], [0, 0]], 'TP 2'); await p.T('next');
      same(await p.T('end', { ...ctl(0, 2, 1), key0: 2, key1: 1 }, 4), [[2, 0], [1, 0]], 'end of the battle');
    },
    async 'Signal Pulse'() {
      await game('ao26', 'Signal Pulse'); await p.T('step', 'fire', 2); await p.T('act', 'a1', 'Direct Signal', { m: 1, v: 3 }); same(await p.T('vp'), [[2, 0], [0, 0]], 'three markers'); await p.T('act', 'b1', 'Direct Signal', { m: 2, v: 1 }); same(await p.T('vp'), [[2, 0], [0, 0]], 'one marker');
      await p.T('start', 'a2'); same(await p.T('why', 'Direct Signal'), 'already performed in this Turning Point', 'once per TP'); await p.T('stop');
      same(await p.T('end', { ctl1: 1, ctl2: 1 }, 2), [[2, 0], [1, 0]], 'VP');
    },
    async 'Unlock Archeotech'() {
      await game('ao26', 'Unlock Archeotech'); await p.T('step', 'fire', 2); await p.T('act', 'a1', 'Input Code', { v: 'e' }); await p.T('act', 'b1', 'Input Code', { v: 'c' }); same(await p.T('vp'), [[2, 0], [1, 0]], 'actions');
      same(await p.T('end', ctl(0, 1, 1), 2), [[2, 0], [2, 0]], 'majority'); await p.T('next'); same(await p.T('end', ctl(0, 1, 0), 4), [[4, 0], [2, 0]], 'end of the battle');
    },
    async 'Sequence Code'() {
      await game('ao26', 'Sequence Code');
      for (const [tp, l, c] of [[2, [1, 4, 6], [0, 0, 1]], [3, [5, 2, 3], [0, 1, 1]], [4, [5, 1, 4], [0, 1, 1]]]) {
        await p.T('step', 'ready', tp); for (const v of l) await p.T('k', `[data-a="o:rd"][data-v="${v}"]`);
        if (tp === 2) same(await p.ev(() => opCode(2)), [1, 6, 4], 'Anna first, then Ben, then Anna on the centre');
        const v = await p.T('end', ctl(...c), tp); if (tp < 4) { same(v, [[0, 0], [0, 0]], 'no VP before the end'); await p.T('next'); }
        else same([v, await p.ev(() => [opSeq(0, 4), opSeq(1, 4)])], [[[2, 0], [4, 0]], [[1, 5, 5, 6], [1, 2, 3, 4, 4]]], 'longest run');
      }
    },
    async Orb() {
      await game('ao25', 'Orb'); await p.T('step', 'fire', 2); same(await p.T('end', ctl(0, 0, 1), 2), [[1, 0], [1, 0]], 'orb in the centre'); await p.T('next'); await p.T('step', 'fire', 3); await p.T('act', 'a1', 'Move Orb', { v: 2 });
      same(await p.T('end', ctl(0, 0, 1), 3), [[2, 0], [0, 0]], 'orb moved'); await p.T('next'); await p.T('step', 'fire', 4); await p.T('start', 'b1'); await p.T('k', '[data-a="o:act"]');
      same(await p.ev(() => [...document.querySelectorAll('#step [data-a="o:v"]')].map(e => e.dataset.v)), ['1'], 'from a player objective only back to the centre');
    },
    async 'Stake Claim'() {
      await game('ao25', 'Stake Claim'); await p.T('step', 'gambit', 2); ok(!(await p.T('has', '[data-a=gb-pass]')), 'claims come first'); await p.shot('claim');
      for (const v of ['0', 'ctl', '1', 'free']) await p.T('k', `[data-a="o:claim"][data-v="${v}"]`);
      ok(await p.T('has', '[data-a=gb-pass]'), 'then the gambits');
      same(await p.T('end', { ...ctl(0, 2, 1), 'con0|1': 0 }, 2), [[1, 0], [1, 0]], 'both claims true'); await p.T('next');
      await p.T('step', 'gambit', 3); ok(!(await p.T('has', '[data-a="o:claim"][data-v="0"]')), 'each marker once');
      for (const v of ['1', 'free', '0', 'ctl']) await p.T('k', `[data-a="o:claim"][data-v="${v}"]`);
      same(await p.T('end', ctl(0, 1, 1), 3), [[0, 0], [1, 0]], 'enemy control means contested');
    },
    async 'Energy Cells'() {
      await game('ao25', 'Energy Cells'); await p.T('step', 'fire', 2); await p.T('start', 'b2'); same(await p.T('why', 'Pick up objective marker'), (await p.ev(() => actCtx(g().act, actOp()).apl)) < 3 ? 'not enough AP' : '', '3AP in TP 2'); await p.T('stop');
      await p.T('step', 'fire', 3); await p.T('act', 'a1', 'Pick up objective marker', { m: 0, keep: 1 }); same(await p.ev(() => actAP()), 2, '2AP in TP 3'); ok(await p.ev(() => actOp().tok.carry), 'carries it'); await p.T('k', '[data-a=undoact]'); ok(await p.ev(() => !actOp().tok.carry), 'taken back'); await p.T('stop');
      same(await p.T('end', { ...ctl(0, 0, 1), cell0: 2, cell1: 0 }, 4), [[3, 0], [0, 0]], 'end');
    },
    async Download() {
      await game('ao25', 'Download'); await p.T('step', 'fire', 2); await p.T('start', 'a1'); same(await p.T('why', 'Download'), 'from Turning Point 3', 'TP 2'); await p.T('stop'); await p.T('step', 'fire', 3); await p.T('start', 'a1'); await p.T('k', '[data-a="o:act"]');
      ok(!(await p.T('has', '[data-a="o:mk"][data-v="0"]')), 'not the own marker'); await p.T('k', '[data-a="o:mk"][data-v="1"]'); await p.T('stop'); same(await p.T('end', { ctl0: 0, ctl2: 1 }, 3), [[1, 0], [0, 0]], 'TP 3'); await p.T('next');
      await p.T('step', 'fire', 4); await p.T('act', 'b1', 'Download', { m: 0 }); same(await p.T('end', { ctl2: 1 }, 4), [[0, 0], [3, 0]], 'TP 4');
    },
    async Data() {
      await game('ao25', 'Data'); await p.T('step', 'fire', 2); await p.T('act', 'a1', 'Compile Data', { m: 0 }); await p.T('act', 'a2', 'Compile Data', { m: 1 }); await p.T('act', 'b1', 'Compile Data', { m: 2 }); same(await p.T('end', {}, 2), [[1, 0], [0, 0]], 'more actions'); await p.T('next');
      await p.T('step', 'fire', 3); await p.T('act', 'b1', 'Compile Data', { m: 1 }); await p.T('start', 'b2'); same(await p.T('why', 'Send Data'), 'from Turning Point 4', 'send'); await p.T('stop'); await p.T('step', 'fire', 4); await p.T('act', 'b2', 'Send Data', { m: 1 }); same(await p.T('end', {}, 4), [[0, 0], [2, 0]], 'points sent');
    },
    async Reboot() {
      await game('ao25', 'Reboot'); await p.T('step', 'gambit', 2); await p.T('k', '[data-a="o:inert"][data-s="0"][data-v="0"]'); await p.T('k', '[data-a="o:inert"][data-s="1"][data-v="2"]'); same(await p.ev(() => opInert(2)), 1, 'the one that nobody selected'); await p.shot('gambit-reboot');
      await p.T('k', '[data-a="o:startx"]'); await p.T('k', '[data-a="o:inert"][data-s="0"][data-v="2"]'); await p.T('k', '[data-a="o:inert"][data-s="1"][data-v="2"]'); same(await p.ev(() => opInert(2)), 2, 'both selected the same');
      same(await p.T('end', ctl(0, 0), 2), [[2, 0], [0, 0]], 'inert marker does not count'); await p.T('step', 'fire', 2); await p.T('act', 'b1', 'Reboot', { m: 2 }); same(await p.T('end', ctl(0, 0, 1), 2), [[2, 0], [1, 0]], 'after Reboot');
    },
  };
  /* Tac Ops: Anna has the one named, the Crit Op is Loot (no questions) */
  const tac = (pack, name, f) => async () => { await game(pack, 'Loot', name, ''); await f(); };
  const vt = async (A, tp) => (await p.T('end', A, tp))[0][1];
  const rev = () => p.ev(() => g().tacRev[0]);
  const tacs = {
    Sabotage: tac('ao26', 'Sabotage', async () => {
      await p.T('step', 'fire', 2); await p.T('start', 'a1'); ok(!/Sabotage/.test(await p.text()), 'the secret Tac Op is not shown'); await p.T('k', '[data-a="o:tac"]'); await p.shot('tac-secret'); await p.T('k', '[data-a="o:back"]'); ok(!(await rev()), 'looking does not reveal it');
      await p.T('pick', 'Sabotage'); ok(await rev(), 'the action reveals it'); await p.T('stop'); await p.T('act', 'a2', 'Sabotage'); await p.T('start', 'a3'); same(await p.T('why', 'Sabotage'), 'already performed twice', 'twice'); await p.T('stop');
      same(await vt({ 'sab0|0': 1, 'sab0|1': 0 }, 2), 1, 'VP');
    }),
    'Place Devices': tac('ao26', 'Place Devices', async () => { await p.T('step', 'fire', 2); await p.T('act', 'a1', 'Place Device'); same(await vt({ dev0: 1 }, 2), 1, 'VP'); }),
    'Place Devices while counteracting': tac('ao26', 'Place Devices', async () => {
      await p.T('step', 'fire', 2); await p.T('counter', 'a1'); await p.T('pick', 'Place Device'); ok(await rev(), 'the action reveals it'); await p.T('stop'); same(await p.ev(() => [!!g().act, T.op('a1').ca]), [false, true], 'the counteraction is over'); same(await vt({ dev0: 1 }, 2), 1, 'VP');
    }),
    'Intercept Enemy Plans': tac('ao26', 'Intercept Enemy Plans', async () => {
      await p.T('step', 'fire', 2); await p.T('act', 'a1', 'Intercept Enemy Plans', { v: 'b1' }); await p.T('start', 'a2'); await p.T('k', '[data-a="o:act"][data-k="Intercept Enemy Plans"]'); ok(!(await p.T('has', '[data-a="o:v"][data-v=b1]')), 'not the same one twice'); await p.T('k', '[data-a="o:v"][data-v=b2]'); await p.T('stop');
      same(await vt({ plan0: 2 }, 2), 2, 'VP'); await p.T('next'); ok(await p.ev(() => !g().ops[0].some(o => o.tok.carry)), 'the markers are removed');
    }),
    'Scout Ahead': tac('ao26', 'Scout Ahead', async () => {
      await p.T('step', 'gambit', 1); await p.T('k', '[data-a="o:gam"]'); ok(/not possible now/.test(await p.text()), 'not in TP 1'); await p.T('k', '[data-a="o:gamx"]');
      await p.T('step', 'gambit', 2); await p.T('gam', 'a1', 'a2', 'a3'); ok(await p.ev(() => gbG().op.st === 'opp' && gbG().t === 0), 'then the opponent'); await p.shot('scouts'); await p.T('k', '[data-a="o:gsel"][data-id=a2]'); await p.T('k', '[data-a="o:gsel"][data-id=a3]'); ok(await p.ev(() => gbG().t === 1), 'then the turn passes'); await p.shot('scouts-done');
      same(await vt({ sc0: 1, sd0: 2 }, 2), 2, 'no more than 2VP');
    }),
    'Flare Signal': tac('ao26', 'Flare Signal', async () => { await p.T('step', 'gambit', 2); await p.T('gam'); await p.T('step', 'fire', 2); for (const i of [1, 2]) await p.T('act', 'a' + i, 'Flare'); await p.T('start', 'a3'); same(await p.T('why', 'Flare'), 'no flare marker left that is not fired', 'two markers'); await p.T('stop'); same(await vt({}, 2), 2, 'VP'); }),
    'Scan Enemy Position': tac('ao26', 'Scan Enemy Position', async () => {
      await p.T('step', 'fire', 2); await p.T('act', 'a1', 'Scan Enemies', { v: 5 }); await p.T('act', 'a2', 'Scan Enemies', { v: 3 }); same(await vt({ scan0: [] }, 2), 0, 'nothing removed'); await p.T('next');
      await p.T('step', 'fire', 3); await p.T('act', 'a1', 'Scan Enemies', { v: 4 }); same(await vt({ scan0: [1, 2] }, 3), 1, '7 points'); await p.T('next'); await p.T('step', 'fire', 4); await p.T('act', 'a1', 'Scan Enemies', { v: 3 }); same(await vt({ scan0: [0, 1] }, 4), 2, '8 points, the removed ones are gone');
    }),
    Seekers: tac('ao26', 'Seekers', async () => { await p.T('step', 'gambit', 2); await p.T('gam', 'a1', 'a2', 'a3', 'a1', 'a2'); same(await vt({ seek0: 2 }, 2), 2, 'VP'); }),
    'Secure Perimeter': tac('ao26', 'Secure Perimeter', async () => { await p.T('step', 'gambit', 2); await p.T('gam'); same(await vt({ per0: 0, line0: 1 }, 2), 2, 'both'); await p.T('next'); same(await vt({ per0: 1, line0: 0 }, 3), 0, 'none'); }),
    Ritual: tac('ao26', 'Ritual', async () => { await p.T('step', 'gambit', 3); await p.T('k', '[data-a="o:gam"]'); ok(/only in the second/.test(await p.text()), 'only in TP 2'); await p.T('step', 'gambit', 2); await p.T('gam'); same(await vt({ rit0: 2 }, 2), 2, 'VP'); }),
    'Targeted for Elimination': tac('ao26', 'Targeted for Elimination', async () => {
      await p.T('step', 'gambit', 2); await p.T('gam', 'b1', 'b2', 'b3', 'b1', 'b2'); await p.T('step', 'fire', 2); await p.T('kill', 'b3'); ok(!(await p.T('has', '[data-a="o:inc"]')), 'no target, no question'); await p.T('kill', 'b1'); await p.T('k', '[data-a="o:inc"][data-v="1"]'); same(await p.T('vp'), [[0, 1], [0, 0]], 'target'); await p.T('kill', 'b2'); await p.T('k', '[data-a="o:inc"][data-v="0"]'); same(await vt({}, 2), 1, 'not by an own operative');
    }),
    'Blood Rites': tac('ao26', 'Blood Rites', async () => {
      await p.T('step', 'gambit', 2); await p.T('gam'); await p.T('step', 'fire', 2); await p.T('kill', 'b1'); await p.T('k', '[data-a="o:inc"][data-v="1"]'); await p.T('kill', 'b2'); await p.T('k', '[data-a="o:inc"][data-v="1"]'); await p.T('act', 'a1', 'Blood Ritual'); same(await vt({}, 2), 0, 'nothing before the end'); await p.T('next'); same(await vt({}, 4), 3, 'end');
    }),
    Trophies: tac('ao26', 'Trophies', async () => {
      await p.T('step', 'fire', 2); await p.T('kill', 'b1'); ok(await p.T('has', '[data-a="o:incr"]'), 'neutral question while it is secret'); await p.shot('secret-question'); await p.T('k', '[data-a="o:incr"][data-v="1"]'); await p.T('k', '[data-a="o:inc"][data-v="1"]'); ok(await rev(), 'revealed');
      await p.T('act', 'a1', 'Claim Trophy'); await p.T('start', 'a2'); same(await p.T('why', 'Claim Trophy'), 'no trophy marker in the killzone', 'one trophy'); await p.T('stop'); same(await vt({}, 2), 1, 'VP');
    }),
    'Track Enemy': tac('ao25', 'Track Enemy', async () => {
      await game('ao25', 'Loot', '', 'Track Enemy'); await p.ev(() => { TD['plague-marines'].arch.push('Infiltration'); });
      try { same((await p.T('end', { late1: 1, trk1: 1 }, 2))[1][1], 1, 'one operative'); await p.T('next'); same((await p.T('end', { trk1: 2 }, 3))[1][1], 2, 'two'); await p.T('next'); same((await p.T('end', { trk1: 1 }, 4))[1][1], 2, 'one in TP 4'); }
      finally { await p.ev(() => { TD['plague-marines'].arch.pop(); }); }
    }),
    'Plant Devices': tac('ao25', 'Plant Devices', async () => { await p.T('step', 'fire', 2); await p.T('act', 'a1', 'Plant Device', { m: 2 }); await p.T('act', 'a2', 'Plant Device', { m: 0 }); same(await vt({ ctl0: 0, ctl2: 1, 'con1|0': 0 }, 2), 1, 'enemy objective'); await p.T('next'); same(await vt({ ctl0: 0, ctl2: 1, 'con1|0': 1 }, 3), 2, 'and a contested one'); }),
    'Steal Intelligence': tac('ao25', 'Steal Intelligence', async () => { await p.ev(() => (g().tacRev[0] = true)); await p.T('step', 'fire', 2); await p.T('kill', 'b1'); await p.T('kill', 'b2'); same(await vt({ int0: 2 }, 2), 1, 'TP 2'); await p.T('next'); same(await vt({ int0: 2 }, 4), 3, 'end'); }),
    Flank: tac('ao25', 'Flank', async () => { await p.T('step', 'gambit', 2); await p.T('gam'); same(await vt({ fl0left: 1, fl0right: 0 }, 2), 1, 'one'); await p.T('next'); same(await vt({ fl0left: 1, fl0right: 0 }, 3), 1, 'TP 3'); await p.T('next'); same(await vt({ fl0left: 1, fl0right: 0 }, 4), 2, 'also controlled in TP 3'); }),
    Retrieval: tac('ao25', 'Retrieval', async () => { await p.T('step', 'fire', 2); await p.T('act', 'a1', 'Retrieve', { m: 1, keep: 1 }); await p.T('stop'); await p.T('start', 'a1'); same(await p.T('why', 'Retrieve'), 'already carries a marker', 'one marker'); await p.T('stop'); same(await vt({}, 2), 1, 'action'); await p.T('next'); same(await vt({ ret0: 1 }, 4), 1, 'end'); }),
    'Scout Enemy Movement': tac('ao25', 'Scout Enemy Movement', async () => { await p.ev(() => (g().tacRev[0] = true)); await p.T('step', 'fire', 2); await p.T('start', 'a1', { order: 'E' }); same(await p.T('why', 'Scout'), 'Engage order', 'Engage'); await p.T('stop'); await p.T('act', 'a2', 'Scout', { v: 'b1' }); await p.T('act', 'a3', 'Scout', { v: 'b2' }); same(await vt({ obs0: 2 }, 2), 2, 'VP'); }),
    'Plant Banner': tac('ao25', 'Plant Banner', async () => { await p.T('step', 'fire', 2); await p.T('act', 'a1', 'Plant Banner'); same(await vt({ ban0: 1 }, 2), 1, 'VP'); }),
    Martyrs: tac('ao25', 'Martyrs', async () => {
      await p.T('step', 'fire', 2); await p.T('kill', 'a1'); await p.T('k', '[data-a="o:incr"][data-v="1"]'); await p.T('k', '[data-a="o:inc"][data-v="2"]'); await p.T('kill', 'a2'); await p.T('k', '[data-a="o:inc"][data-v="2"]'); same(await vt({ 'mar0|1': 1 }, 2), 2, 'two tokens, contested'); await p.T('next');
      await p.T('step', 'fire', 3); await p.T('kill', 'a3'); await p.T('k', '[data-a="o:inc"][data-v="1"]'); same(await vt({ 'mar0|0': 2 }, 3), 2, 'one token, controlled');
    }),
    Envoy: tac('ao25', 'Envoy', async () => { await p.T('step', 'gambit', 2); await p.T('gam', 'a1'); same(await vt({ env0: 2 }, 2), 2, 'VP'); await p.T('next'); await p.T('step', 'gambit', 3); await p.T('k', '[data-a="o:gam"]'); ok(!(await p.T('has', '[data-a="o:gsel"][data-id=a1]')), 'never the same one twice'); await p.T('k', '[data-a="o:gsel"][data-id=a2]'); same(await vt({ env0: 1 }, 3), 1, 'lost wounds'); }),
    Rout: tac('ao25', 'Rout', async () => { await p.T('step', 'fire', 2); await p.T('kill', 'b2'); await p.T('k', '[data-a="o:incr"][data-v="0"]'); ok(!(await rev()), 'stays secret'); await p.T('kill', 'b1'); await p.T('k', '[data-a="o:incr"][data-v="1"]'); await p.T('k', '[data-a="o:inc"][data-v="1"]'); same(await vt({}, 2), 2, '12 or more Wounds'); }),
    'Sweep & Clear': tac('ao25', 'Sweep & Clear', async () => { await p.T('step', 'fire', 2); await p.T('kill', 'b1'); await p.T('k', '[data-a="o:incr"][data-v="1"]'); await p.T('k', '[data-a="o:inc"][data-v="2"]'); await p.T('act', 'a1', 'Clear', { m: 2 }); same(await vt({ ctl1: 0, 'con1|2': 0 }, 2), 2, 'cleared 1, swept and controlled 1'); }),
    Dominate: tac('ao25', 'Dominate', async () => {
      await p.T('step', 'fire', 2); await p.T('kill', 'b1'); await p.T('k', '[data-a="o:incr"][data-v="1"]'); await p.T('k', '[data-a="o:inc"][data-v=a1]'); await p.T('kill', 'b2'); await p.T('k', '[data-a="o:inc"][data-v=a2]');
      same(await vt({}, 2), 0, 'not in TP 2'); await p.T('next'); same(await p.ev(() => opDom(0, 3).length), 4, 'two tokens each for 13 or more Wounds'); same(await vt({ dom0: [0, 1, 2] }, 3), 3, 'three'); await p.T('next'); same(await vt({}, 4), 1, 'the rest in TP 4');
    }),
  };
  /* Approved Ops 2024, worked out from the cards */
  const t24 = (name, f, x) => async () => { await game('ao24', 'Loot', name, '', x); await f(); };
  const why = (id, k, x) => p.T('start', id, x).then(() => p.T('why', k)).then(async w => { await p.T('stop'); return w; });
  const ao24 = {
    async 'ao24 maps'() { await game('ao24', 'Loot'); for (let i = 1; i < 7; i++) ok(await p.ev(i => { S.cfg.layout = 'ao24-volkus-' + i; S.cfg.pack = 'ao24'; g().dzo = 0; return [0, 1, 2].map(opMkOwn).sort().join() === '0,1,2'; }, i), `map ${i}: whose markers they are`); },
    async 'ao24 Upload'() {
      await game('ao24', 'Upload'); await p.T('step', 'fire', 2); await p.T('act', 'a1', 'Upload', { m: 0 }); await p.T('act', 'a2', 'Upload', { m: 1 }); await p.T('act', 'b1', 'Upload', { m: 1 }); same(await p.ev(() => [opUpl(0, 2).n, opUpl(1, 2).n]), [[1, 0, 0], [0, 1, 0]], 'points, enemy ones removed');
      await p.T('start', 'a3'); await p.T('k', '[data-a="o:act"]'); ok(!(await p.T('has', '[data-a="o:mk"][data-v="0"]')), 'once per TP and marker'); await p.T('k', '[data-a="o:mk"][data-v="1"]'); same(await p.ev(() => [opUpl(0, 2).n, opUpl(1, 2).n]), [[1, 0, 0], [0, 0, 0]], 'it only removes the enemy point'); await p.T('stop');
      same(await p.T('end', { upl0: [] }, 2), [[0, 0], [0, 0]], 'not scored yet'); await p.T('next'); await p.T('step', 'fire', 3); await p.T('act', 'a1', 'Upload', { m: 0 }); await p.T('act', 'b1', 'Upload', { m: 2 }); same(await p.ev(() => mksTxt(0)), '2 Upload points of Anna', 'map');
      same(await p.T('end', { upl0: [0], upl1: [] }, 3), [[2, 0], [0, 0]], 'two points'); await p.T('next'); await p.T('step', 'fire', 4); await p.T('start', 'a1'); await p.T('k', '[data-a="o:act"]'); ok(!(await p.T('has', '[data-a="o:mk"][data-v="0"]')), 'already scored from it'); await p.T('k', '[data-a="o:mk"][data-v="1"]'); await p.T('stop'); await p.T('act', 'b1', 'Upload', { m: 2 });
      same(await p.T('end', {}, 4), [[1, 0], [2, 0]], 'everything that is left'); same(await p.ev(() => g().vp.c[0]), [0, 0, 2, 1], 'the earlier VP stay');
    },
    async 'ao24 Intel'() {
      await game('ao24', 'Intel'); await p.T('step', 'fire', 2); same(await why('a1', 'Pick up objective marker'), 'no Intel point', 'not without a point'); await p.T('act', 'a1', 'Compile Intel', { m: 0 }); await p.T('act', 'b1', 'Compile Intel', { m: 2 }); await p.T('step', 'fire', 3); await p.T('act', 'a1', 'Compile Intel', { m: 0 });
      await p.T('act', 'a2', 'Pick up objective marker', { m: 0, keep: 1 }); ok(await p.ev(() => actOp().tok.carry && mkNow()[0].off === 'carried'), 'carried'); await p.T('stop'); await p.T('step', 'fire', 4); await p.T('start', 'a3'); await p.T('k', '[data-a="o:act"][data-k="Compile Intel"]'); ok(!(await p.T('has', '[data-a="o:mk"][data-v="0"]')), 'picked up: no more points'); await p.T('k', '[data-a="o:back"]'); await p.T('stop');
      await p.ev(() => { g().mc = { 4: { 0: 0, 2: 1 } }; }); same(await p.T('end', {}, 4), [[2, 0], [1, 0]], 'end of TP 4');
    },
    async 'ao24 Extraction'() {
      await game('ao24', 'Extraction'); await p.T('step', 'fire', 2); await p.T('act', 'a1', 'Search', { m: 0 }); await p.T('act', 'b1', 'Search', { m: 2 }); same(await p.T('vp'), [[1, 0], [2, 0]], 'first and second'); same(await why('a2', 'Pick up objective marker'), 'only the extraction marker', 'not yet'); await p.T('act', 'a2', 'Search', { m: 1 }); same(await p.T('vp'), [[2, 0], [2, 0]], 'third');
      await p.T('act', 'a3', 'Pick up objective marker', { m: 1 }); await p.T('start', 'a3', { order: 'E' }); same(await p.ev(() => ['dash', 'chg', 'rep'].map(k => actWhy(g().act, actOp(), k, 1, 9))), ['carries the extraction marker', 'carries the extraction marker', ''], 'no Dash, no Charge'); await p.T('k', '[data-a=do][data-k=sht]'); ok(await p.ev(() => effHit(0).L.some(x => x[0] === 'Extraction marker')), 'Hit 1 worse'); await p.T('k', '[data-a=at-cancel]'); await p.T('stop');
      await p.ev(() => { g().mc = { 2: { 1: 0 }, 4: { 1: 1 } }; }); same(await p.T('end', {}, 2), [[3, 0], [2, 0]], 'controlled'); await p.T('next'); same(await p.T('end', {}, 4), [[0, 0], [2, 0]], '2VP in TP 4');
    },
    async 'ao24 Sabotage'() {
      await game('ao24', 'Sabotage'); await p.T('step', 'fire', 2); await p.T('start', 'a1'); await p.T('k', '[data-a="o:act"]'); same(await p.ev(() => [...document.querySelectorAll('#step [data-a="o:mk"]')].map(e => e.dataset.v)), ['2'], 'only the enemy marker'); await p.T('k', '[data-a="o:mk"]'); await p.T('stop'); same(await why('a2', 'Sabotage'), 'only the marker in enemy territory', 'once per TP');
      ok(await p.ev(() => !plOps(0).length), 'no marker to place'); same(await p.T('end', { ctl0: 0, ctl1: 0 }, 2), [[2, 0], [0, 0]], 'no more than 2VP'); await p.T('next'); same(await p.T('end', ctl(0, 1, 1), 3), [[1, 0], [2, 0]], 'own marker and centreline');
      /* without a map the players say which marker is whose */
      await game('ao24', 'Sabotage'); await p.ev(() => { g().dzo = null; }); same(await p.T('end', { ...ctl(1, 0, 0), ter0: 1, ter1: 0 }, 2), [[2, 0], [1, 0]], 'asked when the map does not tell'); await p.T('next'); same(await p.T('end', ctl(1, 2, 0), 3), [[1, 0], [1, 0]], 'only asked once');
    },
    async 'ao24 Power Surge'() {
      await game('ao24', 'Power Surge'); await p.T('step', 'gambit', 2); ok(!(await p.T('has', '[data-a="o:gam"][data-v=surge]')), 'not the player with the initiative'); await p.T('k', '[data-a=gb-pass]'); ok(await p.T('has', '[data-a=gb-pass][disabled]'), 'Ben has to select'); await p.shot('surge'); await p.T('k', '[data-a="o:gam"][data-v=surge]'); await p.T('k', '[data-a="o:surge"][data-v="1"]');
      ok(await p.ev(() => gbG().t === 0 && opSurge(2) === 1), 'a gambit, then the other player'); await p.T('k', '[data-a="o:gamdel"]'); ok(await p.ev(() => opSurge(2) == null && gbG().t === 1), 'taken back'); await p.T('k', '[data-a="o:gam"][data-v=surge]'); await p.T('k', '[data-a="o:surge"][data-v="1"]');
      await p.T('step', 'fire', 2); await p.T('act', 'a1', 'Reroute Power', { m: 1 }); same(await why('b1', 'Reroute Power'), 'not surged', 'already rerouted'); same(await p.T('end', ctl(0, 0, 1), 2), [[2, 0], [0, 0]], 'no more than 2VP'); await p.T('next');
      await p.T('step', 'gambit', 3); ok(await p.T('has', '[data-a="o:gam"][data-v=surge]'), 'then Anna'); await p.T('k', '[data-a="o:gam"][data-v=surge]'); ok(!(await p.T('has', '[data-a="o:surge"][data-v="1"]')), 'each marker once'); await p.T('k', '[data-a="o:surge"][data-v="2"]'); same(await p.T('end', ctl(0, 0, 1), 3), [[1, 0], [1, 0]], 'surged marker and majority');
    },
    async 'ao24 Coordinates'() {
      await game('ao24', 'Coordinates'); await p.T('step', 'fire', 2); await p.T('act', 'a1', 'Input Coordinates', { m: 0 }); await p.T('act', 'b1', 'Input Coordinates', { m: 0 }); await p.T('act', 'a2', 'Input Coordinates', { m: 1 }); same(await p.T('end', {}, 2), [[0, 0], [0, 0]], 'nothing before the end'); await p.T('next');
      await p.T('step', 'fire', 3); await p.T('act', 'a1', 'Input Coordinates', { m: 0 }); await p.T('act', 'a2', 'Input Coordinates', { m: 2 }); same(await p.ev(() => mksTxt(0)), 'Objective points: Anna 2, Ben 1', 'map'); same(await p.T('end', {}, 4), [[7, 0], [2, 0]], 'end of TP 4');
    },
    'ao24 Surveillance': t24('Surveillance', async () => { await p.T('step', 'fire', 2); await p.T('act', 'a1', 'Surveillance'); ok(await rev(), 'revealed'); same(await why('a2', 'Surveillance', { order: 'E' }), 'Engage order', 'Engage'); same(await vt({}, 2), 2, 'the app knows order and place'); await p.T('k', '[data-a="o:qx"][data-k=srv0]'); await p.T('k', '[data-a="o:q"][data-k=srv0][data-v="0"]'); same(await p.T('vp'), [[0, 1], [0, 0]], 'changed'); }),
    'ao24 Implant shot': t24('Implant', async () => {
      await p.ev(() => { TD['angel-of-death'].arch.push('Infiltration'); });
      try {
        await p.T('step', 'fire', 2); await p.T('start', 'a1', { order: 'E' }); await p.T('k', '[data-a=do][data-k=sht]');
        await p.T('k', '[data-a=at-tg][data-id=b1]');
        await p.ev(() => { const d = D(); g().act.atk.st = 'res'; d.res = { a: [6, 5, 5, 1].map(v => ({ v })), d: [1, 1, 1].map(v => ({ v })) }; flowRender(); });
        const dmg = () => p.ev(() => shotParts().dmg), d0 = await dmg(); ok(d0 > 0, 'damage'); await p.shot('implant-shot'); await p.T('k', '[data-a="o:imp"][data-i=n]'); ok(await rev(), 'revealed'); ok((await dmg()) === d0 - (await p.ev(() => effDmg('aw', 1).nd)), 'one normal success less'); await p.shot('implant-shot-done'); await p.T('k', '[data-a="o:impx"]'); same(await dmg(), d0, 'taken back'); await p.T('k', '[data-a="o:imp"][data-i=c]'); ok((await dmg()) === d0 - (await p.ev(() => effDmg('aw', 1).cd)), 'the critical one');
        await p.T('k', '[data-a=at-next]'); same(await p.T('vp'), [[0, 1], [0, 0]], 'VP at once'); await p.ev(() => { g().act = null; g().pend = []; }); same(await vt({}, 2), 2, 'still in the killzone');
        await p.T('next'); await p.ev(() => { Object.assign(T.op('b1'), { inc: true, w: 0 }); }); same(await vt({}, 3), 0, 'gone');
      } finally { await p.ev(() => { TD['angel-of-death'].arch.pop(); }); }
    }),
    'ao24 Implant fight': t24('Implant', async () => {
      await p.ev(() => { TD['angel-of-death'].arch.push('Infiltration'); });
      try {
        const fight = async () => { await p.T('step', 'fire', 2); await p.T('start', 'a1', { order: 'E' }); await p.ev(() => { g().act.cr = 1; flowRender(); }); await p.T('k', '[data-a=do][data-k=fgt]'); await p.T('k', '[data-a=at-tg][data-id=b1]'); await p.ev(() => { g().act.atk.st = 'res'; const k = (n, c) => Array.from({ length: n }, () => ({ k: c })); D().res = { a: [], b: [], f: { turn: 0, tok: [k(2, 'n'), k(1, 'n')], dmg: [0, 0], log: [], pick: null, tr: [] } }; flowRender(); }); await p.T('k', '[data-a=d-fpick][data-i="0"]'); };
        await p.T('game', await p.ev(() => S.cfg), 0); await p.ev(() => (S.cfg.p[0].tac = 'Wiretap')); await fight(); ok(await p.T('has', '[data-a="o:imp"]'), 'neutral while secret'); await p.T('k', '[data-a="o:imp"]'); ok(!(await rev()) && !(await p.ev(() => opEv('imp').length)), 'another Tac Op: nothing happens');
        await p.ev(() => { S.cfg.p[0].tac = 'Implant'; g().act = null; }); await fight(); await p.shot('implant-fight'); await p.T('k', '[data-a="o:imp"]'); ok(await p.ev(() => D().res.f.tok[0][0].u && D().res.f.dmg[1] === 0 && D().res.f.turn === 1), 'the dice is used up, no damage'); same(await p.T('vp'), [[0, 1], [0, 0]], 'VP');
        ok(!(await p.ev(() => opImpOK(0, T.op('b1')))) && (await p.ev(() => opImpOK(0, T.op('b2')))), 'each operative once'); ok(!(await p.ev(() => { g().tp = 1; const r = opImpOK(0, T.op('b2')); g().tp = 2; return r; })), 'not in TP 1');
        await p.ev(() => { g().act.atk.hand = 1; flowRender(); }); await p.ev(() => (document.querySelector('#step [data-k=imph]').open = true)); await p.T('k', '[data-a="o:imp"][data-id=b2]'); same(await p.ev(() => opEv('imp', 0).length), 2, 'entered by hand');
      } finally { await p.ev(() => { TD['angel-of-death'].arch.pop(); }); }
    }),
    'ao24 Wiretap': t24('Wiretap', async () => { await p.T('step', 'fire', 2); await p.T('act', 'a1', 'Wiretap'); same(await why('a2', 'Wiretap'), 'already performed in this Turning Point', 'once'); same(await p.ev(() => plOps(0).length), 1, 'marker'); same(await vt({ wta0: 1, wtb0: 0 }, 2), 1, 'one'); await p.T('next'); same(await p.ev(() => plOps(0).length), 0, 'removed'); same(await vt({}, 3), 0, 'nothing'); await p.T('step', 'fire', 3); await p.T('act', 'a1', 'Wiretap'); same(await vt({ wta0: 1, wtb0: 1 }, 3), 2, 'both'); }),
    'ao24 Confirm Kill': t24('Confirm Kill', async () => {
      await p.ev(() => { g().tacRev[0] = true; ['b2', 'b3', 'b4'].forEach(i => (T.op(i).mw = 8)); }); await p.T('step', 'fire', 1); await p.T('kill', 'b1'); await p.T('kill', 'b2'); await p.T('end', {}, 1); await p.T('next'); await p.T('step', 'fire', 2); await p.T('kill', 'b3'); same(await p.ev(() => plOps(0).length), 3, 'markers');
      same(await vt({ cfk0: [1] }, 2), 1, 'fewer than 12 Wounds'); same(await p.ev(() => plOps(0).length), 2, 'removed from the map'); await p.T('next'); same(await vt({ cfk0: [0, 1] }, 3), 2, 'no more than 2VP'); await p.T('next'); same(await vt({}, 4), 0, 'none left');
    }, { ops2: ['champ', 'war', 'icon', 'hg', 'bomb', 'fight'] }),
    async 'ao24 Recover Items'() {
      await game('ao24', 'Loot', 'Recover Items', ''); await p.ev(() => { TD['angel-of-death'].arch.push('Recon'); });
      try {
        await p.T('step', 'pre-deploy', 1); await p.ev(() => { g().eq = [{ mines: 1 }, {}]; flowRender(); }); ok(!(await p.T('has', '[data-a="o:dep"]')) && !(await p.ev(() => plEq(0).length)), 'asked before equipment'); await p.shot('recover'); await p.T('k', '[data-a="o:rec"][data-v="0"]'); ok(!(await rev()), 'No'); await p.T('k', '[data-a="o:recx"]'); await p.T('k', '[data-a="o:rec"][data-v="1"]');
        ok(await rev(), 'revealed'); same(await p.ev(() => plOps(0).map(M => [M.n, M.c])), [['Item Marker 1', 'line gap2'], ['Item Marker 2', 'terr2 gap2'], ['Item Marker 3', 'terrgap6 gap2']], 'three markers'); ok(await p.ev(() => plOps(0).every(M => plCheck(0, M, { x: 15, y: 11, z: 0 }).every(c => c.t && !/undefined|NaN/.test(c.t)))), 'conditions'); ok(/Item Marker 3/.test(await p.text()), 'to be placed'); await p.shot('recover-done');
        same(await vt({}, 2), 0, 'nothing before the end'); await p.T('next'); same(await vt({ itm0: 2 }, 4), 4, '2VP each');
      } finally { await p.ev(() => { TD['angel-of-death'].arch.pop(); }); }
    },
    'ao24 Plant Beacons': t24('Plant Beacons', async () => { await p.T('step', 'fire', 2); await p.T('act', 'a1', 'Plant Beacon', { v: 'own' }); await p.T('act', 'a2', 'Plant Beacon', { v: 'own' }); same(await p.T('vp'), [[0, 1], [0, 0]], 'once'); await p.T('act', 'a3', 'Plant Beacon', { v: 'foe' }); same(await vt({}, 2), 2, 'both territories'); await p.T('next'); await p.T('step', 'fire', 3); await p.T('act', 'a1', 'Plant Beacon', { v: 'mid' }); same(await vt({}, 3), 0, 'neither'); }),
    'ao24 Contain': t24('Contain', async () => { same(await vt({ late0: 1, cta0: 1, ctb0: 1 }, 2), 2, 'both'); await p.T('next'); same(await vt({ cta0: 0, ctb0: 1 }, 3), 1, 'one'); }),
    'ao24 Take Ground': t24('Take Ground', async () => { same(await vt({ late0: 1, grd0: 2 }, 2), 2, 'stronghold'); await p.T('next'); same(await vt({ grd0: 1 }, 3), 1, 'ruin'); }),
    'ao24 Secure Centre': t24('Secure Centre', async () => { same(await vt({ late0: 0 }, 2), 0, 'not revealed'); await p.T('next'); same(await vt({ late0: 1, cen0: 1, lin0: 1 }, 3), 2, 'both'); }),
    'ao24 Overrun': t24('Overrun', async () => {
      await p.T('step', 'fire', 1); await p.T('kill', 'b3'); ok(!/Overrun/.test(await p.text()), 'not in TP 1'); await p.T('step', 'fire', 2); await p.T('kill', 'b1'); ok(/Overrun/.test(await p.text()), 'neutral question'); await p.T('k', '[data-a="o:incr"][data-v="1"]'); await p.T('k', '[data-a="o:inc"][data-v=a1]'); same(await p.T('vp'), [[0, 1], [0, 0]], 'VP at once');
      await p.T('kill', 'b2'); await p.T('k', '[data-a="o:inc"][data-v="0"]'); same(await vt({ ovr0: 1 }, 2), 2, '3 APL');
    }),
    'ao24 Storm Objectives': t24('Storm Objectives', async () => { same(await vt({ late0: 1, stm0: [1, 2], ctl1: 1, ctl2: 0 }, 2), 2, 'stormed and controlled'); await p.T('next'); same(await vt({ stm0: [2], ctl2: 2 }, 3), 1, 'only stormed'); await p.T('next'); same(await vt({ stm0: [] }, 4), 0, 'none'); }),
    'ao24 Champion': t24('Champion', async () => {
      await p.ev(() => { T.op('b2').mw = 8; }); await p.T('step', 'gambit', 2); await p.T('gam', 'a1'); ok(await rev(), 'revealed'); await p.T('step', 'fire', 2); await p.T('kill', 'b2'); await p.T('k', '[data-a="o:inc"][data-v="1"]'); same(await p.T('vp'), [[0, 1], [0, 0]], 'below 12 Wounds'); await p.T('kill', 'b1'); await p.T('k', '[data-a="o:inc"][data-v="1"]'); same(await vt({}, 2), 2, 'no more than 2VP'); await p.T('next');
      await p.T('step', 'fire', 3); await p.T('kill', 'b3'); ok(!(await p.T('has', '[data-a="o:inc"]')), 'no champion, no question'); await p.T('step', 'gambit', 4); await p.T('gam', 'a1'); await p.T('step', 'fire', 4); await p.T('kill', 'b4'); await p.T('k', '[data-a="o:inc"][data-v="1"]'); same(await vt({}, 4), 2, 'the same champion again, 12 or more Wounds');
    }),
  };
  const other = {
    async initiative() {
      now = 'initiative'; await game('ao26', 'Secure'); await p.ev(() => { g().cards = [{ c1: false }, { rr: false, c2: false }]; }); await p.T('step', 'init', 3);
      await p.ev(() => { g().ro = { d: [5, 2], n: 0 }; roApply(); render(); }); ok(await p.ev(() => roTurn().t === 1 && g().rollWin == null), 'the player who is behind starts'); await p.shot('cards'); ok(await p.T('has', '[data-a=next][disabled]'), 'Next waits');
      ok(!(await p.T('has', '[data-a=ro-card][data-s="0"]')), 'only the cards of the player who is up');
      await p.T('k', '[data-a=ro-card][data-k=c2][data-v="2"]'); ok(await p.ev(() => roTurn().t === 0 && g().ro.d[1] === 4), 'card played, then the other player'); await p.T('k', '[data-a=ro-pass]'); ok(await p.ev(() => roTurn().t === 1), 'one pass is not enough'); await p.T('k', '[data-a=ro-pass]');
      ok(await p.ev(() => g().rollWin === 0 && g().init == null && g().cards[1].c3 === false), 'result final, the loser gains the card of the TP'); ok(await p.T('has', '[data-a=next][disabled]'), 'the winner has to decide'); await p.T('k', '[data-a=setinit][data-s="1"]'); ok(!(await p.T('has', '[data-a=next][disabled]')), 'then it goes on');
    },
    async 'ready step'() {
      await game('ao26', 'Secure', '', '', { team: 'sanctifiers', ops: ['conf', 'miss', 'pers'], equip: { 'f:Ecclesiarchy Texts': true }, team2: 'goremonger', ops2: ['bt', 'her'], equip2: { 'f:Bloody Cadaver': true } });
      now = 'ready step'; await p.ev(() => { g().orator = ['a1', null]; g().ops[1].forEach(o => (o.gore = 1)); }); await p.T('step', 'ready', 2); const cp = await p.ev(() => g().cp[0]); await p.shot('ready');
      await p.T('k', '[data-a="o:rd"][data-v=yes]'); same(await p.ev(() => g().cp[0]), cp + 1, 'Ecclesiarchy Texts'); await p.T('k', '[data-a="o:rd"][data-v=b1]'); same(await p.ev(() => T.op('b1').gore), 2, 'Bloody Cadaver'); ok(!(await p.T('has', '[data-a=next][disabled]')), 'all answered');
    },
    async setup() { await game('ao26', 'Secure'); now = 'setup'; await p.T('step', 'pre-deploy', 1); ok(await p.T('has', '[data-a=next][disabled]'), 'waits'); await p.shot('setup'); for (const s of [0, 1]) await p.T('k', `[data-a="o:dep"][data-s="${s}"]`); ok(!(await p.T('has', '[data-a=next][disabled]')), 'one tap per player'); },
    async 'corrections and older packs'() {
      await p.ev(() => { window.__u = OPSC.Upload; delete OPSC.Upload; }); // an op without an entry
      await game('ao24', 'Upload', 'Contain', 'Implant'); now = 'by hand'; await p.T('step', 'fire', 2); await p.T('start', 'a1'); ok(await p.T('has', '[data-a=do][data-k=mis]'), 'general mission action stays'); await p.T('stop');
      await p.T('end', { late0: 0, late1: 0 }, 2); await p.T('k', '[data-a=vp][data-s="0"][data-k=c][data-d="1"]'); await p.T('next'); ok(await p.ev(() => g().vp.c[0][1] === 1), 'VP by hand'); await p.ev(() => { OPSC.Upload = window.__u; });
      await game('ao26', 'Loot'); now = 'corrections'; await p.T('step', 'fire', 2); await p.T('act', 'a1', 'Loot', { m: 0 }); await p.T('end', {}, 2); await p.T('k', '[data-a="o:ok"][data-s="0"]'); await p.T('k', '[data-a=vp][data-s="0"][data-k=c][data-d="1"]'); same(await p.T('vp'), [[2, 0], [0, 0]], 'corrected by hand'); ok(await p.T('has', '[data-a="o:ok"][data-s="0"]'), 'a correction needs a new confirmation');
    },
    /* row below the score cards: look up the ops or the mission at any time (Herbert, 1 Jan 2027) */
    async 'ops below the score'() {
      const row = () => p.ev(() => [...document.querySelectorAll('#score .ops-row button')].map(e => e.innerText.replace(/\s+/g, ' ').trim()));
      const tap = i => p.locator('#score .ops-row button').nth(i).click(), info = () => p.ev(() => document.getElementById('info').hidden ? '' : document.getElementById('info').innerText), close = () => p.ev(() => hideInfo());
      const pic = async f => { if (SHOTS) await p.screenshot({ path: path.join(SHOTS, f + '.png') }); };
      await game('ao25', 'Loot', 'Rout', 'Martyrs'); now = 'ops below the score';
      for (const st of ['ready', 'gambit', 'fire', 'endtp']) { await p.T('step', st, 2); same(await row(), ['Crit Op Loot', 'Tac Op Anna hidden', 'Tac Op Ben hidden'], 'row in step ' + st); }
      await p.ev(() => scrollTo(0, 0)); await pic('row');
      await tap(0); ok(/Loot/.test(await info()) && /Victory points/i.test(await info()), 'Crit Op opens'); await close();
      const before = await p.ev(() => JSON.stringify(S));
      await tap(1); ok(/Only Anna looks at the screen now/.test(await info()) && !/Rout/.test(await info()), 'the secret one asks first'); await pic('row-ask');
      await p.click('#info-b button'); ok(/Rout/.test(await info()) && /Reveal:/.test(await info()), 'then it opens'); await pic('row-open'); await close();
      ok(!(await rev()) && before === (await p.ev(() => JSON.stringify(S))), 'looking changes nothing in the game');
      ok(!/Rout|Martyrs/.test(await p.ev(() => document.getElementById('score').innerHTML)), 'the name stands nowhere in the row');
      await p.ev(() => { g().tacRev[0] = true; render(); }); same((await row())[1], 'Tac Op Anna Rout', 'revealed'); await tap(1); ok(/Reveal:/.test(await info()), 'revealed: opens at once'); await close();
      await game('ao25', 'Loot', '', ''); await p.T('step', 'fire', 2); same(await row(), ['Crit Op Loot'], 'no Tac Op selected');
      await p.ev(() => { Object.assign(S.cfg.p[0], { tac: '__c', tacCustom: 'My own op' }); render(); }); await tap(1); await p.click('#info-b button'); ok(/My own op/.test(await info()), 'op with a name of its own'); await close();
      await p.ev(() => { S.cfg.mode = 'pve'; render(); }); same(await row(), ['Mission ' + (await p.ev(() => MISSIONS[S.cfg.mission][0]))], 'joint ops'); await tap(0); ok((await info()).length > 80, 'mission opens'); await close();
    },
    async 'nothing missing'() {
      now = 'coverage'; const l = await p.ev(() => ['ao24', 'ao25', 'ao26'].flatMap(k => PACKS[k].crit.map(x => [k, x[0], !!OPSC[x[0]]]).concat(ARCH.flatMap(a => PACKS[k].tac[a].map(x => [k, x[0], !!OPST[x[0]]])))));
      l.forEach(([k, x, d]) => { ok(d, `${k} ${x} has no entry`); if (!ONLY) ok(used.has(x), `${k} ${x} is not played by this test`); });
    },
  };
  for (const [k, f] of [...Object.entries(crits), ...Object.entries(tacs), ...Object.entries(ao24), ...Object.entries(other)]) {
    if (ONLY && !k.toLowerCase().includes(ONLY)) continue;
    now = k;
    try { await f(); } catch (e) { bad.push(now + ': ' + e.message.replace(/\s+/g, ' ').slice(0, 600)); }
  }
  errs.forEach(e => bad.push('error in the page: ' + e));
  await br.close();
  console.log(bad.length ? 'FAILED\n- ' + bad.join('\n- ') : `OK: ${n} checks of Crit Ops, Tac Ops, initiative, Ready step and confirmations`);
  process.exit(bad.length ? 1 : 0);
})();

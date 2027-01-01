#!/usr/bin/env node
/* Objective markers on the map (src/ui/marker-claims.js) in every game mode: who controls one, which operative performs the mission action, entries made afterwards,
   the check box of the scoring step and the VP. Also: Guard is only mentioned when somebody can perform it, the colours of a map whose NPO side is fixed,
   the weapons on the datacard after the selection.
   node tools/test-markers.cjs [--file F] [--only TEXT] [--shots DIR] */
const { browser } = require('./browser.cjs');
const path = require('path'),
  fs = require('fs'),
  os = require('os');
const arg = (n, d) => { const i = process.argv.indexOf('--' + n); return i < 0 ? d : process.argv[i + 1]; };
const FILE = path.resolve(arg('file', path.join(__dirname, '..', 'source', 'artifact.html'))), SHOTS = arg('shots'), ONLY = arg('only', '').toLowerCase();
const HOOK = 'function save() {';
const TMP = path.join(fs.mkdtempSync(path.join(os.tmpdir(), 'ktmk-')), 'page.html');
fs.writeFileSync(TMP, fs.readFileSync(FILE, 'utf8').replace(HOOK, () => 'window.__ev = s => eval(s);\n' + HOOK));
let n = 0, now = '';
const bad = [];
const ok = (c, m) => { n++; if (!c) bad.push(now + ': ' + m); };
const same = (a, b, m) => ok(JSON.stringify(a) === JSON.stringify(b), `${m}: ${JSON.stringify(a)} instead of ${JSON.stringify(b)}`);
const HELP = () => {
  const T = {}, vis = e => e.getClientRects().length;
  T.k = (s, root) => {
    const l = [...document.querySelectorAll(s)].filter(e => vis(e) && (!root || e.closest(root))), e = l[0];
    if (!e) throw Error('not found: ' + s + ' | ' + document.querySelector(root || '#step').innerText.replace(/\s+/g, ' ').slice(0, 400));
    if (e.disabled) throw Error('disabled: ' + s);
    e.click();
  };
  T.op = id => g().ops.flat().find(o => o.id === id);
  T.game = (cfg, G) => {
    const pl = (name, l, team, ops) => ({ name, team, custom: '', tacArch: '', tac: '', tacCustom: '', ct1: 'Hardy', ct2: 'Durable', equip: {}, ploys: [], roster: ops.map((tpl, i) => { const t = TD[team].ops.find(y => y.k === tpl); return { id: l + (i + 1), tpl, name: t.n, w: t.w, apl: t.apl }; }) });
    S.cfg = Object.assign({ mode: 'pvp', pack: 'ao26', kz: 'volkus', layout: 'ao26-volkus-5', crit: 'Secure', mission: 'breach', ok: [true, true], nst: [1, 1], nv: 'no1', nm: 'jo1', nnpo: [], nem: [null, null], npo: [], ncamp: { jo: [], no: [] }, nnorm: [6, 6], amb1: 0, nobj: 3 }, cfg, {
      p: [pl('Anna', 'a', cfg.t0 || 'angel-of-death', cfg.o0 || ['cap', 'aig', 'iw', 'hig', 'es', 'ig']), pl('Ben', 'b', cfg.t1 || 'plague-marines', cfg.o1 || ['champ', 'war', 'icon', 'hg', 'bomb', 'fight'])] });
    if (cfg.tac) S.cfg.p.forEach((p, i) => (p.tac = cfg.tac[i]));
    [0, 1].forEach(ploySync);
    S.g = null; S.view = 'setup';
    startGame();
    Object.assign(g(), { dzo: cfg.layout === undefined ? 1 : 0 }, G);
    render();
  };
  T.step = (st, tp) => { const G = g(); if (tp) G.tp = tp; G.init = 0; G.act = null; G.pend = []; if (st === 'fire') G.ops.flat().forEach(o => { if (!o.inc) { o.st = 'R'; o.ca = false; } }); enter(st); flowRender(); };
  T.used = (...ids) => { ids.forEach(id => (T.op(id).st = 'X')); render(); };
  T.start = (id, ord) => { g().turn = +(id[0] === 'b'); T.op(id).st = 'R'; render(); T.k(`#step [data-a=act][data-id=${id}]`); T.k(`#step [data-a=order][data-v=${ord || 'C'}]`); T.k('#step .crq [data-v="0"]'); };
  /* a tap on the marker of the map */
  T.map = i => { S.tab = 'kz'; renderTab(); K.build(true); KTK.setSel('mk:' + i); K.info(); };
  T.mk = s => T.k(s, '#kzinfo');
  T.info = () => document.querySelector('#kzinfo').innerText;
  T.claim = (i, k, id) => { T.map(i); T.mk(`[data-a="mc:k"][data-k="${k}"]`); T.mk(`[data-a="mc:o"][data-id="${id}"]`); };
  window.T = T;
};
(async () => {
  const br = await browser.launch(), errs = [];
  const page = async () => {
    const p = await (await br.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: SHOTS ? 2 : 1 })).newPage();
    p.setDefaultTimeout(5000);
    await p.route(/^https?:/, r => r.abort());
    p.on('pageerror', e => errs.push(now + ': ' + e.message));
    await p.goto('file://' + TMP, { timeout: 30000 }); await require('./both.cjs')(p);
    p.ev = (f, x) => p.evaluate(([s, x]) => window.__ev('(' + s + ')')(x), [String(f), x]);
    await p.ev(HELP);
    p.T = (m, ...a) => p.ev(([m, a]) => window.T[m](...a), [m, a]);
    p.shot = async (f, sel) => { if (SHOTS) await p.locator(sel || '#side').screenshot({ path: path.join(SHOTS, f + '.png') }); };
    return p;
  };
  const p = await page();
  const st = () => p.ev(() => ({ txt: [0, 1, 2].map(mksTxt), vp: g().vp && g().vp.c.map(l => l[g().tp - 1]), did: g().ops.flat().filter(o => mcAll(o).length).map(o => o.id + ': ' + mcAll(o).map(mcTxt).join(', ')) }));
  const npc = () => p.ev(() => ({ id: 'n1', card: Object.keys(NPOC)[0] }));
  const box = '#step [data-mcany]';
  const tests = {
    async 'pvp secure'() {
      await p.T('game', {}); await p.T('step', 'fire', 2);
      await p.T('map', 0); ok(/Who controls it now/.test(await p.T('info')), 'no question about control');
      await p.T('mk', '[data-a="mc:ctl"][data-v="1"]');
      ok(/controlled by Ben/.test(await p.T('info')), 'control not taken over: ' + (await p.T('info')).slice(0, 80));
      await p.shot('map-control');
      /* the active operative spends its AP */
      await p.T('start', 'a1'); await p.T('claim', 0, 'op:Secure', 'a1');
      same(await p.ev(() => g().act.acts.map(x => [x[0], x[1]])), [['op:Secure', 1]], 'action of the active operative');
      same((await st()).txt[0], 'secured by Anna, controlled by Ben', 'state on the map');
      await p.T('k', '#step [data-a=undoact]'); same((await st()).txt[0], 'controlled by Ben', 'taken back');
      await p.T('claim', 0, 'op:Secure', 'a1'); await p.T('k', '#step [data-a=endact]');
      /* afterwards: only who is activated; ready ones are not offered */
      await p.T('used', 'b1'); await p.T('map', 1); await p.T('mk', '[data-a="mc:k"]');
      same(await p.ev(() => [...document.querySelectorAll('#kzinfo [data-a="mc:o"]')].map(e => e.dataset.id)), ['b1'], 'operatives offered'); await p.shot('map-operative');
      await p.T('mk', '[data-a="mc:o"][data-id=b1]');
      same((await st()).did, ['a1: Secure, Objective 1 (Anna’s)', 'b1: Secure, Objective 2 (centre)'], 'performed actions');
      await p.ev(() => { S.tab = 'ops'; renderTab(); }); ok(await p.ev(() => document.querySelectorAll('#p-ops .mcd').length === 2), 'chips in the overview'); await p.shot('operatives');
      /* scoring: what was set is already answered, the check box adds one */
      await p.T('step', 'endtp', 2);
      same(await p.ev(() => Object.entries(g().oq[2].a)), await p.ev(() => (opCrit().ctl && opCrit().ctl(2).includes(0) ? [['ctl0', 1]] : [])), 'first answers');
      await p.T('used', 'a2'); await p.locator(box).click(); await p.T('k', '#step [data-a="mc:i"][data-i="2"]'); await p.T('k', '#step [data-a="mc:k"]'); await p.shot('score', '#step'); await p.T('k', '#step [data-a="mc:o"][data-id=a2]');
      await p.ev(() => { let q; while ((q = opQOpen())) T.k(`#step [data-a="o:q"][data-k="${q.k}"][data-v="2"]`); });
      same((await st()).vp, [2, 1], 'VP for two and one secured markers');
      await p.T('k', '#step [data-a="mc:del"][data-id=a2]'); same((await st()).vp, [1, 1], 'VP after taking back');
      await p.T('k', '#step [data-a="o:ok"][data-s="0"]'); ok(await p.ev(() => g().oq[2].ok[0] === 1), 'confirmed');
    },
    async 'control is scored'() {
      const f = await p.ev(() => Object.entries(OPSC).filter(([k, d]) => d.ctl && PACKS.ao25.crit.some(c => c[0] === k) && (d.ctl.length === 1)).map(x => x[0]));
      for (const c of f) {
        now = 'control is scored / ' + c;
        await p.T('game', { pack: 'ao25', layout: 'ao25-volkus-1', crit: c }); await p.T('step', 'fire', 2);
        for (const i of [0, 1, 2]) { await p.T('map', i); await p.T('mk', `[data-a="mc:ctl"][data-v="${i ? 0 : 1}"]`); }
        await p.T('step', 'endtp', 2);
        ok(await p.ev(() => opQs().filter(q => /^ctl/.test(q.k)).every(q => q.v != null)), 'the scoring step asks again who controls a marker');
      }
    },
    async 'every op with a marker'() {
      /* each mission action at a marker, entered on the map by an activated operative, ends up in the state of the game like the one of the activation */
      const l = await p.ev(() => ['prelim', 'ao24', 'ao25', 'ao26'].flatMap(k => PACKS[k] ? (PACKS[k].crit || []).filter(c => OPSC[c[0]] && (OPSC[c[0]].act || []).some(d => d.mk)).map(c => [k, c[0]]) : []));
      ok(l.length > 8, 'ops found: ' + l.length);
      for (const [pack, crit] of l) {
        now = 'every op with a marker / ' + pack + ' ' + crit;
        await p.T('game', { pack, layout: pack === 'ao26' ? 'ao26-volkus-5' : pack === 'ao25' ? 'ao25-volkus-1' : 'ao24-volkus-1', crit });
        await p.T('step', 'fire', 4); await p.T('used', 'a1', 'b1');
        const r = await p.ev(() => {
          const out = [];
          for (const d of opCrit().act.filter(x => x.mk)) {
            let done = 0;
            for (let i = 0; i < opMkN() && !done; i++) for (const s of [0, 1]) {
              const A = mcList(i).find(x => x.n === d.k), o = g().ops[s][0];
              if (done || !A || mcWhy(A, s, o, i)) continue;
              T.map(i); T.mk(`[data-a="mc:k"][data-k="op:${d.k}"]`); T.mk(`[data-a="mc:o"][data-id="${o.id}"]`);
              if (d.ask) T.mk('[data-a="mc:v"]');
              done = opEv(d.k, s, 4).some(e => e.m === i && e.id === o.id) && mcDid(o).some(x => x.n === d.k && x.m === i) ? 1 : 2;
            }
            out.push([d.k, done]);
          }
          return out;
        });
        r.forEach(([k, d]) => ok(d === 1 || (d === 0 && /Send Data|Reboot|Desecrate|Reroute Power|Pick up objective marker/.test(k)), `${k}: ${d === 2 ? 'not entered' : 'not possible'}`));
      }
    },
    async 'ao24 by hand'() {
      const c = 'Upload'; await p.ev(() => { window.__u = OPSC.Upload; delete OPSC.Upload; }); // an op without an entry
      await p.T('game', { pack: 'ao24', layout: 'ao24-volkus-1', crit: c }); await p.T('step', 'fire', 2);
      await p.T('map', 0); await p.ev(() => { const e = document.querySelector('#kzinfo [data-mks=o]'); e.value = '1'; e.dispatchEvent(new Event('change', { bubbles: true })); });
      ok(/Ben/.test(await p.ev(() => mksTxt(0))) && (await p.ev(() => document.querySelector('#kzinfo [data-mks=o]').value)) === '1', 'the lists take the choice');
      await p.T('start', 'a1'); await p.T('claim', 0, 'mis', 'a1'); ok(/^a1: Mission action, Objective 1/.test((await st()).did[0]), 'performed');
      await p.T('step', 'endtp', 2); ok(await p.locator(box).count(), 'check box'); await p.ev(() => { OPSC.Upload = window.__u; });
    },
    async sabotage() {
      await p.T('game', { mode: 'pve', mission: 'sabotage', layout: 'ao24-volkus-1', npo: [await npc()] }); await p.T('step', 'fire', 2);
      await p.T('start', 'a1'); await p.T('claim', 1, 'mis', 'a1'); same(await p.ev(() => [g().jm, g().act.acts[0][0], g().act.jq || 0]), [[1], 'mis', 0], 'active operative'); same((await st()).txt[1], 'sabotaged', 'map');
      await p.T('k', '#step [data-a=undoact]'); same(await p.ev(() => g().jm), [], 'taken back'); await p.ev(() => { g().act = null; g().turn = 0; }); await p.T('used', 'a2');
      await p.T('claim', 2, 'mis', 'a2'); same(await p.ev(() => g().jm), [2], 'afterwards'); same((await st()).did, ['a2: Sabotage, Objective 3'], 'overview'); await p.shot('sabotage');
      await p.T('step', 'endtp', 2); ok(await p.locator(box).count(), 'check box'); await p.T('k', '#step [data-a="mc:del"]'); same(await p.ev(() => g().jm), [], 'entry taken back');
    },
    async 'breach and escape'() {
      for (const mission of ['breach', 'escape']) {
        await p.T('game', { mode: 'pve', mission, layout: 'ao24-volkus-1', npo: [await npc()] }); await p.T('step', 'fire', 2); await p.T('map', 0);
        ok(/no function/.test(await p.T('info')), mission + ': marker says that it has no function'); await p.T('step', 'endtp', 2); ok(!(await p.locator(box).count()), mission + ': no check box');
      }
    },
    async nemesis() {
      const nm = { alg: 'IMPERIUM', sz: 'S', beh: '', w: [], tr: [], name: 'X' };
      for (const [mode, id, k] of [['njo', 'jo1'], ['njo', 'jo3'], ['njo', 'amb1'], ['nvs', 'no1'], ['nvs', 'no3'], ['nvs', 'no4'], ['nvs', 'amb2']]) {
        now = 'nemesis / ' + id;
        await p.T('game', { mode, nm: id, nv: id, nemon: [0, 0], layout: null, nnpo: mode === 'njo' ? [{ id: 'x1', k: await p.ev(() => Object.keys(NPOD)[0]) }] : [], nem: [nm, nm], nrole: 'off', nra: 0, amb1: 12 });
        await p.T('step', 'fire', id === 'no3' ? 3 : 2); await p.ev(() => { g().ops.flat().forEach(o => (o.res = 0)); });
        const who = id === 'no4' ? await p.ev(() => (g().mv.roles[0] === 'Advancing' ? 'a1' : 'b1')) : 'a1';
        await p.T('used', who); const b4 = await p.ev(() => JSON.stringify([g().mv, g().nvp, g().mks || 0]));
        await p.T('claim', 0, 'mis', who);
        ok((await p.ev(() => JSON.stringify([g().mv, g().nvp, g().mks || 0]))) !== b4 || id === 'no4', 'entered afterwards without effect');
        ok((await st()).did.some(x => x.startsWith(who)), 'not in the overview');
        if (/no[13]/.test(id)) {
          same((await st()).txt[0], 'secured · Anna', 'map');
          await p.T('step', 'endtp', id === 'no3' ? 3 : 2); await p.T('used', 'b1'); await p.locator(box).click(); await p.T('k', '#step [data-a="mc:i"][data-i="0"]'); await p.T('k', '#step [data-a="mc:k"]'); await p.T('k', '#step [data-a="mc:o"][data-id=b1]');
          same(await p.ev(() => g().nvp.map(l => l[g().tp - 1])), id === 'no3' ? [0, 2] : [0, 1], 'VP when the marker was secured by the other player');
        }
      }
    },
    async guard() {
      const g1 = async (c, x, tp) => { await p.T('game', c, x); await p.T('step', 'fire', tp || 2); await p.ev(() => { g().ops.flat().forEach(o => (o.st = 'X')); render(); }); return /Guard/i.test(await p.locator('#step').innerText()); };
      ok(!(await g1({})), 'Guard mentioned although nobody can perform it');
      ok(await g1({ t0: 'deathwatch', o0: ['dwma'] }), 'Guard not mentioned with a Deathwatch Marksman');
      ok(!(await p.ev(() => { const o = g().ops[0][0]; o.inc = true; o.w = 0; render(); return /Guard/i.test(document.querySelector('#step').innerText); })), 'Guard mentioned although the Marksman is incapacitated');
      ok(!(await g1({ mode: 'nvs', nv: 'amb2', nm: 'amb2' })), 'Nemesis: Guard mentioned');
    },
    async 'green side'() {
      const c = () => p.ev(() => { const L = curLay(); return [nemEl(L).c, nemEl(L).s, SIDEC[3][0], nemZn()]; });
      for (const id of ['jo1', 'jo2', 'jo3', 'jo4', 'amb1']) for (const role of id === 'jo4' ? ['off', 'def'] : ['off']) {
        now = 'green side / ' + id + ' ' + role;
        await p.T('game', { mode: 'njo', nm: id, nv: id, nemon: [0, 0], nnpo: [{ id: 'x1', k: 'x' }].slice(1), nem: [null, null], nrole: role, layout: null });
        const [col, side, green] = await c();
        Object.keys(side).forEach(k => ok((col[k] === green) === (side[k] === 1), `edge ${k} of side ${side[k]} has the colour ${col[k]}`));
        await p.T('map', 0); await p.shot('green-' + id + '-' + role);
      }
      now = 'green side / Nemesis Ops';
      await p.T('game', { mode: 'nvs', nv: 'no2', nm: 'no2', layout: null }); const [col, , green] = await c(); ok(!Object.values(col).includes(green), 'green between two players');
    },
    async 'weapons on the datacard'() {
      const r = await p.ev(() => {
        const out = [];
        for (const [team, d] of Object.entries(TD)) for (const t of d.ops) {
          if (!t.lo) continue;
          T.game({ t0: team, o0: [t.k] });
          const o = g().ops[0][0], L = loPairs(t.lo);
          for (const q of L) {
            o.lo = q.slice();
            const h = infoContent('xdc|0|' + o.id).h, all = loSplit(t.lo.flat(2)), has = loSplit(q.filter(Boolean));
            const E = document.createElement('div'); E.innerHTML = h;
            const rows = [...E.querySelectorAll('.wt tbody tr td:first-child')].map(x => x.textContent), want = t.wp.filter(w => !all.includes(wpBase(w[0])) || has.includes(wpBase(w[0]))).map(w => w[0]);
            if (JSON.stringify(rows) !== JSON.stringify(want)) out.push(team + ' ' + t.k + ' ' + q + ': ' + rows);
            if (loText(t.lo) && E.textContent.includes(loText(t.lo))) out.push(team + ' ' + t.k + ': options still listed');
          }
          o.lo = []; if (!infoContent('xdc|0|' + o.id).h.includes('</table>')) out.push(team + ' ' + t.k + ': no weapons');
        }
        return out;
      });
      same(r, [], 'weapons');
    },
  };
  for (const [k, f] of Object.entries(tests)) {
    if (ONLY && !k.includes(ONLY)) continue;
    now = k;
    try { await f(); } catch (e) { bad.push(now + ': ' + e.message.split('\n')[0].slice(0, 600)); }
  }
  await br.close();
  errs.forEach(e => bad.push('error on the page: ' + e));
  console.log(bad.length ? bad.join('\n') + `\nFAILED (${bad.length} of ${n})` : `OK (${n} checks)`);
  process.exit(bad.length ? 1 : 0);
})();

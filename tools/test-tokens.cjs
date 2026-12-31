#!/usr/bin/env node
/* Checks every token and team marker in src/rules/tokens.js, plus a made-up team added through window.KTX.
   node tools/test-tokens.cjs [--file F] [--shots DIR]   (default file: source/artifact.html) */
const { browser } = require('./browser.cjs');
const path = require('path'), fs = require('fs'), os = require('os');
const arg = (n, d) => { const i = process.argv.indexOf('--' + n); return i < 0 ? d : process.argv[i + 1]; };
const FILE = path.resolve(arg('file', path.join(__dirname, '..', 'source', 'artifact.html'))), SHOTS = arg('shots');
const HOOK = 'function save() {', page0 = fs.readFileSync(FILE, 'utf8');
if (page0.split(HOOK).length !== 2) throw Error('hook place not found');
const TMP = path.join(fs.mkdtempSync(path.join(os.tmpdir(), 'kttok-')), 'page.html');
fs.writeFileSync(TMP, page0.replace(HOOK, () => 'window.__ev = s => eval(s);\n' + HOOK));
let n = 0;
const bad = [], ok = (c, m) => { n++; if (!c) bad.push(m); };
/* a future team: a level with pips, letters instead of a symbol, a marker */
const NEW = {
  group: 'Xenos', slug: 'test-team', name: 'Test Team',
  tokens: [
    { k: 'rage', n: 'Fury Level', t: 'Test level.', sym: 'star', col: '#ff5a4d', on: 'own', lv: ['0', '1', '2', '3'], start: 2 },
    { k: 'marked', n: 'Marked', t: 'Test token.', sym: 'Ma', col: '#6fc3ff', on: 'foe', bad: 1 },
  ],
  markers: [{ k: 'beacon', n: 'Beacon', t: 'Test marker.', sym: 'star', col: '#ffd34d', r: 3 }],
};
(async () => {
  const br = await browser.launch(), errs = [];
  const open = async (teams, x, vp) => {
    const p = await (await br.newContext(vp || { viewport: { width: 1200, height: 900 } })).newPage();
    await p.route(/^https?:/, r => r.abort());
    p.on('pageerror', e => errs.push(teams.join() + ': ' + e.message));
    await p.addInitScript(t => { window.KTX = { teams: [t], packs: {}, killzones: {}, equip: [], modes: {} }; }, NEW);
    await p.goto('file://' + TMP);
    p.ev = (f, a) => p.evaluate(([s, a]) => window.__ev('(' + s + ')')(a), [String(f), a]);
    await p.ev(([teams, x]) => {
      Object.assign(S.cfg, { mode: 'pvp', pack: 'ao26', crit: 'Secure', layout: 'ao26-volkus-1', ok: [true, true] }, x);
      teams.forEach((t, i) => {
        setTeam(i, t);
        const p = S.cfg.p[i], T = TD[t];
        p.tac = '__c'; p.tacCustom = 'T'; p.name = ['Anna', 'Ben'][i];
        p.roster = T ? T.ops.map((o, j) => ({ id: 'p' + i + j, name: o.n, w: o.w, apl: o.apl, tpl: o.k })) : [{ id: 'p' + i + '0', name: 'Trooper', w: 10, apl: 2 }];
        if (T) T.eq.slice(0, 4).forEach(e => (p.equip['f:' + e[0]] = 1));
      });
      startGame();
      S.g.step = 'fire'; S.g.turn = 0; S.g.init = 0;
      render();
    }, [teams, x || {}]);
    return p;
  };
  const probe = await open(['angel-of-death', 'angel-of-death']);
  const teams = await probe.ev(() => [...new Set(Object.keys(TD).concat(Object.keys(TOKT), Object.keys(TMKT)))].filter(t => t !== '*'));
  await probe.close();
  const one = async t => {
    const foe = t === 'angel-of-death' ? 'plague-marines' : 'angel-of-death', p = await open([t, foe]);
    const r = await p.ev(t => {
      const out = [], bad = (c, m) => { if (!c) out.push(t + ' ' + m); }, vis = (s, o, k) => [...document.querySelectorAll('#p-ops .tkb')].some(b => b.dataset.k === `tok|${s}|${o.id}|${k}`);
      S.tab = 'ops'; render(); // both teams are listed in the Operatives tab
      let n = 0;
      const G = S.g,
        id0 = G.ops[0][0].id,
        STATE = [
          [/^wctm$/, () => (G.wcF = [{ id: id0 }, null])],
          [/^lggri$/, () => (G.lgG = [1, 0])],
          [/^mani/, () => (G.ldM = [[1, 2], []])],
          [/^ncpo/, () => (G.ncO = [[0, 1, 2, 3], []])],
          [/^wfsto$/, () => (G.wfS = [1, 0]), () => (G.wfS = null)],
          [/^cnn/, () => (G.cnO = [1, 0]), () => (G.cnO = null)],
          [/^hkr/, () => G.ops[0].slice(0, 8).forEach(o => Object.assign(o, { hkR: 1 })), () => G.ops[0].forEach(o => delete o.hkR)],
          [/^hkdp$/, () => (G.lst = [{ hkhd: { id: id0, by: id0 } }, {}]), () => (G.lst = null)],
          [/^hknm$/, () => (G.lst = [{ hkcn: { id: id0, by: id0 } }, {}]), () => (G.lst = null)],
          [/^mwwm$/, () => (G.mwW = [id0, 0])],
          [/^sctr/, () => (G.scF = [{ trip: 2 }, {}])],
          [/^hymn/, () => G.ops[0].forEach(o => o.tpl === 'x' && (o.tpl = 'hyir')), () => G.ops[0].forEach(o => o.tpl === 'hyir' && (o.tpl = 'x'))],
          [/^hyfk$/, () => (G.hyF = [1, 0]), () => (G.hyF = null)],
          [/^wytr/, () => (G.wyX = null), () => (G.wyX = [{ 1: 1, 2: 1 }, {}])],
          [/^bbex$/, () => (G.bbX = [1, 0]), () => (G.bbX = null)],
          [/^hsat$/, () => (G.hsK = ['a', 0]), () => (G.hsK = null)],
          [/^hsde$/, () => (G.hsK = ['d', 0]), () => (G.hsK = null)],
          [/^hspa$/, () => (G.hsP = [1, 0]), () => (G.hsP = null)],
          [/^hsvy/, () => (G.hsV = [[{ i: 1 }, { i: 2 }], []]), () => (G.hsV = null)],
          [/^xvam$/, () => (G.xvM = [1, 0]), () => (G.xvM = null)],
          [/^fkpm$/, () => (G.fkP = [1, 0]), () => (G.fkP = null)],
          [/^bcbk/, () => (G.bcK = [1, 0]), () => (G.bcK = null)],
          [/^ccmv/, () => (G.ccV = [1, 0]), () => (G.ccV = null)],
          [/^exnu/, () => (G.exN = [1, 0]), () => (G.exN = null)],
          [/^gxtc/, () => (G.gxS = [1, 0]), () => (G.gxS = null)],
          [/^nbb[123]/, () => (G.nbB = [3, 0]), () => (G.nbB = null)],
          [/^nbws/, () => (G.nbW = [1, 0]), () => (G.nbW = null)],
          [/^kob/, () => (G.koB = [3, 0]), () => (G.koB = null)],
          [/^mdp/, () => (G.mdP = [1, 0]), () => (G.mdP = null)],
          [/^mdwd/, () => (G.mdW = [1, 0]), () => (G.mdW = null)],
          [/^nvab/, () => (G.nvB = [1, 0]), () => (G.nvB = null)],
          [/^wkpm/, () => (G.wkP = [1, 0]), () => (G.wkP = null)],
          [/^wkdm/, () => (G.wkD = [1, 0]), () => (G.wkD = null)],
          [/^wkb/, () => (G.wkB = [3, 0]), () => (G.wkB = null)],
          [/^nbat$/, () => (G.nbO = ['a', 0]), () => (G.nbO = null)],
          [/^nbde$/, () => (G.nbO = ['d', 0]), () => (G.nbO = null)],
          [/^rtt[12]$/, () => (G.rtT = null), () => (G.rtT = [2, 0])],
          [/^scbt$/, () => (G.scF = [{ trap: 1 }, {}])],
        ];
      (TOKT[t] || []).concat(TOKT['*']).forEach(D => {
        n++;
        const s = D.on === 'foe' ? 1 : 0, at = D.op ? S.g.ops[s].findIndex(x => D.op.includes(x.tpl)) : 0, o = S.g.ops[s][at], now = () => S.g.ops[s][at];
        if (!o) return bad(0, D.k + ': no operative can have it');
        bad(!D.op || !tokDef(s, S.g.ops[s].find(x => !D.op.includes(x.tpl)), D.k), D.k + ': offered to the wrong operative');
        bad(/^#[0-9a-f]{6}$/i.test(D.col) && D.t && SRC[D.c || 'R'], D.k + ': colour, text or source missing');
        bad(tokDef(s, o, D.k) === D, D.k + ': not offered to the operative');
        bad(D.on === 'foe' ? !tokDef(0, S.g.ops[0][0], D.k) : D.core || !tokDef(1, S.g.ops[1][0], D.k), D.k + ': offered to the wrong side');
        bad(!D.kw || infoContent(D.kw), D.k + ': rule text missing');
        if (D.get) return;
        const v0 = tokVal(s, o, D);
        if (D.lv) bad(v0 === (D.start || 0) && vis(s, o, D.k), D.k + ': start level or symbol wrong');
        else bad(!v0 && !vis(s, o, D.k), D.k + ': shown without being there');
        /* minus and plus go one level at a time */
        (D.lv ? [...D.lv.keys()].slice(0, D.start || 0).reverse().concat([...D.lv.keys()].slice(1)) : [1, 0]).forEach(v => {
          showInfo(`tok|${s}|${o.id}|${D.k}`);
          const b = document.querySelector(`#info-b [data-a=tok][data-v="${v}"]`);
          if (!b) return bad(0, D.k + ': no button for ' + v);
          b.click();
          bad(tokVal(s, now(), D) === v, D.k + ': value ' + v + ' not set');
          bad(vis(s, o, D.k) === !!(D.lv || v), D.k + ': symbol wrong at ' + v);
          bad(!v || fxOwn(s, now()).some(e => e.tk && e.n.startsWith(D.n)) === !(D.lv || D.used), D.k + ': active effects wrong (a level or "used up" is no effect)');
          bad(!D.used || !v || document.querySelector(`#step .tkb.usd[data-k="tok|${s}|${o.id}|${D.k}"]`), D.k + ': not crossed out');
          hideInfo();
        });
        if (D.tp) {
          tokUse(now(), D.k);
          tokReady();
          bad(!tokVal(s, now(), D), D.k + ': still there after the Ready step');
        }
        const o2 = now(), i0 = o2.inc;
        o2.inc = true; bad(tokBar(s, o2) === '', D.k + ': shown on an incapacitated operative'); o2.inc = i0;
      });
      (TMKT[t] || []).forEach(M => {
        n++;
        if (M.ploy) {
          bad(!tmkDefs(0).includes(M), M.k + ': offered before the ploy is used');
          S.g.used[0][S.cfg.p[0].ploys.find(x => x.n === M.ploy).id] = 1;
        }
        /* Tunnel marker 0 is there from the set-up on, 1-4 and the Gas marker exist after their gambit */
        /* Drop markers and Neutron Fallout markers: numbers of those in play */
        if (/^(drop|fal)/.test(M.k)) {
          S.g.aqMk = S.g.falN = null;
          bad(!tmkDefs(0).some(x => x.k === M.k), M.k + ': offered too early');
          S.g.aqMk = [[1, 2], []];
          S.g.falN = [8, 0];
        } else if (M.ask && M.on && STATE.some(x => x[0].test(M.k))) {
          /* the state of the game in which the marker exists */
          const [, on, off] = STATE.find(x => x[0].test(M.k));
          (off || (() => (G.ldM = G.ncO = G.scF = null)))();
          bad(!tmkDefs(0).some(x => x.k === M.k), M.k + ': offered too early');
          on();
        } else if (M.ask && M.on && M.k !== 'tun0') {
          S.g.tun = S.g.gasTP = null;
          bad(!tmkDefs(0).some(x => x.k === M.k), M.k + ': offered too early');
          S.g.tun = [4, 4];
          S.g.gasTP = [S.g.tp, 0];
        }
        bad(tmkDefs(0).some(x => x.k === M.k), M.k + ': not offered');
        bad(!M.info || infoContent(M.info), M.k + ': rule text missing');
        S.tab = 'kz'; render();
        bad(document.querySelector(`#kzinfo [data-kz=tmk-put][data-v="0|${M.k}"]`), M.k + ': no Place button');
        KTK.putAt('0|' + M.k, 5, 6);
        bad(tmkOn().some(x => x.M.k === M.k && x.m.x === 5 && x.m.y === 6), M.k + ': not placed');
        KTK.setSel(`tmk:0|${M.k}`);
        bad(document.getElementById('kzinfo').textContent.includes(M.n), M.k + ': no explanation');
        tmkReady();
        bad(!!tmkGet(0, M.k) === !M.tp, M.k + ': wrong after the Ready step');
        tmkDel(0, M.k); KTK.setSel(null); bad(!tmkOn().some(x => x.M.k === M.k), M.k + ': not removed');
      });
      return { out, n };
    }, t);
    n += r.n; bad.push(...r.out);
    await p.close();
  };
  /* four pages at a time: all kill teams at once are too much for one browser */
  const queue = teams.slice();
  await Promise.all([0, 1, 2, 3].map(async () => { while (queue.length) await one(queue.shift()); }));
  /* carried marker: set by Pick Up Marker, gone when the action is taken back */
  let p = await open(['goremonger', 'sanctifiers']);
  const c = await p.ev(() => {
    const o = S.g.ops[0][0]; S.g.act = { s: 0, id: o.id, acts: [], ca: false, bk: {}, ok: 1, cr: 0 }; o.order = 'E'; render();
    const v = () => tokVal(0, S.g.ops[0][0], TOKT['*'][0]), L = [];
    document.querySelector('#step [data-a=do][data-k=pick]').click(); L.push(v());
    document.querySelector('#step [data-a=undoact][data-act=pick]').click(); L.push(v());
    return L.join();
  });
  ok(c === '1,0', 'Pick Up Marker sets the carried marker, taking it back removes it: ' + c);
  /* Doused: Blaze gets Seek once, then the token is gone */
  const s = await p.ev(() => {
    S.g.act = null;
    const d = D(), a = S.g.ops[1].find(o => tplOf(1, o).wp.some(w => w[1] === 'R' && /Blaze/.test(w[6]))), t = S.g.ops[0][1], w = tplOf(1, a).wp.find(w => w[1] === 'R' && /Blaze/.test(w[6]));
    Object.assign(d, { mode: 'shoot', as: 1, ds: 0, aop: a.id, dop: t.id, aw: wpObj(w), res: null });
    Object.assign(d.cond, { cover: 'heavy', tord: 'C', near2: false, van: false, obs: false });
    const val = () => !JSON.stringify(defPlan(evalAtk(0, [{ v: 1 }, { v: 1 }]))).includes('Not a valid target');
    const r = [val()];
    t.tok.doused = 1; r.push(val());
    d.res = { a: [{ v: 1 }], d: [] };
    onDiceClick('d-apply', document.body); r.push(!!S.g.ops[0][1].tok.doused);
    return r.join();
  });
  ok(s === 'false,true,false', 'Doused gives Seek and is removed: ' + s);
  /* NPOs and Nemeses take enemy tokens but have none of their own */
  const np = await p.ev(() => { const t = tokDefs(1, { id: 'x', beh: 'b', tok: {} }).map(D => D.k).join(), m = tokDefs(1, { id: 'y', nem: {}, tok: {} }).map(D => D.k).join(); return t + '/' + m; });
  ok(np === 'bleed/bleed,carry', 'tokens of NPOs and Nemeses: ' + np);
  await p.close();
  if (SHOTS) {
    fs.mkdirSync(SHOTS, { recursive: true });
    p = await open(['goremonger', 'sanctifiers'], {}, { viewport: { width: 1200, height: 1000 }, deviceScaleFactor: 2 });
    await p.ev(() => {
      const [A, B] = S.g.ops; A[0].gore = 2; A[1].gore = 0; A[2].tok = { blaze: 1, doused: 1 }; A[0].w -= 4; A[1].tok = { carry: 1 }; B[0].tok = { bleed: 1 }; B[2].w = 3; S.g.orator = [null, B[0].id];
      S.tab = 'kz'; KTK.cmd('map'); KTK.putAt('0|totem', 5, 6); KTK.putAt('0|cadaver', 9, 14); hideInfo(); render();
    });
    await p.waitForTimeout(600);
    await p.screenshot({ path: path.join(SHOTS, 'desktop.png') });
    await p.locator('#p-kz').screenshot({ path: path.join(SHOTS, 'map.png') });
    await p.setViewportSize({ width: 390, height: 844 }); await p.waitForTimeout(300);
    await p.locator('#step').screenshot({ path: path.join(SHOTS, 'phone.png') });
    await p.ev(() => showInfo('tok|0|' + S.g.ops[0][0].id + '|gore')); await p.waitForTimeout(200);
    await p.screenshot({ path: path.join(SHOTS, 'info.png') });
    await p.ev(() => showInfo('fx|0|' + S.g.ops[0][2].id)); await p.waitForTimeout(200);
    await p.screenshot({ path: path.join(SHOTS, 'effects.png') });
  }
  await br.close();
  errs.forEach(e => bad.push('error: ' + e));
  console.log(bad.length ? 'FAILED:\n- ' + bad.join('\n- ') : `OK: ${n} tokens, markers and rules in ${teams.length} teams (one made up), no errors`);
  process.exit(bad.length ? 1 : 0);
})();

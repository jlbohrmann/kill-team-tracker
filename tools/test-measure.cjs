#!/usr/bin/env node
/* Measuring on the map (src/rules/measure.js) and control of markers (src/rules/control.js): distances, lines of sight, cover and obscured, the conditions of the
   rules in words, the boxes of an attack, every rule about control.   node tools/test-measure.cjs [--file F] [--only TEXT] [--shots DIR] [--list]  (--list: conditions that the map cannot answer) */
const { browser } = require('./browser.cjs');
const path = require('path'),
  fs = require('fs'),
  os = require('os');
const arg = (n, d) => { const i = process.argv.indexOf('--' + n); return i < 0 ? d : process.argv[i + 1]; };
const FILE = path.resolve(arg('file', path.join(__dirname, '..', 'source', 'artifact.html'))), SHOTS = arg('shots'), ONLY = arg('only', '').toLowerCase(), LIST = process.argv.includes('--list');
const HOOK = 'function save() {', page0 = fs.readFileSync(FILE, 'utf8');
if (page0.split(HOOK).length !== 2) throw Error('hook place not found');
const TMP = path.join(fs.mkdtempSync(path.join(os.tmpdir(), 'ktms-')), 'page.html');
fs.writeFileSync(TMP, page0.replace(HOOK, () => 'window.__ev = s => eval(s);\n' + HOOK));
let n = 0, now = '', br;
const bad = [], errs = [];
const ok = (c, m) => { n++; if (!c) bad.push(now + ': ' + m); };
const same = (a, b, m) => ok(JSON.stringify(a) === JSON.stringify(b), `${m}: ${JSON.stringify(a)} instead of ${JSON.stringify(b)}`);
async function open(size) {
  const p = await (await br.newContext(size === 'phone' ? { viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true } : { viewport: { width: 1280, height: 900 } })).newPage();
  p.setDefaultTimeout(12000);
  await p.route(/^https?:/, r => r.abort());
  p.on('pageerror', e => errs.push(now + ': ' + e.message + ' ' + String(e.stack).split('\n').slice(1, 4).join(' ')));
  await p.goto('file://' + TMP);
  p.ev = (f, a) => p.evaluate(([s, a]) => window.__ev('(' + s + ')')(a), [String(f), a]);
  /* two teams with one operative of each kind; the first Turning Point's Firefight phase, map 1 of Approved Ops 2026 */
  p.game = (teams, x = {}) => p.ev(({ teams, x }) => {
    Object.assign(S.cfg, { mode: 'pvp', pack: 'ao26', crit: 'Secure', layout: 'ao26-volkus-1', ok: [true, true] }, x.cfg || {});
    teams.forEach((t, i) => {
      setTeam(i, t);
      const p = S.cfg.p[i];
      p.tac = '__c'; p.tacCustom = 'T'; p.name = ['Anna', 'Ben'][i];
      p.roster = TD[t].ops.map((o, j) => ({ id: 'ab'[i] + (j + 1), name: o.n, w: o.w, apl: o.apl, tpl: o.k }));
      p.equip = {};
      ((x.eq || [])[i] || []).forEach(k => (p.equip[k] = 1));
    });
    startGame();
    Object.assign(S.g, { setupWin: 0, dzo: 0, init: 0, turn: 0, step: 'fire', tp: 2 }, x.g || {});
    S.g.ops.flat().forEach(o => ((o.st = 'R'), (o.order = 'E'), (o.res = 0)));
    render();
  }, { teams, x });
  /* {a1: [x, y, z]} */
  p.put = (at, clear) => p.ev(({ at, clear }) => {
    if (clear) S.g.ops.flat().forEach(o => delete o.at);
    Object.entries(at).forEach(([id, [x, y, z]]) => { S.g.ops.flat().find(o => o.id === id).at = Object.assign({ x, y }, z ? { z } : {}); });
    render();
  }, { at, clear });
  return p;
}
const T = {}, AM = 'angel-of-death';
T['distance, visible, cover and obscured'] = async () => {
  const p = await open();
  await p.game(['plague-marines', 'angel-of-death']);
  const Q = (a, b) => p.ev(([a, b]) => { const f = i => S.g.ops.flat().find(o => o.id === i); return { d: mDist(f(a), f(b)), v: mVis(f(a), f(b)), c: mCover(f(a), f(b)) }; }, [a, b]);
  await p.put({ a1: [2, 1], b2: [8, 1] });
  let r = await Q('a1', 'b2');
  const R = await p.ev(() => S.g.ops.flat().filter(o => o.at).map(o => baseOf(sideOf(o), o).d[0] / 50.8));
  ok(Math.abs(r.d - (6 - R[0] - R[1])) < 0.01, 'distance from base to base: ' + r.d);
  same([r.v, r.c.cover, r.c.obs], [true, 'none', false], 'open ground');
  /* the same operative one floor up */
  await p.put({ b2: [8, 1, 4] });
  ok((await Q('a1', 'b2')).d > r.d + 1, 'the height counts');
  /* every way that is said to be free or closed agrees with tools/los.cjs */
  const L = require('./los.cjs'), P = L.pieces('ao26-volkus-1');
  let diff = [];
  for (const [a, b] of [[[2, 1], [28, 21]], [[15, 11], [24, 12]], [[10, 10], [14, 18]], [[21, 2], [21, 20]], [[3, 11], [27, 11]], [[11, 2], [19, 9]]]) {
    await p.put({ a1: a, b2: b });
    const v = (await Q('a1', 'b2')).v, w = L.visible(P, { x: a[0], y: a[1] }, { x: b[0], y: b[1] }).seen;
    if ((v === true && w < 0.02) || (v === false && w > 0.2)) diff.push([a, b, v, w]);
  }
  same(diff, [], 'lines of sight');
  /* Light and Heavy barricades from the equipment: close to the target = cover, in the middle = obscured (only Heavy) */
  const bar = (k, x) => p.ev(([k, x]) => { S.cfg.p[0].equip = {}; S.g.eq = [{ [k]: 1 }, {}]; S.g.tmk = [{ k: k === 'lbar' ? 'lbar1' : k, s: 0, x, y: 1, r: 90 }]; render(); return mBars().length; }, [k, x]);
  await p.put({ a1: [2, 1], b2: [12, 1] });
  same(await bar('lbar', 10.6), 1, 'the barricade counts');
  r = await Q('a1', 'b2'); same([r.c.cover, r.c.obs], ['light', false], 'behind a Light Barricade');
  await bar('hbar', 10.8); r = await Q('a1', 'b2'); same([r.c.cover, r.c.obs], ['heavy', false], 'behind a Heavy Barricade');
  await bar('hbar', 6.5); r = await Q('a1', 'b2'); same(r.c.cover, 'none', 'a Heavy Barricade in the middle gives no cover');
  await bar('pbar', 10.2); r = await Q('a1', 'b2'); same(r.c.cover, 'none', 'a portable barricade only covers who is connected to it');
  /* time for one answer */
  await p.put({ a1: [3, 20], b2: [28, 2] });
  const ms = await p.ev(() => { const t = performance.now(); for (let i = 0; i < 5; i++) { MCA = { k: '' }; const [a, b] = S.g.ops.flat().filter(o => o.at); mVis(a, b); mCover(a, b); } return (performance.now() - t) / 5; });
  ok(ms < 120, 'one answer takes ' + Math.round(ms) + ' ms');
  if (LIST) console.log('one answer: ' + ms.toFixed(1) + ' ms');
};
T['conditions of all rules in words'] = async () => {
  const p = await open(),
    teams = await p.ev(() => Object.keys(RULES)),
    no = {}, yes = {};
  for (const t of teams) {
    await p.game([t, t === 'plague-marines' ? 'angel-of-death' : 'plague-marines']);
    const r = await p.ev(() => {
      S.g.ops.forEach((l, s) => l.forEach((o, i) => (o.at = { x: 2 + (i % 13) * 2.1, y: (s ? 14 : 1) + Math.floor(i / 13) * 2.2 })));
      render();
      const s = 0, me = S.g.ops[0], foe = S.g.ops[1][0], out = [];
      (RULES[teamOf(0)] || []).filter(e => e.ask && !e.vars).forEach(e => {
        const o = me.find(o => !e.op || e.op.includes(o.tpl)) || me[0], side = e.r.includes('a') ? 0 : 1, d = D();
        Object.assign(d, { mode: e.m.includes('s') ? 'shoot' : 'fight', as: side ? 1 : 0, ds: side ? 0 : 1, aop: side ? foe.id : o.id, dop: side ? o.id : foe.id });
        const c = { side, s: 0, xs: 1, o, x: foe, w: { n: '', x: [], r: {} }, xw: { r: {} }, d, shoot: d.mode === 'shoot' };
        let q = ''; try { q = rAsk(e, c); } catch (x) { return; }
        if (q) { const m = mSay(q, c); out.push([q, m && m.ok, m && m.d]); }
      });
      return out;
    });
    r.forEach(([q, v]) => ((v == null ? no : yes)[q] = t));
  }
  /* a choice of the player is never answered */
  same(Object.keys(yes).filter(q => /^(use|inflict|Piercing|Lethal|Hit)|once per/.test(q)), [], 'choices of the player');
  const dist = Object.keys(no).filter(q => /within|more than/.test(q) && !/^use|once per|, |Matrix|STORM|Terrain|terrain/i.test(q));
  if (LIST) console.log(Object.keys(yes).length + ' answered\n' + Object.keys(yes).join('\n') + '\n\nnot answered:\n' + Object.keys(no).map(k => k + '  | ' + no[k]).join('\n'));
  ok(Object.keys(yes).length > 58, 'only ' + Object.keys(yes).length + ' conditions are answered');
  ok(dist.length < 25, dist.length + ' distances are not answered');
};
T['boxes and conditions of an attack'] = async () => {
  for (const size of ['pc', 'phone']) {
    const p = await open(size);
    await p.game(['warpcoven', 'phobos-strike-team']);
    /* the target next to a Sorcerer (Phobos shoots at a Tzaangor beside its Icon Bearer) */
    const id = await p.ev(() => { const f = (s, k) => S.g.ops[s].find(o => o.tpl === k).id; return { tz: f(0, 'wctw'), ic: f(0, 'wcti'), ph: f(1, 'phiw') }; });
    await p.put({ [id.tz]: [12, 1], [id.ic]: [14, 1], [id.ph]: [3, 1] });
    await p.ev(id => { S.g.turn = 1; S.g.init = 1; S.g.act = { s: 1, id: id.ph, acts: [], ok: 1, cr: 0 }; S.tab = 'ops'; actAdd('sht', 1, 'Shoot'); atkStart('sht'); atkAim([0, opAt(0, id.tz)]); render(); }, id);
    const box = () => p.ev(() => [...document.querySelectorAll('#atk .ckl')].filter(l => /Herd Banner/.test(l.textContent)).map(l => [l.querySelector('input').checked, !!l.closest('.mnd'), l.textContent.replace(/\s+/g, ' ')]));
    let b = await box();
    ok(b.length === 1 && b[0][0] && !b[0][1] && /0\.\d"/.test(b[0][2]), size + ': Herd Banner is ticked with its distance: ' + JSON.stringify(b));
    ok(/From the map: .*7\.\d" away.*visible/.test(await p.ev(() => (document.querySelector('.mpl') || {}).textContent || '')), size + ': distance to the target');
    ok(await p.ev(() => /7\.\d"/.test((document.querySelector('[data-a="at-tg"].sel') || {}).textContent || '')), size + ': distance in the list of targets');
    if (SHOTS) await p.screenshot({ path: SHOTS + '/attack-' + size + '.png', fullPage: true });
    /* switched off by hand: it stays off, on the map it changes nothing */
    await p.ev(() => { const l = [...document.querySelectorAll('#atk .ckl')].find(l => /Herd Banner/.test(l.textContent)).querySelector('input'); l.checked = false; l.dispatchEvent(new Event('change', { bubbles: true })); });
    b = await box(); ok(b.length === 1 && !b[0][0], size + ': the player can switch it off: ' + JSON.stringify(b));
    /* the bearer moves away: measured again and folded away */
    await p.put({ [id.ic]: [24, 1] });
    await p.ev(id => { S.g.ops[1].find(o => o.id === id.ph).at.x = 3.1; render(); }, id);
    b = await box(); ok(b.length === 1 && !b[0][0] && b[0][1], size + ': too far away, folded: ' + JSON.stringify(b));
    if (SHOTS) await p.screenshot({ path: SHOTS + '/attack2-' + size + '.png', fullPage: true });
    /* the shooter has moved: the question comes back, with a button to place it */
    await p.ev(id => { S.g.ops[1].find(o => o.id === id.ph).at.mv = 1; render(); }, id);
    ok(await p.ev(() => /has moved since it was placed/.test(document.querySelector('#atk').textContent) && !!document.querySelector('#atk [data-a="pl-go"]')), size + ': old place');
    b = await box(); ok(b.length === 1 && b[0][1] === false || b.length === 1, size + ': box of the bearer');
  }
};
/* [team, tpl on the marker, enemy team, its tpl, total, enemy total, who, setup] */
T['control of a marker with every rule'] = async () => {
  const p = await open(), M = await p.ev(() => { S.cfg.layout = 'ao26-volkus-1'; return 0; });
  const run = async (a, b, x = {}) => {
    await p.game([a, b]);
    return p.ev(x => {
      const G = S.g, m = mkNow()[2], f = (s, k) => G.ops[s].find(o => o.tpl === k), spots = [[-1.45, 0], [1.45, 0], [0, 1.45], [0, -1.45], [1.05, 1.05]];
      if (x.do) eval('(' + x.do + ')')(G, f);
      let j = 0;
      (x.on || []).forEach(([s, k, dx, dy]) => { const o = f(s, k), q = spots[j++]; if (!o) throw Error('no ' + k); o.at = { x: m.x + (dx != null ? dx : q[0]), y: m.y + (dy != null ? dy : q[1]) }; });
      if (x.after) eval('(' + x.after + ')')(G, f, m);
      render();
      const r = ctlOf(2);
      return r && { t: r.t.slice(0, 2), l: r.l.map(y => y[1]) };
    }, Object.assign({}, x, { do: x.do && String(x.do), after: x.after && String(x.after) }));
  };
  const is = async (n, a, b, x, t, re) => { const r = await run(a, b, x); same(r && r.t, t, n + ' ' + JSON.stringify(r && r.l)); if (re) ok(re.test(((r || {}).l || []).join('; ')), n + ' is named: ' + JSON.stringify(r && r.l)); };
  const  k = await p.ev(() => TD['angel-of-death'].ops.map(o => o.k).slice(0, 3)), en = [1, k[1]];
  await is('one on each side', 'plague-marines', AM, { on: [[0, 'war'], en] }, [3, 3]);
  await is('Icon Bearer', 'plague-marines', AM, { on: [[0, 'icon'], en] }, [4, 3], /Icon Bearer \+1/);
  await is('Drone', 'pathfinders', AM, { on: [[0, 'pfgd'], en] }, [1, 3], /Drone −1/);
  await is('Terror', 'phobos-strike-team', AM, { on: [[0, 'phrw'], en] }, [3, 2], /Terror −1/);
  await is('Steadfast', 'hierotek-circle', AM, { on: [[0, 'hkds'], en] }, [3, 3], /Steadfast/);
  await is('Mutoid Vermin', 'gellerpox-infected', AM, { on: [[0, 'gxfl'], en] }, [2, 2], /Horrifying Shrieking/);
  await is('Cult Icon', 'brood-brother', AM, { on: [[0, 'bbic'], en] }, [3, 3], /Cult Icon \+1/);
  await is('Cherub', 'sanctifiers', AM, { on: [[0, 'cher'], en] }, [1, 3], /Cherub −1/);
  await is('Expendable', 'spectre-squad', AM, { on: [[0, 'spbe'], en] }, [0, 3]);
  await is('Creatures of Nightmare', 'chaos-cult', AM, { on: [[0, 'ccmu'], en], do: G => (G.used[0][ployBy(0, 'Creatures of Nightmare').id] = 1) }, [2, 2], /Creatures of Nightmare −1/);
  await is('Frenzy', 'fellgor-ravager', AM, { on: [[0, 'fgdk'], en] }, [3, 3], /Icon Bearer/);
  await is('Need Keeps on its marker', 'hearthkyn-salvager', AM, { on: [[0, 'hsth'], en], do: G => (G.used[0][ployBy(0, 'Need Keeps').id] = 1), after: (G, f, m) => (G.tmk = [{ k: 'hsnk', s: 0, x: m.x, y: m.y }]) }, [3, 3], /Need Keeps \+1/);
  await is('Lock It Down on the selected marker', 'imperial-navy-breacher', AM, { on: [[0, 'nbse'], en], do: (G, f) => { f(0, 'nbse').tok = { nblk: 1 }; ctlSelDo(0, 'Lock It Down', 2); } }, [3, 3], /Lock It Down \+1/);
  await is('Lock It Down on another marker', 'imperial-navy-breacher', AM, { on: [[0, 'nbse'], en], do: (G, f) => { f(0, 'nbse').tok = { nblk: 1 }; ctlSelDo(0, 'Lock It Down', 1); } }, [2, 3]);
  await is('Brutal Display', AM, 'hand-of-the-archon', { on: [[0, k[1]], [1, 'hadu']], do: G => G.ops[0].forEach(o => (o.tok = { habd: 1 })) }, [0, 2], /Brutal Display/);
  /* Irrefutable Report wins against any total; the answer is offered at the end of the Turning Point */
  await run('inquisitorial-agent', AM, { on: [[0, 'iqas'], en] });
  const w = await p.ev(() => { S.g.ops.flat().forEach(o => !o.at && (o.inc = 1)); render(); return ctlOf(2).w; });
  same(w, 0, 'Irrefutable Report controls');
  same(await p.ev(() => { S.cfg.crit = 'Sacred Ground'; S.g.step = 'endtp'; opEnter('endtp'); render(); return [0, 1, 2].map(i => S.g.oq[S.g.tp].a['ctl' + i]); }), [2, 2, 0], 'filled in when the Turning Point ends');
  /* operatives without a place: nothing is claimed */
  await run('inquisitorial-agent', AM, { on: [[0, 'iqas'], en] });
  same(await p.ev(() => ctlOf(2).w), null, 'not certain while operatives are missing on the map');
};
T['terrain that changes and the second Ammo Cache'] = async () => {
  const p = await open();
  /* Break Stuff takes a barricade away: it gives no cover any more */
  await p.game(['wrecka-krew', AM], { eq: [[], ['lbar']] });
  const fi = await p.ev(() => S.g.ops[0].find(o => o.tpl === 'wkfi').id);
  await p.put({ [fi]: [2, 1], b2: [8, 1] }, 1);
  const cov = () => p.ev(id => mCover(S.g.ops[0].find(o => o.id === id), S.g.ops[1][1]).cover, fi);
  await p.ev(() => { S.g.tmk = [{ k: 'lbar1', s: 1, x: 7, y: 1, r: 90 }]; render(); });
  same(await cov(), 'light', 'cover behind the barricade');
  await p.ev(id => { tmAskQ(0, 'wkbs', 'Break Stuff', { op: id }); render(); }, fi);
  await p.click('[data-a="f:pend"][data-v="e"]');
  const t = p.locator('[data-a="f:pend"][data-v="1|lbar1"]');
  ok(/Light Barricade.*"/.test(await t.textContent()), 'the barricade with its distance');
  await t.click();
  same([await cov(), await p.ev(() => (S.g.pend || []).length)], ['none', 0], 'barricade removed');
  await p.ev(() => { undo(); render(); });
  same(await cov(), 'light', 'undo brings it back');
  /* Breach marker at a wall of the first piece with a thin wall */
  const r = await p.ev(() => {
    const L = curLay().p.filter(q => !q.h && VPC[q.id]);
    for (const q of L) for (const w of VPC[q.id].parts) {
      if (w.k !== 'w' || w.a[1] - w.a[0] > 1 || Math.min(...w.o.map(e => e[1])) > 0) continue;
      const u = (w.o[0][0] + w.o[w.o.length - 1][0]) / 2, a = w.a[1] + 0.4, [x, y] = w.ax === 'x' ? vpAt(q, u, a) : vpAt(q, a, u);
      S.g.wkB = [1, 0]; S.g.tmk = [{ k: 'wkb1', s: 0, x, y }]; render();
      return { on: tmkOn().map(o => o.M.brk), l: plBreach({ x, y }), far: plBreach({ x: -9, y: -9 }).length };
    }
  });
  ok(r && r.on[0] === 1 && r.l.length >= 1 && r.far === 0, 'breached walls: ' + JSON.stringify(r));
  ok(r.l.every(([a, b]) => Math.hypot(a[0] - b[0], a[1] - b[1]) <= 2.81), 'no wider than the reach of the marker');
  if (SHOTS) { await p.ev(() => { document.querySelector('[data-tab="kz"]').click(); KTK.cmd('map'); }); await p.waitForTimeout(700); await p.screenshot({ path: path.join(SHOTS, 'breach.png') }); await p.ev(() => KTK.cmd('iso')); await p.waitForTimeout(700); await p.screenshot({ path: path.join(SHOTS, 'breach3d.png') }); }
  /* two Ammo Caches with a Stashmaster, one use each */
  await p.game(['ratlings', AM], { eq: [['ammo'], ['ammo']] });
  same(await p.ev(() => [0, 1].map(s => [plEq(s).map(M => M.k), S.g.eq[s].ammo])), [[['ammo1', 'ammo2'], 2], [['ammo'], 1]], 'number of Ammo Caches');
  await p.ev(() => { S.g.ops[0] = S.g.ops[0].filter(o => o.tpl !== 'rtsm'); render(); });
  same(await p.ev(() => plEq(0).map(M => M.k)), ['ammo'], 'without a Stashmaster');
};
T['boxes that a team draws itself'] = async () => {
  const p = await open();
  /* attacker team, its operative, target team and operative, other operatives [side, key, x], key of the box, side of the box, distance of the target, expected */
  const H = async (n, A, a, B, b, key, side, mode, X, dist, want, tok) => {
    await p.game([A, B]);
    const r = await p.ev(({ a, b, key, side, mode, X, dist, tok }) => {
      const G = S.g, f = (s, k) => G.ops[s].find(o => o.tpl === k) || G.ops[s][0], o = f(0, a), x = f(1, b);
      G.ops.flat().forEach(q => (q.at = { x: 28, y: 20 }));
      o.at = { x: 2, y: 1 }; x.at = { x: 2 + dist, y: 1 };
      X.forEach(([s, k, px]) => (f(s, k).at = { x: px, y: 1 }));
      if (tok) x.tok = Object.assign(x.tok || {}, tok), (o.tok = Object.assign(o.tok || {}, tok));
      const d = D(); Object.assign(d, { mode, as: 0, ds: 1, aop: o.id, dop: x.id }); d.cond = Object.assign({}, d.cond, { mq: '' });
      if (dOp(0) !== o || dOp(1) !== x) return 'operatives not selected';
      mFill(); return !!dOpt(side)[key];
    }, { a, b, key, side, mode, X, dist, tok });
    same(r, want, n);
  };
  const sh = 'shoot', fi = 'fight';
  for (const [x, w] of [[4, true], [9, false]]) await H('Uplifting Primer, Zealot at ' + x, 'death-korps', 'dktr', AM, '', 'prm', 0, sh, [[0, 'dkze', x]], 12, w);
  for (const [x, w] of [[4, true], [9, false]]) await H('Spot, Spotter at ' + x, 'death-korps', 'dktr', AM, '', 'spt', 0, sh, [[0, 'dksp', x]], 12, w);
  for (const [q, w] of [[3, true], [9, false]]) await H('Stealth Fields, shooter ' + q, AM, '', 'xv26-stealth-battlesuits', '', 'xv3', 1, sh, [], q, w);
  for (const [q, w] of [[5, true], [9, false]]) await H('Ghost Rig, shooter ' + q, AM, '', 'vespid-stingwings', 'vssh', 'gr6', 1, sh, [], q, w);
  for (const [x, w] of [[4, false], [15, true]]) await H('Spread the Word, other one at ' + x, 'sanctifiers', 'miss', AM, '', 'stw', 0, sh, [[0, 'st', x]], 12, w);
  for (const [x, w] of [[4, true], [15, false]]) await H('Drill Abbot at ' + x, 'sanctifiers', 'miss', AM, '', 'sch', 0, sh, [[0, 'drill', x]], 12, w);
  for (const [x, w] of [[13, true], [25, false]]) await H('Conversion Field, Salvationist at ' + x, AM, '', 'sanctifiers', 'miss', 'cvf', 1, sh, [[1, 'salv', x]], 10, w);
  for (const [x, w] of [[4, true], [12, false]]) await H('Ravener Prime at ' + x, 'raveners', 'rvwa', AM, '', 'crest', 1, fi, [[0, 'rvpr', x]], 2, w);
  for (const [x, w] of [[3, true], [9, false]]) await H('Contagion, Icon Bearer at ' + x, AM, '', 'plague-marines', 'war', 'cont', 0, sh, [[1, 'icon', x]], 10, w);
};
(async () => {
  br = await browser.launch();
  for (const k in T) {
    if (!k.toLowerCase().includes(ONLY)) continue;
    now = k;
    try { await T[k](); } catch (e) { bad.push(k + ': stopped, ' + e.message.split('\n').slice(0, 3).join(' ')); }
  }
  await br.close();
  errs.slice(0, 8).forEach(e => bad.push('page error, ' + e));
  console.log(bad.length ? bad.length + ' problems of ' + n + ' checks\n' + bad.slice(0, 40).join('\n') : 'OK: ' + n + ' checks');
  process.exit(bad.length ? 1 : 0);
})();

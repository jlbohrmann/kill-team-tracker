#!/usr/bin/env node
/* Placing markers, tokens and equipment on the map (src/rules/placing.js, src/ui/placing.js, map/killzone3d): what can be placed when, the official
   conditions of each thing, upper floors, ladders against walls, touch, buttons, taking back. Operatives on the map: --only operatives
   node tools/test-placing.cjs [--file F] [--only TEXT] [--part 1/3] [--shots DIR]   (default file: source/artifact.html; parts can run side by side) */
const { browser } = require('./browser.cjs');
const path = require('path'),
  fs = require('fs'),
  os = require('os');
const arg = (n, d) => { const i = process.argv.indexOf('--' + n); return i < 0 ? d : process.argv[i + 1]; };
const FILE = path.resolve(arg('file', path.join(__dirname, '..', 'source', 'artifact.html'))), SHOTS = arg('shots'), ONLY = arg('only', '').toLowerCase();
const HOOK = 'function save() {', page0 = fs.readFileSync(FILE, 'utf8');
if (page0.split(HOOK).length !== 2) throw Error('hook place not found');
const TMP = path.join(fs.mkdtempSync(path.join(os.tmpdir(), 'ktpl-')), 'page.html');
fs.writeFileSync(TMP, page0.replace(HOOK, () => 'window.__ev = s => eval(s);\n' + HOOK));
let n = 0, now = '';
const bad = [];
const ok = (c, m) => { n++; if (!c) bad.push(now + ': ' + m); };
const same = (a, b, m) => ok(JSON.stringify(a) === JSON.stringify(b), `${m}: ${JSON.stringify(a)} instead of ${JSON.stringify(b)}`);
const VP = { pc: { viewport: { width: 1280, height: 900 } }, phone: { viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true } };
const ALL = ['ammo', 'razor', 'comms', 'mines', 'lbar', 'hbar', 'ladder', 'pbar'];
let br;
const errs = [];
async function open(x = {}) {
  const p = await (await br.newContext(VP[x.size || 'pc'])).newPage();
  p.setDefaultTimeout(12000);
  await p.route(/^https?:/, r => r.abort());
  p.on('pageerror', e => errs.push(now + ': ' + e.message + ' ' + String(e.stack).split('\n').slice(1, 3).join(' ')));
  await p.goto('file://' + TMP); await require('./both.cjs')(p);
  p.ev = (f, a) => p.evaluate(([s, a]) => window.__ev('(' + s + ')')(a), [String(f), a]);
  /* a game of two teams: x = {teams, cfg, equip: [[keys], [keys]], step, g} */
  p.game = x => p.ev(x => {
    Object.assign(S.cfg, { mode: 'pvp', pack: 'ao26', crit: 'Secure', layout: 'ao26-volkus-1', ok: [true, true] }, x.cfg || {});
    (x.teams || ['goremonger', 'plague-marines']).forEach((t, i) => {
      setTeam(i, t);
      const p = S.cfg.p[i];
      p.tac = '__c'; p.tacCustom = 'T'; p.name = ['Anna', 'Ben'][i];
      p.roster = TD[t].ops.slice(0, 6).map((o, j) => ({ id: 'ab'[i] + (j + 1), name: 'AB'[i] + (j + 1), w: o.w, apl: o.apl, tpl: o.k }));
      p.equip = {};
      ((x.equip || [])[i] || []).forEach(k => (p.equip[k] = 1));
      if (x.tac && x.tac[i]) { p.tac = x.tac[i]; p.tacCustom = ''; }
    });
    startGame();
    Object.assign(S.g, { setupWin: 0, dzo: 0, init: 0, turn: 0 }, x.g || {});
    if (x.step) S.g.step = x.step;
    render();
  }, x);
  if (!x.empty) await p.game(x);
  return p;
}
const T = {};
/* ---------- what can be placed when ---------- */
T['equipment exists from the step Set up on'] = async () => {
  const p = await open({ equip: [ALL.concat('f:Gory Totem', 'f:Bloody Cadaver'), ['ladder']] });
  const keys = s => p.ev(s => tmkDefs(s).map(M => M.k), s);
  await p.ev(() => void (S.g.step = 'pre-setup'));
  same(await keys(0), [], 'before the setup');
  await p.ev(() => void (S.g.step = 'pre-deploy'));
  same((await keys(0)).sort(), ['ammo', 'cadaver', 'comms', 'hbar', 'ladder1', 'ladder2', 'lbar1', 'lbar2', 'mines', 'pbar', 'razor', 'totem'], 'Anna in the setup');
  same(await keys(1), ['ladder1', 'ladder2'], 'Ben in the setup');
  same(await p.ev(() => [plDue().length, plDue().filter(x => x.s === 1).length]), [14, 2], 'asked for in the setup');
  await p.ev(() => void (S.g.step = 'fire'));
  same((await keys(1)).length, 2, 'still there during the battle');
  same(await p.ev(() => plDue().length), 0, 'equipment is only asked for in the setup');
};
/* ---------- the official conditions: [thing, x, y, height, turned, what is violated] on Approved Ops 2026 map 1, Anna has the lower half ---------- */
T['conditions of each thing'] = async () => {
  const p = await open({ equip: [ALL.concat('f:Gory Totem', 'f:Bloody Cadaver'), ALL], step: 'pre-deploy' });
  const chk = (s, k, x, y, z = 0, r = 0) => p.ev(([s, k, x, y, z, r]) => plCheck(s, plDef(s, k), { x, y, z, r }).filter(c => c.ok === false).map(c => c.k), [s, k, x, y, z, r]);
  const put = (s, k, x, y, z = 0, r = 0) => p.ev(([s, k, x, y, z, r]) => tmkPut(s, k, x, y, z, r), [s, k, x, y, z, r]);
  same(await chk(0, 'ammo', 13, 4.5), [], 'ammo cache in the own territory');
  same(await chk(0, 'ammo', 13, 10.8), ['own'], 'ammo cache on the centreline');
  same(await chk(1, 'ammo', 13, 4.5), ['own'], "Ben's ammo cache in Anna's territory");
  same(await chk(1, 'ammo', 11, 20), [], "Ben's ammo cache in the own territory");
  await put(0, 'ammo', 13, 4.5);
  same(await chk(0, 'mines', 15.7, 5.2), ['gap'], 'mines less than 2" from the ammo cache');
  same(await chk(0, 'mines', 16.2, 5.2), [], 'mines more than 2" from the ammo cache');
  same(await chk(0, 'comms', 14, 4.5), [], 'the comms device may stand beside other markers');
  await p.ev(() => tmkDel(0, 'ammo'));
  same(await chk(0, 'mines', 13, 4.5), ['gap'], 'mines less than 2" from an objective marker');
  same(await chk(0, 'mines', 11.4, 3.6), ['door'], 'mines less than 2" from a door');
  same(await chk(0, 'hbar', 13.5, 4.9), [], 'heavy barricade within 4" of the drop zone');
  same(await chk(0, 'hbar', 20, 6.7), [], 'heavy barricade just within 4" of the drop zone');
  same(await chk(0, 'hbar', 20, 6.85), ['dz'], 'heavy barricade more than 4" from the drop zone');
  same(await chk(0, 'lbar1', 16, 10), [], 'light barricade anywhere in the territory');
  same(await chk(0, 'lbar1', 16, 10.9), ['own'], 'light barricade across the centreline');
  same(await chk(0, 'lbar1', 16, 10.4, 0, 90), ['own'], 'light barricade turned across the centreline');
  same(await chk(0, 'lbar1', 14.7, 8.6), ['free'], 'light barricade in the wall of a ruin');
  await put(0, 'lbar1', 13.5, 4.9);
  same(await chk(0, 'razor', 13.9, 2.5), ['eq'], 'razor wire less than 2" from a barricade');
  same(await chk(0, 'razor', 13.9, 2.3), [], 'razor wire more than 2" from a barricade');
  same(await chk(0, 'lbar1', 13.6, 4.9), [], 'its own place does not count');
  ok((await chk(0, 'razor', 8.5, 6, 3.1)).includes('floor'), 'razor wire on an upper floor');
  same(await chk(0, 'ammo', 8.5, 6, 3.1), [], 'markers can be placed on an upper floor');
  await put(0, 'cadaver', 21, 5.5);
  same(await chk(0, 'totem', 22, 5.5), [], 'the Gory Totem may stand beside the Bloody Cadaver');
  same(await chk(0, 'mines', 22.5, 5.5), ['gap'], 'mines not');
};
T['heights at a place'] = async () => {
  const p = await open({ equip: [ALL, []], step: 'pre-deploy' });
  const lv = (x, y) => p.ev(([x, y]) => plLevels(x, y), [x, y]);
  same(await lv(8.5, 6), [0, 3.1], 'stronghold A with one upper floor');
  same(await lv(13, 4.5), [0], 'open ground');
  same(await lv(2.92, 4.45), [0.57], 'fire step M');
  const b = await p.ev(() => { const q = curLay().p.find(x => x.id === 'B'), P = vpAt(q, 1.2, 6.8); return plLevels(P[0], P[1]); });
  same(b, [0, 3.1, 6.1], 'stronghold B with two upper floors');
};
/* ---------- ladders ---------- */
T['ladders stand against walls'] = async () => {
  const p = await open({ equip: [ALL, ALL], step: 'pre-deploy' });
  const r = await p.ev(() => {
    const out = [], L = plRails();
    const lv = [...new Set(L.map(r => r.z))].sort((a, b) => a - b);
    let n = 0;
    L.forEach(R => [0, 0.5, 1].forEach(t => {
      n++;
      const P = plOnRail(R, t), S = curLay().p.flatMap(q => vpSolids(q, q.z || 0)), a = (P.r * Math.PI) / 180, b = [Math.sin(a), -Math.cos(a)];
      const at = d => [P.x - b[0] * d, P.y - b[1] * d], q = at(0.25);
      /* a wall or pillar, or the edge of a floor, that reaches at least 2" above the foot of the ladder */
      const q2 = at(0.6), wall = S.some(s => s.z1 >= P.z + 1.99 && (s.m === 'slab' ? [q, q2].some(q => vpIn(q[0], q[1], s.T)) : s.z0 <= P.z + 0.1 && s.R.some(z => z[4] !== 'gate' && q[0] > z[0] - 0.06 && q[0] < z[2] + 0.06 && q[1] > z[1] - 0.06 && q[1] < z[3] + 0.06)));
      if (!wall) out.push('no wall behind the ladder at ' + JSON.stringify(P));
      if (!plLevels(P.x, P.y).some(z => Math.abs(z - P.z) < 0.02) && P.z > 0) out.push('ladder in the air at ' + JSON.stringify(P));
      if (P.x < 0 || P.y < 0 || P.x > 30 || P.y > 22) out.push('outside of the killzone');
    }));
    return { n, lv, bad: out.slice(0, 5), pieces: [...new Set(L.map(x => x.id))].sort().join('') };
  });
  same(r.bad, [], 'every place has a wall of at least 2" behind it');
  ok(r.n > 150, 'many places: ' + r.n);
  same(r.pieces, 'ABCDE', 'pieces that are at least 2" tall');
  ok([0, 3.1].every(z => r.lv.includes(z)), 'on the ground and on upper floors: ' + r.lv);
  /* the nearest place to a tap: east side of stronghold A, whose wall ends at x = 9.58 and is up to 5" high; its door starts at y = 5.45 */
  same(await p.ev(() => { const P = plSnap(10.6, 7.4, 0); return [P.x > 9.6 && P.x < 9.8, Math.abs(P.y - 7.4) < 0.1, P.r, P.z]; }), [true, true, 90, 0], 'nearest place outside of the wall');
  same(await p.ev(() => plCheck(0, plDef(0, 'ladder1'), plSnap(10.6, 7.4, 0)).filter(c => c.ok === false).map(c => c.k)), [], 'allowed there');
  const door = await p.ev(() => plCheck(0, plDef(0, 'ladder1'), plSnap(10.2, 6.3, 0)).filter(c => c.ok === false).map(c => c.k));
  same(door, ['door'], 'ladder less than 1" from the door');
};
/* ---------- a legal place is suggested for everything, on every map and for both players ---------- */
T['suggested places keep to the conditions'] = async () => {
  const p = await open({ equip: [ALL.concat('f:Gory Totem', 'f:Bloody Cadaver'), ALL], step: 'pre-deploy' });
  const maps = await p.ev(() => laySlots('volkus').map(x => x[0]).filter(id => /^ao/.test(id)));
  same(maps.length, 18, 'maps');
  for (const id of maps) {
    const r = await p.ev(id => {
      S.cfg.pack = id.split('-')[0];
      S.cfg.layout = id;
      const out = [];
      [0, 1].forEach(dzo => {
        S.g.dzo = dzo;
        S.g.tmk = [];
        [0, 1].forEach(s => tmkDefs(s).forEach(M => {
          const P = plStart(s, M);
          if (!P) return out.push(`${dzo}|${s}|${M.k}: nothing suggested`);
          const b = plCheck(s, M, P).filter(c => c.ok === false).map(c => c.k);
          if (b.length) out.push(`${dzo}|${s}|${M.k}: ${b}`);
          tmkPut(s, M.k, P.x, P.y, P.z, P.r);
        }));
      });
      return out;
    }, id);
    same(r, [], id);
  }
};
/* ---------- Pick Up Marker and Place Marker ---------- */
T['a carried marker is not on the map'] = async () => {
  const p = await open({ equip: [['f:Bloody Cadaver'], []], step: 'fire', g: { tp: 2 } });
  await p.ev(() => tmkPut(0, 'cadaver', 13, 4.5));
  same(await p.ev(() => tmkOn().map(x => x.m.k)), ['cadaver'], 'on the map');
  same(await p.ev(() => { const o = S.g.ops[0][0]; tokCarry(0, o, 1); plTake('0|cadaver', o); return [tmkOn().length, plCarrier(tmkGet(0, 'cadaver')).name, plDue().length]; }), [0, 'A1', 0], 'picked up');
  same(await p.ev(() => { const o = S.g.ops[0][0]; tokCarry(0, o, 0); return [tmkOn().length, plCarrier(tmkGet(0, 'cadaver')), plDue().map(x => x.M.k)]; }), [0, null, ['cadaver']], 'has to be placed again');
  same(await p.ev(() => { const o = S.g.ops[0][1]; tokCarry(0, o, 1); plTake('0|cadaver', o); o.inc = true; return plDue().map(x => x.M.k); }), ['cadaver'], 'the carrier is incapacitated');
};
/* ---------- placing with the finger and with the buttons ---------- */
/* opens the Killzone tab in map view and starts placing; helpers for the canvas */
async function placing(p, v, size) {
  await p.ev(v => { S.tab = 'kz'; render(); K.cmd('map'); if (v) K.place(v); }, v);
  await p.waitForTimeout(250);
  const box = async () => p.evaluate(() => { const r = document.getElementById('kz').getBoundingClientRect(); return [r.x, r.y, r.width, r.height]; });
  const px = async (x, y, z) => { const b = await box(), q = await p.evaluate(a => KTK.at(...a), [x, y, z || 0]); return [b[0] + q[0], b[1] + q[1]]; };
  const tap = async (x, y, z) => { const q = await px(x, y, z); await (size === 'phone' ? p.touchscreen.tap(...q) : p.mouse.click(...q)); await p.waitForTimeout(60); };
  const pos = async () => p.evaluate(() => { const q = KTK.pl(); return q && [q.x, q.y, q.z, q.r].map(v => Math.round((v || 0) * 100) / 100); });
  const btn = async (k, v) => { await p.click(`#kzplace [data-kz="${k}"]` + (v == null ? '' : `[data-v="${v}"]`)); await p.waitForTimeout(40); };
  const drag = async (a, d) => { await p.mouse.move(...a); await p.mouse.down(); for (let i = 1; i <= 5; i++) await p.mouse.move(a[0] + (d[0] * i) / 5, a[1] + (d[1] * i) / 5); await p.mouse.up(); await p.waitForTimeout(60); };
  return { box, px, tap, pos, btn, drag };
}
const near = (a, b, e = 0.12) => !!a && b.every((v, i) => Math.abs(a[i] - v) <= e);
T['a marker by finger and with the arrows'] = async () => {
  for (const size of ['phone', 'pc']) {
    now = 'a marker by finger and with the arrows, ' + size;
    const p = await open({ size, equip: [ALL, ALL], step: 'pre-deploy' });
    const h0 = await p.ev(() => S.hist.length);
    const { px, tap, pos, btn, drag } = await placing(p, '0|ammo', size);
    ok(await p.isVisible('#kzplace'), 'the panel is open');
    ok(/Ammo Cache/.test(await p.textContent('#kzplace')) && /Anna/.test(await p.textContent('#kzplace')), 'name and player');
    ok(!(await p.isVisible('#kzinfo')), 'nothing else under the map');
    await tap(13, 4.5);
    ok(near(await pos(), [13, 4.5, 0]), 'a tap moves it: ' + (await pos()));
    ok(!(await p.$('#kzplace .plx')), 'all conditions kept');
    await tap(13, 12.5);
    ok(await p.$('#kzplace .plx'), 'a broken condition is marked');
    await tap(13, 4.5);
    const a = await pos();
    await btn('pl-mv', 'r');
    ok(near(await pos(), [a[0] + 0.1, a[1]], 0.02), 'arrow: 0.1" to the right');
    await btn('pl-st', '1');
    await btn('pl-mv', 'u');
    ok(near(await pos(), [a[0] + 0.1, a[1] + 1], 0.02), 'arrow: 1" up');
    /* dragging: from the thing itself and from its handle; the thing keeps its distance from the finger */
    let b = await pos(), q = await px(b[0], b[1]);
    const sc = (await px(1, 0))[0] - (await px(0, 0))[0];
    if (size === 'pc') await drag([q[0] + 6, q[1]], [3 * sc, 0]);
    else await p.ev(([x, y, d]) => { const f = (t, x) => document.getElementById('kz').dispatchEvent(new PointerEvent(t, { pointerId: 7, isPrimary: true, pointerType: 'touch', clientX: x, clientY: y, bubbles: true })); f('pointerdown', x); f('pointermove', x + d / 2); f('pointermove', x + d); f('pointerup', x + d); }, [q[0] + 6, q[1], 3 * sc]);
    ok(near(await pos(), [b[0] + 3, b[1]], 0.1), 'dragged by 3": ' + b + ' to ' + (await pos()));
    b = await pos();
    const g = await p.evaluate(() => { const r = document.getElementById('kz').getBoundingClientRect(), q = KTK.grip(); return [q[0] + r.x, q[1] + r.y]; });
    q = await px(b[0], b[1]);
    ok(Math.hypot(g[0] - q[0], g[1] - q[1]) > 36, 'the handle keeps the finger away from the thing');
    if (size === 'pc') { await drag(g, [0, 2 * sc]); ok(near(await pos(), [b[0], b[1] - 2], 0.1), 'dragged by its handle: ' + (await pos())); b = await pos(); }
    /* dragging the map elsewhere moves the map, not the thing */
    if (size === 'pc') { const c0 = await px(0, 0); await drag(await px(25, 18), [40, 0]); await p.waitForTimeout(300); ok(near(await pos(), b, 0.001) && (await px(0, 0))[0] > c0[0] + 20, 'a drag elsewhere moves the map'); }
    await btn('pl-ok');
    ok(!(await p.isVisible('#kzplace')), 'Done closes the panel');
    ok(near(await p.ev(() => { const m = tmkGet(0, 'ammo'); return [m.x, m.y]; }), b.slice(0, 2), 0.02), 'saved');
    same(await p.ev(h => [S.hist.length - h, (undo(), render(), !!tmkGet(0, 'ammo'))], h0), [1, false], 'one step for undo');
    /* cancel leaves everything as it was */
    await p.ev(() => K.place('0|ammo'));
    await tap(15, 4);
    await btn('pl-x');
    same(await p.ev(h => [S.hist.length - h, !!tmkGet(0, 'ammo')], h0), [0, false], 'Cancel');
    if (SHOTS) { await p.ev(() => K.place('0|ammo')); await p.waitForTimeout(200); await p.screenshot({ path: path.join(SHOTS, `placing-${size}.png`) }); }
  }
};
T['every piece has its symbol on the map'] = async () => {
  for (const size of ['phone', 'pc']) {
    now = 'every piece has its symbol on the map, ' + size;
    const p = await open({ size, equip: [ALL.concat('f:Gory Totem'), ALL], step: 'pre-deploy' });
    const n = await p.ev(() => {
      [0, 1].forEach(s => tmkDefs(s).forEach(M => { const P = plStart(s, M); tmkPut(s, M.k, P.x, P.y, P.z, P.r); }));
      S.tab = 'kz'; render(); K.cmd('map');
      return tmkOn().length;
    });
    await p.evaluate(() => document.getElementById('kz').scrollIntoView({ block: 'center' })); // the map is only drawn while it is on the screen
    await p.waitForTimeout(300);
    const t = await p.evaluate(() => KTK.tags().filter(t => /^tmk/.test(t[4])));
    same(new Set(t.map(x => x[4])).size, n, 'symbols');
    const b = t.flatMap((a, i) => t.slice(i + 1).filter(c => a[4] !== c[4] && a[0] < c[0] + c[2] - 3 && c[0] < a[0] + a[2] - 3 && a[1] < c[1] + c[3] - 3 && c[1] < a[1] + a[3] - 3).map(c => a[4] + ' / ' + c[4]));
    ok(b.length <= 2, 'they cover each other: ' + b.join(', '));
    const L = await p.evaluate(() => KTK.tags().filter(t => t[4] === 'tmk:0|razor')[0]), r = await p.evaluate(() => { document.getElementById('kz').scrollIntoView({ block: 'center' }); const r = document.getElementById('kz').getBoundingClientRect(); return [r.x, r.y]; });
    const q = [r[0] + L[0] + L[2] / 2, r[1] + L[1] + L[3] / 2];
    await (size === 'phone' ? p.touchscreen.tap(...q) : p.mouse.click(...q));
    await p.waitForTimeout(100);
    const x = await p.textContent('#kzinfo');
    ok(/Razor Wire/.test(x) && /Anna/.test(x) && /Move it/.test(x) && x.length > 80, 'a tap explains it: ' + x.slice(0, 90));
    await p.click('#kzinfo [data-kz="tmk-del"]');
    same(await p.ev(() => [tmkOn().length, tmkGet(0, 'razor').no, !!document.querySelector('#kzinfo [data-kz="tmk-put"][data-v="0|razor"]')]), [n - 1, 1, true], 'taken off the map, still in the list');
    if (SHOTS) await p.screenshot({ path: path.join(SHOTS, `symbols-${size}.png`) });
  }
};
T['arrows follow the screen when the map is turned'] = async () => {
  const p = await open({ equip: [ALL, ALL], step: 'pre-deploy' }), { px, tap, pos, btn } = await placing(p, '0|ammo');
  for (const view of ['map', 'turned map', '3D']) {
    if (view === 'turned map') await p.ev(() => K.cmd('turn'));
    if (view === '3D') await p.ev(() => { K.cmd('iso'); K.cmd('turn'); });
    await p.waitForTimeout(900);
    await p.ev(() => KTK.plTo(16, 5, 0));
    await p.ev(() => K.cmd('pl-st', { dataset: { v: '1' } }));
    for (const [k, i, s] of [['u', 1, -1], ['d', 1, 1], ['l', 0, -1], ['r', 0, 1]]) {
      const at = q => p.evaluate(q => KTK.at(...q), q);
      const a = await pos(), A = await at(a);
      await btn('pl-mv', k);
      const b = await pos(), B = await at(b);
      ok((B[i] - A[i]) * s > 4 && Math.abs(B[1 - i] - A[1 - i]) < Math.abs(B[i] - A[i]), `${view}: arrow ${k} moves it ${[a, b].join(' to ')}, on the screen ${[B[0] - A[0], B[1] - A[1]].map(Math.round)}`);
    }
  }
};
T['upper floors by finger'] = async () => {
  const p = await open({ equip: [ALL, ALL], step: 'pre-deploy' }), { px, tap, pos, btn } = await placing(p, '0|ammo');
  await tap(8.5, 6);
  same((await pos())[2], 3.1, 'map view: the surface that is seen from above');
  same(await p.$$eval('#kzplace [data-kz="pl-lv"]', l => l.map(b => b.dataset.v)), ['0', '3.1'], 'buttons for the heights');
  await btn('pl-lv', '0');
  same((await pos())[2], 0, 'button: on the floor under it');
  await btn('pl-lv', '3.1');
  await btn('pl-ok');
  same(await p.ev(() => tmkGet(0, 'ammo').z), 3.1, 'saved with its height');
  await p.ev(() => { K.cmd('iso'); K.place('0|comms'); });
  await p.waitForTimeout(900);
  await tap(8, 6.5, 3.1);
  ok(near(await pos(), [8, 6.5, 3.1], 0.15), '3D view: the floor that is tapped: ' + (await pos()));
  await tap(13, 4.5, 0);
  ok(near(await pos(), [13, 4.5, 0], 0.15), '3D view: the ground: ' + (await pos()));
};
T['a piece that is out of sight'] = async () => {
  const p = await open({ equip: [ALL, ALL], step: 'pre-deploy' });
  await p.ev(() => { tmkPut(0, 'ammo', 28, 2); S.tab = 'kz'; render(); K.cmd('map'); for (let i = 0; i < 5; i++) K.cmd('zin'); });
  await p.waitForTimeout(600);
  const see = () => p.evaluate(() => { const q = KTK.at(28, 2, 0), r = document.getElementById('kz').getBoundingClientRect(); return q[0] > 0 && q[1] > 0 && q[0] < r.width && q[1] < r.height; });
  ok(!(await see()), 'the zoomed map does not show it');
  await p.ev(() => K.place('0|ammo'));
  await p.waitForTimeout(600);
  ok(await see(), 'the view goes back to the whole map');
};
/* the map view draws a floor over what stands on it when its walls and floors cannot be put in order: seen at stronghold A of map 1 */
T['on and under an upper floor the map view shows it'] = async () => {
  const p = await open({ equip: [ALL, ALL], step: 'fire' });
  await p.ev(() => { S.tab = 'kz'; render(); K.cmd('map'); K.cmd('zin'); });
  await p.waitForTimeout(700);
  const px = (x, y) => p.evaluate(([x, y]) => { const c = document.getElementById('kz'), f = c.width / c.getBoundingClientRect().width, q = KTK.at(x, y); return [...c.getContext('2d').getImageData(Math.round(q[0] * f), Math.round(q[1] * f), 1, 1).data].slice(0, 3); }, [x, y]);
  const L = await p.ev(() => curLay().p.flatMap(q => (VPC[q.id].floors || []).length ? [[q.id, ...vpAt(q, ...(q.id === 'B' ? [1.2, 6.8] : q.id === 'A' ? [2.5, 2.5] : [1.6, 1.6]))]] : []).filter(([, x, y]) => plLevels(x, y).length > 1));
  ok(L.length > 1, 'places with an upper floor: ' + L.map(x => x[0]));
  for (const [id, x, y] of L) for (const what of ['marker', 'operative']) for (const z of await p.ev(([x, y]) => plLevels(x, y), [x, y])) {
    const at = [x, y + (what === 'marker' ? 0.5 : 0.42)], a = await px(...at);
    await p.ev(([x, y, z, w]) => { if (w === 'marker') tmkPut(0, 'free1', x, y, z); else tmkPut(0, 'op.a1', x, y, z); K.redraw(); }, [x, y, z, what]);
    await p.waitForTimeout(120);
    const b = await px(...at);
    ok(b[0] - b[1] > a[0] - a[1] + 25, `${what} on ${id}, height ${z}: ${a} becomes ${b}`);
    await p.ev(() => { S.g.tmk = []; delete S.g.ops[0][0].at; K.redraw(); });
    await p.waitForTimeout(120);
  }
};
T['a ladder by finger'] = async () => {
  const p = await open({ equip: [ALL, ALL], step: 'pre-deploy' }), { tap, pos, btn } = await placing(p, '0|ladder1');
  ok((await pos())[2] === 0 && !(await p.$('#kzplace .plx')), 'suggested place is allowed');
  await tap(10.6, 7.4);
  const a = await pos();
  ok(near(a, [9.7, 7.4, 0, 90]), 'jumps to the wall: ' + a);
  await btn('pl-mv', 'd');
  ok(near(await pos(), [a[0], a[1] - 0.1, 0, 90], 0.02), 'arrow: along the wall');
  await btn('pl-mv', 'l');
  ok((await pos())[0] < a[0] - 0.2, 'arrow: to the next wall on the left: ' + (await pos()));
  ok(!(await p.$('#kzplace [data-kz="pl-rot"]')), 'a ladder is not turned by hand');
  await tap(10.6, 7.4);
  await btn('pl-ok');
  same(await p.ev(() => { const m = tmkGet(0, 'ladder1'); return [m.r, tmkOn().length]; }), [90, 1], 'saved');
  /* 3D view: tap on the wall */
  await p.ev(() => { K.cmd('iso'); K.place('0|ladder2'); });
  await p.waitForTimeout(900);
  await tap(9.7, 7, 1.6);
  ok(near(await pos(), [9.7, 7], 0.3), '3D view: ' + (await pos()));
};
T['a barricade is turned'] = async () => {
  const p = await open({ equip: [ALL, ALL], step: 'pre-deploy' }), { tap, pos, btn } = await placing(p, '0|lbar1');
  await tap(16, 4.5);
  same((await pos())[3], 0, 'parallel to the centreline');
  await btn('pl-rot', '15');
  same((await pos())[3], 15, 'turned by 15 degrees');
  await btn('pl-rot', '-15');
  await btn('pl-rot', '-15');
  same((await pos())[3], 345, 'and back');
  await p.keyboard.press('ArrowRight');
  ok((await pos())[0] > 16, 'arrow keys on a PC: ' + (await pos()));
  await btn('pl-no');
  same(await p.ev(() => [tmkGet(0, 'lbar1').no, tmkOn().length, plDue().some(x => x.s === 0 && x.M.k === 'lbar1')]), [1, 0, false], 'not on the map: not asked again');
};
/* ---------- prompts at the right moment ---------- */
const ask = p => p.evaluate(() => { const b = document.querySelector('#step .plask'); return b ? b.innerText.replace(/\s+/g, ' ').trim() : ''; });
const names = p => p.$$eval('#step .plask [data-a="pl-go"].plq', l => l.map(b => b.textContent.trim()));
const place = async (p, sel) => { await p.click('#step .plask ' + sel); await p.waitForTimeout(80); await p.click('#kzplace [data-kz="pl-ok"]'); await p.waitForTimeout(60); };
const on = p => p.ev(() => tmkOn().map(x => x.m.s + '|' + x.m.k.replace(/^(ov|smk).*/, '$1')).sort());
/* the first operative of Anna is active and may act */
const active = (p, x = {}) => p.ev(x => { const o = S.g.ops[0][0]; startAct(0, o.id); Object.assign(S.g.act, { ok: 1, cr: 0 }); Object.assign(o, x); render(); }, x);
T['set up: piece by piece, the player with the initiative first'] = async () => {
  const p = await open({ size: 'phone', equip: [['ammo', 'ladder'], ['mines']], step: 'pre-deploy', g: { setupWin: 1 } });
  const who = () => p.evaluate(() => (document.querySelector('#step .plask p b') || {}).textContent || '');
  same([await who(), await names(p)], ['Ben', ['Mines']], 'the player with the initiative begins');
  ok(!/Equipment set up before/.test(await p.textContent('#step ol.ck')), 'the check list does not repeat it');
  same(await p.evaluate(() => [...document.querySelectorAll('#step .plq')].filter(b => { const i = b.querySelector('svg').getBoundingClientRect(), r = document.createRange(); r.selectNodeContents(b.lastChild); const t = r.getBoundingClientRect(); return Math.abs(i.top + i.height / 2 - t.top - t.height / 2) > 6; }).map(b => b.textContent)), [], 'the symbol stands beside the name');
  await p.click('#step .plask [data-a="pl-go"]');
  await p.waitForTimeout(80);
  same(await p.ev(() => [S.tab, KTK.pl().v, document.querySelector('#kzbar [data-kz="map"]').className]), ['kz', '1|mines', 'on'], 'a tap opens the map view');
  await p.click('#kzplace [data-kz="pl-ok"]');
  same([await who(), await names(p)], ['Anna', ['Ammo Cache', 'Ladder 1', 'Ladder 2']], 'then Anna');
  ok(await p.isVisible('#kzinfo .plask [data-v="0|ammo"]'), 'on a phone the next choice stands under the map');
  await place(p, '[data-v="0|ammo"]');
  same([await who(), await names(p)], ['Anna', ['Ladder 1', 'Ladder 2']], 'Ben has nothing left');
  await place(p, '[data-v="0|ladder2"]');
  await place(p, '[data-v="0|ladder1"]');
  ok(/Every piece is on the map/.test(await ask(p)), 'everything is placed');
  same(await on(p), ['0|ammo', '0|ladder1', '0|ladder2', '1|mines'], 'on the map');
  /* without the map */
  const q = await open({ equip: [['ammo'], ['mines']], step: 'pre-deploy' });
  await q.click('#step [data-a="pl-off"]');
  ok(!(await ask(q)) && /Equipment set up before/.test(await q.textContent('#step ol.ck')), 'without the map: the check list has it again');
  await q.ev(() => { S.tab = 'kz'; render(); });
  await q.click('#kzinfo [data-a="pl-on"]');
  ok(/Anna places/.test(await ask(q)), 'prompts can be switched on again');
};
T['set up in the modes against NPOs'] = async () => {
  for (const [n, cfg] of [['Joint Ops', { mode: 'pve', layout: 'ao26-volkus-1' }], ['Nemesis Joint Ops', { mode: 'njo' }], ['Nemesis Ops', { mode: 'nvs' }]]) {
    now = 'set up in the modes against NPOs, ' + n;
    const p = await open({ cfg, equip: [['ammo', 'mines'], ['ammo']], step: 'pre-deploy' });
    const l = await names(p);
    ok(l.includes('Ammo Cache'), 'equipment is asked for: ' + l + (await p.ev(() => effLay())));
    await place(p, '[data-v="0|ammo"]');
    ok((await on(p)).includes('0|ammo'), 'placed');
    same(await names(p), n === 'Nemesis Ops' ? ['Ammo Cache'] : ['Mines'], 'next');
  }
};
/* Approved Ops 2024: Scouting comes after the set up; the additional equipment is placed there */
T['additional equipment of the Scouting step'] = async () => {
  const p = await open({ size: 'phone', cfg: { pack: 'ao24', layout: 'ao24-volkus-1' }, equip: [['ammo'], ['ammo']], step: 'pre-scout' });
  const due = () => p.ev(() => plDue().map(d => d.s + '|' + d.M.k));
  await p.ev(() => { scPick(0, 'e'); scPick(1, 'e'); render(); });
  same([await due(), await ask(p)], [[], ''], 'what was not placed before is not asked for again');
  await p.selectOption('#step [data-g="xeq"]', 'ladder', { force: true });
  same(await due(), ['0|ladder1', '0|ladder2'], 'both ladders');
  ok(/Ladder 1/.test(await ask(p)) && !/set it up now/.test(await p.textContent('#step')), 'asked for in the step: ' + (await ask(p)));
  await place(p, '[data-a="pl-go"]');
  same(await due(), ['0|ladder2'], 'one stands');
  await p.click('#step [data-a="unxeq"]');
  same([await due(), await on(p)], [[], []], 'given back');
  await p.selectOption('#step [data-g="xeq"]', 'f:Gory Totem', { force: true });
  same(await due(), ['0|totem'], 'faction equipment');
};
T['markers of mission actions and gambits'] = async () => {
  const p = await open({ size: 'phone', step: 'fire' });
  await active(p);
  await p.ev(() => { opAdd({ k: 'Place Device', s: 0, id: S.g.act.id }); render(); });
  ok(/Device Marker/.test(await ask(p)) && /Anna/.test(await ask(p)), 'asked for at once: ' + (await ask(p)));
  await place(p, '[data-a="pl-go"]');
  same([await ask(p), await on(p)], ['', ['0|ov']], 'placed, no more question');
  await p.ev(() => { opAdd({ k: 'Plant Banner', s: 1, id: S.g.ops[1][0].id }); render(); });
  ok(/Banner/.test(await ask(p)) && /Ben/.test(await ask(p)), "Ben's banner");
  await p.click('#step .plask [data-a="pl-no"]');
  same([await ask(p), (await on(p)).length], ['', 1], 'Skip: not asked again');
  /* every marker of the table can be placed; the suggested place keeps to its conditions */
  const r = await p.ev(() => Object.keys(PLOV).flatMap(k => {
    const [t, n] = /:/.test(k) ? k.split(':') : [k, null];
    /* the pack and the Tac Op or Crit Op it belongs to */
    const has = x => x === n || x === k || (!n && ((OPST[x] || OPSC[x] || {}).act || []).some(d => d.k === k));
    const own = ['ao26', 'ao25', 'ao24'].flatMap(q => Object.values(PACKS[q].tac).flat().filter(x => has(x[0])).map(x => [q, x[0]]))[0], crit = ['ao26', 'ao25', 'ao24'].flatMap(q => PACKS[q].crit.filter(x => has(x[0])).map(x => [q, x[0]]))[0];
    if (!own && !crit) return [k + ': belongs to no op'];
    S.cfg.pack = (own || crit)[0];
    S.cfg.p[0].tac = own ? own[1] : '__c';
    S.cfg.crit = crit && !own ? crit[1] : 'Secure';
    S.g.ov = []; S.g.tmk = [];
    opAdd(Object.assign({ k: t, s: 0, id: S.g.ops[t === 'inc' ? 1 : 0][0].id }, n ? { n, v: 1 } : {}));
    const l = tmkDefs(0), out = [];
    if (l.length !== (PLOV[k].x || 1)) out.push(k + ': ' + l.length + ' markers');
    l.forEach(M => {
      const P = plStart(0, M), b = P && plCheck(0, M, P).filter(c => c.ok === false).map(c => c.k);
      if (!P || b.length) out.push(M.n + ': ' + b);
      if (P) tmkPut(0, M.k, P.x, P.y, P.z, P.r);
      if (!M.info || !infoContent(M.info)) out.push(M.n + ': no rule text ' + M.info);
    });
    return out;
  }));
  same(r, [], 'markers of all ops');
};
/* new equipment, ops and teams: whatever their rules place in the killzone needs an entry (EXTENDING.md, "Things on the map") */
T['nothing that is placed is forgotten'] = async () => {
  const p = await open({ step: 'fire' });
  /* universal equipment that never stands on the map; smoke has its own markers */
  const NOT = ['smoke', 'stun', 'frag', 'krak', 'breach',
    'spectre-squad: Pre-Deploy', /* set up away from markers */
    'ratlings: Well Stocked']; /* the second Ammo Cache marker: only a reminder, it stands on the table */
  const miss = () => p.ev(NOT => {
    const out = [], PUT = /\b(?:place|leave|set up|gains?)\b[^.;:]*?\b(\w+)(?: \w+)? markers?\b/i, txt = x => (Array.isArray(x) ? x.map(txt).join('. ') : String(x == null ? '' : x)).replace(/<[^>]+>/g, ' ');
    EQUIP.forEach(e => PLEQ[e[0]] || NOT.includes(e[0]) || out.push('equipment ' + e[1]));
    Object.values(OPX).forEach(P => Object.entries(P).forEach(([n, X]) => {
      (X.act || []).forEach(a => /objective marker/.test((txt(a[2]).match(PUT) || [''])[0]) || !PUT.test(txt(a[2])) || PLOV[a[0]] || out.push(n + ', action ' + a[0]));
      (X.add || []).filter(t => PUT.test(t) && !/objective marker/.test(t.match(PUT)[0])).forEach(() => ['', 'gam:', 'inc:'].some(k => PLOV[k + n]) || out.push(n));
    }));
    Object.entries(TD).forEach(([k, t]) => t.ploys.concat(t.fac, t.eq, t.ops.flatMap(o => o.ab || [])).forEach(r => {
      const m = txt(r.slice(1)).match(PUT);
      if (m && !/objective/i.test(m[0]) && !NOT.includes(k + ': ' + r[0]) && !(TMKT[k] || []).some(M => m[0].includes(M.n.split(' ').pop()) || (M.sh && m[0].toLowerCase().includes(M.sh.split(' ')[0].toLowerCase())))) out.push(k + ': ' + r[0]);
    }));
    return out;
  }, NOT);
  same(await miss(), [], 'placed according to the rules, but without an entry in src/rules/placing.js or TMKT in src/rules/tokens.js');
  await p.ev(() => { delete PLEQ.mines; delete PLOV['Plant Banner']; delete PLOV['gam:Ritual']; TMKT.goremonger = TMKT.goremonger.slice(1); });
  same(await miss(), ['equipment Mines', 'Plant Banner, action Plant Banner', 'Ritual', 'goremonger: Gory Totem'], 'a missing entry is noticed');
};
T['questions switched off and on again'] = async () => {
  const p = await open({ size: 'phone', equip: [['ammo'], ['ammo']], step: 'pre-deploy' });
  const st = () => p.ev(() => [!!document.querySelector('#step .plask'), !!S.g.plOff, S.hist.length]), a = await st();
  await p.click('#step [data-a="pl-off"]');
  same(await st(), [false, true, a[2] + 1], 'off');
  await p.evaluate(() => document.querySelector('#b-undo').click());
  same(await st(), a, 'taken back with Undo');
  await p.click('#step [data-a="pl-off"]');
  await p.ev(() => { S.tab = 'kz'; render(); });
  await p.click('#side [data-a="pl-on"]');
  same(await st(), [true, false, a[2] + 2], 'on again');
};
/* a team marker without eq, ploy or set (the app does not know when it is created): offered in the list, never asked for */
T['a team marker of unknown origin'] = async () => {
  const p = await open({ step: 'fire' });
  const r = await p.ev(() => {
    TMKT['plague-marines'].push({ k: 'xb', n: 'Test Beacon', t: 'A test.', sym: 'star', col: '#ffd34d', r: 3 });
    S.tab = 'kz'; render();
    return [plDue().map(d => d.M.k), tmkDefs(1).map(M => M.k), !!document.querySelector('[data-kz="tmk-put"][data-v="1|xb"]')];
  });
  same(r, [[], ['xb'], true], 'in the list, no question');
};
T['which marker is meant'] = async () => {
  const p = await open({ step: 'fire' });
  await active(p);
  await p.ev(() => {
    opAdd({ k: 'gam', n: 'Flare Signal', s: 0 });
    tmkDefs(0).forEach((M, i) => tmkPut(0, M.k, 10 + 6 * i, 16));
    opAdd({ k: 'Flare', s: 0, id: S.g.act.id, v: 0 });
    render();
  });
  ok(/Which flare site is fired\?/.test(await ask(p)), 'question: ' + (await ask(p)));
  await p.click('#step .plask [data-a="pl-w"]:nth-of-type(2)');
  same(await p.ev(() => tmkDefs(0).map(M => plState(0, M))), [null, 'fired'], 'the second one is fired');
  same(await ask(p), '', 'answered');
  await p.ev(() => { opAdd({ k: 'Flare', s: 0, id: S.g.act.id, v: 0 }); render(); });
  same([await ask(p), await p.ev(() => tmkDefs(0).map(M => plState(0, M)))], ['', ['fired', 'fired']], 'only one is left: no question');
};
T['Pick Up Marker and Place Marker in an activation'] = async () => {
  const p = await open({ size: 'phone', equip: [['f:Bloody Cadaver'], []], step: 'fire' });
  await p.ev(() => { opAdd({ k: 'Plant Banner', s: 1, id: S.g.ops[1][0].id }); tmkPut(0, 'cadaver', 13, 4.5); tmkPut(1, tmkDefs(1)[0].k, 15, 6); });
  await active(p);
  await p.click('#step [data-a="do"][data-k="pick"]');
  ok(/Which marker/.test(await ask(p)) && /Bloody Cadaver/.test(await ask(p)) && /Banner/.test(await ask(p)) && /Another one/.test(await ask(p)), 'which one? ' + (await ask(p)));
  await p.click('#step .plask [data-a="pl-w"][data-v="0|cadaver"]');
  same([await on(p), await p.ev(() => plHeld(S.g.ops[0][0]).map(x => x.k)), await ask(p)], [['1|ov'], ['cadaver'], ''], 'it carries the cadaver');
  await p.click('#step [data-a="undoact"][data-act="pick"]');
  same([await on(p), await p.ev(() => [(S.g.ops[0][0].tok || {}).carry || 0, tmkGet(0, 'cadaver').x])], [['0|cadaver', '1|ov'], [0, 13]], 'taken back: it is where it was');
  /* only one marker on the map: no question */
  await p.ev(() => { tmkDel(1, tmkDefs(1)[0].k); render(); });
  await p.click('#step [data-a="do"][data-k="pick"]');
  same([await on(p), await ask(p)], [[], ''], 'only one marker: no question');
  /* next activation: it places the marker */
  await p.ev(() => { S.g.act = null; S.g.ops[0][0].st = 'R'; });
  await active(p);
  await p.click('#step [data-a="do"][data-k="place"]');
  ok(/Bloody Cadaver/.test(await ask(p)), 'Place Marker: where? ' + (await ask(p)));
  await place(p, '[data-a="pl-go"]');
  same([await on(p), await ask(p)], [['0|cadaver'], ''], 'placed');
  await p.click('#step [data-a="undoact"][data-act="place"]');
  same([await on(p), await p.ev(() => plHeld(S.g.ops[0][0]).map(x => x.k))], [[], ['cadaver']], 'taken back: it still carries it');
  /* the operative is incapacitated */
  await p.ev(() => { S.g.act = null; const o = S.g.ops[0][0]; o.w = 0; o.inc = true; render(); });
  ok(/Bloody Cadaver/.test(await ask(p)), 'incapacitated: the marker has to be placed');
};
T['smoke and the portable barricade'] = async () => {
  const p = await open({ size: 'phone', equip: [['smoke', 'pbar'], []], step: 'fire' });
  await p.ev(() => tmkPut(0, 'pbar', 16, 6));
  await active(p);
  await p.ev(() => { eaDo(S.g.act, S.g.ops[0][0], 'smoke'); render(); });
  ok(/Smoke/.test(await ask(p)), 'Smoke Grenade: where is the marker? ' + (await ask(p)));
  await place(p, '[data-a="pl-go"]');
  same(await on(p), ['0|pbar', '0|smk'], 'smoke is on the map');
  await p.click('#step [data-a="undoact"][data-act="ua:smoke"]');
  same(await on(p), ['0|pbar'], 'taken back');
  await p.ev(() => { eaDo(S.g.act, S.g.ops[0][0], 'pbar'); render(); });
  ok(/Portable Barricade/.test(await ask(p)) && /Move/.test(await ask(p)), 'Move with Barricade: ' + (await ask(p)));
  await p.click('#step .plask [data-a="pl-go"]');
  await p.waitForTimeout(80);
  same(await p.evaluate(() => { const q = KTK.pl(); return [q.x, q.y]; }), [16, 6], 'it starts where it stands');
  /* a free place in the territory of Ben */
  const [x, y] = await p.ev(() => { for (let y = 13; y < 18; y += 0.5) for (let x = 3; x < 27; x += 0.5) if (plCheck(0, plDef(0, 'pbar'), { x, y, z: 0, r: 0 }).every(c => c.ok)) return [x, y]; });
  await p.evaluate(q => KTK.plTo(...q, 0), [x, y]);
  ok(!(await p.$('#kzplace .plx')) && !/territory/.test(await p.textContent('#plhint')), 'it may leave the own territory: ' + (await p.textContent('#plhint')));
  await p.click('#kzplace [data-kz="pl-ok"]');
  same([await ask(p), await p.ev(() => tmkGet(0, 'pbar').x)], ['', x], 'moved');
  await p.click('#step [data-a="undoact"][data-act="rep"]');
  same(await p.ev(() => { const m = tmkGet(0, 'pbar'); return [m.x, m.y, m.mv || 0]; }), [16, 6, 0], 'taken back: at its old place');
};
T['objective markers that are carried'] = async () => {
  const p = await open({ size: 'phone', cfg: { pack: 'ao25', layout: 'ao25-volkus-1', crit: 'Energy Cells' }, step: 'fire' });
  await active(p);
  await p.ev(() => { const a = S.g.act, o = S.g.ops[0][0]; a.opp = { k: 'Pick up objective marker', m: 1 }; opCommit(a, o); render(); });
  same(await p.ev(() => mkNow().map(m => m.off)), ['', 'carried', ''], 'carried');
  same(await ask(p), '', 'nothing to place');
  await p.ev(() => { S.g.act = null; S.g.ops[0][0].st = 'R'; });
  await active(p);
  await p.click('#step [data-a="do"][data-k="place"]');
  ok(/Objective 2/.test(await ask(p)), 'Place Marker: ' + (await ask(p)));
  await p.click('#step .plask [data-a="pl-go"]');
  await p.waitForTimeout(80);
  await p.evaluate(() => KTK.plTo(13, 4.5, 0));
  await p.click('#kzplace [data-kz="pl-ok"]');
  same(await p.ev(() => { const m = mkNow()[1]; return [m.off, m.x, m.y]; }), ['', 13, 4.5], 'at its new place');
};
T['objective markers stand where the map shows them'] = async () => {
  for (const [n, cfg] of [['Approved Ops', {}], ['Preliminary Ops', { pack: 'prelim', layout: 'ao26-volkus-1' }], ['Territorial Gains', { mode: 'nvs', nv: 'no1' }]]) {
    now = 'objective markers stand where the map shows them, ' + n;
    const p = await open({ cfg, step: 'pre-setup' });
    same([await p.$$eval('#step [data-a="pl-go"]', l => l.length), await p.ev(() => mkNow().map(m => [m.x, m.y]).join() === curLay().mk.map(m => [m.x, m.y]).join()), await p.ev(() => plDue().length)], [0, true, 0], 'nobody is asked to place them');
    same(await p.ev(() => { S.tab = 'kz'; render(); KTK.setSel('mk:0'); return !!document.querySelector('#kzinfo [data-kz="tmk-put"]'); }), n === 'Territorial Gains', 'only missions with free markers offer to move them');
  }
};
T['heights in small steps'] = async () => {
  const p = await open({ equip: [ALL, ALL], step: 'pre-deploy' }), { tap, pos, btn } = await placing(p, '0|razor');
  await tap(8.5, 6);
  same((await pos())[2], 0, 'razor wire starts on the floor');
  same(await p.$$eval('#kzplace [data-kz="pl-lv"]', l => l.map(b => b.dataset.v)), ['0', '3.1'], 'the upper floor can be chosen');
  await btn('pl-lv', '3.1');
  await btn('pl-up', '1');
  same((await pos())[2], 3.2, '0.1" higher');
  await btn('pl-mv', 'r');
  same((await pos())[2], 3.2, 'the height stays when it moves');
  await btn('pl-st', '0.5');
  await btn('pl-up', '-1');
  same((await pos())[2], 2.7, '0.5" lower');
  await btn('pl-ok');
  same(await p.ev(() => tmkGet(0, 'razor').z), 2.7, 'saved with its height');
  await p.ev(() => K.place('0|razor'));
  await btn('pl-mv', 'r');
  same((await pos())[2], 2.7, 'and kept when it is moved again');
  await btn('pl-lv', '0');
  same((await pos())[2], 0, 'back on the floor');
  await btn('pl-x');
  /* a ladder and an operative */
  await p.ev(() => K.place('0|ladder1'));
  const z = (await pos())[2];
  await btn('pl-up', '1');
  await btn('pl-mv', 'r');
  same((await pos())[2], z + 0.5, 'a ladder keeps its height while it slides along the wall');
  await btn('pl-x');
  await p.ev(() => K.place('0|op.a1'));
  await tap(8.5, 6);
  same((await pos())[2], 3.1, 'an operative on the upper floor');
  await btn('pl-up', '1');
  same((await pos())[2], 3.6, 'and higher');
};
T['objective markers that the players may move'] = async () => {
  for (const [n, cfg, c] of [ ['Territorial Gains', { mode: 'nvs', nv: 'no1' }, 3], ['Counterassault', { mode: 'nvs', nv: 'no3' }, 2], ['Fracture Defences', { mode: 'nvs', nv: 'no4' }, 3], ['Approved Ops', {}, 0], ['Flanking Strike', { mode: 'nvs', nv: 'no2' }, 0]]) {
    now = 'objective markers that the players may move, ' + n;
    const p = await open({ cfg, step: 'pre-setup' });
    same(await p.ev(() => tmkDefs(-1).filter(M => M.set).length), c, 'markers that can be moved');
    if (!c) continue;
    same(await p.ev(() => tmkDefs(-1).filter(M => !(infoContent(M.info) || {}).h).map(M => M.n + ' ' + M.info)), [], 'without a rule text');
    await p.ev(() => { S.tab = 'kz'; render(); KTK.setSel('mk:0'); });
    await p.click('#kzinfo [data-kz="tmk-put"]');
    await p.waitForTimeout(80);
    ok((await p.textContent('#plhint')).length > 20, 'conditions: ' + (await p.textContent('#plhint')));
    await p.evaluate(() => KTK.plTo(14, 5, 0));
    await p.click('#kzplace [data-kz="pl-ok"]');
    same(await p.ev(() => { const m = mkNow()[0]; return [m.x, m.y, m.moved]; }), [14, 5, 1], 'moved');
    /* a new game starts with the places of the map */
    same(await p.ev(() => { startGame(); return mkNow()[0].moved || 0; }), 0, 'new game');
  }
};
T['markers of the Nemesis missions'] = async () => {
  /* Strongpoint Assault: two markers that move along the numbered locations */
  let p = await open({ cfg: { mode: 'njo', nm: 'jo4' }, step: 'fire' });
  same(await p.ev(() => mkNow().map(m => [m.n, m.x, m.y])), [['Marker A', 9.33, 17.21], ['Marker B', 9.33, 4.83]], 'Strongpoint Assault: both at location 1');
  same(await p.ev(() => { S.g.mv.mk = [2, 3]; return mkNow().map(m => [m.x, m.y]); }), [[14.96, 17.21], [21.17, 4.83]], 'locations 2 and 3');
  same(await p.evaluate(() => { document.querySelector('[data-tab="kz"]').click(); KTK.cmd('map'); KTK.cmd('lbl'); return new Promise(r => setTimeout(() => r(KTK.tags().filter(t => /^mk:/.test(t[4])).length), 200)); }), 2, 'both are drawn');
  /* Fracture Defences, Eliminate Assets: which marker is removed? */
  for (const [n, cfg, set, undo] of [
    ['Fracture Defences', { mode: 'nvs', nv: 'no4' }, () => (S.g.mv.left = 2), () => { S.g.mv.left = 3; plGoneTrim(); }],
    ['Eliminate Assets', { mode: 'njo', nm: 'amb1' }, () => (S.g.mv.elim = 1), () => { S.g.mv.elim = 0; plGoneTrim(); }],
  ]) {
    now = 'markers of the Nemesis missions, ' + n;
    p = await open({ cfg, step: 'fire' });
    ok(!(await ask(p)), 'no question before');
    await p.ev(set); await p.ev(() => render());
    ok(/Which objective marker is removed\?/.test(await ask(p)), 'question: ' + (await ask(p)));
    await p.click('#step .plask [data-a="pl-w"][data-v="-1|obj1"]');
    same([await ask(p), await p.ev(() => mkNow()[1].off)], ['', 'removed'], 'answered');
    await p.ev(undo); await p.ev(() => render());
    same([await ask(p), await p.ev(() => mkNow().filter(m => m.off).length)], ['', 0], 'action taken back');
    await p.ev(set); await p.ev(() => render());
    await p.click('#step .plask [data-a="pl-w"][data-v="-"]');
    same([await ask(p), await p.ev(() => mkNow().filter(m => m.off).length)], ['', 0], 'Skip: not asked again');
  }
  /* markers of the Borewyrms, infocores */
  now = 'markers of the Nemesis missions, Borewyrm';
  p = await open({ cfg: { mode: 'nvs', nv: 'amb2' }, step: 'fire' });
  await p.ev(() => { const o = S.g.ops[2].find(x => x.fix === 'borewyrm'); o.res = 0; o.w = 0; o.inc = true; render(); });
  ok(/Borewyrm Marker/.test(await ask(p)), 'a Borewyrm is incapacitated: ' + (await ask(p)));
  await place(p, '[data-a="pl-go"]');
  same([await ask(p), await p.ev(() => [0, 1].map(s => plPick(s).length))], ['', [1, 1]], 'both players can pick it up');
  now = 'markers of the Nemesis missions, infocores';
  p = await open({ cfg: { mode: 'nvs', nv: 'arc2' }, step: 'fire' });
  await active(p);
  await p.click('#step [data-a="do"][data-k="pick"]');
  await p.click('#step .plask [data-a="pl-w"]');
  same(await p.ev(() => mkNow().filter(m => m.off === 'carried').length), 1, 'an infocore is carried');
};
/* ---------- operatives on the map (rules/positions): offered, never asked for ---------- */
/* the operatives offered in the Killzone tab: 'side|id', and those drawn on the map */
const opList = p => p.ev(() => [0, 1, 2].flatMap(s => posList(s).map(x => s + '|' + x.o.id)));
const opOn = p => p.evaluate(() => [...new Set(KTK.tags().map(t => t[4]).filter(t => /\|op\./.test(t)))].map(t => t.replace(/^tmk:(\d)\|op\./, '$1|')).sort());
const opAt = (p, s, i) => p.ev(([s, i]) => { const a = S.g.ops[s][i].at; return a ? [a.x, a.y, a.z || 0] : null; }, [s, i]);
const opPut = (p, s, i, x, y, z = 0, r = 0) => p.ev(([s, i, x, y, z, r]) => { tmkPut(s, 'op.' + S.g.ops[s][i].id, x, y, z, r); render(); K.redraw(); }, [s, i, x, y, z, r]);
/* opens the Killzone tab in map view, with the list unfolded */
const opTab = async p => { await p.ev(() => { S.tab = 'kz'; render(); K.cmd('map'); }); await p.click('#kzinfo .posb summary'); await p.waitForTimeout(250); };
T['operatives: only those in play, nothing asks for them'] = async () => {
  const p = await open({ step: 'pre-select' });
  same(await opList(p), [], 'two players: not before the selection is revealed');
  await p.ev(() => { S.g.step = 'pre-deploy'; S.g.dep = [1, 1]; render(); });
  same((await opList(p)).length, 12, 'from the set up on');
  same(await p.ev(() => [plDue().length, canAdvance()]), [0, ''], 'the step can be left without them');
  await p.ev(() => { S.g.step = 'fire'; const o = S.g.ops[0]; o[1].inc = true; o[2].res = 1; o[3].esc = 1; render(); });
  same((await opList(p)).filter(x => /^0/.test(x)), ['0|a1', '0|a5', '0|a6'], 'incapacitated, in reserve, escaped');
  ok(!(await ask(p)), 'no question in the step');
  await opTab(p);
  same(await p.$$eval('#kzinfo .posb [data-kz="tmk-put"]', l => l.map(b => b.dataset.v)), ['0|op.a1', '0|op.a5', '0|op.a6', ...[1, 2, 3, 4, 5, 6].map(i => '1|op.b' + i)], 'buttons');
  same(await p.ev(() => { S.cfg.layout = ''; S.cfg.pack = 'prelim'; render(); return [plMap(), !!document.querySelector('.posb')]; }), [false, false], 'the map is not chosen yet: no list');
};
T['operatives: one after another'] = async () => {
  const p = await open({ size: 'phone', step: 'fire' });
  await p.ev(() => void (S.g.ops[0][3].inc = true));
  await opTab(p);
  const h0 = await p.ev(() => S.hist.length), { tap, btn } = await placing(p, null, 'phone');
  await p.click('#kzinfo .posb [data-kz="ps-all"][data-v="0"]');
  const head = () => p.textContent('#kzplace .plh'), L = [[13, 4.5], [16, 4], [18.5, 3], [21, 3]];
  ok(/A1/.test(await head()) && /1 of 5/.test(await head()), 'the first one: ' + (await head()));
  for (const [i, a] of L.entries()) {
    await tap(...a);
    ok(new RegExp(`${i + 1} of 5`).test(await head()), 'progress: ' + (await head()));
    await btn('pl-ok');
  }
  ok(/A6/.test(await head()), 'the incapacitated operative is left out: ' + (await head()));
  await btn('pl-no');
  ok(!(await p.isVisible('#kzplace')), 'the last one is skipped, the panel is closed');
  same(await p.ev(() => S.g.ops[0].map(o => (o.at ? 1 : 0))), [1, 1, 1, 0, 1, 0], 'who is on the map');
  ok(near(await opAt(p, 0, 1), [16, 4, 0], 0.15), 'where: ' + (await opAt(p, 0, 1)));
  same(await opOn(p), ['0|a1', '0|a2', '0|a3', '0|a5'], 'drawn');
  same(await p.ev(h => [S.hist.length - h, S.g.log.length, (undo(), render(), S.g.ops[0].filter(o => o.at).length)], h0), [4, await p.ev(() => S.g.log.length), 3], 'one step for undo each, nothing in the log');
  /* Cancel ends the sequence */
  await p.click('#kzinfo .posb [data-kz="ps-all"][data-v="0"]');
  await btn('pl-x');
  same([await p.isVisible('#kzplace'), await p.ev(() => S.g.ops[0].filter(o => o.at).length)], [false, 3], 'Cancel');
  /* all off the map: one step */
  await p.click('#kzinfo .posb [data-kz="ps-clr"]');
  same([await opOn(p), await p.ev(() => (undo(), render(), S.g.ops[0].filter(o => o.at).length))], [[], 3], 'all off the map, taken back');
};
T['operatives: bases in their true size'] = async () => {
  const F = {};
  for (const f of fs.readdirSync(path.join(__dirname, 'stress/official'))) if (/^team-/.test(f)) F[f.slice(5, -5)] = JSON.parse(fs.readFileSync(path.join(__dirname, 'stress/official', f), 'utf8')).ops.map(o => o.base);
  const p = await open({ teams: ['angel-of-death', 'sanctifiers'], step: 'fire' });
  const d = await p.ev(() => {
    const out = {}, G = S.g, o0 = G.ops[0], t0 = S.cfg.p[0].team;
    Object.keys(TD).forEach(k => { S.cfg.p[0].team = k; G.ops[0] = TD[k].ops.filter((o, i, l) => !/^Gunner \(/.test(o.n) || l.findIndex(x => /^Gunner \(/.test(x.n)) === i).map((o, i) => ({ id: 't' + i, name: o.n, w: 1, mw: 1, tpl: o.k })); out[k] = G.ops[0].map(o => { const D = plDef(0, 'op.' + o.id), r = plFoot(D, { x: 5, y: 5 }).r, mm = v => Math.round(v * 254) / 10; return r ? String(mm(r * 2)) : D.d.map(mm).join('x'); }); });
    G.ops[0] = o0; S.cfg.p[0].team = t0;
    return out;
  });
  Object.keys(F).forEach(k => same(F[k].slice().sort(), k === 'inquisitorial-agent' ? d[k].filter((x, i, l) => l.slice(0, i).filter(y => y === x).length < F[k].filter(y => y === x).length).sort() : d[k].slice().sort(), k)); /* each operative by name: stress.cjs, stats. The Inquisitorial Agents also bring in operatives of other teams */
  /* what is drawn: the pixels that change along a line through the centre */
  await p.ev(() => { S.tab = 'kz'; render(); K.cmd('map'); K.cmd('zin'); });
  await p.waitForTimeout(700);
  const line = (x, y) => p.evaluate(([x, y]) => {
    const c = document.getElementById('kz'), f = c.width / c.getBoundingClientRect().width, a = KTK.at(x, y - 2), b = KTK.at(x, y + 2), n = Math.round(Math.abs(b[1] - a[1]) * f);
    return Array.from(c.getContext('2d').getImageData(Math.round(a[0] * f), Math.round(Math.min(a[1], b[1]) * f), 1, n).data);
  }, [x, y]);
  for (const [i, mm] of [[0, 40], [1, 32]]) {
    const a = await line(15, 5);
    await opPut(p, 0, i, 15, 5);
    await p.waitForTimeout(250);
    const b = await line(15, 5), ch = [];
    for (let k = 0; k < a.length; k += 4) if (Math.abs(a[k] - b[k]) + Math.abs(a[k + 1] - b[k + 1]) + Math.abs(a[k + 2] - b[k + 2]) > 60) ch.push(k / 4);
    const w = ((ch[ch.length - 1] - ch[0] + 1) / (a.length / 4)) * 4 * 25.4;
    ok(Math.abs(w - mm) < 2.5, `drawn: ${w.toFixed(1)} mm instead of ${mm}`);
    await p.ev(i => { tmkDel(0, 'op.' + S.g.ops[0][i].id); render(); K.redraw(); }, i);
    await p.waitForTimeout(250);
  }
};
T['operatives: conditions of a place'] = async () => {
  const p = await open({ equip: [ALL, []], step: 'pre-deploy' });
  const chk = (s, i, x, y, z = 0) => p.ev(([s, i, x, y, z]) => plCheck(s, plDef(s, 'op.' + S.g.ops[s][i].id), { x, y, z }).filter(c => c.ok === false).map(c => c.k), [s, i, x, y, z]);
  same(await chk(0, 0, 13, 2), [], 'set up: in the own drop zone');
  same(await chk(0, 0, 13, 2.6), ['dz'], 'set up: partly outside of the drop zone');
  same(await chk(1, 0, 13, 2), ['dz'], 'set up: drop zone of the opponent');
  await p.ev(() => void (S.g.step = 'fire'));
  same(await chk(0, 0, 13, 4.5), [], 'battle: anywhere');
  same(await chk(0, 0, 14.7, 8.6), ['free'], 'in the wall of a ruin');
  await opPut(p, 0, 0, 13, 4.5);
  same(await chk(0, 1, 14, 4.5), ['base'], 'on the base of another operative');
  same(await chk(1, 1, 14, 4.5), ['base'], 'on the base of an enemy');
  same(await chk(0, 1, 13 + 32 / 25.4, 4.5), [], 'bases that touch');
  same(await chk(0, 0, 13.3, 4.5), [], 'its own place does not count');
  await p.ev(() => void (S.g.ops[0][0].inc = true));
  same(await chk(0, 1, 13.2, 4.5), [], 'an incapacitated operative is not in the way');
  await opPut(p, 0, 1, 8.5, 6);
  same([await chk(1, 0, 8.5, 6), await chk(1, 0, 8.5, 6, 3.1)], [['base'], []], 'on the floor above it');
  await p.ev(() => tmkPut(0, 'lbar1', 20, 5));
  same(await chk(0, 2, 20, 5.4), ['free'], 'on a barricade');
  /* equipment and markers do not care about operatives */
  const eq = () => p.ev(() => plCheck(0, plDef(0, 'mines'), { x: 16, y: 3, z: 0 }).map(c => [c.k, c.ok, c.d]));
  const e0 = await eq();
  await opPut(p, 0, 4, 16.5, 3);
  same(await eq(), e0, 'the conditions of mines are the same beside an operative');
  same(await p.ev(() => tmkOn().filter(x => /^op/.test(x.m.k)).length), 0, 'not among the markers');
  /* suggested places keep to the conditions, one after another */
  await p.ev(() => { S.g.step = 'pre-deploy'; S.g.tmk = []; S.g.ops.flat().forEach(o => { delete o.at; o.inc = false; }); });
  same(await p.ev(() => [0, 1].flatMap(s => S.g.ops[s].map(o => { const M = plDef(s, 'op.' + o.id), P = plStart(s, M), b = plCheck(s, M, P).filter(c => c.ok === false).map(c => c.k); tmkPut(s, M.k, P.x, P.y, P.z); return b.length ? o.id + ' ' + b : ''; })).filter(Boolean)), [], 'suggested places in the set up');
};
T['operatives: gone when they are out of play'] = async () => {
  const p = await open({ size: 'phone', step: 'fire' });
  await opPut(p, 0, 0, 13, 4.5);
  await opPut(p, 1, 0, 13, 17);
  await opTab(p);
  same(await opOn(p), ['0|a1', '1|b1'], 'on the map');
  await p.ev(() => { S.tab = 'ops'; render(); });
  await p.ev(() => { const o = S.g.ops[0][0]; push(); o.w = 0; o.inc = true; render(); });
  await p.ev(() => { S.tab = 'kz'; render(); });
  await p.waitForFunction(() => !KTK.tags().some(t => t[4] === 'tmk:0|op.a1'), null, { timeout: 5000 }).catch(() => 0); // the next picture of the map, later on a slow machine
  same([await opOn(p), await p.$$eval('#kzinfo .posb [data-v$="op.a1"]', l => l.length)], [['1|b1'], 0], 'incapacitated: neither on the map nor in the list');
  await p.ev(() => { undo(); render(); });
  await p.waitForTimeout(200);
  same([await opOn(p), await opAt(p, 0, 0)], [['0|a1', '1|b1'], [13, 4.5, 0]], 'taken back: at its old place');
  /* it is incapacitated while it is being placed (undo of the other player, second device ..) */
  await p.ev(() => { K.place('0|op.a1'); S.g.ops[0][0].inc = true; render(); });
  ok(!(await p.isVisible('#kzplace')), 'the panel closes');
  /* tapped, then incapacitated */
  await p.ev(() => { S.g.ops[0][0].inc = false; KTK.setSel('tmk:0|op.a1'); S.g.ops[0][0].inc = true; render(); });
  same([await p.$$eval('#kzinfo [data-kz="tmk-del"]', l => l.length), await p.isVisible('#kzinfo .posb')], [0, true], 'its box closes, the list is there again');
  /* escaped */
  await p.ev(() => { S.g.ops[1][0].esc = 1; render(); K.redraw(); });
  await p.waitForTimeout(200);
  same(await opOn(p), [], 'escaped');
};
T['operatives: moved since they were placed'] = async () => {
  const p = await open({ size: 'phone', step: 'fire' });
  await opPut(p, 0, 0, 13, 4.5);
  await opPut(p, 0, 1, 16, 4.5);
  const mv = () => p.ev(() => S.g.ops[0].slice(0, 2).map(o => o.at.mv || 0));
  await active(p);
  await p.click('#step [data-a="do"][data-k="rep"]');
  same(await mv(), [1, 0], 'Reposition');
  await p.click('#step [data-a="do"][data-k="dash"]');
  same(await mv(), [2, 0], 'and Dash');
  await p.ev(() => { actDrop(1); render(); });
  same(await mv(), [1, 0], 'one action taken back');
  await p.ev(() => { actDrop(0); render(); });
  same(await mv(), [0, 0], 'both taken back');
  await p.ev(() => { actAdd('sht', 1, 'Shoot'); actAdd('chg', 1, 'Charge'); render(); });
  same(await mv(), [1, 0], 'Charge, not Shoot');
  /* the other ways to move: a counteraction, a Strategy Ploy with a move, an NPO */
  await p.ev(() => { delete S.g.ops[0][0].at.mv; S.g.ops[0][0].st = 'X'; startAct(0, 'a1', true); Object.assign(S.g.act, { ok: 1, cr: 0 }); render(); });
  await p.click('#step [data-a="do"][data-k="rep"]');
  same(await mv(), [1, 0], 'a counteraction');
  await p.ev(() => { S.g.ops[0][0].order = 'C'; PICK.hunt.fx(S.g.ops[0][0]); });
  same(await mv(), [2, 0], 'Hunt for Blood contains a Charge');
  await p.ev(() => PICK.hunt.fx(S.g.ops[0][0], 1));
  same(await mv(), [1, 0], 'Hunt for Blood goes to another operative');
  now = 'operatives: moved since they were placed, NPO';
  const q = await open({ cfg: { mode: 'pve', layout: 'ao26-volkus-1', npo: [{ id: 'n1', card: 'tb' }, { id: 'n2', card: 'hm' }] }, step: 'fire' });
  await q.ev(() => { const o = S.g.ops[1][0]; tmkPut(1, 'op.' + o.id, 13, 18); S.g.turn = 1; startAct(1, o.id); render(); });
  await q.click('#step [data-a="order"][data-v="E"]');
  await q.click('#step [data-a="at-cr"][data-v="0"], #step [data-a="at-cr"][data-k="0"]');
  await q.click('#step [data-a="do"][data-k="chg"]');
  same(await q.ev(() => S.g.ops[1][0].at.mv), 1, 'an NPO that charges');
  now = 'operatives: moved since they were placed';
  await opTab(p);
  ok(/moved/.test(await p.textContent('#kzinfo .posb [data-v$="op.a1"]')) && !/moved/.test(await p.textContent('#kzinfo .posb [data-v$="op.a2"]')), 'marked in the list');
  await p.click('#kzinfo .posb [data-kz="ps-upd"]');
  ok(/A1/.test(await p.textContent('#kzplace .plh')), 'only this one is placed again');
  await p.click('#kzplace [data-kz="pl-ok"]');
  same([await mv(), await p.isVisible('#kzplace'), !!(await p.$('#kzinfo .posb [data-kz="ps-upd"]'))], [[0, 0], false, false], 'its place is right again');
};
T['operatives: saved with the game'] = async () => {
  const p = await open({ step: 'fire' });
  await opPut(p, 0, 0, 13, 4.5);
  await opPut(p, 1, 2, 8.5, 6, 3.1);
  const a = [await opAt(p, 0, 0), await opAt(p, 1, 2)];
  await p.reload();
  same([await opAt(p, 0, 0), await opAt(p, 1, 2)], a, 'after closing and opening the app');
  await p.ev(() => { S.tab = 'kz'; render(); });
  await p.waitForTimeout(400);
  same(await opOn(p), ['0|a1', '1|b3'], 'drawn');
  same(await p.ev(() => { const s = JSON.parse(JSON.stringify(S)); S.g.ops[0][0].at = null; S = Object.assign(defS(), s); render(); return S.g.ops[0][0].at.x; }), 13, 'in the backup');
  /* the message after “Save backup”: only when the players use the map for it */
  same(await p.ev(() => { const l = [posMissing()]; S.g.ops[0][0].at.mv = 1; l.push(posMissing()); S.g.ops.flat().forEach(o => delete o.at); l.push(posMissing()); return l; }), [10, 11, 0], 'how many places are missing or old');
};
T['operatives: floors and 3D view'] = async () => {
  const p = await open({ step: 'fire' }), { tap, pos, btn } = await placing(p, '0|op.a1');
  await tap(8.5, 6);
  same((await pos())[2], 3.1, 'map view: the upper floor');
  same(await p.$$eval('#kzplace [data-kz="pl-lv"]', l => l.map(b => b.dataset.v)), ['0', '3.1'], 'buttons for the heights');
  await btn('pl-ok');
  same((await opAt(p, 0, 0))[2], 3.1, 'saved with its height');
  await p.ev(() => { K.cmd('iso'); K.place('0|op.a2'); });
  await p.waitForTimeout(900);
  await tap(13, 4.5, 0);
  ok(near(await pos(), [13, 4.5, 0], 0.2), '3D view: the ground: ' + (await pos()));
  await btn('pl-ok');
  await p.waitForTimeout(200);
  same(await opOn(p), ['0|a1', '0|a2'], 'both are drawn');
};
T['operatives: all sides, colours, numbers'] = async () => {
  for (const [n, cfg, l] of [['Joint Ops', { mode: 'pve', layout: 'ao26-volkus-1', npo: [{ id: 'n1', card: 'tb' }, { id: 'n2', card: 'hm' }] }, 2], ['Nemesis Joint Ops', { mode: 'njo', nnpo: [{ k: 'boy' }, { k: 'nob' }] }, 2], ['Nemesis Ops', { mode: 'nvs', nv: 'amb2' }, 3]]) {
    now = 'operatives: all sides, colours, numbers, ' + n;
    const p = await open({ cfg, step: 'fire' });
    const s = await p.ev(() => {
      (S.g.ops[2] || []).forEach(o => (o.res = 0));
      const out = [0, 1, 2].map(s => posList(s).length);
      [0, 1, 2].forEach(s => posList(s).forEach(({ o }) => { const M = plDef(s, 'op.' + o.id), P = plStart(s, M); tmkPut(s, M.k, P.x, P.y, P.z); }));
      S.tab = 'kz'; render(); K.cmd('map');
      return [out, S.g.ops.map(l => l.filter(inKz).length)];
    });
    same(s[0].filter(Boolean), s[1].filter(Boolean), 'everybody in play');
    ok(s[0].filter(Boolean).length >= l, 'sides: ' + s[0]);
    await p.waitForTimeout(300);
    same((await opOn(p)).length, s[1].reduce((a, b) => a + b, 0), 'drawn');
    const c = await p.ev(() => [0, 1, 2].filter(s => (S.g.ops[s] || []).length).map(s => sideRgb(s)));
    same(new Set(c).size, c.length, 'every side has its own colour: ' + c);
    same(await p.ev(() => [0, 1, 2].filter(s => (S.g.ops[s] || []).length).map(s => { const e = document.createElement('i'); e.style.color = col(s); document.body.append(e); const m = getComputedStyle(e).color.match(/\d+/g).map(Number), r = sideRgb(s).split(',').map(Number); e.remove(); return Math.max(...m.map((v, i) => Math.abs(v - r[i]))) < 50; })), c.map(() => true), 'the same colours as in the other tabs');
    if (SHOTS) await p.screenshot({ path: path.join(SHOTS, `operatives-${n.replace(/ /g, '-')}.png`) });
  }
};
T['operatives: tapped'] = async () => {
  const p = await open({ size: 'phone', step: 'fire' }), { px } = await placing(p, null, 'phone');
  await opPut(p, 0, 0, 13, 4.5);
  await p.ev(() => { Object.assign(S.g.ops[0][0], { w: 5, order: 'E', st: 'X' }); tokCarry(0, S.g.ops[0][0], 1); render(); K.redraw(); $('kzwrap').scrollIntoView(); });
  await p.waitForTimeout(200);
  /* bases that touch each other: the finger means the nearest one */
  await opPut(p, 0, 1, 14.27, 4.5);
  await opPut(p, 1, 0, 13, 5.77);
  await opPut(p, 1, 1, 14.27, 5.77);
  await p.waitForTimeout(200);
  for (const [who, x, y] of [['A2', 14.27, 4.5], ['B1', 13, 5.77], ['B2', 14.27, 5.77], ['A1', 13, 4.5]]) for (const [dx, dy] of [[0, 0], [x > 13.5 ? 7 : -7, y > 5 ? -7 : 7]]) {
    const q = await px(x, y);
    await p.touchscreen.tap(q[0] + dx, q[1] + dy);
    await p.waitForTimeout(120);
    const l = await p.evaluate(() => (document.querySelector('#kzinfo .pln') || {}).textContent || 'nothing');
    ok(l.includes(who), `${who} is meant with a tap ${dx},${dy} beside it: ` + l);
    await p.ev(() => KTK.setSel(null));
  }
  /* the objective marker beside B1 can still be tapped */
  const mk = await p.ev(() => { const q = KTK.marks().find(m => Math.hypot(m.x - 13, m.y - 5.77) < 2); return [q.x, q.y, 'mk:' + q.i]; });
  await p.touchscreen.tap(...(await px(mk[0], mk[1])));
  await p.waitForTimeout(120);
  same(await p.ev(() => KTK.sel()), mk[2], 'a tap on the objective marker itself');
  await p.ev(() => KTK.setSel(null));
  await p.touchscreen.tap(...(await px(13, 4.5)));
  await p.waitForTimeout(150);
  const x = await p.evaluate(() => document.getElementById('kzinfo').innerText);
  ok(/A1/.test(x) && /Anna/.test(x), 'who: ' + x.slice(0, 80));
  ok(/Engage/.test(x) && /5\/\d+/.test(x) && /expended/.test(x) && /32 mm/.test(x), 'order, wounds, state, base: ' + x.slice(0, 200));
  await p.click('#kzinfo [data-a="info"][data-k="xdc|0|a1"]');
  ok(await p.isVisible('#info'), 'its datacard');
  await p.ev(() => hideInfo());
  await p.click('#kzinfo [data-kz="tmk-put"]');
  ok(/A1/.test(await p.textContent('#kzplace .plh')), 'Move it');
  await p.click('#kzplace [data-kz="pl-no"]');
  same([await opAt(p, 0, 0), await p.isVisible('#kzplace')], [null, false], 'off the map');
};
T['operatives: base chosen by the player'] = async () => {
  const p = await open({ cfg: { mode: 'pve', layout: 'ao26-volkus-1', npo: [{ id: 'n1', card: 'tb' }, { id: 'n2', card: 'tb' }] }, step: 'fire' }), { btn } = await placing(p, null);
  const go = k => p.ev(k => K.place(k), k), size = () => p.ev(() => Math.round(KTK.pl().d * 25.4)), txt = () => p.textContent('#kzplace');
  await go('0|op.a1');
  ok(/32 mm/.test(await txt()) && !(await p.$('#kzplace [data-kz="pl-bs"]')), 'the official size cannot be changed');
  await btn('pl-x');
  await go('1|op.' + (await p.ev(() => S.g.ops[1][0].id)));
  same(await size(), 32, 'an NPO of the Core Book can be any model');
  await btn('pl-bs', 1);
  same([await size(), /40 mm/.test(await txt())], [40, true], 'larger');
  await btn('pl-bs', -1);
  await btn('pl-bs', -1);
  same(await size(), 28, 'smaller');
  await btn('pl-ok');
  same(await p.ev(() => Math.round(plFoot(plDef(1, 'op.' + S.g.ops[1][0].id), { x: 5, y: 5 }).r * 50.8)), 28, 'saved');
  await go('1|op.' + (await p.ev(() => S.g.ops[1][1].id)));
  same(await size(), 28, 'the next one starts with the same size');
  await btn('pl-x');
  /* own Nemesis operatives: the examples of the Nemesis Dossier are the start; a Lesser Daemon has one of two sizes */
  same(await p.ev(() => ['S', 'M', 'L'].map(sz => { S.g.ops[1][0] = { id: 'nm', name: 'N', w: 9, mw: 9, nem: { sz } }; return Math.round(plFoot(plDef(1, 'op.nm'), { x: 5, y: 5 }).r * 50.8); })), [50, 80, 90], 'own Nemesis: small, medium, large');
  same(await p.ev(() => { S.g.ops[1][0] = Object.assign(npoOp('daemon'), { id: 'ld' }); return baseOf(1, S.g.ops[1][0]).l; }), [25, 32], 'Lesser Daemon');
  same(await p.ev(() => ['ambull', 'borewyrm', 'archivist'].map(k => { S.g.ops[1][0] = Object.assign(fixOp(k), { id: 'fx' }); const B = baseOf(1, S.g.ops[1][0]); return [B.d[0], (B.l || []).length]; })), [[50, 0], [25, 0], [50, 0]], 'Ambull, Borewyrm, Archivist');
};
/* no kill team has one yet; riders and wolves do */
T['operatives: an oval base'] = async () => {
  const p = await open({ step: 'fire' }), { btn, pos } = await placing(p, null);
  await p.ev(() => { TD[S.cfg.p[0].team].ops.find(o => o.k === S.g.ops[0][0].tpl).base = '75x42'; K.place('0|op.a1'); KTK.plTo(15, 5); });
  const box = () => p.ev(() => { const b = plBox(plFoot(plDef(0, 'op.a1'), KTK.pl())); return [b[2] - b[0], b[3] - b[1]].map(v => Math.round(v * 25.4)); });
  same(await box(), [75, 42], 'length and width');
  for (let i = 0; i < 6; i++) await btn('pl-rot', 15);
  same(await box(), [42, 75], 'turned');
  await btn('pl-ok');
  same(await p.ev(() => S.g.ops[0][0].at.r), 90, 'saved');
  same(await opOn(p), ['0|a1'], 'drawn');
};
T['operatives: names leave the names of the two sides free'] = async () => {
  const p = await open({ size: 'phone', step: 'fire' });
  await opTab(p);
  /* the picture where the names of the sides stand: below, above, and turned by 90 degrees */
  const see = () => p.evaluate(async () => {
    await new Promise(r => setTimeout(r, 250));
    const c = document.getElementById('kz'), x = c.getContext('2d'), f = c.width / c.getBoundingClientRect().width, a = KTK.at(0, 0), b = KTK.at(1, 0), s = Math.hypot(b[0] - a[0], b[1] - a[1]), out = [];
    for (const y of [-14 / s, 22 + 14 / s]) {
      const q = KTK.at(15, y);
      for (let i = -8; i <= 8; i += 4) for (let j = -8; j <= 8; j += 4) out.push([...x.getImageData(Math.round((q[0] + i) * f), Math.round((q[1] + j) * f), 1, 1).data].slice(0, 3).join());
    }
    return out;
  });
  for (const turn of [0, 1]) {
    if (turn) await p.ev(() => { K.cmd('desel'); S.g.ops.flat().forEach(o => delete o.at); render(); K.cmd('turn'); });
    await p.waitForTimeout(turn ? 900 : 100);
    const a = await see();
    ok(new Set(a).size > 3, 'the names of the sides are there');
    /* one with a long name at the edge, others left and right of it */
    await p.ev(() => {
      const l = S.g.ops[0].slice(0, 5), at = [[15, 0.7], [12.6, 0.7], [17.4, 0.7], [15, 2.6], [14, 1.9]];
      l.forEach((o, i) => { o.name = i ? o.name : 'Assault Intercessor Sergeant'; o.at = { x: at[i][0], y: at[i][1] }; });
      Object.assign(S.g.ops[1][0], { name: 'Heavy Intercessor Gunner', at: { x: 15, y: 21.3 } });
      render();
      K.redraw();
    });
    const b = await see();
    same(b.filter((v, i) => v !== a[i]).length, 0, `points of the names that are covered${turn ? ', map turned' : ''}`);
  }
};
T['operatives: no label covers a base'] = async () => {
  /* both teams at random places of several maps; everything written on the map stands beside the bases */
  await Promise.all(['ao26-volkus-1', 'ao25-volkus-4', 'ao24-volkus-2'].map(async (layout, j) => {
    const p = await open({ size: j ? 'phone' : 'pc', cfg: { layout }, step: 'fire' });
    await opTab(p);
    await p.ev(() => { K.cmd('lbl'); K.cmd('opn'); K.cmd('ter'); });
    const l = await p.ev(async j => {
      const r = (s => () => (s = (s * 16807) % 2147483647) / 2147483647)(99 + j), bad = [];
      for (let k = 0; k < 12; k++) {
        S.g.ops.flat().forEach(o => delete o.at);
        [0, 1].forEach(s => S.g.ops[s].forEach(o => {
          const M = plDef(s, 'op.' + o.id);
          for (let n = 0; n < 60 && !o.at; n++) {
            const x = 1 + r() * 28, y = 1 + r() * 20, z = plLevels(x, y);
            const P = { x, y, z: z[Math.floor(r() * z.length)] };
            if (plCheck(s, M, P).every(c => c.ok !== false)) o.at = P;
          }
        }));
        const flat = k < 9;
        if (k === 6) K.cmd('zin');
        if (k === 9) K.cmd('iso');
        render();
        K.redraw();
        await new Promise(f => setTimeout(f, k === 6 || k === 9 ? 900 : 60));
        const on = {};
        KTK.tags().forEach(t => /\|op\./.test(t[4]) && !on[t[4]] && (on[t[4]] = t));
        const B = Object.values(on), W = $('kz').getBoundingClientRect();
        if (B.length < 12) bad.push('only ' + B.length + ' are drawn');
        if (labs.filter(a => !a[4]).length < 15) bad.push('hardly any labels');
        labs.filter(a => !a[4]).forEach(a => B.filter(b => {
          const x = b[0] + b[2] / 2, y = b[1] + b[3] / 2, dx = Math.max(a[0] - x, 0, x - a[0] - a[2]), dy = Math.max(a[1] - y, 0, y - a[1] - a[3]);
          /* 3D view: the number above the head */
          if (!flat) return dx < b[2] / 2 - 1 && dy < b[3] / 2 - 1;
          return x > 0 && y > 0 && x < W.width && y < W.height && Math.hypot(dx, dy) < b[2] / 2 - 2;
        }).forEach(b => bad.push(`picture ${k}: a label of ${a.slice(2, 4).map(Math.round).join(' x ')} covers ${b[4]}`)));
        /* names do not cover an objective marker either */
        const s = KTK.at(1, 0)[0] - KTK.at(0, 0)[0], names = KTK.tags().filter(t => /\|op\./.test(t[4]) && on[t[4]] !== t);
        if (!names.length) bad.push('no names');
        if (flat) mkNow().forEach(m => {
          const [x, y] = KTK.at(m.x, m.y);
          names.filter(a => Math.hypot(Math.max(a[0] - x, 0, x - a[0] - a[2]), Math.max(a[1] - y, 0, y - a[1] - a[3])) < 0.79 * s - 2).forEach(a => bad.push(`picture ${k}: the name of ${a[4]} covers ${m.n}`));
        });
      }
      return bad;
    }, j);
    same([l.length, l.slice(0, 4)], [0, []], layout);
  }));
};
/* every mode, every step from the moment the operatives are known to the end: the list is there and one more is placed */
T['operatives: at every stage of a game'] = async () => {
  const npo = [{ id: 'n1', card: 'tb' }, { id: 'n2', card: 'hm' }];
  await Promise.all(Object.entries({
    'two players': {}, 'with Scouting': { pack: 'ao24', layout: 'ao24-volkus-1' }, 'Preliminary Ops': { pack: 'prelim', layout: 'ao25-volkus-2' },
    'against NPOs': { mode: 'pve', layout: 'ao24-volkus-2', npo },
    'Nemesis against NPOs': { mode: 'njo' }, 'Nemesis against Nemesis': { mode: 'nvs' },
  }).map(async ([n, cfg], j) => {
    const p = await open({ size: j % 2 ? 'pc' : 'phone', cfg }), late = cfg.mode !== 'njo' && cfg.mode !== 'nvs';
    await p.ev(() => { const c = (PK().crit || [])[0]; if (c) S.cfg.crit = c[0]; });
    let on = 0;
    for (const st of await p.ev(() => ord())) {
      await p.ev(st => { if (S.g.step !== st) enter(st); Object.assign(S.g, { init: 0, turn: 0 }); S.tab = 'rules'; render(); }, st);
      const b = await p.$('#step [data-a="pl-ops"]');
      if (late && /^pre-(setup|select)$/.test(st)) { ok(!b && !(await opList(p)).length, `${n}, ${st}: the operatives are not known yet`); continue; }
      ok(st === 'end' ? !b : !!b, `${n}, ${st}: button in the step`);
      if (b) await b.click(); else await p.ev(() => { S.tab = 'kz'; render(); });
      if (!(await p.isVisible('#kzinfo .posb'))) { ok(false, `${n}, ${st}: no list`); continue; }
      const c = await p.$('#kzinfo .posb [data-kz="tmk-put"]');
      if (!c) { ok(on > 5, `${n}, ${st}: nobody is left to place`); continue; }
      await c.click();
      await p.click('#kzplace [data-kz="pl-ok"]');
      same(await p.ev(() => [posOn().length, S.g.step]), [++on, st], `${n}, ${st}: one more is placed, the step stays`);
    }
    ok(on > 5, `${n}: ${on} are placed`);
    await p.waitForTimeout(150);
    same((await opOn(p)).length, on, `${n}: all of them are drawn at the end`);
  }));
};
T['operatives: in the middle of an activation and of an attack'] = async () => {
  const p = await open({ size: 'phone', step: 'fire', teams: ['angel-of-death', 'plague-marines'] });
  await active(p, { order: 'E' });
  const step = () => p.ev(() => JSON.stringify([S.g.act, S.g.pend || [], S.dice]));
  for (const [what, f] of [['an activation', null], ['an attack', () => document.querySelector('#step [data-a="do"][data-k="sht"]').click()]]) {
    if (f) await p.ev(f);
    ok(!f || (await p.ev(() => !!S.g.act.atk)), 'the attack has begun');
    const a = await step();
    same([!!(await p.$('#step [data-a="pl-ops"]'))], [!f], what + ': button in the step');
    await p.ev(() => { S.tab = 'kz'; OPEN.add('pos'); render(); });
    await p.click('#kzinfo .posb [data-kz="tmk-put"]');
    await p.click('#kzplace [data-kz="pl-ok"]');
    same(await p.ev(() => posOn().length), f ? 2 : 1, what + ': placed');
    ok((await step()) === a, what + ': goes on where it was');
  }
};
/* everything that is written on the map, from the moment on */
const written = async p => {
  await p.evaluate(() => {
    const P = CanvasRenderingContext2D.prototype;
    if (!window.__wr) { const f = P.fillText; P.fillText = function (t, ...a) { window.__wr.push(t); return f.call(this, t, ...a); }; }
    window.__wr = [];
  });
  await p.ev(() => K.redraw());
  await p.waitForFunction(() => window.__wr.length, null, { timeout: 5000 }).catch(() => 0); // a slow machine needs longer for the next picture
  await p.waitForTimeout(120);
  return p.evaluate(() => [...new Set(window.__wr)]);
};
T['operatives: who is out of play is named, but not placed'] = async () => {
  const p = await open({ size: 'phone', step: 'fire' });
  await p.ev(() => { [[0, 1], [0, 4], [1, 2]].forEach(([s, i]) => Object.assign(S.g.ops[s][i], { inc: true, w: 0 })); render(); });
  await opTab(p);
  const out = () => p.$$eval('#kzinfo .posb .posx', l => l.map(e => e.innerText.replace(/\s+/g, ' ').trim())), names = async () => (await written(p)).filter(t => /ANNA|BEN/.test(t)).sort();
  same(await out(), ['✕ Incapacitated: 2 A2, 5 A5', '✕ Incapacitated: 3 B3'], 'the list');
  same([await p.textContent('#kzinfo .posb summary .mut'), await p.$$eval('#kzinfo .posb button', l => l.filter(b => /A2|A5|B3/.test(b.textContent)).length)], ['0 of 9', 0], 'they are no buttons and do not count');
  same(await names(), ['ANNA', 'BEN'], 'nobody is on the map: only the names of the sides');
  await p.click('#kzinfo .posb [data-kz="ps-all"][data-v="0"]');
  ok(/1 of 4/.test(await p.textContent('#kzplace .plh')), 'place all: only those in play');
  await p.click('#kzplace [data-kz="pl-ok"]');
  await p.click('#kzplace [data-kz="pl-x"]');
  same(await names(), ['ANNA ✕ 2, 5', 'BEN ✕ 3'], 'beside the names of the sides');
  await p.ev(() => K.cmd('iso'));
  same(await names(), ['ANNA', 'BEN'], '3D view: only the names, there is no room for more');
  await p.ev(() => { K.cmd('map'); Object.assign(S.g.ops[0][1], { inc: false, w: 3 }); render(); });
  same([(await out())[0], (await names())[0]], ['✕ Incapacitated: 5 A5', 'ANNA ✕ 5'], 'back in play');
  /* the whole team of one player */
  await p.ev(() => { S.g.ops[1].forEach(o => Object.assign(o, { inc: true, w: 0 })); render(); });
  same([(await out())[1], await p.$$eval('#kzinfo .posb .plr', l => l.length)], ['✕ Incapacitated: 1 B1, 2 B2, 3 B3, 4 B4, 5 B5, 6 B6', 2], 'a whole team');
  /* many of them: a short label, otherwise it would be wider than the map on a phone */
  const n = await open({ size: 'phone', cfg: { mode: 'pve', layout: 'ao24-volkus-2', npo: [...'123456789abc'].map(i => ({ id: 'n' + i, card: 'tb' })) }, step: 'fire' });
  await n.ev(() => { S.g.ops[1].slice(1, 9).forEach(o => Object.assign(o, { inc: true, w: 0 })); S.g.ops[1][0].at = { x: 5, y: 5 }; S.tab = 'kz'; render(); K.cmd('map'); $('kz').scrollIntoView(); }); // it is only drawn while it is on the screen
  const npos = async () => (await written(n)).filter(t => /NPOS/.test(t));
  same(await npos(), ['NPOS ✕ 2, 3, 4, 5, 6, 7, 8, 9'], 'eight of them: their numbers');
  await n.ev(() => { Object.assign(S.g.ops[1][9], { inc: true, w: 0 }); render(); });
  same(await npos(), ['NPOS ✕ 9 of 12'], 'more: how many');
  /* in reserve and escaped (Nemesis missions): the same, but not on the map */
  const q = await open({ size: 'pc', cfg: { mode: 'nvs' }, step: 'fire' });
  await q.ev(() => { const o = S.g.ops[0]; o[1].res = 1; o[2].esc = 1; o[3].inc = true; render(); });
  await opTab(q);
  const l = await q.$$eval('#kzinfo .posb .posx', l => l.map(e => e.innerText.replace(/\s+/g, ' ').trim()));
  same(l.map(t => t.replace(/ \S+$/, '')), ['✕ Incapacitated: 4', 'In reserve: 2', 'Escaped: 3'], 'each kind in its own line');
};
T['no map chosen'] = async () => {
  const p = await open({ size: 'phone', cfg: { mode: 'pve', layout: 'none', npo: [{ id: 'n1', card: 'tb' }] }, step: 'fire' });
  await p.ev(() => showTool(true)); await p.ev(() => { S.tab = 'kz'; render(); });
  ok(!(await p.$('#kzinfo .tmkb,#kzinfo .posb')), 'nothing can be placed without a map');
  ok(await p.$('#p-kz [data-a=map]'), 'an older game without a map: a map can be chosen in the Killzone tab');
};
/* while a piece of equipment is being placed: symbol on the spot, distance of its rule, name above */
T['clear symbol, distance and name while placing'] = async () => {
  for (const size of ['phone', 'pc']) {
    const p = await open({ size, equip: [ALL, []], step: 'pre-deploy' });
    await p.ev(() => showTool(true)); await p.ev(() => { S.tab = 'kz'; render(); });
    for (const k of ['ammo', 'comms', 'mines', 'razor', 'lbar1', 'hbar', 'ladder1', 'pbar']) for (const view of ['map', 'iso']) {
      await p.ev(k => K.place('0|' + k, { map: 1 }), k);
      await p.ev(v => K.cmd(v), view);
      await p.waitForTimeout(120);
      const q = await p.ev(() => { const n = KTK.now(), P = KTK.pl(), c = $('kz').getBoundingClientRect(); return { ...n, px: KTK.at(P.x, P.y, P.z), up: KTK.at(P.x, P.y + 1, P.z), w: c.width, txt: ($('kzplace').querySelector('.plrg') || {}).textContent || '' }; }), what = `${size} ${view} ${k}`;
      const [x, y, w, h] = q.lab, top = Math.min(...q.foot.concat(q.area).map(f => f[1]));
      ok(y + h < top, what + ': the name covers the thing');
      ok(x >= 0 && x + w <= q.w, what + ': name cut off');
      if (view === 'map') ok(Math.hypot(q.at[0] - q.px[0], q.at[1] - q.px[1]) < 1, what + ': symbol beside its place');
      same([!!q.area.length, /^1": /.test(q.txt)], Array(2).fill(!/bar/.test(k)), what + ': distance of its rule');
      if (view === 'map' && k === 'comms') { const r = Math.max(...q.area.map(f => f[0])) - q.at[0], inch = Math.hypot(q.up[0] - q.px[0], q.up[1] - q.px[1]); ok(Math.abs(r / inch - 1.4) < 0.03, what + ': 1" from the edge of the marker: ' + r / inch); }
      await p.ev(() => K.cmd('pl-x'));
    }
  }
};
T['operatives: another map before the battle'] = async () => {
  const p = await open({ size: 'phone', cfg: { mode: 'pve', layout: 'ao24-volkus-2', npo: [{ id: 'n1', card: 'tb' }] }, step: 'pre-setup' });
  /* an older game against NPOs, where the operatives could be placed before this step */
  await p.ev(() => { S.g.ops[0][0].at = { x: 25, y: 8, z: 0 }; S.g.ops[1][0].at = { x: 4, y: 18, z: 3 }; render(); });
  const pick = async v => { await p.click('#step [data-a="map-chg"]'); await p.click(`#step [data-a="map"][data-v="${v}"]`); };
  await pick('ao24-volkus-2');
  same(await p.ev(() => S.g.ops.flat().filter(o => o.at).length), 2, 'the same map again: everybody stays');
  await pick('ao24-volkus-3');
  same(await p.ev(() => [effLay(), S.g.ops.flat().filter(o => o.at).length]), ['ao24-volkus-3', 0], 'another map: its floors and drop zones are elsewhere, nobody is on it');
  same(await p.ev(() => (undo(), render(), S.g.ops.flat().filter(o => o.at).length)), 2, 'taken back');
};
/* everything mixed: buttons, taps on the map, operatives that leave the game, undo; after each one the list, the map and the places fit together */
T['operatives: random taps'] = async () => {
  const npo = [{ id: 'n1', card: 'tb' }, { id: 'n2', card: 'hm' }];
  await Promise.all([{ layout: 'ao25-volkus-3' }, { mode: 'nvs' }, { mode: 'pve', layout: 'ao24-volkus-2', npo }, { pack: 'prelim', layout: 'ao24-volkus-1' }].map(async (cfg, j) => {
    const p = await open({ size: j % 2 ? 'pc' : 'phone', cfg, equip: [['ladder', 'lbar'], ['mines']], step: ['fire', 'fire', 'pre-deploy', 'fire'][j] });
    await opTab(p);
    const l = await p.ev(async j => {
      const r = (s => () => (s = (s * 16807) % 2147483647) / 2147483647)(4711 + j), wait = t => new Promise(f => setTimeout(f, t)), did = [], cv = $('kz');
      let most = 0;
      for (let i = 0; i < 260; i++) {
        const x = r();
        let d;
        if (x < 0.62) {
          const b = [...document.querySelectorAll('#kzinfo .posb button,#kzinfo .pos button,#kzinfo > p button,#kzinfo > div button,#kzplace button,[data-a="undo"],[data-a="redo"]')].filter(e => e.offsetParent && !e.disabled && !e.closest('#info'));
          /* more often the buttons that go on, otherwise hardly anybody ever stands on the map */
          const go = b.filter(e => /^(pl-ok|ps-all)$/.test(e.dataset.kz)), c = go.length && r() < 0.45 ? go : b, e = c[Math.floor(r() * c.length)];
          d = e ? JSON.stringify(e.dataset) + e.id : 'nothing';
          if (e) e.click();
        } else if (x < 0.9) {
          const q = cv.getBoundingClientRect(), a = q.left + r() * q.width, c = q.top + r() * q.height, o = { clientX: a, clientY: c, pointerId: 1, bubbles: true, button: 0 };
          d = `map ${Math.round(a - q.left)},${Math.round(c - q.top)}`;
          cv.dispatchEvent(new PointerEvent('pointerdown', o));
          cv.dispatchEvent(new PointerEvent('pointerup', o));
        } else if (x < 0.95) {
          const o = S.g.ops.flat()[Math.floor(r() * S.g.ops.flat().length)];
          push();
          o.inc = !o.inc;
          o.w = o.inc ? 0 : 1;
          d = (o.inc ? 'incapacitated ' : 'back in play ') + o.id;
          render();
        } else d = ['iso', 'map', 'zin', 'zout', 'rot'][Math.floor(r() * 5)], K.cmd(d);
        did.push(d);
        if (!$('info').hidden) hideInfo();
        await wait(i % 5 ? 0 : 25);
        const on = posOn(), P = KTK.pl(), n = [0, 1, 2].flatMap(s => posList(s)).length, L = document.querySelector('#kzinfo .posb summary'), t = L && L.offsetParent ? L.textContent : '';
        const bad = on.find(({ m, M }) => [m.x, m.y, m.z || 0].some(v => !isFinite(v)) || m.x < 0 || m.y < 0 || m.x > 30 || m.y > 22 || !(M.d[0] > 0.9 && M.d[0] < 4)) ? 'impossible place'
          : on.some(x => !inKz(x.M.op)) ? 'out of play and on the map' : P && /op\./.test(P.v) && !posFind(+P.v[0], P.v.slice(2)) ? 'places an operative that is out of play' : t && !t.endsWith(`${on.length} of ${n}`) ? `list: ${t}, map: ${on.length} of ${n}` : '';
        if (bad) return [bad, did.slice(-6)];
        most = Math.max(most, on.length);
      }
      return ['', most];
    }, j);
    ok(!l[0] && l[1] > 4, `${cfg.mode || 'pvp'}: ${JSON.stringify(l)}`);
  }));
};
T['Mine marker of the Death Korps: carried by the Sapper, placed in the battle'] = async () => {
  const p = await open({ empty: 1 });
  await p.ev(() => void TD['death-korps'].ops.sort((a, b) => (b.k === 'dksa') - (a.k === 'dksa')));
  await p.game({ teams: ['death-korps', 'plague-marines'] });
  /* asked for, carried by, the detonator is blocked, button in the list of the Killzone tab: '' none, 'off' only shown, 'on' can be tapped */
  const mine = () => p.ev(() => {
    const M = plDef(0, 'dkmine'), b = document.querySelector('[data-kz="tmk-put"][data-v="0|dkmine"]');
    return [plDue().some(x => x.M.k === 'dkmine'), (M && (plCarrier(plEnt(0, M)) || {}).name) || '', !!mkCarried(0, S.g.ops[0][0], 'dkmine'), b ? (b.disabled ? 'off' : 'on') : ''];
  });
  for (const st of ['pre-setup', 'pre-select', 'pre-deploy', 'init', 'ready', 'gambit', 'fire']) {
    await p.ev(st => { S.tab = 'kz'; if (st === 'gambit') S.g.init = 0; enter(st); render(); }, st);
    const l = await mine(), pre = /setup|select/.test(st);
    same([l[0], l[1], l[3]], [false, pre ? '' : 'A1', pre ? '' : st === 'pre-deploy' ? 'off' : 'on'], st);
    ok(!/Mine Marker/.test(await p.ev(() => plAsk() + plSetup())), st + ': the step asks for the Mine marker');
  }
  same((await mine())[2], true, 'the detonator is blocked while the Sapper carries it');
  await p.ev(() => void (S.tab = 'game'));
  await active(p);
  await p.click('#step [data-a="do"][data-k="place"]');
  same((await mine()).slice(0, 1), [true], 'after Place Marker it is asked for');
  await p.ev(() => { tmkPut(0, 'dkmine', 13, 2, 0, 0); render(); });
  same((await mine()).slice(0, 3), [false, '', false], 'placed: the detonator can be used');
  /* incapacitated while carrying it */
  await p.ev(() => { const o = S.g.ops[0][0]; tokCarry(0, o, 1); plTake('0|dkmine', o); });
  same((await mine()).slice(0, 2), [false, 'A1'], 'picked up again');
  await p.ev(() => void (S.g.ops[0][0].inc = true));
  same((await mine())[0], true, 'the Sapper is incapacitated: it has to be placed');
};
T['operatives: button below the step'] = async () => {
  for (const cfg of [{}, { mode: 'nvs' }]) {
    now = 'operatives: button below the step, ' + (cfg.mode || 'pvp');
    const p = await open({ size: 'phone', cfg, step: 'pre-deploy' });
    await p.click('#step [data-a="pl-ops"]');
    await p.waitForTimeout(600);
    same(await p.ev(() => [S.tab, document.querySelector('#kzinfo .posb').open]), ['kz', true], 'opens the list');
    const r = await p.evaluate(() => { const b = document.querySelector('#kzinfo .posb').getBoundingClientRect(); return [b.top, innerHeight]; });
    ok(r[0] > 0 && r[0] < r[1] - 100, 'and shows it: ' + r.map(Math.round));
    /* also from a map that shows something else: the ruler, something that is being placed, a selected piece */
    for (const [what, f] of [['measuring', () => K.cmd('meas')], ['placing', () => K.place('0|op.a1')], ['a selected operative', () => { tmkPut(0, 'op.a1', 13, 2); KTK.setSel('tmk:0|op.a1'); }]]) {
      await p.ev(f);
      await p.waitForTimeout(100);
      ok(!(await p.isVisible('#kzinfo .posb')), what + ': the list is not visible');
      await p.click('#step [data-a="pl-ops"]');
      await p.waitForTimeout(100);
      ok(await p.isVisible('#kzinfo .posb'), what + ': the button opens the list');
    }
    same(await p.evaluate(() => [document.getElementById('kzmeas').textContent, !!KTK.pl()]), ['Measure', false], 'measuring and placing have ended');
  }
};
(async () => {
  br = await browser.launch();
  const [pa, pn] = arg('part', '1/1').split('/').map(Number);
  for (const [i, k] of Object.keys(T).entries()) {
    if (i % pn !== pa - 1 || (ONLY && !k.toLowerCase().includes(ONLY))) continue;
    now = k;
    try { await T[k](); } catch (e) { ok(false, 'stopped: ' + String(e.message).split('\n')[0]); }
    await Promise.all(br.contexts().map(c => c.close())); // open maps go on drawing and slow down the next tests
  }
  await br.close();
  errs.forEach(e => bad.push('page error: ' + e));
  console.log(bad.length ? `FAILED ${bad.length} of ${n}\n` + bad.map(b => ' - ' + b).join('\n') : `OK ${n} checks: placing on the map`);
  process.exit(bad.length ? 1 : 0);
})();

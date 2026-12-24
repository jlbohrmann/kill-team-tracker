#!/usr/bin/env node
/* Placing markers, tokens and equipment on the map (src/rules/placing.js, src/ui/placing.js, map/killzone3d): what can be placed when, the official
   conditions of each thing, upper floors, ladders against walls, touch, buttons, taking back.
   node tools/test-placing.cjs [--file F] [--only TEXT] [--part 1/3] [--shots DIR]   (default file: source/artifact.html; parts can run side by side) */
const { chromium } = require('playwright');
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
  await p.goto('file://' + TMP);
  p.ev = (f, a) => p.evaluate(([s, a]) => window.__ev('(' + s + ')')(a), [String(f), a]);
  /* a game of two teams: x = {teams, cfg, equip: [[keys], [keys]], step, g} */
  p.game = x => p.ev(x => {
    Object.assign(S.cfg, { mode: 'pvp', pack: 'ao26', crit: 'Secure', layout: 'ao26-volkus-1', fr: true, abl: true, secret: false, ok: [true, true] }, x.cfg || {});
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
  same(await chk(0, 'mines', 15.7, 5.2), ['gap'], 'mines 2" (1.99) from the ammo cache');
  same(await chk(0, 'mines', 15.95, 5.2), [], 'mines more than 2" from the ammo cache');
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
  await p.ev(v => { S.tab = 'kz'; render(); K.cmd('map'); K.place(v); }, v);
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
  await p.selectOption('#step [data-g="xeq"]', 'ladder');
  same(await due(), ['0|ladder1', '0|ladder2'], 'both ladders');
  ok(/Ladder 1/.test(await ask(p)) && !/set it up now/.test(await p.textContent('#step')), 'asked for in the step: ' + (await ask(p)));
  await place(p, '[data-a="pl-go"]');
  same(await due(), ['0|ladder2'], 'one stands');
  await p.click('#step [data-a="unxeq"]');
  same([await due(), await on(p)], [[], []], 'given back');
  await p.selectOption('#step [data-g="xeq"]', 'f:Gory Totem');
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
    const has = x => x === n || (!n && ((OPST[x] || OPSC[x] || {}).act || []).some(d => d.k === k));
    const own = ['ao26', 'ao25'].flatMap(q => Object.values(PACKS[q].tac).flat().filter(x => has(x[0])).map(x => [q, x[0]]))[0], crit = ['ao26', 'ao25'].flatMap(q => PACKS[q].crit.filter(x => has(x[0])).map(x => [q, x[0]]))[0];
    if (!own && !crit) return [k + ': belongs to no op'];
    S.cfg.pack = (own || crit)[0];
    S.cfg.p[0].tac = own ? own[1] : '__c';
    S.cfg.crit = crit ? crit[1] : 'Secure';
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
  const NOT = ['smoke', 'stun', 'frag', 'krak', 'breach'];
  const miss = () => p.ev(NOT => {
    const out = [], PUT = /\b(?:place|leave|set up|gains?)\b[^.;:]*?\b(\w+)(?: \w+)? markers?\b/i, txt = x => (Array.isArray(x) ? x.map(txt).join('. ') : String(x == null ? '' : x)).replace(/<[^>]+>/g, ' ');
    EQUIP.forEach(e => PLEQ[e[0]] || NOT.includes(e[0]) || out.push('equipment ' + e[1]));
    Object.values(OPX).forEach(P => Object.entries(P).forEach(([n, X]) => {
      (X.act || []).forEach(a => /objective marker/.test((txt(a[2]).match(PUT) || [''])[0]) || !PUT.test(txt(a[2])) || PLOV[a[0]] || out.push(n + ', action ' + a[0]));
      (X.add || []).filter(t => PUT.test(t) && !/objective marker/.test(t.match(PUT)[0])).forEach(() => ['gam:', 'inc:'].some(k => PLOV[k + n]) || out.push(n));
    }));
    Object.entries(TD).forEach(([k, t]) => t.ploys.concat(t.fac, t.eq, t.ops.flatMap(o => o.ab || [])).forEach(r => {
      const m = txt(r.slice(1)).match(PUT);
      if (m && !/objective/i.test(m[0]) && !(TMKT[k] || []).some(M => m[0].includes(M.n.split(' ').pop()))) out.push(k + ': ' + r[0]);
    }));
    return out;
  }, NOT);
  same(await miss(), [], 'placed according to the rules, but without an entry in src/rules/placing.js or TMKT in src/rules/tokens.js');
  await p.ev(() => { delete PLEQ.mines; delete PLOV['Plant Banner']; delete PLOV['gam:Ritual']; TMKT.goremonger = TMKT.goremonger.slice(1); });
  same(await miss(), ['equipment Mines', 'Ritual', 'Plant Banner, action Plant Banner', 'goremonger: Gory Totem'], 'a missing entry is noticed');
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
T['objective markers that the players place themselves'] = async () => {
  for (const [n, cfg, c] of [['Preliminary Ops', { pack: 'prelim', layout: 'ao26-volkus-1' }, 3], ['Territorial Gains', { mode: 'nvs', nv: 'no1' }, 3], ['Counterassault', { mode: 'nvs', nv: 'no3' }, 2], ['Fracture Defences', { mode: 'nvs', nv: 'no4' }, 3], ['Approved Ops', {}, 0], ['Flanking Strike', { mode: 'nvs', nv: 'no2' }, 0]]) {
    now = 'objective markers that the players place themselves, ' + n;
    const p = await open({ cfg, step: 'pre-setup' });
    same((await names(p)).length, c, 'markers to place');
    if (!c) continue;
    same(await p.ev(() => tmkDefs(-1).filter(M => !(infoContent(M.info) || {}).h).map(M => M.n + ' ' + M.info)), [], 'without a rule text');
    await p.click('#step .plask [data-v="-1|obj0"]');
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
  same(await p.evaluate(() => { document.querySelector('[data-tab="kz"]').click(); KTK.cmd('map'); return new Promise(r => setTimeout(() => r(KTK.tags().filter(t => /^mk:/.test(t[4])).length), 200)); }), 2, 'both are drawn');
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
(async () => {
  br = await chromium.launch();
  const [pa, pn] = arg('part', '1/1').split('/').map(Number);
  for (const [i, k] of Object.keys(T).entries()) {
    if (i % pn !== pa - 1 || (ONLY && !k.toLowerCase().includes(ONLY))) continue;
    now = k;
    try { await T[k](); } catch (e) { ok(false, 'stopped: ' + String(e.message).split('\n')[0]); }
  }
  await br.close();
  errs.forEach(e => bad.push('page error: ' + e));
  console.log(bad.length ? `FAILED ${bad.length} of ${n}\n` + bad.map(b => ' - ' + b).join('\n') : `OK ${n} checks: placing on the map`);
  process.exit(bad.length ? 1 : 0);
})();

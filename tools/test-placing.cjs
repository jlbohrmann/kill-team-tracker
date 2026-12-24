#!/usr/bin/env node
/* Placing markers, tokens and equipment on the map (src/rules/placing.js, src/ui/placing.js, map/killzone3d): what can be placed when, the official
   conditions of each thing, upper floors, ladders against walls, touch, buttons, taking back.
   node tools/test-placing.cjs [--file F] [--only TEXT] [--shots DIR]   (default file: source/artifact.html) */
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
(async () => {
  br = await chromium.launch();
  for (const k of Object.keys(T)) {
    if (ONLY && !k.toLowerCase().includes(ONLY)) continue;
    now = k;
    try { await T[k](); } catch (e) { ok(false, 'stopped: ' + String(e.message).split('\n')[0]); }
  }
  await br.close();
  errs.forEach(e => bad.push('page error: ' + e));
  console.log(bad.length ? `FAILED ${bad.length} of ${n}\n` + bad.map(b => ' - ' + b).join('\n') : `OK ${n} checks: placing on the map`);
  process.exit(bad.length ? 1 : 0);
})();

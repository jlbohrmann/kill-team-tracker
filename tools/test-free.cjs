#!/usr/bin/env node
/* Checks the free mode of the Dice tab (src/dice/free.js, src/rules/free-effects.js).
   node tools/test-free.cjs [--file F] [--part 1/2] [--teams a,b] [--shots DIR]   (default file: source/artifact.html)
   Every rule of every team is switched on for both sides, shooting and fighting, by tapping; a rule that is said to change the dice must change a number,
   the game must stay exactly the same, and the results of important rules are compared with the official rules, worked out by hand. */
const { browser, WK } = require('./browser.cjs');
const path = require('path'), fs = require('fs'), os = require('os');
const arg = (n, d) => { const i = process.argv.indexOf('--' + n); return i < 0 ? d : process.argv[i + 1]; };
const FILE = path.resolve(arg('file', path.join(__dirname, '..', 'source', 'artifact.html'))), SHOTS = arg('shots'), PART = arg('part', '1/1').split('/').map(Number);
const HOOK = 'function save() {', page0 = fs.readFileSync(FILE, 'utf8');
if (page0.split(HOOK).length !== 2) throw Error('hook place not found');
const TMP = path.join(fs.mkdtempSync(path.join(os.tmpdir(), 'ktfree-')), 'page.html');
fs.writeFileSync(TMP, page0.replace(HOOK, () => 'window.__ev = s => eval(s);\n' + HOOK));
let n = 0;
const bad = [], ok = (c, m) => { n++; if (!c) bad.push(m); };
(async () => {
  const br = await browser.launch(), errs = [];
  const open = async vp => {
    const p = await (await br.newContext(vp || { viewport: { width: 1200, height: 900 } })).newPage();
    await p.route(/^https?:/, r => r.abort());
    p.on('pageerror', e => errs.push(e.message));
    await p.goto('file://' + TMP); await require('./both.cjs')(p);
    p.ev = (f, a) => p.evaluate(([s, a]) => window.__ev('(' + s + ')')(a), [String(f), a]);
    return p;
  };
  const game = (p, teams) => p.ev(teams => {
    Object.assign(S.cfg, { mode: 'pvp', pack: 'ao26', crit: 'Secure', layout: 'ao26-volkus-1', ok: [true, true] });
    teams.forEach((t, i) => {
      setTeam(i, t);
      const q = S.cfg.p[i], T = TD[t];
      q.tac = '__c'; q.tacCustom = 'T'; q.name = ['Anna', 'Ben'][i]; q.ct1 = 'Hardy'; q.ct2 = 'Aggressive';
      q.roster = T.ops.map((o, j) => ({ id: 'p' + i + j, name: o.n, w: o.w, apl: o.apl, tpl: o.k }));
    });
    startGame();
    Object.assign(S.g, { step: 'fire', turn: 0, init: 0 });
    S.tab = 'dice';
    render();
  }, teams);
  const p = await open();
  /* without a game */
  await p.click('[data-tab=dice]');
  /* a tap on the mode that is selected already changes nothing: what the browser has stored is still the current state */
  await p.click('[data-a="fm:on"][data-v="0"]');
  ok(await p.ev(() => localStorage.getItem(SK) === JSON.stringify(S)), 'tap on the selected mode: the stored state is not the current one');
  /* the ordinary dice helper still works without a game */
  for (const m of ['shoot', 'fight']) {
    await p.click(`#p-dice [data-a=d-mode][data-v=${m}]`);
    await p.click('#p-dice [data-a=d-roll]');
    ok(await p.locator('#p-dice .res').count(), 'no game, not in the free mode: roll shows a result, ' + m);
  }
  await p.click('#p-dice [data-a=d-mode][data-v=shoot]');
  await p.click('[data-a="fm:on"][data-v="1"]');
  await p.click('#p-dice [data-a=d-roll]');
  ok(await p.locator('#p-dice .res.out').count(), 'no game: roll shows a result');
  await game(p, ['angel-of-death', 'plague-marines']);
  await p.ev(() => flowRender()); /* fills in what the step on the left stores by itself */
  const before = await p.ev(() => JSON.stringify([S.g, S.hist.length]));
  /* every rule, by tapping, for every team, side and kind of attack */
  const teams = await p.ev(() => Object.keys(TD).concat('_n'));
  const jobs = ['shoot', 'fight'].flatMap(mode => teams.flatMap(t => [0, 1].map(side => [mode, t, side]))).filter((x, i) => i % PART[1] === PART[0] - 1).filter(x => !arg('teams') || arg('teams').split(',').includes(x[1]));
  /* several pages at the same time, each with the same game */
  await Promise.all(Array.from({ length: Math.min(4, os.cpus().length) }, async (_, i) => {
      const p2 = i ? await open() : p;
      if (i) {
        await game(p2, ['angel-of-death', 'plague-marines']);
        await p2.click('[data-a="fm:on"][data-v="1"]');
      }
      const cdp = WK ? null : await p2.context().newCDPSession(p2);
      for (let j; (j = jobs.shift()); ) {
        const [mode, t, side] = j;
        const r = await p2.ev(([mode, t, side]) => {
          const F = freeS(), out = [], q = s => document.querySelector('#p-dice ' + s);
          F.d.mode = mode;
          freeTeam(side, t);
          freeTeam(1 - side, t === '_n' ? 'angel-of-death' : '_n');
          [0, 1].forEach(i => freePick(i, freeCards(F.team[i])[0][0]));
          /* two situations, so that every rule has something to do: injured, a critical success and one fail that is left; and unhurt, obscured, no critical success, strong hits */
          const SIT = [
            { r: { prc: 1 }, nd: 3, a: [6, 5, 4, 1, 1], b: [6, 5, 3, 1, 1], d: [5, 3, 2], c: { cover: 'none', obs: false, injA: true, injD: true } },
            { r: { leth: 5 }, nd: 5, a: [5, 4, 4, 4, 4], b: [5, 4, 4, 4, 4], d: [1, 1, 4], c: { obs: true, injA: false, injD: false } },
            { r: {}, nd: 5, a: [4, 4, 4, 4, 4], b: [4, 4, 4, 4, 4], d: [1, 1, 4], c: { obs: false, injA: false, injD: false } },
            { r: { prc: 1 }, nd: 3, a: [4, 4, 4, 4, 1], b: [4, 4, 4, 4, 1], d: [5, 5, 5], c: { obs: false, injA: false, injD: false } },
            { r: { leth: 5 }, nd: 3, a: [6, 5, 4, 4, 1], b: [6, 5, 4, 4, 1], d: [6, 1, 1], c: { obs: false, injA: false, injD: false } },
          ];
          const set = x => {
            const W = () => ({ n: 'Test bolt', atk: 5, hit: 4, nd: x.nd, cd: 6, r: Object.assign({}, x.r), x: [] }), die = l => l.map(v => ({ v }));
            F.d.aw = W(); F.d.dw = W();
            Object.assign(F.d.cond, { cover: 'light', tord: 'E', assA: 1, assD: 1, van: 0, near2: false, smk: '' }, x.c);
            F.d.dW = F.d.aW = 30;
            F.d.res = { ru: {}, a: die(x.a), d: die(x.d), b: mode === 'fight' ? die(x.b) : [], f: null, hot: null, dr: Array(30).fill(6) };
          };
          const num1 = x => (set(x), freeDo(() => {
            const R = S.dice.res, o = [effHit(0).h, effHit(1).h, accOf(0).A, accOf(1).A, atkOf('aw'), atkOf('dw'), abSv(), nXdef(), ['a', mode === 'shoot' ? 'd' : 'b'].map(k => rrRules(k).map(x => x.k + x.n))];
            const A = evalAtk(0, R.a), B = mode === 'fight' && evalAtk(1, R.b);
            o.push(A.C, A.N, A.F, A.rot, B && [B.C, B.N, B.F, B.rot], ['hot', 'sho', 'sat', 'seek', 'seekl', 'blast', 'tor', 'bru'].map(k => [rl(S.dice.aw, k), rl(S.dice.dw, k)]), effDmg('aw', 1), effDmg('dw', 0), [0, 1].map(drRule), dOpt(0).ih, dOpt(1).ih);
            if (mode === 'shoot') { const P = defPlan(A), X = resolveShot(A, R.d.slice(0, P.roll), P); o.push(P.n, P.cs, P.cc, P.own, [0, 1].map(s => ['robe', 'f6', 'norr1', 'fsl', 'ign6', 'nzgs', 'f6d', 'n3'].map(k => rVal(s, k))), X.dmg, X.CS, X.NS, dragOn(), nOn(1, 'shd')); }
            else o.push([0, 1].map(s => [frDuel(s), frResol(s), frNoAss(s), goryOn(s), nBlock2(s), bsName(s), nOn(s, 'shd'), ['l1', 'ls1', 'hf1', 'first', 'fan', 'fan6', 'cnt1', 'dbl', 'agn', 'fs', 'dust', 'flare', 'robe', 'f6', 'norr1', 'noblk', 'cut1', 'ign6', 'fn1', 'fc1', 'no3'].map(k => rVal(s, k)), abO(s, 'pers'), rvAcid(s)]), S.dice.fx);
            return JSON.stringify(o);
          }));
          const num = () => SIT.map(num1).join();
          F.fx = [{}, {}];
          const n0 = num(), cat = freeCat(t, F.op[side]);
          F.d.res = null;
          render();
          cat.forEach(e => {
            const tap = () => { const b = [...document.querySelectorAll('#p-dice [data-a="fm:fx"]')].find(b => b.dataset.k === e.key && +b.dataset.s === side); if (!b) return false; b.click(); return true; };
            const name = [mode, t, side ? 'defender' : 'attacker', e.n, e.x].join(' ');
            if (!tap()) return out.push(name + ': no switch');
            if (!F.fx[side][e.key]) out.push(name + ': cannot be switched on');
            const f = freeFits(e, side);
            const ch = num() !== n0;
            F.d.res = null;
            if (f && !ch) out.push(name + ': said to change the dice, but nothing changes');
            if (!f && ch) out.push(name + ': changes the dice, but is shown as “resolve yourself”');
            if (!f && !q('.frh')) out.push(name + ': text is missing');
            if (/undefined|NaN|\[object/.test(q('').textContent)) out.push(name + ': broken text');
            if (e.k && !infoContent(e.k)) out.push(name + ': info button opens nothing');
            document.querySelector('#p-dice [data-a=d-roll]').click();
            if (mode === 'fight') { const s = q('[data-a=d-fstart]'); if (!s) out.push(name + ': the fight cannot be resolved'); else { s.click(); for (let i = 0; i < 40 && !F.d.res.f.done; i++) { (q('.fuse button:not(.sel)') || q('.fuse button')).click(); const b = q('[data-a=d-strike]') || q('[data-a=d-block]'); if (!b) break; b.click(); } if (!F.d.res.f.done) out.push(name + ': the fight does not end'); } }
            else if (!q('.res.out .dmg')) out.push(name + ': no result');
            tap();
            if (F.fx[side][e.key]) out.push(name + ': cannot be switched off');
          });
          return [out, cat.length];
        }, [mode, t, side]);
        n += r[1] * 6;
        if (cdp) await cdp.send('HeapProfiler.collectGarbage'); // the browser keeps thousands of old drawings otherwise and runs out of memory
        bad.push(...r[0]);
      }
  }));
  ok(before === (await p.ev(() => JSON.stringify([S.g, S.hist.length]))), 'the free mode has changed the game');
  /* results worked out by hand: [name, mode, side, rules, attack dice, other dice, expected damage to the target, changes] */
  const calc = (mode, on, a, d, x) => p.ev(([mode, on, a, d, x]) => {
    const F = freeS();
    F.d = null; freeS();
    F.d.mode = mode;
    freeTeam(0, x.t0 || 'angel-of-death'); freeTeam(1, x.t1 || 'angel-of-death');
    F.d.aw = { n: 'Gun', atk: a.length, hit: 3, nd: 3, cd: 4, r: x.r || {}, x: [] };
    F.d.dW = 20; F.d.sv = 3;
    Object.assign(F.d.cond, x.c || {});
    on.forEach(([s, name, v]) => { const e = freeCat(F.team[s], F.op[s]).find(e => e.n === name && e.x === (v || '')); if (!e) throw Error('no rule ' + name); F.fx[s][e.key] = 1; });
    F.d.res = { ru: {}, a: a.map(v => ({ v })), d: d.map(v => ({ v })), b: [], f: null, hot: null, dr: Array(30).fill(x.dr || 1) };
    return freeDo(() => { const A = evalAtk(0, S.dice.res.a), P = defPlan(A); return resolveShot(A, S.dice.res.d.slice(0, P.roll), P).dmg; });
  }, [mode, on, a, d, x || {}]);
  const eq = async (name, want, ...q) => { const r = await calc('shoot', ...q); ok(r === want, `${name}: ${r} damage, expected ${want}`); };
  await eq('no rule', 10, [], [6, 3, 3, 1], [1, 1, 1]);
  await eq('Hardy: a 5 is a critical save', 6, [[1, 'Hardy']], [6, 3, 3, 1], [5, 1, 1]);
  await eq('Transhuman Physiology: normal save becomes critical', 6, [[1, 'Transhuman Physiology']], [6, 3, 3, 1], [3, 1, 1]);
  await eq('Indomitus: two fails, one becomes a save', 7, [[1, 'Indomitus']], [6, 3, 3, 1], [1, 1, 1]);
  await eq('Purity Seals of the attacker', 13, [[0, 'Purity Seals']], [6, 3, 3, 1, 1], [1, 1, 1]);
  await eq('Iron Halo ignores one normal dice', 7, [[1, 'Iron Halo']], [6, 3, 3, 1], [1, 1, 1]);
  await eq('Disgustingly Resilient, D6 = 4', 7, [[1, 'Disgustingly Resilient']], [6, 3, 3, 1], [1, 1, 1], { t1: 'plague-marines', dr: 4 });
  await eq('Sickening Resilience, no roll', 7, [[1, 'Sickening Resilience']], [6, 3, 3, 1], [1, 1, 1], { t1: 'plague-marines', dr: 1 });
  await eq('Runes of Khorne: 8 at most', 8, [[1, 'Runes of Khorne']], [6, 3, 3, 1], [1, 1, 1], { t1: 'goremonger' });
  await eq('Sermon: Dmg of 4 or more 1 less', 9, [[1, 'Ministorum Sermon']], [6, 3, 3, 1], [1, 1, 1], { t1: 'sanctifiers' });
  await eq('Contagion of the target: Hit 4+', 4, [[1, 'Contagion']], [6, 3, 3, 1], [1, 1, 1], { t1: 'plague-marines' });
  await eq('Curse of Rot: 3 of the target is no save and 1 damage', 11, [[0, 'Curse of Rot']], [6, 3, 3, 1], [3, 1, 1], { t0: 'plague-marines' });
  await eq('Toxic: +1 to both Dmg', 13, [[0, 'Toxic']], [6, 3, 3, 1], [1, 1, 1], { t0: 'plague-marines' });
  await eq('Cloud of Flies: obscured', 6, [[1, 'Cloud of Flies']], [6, 3, 3, 1], [1, 1, 1], { t1: 'plague-marines' });
  await eq('Auspex: not obscured', 10, [[0, 'Auspex']], [6, 3, 3, 1], [1, 1, 1], { c: { obs: true } });
  await eq('Rosarius', 7, [[1, 'Rosarius']], [6, 3, 3, 1], [1, 1, 1], { t1: 'sanctifiers' });
  /* taps on the page: damage to the game is one step that can be undone */
  await p.ev(() => { S.free = null; render(); });
  await game(p, ['angel-of-death', 'plague-marines']);
  await p.ev(() => { freeIs() || document.querySelector('[data-a="fm:on"][data-v="1"]').click(); });
  await p.locator('#p-dice select[data-a2=op][data-frs="1"]').selectOption('g|1|p10');
  ok(await p.ev(() => S.free.team[1] === 'plague-marines' && S.free.d.dW === 15), 'an operative of the game brings its team and wounds');
  await p.ev(() => { S.free.d.res = { ru: {}, a: [6, 6, 6, 6].map(v => ({ v })), d: [1, 1, 1].map(v => ({ v })), b: [], f: null, hot: null, dr: [] }; render(); });
  await p.click('#p-dice [data-a="fm:dmg"]');
  const w = await p.ev(() => S.g.ops[1][0].w);
  ok(w < 15, 'damage button changes the wounds: ' + w);
  await p.click('#b-undo');
  ok((await p.ev(() => S.g.ops[1][0].w)) === 15, 'Undo gives the wounds back');
  /* a tap on a dice opens the choice of re-rolls and re-rolls the free dice, not those of the game */
  await p.click('#p-dice [data-a=d-roll]');
  await p.ev(() => { S.free.d.res.a.forEach(x => (x.v = 1)); render(); });
  await p.click('#p-dice [data-a=d-die][data-g=a]');
  await p.click('#info [data-a=d-rr][data-k=fre]');
  await p.click('#p-dice [data-a=d-rrgo]');
  ok(await p.ev(() => S.free.d.res.a.some(x => x.rr) && !D().res), 're-roll without a rule');
  /* the same switches in the Ploys & Equipment tab */
  await p.ev(() => { S.free.fx = [{}, {}]; });
  await p.click('.tabs [data-tab=ploy]');
  await p.ev(() => { [...document.querySelectorAll('#p-ploy [data-a="fm:fx"][data-s="1"]')].find(b => /Contagion/.test(b.dataset.k)).click(); });
  await p.click('.tabs [data-tab=dice]');
  ok(await p.ev(() => [...document.querySelectorAll('#p-dice [data-a="fm:fx"].on')].some(b => /Contagion/.test(b.dataset.k))), 'the Ploys tab and the Dice tab share the selection');
  /* one selection for the three tabs: team, operatives, equipment, Chapter Tactics; both directions; the game stays as it is */
  const g0 = await p.ev(() => JSON.stringify([S.g, S.cfg, LIB])), tab = t => p.click(`.tabs [data-tab=${t}]`), onIn = (t, s, n) => p.ev(([t, s, n]) => [...document.querySelectorAll(`#p-${t} [data-a="fm:fx"][data-s="${s}"].on`)].some(b => b.dataset.k.split('|')[2] === n), [t, s, n]);
  const choose = async (t, s, k) => { const d = p.locator(`#p-${t} details[data-k=frt-${s}]`); await d.locator('> summary .tlx').click(); await d.locator(`[data-a=pk][data-v="${k}"]`).click(); };
  await p.ev(() => { S.free = null; freeS().on = freeS().seen = 1; render(); });
  await tab('ploy'); await choose('ploy', 0, 'kasrkin'); await tab('dice'); await choose('dice', 1, 'angel-of-death');
  ok(await p.ev(() => freeTName(0) === TEAM.kasrkin && ofS().p.map(x => x.team).join() === 'kasrkin,angel-of-death'), 'the teams of the Ploys tab and the Dice tab are not those of the Operatives tab');
  await tab('ops'); const O = '#p-ops .ofrm ';
  ok(/Kasrkin/.test(await p.textContent(O + '.tl > summary')), 'Operatives tab: attacker'); await p.click('#p-ops [data-a=of-side][data-v="1"]');
  ok(/Angels of Death/.test(await p.textContent(O + '.tl > summary')), 'Operatives tab: target');
  await p.locator(O + '[data-a=radt]:not([data-d])').first().click(); await p.locator(O + '[data-k="f:Purity Seals"]').check(); await p.locator(O + '[data-f=eq][data-k=ammo]').check();
  await p.locator(O + '[data-fr=ct1], ' + O + '[data-a=frp][data-v=Hardy]').first().evaluate(e => e.tagName); await p.ev(() => { const b = [...document.querySelectorAll('#p-ops .ofrm [data-a=frp][data-v=Hardy]')][0]; b.click(); });
  for (const t of ['dice', 'ploy']) { await tab(t); for (const n of ['Purity Seals', 'Ammo Cache', 'Hardy']) ok(await onIn(t, 1, n), `${n} selected in the Operatives tab is not on in the tab ${t}`); ok(!(await onIn(t, 0, 'Ammo Cache')), 'equipment of the other side is on, ' + t); }
  await tab('dice'); const own = await p.ev(() => freeRoster(1)[0]); ok(own && (await p.locator('#p-dice select[data-a2=op][data-frs="1"] optgroup').first().getAttribute('label')) === 'Selected in the Operatives tab', 'the selected operatives are not in the list');
  await p.locator('#p-dice select[data-a2=op][data-frs="1"]').selectOption(own[0]); ok(await p.ev(n => S.free.op[1].n === n, own[2].n), 'operative of the selection');
  const sw = (s, n) => p.ev(([s, n]) => [...document.querySelectorAll(`#p-dice [data-a="fm:fx"][data-s="${s}"]`)].find(b => b.dataset.k.split('|')[2] === n).click(), [s, n]);
  await sw(1, 'Purity Seals'); await sw(1, 'Hardy'); await sw(1, 'Aggressive');
  ok(await p.ev(() => { const q = ofS().p[1]; return !q.equip['f:Purity Seals'] && q.equip.ammo && ![q.ct1, q.ct2].includes('Hardy') && [q.ct1, q.ct2].includes('Aggressive'); }), 'switched in the Dice tab, not changed in the Operatives tab');
  await p.click('#p-dice [data-a="fm:swap"]'); ok(await p.ev(() => S.free.team.join() === 'angel-of-death,kasrkin' && ofS().p.map(x => x.team).join() === S.free.team.join() && ofS().p[0].roster.length === 1), 'Swap sides');
  await tab('ops'); await p.click('#p-ops [data-a=of-side][data-v="0"]'); await p.locator(O + '[data-a=radt][data-d]').first().click(); ok(await p.ev(() => S.free.op[0].k.startsWith('c|') && !freeRoster(0).length), 'an operative that is no longer selected');
  await p.locator(O + '.tl[data-k="tl-0"] > summary .tlx').click(); await p.click(O + '[data-a=pickteam][data-k=legionary]'); ok(await p.ev(() => S.free.team[0] === 'legionary' && !S.free.op[0]), 'team of the Operatives tab in the Dice tab');
  await tab('dice'); await choose('dice', 0, '_n'); await tab('ops'); ok(/Nemesis and NPOs/.test(await p.textContent('#p-ops')) && !(await p.ev(() => ofS().p[0].team)), 'NPOs in the Operatives tab');
  /* Reset all, in each of the three tabs: nothing is selected any more, the game stays */
  for (const t of ['ops', 'ploy', 'dice']) {
    await p.ev(() => { freeTeam(0, 'angel-of-death'); freeTeam(1, 'kasrkin'); ofDo(() => { S.cfg.p[1].roster.push({ id: 'q', name: 'x', w: 8, apl: 2, tpl: TD.kasrkin.ops[0].k }); saveLib(1); }); freePick(0, freeCards('angel-of-death')[0][0]); S.free.fx[0][freeCat('angel-of-death')[0].key] = 1; render(); });
    await tab(t); await p.click(`#p-${t} [data-a="fm:reset"]`);
    ok(await p.ev(() => { const F = S.free; return freeIs() && !F.team.join('') && !F.op[0] && !Object.keys(F.fx[0]).length && !F.of.p.some(x => x.team || x.roster.length) && !Object.keys(F.of.lib).length; }), 'Reset all leaves something, tab ' + t);
  }
  ok(g0 === (await p.ev(() => JSON.stringify([S.g, S.cfg, LIB]))), 'the shared selection has changed the game or the setup');
  /* a saved state of v77: both free modes had their own team */
  ok(await p.ev(() => { S.free = null; S.ofree = { on: 1, p: Object.assign(defP(0), { team: 'kasrkin', equip: { ammo: true } }), lib: {} }; render(); return freeIs() && S.free.team[0] === 'kasrkin' && Object.keys(S.free.fx[0]).length === 1 && !S.ofree; }), 'selection of an older version');
  await tab('dice');
  /* taking over an attack that is stuck in the activation */
  await p.ev(() => {
    S.free = null;
    const G = S.g; ploySync(1);
    G.used[1][S.cfg.p[1].ploys.find(x => x.n === 'Contagion').id] = 1;
    G.ops[0][0].order = 'E';
    G.act = { s: 0, id: G.ops[0][0].id, acts: [['sht', 1, 'Shoot']], ap: 1 };
    atkStart('sht');
    atkAim([1, G.ops[1][G.ops[1].length - 1]]);
    render();
  });
  await p.click('#p-dice [data-a="fm:on"][data-v="1"]');
  const tk = await p.ev(() => ({ n: S.free.op.map(c => c && c.n), fx: Object.keys(S.free.fx[1]).join(), fa: Object.keys(S.free.fx[0]).join(), atk: !!S.g.act.atk, w: S.free.d.aw.n === S.dice.aw.n }));
  ok(tk.n[0] && tk.n[1] && tk.w && tk.atk, 'the attack is taken over: ' + JSON.stringify(tk));
  ok(/Contagion/.test(tk.fx) && /Disgustingly/.test(tk.fx) && /Hardy/.test(tk.fa) && /Aggressive/.test(tk.fa), 'rules in use are taken over: ' + JSON.stringify(tk));
  await p.click('#p-dice [data-a="fm:on"][data-v="0"]');
  ok(await p.ev(() => /step by step/.test($('p-dice').textContent)), 'back to the game: the attack in the activation is still there');
  if (SHOTS) {
    fs.mkdirSync(SHOTS, { recursive: true });
    for (const [nm, vp] of [['phone', { viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true }], ['pc', { viewport: { width: 1366, height: 900 }, deviceScaleFactor: 2 }]]) {
      const q = await open(vp);
      await game(q, ['angel-of-death', 'plague-marines']);
      await q.ev(() => {
        document.querySelector('[data-a="fm:on"][data-v="1"]').click();
        freePick(0, 'g|0|p00'); freePick(1, 'g|1|p10');
        const on = (s, n) => (S.free.fx[s][freeCat(S.free.team[s], S.free.op[s]).find(e => e.n === n).key] = 1);
        on(0, 'Auspex'); on(1, 'Contagion'); on(1, 'Disgustingly Resilient'); on(1, 'Virulent Poison');
        ['fr-1-S', 'fr-1-F'].forEach(k => OPEN.add(k));
        render(); document.querySelector('#p-dice [data-a=d-roll]').click();
      });
      await q.waitForTimeout(900);
      await q.locator('#p-dice').screenshot({ path: path.join(SHOTS, `free-${nm}.png`) });
      await q.click('.tabs [data-tab=ploy]');
      await q.locator('#p-ploy').screenshot({ path: path.join(SHOTS, `free-ploys-${nm}.png`) });
    }
  }
  errs.forEach(e => bad.push('error in the page: ' + e));
  await br.close();
  console.log(bad.length ? `FAILED: ${bad.length} of ${n} checks\n` + [...new Set(bad)].slice(0, 60).join('\n') : `OK: ${n} checks of the free mode`);
  process.exit(bad.length ? 1 : 0);
})();

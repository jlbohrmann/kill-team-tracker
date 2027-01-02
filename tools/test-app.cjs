#!/usr/bin/env node
/* Parts beside the game sequence: named save file and loading it (Menu of the app), score corrected by hand (Scoring tab, all modes with VP),
   menu on every screen size, no marks of changed rules, folded killzone rules.   node tools/test-app.cjs [--shots DIR] */
const { browser, WK } = require('./browser.cjs');
const path = require('path'), fs = require('fs'), os = require('os');
const i = process.argv.indexOf('--shots'), SHOTS = i < 0 ? '' : process.argv[i + 1];
const DIR = fs.mkdtempSync(path.join(os.tmpdir(), 'ktapp-')), APP = path.join(DIR, 'app.html');
require('child_process').execFileSync('python3', [path.join(__dirname, 'build.py'), '--app', '--out', APP]);
fs.symlinkSync(path.join(__dirname, '..', 'fonts'), path.join(DIR, 'fonts'));
const HOOK = 'function save() {', page0 = fs.readFileSync(APP, 'utf8');
if (page0.split(HOOK).length !== 2) throw Error('hook place not found');
fs.writeFileSync(APP, page0.replace(HOOK, () => 'window.__ev = s => eval(s);\n' + HOOK));
let n = 0;
const ok = (c, t) => { n++; if (!c) throw Error(t); }, same = (a, b, t) => ok(JSON.stringify(a) === JSON.stringify(b), t);
(async () => {
  const br = await browser.launch(), errs = [];
  const p = await br.newPage({ viewport: { width: 393, height: 852 }, deviceScaleFactor: SHOTS ? 2 : 1, hasTouch: true, isMobile: true, acceptDownloads: true });
  await p.route(/^https?:/, r => r.abort());
  p.on('pageerror', e => errs.push(e.message));
  await p.goto('file://' + APP); await require('./both.cjs')(p);
  const ev = s => p.evaluate(s => window.__ev(s), s), shot = async (t, sel) => SHOTS && (sel ? p.locator(sel).first() : p).screenshot({ path: path.join(SHOTS, t + '.png') });
  const game = (mode, x = '') => ev(`(() => { S.cfg.mode = '${mode}'; S.cfg.pack = 'ao25'; S.cfg.crit = 'Secure'; S.cfg.layout = 'ao25-volkus-1'; ${x}
    S.cfg.p.forEach((q, i) => { setTeam(i, ['angel-of-death', 'goremonger'][i]); q.ct1 = 'Hardy'; q.ct2 = 'Mobile'; q.roster = TD[q.team].ops.slice(0, 6).map(o => ({ id: uid(), name: o.n, w: o.w, apl: o.apl, tpl: o.k })); });
    if (nem()) { S.cfg.nnpo = [{ k: 'guardian' }, { k: 'guardian' }]; S.cfg.nem = [0, 1].map(() => ({ on: true, pre: '', name: '', nick: '', alg: 'IMPERIUM', sz: 'M', beh: 'nG', wp: ['autocannon'], mod: {}, tr: ['armoured'] })); }
    startGame(); const G = g(); G.init = 0; G.dz = [0, 1]; G.tp = 2; enter('gambit'); S.tab = 'vp'; render(); })()`);

  /* ---- score by hand ---- */
  await game('pvp');
  const vp = s => p.locator('#score .pl').nth(s).locator('.vpb').evaluate(e => parseInt(e.textContent));
  const tap = (s, k, tp, d) => p.click(`#p-vp .vpa button[data-s="${s}"][data-k="${k}"][data-tp="${tp}"][data-d="${d}"]`);
  await p.click('#p-vp details[data-k=vpa] summary');
  await tap(0, 'c', 0, 1); await tap(0, 'c', 1, 1); await tap(0, 't', 1, 1); await tap(0, 'k', 0, 1); await tap(1, 'k', 0, 1); await tap(1, 'k', 0, 1);
  ok((await vp(0)) === 4 && (await vp(1)) === 2, 'score by hand not in the header');
  ok(await p.locator('#p-vp details[data-k=vpa]').evaluate(e => e.open), 'the box closes after a tap');
  ok(await p.locator('#p-vp .vpa button[data-s="1"][data-k=c][data-tp="0"][data-d="-1"]').isDisabled(), 'VP below 0 possible');
  await shot('score', '#p-vp');
  for (let j = 0; j < 4; j++) await tap(0, 'c', 1, 1);
  ok((await vp(0)) === 8 && (await p.locator('#p-vp .vpa button[data-s="0"][data-k=c][data-tp="1"][data-d="1"]').isDisabled()), 'more than 6VP for one op');
  await ev(`(() => { push(); const n = grade(0); while (grade(0) === n) { const o = g().ops[1].find(o => !o.inc); o.w = 0; o.inc = true; } render(); })()`);
  ok((await vp(0)) === 9, 'a kill after the correction is not added');
  await p.click('#b-undo'); await p.click('#b-undo');
  ok((await vp(0)) === 7, 'undo does not take back the correction');
  for (const nv of ['strat', 'no1', 'no3']) {
    if (!(await ev(`!!NMIS['${nv}']`))) continue;
    await game('nvs', `S.cfg.nv = '${nv}';`);
    if (!(await ev(`OPEN.has('vpa')`))) await p.click('#p-vp details[data-k=vpa] summary');
    await tap(0, 'n', 1, 1); await tap(1, 'b', 0, 1); await tap(1, 'b', 0, 1);
    ok((await vp(0)) === 1 && (await vp(1)) === 2, nv + ': score by hand');
    await ev(`enter('endtp'); render()`);
    ok((await vp(0)) >= 1, nv + ': correction lost at the end of the Turning Point');
  }

  /* ---- named save ---- */
  await game('pvp');
  await p.click('#appmenu summary');
  ok((await p.locator('#x-name').inputValue()) === '', 'a new game has the name of the old one');
  await p.fill('#x-name', 'Friday: Anna/Ben');
  await shot('menu');
  const save = async () => { const [d] = await Promise.all([p.waitForEvent('download'), p.click('[data-x=export]')]); const f = path.join(DIR, 'save.json'); await d.saveAs(f); return [d.suggestedFilename(), f]; };
  const [nm, f] = await save();
  /* WebKit on Linux reports the spaces of a file name as _ */
  ok(/^Friday- Anna-Ben \d{4}-\d\d-\d\d\.json$/.test(WK ? nm.replace(/_/g, ' ') : nm), 'file name: ' + nm);
  await p.fill('#x-name', '..');
  ok(/^killteam-backup-\d{4}-\d\d-\d\d\.json$/.test((await save())[0]), 'file name without a usable name');
  await p.fill('#x-name', 'Friday: Anna/Ben');
  const f2 = (await save())[1];
  await ev(`S.g = null; histClear(); S.view = 'setup'; render()`);
  await p.setInputFiles('#x-file', f2);
  await p.waitForFunction(() => window.__ev('!!S.g'));
  ok((await ev('S.sname')) === 'Friday: Anna/Ben' && (await ev('g().tp')) === 2, 'loaded save');
  await p.click('#appmenu summary');
  ok((await p.locator('#x-name').inputValue()) === 'Friday: Anna/Ben', 'name not back after loading');
  ok(!(await p.locator('#appmenu').textContent()).match(/testing/i), 'testing mode still in the menu');
  await p.click('#appmenu summary');

  /* ---- a chosen weapon is recognised at once, also after operatives were exchanged ---- */
  await ev(`(() => { S.g = null; S.cfg.mode = 'pvp'; S.cfg.pack = 'ao26'; S.cfg.ok = [false, false]; setTeam(0, 'angel-of-death'); S.cfg.p[0].roster = []; S.view = 'setup'; startGame(); enter('pre-select'); render(); })()`);
  ok((await p.locator('#step .ssel.need .pri').count()) === 2, 'the selection is not highlighted');
  await p.click('#step [data-a=ss-go][data-v="0"]'); await p.click('[data-a=ss-open]');
  const lo = j => p.locator('#setup .lob .lo').nth(j).locator('.wr button'), red = () => p.locator('#setup .lob .lomiss').count();
  const add = async k => p.click(`#setup [data-a=radt][data-k=${k}]:not([data-d])`);
  await add('asg'); for (let j = 0; j < 5; j++) await add('iw');
  await lo(0).filter({ hasText: 'Plasma pistol' }).click();
  same(await ev('S.cfg.p[0].roster[0].lo'), ['Plasma pistol', 'Chainsword'], 'the second weapon does not follow the first one');
  for (let j = 1; j < 6; j++) { await lo(j).nth(0).click(); ok((await red()) === 5 - j, 'a chosen weapon is still marked as missing'); }
  ok(!/Weapons not selected/.test(await p.innerText('#setup')), 'the note about missing weapons stays');
  await p.click('#setup [data-a=radt][data-k=iw][data-d]'); await add('iw');
  ok((await red()) === 1 && /Weapons not selected/.test(await p.innerText('#setup')), 'the new operative has no weapon yet');
  await lo(5).nth(1).click();
  ok(!(await red()) && !/Weapons not selected/.test(await p.innerText('#setup')), 'weapon of an exchanged operative not recognised');

  /* ---- only the current rules, no marks of changed ones (Herbert, 26 Dec 2026) ---- */
  await ev(`showInfo('eq|stun')`);
  ok(!/Before:|Changed /.test(await p.textContent('#info-b')), 'the pop-up shows an old rule');
  await ev(`hideInfo(); S.tab = 'rules'; render()`);
  ok(!(await p.locator('[class*=chg]').count()) && !/Changed rules/.test(await p.textContent('#p-rules')), 'marks of changed rules');

  /* ---- search in the Rules tab: everything with a pop-up, new teams come in by themselves ---- */
  const lost = await ev(`(() => { const T = new Set(rqIndex().map(x => x.T)), n = Object.values(TD).flatMap(t => [t.ploys, t.fac, t.eq, t.ops.map(o => [o.n]), ...t.ops.map(o => o.ab)].flat().map(x => glBare(x[0]).toLowerCase()));
    return [...new Set(n)].filter(x => !T.has(x) && ![...T].some(t => t.includes(x))); })()`);
  ok(!lost.length, 'not found by the search: ' + lost.join(', '));
  for (const [q, t] of [['miracle', 'Miracle'], ['hardy', 'Hardy'], ['stun gren', 'Stun Grenade'], ['icon bearer', 'Icon Bearer'], ['vantage', 'Vantage']]) {
    await p.fill('#rq', q);
    ok((await p.locator('#rqk button b').first().textContent()) === t, 'search for ' + q);
  }
  await p.click('#rqk button');
  ok((await p.textContent('#info-t')) === 'Vantage', 'a result opens its rule');
  /* sources: only for what is looked up in the Rules tab, never with the day of the check */
  ok(/Core Book.*Wahapedia/.test(await p.textContent('#info .isrc')) && !/checked/.test(await p.textContent('#info .isrc')), 'source of a rule looked up in the Rules tab');
  ok(await ev(`rqIndex().every(x => !/isrc/.test(infoContent(x.k).h))`), 'a source outside of the Rules tab');
  ok(await p.locator('#info-s .cat').count(), 'category of a rule without its badge');
  await ev('hideInfo()');
  await p.fill('#rq', 'zzzz');
  ok((await p.isVisible('#rq0')) && !(await p.locator('#rqk button').count()), 'nothing found');
  await p.fill('#rq', '');
  ok(!(await p.isVisible('#rq0')) && !(await p.isVisible('#rqk')), 'empty search');

  /* ---- a new game during a game: from the menu and from the setup, each after a warning ---- */
  await p.click('#appmenu summary'); await shot('menu-newgame'); await p.click('#mn-game'); await shot('newgame-warning');
  ok(/current game and all settings are deleted/.test(await p.textContent('#info-b')) && !(await p.locator('#appmenu').evaluate(e => e.open)), 'no warning before a new game');
  await p.click('#info-b [data-a=info-x]'); ok(await ev('!!g()'), 'Cancel ends the game');
  const yes = async () => { await p.click('#appmenu summary'); await p.click('#mn-game'); };
  /* the section of a player was open last: the setup still shows its general part with the way to a new game */
  await ev(`S.view = 'game'; S.stab = 'p1'; render()`); await p.click('#b-setup');
  ok(await p.isVisible('#b-start'), 'no way to a new game in the setup'); await p.click('#b-start');
  await ev(`g().tp = 3`); await p.click('#info-b [data-a=start]');
  ok((await ev('g().tp')) !== 3 && !(await p.isVisible('#info')) && (await p.isVisible('#step')), 'new game from the setup');
  await ev(`S.cfg.p[0].name = 'Anna'; S.cfg.crit = 'Loot'; S.cfg.mode = 'pve'; freeS().on = 1; freeTeam(0, 'kasrkin'); FAVS = ['kasrkin']; ls.set(FK, FAVS); GLOG = [{ id: 'x' }]; ls.set(GK, GLOG)`);
  await yes(); await p.click('#info-b [data-a=resetall-go]');
  ok((await ev('!g() && !S.hist.length')) && (await p.isVisible('#setup [data-a=start]')) && !(await p.isVisible('#info')), 'new game from the menu');
  ok(await ev(`JSON.stringify(S.cfg) === JSON.stringify(defS().cfg)`), 'a new game keeps settings'); ok(await ev('!S.free && !Object.keys(LIB).length && !localStorage.getItem(LK)'), 'Reset keeps something'); ok(await ev(`GLOG.length === 1 && ls.get(GK)[0].id === 'x'`), 'Reset deletes the match log'); await ev('GLOG = []; ls.set(GK, GLOG)'); ok(await ev(`FAVS.join() === 'kasrkin' && ls.get(FK).join() === 'kasrkin'`), 'Reset deletes the favourites'); await ev(`favTap('kasrkin')`);
  for (const m of ['pvp', 'pve', 'njo', 'nvs']) { await ev(`S.cfg.mode = '${m}'; render()`); ok(await p.isVisible('#setup h2') && !(await p.locator('#setup [data-a=resetall]').count()), 'Reset in the setup, ' + m); if (SHOTS && m !== 'pve') await shot('setup-' + m); }
  await ev(`S.cfg.mode = 'pvp'; render()`);
  ok(!(await p.locator('#setup [data-f=crit]').count()), 'Crit Op in the setup');
  await p.click('#appmenu summary'); ok(await p.isVisible('#mn-game'), 'no Reset in the menu without a game'); await p.click('#appmenu summary');
  await ev(`S.cfg.p[0].name = 'Anna'; render()`); await yes(); await p.click('#info-b [data-a=resetall-go]'); ok(await ev(`S.cfg.p[0].name === defS().cfg.p[0].name`), 'Reset without a game');

  /* ---- tutorial and example game are in the menu, the setup has no box for beginners and no switches for rules ---- */
  await ev(`S.g = null; S.view = 'setup'; S.stab = 'gen'; S.tut = { on: false, i: 0 }; render()`);
  ok(!/New to|Include faction|Include operative/.test(await p.textContent('#setup')) && !(await p.isVisible('#b-tut')), 'old boxes in the setup');
  await p.click('#appmenu summary');
  await shot('menu-new');
  await p.click('#mn-new [data-ex=open]');
  ok((await p.isVisible('#kx')) && !(await p.locator('#appmenu').evaluate(e => e.open)), 'example game from the menu');
  await p.evaluate(() => KTEX.close ? KTEX.close() : [...document.querySelectorAll('#kx button')].find(b => /Close/.test(b.textContent)).click());
  await p.click('#appmenu summary'); await p.click('#mn-new [data-a=tut-pick]');
  ok(await p.evaluate(() => { const b = document.querySelector('#mn-new'); return b.previousElementSibling.id === 'x-msg' && b.nextElementSibling.matches('.vv') && !document.querySelector('#mn-new ~ button, #mn-new ~ label'); }), 'menu: backup, box for beginners, version number is not the order');
  ok((await p.isVisible('#tut')) && (await p.isVisible('#b-tut')) && !(await p.locator('#appmenu').evaluate(e => e.open)), 'tutorial from the menu');
  /* first the game mode, then its chapters; the example of this mode starts at once, whatever the setup has */
  ok((await p.locator('#tut .kx-card').count()) === (await ev('tutSel().flatMap(x => x[1]).length')), 'tutorial: not every game mode is offered');
  await shot('tutorial-modes');
  for (const [v, scn] of [['prelim'], ['ao24'], ['ao25', 'pvp'], ['ao26'], ['pve'], ['njo'], ['nvs']]) {
    await p.click(`#tut .kx-card[data-v=${v}]`);
    ok((await p.inputValue('#tut [data-tut=pk]')) === v && (await ev('tutS().i')) === 0, 'tutorial: other mode than chosen, ' + v);
    await p.click('#tut [data-ex]');
    ok(!(await p.locator('#kx .kx-card >> visible=true').count()) && (await p.evaluate(() => KTEX.place().id)) === (scn || v), 'tutorial: the example does not start directly, ' + v);
    await p.click('#kx-close');
    await p.click('#tut .tt-nav button'); /* Back on the first chapter: the choice again */
  }
  await p.click('#tut .kx-card[data-v=pve]');
  await p.click('#tut .tt-nav .pri');
  await p.click('#b-tut');
  ok((await p.isVisible('#setup')) && !(await p.isVisible('#b-tut')), 'tutorial does not close');
  await p.click('#appmenu summary');
  await p.click('#mn-new >> text=Continue tutorial');
  ok((await ev('tutS().i')) === 1 && (await ev('tutMd()')) === 'pve', 'the tutorial does not go on where it was closed');
  await p.click('#b-tut');

  /* ---- the menu is on the screen, wherever its button stands ---- */
  for (const [width, height] of [[320, 568], [393, 852], [744, 1133], [768, 1024], [820, 1180], [1024, 1366], [1180, 820], [844, 390]]) {
    await p.setViewportSize({ width, height });
    await p.click('#appmenu summary');
    const r = await p.locator('#appmenu .mn').boundingBox();
    ok(r.x >= 0 && r.x + r.width <= width && r.y >= 0 && r.y + r.height <= height, `the menu is cut off at ${width} x ${height}: ` + JSON.stringify(r));
    if (width === 820) await shot('menu-ipad');
    await p.click('#appmenu summary');
  }
  await p.setViewportSize({ width: 393, height: 852 });

  /* ---- killzone rules folded, stay open once opened ---- */
  await ev(`S.tab = 'kz'; render()`);
  ok(!(await p.locator('#kzinfo .kzr').evaluate(e => e.open)), 'killzone rules open at the start');
  await shot('kz-closed', '#p-kz');
  await p.click('#kzinfo .kzr summary');
  await p.waitForFunction(() => window.__ev("OPEN.has('kzr')")); /* the toggle event comes a moment later */
  await ev('render()');
  ok((await p.locator('#kzinfo .kzr').evaluate(e => e.open)) && (await p.isVisible('#kzinfo .kzr li')), 'killzone rules do not stay open');
  await p.waitForTimeout(100);
  await shot('kz-open', '#kzinfo');
  await ev(`S.view = 'setup'; S.stab = 'gen'; render()`);
  await shot('setup-end', '#setup .nav');
  /* ---- rules selected in the setup: a button and a text for each of them; the topics of the Rules tab only link to the second website ---- */
  for (const t of ['vespid-stingwings', 'angel-of-death', 'legionary', 'warpcoven', 'phobos-strike-team']) {
    await game('pvp');
    await ev(`(() => { setTeam(0, '${t}'); S.cfg.p[0].roster = TD['${t}'].ops.slice(0, 9).map(o => ({ id: uid(), name: o.n, w: o.w, apl: o.apl, tpl: o.k })); S.view = 'setup'; S.stab = 'p0'; SS_OPEN = 0; render(); })()`);
    ok(await ev(`(l => l.length > 3 && l.every(b => { const i = b.parentElement.querySelector('.ib'); return i && infoContent(i.dataset.k); }))([...document.querySelectorAll('#setup [data-a=frp]')])`), t + ': a rule without its text');
    const fold = () => p.locator('#setup .pks:has([data-a=frp]) > summary .tlx').first().click();
    await fold();
    const b = p.locator('#setup [data-a=frp]').nth(1), on = () => b.getAttribute('aria-pressed'), v0 = await on();
    await b.click(); ok((await on()) !== v0, t + ': the rule is not selected'); await fold(); await b.click(); ok((await on()) === v0, t + ': the selection is not taken back');
  }
  await ev(`S.view = 'game'; S.tab = 'rules'; render()`);
  ok(await ev(`(l => l.length > 6 && l.every(a => /wahapedia/.test(a.href)))([...document.querySelectorAll('#p-rules .rt .isrc a')])`), 'official document linked in a topic of the Rules tab');
  /* ---- example missions: they look like the tracker (KT_UI in src/ui/example-look.js), in every step and pop-up ---- */
  const exl = await p.evaluate(async () => {
    const out = [], x = s => [...document.querySelectorAll('#kx ' + s)], seen = {};
    let nb = 0;
    for (const id of KTEX.ids()) {
      KTEX.open(0, id);
      await new Promise(r => requestAnimationFrame(() => requestAnimationFrame(r)));
      const n = KTEX._KX.compile().length;
      for (let i = 0; i < n; i++) {
        KTEX._go(i);
        const at = id + ' step ' + (i + 1) + ': ', S = KTEX._state();
        if (x('.kx-sb .pl').length !== S.sb.length || x('.kx-ops .ol').length !== x('.kx-ops .ol .hp').length) out.push(at + 'score card or health bar missing');
        if (/[●○✠♨≈✚☣▲✷♦]/.test(document.querySelector('#kx-body').textContent)) out.push(at + 'old token symbol');
        S.ops.filter(o => !o.inc && !(o.res && o.off)).forEach(o => (o.tok || []).forEach(t => { const r = document.querySelector(`#kx-ops [data-op="${o.id}"] [data-pk="tok:${t}"]`); if (!r) out.push(at + 'token ' + t + ' not shown'); else if (!seen[t]) { seen[t] = 1; r.click(); if (document.querySelector('#kx-pop').hidden) out.push(at + 'token ' + t + ' opens nothing'); } }));
        nb += x('.kx-step .cat .srcb').length;
        if (x('.kx-step .cat').some(c => !c.querySelector('[data-pk],[data-k]') && c.closest('p,li,.kx-rule'))) out.push(at + 'badge without its rule');
        if (i === n - 1 || i === 6) x('.kx-ops .ol').forEach(r => { r.click(); if (!document.querySelector('#kx-pop .wt') || !document.querySelector('#kx-pop .hp')) out.push(at + r.dataset.op + ': no datacard'); });
      }
    }
    KTEX.close();
    return { out: [...new Set(out)].slice(0, 12), nb, tok: Object.keys(seen).length };
  });
  /* row below the score cards, as in the tracker: in every example and step; a Tac Op is "hidden" until the step that reveals it */
  const exo = await p.evaluate(() => {
    const out = {}, txt = e => e.innerText.replace(/\s+/g, ' ').trim();
    for (const id of KTEX.ids()) {
      KTEX.open(0, id);
      const l = out[id] = [], n = KTEX._KX.compile().length;
      for (let i = 0; i < n; i++) {
        KTEX._go(i);
        const r = [...document.querySelectorAll('#kx-sb .ops-row button')], t = r.map(txt).join(' / ');
        r.forEach(b => { b.click(); const x = document.getElementById('info'); if (x.hidden || x.innerText.length < 80) l.push('no text: ' + txt(b)); window.__ev('hideInfo()'); });
        if (l[l.length - 1] !== t) l.push(t);
      }
    }
    KTEX.close();
    return out;
  });
  const exr = (c, a, b, ...l) => [`Crit Op ${c}`].concat(l.map(([x, y]) => `Crit Op ${c} / Tac Op ${a} ${x} / Tac Op ${b} ${y}`));
  same(exo, {
    prelim: ['Crit Op Transmission'],
    ao24: exr('Loot', 'Angels of Death', 'Goremongers', ['hidden', 'hidden'], ['Contain', 'hidden'], ['Contain', 'Champion']),
    pvp: exr('Secure', 'Angels of Death', 'Plague Marines', ['hidden', 'hidden'], ['Plant Banner', 'hidden'], ['Plant Banner', 'Sweep & Clear']),
    ao26: exr('Sacred Ground', 'Sanctifiers', 'Plague Marines', ['hidden', 'hidden'], ['Targeted for Elimination', 'Seekers']),
    pve: ['Mission Breach'], njo: ['Mission Erosion of Power'], nvs: ['Mission Fracture Defences'], nvsamb: ['Mission Decaying Generatorium'],
  }, 'ops or mission in the example missions');
  const exv = await ev(`(() => { const c = [S.cfg.mode, S.cfg.nv], r = ['no1', 'no2', 'no3', 'no4', 'amb2', 'arc2', 'strat'].map(nv => { S.cfg.mode = 'nvs'; S.cfg.nv = nv; return exScn(S.cfg.mode, S.cfg.pack); }); [S.cfg.mode, S.cfg.nv] = c; return r.join(); })()`);
  ok(exv === 'nvs,nvs,nvs,nvs,nvsamb,nvsamb,nvs', 'example of the selected Nemesis or Adversary mission: ' + exv);
  ok(!exl.out.length && exl.nb > 100 && exl.tok > 6, 'example missions: ' + JSON.stringify(exl));
  /* ---- fold-out lists: every row has an i with a text; a tap selects and closes the list; every mission says goal, how and end ---- */
  for (const md of ['pvp', 'pve', 'njo', 'nvs'])
    for (const tab of ['gen', 'p0', 'p1']) {
      await ev(`(() => { newCfg(); S.g = null; S.cfg.mode = '${md}'; S.cfg.kz = 'volkus'; if (S.cfg.nem) S.cfg.nem.forEach((x, i) => (nemGet(i).on = true)); S.view = 'setup'; S.stab = '${tab}'; SS_OPEN = +'${tab}'[1] || 0; render(); })()`);
      const l = await ev(`[...document.querySelectorAll('#setup [data-ss=${tab}] .pkl .tlw')].filter(r => { const b = r.querySelector('button'), i = r.querySelector('.ib'); return !/^(|__c)$/.test(b.dataset.v) && !(i && infoContent(i.dataset.k)); }).map(r => r.textContent)`);
      ok(!l.length, `${md} ${tab}: rows without a text: ${l.join(', ')}`);
    }
  await ev(`(() => { newCfg(); S.view = 'setup'; S.stab = 'gen'; render(); })()`);
  await p.locator('#setup .pks > summary .tlx').first().click(); await p.click('#setup .pkl [data-v=pve]');
  ok((await ev('S.cfg.mode')) === 'pve' && !(await p.locator('#setup .pks[open]').count()), 'game mode not selected with the list, or the list stays open');
  ok(await ev(`Object.keys(MISSIONS).every(k => /Goal:.*How:.*End:/.test(infoContent('ms|' + k).h.replace(/<[^>]+>/g, '')))`) && (await ev(`Object.keys(NMIS).every(k => /Goal:.*How:.*End:/.test(infoContent('nm|' + k).h.replace(/<[^>]+>/g, '')))`)), 'mission without goal, how and end');
  /* ---- Preliminary Ops: Crit Op above the check boxes ---- */
  await ev(`(() => { newCfg(); S.cfg.pack = 'prelim'; startGame(); render(); })()`);
  ok(!(await ev('S.cfg.crit')) && (await p.locator('#step .seg [data-k=crit].on').count()) === 0, 'Crit Op selected before the roll');
  await p.click('#step .seg [data-k=crit][data-v="2"]');
  ok((await ev('S.cfg.crit')) === 'Loot' && /Loot/.test(await p.textContent('#step .seg [data-k=crit].on')), 'Crit Op not selected');
  ok(await ev(`!!(document.querySelector('#step [data-k=crit]').compareDocumentPosition(document.querySelector('#step .ck')) & 4)`), 'Crit Op below the check boxes');
  ok(await p.locator('#score .scn').count(), 'start CP not explained'); await ev(`enter('pre-select'); render()`); ok(!(await p.locator('#score .scn').count()), 'start CP explained twice');
  /* ---- keyboard: tabs with the arrows, a line of the checklist with Space, the focus stays there ---- */
  await p.setViewportSize({ width: 1200, height: 852 });
  await p.focus('.tabs [data-tab=ops]'); await p.keyboard.press('ArrowRight');
  ok((await ev('S.tab')) === 'dice' && (await p.getAttribute('.tabs [data-tab=dice]', 'aria-selected')) === 'true' && (await p.locator('.tabs [aria-selected=true]').count()) === 1, 'arrow key does not change the tab');
  await p.setViewportSize({ width: 393, height: 852 });
  await ev(`enter('pre-deploy'); render()`); await p.focus('#step .ck li:nth-child(2)'); await p.keyboard.press('Space');
  /* the focus comes back with the next frame, which takes longer on a slow machine */
  await p.waitForFunction(() => { const l = document.querySelector('#step .ck li:nth-child(2)'); return document.activeElement === l && l.getAttribute('aria-checked') === 'true'; }, null, { timeout: 5000 }).catch(() => 0);
  ok(await p.evaluate(() => { const l = document.querySelector('#step .ck li:nth-child(2)'); return l.getAttribute('aria-checked') === 'true' && document.activeElement === l; }), 'Space does not tick a line of the checklist, or the focus is lost');
  /* ---- bar at the bottom of the phone: game or tool, each where it was left ---- */
  {
    const q = await br.newPage({ viewport: { width: 393, height: 852 }, hasTouch: true, isMobile: true }); q.on('pageerror', e => errs.push(e.message)); await q.goto('file://' + APP);
    const at = () => q.evaluate(() => [...document.querySelectorAll('#left,#side')].filter(e => e.checkVisibility()).map(e => e.id).join() + '|' + (document.querySelector('#bar .on') || {}).textContent + '|' + document.querySelector('#ban').hidden), bar = k => q.click(`#bar [data-bar="${k}"]`);
    ok((await at()) === 'left|Game|true', 'bar at the start: ' + (await at())); await bar('dice'); ok(/^side\|Dice/.test(await at()), 'bar does not open the dice');
    await bar(''); ok(/^left\|Game/.test(await at()), 'bar does not lead back to the game');
    await q.evaluate(() => scrollTo(0, 300)); const y = await q.evaluate(() => scrollY); await bar('rules'); ok((await q.evaluate(() => scrollY)) === 0, 'a tool does not start at its top'); await bar('');
    ok(y > 0 && (await q.evaluate(() => scrollY)) === y, 'the game is not where it was left'); await q.setViewportSize({ width: 1200, height: 852 }); ok(await q.isHidden('#bar') && (await q.isVisible('#side')) && (await q.isVisible('#left')), 'wide screen shows the bar, or not both columns'); await q.close();
  }
  /* ---- simple score, match log, screen stays on ---- */
  {
    const q = await br.newPage({ viewport: { width: 393, height: 852 }, hasTouch: true, isMobile: true }); q.on('pageerror', e => errs.push(e.message)); await q.route(/^https?:/, r => r.abort());
    await q.addInitScript(() => Object.defineProperty(navigator, 'wakeLock', { value: { request: async () => { window.WK = (window.WK || 0) + 1; const l = new EventTarget(); l.release = async () => { window.WK--; l.dispatchEvent(new Event('release')); }; return l; } } }));
    await q.goto('file://' + APP);
    const qe = s => q.evaluate(s => window.__ev(s), s), wk = async () => { await q.waitForTimeout(60); return q.evaluate(() => window.WK || 0); }, menu = async sel => { await q.click('#appmenu summary'); await q.click(sel); };
    await q.click('#top h1'); ok((await wk()) === 0, 'the screen is kept on without a game');
    await menu('#mn-sim'); ok(await q.isVisible('#sim') && (await wk()) === 1, 'simple score: not open, or the screen may go off');
    await q.fill('[data-smf=n][data-i="0"]', 'Anna'); await q.selectOption('[data-smf=t][data-i="0"]', 'kommandos'); await q.click('[data-sm=tp][data-i="1"]');
    for (let j = 0; j < 7; j++) if (await q.isEnabled('[data-sm=n][data-i="0"][data-k=c][data-d="1"]')) await q.click('[data-sm=n][data-i="0"][data-k=c][data-d="1"]');
    await q.selectOption('[data-smf=pr][data-i="0"]', 'c');
    same(await qe('[S.sim.tp, S.sim.p[0].c, smTotal(S.sim.p[0]), S.sim.p[0].cp, S.sim.p[1].cp]'), [2, 6, 9, 5, 4], 'simple score: 6VP at most, half of the Primary Op, CP of the next Turning Point');
    /* a field that is still being typed in when a button is tapped: neither the value nor the tap is lost. js = as on an iPhone, where the tap does not end the entry */
    await q.click('[data-sm=x]'); await q.click('#bar [data-bar=dice]');
    for (const [v, js] of [['17', 1], ['13', 0]]) {
      const F = q.locator('#p-dice [data-df="dW"]').first(), R = '#p-dice [data-a=d-roll]';
      await qe('((D().res = null), render())'); await F.click(); await q.keyboard.press('End'); for (let j = 0; j < 3; j++) await q.keyboard.press('Backspace'); await q.keyboard.type(v);
      await (js ? q.evaluate(r => document.querySelector(r).click(), R) : q.locator(R).first().tap());
      same(await qe('[+D().dW, !!D().res]'), [+v, true], 'typed value and tap on a button right after it, ' + (js ? 'iPhone' : 'finger'));
    }
    await menu('#mn-sim');
    await q.reload(); ok(await q.isVisible('#sim') && (await q.inputValue('[data-smf=n][data-i="0"]')) === 'Anna', 'simple score lost after loading the page again');
    await q.click('[data-sm=end]'); ok(/Anna wins/.test(await q.innerText('#info')) && /Kommandos/.test(await q.innerText('#info')), 'simple score not in the match log'); await q.click('#info .ix');
    ok(!(await q.isVisible('#sim')), 'simple score still open after the end');
    /* a guided game: entered when it is over, corrected with it, taken back with Undo */
    await qe(`(() => { S.cfg.mode = 'pvp'; S.cfg.p.forEach((q, i) => { setTeam(i, ['angel-of-death', 'goremonger'][i]); q.roster = TD[q.team].ops.slice(0, 6).map(o => ({ id: uid(), name: o.n, w: o.w, apl: o.apl, tpl: o.k })); }); startGame(); const G = g(); G.init = 0; G.dz = [0, 1]; G.tp = 4; enter('endtp'); render(); })()`);
    ok((await qe('GLOG.length')) === 1, 'a running game is in the log'); await q.click('#top h1'); ok((await wk()) === 1, 'the screen may go off during a game');
    await qe(`push(); g().over = true; save(); render()`); ok((await qe('GLOG.length')) === 2 && (await qe('GLOG[0].ov')), 'a finished game is not in the log'); await q.click('#top h1'); ok((await wk()) === 0, 'the screen stays on after the game');
    await q.click('#b-undo'); ok((await qe('GLOG.length')) === 1, 'the end was taken back, the entry stays');
    await menu('#appmenu [data-gl=open]'); const del = '#info [data-gl]:not([data-gl=open])'; await q.click(del); ok((await qe('GLOG.length')) === 1, 'deleted without asking'); await q.click(del); ok((await qe('GLOG.length')) === 0, 'entry not deleted');
    await q.click('#info .ix'); await q.click('#appmenu summary'); await q.uncheck('#mn-wake'); ok((await wk()) === 0, 'the screen is kept on although it is switched off'); await q.close();
  }
  /* ---- a full or blocked storage: a message until it works again ---- */
  ok(await p.isHidden('#nosave'), 'message about the storage without a reason');
  await p.evaluate(() => { Storage.prototype.setItem0 = Storage.prototype.setItem; Storage.prototype.setItem = () => { throw new DOMException('full', 'QuotaExceededError'); }; }); await ev('save()');
  ok(/not being saved/.test(await p.innerText('#nosave')) && /backup in the Menu/.test(await p.innerText('#nosave')), 'no message when saving fails'); await shot('nosave');
  await p.click('#nosave button'); await ev('save()'); ok(await p.isHidden('#nosave'), 'the closed message comes back');
  await p.evaluate(() => { Storage.prototype.setItem = Storage.prototype.setItem0; }); await ev('save()'); ok(await p.isHidden('#nosave') && !(await ev('NOSAVE')), 'message although saving works again');
  /* ---- ploys without enough CP say what they need ---- */
  await game('pvp', "S.cfg.layout = '';"); await ev(`g().cp = [0, 0]; S.tab = 'ploy'; render()`);
  ok(/needs 1CP/.test(await p.innerText('#step')), 'reason missing on a ploy that costs too much');
  ok(!errs.length, errs.join('; '));
  await br.close();
  console.log(`OK: ${n} checks (score by hand, named save, search, menu, killzone rules, rules selected in the setup, keyboard, full storage)`);
})().catch(e => { console.log('FAILED ' + e.message); process.exit(1); });

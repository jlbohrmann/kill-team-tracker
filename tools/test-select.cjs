#!/usr/bin/env node
/* Selection of the kill team: labels Classified / Legacy, favourites, weapons as buttons in the groups Ranged and Melee (kill teams, NPOs, reinforcements).
   node tools/test-select.cjs [--shots DIR] */
const { browser } = require('./browser.cjs');
const path = require('path'), fs = require('fs'), os = require('os');
const i = process.argv.indexOf('--shots'), SHOTS = i < 0 ? '' : process.argv[i + 1];
const DIR = fs.mkdtempSync(path.join(os.tmpdir(), 'ktsel-')), APP = path.join(DIR, 'app.html');
require('child_process').execFileSync('python3', [path.join(__dirname, 'build.py'), '--app', '--out', APP]);
fs.symlinkSync(path.join(__dirname, '..', 'fonts'), path.join(DIR, 'fonts'));
const HOOK = 'function save() {', page0 = fs.readFileSync(APP, 'utf8');
if (page0.split(HOOK).length !== 2) throw Error('hook place not found');
fs.writeFileSync(APP, page0.replace(HOOK, () => 'window.__ev = s => eval(s);\n' + HOOK));
let n = 0;
const bad = [], errs = [], ok = (c, t) => { n++; if (!c) throw Error(t); }, same = (a, b, t) => ok(JSON.stringify(a) === JSON.stringify(b), `${t}: ${JSON.stringify(a)}, expected ${JSON.stringify(b)}`);
(async () => {
  const br = await browser.launch(), p = await br.newPage({ viewport: { width: 393, height: 852 }, deviceScaleFactor: SHOTS ? 2 : 1, hasTouch: true, isMobile: true, acceptDownloads: true });
  p.setDefaultTimeout(5000);
  await p.route(/^https?:/, r => r.abort());
  p.on('pageerror', e => errs.push(e.message));
  await p.goto('file://' + APP); await require('./both.cjs')(p);
  const ev = s => p.evaluate(s => window.__ev(s), s), shot = async (t, sel) => SHOTS && (sel ? p.locator(sel).first() : p).screenshot({ path: path.join(SHOTS, t + '.png') });
  const setup = (x = '') => ev(`(() => { hideInfo(); OPEN.clear(); S = defS(); Object.assign(S.cfg, { mode: 'pvp', pack: 'ao26' }); ${x}; startGame(); enter('pre-select'); S.view = 'setup'; S.stab = 'p0'; SS_OPEN = 0; render(); })()`);
  const team = k => setup(`setTeam(0, '${k}'); S.cfg.p[0].roster = []`), add = k => p.click(`#setup [data-a=radt][data-k=${k}]:not([data-d])`);
  /* the weapon buttons of one operative or NPO */
  const box = j => p.locator('#setup .los.lob .lo').nth(j), btn = (j, t) => box(j).locator('.wr button').filter({ hasText: new RegExp('^\\s*' + t + '\\s*$') }), groups = j => box(j).locator('.lok').allTextContents();
  const texts = async (j, k) => (await box(j).locator('.lgr').filter({ has: p.locator('.lok', { hasText: new RegExp('^' + k + '$') }) }).locator('.wr button').allInnerTexts()).map(x => x.replace(/\s+/g, ' ').trim()), lo = j => ev(`S.cfg.p[0].roster[${j}].lo || null`);

  const T = {
    /* ---- Operatives tab: free mode with the selection rules of the setup; game, setup and stored teams stay as they are ---- */
    async opsfree() {
      await ev(`(() => { newCfg(); S.g = null; S.cfg.pack = 'ao26'; startGame(); S.tab = 'ops'; render(); flowRender(); })()`);
      const snap = () => ev(`JSON.stringify([S.cfg, S.g, LIB, localStorage.getItem(LK)])`), s0 = await snap(), F = '#p-ops .ofrm ';
      await p.click('#p-ops [data-a="fm:on"][data-v="1"]');
      for (const t of await ev('Object.keys(TD)')) {
        if (await ev('!!ofS().p[0].team')) await p.locator(F + '.tl[data-k="tl-0"] > summary .tlx').click();
        await p.click(F + `[data-a=pickteam][data-k="${t}"]`);
        ok((await ev('ofS().p[0].team')) === t && (await p.locator(F + '[data-a=radt]').count()) >= 2, t + ': not selectable in the free mode');
        /* fill the kill team, as in the setup */
        const n = await ev(`(() => { const full = () => ofDo(() => [nSel(0), nCap(0) || TD[S.cfg.p[0].team].size]); for (let k = 0; k < 30 && full()[0] < full()[1]; k++) { const b = [...document.querySelectorAll('${F}[data-a=radt]')].find(b => !b.disabled && !b.dataset.d && ofDo(() => nSel(0) + selCnt(0, b.dataset.k) <= (nCap(0) || TD[S.cfg.p[0].team].size))); if (!b) break; b.click(); } return full(); })()`);
        ok(n[0] === n[1], `${t}: ${n[0]} of ${n[1]} selected`);
        ok(await p.locator(F + '.legal, ' + F + 'p:has-text("follows the team rules")').count(), t + ': no note about the selection rules');
        ok(await p.locator(F + '[data-k=ofc] .wt').count(), t + ': no datacards of the selection');
      }
      await p.locator(F + '[data-f=eq]').first().check(); ok(await ev('Object.values(ofS().p[0].equip).some(Boolean)'), 'equipment not selected in the free mode');
      await p.locator(F + '[data-a=info]').first().click(); ok(!(await ev(`$('info').hidden`)), 'i without a text in the free mode'); await ev('hideInfo()');
      await p.locator(F + 'details[data-k=ofc] > summary').click(); ok(await p.locator(F + 'details[data-k=ofc][open]').count(), 'datacards do not fold out');
      await shot('free-mode', '#p-ops'); { const s1 = await snap(); let k = 0; while (s1[k] === s0[k] && k < s1.length) k++; ok(s1 === s0, 'the free mode changed the game, the setup or the stored teams: ' + s0.slice(k - 60, k + 60) + ' => ' + s1.slice(k - 60, k + 60)); }
      await p.click('#p-ops [data-a="fm:on"][data-v="0"]'); ok(!(await p.locator(F).count()) && (await p.locator('#p-ops .opgrid').count()), 'no way back to the game');
    },
    async labels() {
      same(await ev(`Object.keys(TEAM).filter(k => TD[k] && clsOf(k) === 'Legacy').sort()`), ['blooded', 'corsair-voidscarred', 'death-korps', 'elucidian-starstrider', 'exaction-squad', 'farstalker-kinband', 'fellgor-ravager', 'gellerpox-infected', 'hand-of-the-archon', 'hearthkyn-salvager', 'hierotek-circle',
        'hunter-clade', 'imperial-navy-breacher', 'kasrkin', 'kommandos', 'legionary', 'novitiates', 'pathfinders', 'phobos-strike-team', 'void-dancer-troupe', 'warpcoven', 'wyrmblade'], 'legacy teams with stored data');
      same(await ev(`CLASSIFIED.filter(k => !TEAM[k])`), [], 'unknown teams on the Classified list'); ok((await ev(`new Set(CLASSIFIED).size`)) === 28, 'number of Classified teams');
      ok((await ev(`clsOf('custom') + clsOf('')`)) === '', 'an own team has no label');
      await setup();
      const row = k => p.locator(`#setup [data-ss=p0] .tlg [data-a=pickteam][data-k=${k}]`).first();
      ok(/Classified/.test(await row('angel-of-death').innerText()) && /Legacy/.test(await row('warpcoven').innerText()), 'labels in the list');
      ok((await row('angel-of-death').locator('.cls').evaluate(e => getComputedStyle(e).color)) !== (await row('warpcoven').locator('.cls').evaluate(e => getComputedStyle(e).color)), 'both labels have the same colour');
      const below = () => p.evaluate(() => [...document.querySelectorAll('#setup [data-ss=p0] .cln')].filter(e => e.checkVisibility()).filter(e => { const r = document.createRange(); r.setStart(e.parentElement, 0); r.setEndBefore(e); return e.getBoundingClientRect().top < r.getBoundingClientRect().bottom - 1; }).length + (document.querySelectorAll('#setup [data-ss=p0] .cln').length ? 0 : 99));
      ok(!(await below()), 'a label beside the name in the list'); await shot('teams'); await p.click('#setup [data-a=info][data-k="su|cls"]');
      ok(/Classified format/.test(await p.textContent('#info-b')) && /rules updates/.test(await p.textContent('#info-b')), 'explanation of the labels'); await shot('labels-info'); await ev('hideInfo()');
      await row('warpcoven').click(); ok(/Legacy/.test(await p.locator('#setup [data-ss=p0] .tl[data-k="tl-0"] > summary').innerText()), 'label of the selected team'); ok(!(await below()), 'a label beside the name of the selected team'); await shot('team-selected', '#setup [data-ss=p0] .tl');
      await p.click('#setup [data-ss=p0] .tl[data-k="tl-0"] > summary [data-a=info]'); ok(/Legacy/.test(await p.textContent('#info-b')), 'label in the box of the team'); await ev('hideInfo()');
    },
    async others() {
      await ev(`window.__k = TD.kasrkin; delete TD.kasrkin`); /* every official team has its data now: one without it, as a new team would be */
      await setup(); ok(!(await p.locator('#setup select[data-f=team]').count()), 'the drop-down is still there');
      await p.click('#setup [data-ss=p0] .tlo > summary'); const k = p.locator('#setup [data-ss=p0] .tlo [data-a=pickteam][data-k=kasrkin]'); ok(/Legacy/.test(await k.innerText()), 'label of a team without stored data'); await shot('teams-other', '#setup [data-ss=p0] .tlo');
      await k.click(); ok((await ev('S.cfg.p[0].team')) === 'kasrkin', 'team without stored data selected');
      await setup(); await p.click('#setup [data-ss=p0] .tlo > summary'); await p.click('#setup [data-ss=p0] [data-a=pickteam][data-k=custom]'); ok(await p.isVisible('#setup [data-f=custom]'), 'own team');
    },
    async filter() {
      await ev(`window.__k = TD.kasrkin || window.__k; delete TD.kasrkin; window.__m = TD.mandrakes; delete TD.mandrakes`);
      const but = f => p.locator(`#setup [data-ss=p0] [data-a=tfil][data-v=${f}]`), shown = () => p.locator('#setup [data-ss=p0] .tlr').evaluateAll(l => l.filter(e => e.checkVisibility()).map(e => e.dataset.k)), cls = l => ev(`${JSON.stringify(l)}.map(clsOf).filter((x, i, a) => a.indexOf(x) === i)`);
      await ev(`FAVS = ['warpcoven', 'kasrkin', 'angel-of-death']`); await setup(); const all = await shown(); same(await but('Classified').getAttribute('aria-pressed'), 'false', 'a filter is on at the start');
      await but('Classified').scrollIntoViewIfNeeded(); const y = (await but('Classified').boundingBox()).y; await but('Classified').click(); await p.waitForTimeout(80); let l = await shown(); same(await cls(l), ['Classified'], 'only Classified'); same(l.length, await ev(`CLASSIFIED.filter(k => TD[k]).length`), 'all Classified teams with stored data');
      ok(Math.abs((await but('Classified').boundingBox()).y - y) < 3, 'the page jumps after a tap on a filter: ' + y + ' ' + (await but('Classified').boundingBox()).y); same(await but('Classified').getAttribute('aria-pressed'), 'true', 'filter pressed'); await shot('filter-classified');
      await p.click('#setup [data-ss=p0] .tlo > summary'); same(await cls(await shown()), ['Classified'], 'teams without stored data are filtered too'); await p.click('#setup [data-ss=p0] .tlo > summary');
      await but('Legacy').click(); same(await cls(await shown()), ['Legacy'], 'Legacy instead of Classified'); same(await but('Classified').getAttribute('aria-pressed'), 'false', 'both labels at the same time');
      await but('fav').click(); same((await shown()).sort(), ['kasrkin', 'warpcoven'], 'Legacy favourites, also one without stored data'); await but('Legacy').click(); same((await shown()).sort(), ['angel-of-death', 'kasrkin', 'warpcoven'], 'all favourites'); await shot('filter-favourites');
      await ev(`S.cfg.ok = [true, false]; render()`); await but('Legacy').click(); await but('Legacy').click(); ok(await ev('S.cfg.ok[0]'), 'a filter takes back the confirmed selection');
      await p.locator('#setup [data-ss=p0] [data-a=pickteam][data-k=warpcoven]').click(); ok((await ev('S.cfg.p[0].team')) === 'warpcoven', 'selected from the filtered list');
      await setup(`S.cfg.p[0].team = ''`); same(await shown(), all, 'a new game shows all teams'); await but('fav').click(); await but('fav').click(); same(await shown(), all, 'a second tap shows all teams');
      await ev(`FAVS = []; render()`); await but('fav').click(); same(await shown(), [], 'no favourites'); ok(/No favourites yet/.test(await p.innerText('#setup [data-ss=p0] .tl')), 'hint without favourites'); await shot('filter-empty');
      await but('fav').click(); await ev(`FAVS = ['warpcoven']; render()`); await but('fav').click(); await but('Classified').click(); ok(/No team/.test(await p.innerText('#setup [data-ss=p0] .tl')), 'hint when no favourite fits');
      await ev(`FAVS = []; TD.kasrkin = window.__k; TD.mandrakes = window.__m`);
    },
    async favourites() {
      await ev(`FAVS.length = 0`); await setup(); const star = (k, f = '') => p.locator(`#setup [data-ss=p0] [data-a=fav][data-k=${k}]${f}`); await star('scout-squad').scrollIntoViewIfNeeded();
      const y = (await star('scout-squad').boundingBox()).y; await star('scout-squad').click(); await p.waitForTimeout(80);
      ok((await star('scout-squad', '[aria-pressed=true]').count()) === 1, 'star is not filled, or the team stands twice in the list'); ok(!(await p.locator('#setup [data-ss=p0] .tl h4').allTextContents()).includes('Favourites'), 'the old group at the top');
      ok(Math.abs((await star('scout-squad').boundingBox()).y - y) < 3, 'the list jumps after a tap on a star'); ok((await ev('S.cfg.p[0].team')) === '', 'the star selects the team');
      await star('angel-of-death').click(); await p.click('#setup [data-ss=p0] .tlo > summary'); await star('kasrkin').click(); same(await ev('FAVS.slice()'), ['scout-squad', 'angel-of-death', 'kasrkin'], 'three favourites');
      await ev(`S.cfg.ok = [true, false]; render()`); await star('kasrkin').click(); ok(await ev('S.cfg.ok[0]'), 'a star takes back the confirmed selection');
      await ev(`newCfg(); render()`); same(await ev('FAVS.slice()'), ['scout-squad', 'angel-of-death'], 'favourites after New game');
      await p.reload(); same(await ev('FAVS.slice()'), ['scout-squad', 'angel-of-death'], 'favourites after opening the app again');
      await p.click('#appmenu summary'); const [d] = await Promise.all([p.waitForEvent('download'), p.click('[data-x=export]')]), f = path.join(DIR, 's.json'); await d.saveAs(f);
      await ev(`resetAll(); render()`); same(await ev('FAVS.concat(ls.get(FK))'), ['scout-squad', 'angel-of-death', 'scout-squad', 'angel-of-death'], 'favourites after Reset everything');
      await p.setInputFiles('#x-file', f); await p.waitForFunction(() => window.__ev('FAVS.length === 2')); await p.reload(); ok((await ev('FAVS.length')) === 2, 'favourites from the save file');
      const J = JSON.parse(fs.readFileSync(f)); delete J.fav; fs.writeFileSync(f, JSON.stringify(J)); await p.setInputFiles('#x-file', f); await p.waitForTimeout(200); ok((await ev('FAVS.length')) === 2, 'an older save file deletes the favourites');
    },
    /* the tables of all kill teams: every weapon exists, its kind is known, ranged first */
    async data() {
      same(await ev(`(() => { const out = []; Object.entries(TD).forEach(([k, t]) => t.ops.forEach(o => (o.lo || []).forEach(x => {
        if (x.length > 2) out.push(k + '/' + o.n + ': more than two lists in one option');
        x.forEach((l, n) => l.forEach(v => { const K = v === 'Shimmershield' ? 'R' : loKind(o.wp, v); /* no weapon, instead of the pistol */ if (k === 'ratlings' && o.multi) return; /* Bullgryn: gauntlet or maul, and one of two shields */ if (!K) out.push(k + '/' + o.n + ': unknown ' + v); if (x[1] && !K.includes(['R', 'M'][n])) out.push(k + '/' + o.n + ': ' + v + ' in the wrong list'); }));
      }))); return out; })()`), [], 'weapon options');
      /* every option can be selected with taps, and nothing else */
      same(await ev(`(() => { const out = []; Object.entries(TD).forEach(([k, t]) => t.ops.filter(o => o.lo).forEach(o => {
        const all = loPairs(o.lo).map(q => q.join('|')).sort(), got = new Set(), seen = new Set(), go = sel => { const s = sel.join('|'); if (seen.has(s)) return; seen.add(s); if (loDone(o.lo, sel)) got.add(s);
          loGroups(o.wp, loPairs(o.lo)).L.forEach(b => go(loPick(loPairs(o.lo), sel, b.n, b.v))); };
        go([]); if ([...got].sort().join() !== all.join()) out.push(k + '/' + o.n + ': ' + [...got].sort().join() + ' instead of ' + all.join()); })); return out; })()`), [], 'options that can be selected');
    },
    async weapons() {
      await team('angel-of-death'); await add('asg'); await add('iw');
      ok(!(await p.locator('#setup select[data-f=lo]').count()), 'the drop-downs are still there');
      same(await groups(0), ['Ranged', 'Melee'], 'groups of a sergeant'); same(await texts(0, 'Ranged'), ['Hand flamer', 'Heavy bolt pistol', 'Plasma pistol'], 'ranged weapons'); same(await texts(0, 'Melee'), ['Chainsword', 'Power fist', 'Power weapon', 'Thunder hammer'], 'melee weapons');
      same(await groups(1), ['Ranged'], 'groups of a warrior'); ok(/select/i.test(await box(0).locator('.lomiss').innerText()), 'missing weapons are not marked');
      await btn(0, 'Power fist').click(); same(await lo(0), ['', 'Power fist'], 'melee first'); ok(await box(0).locator('.lomiss').count(), 'half a selection counts as complete');
      await btn(0, 'Hand flamer').click(); same(await lo(0), ['Hand flamer', 'Power fist'], 'both'); ok(!(await box(0).locator('.lomiss').count()), 'complete, but marked'); same(await box(0).locator('button.on').allInnerTexts(), ['Hand flamer', 'Power fist'], 'selected buttons');
      ok(await btn(0, 'Plasma pistol').evaluate(e => e.classList.contains('nofit')), 'an option that does not fit looks like the others');
      await btn(0, 'Plasma pistol').click(); same(await lo(0), ['Plasma pistol', 'Chainsword'], 'the only melee weapon that fits follows'); await btn(0, 'Thunder hammer').click(); same(await lo(0), ['', 'Thunder hammer'], 'a pistol that does not fit is taken back');
      await btn(1, 'Bolt rifle').click(); same(await lo(1), ['Bolt rifle'], 'one weapon'); await btn(1, 'Bolt rifle').click(); same(await lo(1), null, 'a second tap takes it back');
      await btn(1, 'Bolt rifle').click(); same(await ev(`LIB['angel-of-death'].roster[1].lo`), ['Bolt rifle'], 'remembered with the team'); await shot('weapons', '#setup .los.lob');
    },
    async fixed() {
      await team('scout-squad'); await add('scse');
      same(await groups(0), ['Ranged + melee'], 'fixed combinations'); same(await texts(0, 'Ranged \\+ melee'), ['Ranged Astartes shotgun Melee Fists', 'Ranged Boltgun Melee Fists', 'Ranged Bolt pistol Melee Chainsword'], 'one button for both weapons');
      await box(0).locator('.wr button').nth(2).click(); same(await lo(0), ['Bolt pistol', 'Chainsword'], 'one tap selects both'); await shot('weapons-fixed', '#setup .los.lob');
      await team('legionary'); await add(await ev(`TD.legionary.ops.find(o => o.n === 'Chosen').k`)); same(await groups(0), ['Ranged', 'Melee'], 'always the same melee weapon'); same(await texts(0, 'Melee'), [], 'nothing to select'); ok(/Daemon blade/.test(await box(0).innerText()), 'the fixed weapon is shown');
      await btn(0, 'Plasma pistol').click(); same(await lo(0), ['Plasma pistol', 'Daemon blade'], 'the fixed weapon follows');
      await team('murderwing'); await add(await ev(`TD.murderwing.ops[0].k`)); await btn(0, 'Bolt pistol').click(); await btn(0, 'Power fist').click(); await btn(0, 'Relic lightning claws').click(); same(await lo(0), ['Relic lightning claws'], 'claws instead of both'); ok(!(await box(0).locator('.lomiss').count()), 'claws are complete');
      await btn(0, 'Power weapon').click(); same(await lo(0), ['', 'Power weapon'], 'and back');
      await team('warpcoven'); const tz = await ev(`TD.warpcoven.ops.find(o => o.n === 'Tzaangor Warrior').k`); await add(tz); same(await groups(0), ['Melee', 'Ranged + melee'], 'one weapon or a combination');
      await team('tempestus-aquilons'); await add(await ev(`TD['tempestus-aquilons'].ops.find(o => o.n === 'Tempestor').k`)); await add('aqss'); await box(0).locator('.wr button').nth(2).click(); same(await lo(0), ['Hot-shot lascarbine', 'Fists'], 'Tempestor');
      same(await texts(1, 'Ranged'), ['Flamer', 'Grenade launcher', 'Hot-shot volley gun'], 'Servo-sentry'); ok(!(await ev(`loDone(TD['tempestus-aquilons'].ops.find(o => o.k === 'aqss').lo, ['Flamer', 'Grenade launcher'])`)), 'two weapons of an older save count as legal');
    },
    async npos() {
      const su = x => ev(`(() => { hideInfo(); S = defS(); ${x}; S.view = 'setup'; S.stab = 'p1'; render(); })()`);
      await su(`Object.assign(S.cfg, { mode: 'njo', nalg: 'IMPERIUM' }); S.cfg.nnpo = ['sister', 'sister', 'intercessor'].map(k => ({ id: uid(), k, name: '', lo: nloDef(k) }))`);
      ok(!(await p.locator('#setup select[data-nf=nlo]').count()), 'the drop-down is still there'); same(await groups(0), ['Ranged', 'Melee'], 'Battle Sister'); same(await texts(0, 'Melee'), [], 'always fists'); same((await texts(0, 'Ranged')).slice(0, 2), ['Boltgun', 'Flamer 1 in 5'], 'limit on the button');
      same(await groups(2), ['Ranged + melee'], 'Intercessor'); await box(0).locator('.wr button').nth(1).click(); same(await ev('S.cfg.nnpo[0].lo'), 'Flamer + Fists', 'NPO weapon'); ok(/Not a legal/.test(await p.locator('#setup [data-ss=p1]').innerText()), 'limit'); await shot('weapons-npo', '#setup .los.lob');
      await box(0).locator('.wr button').nth(1).click(); same(await ev('S.cfg.nnpo[0].lo'), 'Flamer + Fists', 'an NPO always has weapons');
    },
  };
  const only = process.argv.indexOf('--only');
  for (const k of Object.keys(T)) if (only < 0 || k === process.argv[only + 1]) await T[k]().catch(e => bad.push(k + ': ' + e.message.split('\n')[0] + ((e.stack.match(/test-select\.cjs:\d+/g) || []).slice(0, 2).join(' < '))));
  await br.close();
  if (bad.length || errs.length) { console.log('FAILED\n- ' + bad.concat([...new Set(errs)]).join('\n- ')); process.exit(1); }
  console.log(`OK: ${n} checks of the selection`);
})();

#!/usr/bin/env node
/* Scripted check of the guided attacks (src/dice/attack.js) and of everything that can interrupt an activation (src/ui/activation.js):
   each stage of a shot and of a fight, each Firefight Ploy used and passed, Blast, Torrent, Hot, an active operative that is incapacitated,
   ploys and markers of incapacitated operatives, unused AP, counteractions, undo.
   node tools/test-attack.cjs [--file F] [--shots DIR]   (default file: source/artifact.html) */
const { browser } = require('./browser.cjs');
const path = require('path'),
  fs = require('fs'),
  os = require('os');
const arg = (n, d) => { const i = process.argv.indexOf('--' + n); return i < 0 ? d : process.argv[i + 1]; };
const FILE = path.resolve(arg('file', path.join(__dirname, '..', 'source', 'artifact.html'))), SHOTS = arg('shots');
/* a copy of the page that lets this script run code inside the app's own scope */
const HOOK = 'function save() {', page0 = fs.readFileSync(FILE, 'utf8');
if (page0.split(HOOK).length !== 2) throw Error('hook place not found');
const TMP = path.join(fs.mkdtempSync(path.join(os.tmpdir(), 'ktatk-')), 'page.html');
fs.writeFileSync(TMP, page0.replace(HOOK, () => 'window.__ev = s => eval(s);\n' + HOOK));
let n = 0, now = '';
const bad = [];
const ok = (c, m) => { n++; if (!c) bad.push(now + ': ' + m); };
/* t = [team, operatives as template keys]; ids are a1, a2 .. and b1, b2 .. */
const player = (name, l, [team, ...ops]) => ({ name, team, custom: '', tacArch: '', tac: '__c', tacCustom: 'T', ct1: 'Hardy', ct2: 'Durable', equip: {}, ploys: [], roster: ops.map((tpl, i) => ({ id: l + (i + 1), name: l.toUpperCase() + (i + 1), tpl })) });
const cfg = (a, b) => ({
  mode: 'pvp', pack: 'ao26', kz: 'volkus', layout: 'ao26-volkus-1', crit: 'Secure', mission: 'breach', ok: [true, true], nst: [1, 1], nv: 'strat', nm: 'jo1', nnpo: [{ k: 'guardian' }, { k: 'guardian' }], nem: [null, null],
  npo: [{ id: 'n1', card: 'tb', name: 'Brawler' }, { id: 'n2', card: 'tm', name: 'Marksman' }], p: [player('Anna', 'a', a), player('Ben', 'b', b)],
});
const AOD = 'angel-of-death', PM = 'plague-marines', GO = 'goremonger', SA = 'sanctifiers';
(async () => {
  const br = await browser.launch(), errs = [];
  /* a game in the Firefight phase of Turning Point 2, Anna has the initiative; the first operative of Anna is activated with an Engage order */
  const open = async (name, a, b, fast) => {
    now = name;
    const ctx = await br.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: SHOTS ? 2 : 1 }), p = await ctx.newPage();
    p.setDefaultTimeout(5000);
    p.setDefaultNavigationTimeout(30000); // loading takes longer when other tests run beside it
    await p.route(/^https?:/, r => r.abort());
    p.on('pageerror', e => errs.push(name + ': ' + e.message));
    await p.addInitScript(s => localStorage.setItem('kt-tracker-v1', JSON.stringify(s)), { v: 1, view: 'setup', tab: 'kz', cfg: cfg(a, b), g: null, hist: [], tut: { on: false, i: 0, ex: false } });
    await p.goto('file://' + TMP);
    p.ev = (f, x) => p.evaluate(([s, x]) => window.__ev('(' + s + ')')(x), [String(f), x]);
    p.has = async s => (await p.locator(s).count()) > 0;
    p.k = async s => { const l = p.locator('#step ' + s).first(); if (!(await l.count())) throw Error(name + ': not found: ' + s + ' | ' + (await p.locator('#step').innerText()).replace(/\s+/g, ' ').slice(0, 700)); await l.evaluate(e => { if (e.disabled) throw Error('disabled: ' + e.outerHTML.slice(0, 160)); e.click(); }); };
    p.g = () => p.ev(() => JSON.parse(JSON.stringify(g())));
    p.o = id => p.ev(id => JSON.parse(JSON.stringify(g().ops.flat().find(o => o.id === id))), id);
    p.st = () => p.ev(() => { const a = g().act; return a && a.atk ? a.atk.st : ''; });
    p.ask = () => p.ev(() => { const e = document.querySelector('#step .react h3'); return e ? e.textContent.replace(/^.*?: use |\?.*$/g, '') : ''; });
    p.use = () => p.k('.react [data-a=ploy]');
    p.pass = v => p.k(`.react [data-a=at-pass]${v ? '[data-v="1"]' : ':not([data-v])'}`);
    /* the question about cover (none when nothing else is said), then the next stage */
    p.cov = v => p.ev(v => { const b = document.querySelector('#step .cvq.need [data-v=' + v + ']'); if (b) b.click(); return !!b; }, v || 'none');
    p.next = async () => { await p.cov(); await p.k('[data-a=at-next]'); };
    p.dice = (grp, v) => p.ev(([grp, v]) => { const L = D().res[grp].filter(x => !x.auto); L.forEach((x, i) => { x.v = v[i] === undefined ? 1 : v[i]; }); render(); }, [grp, v]);
    p.shot = async f => { if (SHOTS) await p.locator('#step .step, #step').first().screenshot({ path: path.join(SHOTS, f + '.png') }); };
    p.text = () => p.locator('#step').innerText();
    p.start = async (id = 'a1', cr = 0) => { await p.k(`[data-a=act][data-id=${id}]`); await p.k('[data-a=order][data-v=E]'); await p.k(`.crq [data-v="${cr}"]`); };
    p.sht = async (tg, w) => { await p.k('[data-a=do][data-k=sht]'); if (tg) await p.k(`[data-a=at-tg][data-id=${tg}]`); if (w) await p.k(`[data-a=d-wp][data-w=aw][data-n="${w}"]`); };
    p.fgt = async tg => { if (!(await p.has('#step [data-a=do][data-k=fgt]'))) await p.k('[data-a=do][data-k=chg]'); await p.k('[data-a=do][data-k=fgt]'); if (tg) await p.k(`[data-a=at-tg][data-id=${tg}]`); };
    /* one strike with a critical or a normal success; stops at a question */
    p.strike = async k => { await p.k(`[data-a=d-fpick]${k === 'c' ? '.c' : ':not(.c)'}`); await p.k('[data-a=d-strike]'); };
    await p.ev(() => { S.cfg.p.forEach(x => x.roster.forEach(o => { const t = TD[x.team].ops.find(y => y.k === o.tpl); o.w = t.w; o.apl = t.apl; })); [0, 1].forEach(ploySync); startGame(); const G = g(); G.init = 0; G.turn = 0; G.cp = [5, 5]; G.tp = 2; G.ops[1].forEach(o => (o.order = 'E')); enter('fire'); render(); });
    if (!fast) await p.start();
    return p;
  };
  const parts = {
    async shot() {
      const p = await open('shot', [AOD, 'iw', 'es'], [PM, 'war', 'icon']);
      await p.ev(() => { Object.assign(D().cond, { cover: 'heavy', obs: true, van: 2, near2: true }); });
      await p.sht();
      ok((await p.st()) === 'aim' && (await p.has('#step [data-a=at-next][disabled]')), 'no dice without a target');
      ok(await p.ev(() => { const c = D().cond; return c.cover === 'none' && !c.obs && !c.van && !c.near2; }), 'starts with neutral conditions');
      ok(!(await p.has('#step [data-a=endact]')) && !(await p.has('#step [data-a=do]')), 'nothing else is possible during the attack');
      await p.shot('shot-aim');
      await p.k('[data-a=at-cancel]'); ok(!(await p.g()).act.acts.length && !(await p.st()), 'cancelled: the action is not used');
      await p.sht('b1', 'Bolt rifle');
      ok((await p.has('#step .cvq.need')) && (await p.has('#step [data-a=at-next][disabled]')), 'no dice before the question about cover is answered'); await p.shot('shot-cover');
      await p.k('.cvq [data-v=heavy]'); ok(!(await p.has('#step .cvq.need')) && (await p.ev(() => D().cond.cover)) === 'heavy' && (await p.has('#step [data-a=at-next]:not([disabled])')), 'cover answered');
      await p.ev(() => { g().ops[1][0].order = 'C'; D().cond.tord = 'C'; D().cond.cover = 'heavy'; render(); });
      ok(await p.has('#step [data-a=at-next][disabled]'), 'Conceal in cover is not a valid target'); await p.shot('shot-invalid');
      await p.ev(() => { D().cond.tord = 'E'; g().ops[1][0].order = 'E'; D().cond.cover = 'light'; render(); });
      await p.next(); ok((await p.st()) === 'atk' && !(await p.ev(() => D().res.d.length)), 'attack dice first, no defence dice yet');
      await p.dice('a', [6, 5, 3, 2]); await p.shot('shot-atk');
      ok(!(await p.has('#step [data-a=at-cancel]')), 'no cancelling after the roll');
      await p.next(); ok((await p.st()) === 'def' && (await p.ev(() => D().res.d.length)) === 1, 'Piercing Crits and cover: 1 defence dice is rolled, got ' + (await p.ev(() => D().res.d.length)));
      await p.dice('d', [2]); await p.shot('shot-def'); await p.next();
      ok((await p.st()) === 'res' || (await p.ask()), 'then the damage');
      ok((await p.ask()) === 'Sickening Resilience', 'reaction before the damage: ' + (await p.ask())); await p.shot('shot-react');
      const w = (await p.o('b1')).w; await p.use();
      ok(/without a roll|1 damage less|→ −1/.test(await p.text()) && !/D6 \d/.test(await p.text()), 'no D6 with Sickening Resilience'); await p.shot('shot-res');
      await p.next();
      /* 6, 5, 3 against one cover save: critical 4 and normal 3 go through, each 1 less */
      ok((await p.o('b1')).w === w - 5, 'damage 3 + 2, got ' + (w - (await p.o('b1')).w));
      ok(!(await p.st()) && (await p.has('#step [data-a=do]')), 'back to the actions'); ok((await p.g()).cp[1] === 4, 'the ploy is paid');
      await p.ev(() => { undo(); render(); }); ok((await p.st()) === 'res' && (await p.o('b1')).w === w, 'undo goes back to the damage'); await p.next();
      ok((await p.o('b1')).w === w - 5, 'and it can be applied again');
      const q = await open('no hits', [AOD, 'iw'], [PM, 'war']); await q.sht('', 'Bolt rifle'); await q.next(); await q.dice('a', [1, 2, 2, 1]); await q.next();
      ok((await q.st()) === 'res' && /No damage/.test(await q.text()), 'no success: no defence dice'); await q.next(); ok(!(await q.st()), 'and the action is over');
    },
    async hand() {
      const p = await open('by hand', [AOD, 'iw'], [PM, 'war']); await p.sht('');
      await p.k('[data-a=at-hand]'); ok((await p.has('#p-dice [data-a=d-roll]')) && !(await p.has('#step [data-a=do]')), 'Dice tab opens, no action in between');
      await p.k('[data-a=at-done]'); ok(await p.has('#step [data-a=do]'), 'finished by hand');
      /* a Firefight Ploy in the Dice tab: "Use" switches its effect on, there is nothing else to set; the rolled dice stay */
      const q = await open('by hand: ploy', [AOD, 'aiw'], [PM, 'war']); await q.fgt('b1'); await q.k('[data-a=at-hand]');
      const dk = c => q.ev(c => { const e = document.querySelector('#p-dice ' + c); if (!e || e.disabled) throw Error('dice tab: ' + c); e.click(); }, c);
      await dk('[data-a=d-roll]'); await q.ev(() => { D().res.a = [4, 4, 1, 1, 1].map(v => ({ v })); D().res.b = [5, 5, 1, 1].map(v => ({ v })); render(); });
      const li = () => q.ev(() => { const e = [...document.querySelectorAll('#p-dice li')].find(x => /Shock Assault/.test(x.textContent)); return [...e.querySelectorAll('button:not(.ib)')].map(b => b.textContent.trim()).join('|'); }), has = () => q.ev(() => !!rl(D().aw, 'sho') && !!dFx('sho'));
      ok((await li()) === 'Use' && !(await has()), 'only the button "Use": ' + (await li()));
      const id = await q.ev(() => S.cfg.p[0].ploys.find(x => x.n === 'Shock Assault').id), cp = (await q.g()).cp[0];
      await dk(`[data-a=ploy][data-id="${id}"]`); ok((await has()) && (await q.ev(() => D().res && D().res.a[0].v === 4)), 'Shock Assault is on, the dice are still there'); if (SHOTS) await q.locator('#p-dice').screenshot({ path: path.join(SHOTS, 'hand-ploy.png') });
      await dk(`[data-a=unploy][data-id="${id}"]`); ok(!(await has()) && (await q.g()).cp[0] === cp, 'taken back with its CP');
      /* dice changed by hand are marked until they have their old value again */
      await dk('[data-a=d-tap][data-v=set]'); await dk('.die[data-g=a][data-i="0"]');
      ok((await q.ev(() => document.querySelectorAll('#p-dice .die.man').length)) === 1 && /Changed by hand: 4 → 5/.test(await q.ev(() => $('p-dice').textContent)), 'changed dice is marked'); if (SHOTS) await q.locator('#p-dice').screenshot({ path: path.join(SHOTS, 'hand-dice.png') });
      for (let i = 0; i < 5; i++) await dk('.die[data-g=a][data-i="0"]'); ok(!(await q.has('#p-dice .die.man')), 'back at its value: no mark');
      await dk('.die[data-g=a][data-i="0"]'); await dk('[data-a=d-fstart]'); while (await q.has('#p-dice [data-a=d-strike]')) await dk('[data-a=d-strike]');
      if (await q.has('#p-dice [data-a=d-fend]')) await dk('[data-a=d-fend]');
      await dk('[data-a=d-fapply]'); ok(/changed by hand: attack 4 → 5/.test(JSON.stringify((await q.g()).log)), 'and noted in the log');
    },
    async defence() {
      const p = await open('Transhuman, Curse of Rot', [PM, 'war'], [AOD, 'iw']); await p.sht('', 'Boltgun'); await p.next(); await p.dice('a', [6, 6, 4, 1]); await p.next();
      await p.dice('d', [3, 4, 1]); ok((await p.ask()) === 'Transhuman Physiology', 'first the defender: ' + (await p.ask())); await p.use();
      ok((await p.ask()) === 'Curse of Rot', 'then the attacker: ' + (await p.ask())); await p.shot('curse'); await p.use();
      ok(!(await p.ask()), 'no question left'); await p.next(); const w = (await p.o('b1')).w; await p.next();
      /* the 3 is discarded for 1 damage, the 4 counts as critical (Transhuman) and blocks one critical: 4 + 3 + 1 */
      ok(w - (await p.o('b1')).w === 8, 'damage 8, got ' + (w - (await p.o('b1')).w));
      const q = await open('passed', [PM, 'war'], [AOD, 'iw']); await q.sht('', 'Boltgun'); await q.next(); await q.dice('a', [6, 6, 4, 1]); await q.next(); await q.dice('d', [3, 4, 1]);
      await q.pass(); await q.pass(); ok(!(await q.ask()), 'each question only once'); await q.next(); const v = (await q.o('b1')).w; await q.next();
      ok((await q.g()).cp.join() === '5,5' && v - (await q.o('b1')).w === 7, 'nothing used: two normal saves block one critical, 4 + 3, got ' + (v - (await q.o('b1')).w));
    },
    async fight() {
      const p = await open('Shock Assault', [AOD, 'aiw'], [PM, 'war']); await p.fgt('b1');
      ok((await p.g()).act.cr === 1, 'a Charge ends within control range'); await p.shot('fight-aim'); await p.next();
      await p.dice('a', [6, 4, 4, 1, 1]); await p.dice('b', [6, 5, 5, 1]); await p.next();
      ok((await p.ask()) === 'Shock Assault', 'at the start of the resolution: ' + (await p.ask())); await p.use();
      ok((await p.st()) === 'fight', 'the fight begins'); const f = () => p.ev(() => JSON.parse(JSON.stringify(D().res.f)));
      await p.strike('c'); ok((await p.ask()) === 'Sickening Resilience', 'question before the damage'); await p.pass();
      let F = await f(); ok(F.log[0].d >= 5 && F.log[0].d <= 6, 'first strike 5 + 1, less with a D6 of 4+: ' + F.log[0].d); ok(F.tok[1].filter(x => !x.u).length === 2, 'Shock takes one success away');
      await p.shot('fight'); ok(F.turn === 1, 'the players alternate'); await p.strike('c'); ok(!(await p.ask()), 'no question for the other team');
      F = await f(); ok(F.turn === 0, 'attacker again'); await p.strike('n'); ok((await p.ask()) === 'Sickening Resilience', '"Not now" asks again'); await p.pass(1);
      F = await f(); ok(F.log[2].d === 4 || F.log[2].d === 3, 'second strike without the bonus: ' + F.log[2].d);
      await p.strike('n'); await p.strike('n'); ok(!(await p.ask()), '"Not in this fight" does not ask again');
      const a = await p.o('a1'), b = await p.o('b1'); F = await f(); ok(F.done, 'fight over'); await p.k('[data-a=d-fapply]');
      ok((await p.o('a1')).w === a.w - F.dmg[0] && (await p.o('b1')).w === b.w - F.dmg[1], 'both suffer their damage'); ok(!(await p.st()), 'action finished');
      const q = await open('Unbridled Aggression', [GO, 'asp'], [AOD, 'iw']); await q.fgt('b1'); await q.next(); await q.dice('a', [5, 5, 5, 5]); await q.dice('b', [1, 1, 1, 1]); await q.next();
      ok((await q.ask()) === 'Unbridled Aggression', 'question: ' + (await q.ask())); await q.use(); ok((await q.ev(() => D().res.f.tok[0].filter(x => x.k === 'c').length)) === 1, 'Severe makes one critical success');
      const r = await open('no Charge', [GO, 'asp'], [AOD, 'iw'], 1); await r.start('a1', 1); await r.fgt('b1'); await r.next(); await r.dice('a', [5, 5]); await r.next(); ok(!(await r.ask()), 'no question without a Charge');
    },
    async sanctifiers() {
      const p = await open('Rosarius', [AOD, 'iw'], [SA, 'miss', 'prea', 'drill']); await p.sht('b2', 'Bolt rifle'); await p.next();
      ok(!/Unwavering/.test(await p.ask()), 'Unwavering Devotion is only for the leader and the Miraculist: ' + (await p.ask())); await p.dice('a', [6, 5, 5, 1]); await p.next(); if ((await p.st()) === 'def') { await p.dice('d', [1, 1, 1]); await p.next(); }
      ok((await p.ask()) === 'Rosarius', 'question: ' + (await p.ask())); const w = (await p.o('b2')).w; await p.use(); await p.next(); ok(w - (await p.o('b2')).w === Math.min(w, 7), 'one normal success ignored: 4 + 3, got ' + (w - (await p.o('b2')).w));
      const q = await open('Unwavering Devotion', [AOD, 'iw'], [SA, 'mira', 'prea', 'drill']); await q.sht('b1', 'Bolt rifle'); await q.ev(() => { D().cond.cover = 'light'; render(); }); await q.next();
      ok((await q.ask()) === 'Unwavering Devotion', 'question before the roll: ' + (await q.ask())); await q.use(); ok((await q.st()) === 'swap', 'new target is asked'); await q.shot('swap');
      ok(!(await q.has('#step [data-a=at-tg][data-id=b1]')), 'not the old one'); await q.k('[data-a=at-tg][data-id=b3]'); ok((await q.st()) === 'atk' && (await q.ev(() => D().dop + D().cond.cover)) === 'b3light', 'the other operative takes the attack, the conditions stay');
      const r = await open('Rosarius in a fight', [AOD, 'aiw'], [SA, 'conf', 'prea']); await r.fgt('b1'); await r.next(); await r.dice('a', [5, 5, 5, 1, 1]); await r.dice('b', [1, 1, 1, 1]); await r.next(); if (await r.ask()) await r.pass();
      await r.strike('n'); ok((await r.ask()) === 'Rosarius', 'question before the strike'); await r.use(); ok((await r.ev(() => D().res.f.dmg[1])) === 0, 'damage ignored'); await r.strike('n'); ok(!(await r.ask()) && (await r.ev(() => D().res.f.dmg[1])) === 4, 'but only once');
    },
    /* the question after a move: only while a marker that goes off is in play; it stays until it is answered */
    async mines() {
      const p = await open('mines', [AOD, 'iw'], [PM, 'war']), T = '#step .trap';
      await p.k('[data-a=do][data-k=rep]'); ok(!(await p.has(T)), 'no question without a marker');
      await p.ev(() => { g().eq = [{}, { mines: 1 }]; render(); }); ok(await p.has(T), 'question after the move'); await p.shot('mines');
      await p.k('[data-a=do][data-k=dash]'); ok(await p.has(T), 'still asked after the next action');
      await p.k('[data-a="f:trapno"]'); ok(!(await p.has(T)), 'answered: no marker');
      const q = await open('mines 2', [AOD, 'iw'], [PM, 'war']);
      await q.ev(() => { g().eq = [{}, { mines: 1 }]; render(); }); ok(!(await q.has(T)), 'no question before the move');
      await q.k('[data-a=do][data-k=rep]'); await q.k('[data-a="f:mine"]'); ok((await q.ev(() => (g().pend || []).length)) === 1 && !(await q.ev(() => g().eq[1].mines)), 'the Mines go off');
    },
    async more() {
      const p = await open('Blast', [AOD, 'ig', 'es'], [PM, 'war', 'icon']); await p.sht('b1', 'Aux. grenade launcher (frag)');
      const once = async () => { await p.next(); await p.dice('a', [5, 1, 1, 1]); await p.next(); if ((await p.st()) === 'def') { await p.dice('d', [1, 1, 1]); await p.next(); } while (await p.ask()) await p.pass(); await p.next(); };
      await once(); ok((await p.st()) === 'more', 'Blast asks for another target'); await p.shot('blast'); ok((await p.has('#step [data-a=at-tg][data-id=a2]')) && !(await p.has('#step [data-a=at-tg][data-id=b1]')), 'friendly operatives too, nobody twice');
      await p.k('[data-a=at-tg][data-id=a2]'); ok(!(await p.has('#step .cvq')), 'Blast: cover as for the primary target, not asked again'); ok(await p.has('#step [data-a=at-next]:not([disabled])'), 'second target is ready'); const w = (await p.o('a2')).w; await once(); ok((await p.o('a2')).w === w - 2, 'friendly operative suffers the damage');
      ok((await p.st()) === 'more', 'and once more'); await p.next(); ok(!(await p.st()) && (await p.g()).act.acts.length === 1, 'one action in total');
      const q = await open('Hot', [AOD, 'cap'], [PM, 'war']); await q.sht('', 'Plasma pistol (supercharge)'); await q.next(); await q.dice('a', []); await q.next(); while (await q.ask()) await q.pass(); await q.next();
      ok((await q.st()) === 'hot', 'Hot is rolled at the end'); await q.shot('hot'); const v = (await q.o('a1')).w; await q.k('[data-a=at-hot][data-v="2"]'); ok((await q.o('a1')).w === v - 4, 'D6 of 2: 4 damage'); ok(!(await q.st()), 'attack finished');
      const r = await open('Hot, incapacitated', [AOD, 'cap', 'es'], [PM, 'war']); await r.ev(() => { g().ops[0][0].w = 3; g().ops[0][0].tok = { carry: 1 }; render(); }); await r.sht('', 'Plasma pistol (supercharge)'); await r.next(); await r.dice('a', []); await r.next(); await r.next(); await r.k('[data-a=at-hot][data-v="2"]');
      const G = await r.g(); ok((await r.o('a1')).inc && !G.act, 'the activation ends when the active operative is incapacitated'); ok(/carried a marker/.test(await r.text()) && (await r.has('#step [data-a=next][disabled]')) , 'the marker is asked first'); await r.shot('carry');
      await r.k('[data-a="f:pendx"]'); ok((await r.g()).turn === 1 && (await r.has('#step [data-a=act][data-id=b1]')), 'then the other player is up');
    },
    async demise() {
      const p = await open('Poisonous Demise', [AOD, 'iw', 'es'], [PM, 'war', 'icon']); await p.ev(() => { g().ops[1][0].w = 2; g().ops[0][1].tok = { poison: 1 }; render(); }); await p.sht('b1', 'Bolt rifle'); await p.next(); await p.dice('a', [6, 6, 6, 6]); await p.next(); if ((await p.st()) === 'def') { await p.dice('d', []); await p.next(); } while (await p.ask()) await p.pass(); await p.next();
      ok((await p.o('b1')).inc && /Poisonous Demise/.test(await p.text()), 'question when the operative is incapacitated'); ok(!(await p.has('#step [data-a=do]')) && !(await p.has('#step [data-a=endact]')), 'nothing else before the answer');
      await p.k('[data-a=ploy]'); const w = (await p.o('a2')).w; await p.k('[data-a="f:pend"][data-id=a1]'); await p.k('[data-a="f:pend"][data-id=a2]'); await p.shot('demise'); await p.k('[data-a="f:pendx"]');
      ok((await p.o('a1')).tok.poison === 1 && (await p.o('a2')).w === w - 1, 'token for one, damage for the one that already had it'); ok(await p.has('#step [data-a=do]'), 'the activation goes on');
      const q = await open('Destructive Demise', [AOD, 'aiw'], [GO, 'asp', 'st']); await q.ev(() => { g().ops[1][0].w = 1; g().ops[1][0].gore = 2; render(); }); await q.fgt('b1'); await q.next(); await q.dice('a', [6, 1, 1, 1, 1]); await q.dice('b', []); await q.next(); if (await q.ask()) await q.pass(); await q.strike('c'); await q.k('[data-a=d-fapply]');
      ok(/Destructive Demise/.test(await q.text()), 'question: ' + (await q.text()).slice(0, 200)); await q.k('[data-a=ploy]'); await q.k('[data-a="f:pend"][data-id=a1]'); await q.shot('demise-d3'); const v = (await q.o('a1')).w; await q.k('.d3b button[data-v="2"], .d3b button:nth-of-type(3)');
      ok(v - (await q.o('a1')).w >= 3, 'D3 and the Gore Tank as damage: ' + (v - (await q.o('a1')).w)); ok((await q.g()).act.cr !== 1, 'after the loss the control range is asked again');
    },
    async end() {
      const p = await open('unused AP', [AOD, 'iw', 'es'], [PM, 'war']); await p.k('[data-a=endact]'); ok((await p.g()).act && /AP/.test(await p.text()) && (await p.has('#step [data-a=at-endx]')), 'unused AP: one question'); await p.shot('end'); await p.k('[data-a=at-endx]'); ok((await p.has('#step [data-a=do]')), 'go on'); await p.k('[data-a=endact]'); await p.k('[data-a=endact]');
      let G = await p.g(); ok(!G.act && G.turn === 1, 'the other player is up');
      await p.start('b1'); await p.k('[data-a=endact]'); await p.k('[data-a=endact]'); G = await p.g(); ok(G.turn === 0 && (await p.has('#step [data-a=act][data-id=a2]')), 'Anna has a ready operative');
      await p.start('a2'); await p.k('[data-a=endact]'); await p.k('[data-a=endact]'); G = await p.g(); ok(!(await p.has('#step [data-a=act]')), 'nobody is ready any more: ' + G.turn);
      const q = await open('counteraction', [AOD, 'iw', 'es'], [PM, 'war']); await q.k('[data-a=endact]'); await q.k('[data-a=endact]'); await q.start('b1'); await q.k('[data-a=endact]'); await q.k('[data-a=endact]');
      await q.ev(() => { g().turn = 1; render(); }); ok(await q.has('#step [data-a=ca]'), 'Ben can counteract with an Engage order'); await q.k('[data-a=ca]'); ok(/2"/.test(await q.text()), 'the 2" limit is shown'); await q.shot('counter');
      if (await q.has('#step .crq')) await q.k('.crq [data-v="0"]'); await q.k('[data-a=endact]'); G = await q.g(); ok(!G.act && G.turn === 0 && !G.ops[1][0].ca, 'without an action it is a pass, the counteraction is not used up');
      const r = await open('nobody can counteract', [AOD, 'iw', 'es'], [SA, 'prea']); await r.k('[data-a=endact]'); await r.k('[data-a=endact]'); await r.k('[data-a=act]'); await r.k('[data-a=order][data-v=C]'); await r.k('.crq [data-v="0"]'); await r.k('[data-a=endact]'); await r.k('[data-a=endact]');
      await r.ev(() => { g().turn = 1; render(); flowTick(); render(); }); ok((await r.g()).turn === 0 && /no operative that can counteract/.test(await r.text()), 'a Conceal order: skipped with a note'); await r.shot('skip');
    },
    /* what each order allows: every operative of every team, both orders, with and without an enemy within control range */
    async order() {
      const teams = await (await open('order', [AOD, 'iw'], [PM, 'war'], 1)).ev(() => Object.entries(TD).map(([k, t]) => [k, ...t.ops.map(o => o.k)]));
      let seen = 0;
      for (const t of teams) {
        const p = await open('order ' + t[0], t, [t[0] === PM ? AOD : PM, t[0] === PM ? 'iw' : 'war'], 1);
        const rows = await p.ev(() => {
          const R = [], q = s => document.querySelector('#step ' + s), L = g().ops[0].map(o => o.id), G0 = JSON.stringify(g()), wp = o => wpsOf(0, o).filter(w => w[1] === 'R');
          for (const id of L) for (const ord of ['E', 'C']) for (const cr of [0, 1]) {
            Object.keys(g()).forEach(k => delete g()[k]); Object.assign(g(), JSON.parse(G0));
            const o = g().ops[0].find(x => x.id === id);
            Object.assign(o, { ug: 0, above: 0 });
            g().act = { s: 0, id, acts: [], ok: 1, cr: null, bk: JSON.parse(JSON.stringify(o)) }; o.order = ord; render();
            const b = q(`.crq [data-v="${cr}"]`);
            if (!b) { R.push([o.tpl]); continue; }
            const say = b.querySelector('span').textContent; b.click();
            const can = [...document.querySelectorAll('#step .acts [data-a=do]')].map(e => e.dataset.k);
            R.push([o.tpl, ord, cr, say, can, wp(o).length, wp(o).filter(w => /Silent/.test(w[6] || '')).length, wp(o).filter(w => /Wreathed/.test(w[6] || '')).length]);
          }
          return R;
        });
        for (const [tpl, ord, cr, say, can, ranged, silent, wreathed] of rows) {
          if (!ord) { bad.push(`order ${t[0]} ${tpl}: the control range is not asked`); continue; }
          seen++;
          const at = `${tpl}, ${ord === 'C' ? 'Conceal' : 'Engage'}, enemy within control range: ${cr ? 'yes' : 'no'}: `, h = k => can.includes(k);
          const yes = say.split(', but not')[0];
          if (ord === 'C') {
            if (!/^(wffw|dwhe|hybl|wyst|bbkn|fkst|bdfl|iqdw|rtha|nzkg|ko(?!sq)..)$/.test(tpl)) ok(!h('chg'), at + 'Charge is offered'); // Fenrisian Wolf, Headtaker, Bladekyn, Talon, Knife Fighter, Stalker, Flenser, Death World Veteran, Hardbit, Knife Grot, Kommandos (Throat Slittas): own rules
            if (!silent) ok(!h('sht'), at + 'Shoot is offered without a Silent weapon');
          }
          if (ranged && !cr) ok(h('sht') === (ord === 'E' || silent > 0) || ord === 'E', at + 'Shoot with a Silent weapon');
          /* the answer promises exactly what is offered afterwards */
          for (const [k, w] of [['chg', 'charge'], ['sht', 'shoot'], ['fgt', 'fight'], ['fb', 'fall back']]) ok(h(k) === (/^It can /.test(yes) && yes.includes(w)), at + `"${say}", but ${w} is ${h(k) ? '' : 'not '}offered`);
        }
      }
      ok(seen > 400, 'only ' + seen + ' situations');
      /* Obsessive Bloodlust is a Charge action: not with a Conceal order */
      for (const ord of ['E', 'C']) {
        const p = await open('Obsessive Bloodlust', [GO, 'asp'], [PM, 'war'], 1);
        await p.k('[data-a=act]'); await p.k(`[data-a=order][data-v=${ord}]`); await p.k('.crq [data-v="1"]');
        await p.shot('order-' + ord);
        await p.ev(() => { g().act.acts.push(['fgt', 1, 'Fight']); g().act.cr = 0; render(); });
        ok((await p.has('#step [data-a="f:ob"]')) === (ord === 'E'), 'offered with the order ' + ord);
      }
      /* a free action of an operative in play does not change its order, the one of an incapacitated operative can */
      const f = await open('Proclivity for Murder', ['nemesis-claw', 'ncwa'], [PM, 'war'], 1);
      const keep = await f.ev(() => { const o = g().ops[0][0]; o.order = 'C'; g().act = { s: 0, id: o.id, acts: [], ok: 1, cr: 0, bk: {} }; tmFree(0, o, 'Proclivity for Murder'); g().act.cr = 0; render(); return [!!document.querySelector('#step [data-a=at-ord]'), [...document.querySelectorAll('#step .acts [data-a=do]')].map(e => e.dataset.k).join()]; });
      ok(!keep[0], 'the order can be changed'); ok(/dash/.test(keep[1]) && !/chg/.test(keep[1]), 'offered with a Conceal order: ' + keep[1]);
      const c = await open('Conceal', [GO, 'asp'], [PM, 'war'], 1); await c.k('[data-a=act]'); await c.k('[data-a=order][data-v=C]'); await c.shot('order-conceal');
    },
  };
  const only = arg('only', ''), L = Object.entries(parts).filter(([k]) => !only || k === only);
  /* the parts share the variable for the name of the scenario, so they run one after the other */
  for (const [k, f] of L) await f().catch(e => bad.push(k + ', stopped: ' + e.message.split('\n').slice(0, 2).join(' ') + ' ' + ((e.stack || '').match(/test-attack.cjs:\d+/g) || []).slice(0, 3).join(' < ')));
  await br.close();
  if (errs.length) bad.push('page errors: ' + [...new Set(errs)].join('; '));
  console.log(bad.length ? 'FAILED\n- ' + bad.join('\n- ') : `OK: ${n} checks of guided attacks and activations`);
  process.exitCode = bad.length ? 1 : 0;
})().catch(e => { console.log('FAILED ' + e.message); process.exit(1); });

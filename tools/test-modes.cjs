#!/usr/bin/env node
/* Steps that only some modes have: guided turns of the NPOs, end of a battle against NPOs, required mission steps, Scouting (Approved Ops 2024), weapons of the NPOs.
   node tools/test-modes.cjs [--file F] [--only npo|end|must|scout|weapons] [--shots DIR]
   Every story starts at the step it checks and only uses the buttons of the page. */
const { browser } = require('./browser.cjs');
const path = require('path'), fs = require('fs'), os = require('os');
const arg = (n, d) => { const i = process.argv.indexOf('--' + n); return i < 0 ? d : process.argv[i + 1]; };
const FILE = path.resolve(arg('file', path.join(__dirname, '..', 'source', 'artifact.html'))), ONLY = arg('only', ''), SHOTS = arg('shots', '');
const HOOK = 'function save() {', page0 = fs.readFileSync(FILE, 'utf8');
if (page0.split(HOOK).length !== 2) throw Error('hook place not found');
const TMP = path.join(fs.mkdtempSync(path.join(os.tmpdir(), 'ktmodes-')), 'page.html');
fs.writeFileSync(TMP, page0.replace(HOOK, () => 'window.__ev = s => eval(s);\n' + HOOK));
if (SHOTS) fs.mkdirSync(SHOTS, { recursive: true });
let n = 0;
const bad = [], errs = [];
const ok = (c, m) => { n++; if (!c) bad.push(m); };
const op = (id, name, tpl, w, apl) => ({ id, name, tpl, w, apl });
const nemo = alg => ({ on: true, pre: '', name: '', nick: '', alg, sz: 'M', beh: 'nG', wp: ['autocannon'], mod: {}, tr: ['armoured'] });
const cfg = (mode, x) => ({
  mode, pack: 'ao26', kz: 'volkus', layout: 'ao26-volkus-1', crit: 'Secure', mission: 'breach', ok: [true, true], nst: [1, 1], nv: 'strat', nm: 'jo1', amb1: 12, nalg: 'AELDARI', nnpo: [{ k: 'guardian', id: 'g1' }, { k: 'wych', id: 'g2' }], nem: [null, null],
  npo: [{ id: 'n1', card: 'tb', name: 'Brawler' }, { id: 'n2', card: 'tm', name: 'Marksman' }],
  p: [
    { name: 'Anna', team: 'angel-of-death', custom: '', tacArch: '', tac: '__c', tacCustom: 'T', ct1: 'Hardy', ct2: 'Aggressive', equip: { ammo: 1 }, ploys: [], roster: [op('a1', 'Captain', 'cap', 15, 3), op('a2', 'Sniper', 'es', 12, 3), op('a3', 'Warrior', 'iw', 14, 3)] },
    { name: 'Ben', team: 'plague-marines', custom: '', tacArch: '', tac: '__c', tacCustom: 'T', equip: {}, ploys: [], roster: [op('b1', 'Champion', 'champ', 15, 3), op('b2', 'Fighter', 'fig', 14, 3)] },
  ], ...x,
});
(async () => {
  const br = await browser.launch();
  /* a game at this step; fn = changes to the game before the step begins */
  const at = async (c, step, tp, fn) => {
    const p = await br.newPage({ viewport: { width: 390, height: 844 }, deviceScaleFactor: SHOTS ? 2 : 1 });
    await p.route(/^https?:/, r => r.abort());
    p.on('pageerror', e => errs.push(e.message));
    await p.addInitScript(s => localStorage.setItem('kt-tracker-v1', JSON.stringify(s)), { v: 1, view: 'setup', tab: 'ops', cfg: c, g: null, hist: [], tut: { on: false, i: 0, ex: false } });
    await p.goto('file://' + TMP);
    p.ev = f => p.evaluate(s => window.__ev('(' + s + ')()'), String(f));
    p.g = () => p.ev(() => JSON.parse(JSON.stringify(g())));
    p.has = async s => (await p.locator('#step ' + s).count()) > 0;
    p.k = s => p.evaluate(s => { const e = document.querySelector('#step ' + s); if (!e) throw Error('not found: ' + s); if (e.disabled) throw Error('disabled: ' + s); e.click(); }, s).catch(e => { throw Error(e.message.split('\n')[0]); });
    p.why = () => p.ev(() => canAdvance());
    p.txt = () => p.locator('#step').innerText();
    p.shot = async name => { if (SHOTS) await p.locator('#step').screenshot({ path: path.join(SHOTS, name + '.png') }); };
    await p.evaluate(() => document.querySelector('[data-a=start]').click());
    if (await p.ev(() => !g())) throw Error('setup: ' + (await p.ev(() => setupProblem())));
    await p.evaluate(([step, tp, fn]) => window.__ev(`(() => { const G = g(); G.setupWin = 0; G.init = 0; G.tp = ${tp}; (${fn || '() => 0'})(G); enter('${step}'); render(); })()`), [step, tp, fn ? String(fn) : '']);
    return p;
  };
  const S = {
    npo: async () => {
      /* the order comes from one question, then the list of the behaviour from the top */
      let p = await at(cfg('pve'), 'fire', 1, G => (G.init = 1));
      await p.k('[data-a=act][data-id=n2]'); ok(/Can Marksman shoot during this activation\?/.test(await p.txt()), 'NPO: one question decides the order'); await p.shot('npo-order');
      await p.k('[data-a=order][data-v=E]'); await p.k('.crq [data-v="0"]'); await p.shot('npo-ask');
      ok(/Can Marksman do this now\?\s*Shoot/.test(await p.txt()), 'Marksman, nobody near: Fall Back is left out, Shoot is asked first');
      await p.k('[data-a=at-no]'); ok(/do this now\?\s*Reposition/.test(await p.txt()), 'no: the next one of the list');
      await p.k('.fch2 [data-a=do][data-k=rep]'); ok(/do this now\?\s*Shoot/.test(await p.txt()), 'after an action the list starts from the top');
      await p.k('[data-a=at-no]'); await p.k('[data-a=at-no]'); ok(/Nothing else on its list is possible/.test(await p.txt()), 'end of the list'); await p.shot('npo-end');
      await p.k('.row>[data-a=endact].pri'); let G = await p.g(); ok(!G.act && G.ops[1][1].st === 'X', 'no second question about unused AP');
      p = await at(cfg('pve'), 'fire', 1, G => (G.init = 1));
      await p.k('[data-a=act][data-id=n1]'); await p.k('[data-a=order][data-v=E]'); await p.k('.crq [data-v="1"]'); ok(/do this now\?\s*Fight/.test(await p.txt()), 'Brawler with an enemy in control range: Fight first');
      await p.k('.fch2 [data-a=do][data-k=fgt]'); ok(await p.ev(() => !!g().act.atk), 'yes starts the attack');
      /* NPOs of the Nemesis Dossier */
      p = await at(cfg('njo'), 'fire', 1, G => 0);
      await p.ev(() => { const G = g(); G.turn = 1; G.ri = 1; G.cur = { w: 'main', c: 1, ty: 'npo', ap: false, obj: null, bid: 1, bw: null }; render(); });
      await p.k('[data-a=act][data-s="1"]'); ok(/during this activation\?/.test(await p.txt()), 'Nemesis Dossier: same question'); await p.k('[data-a=order][data-v=C]'); await p.k('.crq [data-v="0"]'); ok(await p.has('[data-a=at-no]'), 'and the same list');
      /* winner of the roll-off */
      for (const [mode, x] of [['pve', {}], ['njo', {}]]) {
        p = await at(cfg(mode, x), 'init', 2);
        await p.k('[data-a=rollwin][data-s="0"]'); G = await p.g(); ok(G.init == null && /has to decide/.test(await p.why()), mode + ': the players won and have to decide'); await p.shot(mode + '-init');
        await p.k('[data-a=setinit][data-s="1"]'); G = await p.g(); ok(G.init === 1 && !(await p.why()), mode + ': they can give it to the NPOs');
        await p.k('[data-a=rollwin][data-s="1"]'); ok((await p.g()).init === 1 && !(await p.has('[data-a=setinit]')), mode + ': NPOs that win always take it');
      }
      p = await at(cfg('nvs', { nv: 'no1', nem: [nemo('IMPERIUM'), nemo('CHAOS')] }), 'init', 2);
      const row = p.locator('#score .ops-row button'); ok((await row.count()) === 1 && (await row.innerText()).includes('Mission'), 'Nemesis against Nemesis: the mission below the score cards');
      await row.click(); ok((await p.locator('#info-b').innerText()).length > 80, 'the mission opens'); await p.locator('#info .ix').click();
      await p.k('[data-a=rollwin][data-s="1"]'); ok((await p.g()).init == null, 'Nemesis against Nemesis: the winner decides'); await p.k('[data-a=setinit][data-s="0"]'); ok((await p.g()).init === 0, 'winner gives the initiative away');
    },
    end: async () => {
      const kill = (s, l) => `() => { g().ops[${s}].forEach((o, i) => ${JSON.stringify(l)}.includes(i) && ((o.w = 0), (o.inc = true))); render(); }`;
      let p = await at(cfg('pve'), 'fire', 1);
      await p.ev(kill(1, [0])); ok(!(await p.has('[data-a="o:over"]')), 'Breach: one NPO is left, the battle goes on');
      await p.ev(kill(1, [0, 1])); ok(/Victory/.test(await p.txt()) && /over/.test(await p.why()), 'Breach: all NPOs incapacitated, victory at once'); await p.shot('end-breach');
      await p.k('[data-a="o:over"]'); let G = await p.g(); ok(G.over && G.result === 'win' && /Mission accomplished/.test(await p.txt()), 'result');
      p = await at(cfg('pve'), 'fire', 1); await p.ev(kill(0, [0, 1, 2])); ok(/Defeat/.test(await p.txt()), 'all own operatives incapacitated: defeat');
      /* Sabotage */
      p = await at(cfg('pve', { mission: 'sabotage' }), 'fire', 1);
      await p.k('[data-a=act][data-id=a1]'); await p.k('[data-a=order][data-v=E]'); await p.k('.crq [data-v="0"]'); ok(!(await p.has('.acts [data-a=do][data-k=mis]')) && (await p.has('li[data-k=mis]')), 'Sabotage is not possible in TP 1');
      p = await at(cfg('pve', { mission: 'sabotage' }), 'fire', 2);
      await p.k('[data-a=act][data-id=a1]'); await p.k('[data-a=order][data-v=E]'); await p.k('.crq [data-v="0"]'); await p.k('[data-a=do][data-k=mis]'); await p.shot('sabotage');
      ok(!(await p.has('[data-a=endact]')), 'the marker has to be selected first'); await p.k('[data-a="o:jm"][data-i="0"]'); G = await p.g(); ok(G.jm.join() === '0' && !G.act.jq, 'marker sabotaged');
      await p.k('[data-a=undoact][data-act=mis]'); ok(!(await p.g()).jm.length, 'taken back'); await p.k('[data-a=do][data-k=mis]'); await p.k('[data-a="o:jmx"]'); G = await p.g(); ok(!G.act.jq && !G.act.acts.length, 'cancelled');
      await p.k('[data-a=do][data-k=mis]'); await p.k('[data-a="o:jm"][data-i="1"]'); ok(!(await p.has('.acts [data-a=do][data-k=mis]')), 'only once in an activation');
      const nm = await p.ev(() => jmN()); await p.ev(() => { g().jm = Array.from({ length: jmN() }, (_, i) => i).slice(1); render(); }); ok(nm > 1 && !(await p.has('[data-a="o:over"]')), 'one marker is left');
      await p.ev(() => { g().jm = []; for (let i = 0; i < jmN(); i++) g().jm.push(i); render(); }); ok(/Victory/.test(await p.txt()), 'all markers sabotaged: victory during the activation');
      /* Escape: more than half */
      for (const [out, r] of [[2, 'win'], [1, 'lose']]) {
        p = await at(cfg('pve', { mission: 'escape' }), 'fire', 1);
        for (let i = 0; i < out; i++) {
          await p.ev(`() => { const G = g(); G.turn = 0; G.ops[1].forEach(o => (o.st = 'X')); render(); }`);
          await p.k(`[data-a=act][data-id=a${i + 1}]`); await p.k('[data-a=order][data-v=E]'); await p.k('.crq [data-v="0"]'); ok(!(await p.has('[data-a="o:esc"]')), 'no escape without a move');
          await p.k('[data-a=do][data-k=rep]'); if (!i) await p.shot('escape'); await p.k('[data-a="o:esc"]'); G = await p.g(); ok(!G.act && G.ops[0][i].esc, 'escaped, the activation is over');
        }
        await p.ev(`() => { g().ops[0].forEach(o => o.esc || ((o.w = 0), (o.inc = true))); render(); }`); await p.k('[data-a="o:over"]'); ok((await p.g()).result === r, `Escape: ${out} of 3 escaped: ${r}`);
      }
      p = await at(cfg('pve', { mission: 'escape' }), 'ready', 2, G => { G.ops[0][0].esc = true; }); G = await p.g(); ok(G.ops[0][0].st === 'X' && G.ops[0][1].st === 'R', 'an escaped operative does not get ready again');
      /* Nemesis Dossier */
      p = await at(cfg('njo', { nm: 'jo3' }), 'fire', 2, G => { G.mv.extr = true; G.mv.edge = 'NPO killzone edge'; G.ops[0].forEach((o, i) => { if (i) { o.w = 0; o.inc = true; } }); });
      await p.k('[data-a=act][data-id=a1]'); await p.k('[data-a=order][data-v=E]'); await p.k('.crq [data-v="0"]'); await p.k('[data-a=do][data-k=dash]'); await p.k('[data-a="o:esc"]'); ok(await p.has('[data-a="o:over"]'), 'Ambush: nobody is left, the battle is over'); await p.k('[data-a="o:over"]'); ok((await p.g()).over && /1 of 3 escaped/.test(await p.txt()), 'Ambush: result');
    },
    must: async () => {
      let p = await at(cfg('pve', { mission: 'sabotage' }), 'gambit', 2, G => { G.init = 1; G.ops[1][0].w = 0; G.ops[1][0].inc = true; }), G;
      ok(!(await p.has('[data-a=gb-pass]')) && (await p.has('[data-a=reinf]')), 'reinforcements cannot be skipped'); await p.k('[data-a=reinf]'); G = await p.g(); ok(!G.ops[1][0].inc && G.gb.t === 0, 'brought back, then the player');
      p = await at(cfg('njo', { nm: 'jo1' }), 'gambit', 2, G => { G.init = 1; G.pool = 0; });
      ok(!(await p.has('[data-a=gb-pass]')) && /reinforcements/.test(await p.why()), 'Nemesis Dossier: no pass before the reinforcements'); await p.k('[data-a=d3][data-k=gam][data-v="1"]'); ok((await p.g()).gb.t === 0, 'pool too small for an NPO: next player at once');
      p = await at(cfg('njo', { nm: 'jo1' }), 'gambit', 2, G => { G.init = 1; G.pool = 3; }); await p.k('[data-a=d3][data-k=gam][data-v="1"]'); await p.shot('must-pool'); ok((await p.g()).gb.t === 1 && (await p.has('[data-a="n:rein"]')), 'pool is large enough: NPOs are set up first'); await p.k('[data-a="n:reinok"]'); ok((await p.g()).gb.t === 0, 'done');
      p = await at(cfg('njo', { nm: 'jo2' }), 'gambit', 2, G => { G.ops[0][0].res = 1; }); ok(await p.locator('#step [data-a=gb-pass]').evaluate(e => e.disabled), 'Outmanoeuvre: the outflank edge must be selected'); await p.k('[data-a="n:flank"]'); ok((await p.g()).gb.t === 1, 'selected');
      p = await at(cfg('njo', { nm: 'jo4', nrole: 'off' }), 'endtp', 1); ok(/both objective markers/.test(await p.why()), 'Strongpoint Assault: both markers'); await p.shot('must-markers');
      ok(!(await p.has('[data-a="n:mq"][data-i="0"][data-v="-1"]')), 'no move below position 1'); await p.k('[data-a="n:mq"][data-i="0"][data-v="1"]'); ok(!!(await p.why()), 'one is not enough'); await p.k('[data-a="n:mq"][data-i="1"][data-v="0"]'); G = await p.g(); ok(G.mv.mk.join() === '2,1' && !(await p.why()), 'markers moved'); await p.k('[data-a="n:mq"][data-i="0"][data-v="0"]'); ok((await p.g()).mv.mk.join() === '1,1', 'answer changed, not added');
      for (const [m, nm] of [['njo', 'amb1'], ['nvs', 'amb2']]) {
        p = await at(cfg(m, { nm, nv: nm }), 'endtp', 1); ok(!/intruder/.test(await p.why()), nm + ': no intruder card in TP 1');
        p = await at(cfg(m, { nm, nv: nm }), 'endtp', 2); ok(/intruder/.test(await p.why()), nm + ': intruder card first'); await p.k('[data-a="n:intr"][data-v=end]'); ok(!/intruder/.test(await p.why()) && (await p.g()).dk.intr.pile.length === 4, nm + ': drawn once');
      }
      p = await at(cfg('nvs', { nv: 'arc2' }), 'endtp', 1); ok(/negotiation/.test(await p.why()), 'Negotiation: points first'); await p.shot('must-points'); await p.k('[data-a="n:nq"][data-s="0"][data-v="2"]'); await p.k('[data-a="n:nq"][data-s="1"][data-v="0"]'); await p.k('[data-a="n:nq"][data-s="0"][data-v="1"]'); G = await p.g(); ok(G.mv.neg.join() === '1,0' && !(await p.why()), 'points entered once');
      const N4 = { nv: 'no4', nem: [nemo('IMPERIUM'), nemo('CHAOS')] };
      p = await at(cfg('nvs', N4), 'endtp', 4); ok(/another Turning Point/.test(await p.why()), 'Fracture Defences: roll or no roll'); await p.shot('must-ext'); await p.k('[data-a="n:ext"][data-v="5"]'); ok(!(await p.why()), 'decided'); await p.k('[data-a=next]'); G = await p.g(); ok(G.tp === 5 && !G.over, '5: another Turning Point');
      await p.ev(() => { g().init = 0; enter('endtp'); render(); }); ok(/another Turning Point/.test(await p.why()), 'asked again in TP 5'); await p.k('[data-a="n:ext"][data-v="no"]'); await p.k('[data-a=next]'); ok((await p.g()).over, 'no roll: the battle ends');
      p = await at(cfg('nvs', { nv: 'no2', nem: N4.nem }), 'endtp', 3); ok(/confirm the VP/.test(await p.why()), 'Flanking Strike: VP are confirmed'); await p.k('[data-a="n:vpok"]'); await p.k('[data-a="n:vp"][data-s="0"][data-d="1"]'); ok(/confirm the VP/.test(await p.why()), 'changed VP are confirmed again');
    },
    scout: async () => {
      let p = await at(cfg('pvp', { pack: 'ao24' }), 'pre-scout', 1, G => (G.setupWin = 1)), G;
      ok(/Ben: choose/.test(await p.txt()) && !(await p.has('[data-a=scout][data-s="0"]')), 'the player with the initiative chooses first, alone'); await p.shot('scout-secret');
      await p.k('[data-a=scout][data-k=r]'); ok(/Anna: choose/.test(await p.txt()) && !/Ben: Reposition/.test(await p.txt()) && !(await p.g()).scout, 'the choice stays hidden'); await p.shot('scout-second');
      await p.k('[data-a=scout][data-k=e]'); G = await p.g(); ok(G.scout.join() === 'e,r' && G.scoutWin === 1, 'both are revealed together'); await p.shot('scout-reveal');
      ok(/Ben has to resolve Reposition/.test(await p.why()) && !(await p.has('select')), 'the player with the initiative resolves first'); await p.k('[data-a=sc-ok][data-id=b2]');
      ok(/Anna has to resolve Equip/.test(await p.why()), 'then the other one'); await p.locator('#step select[data-g=xeq]').selectOption({ index: 1 }, { force: true }); await p.shot('scout-equip'); ok(!!(await p.why()), 'Equip is confirmed'); await p.k('[data-a=sc-ok]'); ok(!(await p.why()), 'everything is resolved');
      const eq = Object.keys((await p.g()).eq[0]).length; await p.k('[data-a=sc-again]'); G = await p.g(); ok(!G.scout && Object.keys(G.eq[0]).length < eq, 'choose again: the additional equipment is given back');
      await p.k('[data-a=scout][data-k=p]'); await p.k('[data-a=scout][data-k=p]'); G = await p.g(); ok(G.scoutWin === 0 && G.freeP.join() === 'true,true' && !(await p.why()), 'Ploy twice: nothing to resolve, the other player decides'); await p.k('[data-a=next]'); ok((await p.g()).step === 'init', 'on to the initiative');
    },
    weapons: async () => {
      /* the table: every loadout names weapons of its datacard, every weapon is in one, the usual loadout has no limit */
      let p = await at(cfg('pve'), 'fire', 1), G;
      const T = await p.ev(() => {
        const out = [], cards = Object.keys(NPOD).map(k => [k, NPOD[k][9], NPOD[k][7], NPOD[k][8]]).concat(Object.keys(NPOW).map(k => [k, NPOW[k].wp, NPOC[k][5], null]));
        cards.forEach(([k, wp, beh, alt]) => {
          const lo = nloOf(k), names = [...new Set(wp.map(w => wpBase(w[0])))];
          if (!lo) return names.length > 2 && out.push(k + ': no loadouts');
          const used = new Set(lo.flatMap(x => loSplit([x[0]])));
          names.filter(n => !used.has(n)).forEach(n => out.push(k + ': never selected ' + n));
          [...used].filter(n => !names.includes(n)).forEach(n => out.push(k + ': unknown ' + n));
          if (lo[0][1]) out.push(k + ': the usual loadout has a limit');
          if (new Set(lo.map(x => x[0])).size !== lo.length) out.push(k + ': loadout twice');
          lo.forEach(x => { if (x[1] && !x[2]) out.push(k + ': limit without a name'); if (x[3] && (!alt || alt[0] !== x[3])) out.push(k + ': behaviour ' + x[3]); });
          if (alt && !lo.some(x => x[3])) out.push(k + ': the other behaviour is never used');
          wp.filter(w => /\*/.test(w[0])).forEach(w => lo.filter(x => loSplit([x[0]]).includes(wpBase(w[0]))).forEach(x => x[1] || out.push(k + ': no limit for ' + w[0])));
        });
        return out;
      });
      ok(!T.length, 'table of loadouts: ' + T.join('; '));
      /* limits: complete groups only, one limit for all weapons of a group */
      const lim = (k, l) => p.evaluate(([k, l]) => window.__ev(`nloOver(${JSON.stringify(l.map(x => [k, x, '']))}).length`), [k, l]);
      const L = 'Lasgun + Bayonet', F = 'Flamer + Bayonet', M = 'Meltagun + Bayonet', C = 'Shuriken catapult + Fists';
      ok((await lim('cadian', [L, F])) === 1, 'two Cadians: no special weapon'); ok((await lim('cadian', [L, L, F])) === 0, 'three: one'); ok((await lim('cadian', [L, L, L, F, M])) === 1, 'five: two are too many'); ok((await lim('cadian', [L, L, L, L, F, M])) === 0, 'six: two different ones');
      ok((await lim('guardian', [C, C, C, 'Flamer + Fists', 'Shuriken pistol + Power weapon'])) === 0, 'Guardians: one of each group'); ok((await lim('guardian', [C, C, C, 'Flamer + Fists', 'Fusion gun + Fists'])) === 1, 'flamer and fusion gun share a limit');
      /* the setup, Core Book */
      const sel = (p, s, v) => p.evaluate(([s, v]) => { const l = [...document.querySelectorAll(s)]; if (!l.length) throw Error('not found: ' + s); const e = l.filter(x => x.dataset.v === v).pop(); if (!e) throw Error('not offered: ' + v); e.click(); }, [s, v]);
      const tap = (p, s) => p.evaluate(s => document.querySelector(s).click(), s), txt = p => p.locator('#setup [data-ss=p1]').innerText(), pic = async (p, n) => { if (SHOTS) await p.locator('#setup [data-ss=p1]').screenshot({ path: path.join(SHOTS, n + '.png') }); };
      const setup = f => p.ev(`() => { S.g = null; S.hist = []; ${f}; S.view = 'setup'; S.stab = 'p1'; render(); }`);
      p = await at(cfg('pve'), 'fire', 1); await setup('S.cfg.npo = []');
      for (let i = 0; i < 3; i++) await tap(p, '[data-a=nadd][data-k=tm]:not([data-d])');
      ok(/follows the rules for NPOs/.test(await txt(p)), 'Core Book: usual weapons are legal'); await sel(p, '[data-a=nlo][data-j="1"]', 'Special weapon + Knife'); ok(/1 of 1/.test(await txt(p)) && !/Not a legal/.test(await txt(p)), 'one special weapon with three Marksmen'); await pic(p, 'weapons-core');
      await sel(p, '[data-a=nlo][data-j="2"]', 'Special weapon + Knife'); ok(/Not a legal selection/.test(await txt(p)), 'two are too many'); await sel(p, '[data-a=nlo][data-j="2"]', 'Firearm + Knife'); ok(!/Not a legal/.test(await txt(p)), 'and corrected');
      for (let i = 0; i < 6; i++) await tap(p, '[data-a=nadd][data-k=hb]:not([data-d])'); ok(/105 wounds in total/.test(await txt(p)), 'more wounds than the mission allows'); for (let i = 0; i < 6; i++) await tap(p, '[data-a=nadd][data-k=hb][data-d]');
      const W = i => p.evaluate(i => window.__ev(`wpsOf(1, g().ops[1][${i}]).map(w => w[0]).join()`), i);
      await p.ev(() => { startGame(); render(); }); ok((await W(0)) === 'Firearm,Knife' && (await W(1)) === 'Special weapon,Knife', 'in the battle each has its weapons'); ok((await p.g()).ops[1].map(o => o.name).join() === 'Trooper, Marksman 1,Trooper, Marksman 2,Trooper, Marksman 3', 'numbered names');
      await p.ev(() => { g().ops[1][1] = npoNew(g().ops[1][1]); }); ok((await W(1)) === 'Special weapon,Knife', 'it keeps them as a reinforcement');
      /* the setup, Nemesis Dossier */
      p = await at(cfg('njo'), 'fire', 1); ok(/shuriken catapult/i.test(await W(0)) && /flamer/i.test(await W(0)), 'saved game without a selection: all weapons'); await setup(`S.cfg.nalg = 'IMPERIUM'; S.cfg.nnpo = []`);
      for (let i = 0; i < 5; i++) await tap(p, '[data-a="n:npadd"][data-k=sister]:not([data-d])'); await tap(p, '[data-a="n:npadd"][data-k=intercessor]:not([data-d])');
      await sel(p, '[data-a="n:nlo"][data-j="0"]', 'Heavy bolter + Fists'); await sel(p, '[data-a="n:nlo"][data-j="5"]', 'Heavy bolt pistol + Chainsword'); ok(/1 of 1/.test(await txt(p)) && !/Not a legal/.test(await txt(p)), 'Nemesis Dossier: one of five Battle Sisters'); await pic(p, 'weapons-nemesis');
      await sel(p, '[data-a="n:nlo"][data-j="1"]', 'Multi-melta + Fists'); ok(/2 with a special weapon/.test(await txt(p)), 'two are too many'); await pic(p, 'weapons-note'); await sel(p, '[data-a="n:nlo"][data-j="1"]', 'Boltgun + Fists');
      await p.ev(() => { startGame(); render(); }); G = await p.g(); ok((await W(0)) === 'Heavy bolter (focused),Heavy bolter (sweeping),Fists' && (await W(1)) === 'Boltgun,Fists', 'both profiles of the weapon, nothing else'); ok(G.ops[1][5].beh === 'nBT' && G.ops[1][0].beh === 'nM', 'the behaviour follows the weapon');
      const ord = i => p.evaluate(i => window.__ev(`(() => { const o = g().ops[1][${i}]; return nloOrder(o, 4).map(x => behKeys(o.beh)[x]).join(); })()`), i);
      ok((await ord(0)) === 'fb,sht,dash,rep' && (await ord(1)) === 'fb,sht,rep,dash', 'Heavy (Dash only): Dash before Reposition: ' + (await ord(0)) + ' / ' + (await ord(1)));
      ok(!(await p.ev(() => npoOp('lychguard', 0, 'x', 'Warscythe').tpx.ab.some(a => a[0] === 'Shield'))), 'no shield with a warscythe');
      /* reinforcements */
      p = await at(cfg('njo', { nm: 'jo1', nalg: 'IMPERIUM', nnpo: [1, 2].map(i => ({ id: 'c' + i, k: 'cadian', name: '', lo: L })) }), 'gambit', 2, G => { G.init = 1; G.pool = 3; });
      await p.k('[data-a=d3][data-k=gam][data-v="1"]'); await p.k('[data-a="n:rein"][data-k=cadian]'); ok(/0 of 1/.test(await p.txt()), 'third Cadian: one special weapon is possible'); await sel(p, '#step [data-a="n:nlr"]', M); G = await p.g(); ok(G.ops[1][2].lo.join() === 'Meltagun,Bayonet' && (await W(2)) === 'Meltagun,Bayonet', 'reinforcement with its weapon');
      await p.shot('weapons-reinforcement'); await p.k('[data-a="n:rein"][data-k=cadian]'); await sel(p, '#step [data-a="n:nlr"]', M); ok(/Too many special weapons/.test(await p.txt()), 'the whole battle counts');
    },
  };
  for (const k of Object.keys(S)) if (!ONLY || k === ONLY) await S[k]().catch(e => bad.push(k + ': ' + e.message + ((e.stack.match(/test-modes\.cjs:\d+/g) || []).join(' < '))));
  await br.close();
  if (bad.length || errs.length) { console.log('FAILED ' + bad.concat([...new Set(errs)]).join('\n- ')); process.exit(1); }
  console.log(`OK: ${n} checks of the steps that only some modes have`);
})().catch(e => { console.log('FAILED ' + e.message); process.exit(1); });

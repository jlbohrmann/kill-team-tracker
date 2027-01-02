#!/usr/bin/env node
/* What the dice and the example missions show (v85).   node tools/test-marks.cjs [--only dice|examples|map|names] [--shots DIR]
   dice      every dice changed by a rule carries the mark of it: the marks fit the counted successes, over all teams and random rules
   examples  selection screen, controls of the map, folded lists, the box with the active effects in every attack, names of operatives in one colour
   map       range ring of a selected marker, checkbox for the names of operatives, no zoom by tapping twice
   names     a name in the running game opens the datacard of that operative */
const { browser } = require('./browser.cjs');
const path = require('path'), fs = require('fs'), os = require('os');
const arg = k => { const i = process.argv.indexOf(k); return i < 0 ? '' : process.argv[i + 1]; }, SHOTS = arg('--shots'), ONLY = arg('--only');
const HOOK = 'function save() {', page0 = fs.readFileSync(path.join(__dirname, '..', 'source', 'artifact.html'), 'utf8');
if (page0.split(HOOK).length !== 2) throw Error('hook place not found');
const TMP = path.join(fs.mkdtempSync(path.join(os.tmpdir(), 'ktmk-')), 'page.html');
fs.writeFileSync(TMP, page0.replace(HOOK, () => 'window.__ev = s => eval(s);\n' + HOOK));
let n = 0;
const ok = (c, t) => { n++; if (!c) throw Error(t); }, same = (a, b, t) => ok(JSON.stringify(a) === JSON.stringify(b), t + ': ' + JSON.stringify(a) + ' instead of ' + JSON.stringify(b));
const DICE = `(()=>{ /* invariants: marks fit the counts, over all teams and random free rules */
 let bad=[],n=0,marks={};
 const teams=Object.keys(TD);S.free=null;const F=freeS();F.on=1;
 for(const t of teams)for(let q=0;q<25;q++){
  F.team=[t,teams[Math.random()*teams.length|0]];F.d.mode=Math.random()<.6?'shoot':'fight';
  F.op=[null,null];
  F.fx=[{},{}];
  for(const i of [0,1]){const L=freeCat(F.team[i],null);for(const e of L)if(e.key&&Math.random()<.12)F.fx[i][e.key]=1}
  try{freeDo(()=>{const d=S.dice;d.aw={n:'x',a:5,atk:5,h:3,hit:3,nd:3,cd:4,x:[],r:{}};d.dw={n:'y',a:4,atk:4,h:4,hit:4,nd:3,cd:4,x:[],r:{}};
   ['sev','ren','pun'].forEach(k=>Math.random()<.4&&(d.aw.r[k]=1));if(Math.random()<.3)d.aw.r.leth=5;if(Math.random()<.3)d.aw.r.acc=1;
   d.cond.obs=Math.random()<.3;d.cond.cover=Math.random()<.3?'cover':'none';
   diceRoll();const R=d.res;const c=(E,k)=>E.kk.filter(x=>x===k).length;
   const A=evalAtk(0,R.a);n++;
   if(c(A,'c')!==A.C||c(A,'n')!==A.N)bad.push([t,d.mode,A.C,A.N,A.kk.join(''),A.k.join(''),JSON.stringify(A.L)]);
   A.by.forEach(b=>b.forEach(x=>marks[x]=(marks[x]||0)+1));
   if(d.mode==='fight'){const B=evalAtk(1,R.b);if(c(B,'c')!==B.C||c(B,'n')!==B.N)bad.push([t,'b',B.C,B.N,B.kk.join(''),JSON.stringify(B.L)])}
   else{const P=defPlan(A),ds=R.d.slice(0,P.roll),X=resolveShot(A,ds,P);const e=[c(X,'c')+P.cc+(P.ownC||0),c(X,'n')+P.cs+P.own];X.by.forEach(b=>b.forEach(x=>marks['d '+x]=(marks['d '+x]||0)+1));
    if((e[0]!==X.CS||e[1]!==X.NS)&&!rVal(1,'blk1'))bad.push([t,'d',X.CS,X.NS,e.join(),X.kk.join(''),X.L.join('; ')])}
  })}catch(e){bad.push([t,String(e).slice(0,200)]);}
 }
 return JSON.stringify({n,nb:bad.length,bad:bad.slice(0,12),marks},null,0)})()
`;
(async () => {
  const br = await browser.launch(), errs = [];
  const page = async () => {
    const p = await br.newPage({ viewport: { width: 393, height: 852 }, hasTouch: true, isMobile: true });
    await p.route(/^https?:/, r => r.abort()); p.setDefaultTimeout(4000); p.on('pageerror', e => errs.push(e.message)); await p.goto('file://' + TMP); await require('./both.cjs')(p);
    return [p, s => p.evaluate(s => window.__ev(s), s), async t => SHOTS && p.screenshot({ path: path.join(SHOTS, t + '.png') })];
  };
  const T = {
    async dice() {
      const [p, ev] = await page(), r = JSON.parse(await ev(DICE));
      n += r.n; ok(!r.nb, 'marks on the dice do not fit the successes: ' + JSON.stringify(r.bad));
      ['Severe', 'Rending', 'Punishing', 'Accurate'].forEach(k => ok(Object.keys(r.marks).some(x => x.includes(k)), 'no mark for ' + k));
      await p.close();
    },
    async examples() {
      const [p, ev, shot] = await page();
      await p.evaluate(() => KTEX.home()); same(await p.locator('.kx-card').count(), 8, 'examples to choose from'); ok(await p.isVisible('#kx-close'), 'no exit on the selection screen'); await shot('home');
      await p.click('.kx-card >> nth=0'); await p.waitForSelector('#kx-step h3'); ok(!(await p.isVisible('#kx-home')) && (await p.isVisible('#kx-all')) && (await p.isVisible('#kx-close')), 'buttons of an example mission');
      ok((await p.locator('#kx details.kx-tm').count()) > 1 && !(await p.locator('#kx details.kx-tm[open]').count()), 'lists of operatives are not folded');
      await p.locator('#kx details.kx-tm summary').first().click(); await p.click('#kx-next'); same(await p.locator('#kx details.kx-tm[open]').count(), 1, 'an open list stays open');
      /* the same controls as in the killzone tab; the box for the names only where operatives stand on the map */
      const txt = k => p.locator('#kx .kx-bar [data-sw=' + k + ']').innerText();
      await p.click('#kx .kx-disp summary'); for (const k of ['ter', 'lbl', 'mk', 'dims']) { const a = await txt(k); await p.click('#kx .kx-bar [data-sw=' + k + ']'); ok((await txt(k)) !== a, 'switch ' + k + ' of the example map'); await p.click('#kx .kx-bar [data-sw=' + k + ']'); }
      const u = await txt('unit'); await p.click('#kx .kx-bar [data-sw=unit]'); ok((await txt('unit')) !== u, 'unit of the example map'); await p.click('#kx .kx-bar [data-sw=unit]');
      await p.click('#kx .kx-bar [data-sw=meas]'); ok(/point A/.test(await p.innerText('#kx-meas')), 'measuring in the example'); const b = await p.locator('#kx-cv').boundingBox();
      await p.mouse.click(b.x + b.width * 0.4, b.y + b.height * 0.5); await p.mouse.click(b.x + b.width * 0.6, b.y + b.height * 0.55); ok(/\d/.test(await p.innerText('#kx-meas')), 'no distance after two taps'); await p.click('#kx .kx-bar [data-sw=meas]');
      /* every step of every example: effects above the dice of each attack, operatives in their own colour wherever they are named, number of operatives left */
      const r = await p.evaluate(() => {
        const out = [], col = e => getComputedStyle(e).color, want = (() => { const e = document.createElement('i'); e.style.color = 'var(--op)'; document.querySelector('#kx').append(e); const c = col(e); e.remove(); return c; })();
        let box = 0, nm = 0;
        for (const id of KTEX.ids()) {
          KTEX.open(null, id); const ST = KTEX._KX.compile(), names = [...new Set(ST[0].ops.map(o => o.n).filter(x => !/["()]/.test(x)))], re = new RegExp('\\b(' + names.join('|') + ')\\b');
          KTEX._KX.warn.forEach(w => out.push(id + ': ' + w));
          ST.forEach((s, i) => {
            KTEX._go(i); const d = document.querySelector('#kx-step'); box += d.querySelectorAll('.afx').length;
            d.querySelectorAll('a[data-pk^="op:"],.kwO').forEach(a => { nm++; if (col(a) !== want) out.push(`${id} ${i + 1}: ${a.textContent} has another colour`); });
            const w = document.createTreeWalker(d, 4); while (w.nextNode()) { const m = !w.currentNode.parentElement.closest('a,.kw') && re.exec(w.currentNode.nodeValue); if (m) out.push(`${id} ${i + 1}: “${m[0]}” is not tappable`); }
            document.querySelectorAll('#kx-sb .opn').forEach((e, t) => { const l = s.ops.filter(o => o.s === t && !(o.res && o.off)); if (!e.textContent.includes(l.filter(o => !o.inc).length + '/' + l.length)) out.push(`${id} ${i + 1}: operatives left ${e.textContent}`); });
          });
        }
        return { box, nm, out: out.slice(0, 12) };
      });
      ok(!r.out.length, 'example missions: ' + r.out.join(' | ')); ok(r.box > 90 && r.nm > 1500, 'attacks with effects ' + r.box + ', names ' + r.nm); n += r.nm;
      await p.close();
    },
    async map() {
      const [p, ev, shot] = await page();
      ok(await p.evaluate(() => [...document.querySelectorAll('button')].every(b => getComputedStyle(b).touchAction === 'manipulation') && getComputedStyle(document.querySelector('#kz')).touchAction === 'none'), 'tapping twice can zoom');
      ok(await p.evaluate(() => !/user-scalable=no|maximum-scale/.test((document.querySelector('meta[name=viewport]') || {}).content || '')), 'two fingers cannot zoom');
/* a tap on a marker or piece of equipment shows the distance of its rule */
      same(await p.evaluate(() => ['totem', 'cadaver', 'obj'].map(k => (KT_UI.range(k) || [0])[0])), [3, 1, 1], 'distances of Gory Totem, Bloody Cadaver and objective markers');
      await p.evaluate(() => KTEX.open(null, 'nvs')); await p.waitForTimeout(300); await p.evaluate(() => KTEX._go(12)); await p.waitForTimeout(200); ok(!(await p.evaluate(() => KTEX._range())), 'a ring without a selection');
      await p.locator('#kx-step a[data-pk="mk:m2"], #kx-step a[data-pk^="mk:"]').first().click(); await p.waitForTimeout(300); same(await p.evaluate(() => (KTEX._range() || {}).r), 1, 'ring around the selected marker'); await shot('ring');
      await p.evaluate(() => KTEX.close()); /* the box for the names: only with operatives on the map */
      await ev(`(() => { S.cfg.mode = 'pvp'; S.cfg.pack = 'ao25'; S.cfg.crit = 'Secure'; S.cfg.layout = 'ao25-volkus-1'; S.cfg.p.forEach((q, i) => { setTeam(i, ['angel-of-death', 'goremonger'][i]); q.roster = TD[q.team].ops.slice(0, 3).map(o => ({ id: uid(), name: o.n, w: o.w, apl: o.apl, tpl: o.k })); }); startGame(); g().dz = [0, 1]; S.tab = 'kz'; render(); })()`);
      await p.waitForTimeout(200); ok(await p.locator('#kzopn').isHidden(), 'box for the names without operatives on the map');
      await p.evaluate(() => document.querySelector('#kz').scrollIntoView()); await ev(`(Object.assign(g(), { setupWin: 0, dzo: 0, init: 0, turn: 0, step: 'fire', tp: 2 }), (g().ops[0][0].at = { x: 10, y: 10 }), render())`); await p.evaluate(() => document.querySelector('#kz').scrollIntoView()); await p.waitForTimeout(500); ok(await p.isVisible('#kzopn'), 'no box for the names with an operative on the map');
      const on = await p.isChecked('#kzopn input'); await p.click('#kzopn'); ok((await p.isChecked('#kzopn input')) !== on, 'box for the names does not switch'); await shot('names');
      await p.close();
    },
    async names() {
      const [p, ev, shot] = await page();
      await ev(`(() => { S.cfg.mode = 'pvp'; S.cfg.pack = 'ao25'; S.cfg.crit = 'Secure'; S.cfg.layout = 'ao25-volkus-1'; S.cfg.p.forEach((q, i) => { setTeam(i, ['angel-of-death', 'plague-marines'][i]); q.roster = [['isg', 'aiw', 'aiw'], ['champ', 'war', 'war']][i].map((k, j) => { const o = TD[q.team].ops.find(x => x.k === k); return { id: 'ab'[i] + j, name: o.n + (j ? ' ' + j : ''), w: o.w, apl: o.apl, tpl: k }; }); }); startGame(); render(); })()`);
      const r = await ev(`(() => { const e = document.createElement('p'); e.textContent = 'The Plague Marine Champion shoots Assault Intercessor Warrior 2, then another Plague Marine Warrior.'; document.querySelector('#step').append(e); kwify(document.querySelector('#step')); return [...e.querySelectorAll('.kwO')].map(x => x.textContent + ' = ' + x.dataset.k + (infoContent(x.dataset.k) ? '' : ' without a text')); })()`);
      same(r, ['Plague Marine Champion = xdc|1|b0', 'Assault Intercessor Warrior 2 = xdc|0|a2', 'Plague Marine Warrior = dct|plague-marines|war'], 'names in the game');
      await p.close();
    },
  };
  await Promise.all(Object.keys(T).filter(k => !ONLY || k === ONLY).map(k => T[k]().catch(e => { throw Error(k + ': ' + e.message); })));
  ok(!errs.length, errs.join('; '));
  await br.close();
  console.log(`OK: ${n} checks (marks on the dice, example missions, map, names of operatives)`);
})().catch(e => { console.log('FAILED ' + e.message); process.exit(1); });

#!/usr/bin/env node
/* Check of the tappable keywords (src/rules/keywords.js, src/rules/glossary.js).
   node tools/test-keywords.cjs [--file F]   (default file: source/artifact.html)
   Every ploy, faction rule, ability, equipment, op, trait and weapon rule in the data must be tappable in its own context and open a pop-up with a text. */
const { browser } = require('./browser.cjs');
const path = require('path'),
  fs = require('fs'),
  os = require('os');
const i = process.argv.indexOf('--file'),
  FILE = path.resolve(i < 0 ? path.join(__dirname, '..', 'source', 'artifact.html') : process.argv[i + 1]);
const HOOK = 'function save() {', page0 = fs.readFileSync(FILE, 'utf8');
if (page0.split(HOOK).length !== 2) throw Error('hook place not found');
const TMP = path.join(fs.mkdtempSync(path.join(os.tmpdir(), 'ktkw-')), 'page.html');
fs.writeFileSync(TMP, page0.replace(HOOK, () => 'window.__ev = s => eval(s);\n' + HOOK));
let n = 0;
const bad = [];
const ok = (c, m) => { n++; if (!c) bad.push(m); };

const LITERAL = [...new Set((page0.match(/'(?:tr|ta|tf|tp|ua|fe|opt|xr)\|[\w-]+\|[^'$+]+'|'ua\|\w+'/g) || []).map(x => x.slice(1, -1)))];
/* runs inside the app: [what, ok] for every name in the data */
const DATA = `(() => {
  glBuild();
  const out = [], el = document.createElement('p'), nolink = [];
  document.body.append(el);
  const base = { teams: [], nem: false, pve: false, pack: 'ao26', nm: '', ms: '', ops: [] };
  const find = (t, c) => kwFind(t, Object.assign({}, base, c), el, el);
  const text = k => { const x = infoContent(k); return !!x && x.h.replace(/<[^>]+>/g, '').trim().length > 25; };
  /* the whole name is one link, and the link opens a text */
  const name = (what, t, c, want) => { t = glBare(t); const f = find(t, c)[0]; out.push([what + ': ' + t + (f ? ' -> ' + f.k : ' is not tappable'), !!f && f.t.length === t.length && text(f.k) && (!want || want.test(f.k))]); };
  Object.entries(TD).forEach(([team, t]) => {
    const c = { teams: [team] }, own = new RegExp('^(kw|cts)|\\\\|' + team);
    t.ploys.forEach(x => name(team + ' ploy', x[0], c, own));
    t.fac.forEach(x => name(team + ' faction rule', x[0], c, own));
    t.eq.forEach(x => name(team + ' equipment', x[0], c, own));
    t.ops.forEach(o => o.ab.forEach(x => name(team + ' ability', x[0], c, own)));
    /* operatives: their datacard, in the colour of the names; "Player" alone is the person. A rule of the team with the same name goes first */
    t.ops.forEach(o => o.n !== 'Player' && !t.fac.concat(t.ploys, t.eq, ...t.ops.map(y => y.ab)).some(x => glBare(x[0]) === o.n) && name(team + ' operative', o.n, c, /^dct/));
  });
  /* the weapon rules of each kill team, in a game with that team; every one has a text of its own in the dice helper */
  Object.entries(TD).forEach(([team, t]) => new Set(t.ops.flatMap(o => o.wp.flatMap(w => w[6].split(', ')))).forEach(r => {
    if (!r || r === 'Ritual') return; /* explained by the Bloodtaker's ability, checked above */
    name(team + ' weapon rule', r, { teams: [team] }, new RegExp('^kw|^(xr|ta|tf)\\\\|' + team));
    out.push([team + ' weapon rule without a text: ' + r, !/^Team rule, see/.test(xrTxt(r))]);
  }));
  const wr = new Set();
  Object.values(NPOD).forEach(d => d[9].forEach(w => w[6].split(', ').forEach(r => wr.add(r))));
  wr.delete('');
  wr.delete('Ritual'); /* explained by the Bloodtaker's ability, checked above */
  wr.forEach(r => name('weapon rule', r, {}, /^kw/));
  EQUIP.forEach(e => name('equipment', e[1], {}));
  Object.entries(PACKS).forEach(([pk, P]) => P.crit.concat(Object.values(P.tac || {}).flat()).forEach(x => name(pk + ' op', x[0], { pack: pk, ops: [x[0]] })));
  NTR.forEach(t => name('Nemesis trait', t[1], { nem: true }));
  NCORE.forEach(t => name('Nemesis core rule', t[1], { nem: true }));
  Object.values(NALG).forEach(t => name('Nemesis faction trait', t[1], { nem: true }));
  Object.keys(CTX).forEach(t => name('Chapter Tactic', t, { teams: ['angel-of-death'] }));
  TRAITS.forEach(t => name('terrain trait', t[0], {}));
  actList().forEach(([k, t]) => { if (k !== 'mis') name('action', t, {}); out.push(['info button of action ' + t, text(actKey(k))]); });
  ['Crit Op', 'Tac Op', 'Kill Op', 'Primary Op', 'initiative', 'CP', 'Turning Point', 'Strategy phase', 'Firefight phase', 'Strategy Ploy', 'Firefight Ploy', 'Command Re-roll', 'expended', 'counteract', 'retaliating', 'assist', 'critical success', 'normal success', 're-roll', 'climbing', 'jump', 'dropping', 'drop zone', 'territory', 'objective markers', 'control range', 'wholly within', 'injured', 'incapacitated', 'Engage', 'Conceal', 'APL', 'D3', 'Move stat', 'Hit stat', 'Save stat', 'free action', 'mission action', 'unique action', 'SUPPORT', 'Condensed Stronghold', 'Garrisoned Stronghold', 'NEMESIS'].forEach(t => name('core term', t, {}));
  /* every pop-up a keyword can open */
  Object.entries(GLN).forEach(([t, l]) => l.forEach(x => out.push(['pop-up ' + x.k, text(x.k)])));
  KW.forEach(e => out.push(['pop-up ' + kwKey(e), text(kwKey(e))]));
  /* info buttons of questions and lists, written by hand in the files of the kill teams */
  ${JSON.stringify(LITERAL)}.forEach(k => out.push(['info button ' + k, text(k)]));
  /* words that only look like a rule */
  const no = (t, c, w) => out.push(['no link expected: ' + t, !find(t, c).some(f => f.t === w)]);
  no('Assault Intercessor Grenadier', { teams: ['angel-of-death'] }, 'Assault');
  no('Seek & Destroy', {}, 'Seek');
  no('Heavy bolter', {}, 'Heavy');
  no('Defence dice', { nem: true, nm: 'jo4' }, 'Defence');
  no('Tac Op Ritual', { teams: ['plague-marines'] }, 'Ritual'); /* a Tac Op that is not revealed */
  /* the same name in two teams */
  out.push(['Purity Seals of the Sanctifiers', find('Purity Seals', { teams: ['sanctifiers'] })[0].k === 'fe|sanctifiers|Purity Seals']);
  el.remove();
  return out;
})()`;

(async () => {
  const br = await browser.launch(), errs = [], p = await br.newPage({ viewport: { width: 1200, height: 900 } });
  await p.route(/^https?:/, r => r.abort());
  p.on('pageerror', e => errs.push(e.message));
  await p.goto('file://' + TMP);
  (await p.evaluate(s => __ev(s), DATA)).forEach(([m, c]) => ok(c, m));
  const frame = () => p.evaluate(() => new Promise(r => requestAnimationFrame(() => requestAnimationFrame(r))));
  /* pop-ups: keywords inside, chain and back button, no link to itself */
  await p.evaluate(() => __ev("showInfo('tp|plague-marines|Sickening Resilience')"));
  await frame();
  ok(await p.evaluate(() => { const k = document.querySelector('#info-b .kw[data-k="tf|plague-marines|3"]'); if (!k) return false; k.click(); return document.querySelector('#info-t').textContent === 'Disgustingly Resilient'; }), 'keyword inside a pop-up opens the next one');
  await frame();
  ok(await p.evaluate(() => { document.querySelector('#info .iback').click(); return document.querySelector('#info-t').textContent === 'Sickening Resilience'; }), 'back button of the pop-up');
  await frame();
  ok(await p.evaluate(() => ![...document.querySelectorAll('#info-b .kw')].some(k => k.textContent === 'Sickening Resilience')), 'a pop-up does not link to itself');
  await p.evaluate(() => document.querySelector('#info .ix').click());
  /* info button in a label: opens the rule, leaves the checkbox alone */
  await p.evaluate(() => document.querySelector('[data-tab=dice]').click());
  await frame();
  ok(await p.evaluate(() => { const l = [...document.querySelectorAll('#p-dice label')].find(x => /obscured/.test(x.textContent)), c = l.querySelector('input'), v = c.checked; l.querySelector('.ib').click(); return c.checked === v && document.querySelector('#info-t').textContent === 'Obscured'; }), 'info button in the label of a condition');
  await p.evaluate(() => document.querySelector('#info .ix').click());
  /* setup: every Crit Op and Tac Op named in the info box of a pack (also of one that is not selected) and in the steps before the battle opens its own text */
  const opsPlain = (pk, sel, all) => p.evaluate(([s]) => __ev(s), [`(() => {
    const root = document.querySelector('${sel}'), P = PACKS['${pk}'], names = P.crit.concat(...Object.values(P.tac || {})).map(c => c[0]), bad = [];
    names.forEach(n => {
      const k = 'o|${pk}|' + n, links = [...root.querySelectorAll('.kw')].filter(x => x.textContent === n);
      if (links.some(x => x.dataset.k !== k) || (${all} && !links.length) || !infoContent(k)) bad.push(n);
    });
    const w = document.createTreeWalker(root, 4);
    while (w.nextNode()) if (!w.currentNode.parentElement.closest('button,select,summary,.kw')) names.forEach(n => w.currentNode.nodeValue.split(/[^\\w -]+|\\d /).some(x => x.trim() === n) && bad.push(n + ' (plain text)'));
    return bad.join(', ');
  })()`]);
  for (const pk of ['prelim', 'ao24', 'ao25', 'ao26']) {
    await p.evaluate(([s]) => __ev(s), [`(() => { hideInfo(); S = defS(); Object.assign(S.cfg, { mode: 'pvp', pack: '${pk === 'ao26' ? 'ao25' : 'ao26'}' }); S.view = 'setup'; render(); showInfo('su|pack|${pk}'); })()`]);
    await frame();
    const a = await opsPlain(pk, '#info-b', true);
    ok(!a, `ops in the info box of the pack ${pk} that do not open their text: ${a}`);
    await p.evaluate(([s]) => __ev(s), [`(() => { hideInfo(); S.cfg.pack = '${pk}'; startGame(); enter('pre-setup'); render(); })()`]);
    await frame();
    const b = await opsPlain(pk, '#step', pk === 'prelim');
    ok(!b, `ops in the first step of the pack ${pk} that do not open their text: ${b}`);
  }
  /* example missions: keywords in steps, tap opens the pop-up */
  for (const id of ['prelim', 'pvp', 'pve', 'njo']) {
    await p.evaluate(id => KTEX.open(0, id), id);
    ok(await p.evaluate(() => { let c = 0; for (let i = 0; i < 12; i++) { c += document.querySelectorAll('#kx-step .kw').length; document.querySelector('#kx-next').click(); } return c > 20; }), 'keywords in the example mission ' + id);
  }
  ok(!errs.length, 'page errors: ' + errs.join('; '));
  await br.close();
  if (bad.length) { console.log(`FAILED ${bad.length} of ${n}:\n  ` + bad.join('\n  ')); process.exit(1); }
  console.log(`OK: ${n} checks of tappable keywords`);
})().catch(e => { console.log('FAILED ' + e.message); process.exit(1); });

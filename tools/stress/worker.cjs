/* Runs one part of the stress test in its own process and sends the results to tools/stress.cjs */
const fs = require('fs'),
  path = require('path'),
  crypto = require('crypto');
const { browser } = require('../browser.cjs'),
  A = require('./app.cjs'),
  KNOWN = JSON.parse(fs.readFileSync(path.join(__dirname, 'known.json'), 'utf8'));

/* official facts: stress/official/*.json, made with official.py; core.json is written by hand from the core rules */
function official() {
  const d = path.join(__dirname, 'official'),
    r = { teams: {} };
  fs.readdirSync(d).filter(f => f.endsWith('.json')).forEach(f => {
    const j = JSON.parse(fs.readFileSync(path.join(d, f), 'utf8'));
    if (j.team) r.teams[j.team] = j;
    else r[path.basename(f, '.json')] = j;
  });
  return r;
}
async function work(part, o) {
  const br = await browser.launch(),
    apps = [],
    out = { name: part.name, checks: 0, seen: 0, finds: {}, log: [], rows: [] },
    seen = new Set();
  let s = (o.seed * 7919 + parseInt(crypto.createHash('md5').update(part.name).digest('hex').slice(0, 7), 16)) | 0; // every part has its own dice
  const rnd = () => { s = (s + 0x6d2b79f5) | 0; let t = Math.imul(s ^ (s >>> 15), 1 | s); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
  let chunk = [];
  const flush = () => { if (chunk.length) out.log.push(crypto.createHash('md5').update(chunk.join('\n')).digest('hex').slice(0, 12)); chunk = []; };
  const t = {
    o, quick: o.quick, long: o.long, rnd, official: official(),
    int: (a, b) => a + Math.floor(rnd() * (b - a + 1)),
    roll: n => Array.from({ length: n }, () => 1 + Math.floor(rnd() * 6)),
    pick: l => l[Math.floor(rnd() * l.length)],
    count: n => void (out.checks += n === undefined ? 1 : n),
    seen: x => void seen.add(x),
    row: x => void out.rows.push(x), // a line for a table of the report
    /* results for --compare: long lists of numbers as check sums, sentences as they are */
    log: x => { if (typeof x === 'string' && x.length < 400) { flush(); out.log.push(x); } else { chunk.push(JSON.stringify(x)); if (chunk.length >= 500) flush(); } },
    /* a difference to the official rules. id names the cause, so that the same cause is reported once. on = what exactly is wrong: a known
       weakness covers only what is listed with it ("on" in known.json), anything else that goes wrong at the same place is new */
    find: (id, example, on) => {
      const k = KNOWN[id];
      if (on && k && k.on && !k.on.includes(on)) id += ': ' + on;
      const f = (out.finds[id] = out.finds[id] || { n: 0, ex: [], on: [] });
      f.n++;
      if (on && !f.on.includes(on)) f.on.push(on);
      if (f.ex.length < (+process.env.STRESS_EX || 5) && !f.ex.includes(example)) f.ex.push(example);
    },
    check: (ok, id, example, on) => { t.count(); if (!ok) t.find(id, typeof example === 'function' ? example() : example, on); return ok; },
    app: async x => { const a = await A.open(br, o.file, x); apps.push(a); if (!t.data) t.data = await a.run('data'); return a; },
    /* all weapons of one type, as printed on the official datacards; teams without a file of official facts with the data of the tracker */
    weapons: ty => {
      const F = t.official, L = [], add = (row, from) => row[1] === ty && row[2] && L.push({ row: row.slice(0, 7), from });
      Object.values(F.teams).forEach(x => x.ops.forEach(p => p.wp.forEach(w => add(w, p.n))) || x.xw.forEach(w => add(w, 'Equipment')));
      F.npo.cards.forEach(p => p.wp.forEach(w => add(w, p.n)));
      F.npo.weapons.forEach(w => add(w, 'Nemesis'));
      F.core.npo.forEach(p => p.wp.forEach(w => add(w, p.n)));
      F.core.grenades.forEach(w => add(w, 'Equipment'));
      t.data.teams.filter(x => !F.teams[x.key]).forEach(x => x.ops.forEach(p => p.wp.forEach(w => add(w, p.n))));
      return L;
    },
  };
  try {
    await part.run(t);
  } catch (e) {
    out.crash = String(e.stack || e).split('\n').slice(0, 6).join('\n');
  }
  flush();
  for (const a of apps) {
    a.errors.forEach(e => t.find('page.error', e));
    for (const [on, text] of await a.undoless().catch(() => [])) t.find('battle.noundo', 'every tap that changes the game can be taken back: ' + text, on);
  }
  out.seen = seen.size;
  await br.close();
  process.send(out, () => process.exit(0));
}
module.exports = { work, official };

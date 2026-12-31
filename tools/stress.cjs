#!/usr/bin/env node
/* Stress test of the rules: plays every team, operative, weapon, status, ploy, piece of equipment and game mode against an independent
   reference of the official rules and shows where the tracker differs. New teams, NPOs, missions and modes are picked up by themselves.
   How it works and how to add a team: tools/stress/README.md

   node tools/stress.cjs                  everything (about 5 min); fails when something new is wrong
     --quick                              fewer dice combinations and shorter random games (about 3 min)
     --only shoot,fight                   only these parts (--list shows them)
     --report DIR                         writes report.md (to read) and findings.json
     --long                               many more dice combinations and random games (for a night)
     --seed N                             other random numbers
     --save FILE / --compare FILE         stores all results / fails when any result differs from a stored run or from another page (.html);
                                          for code clean-ups that must not change anything
     --keep DIR                           stores the result of every part there and skips the parts that are already in it: a long run in several goes
     --limit SEC                          stops a part that takes longer
     --file F                             page under test (default source/artifact.html) */
const path = require('path'),
  fs = require('fs'),
  { fork } = require('child_process');
const DIR = path.join(__dirname, 'stress'),
  has = n => process.argv.includes('--' + n),
  arg = (n, d) => { const i = process.argv.indexOf('--' + n); return i < 0 ? d : process.argv[i + 1]; };
const O = { file: path.resolve(arg('file', path.join(__dirname, '..', 'source', 'artifact.html'))), quick: has('quick'), long: has('long'), verbose: has('verbose'), seed: +arg('seed', 1), report: arg('report') && path.resolve(arg('report')) };
const PARTS = fs.readdirSync(path.join(DIR, 'parts')).filter(f => f.endsWith('.cjs')).flatMap(f => { const m = require(path.join(DIR, 'parts', f)); return m.parts || [m]; }).sort((a, b) => (a.order || 5) - (b.order || 5));

if (process.argv[2] === '--worker') require('./stress/worker.cjs').work(PARTS.find(p => p.name === process.argv[3]), JSON.parse(process.argv[4]));
else main().catch(e => { console.log('FAILED ' + e.stack); process.exit(1); });

/* every part runs in its own process with its own browser */
function runPart(p, o) {
  return new Promise(done => {
    const t0 = Date.now(),
      c = fork(__filename, ['--worker', p.name, JSON.stringify(o)], { stdio: ['ignore', 'inherit', 'inherit', 'ipc'] });
    const stop = +arg('limit', 0) && setTimeout(() => c.kill(), arg('limit') * 1000);
    let r = null;
    c.on('message', m => (r = m));
    c.on('exit', code => {
      clearTimeout(stop);
      done(Object.assign(r || { name: p.name, checks: 0, seen: 0, finds: {}, log: [], crash: 'stopped with code ' + code }, { sec: (Date.now() - t0) / 1000 }));
    });
  });
}
async function runAll(parts, o) {
  const todo = parts.slice(),
    keep = arg('keep') && path.resolve(arg('keep')),
    out = [];
  if (keep) fs.mkdirSync(keep, { recursive: true });
  await Promise.all(Array.from({ length: Math.min(4, require('os').cpus().length) }, async () => {
    while (todo.length) {
      const p = todo.shift(),
        f = keep && path.join(keep, p.name.replace(/ /g, '_') + '.json');
      if (f && fs.existsSync(f)) {
        out.push(JSON.parse(fs.readFileSync(f, 'utf8')));
        continue;
      }
      const r = await runPart(p, o);
      out.push(r);
      if (f && !(r.crash && /code null/.test(r.crash))) fs.writeFileSync(f, JSON.stringify(r));
      if (f) fs.appendFileSync(path.join(keep, 'times.txt'), `${r.sec.toFixed(0)} s ${r.name}, ${r.checks} checks, ${Object.keys(r.finds).length} findings${r.crash ? ', ' + r.crash : ''}\n`);
    }
  }));
  return parts.map(p => out.find(r => r.name === p.name));
}
async function main() {
  if (has('list')) return PARTS.forEach(p => console.log(p.name.padEnd(28) + p.what));
  const only = arg('only', '') && arg('only', '').split(','),
    parts = PARTS.filter(p => !only || only.some(x => p.name === x || p.name.startsWith(x + ' ')));
  if (!parts.length) throw Error('no such part; --list shows them');
  const known = JSON.parse(fs.readFileSync(path.join(DIR, 'known.json'), 'utf8')),
    res = await runAll(parts, O),
    crash = res.filter(r => r.crash);
  /* one list of findings, each with its first examples */
  const finds = {};
  res.forEach(r => Object.entries(r.finds).forEach(([id, f]) => {
    const x = (finds[id] = finds[id] || { id, part: r.name, n: 0, ex: [], on: [] });
    x.n += f.n;
    x.on = [...new Set(x.on.concat(f.on))];
    x.ex = x.ex.concat(f.ex).slice(0, +process.env.STRESS_EX || 5);
  }));
  const fresh = Object.values(finds).filter(f => !known[f.id]),
    old = Object.values(finds).filter(f => known[f.id]),
    /* chance = random games find it only now and then */
    fixed = O.quick ? [] : Object.keys(known).filter(id => !finds[id] && !known[id].chance && parts.some(p => p.name === known[id].part));
  if (!has('silent')) {
    res.forEach(r => console.log(`${r.crash ? 'BROKEN ' : ''}${r.name.padEnd(24)} ${String(r.checks).padStart(7)} checks, ${String(r.seen).padStart(4)} different things, ${Object.keys(r.finds).length} findings, ${r.sec.toFixed(0)} s${r.crash ? ': ' + r.crash : ''}`));
    old.forEach(f => console.log(`known (${known[f.id].sev}) ${f.id}: ${known[f.id].title}`));
  }
  if (O.report) require('./stress/report.cjs').write(O.report, { res, finds, known, fixed, file: O.file, options: O });
  fixed.forEach(id => console.log(`no longer happens: ${id} (${known[id].title}). Remove it from tools/stress/known.json.`));
  fresh.forEach(f => console.log(`NEW ${f.id} (${f.n}x)\n${f.ex.slice(0, has('verbose') ? 99 : 2).map(e => '    ' + e).join('\n')}`));
  let diff = '';
  if (arg('save')) fs.writeFileSync(arg('save'), JSON.stringify(res.map(r => [r.name, r.log])));
  if (arg('compare')) diff = await compare(arg('compare'), parts, res);
  const n = res.reduce((x, r) => x + r.checks, 0);
  if (crash.length || fresh.length || diff) {
    console.log(`FAILED ${[crash.length ? crash.length + ' parts broke off' : '', fresh.length ? fresh.length + ' new findings' : '', diff].filter(Boolean).join(', ')} (${n} checks)`);
    process.exit(1);
  }
  console.log(`OK ${n} checks, ${old.length} known findings, nothing new`);
}
/* same results as a stored run, or as another version of the page? */
async function compare(f, parts, res) {
  const old = /\.html?$/.test(f) ? (await runAll(parts, Object.assign({}, O, { file: path.resolve(f) }))).map(r => [r.name, r.log]) : JSON.parse(fs.readFileSync(f, 'utf8'));
  for (const r of res) {
    const o = old.find(x => x[0] === r.name);
    if (!o) continue;
    const i = r.log.findIndex((x, j) => x !== o[1][j]);
    if (i >= 0 || r.log.length !== o[1].length) return `different result in part ${r.name}: "${String(r.log[Math.max(0, i)]).slice(0, 300)}" instead of "${String(o[1][Math.max(0, i)]).slice(0, 300)}"`;
  }
  return '';
}

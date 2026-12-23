/* Writes the report of a run: report.md to read, findings.json for other programs.
   What is known about a finding (how bad it is, a short title, a suggestion) comes from known.json; new findings are listed first. */
const fs = require('fs'),
  path = require('path'),
  crypto = require('crypto');

const SEV = [
  ['critical', 'Critical', 'the tracker gives a wrong result without any hint, or a status or effect does not exist in it at all'],
  ['important', 'Important', 'the tracker mentions the rule but leaves the rest to the players, or it allows something that the rules forbid'],
  ['small', 'Small or ambiguous', 'rare, unclear in the official rules, or only a matter of convenience'],
];
const WHERE = {
  dice: 'compared with the reference for dice',
  story: 'played in a scripted game',
  actions: 'tried in the list of actions and ploys',
  weapon: 'compared with the reference for weapon rules',
  text: 'only the text on the datacard: it is decided on the table',
  '': 'no check yet',
};
/* "v30" when the page is the released one, otherwise its check sum */
function version(file) {
  const sum = crypto.createHash('sha256').update(fs.readFileSync(file)).digest('hex');
  try {
    const v = JSON.parse(fs.readFileSync(path.join(path.dirname(file), '..', 'version.json'), 'utf8'));
    return v.artifact_sha256 === sum ? v.tag : `${v.tag} with changes (${sum.slice(0, 8)})`;
  } catch (e) {
    return `${path.basename(file)} (${sum.slice(0, 8)})`;
  }
}
const cell = s => String(s).replace(/\|/g, '\\|').replace(/\s*\n\s*/g, ' ');
function table(head, rows) {
  return [`| ${head.join(' | ')} |`, `|${head.map(() => '---').join('|')}|`].concat(rows.map(r => `| ${r.map(cell).join(' | ')} |`)).join('\n');
}
/* x: {res: results of the parts, finds: findings by id, known, fixed: ids that no longer happen, file, options} */
function write(dir, x) {
  fs.mkdirSync(dir, { recursive: true });
  const list = Object.values(x.finds).map(f => Object.assign({ new: !x.known[f.id] }, x.known[f.id], f)),
    fresh = list.filter(f => f.new),
    rows = x.res.flatMap(r => r.rows || []),
    sum = k => x.res.reduce((n, r) => n + r[k], 0),
    v = version(x.file),
    day = new Date().toISOString().slice(0, 10),
    out = [
      '# Stress test of the Kill Team Tracker',
      `Version ${v}, ${day}: ${sum('checks').toLocaleString('en')} checks in ${x.res.length} parts. ${list.length} findings: ${SEV.map(([k, n]) => `${list.filter(f => f.sev === k).length} ${n.toLowerCase()}`).join(', ')}, ${fresh.length} new.`,
    ];
  const broken = x.res.filter(r => r.crash);
  if (broken.length) out.push('## Parts that broke off', broken.map(r => `- **${r.name}**: ${r.crash.split('\n')[0]}`).join('\n'));
  const show = l =>
    l.map(f => [`- **${f.title || f.id}**${f.title ? ` (\`${f.id}\`)` : ''}`, f.note && `  ${f.note}`, f.fix && `  Suggestion: ${f.fix}`, ...f.ex.slice(0, f.new ? 5 : 1).map(e => `  Example: ${e}`)].filter(Boolean).join('\n')).join('\n');
  if (fresh.length) out.push('## New, not sorted yet', 'Is the tracker wrong? Then add them to `known.json` (or fix the tracker). Is the test wrong? Then correct the reference.', show(fresh));
  SEV.forEach(([k, n, what]) => {
    const l = list.filter(f => f.sev === k);
    if (!l.length) return;
    out.push(`## ${n}: ${l.length}`, `That means: ${what}.`);
    [...new Set(l.map(f => f.area || 'Other'))].forEach(a => out.push(`### ${a}`, show(l.filter(f => (f.area || 'Other') === a))));
  });
  if (x.fixed.length) out.push('## No longer happens', x.fixed.map(id => `- ${x.known[id].title} (\`${id}\`): remove it from \`known.json\``).join('\n'));
  if (rows.length) {
    const groups = [...new Set(rows.map(r => r.group))];
    out.push('## Which official rules were checked, and how', table(['Rules of', 'Number', ...Object.keys(WHERE).filter(k => k)].concat('no check'), groups.map(g => {
      const l = rows.filter(r => r.group === g);
      return [g, l.length, ...Object.keys(WHERE).map(k => l.filter(r => r.where === k).length || '')];
    })), Object.entries(WHERE).filter(([k]) => k).map(([k, t]) => `- ${k}: ${t}`).join('\n'));
    const text = rows.filter(r => r.where === 'text');
    if (text.length) out.push('Rules of which only the text was looked at:', table(['Rules of', 'Rule', 'Why'], text.map(r => [r.group, r.rule, r.why])));
  }
  out.push('## Parts', table(['Part', 'Checks', 'Different things', 'Findings', 'Seconds'], x.res.map(r => [r.name, r.checks, r.seen, Object.keys(r.finds).length, r.sec.toFixed(0)])));
  fs.writeFileSync(path.join(dir, 'report.md'), out.join('\n\n') + '\n');
  fs.writeFileSync(
    path.join(dir, 'findings.json'),
    JSON.stringify({ version: v, date: day, options: x.options, checks: sum('checks'), findings: list, fixed: x.fixed, parts: x.res.map(r => ({ name: r.name, checks: r.checks, seen: r.seen, seconds: Math.round(r.sec), broken: r.crash })), rules: rows }, null, 1),
  );
}
module.exports = { write, SEV };

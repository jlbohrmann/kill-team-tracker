/* ui/loadouts: Weapon options of the operatives in the selection (table lo in src/teams), and does the kill team follow its selection rules? */
/* lo of an operative = the options of its datacard, one of them is selected: [[ranged weapons ...], [melee weapons ...]].
   "A + B" = both together; something that is not a weapon (Holy relic) is allowed too. Weapons in none of the options always belong to it.
   The choice is kept in the roster and copied to the operative: r.lo = ['Meltagun', 'Chainsword + Holy relic']. */
const loSplit = l => l.flatMap(x => x.split(' + '));
const loOf = (i, r) => (((TD[S.cfg.p[i].team] || { ops: [] }).ops.find(o => o.k === r.tpl) || {}).lo) || null;
/* what can still be chosen in the first (0) or second (1) place; the second place depends on the first */
function loChoices(lo, sel, n) {
  const uniq = l => [...new Set(l)];
  if (!n) return uniq(lo.flatMap(a => a[0]));
  return uniq(lo.filter(a => a[1] && (!sel || !sel[0] || a[0].includes(sel[0]))).flatMap(a => a[1]));
}
const loText = lo => 'Selected with the kill team: ' + lo.map(a => a.map(l => l.join(' or ')).join(' with ')).join('; or ') + '.';
const loTwo = lo => lo.some(a => a[1]);
/* is the choice complete and one of the options of the datacard? */
const loDone = (lo, sel) => !lo || (!!sel && lo.some(a => a[0].includes(sel[0]) && (!a[1] || a[1].includes(sel[1]))));
/* everything that this operative carries by its choice, [] = nothing chosen */
const loHas = r => loSplit((r.lo || []).filter(Boolean));
function loSet(i, j, n, v) {
  const r = S.cfg.p[i].roster[j],
    lo = r && loOf(i, r);
  if (!lo) return;
  const sel = (r.lo || []).slice();
  sel[n] = v || undefined;
  if (!n) {
    const b = loTwo(lo) ? loChoices(lo, sel, 1) : [];
    if (b.length === 1) sel[1] = v ? b[0] : undefined;
    else if (!b.includes(sel[1])) sel[1] = undefined;
  }
  r.lo = sel.map(x => x || '');
  if (!loHas(r).length) delete r.lo;
}
/* the weapons of the datacard that the operative has with its choice. Nothing chosen (older saved games) = all of them */
function loWeapons(t, o, L) {
  if (!t || !t.lo || !o || !loHas(o).length || !loDone(t.lo, o.lo)) return L;
  const all = loSplit(t.lo.flat(2)),
    has = loHas(o);
  return L.filter(w => !all.includes(wpBase(w[0])) || has.includes(wpBase(w[0])));
}
/* the choices below the list of operatives */
function loHtml(i) {
  const p = S.cfg.p[i],
    L = p.roster.map((r, j) => [r, j, loOf(i, r)]).filter(x => x[2]);
  if (!L.length) return '';
  const sel = (r, j, lo, n) => {
    const c = loChoices(lo, r.lo, n),
      v = (r.lo || [])[n] || '';
    return `<select data-f="lo" data-i="${i}" data-j="${j}" data-n="${n}" aria-label="${esc(r.name)}: ${n ? 'second' : 'first'} weapon" ${v ? '' : 'style="border-color:var(--redt)"'}><option value="">Select…</option>${c.map(x => `<option ${x === v ? 'selected' : ''}>${esc(x)}</option>`).join('')}</select>`;
  };
  return `<h3>Weapons${ib('su|lo', 'How to select weapons')}</h3><div class="los">${L.map(
    ([r, j, lo]) => `<div class="lo"><b>${esc(r.name)}</b><span class="row">${sel(r, j, lo, 0)}${loTwo(lo) ? sel(r, j, lo, 1) : ''}</span></div>`,
  ).join('')}</div>`;
}
/* Teams that can take a ploy for 0CP instead of an operative (ploy0 in src/teams): the names in p.free0 */
const p0Of = i => (TD[S.cfg.p[i].team] || {}).ploy0 || null;
const free0 = i => (p0Of(i) && S.cfg.p[i].free0) || [];
function p0Html(i) {
  const P = p0Of(i),
    td = TD[S.cfg.p[i].team];
  if (!P) return '';
  const f = free0(i),
    o = td.ops.find(x => x.k === P.tpl);
  return `<h3>Ploys for 0CP instead of ${P.t ? 'operatives' : esc(o.n) + 's'} <span class="sm mut">(${f.length}/${P.max})</span></h3><p class="hint">Each selected ploy takes the place of ${P.t || `one of the ${td.min[P.tpl]} ${esc(o.n)}s`} and costs 0CP for the whole battle.</p><div class="acts p0">${td.ploys
    .map(([n]) => `<span class="pw"><button data-a="p0" data-i="${i}" data-k="${esc(n)}" class="${f.includes(n) ? 'sel' : ''}" ${!f.includes(n) && (f.length >= P.max || nFull(i)) ? 'disabled' : ''}>${esc(n)}${f.includes(n) ? '<i>✓ 0CP</i>' : ''}</button>${ib(`tp|${S.cfg.p[i].team}|${n}`, n + ' explain')}</span>`)
    .join('')}</div>`;
}
function p0Tap(i, n) {
  const p = S.cfg.p[i],
    f = free0(i);
  p.free0 = f.includes(n) ? f.filter(x => x !== n) : nFull(i) || f.length >= p0Of(i).max ? f : f.concat(n);
}
/* how many places of the kill team are taken. half in src/teams = keys of operatives that count as half a selection each, cnt = { key: number } for other numbers */
const selCnt = (i, k) => {
  const td = TD[S.cfg.p[i].team] || {};
  return (td.cnt || {})[k] || ((td.half || []).includes(k) ? 0.5 : 1);
};
const nSel = i => sum(S.cfg.p[i].roster.map(r => selCnt(i, r.tpl))) + free0(i).length;
/* no place left for this operative */
const nNoFit = (i, k) => nCap(i) != null && nSel(i) + selCnt(i, k) > nCap(i);
/* What breaks the selection rules: [text, 1 = only because something is still missing]. A hint, the game can start all the same.
   Alongside a Nemesis the player chooses who is left out, even the leader and operatives that are always included. */
function loLegal(i) {
  const p = S.cfg.p[i],
    td = TD[p.team],
    w = [];
  if (!td || !p.roster.length) return w;
  const own = nem() && nemOn(i),
    cap = nem() ? nCap(i) : td.size,
    tot = nSel(i),
    num = k => p.roster.filter(r => r.tpl === k).length,
    ld = sum(td.ops.filter(o => o.lead).map(o => num(o.k)));
  if (cap && tot !== cap) w.push([SSL.size(tot, cap, own && NSZN[nemGet(i).sz], td.half || td.cnt), tot < cap]);
  /* leadFree: a team without a required leader;   grp: groups of operatives [[keys], number, text] */
  if (ld > 1 || (!ld && !own && !td.leadFree)) w.push([SSL.lead(ld), !ld]);
  if (!own) td.ops.filter(o => o.must && !num(o.k)).forEach(o => w.push([SSL.must(o.n), 1]));
  td.ops.forEach(o => {
    const max = o.lead ? 99 : o.multi ? (o.multi > 1 ? o.multi : 99) : o.slots || 1;
    if (num(o.k) > max) w.push([SSL.maxOp(o.n, num(o.k), max), 0]);
  });
  if (!own)
    Object.entries(td.min || {}).forEach(([k, n]) => {
      const need = n - (td.ploy0 && td.ploy0.tpl === k ? free0(i).length : 0);
      if (num(k) < need) w.push([SSL.minOp(td.ops.find(o => o.k === k).n, num(k), need), 1]);
    });
  (td.grp || []).forEach(([l, n, t]) => sum(l.map(num)) > n && w.push([t, 0]));
  if (td.legal) w.push(...td.legal(p.roster, own, i));
  const x = p.roster.filter(r => !td.ops.some(o => o.k === r.tpl));
  if (x.length) w.push([SSL.noOp(x.map(r => r.name).join(', ')), 0]);
  /* options that the whole kill team can only have so many times */
  td.ops
    .filter(o => o.loMax)
    .forEach(o =>
      o.loMax.forEach(([l, n, t]) => {
        if (p.roster.filter(r => r.tpl === o.k && loHas(r).some(y => l.includes(y))).length > n) w.push([SSL.loMax(t), 0]);
      }),
    );
  const miss = p.roster.filter(r => !loDone(loOf(i, r), r.lo));
  if (miss.length) w.push([SSL.loMiss(miss.map(r => r.name).join(', ')), 1]);
  return w;
}
/* the note in the selection itself: what is wrong at once, what is missing as soon as the kill team is complete */
function legalHtml(i) {
  const td = TD[S.cfg.p[i].team],
    L = loLegal(i),
    cap = nem() ? nCap(i) : td && td.size,
    full = cap && nSel(i) >= cap,
    l = L.filter(x => full || !x[1]);
  if (l.length) return `<div class="box legal" role="status"><p><b>Not a legal kill team</b></p><ul class="sm rl">${l.map(x => `<li>${esc(x[0])}</li>`).join('')}</ul></div>`;
  return full ? '<p class="sm" style="color:var(--ok)">✓ This selection follows the team rules.</p>' : '';
}

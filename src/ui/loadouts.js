/* ui/loadouts: Weapon options of the operatives in the selection (table lo in src/teams), and does the kill team follow its selection rules? */
/* lo of an operative = the options of its datacard, one of them is selected: [[ranged weapons ...], [melee weapons ...]].
   "A + B" = both together; something that is not a weapon (Holy relic) is allowed too. Weapons in none of the options always belong to it.
   The choice is kept in the roster and copied to the operative: r.lo = ['Meltagun', 'Chainsword + Holy relic']. */
const loSplit = l => l.flatMap(x => x.split(' + '));
const loOf = (i, r) => (((TD[S.cfg.p[i].team] || { ops: [] }).ops.find(o => o.k === r.tpl) || {}).lo) || null;
/* all combinations that the datacard allows: [[first weapon, second weapon or nothing], ..] */
const loPairs = lo => lo.flatMap(([a, b]) => a.flatMap(x => (b ? b.map(y => [x, y]) : [[x]])));
/* 'R' ranged, 'M' melee, 'RM' both (two weapons, or one weapon with both profiles), '' = not a weapon */
const loKind = (wp, v) => {
  const l = loSplit([v]);
  return ['R', 'M'].filter(x => wp.some(w => w[1] === x && l.includes(wpBase(w[0])))).join('');
};
const LOK = { R: 'Ranged', M: 'Melee', RM: 'Ranged + melee', '': 'Other' };
const loText = lo => 'Selected with the kill team: ' + lo.map(a => a.map(l => l.join(' or ')).join(' with ')).join('; or ') + '.';
/* is the choice complete and one of the options of the datacard? */
const loDone = (lo, sel) => !lo || (!!sel && loPairs(lo).some(q => q[0] === sel[0] && (q[1] || '') === (sel[1] || '')));
/* everything that this operative carries by its choice, [] = nothing chosen */
const loHas = r => loSplit((r.lo || []).filter(Boolean));
/* The buttons for these combinations P: L = [{g: group, n: place 0 or 1, 'b' = both, v: value, q: the combination if the button decides everything}], fix = [group, weapon that always belongs to it].
   When each first weapon goes with only one second weapon (or tied is set), one button selects both. */
function loGroups(wp, P, tied) {
  const uniq = l => [...new Set(l)],
    two = P.some(q => q[1]),
    same = two ? [0, 1].find(n => uniq(P.map(q => q[n] || '')).length === 1) : undefined,
    kind = v => loKind(wp, v),
    ord = l => Object.keys(LOK).flatMap(g => l.filter(b => b.g === g));
  if (same != null && P.length > 1) return { L: ord(P.map(q => ({ g: kind(q[1 - same]), n: 1 - same, v: q[1 - same], q }))), fix: [kind(P[0][same]), P[0][same]] };
  if (two && (tied || uniq(P.map(q => q[0])).length === P.length)) return { L: ord(P.map(q => ({ g: kind(q.join(' + ')), n: 'b', v: q.join('|'), q }))) };
  /* the second place is the one for melee, also when the weapon can shoot too (brazier of holy fire) */
  return { L: ord([0, 1].flatMap(n => uniq(P.map(q => q[n]).filter(Boolean)).map(v => ({ g: n && /M/.test(kind(v)) ? 'M' : kind(v), n, v })))) };
}
/* the choice after a tap on v in the place n. The other weapon stays if it fits; if only one fits, it follows. A second tap takes the weapon back */
function loPick(P, sel, n, v) {
  let s = [0, 1].map(x => (sel && sel[x]) || '');
  if (n === 'b') s = s.filter(Boolean).join('|') === v ? [] : v.split('|');
  else if (s[n] === v) {
    s[n] = '';
    if (P.every(q => (q[1 - n] || '') === s[1 - n])) s = [];
  } else {
    const l = [...new Set(P.filter(q => q[n] === v).map(q => q[1 - n] || ''))];
    s[n] = v;
    if (!l.includes(s[1 - n])) s[1 - n] = l.length === 1 ? l[0] : '';
  }
  return s[1] ? s : s[0] ? [s[0]] : [];
}
function loSet(i, j, n, v) {
  const r = S.cfg.p[i].roster[j],
    lo = r && loOf(i, r);
  if (!lo) return;
  const s = loPick(loPairs(lo), r.lo, n === 'b' ? n : +n, v);
  if (s.length) r.lo = s;
  else delete r.lo;
}
/* One operative with its weapon buttons. on(b) = selected, fit(b) = goes with what is selected, at(b) = data of the button, tag(b) = small addition */
function loBox(name, wp, G, miss, on, fit, at, tag) {
  const part = b =>
      b.g === 'RM' && /[|+]/.test(b.v)
        ? b.v.split(/ \+ |\|/).map(x => `<span class="lop">${LOK[loKind(wp, x)] === 'Other' ? '' : `<small>${LOK[loKind(wp, x)]}</small> `}${esc(x)}</span>`).join('')
        : esc(b.v),
    row = g => {
      const l = G.L.filter(b => b.g === g),
        f = G.fix && G.fix[0] === g ? G.fix[1] : '';
      return l.length || f
        ? `<div class="lgr"><span class="lok">${LOK[g]}</span>${f ? `<span class="lof">${esc(f)}</span>` : ''}${l.length ? `<div class="wr">${l.map(b => `<button type="button" ${at(b)} class="${on(b) ? 'on' : fit(b) ? '' : 'nofit'}" aria-pressed="${on(b)}">${part(b)}${tag ? tag(b) : ''}</button>`).join('')}</div>` : ''}</div>`
        : '';
    };
  return `<div class="lo" role="group" aria-label="Weapons of ${esc(name)}"><b>${esc(name)}${miss ? ' <span class="sm lomiss">select weapons</span>' : ''}</b>${Object.keys(LOK).map(row).join('')}</div>`;
}
/* the weapons of the datacard that the operative has with its choice. Nothing chosen (older saved games) = all of them */
function loWeapons(t, o, L) {
  if (!t || !t.lo || !o || !loHas(o).length || !loDone(t.lo, o.lo)) return L;
  const all = loSplit(t.lo.flat(2)),
    has = loHas(o);
  return L.filter(w => !all.includes(wpBase(w[0])) || has.includes(wpBase(w[0])));
}
/* the datacard of an operative in the game: with the weapons that were selected, without the sentence about the options */
const loTpl = (t, o) => (t && t.lo && loHas(o).length && loDone(t.lo, o.lo) ? Object.assign({}, t, { wp: loWeapons(t, o, t.wp), lo: null }) : t);
/* the choices below the list of operatives */
function loHtml(i) {
  const p = S.cfg.p[i],
    L = p.roster.map((r, j) => [r, j, loOf(i, r)]).filter(x => x[2]);
  if (!L.length) return '';
  return `<h3>Weapons${ib('su|lo', 'How to select weapons')}</h3><div class="los lob">${L.map(([r, j, lo]) => {
    const P = loPairs(lo),
      wp = TD[p.team].ops.find(o => o.k === r.tpl).wp,
      s = [0, 1].map(n => (r.lo || [])[n] || ''),
      on = b => (b.n === 'b' ? s.filter(Boolean).join('|') === b.v : s[b.n] === b.v),
      fit = b => b.q || !s[1 - b.n] || P.some(q => q[b.n] === b.v && q[1 - b.n] === s[1 - b.n]);
    return loBox(r.name, wp, loGroups(wp, P), !loDone(lo, r.lo), on, fit, b => `data-a="lo" data-i="${i}" data-j="${j}" data-n="${b.n}" data-v="${esc(b.v)}"`);
  }).join('')}</div>`;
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
/* number of selections of the kill team (sizeF: it depends on what was selected) */
const tdSize = i => {
  const td = TD[S.cfg.p[i].team];
  return td ? (td.sizeF ? td.sizeF(i) : td.size) : 0;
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
    cap = nem() ? nCap(i) : tdSize(i),
    tot = nSel(i),
    num = k => p.roster.filter(r => r.tpl === k).length,
    ld = sum(td.ops.filter(o => o.lead).map(o => num(o.k)));
  if (cap && tot !== cap) w.push([SSL.size(tot, cap, own && NSZN[nemGet(i).sz], td.half || td.cnt), tot < cap]);
  /* leadFree: a team without a required leader;   grp: groups of operatives [[keys], number, text] */
  if (ld > 1 || (!ld && !own && !td.leadFree)) w.push([SSL.lead(ld), !ld]);
  if (!own) td.ops.filter(o => o.must && !num(o.k)).forEach(o => w.push([SSL.must(o.n), 1]));
  td.ops.forEach(o => {
    const max = o.lead ? 99 : o.multi ? (o.multi > 1 ? o.multi : 99) : o.slots || 1;
    if (o.noSel && num(o.k)) w.push([`${o.n}: cannot be selected, only in the battle`, 0]);
    else if (num(o.k) > max) w.push([SSL.maxOp(o.n, num(o.k), max), 0]);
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
  (td.loMax || []).forEach(([l, n, t]) => p.roster.filter(r => td.ops.some(o => o.k === r.tpl) && loHas(r).some(y => l.includes(y))).length > n && w.push([SSL.loMax(t), 0]));
  const miss = p.roster.filter(r => !loDone(loOf(i, r), r.lo));
  if (miss.length) w.push([SSL.loMiss(miss.map(r => r.name).join(', ')), 1]);
  return w;
}
/* the note in the selection itself: what is wrong at once, what is missing as soon as the kill team is complete */
function legalHtml(i) {
  const td = TD[S.cfg.p[i].team],
    L = loLegal(i),
    cap = nem() ? nCap(i) : tdSize(i),
    full = cap && nSel(i) >= cap,
    l = L.filter(x => full || !x[1]);
  if (l.length) return `<div class="box legal" role="status"><p><b>Not a legal kill team</b></p><ul class="sm rl">${l.map(x => `<li>${esc(x[0])}</li>`).join('')}</ul></div>`;
  return full ? '<p class="sm" style="color:var(--ok)">✓ This selection follows the team rules.</p>' : '';
}

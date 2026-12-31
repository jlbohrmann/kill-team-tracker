/* ui/team-list: List of the kill teams in the setup: teams by faction, filter, favourites, labels Classified and Legacy */
/* Built from the registry: teams with stored data as rows under their faction, all others in a fold below. Once a team is chosen the list folds up to one row.
   New teams (also from KTX) appear by themselves; the labels come from CLASSIFIED (data/sources), the favourites from FAVS (core/state). */
const archChips = t => `<span class="arcs">${t.arch.map(a => `<span class="chip arc">${esc(a)}</span>`).join('')}</span>`;
/* '' for teams that are not official */
const clsOf = k => (CLASSIFIED.includes(k) ? 'Classified' : TEAM[k] && SOURCES[k] ? 'Legacy' : '');
const clsLab = c => `<span class="cls${c === 'Legacy' ? ' leg' : ''}">${c}</span>`;
const clsChip = k => (clsOf(k) ? clsLab(clsOf(k)) : '');
/* the label in a line of its own below the name (Herbert, 30 Dec 2026) */
const clsLine = k => (clsOf(k) ? `<span class="cln">${clsChip(k)}</span>` : '');
const clsInfo = () =>
  `<p>${clsLab('Classified')} Allowed in every tournament, also in those with the Classified format. Games Workshop recommends this format for events where a ticket to the World Championships can be won.</p><p>${clsLab('Legacy')} No longer on the Classified list. These teams still get rules updates, and tournaments without the Classified format can allow them.</p><p class="hint">Games Workshop changes the list from time to time, for example when new teams are released.</p><p class="hint">The buttons above the list show only the teams with this label, or only your favourites (☆ beside a team). A second tap shows all teams again.</p>`;
/* Filter of the list: one label, the favourites, or both together. Kept in OPEN (tutorial/chapters), so it goes away with a new game */
const TFIL = ['Classified', 'Legacy', 'fav'];
const tfOn = f => OPEN.has('tf-' + f);
function tfTap(f) {
  const on = tfOn(f);
  if (f !== 'fav') TFIL.slice(0, 2).forEach(x => OPEN.delete('tf-' + x));
  OPEN[on ? 'delete' : 'add']('tf-' + f);
}
const tfFits = k => (!tfOn('fav') || FAVS.includes(k)) && TFIL.slice(0, 2).every(c => !tfOn(c) || clsOf(k) === c);
const tfBtn = f => `<button type="button" class="tff${f === 'Legacy' ? ' leg' : f === 'fav' ? ' fav' : ''}${tfOn(f) ? ' on' : ''}" data-a="tfil" data-v="${f}" aria-pressed="${tfOn(f)}">${f === 'fav' ? '★ Favourites' : f}</button>`;
function teamSel(i) {
  const p = S.cfg.p[i],
    key = 'tl-' + i,
    any = TFIL.some(tfOn),
    by = has => TEAMS.map(([g, l]) => [g, l.filter(x => !!TD[x[1]] === has && tfFits(x[1]))]).filter(x => x[1].length),
    A = by(true),
    B = by(false);
  const row = ([n, k]) => {
      const t = TD[k],
        on = p.team === k,
        fav = FAVS.includes(k),
        info = t ? (t.size ? [`${t.size} ${t.half ? 'selections' : 'operatives'}`] : []).concat(t.arch).join(' · ') : '',
        d = `data-i="${i}" data-k="${k}"`;
      return `<div class="tlw"><button class="tlr${on ? ' on' : ''}" data-a="pickteam" ${d} aria-pressed="${on}"><span class="tln">${esc(n)}${clsLine(k)}${info ? `<small>${esc(info)}</small>` : ''}</span></button>${k === 'custom' ? '' : `<button class="tlf${fav ? ' on' : ''}" data-a="fav" ${d} aria-pressed="${fav}" aria-label="Favourite: ${esc(n)}">${fav ? '★' : '☆'}</button>`}${t ? ib('su|tm|' + k, 'About ' + n) : ''}</div>`;
    },
    grp = l => l.map(([g, m]) => `<h4>${esc(g)}</h4><div class="tlg">${m.map(row).join('')}</div>`).join(''),
    oth = B.length ? 'Other teams (you enter the operatives yourself)' : 'A team of your own (you enter the operatives yourself)',
    none = !A.length && !B.length;
  /* favourites without stored data stand in the open: there are only a few of them */
  const other = tfOn('fav')
    ? B.length ? `<div class="tlo"><p class="sm mut">${oth}</p>${grp(B)}</div>` : ''
    : B.length || !any ? `<details class="fold tlo" data-k="tlo-${i}" ${OPEN.has('tlo-' + i) ? 'open' : ''}><summary>${oth}</summary>${grp(B)}${any ? '' : `<h4>Not listed</h4><div class="tlg">${row(['Other / custom team', 'custom'])}</div>`}</details>` : '';
  const list = `<div class="tlk" role="group" aria-label="Show only">${TFIL.map(tfBtn).join('')}${ib('su|cls', 'Explain Classified and Legacy')}</div>${none ? `<p class="hint">${FAVS.length ? 'No team fits this filter.' : 'No favourites yet. Tap ☆ beside a team in the full list.'}</p>` : ''}${grp(A)}${other}`;
  if (!p.team) return `<div class="tl"><div class="tlh">Kill Team</div>${list}</div>`;
  return `<details class="tl pks" data-k="${key}" ${OPEN.has(key) ? 'open' : ''}><summary><span class="tlh">Kill Team</span><b>${esc(TEAM[p.team] || 'Other / custom team')}${p.team === 'custom' ? '' : ib('su|team|' + i, 'About ' + TEAM[p.team])}${clsLine(p.team)}</b><span class="tlx">Change</span></summary>${list}</details>${(TD[p.team] || { arch: [] }).arch.length ? `<div class="tla"><span class="tlh">Archetypes</span>${archChips(TD[p.team])}</div>` : ''}`;
}

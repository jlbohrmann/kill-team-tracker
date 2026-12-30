/* ui/team-list: List of the kill teams in the setup: favourites, teams by faction, labels Classified and Legacy */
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
  `<p>${clsLab('Classified')} Allowed in every tournament, also in those with the Classified format. Games Workshop recommends this format for events where a ticket to the World Championships can be won.</p><p>${clsLab('Legacy')} No longer on the Classified list. These teams still get rules updates, and tournaments without the Classified format can allow them.</p><p class="hint">Games Workshop changes the list from time to time, for example when new teams are released.</p>`;
function teamSel(i) {
  const p = S.cfg.p[i],
    key = 'tl-' + i,
    by = has => TEAMS.map(([g, l]) => [g, l.filter(x => !!TD[x[1]] === has)]).filter(x => x[1].length),
    favs = TEAMS.flatMap(x => x[1]).filter(x => FAVS.includes(x[1])).sort((a, b) => a[0].localeCompare(b[0]));
  /* f = row in the group of the favourites, where a team stands a second time */
  const row = ([n, k], f) => {
      const t = TD[k],
        on = p.team === k,
        fav = FAVS.includes(k),
        info = t ? (t.size ? [`${t.size} ${t.half ? 'selections' : 'operatives'}`] : []).concat(t.arch).join(' · ') : '',
        d = `data-i="${i}" data-k="${k}"${f ? ' data-g="fav"' : ''}`;
      return `<div class="tlw"><button class="tlr${on ? ' on' : ''}" data-a="pickteam" ${d} aria-pressed="${on}"><span class="tln">${esc(n)}${clsLine(k)}${info ? `<small>${esc(info)}</small>` : ''}</span></button>${k === 'custom' ? '' : `<button class="tlf${fav ? ' on' : ''}" data-a="fav" ${d} aria-pressed="${fav}" aria-label="Favourite: ${esc(n)}">${fav ? '★' : '☆'}</button>`}</div>`;
    },
    grp = l => l.map(([g, m]) => `<h4>${esc(g)}</h4><div class="tlg">${m.map(x => row(x)).join('')}</div>`).join('');
  const list = `<div class="tlk">${clsLab('Classified')}${clsLab('Legacy')}${ib('su|cls', 'Explain Classified and Legacy')}${favs.length ? '' : '<span class="hint">Tap ☆ to put a team at the top.</span>'}</div>${favs.length ? `<h4>Favourites</h4><div class="tlg fav">${favs.map(x => row(x, 1)).join('')}</div>` : ''}${grp(by(true))}<details class="fold tlo" data-k="tlo-${i}" ${OPEN.has('tlo-' + i) ? 'open' : ''}><summary>Other teams (you enter the operatives yourself)</summary>${grp(by(false))}<h4>Not listed</h4><div class="tlg">${row(['Other / custom team', 'custom'])}</div></details>`;
  if (!p.team) return `<div class="tl"><div class="tlh">Kill Team</div>${list}</div>`;
  return `<details class="tl" data-k="${key}" ${OPEN.has(key) ? 'open' : ''}><summary><span class="tlh">Kill Team</span><b>${esc(TEAM[p.team] || 'Other / custom team')}${p.team === 'custom' ? '' : ib('su|team|' + i, 'About ' + TEAM[p.team])}${clsLine(p.team)}</b><span class="tlx">Change</span></summary>${list}</details>${(TD[p.team] || { arch: [] }).arch.length ? `<div class="tla"><span class="tlh">Archetypes</span>${archChips(TD[p.team])}</div>` : ''}`;
}

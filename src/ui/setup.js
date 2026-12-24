/* ui/setup: Setup screen and master render */
/* ================= SETUP ================= */
/* Kill team list, built from the registry: teams with stored data as rows under their faction, all others in one drop-down.
   Once a team is chosen the list folds up to one row. New teams (also from KTX) appear by themselves. */
function teamSel(i) {
  const p = S.cfg.p[i],
    key = 'tl-' + i,
    by = has => TEAMS.map(([g, l]) => [g, l.filter(x => !!TD[x[1]] === has)]).filter(x => x[1].length);
  const row = ([n, k]) =>
    `<button class="tlr${p.team === k ? ' on' : ''}" data-a="pickteam" data-i="${i}" data-k="${k}" aria-pressed="${p.team === k}"><span class="tln">${esc(n)}</span>${TD[k].size ? `<span class="tlx">${TD[k].size} operatives</span>` : ''}</button>`;
  const list = `${by(true)
    .map(([g, l]) => `<h4>${esc(g)}</h4><div class="tlg">${l.map(row).join('')}</div>`)
    .join('')}<label class="f">Team not in the list (you enter its operatives yourself)<select data-f="team" data-i="${i}"><option value="">Select…</option>${by(false)
    .map(([g, l]) => `<optgroup label="${esc(g)}">${l.map(([n, k]) => `<option value="${k}" ${p.team === k ? 'selected' : ''}>${esc(n)}</option>`).join('')}</optgroup>`)
    .join('')}<option value="custom" ${p.team === 'custom' ? 'selected' : ''}>Other / custom team</option></select></label>`;
  if (!p.team) return `<div class="tl"><div class="tlh">Kill Team</div>${list}</div>`;
  return `<details class="tl" data-k="${key}" ${OPEN.has(key) ? 'open' : ''}><summary><span class="tlh">Kill Team</span><b>${esc(TEAM[p.team] || 'Other / custom team')}${p.team === 'custom' ? '' : ib('su|team|' + i, 'About ' + TEAM[p.team])}</b><span class="tlx">Change</span></summary>${list}</details>`;
}
function tacSel(i) {
  const p = S.cfg.p[i],
    T = PK().tac;
  if (!T) return '';
  const opts = ARCH.map(
    a =>
      `<optgroup label="${a}">${(T[a] || []).map(t => `<option value="${esc(t[0])}" ${p.tac === t[0] ? 'selected' : ''}>${esc(t[0])}</option>`).join('')}</optgroup>`,
  ).join('');
  return `<label class="f">Tac Op (hidden)<span class="selib"><select data-f="tac" data-i="${i}"><option value="">Decide later</option>${opts}<option value="__c" ${p.tac === '__c' ? 'selected' : ''}>Custom name…</option></select>${p.tac && p.tac !== '__c' ? ib(opKey(p.tac), p.tac + ' reveal') : ib('g|tac', 'Explain Tac Op')}</span></label>${p.tac === '__c' ? `<label class="f">Tac Op name<input data-f="tacCustom" data-i="${i}" value="${esc(p.tacCustom)}"></label>` : ''}`;
}
function rosterHtml(i) {
  const p = S.cfg.p[i];
  const own = !TD[p.team],
    key = 'rn-' + i,
    list = `<div class="ros">${p.roster.map((r, j) => `<div class="r"><input data-f="rn" data-i="${i}" data-j="${j}" value="${esc(r.name)}" placeholder="Name" aria-label="Name"><input type="number" min="1" max="40" data-f="rw" data-i="${i}" data-j="${j}" value="${r.w}" aria-label="Wounds"><input type="number" min="1" max="4" data-f="ra" data-i="${i}" data-j="${j}" value="${r.apl}" aria-label="APL"><button data-a="rdel" data-i="${i}" data-j="${j}" aria-label="Remove">✕</button></div>`).join('')}</div>
 <p class="hint">Columns: name · wounds · APL.${own ? ` Stats are on the ${p.team && p.team !== 'custom' ? lnk('kill-teams/' + p.team, 'team page') : 'team page'}.` : ''} Rosters are remembered per team on this device.</p>
 <div class="row"><button data-a="radd" data-i="${i}" ${nFull(i) ? 'disabled' : ''}>+ Operative</button></div>`;
  return `<h3>Operatives${own ? '' : ib('su|sel|' + i, 'How to select operatives')} <span class="sm mut">(${p.roster.length}${nCap(i) != null ? ' of ' + nCap(i) : ''})</span></h3>${tdRoster(i)}${own ? list : p.roster.length ? `<details class="sm fold" data-k="${key}" ${OPEN.has(key) ? 'open' : ''}><summary>Change names or wounds</summary>${list}</details>` : ''}`;
}
function eqCount(q) {
  const k = Object.keys(q).filter(x => q[x]);
  return k.filter(x => !['smoke', 'stun', 'frag', 'krak'].includes(x)).length + (q.smoke || q.stun ? 1 : 0) + (q.frag || q.krak ? 1 : 0);
}
function equipHtml(i) {
  const p = S.cfg.p[i];
  const n = eqCount(p.equip);
  return `<h3>Universal equipment${ib('eq|gen', 'Explain equipment')} <span class="sm ${n > 4 ? '' : 'mut'}" style="${n > 4 ? 'color:var(--redt)' : ''}">(${n}/4)</span></h3><div class="eq">${EQUIP.map(e => `<label title="${esc(e[3])}"><input type="checkbox" data-f="eq" data-i="${i}" data-k="${e[0]}" ${p.equip[e[0]] ? 'checked' : ''}><span class="eqn">${esc(e[1])}</span>${ib('eq|' + e[0], e[1] + ' reveal')}</label>`).join('')}</div>`;
}
/* mid = html between the team and its operatives (the Nemesis) */
function playerBox(i, mid) {
  const p = S.cfg.p[i];
  return `<div class="pbox" style="--c:${col(i)}"><div class="fg"><label class="f">Name<input data-f="name" data-i="${i}" value="${esc(p.name)}"></label>${pve() ? '' : tacSel(i)}</div>${teamSel(i)}${p.team === 'custom' ? `<label class="f">Team name<input data-f="custom" data-i="${i}" value="${esc(p.custom)}"></label>` : ''}${ctSel(i)}
 ${mid || ''}${rosterHtml(i)}${equipHtml(i)}${tdEquip(i)}</div>`;
}
/* takes back one of the n selected operatives of a kind */
const minusBtn = (n, d, nm) => (n ? `<button class="mns" ${d} data-d="1" aria-label="Remove one ${esc(nm)}">− ${n}</button>` : '');
function npoBox() {
  const C = S.cfg;
  const tot = sum(C.npo.map(n => NPOC[n.card][4]));
  const cap = MISSIONS[C.mission][1];
  return `<div class="pbox" style="--c:var(--npo)"><div class="fg"><label class="f">Mission<select data-f="mission">${Object.entries(
    MISSIONS,
  )
    .map(([k, m]) => `<option value="${k}" ${C.mission === k ? 'selected' : ''}>${m[0]}</option>`)
    .join('')}</select></label></div>
 <p class="sm">${esc(MISSIONS[C.mission][2])}</p><h3>NPOs${ib('su|npo', 'How to select NPOs')} <span class="sm" style="color:${tot > cap ? 'var(--redt)' : 'var(--mut)'}">${tot}/${cap} wounds</span></h3>
 <div class="nadds">${Object.entries(NPOC)
   .map(([k, c]) => {
     const n = C.npo.filter(x => x.card === k).length;
     return `<div class="nadd ${n ? 'on' : ''}"><div class="nn"><b>${esc(c[0])}</b>${ib('dcn|' + k, 'Datacard of ' + c[0])}</div><div class="ns">${c[4]} wounds</div><div class="nc"><button data-a="nadd" data-d="1" data-k="${k}" aria-label="Remove one ${esc(c[0])}" ${n ? '' : 'disabled'}>−</button><b>${n}</b><button data-a="nadd" data-k="${k}" aria-label="Add one ${esc(c[0])}">+</button></div></div>`;
   })
   .join('')}</div>${npoNames(C.npo.map(n => [n.name, NPOC[n.card][0]]), 'data-f="nn"')}</div>`;
}
/* own names for single NPOs, folded because hardly anybody needs them. l = [[name, type], ..] */
const npoNames = (l, f) =>
  l.length
    ? `<details class="sm fold" data-k="nnm" ${OPEN.has('nnm') ? 'open' : ''}><summary>Change names</summary><div class="fg">${l.map(([n, t], j) => `<label class="f">${esc(t)}<input ${f} data-j="${j}" value="${esc(n)}" placeholder="Own name (optional)"></label>`).join('')}</div></details>`
    : '';
/* killzone choice, only shown when more than one killzone is switched on */
function kzSel() {
  const l = Object.entries(KZ);
  if (l.length < 2) return '';
  return `<label class="f">Killzone<select data-f="kz">${l
    .map(([k, z]) => `<option value="${k}" ${S.cfg.kz === k ? 'selected' : ''}>${z.n}${KZ3D.includes(k) ? ' (3D)' : ''}</option>`)
    .join('')}</select></label>`;
}
function layoutSel() {
  const C = S.cfg;
  const pk = ML(C.mode) === 'pvp' ? C.pack : '',
    own = nLayId(); // a mission of the Nemesis Dossier is only played on its own map
  const sl = laySlots(C.kz).filter(
    x => x[2] === pk || (pk === 'prelim' && !!PKS[x[2]]) || x[2] === 'eigen' || (x[2] === 'nem' && nem() && (x[0] === own || !hasLay(own))) || C.layout === x[0],
  );
  return `<label class="f">Layout<span class="selib"><select data-f="layout">${hasLay(own) ? '' : `<option value="">${defLayId() ? 'Default: ' + layName(defLayId()) : 'No map'}</option>`}${sl.map(x => `<option value="${x[0]}" ${C.layout === x[0] ? 'selected' : ''}${isPre(x[0]) ? ' style="font-style:italic"' : ''}>${esc(x[1])}${isPre(x[0]) ? ' – preliminary map' : layTag(x[0])}</option>`).join('')}</select>${nem() ? '' : ib('su|map', 'About the maps')}</span></label>`;
}
function layoutNote() {
  const C = S.cfg;
  const pk = ML(C.mode) === 'pvp' ? C.pack : '';
  const n = (LAYMAP[pk] && LAYMAP[pk][C.kz]) || 0;
  let h = n
    ? `<p class="hint">${esc(PACKS[pk].n)} contains ${n} maps for ${esc(KZ[C.kz].n)}.`
    : `<p class="hint">${pk && LAYMAP[pk] ? esc(PACKS[pk].n) + ' contains no maps for ' + esc(KZ[C.kz].n) + '.' : 'This pack has no Approved Ops maps.'}`;
  const free = C.kz === 'generic' || C.kz === 'octarius';
  if (n && pk !== 'ao24')
    h += free
      ? C.kz === 'octarius'
        ? ' Wahapedia has no map images of its own for Octarius. The general (non-specific) maps are provided here: drop zones and objective markers; you set up the terrain yourselves.'
        : ' The general maps show drop zones and objective markers. You set up the terrain yourselves.'
      : ' All maps are built from the map images on Wahapedia: terrain, drop zones and objective markers, in the killzone tab in 3D and as a map view.';
  if (pk === 'ao24' && n)
    h +=
      C.kz === 'generic'
        ? " The general AO 2024 maps (no set killzone) aren't built yet. If needed, set up drop zones and markers in the killzone tab with “Edit layout”."
        : ' The AO 2024 maps are built from the printed Approved Ops 2024 map sheet: terrain, drop zones and objective markers, in the killzone tab in 3D and as a map view.';
  if (isPre(C.layout))
    h +=
      '<br><i>Preliminary map:</i> ' +
      (C.kz === 'octarius'
        ? 'the official terrain layout is missing; only drop zones and objective markers are shown.'
        : "this map hasn't been built yet.");
  if (C.layout && !hasLay(C.layout) && pk !== 'ao24') h += " The selected map hasn't been built yet.";
  if (pk === 'prelim')
    h =
      `<p class="hint">Preliminary Ops has no maps of its own. You can play on any official map layout from Approved Ops 2024, 2025 and 2026 for ${esc(KZ[C.kz].n)}.` +
      (isPre(C.layout)
        ? '<br><i>Preliminary map:</i> ' +
          (C.kz === 'octarius'
            ? 'the official terrain layout is missing; only drop zones and objective markers are shown.'
            : "this map hasn't been built yet.")
        : '');
  return h + '</p>';
}
/* explanations behind the i of the setup headings */
function suInfo(r) {
  const P = PK(),
    kz = KZ[S.cfg.kz],
    i = +r[2],
    p = S.cfg.p[i],
    td = p && TD[p.team];
  if (r[1] === 'gen')
    return {
      t: 'Setup',
      s: nem() ? 'Nemesis Dossier' : esc(P.n),
      h: `<p>${nem() ? (ML(S.cfg.mode) === 'njo' ? 'Joint Ops against NPOs, solo or in co-op. In co-op you are one player together.' : 'Nemesis Ops and Adversary Ops, player vs player.') : 'Choose the game mode, mission pack, map layout and teams.'} The tracker then guides you through every step.</p>${P.scout && ML(S.cfg.mode) === 'pvp' ? '<p>Approved Ops 2024 still uses the Scouting step and no initiative cards.</p>' : ''}<p class="hint isrc">${nem() ? '' : lnk(P.url, P.n + ' on Wahapedia') + ' · '}${lnk(kz.url, 'Killzone ' + kz.n)}</p>`,
    };
  if (r[1] === 'map') return { t: 'Map layouts', s: 'Killzone ' + esc(kz.n), h: layoutNote() + `<p class="hint isrc">${lnk(kz.url, 'Killzone ' + kz.n + ' on Wahapedia')}</p>` };
  if (r[1] === 'fr') return { t: 'Faction rules', s: 'Setup', h: "<p><b>On:</b> the tracker applies each team's faction rules in the game sequence and in the dice section, e.g. Chapter Tactics, Astartes, Poison, Gore Tanks, Sermon and Blaze.</p><p><b>Off:</b> quick game without faction rules. Team rules can still be read but are not applied.</p>" };
  if (r[1] === 'ab') return { t: 'Operative abilities', s: 'Setup', h: '<p><b>On:</b> abilities and unique actions on the datacards are applied, e.g. Iron Halo, Camo Cloak, Brutish, Miracle or Medikit.</p><p><b>Off:</b> abilities stay on the datacards for reference only.</p>' };
  if (r[1] === 'sec') return { t: SSL.secret, s: 'Setup', h: `<p>${SSL.secOn(modeDef().secretItems || [])}</p><p>${SSL.secOff}</p>` };
  if (r[1] === 'npo') return { t: 'NPOs', s: 'Joint Ops', h: "<p>The total wounds of all NPOs cannot exceed the mission's cap. Brawlers rush into melee, Marksmen shoot from cover.</p>" };
  if (r[1] === 'pts') return { t: 'NPOs and points', s: 'Nemesis Joint Ops', h: '<p>NPOs that cost more than the points left cannot be added. Unspent points go into the reinforcement pool.</p><p>For a harder or easier game, start with one point more or less and add one point more or less for each reinforcement.</p>' };
  if (r[1] === 'team' && p)
    return {
      t: tname(i),
      s: 'Kill Team',
      h: `${td ? `<p>✓ Stats stored, checked against the official team rules (${esc(td.upd)}). Archetypes: ${esc(td.arch.join(', '))}.</p>` : '<p>No stats are stored for this team: enter its operatives yourself.</p>'}<p class="hint isrc">${GWPDF[p.team] ? xlnk(GWPDF[p.team], 'Official team rules (PDF)') + ' · ' : ''}${lnk('kill-teams/' + p.team, 'Rules for ' + TEAM[p.team] + ' on Wahapedia')}</p>`,
    };
  if (r[1] === 'sel' && td)
    return { t: 'Selecting operatives', s: esc(tname(i)), h: `<p>${esc(td.sel)}</p><p>★ = leader. Tapping adds the operative with its stats, tapping a selected one again (or −) removes it. The i shows its datacard. You select weapon options later in the dice helper.</p><p class="hint">Rosters are remembered per team on this device.</p>` };
  return null;
}
function toast(m) {
  const el = $('toast');
  if (!el) return;
  el.textContent = m;
  el.hidden = false;
  clearTimeout(toast.t);
  toast.t = setTimeout(() => (el.hidden = true), 3500);
}
function renderSetup() {
  if (nem()) {
    renderNemSetup();
    return;
  }
  const C = S.cfg,
    P = PK();
  $('setup').innerHTML =
    `<div class="sec" data-ss="gen"><div class="row" style="justify-content:space-between;align-items:center"><h2 style="margin:0">Setup${ib('su|gen', 'About the setup')}</h2><button class="warn" data-a="resetall" title="Delete the current game and all saved selections">Reset everything</button></div><div class="box tt-ex"><div class="row" style="justify-content:space-between"><span class="sm"><b>New to Kill Team?</b> The tutorial explains setup and sequence from start to finish, the example game shows a full match.</span><span class="row"><button data-a="tut-open" data-v="0">Start tutorial</button><button data-ex="open" data-scn="${exScn(C.mode, C.pack)}">▶ Example game</button></span></div></div>
 <div class="fg"><label class="f">Game mode<select data-f="mode">${modeOpts(C.mode)}</select></label>
 ${
   ML(C.mode) === 'pvp'
     ? `<label class="f">Mission pack<select data-f="pack">${PACKLIST.map(k => `<option value="${k}" ${C.pack === k ? 'selected' : ''}>${PACKS[k].n}</option>`).join('')}</select></label>
 <label class="f">Crit Op<span class="selib"><select data-f="crit"><option value="">Decide later</option>${P.crit.map(c => `<option ${C.crit === c[0] ? 'selected' : ''}>${esc(c[0])}</option>`).join('')}</select>${C.crit ? ib(opKey(C.crit), C.crit + ' reveal') : ib('g|crit', 'Explain Crit Op')}</span></label>`
     : ''
 }
 ${kzSel()}${layoutSel()}</div>${C.layout && (isPre(C.layout) || !hasLay(C.layout)) ? layoutNote() : ''}
 ${frSetup()}</div>
 <div class="sec" data-ss="p0"><h2 style="color:var(--p0)">${pve() ? 'Your kill team' : 'Player 1'}</h2>${playerBox(0)}</div>
 <div class="sec" data-ss="p1"><h2 style="color:${col(1)}">${pve() ? 'Opponent: NPOs' : 'Player 2'}</h2>${pve() ? npoBox() : playerBox(1)}</div>
 <div class="nav"><div class="nx" id="setwhy"></div>${g() ? '<button data-a="back">Back to the game</button>' : ''}<button class="pri" data-a="start">${g() ? 'Start new game' : 'Start game →'}</button></div>`;
  setWhy();
}
function setupProblem() {
  if (lateSel()) return ssEqProblem() || frProblem() || '';
  return ssEqProblem() || setupProblem0() || ssPost();
}
function setupProblem0() {
  {
    const f = frProblem();
    if (f) return f;
  }
  if (nem()) return nSetupProblem();
  const C = S.cfg;
  if (!C.p[0].roster.length) return 'Enter operatives for ' + pname(0) + '.';
  if (pve() && !C.npo.length) return 'Add at least one NPO.';
  if (!pve() && !C.p[1].roster.length) return 'Enter operatives for ' + pname(1) + '.';
  return '';
}
function setWhy() {
  const w = setupProblem(),
    el = $('setwhy');
  if (el) el.textContent = w || 'Ready. A game in progress will be replaced.';
  const b = document.querySelector('[data-a=start]');
  if (b) b.disabled = !!w;
}

/* ================= MASTER RENDER ================= */
function render() {
  renderTop();
  renderScore();
  ssScoreApply();
  const tu = tutS().on,
    sv = S.view === 'setup' || !g();
  $('tut').hidden = !tu;
  $('setup').hidden = tu || !sv;
  $('step').hidden = tu || sv;
  $('b-tut').classList.toggle('pri', tu);
  $('b-tut').textContent = tu ? 'Close tutorial' : 'Tutorial';
  if (tu) renderTut();
  else if (sv) {
    renderSetup();
    ssApply();
  } else {
    renderStep();
    ssStepApply();
  }
  renderTab();
  save();
  doTop();
  upBtn();
  renderBan();
}
function renderTab() {
  document.querySelectorAll('.tabs button').forEach(b => b.classList.toggle('on', b.dataset.tab === S.tab));
  ['kz', 'ops', 'dice', 'vp', 'ploy', 'rules'].forEach(t => ($('p-' + t).hidden = t !== S.tab));
  if (S.tab === 'dice') renderDice();
  if (S.tab === 'ops') renderOps();
  if (S.tab === 'vp') renderVP();
  if (S.tab === 'ploy') renderPloy();
  if (S.tab === 'rules') renderRules();
  if (S.tab === 'kz') {
    K.build();
    K.resize();
    K.info();
  }
}

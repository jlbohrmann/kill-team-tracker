/* ui/setup: Setup screen and master render */
/* ================= SETUP ================= */
/* Kill team list, built from the registry: teams with stored data as rows under their faction, all others in one drop-down.
   Once a team is chosen the list folds up to one row. New teams (also from KTX) appear by themselves. */
const archChips = t => `<span class="arcs">${t.arch.map(a => `<span class="chip arc">${esc(a)}</span>`).join('')}</span>`;
function teamSel(i) {
  const p = S.cfg.p[i],
    key = 'tl-' + i,
    by = has => TEAMS.map(([g, l]) => [g, l.filter(x => !!TD[x[1]] === has)]).filter(x => x[1].length);
  const row = ([n, k]) =>
    `<button class="tlr${p.team === k ? ' on' : ''}" data-a="pickteam" data-i="${i}" data-k="${k}" aria-pressed="${p.team === k}"><span class="tln">${esc(n)}${TD[k].arch.length ? `<small>${esc(TD[k].arch.join(' · '))}</small>` : ''}</span>${TD[k].size ? `<span class="tlx">${TD[k].size} ${TD[k].half ? 'selections' : 'operatives'}</span>` : ''}</button>`;
  const list = `${by(true)
    .map(([g, l]) => `<h4>${esc(g)}</h4><div class="tlg">${l.map(row).join('')}</div>`)
    .join('')}<label class="f">Team not in the list (you enter its operatives yourself)<select data-f="team" data-i="${i}"><option value="">Select…</option>${by(false)
    .map(([g, l]) => `<optgroup label="${esc(g)}">${l.map(([n, k]) => `<option value="${k}" ${p.team === k ? 'selected' : ''}>${esc(n)}</option>`).join('')}</optgroup>`)
    .join('')}<option value="custom" ${p.team === 'custom' ? 'selected' : ''}>Other / custom team</option></select></label>`;
  if (!p.team) return `<div class="tl"><div class="tlh">Kill Team</div>${list}</div>`;
  return `<details class="tl" data-k="${key}" ${OPEN.has(key) ? 'open' : ''}><summary><span class="tlh">Kill Team</span><b>${esc(TEAM[p.team] || 'Other / custom team')}${p.team === 'custom' ? '' : ib('su|team|' + i, 'About ' + TEAM[p.team])}</b><span class="tlx">Change</span></summary>${list}</details>${(TD[p.team] || { arch: [] }).arch.length ? `<div class="tla"><span class="tlh">Archetypes</span>${archChips(TD[p.team])}</div>` : ''}`;
}
/* Tac Ops of archetypes that the kill team does not have cannot be selected. Without stored archetypes all of them can */
const archOf = i => ((TD[S.cfg.p[i].team] || {}).arch || []);
const tacFits = (i, n) => {
  const l = archOf(i),
    x = l.length && PK().tac && n && n !== '__c' && findTac(n);
  return !x || l.includes(x[0]);
};
function tacSel(i) {
  const p = S.cfg.p[i],
    T = PK().tac;
  if (!T) return '';
  const own = archOf(i),
    has = a => !own.length || own.includes(a);
  const opts = [...ARCH.filter(has), ...ARCH.filter(a => !has(a))].map(
    a =>
      `<optgroup label="${a}${has(a) ? '' : ' (not for this team)'}">${(T[a] || []).map(t => `<option value="${esc(t[0])}" ${p.tac === t[0] ? 'selected' : ''} ${has(a) ? '' : 'disabled'}>${esc(t[0])}</option>`).join('')}</optgroup>`,
  ).join('');
  return `<label class="f">Tac Op (hidden)<span class="selib"><select data-f="tac" data-i="${i}"><option value="">Decide later</option>${opts}<option value="__c" ${p.tac === '__c' ? 'selected' : ''}>Custom name…</option></select>${p.tac && p.tac !== '__c' ? ib(opKey(p.tac), p.tac + ' reveal') : ib('g|tac', 'Explain Tac Op')}</span></label>${p.tac === '__c' ? `<label class="f">Tac Op name<input data-f="tacCustom" data-i="${i}" value="${esc(p.tacCustom)}"></label>` : ''}`;
}
function rosterHtml(i) {
  const p = S.cfg.p[i];
  const own = !TD[p.team],
    key = 'rn-' + i,
    list = `<div class="ros">${p.roster.map((r, j) => `<div class="r"><input data-f="rn" data-i="${i}" data-j="${j}" value="${esc(r.name)}" placeholder="Name" aria-label="Name"><input type="number" min="1" max="40" data-f="rw" data-i="${i}" data-j="${j}" value="${r.w}" aria-label="Wounds"><input type="number" min="1" max="4" data-f="ra" data-i="${i}" data-j="${j}" value="${r.apl}" aria-label="APL"><button data-a="rdel" data-i="${i}" data-j="${j}" aria-label="Remove">✕</button></div>`).join('')}</div>
 <p class="hint">Columns: name · wounds · APL.${own ? ' Stats are in the team rules.' : ''} Rosters are remembered per team on this device.</p>${own ? srcLinks(p.team) : ''}
 <div class="row"><button data-a="radd" data-i="${i}" ${nFull(i) ? 'disabled' : ''}>+ Operative</button></div>`;
  return `<h3>Operatives${own ? '' : ib('su|sel|' + i, 'How to select operatives')} <span class="sm mut">(${nSel(i)}${nCap(i) != null ? ' of ' + nCap(i) : ''})</span></h3>${tdRoster(i)}${own ? list : p.roster.length ? `<details class="sm fold" data-k="${key}" ${OPEN.has(key) ? 'open' : ''}><summary>Change names or wounds</summary>${list}</details>` : ''}`;
}
function eqCount(q) {
  const k = Object.keys(q).filter(x => q[x]);
  return k.filter(x => !['smoke', 'stun', 'frag', 'krak'].includes(x)).length + (q.smoke || q.stun ? 1 : 0) + (q.frag || q.krak ? 1 : 0);
}
function equipHtml(i) {
  const p = S.cfg.p[i];
  const n = eqCount(p.equip);
  return `<h3>Universal equipment${ib('eq|gen', 'Explain equipment')} <span class="sm ${n > eqMaxN(i) ? '' : 'mut'}" style="${n > eqMaxN(i) ? 'color:var(--redt)' : ''}">(${n}/${eqMaxN(i)})</span></h3><div class="eq">${EQUIP.map(e => `<label title="${esc(e[3])}"><input type="checkbox" data-f="eq" data-i="${i}" data-k="${e[0]}" ${p.equip[e[0]] ? 'checked' : ''}><span class="eqn">${esc(e[1])}</span>${ib('eq|' + e[0], e[1] + ' reveal')}</label>`).join('')}</div>`;
}
/* mid = html between the team and its operatives (the Nemesis) */
function playerBox(i, mid) {
  const p = S.cfg.p[i];
  return `<div class="pbox" style="--c:${col(i)}"><div class="fg"><label class="f">Name<input data-f="name" data-i="${i}" value="${esc(p.name)}"></label></div>${teamSel(i)}${p.team === 'custom' ? `<label class="f">Team name<input data-f="custom" data-i="${i}" value="${esc(p.custom)}"></label>` : ''}${pve() ? '' : tacSel(i)}${ctSel(i)}
 ${mid || ''}${rosterHtml(i)}${equipHtml(i)}${tdEquip(i)}</div>`;
}
/* takes back one of the n selected operatives of a kind */
const minusBtn = (n, d, nm) => (n ? `<button class="mns" ${d} data-d="1" aria-label="Remove one ${esc(nm)}">− ${n}</button>` : '');
function npoBox() {
  const C = S.cfg;
  const tot = sum(C.npo.map(n => NPOC[n.card][4]));
  const cap = MISSIONS[C.mission][1];
  return `<div class="pbox" style="--c:var(--npo)"><p class="sm">${esc(MISSIONS[C.mission][2])}</p><h3>NPOs${ib('su|npo', 'How to select NPOs')} <span class="sm" style="color:${tot > cap ? 'var(--redt)' : 'var(--mut)'}">${tot}/${cap} wounds</span></h3>
 <div class="nadds">${Object.entries(NPOC)
   .map(([k, c]) => {
     const n = C.npo.filter(x => x.card === k).length;
     return `<div class="nadd ${n ? 'on' : ''}"><div class="nn"><b>${esc(c[0])}</b>${ib('dcn|' + k, 'Datacard of ' + c[0])}</div><div class="ns">${c[4]} wounds</div><div class="nc"><button data-a="nadd" data-d="1" data-k="${k}" aria-label="Remove one ${esc(c[0])}" ${n ? '' : 'disabled'}>−</button><b>${n}</b><button data-a="nadd" data-k="${k}" aria-label="Add one ${esc(c[0])}">+</button></div></div>`;
   })
   .join('')}</div>${nloHtml()}${npoNames(C.npo.map((n, j) => [n.name, nloNm(nloSel().map(x => x.slice(0, 2)), j)]), 'data-f="nn"')}</div>`;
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
/* language, only shown when there is more than English (core/lang) */
const langSel = () =>
  Object.keys(LANGS).length
    ? `<label class="f">Language<select id="lang" translate="no"><option value="">English</option>${Object.entries(LANGS)
        .map(([k, l]) => `<option value="${esc(k)}" ${LANG === k ? 'selected' : ''}>${esc(l.n || k)}</option>`)
        .join('')}</select></label>`
    : '';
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
      h: `<p>${nem() ? (ML(S.cfg.mode) === 'njo' ? 'Joint Ops against NPOs, solo or in co-op. In co-op you are one player together.' : 'Nemesis Ops and Adversary Ops, player vs player.') : 'Choose the game mode, mission pack and map, then start the game.'} The tracker guides you through every step${lateSel() ? '; the kill teams are selected when it is their turn in the sequence' : ''}.</p>${P.scout && ML(S.cfg.mode) === 'pvp' ? '<p>Approved Ops 2024 still uses the Scouting step and no initiative cards.</p>' : ''}${srcLine(...(nem() ? [] : [pkKey()]), S.cfg.kz)}`,
    };
  if (r[1] === 'map') return { t: 'Maps', s: 'Killzone ' + esc(kz.n), h: mapNote() + `${srcLine(S.cfg.kz)}` };
  if (r[1] === 'lo')
    return { t: 'Selecting weapons', s: 'Setup', h: '<p>Some operatives carry weapons that you choose with the kill team. The lists only offer what the datacard allows; the second choice depends on the first one. In the battle the operative has exactly these weapons.</p><p>Without a choice the dice helper offers all its weapons, and the selection is marked as incomplete.</p>' };
  if (r[1] === 'nlo')
    return { t: 'Weapons of the NPOs', s: 'Setup', h: '<p>Each NPO has the weapons that its datacard allows. The list offers exactly these, and in the battle the NPO has only what you selected. Its behaviour changes with the weapon where the datacard says so.</p><p><b>1 in 3</b> or <b>1 in 5</b>: only so many NPOs with the same datacard can have a special weapon. The app counts complete groups, so 1 in 5 means one with five, two with ten. Reinforcements count together with all NPOs that were set up in this battle.</p><p>A selection above a limit gets a note. The game can start all the same.</p>' };
  if (r[1] === 'npo') return { t: 'NPOs', s: 'Joint Ops', h: "<p>The total wounds of all NPOs cannot exceed the mission's cap. Brawlers rush into melee, Marksmen shoot from cover.</p><p>For a harder or easier game, the rules let you raise or lower the cap.</p>" };
  if (r[1] === 'pts') return { t: 'NPOs and points', s: 'Nemesis Joint Ops', h: '<p>NPOs that cost more than the points left cannot be added. Unspent points go into the reinforcement pool.</p><p>For a harder or easier game, start with one point more or less and add one point more or less for each reinforcement.</p>' };
  if (r[1] === 'team' && p)
    return {
      t: tname(i),
      s: 'Kill Team',
      h: `${td ? `${td.arch.length ? `<div class="tla"><span class="tlh">Archetypes</span>${archChips(td)}</div>` : ''}${td.about ? `<p>${esc(td.about)}</p>` : ''}${td.fac.length ? `<details class="fold" data-k="su-fac" ${OPEN.has('su-fac') ? 'open' : ''}><summary><b>Faction rules</b> (${td.fac.length})</summary>${facList(i)}</details>` : ''}<p class="hint">✓ Stats stored, checked against the official team rules.</p>` : '<p>No stats are stored for this team: enter its operatives yourself.</p>'}${srcLinks(p.team)}`,
    };
  if (r[1] === 'sel' && td)
    return { t: 'Selecting operatives', s: esc(tname(i)), h: `<p>${esc(td.sel)}</p><p>${td.ops.some(o => o.lead) ? '★ = leader. ' : ''}Tapping adds the operative with its stats, tapping a selected one again (or −) removes it. The i shows its datacard. If its datacard offers a choice of weapons, you select them below the list.</p><p class="hint">Rosters are remembered per team on this device.</p>` };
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
    `<div class="sec" data-ss="gen"><div class="row" style="justify-content:space-between;align-items:center"><h2 style="margin:0">Setup${ib('su|gen', 'About the setup')}</h2><button class="warn" data-a="resetall" title="Delete the current game and all saved selections">Reset everything</button></div>
 <div class="fg"><label class="f">Game mode<select data-f="mode">${modeOpts(C.mode)}</select></label>
 ${
   ML(C.mode) === 'pvp'
     ? `<label class="f">Mission pack<select data-f="pack">${PACKLIST.map(k => `<option value="${k}" ${C.pack === k ? 'selected' : ''}>${PACKS[k].n}</option>`).join('')}</select></label>
 <label class="f">Crit Op<span class="selib"><select data-f="crit"><option value="">Decide later</option>${P.crit.map(c => `<option ${C.crit === c[0] ? 'selected' : ''}>${esc(c[0])}</option>`).join('')}</select>${C.crit ? ib(opKey(C.crit), C.crit + ' reveal') : ib('g|crit', 'Explain Crit Op')}</span></label>`
     : `<label class="f">Mission<select data-f="mission">${Object.entries(MISSIONS)
    .map(([k, m]) => `<option value="${k}" ${C.mission === k ? 'selected' : ''}>${m[0]}</option>`)
    .join('')}</select></label>`
 }
 ${kzSel()}${langSel()}</div>${mapPick()}</div>
 <div class="sec" data-ss="p0"><h2 style="color:${col(0)}">${pve() ? 'Your kill team' : 'Player 1'}</h2>${playerBox(0)}</div>
 <div class="sec" data-ss="p1"><h2 style="color:${col(1)}">${pve() ? 'Opponent: NPOs' : 'Player 2'}</h2>${pve() ? npoBox() : playerBox(1)}</div>
 <div class="nav"><div class="nx" id="setwhy"></div>${g() ? '<button data-a="back">Back to the game</button>' : ''}${startBtn()}</div>`;
  setWhy();
}
/* a game in progress is only replaced after a warning (infoContent 'newstart') */
const startBtn = () => (g() && !g().over ? '<button class="pri" id="b-start" data-a="info" data-k="newstart">Start new game</button>' : `<button class="pri" id="b-start" data-a="start">${g() ? 'Start new game' : 'Start game →'}</button>`);
/* before the start: only where the kill teams are part of the setup */
function setupProblem() {
  return lateSel() ? '' : ssSelAdv();
}
function setWhy() {
  const w = setupProblem(),
    el = $('setwhy');
  if (el) el.textContent = w || (g() ? 'Ready. The game in progress will be replaced.' : 'Ready.');
  const b = $('b-start');
  if (b) b.disabled = !!w;
}

/* the part of the Menu for beginners: tutorial and example game of the selected game mode */
function renderMenu() {
  const T = tutS(),
    md = ML(S.cfg.mode),
    ex = md !== 'nvs',
    h = `<b>New to ${nem() ? 'this mode' : 'Kill Team'}?</b><p>The tutorial explains setup and sequence from start to finish${ex ? `, the example game shows a ${md === 'njo' ? 'whole mission' : 'full match'}` : ''}.</p><button data-a="tut-open" data-v="0">Start tutorial</button>${T.i ? `<button data-a="tut-open" data-v="${T.i}">Continue tutorial (chapter ${T.i + 1})</button>` : ''}${ex ? `<button data-ex="open" data-scn="${md === 'njo' ? 'njo' : exScn(S.cfg.mode, S.cfg.pack)}">▶ Example game</button>` : ''}`,
    el = $('mn-new');
  if (renderMenu.h !== h) el.innerHTML = renderMenu.h = h;
  $('mn-game').hidden = !g();
}
/* a choice in the menu or a tap beside it closes the menu */
document.addEventListener('click', e => {
  const m = $('appmenu');
  if (m.open && e.isTrusted && (!m.contains(e.target) || e.target.closest('[data-a],[data-ex]'))) m.open = false;
});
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
  $('b-tut').hidden = !tu;
  renderMenu();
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

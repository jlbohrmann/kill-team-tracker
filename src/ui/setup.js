/* ui/setup: Setup screen and master render */
/* ================= SETUP ================= */
function teamSel(i) {
  const p = S.cfg.p[i];
  return `<select data-f="team" data-i="${i}" aria-label="Team ${i + 1}"><option value="">Select team…</option>${TEAMS.map(([g, l]) => `<optgroup label="${g}">${l.map(([n, s]) => `<option value="${s}" ${p.team === s ? 'selected' : ''}${TD[s] ? ' style="color:#9cc25b;font-weight:600"' : ''}>${TD[s] ? '★ ' : ''}${esc(n)}${TD[s] ? ' (stats stored)' : ''}</option>`).join('')}</optgroup>`).join('')}<option value="custom" ${p.team === 'custom' ? 'selected' : ''}>Other / custom team</option></select>`;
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
  return `<h3>Operatives <span class="sm mut">(${p.roster.length}${nCap(i) != null ? ' of ' + nCap(i) : ''})</span></h3>${tdRoster(i)}<div class="ros">${p.roster.map((r, j) => `<div class="r"><input data-f="rn" data-i="${i}" data-j="${j}" value="${esc(r.name)}" placeholder="Name" aria-label="Name"><input type="number" min="1" max="40" data-f="rw" data-i="${i}" data-j="${j}" value="${r.w}" aria-label="Wounds"><input type="number" min="1" max="4" data-f="ra" data-i="${i}" data-j="${j}" value="${r.apl}" aria-label="APL"><button data-a="rdel" data-i="${i}" data-j="${j}" aria-label="Remove">✕</button></div>`).join('')}</div>
 <p class="hint">Columns: name · wounds · APL. Stats are on the ${p.team && p.team !== 'custom' ? lnk('kill-teams/' + p.team, 'team page') : 'team page'}.</p>
 <div class="row"><button data-a="radd" data-i="${i}" ${nFull(i) ? 'disabled' : ''}>+ Operative</button></div>
 <h3>Ploys</h3><div class="ros">${p.ploys.map((r, j) => `<div class="r p"><div class="pin"><input data-f="pn" data-i="${i}" data-j="${j}" value="${esc(r.n)}" placeholder="Ploy-Name" aria-label="Ploy">${plx(i, r.n) ? ib('p|' + i + '|' + r.n, r.n + ' reveal') : ''}</div><select data-f="pt" data-i="${i}" data-j="${j}" aria-label="Type"><option value="S" ${r.t === 'S' ? 'selected' : ''}>Strategy</option><option value="F" ${r.t === 'F' ? 'selected' : ''}>Firefight</option></select><input type="number" min="0" max="3" data-f="pc" data-i="${i}" data-j="${j}" value="${r.c}" aria-label="CP"><button data-a="pdel" data-i="${i}" data-j="${j}" aria-label="Remove">✕</button></div>`).join('')}</div>
 <div class="row"><button data-a="padd" data-i="${i}" data-t="S">+ Strategy Ploy</button><button data-a="padd" data-i="${i}" data-t="F">+ Firefight Ploy</button></div><p class="hint">Command Re-roll is included automatically. Rosters and ploys are remembered per team on this device.${TD[p.team] ? ' Ploys cost 1CP unless a rule says otherwise (e.g. 0CP via Heroic Leader or Icon of Contagion).' : ''}</p>`;
}
function eqCount(q) {
  const k = Object.keys(q).filter(x => q[x]);
  return k.filter(x => !['smoke', 'stun', 'frag', 'krak'].includes(x)).length + (q.smoke || q.stun ? 1 : 0) + (q.frag || q.krak ? 1 : 0);
}
function equipHtml(i) {
  const p = S.cfg.p[i];
  const n = eqCount(p.equip);
  return `<h3>Universal equipment${ib('eq|gen', 'Explain equipment')} <span class="sm ${n > 4 ? '' : 'mut'}" style="${n > 4 ? 'color:var(--red)' : ''}">(${n}/4)</span></h3><div class="eq">${EQUIP.map(e => `<label title="${esc(e[3])}"><input type="checkbox" data-f="eq" data-i="${i}" data-k="${e[0]}" ${p.equip[e[0]] ? 'checked' : ''}><span class="eqn">${esc(e[1])}</span>${ib('eq|' + e[0], e[1] + ' reveal')}</label>`).join('')}</div><p class="hint">Max. 4 options including faction equipment, each only once. Utility and explosive grenades count as one option each: 2 of the same or 1 of each.</p>`;
}
/* mid = html between the team and its operatives (the Nemesis) */
function playerBox(i, mid) {
  const p = S.cfg.p[i];
  return `<div class="pbox" style="--c:${col(i)}"><div class="fg"><label class="f">Name<input data-f="name" data-i="${i}" value="${esc(p.name)}"></label><label class="f">Kill Team${teamSel(i)}</label>${p.team === 'custom' ? `<label class="f">Team name<input data-f="custom" data-i="${i}" value="${esc(p.custom)}"></label>` : ''}${pve() ? '' : tacSel(i)}</div>${ctSel(i)}
 ${tdChips(i)}${tdBadge(i)}${p.team && p.team !== 'custom' ? `<p class="sm">${GWPDF[p.team] ? xlnk(GWPDF[p.team], 'Official team rules (PDF)') + ' · ' : ''}${lnk('kill-teams/' + p.team, 'Rules for ' + TEAM[p.team] + ' on Wahapedia')}</p>` : ''}${mid || ''}${rosterHtml(i)}${equipHtml(i)}${tdEquip(i)}</div>`;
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
 <p class="sm">${esc(MISSIONS[C.mission][2])}</p><h3>NPOs <span class="sm" style="color:${tot > cap ? 'var(--red)' : 'var(--mut)'}">${tot}/${cap} wounds</span></h3>
 <div class="ros">${C.npo.map((n, j) => `<div class="r p"><input data-f="nn" data-j="${j}" value="${esc(n.name)}" placeholder="${esc(NPOC[n.card][0])}" aria-label="Name"><span class="sm mut" style="align-self:center">${esc(NPOC[n.card][0])}</span><span class="sm" style="align-self:center">${NPOC[n.card][4]} W</span><button data-a="ndel" data-j="${j}" aria-label="Remove">✕</button></div>`).join('')}</div>
 <div class="acts">${Object.entries(NPOC)
   .map(([k, c]) => `<span class="pm"><button data-a="nadd" data-k="${k}">+ ${esc(c[0])}<i>${c[4]}W</i></button>${minusBtn(C.npo.filter(n => n.card === k).length, `data-a="nadd" data-k="${k}"`, c[0])}</span>`)
   .join('')}</div>
 <p class="hint">The total wounds of all NPOs cannot exceed the mission's cap. Brawlers rush into melee, Marksmen shoot from cover.</p></div>`;
}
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
  const pk = ML(C.mode) === 'pvp' ? C.pack : '';
  const sl = laySlots(C.kz).filter(
    x => x[2] === pk || (pk === 'prelim' && !!PKS[x[2]]) || x[2] === 'eigen' || (x[2] === 'nem' && nem()) || C.layout === x[0],
  );
  return `<label class="f">Layout<select data-f="layout"><option value="">${defLayId() ? 'Default: ' + layName(defLayId()) : 'No map'}</option>${sl.map(x => `<option value="${x[0]}" ${C.layout === x[0] ? 'selected' : ''}${isPre(x[0]) ? ' style="font-style:italic"' : ''}>${esc(x[1])}${isPre(x[0]) ? ' – preliminary map' : layTag(x[0])}</option>`).join('')}</select></label>`;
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
    `<div class="sec" data-ss="gen"><div class="row" style="justify-content:space-between;align-items:center"><h2 style="margin:0">Setup</h2><button class="warn" data-a="resetall" title="Delete the current game and all saved selections">Reset everything</button></div><p class="mut">Determine the game mode, mission pack, map layout and teams. The tracker then guides you through every step.</p><div class="box tt-ex"><div class="row" style="justify-content:space-between"><span class="sm"><b>New to Kill Team?</b> The tutorial explains setup and sequence from start to finish, the example game shows a full match.</span><span class="row"><button data-a="tut-open" data-v="0">Start tutorial</button><button data-ex="open" data-scn="${ML(C.mode) === 'pve' ? 'pve' : 'pvp'}">▶ Example game</button></span></div></div>
 <div class="fg"><label class="f">Game mode<select data-f="mode">${modeOpts(C.mode)}</select></label>
 ${
   ML(C.mode) === 'pvp'
     ? `<label class="f">Mission pack<select data-f="pack">${PACKLIST.map(k => `<option value="${k}" ${C.pack === k ? 'selected' : ''}>${PACKS[k].n}</option>`).join('')}</select></label>
 <label class="f">Crit Op<span class="selib"><select data-f="crit"><option value="">Decide later</option>${P.crit.map(c => `<option ${C.crit === c[0] ? 'selected' : ''}>${esc(c[0])}</option>`).join('')}</select>${C.crit ? ib(opKey(C.crit), C.crit + ' reveal') : ib('g|crit', 'Explain Crit Op')}</span></label>`
     : ''
 }
 ${kzSel()}${layoutSel()}</div>${layoutNote()}
 ${ML(C.mode) === 'pvp' && C.crit ? `<p class="hint"><b>${esc(C.crit)}</b>${ib(opKey(C.crit), C.crit + ' reveal')} ${esc((P.crit.find(c => c[0] === C.crit) || ['', ''])[1])}</p>` : ''}${P.scout && ML(C.mode) === 'pvp' ? '<p class="hint">Approved Ops 2024 still uses the Scouting step and no initiative cards.</p>' : ''}
 ${frSetup()}<p class="sm">${lnk(P.url, P.n + ' on Wahapedia')} · ${lnk(KZ[C.kz].url, 'Killzone ' + KZ[C.kz].n)}</p></div>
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
    ssActApply();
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

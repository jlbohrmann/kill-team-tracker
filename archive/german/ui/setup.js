/* ui/setup: Setup screen and master render */
/* ================= SETUP ================= */
function teamSel(i) {
  const p = S.cfg.p[i];
  return `<select data-f="team" data-i="${i}" aria-label="Team ${i + 1}"><option value="">Team wählen…</option>${TEAMS.map(([g, l]) => `<optgroup label="${g}">${l.map(([n, s]) => `<option value="${s}" ${p.team === s ? 'selected' : ''}${TD[s] ? ' style="color:#9cc25b;font-weight:600"' : ''}>${TD[s] ? '★ ' : ''}${esc(n)}${TD[s] ? ' (Werte hinterlegt)' : ''}</option>`).join('')}</optgroup>`).join('')}<option value="custom" ${p.team === 'custom' ? 'selected' : ''}>Anderes / eigenes Team</option></select>`;
}
function tacSel(i) {
  const p = S.cfg.p[i],
    T = PK().tac;
  if (!T) return '';
  const opts = ARCH.map(
    a =>
      `<optgroup label="${a}">${(T[a] || []).map(t => `<option value="${esc(t[0])}" ${p.tac === t[0] ? 'selected' : ''}>${esc(t[0])}</option>`).join('')}</optgroup>`,
  ).join('');
  return `<label class="f">Tac Op (verdeckt)<span class="selib"><select data-f="tac" data-i="${i}"><option value="">Später festlegen</option>${opts}<option value="__c" ${p.tac === '__c' ? 'selected' : ''}>Eigener Name…</option></select>${p.tac && p.tac !== '__c' ? ib(opKey(p.tac), p.tac + ' erklären') : ib('g|tac', 'Tac Op erklären')}</span></label>${p.tac === '__c' ? `<label class="f">Name der Tac Op<input data-f="tacCustom" data-i="${i}" value="${esc(p.tacCustom)}"></label>` : ''}`;
}
function rosterHtml(i) {
  const p = S.cfg.p[i];
  return `<h3>Operatoren <span class="sm mut">(${p.roster.length})</span></h3>${tdRoster(i)}<div class="ros">${p.roster.map((r, j) => `<div class="r"><input data-f="rn" data-i="${i}" data-j="${j}" value="${esc(r.name)}" placeholder="Name" aria-label="Name"><input type="number" min="1" max="40" data-f="rw" data-i="${i}" data-j="${j}" value="${r.w}" aria-label="Wunden"><input type="number" min="1" max="4" data-f="ra" data-i="${i}" data-j="${j}" value="${r.apl}" aria-label="APL"><button data-a="rdel" data-i="${i}" data-j="${j}" aria-label="Entfernen">✕</button></div>`).join('')}</div>
 <p class="hint">Spalten: Name · Wunden · APL. Werte stehen auf der ${p.team && p.team !== 'custom' ? lnk('kill-teams/' + p.team, 'Teamseite') : 'Teamseite'}.</p>
 <div class="row"><button data-a="radd" data-i="${i}">+ Operator</button></div>
 <h3>Ploys</h3><div class="ros">${p.ploys.map((r, j) => `<div class="r p"><div class="pin"><input data-f="pn" data-i="${i}" data-j="${j}" value="${esc(r.n)}" placeholder="Ploy-Name" aria-label="Ploy">${plx(i, r.n) ? ib('p|' + i + '|' + r.n, r.n + ' erklären') : ''}</div><select data-f="pt" data-i="${i}" data-j="${j}" aria-label="Typ"><option value="S" ${r.t === 'S' ? 'selected' : ''}>Strategy</option><option value="F" ${r.t === 'F' ? 'selected' : ''}>Firefight</option></select><input type="number" min="0" max="3" data-f="pc" data-i="${i}" data-j="${j}" value="${r.c}" aria-label="CP"><button data-a="pdel" data-i="${i}" data-j="${j}" aria-label="Entfernen">✕</button></div>`).join('')}</div>
 <div class="row"><button data-a="padd" data-i="${i}" data-t="S">+ Strategy Ploy</button><button data-a="padd" data-i="${i}" data-t="F">+ Firefight Ploy</button></div><p class="hint">Command Re-roll ist automatisch dabei. Roster und Ploys werden pro Team auf diesem Gerät gemerkt.${TD[p.team] ? ' Ploys kosten 1CP, sofern eine Regel nichts anderes sagt (z. B. 0CP durch Heroic Leader oder Icon of Contagion).' : ''}</p>`;
}
function eqCount(q) {
  const k = Object.keys(q).filter(x => q[x]);
  return k.filter(x => !['smoke', 'stun', 'frag', 'krak'].includes(x)).length + (q.smoke || q.stun ? 1 : 0) + (q.frag || q.krak ? 1 : 0);
}
function equipHtml(i) {
  const p = S.cfg.p[i];
  const n = eqCount(p.equip);
  return `<h3>Universal-Ausrüstung${ib('eq|gen', 'Ausrüstung erklären')} <span class="sm ${n > 4 ? '' : 'mut'}" style="${n > 4 ? 'color:var(--red)' : ''}">(${n}/4)</span></h3><div class="eq">${EQUIP.map(e => `<label title="${esc(e[3])}"><input type="checkbox" data-f="eq" data-i="${i}" data-k="${e[0]}" ${p.equip[e[0]] ? 'checked' : ''}><span class="eqn">${esc(e[1])}</span>${ib('eq|' + e[0], e[1] + ' erklären')}</label>`).join('')}</div><p class="hint">Max. 4 Optionen inkl. Fraktions-Ausrüstung, jede nur einmal. Utility- und Explosive-Granaten zählen je als eine Option: 2 gleiche oder je 1 von beiden.</p>`;
}
function playerBox(i) {
  const p = S.cfg.p[i];
  return `<div class="pbox" style="--c:${col(i)}"><div class="fg"><label class="f">Name<input data-f="name" data-i="${i}" value="${esc(p.name)}"></label><label class="f">Kill Team${teamSel(i)}</label>${p.team === 'custom' ? `<label class="f">Teamname<input data-f="custom" data-i="${i}" value="${esc(p.custom)}"></label>` : ''}${pve() ? '' : tacSel(i)}</div>${ctSel(i)}
 ${tdChips(i)}${tdBadge(i)}${p.team && p.team !== 'custom' ? `<p class="sm">${GWPDF[p.team] ? xlnk(GWPDF[p.team], 'Offizielle Team-Regeln (PDF)') + ' · ' : ''}${lnk('kill-teams/' + p.team, 'Regeln für ' + TEAM[p.team] + ' auf Wahapedia')}</p>` : ''}${rosterHtml(i)}${equipHtml(i)}${tdEquip(i)}</div>`;
}
function npoBox() {
  const C = S.cfg;
  const tot = sum(C.npo.map(n => NPOC[n.card][4]));
  const cap = MISSIONS[C.mission][1];
  return `<div class="pbox" style="--c:var(--npo)"><div class="fg"><label class="f">Mission<select data-f="mission">${Object.entries(
    MISSIONS,
  )
    .map(([k, m]) => `<option value="${k}" ${C.mission === k ? 'selected' : ''}>${m[0]}</option>`)
    .join('')}</select></label></div>
 <p class="sm">${esc(MISSIONS[C.mission][2])}</p><h3>NPOs <span class="sm" style="color:${tot > cap ? 'var(--red)' : 'var(--mut)'}">${tot}/${cap} Wunden</span></h3>
 <div class="ros">${C.npo.map((n, j) => `<div class="r p"><input data-f="nn" data-j="${j}" value="${esc(n.name)}" placeholder="${esc(NPOC[n.card][0])}" aria-label="Name"><span class="sm mut" style="align-self:center">${esc(NPOC[n.card][0])}</span><span class="sm" style="align-self:center">${NPOC[n.card][4]} W</span><button data-a="ndel" data-j="${j}" aria-label="Entfernen">✕</button></div>`).join('')}</div>
 <div class="acts">${Object.entries(NPOC)
   .map(([k, c]) => `<button data-a="nadd" data-k="${k}">+ ${esc(c[0])}<i>${c[4]}W</i></button>`)
   .join('')}</div>
 <p class="hint">Die Gesamtwunden aller NPOs dürfen die Obergrenze der Mission nicht überschreiten. Brawler stürmen in den Nahkampf, Marksmen schießen aus der Deckung.</p></div>`;
}
function layoutSel() {
  const C = S.cfg;
  const pk = ML(C.mode) === 'pvp' ? C.pack : '';
  const sl = laySlots(C.kz).filter(
    x => x[2] === pk || (pk === 'prelim' && !!PKS[x[2]]) || x[2] === 'eigen' || (x[2] === 'nem' && nem()) || C.layout === x[0],
  );
  return `<label class="f">Layout<select data-f="layout"><option value="">${defLayId() ? 'Standard: ' + layName(defLayId()) : 'Keine Karte'}</option>${sl.map(x => `<option value="${x[0]}" ${C.layout === x[0] ? 'selected' : ''}${isPre(x[0]) ? ' style="font-style:italic"' : ''}>${esc(x[1])}${isPre(x[0]) ? ' – vorläufige Karte' : layTag(x[0])}</option>`).join('')}</select></label>`;
}
function layoutNote() {
  const C = S.cfg;
  const pk = ML(C.mode) === 'pvp' ? C.pack : '';
  const n = (LAYMAP[pk] && LAYMAP[pk][C.kz]) || 0;
  let h = n
    ? `<p class="hint">${esc(PACKS[pk].n)} enthält ${n} Karten für ${esc(KZ[C.kz].n)}.`
    : `<p class="hint">${pk && LAYMAP[pk] ? esc(PACKS[pk].n) + ' enthält keine Karten für ' + esc(KZ[C.kz].n) + '.' : 'Dieses Paket hat keine Approved-Ops-Karten.'}`;
  const free = C.kz === 'generic' || C.kz === 'octarius';
  if (n && pk !== 'ao24')
    h += free
      ? C.kz === 'octarius'
        ? ' Für Octarius gibt es auf Wahapedia keine eigenen Kartenbilder. Hier stehen die allgemeinen Karten (Non-specific) bereit: Drop Zones und Ziel-Marker, das Gelände stellt ihr selbst auf.'
        : ' Die allgemeinen Karten zeigen Drop Zones und Ziel-Marker. Das Gelände stellt ihr selbst auf.'
      : ' Alle Karten sind aus den Kartenbildern auf Wahapedia nachgebaut: Gelände, Drop Zones und Ziel-Marker, im Killzone-Tab in 3D und als Kartenansicht.';
  if (pk === 'ao24' && n)
    h +=
      C.kz === 'generic'
        ? ' Die allgemeinen AO-2024-Karten (ohne festgelegte Killzone) sind noch nicht nachgebaut. Drop Zones und Marker kannst du bei Bedarf im Killzone-Tab mit „Layout bearbeiten“ setzen.'
        : ' Die AO-2024-Karten sind nach dem gedruckten Approved-Ops-2024-Kartenbogen nachgebaut: Gelände, Drop Zones und Ziel-Marker, im Killzone-Tab in 3D und als Kartenansicht.';
  if (isPre(C.layout))
    h +=
      '<br><i>Vorläufige Karte:</i> ' +
      (C.kz === 'octarius'
        ? 'das offizielle Gelände-Layout fehlt, gezeigt werden nur Drop Zones und Ziel-Marker.'
        : 'diese Karte ist noch nicht nachgebaut.');
  if (C.layout && !hasLay(C.layout) && pk !== 'ao24') h += ' Die gewählte Karte ist noch nicht nachgebaut.';
  if (pk === 'prelim')
    h =
      `<p class="hint">Preliminary Ops hat keine eigenen Karten. Du kannst auf jedem offiziellen Karten-Layout aus Approved Ops 2024, 2025 und 2026 für ${esc(KZ[C.kz].n)} spielen.` +
      (isPre(C.layout)
        ? '<br><i>Vorläufige Karte:</i> ' +
          (C.kz === 'octarius'
            ? 'das offizielle Gelände-Layout fehlt, gezeigt werden nur Drop Zones und Ziel-Marker.'
            : 'diese Karte ist noch nicht nachgebaut.')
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
    `<div class="sec" data-ss="gen"><div class="row" style="justify-content:space-between;align-items:center"><h2 style="margin:0">Aufstellung</h2><button class="warn" data-a="resetall" title="Laufendes Spiel und alle gespeicherten Auswahlen löschen">Alles zurücksetzen</button></div><p class="mut">Spielmodus, Missionspaket, Killzone und Teams festlegen. Danach führt dich der Tracker durch jeden Schritt.</p><div class="box tt-ex"><div class="row" style="justify-content:space-between"><span class="sm"><b>Neu bei Kill Team?</b> Das Tutorial erklärt Aufbau und Ablauf von Anfang bis Ende, das Beispielspiel zeigt eine ganze Partie.</span><span class="row"><button data-a="tut-open" data-v="0">Tutorial starten</button><button data-ex="open">▶ Beispielspiel</button></span></div></div>
 <div class="fg"><label class="f">Spielmodus<select data-f="mode">${modeOpts(C.mode)}</select></label>
 ${
   ML(C.mode) === 'pvp'
     ? `<label class="f">Missionspaket<select data-f="pack">${PACKLIST.map(k => `<option value="${k}" ${C.pack === k ? 'selected' : ''}>${PACKS[k].n}</option>`).join('')}</select></label>
 <label class="f">Crit Op<span class="selib"><select data-f="crit"><option value="">Später festlegen</option>${P.crit.map(c => `<option ${C.crit === c[0] ? 'selected' : ''}>${esc(c[0])}</option>`).join('')}</select>${C.crit ? ib(opKey(C.crit), C.crit + ' erklären') : ib('g|crit', 'Crit Op erklären')}</span></label>`
     : ''
 }
 <label class="f">Killzone<select data-f="kz">${Object.entries(KZ)
   .map(([k, z]) => `<option value="${k}" ${C.kz === k ? 'selected' : ''}>${z.n}${KZ3D.includes(k) ? ' (3D)' : ''}</option>`)
   .join('')}</select></label>${layoutSel()}</div>${layoutNote()}
 ${ML(C.mode) === 'pvp' && C.crit ? `<p class="hint"><b>${esc(C.crit)}</b>${ib(opKey(C.crit), C.crit + ' erklären')} ${esc((P.crit.find(c => c[0] === C.crit) || ['', ''])[1])}</p>` : ''}${P.scout && ML(C.mode) === 'pvp' ? '<p class="hint">Approved Ops 2024 nutzt noch den Scouting-Schritt und keine Initiativkarten.</p>' : ''}
 ${frSetup()}<p class="sm">${lnk(P.url, P.n + ' auf Wahapedia')} · ${lnk(KZ[C.kz].url, 'Killzone ' + KZ[C.kz].n)}</p></div>
 <div class="sec" data-ss="p0"><h2 style="color:var(--p0)">${pve() ? 'Euer Kill Team' : 'Spieler 1'}</h2>${playerBox(0)}</div>
 <div class="sec" data-ss="p1"><h2 style="color:${col(1)}">${pve() ? 'Gegner: NPOs' : 'Spieler 2'}</h2>${pve() ? npoBox() : playerBox(1)}</div>
 <div class="nav"><div class="nx" id="setwhy"></div>${g() ? '<button data-a="back">Zurück zum Spiel</button>' : ''}<button class="pri" data-a="start">${g() ? 'Neues Spiel starten' : 'Spiel starten →'}</button></div>`;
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
  if (!C.p[0].roster.length) return 'Trage Operatoren für ' + pname(0) + ' ein.';
  if (pve() && !C.npo.length) return 'Füge mindestens einen NPO hinzu.';
  if (!pve() && !C.p[1].roster.length) return 'Trage Operatoren für ' + pname(1) + ' ein.';
  return '';
}
function setWhy() {
  const w = setupProblem(),
    el = $('setwhy');
  if (el) el.textContent = w || 'Bereit. Ein laufendes Spiel wird dabei ersetzt.';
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
  $('b-tut').textContent = tu ? 'Tutorial schließen' : 'Tutorial';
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

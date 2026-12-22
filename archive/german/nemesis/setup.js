/* nemesis/setup: Nemesis setup screen */
/* ---------- Aufstellung ---------- */
function nemBox(s, npo) {
  const C = nC(),
    c = nemGet(s),
    Z = NSZ[c.sz],
    u = nemSelUsed(c),
    m = nemTrMax(c),
    al = NALG[c.alg],
    P = nemProf(c),
    err = nemErr(c, 'Nemesis');
  const lockA = npo && njo();
  if (lockA) c.alg = C.nalg;
  const sel = (f, opts, cur, dis) =>
    `<select data-nf="${f}" data-s="${s}" ${dis ? 'disabled' : ''}>${opts.map(([k, n]) => `<option value="${k}" ${cur === k ? 'selected' : ''}>${esc(n)}</option>`).join('')}</select>`;
  const rsel = c.wp.filter(x => NWPI[x] && NWPI[x][2] === 'R' && x !== 'twinned'),
    msel = c.wp.filter(x => NWPI[x] && NWPI[x][2] === 'M' && x !== 'paired');
  return `<h3>${npo ? 'NEMESIS-NPO' : 'Euer Nemesis'}${ib('nr|nemesis', 'Nemesis-Operatoren erklären')}</h3>
 <div class="fg"><label class="f">Vorlage${sel('pre', [['', 'Eigener Nemesis']].concat(Object.entries(NPRE).map(([k, p]) => [k, p.name + ' ‘' + p.nick + '’'])), c.pre)}</label>
 <label class="f">Name<input data-nf="name" data-s="${s}" value="${esc(c.name)}" placeholder="z. B. Redemptor Dreadnought"></label><label class="f">Beiname<input data-nf="nick" data-s="${s}" value="${esc(c.nick)}" placeholder="optional"></label>
 <label class="f">Fraktion${sel(
   'alg',
   Object.entries(NALG).map(([k, a]) => [k, a[0]]),
   c.alg,
   lockA,
 )}</label><label class="f">Größe${sel(
   'sz',
   Object.entries(NSZ).map(([k, z]) => [k, z.n + ' · ' + z.w + ' W · Control ' + z.ctl]),
   c.sz,
 )}</label>${
   npo
     ? `<label class="f">Verhalten${sel(
         'beh',
         ['nB', 'nM', 'nBT', 'nG'].map(k => [k, BEHN[k].n]),
         c.beh,
       )}</label>`
     : ''
 }</div>
 ${c.pre && NPRE[c.pre] ? `<p class="hint">Beispiel aus dem Buch, gedacht für ${esc(NPRE[c.pre].team)}.</p>` : ''}${lockA ? '<p class="hint">Ein NEMESIS-NPO hat dieselbe Fraktion wie die übrigen NPOs.</p>' : `<p class="hint">Die Fraktion muss zu deinem Kill Team passen (etwa IMPERIUM für Angels of Death und Sanctifiers, CHAOS für Plague Marines und Goremongers).</p>`}
 <p class="sm">Control ${Z.ctl} · Move ${Z.mv}" · Save ${Z.sv}+ · ${Z.w} Wunden · <b>${al[1]}</b>${ib('nr|' + c.alg, al[1] + ' erklären')}</p>
 <h3 style="font-size:18px">Waffen <span class="sm" style="color:${u > Z.ws ? 'var(--red)' : 'var(--mut)'}">(${u}/${Z.ws} Auswahlen)</span></h3>
 <div class="eq nwp">${NWP.map(w => `<label title="${esc(w[11] || w[7] || '')}"><input type="checkbox" data-nf="wp" data-s="${s}" data-k="${w[0]}" ${c.wp.includes(w[0]) ? 'checked' : ''}><span class="eqn">${esc(w[1])}${w[8] !== 1 ? ` <span class="mut">(${w[8]})</span>` : ''}${w[2] === 'M' ? ' <span class="mut">· Nahkampf</span>' : ''}</span></label>`).join('')}</div>
 ${c.wp.includes('twinned') ? `<label class="f">Twinned gilt für${sel('mod', [['', 'Waffe wählen…']].concat(rsel.map(x => [x, NWPI[x][1]])), c.mod.twinned || '').replace('data-nf="mod"', 'data-nf="mod" data-k="twinned"')}</label>` : ''}${c.wp.includes('paired') ? `<label class="f">Paired gilt für${sel('mod', [['', 'Waffe wählen…']].concat(msel.map(x => [x, NWPI[x][1]])), c.mod.paired || '').replace('data-nf="mod"', 'data-nf="mod" data-k="paired"')}</label>` : ''}
 <h3 style="font-size:18px">Nemesis-Eigenschaften <span class="sm" style="color:${c.tr.length > m ? 'var(--red)' : 'var(--mut)'}">(${c.tr.length}/${m})</span></h3>
 <div class="eq">${NTR.map(t => `<label title="${esc(t[2])}"><input type="checkbox" data-nf="tr" data-s="${s}" data-k="${t[0]}" ${c.tr.includes(t[0]) ? 'checked' : ''}><span class="eqn">${esc(t[1])}</span>${ib('nr|' + t[0], t[1] + ' erklären')}</label>`).join('')}</div>
 <p class="hint">Eine Eigenschaft ist Pflicht, jede ungenutzte Waffen-Auswahl bringt eine weitere.</p>
 ${P.wp.length ? `<details class="box"><summary><b>Datenkarte</b></summary>${wpTable({ wp: P.wp })}<p class="hint">Eigenschaften, die Waffen dauerhaft ändern (Fury, Waaagh!, Twinned, Paired), sind eingerechnet.</p></details>` : ''}${err ? `<p class="hint" style="color:var(--red)">${esc(err)}</p>` : ''}`;
}
function nemCount(s) {
  const C = nC(),
    c = nemGet(s),
    n = C.nnorm[s] || 10,
    row = NTAB[Math.max(5, Math.min(14, n))];
  const i = ['S', 'M', 'L'].indexOf(c.sz);
  const have = C.p[s].roster.length;
  return `<div class="row" style="margin-top:6px"><label class="f" style="min-width:150px">Normale Teamgröße<input type="number" min="5" max="14" data-nf="nnorm" data-s="${s}" value="${n}"></label><span class="sm">Mit ${{ S: 'kleinem', M: 'mittlerem', L: 'großem' }[c.sz]} Nemesis: <b>${row[i]}</b> weitere Operatoren${have > row[i] ? ` <span style="color:var(--red)">(eingetragen: ${have})</span>` : ''}. Klein ${row[0]} · mittel ${row[1]} · groß ${row[2]}.</span></div><p class="hint">Die übrigen Operatoren müssen die Auswahlregeln des Teams erfüllen, Pflicht-Operatoren wie der LEADER dürfen aber fehlen.</p>`;
}
function npoBoxN() {
  const C = nC(),
    id = nmId(),
    M = NMIS[id],
    bud = nBudget(),
    pts = nPts();
  const L = Object.entries(NPOD).filter(([k, d]) => d[0] === C.nalg);
  let h = `<div class="pbox" style="--c:var(--npo)"><div class="fg"><label class="f">Fraktion der NPOs<select data-nf="nalg">${Object.entries(
    NALG,
  )
    .map(([k, a]) => `<option value="${k}" ${C.nalg === k ? 'selected' : ''}>${esc(a[0])}</option>`)
    .join('')}</select></label></div>`;
  if (M.set === 'jo') {
    const on = nemOn(1);
    h += `<label class="ckl"><input type="checkbox" data-nf="nemon" data-s="1" ${on ? 'checked' : ''}> Die NPOs haben einen NEMESIS-NPO</label>${on ? `<div class="pbox nembox">${nemBox(1, true)}</div>` : ''}<table class="vp"><thead><tr><th>NEMESIS-NPO</th><th>ohne</th><th>klein</th><th>mittel</th><th>groß</th></tr></thead><tbody><tr><td>Start-Punkte</td><td>${M.pts.N}</td><td>${M.pts.S}</td><td>${M.pts.M}</td><td>${M.pts.L}</td></tr></tbody></table>`;
  }
  if (id === 'amb1')
    h += `<p class="sm">Die Ambull-Seite (Ambull und zwei Borewyrm Infestations) führt der Tracker. Dazu kommen die Wachposten: W6+10 Punkte.</p><div class="row"><button data-a="n:amb1pts">W6+10 würfeln</button><span class="sm">${C.amb1 ? 'Gewürfelt: <b>' + C.amb1 + '</b> Punkte' : 'noch nicht gewürfelt'}</span></div>`;
  if (id === 'arc1')
    h += `<p class="sm">Der Archivist beginnt auf eurer Seite, der Tracker führt ihn. Die NPOs starten mit 15 Punkten.</p>`;
  h += `<h3>NPOs <span class="sm" style="color:${pts > bud ? 'var(--red)' : 'var(--mut)'}">${fpt(pts)}/${fpt(bud)} Punkte</span></h3><div class="ros">${C.nnpo
    .map((n, j) => {
      const d = NPOD[n.k];
      return `<div class="r p"><input data-nf="npn" data-j="${j}" value="${esc(n.name)}" placeholder="${esc(d[1])}" aria-label="Name"><span class="sm mut" style="align-self:center">${esc(d[1])} · ${fpt(d[6])} P</span>${d[8] ? `<label class="ckl sm" style="align-self:center;margin:0"><input type="checkbox" data-nf="npb" data-j="${j}" ${n.b ? 'checked' : ''}> ${esc(behOf(d[8][0]).n)} ${esc(d[8][1])}</label>` : `<span class="sm" style="align-self:center">${esc(behOf(d[7]).n)}</span>`}<button data-a="n:npdel" data-j="${j}" aria-label="Entfernen">✕</button></div>`;
    })
    .join('')}</div>
 <div class="acts">${L.map(([k, d]) => `<span class="pw"><button data-a="n:npadd" data-k="${k}">+ ${esc(d[1])}<i>${fpt(d[6])} P</i></button>${ib('nd|' + k, d[1] + ' erklären')}</span>`).join('')}</div>
 <p class="hint">Nicht ausgegebene Punkte kommen in den Verstärkungspool. Wer schwerer oder leichter spielen will, startet mit einem Punkt mehr oder weniger und gibt bei jeder Verstärkung einen Punkt mehr oder weniger.</p></div>`;
  return h;
}
function nMisSel() {
  const C = nC();
  if (ML(C.mode) === 'njo')
    return `<label class="f">Mission<select data-nf="nm">${NJOM.map(k => {
      const M = NMIS[k];
      return `<option value="${k}" ${C.nm === k ? 'selected' : ''}>${esc(M.pk + ' ' + M.nr + ': ' + M.n)}</option>`;
    }).join('')}</select></label>`;
  return `<label class="f">Mission<select data-nf="nv"><option value="strat" ${C.nv === 'strat' ? 'selected' : ''}>Nemesis Ops: über Strategien bestimmen</option>${NVSM.map(
    k => {
      const M = NMIS[k];
      return `<option value="${k}" ${C.nv === k ? 'selected' : ''}>${esc(M.pk + ' ' + M.nr + ': ' + M.n)}</option>`;
    },
  ).join('')}</select></label>`;
}
function nMisCard() {
  const C = nC(),
    id = nmId(),
    M = NMIS[id];
  let h = `<div class="box"><h3>${esc(M.pk)} ${M.nr}: ${esc(M.n)}${ib('nm|' + id, M.n + ' erklären')}</h3><p class="sm">${esc(M.sum)}</p>`;
  if (ML(C.mode) === 'nvs' && C.nv === 'strat') {
    h += `<div class="fg">${[0, 1].map(s => `<label class="f">${esc(pname(s))}: Strategie (verdeckt)<select data-nf="nst" data-s="${s}"><option value="0">wählen…</option>${[1, 2, 3].map(v => `<option value="${v}" ${+C.nst[s] === v ? 'selected' : ''}>${v} · ${NSTRAT[v]}</option>`).join('')}</select></label>`).join('')}</div><p class="hint">Gleiche Strategie: 01 Territorial Gains. Advance + Hold: 04 Fracture Defences. Hold + Manoeuvre: 02 Flanking Strike. Manoeuvre + Advance: 03 Counterassault.</p>`;
  }
  const r = nRoles(id);
  if (r) {
    if (ML(C.mode) === 'nvs' && C.nv !== 'strat')
      h += `<label class="f">Wer ist ${r[0] === r[1] ? '' : ''}${{ no2: 'Holding', no3: 'Advancing', no4: 'Advancing' }[id]}-Spieler?<select data-nf="nra">${[0, 1].map(s => `<option value="${s}" ${(+C.nra ? 1 : 0) === s ? 'selected' : ''}>${esc(pname(s))}</option>`).join('')}</select></label>`;
    h += `<p class="sm">Rollen: ${esc(pname(0))} ist <b>${r[0]}</b>, ${esc(pname(1))} ist <b>${r[1]}</b>.</p>`;
  }
  if (id === 'jo4')
    h += `<label class="f">Eure Rolle<select data-nf="nrole"><option value="off" ${C.nrole === 'off' ? 'selected' : ''}>Offence</option><option value="def" ${C.nrole === 'def' ? 'selected' : ''}>Defence</option></select></label>`;
  if (id === 'amb1')
    h += `<label class="f" style="max-width:220px">Ziel-Marker auf der Karte<input type="number" min="1" max="8" data-nf="nobj" value="${C.nobj}"></label>`;
  const hist = ML(C.mode) === 'njo' ? C.ncamp.jo : C.ncamp.no;
  if (hist.length)
    h += `<p class="sm">Kampagne bisher: ${hist.map(x => esc((NMIS[x.m] || { nr: '?' }).nr + ' ' + (x.r || (x.w >= 0 ? pname(x.w) + ' gewinnt' : 'Unentschieden')))).join(' → ')} <button class="mini" data-a="n:camp0">Kampagne zurücksetzen</button></p>`;
  return (
    h +
    `<p class="sm">${nLink(M.a, 'Mission und Karte auf Wahapedia')}${M.pdf ? ' · ' + xlnk(M.pdf, 'Offizielles Missionspaket (PDF)') : ''} · Die Missionskarte ist im Killzone-Tab als 3D-Modell und Kartenansicht nachgebaut.</p></div>`
  );
}
function renderNemSetup() {
  nSyncLay();
  const C = nC(),
    id = nmId(),
    M = NMIS[id];
  const nemSec = s => {
    if (ML(C.mode) === 'njo' && s === 0) {
      const on = nemOn(0);
      return `<div class="pbox nembox" style="--c:var(--tp)"><label class="ckl"><input type="checkbox" data-nf="nemon" data-s="0" ${on ? 'checked' : ''}> Mit eigenem NEMESIS-Operator spielen</label>${on ? nemBox(0, false) + nemCount(0) : ''}${id === 'arc1' ? '<p class="hint">Der Archivist kämpft zu Beginn auf eurer Seite. Ob er die Teamgröße wie ein kleiner Nemesis verringert, sagt die Mission nicht ausdrücklich; klärt das vor dem Spiel.</p>' : ''}</div>`;
    }
    if (ML(C.mode) === 'nvs')
      return M.set === 'no'
        ? `<div class="pbox nembox" style="--c:var(--tp)">${nemBox(s, false)}${nemCount(s)}</div>`
        : `<p class="hint">In ${esc(M.n)} spielt jeder sein normales Kill Team ohne Nemesis.</p>`;
    return '';
  };
  $('setup').innerHTML =
    `<div class="sec" data-ss="gen"><div class="row" style="justify-content:space-between;align-items:center"><h2 style="margin:0">Aufstellung</h2><button class="warn" data-a="resetall" title="Laufendes Spiel und alle gespeicherten Auswahlen löschen">Alles zurücksetzen</button></div><p class="mut">Nemesis Dossier: ${ML(C.mode) === 'njo' ? 'Joint Ops gegen NPOs, solo oder im Koop. Im Koop seid ihr zusammen ein Spieler.' : 'Nemesis Ops und Adversary Ops, Spieler gegen Spieler.'}</p><div class="box tt-ex"><div class="row" style="justify-content:space-between"><span class="sm"><b>Neu im Modus?</b> Das Tutorial erklärt ihn Schritt für Schritt.</span><button data-a="tut-open" data-v="0">Tutorial starten</button></div></div>
 <div class="fg"><label class="f">Spielmodus<select data-f="mode">${modeOpts(C.mode)}</select></label>${nMisSel()}
 <label class="f">Killzone<select data-f="kz">${Object.entries(KZ)
   .map(([k, z]) => `<option value="${k}" ${C.kz === k ? 'selected' : ''}>${z.n}</option>`)
   .join('')}</select></label>${layoutSel()}</div>${nMisCard()}${frSetup()}</div>
 <div class="sec" data-ss="p0"><h2 style="color:var(--p0)">${ML(C.mode) === 'njo' ? 'Euer Kill Team' : 'Spieler 1'}</h2>${playerBox(0)}${nemSec(0)}</div>
 <div class="sec" data-ss="p1"><h2 style="color:${col(1)}">${ML(C.mode) === 'njo' ? (id === 'amb1' ? 'Gegner: Wachposten-NPOs' : 'Gegner: NPOs') : 'Spieler 2'}</h2>${ML(C.mode) === 'njo' ? npoBoxN() : playerBox(1) + nemSec(1)}</div>
 <div class="nav"><div class="nx" id="setwhy"></div>${g() ? '<button data-a="back">Zurück zum Spiel</button>' : ''}<button class="pri" data-a="start">${g() ? 'Neues Spiel starten' : 'Spiel starten →'}</button></div>`;
  setWhy();
}
function nSetupProblem() {
  const C = nC(),
    id = nmId(),
    M = NMIS[id];
  if (!C.p[0].roster.length) return 'Trage Operatoren für ' + pname(0) + ' ein.';
  if (ML(C.mode) === 'njo') {
    if (!C.nnpo.length) return 'Füge NPOs hinzu (' + fpt(nBudget()) + ' Punkte).';
    if (id === 'amb1' && !C.amb1) return 'Würfle die Punkte der Wachposten aus (W6+10).';
    if (nPts() > nBudget() + 1e-9) return 'Zu viele NPO-Punkte: ' + fpt(nPts()) + ' von ' + fpt(nBudget()) + '.';
    for (const s of [0, 1])
      if (nemOn(s)) {
        const e = nemErr(nemGet(s), s ? 'NEMESIS-NPO' : 'Euer Nemesis');
        if (e) return e;
      }
    return '';
  }
  if (!C.p[1].roster.length) return 'Trage Operatoren für ' + pname(1) + ' ein.';
  if (C.nv === 'strat' && (!+C.nst[0] || !+C.nst[1])) return 'Beide Spieler wählen verdeckt eine Strategie.';
  if (M.set === 'no')
    for (const s of [0, 1]) {
      const e = nemErr(nemGet(s), 'Nemesis von ' + pname(s));
      if (e) return e;
    }
  return '';
}

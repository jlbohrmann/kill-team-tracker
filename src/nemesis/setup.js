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
  return `<h3>${npo ? 'NEMESIS NPO' : 'Your Nemesis'}${ib('nr|nemesis', 'Explain Nemesis operatives')}</h3>
 <div class="fg"><label class="f">Template${sel('pre', [['', 'Custom Nemesis']].concat(Object.entries(NPRE).map(([k, p]) => [k, p.name + ' ‘' + p.nick + '’'])), c.pre)}</label>
 <label class="f">Name<input data-nf="name" data-s="${s}" value="${esc(c.name)}" placeholder="e.g. Redemptor Dreadnought"></label><label class="f">Epithet<input data-nf="nick" data-s="${s}" value="${esc(c.nick)}" placeholder="optional"></label>
 <label class="f">Faction${sel(
   'alg',
   Object.entries(NALG).map(([k, a]) => [k, a[0]]),
   c.alg,
   lockA,
 )}</label><label class="f">Size${sel(
   'sz',
   Object.entries(NSZ).map(([k, z]) => [k, z.n + ' · ' + z.w + ' W · Control ' + z.ctl]),
   c.sz,
 )}</label>${
   npo
     ? `<label class="f">Behaviour${sel(
         'beh',
         ['nB', 'nM', 'nBT', 'nG'].map(k => [k, BEHN[k].n]),
         c.beh,
       )}</label>`
     : ''
 }</div>
 ${c.pre && NPRE[c.pre] ? `<p class="hint">Example from the book, intended for ${esc(NPRE[c.pre].team)}.</p>` : ''}${lockA ? '<p class="hint">A NEMESIS NPO has the same faction as the other NPOs.</p>' : `<p class="hint">The faction must match your kill team (e.g. IMPERIUM for Angels of Death and Sanctifiers, CHAOS for Plague Marines and Goremongers).</p>`}
 <p class="sm">Control ${Z.ctl} · Move ${Z.mv}" · Save ${Z.sv}+ · ${Z.w} wounds · <b>${al[1]}</b>${ib('nr|' + c.alg, al[1] + ' reveal')}</p>
 <h3 style="font-size:18px">Weapons <span class="sm" style="color:${u > Z.ws ? 'var(--red)' : 'var(--mut)'}">(${u}/${Z.ws} selections)</span></h3>
 <div class="eq nwp">${NWP.map(w => `<label title="${esc(w[11] || w[7] || '')}"><input type="checkbox" data-nf="wp" data-s="${s}" data-k="${w[0]}" ${c.wp.includes(w[0]) ? 'checked' : ''}><span class="eqn">${esc(w[1])}${w[8] !== 1 ? ` <span class="mut">(${w[8]})</span>` : ''}${w[2] === 'M' ? ' <span class="mut">· melee</span>' : ''}</span></label>`).join('')}</div>
 ${c.wp.includes('twinned') ? `<label class="f">Twinned applies to${sel('mod', [['', 'Select weapon…']].concat(rsel.map(x => [x, NWPI[x][1]])), c.mod.twinned || '').replace('data-nf="mod"', 'data-nf="mod" data-k="twinned"')}</label>` : ''}${c.wp.includes('paired') ? `<label class="f">Paired applies to${sel('mod', [['', 'Select weapon…']].concat(msel.map(x => [x, NWPI[x][1]])), c.mod.paired || '').replace('data-nf="mod"', 'data-nf="mod" data-k="paired"')}</label>` : ''}
 <h3 style="font-size:18px">Nemesis traits <span class="sm" style="color:${c.tr.length > m ? 'var(--red)' : 'var(--mut)'}">(${c.tr.length}/${m})</span></h3>
 <div class="eq">${NTR.map(t => `<label title="${esc(t[2])}"><input type="checkbox" data-nf="tr" data-s="${s}" data-k="${t[0]}" ${c.tr.includes(t[0]) ? 'checked' : ''}><span class="eqn">${esc(t[1])}</span>${ib('nr|' + t[0], t[1] + ' reveal')}</label>`).join('')}</div>
 <p class="hint">One trait is mandatory; each unused weapon selection grants another.</p>
 ${P.wp.length ? `<details class="box"><summary><b>Datacard</b>${ib('dcm|' + s, 'Full datacard of the Nemesis')}</summary>${wpTable({ wp: P.wp })}<p class="hint">Traits that permanently change weapons (Fury, Waaagh!, Twinned, Paired) are included.</p></details>` : ''}${err ? `<p class="hint" style="color:var(--red)">${esc(err)}</p>` : ''}`;
}
function nemCount(s) {
  const C = nC(),
    c = nemGet(s),
    n = nNorm(s),
    row = NTAB[Math.max(5, Math.min(14, n))],
    td = TD[C.p[s].team];
  return `<div class="box nemcap"><p class="sm">With a ${NSZN[c.sz]} Nemesis you select <b>${nCap(s)} other operatives</b> (normally ${n}). Small: ${row[0]} · medium: ${row[1]} · large: ${row[2]}.</p>${
    td && td.size
      ? ''
      : `<label class="f" style="max-width:260px">Normal number of operatives of your kill team<input type="number" min="5" max="14" data-nf="nnorm" data-s="${s}" value="${n}"></label>`
  }</div>`;
}
function npoBoxN() {
  const C = nC(),
    id = nmId(),
    M = NMIS[id],
    bud = nBudget(),
    pts = nPts();
  const L = Object.entries(NPOD).filter(([k, d]) => d[0] === C.nalg);
  let h = `<div class="pbox" style="--c:var(--npo)"><div class="fg"><label class="f">NPO faction<select data-nf="nalg">${Object.entries(
    NALG,
  )
    .map(([k, a]) => `<option value="${k}" ${C.nalg === k ? 'selected' : ''}>${esc(a[0])}</option>`)
    .join('')}</select></label></div>`;
  if (M.set === 'jo') {
    const on = nemOn(1);
    h += `<label class="ckl"><input type="checkbox" data-nf="nemon" data-s="1" ${on ? 'checked' : ''}> The NPOs have a NEMESIS NPO</label>${on ? `<div class="pbox nembox">${nemBox(1, true)}</div>` : ''}<p class="sm">Decide this first: it sets the points for the other NPOs.</p><table class="vp"><thead><tr><th>NEMESIS NPO</th><th>none</th><th>small</th><th>medium</th><th>large</th></tr></thead><tbody><tr><td>Starting points</td><td>${M.pts.N}</td><td>${M.pts.S}</td><td>${M.pts.M}</td><td>${M.pts.L}</td></tr></tbody></table>`;
  }
  if (id === 'amb1')
    h += `<p class="sm">The tracker controls the Ambull side (Ambull and two Borewyrm Infestations). In addition there are the sentries: D6+10 points.</p><div class="row"><button data-a="n:amb1pts">Roll D6+10</button><span class="sm">${C.amb1 ? 'Rolled: <b>' + C.amb1 + '</b> points' : 'not rolled yet'}</span></div>`;
  if (id === 'arc1') h += `<p class="sm">The Archivist starts on your side; the tracker controls him. The NPOs start with 15 points.</p>`;
  const wait = id === 'amb1' && !C.amb1;
  h += `<h3>${id === 'amb1' ? 'Sentry NPOs' : 'NPOs'} <span class="sm" style="color:${pts > bud ? 'var(--red)' : 'var(--mut)'}">${fpt(pts)} of ${fpt(bud)} points</span></h3><div class="nadds">${L.map(
    ([k, d]) => {
      const n = C.nnpo.filter(x => x.k === k).length,
        no = wait || pts + d[6] > bud + 1e-9;
      return `<div class="nadd ${n ? 'on' : ''}"><div class="nn"><b>${esc(d[1])}</b>${ib('nd|' + k, d[1] + ' reveal')}</div><div class="ns"><b>${fpt(d[6])} point${d[6] === 1 ? '' : 's'}</b> · APL ${d[2]} · Move ${d[3]}" · Save ${d[4]}+ · ${d[5]} wounds</div><div class="nc"><button data-a="n:npadd" data-d="1" data-k="${k}" aria-label="Remove one ${esc(d[1])}" ${n ? '' : 'disabled'}>−</button><b>${n}</b><button data-a="n:npadd" data-k="${k}" aria-label="Add one ${esc(d[1])}" title="${no ? 'Not enough points left' : ''}" ${no ? 'disabled' : ''}>+</button></div></div>`;
    },
  ).join('')}</div>
 <p class="hint">${wait ? 'First roll the points of the sentries.' : 'NPOs that cost more than the points left cannot be added.'} Unspent points go into the reinforcement pool. For a harder or easier game, start with one point more or less and add one point more or less for each reinforcement.</p>${
   C.nnpo.length
     ? `<h3>Selected NPOs <span class="sm mut">(${C.nnpo.length})</span></h3><div class="nsel">${C.nnpo
         .map((n, j) => {
           const d = NPOD[n.k];
           return `<div class="nr"><div class="nn"><b>${esc(d[1])}</b><span class="sm mut">${fpt(d[6])} point${d[6] === 1 ? '' : 's'}</span><button data-a="n:npdel" data-j="${j}" aria-label="Remove ${esc(d[1])}">✕</button></div><input data-nf="npn" data-j="${j}" value="${esc(n.name)}" placeholder="Own name (optional)" aria-label="Own name of ${esc(d[1])}">${d[8] ? `<label class="ckl sm"><input type="checkbox" data-nf="npb" data-j="${j}" ${n.b ? 'checked' : ''}><span>${esc(behOf(d[8][0]).n)} ${esc(d[8][1])} (otherwise ${esc(behOf(d[7]).n)})</span></label>` : `<span class="sm mut">Behaviour: ${esc(behOf(d[7]).n)}</span>`}</div>`;
         })
         .join('')}</div>`
     : ''
 }</div>`;
  return h;
}
function nMisSel() {
  const C = nC();
  if (ML(C.mode) === 'njo')
    return `<label class="f">Mission<select data-nf="nm">${NJOM.map(k => {
      const M = NMIS[k];
      return `<option value="${k}" ${C.nm === k ? 'selected' : ''}>${esc(M.pk + ' ' + M.nr + ': ' + M.n)}</option>`;
    }).join('')}</select></label>`;
  return `<label class="f">Mission<select data-nf="nv"><option value="strat" ${C.nv === 'strat' ? 'selected' : ''}>Nemesis Ops: determine via strategies</option>${NVSM.map(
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
  let h = `<div class="box"><h3>${esc(M.pk)} ${M.nr}: ${esc(M.n)}${ib('nm|' + id, M.n + ' reveal')}</h3><p class="sm">${esc(M.sum)}</p>`;
  if (ML(C.mode) === 'nvs' && C.nv === 'strat') {
    h += `<div class="fg">${[0, 1].map(s => `<label class="f">${esc(pname(s))}: strategy (hidden)<select data-nf="nst" data-s="${s}"><option value="0">select…</option>${[1, 2, 3].map(v => `<option value="${v}" ${+C.nst[s] === v ? 'selected' : ''}>${v} · ${NSTRAT[v]}</option>`).join('')}</select></label>`).join('')}</div><p class="hint">Same strategy: 01 Territorial Gains. Advance + Hold: 04 Fracture Defences. Hold + Manoeuvre: 02 Flanking Strike. Manoeuvre + Advance: 03 Counterassault.</p>`;
  }
  const r = nRoles(id);
  if (r) {
    if (ML(C.mode) === 'nvs' && C.nv !== 'strat')
      h += `<label class="f">Who is the ${r[0] === r[1] ? '' : ''}${{ no2: 'Holding', no3: 'Advancing', no4: 'Advancing' }[id]} player?<select data-nf="nra">${[0, 1].map(s => `<option value="${s}" ${(+C.nra ? 1 : 0) === s ? 'selected' : ''}>${esc(pname(s))}</option>`).join('')}</select></label>`;
    h += `<p class="sm">Roles: ${esc(pname(0))} is <b>${r[0]}</b>, ${esc(pname(1))} is <b>${r[1]}</b>.</p>`;
  }
  if (id === 'jo4')
    h += `<label class="f">Your role<select data-nf="nrole"><option value="off" ${C.nrole === 'off' ? 'selected' : ''}>Offence</option><option value="def" ${C.nrole === 'def' ? 'selected' : ''}>Defence</option></select></label>`;
  if (id === 'amb1')
    h += `<label class="f" style="max-width:220px">Objective markers on the map<input type="number" min="1" max="8" data-nf="nobj" value="${C.nobj}"></label>`;
  const hist = ML(C.mode) === 'njo' ? C.ncamp.jo : C.ncamp.no;
  if (hist.length)
    h += `<p class="sm">Campaign so far: ${hist.map(x => esc((NMIS[x.m] || { nr: '?' }).nr + ' ' + (x.r || (x.w >= 0 ? pname(x.w) + ' wins' : 'Draw')))).join(' → ')} <button class="mini" data-a="n:camp0">Reset campaign</button></p>`;
  return (
    h +
    `<p class="sm">${nLink(M.a, 'Mission and map on Wahapedia')}${M.pdf ? ' · ' + xlnk(M.pdf, 'Official mission pack (PDF)') : ''} · The mission map is built in the killzone tab as a 3D model and map view.</p></div>`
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
      return `<div class="pbox nembox" style="--c:var(--tp)"><label class="ckl"><input type="checkbox" data-nf="nemon" data-s="0" ${on ? 'checked' : ''}> Play with your own NEMESIS operative</label>${on ? nemBox(0, false) + nemCount(0) : ''}${id === 'arc1' ? '<p class="hint">The Archivist fights on your side at the start. The mission doesn\'t explicitly say whether he reduces the kill team size like a small Nemesis; agree on this before the game.</p>' : ''}</div>`;
    }
    if (ML(C.mode) === 'nvs')
      return M.set === 'no'
        ? `<div class="pbox nembox" style="--c:var(--tp)">${nemBox(s, false)}${nemCount(s)}</div>`
        : `<p class="hint">In ${esc(M.n)} each player plays their normal kill team without a Nemesis.</p>`;
    return '';
  };
  $('setup').innerHTML =
    `<div class="sec" data-ss="gen"><div class="row" style="justify-content:space-between;align-items:center"><h2 style="margin:0">Setup</h2><button class="warn" data-a="resetall" title="Delete the current game and all saved selections">Reset everything</button></div><p class="mut">Nemesis Dossier: ${ML(C.mode) === 'njo' ? 'Joint Ops against NPOs, solo or in co-op. In co-op you are one player together.' : 'Nemesis Ops and Adversary Ops, player vs player.'}</p><div class="box tt-ex"><div class="row" style="justify-content:space-between"><span class="sm"><b>New to this mode?</b> The tutorial explains it step by step${ML(C.mode) === 'njo' ? ', the example game shows a whole mission' : ''}.</span><span class="row"><button data-a="tut-open" data-v="0">Start tutorial</button>${ML(C.mode) === 'njo' ? '<button data-ex="open" data-scn="njo">▶ Example game</button>' : ''}</span></div></div>
 <div class="fg"><label class="f">Game mode<select data-f="mode">${modeOpts(C.mode)}</select></label>${nMisSel()}
 ${kzSel()}${layoutSel()}</div>${nMisCard()}${frSetup()}</div>
 <div class="sec" data-ss="p0"><h2 style="color:var(--p0)">${ML(C.mode) === 'njo' ? 'Your kill team' : 'Player 1'}</h2>${playerBox(0, nemSec(0))}</div>
 <div class="sec" data-ss="p1"><h2 style="color:${col(1)}">${ML(C.mode) === 'njo' ? (id === 'amb1' ? 'Opponent: sentry NPOs' : 'Opponent: NPOs') : 'Player 2'}</h2>${ML(C.mode) === 'njo' ? npoBoxN() : playerBox(1, nemSec(1))}</div>
 <div class="nav"><div class="nx" id="setwhy"></div>${g() ? '<button data-a="back">Back to the game</button>' : ''}<button class="pri" data-a="start">${g() ? 'Start new game' : 'Start game →'}</button></div>`;
  setWhy();
}
function nSetupProblem() {
  const C = nC(),
    id = nmId(),
    M = NMIS[id];
  if (!C.p[0].roster.length) return 'Enter operatives for ' + pname(0) + '.';
  for (const s of [0, 1])
    if (nCap(s) != null && C.p[s].roster.length > nCap(s))
      return `${pname(s)}: ${C.p[s].roster.length} operatives selected, no more than ${nCap(s)} allowed${nemOn(s) ? ' alongside a ' + NSZN[nemGet(s).sz] + ' Nemesis' : ''}.`;
  if (ML(C.mode) === 'njo') {
    if (!C.nnpo.length) return 'Add NPOs (' + fpt(nBudget()) + ' points).';
    if (id === 'amb1' && !C.amb1) return "Roll the sentries' points (D6+10).";
    if (nPts() > nBudget() + 1e-9) return 'Too many NPO points: ' + fpt(nPts()) + ' of ' + fpt(nBudget()) + '.';
    for (const s of [0, 1])
      if (nemOn(s)) {
        const e = nemErr(nemGet(s), s ? 'NEMESIS NPO' : 'Your Nemesis');
        if (e) return e;
      }
    return '';
  }
  if (!C.p[1].roster.length) return 'Enter operatives for ' + pname(1) + '.';
  if (C.nv === 'strat' && (!+C.nst[0] || !+C.nst[1])) return 'Both players select a strategy in secret.';
  if (M.set === 'no')
    for (const s of [0, 1]) {
      const e = nemErr(nemGet(s), 'Nemesis of ' + pname(s));
      if (e) return e;
    }
  return '';
}

/* ui/late-selection: Operative selection after the drop zones; faction rules pop-up, datacards */
/* ===== Operatives after drop zones (Approved Ops / Core Book order): in player vs player the game starts with the battle setup; operatives, equipment and Tac Op are selected afterwards, in secret ===== */
const lateSel = () => ML(S.cfg.mode) === 'pvp' && !nem();
function ssLoad() {
  if (!lateSel()) return;
  const old = S.g,
    h = S.hist,
    nm = S.sname,
    v = S.view;
  startGame();
  const n = S.g;
  old.ops = n.ops;
  old.eq = n.eq;
  old.start = n.start;
  S.g = old;
  S.hist = h;
  S.sname = nm;
  S.view = v;
  log(SSL.logRev);
  if (ssSecret()) setTimeout(() => toast(SSL.revealed), 60);
}
function ssSelAdv() {
  const P = PK();
  for (const s of [0, 1]) {
    const p = S.cfg.p[s];
    if (!p.roster.length) return SSL.needOps(pname(s));
    if (ctVetWhy(s)) return ctVetWhy(s);
    {
      const n = eqCount(p.equip || {});
      if (n > 4) return SSL.eqMax(pname(s), n);
    }
    if (P.tac && !tacName(s)) return SSL.needTac(pname(s));
    if (ssSecret() && !ssOk(s)) return SSL.confirm(pname(s), s + 2);
  }
  return '';
}
/* the note below a player: in full where the selection is open, without details where it is secret */
function ssLegalNote(s) {
  const l = (!ssSecret() || ssOk(s)) && ssLegal(s);
  return l && l.length ? `<p class="hint" style="color:var(--redt)">${esc(pname(s))}: this selection does not follow the team rules. ${ssSecret() ? 'Open it to see why.' : esc(l.join(' '))}</p>` : '';
}
function ssStepApply() {
  const G = g(),
    el = $('step');
  if (!G || !el) return;
  const nav = el.querySelector('.nav');
  if (!nav) return;
  let h = G.step === 'pre-setup' ? dzPick() : '';
  if (G.step === 'pre-select' && lateSel()) {
    const sec = ssSecret();
    h = `<div class="box"><h3>${SSL.selT}</h3><p class="sm">${sec ? SSL.selS : SSL.selO}</p>${[0, 1]
      .map(s => {
        const p = S.cfg.p[s],
          n = p.roster.length;
        const st = sec ? (ssOk(s) ? SSL.stOk : SSL.stOpen) : n ? SSL.nOps(n) : SSL.stOpen;
        return `<div class="row" style="margin:6px 0"><b style="color:${col(s)};min-width:110px">${esc(pname(s))}</b><span class="chip">${st}</span><button type="button" data-a="ss-go" data-v="${s}">${sec ? '🔒 ' + SSL.selBtn : SSL.selEd}</button></div>${ssLegalNote(s)}`;
      })
      .join('')}</div>`;
  }
  if (h) nav.insertAdjacentHTML('beforebegin', h);
}
document.addEventListener(
  'click',
  e => {
    const t = e.target.closest && e.target.closest('[data-a]');
    if (!t) return;
    const a = t.dataset.a,
      G = g();
    if (a === 'ss-dz' && G) {
      e.stopPropagation();
      push();
      const o = +t.dataset.v,
        L = curLay(),
        lo = lowSide(L, o),
        k = L.dz.ax === 'y' ? ['below', 'above'] : ['left', 'right'];
      G.dzo = G.dzo === o ? null : o;
      if (G.dzo != null) log(L.empty ? `Colours: ${pname(o)} red, ${pname(1 - o)} blue` : `Drop zones: ${pname(lo)} ${k[0]}, ${pname(1 - lo)} ${k[1]} on the map`);
      render();
    }
    if (a === 'ss-go') {
      e.stopPropagation();
      S.view = 'setup';
      S.stab = 'p' + t.dataset.v;
      SS_OPEN = null;
      tutS().on = false;
      toTop();
      render();
    }
  },
  true,
);
/* ===== In-game reference: faction rules pop-up, datacards with abilities, ploys used this Turning Point ===== */
/* the datacard itself: stats, weapons, options, abilities (t = operative of the stored team data) */
function dcBody(t) {
  const ab = t.ab || [];
  return `<p class="sm">${/^–/.test(t.apl) ? String(t.apl).replace(/^– · /, '') : 'APL ' + t.apl} · ${SSL.mv} ${t.mv}" · ${SSL.sv} ${t.sv}+${t.w ? ` · ${t.w} W` : ''}</p>${t.wp && t.wp.length ? wpTable(t) : ''}${t.lo ? `<p class="hint">${esc(loText(t.lo))}</p>` : ''}<h3 style="font-size:20px;margin-top:10px">${SSL.abil}</h3>${ab.length ? `<ul class="rl">${ab.map(x => `<li><b>${esc(x[0])}:</b> ${esc(x[1])}</li>`).join('')}</ul>` : `<p class="sm mut">${SSL.noAb}</p>`}`;
}
/* datacards in the selection, before there is a game: dct|team|operative, dcn|NPO card (Core Book), dcm|side (Nemesis) */
function dcInfo(a) {
  if (a[0] === 'dct') {
    const t = TD[a[1]] && TD[a[1]].ops.find(x => x.k === a[2]);
    return t ? { t: t.n, s: esc(TEAM[a[1]]) + ' · ' + SSL.dc, h: dcBody(t) + srcLinks(a[1]) } : null;
  }
  if (a[0] === 'dcn') {
    const c = NPOC[a[1]],
      B = c && BEH[c[5]];
    if (!c) return null;
    return {
      t: c[0],
      s: 'NPO · ' + SSL.dc,
      h: `<p class="sm">APL ${c[1]} · ${SSL.mv} ${c[2]}" · ${SSL.sv} ${c[3]} · ${c[4]} W</p>${wpTable(NPOW[a[1]])}${NPOW[a[1]].x ? `<p>${esc(NPOW[a[1]].x)}</p>` : ''}<h3 style="font-size:20px;margin-top:10px">Behaviour: ${esc(B.n)}</h3><p><b>Order:</b> ${esc(B.ord)}</p><p>It performs the first action that is possible:</p><ol>${B.acts.map(x => `<li>${esc(x)}</li>`).join('')}</ol><p>${esc(B.tgt)}</p><p class="hint isrc">${lnk(PACKS.joint.url, 'Full text on Wahapedia')}</p>`,
    };
  }
  const c = nemGet(+a[1]);
  if (!c) return null;
  const Z = NSZ[c.sz],
    P = nemProf(c),
    al = NALG[c.alg],
    tr = c.tr.map(x => NTRI[x]).filter(Boolean);
  return {
    t: c.name || 'Nemesis',
    s: 'NEMESIS · ' + SSL.dc,
    h: `<p class="sm">Control ${Z.ctl} · ${SSL.mv} ${Z.mv}" · ${SSL.sv} ${Z.sv}+ · ${Z.w} W</p>${P.wp.length ? wpTable({ wp: P.wp }) : '<p class="sm mut">No weapons selected yet.</p>'}<h3 style="font-size:20px;margin-top:10px">Traits</h3><ul class="rl">${[[al[1], al[2]]]
      .concat(tr.map(x => [x[1], x[2]]))
      .map(x => `<li><b>${esc(x[0])}:</b> ${esc(x[1])}</li>`)
      .join('')}</ul>${tr.length ? '' : '<p class="sm mut">No Nemesis trait selected yet.</p>'}`,
  };
}
function ssInfo(k) {
  const a = String(k).split('|');
  const ty = a[0];
  if (/^dc[tnm]$/.test(ty)) return dcInfo(a);
  if (ty === 'xdc') {
    const G = g();
    if (!G) return null;
    const s = +a[1],
      o = (G.ops[s] || []).find(x => String(x.id) === a[2]);
    if (!o) return null;
    if (o.card) return Object.assign(dcInfo(['dcn', o.card]), { t: o.name, s: NPOC[o.card][0] + ' · ' + o.w + '/' + o.mw + ' W' });
    const t = tplOf(s, o);
    const h = t
      ? `${dcBody(t)}${o.nem || o.beh ? '' : dcMore(s, o)}<p class="hint">${abOn() ? SSL.abOnT : SSL.abOffT}</p>`
      : `<p class="sm">APL ${o.apl} · ${o.mw} W</p><p class="hint">${SSL.noTpl}</p>`;
    return { t: o.name, s: esc(tname(s)) + ' · ' + SSL.dc + ' · ' + o.w + '/' + o.mw + ' W', h };
  }
  /* ploys used this Turning Point, with their rules */
  if (ty === 'xpl') {
    const s = +a[1],
      G = g(),
      l = G ? S.cfg.p[s].ploys.filter(x => (G.used[s] || {})[x.id]) : [];
    return {
      t: SSL.active,
      s: esc(pname(s)),
      h: l.length
        ? l
            .map(x => {
              const X = plx(s, x.n) || {},
                ch = pchTx(s, x.n);
              return `<div class="fxl" style="--s:${SRC[x.t][1]};margin:8px 0">${srcB(x.t)}<span><b>${esc(x.n)}${ch ? ': ' + esc(ch) : ''}</b>${ib('p|' + s + '|' + x.n, x.n + ' explain')}<br>${(X.e || [x.d || 'No rule entered.']).map(esc).join('<br>')}</span></div>`;
            })
            .join('')
        : '<p class="hint">No ploy used this Turning Point.</p>',
    };
  }
  if (ty === 'xfr') {
    const s = +a[1],
      p = S.cfg.p[s];
    if (!p) return null;
    const t = TD[p.team];
    let h = '';
    if (t && t.fac && t.fac.length)
      h += `<ul class="rl">${t.fac.map(f => `<li><b>${esc(f[0])}:</b> ${esc(f[1])}${f[0] === 'Chapter Tactics' ? esc(frCtTxt(s)) + ctDet(ctAct(s)) : ''}</li>`).join('')}</ul>`;
    else h += `<p class="sm mut">${SSL.noFac}</p>`;
    const pl = p.ploys || [];
    [
      ['S', SSL.sPl],
      ['F', SSL.fPl],
    ].forEach(([ty2, lab]) => {
      const l = pl.filter(x => x.t === ty2 && x.n);
      if (!l.length) return;
      h += `<h3 style="font-size:20px;margin-top:10px">${lab}</h3><ul class="rl">${l
        .map(x => {
          const X = plx(s, x.n);
          return `<li><b>${esc(x.n)}</b> (${esc(x.c)}CP)${X ? ` <button type="button" class="ib" data-a="info" data-k="p|${s}|${esc(x.n)}" aria-label="${esc(x.n)}">i</button>` : ''}${!X && x.d ? ': ' + esc(x.d) : ''}</li>`;
        })
        .join('')}</ul>`;
    });
    h += `<p class="hint">${frOn() ? SSL.frOnT : SSL.frOffT}</p><p class="sm">${GWPDF[p.team] ? xlnk(GWPDF[p.team], SSL.pdf) + ' · ' : ''}${p.team && p.team !== 'custom' && TEAM[p.team] ? lnk('kill-teams/' + p.team, SSL.wah) : ''}</p>`;
    return { t: SSL.frT + ': ' + tname(s), s: esc(pname(s)), h };
  }
  return null;
}
function ssScoreApply() {
  const G = g(),
    el = $('score');
  if (!G || !el || el.hidden) return;
  const pls = el.querySelectorAll('.pl');
  [0, 1].forEach(s => {
    const box = pls[s];
    if (!box || (s === 1 && pve())) return;
    const p = S.cfg.p[s];
    if (!p) return;
    const u = (G.used && G.used[s]) || {};
    const names = Object.keys(u)
      .filter(id => id !== 'cr' && u[id])
      .map(id => (p.ploys.find(x => String(x.id) === id) || {}).n)
      .filter(Boolean);
    let h = '';
    if (p.team) h += `<button type="button" class="tk" data-a="info" data-k="xfr|${s}">📜 ${SSL.frBtn}</button>`;
    if (names.length)
      h += `<button type="button" class="tk" data-a="info" data-k="xpl|${s}" aria-label="${SSL.active}: ${esc(names.join(', '))}">${['S', 'F'].map(t => [t, names.filter(n => ((p.ploys.find(x => x.n === n) || {}).t === 'F' ? 'F' : 'S') === t).length]).map(([t, n]) => (n ? srcB(t) + (n > 1 ? '<b>×' + n + '</b>' : '') : '')).join('')}<span>Ploys</span></button>`;
    if (h) box.insertAdjacentHTML('beforeend', `<div class="ssx">${h}</div>`);
  });
}

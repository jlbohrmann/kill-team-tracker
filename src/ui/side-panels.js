/* ui/side-panels: Operatives, scoring, ploys and rules tabs; objective marker states */
/* ================= SIDE PANELS ================= */
function renderOps() {
  const G = g();
  const el = $('p-ops');
  if (freeIs()) {
    el.innerHTML = freeSw() + ofHtml();
    return;
  }
  if (!G) {
    el.innerHTML = freeSw() + '<p class="mut">The operatives appear here once the game is running. Enter them in the setup.</p>';
    return;
  }
  el.innerHTML = `${freeSw()}<div class="opgrid">${(G.ops[2] && G.ops[2].length ? [0, 1, 2] : [0, 1]).map(s => `<div><h3 style="color:${col(s)};font-size:22px;margin-bottom:6px">${esc(pname(s))} <span class="sm mut">${alive(s).length}/${G.start[s]}</span></h3>${G.ops[s].map(o => opLine(s, o)).join('')}</div>`).join('')}</div>`;
}

/* v17: objective marker states during a real game (secured, looted …), owned by a player; stored in the game */
const MKSL = {
  ctl: 'controlled',
  con: 'contested',
  sec: 'secured',
  loot: 'looted',
  tx: 'transmitting',
  up: 'upload points',
  intel: 'intel',
  srch: 'searched',
  ext: 'extraction marker',
  cl: 'cleared',
};
const MKSC = { Secure: ['sec'], Loot: ['loot'], Transmission: ['tx'], Upload: ['up'], Intel: ['intel'], Extraction: ['srch', 'ext'] };
function mksList() {
  const f = MKSC[S.cfg && S.cfg.crit] || [];
  return f.concat(
    ['ctl', 'con'],
    Object.keys(MKSL).filter(k => !f.includes(k) && k !== 'ctl' && k !== 'con'),
  );
}
function mksGet(i) {
  const G = g();
  if (G && jmOn()) return jmL().includes(i) ? { t: 'sabotaged', o: 0 } : null;
  const m = (G && (opCrit() ? opMk(i) : G.mks && G.mks[i])) || null,
    c = G && !G.over && mcCtlOn() ? mcCtl(i) : null;
  if (c !== 0 && c !== 1) return m;
  /* who controls it now (ui/marker-claims) stands behind its state */
  const t = m && (m.t || m.st) ? (m.t || MKSL[m.st] + (m.o != null ? ' by ' + pname(m.o) : '')) + ', ' : '';
  return { t: t + 'controlled by ' + pname(c), o: m && m.o != null ? m.o : c };
}
function mksTxt(i) {
  const m = mksGet(i);
  if (!m || (!m.t && !m.st && m.o == null)) return '';
  if (m.t) return m.t;
  return (m.st ? MKSL[m.st] || m.st : '') + (m.o != null ? (m.st ? ' · ' : '') + pname(m.o) : '');
}
function mksRow(i) {
  const m = mksGet(i) || {};
  return `<div class="row mksr" style="margin:4px 0;gap:6px;align-items:center"><b class="sm" style="min-width:34px">Obj. ${i + 1}</b><select data-mks="o" data-i="${i}" aria-label="Player" style="width:auto"><option value="">no player</option>${[
    0, 1,
  ]
    .filter(s => !(s == 1 && pve() && false))
    .map(s => `<option value="${s}" ${m.o === s ? 'selected' : ''}>${esc(pname(s))}</option>`)
    .join(
      '',
    )}</select><select data-mks="st" data-i="${i}" aria-label="State" style="width:auto"><option value="">no state</option>${mksList()
    .map(k => `<option value="${k}" ${m.st === k ? 'selected' : ''}>${esc(MKSL[k])}</option>`)
    .join('')}</select></div>`;
}
function mksBox() {
  const G = g();
  if (!G) return '';
  const L = curLay();
  if (!L || !L.mk || !L.mk.length) return '';
  if (cpve() && !jmOn()) return '';
  if (opCrit() || jmOn()) return `<div class="box"><h3>Objective markers</h3>${L.mk.map((m, i) => `<p class="sm"><b>${esc(opCrit() ? opMkName(i) : 'Objective ' + (i + 1))}:</b> ${esc(mksTxt(i) || 'nothing yet')}</p>`).join('')}<p class="hint">Set by the mission actions and on the map: tap a marker there.</p></div>`;
  return `<div class="box"><h3>Objective markers</h3><p class="hint">Set who holds each marker and its Crit Op state (secured, looted …). The 3D map colours the marker in that player's colour and labels it.</p>${L.mk.map((m, i) => mksRow(i)).join('')}</div>`;
}
document.addEventListener('change', e => {
  const t = e.target;
  if (!t || !t.dataset || !t.dataset.mks) return;
  const G = g();
  if (!G) return;
  push();
  G.mks = G.mks || {};
  const i = +t.dataset.i;
  const m = (G.mks[i] = G.mks[i] || {});
  if (t.dataset.mks === 'o') m.o = t.value === '' ? null : +t.value;
  else m.st = t.value || null;
  save();
  try {
    K.redraw();
    K.info();
  } catch (er) {}
  try {
    if (!$('p-vp').hidden) renderVP();
  } catch (er) {}
});
function renderVP() {
  const G = g();
  const el = $('p-vp');
  if (G && nem() && G.nm) {
    el.innerHTML = nVPHtml();
    return;
  }
  if (!G) {
    el.innerHTML = '<p class="mut">The scoring appears once the game is running.</p>' + killTable();
    return;
  }
  const P = PK();
  let h = vpTable() + vpAdjust();
  if (!pve()) {
    const cr = P.crit.find(c => c[0] === S.cfg.crit);
    h += `<div class="box"><h3>Crit Op: ${esc(S.cfg.crit || '—')}${S.cfg.crit ? ib(opKey(S.cfg.crit), S.cfg.crit + ' reveal') : ''}</h3><p class="sm">${esc(cr ? cr[1] : 'Not determined.')}</p></div>`;
    if (P.tac)
      h += `<div class="box"><h3>Tac Ops</h3>${[0, 1]
        .map(s => {
          const t = tacName(s);
          const tc = findTac(t);
          return `<p class="sm"><b style="color:${col(s)}">${esc(pname(s))}:</b> ${G.tacRev[s] || G.over ? esc(t || '—') + (t && tc ? ib(opKey(t), t + ' reveal') : '') + (tc ? ` <span class="mut">(${esc(tc[0])}) · reveal: ${esc(tc[2])} · ${esc(tc[3])}</span>` : '') : 'hidden'}</p>`;
        })
        .join('')}${opNow()}</div>`;
  }
  h += mksBox();
  h += killTable();
  el.innerHTML = h;
}
function killTable(bare) {
  const P = PK();
  const tb = `<table class="vp"><thead><tr><th>Enemy operatives at start</th><th>G1</th><th>G2</th><th>G3</th><th>G4</th><th>G5</th></tr></thead><tbody>${P.kill.map((r, i) => `<tr><td>${i + 5}</td>${r.map(x => `<td>${x}</td>`).join('')}</tr>`).join('')}</tbody></table>`;
  if (bare) return tb;
  return `<details class="box"><summary><b>Kill grade table (${esc(P.n)})</b>${ib('g|kill', 'Explain Kill Op')}</summary>${tb}<p class="hint">Each new grade scores 1VP; at the end +1VP for the higher grade.</p></details>`;
}
/* equipment that is placed before the battle and used later: its state instead of the uses left */
const plcd = (k, n) => (k === 'ammo' ? 'placed · ' + (n > 1 ? n + ' ready' : n > 0 ? 'ready' : 'used') : k === 'mines' ? (n > 0 ? 'placed · active' : 'set off') : '');
function renderPloy() {
  const G = g();
  const el = $('p-ploy');
  if (freeIs()) {
    el.innerHTML = freePloyHtml();
    return;
  }
  if (!G) {
    el.innerHTML =
      freeSw() +
      '<p class="mut">During the game, ploys and equipment are used and ticked off here. A kill team always has all of its ploys.</p>' +
      [0, 1]
        .map(s => {
          const e = ployEdit(s),
            l = pve() && s === 1 ? [] : S.cfg.p[s].ploys.filter(x => x.n);
          const L = (t, h) => {
            const a = l.filter(x => x.t === t);
            return a.length ? `<p class="sm mut" style="margin:8px 0 4px">${h}</p><div class="fxr">${a.map(x => `<button type="button" class="tk" data-a="info" data-k="p|${s}|${esc(x.n)}">${srcB(t)} ${esc(x.n)}</button>`).join('')}</div>` : '';
          };
          return l.length || e ? `<div class="pbox" style="--c:${col(s)}"><h3 style="font-size:22px">${esc(pname(s))}</h3>${L('S', 'Strategy Ploys')}${L('F', 'Firefight Ploys')}${e}</div>` : '';
        })
        .join('');
    return;
  }
  let h = freeSw();
  [0, 1].forEach(s => {
    if (s == 1 && pve()) return;
    const p = S.cfg.p[s];
    h += `<div class="pbox" style="--c:${col(s)}"><h3 style="font-size:24px">${esc(pname(s))} · ${G.cp[s]}CP</h3>${ployBtns(s, 'S', null, 'Strategy Ploys')}${ployChoices(s, 'S')}${ployBtns(s, 'F', null, 'Firefight Ploys')}${ployChoices(s, 'F')}${ployEdit(s)}<h3 style="font-size:20px;margin-top:10px">Equipment${ib('eq|gen', 'Explain equipment')}</h3>`;
    const keys = Object.keys(G.eq[s]);
    h += keys.length
      ? `<div class="acts">${keys
          .map(k => {
            const td = tdOf(s);
            const fe = k.startsWith('f:') && td ? td.eq.find(x => x[0] === k.slice(2)) : null;
            const e = EQUIP.find(x => x[0] == k) || [k, k.slice(2), eqUses(k, p.equip || {}), fe ? fe[1] : ''];
            const n = G.eq[s][k];
            const once = fe && onceEq(s, fe[0]),
              used = once && onceUsed(s, fe[0]);
            const ik = k.startsWith('f:') ? 'fe|' + S.cfg.p[s].team + '|' + k.slice(2) : 'eq|' + k;
            if (once)
              return `<span class="pw"><button data-a="eqo" data-s="${s}" data-k="${esc(fe[0])}" class="${used ? 'done' : ''}" aria-pressed="${used}" title="${used ? 'Used in this Turning Point. Tap to take it back.' : esc(fe[1])}">${esc(fe[0])}<i>${used ? 'used this TP ✓' : '1× per TP'}</i></button>${ib(ik, fe[0] + ' reveal')}</span>`;
            return `<span class="pw">${e[2] ? `<button data-a="${k === 'mines' && G.step === 'fire' ? 'f:mine' : 'eq'}" data-s="${s}" data-k="${k}" ${n <= 0 ? 'disabled' : ''} title="${esc(e[3])}">${esc(e[1])}<i>${plcd(k, n) || n + '× left'}</i></button>` : `<button disabled title="${esc(e[3])}">${esc(e[1])}<i>${k.startsWith('f:') ? 'selected' : 'placed'}</i></button>`}${ib(ik, e[1] + ' reveal')}</span>${e[2] && n < eqMax(s, k) ? `<button data-a="uneq" data-s="${s}" data-k="${k}">${esc(e[1])}<i>take back 1</i></button>` : ''}`;
          })
          .join('')}</div>`
      : '<p class="hint">No universal equipment selected.</p>';
    h += '</div>';
  });
  if (cpve())
    h += `<div class="pbox" style="--c:var(--npo)"><h3 style="font-size:24px">NPO datacards</h3><table class="vp"><thead><tr><th>Card</th><th>APL</th><th>Move</th><th>Save</th><th>W</th></tr></thead><tbody>${Object.values(
      NPOC,
    )
      .map(c => `<tr><td>${c[0]}</td><td>${c[1]}</td><td>${c[2]}"</td><td>${c[3]}</td><td>${c[4]}</td></tr>`)
      .join('')}</tbody></table></div>`;
  if (nem()) h += nPloyExtra();
  el.innerHTML = h;
}
function renderRules() {
  const kz = KZ[S.cfg.kz],
    el = $('p-rules');
  /* each topic ends with the link to its place on the second website; the official documents are named in the boxes of the search results (Herbert, 30 Dec 2026) */
  el.innerHTML = srcOn(true, () =>
    `<input type="search" id="rq" placeholder="Search rules, abilities, equipment …" aria-label="Search the rules" value="${esc(RQ)}"><p class="hint" id="rq0" hidden>Nothing found.</p><div id="rqk" hidden></div>
 <h3>Sequence of a battle</h3><p>Four Turning Points (TP). Each TP has a Strategy phase and a Firefight phase, both in full and in this order.</p>${srcWeb('core')}
 <h3>Strategy phase</h3><ul><li><b>Initiative:</b> roll-off, the winner decides. Tie: the player who didn't have it in the previous TP. The player with the initiative activates first.</li><li><b>Ready:</b> TP1 +1CP each. Then +1CP with the initiative, +2CP without. Ready all operatives.</li><li><b>Gambits:</b> alternating from the initiative until both pass in succession. Each gambit once per TP.</li></ul>${srcWeb('core:#Strategy-Phase')}
 <h3>Firefight phase</h3><ul><li>Alternate activating one ready operative, starting with the initiative.</li><li><b>Order:</b> Engage (everything allowed, can counteract) or Conceal (no Shoot, no Charge, not a valid target while in cover).</li><li><b>Actions:</b> AP up to the APL, no action twice per activation. Then expended.</li><li><b>Counteract:</b> if one side has no ready operatives left, each turn it can have one expended operative with an Engage order perform a 1AP action for free (not Guard, max. 2" of movement, once per TP).</li></ul>${srcWeb('core:#Firefight-Phase')}
 <h3>Actions</h3><ul>${actList()
   .map(([k, n, c]) => `<li><b>${esc(n)}</b> (${c}AP)</li>`)
   .join(
     '',
   )}</ul><p class="hint">Reposition: up to Move. Dash: up to 3", no climbing. Fall Back (2AP): move out of control range. Charge: Move +2", must finish within control range. Shoot: not within enemy control range. Fight: enemy operative within control range, both roll, alternate strike or block.</p>${srcWeb('core:#Actions')}
 <h3>Wounds</h3><p>Below half its wounds, an operative is <b>injured</b>: −2" Move, weapons' Hit stat worsened by 1. Incapacitated at 0 wounds.</p>${srcWeb('core:#Damage')}
 <h3>Ploys</h3><p>Ploys usually cost 1CP and can be used once per TP. Command Re-roll (1CP, Firefight): re-roll one attack or defence dice, any number of times per TP.</p>${srcWeb('core:#Ploys')}
 ${teamRulesHtml()}
 <h3>Killzone ${esc(kz.n)}</h3><p>${esc(kz.d)}</p><ul>${kz.rules.map(r => `<li><b>${esc(r[0])}:</b> ${esc(r[1])}</li>`).join('')}</ul>${srcWeb(S.cfg.kz)}
 <h3>Terrain traits</h3><ul>${TRAITS.map(t => `<li><b>${t[0]}:</b> ${esc(t[1])}</li>`).join('')}</ul>${srcWeb('core:killzones/')}
 ${nem() ? nRulesHtml() : ''}${cpve() ? `<h3>NPO rules (Joint Ops)</h3><ul><li>NPOs always pass during gambits.</li><li>NPOs counteract according to their behaviour; if no action fits, they pass.</li><li>The battle ends as soon as the mission is won or lost, not after four TPs.</li><li>They always choose the option that is worst for the players, otherwise random.</li><li>Brawler: ${esc(BEH.B.ord)} ${esc(BEH.B.acts.join(' → '))}</li><li>Marksman: ${esc(BEH.M.ord)} ${esc(BEH.M.acts.join(' → '))}</li></ul>${srcWeb('joint')}` : ''}`);
  /* one closed heading per topic */
  [...el.querySelectorAll(':scope > h3')].forEach(h => {
    const d = document.createElement('details'),
      sm = document.createElement('summary'),
      k = 'ru-' + h.textContent;
    d.className = 'rt';
    d.dataset.k = k;
    d.open = OPEN.has(k);
    let n = h.nextSibling;
    h.before(d);
    sm.append(h);
    d.append(sm);
    while (n && n.nodeName !== 'H3') {
      const x = n.nextSibling;
      d.append(n);
      n = x;
    }
  });
  ruleSearch();
}
let RQ = '';
/* everything that has a pop-up, from the same tables as the tappable keywords (rules/glossary), so new teams come in by themselves:
   keywords, ploys, faction rules, abilities, equipment, ops, missions, datacards, unique actions, Chapter Tactics, tokens */
let RQI = null;
const RQMAX = 40;
function rqIndex() {
  if (RQI) return RQI;
  if (!GLN) glBuild();
  const el = document.createElement('template'),
    txt = h => ((el.innerHTML = String(h || '').replace(/<(p|li|tr|td|th|dt|dd|h\d)\b/g, ' <$1')), el.content.querySelectorAll('.isrc').forEach(e => e.remove()), el.content.textContent.replace(/\s+/g, ' ').trim()),
    seen = new Set(),
    keys = new Set([
      ...KW.map(kwKey),
      ...Object.values(GLN).flatMap(l => l.map(x => x.k)),
      ...EQUIP.map(e => 'eq|' + e[0]),
      ...Object.keys(CTX).map(k => 'ctx|' + k),
      ...Object.values(UACT).flatMap(l => l.map(x => 'ua|' + x[0])),
      ...Object.keys(GENX).map(k => (k === 'cr' ? k : 'g|' + k)),
      ...Object.entries(TD).flatMap(([t, d]) => [...d.eq.map(e => 'fe|' + t + '|' + e[0]), ...d.ploys.map(p => 'tp|' + t + '|' + p[0]), ...d.fac.map((_, i) => 'tf|' + t + '|' + i), ...d.ops.map(o => 'dct|' + t + '|' + o.k)]),
      ...Object.keys(NPOC).map(k => 'dcn|' + k),
      ...Object.keys(NPOD).map(k => 'nd|' + k),
    ]);
  RQI = [];
  keys.forEach(k => {
    let c = null;
    try {
      c = infoContent(k);
    } catch (e) {}
    if (!c || !c.t) return;
    const t = txt(c.t),
      s = txt(c.s),
      id = t + '|' + s;
    if (seen.has(id)) return;
    seen.add(id);
    RQI.push({ k, t, s, T: t.toLowerCase(), S: (t + ' ' + s).toLowerCase(), H: (t + ' ' + s + ' ' + txt(c.h)).toLowerCase() });
  });
  return RQI;
}
/* names first (beginning, then inside), then team or kind, then the text of the rule */
function rqFind(q) {
  const w = q.split(/\s+/).filter(Boolean),
    all = x => w.every(y => x.includes(y));
  return rqIndex()
    .map(x => [x.T.startsWith(q) ? 0 : all(x.T) ? 1 : all(x.S) ? 2 : all(x.H) ? 3 : 9, x])
    .filter(x => x[0] < 9)
    .sort((a, b) => a[0] - b[0] || a[1].t.localeCompare(b[1].t));
}
/* the results as buttons that open the pop-up; returns their number */
function rqList(q) {
  const el = $('rqk'),
    l = q ? rqFind(q) : [];
  el.hidden = !l.length;
  el.innerHTML = l.length
    ? `<p class="sm mut">${l.length === 1 ? '1 result' : l.length + ' results'}${l.length > RQMAX ? `, the first ${RQMAX} are shown: type more to narrow it down` : ''}</p>${l
        .slice(0, RQMAX)
        .map(([, x]) => `<button type="button" data-a="info" data-k="${esc(x.k)}"><b>${esc(x.t)}</b><span class="cat-t">${esc(x.s)}</span></button>`)
        .join('')}`
    : '';
  return l.length;
}
/* shows only the topics and entries that contain the words, opened */
function ruleSearch() {
  const q = RQ.trim().toLowerCase(),
    has = x => x.textContent.toLowerCase().includes(q),
    on = q.length > 1;
  let n = 0;
  document.querySelectorAll('#p-rules details.rt').forEach(d => {
    const all = !on || has(d.querySelector('summary'));
    d.hidden = on && !has(d);
    n += !d.hidden;
    d.querySelectorAll('li').forEach(l => (l.hidden = !all && !has(l)));
    if (on) d.open = true;
    else if (d.dataset.q) d.open = OPEN.has(d.dataset.k);
    d.dataset.q = on ? 1 : '';
  });
  $('rq0').hidden = !(rqList(on ? q : '') + n === 0 && on);
}
document.addEventListener('input', e => {
  if (e.target.id !== 'rq') return;
  RQ = e.target.value;
  ruleSearch();
});

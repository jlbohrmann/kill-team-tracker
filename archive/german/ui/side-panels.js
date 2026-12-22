/* ui/side-panels: Operatives, scoring, ploys and rules tabs; objective marker states */
/* ================= SIDE PANELS ================= */
function renderOps() {
  const G = g();
  const el = $('p-ops');
  if (!G) {
    el.innerHTML = '<p class="mut">Die Operatoren erscheinen hier, sobald das Spiel läuft. Trage sie in der Aufstellung ein.</p>';
    return;
  }
  el.innerHTML = `<div class="opgrid">${(G.ops[2] && G.ops[2].length ? [0, 1, 2] : [0, 1]).map(s => `<div><h3 style="color:${col(s)};font-size:22px;margin-bottom:6px">${esc(pname(s))} <span class="sm mut">${alive(s).length}/${G.start[s]}</span></h3>${G.ops[s].map(o => opCard(s, o, false)).join('')}</div>`).join('')}</div>`;
}

/* v17: objective marker states during a real game (secured, looted …), owned by a player; stored in the game */
const MKSL = {
  ctl: 'kontrolliert',
  con: 'umkämpft',
  sec: 'gesichert',
  loot: 'geplündert',
  tx: 'sendet',
  up: 'Upload-Punkte',
  intel: 'Intel',
  srch: 'durchsucht',
  ext: 'Extraktionsmarker',
  cl: 'geräumt',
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
  return (G && G.mks && G.mks[i]) || null;
}
function mksTxt(i) {
  const m = mksGet(i);
  if (!m || (!m.st && m.o == null)) return '';
  return (m.st ? MKSL[m.st] || m.st : '') + (m.o != null ? (m.st ? ' · ' : '') + pname(m.o) : '');
}
function mksRow(i) {
  const m = mksGet(i) || {};
  return `<div class="row mksr" style="margin:4px 0;gap:6px;align-items:center"><b class="sm" style="min-width:34px">Ziel ${i + 1}</b><select data-mks="o" data-i="${i}" aria-label="Spieler" style="width:auto"><option value="">kein Spieler</option>${[
    0, 1,
  ]
    .filter(s => !(s == 1 && pve() && false))
    .map(s => `<option value="${s}" ${m.o === s ? 'selected' : ''}>${esc(pname(s))}</option>`)
    .join(
      '',
    )}</select><select data-mks="st" data-i="${i}" aria-label="Zustand" style="width:auto"><option value="">kein Zustand</option>${mksList()
    .map(k => `<option value="${k}" ${m.st === k ? 'selected' : ''}>${esc(MKSL[k])}</option>`)
    .join('')}</select></div>`;
}
function mksBox() {
  const G = g();
  if (!G) return '';
  const L = curLay();
  if (!L || !L.mk || !L.mk.length) return '';
  return `<div class="box"><h3>Ziel-Marker</h3><p class="hint">Lege fest, wer welchen Marker hält und seinen Crit-Op-Zustand (gesichert, geplündert …). Die 3D-Karte färbt den Marker in der Farbe des Spielers und beschriftet ihn.</p>${L.mk.map((m, i) => mksRow(i)).join('')}</div>`;
}
document.addEventListener('change', e => {
  const t = e.target;
  if (!t || !t.dataset || !t.dataset.mks) return;
  const G = g();
  if (!G) return;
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
    el.innerHTML = '<p class="mut">Die Wertung erscheint, sobald das Spiel läuft.</p>' + killTable();
    return;
  }
  const P = PK();
  let h = vpTable();
  if (!pve()) {
    const cr = P.crit.find(c => c[0] === S.cfg.crit);
    h += `<div class="box"><h3>Crit Op: ${esc(S.cfg.crit || '—')}${S.cfg.crit ? ib(opKey(S.cfg.crit), S.cfg.crit + ' erklären') : ''}</h3><p class="sm">${esc(cr ? cr[1] : 'Nicht festgelegt.')}</p>${lnk(P.url, P.n + ' auf Wahapedia')}</div>`;
    if (P.tac)
      h += `<div class="box"><h3>Tac Ops</h3>${[0, 1]
        .map(s => {
          const t = tacName(s);
          const tc = findTac(t);
          return `<p class="sm"><b style="color:${col(s)}">${esc(pname(s))}:</b> ${G.tacRev[s] || G.over ? esc(t || '—') + (t && tc ? ib(opKey(t), t + ' erklären') : '') + (tc ? ` <span class="mut">(${esc(tc[0])}) · Aufdecken: ${esc(tc[2])} · ${esc(tc[3])}</span>` : '') : 'verdeckt'}</p>`;
        })
        .join('')}</div>`;
  }
  h += mksBox();
  h += killTable();
  el.innerHTML = h;
}
function killTable(bare) {
  const P = PK();
  const tb = `<table class="vp"><thead><tr><th>Gegner zu Beginn</th><th>G1</th><th>G2</th><th>G3</th><th>G4</th><th>G5</th></tr></thead><tbody>${P.kill.map((r, i) => `<tr><td>${i + 5}</td>${r.map(x => `<td>${x}</td>`).join('')}</tr>`).join('')}</tbody></table>`;
  if (bare) return tb;
  return `<details class="box"><summary><b>Kill-Grade-Tabelle (${esc(P.n)})</b>${ib('g|kill', 'Kill Op erklären')}</summary>${tb}<p class="hint">Jeder neue Grade bringt 1 VP, am Ende +1 VP für den höheren Grade.</p></details>`;
}
function renderPloy() {
  const G = g();
  const el = $('p-ploy');
  if (!G) {
    el.innerHTML =
      '<p class="mut">Ploys und Ausrüstung werden in der Aufstellung pro Team eingetragen und hier während des Spiels abgehakt.</p>' +
      [0, 1]
        .map(s => {
          const r = stratRules(s, 't'),
            f = stratRules(s, 'tf', 'F');
          return r || f
            ? `<div class="pbox" style="--c:${col(s)}"><h3 style="font-size:22px">${esc(pname(s))}</h3>${r ? '<h3 style="font-size:18px">Strategy Ploys</h3>' + r : ''}${f ? '<h3 style="font-size:18px;margin-top:10px">Firefight Ploys</h3>' + f : ''}</div>`
            : '';
        })
        .join('');
    return;
  }
  let h = '';
  [0, 1].forEach(s => {
    if (s == 1 && pve()) return;
    const p = S.cfg.p[s];
    h += `<div class="pbox" style="--c:${col(s)}"><h3 style="font-size:24px">${esc(pname(s))} · ${G.cp[s]}CP</h3>${ployBtns(s, 'S')}${stratRules(s, 't')}${ployBtns(s, 'F')}${stratRules(s, 'tf', 'F')}<h3 style="font-size:20px;margin-top:10px">Ausrüstung${ib('eq|gen', 'Ausrüstung erklären')}</h3>`;
    const keys = Object.keys(G.eq[s]);
    h += keys.length
      ? `<div class="acts">${keys
          .map(k => {
            const td = tdOf(s);
            const fe = k.startsWith('f:') && td ? td.eq.find(x => x[0] === k.slice(2)) : null;
            const e = EQUIP.find(x => x[0] == k) || [k, k.slice(2), G.eq[s][k] ? 1 : 0, fe ? fe[1] : ''];
            const n = G.eq[s][k];
            const ik = k.startsWith('f:') ? 'fe|' + S.cfg.p[s].team + '|' + k.slice(2) : 'eq|' + k;
            return `<span class="pw">${e[2] ? `<button data-a="eq" data-s="${s}" data-k="${k}" ${n <= 0 ? 'disabled' : ''} title="${esc(e[3])}">${esc(e[1])}<i>${n}× übrig</i></button>` : `<button disabled title="${esc(e[3])}">${esc(e[1])}<i>${k.startsWith('f:') ? 'gewählt' : 'platziert'}</i></button>`}${ib(ik, e[1] + ' erklären')}</span>`;
          })
          .join('')}</div>`
      : '<p class="hint">Keine Universal-Ausrüstung gewählt.</p>';
    const td = tdOf(s);
    if (td)
      h += `<details class="box"><summary><b>Ploys und Fraktions-Ausrüstung im Überblick</b></summary><ul class="rl sm">${p.ploys.map(x => `<li><b>${esc(x.n)}</b> (${x.t === 'S' ? 'Strategy' : 'Firefight'}, ${x.c}CP)${plk(s, x) ? ': ' + esc(plk(s, x)) : ''}</li>`).join('')}</ul><ul class="rl sm">${td.eq.map(e => `<li><b>${esc(e[0])}</b>${ib('fe|' + p.team + '|' + e[0], e[0] + ' erklären')}: ${esc(e[1])}</li>`).join('')}</ul></details>`;
    h += `<p class="hint">Volltext: ${lnk('kill-teams/' + (p.team && p.team !== 'custom' ? p.team : ''), 'Teamseite')}</p></div>`;
  });
  if (cpve())
    h += `<div class="pbox" style="--c:var(--npo)"><h3 style="font-size:24px">NPO-Datenkarten</h3><table class="vp"><thead><tr><th>Karte</th><th>APL</th><th>Move</th><th>Save</th><th>W</th></tr></thead><tbody>${Object.values(
      NPOC,
    )
      .map(c => `<tr><td>${c[0]}</td><td>${c[1]}</td><td>${c[2]}"</td><td>${c[3]}</td><td>${c[4]}</td></tr>`)
      .join('')}</tbody></table><p class="hint">Waffen und Fähigkeiten: ${lnk('the-rules/the-missions', 'The Missions')}</p></div>`;
  if (nem()) h += nPloyExtra();
  el.innerHTML = h;
}
function renderRules() {
  const kz = KZ[S.cfg.kz],
    P = PK();
  $('p-rules').innerHTML =
    `<p class="hint">Eigene Zusammenfassungen. Verbindlich sind die offiziellen Regeln von Games Workshop (${xlnk(GWDL, 'Downloads auf Warhammer Community')}); bei Abweichungen gilt die offizielle Fassung. Volltext auf Wahapedia: ${lnk('the-rules/core-rules', 'Core Rules')} · ${lnk(kz.url, 'Killzones')} · ${lnk(P.url, P.n)} · ${lnk('the-rules/universal-equipment', 'Universal Equipment')}. Stand: Core Book Update Dez. 2026, ${esc(P.n)}.</p>
 <h3>Ablauf einer Schlacht</h3><p>Vier Turning Points (TP). Jeder TP hat eine Strategy Phase und eine Firefight Phase, beide vollständig und in dieser Reihenfolge.</p>
 <h3>Strategy Phase</h3><ul><li><b>Initiative:</b> Roll-off, der Gewinner entscheidet. Gleichstand: wer im letzten TP nicht hatte. Mit Initiative aktiviert man zuerst.</li><li><b>Ready:</b> TP1 je +1CP. Danach +1CP mit Initiative, +2CP ohne. Alle Operatoren bereit machen.</li><li><b>Gambits:</b> Abwechselnd ab Initiative, bis beide nacheinander passen. Jeder Gambit einmal pro TP.</li></ul>
 <h3>Firefight Phase</h3><ul><li>Abwechselnd einen bereiten Operator aktivieren, ab Initiative.</li><li><b>Order:</b> Engage (alles erlaubt, kann counteracten) oder Conceal (kein Shoot, kein Charge, in Deckung kein gültiges Ziel).</li><li><b>Aktionen:</b> AP bis zum APL, keine Aktion doppelt pro Aktivierung. Danach abgehandelt.</li><li><b>Counteract:</b> Hat eine Seite keine bereiten Operatoren mehr, darf sie pro Zug einen abgehandelten Engage-Operator eine 1AP-Aktion gratis machen lassen (nicht Guard, max. 2" Bewegung, einmal pro TP).</li></ul>
 <h3>Aktionen</h3><ul>${actList()
   .map(([k, n, c]) => `<li><b>${esc(n)}</b> (${c}AP)</li>`)
   .join(
     '',
   )}</ul><p class="hint">Reposition: bis Move. Dash: bis 3", kein Klettern. Fall Back (2AP): Rückzug aus Kontrollreichweite. Charge: Move +2", muss in Kontrollreichweite enden. Shoot: nicht in gegnerischer Kontrollreichweite. Fight: Gegner in Kontrollreichweite, beide würfeln, abwechselnd Strike oder Block.</p>
 <h3>Wunden</h3><p>Unter der Hälfte der Wunden ist ein Operator <b>verletzt</b>: −2" Move, Hit-Wert der Waffen um 1 schlechter. Bei 0 Wunden ausgeschaltet.</p>
 <h3>Ploys</h3><p>Ploys kosten meist 1CP und sind einmal pro TP nutzbar. Command Re-roll (1CP, Firefight): einen Angriffs- oder Verteidigungswürfel neu würfeln, beliebig oft pro TP.</p>
 ${teamRulesHtml()}
 <h3>Killzone ${esc(kz.n)}</h3><p>${esc(kz.d)}</p><ul>${kz.rules.map(r => `<li><b>${esc(r[0])}:</b> ${esc(r[1])}</li>`).join('')}</ul>
 <h3>Terrain-Eigenschaften</h3><ul>${TRAITS.map(t => `<li><b>${t[0]}:</b> ${esc(t[1])}</li>`).join('')}</ul>
 ${nem() ? nRulesHtml() : ''}${cpve() ? `<h3>NPO-Regeln (Joint Ops)</h3><ul><li>NPOs passen bei Gambits immer.</li><li>NPOs counteracten nach ihrem Verhalten; passt keine Aktion, passen sie.</li><li>Die Schlacht endet, sobald die Mission gewonnen oder verloren ist, nicht nach vier TPs.</li><li>Sie wählen stets die Option, die für die Spieler am schlechtesten ist, sonst zufällig.</li><li>Brawler: ${esc(BEH.B.ord)} ${esc(BEH.B.acts.join(' → '))}</li><li>Marksman: ${esc(BEH.M.ord)} ${esc(BEH.M.acts.join(' → '))}</li></ul>` : ''}`;
}

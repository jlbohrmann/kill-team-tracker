/* example/20-compile: Builds the states from the steps; pop-ups */
/* ---------- compile all steps into states ---------- */
KX.compile = function () {
  S = initState();
  const out = [];
  STEPS.forEach((s, i) => {
    SI = i + 1;
    S = JSON.parse(JSON.stringify(S));
    S.ov = [];
    S.notes = {};
    S.f = null;
    (S.ply || []).forEach(a => a.forEach(p => (p.nw = 0)));
    if (s.ph) S.ph = s.ph;
    const r = s.fn ? s.fn() : null;
    S.step = { who: s.who, h: typeof s.h === 'function' ? s.h() : s.h, b: typeof s.b === 'function' ? s.b() : s.b };
    if (s.f) S.f = typeof s.f === 'function' ? s.f() : s.f;
    out.push(S);
  });
  if (WARN.length && window.console) console.warn('KTEX: ' + WARN.join('\n'));
  KX.warn = WARN;
  return out;
};
KX.chapters = () => CH.map(([i, n]) => [i, i + 1 + '. ' + n]);
/* ---------- popups ---------- */
function wtable(dc) {
  return `<table><tr><th>Waffe</th><th>Atk</th><th>Hit</th><th>Dmg</th></tr>${dc.wp.map(w => `<tr><td>${esc(w.n)}${w.r ? `<br><span style="color:#a7a493">${esc(w.r)}</span>` : ''}</td><td>${w.a}</td><td>${w.h}+</td><td>${w.d}</td></tr>`).join('')}</table>`;
}
KX.info = function (sel, S, i) {
  const nt = S.notes[sel.k + ':' + sel.id];
  if (sel.k === 'xw') {
    const e = EXWI[sel.id];
    if (!e) return '';
    const own = [0, 1].map(s => ((S.ply && S.ply[s]) || []).filter(p => p.k === sel.id).map(p => `${SIDE[s].n}: ${esc(p.n)}`)).flat();
    return `<h4>${esc(e[0].split('|')[0].replace(/\[Gg\]renades\?/, 'Grenades'))}</h4><div class="st">${e[2]}</div>${own.length ? `<div class="now">In diesem Turning Point eingesetzt: ${own.join(' · ')}</div>` : ''}<p>${e[3]}</p>`;
  }
  if (sel.k === 'door') {
    const d = DOORS[+sel.id];
    if (!d) return '';
    return `<h4>Tür · ${d.p}</h4><div class="st">Öffnung etwa ${fmt(d.w || 1.75)} breit: 32-mm- und 40-mm-Bases passen hindurch</div><p>Die Tür ist Accessible: Operatoren bewegen sich normal hindurch. Der Rahmen darum ist Heavy.</p><p><b>Door Fight</b> (Volkus, 1AP): Nahkampf gegen einen Gegner auf der anderen Seite der Tür bis 2", als wäre er in Kontrollreichweite.</p>`;
  }
  if (sel.k === 'op') {
    const o = S.ops.find(x => x.id === sel.id);
    if (!o) return '';
    const dc = DC[o.id];
    const inj = o.w * 2 < o.mw;
    const stt = o.inc
      ? 'Ausgeschaltet: Nach den Regeln wird er sofort entfernt; grau angezeigt bis zum Ende des Turning Point, ohne Wirkung aufs Spiel'
      : `${o.w}/${o.mw} Wunden${inj ? ' · ' + 'verletzt' : ''} · <span class="ord${o.ord}">${o.ord === 'E' ? 'Engage' : 'Conceal'}</span> · ${o.exp ? 'aktiviert' : 'bereit'}${o.tok.includes('poison') ? ' · ☣ ' + 'Gift' : ''}`;
    const now = [];
    if (o.tok.includes('poison')) now.push('☣ Gift-Token: erleidet zu Beginn jeder Aktivierung 1 Schaden.');
    if (inj) now.push('Verletzt (unter halben Wunden): −2" Move, seine Waffen treffen 1 schlechter.');
    if (!o.inc)
      now.push(
        o.ord === 'E'
          ? `<span class="ordE">Engage-Order</span>: ` + 'darf schießen, chargen und counteracten.'
          : `<span class="ordC">Conceal-Order</span>: ` +
              'in Deckung kein gültiges Ziel, darf aber nicht schießen (außer Silent-Waffen) und nicht chargen.',
      );
    return `<h4 style="color:${SIDE[o.s].c}">${esc(o.sh)} · ${esc(dc.n)}</h4><div class="st">${SIDE[o.s].n} · ${stt}</div>${nt ? `<div class="now">${nt}</div>` : ''}
  <div>APL <b>${dc.apl}</b> · Move <b>${dc.mv}"</b> · Save <b>${dc.sv}+</b> · Wounds <b>${dc.w}</b> · Base 40 mm</div>${wtable(dc)}
  ${dc.ab.length ? UL(dc.ab.map(([a, b]) => `<b>${esc(a)}:</b> ${b}`)) : ''}<ul>${now.map(x => `<li>${x}</li>`).join('')}</ul>
  <details><summary>Fraktionsregeln ${SIDE[o.s].n}</summary>${UL(FAC[o.s].map(([a, b]) => `<b>${a}:</b> ${b}`))}</details>`;
  }
  if (sel.k === 'tr') {
    const p = PIECES.find(x => x.id === sel.id);
    if (!p) return '';
    const d = TRD[p.t];
    const [x0, y0, x1, y1] = p.bb;
    return `<h4>${p.id} · ${d[0]}</h4><div class="st">Gelände · ${fmt(x1 - x0)} × ${fmt(y1 - y0)} · Höhe ${fmt(p.top)}</div>${nt ? `<div class="now">${nt}</div>` : ''}<p>${d[1]}</p>
  <p>Deckung: Ein Operator ist in Deckung, wenn dieses Gelände zwischen ihm und dem Schützen und bis 1" von ihm liegt (nicht, wenn der Schütze bis 2" heran ist). Obscured: Heavy-Gelände, das mehr als 1" von Schütze und Ziel entfernt ist, verdeckt das Ziel; der Schütze verliert einen Erfolg und Krits zählen als normale.</p>${/^stronghold/.test(p.t) ? `<p class="hint">${VOLKUS}</p>` : ''}`;
  }
  if (sel.k === 'mk') {
    const m = S.mk.find(x => x.id === sel.id);
    const d = MKD[m.c];
    const s = S.mks[m.id] || {};
    const ctl = [0, 1].map(sd =>
      S.ops
        .filter(o => o.s === sd && !o.inc && !o.off && Math.hypot(o.x - m.x, o.y - m.y) <= 1 + BR + 0.6 + 0.05)
        .reduce((a, o) => a + 3 + (o.id === 'icn' ? 1 : 0), 0),
    );
    const who = ctl[0] > ctl[1] ? SIDE[0].n : ctl[1] > ctl[0] ? SIDE[1].n : ctl[0] ? 'umkämpft, niemand' : 'niemand';
    return `<h4>${d[0]}</h4><div class="st">Ziel-Marker · kontrolliert von ${who} (APL ${ctl[0]} : ${ctl[1]})${s.sec != null ? ' · ' + 'gesichert von' + ' ' + SIDE[s.sec].n : ''}${s.cl ? ' · ' + 'geräumt' : ''}${s.sw ? ' · ' + 'gesweept' : ''}</div>${nt ? `<div class="now">${nt}</div>` : ''}<p>${d[1]}</p><p>${SECURE}</p>
  <p class="hint">Sweep & Clear (Tac Op der Plague Marines): Clear (1AP) an einem kontrollierten Marker; wird ein Gegner ausgeschaltet, der einen Marker bestreitet, ist dieser Marker gesweept. Ab TP2: 1VP, wenn der zentrale oder der gegnerische Marker geräumt ist und kein Gegner ihn bestreitet, 2VP, wenn er zusätzlich gesweept ist; 1VP für einen kontrollierten gesweepten Marker; max. 2VP pro TP.</p>`;
  }
  if (sel.k === 'eq') {
    const e = S.eq.find(x => x.id === sel.id);
    if (!e) return '';
    const d = EQD[e.t];
    return `<h4>${d[0]}</h4><div class="st">${d[1]}</div>${nt ? `<div class="now">${nt}</div>` : ''}<p>${d[2]}</p>`;
  }
  return '';
};

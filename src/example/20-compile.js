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
  return `<table><tr><th>Weapon</th><th>Atk</th><th>Hit</th><th>Dmg</th></tr>${dc.wp.map(w => `<tr><td>${esc(w.n)}${w.r ? `<br><span style="color:#a7a493">${esc(w.r)}</span>` : ''}</td><td>${w.a}</td><td>${w.h}+</td><td>${w.d}</td></tr>`).join('')}</table>`;
}
KX.info = function (sel, S, i) {
  const nt = S.notes[sel.k + ':' + sel.id];
  if (sel.k === 'xw') {
    const e = EXWI[sel.id];
    if (!e) return '';
    const own = [0, 1].map(s => ((S.ply && S.ply[s]) || []).filter(p => p.k === sel.id).map(p => `${SIDE[s].n}: ${esc(p.n)}`)).flat();
    return `<h4>${esc(e[0].split('|')[0].replace(/\[Gg\]renades\?/, 'Grenades'))}</h4><div class="st">${e[2]}</div>${own.length ? `<div class="now">Used in this Turning Point: ${own.join(' · ')}</div>` : ''}<p>${e[3]}</p>`;
  }
  if (sel.k === 'door') {
    const d = DOORS[+sel.id];
    if (!d) return '';
    return `<h4>Door · ${d.p}</h4><div class="st">Opening about ${fmt(d.w || 1.75)} wide: 32 mm and 40 mm bases fit through</div><p>The door is Accessible: operatives move through it normally. The frame around it is Heavy.</p><p><b>Door Fight</b> (Volkus, 1AP): fight an enemy on the other side of the door within 2" as if it were within control range.</p>`;
  }
  if (sel.k === 'op') {
    const o = S.ops.find(x => x.id === sel.id);
    if (!o) return '';
    const dc = DC[o.id];
    const inj = o.w * 2 < o.mw;
    const stt = o.inc
      ? 'Incapacitated: in the rules it is removed at once; shown greyed until the end of the Turning Point, with no effect on the game'
      : `${o.w}/${o.mw} wounds${inj ? ' · ' + 'injured' : ''} · <span class="ord${o.ord}">${o.ord === 'E' ? 'Engage' : 'Conceal'}</span> · ${o.exp ? 'activated' : 'ready'}${o.tok.includes('poison') ? ' · ☣ ' + 'Poison' : ''}`;
    const now = [];
    if (o.tok.includes('poison')) now.push('☣ Poison token: suffers 1 damage at the start of each of its activations.');
    if (inj) now.push('Injured (below half wounds): −2" Move and its weapons hit 1 worse.');
    if (!o.inc)
      now.push(
        o.ord === 'E'
          ? `<span class="ordE">Engage order</span>: ` + 'may shoot, charge and counteract.'
          : `<span class="ordC">Conceal order</span>: ` +
              'cannot be shot while in cover, but may not shoot (except Silent weapons) or charge.',
      );
    return `<h4 style="color:${SIDE[o.s].c}">${esc(o.sh)} · ${esc(dc.n)}</h4><div class="st">${SIDE[o.s].n} · ${stt}</div>${nt ? `<div class="now">${nt}</div>` : ''}
  <div>APL <b>${dc.apl}</b> · Move <b>${dc.mv}"</b> · Save <b>${dc.sv}+</b> · Wounds <b>${dc.w}</b> · Base 40 mm</div>${wtable(dc)}
  ${dc.ab.length ? UL(dc.ab.map(([a, b]) => `<b>${esc(a)}:</b> ${b}`)) : ''}<ul>${now.map(x => `<li>${x}</li>`).join('')}</ul>
  <details><summary>Faction rules ${SIDE[o.s].n}</summary>${UL(FAC[o.s].map(([a, b]) => `<b>${a}:</b> ${b}`))}</details>`;
  }
  if (sel.k === 'tr') {
    const p = PIECES.find(x => x.id === sel.id);
    if (!p) return '';
    const d = TRD[p.t];
    const [x0, y0, x1, y1] = p.bb;
    return `<h4>${p.id} · ${d[0]}</h4><div class="st">Terrain · ${fmt(x1 - x0)} × ${fmt(y1 - y0)} · height ${fmt(p.top)}</div>${nt ? `<div class="now">${nt}</div>` : ''}<p>${d[1]}</p>
  <p>Cover: an operative is in cover if this terrain is between it and the shooter and within 1" of it (not if the shooter is within 2"). Obscured: Heavy terrain more than 1" from both shooter and target hides the target; the shooter loses one success and crits count as normal.</p>${/^stronghold/.test(p.t) ? `<p class="hint">${VOLKUS}</p>` : ''}`;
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
    const who = ctl[0] > ctl[1] ? SIDE[0].n : ctl[1] > ctl[0] ? SIDE[1].n : ctl[0] ? 'contested, nobody' : 'nobody';
    return `<h4>${d[0]}</h4><div class="st">Objective marker · controlled by ${who} (APL ${ctl[0]} : ${ctl[1]})${s.sec != null ? ' · ' + 'secured by' + ' ' + SIDE[s.sec].n : ''}${s.cl ? ' · ' + 'cleared' : ''}${s.sw ? ' · ' + 'swept' : ''}</div>${nt ? `<div class="now">${nt}</div>` : ''}<p>${d[1]}</p><p>${SECURE}</p>
  <p class="hint">Sweep & Clear (Plague Marines Tac Op): Clear (1AP) on a controlled marker; when an enemy contesting a marker is incapacitated, that marker is swept. From TP2: 1VP if the centre or the enemy marker is cleared and not contested by an enemy, 2VP if it is also swept; 1VP for controlling a swept marker; max. 2VP per TP.</p>`;
  }
  if (sel.k === 'eq') {
    const e = S.eq.find(x => x.id === sel.id);
    if (!e) return '';
    const d = EQD[e.t];
    return `<h4>${d[0]}</h4><div class="st">${d[1]}</div>${nt ? `<div class="now">${nt}</div>` : ''}<p>${d[2]}</p>`;
  }
  return '';
};

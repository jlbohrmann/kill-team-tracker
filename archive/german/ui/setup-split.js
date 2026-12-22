/* ui/setup-split: Setup tabs General / Player 1 / Player 2, secret selection */
/* ===== Setup split: General settings · Player 1 · Player 2, with secret selection when both players share one device ===== */
const SSL = {
  gen: 'Allgemein',
  tabs: 'Bereiche der Aufstellung',
  secret: 'Geheime Auswahl auf einem Gerät',
  secOff: 'Aus: Beide sehen alles. Passt, wenn ihr gemeinsam oder auf zwei Geräten aufstellt.',
  secOn: it =>
    'An: Jeder füllt seinen Bereich allein aus und verbirgt ihn wieder, bevor er das Gerät weitergibt. Verdeckt bis zum Spielstart: ' +
    it
      .map(
        k =>
          ({
            ops: 'Operatoren für die Schlacht',
            equip: 'Ausrüstung',
            tac: 'Tac Op (bleibt bis zu ihrem Aufdecken verdeckt)',
            strat: 'Strategie',
          })[k] || k,
      )
      .join(', ') +
    '. Beim Spielstart werden die Auswahlen gleichzeitig aufgedeckt.',
  stOk: 'bestätigt ✓',
  stOpen: 'noch nicht bestätigt',
  next: t => 'Weiter: ' + t + ' →',
  back: '← Zurück zu Allgemein',
  handTo: n => 'Dieser Bereich ist privat. Gib das Gerät an <b>' + n + '</b>.',
  open: n => 'Ich bin ' + n + ': meine Auswahl zeigen',
  done: 'Auswahl bestätigt. Wer sie wieder öffnet, kann sie ändern; danach muss sie neu bestätigt werden.',
  priv: n => '🔒 Privat: ' + n + ' schaut jetzt bitte nicht auf den Bildschirm.',
  doneNext: n => '✓ Fertig: verbergen und an ' + n + ' übergeben',
  doneEnd: '✓ Fertig: meine Auswahl verbergen',
  hidden: n => 'Auswahl von ' + n + ' verborgen.',
  confirm: (n, k) => n + ' muss die eigene Auswahl bestätigen (Bereich ' + k + ').',
  revealed: 'Beide Auswahlen aufgedeckt. Tac Ops bleiben bis zu ihrem Aufdecken verdeckt.',
  eqMax: (n, c) => 'Zu viel Ausrüstung bei ' + n + ': ' + c + ' von max. 4 Optionen.',
  noTac: 'Noch keine Tac Op gewählt: In den Approved Ops wird sie vor der Schlacht verdeckt gewählt.',
  size: (a, b) => a + ' Operatoren eingetragen; dieses Kill Team stellt normalerweise ' + b + '. Prüfe die Auswahlregeln des Teams.',
  lead: n => (n ? 'Mehr als ein Anführer gewählt.' : 'Kein Anführer gewählt.'),
  needCrit: 'Lege zuerst die Crit Op fest: hier im Schritt wählen oder in Aufstellung → Allgemein.',
  critLab: 'Crit Op',
  critSel: 'Wählen…',
  needTac: n =>
    'Tac Op fehlt bei ' + n + '. Jeder wählt sie privat: Aufstellung → eigener Bereich → Tac Op (das laufende Spiel bleibt erhalten).',
  legR: 'rot',
  legB: 'blau',
  legG: 'grün',
  dzOr: 'orange Kartenzone',
  dzTbd: 'Drop Zones: wählt im Spiel, wer die Initiative hat',
  dzT: 'Drop Zones',
  dzP: (w, o) => '<b>' + w + '</b> hat die Initiative und wählt eine Drop Zone. ' + o + ' bekommt die andere.',
  dzO: 'Orange Drop Zone',
  dzG: 'Graue Drop Zone',
  dzRes: (a, b) => a + ': orange Drop Zone · ' + b + ': graue Drop Zone.',
  dzH: 'Orange und grau wie auf der Karte. In der 3D-Ansicht zeigt jede Drop Zone danach die Farbe ihres Besitzers.',
  dzLog: (n, z) => n + ' wählt die ' + z,
  needDz: n => n + ' (Initiative) muss zuerst eine Drop Zone wählen.',
  selT: 'Operatoren, Ausrüstung und Tac Op wählen',
  selS: 'Jeder öffnet allein seinen Bereich, wählt und bestätigt. Beim Weitergehen werden beide Auswahlen gleichzeitig aufgedeckt.',
  selO: 'Jeder wählt in seinem Bereich Operatoren, Ausrüstung und Tac Op.',
  selBtn: 'Privat wählen',
  selEd: 'Bearbeiten',
  nOps: n => n + ' Operatoren',
  needOps: n => 'Für ' + n + ' sind noch keine Operatoren gewählt.',
  logRev: 'Operatoren und Ausrüstung aufgedeckt',
  later:
    'Operatoren, Ausrüstung und Tac Op können auch später gewählt werden: Das Spiel fragt danach, sobald die Drop Zones verteilt sind, wie im offiziellen Ablauf.',
  abil: 'Fähigkeiten',
  dc: 'Datenkarte',
  dcFull: 'Ganze Datenkarte',
  mv: 'Move',
  sv: 'Save',
  noAb: 'Keine Fähigkeiten hinterlegt.',
  noTpl: 'Keine hinterlegten Werte für diesen Operator: siehe Datenkarten des Teams.',
  abOnT: 'Operator-Fähigkeiten sind an: Der Tracker wendet sie an, wo er kann.',
  abOffT: 'Operator-Fähigkeiten sind aus: nur zum Nachlesen (in Aufstellung → Allgemein einschalten).',
  noFac: 'Für dieses Team sind keine Fraktionsregeln hinterlegt. Siehe offizielle Teamregeln.',
  sPl: 'Strategy Ploys',
  fPl: 'Firefight Ploys',
  frOnT: 'Fraktionsregeln sind an: Der Tracker wendet sie an.',
  frOffT: 'Fraktionsregeln sind aus (schnelles Spiel): nur zum Nachlesen.',
  pdf: 'Offizielle Teamregeln (PDF)',
  wah: 'Volltext auf Wahapedia',
  frT: 'Fraktionsregeln',
  frBtn: 'Fraktionsregeln',
  active: 'Ploys in diesem TP',
};
let SS_OPEN = null;
const modeDef = m => MODES[m == null ? S.cfg.mode : m] || {};
function ssSecret() {
  return !!modeDef().secret && S.cfg.secret !== false;
}
function ssOk(i) {
  const o = S.cfg.ok;
  return !!(o && o[i]);
}
function ssHuman(i) {
  return !(i === 1 && pve());
}
function ssTab() {
  const t = S.stab;
  return t === 'p0' || t === 'p1' ? t : 'gen';
}
function ssEqProblem() {
  for (const i of [0, 1]) {
    if (!ssHuman(i)) continue;
    const p = S.cfg.p[i];
    const n = eqCount(p.equip || {});
    if (n > 4) return SSL.eqMax(pname(i), n);
  }
  return '';
}
function ssWarn(i) {
  const p = S.cfg.p[i],
    td = TD[p.team],
    w = [];
  if (!pve() && !nem() && PK().tac && !p.tac) w.push(SSL.noTac);
  if (td && td.size && p.roster.length && p.roster.length !== td.size && !nem()) w.push(SSL.size(p.roster.length, td.size));
  if (td && p.roster.length && !nem()) {
    const ld = p.roster.filter(r => {
      const o = td.ops.find(x => x.k === r.tpl);
      return o && o.lead;
    }).length;
    if (ld !== 1) w.push(SSL.lead(ld));
  }
  return w.join(' ');
}
function ssPost() {
  if (!ssSecret() || lateSel()) return '';
  for (const i of [0, 1]) if (ssHuman(i) && !ssOk(i)) return SSL.confirm(pname(i), i + 2);
  return '';
}
function ssApply() {
  const root = $('setup');
  if (!root) return;
  const secs = [...root.querySelectorAll('[data-ss]')];
  if (secs.length < 3) return;
  const tab = ssTab(),
    sec = ssSecret(),
    md = modeDef();
  const lab = k => {
    const el = root.querySelector('[data-ss=' + k + '] h2');
    return el ? el.textContent : k;
  };
  if (sec)
    root.querySelectorAll('select[data-nf=nst]').forEach(sl => {
      const s = +sl.dataset.s,
        l = sl.closest('label'),
        tg = root.querySelector('[data-ss=p' + s + '] h2');
      if (l && tg) {
        const b = document.createElement('div');
        b.className = 'fg';
        b.appendChild(l);
        tg.after(b);
      }
    });
  const badge = k => {
    if (k === 'gen') return '';
    const i = +k[1];
    if (!sec || !ssHuman(i)) return '';
    return ssOk(i) ? '✓' : '🔒';
  };
  const bar = document.createElement('div');
  bar.className = 'sstabs';
  bar.setAttribute('role', 'tablist');
  bar.setAttribute('aria-label', SSL.tabs);
  bar.innerHTML = ['gen', 'p0', 'p1']
    .map(
      (k, n) =>
        `<button type="button" role="tab" aria-selected="${tab === k}" class="${tab === k ? 'on' : ''}" data-a="ss-tab" data-v="${k}" style="--c:${k === 'gen' ? 'var(--mut)' : col(+k[1])}"><span class="ssn">${n + 1}</span><span class="ssl">${esc(k === 'gen' ? SSL.gen : lab(k))}</span>${badge(k) ? `<span class="sst">${badge(k)}</span>` : ''}</button>`,
    )
    .join('');
  root.insertBefore(bar, root.firstChild);
  secs.forEach(x => (x.hidden = x.dataset.ss !== tab));
  const gsec = root.querySelector('[data-ss=gen]');
  {
    const pk = root.querySelector('select[data-f=pack]');
    if (md.pack && pk && pk.closest('label')) pk.closest('label').hidden = true;
  }
  if (md.secret) {
    const d = document.createElement('div');
    d.className = 'box';
    d.innerHTML = `<label class="ckl"><input type="checkbox" data-ssk="secret" ${sec ? 'checked' : ''}> <b>${SSL.secret}</b></label><p class="hint">${sec ? SSL.secOn(md.secretItems || []) : SSL.secOff}</p>${sec ? `<p class="sm">${[0, 1].map(i => `<span class="chip" style="border-color:${col(i)}">${esc(pname(i))}: ${ssOk(i) ? SSL.stOk : SSL.stOpen}</span>`).join(' ')}</p>` : ''}`;
    gsec.appendChild(d);
  }
  const nb = (k, t, c) => `<button type="button" class="${c || ''}" data-a="ss-tab" data-v="${k}">${t}</button>`;
  if (tab === 'gen') {
    gsec.insertAdjacentHTML('beforeend', `<div class="row ssnext">${nb('p0', SSL.next(esc(lab('p0'))), 'pri')}</div>`);
    return;
  }
  const i = +tab[1],
    ps = root.querySelector('[data-ss=' + tab + ']');
  if (sec && ssHuman(i) && SS_OPEN !== i) {
    ps.hidden = true;
    const cv = document.createElement('div');
    cv.className = 'sscover';
    cv.style.setProperty('--c', col(i));
    cv.innerHTML = `<div class="sslock" aria-hidden="true">🔒</div><h2>${esc(lab(tab))}</h2><p>${SSL.handTo(esc(pname(i)))}</p>${ssOk(i) ? `<p class="sm">${SSL.done}</p>` : ''}<button class="pri" type="button" data-a="ss-open" data-v="${i}">${SSL.open(esc(pname(i)))}</button>`;
    ps.after(cv);
    return;
  }
  if (lateSel() && !g()) ps.querySelector('h2').insertAdjacentHTML('afterend', `<p class="hint">${SSL.later}</p>`);
  if (sec && ssHuman(i)) {
    ps.querySelector('h2').insertAdjacentHTML('afterend', `<p class="sshint">${SSL.priv(esc(pname(1 - i)))}</p>`);
    const w = ssWarn(i);
    ps.insertAdjacentHTML(
      'beforeend',
      `<div class="sslockbar">${w ? `<p class="hint" style="color:#ffb4ab">${esc(w)}</p>` : ''}<button type="button" class="pri" data-a="ss-done" data-v="${i}">${i === 0 && ssHuman(1) ? SSL.doneNext(esc(pname(1))) : SSL.doneEnd}</button></div>`,
    );
  } else {
    const w = ssHuman(i) ? ssWarn(i) : '';
    ps.insertAdjacentHTML(
      'beforeend',
      `${w ? `<p class="hint" style="color:#ffb4ab">${esc(w)}</p>` : ''}<div class="row ssnext">${i === 0 ? nb('p1', SSL.next(esc(lab('p1'))), 'pri') : nb('gen', SSL.back)}</div>`,
    );
  }
}
function ssDirty(t) {
  if (!t || !t.closest) return;
  const x = t.closest('[data-ss^="p"]');
  if (!x) return;
  const i = +x.dataset.ss[1];
  if (S.cfg.ok && S.cfg.ok[i]) S.cfg.ok[i] = false;
}
document.addEventListener(
  'click',
  e => {
    const t = e.target.closest && e.target.closest('[data-a]');
    if (!t) return;
    const a = t.dataset.a;
    if (!a.startsWith('ss-')) {
      if (!/^(info|info-x|info-back|ss-)/.test(a)) ssDirty(t);
      if (a === 'tosetup' || a === 'back' || a === 'start') SS_OPEN = null;
      if (a === 'start' && ssSecret() && !lateSel() && !setupProblem()) setTimeout(() => toast(SSL.revealed), 50);
      if (a === 'newgame') {
        S.cfg.ok = [false, false];
        S.stab = 'gen';
      }
      return;
    }
    e.stopPropagation();
    const v = t.dataset.v;
    if (a === 'ss-tab') {
      S.stab = v;
      SS_OPEN = null;
    } else if (a === 'ss-open') SS_OPEN = +v;
    else if (a === 'ss-done') {
      const i = +v;
      S.cfg.ok = Array.isArray(S.cfg.ok) ? S.cfg.ok : [false, false];
      S.cfg.ok[i] = true;
      SS_OPEN = null;
      S.stab = i === 0 && ssHuman(1) && !ssOk(1) ? 'p1' : 'gen';
      const G = g();
      if (G && G.step === 'pre-select' && lateSel()) {
        const o = 1 - i;
        if (!ssOk(o)) {
          S.stab = 'p' + o;
        } else S.view = 'game';
      }
      toast(SSL.hidden(pname(i)));
    }
    toTop();
    render();
  },
  true,
);
document.addEventListener('input', e => ssDirty(e.target), true);
document.addEventListener(
  'change',
  e => {
    const t = e.target;
    if (t.dataset && t.dataset.ssk === 'secret') {
      S.cfg.secret = t.checked;
      SS_OPEN = null;
      render();
      e.stopPropagation();
      return;
    }
    ssDirty(t);
  },
  true,
);
/* critical checks before the next step (kept to rule-relevant decisions only) */
function ssAdv() {
  const G = g();
  if (!G || pve() || nem()) return '';
  const P = PK();
  if (G.step === 'pre-setup' && P.crit && P.crit.length && !S.cfg.crit) return SSL.needCrit;
  if (G.step === 'pre-setup' && G.setupWin != null && G.dzo == null) return SSL.needDz(pname(G.setupWin));
  if (G.step === 'pre-select' && lateSel()) {
    const w = ssSelAdv();
    if (w) return w;
  }
  if (G.step === 'pre-select' && P.tac) {
    const m = [0, 1].filter(x => !tacName(x));
    if (m.length) return SSL.needTac(m.map(pname).join(' & '));
  }
  return '';
}
function ssCritPick() {
  const C = S.cfg,
    P = PK();
  if (C.crit || !P.crit || !P.crit.length) return '';
  return `<div class="box"><label class="f">${SSL.critLab}<select data-f="crit"><option value="">${SSL.critSel}</option>${P.crit.map(c => `<option>${esc(c[0])}</option>`).join('')}</select></label></div>`;
}

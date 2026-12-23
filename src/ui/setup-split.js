/* ui/setup-split: Setup tabs General / Player 1 / Player 2, secret selection */
/* ===== Setup split: General settings · Player 1 · Player 2, with secret selection when both players share one device ===== */
const SSL = {
  gen: 'General',
  tabs: 'Setup sections',
  secret: 'Secret selection on one device',
  secOff: 'Off: both players see everything. Use this when you set up together or on two devices.',
  secOn: it =>
    'On: each player fills in their own section alone and hides it again before handing the device over. Hidden until the game starts: ' +
    it
      .map(
        k =>
          ({ ops: 'operatives for the battle', equip: 'equipment', tac: 'Tac Op (stays hidden until its reveal)', strat: 'strategy' })[k] ||
          k,
      )
      .join(', ') +
    '. The selections are revealed together when the game starts.',
  stOk: 'confirmed ✓',
  stOpen: 'not confirmed yet',
  next: t => 'Next: ' + t + ' →',
  back: '← Back to General',
  handTo: n => 'This section is private. Hand the device to <b>' + n + '</b>.',
  open: n => 'I am ' + n + ': show my selection',
  done: 'Selection confirmed. Opening it again lets the player change it; it then has to be confirmed again.',
  priv: n => '🔒 Private: ' + n + ' should not look at the screen now.',
  doneNext: n => '✓ Done: hide and hand over to ' + n,
  doneEnd: '✓ Done: hide my selection',
  hidden: n => 'Selection of ' + n + ' hidden.',
  confirm: (n, k) => n + ' must confirm their selection (section ' + k + ').',
  revealed: 'Both selections revealed. Tac Ops stay hidden until their reveal.',
  eqMax: (n, c) => 'Too much equipment for ' + n + ': ' + c + ' of max. 4 options.',
  noTac: 'No Tac Op selected yet: in Approved Ops it is selected secretly before the battle.',
  size: (a, b, n) => a + ' operatives entered; this kill team ' + (n ? 'fields ' + b + ' alongside a ' + n + ' Nemesis' : 'normally fields ' + b) + '. Check the team selection rules.',
  lead: n => (n ? 'More than one leader selected.' : 'No leader selected.'),
  must: n => n + ' is missing: every kill team of this kind includes it.',
  needCrit: 'Determine the Crit Op first: select it here in the step or in Setup → General.',
  critLab: 'Crit Op',
  critSel: 'Select…',
  needTac: n =>
    'Tac Op missing for ' + n + ': tap “' + (ssSecret() ? SSL.selBtn : SSL.selEd) + '” next to the name in this step and choose it there. The game in progress is kept.',
  legR: 'red',
  legB: 'blue',
  legG: 'green',
  dzOr: 'orange map zone',
  dzTbd: 'drop zones: chosen in the game by the player with the initiative',
  dzT: 'Drop zones',
  dzP: (w, o) => '<b>' + w + '</b> has the initiative and selects a drop zone. ' + o + ' gets the other one.',
  dzO: 'Orange drop zone',
  dzG: 'Grey drop zone',
  dzRes: (a, b) => a + ': orange drop zone · ' + b + ': grey drop zone.',
  dzH: "Orange and grey as on the map card. In the 3D view each drop zone then shows its owner's colour.",
  dzLog: (n, z) => n + ' selects the ' + z.toLowerCase(),
  needDz: n => n + ' (initiative) must select a drop zone first.',
  selT: 'Select operatives, equipment and Tac Op',
  selS: 'Each player opens their own section alone, selects and confirms. Both selections are revealed together when you continue.',
  selO: 'Each player selects operatives, equipment and Tac Op in their section.',
  selBtn: 'Select privately',
  selEd: 'Edit',
  nOps: n => n + ' operatives',
  needOps: n => 'No operatives selected for ' + n + ' yet.',
  logRev: 'Operatives and equipment revealed',
  later:
    'Can also be selected later: the game asks for it after the drop zones are allocated.',
  abil: 'Abilities',
  dc: 'Datacard',
  dcFull: 'Full datacard',
  mv: 'Move',
  sv: 'Save',
  noAb: 'No abilities stored.',
  noTpl: "No stored stats for this operative: see your team's datacards.",
  abOnT: 'Operative abilities are on: the tracker applies them where it can.',
  abOffT: 'Operative abilities are off: shown for reference only (turn them on in Setup → General).',
  noFac: 'No faction rules stored for this team. See the official team rules.',
  sPl: 'Strategy Ploys',
  fPl: 'Firefight Ploys',
  frOnT: 'Faction rules are on: the tracker applies them.',
  frOffT: 'Faction rules are off (quick game): shown for reference only.',
  pdf: 'Official team rules (PDF)',
  wah: 'Full text on Wahapedia',
  frT: 'Faction rules',
  frBtn: 'Faction rules',
  active: 'Ploys this TP',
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
/* does the kill team follow its selection rules? A hint, the game can start all the same. Alongside a Nemesis the player chooses who is left out,
   even the leader and an operative that is always included (must) */
function ssLegal(i) {
  const p = S.cfg.p[i],
    td = TD[p.team],
    w = [];
  if (!td || !p.roster.length) return w;
  const own = nem() && nemOn(i),
    cap = nem() ? nCap(i) : td.size,
    n = l => p.roster.filter(r => l.some(o => o.k === r.tpl)).length,
    ld = n(td.ops.filter(o => o.lead));
  if (cap && p.roster.length !== cap) w.push(SSL.size(p.roster.length, cap, own && NSZN[nemGet(i).sz]));
  if (ld > 1 || (!ld && !own)) w.push(SSL.lead(ld));
  if (!own) td.ops.filter(o => o.must && !n([o])).forEach(o => w.push(SSL.must(o.n)));
  return w;
}
function ssWarn(i) {
  const w = [];
  if (!pve() && !nem() && PK().tac && !S.cfg.p[i].tac) w.push(SSL.noTac);
  return w.concat(S.test ? [] : ssLegal(i)).join(' ');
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
    d.innerHTML = `<div class="row"><label class="ckl"><input type="checkbox" data-ssk="secret" ${sec ? 'checked' : ''}> <b>${SSL.secret}</b></label>${ib('su|sec', 'Explain the secret selection')}</div>${sec ? `<p class="row">${[0, 1].map(i => `<span class="chip" style="border-color:${col(i)}">${esc(pname(i))}: ${ssOk(i) ? SSL.stOk : SSL.stOpen}</span>`).join(' ')}</p>` : ''}`;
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

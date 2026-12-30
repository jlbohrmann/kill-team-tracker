/* ui/setup-split: Selection of the kill teams: one section per player, behind a cover when it is secret; what is still missing */
/* ===== The setup shows the game mode and the map. The section of each player opens from the step of the game (Nemesis modes: from the setup). Player vs player: always in secret ===== */
const SSL = {
  stOk: 'confirmed ✓',
  stOpen: 'not confirmed yet',
  stOk0: 'selected ✓',
  stOpen0: 'not selected yet',
  back: '← Back',
  backG: '← Back to the game',
  teams: 'Kill teams',
  handTo: n => 'This section is private. Hand the device to <b>' + n + '</b>.',
  open: n => 'I am ' + n + ': show my selection',
  done: 'Selection confirmed. Opening it again lets the player change it; it then has to be confirmed again.',
  priv: n => '🔒 Private: ' + n + ' should not look at the screen now.',
  doneNext: n => '✓ Done: hide and hand over to ' + n,
  doneEnd: '✓ Done: hide my selection',
  hidden: n => 'Selection of ' + n + ' hidden.',
  doneOk: '✓ Done',
  confirm: n => n + ' must confirm their selection.',
  needNpo: 'Add at least one NPO.',
  revealed: 'Both selections revealed. Tac Ops stay hidden until their reveal.',
  eqMax: (n, c, m) => 'Too much equipment for ' + n + ': ' + c + ' of max. ' + m + ' options.',
  noTac: 'No Tac Op selected yet.',
  size: (a, b, n, h) => a + (h ? ' selections' : ' operatives') + ' entered; this kill team ' + (n ? 'fields ' + b + ' alongside a ' + n + ' Nemesis' : 'normally fields ' + b) + '. Check the team selection rules.',
  lead: n => (n ? 'More than one leader selected.' : 'No leader selected.'),
  maxOp: (n, a, m) => n + ' selected ' + a + ' times, allowed only ' + (m === 1 ? 'once' : m + ' times') + '.',
  minOp: (n, a, m) => 'At least ' + m + ' ' + n + (m === 1 ? '' : 's') + ' needed, ' + a + ' selected.',
  noOp: n => 'Not on the list of this kill team: ' + n + '.',
  loMax: t => 'Weapon options: ' + t + '.',
  loMiss: n => 'Weapons not selected yet: ' + n + '.',
  must: n => n + ' is missing: every kill team of this kind includes it.',
  needCrit: 'Determine the Crit Op first: select it here.',
  critLab: 'Crit Op',
  critSel: 'Select…',
  badTac: (n, t) => t + ' does not match the archetypes of this kill team: ' + n + ' must select another Tac Op.',
  needTac: n => n + ' must select a Tac Op. It stays hidden until its reveal.',
  selT: () => (nem() ? 'Select the kill teams' : pve() ? 'Select operatives, equipment and NPOs' : PK().tac ? 'Select operatives, equipment and Tac Op' : 'Select operatives and equipment'),
  selS: () => 'This has to be done before the game can ' + (lateSel() ? 'continue.' : 'start.') + (ssSecret() ? ' Each player opens their own section alone, selects and confirms. Both selections are revealed together.' : ''),
  selAll: () => 'Everything is selected. The game can ' + (lateSel() ? 'continue.' : 'start.'),
  selBtn: 'Select now',
  selEd: 'Open again',
  selOp: 'Open',
  needOps: n => 'No operatives selected for ' + n + ' yet.',
  logRev: 'Operatives and equipment revealed',
  abil: 'Abilities',
  dc: 'Datacard',
  dcFull: 'Full datacard',
  mv: 'Move',
  sv: 'Save',
  noAb: 'No abilities stored.',
  noTpl: "No stored stats for this operative: see your team's datacards.",
  noFac: 'No faction rules stored for this team. See the official team rules.',
  sPl: 'Strategy Ploys',
  fPl: 'Firefight Ploys',
  frT: 'Faction rules',
  frBtn: 'Faction rules',
  active: 'Ploys this TP',
};
let SS_OPEN = null;
const modeDef = m => MODES[m == null ? S.cfg.mode : m] || {};
function ssSecret() {
  return !!modeDef().secret;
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
/* does the kill team follow its selection rules (ui/loadouts)? A hint, the game can start all the same */
const ssLegal = i => loLegal(i).map(x => x[0]);
function ssWarn(i) {
  const w = [];
  if (!pve() && !nem() && PK().tac && !S.cfg.p[i].tac) w.push(SSL.noTac);
  return w.concat(ssLegal(i)).join(' ');
}
/* What is still missing in the selection of player s, '' = complete. The one list for the button "Done", the step and the start of the game */
function ssWhy(s) {
  const C = S.cfg,
    p = C.p[s];
  if (!ssHuman(s)) return nem() ? nSelWhy(s) : C.npo.length ? '' : SSL.needNpo;
  if (!p.roster.length) return SSL.needOps(pname(s));
  const n = eqCount(p.equip || {}),
    w = frSelWhy(s) || (n > eqMaxN(s) ? SSL.eqMax(pname(s), n, eqMaxN(s)) : '');
  if (w) return w;
  if (nem()) return nSelWhy(s);
  if (pve() || !PK().tac) return '';
  return !tacName(s) ? SSL.needTac(pname(s)) : tacFits(s, p.tac) ? '' : SSL.badTac(pname(s), p.tac);
}
/* is the selection of this player finished? A secret one counts when it was confirmed */
const ssDone = s => (ssSecret() && ssHuman(s) ? ssOk(s) : !ssWhy(s));
/* The kill teams are selected in the step of the game that asks for it (lateSel). The Nemesis missions depend on the kill teams: there it is part of the setup */
const ssNow = () => !lateSel() || (!!g() && g().step === 'pre-select');
/* one line for each player: finished or not, and the button that opens the own section. In frames until both are done */
function ssRows() {
  const now = ssNow(),
    L = [0, 1].map(s => [s, ssDone(s)]),
    all = L.every(x => x[1]);
  return `<div class="box ssel${now && !all ? ' need' : ''}"><h3>${now ? SSL.selT() : SSL.teams}</h3>${now ? `<p class="sm">${all ? SSL.selAll() : SSL.selS()}</p>` : ''}${L.map(([s, d]) => {
    const n = ssHuman(s) ? pname(s) : 'NPOs',
      b = now && !d;
    return `<div class="ssr" data-ssr="${s}"><b style="color:${col(s)}">${esc(n)}</b><span class="chip${now && d ? ' on' : ''}">${now ? SSL[(d ? 'stOk' : 'stOpen') + (ssSecret() ? '' : '0')] : esc(ssHuman(s) || nem() ? tname(s) : 'NPOs')}</span><button type="button" class="${b ? 'pri' : ''}" data-a="ss-go" data-v="${s}">${b ? SSL.selBtn : now ? SSL.selEd : SSL.selOp}</button></div>${now ? ssLegalNote(s) : ''}`;
  }).join('')}</div>`;
}
function ssApply() {
  const root = $('setup');
  if (!root) return;
  const secs = [...root.querySelectorAll('[data-ss]')];
  if (secs.length < 3) return;
  const tab = ssTab(),
    sec = ssSecret();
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
  secs.forEach(x => (x.hidden = x.dataset.ss !== tab));
  {
    const pk = root.querySelector('select[data-f=pack]');
    if (modeDef().pack && pk && pk.closest('label')) pk.closest('label').hidden = true;
  }
  if (tab === 'gen') {
    if (!lateSel() || (g() && g().step !== 'pre-setup')) root.querySelector('[data-ss=gen]').insertAdjacentHTML('beforeend', ssRows());
    return;
  }
  /* the section of one player: its only ways out are "Done" and back */
  const nav = root.querySelector('.nav');
  if (nav) nav.hidden = true;
  const i = +tab[1],
    ps = root.querySelector('[data-ss=' + tab + ']'),
    toG = !!g() && lateSel(),
    back = `<button type="button" data-a="${toG ? 'back' : 'ss-tab'}" data-v="gen">${toG ? SSL.backG : SSL.back}</button>`;
  if (sec && ssHuman(i) && SS_OPEN !== i) {
    ps.hidden = true;
    const cv = document.createElement('div');
    cv.className = 'sscover';
    cv.style.setProperty('--c', col(i));
    cv.innerHTML = `<div class="sslock" aria-hidden="true">🔒</div><h2>${esc(pname(i))}</h2><p>${SSL.handTo(esc(pname(i)))}</p>${ssOk(i) ? `<p class="sm">${SSL.done}</p>` : ''}<button class="pri" type="button" data-a="ss-open" data-v="${i}">${SSL.open(esc(pname(i)))}</button>${back}`;
    ps.after(cv);
    return;
  }
  const h2 = ps.querySelector('h2'),
    w = ssHuman(i) ? ssWarn(i) : '';
  if (sec && ssHuman(i)) h2.insertAdjacentHTML('afterend', `<p class="sshint">${SSL.priv(esc(pname(1 - i)))}</p>`);
  ps.insertAdjacentHTML(
    'beforeend',
    `<div class="sslockbar">${w ? `<p class="hint" style="color:#ffb4ab">${esc(w)}</p>` : ''}<div class="row">${back}<button type="button" class="pri" data-a="ss-done" data-v="${i}">${!sec || !ssHuman(i) ? SSL.doneOk : ssNext(i) != null ? SSL.doneNext(esc(pname(1 - i))) : SSL.doneEnd}</button></div></div>`,
  );
}
/* one device: who selects in secret after player i, null = nobody */
const ssNext = i => (ssNow() && ssSecret() && ssHuman(1) && !ssOk(1 - i) ? 1 - i : null);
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
    if (a === 'ss-dz') return; // side of the map (ui/late-selection)
    if (!a.startsWith('ss-')) {
      if (!/^(info|info-x|info-back|ss-|fav$|tfil$)/.test(a)) ssDirty(t);
      if (a === 'tosetup' || a === 'back' || a === 'start') SS_OPEN = null;
      if (a === 'start' && !setupProblem()) {
        /* a new game: both select again */
        if (lateSel()) S.cfg.ok = [false, false];
        else if (ssSecret()) setTimeout(() => toast(SSL.revealed), 50);
      }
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
      const i = +v,
        w = ssNow() ? ssWhy(i) : '',
        n = ssNext(i);
      if (w) return toast(w);
      S.cfg.ok = Array.isArray(S.cfg.ok) ? S.cfg.ok : [false, false];
      S.cfg.ok[i] = true;
      SS_OPEN = null;
      S.stab = n == null ? 'gen' : 'p' + n;
      if (g() && lateSel() && n == null) S.view = 'game';
      if (ssSecret() && ssHuman(i)) toast(SSL.hidden(pname(i)));
    }
    toTop();
    render();
  },
  true,
);
document.addEventListener('input', e => ssDirty(e.target), true);
document.addEventListener('change', e => ssDirty(e.target), true);
/* critical checks before the next step (kept to rule-relevant decisions only) */
function ssAdv() {
  const G = g();
  if (!G || nem()) return '';
  const P = PK();
  if (G.step === 'pre-setup') return mapWhy() || (!pve() && P.crit && P.crit.length && !S.cfg.crit ? SSL.needCrit : '') || dzWhy();
  return G.step === 'pre-select' ? ssSelAdv() : '';
}
function ssCritPick() {
  const C = S.cfg,
    P = PK();
  if (!P.crit || !P.crit.length) return '';
  return `<div class="box"><label class="f">${SSL.critLab}<span class="selib"><select data-f="crit"><option value="">${SSL.critSel}</option>${P.crit.map(c => `<option ${C.crit === c[0] ? 'selected' : ''}>${esc(c[0])}</option>`).join('')}</select>${C.crit ? ib(opKey(C.crit), C.crit + ' reveal') : ib('g|crit', 'Explain Crit Op')}</span></label></div>`;
}

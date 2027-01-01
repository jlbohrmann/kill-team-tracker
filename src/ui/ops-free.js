/* ui/ops-free: Free mode of the Operatives tab: put any kill team together with the official selection rules, without touching the game or its setup; teams, equipment and Chapter Tactics are shared with the free mode of the dice */
/* S.free.of = { side: the one that is shown (0 attacker, 1 target), p: two players like S.cfg.p, lib: the selections of this mode for each team }.
   The switch and the teams are those of the free mode of the dice (dice/free). The boxes are those of the setup (teamSel, rosterHtml ...).
   Everything inside .ofrm is drawn and tapped within ofDo(): there S.cfg, S.g and LIB are those of the free mode. */
let OFM = false,
  OFDRAW = false; // something has changed, the page must be drawn
const ofS = () => freeS().of;
/* Until v77 the Operatives tab had a free mode of its own (S.ofree, one kill team): it becomes the attacker, unless a team was chosen for the dice */
function ofInit(F) {
  const o = S.ofree;
  delete S.ofree;
  F.of = { side: 0, p: [defP(0), defP(1)], lib: (o && o.lib) || {} };
  if (o && o.p && o.p.team && !F.team[0]) {
    F.of.p[0] = Object.assign(defP(0), o.p);
    F.team[0] = TD[o.p.team] ? o.p.team : '';
    F.seen = 1;
  } else ofTeam(0);
  ofTeam(1);
  if (o && o.on) F.on = 1;
  [0, 1].forEach(i => (ofFromFx(i, 1), ofToFx(i)));
}
const ofEl = t => !OFM && !!(t.closest && t.closest('.ofrm'));
function ofDo(f) {
  const F = ofS(),
    keep = [S.g, S.cfg, LIB];
  S.g = null;
  S.cfg = Object.assign({}, keep[1], { mode: 'pvp', nem: undefined, p: F.p });
  LIB = F.lib;
  OFM = true;
  try {
    return f();
  } finally {
    [S.g, S.cfg, LIB] = keep;
    OFM = false;
  }
}
/* ---------- the same selection in all tabs ---------- */
const ofTd = t => (TD[t] ? t : '');
/* the team chosen for the dice -> Operatives tab (with the operatives selected for this team before) */
function ofTeam(i) {
  const t = ofTd(freeS().team[i]);
  if (ofTd(ofS().p[i].team) !== t) ofDo(() => setTeam(i, t));
}
/* equipment and Chapter Tactics have a place in both: [is it on, switch it] for a rule of freeCat, or null */
const ofCts = i => (ofDo(() => ctVet(i)) ? ['ct1', 'ct2', 'ctv'] : ['ct1', 'ct2']);
function ofEq(team, n) {
  const e = EQUIP.find(x => glBare(x[1]) === n),
    f = ((TD[team] || {}).eq || []).find(x => glBare(x[0]) === n);
  return f ? 'f:' + f[0] : e ? e[0] : '';
}
function ofClear(i) {
  Object.assign(ofS().p[i], { equip: {}, ct1: '', ct2: '', ctv: '' });
}
/* rules switched on -> kill team. add = only add */
function ofFromFx(i, add) {
  const F = freeS(),
    p = ofS().p[i],
    L = freeCat(F.team[i], null),
    on = L.filter(e => F.fx[i][e.key]);
  L.filter(e => e.g === 'E').forEach(e => {
    const k = ofEq(F.team[i], e.n);
    if (on.some(x => x.g === 'E' && x.n === e.n)) p.equip[k] = true;
    else if (!add) delete p.equip[k];
  });
  if (!isCt(i)) return;
  const ct = [...new Set(on.filter(e => e.g === 'R' && CTX[e.n]).map(e => e.n))],
    P = ofCts(i);
  if (!add) P.forEach(k => !ct.includes(p[k]) && (p[k] = ''));
  ct.filter(n => !P.some(k => p[k] === n)).forEach(n => {
    const k = P.find(k => !p[k]);
    if (k) p[k] = n;
  });
}
const isCt = i => ((TD[freeS().team[i]] || {}).fac || []).some(x => x[0] === 'Chapter Tactics');
/* kill team -> rules switched on. was = Chapter Tactics selected before */
function ofToFx(i, was) {
  const F = freeS(),
    p = ofS().p[i],
    L = freeCat(F.team[i], null),
    ct = isCt(i) ? ofCts(i).map(k => p[k]) : [],
    set = (e, on) => {
      const l = L.filter(x => x.g === e.g && x.n === e.n);
      if (!on) l.forEach(x => delete F.fx[i][x.key]);
      else if (!l.some(x => F.fx[i][x.key])) F.fx[i][l[0].key] = 1;
    };
  L.forEach(e => {
    if (e.g === 'E') set(e, p.equip[ofEq(F.team[i], e.n)]);
    else if (e.g === 'R' && CTX[e.n] && (ct.includes(e.n) || (was || []).includes(e.n))) set(e, ct.includes(e.n));
  });
}
/* after a tap in the Operatives tab: the dice and the ploys follow */
function ofShare(was) {
  const F = freeS(),
    d = F.d;
  [0, 1].forEach(i => {
    const p = ofS().p[i];
    if (ofTd(p.team) !== ofTd(F.team[i])) {
      Object.assign(F.team, { [i]: ofTd(p.team) });
      F.op[i] = null;
      F.fx[i] = {};
      d.res = null;
    }
    freeKeep(() => ofToFx(i, was[i]));
    /* the operative of the dice was one of the selection: its weapons may have changed, or it is no longer selected */
    const c = F.op[i];
    if (!c || !String(c.k).startsWith('r|')) return;
    const W = i ? 'dw' : 'aw',
      n = d[W].n,
      x = freeRoster(i).find(x => x[0] === c.k);
    if (x) Object.assign(c, x[2]);
    else c.k = (freeCards(F.team[i]).find(y => y[1] === c.n) || [''])[0];
    const l = freeWps(i, freeTy(i));
    if (l.length && !l.some(w => w[0] === n)) {
      freeWp(i);
      d.res = null;
    }
  });
}
/* a tap or input in the boxes of the free mode: the usual handler, then draw with the real game again */
function ofRun(e, f) {
  if (!ofEl(e.target)) return false;
  OFDRAW = false;
  const was = ofS().p.map(p => [p.ct1, p.ct2, p.ctv]);
  ofDo(() => f(e));
  ofShare(was);
  if (OFDRAW) render();
  else save();
  return true;
}
/* datacards of what is selected: equal operatives with equal weapons once */
function ofCards() {
  const p = S.cfg.p[ofS().side],
    td = TD[p.team],
    L = [];
  p.roster.forEach(r => {
    const t = td && td.ops.find(x => x.k === r.tpl);
    if (!t) return;
    const c = loTpl(t, r),
      k = JSON.stringify([t.k, c.wp]),
      x = L.find(y => y.k === k);
    if (x) x.n++;
    else L.push({ k, n: 1, t: c });
  });
  if (!L.length) return '';
  return `<details class="fold" data-k="ofc" ${OPEN.has('ofc') ? 'open' : ''}><summary>Datacards of the selection</summary>${L.map(x => `<div class="ofc"><h3>${x.n > 1 ? x.n + ' × ' : ''}${esc(x.t.n)}</h3>${dcBody(Object.assign({}, x.t, { lo: null }))}</div>`).join('')}</details>`;
}
/* which of the two kill teams is shown */
const ofSides = () =>
  `<div class="seg ofsd" role="group" aria-label="Kill team">${[0, 1].map(i => `<button data-a="of-side" data-v="${i}" class="${ofS().side === i ? 'on' : ''}" aria-pressed="${ofS().side === i}">${freeWho(i)}<small>${esc(freeTName(i))}</small></button>`).join('')}</div>`;
const ofHtml = () => {
  const i = ofS().side,
    npo = freeS().team[i] === FREETM;
  return `${ofSides()}${npo ? '<p class="hint">Nemesis and NPOs are selected for this side: they have no selection rules. Choose a kill team to replace them.</p>' : ''}${ofDo(() => {
    const p = S.cfg.p[i];
    return `<div class="pbox ofrm" style="--c:${freeCol(i)}">${teamSel(i)}${p.team === 'custom' ? `<label class="f">Team name<input data-f="custom" data-i="${i}" value="${esc(p.custom)}"></label>` : ''}${p.team ? `${ctSel(i)}${rosterHtml(i)}${equipHtml(i)}${tdEquip(i)}${ofCards()}` : ''}</div>`;
  })}`;
};

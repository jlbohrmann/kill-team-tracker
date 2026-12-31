/* ui/match-log: Match log (Menu): finished games, and games that were saved with "Save backup" before their end. It is kept on the device and in every backup, also with "New game" */
const GK = 'kt-log-v1',
  GMAX = 300;
let GLOG = [];
/* this game: what the log keeps of it. sv = it was saved before its end */
function mlNow() {
  const G = g(),
    C = S.cfg,
    n = nem(),
    M = n ? NMIS[nmId()] : null,
    r = n ? (njo() ? (nResult() || {}).lab || '' : '') : cpve() ? { win: 'Mission accomplished', lose: 'Mission failed' }[G.result] || '' : '';
  return {
    md: M ? M.pk + ' ' + M.nr + ': ' + M.n : cpve() ? 'Joint Ops: ' + MISSIONS[C.mission][0] : PK().n,
    mp: layName(effLay()),
    cr: ML(C.mode) === 'pvp' ? C.crit : '',
    tp: Math.min(G.tp, n || cpve() ? 99 : 4),
    ov: !!G.over,
    r: G.over ? r : '',
    p: [0, 1].map(s => ({ n: pname(s), t: s === 1 && pve() ? '' : tname(s), v: pve() && (s || !n) ? null : total(s), tac: PK().tac && ML(C.mode) === 'pvp' ? (S.cfg.p[s].tac === '__c' ? S.cfg.p[s].tacCustom : tacName(s)) || '' : '' })),
  };
}
function mlPut(id, e) {
  const i = GLOG.findIndex(x => x.id === id),
    o = i < 0 ? null : GLOG[i],
    x = Object.assign({ id, at: (o && o.at) || Date.now() }, e, o && o.sv ? { sv: 1 } : {});
  if (o && JSON.stringify(o) === JSON.stringify(x)) return;
  i < 0 ? GLOG.unshift(x) : (GLOG[i] = x);
  GLOG = GLOG.slice(0, GMAX);
  ls.set(GK, GLOG);
}
/* after every change: a finished game is entered or corrected; if its end is taken back, the entry goes, too */
function mlSync() {
  const G = g();
  if (!G) return;
  if (!G.gid) G.gid = S.gid || uid();
  S.gid = G.gid;
  const o = GLOG.find(x => x.id === G.gid);
  if (G.over) mlPut(G.gid, mlNow());
  else if (o && o.sv) mlPut(G.gid, mlNow());
  else if (o) mlDel(G.gid);
}
/* "Save backup" enters a game that is still running */
function mlSave() {
  const G = g();
  if (!G) return;
  mlSync();
  mlPut(G.gid, Object.assign(mlNow(), { sv: 1 }));
}
function mlDel(id) {
  GLOG = GLOG.filter(x => x.id !== id);
  ls.set(GK, GLOG);
}
/* entries of a backup file that are not here yet */
function mlMerge(l) {
  if (!Array.isArray(l)) return;
  const have = new Set(GLOG.map(x => x.id));
  GLOG = GLOG.concat(l.filter(x => x && x.id && Array.isArray(x.p) && !have.has(x.id)))
    .sort((a, b) => b.at - a.at)
    .slice(0, GMAX);
  ls.set(GK, GLOG);
}
const mlDay = t => new Date(t).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' });
function mlRes(e) {
  const [a, b] = e.p;
  if (!e.ov) return `Not finished, TP ${e.tp}`;
  if (e.r) return esc(e.r);
  if (a.v == null || b.v == null) return '';
  return a.v === b.v ? 'Draw' : esc((a.v > b.v ? a : b).n) + ' wins';
}
function mlInfo() {
  const row = p => `<div class="glp"><span><b>${esc(p.n)}</b>${p.t ? `<span class="sm mut"> ${esc(p.t)}</span>` : ''}${p.tac ? `<span class="sm mut"> · ${esc(p.tac)}</span>` : ''}</span>${p.v == null ? '' : `<b class="glv">${p.v}</b>`}</div>`;
  return {
    t: 'Match log',
    s: GLOG.length === 1 ? '1 game' : GLOG.length + ' games',
    h: `${GLOG.map(
      e =>
        `<div class="box gl"><div class="glh"><b>${mlRes(e)}</b><span class="sm mut">${mlDay(e.at)}</span></div>${e.p.map(row).join('')}<div class="glh"><span class="sm mut">${[e.md, e.cr, e.mp].filter(Boolean).map(esc).join(' · ')}</span><button type="button" class="mini" data-gl="${esc(e.id)}" aria-label="Delete this entry">Delete</button></div></div>`,
    ).join('') || '<p>No games yet.</p>'}<p class="hint">Finished games are entered by themselves, ${$('x-file') ? 'and running games when you save a backup. The log is part of every backup.' : 'also those of the simple score.'}</p>`,
  };
}
document.addEventListener('click', e => {
  const b = e.target.closest('[data-gl]');
  if (!b) return;
  if (b.dataset.gl === 'open') return showInfo('mlog');
  /* two taps: the first one asks */
  if (!b.classList.contains('warn')) {
    b.classList.add('warn');
    b.textContent = 'Really delete?';
    return;
  }
  mlDel(b.dataset.gl);
  showInfo('mlog', true);
});

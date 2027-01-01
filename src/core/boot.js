/* core/boot: Start-up */
/* ================= BOOT ================= */
function start(data) {
  try {
    applyExt();
  } catch (e) {
    console.warn(e);
  }
  const saved = data && data.cfg ? data : ls.get(SK);
  LIB = ls.get(LK) || {};
  FAVS = ls.get(FK) || [];
  GLOG = ls.get(GK) || [];
  try {
    localStorage.removeItem('kt-test-v1'); /* left over from the testing mode (v32 to v41) */
  } catch (e) {}
  if (saved && saved.cfg && saved.v === 1) {
    S = Object.assign(defS(), saved);
  }
  try {
    ktMigrate();
  } catch (e) {
    console.warn(e);
  }
  try {
    (S.cfg.p || []).forEach((p, i) => {
      if (/^(Spieler|Player) \d$/.test(p.name || '')) p.name = 'Player ' + (i + 1);
      (p.roster || []).forEach(r => {
        const m = /^(Operator|Operative) (\d+)$/.exec(r.name || '');
        if (m) r.name = 'Operative ' + m[2];
      });
    });
  } catch (e) {}
  if (!S.g && S.view === 'game') S.view = 'setup';
  const at = rsRead();
  K.build(true);
  render();
  K.btn();
  rsShow(at);
}
window.claude?.hot?.snapshot?.(() => S);
window.claude?.hot?.ready ? window.claude.hot.ready(start) : start(window.claude?.hot?.data ?? null);

/* ================= STANDALONE: BACKUP & OFFLINE ================= */
(() => {
  const msg = t => {
    $('x-msg').textContent = t;
  };
  document.addEventListener('click', e => {
    if (e.target.closest('#x-ex')) $('appmenu').open = false;
    const b = e.target.closest('[data-x]');
    if (!b) return;
    if (b.dataset.x === 'export') {
      const data = { app: 'kt-tracker', v: 1, appVersion: '__APPVER__', at: new Date().toISOString(), state: S, lib: LIB };
      const blob = new Blob([JSON.stringify(data)], { type: 'application/json' });
      const a = document.createElement('a');
      a.href = URL.createObjectURL(blob);
      a.download = 'killteam-backup-' + new Date().toISOString().slice(0, 10) + '.json';
      document.body.appendChild(a);
      a.click();
      setTimeout(() => {
        URL.revokeObjectURL(a.href);
        a.remove();
      }, 1000);
      const n = posMissing();
      msg('Backup saved.' + (n ? ` The place of ${n} operative${n > 1 ? 's' : ''} on the map is missing or old (Killzone tab).` : ''));
    }
    if (b.dataset.x === 'import') $('x-file').click();
  });
  $('x-file').addEventListener('change', e => {
    const f = e.target.files[0];
    if (!f) return;
    const r = new FileReader();
    r.onload = () => {
      try {
        const d = JSON.parse(r.result);
        if (d.app !== 'kt-tracker' || !d.state || !d.state.cfg) throw 0;
        S = Object.assign(defS(), d.state);
        LIB = d.lib || {};
        ktMigrate();
        ls.set(LK, LIB);
        if (!S.g && S.view === 'game') S.view = 'setup';
        K.build(true);
        render();
        msg('Backup loaded.');
        $('appmenu').open = false;
      } catch (err) {
        msg('This file is not a valid backup.');
      }
      e.target.value = '';
    };
    r.readAsText(f);
  });
  if ('serviceWorker' in navigator && location.protocol !== 'file:') {
    navigator.serviceWorker
      .register('sw.js')
      .then(() => {
        $('x-ver').textContent = 'Available offline.';
      })
      .catch(() => {});
  }
})();

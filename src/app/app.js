/* ================= STANDALONE: BACKUP & OFFLINE ================= */
(() => {
  const msg = t => {
    $('x-msg').textContent = t;
  };
  /* the name belongs to the running game: it stays for the next save and comes back with the file */
  const fileName = () => {
    const n = (S.sname || '').replace(/[\\/:*?"<>|\x00-\x1f]+/g, '-').replace(/^[\s.-]+|[\s.-]+$/g, ''),
      d = new Date(),
      day = [d.getFullYear(), d.getMonth() + 1, d.getDate()].map(x => String(x).padStart(2, '0')).join('-');
    return (n ? n + ' ' : 'killteam-backup-') + day + '.json';
  };
  $('appmenu').addEventListener('toggle', () => {
    $('x-name').value = S.sname || '';
  });
  $('x-name').addEventListener('input', e => {
    S.sname = e.target.value.trim();
    save();
  });
  document.addEventListener('click', e => {
    const b = e.target.closest('[data-x]');
    if (!b) return;
    if (b.dataset.x === 'export') {
      const data = { app: 'kt-tracker', v: 1, appVersion: '__APPVER__', at: new Date().toISOString(), state: S, lib: LIB, fav: FAVS, log: (mlSave(), GLOG) };
      const blob = new Blob([JSON.stringify(data)], { type: 'application/json' });
      const a = document.createElement('a');
      a.href = URL.createObjectURL(blob);
      a.download = fileName();
      document.body.appendChild(a);
      a.click();
      setTimeout(() => {
        URL.revokeObjectURL(a.href);
        a.remove();
      }, 1000);
      const n = posMissing();
      msg('Saved as “' + a.download + '”.' + (n ? ` The place of ${n} operative${n > 1 ? 's' : ''} on the map is missing or old (Killzone tab).` : ''));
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
        mlMerge(d.log);
        if (Array.isArray(d.fav)) ls.set(FK, (FAVS = d.fav));
        if (!S.g && S.view === 'game') S.view = 'setup';
        K.build(true);
        render();
        msg('Backup loaded.');
        $('appmenu').open = false;
        toast(S.sname ? '“' + S.sname + '” loaded.' : 'Backup loaded.');
      } catch (err) {
        msg('This file is not a valid backup.');
      }
      e.target.value = '';
    };
    r.readAsText(f);
  });
  /* browsers may delete the data of pages that were not used for a while: ask them to keep it, once a game is running */
  document.addEventListener('click', function keep() {
    if (!g()) return;
    document.removeEventListener('click', keep);
    try {
      navigator.storage.persist().catch(() => {});
    } catch (e) {}
  });
  if ('serviceWorker' in navigator && location.protocol !== 'file:') {
    navigator.serviceWorker
      .register('sw.js')
      .then(() => {
        $('x-ver').textContent = 'Available offline.';
      })
      .catch(() => {});
    /* a phone keeps the app open in the background for days: ask for a newer version at the start and each time it comes back */
    const mine = +('__APPVER__'.match(/^v(\d+)$/) || [])[1];
    const look = () => {
      if (!mine || document.hidden || $('x-new')) return;
      fetch('version.json', { cache: 'no-store' })
        .then(r => r.json())
        .then(d => {
          if (!(d.app_version > mine) || $('x-new')) return;
          const b = document.createElement('div');
          b.id = 'x-new';
          b.setAttribute('role', 'status');
          b.innerHTML = '<span>Version ' + +d.app_version + ' is available. Your game is kept.</span><button>Update now</button>';
          b.lastChild.onclick = () => {
            save();
            location.reload();
          };
          document.body.appendChild(b);
        })
        .catch(() => {});
    };
    document.addEventListener('visibilitychange', look);
    look();
  }
})();

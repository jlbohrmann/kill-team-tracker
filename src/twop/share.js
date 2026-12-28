/* twop/share: Two-device prototype: one device shares its game, the other one watches it live; what the other device may not see, strip on every screen, dialog */
const K2V = '__PROTOVER__';
/* m = '' | 'host' | 'watch', code, on = connected, n = devices that watch, got = the watching device has the game */
const K2 = { m: '', code: '', on: false, n: 0, got: false, err: '', old: false };
const k2Show = c => c.slice(0, 3) + '-' + c.slice(3);
const k2Clean = t => String(t).toUpperCase().replace(/[^A-Z0-9]/g, '');
const K2ABC = '23456789ABCDEFGHJKMNPQRSTUVWXYZ'; /* without 0 O 1 I L */
const k2Code = () => {
  let c = '';
  while (c.length < 6) {
    const x = crypto.getRandomValues(new Uint8Array(1))[0];
    if (x < 248) c += K2ABC[x % 31];
  }
  return c;
};

/* ---------- what the other device gets ---------- */
/* Everything it does not need stays here: undo history, rosters of other games, texts of the menu.
   Secret until the reveal: operatives and equipment, Tac Op, Primary Op, scouting option. New secret of a mode or team = one more line here */
function k2View() {
  const C = JSON.parse(JSON.stringify(S.cfg)),
    G = S.g && JSON.parse(JSON.stringify(S.g));
  if (!G) return { cfg: { mode: C.mode, pack: C.pack, kz: C.kz, layout: C.layout, p: C.p.map(p => ({ name: p.name })) }, g: null };
  const open = !(lateSel() && ['pre-setup', 'pre-select'].includes(G.step));
  if (!open) {
    C.p = C.p.map((p, i) => ({ ...defP(i), name: p.name, team: p.team, custom: p.custom }));
    G.ops = G.ops.map(() => []);
    G.eq = G.eq.map(() => ({}));
    G.start = G.start.map(() => 0);
    return { cfg: C, g: G };
  }
  if (!G.over) {
    C.p.forEach((p, s) => {
      p.tacArch = '';
      if (G.tacRev[s] || !tacName(s)) return void (p.tacCustom = p.tac === '__c' ? p.tacCustom : '');
      p.tac = '__c';
      p.tacCustom = 'Hidden';
    });
    G.prim = G.prim.map(x => x && 'x');
    G.peek = [false, false];
  }
  if (G.scP) G.scP = G.scP.map(x => x && 'x');
  if (G.gp && G.gp.p) G.gp = null;
  return { cfg: C, g: G, dice: S.dice };
}

/* ---------- sharing ---------- */
let k2Stop = null,
  k2Timer = 0,
  k2Beat = 0,
  k2Sent = '',
  k2Busy = false,
  k2Tries = 0;
const k2Path = () => 'games/' + K2.code;
/* called after every change of the game (save) and again after a failure */
function k2Push(ms) {
  if (K2.m !== 'host') return;
  clearTimeout(k2Timer);
  k2Timer = setTimeout(k2Send, ms);
}
async function k2Send() {
  if (K2.m !== 'host' || k2Busy) return;
  const s = JSON.stringify({ pv: K2V, ...k2View() }),
    code = K2.code;
  if (s === k2Sent) return;
  k2Busy = true;
  try {
    await K2N.req('PATCH', k2Path(), { h: await K2N.uid(), t: { '.sv': 'timestamp' }, s });
    if (K2.code === code) {
      k2Sent = s;
      k2Tries = 0;
      K2.on = true;
      K2.err = '';
    }
  } catch (e) {
    K2.on = false;
    if (e.status === 401) K2.err = 'The online service refused the game. Stop sharing and share it again.';
  }
  k2Busy = false;
  k2Draw();
  k2Push(K2.on ? 0 : Math.min(30000, 2000 * 2 ** k2Tries++));
}
async function k2Share() {
  k2Say('Connecting…');
  try {
    const h = await K2N.uid();
    let c = '';
    for (let i = 0; i < 5 && !c; i++) {
      const x = k2Code();
      try {
        await K2N.req('PATCH', 'games/' + x, { h, t: { '.sv': 'timestamp' }, s: JSON.stringify({ pv: K2V, ...k2View() }) });
        c = x;
      } catch (e) {
        if (e.status !== 401) throw e; /* 401 = somebody else uses this code */
      }
    }
    if (!c) throw Error('refused');
    k2Say('');
    k2Host(c);
  } catch (e) {
    k2Say(e.message === 'refused' ? 'The online service refused the game.' : 'No connection to the online service. Is this device online?');
  }
}
function k2Host(c) {
  Object.assign(K2, { m: 'host', code: c, on: false, n: 0, err: '' });
  k2Ls.set('kt2p-link', { m: 'host', code: c });
  k2Sent = '';
  const seen = {};
  const count = () => {
    const n = Object.values(seen).filter(x => Date.now() - x[1] < 100000).length;
    if (n > K2.n) toast('The other device is connected.');
    if (n !== K2.n) {
      K2.n = n;
      k2Draw();
    }
  };
  const stop = K2N.listen(
    k2Path() + '/w',
    w => {
      Object.keys(seen).forEach(u => (w || {})[u] || delete seen[u]);
      Object.entries(w || {}).forEach(([u, t]) => (seen[u] && seen[u][0] === t) || (seen[u] = [t, Date.now()]));
      count();
    },
    () => {},
    () => {},
  );
  k2Beat = setInterval(count, 15000);
  k2Stop = stop;
  k2Push(0);
  k2Draw();
}

/* ---------- watching ---------- */
let k2Base = '';
const k2Now = () => JSON.stringify([S.cfg, S.g, S.dice]);
function k2Watch(c) {
  /* the own game stays in the storage of this device: nothing is saved while watching (ls.set below) */
  Object.assign(K2, { m: 'watch', code: c, on: false, got: false, err: '', old: false });
  k2Ls.set('kt2p-link', { m: 'watch', code: c });
  const here = () => K2N.uid().then(u => K2N.req('PUT', k2Path() + '/w/' + u, { '.sv': 'timestamp' })).catch(() => {});
  k2Stop = K2N.listen(
    k2Path() + '/s',
    s => {
      if (s == null) return k2Leave(K2.got ? 'The other device has stopped sharing.' : 'There is no shared game with the code ' + k2Show(c) + '.');
      if (!K2.got) here();
      k2Apply(JSON.parse(s));
    },
    on => {
      if (K2.on === on) return;
      K2.on = on;
      k2Draw();
    },
    () => k2Leave('The online service refused this code.'),
  );
  k2Beat = setInterval(() => document.visibilityState === 'visible' && here(), 45000);
  k2Draw();
}
function k2Apply(d) {
  const first = !K2.got,
    old = first ? {} : { tab: S.tab, tut: S.tut };
  S = Object.assign(defS(), { cfg: { ...defS().cfg, ...d.cfg }, g: d.g, dice: d.dice, view: d.g ? 'game' : 'setup' }, old);
  try {
    ktMigrate();
  } catch (e) {
    console.warn(e);
  }
  K2.got = true;
  K2.old = d.pv !== K2V;
  k2Base = '';
  if (first) {
    SS_OPEN = null;
    $('k2').hidden = true;
    toTop();
    K.build(true);
  }
  render();
  k2Base = k2Now();
  k2Draw();
}
/* back to the own game of this device */
function k2Leave(why) {
  k2End();
  S = defS();
  start0(null);
  if (why) {
    k2Open();
    k2Say(why);
  }
}
function k2End() {
  if (k2Stop) k2Stop();
  clearInterval(k2Beat);
  clearTimeout(k2Timer);
  k2Stop = null;
  k2Ls.set('kt2p-link', null);
  Object.assign(K2, { m: '', code: '', on: false, n: 0, got: false, err: '', old: false });
  k2Draw();
}
/* a watching device only looks: these parts still work, all others show a note */
const K2OK = '#k2,#k2s,#kx,#info,[data-tab],[data-kz],[data-ex],[data-a=info],[data-a=totop],[data-a^=tut],summary,a,#rq,#rqk,#kzwrap';
const k2Block = e => {
  const t = e.target;
  if (K2.m !== 'watch' || !t.closest || t.closest(K2OK) || (e.type === 'click' && !t.closest('button,input,select,textarea,label,[data-a],[data-x]'))) return;
  e.stopImmediatePropagation();
  if (e.type === 'click') e.preventDefault();
  else render();
  toast('You are watching. Entries are made on the other device.');
};
['click', 'input', 'change'].forEach(k => addEventListener(k, k2Block, true));

/* ---------- hooks into the app ---------- */
const lsSet0 = ls.set,
  save0 = save,
  render0 = render,
  start0 = start;
ls.set = (k, v) => {
  if (K2.m !== 'watch') lsSet0(k, v);
};
save = () => {
  save0();
  k2Push(250);
};
render = () => {
  render0();
  if (K2.m !== 'watch') return;
  /* something was changed here all the same (e.g. a finger on the map): back to what the other device sent */
  if (k2Base && k2Now() !== k2Base) {
    [S.cfg, S.g, S.dice] = JSON.parse(k2Base);
    k2Base = '';
    render0();
    k2Base = k2Now();
  }
  if (!S.g) $('setup').innerHTML = `<h2>${K2.got ? 'The game is being set up' : 'Connecting…'}</h2><p>${K2.got ? 'It appears here as soon as it starts on the other device.' : 'The shared game appears here in a moment.'}</p>`;
};
start = d => {
  start0(d);
  const h = k2Clean(location.hash.slice(1)),
    l = k2Ls.get('kt2p-link');
  if (h) history.replaceState(null, '', location.pathname + location.search);
  if (K2N.ready && h.length === 6 && !(l && l.m === 'host')) k2Watch(h);
  else if (K2N.ready && l) l.m === 'host' ? k2Host(l.code) : k2Watch(l.code);
  if (h && l && l.m === 'host') {
    k2Open();
    k2Say('This device shares a game itself. Stop sharing first, then enter the code ' + (h.length === 6 ? k2Show(h) : h) + '.');
  }
  render();
  k2Draw();
};

/* ---------- strip and dialog ---------- */
const k2State = () => {
  if (!K2.m) return 'Play on two devices';
  const c = k2Show(K2.code) + ' · ';
  if (K2.m === 'watch') return c + (K2.on ? 'watching live' : 'connecting…');
  return c + (K2.err || !K2.on ? 'no connection' : K2.n ? K2.n + ' watching' : 'waiting');
};
function k2Draw() {
  document.body.classList.toggle('k2w', K2.m === 'watch');
  const b = $('k2st');
  b.textContent = k2State();
  b.className = K2.m ? (K2.on && !K2.err ? 'on' : 'off') : '';
  if (!$('k2').hidden) k2Dialog();
}
let k2Drawn = '';
function k2Dialog() {
  let h;
  const what = '<p class="hint">Tac Ops, Primary Ops and the selection of operatives and equipment stay hidden on the other device until they are revealed.</p>';
  if (!K2N.ready) h = '<p>The online service for this prototype is not connected yet. Everything else works as in the normal app.</p>';
  else if (K2.m === 'host')
    h = `<p>On the other device: scan the QR code, or open this app there and enter the code.</p><div class="k2c">${k2Show(K2.code)}</div><div class="k2q">${k2Qr(K2LINK + '#' + K2.code)}</div><p class="k2l">${esc(K2.err || (K2.n ? 'The other device is connected.' : 'Waiting for the other device…'))}</p>${what}<div class="row"><button data-k2="copy">Copy link</button><button class="warn" data-k2="end">Stop sharing</button></div>`;
  else if (K2.m === 'watch')
    h = `<p>${esc(k2State())}</p>${K2.old ? '<p>The two devices use different versions of the prototype. Close and open the app on both.</p>' : ''}<p>This device only shows the game. Your own game on this device is kept and comes back when you stop.</p><div class="row"><button class="warn" data-k2="end">Stop watching</button></div>`;
  else
    h = `<h4>This device runs the game</h4><p>The other device watches live. All entries are made here.</p><div class="row"><button class="pri" data-k2="share">Share this game</button></div>${what}<h4>This device watches</h4><label class="f">Code from the other device<input id="k2in" maxlength="9" autocomplete="off" autocapitalize="characters" spellcheck="false" placeholder="e.g. K7F-2QX"></label><div class="row"><button data-k2="join">Watch</button></div>`;
  if (h !== k2Drawn) $('k2b').innerHTML = k2Drawn = h;
}
const k2Say = t => ($('k2m').textContent = t);
function k2Open() {
  k2Say('');
  $('k2').hidden = false;
  $('appmenu').open = false;
  k2Dialog();
}
function k2Join() {
  const c = k2Clean($('k2in').value);
  if (c.length !== 6 || [...c].some(x => !K2ABC.includes(x))) return k2Say('A code has 6 letters and digits, without 0, O, 1, I and L.');
  k2Watch(c);
  k2Say('');
}
document.addEventListener('click', async e => {
  const b = e.target.closest('[data-k2]'),
    k = b && b.dataset.k2;
  if (!k) return;
  if (k === 'open') k2Open();
  if (k === 'close') $('k2').hidden = true;
  if (k === 'join') k2Join();
  if (k === 'share') {
    b.disabled = true;
    await k2Share();
    b.disabled = false;
  }
  if (k === 'copy')
    navigator.clipboard.writeText(K2LINK + '#' + K2.code).then(
      () => k2Say('Link copied.'),
      () => k2Say(K2LINK + '#' + K2.code),
    );
  if (k === 'end') {
    const p = k2Path(),
      w = K2.m === 'watch';
    if (w) {
      K2N.uid().then(u => K2N.req('DELETE', p + '/w/' + u)).catch(() => {});
      k2Leave();
    } else {
      k2End();
      K2N.req('DELETE', p).catch(() => k2Say('No connection: the shared copy could not be deleted now.'));
    }
    k2Say(w ? 'Your own game is back.' : 'No longer shared. The game goes on here.');
  }
});
$('k2').addEventListener('keydown', e => {
  if (e.key === 'Enter' && e.target.id === 'k2in') k2Join();
  if (e.key === 'Escape') $('k2').hidden = true;
});
addEventListener('online', () => {
  k2Tries = 0;
  k2Push(0);
});
/* the first visit goes through the offline part of the normal app, if that is installed here: its next version leaves this address alone and repairs its copy */
if ('serviceWorker' in navigator && location.protocol !== 'file:')
  addEventListener('load', () => setTimeout(() => navigator.serviceWorker.getRegistration('../').then(r => r && r.update()).catch(() => {}), 3000));

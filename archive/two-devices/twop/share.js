/* twop/share: Two-device prototype: choice "One device / Two devices" in the setup, code and QR code, connection, hooks into the app */
let k2Msg = '',
  k2Typing0 = '';
function k2Say(t) {
  k2Msg = t;
  k2Draw();
}
function k2Goto(why) {
  S.view = 'setup';
  S.stab = 'gen';
  SS_OPEN = null;
  tutS().on = false;
  $('appmenu').open = false;
  k2Say(why || '');
  toTop();
  render();
}
/* the connection comes or goes */
let k2LineT = 0;
function k2Line(on) {
  if (K2.on === on) return;
  K2.on = on;
  k2Draw();
  clearTimeout(k2LineT);
  if (!on && K2.m) k2LineT = setTimeout(() => K2.m && !K2.on && toast('No connection to the other device. Your entries are sent as soon as it is back.'), 6000);
}

/* ---------- setup ---------- */
const k2State = () => {
  if (K2.err) return K2.err;
  if (!K2.on || !K2.got) return 'Connecting…';
  if (K2.m === 'watch') return 'Connected. This game already has two players: this device only watches.';
  if (K2.m === 'host' && !K2.join) return 'Waiting for the other device…';
  return K2.n ? 'Both devices are connected.' : 'The other device does not answer at the moment. The game goes on when it is back.';
};
const k2Me = () => `<p>This device: <b style="color:${col(K2.me)}">${K2.me ? 'Player 2' : 'Player 1, sets up the game'}</b>. ${pve() ? 'During the game both of you enter everything.' : 'Each of you enters only the own kill team, CP, ploys and dice.'}</p>${K2.me && !g() ? '<p><b>Player 1 sets up the game.</b> You see the choices here. The game opens on this device as soon as Player 1 starts it.</p>' : ''}`;
function k2Html() {
  const seg = `<div class="seg" role="group" aria-label="Number of devices">${['One device', 'Two devices'].map((t, i) => `<button type="button" data-k2="${i ? 'two' : 'one'}" class="${!!i === K2.two ? 'on' : ''}" aria-pressed="${!!i === K2.two}">${t}</button>`).join('')}</div>`,
    msg = k2Msg ? `<p class="k2m" role="status">${esc(k2Msg)}</p>` : '';
  let h = '';
  if (K2.ask)
    h = `<p>${K2.m === 'host' ? (K2.join ? `End the connection? The game goes on here, and you enter for ${esc(pname(1 - K2.me))} as well. What is still secret has to be chosen again.` : 'End the connection? The game stays here.') : 'Leave this game? It goes on on the other device. Your own game on this device comes back.'}</p><div class="row"><button type="button" class="warn" data-k2="end">End connection</button><button type="button" data-k2="keep">Stay connected</button></div>`;
  else if (!K2.two) h = '';
  else if (!K2N.ready) h = '<p>The online service is not connected yet.</p>';
  else if (!K2.m)
    h = `<h4>Set up a game</h4><p>You are <b>Player 1</b>: you choose the game mode and the map and start the game. A game in progress comes along.</p><div class="row"><button type="button" class="pri" data-k2="share">Get a code</button></div><h4>Join a game</h4><p>You are <b>Player 2</b>: enter the code that Player 1 sees.</p><label class="f">Code, 6 digits<input id="k2in" value="${esc(k2Typing0)}" maxlength="7" inputmode="numeric" autocomplete="off" placeholder="e.g. 274953"></label><div class="row"><button type="button" data-k2="join">Join as Player 2</button></div>`;
  else {
    h = `<p class="k2l ${K2.on && !K2.err && (K2.n || K2.m === 'watch') ? 'on' : ''}">${esc(k2State())}</p>`;
    if (K2.m === 'host' && !K2.join) h += `<p>On the other device: scan the QR code, or select “Two devices” there and enter the code.</p><div class="k2c">${K2.code}</div><div class="k2q">${k2Qr(K2LINK + '#' + K2.code)}</div><div class="row"><button type="button" data-k2="copy">Copy link</button></div>`;
    else h += `<p class="sm">Code: <b>${K2.code}</b></p>`;
    if (K2.old) h += '<p>The two devices use different versions of the app. Close and open it on both.</p>';
    if (K2.m !== 'watch' && K2.got) h += k2Me();
    if (k2Two()) h += `<label class="ckl"><input type="checkbox" data-k2c="both" ${K2.both ? 'checked' : ''}> Enter for both players on this device, for example when the other battery is empty</label>`;
    if (K2.m === 'watch') h += '<div class="row"><button type="button" class="warn" data-k2="one">Stop watching</button></div>';
  }
  return `<h3>Devices</h3>${seg}${h}${msg}`;
}
/* the box in the setup, and what the choice changes there */
function k2Setup() {
  const gen = document.querySelector('#setup [data-ss=gen]');
  if (!gen) return;
  const b = document.createElement('div');
  b.className = 'box';
  b.id = 'k2b';
  b.innerHTML = k2Html();
  /* at the top, below the heading */
  gen.insertBefore(b, gen.children[1] || null);
  if (K2.m === 'guest' || K2.m === 'watch') document.querySelectorAll('#setup [data-a=resetall]').forEach(x => (x.hidden = true));
}
function k2Draw() {
  const b = $('k2b'),
    f = document.activeElement && document.activeElement.id === 'k2in';
  if (b && !f) b.innerHTML = k2Html();
  else if (b && k2Msg) {
    /* the code is being typed: only the note changes */
    const m = b.querySelector('.k2m') || b.appendChild(Object.assign(document.createElement('p'), { className: 'k2m' }));
    m.textContent = k2Msg;
  }
  document.body.classList.toggle('k2on', !!K2.m);
  document.body.classList.toggle('k2off', !!K2.m && (!K2.on || !!K2.err));
  document.body.classList.toggle('k2x', K2.m === 'guest' || K2.m === 'watch');
  if (K2.m === 'watch') $('mn-game').hidden = true;
  let l = $('k2menu');
  if (!l) $('mn-new').after((l = Object.assign(document.createElement('button'), { id: 'k2menu', type: 'button' })));
  l.dataset.k2 = 'open';
  l.textContent = K2.m ? 'Two devices: ' + (K2.on && !K2.err ? (K2.n || K2.m === 'watch' ? 'connected' : 'waiting') : 'no connection') + ' (' + K2.code + ')' : 'Play on two devices';
}
function k2Enter() {
  const c = k2Clean(($('k2in') || {}).value || '');
  if (!k2IsCode(c)) return k2Say('A code has 6 digits, from 2 to 9.');
  k2Msg = k2Typing0 = '';
  if (document.activeElement) document.activeElement.blur();
  k2Join(c);
}
document.addEventListener('click', async e => {
  const b = e.target.closest('[data-k2]'),
    k = b && b.dataset.k2;
  if (!k) return;
  k2Msg = '';
  if (k === 'open') {
    K2.two = true;
    return k2Goto();
  }
  if (k === 'one' && K2.m) K2.ask = true;
  else if (k === 'one') K2.two = false;
  if (k === 'two') Object.assign(K2, { two: true, ask: false });
  if (k === 'keep') K2.ask = false;
  if (k === 'end') {
    K2.two = false;
    return k2Stop();
  }
  if (k === 'join') return k2Enter();
  if (k === 'share') {
    b.disabled = true;
    return k2Share();
  }
  if (k === 'copy')
    navigator.clipboard.writeText(K2LINK + '#' + K2.code).then(
      () => k2Say('Link copied.'),
      () => k2Say(K2LINK + '#' + K2.code),
    );
  k2Draw();
});
document.addEventListener('change', e => {
  if (e.target.dataset.k2c !== 'both') return;
  K2.both = e.target.checked;
  k2Link();
  render();
});
document.addEventListener('input', e => {
  if (e.target.id === 'k2in') k2Typing0 = e.target.value;
});
document.addEventListener('keydown', e => {
  if (e.key === 'Enter' && e.target.id === 'k2in') k2Enter();
});

/* ---------- entries of the other player are blocked here ---------- */
/* a watching device only looks: these parts still work */
const K2OK = '#k2b,#k2menu,#kx,#info,[data-tab],[data-kz],[data-ex],[data-a=info],[data-a=totop],[data-a^=tut],[data-a=tosetup],[data-a=back],[data-a=ss-tab],summary,a,#rq,#rqk,#kzwrap';
const K2EL = 'button,input,select,textarea,label,[data-a],[data-x]';
const k2Block = e => {
  const t = e.target;
  if (!K2.m || !t.closest) return;
  if (e.type === 'input') k2Typed = Date.now();
  k2Auto = 0;
  const c = t.closest(K2EL),
    w = K2.m === 'watch';
  if (!c || t.closest(w ? K2OK : '#k2b,#k2menu,summary,a')) return;
  const el = c.matches('label') ? c.querySelector('input,select,textarea') || c : c,
    o = w ? null : k2Blocked(el);
  /* the own selection is only confirmed when it is complete */
  const bad = !w && e.type === 'click' && el.dataset.a === 'ss-done' && k2Two() ? k2Done() : '';
  if (!w && o == null && !bad) return;
  e.stopImmediatePropagation();
  if (e.type === 'click') e.preventDefault();
  else render();
  if (bad !== 'ok') toast(w ? 'You are watching. The two players make the entries.' : bad || (k2Gen(el) ? 'Player 1 sets up the game on the other device.' : `${pname(o)} enters this on the other device.`));
};
['click', 'input', 'change'].forEach(k => addEventListener(k, k2Block, true));
/* "Done" in the own section: '' is never returned, 'ok' = confirmed */
function k2Done() {
  const s = K2.me,
    w = ssNow() ? ssWhy(s) : '';
  if (w) return w;
  S.cfg.ok = [0, 1].map(i => i === s || !!(S.cfg.ok || [])[i]);
  S.stab = 'gen';
  if (g() && lateSel()) S.view = 'game';
  toTop();
  render();
  if (ssNow()) toast(k2AllOk() ? 'Both selections are revealed.' : 'Your selection is confirmed. The other player sees it when both have confirmed.');
  return 'ok';
}
const k2AllOk = () => ssOk(0) && ssOk(1);
/* ---------- hooks into the app ---------- */
const lsSet0 = ls.set,
  save0 = save,
  render0 = render,
  start0 = start,
  ssApply0 = ssApply,
  ssRows0 = ssRows,
  ssSelAdv0 = ssSelAdv,
  tacName0 = tacName;
/* the game of the first device is not saved over the own one of this device */
ls.set = (k, v) => {
  if (k !== SK || K2.m === '' || K2.m === 'host') lsSet0(k, v);
};
save = () => {
  save0();
  if (K2.m === 'guest' && K2.got) k2Ls.set('kt2p-sec', { code: K2.code, own: k2Mine() });
  k2Push(60);
};
/* each player selects on the own device, in secret from the other one */
const k2Sec = () => k2Two() && !!modeDef().secret;
ssSelAdv = () => {
  if (!k2Sec()) return ssSelAdv0();
  const l = [0, 1].filter(s => !ssOk(s));
  if (l.length) return l.map(pname).join(' and ') + (l.length > 1 ? ' have' : ' has') + ' not confirmed the selection yet.';
  return S.cfg.p.some(p => !p.roster.length) ? 'The selections are being revealed.' : ssSelAdv0();
};
/* the stand-in for a hidden Tac Op is never shown */
tacName = s => (S.cfg.p[s] && S.cfg.p[s].h && g() && (g().over || g().tacRev[s]) ? 'Hidden' : tacName0(s));
ssApply = () => {
  if (k2Sec()) {
    /* there is no way to the section of the other player */
    if (ssTab() === 'p' + (1 - K2.me)) S.stab = 'gen';
    SS_OPEN = K2.me;
  }
  ssApply0();
  if (!k2Sec()) return;
  const hint = document.querySelector('#setup .sshint'),
    done = document.querySelector('#setup [data-a=ss-done]');
  if (hint) hint.textContent = '🔒 This stays on your device until both of you have confirmed.';
  if (done) done.textContent = '✓ Confirm my selection';
};
/* the lines of the selection: the own button, and whether the other player is done */
ssRows = () => {
  const h = ssRows0();
  if (!k2Sec()) return h;
  const b = document.createElement('div'),
    o = 1 - K2.me,
    x = (b.innerHTML = h) && b.querySelector(`[data-ssr="${o}"]`);
  x.querySelector('button').remove();
  if (ssNow()) x.querySelector('.chip').textContent = ssOk(o) ? 'finished ✓' : 'still selecting on the other device';
  const t = b.querySelector('p.sm');
  if (ssNow() && !k2AllOk()) t.textContent = ssOk(K2.me) ? `You are done. Waiting for ${pname(o)}.` : `Select your own kill team and confirm it. ${pname(o)} does the same on the other device. Both selections are revealed together.`;
  if (ssNow() && ssOk(K2.me)) b.firstChild.classList.remove('need');
  return b.innerHTML;
};
/* what belongs to the other player is grey; one line says whose turn it is */
function k2Marks() {
  document.querySelectorAll('#step button,#step input,#step select,#score button,#side button,#side input,#side select,#side textarea').forEach(e => e.classList.toggle('k2no', k2Blocked(e) != null));
  const G = g(),
    st = $('step');
  if (!G || st.hidden) return;
  const t = k2Turn(),
    mine = t === K2.me;
  if (t === 0 || t === 1) st.querySelector('h2').insertAdjacentHTML('afterend', `<p class="k2t" style="--c:${col(t)}">${mine ? '<b>Your turn</b>' : `<b>${esc(pname(t))}</b> enters this on the other device`}</p>`);
  /* secret choices: nobody else can see this screen */
  st.querySelectorAll('.box.prim').forEach(b => {
    const x = b.querySelector('[data-s]');
    if (!x) return;
    if (+x.dataset.s !== K2.me && !K2.both) b.innerHTML = `<p><b>${esc(pname(+x.dataset.s))}</b> chooses in secret on the other device.</p>`;
    else [...b.querySelectorAll('p')].filter(p => /should not look|shouldn't look/.test(p.textContent)).forEach(p => (p.textContent = 'Your choice stays on this device until the reveal.'));
  });
}
render = () => {
  render0();
  if (!$('setup').hidden) {
    k2Setup();
    document.querySelectorAll('#setup button,#setup input,#setup select').forEach(e => e.classList.toggle('k2no', k2Gen(e)));
  }
  if (k2Two()) k2Marks();
  k2Draw();
};
start = d => {
  start0(d);
  const h = k2Clean(location.hash.slice(1)),
    l = k2Ls.get('kt2p-link');
  if (h) history.replaceState(null, '', location.pathname + location.search);
  if (K2N.ready && l && l.m === 'host') {
    k2Host(l.code, null, l.join, l.both);
    if (h && h !== l.code) k2Goto('This device is connected as the first device of another game. End that connection first, then enter the code ' + h + '.');
  } else if (K2N.ready && h.length === 6) {
    k2Join(h);
    k2Goto();
  } else if (K2N.ready && l && l.m) {
    k2Join(l.code);
    K2.both = !!l.both;
    k2Goto();
  }
  render();
};
addEventListener('online', () => {
  k2Tries = 0;
  k2Push(0);
});
/* the first visit goes through the offline part of the normal app, if that is installed here: its next version leaves this address alone and repairs its copy */
if ('serviceWorker' in navigator && location.protocol !== 'file:')
  addEventListener('load', () => setTimeout(() => navigator.serviceWorker.getRegistration('../').then(r => r && r.update()).catch(() => {}), 3000));

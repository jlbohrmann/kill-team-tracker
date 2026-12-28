/* twop/net: Two-device prototype: talks to the online service (Firebase Realtime Database over plain web requests, no library) */
/* Every device signs in without a name (anonymous account); only the device that shares a game may change it (src/twop/rules.json) */
const k2Ls = {
  get(k) {
    try {
      return JSON.parse(localStorage.getItem(k));
    } catch (e) {
      return null;
    }
  },
  set(k, v) {
    try {
      if (v == null) localStorage.removeItem(k);
      else localStorage.setItem(k, JSON.stringify(v));
    } catch (e) {}
  },
};
const K2N = (() => {
  const C = K2CFG && { idt: 'https://identitytoolkit.googleapis.com', sts: 'https://securetoken.googleapis.com', q: '', ...K2CFG };
  let auth = k2Ls.get('kt2p-auth'),
    busy = null;
  const post = async (url, type, body) => {
    const r = await fetch(url + '?key=' + C.key, { method: 'POST', headers: { 'Content-Type': type }, body });
    if (!r.ok) throw Object.assign(Error('sign-in ' + r.status), { status: r.status });
    return r.json();
  };
  async function sign() {
    let a = null;
    if (auth && auth.rt)
      try {
        const j = await post(C.sts + '/v1/token', 'application/x-www-form-urlencoded', 'grant_type=refresh_token&refresh_token=' + encodeURIComponent(auth.rt));
        a = { id: j.id_token, rt: j.refresh_token, uid: j.user_id, exp: Date.now() + j.expires_in * 1000 };
      } catch (e) {
        if (e.status !== 400) throw e; /* 400 = this account no longer exists: a new one */
      }
    if (!a) {
      const j = await post(C.idt + '/v1/accounts:signUp', 'application/json', '{"returnSecureToken":true}');
      a = { id: j.idToken, rt: j.refreshToken, uid: j.localId, exp: Date.now() + j.expiresIn * 1000 };
    }
    auth = a;
    k2Ls.set('kt2p-auth', a);
  }
  async function token() {
    if (!auth || auth.exp < Date.now() + 120000) await (busy = busy || sign().finally(() => (busy = null)));
    return auth;
  }
  const url = (p, a) => `${C.db}/${p}.json?auth=${encodeURIComponent(a.id)}${C.q}`;
  async function req(method, p, body) {
    const a = await token(),
      stop = new AbortController(),
      t = setTimeout(() => stop.abort(), 15000);
    try {
      const r = await fetch(url(p, a), { method, body: body === undefined ? undefined : JSON.stringify(body), signal: stop.signal });
      if (!r.ok) throw Object.assign(Error('online service ' + r.status), { status: r.status });
      return await r.json();
    } finally {
      clearTimeout(t);
    }
  }
  /* one value, live. on(value) for every change, state(true | false) when the connection comes and goes, refused() when it may not be read. Returns stop() */
  function listen(p, on, state, refused) {
    let es = null,
      val = null,
      off = false,
      tries = 0,
      last = 0,
      timer = 0,
      run = 0;
    const again = () => {
      if (off) return;
      if (es) es.close();
      es = null;
      run++;
      state(false);
      clearTimeout(timer);
      timer = setTimeout(open, Math.min(30000, 1000 * 2 ** tries++));
    };
    async function open() {
      clearTimeout(timer);
      const me = ++run;
      let a;
      try {
        a = await token();
      } catch (e) {
        if (me === run) again();
        return;
      }
      if (off || me !== run) return;
      if (es) es.close();
      es = new EventSource(url(p, a));
      last = Date.now();
      const got = f => e => {
        if (me !== run) return;
        last = Date.now();
        f(e);
      };
      const change = patch => e => {
        const { path, data } = JSON.parse(e.data),
          ks = path.split('/').filter(Boolean);
        tries = 0;
        state(true);
        if (!ks.length) val = patch ? { ...val, ...data } : data;
        else {
          val = { ...val };
          if (data === null) delete val[ks[0]];
          else val[ks[0]] = data;
        }
        on(val);
      };
      es.addEventListener('put', got(change(false)));
      es.addEventListener('patch', got(change(true)));
      es.addEventListener('keep-alive', got(() => {}));
      es.addEventListener('cancel', got(() => {
        stop();
        refused();
      }));
      es.addEventListener('auth_revoked', got(() => {
        auth.exp = 0;
        again();
      }));
      es.onerror = () => me === run && again();
    }
    /* the service sends a sign of life every 30 seconds; a phone that was asleep may have missed that the line is dead */
    const check = () => {
      if (es && Date.now() - last > 75000) again();
    };
    const wake = () => {
      if (document.visibilityState !== 'visible') return;
      tries = 0;
      if (!es) open();
      else if (Date.now() - last > 40000) again();
    };
    const iv = setInterval(check, 15000);
    addEventListener('online', wake);
    document.addEventListener('visibilitychange', wake);
    function stop() {
      off = true;
      run++;
      if (es) es.close();
      clearTimeout(timer);
      clearInterval(iv);
      removeEventListener('online', wake);
      document.removeEventListener('visibilitychange', wake);
    }
    open();
    return stop;
  }
  return { ready: !!C, req, listen, uid: async () => (await token()).uid };
})();

/* twop/sync: Two-device prototype: one game on two devices. Both change it, the first device (host) puts the changes together */
/* Each device only ever writes its own entry of the online service. The first device writes games/CODE, the second one games/k2Pair(CODE):
     host   {v: number of the state, ack: {u, id} = last change of the second device that is in it, rej: 1 = that change did not fit, x: state}
     guest  {b: number of the state that it was made from, id, u: device, x: state with the own changes}
   One change of the second device is on its way at a time. Every device sees its own entries at once; k2Merge puts changes of both sides together.
   K2: m = '' | 'host' | 'guest' | 'watch' (a third device), me = own player 0 | 1, code, on = connected, join = the second device takes part,
   n = the other device is there now, both = this device enters for both players, two = "Two devices" is selected in the setup, err, old = other version */
const K2V = '__PROTOVER__';
const K2 = { m: '', me: -1, code: '', on: false, join: false, n: false, both: false, two: false, got: false, err: '', old: false };
const k2Clean = t => String(t).toUpperCase().replace(/[^A-Z0-9]/g, '');
/* A code has 6 digits, 2 to 9: 262144 codes. 0 and 1 are left out because the access rules of the online service (rules.json) allow only these signs. It is a
   short-lived name for a game, no password: whoever guesses one can look at that game or take the free second place, but what is secret never leaves
   the device of its player, and only the two devices that take part can write. The places in the service use all signs of K2ABC */
const K2ABC = '23456789ABCDEFGHJKMNPQRSTUVWXYZ'; /* without 0 O 1 I L */
const k2Code = () => [...crypto.getRandomValues(new Uint8Array(6))].map(x => K2ABC[x % 8]).join('');
const k2IsCode = c => /^[2-9]{6}$/.test(c);
/* place of the second device; its first sign is always a letter, so it is never the code of another game */
const k2Pair = c => [...c].map((x, i) => K2ABC[(K2ABC.indexOf(x) + 11 + 3 * i) % 31]).join('');
const k2Copy = x => (x === undefined ? undefined : JSON.parse(JSON.stringify(x)));
const k2Obj = x => !!x && typeof x === 'object';
function k2Eq(a, b) {
  if (a === b) return true;
  if (!k2Obj(a) || !k2Obj(b) || Array.isArray(a) !== Array.isArray(b)) return false;
  const k = Object.keys(a);
  return k.length === Object.keys(b).length && k.every(i => i in b && k2Eq(a[i], b[i]));
}
/* b = the common state before, m and t = both new states. Throws when both have changed the same thing in different ways */
function k2Merge(b, m, t, key) {
  if (k2Eq(m, b) || k2Eq(m, t)) return t;
  if (k2Eq(t, b)) return m;
  if (key === 'log' && [b, m, t].every(Array.isArray)) return t.slice(0, Math.max(0, t.length - b.length)).concat(m);
  /* new on both sides, such as the first of two choices */
  if (b == null && k2Obj(m) && k2Obj(t)) b = Array.isArray(m) && m.length === t.length ? m.map(() => null) : {};
  if (![b, m, t].every(k2Obj) || new Set([b, m, t].map(Array.isArray)).size > 1) throw Error('conflict');
  if (Array.isArray(b)) {
    if (m.length !== b.length || t.length !== b.length) throw Error('conflict');
    return b.map((x, i) => k2Merge(x, m[i], t[i]));
  }
  const r = {};
  new Set([...Object.keys(m), ...Object.keys(t)]).forEach(k => {
    const x = k2Merge(b[k], m[k], t[k], k);
    if (x !== undefined) r[k] = x;
  });
  return r;
}
/* The whole state. When one player has gone on (next step, other turn, next part of an attack), an entry that the other one made
   at the same moment does not fit any more. Only CP and wounds may still change while the turn passes on. */
function k2Both(b, m, t) {
  const G = x => x.g || {},
    step = x => G(x).step + G(x).tp,
    turn = x => [G(x).turn, G(x).gb && G(x).gb.t, G(x).act && G(x).act.id, G(x).act && G(x).act.atk && G(x).act.atk.st].join(),
    rest = x => ({ ...x.g, cp: 0, ops: 0, log: 0 }),
    late = (x, y) => (step(x) !== step(b) && !k2Eq(y.g, b.g)) || (turn(x) !== turn(b) && !k2Eq(rest(y), rest(b)));
  if (!k2Eq(m, t) && (late(m, t) || late(t, m))) throw Error('conflict');
  return k2Merge(b, m, t);
}

/* ---------- secrets: they stay on the device of their player until the reveal ---------- */
/* Is the selection of operatives and equipment open? Before that the other device only gets name and team. */
const k2Pre = (C, G) => !!G && ['pre-setup', 'pre-select'].includes(G.step) && ML(C.mode) === 'pvp';
const k2Open = (C, G) => !(MODES[C.mode] || {}).secret || (!!G && !k2Pre(C, G)) || !!(C.ok && C.ok[0] && C.ok[1]);
/* A hidden Tac Op travels as another one of the pack whose rules are stored (h = hidden), so that the game asks the same questions on both devices */
function k2Tac(p) {
  if (!p.tac || (p.tac === '__c' && !p.tacCustom)) return { tac: '', tacCustom: '' };
  const l = OPST[p.tac] ? Object.values(PK().tac || {}).flat().map(x => x[0]) : [],
    n = l.find(x => OPST[x] && OPST[x] !== OPST.Dominate);
  return n ? { tac: n, tacCustom: '', h: 1 } : { tac: '__c', tacCustom: 'Hidden', h: 1 };
}
/* secret choices during the game, one value per player; new secret of a mode or team = one more line. Both chosen = revealed */
const K2SEC = {
  prim: { get: G => G.prim, open: G => !!G.over },
  scP: { get: G => G.scP, open: G => G.scP.every(Boolean) },
  gp: { get: G => G.gp && G.gp.p, open: G => G.gp.p.every(x => x != null) },
};
/* what this device sends. Everything that belongs to the other player goes back as it came */
function k2Out() {
  const C = k2Copy(S.cfg),
    G = k2Copy(S.g),
    me = K2.me,
    o = 1 - me,
    B = K2.base && K2.base.cfg,
    M = MODES[C.mode] || {};
  if (M.secret) {
    C.ok = [0, 1].map(i => !!(C.ok || [])[i]);
    if (B && B.mode === C.mode && K2.join) ['p', 'nem', 'nst'].forEach(k => C[k] && B[k] && (C[k][o] = k2Copy(B[k][o])));
    const p = C.p[me];
    if (!k2Open(C, G)) {
      C.p[me] = { ...defP(me), name: p.name, team: p.team, custom: p.custom, ploys: p.ploys, ...k2Tac(p) };
      if (C.nem) C.nem[me] = null;
      if (C.nst) C.nst[me] = 0;
    } else if (p.tac && !(G && (G.over || G.tacRev[me]))) Object.assign(p, { tacArch: '' }, k2Tac(p));
  }
  if (G) {
    if (M.secret && k2Pre(C, G)) Object.assign(G, { ops: G.ops.map(() => []), eq: G.eq.map(() => ({})), start: G.start.map(() => 0) });
    Object.values(K2SEC).forEach(({ get, open }) => {
      const l = get(G);
      if (l && l[me] != null && !open(G)) l[me] = 'x';
    });
    if (G.peek) G.peek = [false, false];
  }
  const r = { cfg: C, g: G };
  if (G && G.act && G.act.atk && S.dice) {
    r.dice = k2Copy(S.dice);
    delete r.dice.tap;
    ['a', 'b', 'd'].forEach(k => ((r.dice.res || {})[k] || []).forEach(x => delete x.fresh));
  }
  return r;
}
/* own secrets, kept on this device */
function k2Mine() {
  const C = S.cfg,
    G = S.g,
    me = K2.me,
    r = { p: C.p[me], nem: C.nem && C.nem[me], nst: C.nst && C.nst[me] };
  Object.entries(K2SEC).forEach(([k, { get }]) => {
    const l = G && get(G);
    if (l && l[me] != null && l[me] !== 'x') r[k] = l[me];
  });
  return k2Copy(r);
}
/* takes over a state: own secrets are put back, screen and tab stay */
function k2In(x, own) {
  const me = K2.me,
    d = k2Copy(x),
    G0 = S.g,
    at = G => (G ? G.step + G.tp : ''),
    st0 = at(G0),
    dice = S.dice;
  if (own && (MODES[d.cfg.mode] || {}).secret) ['p', 'nem', 'nst'].forEach(k => own[k] != null && d.cfg[k] && (d.cfg[k][me] = own[k]));
  if (!own && me >= 0 && d.cfg.p[me].h) {
    Object.assign(d.cfg.p[me], { tac: '', tacCustom: '' });
    delete d.cfg.p[me].h;
  }
  if (d.g) {
    Object.entries(K2SEC).forEach(([k, { get }]) => {
      const l = get(d.g);
      if (l && l[me] === 'x') l[me] = own && own[k] != null ? own[k] : null;
    });
    if (G0 && G0.peek && d.g.peek) d.g.peek = G0.peek;
  }
  S.cfg = d.cfg;
  S.g = d.g;
  if (d.dice) S.dice = Object.assign(d.dice, { tap: (dice || {}).tap || 'rr' });
  else if (dice && G0 && G0.act && G0.act.atk) Object.assign(S.dice, { res: null, fx: {}, dop: '' });
  if (!S.g) S.view = 'setup';
  else if (at(S.g) !== st0) {
    S.view = 'game';
    SS_OPEN = null;
    toTop();
  }
}
/* both secret choices are here: the first device goes on with them */
function k2Reveal() {
  const G = S.g,
    o = 1 - K2.me;
  if (K2.m !== 'host' || !G) return;
  if (G.scP && G.scP.every(x => x && x !== 'x')) scPick(o, G.scP[o]);
  const l = G.gp && G.gp.p;
  if (l && l.every(x => x != null && x !== 'x')) onOpClick0('inert', { dataset: { s: o, v: l[o] } });
}
/* the other player has left: what is still hidden has to be chosen again */
function k2Forget() {
  const G = S.g,
    p = S.cfg.p[1 - K2.me];
  if (p && p.h) Object.assign(p, { tac: '', tacCustom: '' }) && delete p.h;
  if (G) Object.values(K2SEC).forEach(({ get }) => (get(G) || []).forEach((x, i, l) => x === 'x' && (l[i] = null)));
}

/* ---------- sending and receiving ---------- */
let k2Stops = [],
  k2Timer = 0,
  k2Beat = 0,
  k2Busy = false,
  k2Tries = 0,
  k2Auto = 0, /* states sent since the last tap: two devices never answer each other for ever */
  k2Wait = null, /* second device: its change on the way {id, x, at} */
  k2Snaps = new Map(),
  k2Got = null, /* newest state from the other device that is not yet taken over */
  k2Typed = 0;
const k2Path = () => 'games/' + K2.code,
  k2Path2 = () => 'games/' + k2Pair(K2.code),
  k2Own = () => (K2.m === 'host' ? k2Path() : k2Path2()),
  k2Other = () => (K2.m === 'host' ? k2Path2() : k2Path());
const k2Entry = async o => ({ h: await K2N.uid(), t: { '.sv': 'timestamp' }, s: JSON.stringify({ pv: K2V, ...o }) });
function k2Push(ms) {
  if (K2.m !== 'host' && K2.m !== 'guest') return;
  clearTimeout(k2Timer);
  k2Timer = setTimeout(k2Send, ms);
}
const k2HostEntry = () => ({ r: 'h', v: K2.v, ack: K2.ack, rej: K2.rej, x: K2.base });
/* called after every change (save) and again after a failure */
async function k2Send() {
  if ((K2.m !== 'host' && K2.m !== 'guest') || k2Busy || !K2.got) return;
  const host = K2.m === 'host',
    code = K2.code;
  if (!host && k2Wait && k2Wait.ok) return;
  let e;
  if (host) {
    const x = k2Out();
    if (!k2Eq(x, K2.base)) {
      if (k2Auto++ > 8) return;
      K2.base = x;
      K2.v++;
      k2Snaps.set(K2.v, x);
      k2Snaps.delete(K2.v - 60);
    } else if (K2.sent === K2.v + '|' + JSON.stringify(K2.ack)) return;
    e = k2HostEntry();
  } else {
    if (!k2Wait) {
      const x = k2Out();
      if (k2Eq(x, K2.base) || k2Auto++ > 8) return;
      k2Wait = { id: Math.max(Date.now(), (K2.id || 0) + 1), x, at: Date.now() };
      K2.id = k2Wait.id;
    }
    e = { r: 'g', b: K2.v, id: k2Wait.id, u: await K2N.uid(), x: k2Wait.x };
  }
  k2Busy = true;
  let ok = false;
  try {
    await K2N.req('PATCH', k2Own(), await k2Entry(e));
    ok = true;
  } catch (x) {
    if (x.status === 401 && K2.code === code) K2.err = 'The online service refused the game. Stop and connect the two devices again.';
  }
  k2Busy = false;
  if (K2.code !== code) return;
  if (ok) {
    k2Tries = 0;
    K2.err = '';
    if (host) K2.sent = e.v + '|' + JSON.stringify(e.ack);
    else if (k2Wait && k2Wait.id === e.id) k2Wait.ok = 1;
  }
  k2Line(ok);
  k2Push(ok ? 0 : Math.min(30000, 2000 * 2 ** k2Tries++));
}
/* somebody is typing: the page is not drawn again under the keyboard */
const k2Typing = () => {
  const e = document.activeElement;
  return !!e && /^(INPUT|TEXTAREA)$/.test(e.tagName) && !/^(checkbox|radio|file)$/.test(e.type) && !!e.closest('#setup,#side') && Date.now() - k2Typed < 3000;
};
function k2Take() {
  if (!k2Got) return;
  if (k2Typing()) return void setTimeout(k2Take, 400);
  const d = k2Got;
  k2Got = null;
  K2.old = d.pv !== K2V;
  if (K2.m === 'host') k2TakeHost(d);
  else k2TakeGuest(d);
  k2Draw();
}
const K2SAME = 'You both entered something at the same moment. Please check it and enter yours again.';
/* a state is taken over and drawn; undo ends where the other player has changed something */
function k2Apply(x, before) {
  const foreign = !k2Eq(x, before),
    o = 1 - K2.me,
    ok0 = ssOk(o);
  k2In(x, k2Mine());
  if (!ok0 && ssOk(o) && k2Sec() && ssNow()) toast(ssOk(K2.me) ? 'Both selections are revealed.' : pname(o) + ' has finished the selection.');
  if (foreign) {
    S.hist = [];
    S.redo = [];
    k2Auto = 0;
    if (S.g) k2Reveal();
  }
  render();
  diceSeen();
}
/* first device: a change of the second one */
function k2TakeHost(d) {
  if (K2.ack && K2.ack.u === d.u && d.id <= K2.ack.id) return;
  const base = k2Snaps.get(d.b),
    cur = k2Out();
  K2.ack = { u: d.u, id: d.id };
  K2.rej = 0;
  try {
    if (!base) throw Error('conflict');
    const x = k2Copy(k2Both(base, cur, d.x));
    K2.base = x;
    K2.v++;
    k2Snaps.set(K2.v, x);
    k2Apply(x, cur);
  } catch (e) {
    if (e.message !== 'conflict') throw e;
    K2.rej = 1;
  }
  k2Push(0);
}
/* second device and watching devices: a new state of the first one */
function k2TakeGuest(d) {
  const first = !K2.got;
  if (!first && d.v < K2.v && K2.m === 'watch') return;
  if (first || K2.m === 'watch') {
    const old = first ? {} : { tab: S.tab, tut: S.tut, stab: S.stab };
    if (first) S = Object.assign(defS(), old);
    K2.base = d.x;
    K2.v = d.v;
    K2.got = true;
    const l = first && K2.m === 'guest' && k2Ls.get('kt2p-sec');
    k2In(d.x, l && l.code === K2.code ? l.own : null);
    if (first) {
      SS_OPEN = null;
      S.view = S.g ? 'game' : 'setup';
      toTop();
      K.build(true);
    }
    return void render();
  }
  if (k2Wait && !(d.ack && d.ack.u === K2.uid && d.ack.id >= k2Wait.id)) return;
  const cur = k2Out(),
    b = k2Wait ? k2Wait.x : K2.base,
    rej = k2Wait && d.rej;
  let x = d.x;
  k2Wait = null;
  if (!rej)
    try {
      x = k2Copy(k2Both(b, cur, d.x));
    } catch (e) {
      if (e.message !== 'conflict') throw e;
      toast(K2SAME);
    }
  else toast(K2SAME);
  K2.base = d.x;
  K2.v = d.v;
  if (!k2Eq(x, cur)) k2Apply(x, cur);
  k2Push(0);
}

/* ---------- connecting ---------- */
/* every device tells the other one that it is there; "gone" = no sign for 100 seconds */
const k2Here = () => K2N.uid().then(u => K2N.req('PUT', k2Other() + '/w/' + u, { '.sv': 'timestamp' })).catch(() => {});
function k2Presence() {
  const seen = {},
    count = () => {
      const n = Object.values(seen).some(x => Date.now() - x[1] < 100000);
      if (n === K2.n) return;
      K2.n = n;
      k2Draw();
    };
  k2Stops.push(
    K2N.listen(
      k2Own() + '/w',
      w => {
        Object.keys(seen).forEach(u => (w || {})[u] || delete seen[u]);
        Object.entries(w || {}).forEach(([u, t]) => (seen[u] && seen[u][0] === t) || (seen[u] = [t, Date.now()]));
        count();
      },
      () => {},
      () => {},
    ),
  );
  k2Beat = setInterval(() => {
    count();
    if (document.visibilityState === 'visible' && (K2.m !== 'host' || K2.join)) k2Here();
  }, 30000);
}
const k2Link = () => k2Ls.set('kt2p-link', { m: K2.m, code: K2.code, join: K2.join, both: K2.both });
function k2Reset(o) {
  k2Snaps = new Map();
  k2Wait = k2Got = null;
  k2Auto = k2Tries = 0;
  Object.assign(K2, { m: '', me: -1, code: '', on: false, join: false, n: false, both: false, got: false, err: '', old: false, base: null, v: 0, ack: null, rej: 0, sent: '', id: 0, ask: false }, o);
}
async function k2Share() {
  k2Say('Connecting…');
  k2Reset({ me: 0 });
  try {
    const x = k2Out();
    let c = '';
    for (let i = 0; i < 5 && !c; i++) {
      const y = k2Code();
      try {
        await K2N.req('PATCH', 'games/' + y, await k2Entry({ r: 'h', v: 1, ack: null, rej: 0, x }));
        c = y;
      } catch (e) {
        if (e.status !== 401) throw e; /* 401 = somebody else uses this code */
      }
    }
    if (!c) throw Error('refused');
    k2Say('');
    k2Host(c, { v: 1, x });
  } catch (e) {
    k2Reset();
    k2Say(e.message === 'refused' ? 'The online service refused the game.' : 'No connection to the online service. Is this device online?');
  }
}
/* d = the entry that is online now; without it (after a reload) it is fetched first */
async function k2Host(c, d, join, both) {
  k2Reset({ m: 'host', me: 0, code: c, two: true, join: !!join, both: !!both });
  k2Link();
  k2Draw();
  if (!d)
    try {
      const l = await K2N.req('GET', k2Path());
      d = l && JSON.parse(l.s);
    } catch (e) {
      if (K2.code === c) setTimeout(() => K2.code === c && K2.m === 'host' && k2Host(c, null, join, both), 4000);
      return;
    }
  if (K2.code !== c) return;
  if (!d) {
    k2End();
    return k2Say('The connection has ended. Connect the two devices again.');
  }
  Object.assign(K2, { v: d.v, base: d.x, ack: d.ack || null, rej: d.rej || 0, got: true, on: true });
  k2Snaps.set(d.v, d.x);
  k2Stops.push(
    K2N.listen(
      k2Path2() + '/s',
      s => {
        if (K2.m !== 'host') return;
        if (s == null) return K2.join && k2Gone();
        const x = JSON.parse(s);
        if (x.r !== 'g') return;
        if (!K2.join) {
          K2.join = true;
          k2Link();
          k2Here();
          toast('The second device is connected.');
        }
        k2Got = x;
        k2Take();
        k2Draw();
      },
      k2Line,
      () => {},
    ),
  );
  k2Presence();
  k2Push(0);
  render();
}
/* the second device has left on purpose */
function k2Gone() {
  const n = pname(1 - K2.me);
  K2.join = K2.n = false;
  k2Forget();
  k2Link();
  render();
  toast(`${n} has left. You enter for both players now.`);
}
function k2Join(c, m) {
  /* the own game stays in the storage of this device: nothing is saved meanwhile (ls.set in twop/share) */
  k2Reset({ m: m || 'guest', me: m === 'watch' ? -1 : 1, code: c, two: true });
  k2Link();
  k2Draw();
  k2Stops.push(
    K2N.listen(
      k2Path() + '/s',
      async s => {
        if (K2.code !== c) return;
        const d = s && JSON.parse(s);
        if (!d || d.r !== 'h') return k2Leave(K2.got ? 'The other device has ended the connection.' : 'There is no game with the code ' + c + '.');
        if (!K2.got && K2.m === 'guest' && !K2.join) {
          K2.uid = await K2N.uid();
          try {
            /* takes the second place, or finds out that it is taken */
            await K2N.req('PATCH', k2Path2(), await k2Entry({ r: 'g', b: d.v, id: d.ack && d.ack.u === K2.uid ? d.ack.id : 0, u: K2.uid, x: d.x }));
            K2.join = true;
            k2Presence();
            k2Here();
          } catch (e) {
            if (K2.code !== c) return;
            if (e.status !== 401) return void setTimeout(() => K2.code === c && !K2.got && (k2End(), k2Join(c)), 4000);
            k2End();
            k2Join(c, 'watch');
            return;
          }
          if (K2.code !== c) return;
        }
        k2Got = d;
        k2Take();
      },
      k2Line,
      () => k2Leave('The online service refused this code.'),
    ),
  );
  render();
}
/* back to the own game of this device */
function k2Leave(why) {
  k2End();
  S = defS();
  start0(null);
  K2.two = true;
  if (why) k2Goto(why);
}
function k2End() {
  k2Stops.forEach(f => f());
  k2Stops = [];
  clearInterval(k2Beat);
  clearTimeout(k2Timer);
  k2Ls.set('kt2p-link', null);
  k2Reset();
}
/* the player ends it */
function k2Stop() {
  const w = K2.m,
    p = k2Own(),
    q = k2Other();
  K2N.uid().then(u => K2N.req('DELETE', q + '/w/' + u)).catch(() => {});
  if (w !== 'watch') K2N.req('DELETE', p).catch(() => {});
  if (w === 'host') {
    if (K2.join) k2Forget();
    k2End();
    render();
    k2Say('The game goes on here, on one device.');
  } else {
    k2Ls.set('kt2p-sec', null);
    k2Leave('Your own game is back.');
  }
}

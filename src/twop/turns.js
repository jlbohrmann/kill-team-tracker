/* twop/turns: Two-device prototype: who may enter what, own dice in an attack, choices that both make at the same time */
/* both players take part, each on an own device (not in games against NPOs: there both enter everything) */
const k2Two = () => (K2.m === 'guest' || (K2.m === 'host' && K2.join)) && !pve();
/* may this device enter something for player s? null = everybody may */
const k2May = s => !k2Two() || K2.both || (s !== 0 && s !== 1) || s === K2.me;
const k2Remote = s => k2Two() && s === 1 - K2.me;
/* a side that is moved by a player (third side of a Nemesis mission) */
const k2Ctrl = s => (s === 0 || s === 1 ? s : g() && g().act && g().act.ctrl != null ? g().act.ctrl : null);
/* data-s of these buttons is not the player who taps: a target, or a question that both may answer */
const K2NOS = /^(at-tg|f:tg|f:pend|f:mine|setupwin|rollwin|setinit|n:(?!bid|res2|esc|dep).*)$/;
/* whose turn it is in this step, null = both */
function k2Turn() {
  const G = g();
  if (!G || G.over) return null;
  if (G.step === 'fire') {
    if (G.pend && G.pend.length) return k2Ctrl(G.pend[0].s);
    if (G.act) return G.dko ? k2Ctrl(G.dko.s) : G.act.atk && !G.act.atk.hand ? k2Attack('at-next', {}) : k2Ctrl(G.act.ctrl != null ? G.act.ctrl : G.act.s);
    return k2Ctrl(curSide());
  }
  if (G.step === 'gambit') {
    const k = opStart(),
      b = gbG();
    if (k) return k === 'claim' ? opClaimBy() : null;
    if (b.end) return null;
    return k2Ctrl(b.op && b.op.st === 'opp' ? 1 - b.op.s : b.t);
  }
  if (G.step === 'init' && roTurn()) return roTurn().t;
  return null;
}
/* during an attack: the attacker, the defender for the own dice, or the player whose strike it is */
function k2Attack(a, ds) {
  const t = g().act.atk,
    d = D(),
    A = k2Ctrl(d.as),
    B = k2Ctrl(d.ds),
    q = rxList()[0];
  if (q && /^at-/.test(a)) return q.s;
  if (t.st === 'swap') return B;
  if (t.wr) return t.wr.a ? A : B;
  if (t.st === 'aim' && !/^at-/.test(a)) return null;
  if (t.st === 'def') return ds.g === 'a' ? A : B;
  if (t.st === 'atk') return ds.g === 'd' ? B : A;
  if (t.st === 'roll') return ds.g === 'b' ? B : ds.g === 'a' ? A : null;
  if (t.st === 'fight' && d.res && d.res.f) return d.res.f.turn ? B : A;
  return A;
}
/* the player whose entry this control is, null = everybody */
function k2Owner(e) {
  const G = g(),
    ds = e.dataset,
    a = ds.a || '',
    sec = e.closest('[data-ss^=p]');
  if (/^(info|tut|totop|tosetup|back|ss-tab|pl-|fm:)/.test(a) || ds.tab || ds.kz || ds.k2) return null;
  if (sec) return +sec.dataset.ss[1];
  if (/^ss-(go|open|done)$/.test(a)) return +ds.v;
  if (!G || !e.closest('#step,#score,#side')) return null;
  if (/^[01]$/.test(ds.s || '') && !K2NOS.test(a)) return +ds.s;
  const dice = a.startsWith('d-') || ds.df;
  if (e.closest('#side') && !dice) return null;
  if (dice) return G.act && G.act.atk && !G.act.atk.hand && !e.closest('[data-free]') ? k2Attack(a, ds) : null;
  if (a === 'at-ab' && G.act) return k2Ctrl(+ds.i ? D().ds : D().as);
  if (/^o:(q|rd|mul)$/.test(a)) return /^(late|tx|cad)[01]$/.test(ds.k || '') ? +ds.k.slice(-1) : null;
  if (/^(next|ck|o:qx|o:startx|n:.*|tmk.*|smk|qr|d3|gm.*)$/.test(a) && !(a === 'd3' && G.step === 'fire')) return null;
  return e.closest('#step') && (a || ds.g) ? k2Turn() : null;
}
/* the first device, Player 1, sets up the game (mode, map, start), also in games against NPOs */
const k2New = e => /^(newgame|newstart)$/.test(e.dataset.a === 'info' ? e.dataset.k : e.dataset.a) || (e.dataset.a === 'start' && !!e.closest('#info'));
const k2Gen = e => K2.m === 'guest' && !K2.both && (k2New(e) || (!!e.closest('#setup [data-ss=gen],#setup .nav') && !e.closest('#k2b') && !/^(info|ss-|back)/.test(e.dataset.a || '')));
const k2Blocked = e => {
  if (k2Gen(e)) return 0;
  const o = k2Owner(e);
  return o != null && !k2May(o) ? o : null;
};

/* ---------- own dice: G.act.atk.wr = {a | b | d: [successes that need no roll, dice to roll]} still to be rolled by the other player ---------- */
const atkRoll0 = atkRoll,
  atkDefRoll0 = atkDefRoll,
  rxList0 = rxList,
  atkStage0 = atkStage,
  onAtkClick0 = onAtkClick,
  onOpClick0 = onOpClick,
  scHtml0 = scHtml,
  scWhy0 = scWhy,
  scPick0 = scPick,
  opStartHtml0 = opStartHtml,
  opGamHtml0 = opGamHtml,
  opActHtml0 = opActHtml;
const K2ROLL = { a: ['attack dice', 'as'], b: ['attack dice', 'ds'], d: ['defence dice', 'ds'] };
function k2Hold(k) {
  const R = D().res,
    l = (R && R[k]) || [],
    n = l.filter(x => !x.auto).length;
  if (!n || !k2Remote(k2Ctrl(D()[K2ROLL[k][1]])) || K2.both) return;
  const t = g().act.atk;
  t.wr = Object.assign(t.wr || {}, { [k]: [l.length - n, n] });
  R[k] = [];
}
atkRoll = () => {
  atkRoll0();
  k2Hold('a');
  if (D().mode === 'fight') k2Hold('b');
};
atkDefRoll = () => {
  atkDefRoll0();
  k2Hold('d');
};
rxList = () => (g().act && g().act.atk && g().act.atk.wr ? [] : rxList0());
onAtkClick = (k, el, a, o) => {
  const t = a.atk;
  if (k === 'k2roll') {
    const r = el.dataset.g,
      w = t.wr && t.wr[r];
    if (!w || !D().res) return false;
    push();
    D().res[r] = Array.from({ length: w[0] }, () => ({ auto: 1, v: 0 })).concat(Array.from({ length: w[1] }, () => ({ v: d6(), fresh: 1 })));
    delete t.wr[r];
    if (!Object.keys(t.wr).length) delete t.wr;
    return true;
  }
  if (t.wr && k === 'next') return false;
  if (k === 'next' && t.st === 'atk') {
    const r = onAtkClick0(k, el, a, o);
    /* no dice yet, but the defender has some to roll */
    if (t.wr && t.wr.d) t.st = 'def';
    return r;
  }
  /* a fight starts when both players are done with their re-rolls */
  if (k === 'next' && t.st === 'roll' && k2Two() && !K2.both && !rxList().length && [D().as, D().ds].every(s => s < 2)) {
    t.fin = t.fin || [0, 0];
    if (!t.fin[1 - K2.me]) {
      if (t.fin[K2.me]) return false;
      push();
      t.fin[K2.me] = 1;
      return true;
    }
    delete t.fin;
  }
  return onAtkClick0(k, el, a, o);
};
atkStage = (t, d, fight) => {
  if (t.wr) {
    const P = fight ? fightParts() : shotParts(),
      box = k => {
        const s = d[K2ROLL[k][1]],
          [w] = K2ROLL[k],
          n = t.wr[k][1];
        return `<div class="box" style="border-color:${col(s)}">${k2May(k2Ctrl(s)) ? `<h4 class="ask">${esc(pname(s))}: your ${w}</h4><div class="row"><button class="pri big" data-a="at-k2roll" data-g="${k}" ${s < 2 ? `data-s="${s}"` : ''}>Roll ${n} ${w}</button></div><p class="hint">Real dice: roll here, then select “change value”, tap the dice and enter yours.</p>` : `<p><b>${esc(pname(s))}</b> rolls ${n} ${w} on the other device.</p>`}</div>`;
      };
    if (fight) return (t.wr.a ? box('a') : P.a) + (t.wr.b ? box('b') : P.b);
    return (t.wr.a ? box('a') : P.a) + (t.wr.d ? box('d') : '');
  }
  const h = atkStage0(t, d, fight);
  if (t.st === 'roll' && t.fin && k2Two() && !K2.both)
    return t.fin[K2.me] ? h.replace('data-a="at-next"', 'data-a="at-next" disabled') + `<p class="hint">Your dice are final. ${esc(pname(1 - K2.me))} is not done yet.</p>` : h + `<p class="hint">${esc(pname(1 - K2.me))} is done with the dice.</p>`;
  return h;
};

/* ---------- both choose in secret: scouting (Approved Ops 2024), Reboot ---------- */
const k2Set = l => !!l && l.every(x => x != null);
scPick = (s, k) => {
  const G = g(),
    l = (G.scP || [null, null]).slice();
  l[s] = k;
  if (!k2Two() || !k2Set(l) || !l.includes('x')) return scPick0(s, k);
  G.scP = l;
};
scWhy = () => (k2Set(g().scP) ? 'Both have chosen, the choices are being revealed.' : scWhy0());
scHtml = () => (k2Set(g().scP) ? '<p>Both have chosen, the choices are being revealed.</p>' : scHtml0());
onOpClick = (k, t) => {
  const G = g(),
    l = G && G.gp && G.gp.p,
    s = +t.dataset.s;
  if (k !== 'inert' || !k2Two() || !l || l[1 - s] !== 'x') return onOpClick0(k, t);
  push();
  l[s] = +t.dataset.v;
  return true;
};
opStartHtml = () => {
  const h = opStartHtml0(),
    l = opStart() === 'inert' && k2Two() && ((g().gp || {}).p || [null, null]);
  return l ? h + `<p class="hint">${esc(pname(1 - K2.me))} ${l[1 - K2.me] == null ? 'has not chosen yet' : 'has chosen'}. Your number stays on this device until both have chosen.</p>` : h;
};
const k2Looks = s => `<p class="sm"><b style="color:${col(s)}">${esc(pname(s))}</b> looks at the secret Tac Op on the other device.</p>`;
opGamHtml = () => (gbG().op.st === 'look' && k2Remote(gbG().op.s) ? k2Looks(gbG().op.s) : opGamHtml0());
opActHtml = (a, o) => (a.opt && k2Remote(a.s) ? k2Looks(a.s) : opActHtml0(a, o));

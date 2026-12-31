/* rules/shared-kits: Small parts that several kill teams use in their lists (rules/team-rules): conditions for the dice, vox actions, two Shoot actions without moving, own actions that are free after another one */
/* ---------- conditions for the entries in rules (c = the attack, see rCtx) ---------- */
/* the target is in cover / the weapon of the attacker has Blast or Torrent (isBlast: no sweeping profile) / it is a weapon of the datacard, not of the equipment */
function inCover(c) {
  return (c.d.cond || {}).cover !== 'none';
}
function isBlastAny(c) {
  const w = c.side ? c.xw : c.w;
  return !!(w.r.blast || w.r.tor);
}
function isBlast(c) {
  return isBlastAny(c) && !/sweep/i.test((c.side ? c.xw : c.w).n || '');
}
function onCard(c) {
  return !!c.o && ((tplOf(c.s, c.o) || {}).wp || []).some(x => x[0] === c.w.n);
}
/* it has performed an action with a move in this activation */
const movedIn = a => ['rep', 'dash', 'fb', 'chg'].some(k => didAct(a, k));
/* ---------- tokens ---------- */
const tokGive = (o, k, v = 1) => (v || (o.tok || {})[k] ? (o.tok = Object.assign({}, o.tok, { [k]: v })) : o.tok);
const tokOn = (o, k, t) => (tokGive(o, k), t);
const hasTok = (o, k) => !!((o || {}).tok || {})[k];
/* Adaptive Equipment: a grenade action that some operatives have together once per Turning Point: used, shown on the first of them */
const eaTok = (s, o, tpl, k) => (o.tpl === tpl && g().ops[s].find(x => x.tpl === tpl && !x.inc) === o && onceTP(s, 'ea' + k) === g().tp ? 1 : 0);
/* ---------- unique action: +1 APL for another operative, up to n times in one activation (vox); f = who can be selected ---------- */
const commsUa = (n, f, name, max) => ({
  again: n > 1,
  why: a => (a.uaCn >= n ? `no more than ${n > 1 ? 'twice' : 'once'} in one activation` : ''),
  to: (a, o) => ownOps(a.s).filter(x => x !== o && aplOf(a.s, x) <= x.apl && aplOf(a.s, x) < (max || 9) && (!f || f(x, a, o))),
  do: (a, o, x) => {
    a.uaCn = (a.uaCn || 0) + 1;
    aplUp(x, name || 'Battle Comms');
    return `${x.name}: +1 APL`;
  },
});
/* ---------- two Shoot actions in an activation without a move, both with weapons re. Hooks of the team ---------- */
const twoShots = (is, re, n, t) => ({
  twice: (a, o, k) => k === 'sht' && is(a.s, o) && isTeamOp(o) && !a.ca && !a.int && !movedIn(a) && wpIs(re, shot1(a, o) || ['']),
  wpWhy: (a, o, x) => (is(a.s, o) && isTeamOp(o) && !a.ca && !a.int && shot1(a, o) && !wpIs(re, x) ? `${n}: only with ${t}` : ''),
  actWhy: (a, o, k) => (/^(rep|dash|fb|chg)$/.test(k) && is(a.s, o) && isTeamOp(o) && !a.ca && a.acts.filter(x => x[0] === 'sht').length > 1 ? `${n}: no move after two Shoot actions` : ''),
});
/* ---------- the last action was x, so y is free now (Melta Mine: Place Marker, then a free Dash) ---------- */
const freeAfter = (a, x, y) => !a.ca && !a.int && (a.acts[a.acts.length - 1] || [''])[0] === x && !a.acts.some((q, i) => q[0] === y && i > a.acts.length - 1);
/* ---------- two operatives at the same time (Mutant Herd, Handler): question for OPSQ; f(s, active, other) = who can be the second one ---------- */
const pairDo = (n, o) => {
  const G = g(),
    a = G.act;
  startAct(a.s, o.id, false, true);
  const b = G.act;
  G.act = a;
  a.pair = b;
  a.pairN = n;
  return 'activated at the same time';
};
/* a Firefight Ploy with keep: 1 in MOM that its player has used in this activation */
const fpOn = (a, n) => !!a && (a.fp || []).some(x => x[0] === a.s && x[1] === n);
/* mission actions and actions with a marker (keys in G.act.acts) */
const MISK = /^(mis|op$|op:|pick|place|ua:ammo)/,
  MISO = /^(mis|op$|op:|pick|ua:ammo)/;
/* a mission action or an action with a marker was performed in this activation (Ammo Resupply costs nothing, so it does not use up "1 less AP once per activation") */
const misDone = a => a.acts.some(x => x[0] !== 'ua:ammo' && MISK.test(x[0]));
/* the active operative belongs to player s and is in its own activation */
const ownAct = a => !!a && !a.ca && !a.int;
/* the next activation belongs to this other operative, before the opponent (it can be declined): button of an activation */
const nextBtn = (k, n, t, who, more) =>
  Object.assign(
    {
      k,
      n,
      per: 'tp',
      if: (a, o, s) => ownAct(a) && !a.dir && !a.grp && !(a.fc && a.fc.id) && ownOps(s).some(x => x.id != o.id && x.st === 'R' && who(x, o, s)),
      t,
      pick: (a, o, s) => opPick(ownOps(s).filter(x => x.id != o.id && x.st === 'R' && who(x, o, s))),
      do: (a, o, v, s) => {
        a.dir = v;
        a.dirN = n;
        return `${opAt(s, v).name} is activated next`;
      },
    },
    more,
  );
/* Spot and similar actions: a token on the enemy operative until the end of the Turning Point */
const markUa = (k, t, f) => ({ to: a => foeOps(a.s, a.ctrl).filter(x => !hasTok(x, k) && (!f || f(x, a))), do: (a, o, x) => `${x.name}: ${tokOn(x, k, t)}` });
/* counted uses of a D3 or D6 result: d3 hook that runs f(a, operative of the question, result, question) for the key k and shows its text */
const d3Hook = E => (a, o, q, r) => {
  if (!E[q.k]) return false;
  a.uaM = E[q.k](a, q.id != null ? g().ops.flat().find(x => x.id == q.id) : o, r, q);
  if (a.uaM) log(a.uaM);
  return true;
};
/* buttons for a question of its own in G.pend: hooks pend / pendDo with p.tq; E = { tq: { h(p, b) = html, do(p, v) } } */
const pendH = E => ({
  pend: (p, i) => (E[p.tq] ? E[p.tq].h(p, (v, t, c) => `<button class="${c || ''}" data-a="f:pend" data-i="${i}" data-v="${v}">${t}</button>`) : ''),
  pendDo: (p, t) => (E[p.tq] ? (E[p.tq].do(p, t.dataset.v), true) : false),
});
/* the results of the attack dice of this side that are fails */
const failVals = side => {
  const R = D().res || {};
  return (side ? R.b : R.a || []).filter(x => !x.auto && !x.off && cls(x.v, effHit(side).h, rl(side ? D().dw : D().aw, 'leth')) === 'f').map(x => x.v);
};
/* yes or no: a question of its own in G.pend; E = pendH entry made with ynH */
const ynH = (t, yes, no, f) => ({
  h: (p, b) => `<h3 style="color:${col(p.s)}">${esc(pname(p.s))}: ${esc(p.n)}${nib(p.n, p.s)}</h3><h4 class="ask">${esc(rTxt(t, p))}</h4><div class="row">${b('y', esc(rTxt(yes, p)), 'pri')}${b('n', esc(rTxt(no, p)))}</div>`,
  do: (p, v) => f(p, v === 'y'),
});
const tmAskQ = (s, tq, n, x) => abPend('tm', s, n, '', Object.assign({ tq }, x));
/* an activation of its own that interrupts the activation of an enemy operative (Execution Order): x has to shoot or fight that operative first, otherwise it is cancelled (rvAmbEnd, teams/raveners) */
function ambAct(s, x, n) {
  const G = g(),
    a = G.act,
    I = { act: a, dice: S.dice, pend: G.pend || [], s: a.s, id: a.id, bk: JSON.stringify(x), n };
  G.pend = [];
  G.act = null;
  startAct(s, x.id, false, true);
  if (G.act) G.act.amb = I;
  S.dice = JSON.parse(JSON.stringify(S.dice || null));
  Object.assign(D(), { res: null, fx: {}, dop: '' });
}
/* equipment once per Turning Point: a normal save becomes a critical one (Talisman): hooks react and click. is(s), n = its name, k = key */
const talisman = (is, n, k) => ({
  react: t =>
    t.st === 'def' && D().mode === 'shoot' && is(D().ds) && !dFx('trans') && onceLeft(D().ds, n) && dOp(1) && isTeamOp(dOp(1)) && atkNum('dn')
      ? [{ s: D().ds, n, h: `<h3>${esc(pname(D().ds))}: use ${esc(n)}?${nib(n, D().ds)}</h3><p class="sm">One normal save counts as critical, once per Turning Point.</p><div class="row"><button class="pri" data-a="f:${k}" data-s="${D().ds}">Use ${esc(n)}</button></div>` }]
      : [],
  click: (x, t) => {
    const s = +t.dataset.s;
    if (x !== k || !atkNow() || !is(s) || !onceLeft(s, n)) return false;
    push();
    onceSet(s, n, 1);
    (D().fx = D().fx || {}).trans = n;
    return true;
  },
});
/* the last action was a Charge */
const justCh = a => !a.ca && !a.atk && (a.acts[a.acts.length - 1] || [])[0] === 'chg';
/* another operative joins the kill team during the battle: ready with a Conceal order (st, order: other values in x) */
function opNew(s, k, x) {
  const t = tdOf(s).ops.find(o => o.k === k),
    n = 1 + g().ops[s].filter(o => o.tpl === k).length,
    o = Object.assign({ id: uid(), name: n > 1 ? `${t.n} ${n}` : t.n, w: t.w, mw: t.w, apl: t.apl, order: 'C', st: 'R', ca: false, inc: false, tpl: k, tok: {} }, x);
  g().ops[s].push(o);
  return o;
}
/* Small and similar rules: hook hide for operatives that are no valid target with a Conceal order in cover, except within 2" */
const smallHide = (is, f, n) => c => (!FRM && dOp(1) && is(D().ds) && isTeamOp(dOp(1)) && f(dOp(1)) && c.tord === 'C' && c.cover !== 'none' && !c.near2 && !atkFar() && !areaOn() ? [n, 'With a Conceal order and in cover it is never a valid target (except within 2")'] : null);
/* the shot going on is made with Blast or Torrent: no other operative can become the target */
const isBlastNow = () => D().mode === 'shoot' && !!(rl(D().aw, 'blast') || rl(D().aw, 'tor'));
/* reason against a ploy with which side v strikes once more before it is removed: '' = this strike incapacitates its operative (f(o) is true) and it has successes left */
function lastStk(f, t) {
  const F = (D().res || {}).f,
    v = F ? 1 - F.turn : 0,
    x = F && F.tok[F.turn][F.pick];
  if (!x || (f && !f(dOp(v)))) return t || 'Only for one of your operatives';
  return strikeDm(F, F.turn, x).dm >= [+D().aW, +D().dW][v] - F.dmg[v] && F.tok[v].some(y => !y.u) ? '' : 'Only when it is incapacitated and has unresolved successes';
}
/* the operative can use psychic weapons or actions (keyword PSYKER, taken from its datacard) */
const isPsyk = (s, o) => {
  const t = o && !o.nem && !o.dc && tplOf(s, o);
  return !!t && (t.wp || []).concat((t.ab || []).map(x => [0, 0, 0, 0, 0, 0, x[1]])).some(x => /PSYCHIC/.test(x[6] || ''));
};
const isPsyW = w => !!w && ((w.x || []).includes('PSYCHIC') || !!(w.r || {}).psy);
/* an operative with the key tpl takes the attack on another one nearby, without a ploy, once per Turning Point (x.any: always, x.m 's' or 'f': only this kind of attack): hooks react and click; also needs SWAP[n] */
const guardSwap = (is, tpl, n, k, t, x = {}) => ({
  react: a => {
    const s = D().ds;
    return a.st === 'target' && !a.swap && (!x.m || (x.m === 'f') === (D().mode === 'fight')) && is(s) && dOp(1) && isTeamOp(dOp(1)) && dOp(1).tpl !== tpl && opTpl(s, tpl) && (x.any || onceTP(s, k) !== g().tp) && !isBlastNow()
      ? [{ s, n, h: `<h3>${esc(pname(s))}: use ${esc(n)}?${nib(n, s)}</h3><p class="sm">${esc(t)}</p><div class="row"><button class="pri" data-a="f:${k}" data-s="${s}">Use ${esc(n)}</button></div>` }]
      : [];
  },
  click: (x, b) => {
    const s = +b.dataset.s;
    if (x !== k || !atkNow() || !is(s)) return false;
    push();
    onceDo(s, k);
    Object.assign(atkNow(), { sw: n, st: 'swap' });
    return true;
  },
});
/* several sets of hooks as one: react and other lists add up, otherwise the first answer counts */
const kits = (...L) =>
  L.reduce((R, H) => {
    Object.entries(H).forEach(([k, f]) => {
      const e = R[k];
      R[k] = !e ? f : (...a) => {
        const x = e(...a);
        if (Array.isArray(x) && k === 'react') return x.concat(f(...a) || []);
        return x || f(...a);
      };
    });
    return R;
  }, {});
/* the success that is resolved now is a critical one */
const critNow = () => {
  const F = (D().res || {}).f;
  return !!F && F.pick != null && F.tok[F.turn][F.pick].k === 'c';
};
/* Pistol Barrage: a unique action that gives two free Shoot actions, one with each of two weapons (A, B: regular expressions, t their names). Hooks, and the entry in UAX */
const barrage = (tpl, A, B, t) => {
  const on = a => ownAct(a) && a.barr,
    n = a => a.acts.filter(x => x[0] === 'sht').length;
  return {
    ua: { near: 1, why: (a, o) => (o.order === 'C' ? 'not with a Conceal order' : n(a) ? 'not after a Shoot action' : ''), do: a => ((a.barr = 1), `two free Shoot actions: ${t}`) },
    hooks: {
      less: (a, o, k) => (k === 'sht' && o.tpl === tpl && on(a) && n(a) < 2 ? [0] : null),
      twice: (a, o, k) => k === 'sht' && o.tpl === tpl && on(a) && n(a) < 2,
      actWhy: (a, o, k) => (k === 'sht' && o.tpl === tpl && on(a) && n(a) > 1 ? 'both Shoot actions are used' : ''),
      wpWhy: (a, o, x) => {
        if (o.tpl !== tpl || !on(a)) return '';
        /* the other one of the two shots, not the one that is being resolved */
        const w = (a.acts.find((y, i) => y[0] === 'sht' && y[6] && !(a.atk && a.atk.i === i)) || [])[6];
        return (!w ? new RegExp(`${A}|${B}`, 'i') : new RegExp(new RegExp(A, 'i').test(w) ? B : A, 'i')).test(x[0]) ? '' : `only ${t}, one action with each`;
      },
    },
  };
};
/* a rule that ignores the damage of one normal success: n name, k key, can(s, o) = it is available for this operative, use(s, o) = note that it was used, t text. Hooks react and click */
const ignOne = (n, k, can, use, t) => ({
  react: a => {
    if (!/^(res|strike)$/.test(a.st)) return [];
    const i = atkVictimSide(),
      s = atkVictim(),
      o = dOp(i);
    return s < 2 && o && can(s, o) && !(dFx('ros') || [])[i] && atkNum('normal')
      ? [{ s, n, h: `<h3>${esc(pname(s))}: use ${esc(n)}?${nib(n, s)}</h3><p class="sm">${esc(t || 'The damage of one normal success is ignored.')}</p><div class="row"><button class="pri" data-a="f:${k}" data-s="${s}" data-v="${i}">Use ${esc(n)}</button></div>` }]
      : [];
  },
  click: (x, b) => {
    const s = +b.dataset.s,
      i = +b.dataset.v;
    if (x !== k || !atkNow() || !dOp(i) || !can(s, dOp(i))) return false;
    push();
    use(s, dOp(i));
    const f = (D().fx = D().fx || {});
    f.ros = (f.ros || [0, 0]).slice();
    f.ros[i] = 1;
    f.rosN = n;
    return true;
  },
});
/* it has performed an action with a move in this Turning Point (o.mvT, noted by the hook did below) */
const mvdTp = o => !!o && o.mvT === g().tp;
(TMH.did = TMH.did || []).push((a, o, k) => {
  if (POSMV.includes(k)) o.mvT = g().tp;
});
/* the rule Rifles: no Charge, Fall Back or Reposition in this activation, and no counteraction */
const rifleOk = c => !!c.a && !c.a.ca && !c.a.int && !['chg', 'fb', 'rep'].some(k => didAct(c.a, k));
/* none of the attack dice of this shot is a critical success (also while the dice are being worked out, therefore the lock) */
let ncBusy = 0;
function noCrit() {
  const A = atkEval();
  return !!A && !A.crit;
}
/* the attack dice of this shot as they count now, null while they are being worked out */
function atkEval() {
  const R = D().res;
  if (ncBusy || !R || !R.a) return null;
  ncBusy = 1;
  try {
    return evalAtk(0, R.a);
  } finally {
    ncBusy = 0;
  }
}

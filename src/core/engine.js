/* core/engine: Game sequence: steps, activations, scoring helpers */
/* ================= GAME ENGINE ================= */
const g = () => S.g;
/* call push() before every change of the game; core/history keeps the steps */
function push() {
  if (!S.g) return;
  histAdd();
  S.redo = [];
}
function log(t) {
  g().log.unshift(`TP${g().tp}: ${t}`);
  if (g().log.length > 400) g().log.pop();
}
const alive = s => (g() ? g().ops[s].filter(o => !o.inc && !o.esc) : []); // the Dice tab works without a game
/* in the killzone: not incapacitated, in reserve, escaped, underground (teams/raveners), set up above (teams/tempestus-aquilons)
   or somewhere else because of a rule of its team: o.away = text where it is */
const inKz = o => !o.inc && !o.res && !o.esc && !o.ug && !o.abv && !o.away;
/* the sides that are enemies of s: the opponent, and a third side (nemesis missions); not the player ctrl who controls it right now */
const foeSides = (s, ctrl) => {
  const A = g().act,
    /* Mind Control: its own kill team are the enemies of this operative */
    mc = A && A.mc && A.s === s && ctrl === A.mc[0];
  return [0, 1, 2].filter(x => (mc || x !== s) && x !== ctrl && (g().ops[x] || []).length);
};
const ready = s => g().ops[s].filter(o => !o.inc && !o.esc && o.st === 'R');
/* Astartes and similar rules: this operative counteracts regardless of its order */
const astAny = (s, o) => astartes(s) && isTeamOp(o) && (!tdOf(s).ast.op || tdOf(s).ast.op.includes(o.tpl)) && (!tdOf(s).ast.if || tdOf(s).ast.if(s, o));
/* a rule of its team that allows this operative to counteract with a Conceal order: text for its card */
const caAny = (s, o) => (o.order === 'C' && isTeamOp(o) && hook1('caAny', s, o)) || '';
const caOK = s => g().ops[s].filter(o => !o.inc && !o.res && !o.esc && !o.abv && !o.away && o.st === 'X' && (o.order === 'E' || astAny(s, o) || gorethirst(s) || caAny(s, o)) && !o.ca && !(isTeamOp(o) && hook1('caNo', s, o)));
/* Expendable Construct (noKill of the datacard): it does not count for the Kill Op, for the starting number, nor as an operative that escaped, survived or was lost */
const noKO = (s, o) => s < 2 && isTeamOp(o) && !!(tplOf(s, o) || {}).noKill;
/* o.kc: it already counts as incapacitated for the opponent although it stays in play (Frenzy) */
const kills = s => g().ops[1 - s].filter(o => (o.inc || o.kc) && !noKO(1 - s, o)).length;
function grade(s) {
  const n = Math.max(5, Math.min(14, g().start[1 - s]));
  const row = PK().kill[n - 5];
  const k = kills(s);
  let gr = 0;
  row.forEach(t => {
    if (k >= t) gr++;
  });
  return gr;
}
const sum = a => a.reduce((x, y) => x + y, 0);
function opVP(s) {
  const G = g();
  const c = Math.min(6, sum(G.vp.c[s])),
    t = Math.min(6, sum(G.vp.t[s]));
  let k = grade(s);
  if (G.over && grade(s) > grade(1 - s)) k++;
  k = Math.max(0, Math.min(6, k + ((G.ka || [])[s] || 0))); /* G.ka: corrected by hand in the Scoring tab */
  return { c, t, k };
}
function total(s) {
  if (nem()) return nTotal(s);
  const v = opVP(s),
    G = g();
  let tot = v.c + v.t + v.k;
  if (G.over && PK().prim && G.prim[s]) {
    tot += Math.ceil(v[G.prim[s]] / 2);
  }
  return tot;
}

/* an NPO of the Joint Ops as it enters the battle; reinforcements come back the same way, without tokens or effects */
const npoNew = n => {
  const c = NPOC[n.card];
  return { id: n.id, name: n.name || c[0], w: c[4], mw: c[4], apl: c[1], beh: c[5], card: n.card, order: 'C', st: 'R', ca: false, inc: false, lo: n.lo ? loSplit([].concat(n.lo)) : undefined };
};
function startGame() {
  S.gid = null; // a new entry in the match log
  if (nem()) return nStartGame();
  const C = S.cfg;
  const mk = s => {
    if (s == 1 && pve()) return C.npo.map((n, j) => npoNew(Object.assign({}, n, { name: nloNm(nloSel(), j) })));
    const td = TD[C.p[s].team];
    return C.p[s].roster.map(r => ({
      id: r.id,
      name: r.name || 'Operative',
      w: +r.w || 1,
      mw: +r.w || 1,
      apl: +r.apl || 2,
      order: 'C',
      st: 'R',
      ca: false,
      inc: false,
      tpl: r.tpl,
      lo: r.lo,
      x: r.x,
      tok: {},
      gore: td && td.gore ? 1 : undefined,
    }));
  };
  const ops = [mk(0), mk(1)];
  const eq = [0, 1].map(s => {
    const o = {},
      q = C.p[s].equip;
    Object.keys(q).forEach(k => {
      if (q[k]) {
        o[k] = eqUses(k, q);
      }
    });
    return o;
  });
  S.g = {
    tp: 1,
    step: 'pre-setup',
    init: null,
    setupWin: null,
    rollWin: null,
    cp: [0, 0],
    vp: {
      c: [
        [0, 0, 0, 0],
        [0, 0, 0, 0],
      ],
      t: [
        [0, 0, 0, 0],
        [0, 0, 0, 0],
      ],
    },
    prim: [null, null],
    peek: [false, false],
    tacRev: [false, false],
    ops,
    used: [{}, {}],
    pch: [{}, {}],
    eq,
    cards: [{}, {}],
    start: ops.map((l, s) => l.filter(o => !noKO(s, o)).length),
    turn: 0,
    act: null,
    ck: {},
    log: [],
    over: false,
    result: null,
  };
  S.g.eq.forEach((e, s) => 'ammo' in e && (e.ammo = eqMax(s, 'ammo')));
  histClear();
  S.view = 'game';
  log('Game started: ' + tname(0) + ' vs ' + tname(1));
}
const ORDER = ['pre-setup', 'pre-select', 'pre-deploy', 'init', 'ready', 'gambit', 'fire', 'endtp', 'end'];
const ord = () =>
  PK().scout ? ['pre-setup', 'pre-select', 'pre-deploy', 'pre-scout', 'init', 'ready', 'gambit', 'fire', 'endtp', 'end'] : ORDER;
function nextStep() {
  const G = g();
  const O = ord();
  let i = O.indexOf(G.step);
  if (G.step === 'endtp') {
    opLeave();
    if (nem() ? nWillEnd() : G.tp >= lastTP()) {
      enter('end');
      return;
    }
    if (nem()) G.mv.ext = false;
    G.tp++;
    enter('init');
    return;
  }
  enter(O[i + 1]);
}
function enter(st) {
  if (st === 'pre-deploy') ssLoad();
  if (st === 'pre-deploy') tmDeploy();
  const G = g();
  G.step = st;
  MCQ = {};
  G.ck = {};
  if (st === 'pre-select') {
    G.cp = pve() ? [2, 0] : [2, 2];
    log('Both start with 2CP');
  }
  if (st === 'init') {
    G.prevInit = G.init != null ? G.init : G.setupWin;
    G.init = null;
    G.rollWin = null;
    G.rollTie = false;
    G.ro = null;
    if (G.tp === 1 && PK().scout && !pve() && G.scoutWin != null) {
      G.rollWin = G.scoutWin;
    }
  }
  if (st === 'ready') {
    [0, 1].forEach(s => {
      if (s == 1 && pve()) return;
      const add = G.tp === 1 ? 1 : s === G.init ? 1 : 2;
      G.cp[s] += add;
      log(pname(s) + ' gains ' + add + 'CP');
    });
    [0, 1].forEach(s =>
      G.ops[s].forEach(o => {
        if (!o.inc) {
          o.st = o.esc ? 'X' : 'R';
        }
        o.ca = false;
      }),
    );
    tmkReady();
    tokReady();
    smkReady();
    tmRun('ready');
    G.used = [{}, {}];
    G.paid = [{}, {}];
    G.pch = [{}, {}];
    if (G.eq)
      G.eq.forEach((e, s) => {
        if ('ammo' in e) e.ammo = eqMax(s, 'ammo');
      });
  }
  if (st === 'gambit') G.gb = null;
  if (st === 'fire') {
    G.turn = G.init;
    G.act = null;
    G.force = null;
  }
  if (st === 'endtp') {
    smkTick(1);
    tmRun('endtp');
  }
  if (st === 'end') {
    tmRun('end');
    G.over = true;
    [0, 1].forEach(s => (G.peek[s] = true));
    log('Battle over');
  }
  if (nem()) nEnter(st);
  opEnter(st);
}
function canAdvance() {
  if (battleDue()) return 'The battle is over.';
  const w0 = ssAdv();
  if (w0) return w0;
  return canAdvance0();
}
function canAdvance0() {
  const G = g();
  if (/^(fire|gambit)$/.test(G.step) && G.pend && G.pend.length) return 'First answer the open question.';
  if (nem()) {
    const w = nCanAdv();
    if (w || (w !== null && G.step !== 'pre-deploy')) return w;
  }
  if (G.step === 'pre-setup' && !pve() && G.setupWin == null)
    return G.ro && G.ro.w != null ? pname(G.ro.w) + ' won the roll-off and decides who has the initiative.' : 'Enter who has the initiative during the battle setup.';
  if (G.step === 'pre-scout' && !pve()) return scWhy();
  if (G.step === 'pre-deploy') return depWhy();
  if (G.step === 'init' && roTurn()) return pname(roTurn().t) + ' has to play an initiative card or pass.';
  if (G.step === 'init' && G.init == null) return G.rollWin != null ? pname(G.rollWin) + ' has to decide who takes the initiative.' : 'First determine who has the initiative.';
  if (G.step === 'ready' && rdWhy()) return rdWhy();
  if (G.step === 'fire') {
    if (G.act) return 'First finish the current activation.';
    if (ready(0).length || ready(1).length) return 'There are still ready operatives.';
  }
  if (G.step === 'gambit' && gbWhy()) return gbWhy();
  if (G.step === 'endtp') return opScoreWhy();
  if (G.step === 'gambit' && G.tp === 1 && PK().prim && (!G.prim[0] || !G.prim[1])) return 'Both players must select their Primary Op.';
  return '';
}

/* firefight */
function curSide() {
  const G = g();
  if (G.act) return G.act.s;
  if (nem()) return G.turn;
  const t = G.turn,
    o = 1 - t;
  if (ready(t).length) return t;
  if (ready(o).length) return t; // t may counteract
  return null;
}
function fireMode() {
  const G = g();
  if (G.act) return G.act.ca ? 'ca' : 'act';
  const t = curSide();
  if (t == null) return 'done';
  if (ready(t).length) return 'pick';
  return 'ca';
}
/* quiet: the caller has already called push() */
function startAct(s, id, ca, quiet) {
  if (!quiet) push();
  const G = g();
  const o = G.ops[s].find(x => x.id == id);
  G.act = { s, id, acts: [], ca: !!ca, bk: { order: o.order, mania: o.mania, optics: o.optics, incv: o.incv, ape: o.ape && JSON.parse(JSON.stringify(o.ape)), mir: o.mir } };
  G.act.bk.skip = G.skip;
  delete G.skip;
  if (o.nem && o.nem.tower) {
    o.order = 'E';
    G.act.ok = 1;
  }
  if (ca && o.order === 'C' && gorethirst(s) && !astAny(s, o) && !caAny(s, o)) {
    o.order = 'E';
    G.act.gth = 1;
    G.gth = null;
  }
  if (!ca) {
    delete o.mania;
    delete o.optics;
    if (o.incv) o.incvA = 1;
    Object.values(o.ape || {}).forEach(x => (x.a = 1));
  }
  if (o.ug) G.act.cr = 0;
  tmStart(G.act, o);
  log(pname(s) + ': ' + (ca ? 'Counteract with ' : 'activated ') + o.name);
  if (!ca) {
    const was = (G.pend || []).length,
      v = foeSides(s).find(x => isT(x, 'plague-marines') && eqHas(x, 'Poison Vents') && G.ops[x].some(y => inKz(y) && isTeamOp(y)));
    if (v != null && inKz(o)) harmAsk('vents', v, null, { txt: o.name + ' is activated.', c: [s, o.id], fix: 1 });
    else poisonHit(s, id);
    G.act.bk.pend = (G.pend || []).slice(was).map(p => p.id);
    if (o.inc) actGone();
  }
}
/* Two operatives are activated at the same time (Mutant Herd): G.act.pair = the activation of the other one, which goes on when this one is over */
const pairOf = a => (a && a.pair && g().ops[a.s].some(x => x.id == a.pair.id && !x.inc) ? a.pair : null);
function pairEnd() {
  const G = g(),
    a = G.act,
    o = G.ops[a.s].find(x => x.id == a.id);
  tmEnd(a, o);
  o.st = 'X';
  if (!o.inc) abEndAct(o);
  tmRun('acted', o);
  smkTick();
  G.act = a.pair;
}
/* the caller has already called push() */
function endAct() {
  mcRec(g().act);
  if (g().act.int) return lastEnd();
  if (pairOf(g().act)) return pairEnd();
  tmEnd(g().act, actOp());
  if (g().act.amb) return rvAmbEnd();
  if (nem()) return nEndAct();
  const G = g();
  const a = G.act;
  const o = G.ops[a.s].find(x => x.id == a.id);
  if (a.ca) o.ca = true;
  else {
    o.st = 'X';
    abEndAct(o);
    tmRun('acted', o);
    smkTick();
  }
  G.act = null;
  /* the same player goes on (Directive, Group Activation), or the interruption has already used the turn of the other one */
  const nxt = dkNext(a, o) || a.nx != null ? a.s : 1 - a.s;
  G.turn = nxt;
  // if nobody left on either side ready, done
}
function passCA() {
  push();
  const G = g();
  log(pname(G.turn) + ' passes on counteracting');
  if (nem()) {
    nAdvance();
    return;
  }
  G.turn = 1 - G.turn;
}
function actAP() {
  const a = g().act;
  return a ? sum(a.acts.map(x => x[1])) : 0;
}
function actList() {
  const kz = KZ[S.cfg.kz];
  return BASEACT.concat(kz.act);
}

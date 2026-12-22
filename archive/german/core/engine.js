/* core/engine: Game sequence: steps, activations, scoring helpers */
/* ================= GAME ENGINE ================= */
const g = () => S.g;
function push() {
  S.hist.push(JSON.stringify(S.g));
  if (S.hist.length > 80) S.hist.shift();
}
function log(t) {
  g().log.unshift(`TP${g().tp}: ${t}`);
  if (g().log.length > 60) g().log.pop();
}
const alive = s => g().ops[s].filter(o => !o.inc);
const ready = s => g().ops[s].filter(o => !o.inc && o.st === 'R');
const caOK = s => g().ops[s].filter(o => !o.inc && o.st === 'X' && (o.order === 'E' || astartes(s)) && !o.ca);
const kills = s => g().ops[1 - s].filter(o => o.inc).length;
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
  k = Math.min(6, k);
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

function startGame() {
  if (nem()) return nStartGame();
  const C = S.cfg;
  const mk = s => {
    if (s == 1 && pve())
      return C.npo.map(n => {
        const c = NPOC[n.card];
        return {
          id: n.id,
          name: n.name || c[0],
          w: c[4],
          mw: c[4],
          apl: c[1],
          beh: c[5],
          card: n.card,
          order: 'C',
          st: 'R',
          ca: false,
          inc: false,
        };
      });
    const td = TD[C.p[s].team];
    return C.p[s].roster.map(r => ({
      id: r.id,
      name: r.name || 'Operator',
      w: +r.w || 1,
      mw: +r.w || 1,
      apl: +r.apl || 2,
      order: 'C',
      st: 'R',
      ca: false,
      inc: false,
      tpl: r.tpl,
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
        const e = EQUIP.find(x => x[0] == k);
        let n = e && e[2] ? e[2] : /Grenades/.test(k) ? 2 : 0;
        if ((k == 'smoke' && q.stun) || (k == 'stun' && q.smoke) || (k == 'frag' && q.krak) || (k == 'krak' && q.frag)) n = 1;
        o[k] = n;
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
    start: [ops[0].length, ops[1].length],
    turn: 0,
    act: null,
    ck: {},
    log: [],
    over: false,
    result: null,
  };
  S.hist = [];
  S.view = 'game';
  log('Spiel gestartet: ' + tname(0) + ' gegen ' + tname(1));
}
const ORDER = ['pre-setup', 'pre-select', 'pre-deploy', 'init', 'ready', 'gambit', 'fire', 'endtp', 'end'];
const ord = () =>
  PK().scout ? ['pre-setup', 'pre-select', 'pre-deploy', 'pre-scout', 'init', 'ready', 'gambit', 'fire', 'endtp', 'end'] : ORDER;
function nextStep() {
  const G = g();
  const O = ord();
  let i = O.indexOf(G.step);
  if (G.step === 'endtp') {
    if (nem() ? nWillEnd() : G.tp >= 4 && !cpve()) {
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
  const G = g();
  G.step = st;
  G.ck = {};
  if (st === 'pre-select') {
    G.cp = pve() ? [2, 0] : [2, 2];
    log('Beide starten mit 2CP');
  }
  if (st === 'init') {
    G.prevInit = G.init != null ? G.init : G.setupWin;
    G.init = null;
    G.rollWin = null;
    G.rollTie = false;
    if (G.tp === 1 && PK().scout && !pve() && G.scoutWin != null) {
      G.rollWin = G.scoutWin;
      G.init = G.scoutWin;
    }
  }
  if (st === 'ready') {
    [0, 1].forEach(s => {
      if (s == 1 && pve()) return;
      const add = G.tp === 1 ? 1 : s === G.init ? 1 : 2;
      G.cp[s] += add;
      log(pname(s) + ' erhält ' + add + 'CP');
    });
    [0, 1].forEach(s =>
      G.ops[s].forEach(o => {
        if (!o.inc) {
          o.st = 'R';
        }
        o.ca = false;
      }),
    );
    G.used = [{}, {}];
    G.pch = [{}, {}];
    if (G.eq)
      G.eq.forEach(e => {
        if ('ammo' in e) e.ammo = 1;
      });
  }
  if (st === 'fire') {
    G.turn = G.init;
    G.act = null;
  }
  if (st === 'end') {
    G.over = true;
    [0, 1].forEach(s => (G.peek[s] = true));
    log('Schlacht beendet');
  }
  if (nem()) nEnter(st);
}
function canAdvance() {
  const w0 = ssAdv();
  if (w0) return w0;
  return canAdvance0();
}
function canAdvance0() {
  const G = g();
  if (nem()) {
    const w = nCanAdv();
    if (w !== null) return w;
  }
  if (G.step === 'pre-setup' && !pve() && G.setupWin == null) return 'Tragt ein, wer beim Aufbau die Initiative hat.';
  if (G.step === 'pre-scout' && !pve() && (!G.scout || !G.scout[0] || !G.scout[1])) return 'Tragt die Scouting-Wahl beider Spieler ein.';
  if (G.step === 'init' && G.init == null) return 'Lege zuerst fest, wer die Initiative hat.';
  if (G.step === 'fire') {
    if (G.act) return 'Beende zuerst die laufende Aktivierung.';
    if (ready(0).length || ready(1).length) return 'Es sind noch Operatoren bereit.';
  }
  if (G.step === 'gambit' && G.tp === 1 && PK().prim && (!G.prim[0] || !G.prim[1])) return 'Beide Spieler müssen ihre Primary Op wählen.';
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
function startAct(s, id, ca) {
  push();
  const G = g();
  const o = G.ops[s].find(x => x.id == id);
  G.act = { s, id, acts: [], ca: !!ca };
  if (!ca) {
    delete o.mania;
    delete o.optics;
    if (o.incv) o.incvA = 1;
  }
  if (!ca && frOn() && o.tok && o.tok.poison) {
    o._pois = 1;
    o.w = abMir(o, o.w - 1);
    abAfter(null, o, 1 - s, s, { n: '' }, 1, 0);
    log(o.name + ' nimmt 1 Schaden durch Poison');
    if (!o.w) {
      o.inc = true;
      log(o.name + ' ausgeschaltet');
      G.act = null;
      if (nem()) nAdvance();
      else G.turn = 1 - s;
      return;
    }
  }
  log(pname(s) + ': ' + (ca ? 'Counteract mit ' : 'aktiviert ') + o.name);
}
function endAct() {
  if (nem()) return nEndAct();
  push();
  const G = g();
  const a = G.act;
  const o = G.ops[a.s].find(x => x.id == a.id);
  if (a.ca) o.ca = true;
  else {
    o.st = 'X';
    abEndAct(o);
  }
  G.act = null;
  const nxt = 1 - a.s;
  G.turn = nxt;
  // if nobody left on either side ready, done
}
function passCA() {
  push();
  const G = g();
  log(pname(G.turn) + ' passt beim Counteract');
  if (nem()) {
    nAdvance();
    return;
  }
  G.turn = 1 - G.turn;
  if (!ready(G.turn).length && !ready(1 - G.turn).length) G.turn = G.turn;
}
function actAP() {
  const a = g().act;
  return a ? sum(a.acts.map(x => x[1])) : 0;
}
function actList() {
  const kz = KZ[S.cfg.kz];
  return BASEACT.concat(kz.act);
}

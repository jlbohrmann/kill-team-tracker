/* Adapter of the stress test: the ONLY file that knows how the tracker works inside. After a change of the tracker's code
   (renamed functions, other fields) only this file has to follow; the checks and the reference rules stay as they are.

   Node side:  const app = await open(browser, file, { cfg, viewport })
               app.run(name, ...args)   calls a function of the library below inside the page
               app.errors               page errors and warnings since the start
   Page side:  LIB is run once in the scope of the tracker and offers window.KTS. Everything that a player does goes through real
               buttons (press), only the bulk checks of the dice rules call the dice functions directly. */
const fs = require('fs'),
  os = require('os'),
  path = require('path');

const HOOK = 'function save() {'; // this place must exist once in the page; the test puts its entrance in front of it
const copies = {};
function hooked(file) {
  if (copies[file]) return copies[file];
  const page = fs.readFileSync(file, 'utf8');
  if (page.split(HOOK).length !== 2) throw Error(`stress test: "${HOOK}" not found once in ${file}; adapt HOOK in tools/stress/app.cjs`);
  const tmp = path.join(fs.mkdtempSync(path.join(os.tmpdir(), 'ktstress-')), 'page.html');
  fs.writeFileSync(tmp, page.replace(HOOK, () => 'window.__ev = s => eval(s);\n' + HOOK));
  return (copies[file] = tmp);
}
/* parts of the tracker that the library needs; a missing one is reported by name instead of failing somewhere */
const NEEDS = [
  'S', 'g', 'render', 'defS', 'D', 'defD', 'evalAtk', 'defPlan', 'resolveShot', 'atkOf', 'accOf', 'effDmg', 'onDiceClick', 'onDiceField', 'renderDice', 'wpObj', 'tplOf', 'tdOf',
  'TD', 'TEAM', 'MODES', 'PACKS', 'PACKLIST', 'MISSIONS', 'NMIS', 'NPOD', 'NPOC', 'NPOW', 'NWP', 'NTR', 'NALG', 'NSZ', 'NTAB', 'NFIX', 'XR', 'EQUIP', 'KZ', 'UACT', 'CTX', 'APE', 'TOKT', 'TMKT', 'BASEACT', 'WR', 'PLOYX', 'OPX', 'UTX',
  'setupProblem', 'canAdvance', 'startGame', 'ploySync', 'undo', 'redo', 'infoContent', 'frApl', 'moveNow', 'isInj', 'total', 'opVP', 'grade', 'pve', 'nem', 'ktMigrate', 'fxOwn', 'fxPloys', 'nemProf', 'nemErr', 'ployWhy', 'tokBar',
  'd6', 'tmkDefs', 'K', 'KW', 'kwKey', 'GLN', 'SK',
];

/* ================= library inside the page ================= */
/* eslint-disable no-undef */
function LIB(o) {
  /* the banner measures the page after every tap, which takes half of the time; only tests of the layout need it */
  if (!o.layout && typeof banShow === 'function') banShow = () => {};
  const $$ = (s, r) => [...(r || document).querySelectorAll(s)];
  const T = {};
  const bad = /undefined|NaN|\[object Object\]|\bnull\b/, // never part of a text for players
    german = /\b(und|oder|nicht|wird|sind|Karten|Schaden|Bewegung|Angreifer|Verteidiger)\b|W\u00fcrfel|Verst\u00e4rkung|[A-Z][a-z]+-(Bonus|Test|Karte|Wurf|Phase)|actionen/; // the tracker is English only
  /* ---------- deterministic dice: queued values first, then a seeded sequence ---------- */
  let queue = [],
    seed = 1;
  const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  Math.random = rnd;
  crypto.getRandomValues = a => {
    for (let i = 0; i < a.length; i++) a[i] = a.length === 1 && queue.length ? queue.shift() - 1 : a.length === 1 ? Math.floor(rnd() * 6) : Math.floor(rnd() * 4294967296);
    return a;
  };
  window.confirm = () => true;
  window.open = () => null;
  T.seed = n => void ((seed = (n * 7919) % 2147483646 || 1), (queue = []));
  T.dice = l => void (queue = l.slice());

  /* ---------- what the tracker stores ---------- */
  const row = w => w.slice(0, 7);
  T.data = () => ({
    teams: Object.keys(TD).map(k => {
      const t = TD[k];
      return {
        key: k, name: TEAM[k], size: t.size, cnt: t.cnt, arch: t.arch, fac: (t.fac || []).map(x => x[0]), ploys: t.ploys.map(x => [x[0], x[1]]), eq: t.eq.map(x => x[0]), xw: Object.values(t.xw || {}).map(row), once: t.eq.filter(x => (x[2] || {}).tp).map(x => x[0]),
        ops: t.ops.map(o => ({ k: o.k, n: o.n, apl: o.apl, mv: o.mv, sv: o.sv, w: o.w, base: o.base, lead: !!o.lead, no: !!(o.noSel || o.req), most: o.multi ? (o.multi > 1 ? o.multi : 99) : o.slots || 1, must: !!o.must, cnt: (t.cnt || {})[o.k] || ((t.half || []).includes(o.k) ? 0.5 : 1), wp: o.wp.map(row), ab: o.ab.map(x => x[0]), act: (UACT[o.k] || []).map(x => x[1]) })),
        tokens: (TOKT[k] || []).map(x => ({ k: x.k, n: x.n, on: x.on, lv: x.lv ? x.lv.length : 0, derived: !!x.get })), markers: (TMKT[k] || []).map(x => x.n),
      };
    }),
    otherTeams: Object.keys(TEAM).filter(k => !TD[k]),
    npo: Object.keys(NPOD).map(k => ({ k, n: NPOD[k][1], apl: NPOD[k][2], mv: NPOD[k][3], sv: NPOD[k][4], w: NPOD[k][5], base: NPOD[k][12], pts: NPOD[k][6], wp: NPOD[k][9].map(row), ab: (NPOD[k][11] || []).map(x => x[0]) }))
      .concat(Object.keys(NFIX).map(k => ({ k, n: NFIX[k].n, apl: NFIX[k].apl, mv: NFIX[k].mv, sv: NFIX[k].sv, w: NFIX[k].w, base: NFIX[k].base, wp: NFIX[k].wp.map(row), ab: NFIX[k].ab.map(x => x[0]), fixed: true }))),
    teamRules: Object.keys(XR),
    words: KW.filter(e => e[4]).map(e => e[2]), // terms that open an explanation when they are tapped
    core: Object.keys(NPOC).map(k => ({ k, n: NPOC[k][0], apl: NPOC[k][1], mv: NPOC[k][2], sv: NPOC[k][3], w: NPOC[k][4], wp: ((NPOW[k] || {}).wp || []).map(row) })),
    nemWeapons: NWP.flatMap(w => (w[10] ? w[10].map(p => [w[1] + ' (' + p[0] + ')', w[2], ...p.slice(1, 6), w[8]]) : [[...w.slice(1, 8), w[8]]])),
    nemTraits: NTR.map(x => x[1]), nemTraitKeys: Object.fromEntries(NTR.map(x => [x[1], x[0]])), nemWeaponKeys: Object.fromEntries(NWP.map(w => [w[1], w[0]])), npoSide: Object.fromEntries(Object.keys(NPOD).map(k => [k, NPOD[k][0]])), allegiances: Object.keys(NALG).map(k => [k, NALG[k][1]]), nemSizes: NSZ, nemTable: NTAB,
    modes: Object.keys(MODES), packs: PACKLIST.slice(), missions: Object.keys(MISSIONS), nemMissions: Object.keys(NMIS).filter(k => NJOM.concat(NVSM).includes(k)).map(k => ({ k, n: NMIS[k].n, set: NMIS[k].set, mode: NJOM.includes(k) ? 'njo' : 'nvs' })),
    packData: Object.fromEntries(PACKLIST.map(k => [k, { n: PACKS[k].n, kill: PACKS[k].kill, crit: (PACKS[k].crit || []).map(x => x[0]), tac: PACKS[k].tac ? Object.fromEntries(Object.entries(PACKS[k].tac).map(([a, l]) => [a, l.map(x => x[0])])) : null, prim: !!PACKS[k].prim, cards: !!PACKS[k].cards }])),
    equip: EQUIP.map(e => ({ k: e[0], n: e[1], uses: e[2] })), actions: BASEACT.map(x => x.slice(0, 3)), rules: WR.map(r => r[1]), tactics: Object.keys(CTX), killzones: Object.keys(KZ),
    killzoneRules: Object.values(KZ).flatMap(z => (z.rules || []).map(r => r[0]).filter(n => !/^Errata/.test(n)).concat((z.act || []).map(x => x[1]))).map(n => n.replace(/ \(\d ?AP\)$/, '')),
  });

  /* every rule text that the tracker stores, as one long text; used to find out whether a rule is explained at all */
  let corpus = '';
  T.explained = names => {
    if (!corpus) corpus = [TD, PLOYX, NPOD, NFIX, NTR, NALG, NMIS, EQUIP, WR, CTX, XR, OPX, UTX, PACKS, MISSIONS, KZ].map(x => JSON.stringify(x)).join('\n').toLowerCase().replace(/’/g, "'");
    return names.map(n => corpus.includes(n.toLowerCase().replace(/’/g, "'")));
  };

  /* ---------- dice rules in bulk, without a game ---------- */
  const pure = f => {
    const keep = [S.g, S.dice];
    S.g = null;
    try {
      return f();
    } finally {
      [S.g, S.dice] = keep;
    }
  };
  const auto = n => Array.from({ length: n }, () => ({ auto: 1, v: 0 })),
    vals = l => l.map(v => ({ v }));
  function showShot(d) {
    const A = evalAtk(0, d.res.a),
      P = defPlan(A),
      X = resolveShot(A, d.res.d.slice(0, P.roll), P);
    return { valid: P.valid, hit: A.h, atk: d.res.a.length, auto: d.res.a.filter(x => x.auto).length, C: A.C, N: A.N, dev: nullHit() ? 0 : A.dev, dice: P.n, coverN: P.cs, coverC: P.cc, roll: P.roll, CS: X.CS, NS: X.NS, remC: X.best.remC, remN: X.best.remN, dmg: X.dmg };
  }
  const setCond = (d, c) => Object.assign(d.cond, { cover: c.cover, obs: !!c.obscured, smk: c.smoke || '', near2: !!c.near, van: c.vantage || 0, vimp: c.improved || 'extra', stl: c.stealthy || 'extra', strg: !!c.stronghold });
  /* puts the given dice into the dice helper as if they had been rolled */
  function putDice(d, s) {
    const a = Math.min(atkOf('aw'), accOf(0).A);
    d.res = { ru: {}, a: auto(a).concat(vals(s.a.slice(0, Math.max(0, atkOf('aw') - a)))), d: vals((s.d || []).slice(0, defPlanDice())), b: [], f: null, hot: null, dr: Array(30).fill(s.resist || 1) };
    if (d.mode === 'fight') {
      const b = Math.min(atkOf('dw'), accOf(1).A);
      d.res.b = auto(b).concat(vals(s.b.slice(0, Math.max(0, atkOf('dw') - b))));
    }
    return d.res;
  }
  /* Equipment that is used on the dice on the table (Purity Seals ..): T.help has found its button below the dice; armed = [name, side of the
     user]. It is used for every following set of dice where the button is there, and given back afterwards */
  let armed = [];
  const EQG = ['a', 'b', 'd'],
    offers = () => (typeof eqOffers === 'function' ? EQG.flatMap(k => eqOffers(k).map(x => Object.assign({ g: k }, x))) : []);
  function useArmed() {
    armed.forEach(([n, u]) => {
      const x = offers().find(y => y.n === n && y.u === u && !y.on);
      if (x) eqTap(x.g, x.k);
    });
  }
  const freeArmed = d => {
    armed.forEach(([n, u]) => onceSet(u ? d.ds : d.as, n, 0));
    if (G().act) delete G().act.lgTu; // Chaos Talismans: once per activation
  };
  /* the tracker rolls 3 dice plus those of Extra Defence and leaves away what is not needed; more dice than that never happen */
  const defPlanDice = () => 3 + (typeof nXdef === 'function' ? nXdef() : 0) + (D().mode === 'shoot' && typeof rVal === 'function' ? +rVal(1, 'ddn') || 0 : 0);
  T.shots = list => pure(() => list.map(s => {
    S.dice = null;
    const d = D();
    d.mode = 'shoot';
    d.aw = wpObj(s.w);
    d.sv = s.save;
    d.dW = 99;
    setCond(d, s.c);
    d.cond.tord = s.c.conceal ? 'C' : 'E';
    d.cond.injA = !!s.injured;
    d.opt = [{}, {}];
    putDice(d, s);
    return showShot(d);
  }));
  /* plays a fight with the buttons of the dice helper; r = random numbers that choose the buttons */
  T.fights = list => pure(() => list.map(s => {
    S.dice = null;
    const d = D();
    d.mode = 'fight';
    d.aw = wpObj(s.wa);
    d.dw = wpObj(s.wb);
    d.aW = s.wounds[0];
    d.dW = s.wounds[1];
    Object.assign(d.cond, { injA: !!s.injured[0], injD: !!s.injured[1], assA: s.assist[0], assD: s.assist[1], strg: !!s.garrisoned });
    d.opt = [{}, {}];
    putDice(d, s);
    queue = Array(60).fill(s.resist || 1); // D6 of rules during the fight
    try {
      return playFight(d, s.r, s.wounds);
    } finally {
      queue = [];
    }
  }));
  const press = (sel, root) => {
    const e = typeof sel === 'string' ? (root || document).querySelector(sel) : sel;
    if (!e) throw Error('no control: ' + sel);
    if (e.disabled) throw Error('control is disabled: ' + sel + ' ' + e.textContent.trim().slice(0, 60) + (e.title ? ' (' + e.title + ')' : ''));
    e.click();
    return e;
  };
  /* after the roll-off: nobody plays an initiative card, the winner takes the initiative */
  T.settle = () => {
    let b;
    while ((b = $$('#step [data-a=ro-pass]').find(vis))) b.click();
    /* before the battle: both players have placed everything */
    if (G().step === 'pre-deploy') while ((b = $$('#step .pri[data-a="f:tun0"], #step .pri[data-a="o:dep"]').find(vis))) b.click();
    const g0 = G(),
      w = g0.step === 'pre-setup' ? (g0.ro || {}).w : g0.rollWin,
      e = w != null && $$(`#step [data-a=${g0.step === 'pre-setup' ? 'setupwin' : 'setinit'}][data-s="${w}"]`).find(vis);
    if (e && !e.classList.contains('on')) e.click();
    return T.state();
  };
  /* the choices of a list, and choosing one of them; sub = a part of the selector */
  T.options = sel => { const e = $$(sel)[0]; return e ? [...e.options].map(o => o.value) : []; };
  T.select = (sel, v) => {
    const e = $$(sel)[0];
    e.value = v;
    e.dispatchEvent(new Event("change", { bubbles: true }));
  };
  T.press = (sel, i) => {
    const l = $$(sel);
    press(l[i || 0] || sel);
    return l.length;
  };
  function fightState(d, W) {
    const F = d.res.f,
      n = (i, k) => F.tok[i].filter(t => !t.u && t.k === k).length;
    return { turn: F.turn, done: F.done, left: [W[0] - F.dmg[0], W[1] - F.dmg[1]], tok: [[n(0, 'c'), n(0, 'n')], [n(1, 'c'), n(1, 'n')]] };
  }
  /* what the button of a fight announces: the wounds that the enemy operative keeps after a strike, the kind of success that a block cancels */
  const said = m => {
    if (/Crush/.test(m[4])) return null; // decided by a roll-off afterwards
    const x = m[1] === 'strike' ? /→ (\d+|incapacitated)/.exec(m[4]) : /(critical|normal) success/.exec(m[4]);
    return x ? (x[1] === 'incapacitated' ? 0 : /\d/.test(x[1]) ? +x[1] : x[1][0]) : null;
  };
  /* buttons offered for each kind of success of the player to act: [kind, strike or what is blocked, index of both dice, text] */
  function fightButtons(d) {
    const F = d.res.f,
      L = [];
    ['c', 'n'].forEach(k => {
      const i = F.tok[F.turn].findIndex(t => !t.u && t.k === k);
      if (i < 0) return;
      F.pick = i;
      renderDice();
      const p = document.getElementById('p-dice');
      $$('[data-a=d-strike]', p).forEach(b => !b.disabled && L.push([k, 'strike', i, -1, b.textContent]));
      $$('[data-a=d-block]', p).forEach(b => {
        const w = +b.dataset.j < 0 ? 'idle' : F.tok[1 - F.turn][+b.dataset.j].k;
        if (!b.disabled && !L.some(x => x[0] === k && x[1] === w)) L.push([k, w, i, +b.dataset.j, b.textContent]);
      });
      F.pick = null;
    });
    return L;
  }
  function playFight(d, r, W) {
    onDiceClick('d-fstart', { dataset: {} });
    const log = [];
    let n = 0;
    const out = { start: fightState(d, W), log };
    while (!d.res.f.done && n < 40) {
      const L = fightButtons(d);
      if (!L.length) {
        out.stuck = 1;
        break;
      }
      const m = L[Math.floor(r[n % r.length] * L.length)];
      const by = d.res.f.turn;
      d.res.f.pick = m[2];
      onDiceClick(m[1] === 'strike' ? 'd-strike' : 'd-block', { dataset: { j: m[3] } });
      log.push({ by, can: L.map(x => x.slice(0, 2)), did: m.slice(0, 2), after: fightState(d, W), said: said(m) });
      n++;
    }
    return out;
  }

  /* ================= a real game ================= */
  /* a complete setup. x: {mode, pack, mission, nm, nst, teams: [a, b], rosters: [[template, ...], ...], equip, tactics, crit, tac} */
  T.config = x => {
    const c = defS().cfg,
      mode = x.mode || 'pvp',
      like = MODES[mode].like || mode;
    Object.assign(c, { mode, pack: x.pack || 'ao26', kz: 'volkus', layout: ((PACKS[x.pack] || {}).sh ? x.pack : 'ao26') + '-volkus-1', crit: x.crit || '', mission: x.mission || 'breach', secret: false, ok: [true, true], nst: x.nst || [1, 1], nv: x.nv || 'strat', nm: x.nm || 'jo1', nalg: x.nalg || 'IMPERIUM', nrole: x.nrole || 'off', nra: x.nra || 0, amb1: 12 });
    c.nnpo = x.nnpo || [{ k: 'guardian' }, { k: 'guardian' }];
    c.nem = [0, 1].map(i => (x.nem && x.nem[i] ? Object.assign({ on: true, pre: '', name: '', nick: '', alg: 'IMPERIUM', sz: 'M', beh: 'nG', wp: ['autocannon', 'pfist'], mod: {}, tr: ['armoured'] }, x.nem[i]) : like === 'nvs' ? { on: true, pre: '', name: '', nick: '', alg: 'IMPERIUM', sz: 'M', beh: 'nG', wp: ['autocannon', 'pfist'], mod: {}, tr: ['armoured'] } : null));
    c.npo = x.npo || [{ id: 'n1', card: 'tb', name: 'Brawler' }, { id: 'n2', card: 'tm', name: 'Marksman' }];
    const P = PACKS[c.pack];
    if (P && P.crit && P.crit.length && !c.crit) c.crit = P.crit[0][0];
    c.p = [0, 1].map(i => {
      const y = { hcpm: 'Protector Imperative' }; // Hunter Clade: Primary Mode
      const team = x.teams[i],
        td = TD[team],
        tpl = (x.rosters && x.rosters[i]) || (td ? td.ops.slice(0, td.size || 6).map(o => o.k) : []),
        tac = x.tac && x.tac[i],
        tact = Object.assign(['Hardy', 'Aggressive'], (x.tactics || [])[i]);
      return Object.assign(defS().cfg.p[i], {
        name: i ? 'Ben' : 'Anna', team, tac: tac || '__c', tacCustom: tac ? '' : 'Own op', equip: Object.assign({}, (x.equip || [])[i]), y,
        cmn: 'Sting', ct1: tact[0], ct2: tact[1], ctv: tact[2] !== undefined ? tact[2] : tpl.some(k => /^(asg|isg)$/.test(k)) ? tact[0] : '', // the same one twice = no effect
        roster: tpl.map((k, j) => {
          const o = td && td.ops.find(y => y.k === k);
          return o ? { id: 'p' + i + j, name: o.n + ' ' + (j + 1), tpl: k, w: o.w, apl: o.apl } : { id: 'p' + i + j, name: 'Operative ' + (j + 1), w: 8, apl: 2 };
        }),
      });
    });
    return c;
  };
  T.setup = x => {
    const c = T.config(x);
    S.g = null;
    S.dice = null;
    S.free = null; // a random tap can have switched on the free mode of the Dice tab
    S.hist = [];
    S.redo = [];
    S.view = 'setup';
    S.tab = 'ops';
    S.cfg = c;
    [0, 1].forEach(i => ploySync(i));
    render();
    return setupProblem() || '';
  };
  /* selects operatives in the setup by tapping them one after the other: {n: the kill team that results, hint: the warnings shown with it} */
  T.pickTeam = (x, i, l) => {
    T.setup(Object.assign({}, x, { rosters: [[], []] }));
    T.tapTeam(i, l);
    return { n: S.cfg.p[i].roster.map(r => r.tpl), hint: $$('#setup .hint').filter(e => e.style.color && seen(e)).map(e => e.textContent.trim()).join(' ') };
  };
  /* the operatives of a player, tapped one after the other; in the setup or, player against player, after the drop zones */
  T.tapTeam = (i, l) => {
    const go = $$('#step [data-a=ss-go]').find(e => e.dataset.v === String(i));
    if (go) press(go);
    S.stab = 'p' + i;
    SS_OPEN = i;
    S.cfg.p[i].roster = [];
    render();
    l.forEach(k => {
      const b = document.querySelector(`#setup [data-a=radt][data-i="${i}"][data-k="${k}"]`);
      if (vis(b)) b.click();
    });
    /* a Sergeant: the same Chapter Tactic again = no effect */
    const v = !S.cfg.p[i].ctv && document.querySelector(`#setup [data-fr=ctv][data-i="${i}"][data-v="${S.cfg.p[i].ct1}"]`);
    if (v) v.click();
  };
  /* Gambit step: whose turn it is, is it over, can the game go on */
  T.gambit = () => ({ turn: gbG().t, over: !!gbG().end, next: !canAdvance() });
  T.count = sel => $$(sel).length;
  /* operatives that can be activated now; the dice and the winner of the initiative roll-off */
  T.offered = () => $$('#step [data-a=act]').filter(vis).map(b => b.dataset.id);
  T.roll = () => ({ d: G().ro.d.slice(), w: G().rollWin });
  /* ends the activation with its button (and the question about unused AP); what comes next is left alone */
  T.finish = () => {
    const id = (G().act || {}).id;
    for (let n = 0; n < 3 && G().act && G().act.id === id; n++) press('#step [data-a=endact]');
    return T.state();
  };
  T.unploy = (s, name) => void press(`#step [data-a=unploy][data-s="${s}"][data-id="${S.cfg.p[s].ploys.find(y => y.n === name).id}"]`);
  /* scouting options of both players ('e', 'p', 'r'); returns who wins the scouting */
  T.scout = (...l) => {
    if (vis($$('#step [data-a=sc-again]')[0])) press('#step [data-a=sc-again]');
    for (let i = 0; i < 2; i++) {
      const s = +$$('#step [data-a=scout]').find(vis).dataset.s;
      press(`#step [data-a=scout][data-s="${s}"][data-k=${l[s]}]`);
    }
    return G().scoutWin;
  };
  /* "New game" on the last page */
  T.newGame = () => {
    press('[data-a=newgame]');
    return { game: !!S.g, undo: S.hist.length, redo: S.redo.length };
  };
  /* scoring: n VP from the Crit Op (c) or Tac Op (t) in this Turning Point; the initiative cards of both players; the result */
  T.score = (s, k, n) => {
    const b = d => $$(`#step [data-a=vp][data-s="${s}"][data-k=${k}][data-d="${d}"]`).filter(vis).pop();
    for (let i = 0; i < 12 && b(1); i++) {
      const v = G().vp[k][s][G().tp - 1];
      if (v === n) return true;
      b(v < n ? 1 : -1).click();
    }
    return false;
  };
  /* n more operatives of a side are incapacitated */
  T.kill = (s, n) => {
    G().ops[s].filter(o => !o.inc).slice(0, n).forEach(o => {
      o.w = 0;
      o.inc = true;
      o.iq = 1; // nobody is asked about it
    });
    render();
  };
  /* ---------- Nemesis games ---------- */
  /* the Nemesis of a side; can this operative be activated now; no other operative of a side is ready any more */
  T.nem = s => (G().ops[s].find(o => o.nem) || {}).id;
  T.offers = id => $$('#step [data-a=act],#step [data-a="n:nact"]').some(b => b.dataset.id === String(id) && vis(b));
  T.expend = (s, but) => {
    G().ops[s].forEach(o => o.id === but || (o.st = 'X'));
    render();
  };
  /* the state of the mission in neutral words */
  T.mission = () => {
    const m = G().mv;
    return { pool: G().pool, markers: m.left, sabotage: m.sabPts, edge: m.edge, escaped: G().ops[0].filter(o => o.esc).length, vp: G().nvp.map(l => l.slice(0, G().tp)), deck: Object.fromEntries(Object.entries(G().dk).map(([k, d]) => [k, [d.pile.length, d.disc.length]])) };
  };
  /* in the Gambit step the NPOs can then set up reinforcements, as after the D3 */
  T.pool = n => {
    G().pool = n;
    if (G().step === 'gambit') {
      Object.assign(G().mv, { gamTP: G().tp, rein: 1 });
      G().gb = { t: 1, p: 0, end: false, w: null };
    }
    render();
  };
  /* puts these cards on top of the deck of the NPOs (1) or of the third side (2) */
  const deck = who => G().dk[who === 2 ? 'third' : 'main'];
  T.stack = (who, l) => {
    const d = deck(who),
      all = d.pile.concat(d.disc);
    d.pile = l.concat(all.filter(c => !l.includes(c)));
    d.disc = [];
    render();
  };
  /* the next activation card: {card, text, offers: [[operative, APL of the card], ...]} */
  T.draw = who => {
    Object.assign(G(), { cur: null, act: null, turn: who, ri: G().rot.indexOf(who) });
    render();
    press('#step [data-a="n:draw"]');
    return { card: G().cur.c, text: document.querySelector('#step .ncard span').textContent, offers: $$('#step [data-a=act],#step [data-a="n:nact"]').filter(vis).map(b => [b.dataset.id, +b.dataset.v || 0]) };
  };
  /* activates an operative that the card offers */
  T.byCard = (id, order) => {
    press(`#step [data-a=act][data-id="${id}"],#step [data-a="n:nact"][data-id="${id}"]`);
    giveOrder(order);
    return T.state();
  };
  /* the player with the higher bid controls the Archivist, -1 = nobody */
  T.bid = (s, order) => {
    press(`#step [data-a="n:bid"][data-s="${s}"]`);
    giveOrder(order);
  };
  /* operatives that can be set up in reserve (or outflanking); reserve(id) selects one. why = what stops the players from going on */
  T.reserves = () => $$('#step [data-a="n:res2"]').map(b => b.dataset.id);
  T.reserve = id => press(`#step [data-a="n:res2"][data-id="${id}"]`);
  T.why = () => canAdvance();
  /* an NPO of the pool enters the killzone */
  T.reinforce = k => {
    press(`#step [data-a="n:rein"][data-k="${k}"]`);
    const l = G().ops[1];
    return l[l.length - 1].id;
  };
  /* operatives of the third side: into the killzone or back to the reserve */
  T.arrive = k => {
    const o = G().ops[2].find(x => x.fix === k);
    S.tab = 'ops';
    render();
    if (o.res) press(`#side [data-a="n:dep"][data-id="${o.id}"]`);
    return o.id;
  };
  /* VP of a mission in a Turning Point; other results of a mission: {edge, left, markers: [a, b], escaped: n, points: Negotiation points of both players} */
  T.outcome = x => {
    const m = G().mv;
    if (x.vp) x.vp.forEach((v, s) => (G().nvp[s][0] = v));
    if (x.markers) m.mk = x.markers.slice();
    if (x.left != null) m.left = x.left;
    if (x.points) m.neg = x.points.slice();
    if (x.escaped != null) G().ops[0].forEach((o, i) => Object.assign(o, i < x.escaped ? { esc: true, st: 'X' } : { w: 0, inc: true }));
    if (x.nem) x.nem.forEach((w, s) => w != null && T.nem(s) && set(T.nem(s), { w }));
    render();
  };
  T.cards = () => G().cards.map(c => Object.keys(c).filter(k => !c[k]).sort());
  T.result = () => ({ vp: [0, 1].map(s => total(s)), text: document.getElementById('step').textContent.replace(/\s+/g, ' ') });
  /* the pieces of equipment of a side: how often each can still be used */
  /* a rule that changes the own dice of the roll-off for the initiative is offered; it is used */
  T.writ = () => {
    const b = $$('#step [data-a="f:hs"]').find(vis);
    if (b) b.click();
    return !!b;
  };
  T.eq = s => Object.assign({}, G().eq[s]);
  /* what the scouting option Equip offers */
  T.scoutEquip = s => {
    T.scout(...(s ? ['p', 'e'] : ['e', 'p']));
    return $$(`#step select[data-g=xeq][data-s="${s}"] option`).filter(o => o.value).map(o => o.textContent);
  };
  /* selects the option whose text fits, or takes the choice back (''); returns the uses of all equipment of this side */
  T.scoutTake = (s, re) => {
    if (!re) press(`#step [data-a=unxeq][data-s="${s}"]`);
    else {
      const e = document.querySelector(`#step select[data-g=xeq][data-s="${s}"]`);
      e.value = [...e.options].find(o => new RegExp(re).test(o.textContent)).value;
      e.dispatchEvent(new Event('change', { bubbles: true }));
    }
    return T.eq(s);
  };
  const G = () => S.g;
  /* is it on the page? What is folded away counts too, because one tap opens it. checkVisibility does not need the layout of the page (offsetParent does) */
  const seen = e => {
    if (e.checkVisibility()) return true;
    const d = !e.closest('[hidden]') && (e.tagName === 'DETAILS' ? e.parentElement : e).closest('details:not([open])');
    return !!d && seen(d);
  };
  const vis = e => !!(e && !e.disabled && seen(e));
  /* one step forward with the controls of the step; opt.ploys = [[names], [names]] to use in the Gambit step, opt.prim = the Primary Ops (c, t, k) */
  function forward(opt) {
    const st = document.getElementById('step'),
      inf = document.getElementById('info');
    if (inf && !inf.hidden) return void inf.querySelector('.ix').click();
    const setup = !document.getElementById('setup').hidden;
    if (setup) {
      const b = ['ss-open', 'ss-done', 'back'].map(a => $$(`#setup [data-a=${a}]`).find(vis)).find(Boolean);
      if (b) return void b.click();
      throw Error('stuck in the setup: ' + (setupProblem() || canAdvance()));
    }
    const s0 = opt.winner || 0;
    /* a ploy asks for several operatives */
    if (G().step === 'gambit' && (G().pend || []).length) return void press($$('#step [data-a="f:pend"][data-v=r], #step [data-a="f:pendx"]').find(vis) || $$('#step [data-a="f:pend"]').filter(vis).pop());
    /* tap: selectors that are pressed in the step Set up */
    if (G().step === 'pre-deploy' && (opt.tap || []).length) return void press('#step ' + opt.tap.shift());
    if (G().step === 'gambit') {
      const b = G().gb;
      const want = opt.ploys && b && !b.end && opt.ploys[b.t];
      if (b && b.w) {
        const c = (opt.choice || {})[b.w.n], // a doctrine, or an enemy operative
          l = $$('#step [data-a=pch]').filter(vis);
        return void press(l.find(e => e.dataset.v === c || (c && (op(e.dataset.v) || [0, {}])[1].tpl === c)) || l[0]);
      }
      if (want && want.length) {
        const n = want[0];
        if (n === 'ORATOR') {
          want.shift();
          return void press($$('#step [data-a="f:ora"]').find(vis));
        }
        const x = S.cfg.p[b.t].ploys.find(y => y.n === n),
          e = x && $$('#step [data-a=ploy]').find(e => e.dataset.id === x.id && +e.dataset.s === b.t);
        if (vis(e)) {
          want.shift();
          return void press(e);
        }
        if (!vis($$('#step [data-a=prim]')[0])) throw Error('ploy cannot be used: ' + n + ' ' + (e ? e.title : '(no button)'));
      }
    }
    if (opt.prim && G().step === 'gambit') {
      const e = $$('#step [data-a=prim]').find(e => vis(e) && !G().prim[+e.dataset.s] && e.dataset.k === opt.prim[+e.dataset.s]);
      if (e) return void e.click();
    }
    /* Gellerpox Infected: Polluted Stockpile */
    const po = $$('#step [data-a="f:gxp"]').find(vis);
    if (po) return po.click();
    /* Wolf Scouts: Cast the Runes */
    const ru = $$('#step [data-a="f:wfru"][data-v=r]').find(vis);
    if (ru) return ru.click();
    /* Legion of the Damned: who starts beside the Sergeant. Without opt.reserve everybody is in the killzone, so that all operatives can be played at once */
    const ld = $$('#step [data-a="f:ldin"]').filter(vis),
      ld1 = ld.find(e => !ld.some(x => x.dataset.s === e.dataset.s && x.classList.contains('on')));
    if (ld1) {
      ld1.click();
      if (!opt.reserve) G().ops.forEach(l => l.forEach(o => (o.away = '')));
      return;
    }
    /* questions of the Crit Op, Tac Op and Ready step: the first possible answer; everything is confirmed */
    const q = ['[data-a="f:tun0"]', '[data-a="o:dep"].pri', '[data-a="o:rd"][data-v="no"]', '[data-a="o:rd"]', '[data-a="o:claim"]', '[data-a="o:inert"]:not(.on)', '[data-a="o:q"]', '[data-a="o:ok"]', '[data-a=ro-pass]'].concat(modeSteps()).map(s => $$(s, st).find(vis)).find(Boolean);
    if (q) return void q.click();
    const next = $$('[data-a=next]', st).find(vis);
    if (next) return void next.click();
    const by = [
      `[data-a=setupwin][data-s="${s0}"]`, '[data-a=ss-dz]', '[data-a=ss-go].pri', `[data-a=rollwin][data-s="${s0}"]`, `[data-a=setinit][data-s="${s0}"]`, '[data-a=scout][data-k=p]',
      '#step [data-a=prim]', '[data-a=gb-pass]', '[data-a="n:draw"]',
    ];
    for (const q of by) {
      const e = $$(q, st).find(e => vis(e) && !e.classList.contains('on'));
      if (e) return void e.click();
    }
    const l = $$('button,select', st).filter(e => vis(e) && !/^(info|undoact|unact|tut-open|resetall|newgame|ck|ro-roll|uneq|unploy|smk|sc-again|n:nq|n:sab0|n:sab1|n:mvp|pveend|o:jmt|o:over)$/.test(e.dataset.a || ''));
    if (!l.length) throw Error('stuck in step ' + G().step + ': ' + canAdvance());
    const e = l[Math.floor(rnd() * l.length)];
    if (e.tagName === 'SELECT') {
      e.selectedIndex = Math.min(1, e.options.length - 1);
      e.dispatchEvent(new Event('change', { bubbles: true }));
    } else e.click();
  }
  /* required steps of single modes: the shortest answer */
  function modeSteps() {
    const open = (a, d) => [0, 1].filter(i => !$$(`#step [data-a="${a}"][data-${d}="${i}"].on`).length).map(i => `[data-a="${a}"][data-${d}="${i}"][data-v="0"]`);
    return ['[data-a=sc-ok]:not([data-id])', '[data-a=reinf]', G().mv && G().mv.flank ? 'x-none' : '[data-a="n:flank"]', '[data-a="n:reinok"]', '[data-a="n:gam"]', '[data-a="n:intr"][data-v=end]', '[data-a="n:vpok"]:not(.on)', '[data-a="n:ext"][data-v=no]'].concat(open('n:mq', 'i'), open('n:nq', 's'));
  }
  /* starts the game and goes on to a step of a Turning Point */
  let eq0 = '[{},{}]', // the uses of all equipment at the start of the battle
    card0 = {}; // the datacards at the start of the battle (a Devotee becomes a Mutant)
  T.start = (x, to, opt) => {
    const why = T.setup(x);
    if (why) throw Error('setup: ' + why);
    press('[data-a=start]');
    S.cfg.ok = [true, true]; // the kill teams are given: both players have confirmed them
    render();
    eq0 = JSON.stringify(G().eq);
    card0 = Object.fromEntries(G().ops.flat().map(o => [o.id, { tpl: o.tpl, name: o.name, mw: o.mw, apl: o.apl, lo: o.lo }]));
    T.go(to || 'fire', 1, opt);
    return T.state();
  };
  /* opt.skip = nobody activates in the Firefight phases on the way */
  T.go = (step, tp, opt) => {
    opt = Object.assign({}, opt);
    if (opt.ploys) opt.ploys = opt.ploys.map(l => (l || []).slice());
    let n = 0;
    while (!(G().step === step && G().tp >= (tp || 1))) {
      if (G().over || ++n > 900) throw Error(`cannot reach ${step} of TP ${tp}: at ${G().step} TP ${G().tp}, ${canAdvance()}`);
      if (G().step === 'fire') {
        if (G().act || (G().pend || []).length) endNow();
        else if (opt.skip && G().ops.some(l => l.some(o => o.st === 'R' || !o.ca))) {
          G().ops.forEach(l => l.forEach(o => Object.assign(o, { st: 'X', ca: true })));
          render();
        } else {
          const e = $$('#step [data-a=act]').find(vis) || $$('#step [data-a=passca]').find(vis) || $$('#step [data-a=next]').find(vis);
          if (e) e.click();
          else forward(opt);
        }
      } else forward(opt);
    }
    /* Dragon Masters: everybody is in the killzone, unless opt.reserve */
    if (!opt.reserve) G().ops.forEach((l, i) => (S.cfg.p[i] || {}).team === 'exodite-dragon-masters' && l.forEach(o => o.away === 'in reserve' && delete o.away));
    return T.state();
  };
  const op = id => G().ops.flatMap((l, s) => l.map(o => [s, o])).find(([, o]) => o.id === id || o.tpl === id || o.name === id);
  const need = id => {
    const r = op(id);
    if (!r) throw Error('no operative ' + id);
    return r;
  };
  const ape = o => Object.keys(o.ape || {});
  /* tokens that only say "used up"; the parts that check a rule look at T.shown for them */
  const spent = (s, o) => tokDefs(s, o).filter(D => D.used);
  /* the game in neutral words; nothing here depends on how the tracker stores it */
  /* a field of the game or of one operative that no button shows (points of the kill team, markers) */
  T.gf = k => JSON.parse(JSON.stringify(G()[k] === undefined ? null : G()[k]));
  T.of = (id, k) => JSON.parse(JSON.stringify(need(id)[1][k] === undefined ? null : need(id)[1][k]));
  T.op = id => {
    const [s, o] = need(id),
      t = tplOf(s, o),
      a = G().act && G().act.id === o.id ? G().act : null;
    return {
      away: o.away || '',
      side: s, id: o.id, name: o.name, tpl: o.tpl || o.dc || o.card || '', w: o.w, mw: o.mw, apl: o.apl, aplNow: o.nem ? null : frApl(a || { s, acts: [] }, o), move: t && t.mv ? moveNow(s, o, t.mv) : null,
      order: o.order === 'E' ? 'Engage' : 'Conceal', ready: o.st === 'R', dead: !!o.inc, countered: !!o.ca, injured: isInj(o), dam: o.mwD, minus: ape(o), tok: Object.fromEntries(Object.entries(o.tok || {}).filter(x => x[1] && !spent(s, o).some(D => D.k === x[0]))), gore: o.gore,
      scr: o.scr || 0, guard: !!o.grd, used: spent(s, o).filter(D => D.f ? o[D.f] : (o.tok || {})[D.k]).map(D => D.k),
      optics: !!o.optics, goreFuel: !!o.gf, haloUsed: !!o.ihU, miracleUsed: !!o.mir, reserve: !!o.res, under: !!o.ug, sac: !!o.dds, allegiance: o.nem && o.nem.alg,
    };
  };
  const asked = p => (p.h ? p.n + ': ' : '') + p.txt; // an open question
  /* equipment with a number of uses: what is left of it */
  T.uses = s => Object.assign({}, G().eq[s]);
  T.state = () => {
    const g0 = G();
    return {
      tp: g0.tp, step: g0.step, init: g0.init, first: g0.setupWin, turn: g0.turn, over: !!g0.over, cp: g0.cp.slice(), vp: [0, 1].map(s => (pve() && !nem() ? 0 : total(s))),
      ops: g0.ops.map(l => l.map(o => T.op(o.id))), act: g0.act ? { side: g0.act.s, id: g0.act.id, counter: !!g0.act.ca, done: g0.act.acts.map(x => x[0]), ap: g0.act.acts.reduce((n, x) => n + x[1], 0) } : null,
      pend: (g0.pend || []).map(asked), log: g0.log.slice(0, 12),
      mission: g0.nm, roles: (g0.mv || {}).roles, // Nemesis missions
      smoke: (g0.smk || []).map(x => ({ side: x.s, left: x.left })), // standing Smoke Grenades; left = activations until they go away
      marks: Object.entries(g0.mks || {}).filter(([, m]) => m).map(([i, m]) => [+i, m.st, m.o]), // objective markers: [number, state, player]
    };
  };
  /* changes a value for the test (a situation that would take many clicks): {w, order, ready, tok: {poison: 1}, gore, cp};
     fresh = first back to the state at the start of the battle: all wounds, no tokens, no temporary effects, nothing used */
  const set = (id, x) => {
    const [, o] = need(id);
    if (x.game) Object.assign(G(), JSON.parse(JSON.stringify(x.game)));
    if (x.lst) (G().lst = G().lst || [{}, {}])[need(id)[0]][x.lst[0]] = Object.assign({ id: o.id, by: G().ops[need(id)[0]].find(y => y !== o).id }, x.lst[1]); // actions that last (rules/shared-abilities)
    if (x.cfg) S.cfg.p[need(id)[0]].y = Object.assign({}, S.cfg.p[need(id)[0]].y, x.cfg); // selections from the setup (upgrades, combat drugs)
    if (x.lstOf) (G().lst = G().lst || [{}, {}])[1 - need(id)[0]][x.lstOf] = { id: o.id, by: G().ops[1 - need(id)[0]][1].id }; // such an action of the opponent on this operative
    if (x.mates) G().ops[need(id)[0]].forEach(y => (y.order = x.mates === 'Engage' ? 'E' : 'C'));
    if (x.fresh) {
      if (card0[o.id] && card0[o.id].tpl !== o.tpl) Object.assign(o, card0[o.id]);
      ['ape', 'ca', 'tok', 'optics', 'gf', 'mania', 'incv', 'incvA', 'ihU', 'mir', '_pois', 'ug', 'dds', 'burTP', 'fbTP', 'shB', 'shb', 'mdNo', 'mdTP', 'incvN', 'pvTP', 'ammoTP', 'lim', 'shdU', 'nbx', 'abv', 'lnd', 'noAtk', 'aeg', 'away', 'noRea', 'spC', 'spR', 'hkA', 'hkI', 'hkR', 'hkR0', 'hkT', 'hyT', 'hyin', 'hyBz', 'hsKb', 'wySh', 'wyKt', 'bbP', 'scr', 'scrN'].forEach(k => delete o[k]);
      o.w = o.mw;
      o.inc = false;
      if (o.gore != null) o.gore = 1;
      o.order = 'E';
      G().pend = [];
      G().dko = G().force = G().btd = null;
      G().smk = [];
      G().eq = JSON.parse(eq0);
      G().esA = [[], []]; // Privateer Support Assets
      (G().once || []).forEach(l => delete l.espa);
      G().used.forEach(u => Object.keys(u).forEach(k => /^q:/.test(k) && delete u[k])); // equipment once per Turning Point
    }
    if (x.w != null) {
      o.w = x.w;
      o.inc = !x.w;
      o.iq = o.inc ? 1 : undefined;
    }
    if (x.one) Object.assign(o, JSON.parse(JSON.stringify(x.one))); // fields of this operative
    if (x.lo) o.lo = x.lo.slice(); // loadout
    if (x.x) o.x = Object.assign({}, o.x, x.x); // Marks of Chaos and other choices from the setup
    if (x.moved) o.lgMv = o.mvT = G().tp;
    if (x.pts != null) (G().ncP = [x.pts, x.pts]), ncPort(need(id)[0]); // Prescience points
    if (x.order) o.order = x.order === 'Engage' ? 'E' : 'C';
    if (x.ready != null) o.st = x.ready ? 'R' : 'X';
    if (x.tok) o.tok = Object.assign(o.tok || {}, x.tok);
    if (x.gore != null && o.gore != null) o.gore = x.gore;
    if (x.cp) G().cp = x.cp;
    if (x.com && G().com) G().com[need(id)[0]] = x.com; // Communion points of the Vespids
    /* Raveners: underground; Turning Point of the last Burrow, of the last Fall Back. Death Korps: shot by another one, selected for Bring it Down! */
    if (x.away != null) o.away = x.away;
    if (x.under != null) o.ug = x.under ? 1 : 0;
    if (x.burrowed) o.burTP = G().tp;
    if (x.fellBack) o.fbTP = G().tp;
    if (x.shotBy) o.shb = { tp: G().tp, ids: ['somebody'] };
    if (x.bring) G().btd = [0, 1].map(s => (need(id)[0] === s ? (G().btd || [])[s] || 0 : id));
  };
  T.put = (id, x) => void (set(id, x), render());
  T.cp = l => void ((G().cp = l), render());
  T.idOf = (s, tpl) => (G().ops[s].find(o => o.tpl === tpl || o.card === tpl || o.id === tpl) || {}).id;
  /* selection that belongs to a used ploy (doctrine, Chapter Tactic) */
  T.choose = (s, ploy, v) => {
    S.tab = 'ploy';
    render();
    press($$('#step [data-a=pch],#side [data-a=pch]').find(b => +b.dataset.s === s && b.dataset.n === ploy && b.dataset.v === v) || `selection ${v} of ${ploy}`);
  };
  /* is there a button of the current step whose text starts like this? null = no, '' = yes, otherwise the reason why it is off */
  T.can = text => {
    answer();
    const find = () => $$('#step button').find(e => e.dataset.a !== 'info' && e.textContent.trim().startsWith(text) && seen(e));
    if (!find()) handDone();
    answer();
    const b = find();
    if (b) return b.disabled ? b.title || 'off' : '';
    /* impossible actions are hidden; the list "Why not?" names them */
    const l = $$('#step li[data-why]').find(e => e.textContent.trim().startsWith(text));
    return l ? l.dataset.why : null;
  };
  /* a button of the current step by its text */
  T.tap = (text, where) => (answer(), void press($$((where || '#step') + ' button').find(b => (where || vis(b)) && b.dataset.a !== 'info' && b.textContent.trim().startsWith(text)) || 'button ' + text));
  T.turn = s => {
    G().turn = s;
    if (G().rot) G().ri = G().rot.indexOf(s);
    render();
  };
  /* APL −1 with the button on the card of an operative: 'stun', 'sgr' (Stun Grenade), 'nurg' (Nurglings) */
  T.minus = (id, k) => {
    const [s, o] = need(id),
      e = document.createElement('button');
    e.dataset.a = 'f:ape';
    e.dataset.s = s;
    e.dataset.id = o.id;
    e.dataset.k = k;
    document.getElementById('step').appendChild(e);
    e.click();
    render();
  };
  /* operatives offered as targets right now; a button of this kind for one operative */
  /* the first answer to every open question of a rule */
  T.firstAnswer = () => {
    for (let n = 0, b; n < 6 && (b = $$('#step [data-a="f:pend"],#step [data-a="f:wfh"],#step [data-a="f:hsmk"]').find(e => vis(e) && !e.disabled)); n++) b.click();
  };
  T.targets = () => $$('#step [data-a="f:tg"]').map(b => b.dataset.id);
  T.tapFor = (act, id) => (answer(), void press(`#step [data-a="${act}"][data-id="${need(id)[1].id}"]`));
  /* after a ploy was used: does the tracker ask for the operative (a button with the name of an operative that belongs to it)? */
  T.asksTarget = name => $$('#step .box,#step .row,#step .acts').some(e => e.textContent.includes(name) && $$('button[data-id]', e).some(b => /^f:(tg|pend|pl)/.test(b.dataset.a)));
  /* is there a button for this ploy in the current step? */
  T.hasPloy = (s, name) => {
    const x = S.cfg.p[s].ploys.find(y => y.n === name);
    answer();
    return !!x && !!ployBtn(s, x, 0, '*');
  };
  /* is there anything to tap for this piece of faction equipment (use it, mark it as used)? */
  T.usable = (s, name) => {
    S.tab = 'ploy';
    render();
    const re = new RegExp(name.replace(/s$/, ''), 'i');
    return $$('#side button,#step button,#side input').some(b => !b.disabled && !/^info$/.test(b.dataset.a || '') && re.test(b.textContent + ' ' + (b.title || '')));
  };
  /* taps the button of this equipment in the Ploys & Equipment tab and returns what it says then */
  T.useEquipment = (s, name) => {
    const find = () => $$('#side [data-a=eqo]').find(b => +b.dataset.s === s && b.dataset.k === name);
    S.tab = 'ploy';
    render();
    press(find() || 'button of ' + name);
    return find().textContent;
  };
  /* activation */
  /* the steps of an activation: the tracker asks for the order, then for enemies within control range, then for the next action.
     An attack is resolved step by step; the checks of the dice rules use "Resolve by hand" instead, which opens the dice helper */
  let want = null;
  const giveOrder = order => {
    want = order || want || (G().act && op(G().act.id)[1].order === 'E' ? 'Engage' : 'Conceal');
    const b = $$(`#step [data-a=order][data-v=${want === 'Engage' ? 'E' : 'C'}]`)[0];
    if (b) {
      b.click();
      want = null;
    }
  };
  const handDone = () => {
    const b = document.querySelector('#step [data-a=at-done]');
    if (b) b.click();
  };
  /* the D6 test of one operative, asked for by the action before (Stun Grenade, Sanctification Orb): v = the dice, valid = it is a valid target.
     Returns what the step says then. T.testEnd() = nobody else has to take the test */
  T.test = (id, v, valid) => {
    press(`#step [data-a="f:tg"][data-id="${need(id)[1].id}"]`);
    if (valid !== undefined) press(`#step [data-a="f:tsv"][data-v="${valid ? 1 : 0}"]`);
    press(`#step [data-a="f:tst"][data-v="${v}"]`);
    return T.text('#step');
  };
  T.testEnd = () => {
    press('#step [data-a="f:tsx"]');
    return T.text('#step');
  };
  /* takes back the last action with this name (the ✕ in the list of performed actions); false = it has none */
  T.takeBack = name => {
    const b = $$('#step [data-a=undoact]').filter(e => e.parentNode.textContent.includes(name)).pop();
    if (b) b.click();
    return !!b;
  };
  /* answers what an action needs: the question of a rule, dice of a Medikit, a D6 test, a target */
  const settle = keep => {
    if (!keep) handDone();
    for (let n = 0; n < 30; n++) {
      const b = ['[data-a="f:pendx"]', '[data-a="f:cch"]', '[data-a="f:hlx"]', '[data-a=d3][data-k^="act|"][data-v]', '[data-a=d3][data-k^="harm|"][data-v]', '[data-a="f:tst"][data-v]', '[data-a="f:tsx"]', '[data-a="f:tg"]'].map(q => document.querySelector('#step ' + q)).find(vis);
      if (!b || !G().act) break;
      b.click();
    }
    if (want && G().act) giveOrder();
  };
  /* "no" to the question about control range, if it is open */
  const answer = () => {
    const b = document.querySelector('#step .crq [data-v="0"]');
    if (b) b.click();
  };
  /* the players answer the question about control range, or change the answer: 1 = an enemy operative is within it, 0 = none */
  T.near = v => {
    handDone();
    const q = () => document.querySelector(`#step .crq [data-v="${v}"]`);
    if (!q()) press('#step [data-a=at-cr]');
    press(q());
  };
  /* the attack of the dice helper belongs to the activation, as after Shoot or Fight and "Resolve by hand" */
  const handOpen = () => {
    const a = G() && G().act,
      d = D();
    if (!a || a.atk || !d.dop || d.as !== a.s || String(d.aop) !== String(a.id)) return;
    a.atk = { k: d.mode === 'fight' ? 'fgt' : 'sht', st: 'aim', i: a.acts.length - 1, hit: [], hand: 1 };
    render();
  };
  /* answers everything that is still open and ends the activation */
  function endNow() {
    want = null;
    for (let n = 0; n < 60 && (G().act || (G().pend || []).length); n++) {
      let b = ['[data-a="f:pendx"]', '[data-a=d3][data-v]', '[data-a="n:resup"]', '[data-a=order]', '[data-a=at-done]', '[data-a=at-cancel]', '[data-a="f:tst"][data-v]', '[data-a="f:tsx"]', '[data-a=at-uax]', '[data-a=pch]', '[data-a=endact]'].map(q => document.querySelector('#step ' + q)).find(vis);
      /* questions of single teams: the last answer is "no" or the one that does least */
      if (!b) b = $$('#step [data-a="f:pend"]').filter(x => vis(x) && !x.disabled).pop();
      if (!b) throw Error('the activation cannot be ended: ' + T.text('#step').slice(0, 900));
      b.click();
    }
  }
  /* the button of a Firefight Ploy: in the step, or for an attack resolved by hand in the Ploys tab. way = the button of an ability whose
     text contains this, '*' = any button */
  const ployBtn = (s, x, all, way) => {
    const f = r => $$(r + ' [data-a=ploy]').find(e => e.dataset.id === x.id && +e.dataset.s === s && !e.disabled && (way === '*' || (way ? !!e.dataset.w && e.textContent.includes(way) : !e.dataset.w)));
    if (f('#step') || !(all || (G().act && G().act.atk && G().act.atk.hand))) return f('#step');
    const tab = S.tab;
    S.tab = 'ploy';
    render();
    const b = f('#p-ploy');
    if (!b) {
      S.tab = tab;
      render();
    }
    return b;
  };
  T.activate = (id, order) => {
    const [s, o] = need(id);
    if (G().act || (G().pend || []).length) endNow();
    if (G().turn !== s) {
      G().turn = s;
      render();
    }
    if (o.st !== 'R') {
      o.st = 'R';
      render();
    }
    press(`#step [data-a=act][data-id="${o.id}"]`);
    if (G().act) giveOrder(order);
    return T.state();
  };
  /* can any operative of this side counteract (own reading of the rule, without the tracker's buttons)? */
  T.canCounter = s => T.state().ops[s].some(o => !o.dead && !o.ready && !o.countered && (o.order === 'Engage' || astartes(s)));
  /* counteraction: all others of its side expended, one enemy operative ready */
  T.counter = id => {
    const [s, o] = need(id);
    endNow();
    G().ops[s].forEach(x => (x.st = 'X'));
    const e = G().ops[1 - s].find(x => !x.inc);
    e.st = 'R';
    G().turn = s;
    render();
    const b = document.querySelector(`#step [data-a=ca][data-id="${o.id}"]`);
    if (!b) return null;
    press(b);
    return T.state();
  };
  /* who is offered for counteracting when every operative of side s has this order (E or C): [id, datacard, offered]; does not start one */
  T.counterList = (s, order) => {
    endNow();
    G().ops[s].forEach(x => Object.assign(x, { st: 'X', ca: false, order }, x.nem ? { na: 2 } : {}));
    G().ops[1 - s].filter(x => !x.inc).forEach(x => (x.st = 'R'));
    G().turn = s;
    G().gth = null;
    render();
    return G().ops[s].filter(o => !o.inc).map(o => {
      const e = document.querySelector(`#step [data-a=ca][data-id="${o.id}"]`);
      return [o.id, o.nem ? 'nemesis' : o.tpl, !!e && !e.disabled];
    });
  };
  /* a counteraction without an action would be a pass, so it gets one */
  T.end = () => {
    const a = G().act,
      b = a && a.ca && !a.acts.length && (answer(), document.querySelector('#step [data-a=do][data-k=free]'));
    if (b) b.click();
    endNow();
    return T.state();
  };
  /* "no" to every open question; how many there were */
  T.refuse = () => {
    let n = 0;
    for (let b; n < 20 && (b = $$('#step [data-a="f:pendx"]').find(vis)); n++) b.click();
    return n;
  };
  /* the question about the order, true = it was asked */
  T.tapOrder = order => {
    const b = $$(`#step [data-a=order][data-v=${order === 'Engage' ? 'E' : 'C'}]`)[0];
    if (b) press(b);
    return !!b;
  };
  T.orderLocked = () => !$$('#step [data-a=order],#step [data-a=at-ord]').length;
  T.undo = () => void press('[data-a=undo]');
  /* all actions: {key: [label, AP, reason why not]}. The answer about control range is not a rule of the action, so an action counts as
     possible when it is with one of both answers */
  const lab = e => e.childNodes[0].textContent.trim();
  function look() {
    const r = {};
    $$('#step .acts [data-a=do]').forEach(b => (r[b.dataset.k] = [lab(b), +b.dataset.c, '']));
    $$('#step [data-a="f:ua"]').forEach(b => (r['unique:' + lab(b)] = [lab(b), +(/(\d) ?AP/.exec(b.textContent) || [0, 0])[1], '']));
    $$('#step li[data-why]').forEach(e => {
      const n = lab(e).replace(/:$/, ''),
        k = e.dataset.k;
      if (!k.startsWith('sv:')) r[k.startsWith('ua:') ? 'unique:' + n : k] = [n, +e.dataset.c, e.dataset.why === 'already performed' ? 'performed' : e.dataset.why];
    });
    return r;
  }
  const withCr = (v, f) => {
    G().act.cr = v;
    render();
    return f();
  };
  T.actions = () => {
    settle();
    const a = G().act;
    if (!a) return {};
    const old = a.cr,
      no = withCr(0, look),
      yes = withCr(1, look),
      r = {};
    Object.keys(no).forEach(k => (r[k] = !no[k][2] || (yes[k][2] && !/control range/.test(no[k][2])) ? no[k] : yes[k]));
    withCr(old, () => 0);
    return r;
  };
  /* the same with an enemy operative within control range and without one: {near: {action: reason why not, '' = possible}, far} */
  T.range = () => {
    settle();
    const old = G().act.cr,
      l = v => withCr(v, () => Object.fromEntries(Object.entries(look()).map(([k, x]) => [k, x[2] || ''])));
    const r = { near: l(1), far: l(0) };
    withCr(old, () => 0);
    return r;
  };
  /* guided = stay in the guided attack (stages with buttons at-..), otherwise it is resolved by hand in the dice helper;
     near = with (1) or without (0) an enemy operative within control range, otherwise whatever allows the action */
  T.act = (k, guided, near) => {
    settle();
    const u = /^unique:(.*)$/.exec(k),
      find = () => (u ? $$('#step [data-a="f:ua"]').find(b => lab(b) === u[1]) : document.querySelector(`#step .acts [data-a=do][data-k=${k}]`));
    const b = near === undefined ? withCr(0, find) || withCr(1, find) : withCr(near, find);
    if (!b) throw Error('action is not possible: ' + k + ' (' + ((T.actions()[k] || [])[2] || 'no button: ' + T.text('#step').slice(0, 400)) + ')');
    b.click();
    const h = document.querySelector('#step [data-a=at-hand]');
    if (h && !guided) h.click();
    return T.state();
  };
  /* one shot of the guided attack at this operative, up to the question about the next one or the end; returns what the step says then */
  T.guidedShot = id => {
    if (id) T.pickTarget(id);
    else T.noCover();
    for (let n = 0; n < 12; n++) {
      const b = $$('#step [data-a=at-pass],#step [data-a="f:pendx"],#step [data-a=at-hot],#step [data-a=at-next]').find(e => vis(e) && !e.disabled);
      if (!b || !G().act || !G().act.atk || (G().act.atk.st === 'more' && b.dataset.a !== 'f:pendx')) break;
      b.click();
    }
    return T.text('#step');
  };
  /* the guided attack step by step: selects the target; the ploys and abilities asked for now, as [player, name]; one tap further (false =
     there is nothing left to tap: the attack is over or a success has to be selected) */
  T.pickTarget = id => {
    press(`#step [data-a=at-tg][data-id="${need(id)[1].id}"]`);
    T.noCover();
  };
  /* the question about cover in a guided attack: "No cover", unless it is answered already */
  T.noCover = () => {
    const b = document.querySelector('#step .cvq.need [data-v=none]');
    if (b) b.click();
    return !!b;
  };
  T.reactions = () => $$('#step .react h3').map(e => /^(.*): use (.*?)\?/.exec(e.textContent)).map(x => [[0, 1].find(p => pname(p) === x[1]), x[2]]);
  T.next = () => {
    T.noCover();
    const b = $$('#step [data-a=at-pass],#step [data-a="f:pendx"],#step [data-a=at-hot],#step [data-a=at-next]').find(e => vis(e) && !e.disabled);
    if (b && G().act && G().act.atk) b.click();
    return !!b && !!G().act && !!G().act.atk;
  };
  /* operatives that the guided attack offers as targets now */
  T.aims = () => $$('#step [data-a=at-tg]').map(b => b.dataset.id);
  /* every unique action and every action of this list that the operative can perform first:
     {action: {ap: what it cost, actions: the buttons after it, apl}} */
  T.pairs = (id, order, keys) => {
    if (G().act) T.end();
    T.put(id, { fresh: 1, order, com: 9 });
    T.activate(id, order);
    const start = JSON.stringify(G()),
      r = {};
    Object.entries(T.actions()).filter(([k, v]) => !v[2] && (keys.includes(k) || /^unique:/.test(k))).forEach(([k, v]) => {
      S.g = JSON.parse(start);
      S.dice = null;
      render();
      T.act(k);
      const l = T.targets();
      if (l.length) T.target(l[0]);
      T.firstAnswer();
      T.skipFree(id);
      r[k] = { ap: v[1], actions: T.actions(), apl: T.op(id).aplNow, more: T.targets().length };
    });
    T.end();
    return r;
  };
  /* target buttons of a unique action */
  T.target = id => {
    const [, o] = need(id);
    press(`#step [data-a="f:tg"][data-id="${o.id}"]`);
    return T.state();
  };
  /* is the tracker waiting for a D3? */
  T.asks = () => $$('#step .d3b').map(e => e.querySelector('span').textContent.trim());
  /* the result of a real dice, or without a value: the tracker rolls */
  T.d3 = v => {
    press($$('#step [data-a=d3]').find(b => (v ? +b.dataset.v === v : !b.dataset.v) && vis(b)) || 'D3 button ' + (v || ''));
    if (want && G().act) giveOrder();
    return T.state();
  };
  /* a quick roll such as D3+3; returns what the tracker says about it */
  T.quickRoll = x => {
    press($$('#side [data-a=qr]').find(b => b.dataset.x === x) || 'button ' + x);
    return G().log[0];
  };
  /* how often a D6 shows each value when the random source of the browser gives every possible byte once */
  T.spread = () => {
    const old = crypto.getRandomValues,
      n = [0, 0, 0, 0, 0, 0];
    let b = 0;
    crypto.getRandomValues = a => {
      a[0] = b++;
      return a;
    };
    while (b < 252) n[d6() - 1]++;
    crypto.getRandomValues = old;
    return n;
  };
  /* A whole situation in one go: game: setup, opt: ploys, ops: [operative of player 1, of player 2], put: [values, values],
     active: 0 or 1, acts: actions of the active operative before. Returns the ids. */
  T.scene = x => {
    T.start(x.game, 'fire', x.opt);
    const ids = x.ops.map((k, s) => T.idOf(s, k));
    x.put.forEach((p, s) => T.put(ids[s], p));
    T.activate(ids[x.active], 'Engage');
    settle(1); // questions that came with the activation, such as Grandfather's Blessing after Poison
    (x.acts || []).forEach(a => T.act(a));
    return ids;
  };
  /* ploys: reason why not, or '' after it was used. way = use it with the button of an ability whose text contains this (such as "Heroic Leader") */
  T.ploy = (s, name, way) => {
    const x = name === 'Command Re-roll' ? { id: 'cr', n: name, c: 1, t: 'F' } : S.cfg.p[s].ploys.find(y => y.n === name);
    if (!x) return 'unknown ploy';
    answer();
    let b = ployBtn(s, x, 0, way);
    if (!b) {
      handOpen();
      b = ployBtn(s, x, 1, way);
    }
    if (!b) return (!way && ployWhy(s, x)) || 'no button';
    b.click();
    /* questions that were there before the one of this ploy */
    for (let n = 0; n < 9 && (G().pend || []).slice(1).some(p => p.h && p.n === name && p.s === s); n++) press('#step [data-a="f:pendx"]');
    return '';
  };
  T.ployState = (s, name) => {
    const x = S.cfg.p[s].ploys.find(y => y.n === name),
      any = x && [null, ...ployWays(s, x)].map(w => ployWhy(s, x, w));
    return { used: !!(x && G().used[s][x.id]), why: x ? (any.includes('') ? '' : any[0]) : 'unknown ploy' };
  };
  /* ---------- dice helper with operatives of the game ---------- */
  const field = (name, v) => {
    const e = document.querySelector(`${attackHere()} [data-df="${name}"]`);
    if (!e) return false;
    if (e.type === 'checkbox' ? e.checked === !!v : String(e.value) === String(v)) return true;
    if (e.disabled) throw Error('field is fixed: ' + name);
    if (e.type === 'checkbox') e.checked = !!v;
    else e.value = v;
    e.dispatchEvent(new Event('input', { bubbles: true }));
    e.dispatchEvent(new Event('change', { bubbles: true }));
    return true;
  };
  T.field = field;
  /* the conditions that can be changed now, {field: value} */
  T.fieldsNow = () => Object.assign(document.querySelector(attackHere() + ' .cvq') ? { 'cond.cover': D().cond.cover } : {}, Object.fromEntries($$(`${attackHere()} [data-df^="cond."]`).filter(e => /cover|van|obs|near2/.test(e.dataset.df)).map(e => [e.dataset.df, e.type === 'checkbox' ? e.checked : e.value])));
  /* does the dice helper know the side of this operative at all? */
  T.weaponsOf = id => {
    const [s, o] = need(id);
    return tplOf(s, o).wp.map(row);
  };
  T.canAim = id => {
    S.tab = 'dice';
    render();
    const e = document.querySelector('#p-dice [data-df=as]');
    return !!e && [...e.options].some(o => +o.value === need(id)[0]);
  };
  /* x: {mode, att, def, weapon, defWeapon, c: conditions, opt: [{}, {}]}; att and def are operatives of the game */
  T.aim = x => {
    settle(1);
    armed = [];
    if (G().act && G().act.atk) G().act.atk.hand = 1;
    S.tab = 'dice';
    render();
    const [as, a] = need(x.att),
      [ds, b] = need(x.def);
    press(`#p-dice [data-a=d-mode][data-v=${x.mode === 'fight' ? 'fight' : 'shoot'}]`);
    field('as', as);
    field('ds', ds);
    field('aop', a.id);
    field('dop', b.id);
    if (x.weapon) T.arm(0, x.weapon);
    if (x.defWeapon && x.mode === 'fight') T.arm(1, x.defWeapon);
    if (x.c) T.cond(x.c);
    return T.weapons(0);
  };
  /* in the guided attack or in the dice helper: [name, disabled] */
  const attackHere = () => (G() && G().act && G().act.atk && !G().act.atk.hand ? '#step' : '#p-dice');
  T.weapons = side => $$(`${attackHere()} [data-a=d-wp][data-w=${side ? 'dw' : 'aw'}]`).map(b => [b.dataset.n, b.disabled]);
  T.arm = (side, name) => {
    const b = $$(`${attackHere()} [data-a=d-wp][data-w=${side ? 'dw' : 'aw'}]`).find(e => e.dataset.n === name);
    if (!b) throw Error('weapon is not offered: ' + name);
    press(b);
  };
  T.cond = c => {
    const d = D();
    if (d.mode === 'shoot') {
      if (document.querySelector(attackHere() + ' .cvq')) press(`${attackHere()} .cvq [data-v=${c.cover || 'none'}]`);
      else field('cond.cover', c.cover || 'none');
      field('cond.van', c.vantage || 0);
      field('cond.obs', !!c.obscured);
      field('cond.smk', c.smoke || '');
      field('cond.near2', !!c.near);
      field('cond.vimp', c.improved || 'extra');
      field('cond.stl', c.stealthy || 'extra');
      field('cond.strg', !!c.stronghold);
    } else {
      field('cond.assA', (c.assist || [0, 0])[0]);
      field('cond.assD', (c.assist || [0, 0])[1]);
      field('cond.strg', !!c.garrisoned);
    }
  };
  /* every control of the dice helper that mentions this text: checkboxes, buttons, selections */
  T.controls = (text, where) => {
    const re = new RegExp(text, 'i'),
      root = document.querySelector(where || '#p-dice');
    return $$('label,button,select', root)
      .filter(e => !/^(info|ploy)$/.test(e.dataset.a || '') && !e.closest('.log'))
      .filter(e => re.test(e.tagName === 'SELECT' ? (e.getAttribute('aria-label') || '') + [...e.options].map(o => o.text).join(' ') : e.textContent + ' ' + (e.title || '')))
      .map(e => ({ tag: e.tagName, text: e.textContent.trim().replace(/\s+/g, ' ').slice(0, 120), field: (e.querySelector('[data-df]') || e).dataset.df || '', act: e.dataset.a || '', id: e.dataset.id || '', off: !!e.disabled }));
  };
  /* the visible text of a part of the page; all = also what is folded away or on another page of the setup */
  T.text = (where, all) => {
    const e = document.querySelector(where || '#step');
    return e ? (all ? e.textContent : e.innerText).replace(/\s+/g, ' ') : '';
  };
  T.show = tab => {
    S.tab = tab;
    render();
    return T.text('#side');
  };
  /* a fight up to the first success to resolve; T.fightCan = strikes and blocks that are possible now, T.fightDo = resolves one */
  T.openFight = s => {
    putDice(D(), s);
    render();
    press('#p-dice [data-a=d-fstart]');
    return T.fightLook();
  };
  T.fightLook = () => fightState(D(), [+D().aW, +D().dW]);
  T.fightCan = () => {
    const l = fightButtons(D());
    render();
    return l.map(x => x.slice(0, 2));
  };
  T.fightDo = (k, what) => {
    const m = fightButtons(D()).find(x => x[0] === k && x[1] === what);
    if (!m) throw Error(`not possible in the fight: ${k} ${what}`);
    D().res.f.pick = m[2];
    onDiceClick(what === 'strike' ? 'd-strike' : 'd-block', { dataset: { j: m[3] } });
    render();
    return T.fightLook();
  };
  /* the shortcut that re-rolls the failed attack dice with a weapon rule (bal, cea, rel): one button, or since version 33 the button of the
     rule, which marks these dice, and a second one to roll. Says which of both it was */
  T.rerollFails = rule => {
    const own = $$('#p-dice [data-a=d-auto][data-g=a]').find(vis),
      start = own || document.querySelector(`#p-dice [data-a=d-rrs][data-g=a][data-k=${rule}]`);
    if (!start) return '';
    start.click();
    if (!own) press('#p-dice [data-a=d-rrgo]');
    return own ? 'button' : 'rule';
  };
  T.apply = () => press('#p-dice [data-a=d-apply]');
  T.shotNow = s => {
    putDice(D(), s);
    render();
    return showShot(D());
  };
  /* many shots with the selected operatives and conditions; the page is drawn only once */
  T.shotsNow = l => {
    const r = l.map(s => {
      if (s.c) T.cond(s.c);
      putDice(D(), s);
      useArmed();
      const x = showShot(D());
      freeArmed(D());
      return x;
    });
    D().res = null;
    render();
    return r;
  };
  T.fightsNow = l => {
    const r = l.map(s => {
      const keep = JSON.stringify(D()),
        d = D();
      if (s.c) [d.cond.assA, d.cond.assD] = s.c.assist;
      if (s.w) [d.aW, d.dW] = s.w;
      putDice(d, s);
      useArmed();
      if (s.resist) queue = Array(60).fill(s.resist);
      const x = playFight(d, s.r, [+d.aW, +d.dW]);
      queue = [];
      freeArmed(d);
      S.dice = JSON.parse(keep);
      if (S.hist.length > 50) S.hist = S.hist.slice(-20);
      return x;
    });
    render();
    return r;
  };
  /* the box of this rule in a guided attack is ticked, or the option with this text selected; false = it is not there */
  T.tick = (name, option) => {
    const l = $$('#step label').find(e => vis(e) && e.textContent.includes(name)),
      e = l && l.querySelector(option ? 'select' : 'input[type=checkbox]');
    if (!e) return false;
    if (option) T.select(`#step [data-df="${e.dataset.df}"]`, [...e.options].find(o => o.textContent.includes(option)).value);
    else if (!e.checked) e.click();
    return true;
  };
  /* What the dice helper offers for a rule by name (a checkbox, a "Set ..." button, a button below the dice) is switched on.
     side = 0 attacker, 1 defender: only boxes of this side. Returns what was found. */
  T.help = (name, side) => {
    const re = new RegExp(name, 'i'),
      done = [];
    for (let n = 0; n < 6; n++) {
      const root = document.getElementById('p-dice'),
        set = $$('li', root)
          .filter(e => re.test(e.textContent))
          .flatMap(e => $$('button[data-a=d-srule]', e))
          .find(b => vis(b) && !done.includes(b.textContent + b.dataset.w)),
        box = $$('label', root)
          .filter(e => re.test(e.textContent))
          .map(e => e.querySelector('input[type=checkbox]'))
          .find(e => e && !e.disabled && !e.checked && !done.includes(e.dataset.df) && (e.dataset.df !== 'cond.strg' || /stronghold/i.test(name)) /* its text names the target, which can be called like a rule */ && !(side != null && e.dataset.df.startsWith('opt.' + (1 - side) + '.')));
      const e = set || box;
      /* a list with only one choice */
      const sel = !e && $$('label', root).filter(l => re.test(l.textContent)).map(l => l.querySelector('select[data-df^="opt."]')).find(l => l && !l.disabled && !l.value && l.options.length === 2);
      if (sel) {
        done.push(sel.dataset.df);
        T.select(`[data-df="${sel.dataset.df}"]`, sel.options[1].value);
        continue;
      }
      if (!e) break;
      done.push(set ? e.textContent + e.dataset.w : e.dataset.df);
      e.click();
    }
    if (typeof eqOffers !== 'function') return done;
    /* only fails, then with a critical success: everything that can help is offered at one of them */
    [1, 6].forEach(v => {
      putDice(D(), { a: [v].concat(Array(8).fill(1)), b: [v].concat(Array(8).fill(1)), d: Array(6).fill(1) });
      render();
      $$('#p-dice [data-a=d-eq]')
        .filter(e => vis(e) && re.test(e.textContent))
        .forEach(e => {
          const x = offers().find(y => y.g === e.dataset.g && y.k === e.dataset.k);
          if ((side != null && x.u !== side) || armed.some(y => y[0] === x.n && y[1] === x.u)) return;
          armed.push([x.n, x.u]);
          done.push(e.textContent.trim());
        });
    });
    T.clear();
    return done;
  };
  T.clear = () => void ((D().res = null), render());
  /* names of the rules that the dice helper lists as effects or reminders right now */
  T.named = () => [...new Set($$('#p-dice .eff b,#p-dice .hint b').map(e => e.textContent.replace(/ \((Chapter Tactic|Sanguavitae)\)|:$/g, '').trim()))];
  /* the dice helper as it is after an action has opened it */
  T.helper = () => {
    const d = D(),
      c = d.cond;
    return {
      tab: S.tab, mode: d.mode, att: d.aop, def: d.dop, sides: [d.as, d.ds], wounds: d.aW, injured: !!c.injA, rolled: !!d.res,
      boxes: $$('#p-dice [data-df^="opt."]').filter(e => e.checked && !e.disabled).map(e => e.closest('label').textContent.trim()),
      own: $$('#p-dice [data-df^="opt.0."]').filter(e => e.checked).map(e => e.dataset.df.slice(6)).sort(), // options of the attacker
      cover: c.cover, vantage: +c.van || 0, obscured: !!c.obs, near: !!c.near2, assist: [+c.assA || 0, +c.assD || 0],
    };
  };
  /* does the dice helper mention the rule at all? */
  T.says = name => new RegExp(name, 'i').test(T.text('#p-dice'));
  T.rollNow = () => {
    press('#p-dice [data-a=d-roll]');
    const r = D().res;
    return { a: r.a.map(x => x.v), d: r.d.map(x => x.v), b: r.b.map(x => x.v) };
  };
  /* One complete attack in the game with given dice: select, roll, apply. In a fight every success strikes if x.r is left out.
     x: {mode, att, def, weapon, defWeapon, a, d | b, c, resist, r}. Returns both operatives afterwards. */
  T.hit = x => {
    T.aim(x);
    let res;
    if (x.mode === 'fight') {
      const d = D();
      putDice(d, x);
      if (x.resist) queue = Array(60).fill(x.resist);
      res = playFight(d, x.r || [0], [+d.aW, +d.dW]);
      queue = [];
      render();
      Object.assign(res, { named: T.named(), text: T.text('#p-dice') });
      press('#p-dice [data-a=d-fapply]');
    } else {
      res = T.shotNow(x);
      Object.assign(res, { named: T.named(), text: T.text('#p-dice') });
      press('#p-dice [data-a=d-apply]');
    }
    return { res, att: T.op(x.att), def: T.op(x.def), step: G().step, act: G().act ? G().act.id : null, turn: G().turn };
  };
  /* One duel in the running game: both operatives get their values, the attacker is activated (acts = actions before), weapons and
     conditions are selected, then the dice of bulk are compared and those of hit applied. x as in T.hit, plus put: [attacker, defender] */
  T.duel = x => {
    endNow();
    Object.assign(G(), { once: [{}, {}], tpu: [{}, {}] }); // nothing was used
    delete G().ccG; // Accursed Gifts of a Mutant of an earlier duel
    G().ops.forEach(l => l.forEach(o => set(o.id, { fresh: 1, ready: 1 }))); // nobody is missing because of an earlier duel
    set(x.att, x.put[0]);
    set(x.def, x.put[1]);
    const tok = x.put[0].tok;
    render(); // without the Group Activation of an earlier duel
    if (tok) need(x.att)[1].tok = {}; // tokens that act on activation are put on afterwards
    T.activate(x.att, 'Engage');
    if (tok) set(x.att, { tok });
    G().act.blz = 1; // the damage of a Blaze token is not part of the duel
    (x.acts || []).forEach(a => T.act(a));
    if (!/concealed/.test(x.weapon)) G().act.acts.push([x.mode === 'shoot' ? 'sht' : 'fgt', 1]); // the action that the attack belongs to
    if (x.mode === 'shoot') set(x.def, { order: x.c.conceal ? 'Conceal' : 'Engage' });
    const before = [T.op(x.att), T.op(x.def)],
      cp = G().cp.slice(),
      bulk = [];
    let hit = null;
    if (x.bulk.length) {
      T.aim(x);
      bulk.push(...(x.mode === 'fight' ? T.fightsNow(x.bulk) : T.shotsNow(x.bulk)));
    }
    if (x.hit) hit = T.hit(Object.assign({}, x, x.hit));
    return { before, cp: [cp, G().cp.slice()], bulk, hit, pend: (G().pend || []).map(asked) };
  };
  /* everything that the tracker shows about the state of one operative: overview of its effects, tokens and marks on its card */
  T.shown = id => {
    const [s, o] = need(id),
      c = infoContent('fx|' + s + '|' + o.id),
      e = document.createElement('div');
    e.innerHTML = c ? c.h : '';
    /* what is on, not the buttons to switch something on */
    $$('.fxa button:not(.on),.tkr button:not(.on)', e).forEach(b => b.remove());
    return (e.textContent + ' ' + tokBar(s, o).replace(/<svg.*?<\/svg>/g, '')).replace(/\s+/g, ' ');
  };
  /* the datacard of an operative in the game, with its Chapter Tactics and equipment */
  T.card = id => {
    const [s, o] = need(id),
      e = document.createElement('div');
    e.innerHTML = infoContent('xdc|' + s + '|' + o.id).h;
    return e.textContent;
  };
  /* the symbols beside the health bar in words */
  T.bar = id => {
    const e = document.createElement('div');
    e.innerHTML = tokBar(...need(id));
    return $$('button', e).map(b => b.title).join(', ');
  };
  /* ---------- what a player sees without tapping ---------- */
  /* every text, tooltip and label on the visible page, one entry per element */
  const onScreen = async () => {
    /* the tracker makes keywords tappable a moment after drawing */
    for (let i = 0; i < 3; i++) await new Promise(r => requestAnimationFrame(() => setTimeout(r, 15)));
    return $$('#score *,#step *,#side *')
      .filter(e => {
        if (!e.checkVisibility()) return false;
        const r = e.getBoundingClientRect();
        return r.width > 0 && r.height > 0 && r.right > 1 && r.left < innerWidth - 1;
      })
      .map(e => [...e.childNodes].filter(n => n.nodeType === 3).map(n => n.data.trim()).concat(e.getAttribute('title') || '', e.getAttribute('aria-label') || '').filter(Boolean).join(' | '))
      .filter(Boolean);
  };
  /* a phone shows either the game or one tool: both count, the tool is one tap on the bar at the bottom away */
  T.glance = async () => {
    const l = await onScreen();
    if (typeof showTool !== 'function' || !narrow()) return l;
    const was = TOOL;
    showTool(!was);
    const more = await onScreen();
    showTool(was);
    return l.concat(more);
  };
  /* every status that the tracker can store for an operative. on: 'own' = operatives of the team, 'foe' = enemy operatives of this team.
     New tokens and new reasons for APL −1 appear by themselves; single marks of an operative are listed in FLAG */
  const FLAG = { Mania: ['goremonger', 'mania'], Incentivise: ['sanctifiers', 'incv'], Optics: ['angel-of-death', 'optics'], 'Gore-Fuel': ['goremonger', 'gf'] };
  T.statuses = () =>
    Object.entries(TOKT)
      .flatMap(([team, l]) => l.filter(x => !x.get).map(x => ({ n: x.n, team: team === '*' ? '' : team, on: x.on, tok: x.k, op: x.op, lv: x.lv ? x.lv.length - 1 : 0 })))
      .concat(Object.keys(APE).map(k => ({ n: APE[k][0], team: '', on: 'own', apl: k })))
      .concat(Object.keys(FLAG).map(n => ({ n, team: FLAG[n][0], on: 'own', flag: 1 })));
  T.give = (id, x) => {
    const [s, o] = need(id);
    if (x.apl) return T.minus(id, x.apl);
    if (x.flag) o[FLAG[x.n][1]] = 1;
    else {
      const y = TOKT[x.team || '*'].find(z => z.k === x.tok),
        f = y.f; // some tokens have a field of their own
      if (y.wp) tokSet(s, o, y, 1); // counted with the uses of a weapon
      else if (f) o[f] = x.lv || 1;
      else o.tok = Object.assign(o.tok || {}, { [x.tok]: x.lv || 1 });
    }
    render();
  };
  /* names of the re-roll rules offered for the dice of a group ('a' attacker, 'd' defence dice, 'b' defender in a fight) */
  T.rerolls = (grp, i) => {
    handOpen();
    const b = i === undefined ? $$(`#p-dice [data-a=d-die][data-g=${grp}]`).find(e => !e.disabled) : document.querySelector(`#p-dice [data-a=d-die][data-g=${grp}][data-i="${i}"]`);
    if (!b || b.disabled) return [];
    b.click();
    const inf = document.getElementById('info'),
      kind = t => (/dice showing \d/.test(t) ? 'value' : /any|further/.test(t) ? 'any' : 'one'),
      l = $$('#info [data-a=d-rr]').map(e => [e.querySelector('b').textContent, kind(e.querySelector('.sm').textContent.split('.')[0]), e.dataset.k]);
    if (inf && !inf.hidden) inf.querySelector('.ix').click();
    return l;
  };
  T.reroll = (grp, i, k) => {
    press(`#p-dice [data-a=d-die][data-g=${grp}][data-i="${i}"]`);
    press(`#info [data-a=d-rr][data-k="${k}"]`);
    const r = D().res[grp];
    return r.map(x => [x.v, !!x.rr]);
  };
  /* the dice of a group now: [result, already re-rolled, automatically retained] */
  T.rolled = grp => (D().res && D().res[grp] ? D().res[grp].map(x => [x.v, !!x.rr, !!x.auto]) : []);
  /* re-rolls these dice with a rule. The choice of several dice at once came with v32; before, one tap = one re-roll.
     Returns '' or why it is not possible */
  T.rerollSet = (grp, idx, name) => {
    const rule = T.rerolls(grp, idx[0]).find(x => x[0].toLowerCase().includes(name.toLowerCase()));
    if (!rule) return 'not offered';
    const start = document.querySelector(`#p-dice [data-a=d-rrs][data-g=${grp}][data-k="${rule[2]}"]`);
    if (!start) {
      for (const i of idx) {
        if (T.rolled(grp)[i][1]) continue; // re-rolled together with another one
        if (!T.rerolls(grp, i).some(x => x[2] === rule[2])) return 'not offered for the next dice';
        T.reroll(grp, i, rule[2]);
      }
      return '';
    }
    start.click();
    const marked = () => $$(`#p-dice .die.sel[data-g=${grp}]`).map(e => +e.dataset.i),
      die = i => press(`#p-dice [data-a=d-die][data-g=${grp}][data-i="${i}"]`);
    /* one tap can mark several dice (all of one result): take the others off again */
    const less = () => marked().forEach(i => !idx.includes(i) && marked().includes(i) && die(i));
    less();
    for (const i of idx) if (!marked().includes(i)) die(i);
    less();
    if (marked().sort().join() !== idx.slice().sort().join()) {
      const l = marked().join();
      press('#p-dice [data-a=d-rrx]');
      return 'other dice are marked: ' + l;
    }
    press('#p-dice [data-a=d-rrgo]');
    return '';
  };
  T.atk = () => [atkOf('aw'), atkOf('dw')];
  /* the team markers that a player can place in the killzone now */
  /* the free action that this operative has given to another one (Canoptek Control, Interstitial Command) ends without an action */
  T.skipFree = id => {
    if (G().act && G().act.int && String(G().act.id) !== String(id)) {
      const b = $$('#step [data-a=order]').find(vis); // Network Counteract asks for the order first
      if (b && !$$('#step [data-a=endact]').some(vis)) b.click();
      press('#step [data-a=endact]');
    }
    /* an attack that belongs to the action (Assassinate) */
    for (let n = 0; n < 20 && G().act && G().act.atk && !G().act.atk.hand; n++) if (!T.next()) ($$('#step [data-a=d-fapply]').find(vis) || $$('#step [data-a=d-fend]').find(vis) || { click() {} }).click();
  };
  T.kills = s => kills(s); // incapacitated operatives of the opponent that count for the Kill Op of this side
  T.markers = s => tmkDefs(s).map(m => m.n);
  /* effects the tracker lists for an operative */
  T.effects = id => {
    const [s, o] = need(id);
    return { now: fxOwn(s, o).map(e => e.n), ploys: fxPloys(s, o).map(e => e.n) };
  };
  /* the equipment in the setup: every piece is ticked and unticked again; [name, did both work?] */
  T.equipTicks = i => {
    const p = S.cfg.p[i],
      box = k => $$('[data-f=eq]').find(e => e.dataset.k === k && +e.dataset.i === i),
      tick = k => {
        const e = box(k);
        if (e) e.click();
        return !!e && !!S.cfg.p[i].equip[k];
      };
    if (S.stab !== 'p' + i) {
      S.stab = 'p' + i;
      render();
    }
    return EQUIP.map(e => [e[0], e[1]])
      .concat(((TD[p.team] || {}).eq || []).map(e => ['f:' + e[0], e[0]]))
      .map(([k, n]) => {
        const was = !!p.equip[k],
          a = tick(k),
          b = tick(k);
        return [n, a === !was && b === was];
      });
  };
  /* every choice of every selection on the pages of the setup, or max of each; [what, does the setup show it?] */
  T.choices = (x, max) => {
    const L = [],
      all = () => $$('#setup select'),
      same = e => all().find(y => JSON.stringify(y.dataset) === JSON.stringify(e.dataset));
    for (const page of ['gen', 'p0', 'p1']) {
      const show = () => {
        T.setup(x);
        S.stab = page;
        render();
      };
      show();
      for (const e of all())
        for (const [i, o] of [...e.options].entries()) {
          if (i && e.options.length > max && rnd() * e.options.length > max) continue; // the first one is usually "nothing"
          show();
          const now = same(e);
          if (!now) continue;
          now.value = o.value;
          now.dispatchEvent(new Event('change', { bubbles: true }));
          const after = same(e); // a choice can lead to a setup without this selection, or without this choice
          if (/^(kz|nm|nv|mode|pack|mission)$/.test(e.dataset.f || e.dataset.nf || ''))
            try {
              K.build(true); // the tracker itself says nothing when the map cannot be built
            } catch (er) {
              L.push([`map of ${o.text}`, false, er.message]);
            }
          L.push([`${e.getAttribute('aria-label') || (e.closest('label') || e).firstChild.textContent.trim() || Object.values(e.dataset).join(' ')}: ${o.text}`, !after || after.value === o.value || ![...after.options].some(y => y.value === o.value)]);
        }
    }
    /* every map this mode offers can be chosen and built */
    T.setup(x);
    for (const [id, n] of mapSlots()) {
      S.cfg.layout = '';
      MAPTAB = id.split('-')[0];
      S.stab = 'gen';
      render();
      const e = $$('#setup [data-a=map]').find(y => y.dataset.v === id);
      if (e) e.click();
      try {
        K.build(true);
        L.push(['map ' + n, effLay() === id && !curLay().empty]);
      } catch (er) {
        L.push(['map ' + n, false, er.message]);
      }
    }
    return L;
  };
  T.info = k => {
    const c = infoContent(k);
    return c ? { t: c.t, s: c.s, h: c.h } : null;
  };
  /* opens one info box: what is wrong with it is added to L; returns its content as an element */
  const around = (x, m) => x.slice(Math.max(0, m.index - 60), m.index + 40).replace(/\s+/g, ' '),
    openBox = (k, name, L) => {
      let c = null;
      try {
        c = infoContent(k);
      } catch (e) {
        return void L.push(`${name}: ${e.message}`);
      }
      if (!c || !c.t || !c.h) return void L.push(`${name}: no text behind this button`);
      const e = document.createElement('div');
      e.innerHTML = c.h;
      e.title = c.t;
      const x = c.t + ' ' + e.textContent,
        m = bad.exec(x),
        w = german.exec(x);
      if (m) L.push(`${name}: the text contains "${m[0]}"`);
      if (w) L.push([`${name}: "${w[0]}" is German: ${around(x, w)}`, w[0]]);
      return e;
    };
  /* the info boxes of all names and terms that the tracker can link: ploys, abilities, equipment, ops of all packs, missions ... */
  T.linked = () => {
    glBuild();
    const L = [],
      k = [...new Set(Object.values(GLN).flat().map(x => x.k).concat(KW.map(kwKey)))];
    k.forEach(x => openBox(x, `box "${x}"`, L));
    return { n: k.length, keys: k, bad: L };
  };
  /* opens every info box that can be reached now, on all tabs (during the setup: on all pages of the setup), and the boxes inside them.
     known = boxes that were looked at before, only = look only at this tab.
     Returns the number of boxes, their keys, and those that do not open or show broken text */
  T.infos = (known, only) => {
    const tab = S.tab,
      page = S.stab,
      setup = S.view === 'setup',
      old = new Set(known || []),
      seen = {},
      L = [],
      look = (root, from) =>
        $$('[data-a=info]', root).forEach(b => {
          const k = b.dataset.k;
          /* a tab that is not open keeps its last content, for example a button for an operative of the game before */
          if (seen[k] || old.has(k) || b.closest('[hidden]')) return;
          seen[k] = 1;
          const e = openBox(k, `"${(b.getAttribute('aria-label') || b.textContent).trim().slice(0, 60)}" (${from})`, L);
          if (e) look(e, 'box ' + e.title);
        });
    (only ? [only] : setup ? ['gen', 'p0', 'p1'] : $$('[data-tab]').map(b => b.dataset.tab)).forEach(v => {
      if (setup) S.stab = v;
      else S.tab = v;
      render();
      const e = document.getElementById(setup ? 'setup' : 'side'),
        x = e.textContent,
        m = bad.exec(x),
        w = german.exec(x);
      if (m) L.push(`the page "${v}" contains "${m[0]}": ${around(x, m)}`);
      if (w) L.push([`the page "${v}" contains the German "${w[0]}": ${around(x, w)}`, w[0]]);
      look(setup ? e : document.body, v);
    });
    S.tab = tab;
    S.stab = page;
    render();
    return { n: Object.keys(seen).length, keys: Object.keys(seen), bad: L };
  };
  /* the fields that the stored data of every built-in team has */
  T.teamFields = () => Object.values(TD).map(t => Object.keys(t)).reduce((a, b) => a.filter(k => b.includes(k)));
  /* ---------- whole games with random taps on everything that is visible ---------- */
  /* checks that must hold after every tap; returns the broken ones as [kind, what] */
  T.rules = () => {
    const g0 = G(),
      L = [];
    if (!g0) return L;
    const n = nem();
    g0.ops.forEach((l, s) => l.forEach(o => {
      if (!(o.w >= 0 && o.w <= o.mw)) L.push(['wounds', `wounds outside 0 to ${o.mw}: ${o.w}`]);
      if (!!o.inc !== (o.w === 0) && !o.esc) L.push(['wounds', `${o.name} has ${o.w} wounds and is ${o.inc ? '' : 'not '}incapacitated; log: ${g0.log.slice(0, 3).join(' | ')}`]);
      if (!n && !o.nem) {
        const a = g0.act && g0.act.id === o.id ? g0.act : { s, acts: [] },
          v = frApl(a, o);
        if (Math.abs(v - o.apl) > 1) L.push(['apl', `APL changed by more than 1: ${o.apl} to ${v}`]);
      }
      const t = tplOf(s, o);
      if (t && t.mv && moveNow(s, o, t.mv) < Math.min(4, t.mv)) L.push(['move', 'Move below 4"']);
      if (o.gore != null && (o.gore < 0 || o.gore > 2)) L.push(['gore', 'Gore Tank level ' + o.gore]);
    }));
    g0.cp.forEach((v, s) => (v < 0 || !Number.isInteger(v)) && L.push(['cp', `CP of player ${s + 1}: ${v}`]));
    if (g0.act) {
      const o = g0.ops[g0.act.s].find(x => x.id === g0.act.id),
        ap = g0.act.acts.reduce((x, y) => x + y[1], 0);
      if (!o) L.push(['active', 'the active operative does not exist']);
      else {
        /* int = the free action that some incapacitated operatives are allowed before they are removed */
        if (o.inc && !g0.act.int && !(g0.pend || []).some(p => p.k === 'dkm')) L.push(['dead', 'the active operative is incapacitated, but its activation goes on']);
        if (!n && !g0.act.ca && ap > frApl(g0.act, o) + 1) L.push(['ap', `${ap}AP spent with APL ${frApl(g0.act, o)}`]);
      }
    }
    if (!pve() && !n) [0, 1].forEach(s => {
      const v = total(s);
      if (!(v >= 0 && v <= 40)) L.push(['vp', 'VP of player ' + (s + 1) + ': ' + v]);
      Object.values(opVP(s)).forEach(x => (x > 6 || x < 0) && L.push(['vp', 'more than 6VP from one op: ' + x]));
    });
    if (n) [0, 1].forEach(s => Number.isFinite(total(s)) || L.push(['late', `VP of player ${s + 1} in Turning Point ${g0.tp}: ${total(s)}`]));
    /* a broken word on the screen that comes from one of these two values: one cause, one finding */
    ['step', 'score', 'side'].forEach(id => {
      const e = document.getElementById(id),
        m = e && bad.exec(e.textContent),
        w = e && german.exec(e.textContent);
      if (w) L.push(['german', `"${w[0]}" is visible in ${id}`, w[0]]);
      if (m && !L.some(x => /^(gore|late)$/.test(x[0]))) L.push(['text', `"${m[0]}" is visible in ${id}: …${e.textContent.slice(Math.max(0, m.index - 40), m.index + 40).replace(/\s+/g, ' ')}`]);
    });
    g0.ops.forEach(l => l.forEach(o => o.inc && $$(`#step [data-a=act][data-id="${o.id}"],#step [data-a=ca][data-id="${o.id}"]`).some(vis) && L.push(['deadready', `${o.name} is incapacitated and can still be activated`])));
    return L;
  };
  /* the state of the game as text; without = leaves the log out, and an empty list of open questions is the same as none */
  const same = without => JSON.stringify(S.g, without ? (k, v) => (k === 'log' || (k === 'pend' && v && !v.length) ? undefined : v) : undefined);
  /* never tapped: what leaves the game, only opens a text or belongs to the setup */
  const NEVER = /^(start|resetall|resetall-go|newgame|rematch|tosetup|tut|tut-open|tut-demo|tut-setup|pickteam|rdel|radd|radt|padd|pdel|nadd|ndel|pveend|info|undo|redo|d-save|ck|ro-card)$/,
    /* corrections by hand: rarely */
    HAND = /^(vp|cp|w|kill|st|gore|ord|tok|f:ape|f:gore|unxeq|uneq|unploy|undoact|unact|n:mvp|n:vp|n:mv|n:pool|n:obj)$/,
    GO = /^(next|back|ss-done|ss-go|act|do|endact|ploy|pch|order|gb-pass|prim|setupwin|rollwin|setinit|ss-dz|passca|ca|f:ua|f:tg|f:sv|f:pend|f:blz.*|f:ora|d3|scout|n:.*)$/;
  const one = l => l[Math.floor(rnd() * l.length)],
    dice = a => one($$(`#p-dice [data-a=${a}]`).filter(vis));
  /* the taps of an attack of the active operative on an enemy: functions that return the next control (or null) */
  function attack(mode) {
    const shoot = mode === 'shoot',
      steps = [() => {
        const act = G().act,
          foes = act && act.s < 2 ? G().ops[1 - act.s].filter(o => !o.inc && !o.res && !o.esc) : [];
        if (!foes.length) return null;
        T.aim({ mode, att: act.id, def: one(foes).id });
        for (const side of shoot ? [0] : [0, 1]) {
          const w = T.weapons(side).filter(x => !x[1]);
          if (w.length) T.arm(side, one(w)[0]);
        }
        try {
          T.cond(shoot ? { cover: one(['none', 'light', 'heavy']), vantage: one([0, 0, 1, 2]), obscured: rnd() < 0.2 } : { assist: [one([0, 0, 1]), one([0, 0, 1])] });
        } catch (e) {
          if (!/field is fixed/.test(e.message)) throw e; // set by the tracker itself
        }
        return null;
      }, () => dice('d-roll')];
    const reroll = [() => (rnd() < 0.4 ? dice('d-die') : null), () => one($$('#info [data-a=d-rr]').filter(vis)) || document.querySelector('#info:not([hidden]) .ix')];
    steps.push(...reroll, ...reroll);
    if (shoot) steps.push(() => dice('d-hot'), () => (rnd() < 0.95 ? dice('d-apply') : null));
    else {
      const blow = () => {
        const b = dice('d-strike') && rnd() < 0.6 ? dice('d-strike') : dice('d-block') || dice('d-strike') || dice('d-fpick');
        if (b) steps.push(blow);
        return b || dice('d-fapply');
      };
      steps.push(() => dice('d-fstart'), () => dice('d-fpick'), blow);
    }
    return steps;
  }
  /* n random taps like players who try everything. After every tap: the rules above; now and then undo + redo and a cancelled activation */
  T.play = async n => {
    const out = { taps: 0, found: [], seen: {}, undo: 0, cancel: 0, attacks: 0 },
      trail = [],
      hit = (id, what, on) => {
        const k = id + what.replace(/\d+/g, '#');
        if (!out.found.some(f => f.k === k)) out.found.push({ k, id, what, on, how: trail.slice(-6), tp: G() && G().tp, step: G() && G().step });
      };
    let plan = [],
      count = {}, // activations of each operative in this Turning Point
      last = null;
    for (let i = 0; i < n; i++) {
      const g0 = G();
      if (!g0 || g0.over) break;
      const saved = (g0.pend || []).some(p => p.k === 'dkm'); // Medic! is asked before it is lost for good
      const inf = document.getElementById('info'),
        open = inf && !inf.hidden;
      let e = null;
      if (plan.length) {
        try {
          e = plan.shift()();
        } catch (er) {
          hit('error', 'attack: ' + er.message);
          plan = [];
        }
        if (!e) continue;
      } else if (open) e = inf.querySelector('.ix');
      /* the tracker lets a dead operative go on (a finding of its own): end it, so that only new causes are found after it. int = the free action that it is allowed */
      else if (g0.act && !saved && !g0.act.int && (g0.ops[g0.act.s].find(o => o.id === g0.act.id) || {}).inc) e = document.querySelector('#step [data-a=endact]');
      else {
        const setup = !document.getElementById('setup').hidden,
          l = (setup ? ['setup'] : ['step', 'side', 'score']).flatMap(r => $$('button,select,input', document.getElementById(r))).filter(x => vis(x) && x.type !== 'file' && !NEVER.test(x.dataset.a || '') && !(x.dataset.a === 'n:end' && g0.tp < 4) && !x.dataset.ex && !/^(team|mode|pack|kz|layout|nm|nv|mission)$/.test(x.dataset.f || '') && !x.dataset.ssk),
          hand = l.filter(x => HAND.test(x.dataset.a || '')),
          rest = l.filter(x => !HAND.test(x.dataset.a || '')),
          go = rest.filter(x => GO.test(x.dataset.a || '')),
          on = go.filter(x => /^(next|back|ss-done|ss-go|act|endact|gb-pass|passca|n:draw|n:skip|n:apply)$/.test(x.dataset.a)),
          blow = go.filter(x => x.dataset.a === 'do' && /^(sht|fgt)$/.test(x.dataset.k)),
          r = rnd();
        e = one(blow.length && rnd() < 0.3 ? blow : r < 0.04 && hand.length ? hand : r < 0.25 && on.length ? on : r < 0.8 && go.length ? go : rest.length ? rest : l);
      }
      if (!e) {
        hit('stuck', 'no control is left: ' + canAdvance());
        break;
      }
      const a = e.dataset.a || '',
        label = (e.tagName === 'SELECT' || e.tagName === 'INPUT' ? (e.dataset.df || e.dataset.f || e.dataset.g || e.type) + ' = ' : '') + (e.textContent || e.value || '').trim().replace(/\s+/g, ' ').slice(0, 40),
        before = same(),
        quiet = same(1),
        hist = S.hist.length,
        errs = window.__errs.length,
        key = e.dataset.k,
        id = e.dataset.id;
      trail.push(label);
      if (trail.length > 12) trail.shift();
      try {
        if (e.tagName === 'SELECT') {
          e.selectedIndex = Math.floor(rnd() * e.options.length);
          e.dispatchEvent(new Event('input', { bubbles: true }));
          e.dispatchEvent(new Event('change', { bubbles: true }));
        } else if (e.tagName === 'INPUT' && !/checkbox|radio/.test(e.type)) {
          e.value = e.type === 'number' ? String(1 + Math.floor(rnd() * 5)) : 'x';
          e.dispatchEvent(new Event('input', { bubbles: true }));
          e.dispatchEvent(new Event('change', { bubbles: true }));
        } else e.click();
      } catch (er) {
        hit('error', er.message);
      }
      out.taps++;
      if (window.__errs.length > errs) hit('error', window.__errs[window.__errs.length - 1]);
      T.rules().forEach(x => hit(...x));
      const g1 = G();
      if (!g1) break;
      out.seen[g1.tp + ' ' + g1.step] = 1;
      if (a) out.seen[a + (/^(do|f:ua|order)$/.test(a) ? ' ' + (key || e.dataset.v || '') : a === 'ploy' ? ' ' + label.replace(/\d.*/, '').trim() : '')] = 1;
      /* nobody is activated twice in a Turning Point (NEMESIS operatives and the Patriarch twice, Borewyrms any number of times) */
      if (last !== g1.tp) {
        last = g1.tp;
        count = {};
      }
      if (a === 'act' && g1.act && g1.act.id === id) {
        const o = g1.ops[g1.act.s].find(x => x.id === id);
        count[id] = (count[id] || 0) + 1;
        if (count[id] > (o.nem || o.tpl === 'bbpa' ? 2 : 1) && !o.fix) hit('twice', `${o.name} is activated ${count[id]} times in one Turning Point`);
        /* a cancelled activation leaves nothing behind */
        const c = document.querySelector('#step [data-a=unact]');
        if (vis(c) && rnd() < 0.25) {
          c.click();
          out.cancel++;
          count[id]--;
          if (same(1) !== quiet) hit('cancel', `after "Cancel activation" of ${o.name} the game is not what it was before: ${differ(quiet, same(1))}`, fields(quiet, same(1)));
        }
      } else if (a === 'st' || a === 'unact') count = {};
      /* undo gives back exactly the state before the tap, redo the state after it */
      else if (!g1.over && S.hist.length === hist + 1 && rnd() < 0.15) {
        const after = same();
        undo();
        if (same() !== before) hit(same(1) === quiet ? 'undolog' : 'undo', `after undo of "${label}": ${differ(before, same())}`, label);
        redo();
        if (same() !== after) hit('redo', `after undo and redo of "${label}": ${differ(after, same())}`);
        render();
        out.undo++;
      }
      if (a === 'do' && /^(sht|fgt)$/.test(key) && g1.act && rnd() < 0.85) {
        plan = attack(key === 'sht' ? 'shoot' : 'fight');
        out.attacks++;
      }
      if (i % 40 === 39) await new Promise(r => setTimeout(r));
    }
    const g2 = G();
    out.end = g2 ? { tp: g2.tp, step: g2.step, over: !!g2.over } : null;
    return out;
  };
  /* the parts of the game in which two states differ; open questions with their kind */
  const fields = (a, b) => {
    const [x, y] = [a, b].map(v => JSON.parse(v)),
      kinds = (l, but) => (l || []).filter(q => !(but || []).some(z => JSON.stringify(z) === JSON.stringify(q))).map(q => q.k);
    return [...new Set(Object.keys(x).concat(Object.keys(y)))]
      .filter(k => JSON.stringify(x[k]) !== JSON.stringify(y[k]))
      .map(k => (k === 'pend' ? 'question ' + [...new Set(kinds(y[k], x[k]).concat(kinds(x[k], y[k])))].join(', ') : k))
      .join(', ');
  };
  /* where two states differ */
  const differ = (a, b) => {
    let i = 0;
    while (i < a.length && a[i] === b[i]) i++;
    return `…${a.slice(Math.max(0, i - 50), i + 40)}… instead of …${b.slice(Math.max(0, i - 50), i + 40)}…`;
  };
  /* what is stored in the browser: is it the current game, and how large is it */
  T.stored = () => {
    const t = localStorage.getItem(SK) || '';
    return { same: t === JSON.stringify(S), size: t.length, undo: S.hist.length };
  };
  /* the page as text, to compare it before and after it is loaded again */
  T.screen = () => {
    const inf = document.getElementById('info');
    if (inf && !inf.hidden) inf.querySelector('.ix').click();
    /* what is only a view and not stored on purpose: the filter of the team list, the chooser of a marker that is not finished yet */
    if (typeof TFIL === 'object') TFIL.forEach(x => OPEN.delete('tf-' + x));
    if (typeof MCQ === 'object') MCQ = {};
    render();
    return ['step', 'score'].concat(S.tab === 'kz' ? [] : ['side']).map(i => document.getElementById(i).innerText.replace(/\s+/g, ' ')).join('\n');
  };
  /* every tap that changes the game has to leave an undo step. Watched in all parts of the test, reported at the end of each part (worker.cjs) */
  const undoless = new Map(),
    before = new WeakMap(),
    /* begin or leave a game, are an undo themselves, tick off a list, show or hide the secret Primary Op */
    FREE = /^(start|resetall|newgame|rematch|tosetup|tut|undo|redo|unact|ck$|peek$)/,
    withoutLog = () => {
      const l = S.g.log;
      S.g.log = 0;
      const s = JSON.stringify(S.g);
      S.g.log = l;
      return s;
    };
  for (const ty of ['click', 'input', 'change']) {
    document.addEventListener(ty, ev => void (S.g && S.view === 'game' && before.set(ev, [S.hist.length, withoutLog()])), true);
    window.addEventListener(ty, ev => {
      const [steps, old] = before.get(ev) || [],
        e = ev.target.closest('[data-a],[data-f],[data-df],[data-nf],[data-g]') || ev.target,
        name = e.dataset.a || e.dataset.f || e.dataset.df || e.dataset.nf || e.tagName;
      if (!old || !S.g || S.hist.length !== steps || FREE.test(name)) return;
      const now = withoutLog(),
        key = now !== old && [name, e.dataset.k, fields(old, now)].filter(Boolean).join(' ');
      if (key && !undoless.has(key)) undoless.set(key, `"${(e.textContent || e.value || name).trim().replace(/\s+/g, ' ').slice(0, 40)}" (${S.g.step}) changes the game, but undo does not take it back: ${differ(old, now)}`);
    });
  }
  T.undoless = () => [...undoless];
  /* takes back everything since mark(); returns [] = the state of then, or [kind of difference, difference] */
  let marked = null;
  T.mark = () => {
    marked = [same(), same(1), S.hist.length];
  };
  /* a field that several undo steps bring back stands at the end of the text, so the fields are compared in alphabetical order */
  const sorted = t => JSON.stringify(JSON.parse(t), (k, v) => (v && typeof v === 'object' && !Array.isArray(v) ? Object.fromEntries(Object.entries(v).sort()) : v));
  T.back = () => {
    while (S.hist.length > marked[2]) undo();
    render();
    const [all, quiet] = marked.map(x => typeof x === 'string' && sorted(x)),
      now = sorted(same()),
      still = sorted(same(1));
    return now === all ? [] : still === quiet ? ['undolog', differ(all, now)] : ['back', differ(quiet, still)];
  };
  window.KTS = T;
  return Object.keys(T);
}
/* eslint-enable no-undef */

/* o: {viewport, scale, mobile, layout: 1 = the test looks at sizes and positions, ktx: extra content in the format of EXTENDING.md, as if it stood in src/core/ktx.js} */
async function open(browser, file, o) {
  o = o || {};
  const page = await browser.newPage({ viewport: o.viewport || { width: 1200, height: 900 }, deviceScaleFactor: o.scale || 1, isMobile: !!o.mobile, hasTouch: !!o.mobile }),
    errors = [];
  await page.route(/^https?:/, r => r.abort());
  page.on('pageerror', e => errors.push(e.message));
  page.on('console', m => m.type() === 'warning' && !/GL Driver Message/.test(m.text()) && errors.push('console: ' + m.text()));
  await page.addInitScript(ktx => {
    window.__errs = [];
    window.addEventListener('error', e => window.__errs.push(e.message));
    if (ktx && location.search !== '?plain') window.KTX = ktx;
  }, o.ktx || null);
  const url = 'file://' + hooked(path.resolve(file));
  await page.goto(url);
  const missing = await page.evaluate(l => l.filter(n => {
    try {
      return window.__ev('typeof ' + n) === 'undefined';
    } catch (e) {
      return true;
    }
  }), NEEDS);
  if (missing.length) throw Error('stress test: the tracker no longer has ' + missing.join(', ') + '. Adapt tools/stress/app.cjs to the new names.');
  const lib = () => page.evaluate(s => window.__ev(s), `(${LIB})(${JSON.stringify({ layout: !!o.layout })})`);
  await lib();
  const run = (name, ...a) => page.evaluate(([n, l]) => window.KTS[n](...l), [name, a]);
  let loads = 0;
  const kept = []; // what the pages before a reload had collected
  /* closes and opens the tracker again, like a phone that needed the memory; plain = without the extra content (o.ktx) */
  const reload = async plain => {
    kept.push(...(await run('undoless')));
    await page.goto(url + (plain ? '?plain' : ''));
    await lib();
    await run('seed', 1000 + ++loads); // not the same random numbers again: they are also the ids of new operatives
  };
  return { page, errors, run, reload, close: () => page.close(), undoless: async () => kept.concat(await run('undoless')) };
}

module.exports = { open, NEEDS };

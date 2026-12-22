/* nemesis/flow: Nemesis game start, sequence, activation cards, reinforcements */
/* ---------- Spielstart ---------- */
function nStartGame() {
  const C = nC(),
    id = nmId(),
    M = NMIS[id];
  const base = s => {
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
      tok: {},
      gore: td && td.gore ? 1 : undefined,
    }));
  };
  const o0 = base(0);
  if (nemOn(0)) o0.push(nemOp(nemGet(0), false));
  if (id === 'arc1') {
    const a = fixOp('archivist', { arc: 1, apl: 5 });
    a.nem.player = true;
    o0.push(a);
  }
  let o1;
  if (ML(C.mode) === 'njo') {
    const cnt = {};
    o1 = C.nnpo.map(n => {
      const d = NPOD[n.k];
      cnt[n.k] = (cnt[n.k] || 0) + 1;
      return npoOp(n.k, n.b, n.name || d[1] + ' ' + cnt[n.k]);
    });
    if (nemOn(1)) o1.push(nemOp(nemGet(1), true));
  } else {
    o1 = base(1);
    if (nemOn(1)) o1.push(nemOp(nemGet(1), false));
  }
  const o2 = [];
  if (id === 'amb1' || id === 'amb2')
    o2.push(
      fixOp('ambull', { res: 1 }),
      fixOp('borewyrm', { res: 1, name: 'Borewyrm 1' }),
      fixOp('borewyrm', { res: 1, name: 'Borewyrm 2' }),
    );
  if (id === 'arc2') o2.push(fixOp('archivist', { res: 1 }));
  const eq = [0, 1].map(s => {
    const o = {},
      q = C.p[s].equip || {};
    if (s === 1 && ML(C.mode) === 'njo') return o;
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
  const dk = {};
  if (NDECK[id]) dk.main = nDeck(13);
  if (id === 'amb1' || id === 'amb2') {
    dk.third = nDeck(8);
    dk.intr = nDeck([9, 10, 11, 12, 13]);
  }
  if (id === 'arc2') dk.third = nDeck(13);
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
    ops: [o0, o1, o2],
    used: [{}, {}],
    pch: [{}, {}],
    eq,
    cards: [{}, {}],
    start: [o0.length, o1.length, o2.length],
    turn: 0,
    act: null,
    ck: {},
    log: [],
    over: false,
    result: null,
    nm: id,
    pool: ML(C.mode) === 'njo' ? Math.max(0, nBudget() - nPts()) : 0,
    dk,
    cur: null,
    rot: [0, 1],
    ri: 0,
    nvp: [Array(9).fill(0), Array(9).fill(0)],
    nve: [0, 0],
    mv: {
      sab: 0,
      sabTP: 0,
      sabPts: 0,
      edge: '',
      extr: false,
      mk: [1, 1],
      elim: 0,
      objN: C.nobj || 5,
      siph: [0, 0],
      bwm: [0, 0],
      neg: [0, 0],
      ic: [0, 0],
      left: 3,
      betr: false,
      bet: null,
      bm1: false,
      carry: false,
      ext: false,
      extR: null,
      end: false,
      res: null,
      order: null,
      role: C.nrole,
      roles: nRoles(id),
      strat: C.nst.slice(),
      gamTP: 0,
      intrTP: 0,
      intr: null,
    },
  };
  if (id === 'no4') {
    const r = nRoles(id);
    S.g.setupWin = r[0] === 'Advancing' ? 0 : 1;
  }
  S.hist = [];
  S.view = 'game';
  log('Game started: ' + M.pk + ' ' + M.nr + ' ' + M.n + ' · ' + tname(0) + ' vs ' + tname(1));
}
/* ---------- Ablauf ---------- */
function nEnter(st) {
  const G = g(),
    M = NMIS[G.nm];
  if (st === 'init') {
    if (njo() && G.nm !== 'amb1' && G.tp === 1) {
      G.init = 0;
      G.rollWin = 0;
      log('TP 1: You have the initiative');
    }
    if (G.nm === 'amb1') {
      G.mv.order = null;
      G.init = null;
    }
  }
  if (st === 'ready') {
    G.ops.forEach((L, s) =>
      L.forEach(o => {
        if (s === 2 && !o.inc && !o.res) o.st = 'R';
        if (o.esc) o.st = 'X';
        o.na = 0;
        o.apu = 0;
        o.mv = 0;
        if (s === 2) o.ca = false;
      }),
    );
    Object.entries(G.dk).forEach(([k, D]) => {
      if (k === 'intr') return;
      D.pile = nShuf(D.pile.concat(D.disc));
      D.disc = [];
    });
    G.mv.sabTP = 0;
    G.mv.siph = [0, 0];
    if (G.nm === 'arc2' && G.tp === 2) {
      const a = G.ops[2].find(o => o.fix === 'archivist');
      if (a && a.res) {
        a.res = 0;
        a.st = 'R';
        a.order = 'C';
        log('The Archivist appears at the centre of a random neutral killzone edge');
      }
    }
    if (G.nm === 'arc1' && G.tp === 5 && !G.mv.betr) {
      nBetray();
      log('TP 5: The Archivist betrays you automatically');
    }
  }
  if (st === 'fire') {
    G.cur = null;
    G.act = null;
    const i = G.init != null ? G.init : 0;
    if (G.nm === 'amb1') G.rot = (G.mv.order || [0, 1, 2]).slice();
    else {
      G.rot = [i, 1 - i];
      if (M.third) G.rot.push(2);
    }
    G.ri = 0;
    nAdvance(true);
  }
  if (st === 'end') {
    G.over = true;
  }
}
function nWillEnd() {
  const G = g(),
    M = NMIS[G.nm];
  if (G.mv.end) return true;
  if (M.tp) {
    if (G.tp < M.tp) return false;
    return !(M.ext && G.mv.ext);
  }
  return false;
}
function nNext() {
  const G = g(),
    M = NMIS[G.nm];
  if (G.step === 'endtp') {
    if (nWillEnd()) return ['End of the battle', 'Mission result'];
    return [
      'TP ' + (G.tp + 1) + ' · ' + (G.nm === 'amb1' ? 'Activation order' : 'Initiative'),
      G.nm === 'amb1' ? 'Each side rolls a D6' : njo() ? 'Roll-off against the NPOs' : 'Roll off for the initiative',
    ];
  }
  if (G.step === 'pre-deploy')
    return [
      'TP 1 · ' + (G.nm === 'amb1' ? 'Activation order' : 'Initiative'),
      njo() && G.nm !== 'amb1'
        ? 'You have the initiative in TP 1'
        : G.nm === 'amb1'
          ? 'Each side rolls a D6'
          : 'Roll off for the initiative',
    ];
  if (G.step === 'pre-setup') return ['Select operatives', njo() ? 'Kill team, NPO datacards, equipment' : 'Select in secret and reveal'];
  if (G.step === 'gambit') return ['Firefight', njo() ? 'You activate, the NPOs draw cards' : 'Alternate activating operatives'];
  return NEXTTXT[G.step];
}
function nCanAdv() {
  const G = g();
  if (G.step === 'pre-setup') return nvs() && G.setupWin == null ? 'Enter who has the initiative during the battle setup.' : '';
  if (G.step === 'init' && G.nm === 'amb1') return G.mv.order ? '' : 'Determine the order of the three sides.';
  if (G.step === 'fire') {
    if (G.act) return 'First finish the current activation.';
    if (G.cur) return 'First resolve the drawn card.';
    return nDone() ? '' : 'There are still operatives to activate.';
  }
  return null;
}
const gone = o => o.inc || o.esc;
function nAct(s) {
  const G = g(),
    L = G.ops[s];
  if (!L) return false;
  if (s === 1 && njo() && G.nm === 'amb1') return L.some(o => !gone(o) && o.st === 'R');
  return L.some(o => !gone(o) && (o.nem ? (o.na || 0) < 2 : o.st === 'R'));
}
const nDone = () => !nAct(0) && !nAct(1);
function nSlot(sl) {
  const G = g();
  if (nDone()) return null;
  if (sl === 2) return G.ops[2].some(o => !o.inc && !o.res) ? 'deck3' : null;
  if (sl === 1 && njo()) return G.nm === 'amb1' ? (ready(1).length ? 'pick' : null) : 'deck';
  if (nAct(sl)) return 'pick';
  const opp = sl === 0 ? 1 : 0;
  if (nAct(opp) && caOK(sl).length) return 'ca';
  return null;
}
function nAdvance(first) {
  const G = g();
  G.cur = null;
  const n = G.rot.length;
  for (let k = first ? 0 : 1; k <= n; k++) {
    const i = (G.ri + k) % n,
      t = nSlot(G.rot[i]);
    if (t) {
      G.ri = i;
      G.turn = G.rot[i];
      return;
    }
  }
  G.ri = -1;
  G.turn = null;
}
function nEndAct() {
  push();
  const G = g(),
    a = G.act,
    o = G.ops[a.s].find(x => x.id == a.id),
    ap = actAP();
  if (!a.ca) abEndAct(o);
  if (a.ca) o.ca = true;
  else if (o.nem) {
    o.na = (o.na || 0) + 1;
    if (o.nem.player) o.apu = (o.apu || 0) + ap;
    if (o.na >= 2) o.st = 'X';
  } else o.st = 'X';
  G.act = null;
  nAdvance();
}
function nNemNPO() {
  return g().ops[1].find(o => o.nem && !o.fix && !o.inc);
}
function nBetray() {
  const G = g(),
    i = G.ops[0].findIndex(o => o.arc);
  if (i < 0) return;
  const o = G.ops[0].splice(i, 1)[0];
  o.nem.player = false;
  o.beh = 'ARC';
  o.apl = 2;
  o.traitor = 1;
  G.ops[1].push(o);
  G.mv.betr = true;
  log('Betrayal: the Archivist becomes an NPO');
}
/* ---------- Karten ---------- */
function nTab(w) {
  const G = g();
  return w === 'third' ? (G.nm === 'arc2' ? NDECK.arc2 : NDECK.amb) : NDECK[G.nm];
}
function nDraw(w) {
  push();
  const G = g(),
    D = G.dk[w];
  if (!D) return;
  if (!D.pile.length) {
    D.pile = nShuf(D.pile.concat(D.disc));
    D.disc = [];
    log('Deck reshuffled');
  }
  const c = D.pile.shift();
  D.disc.push(c);
  const row = nTab(w).find(r => c >= r[0] && c <= r[1]);
  G.cur = { w, c, ty: row[2], v: row[3], ap: false, obj: null, bid: 1, bw: null };
  log((w === 'third' ? pname(2) : pname(1)) + ': card ' + c + ' drawn');
  const sab = G.nm === 'jo1' && G.mv.sabPts > 0 && w === 'main';
  if (G.cur.ty === 'rein' && !sab) nApply();
  if (G.cur.ty === 'nem' && G.nm === 'jo4' && G.cur.v === 3 && !sab) {
    const n = nNemNPO();
    if (n && (n.na || 0) >= 2) {
      G.pool += 1;
      G.cur.ap = true;
      log('The NEMESIS NPO has already activated twice: +1 point into the reinforcement pool');
    }
  }
}
function nApply() {
  const G = g(),
    c = G.cur;
  if (!c || c.ap) return;
  c.ap = true;
  if (c.ty === 'rein') {
    const n = G.nm === 'jo3' && G.mv.extr ? 2 : c.v;
    G.pool += n;
    log('+' + n + ' point' + (n > 1 ? 's' : '') + ' into the reinforcement pool (now ' + fpt(G.pool) + ')');
  }
}
const NCTXT = {
  npo: 'Activate one NPO (not a NEMESIS).',
  rein: v => v + ' point into the reinforcement pool, then set up reinforcements if there are enough points.',
  nem: v =>
    'Activate the NEMESIS NPO, during this activation with APL ' + v + '. No more than twice per TP, no more than 12" of movement per TP.',
  obj: "If your operatives control at least one objective marker: remove 1 point from the reinforcement pool. Otherwise add 1 point (don't set up reinforcements yet). Then activate one NPO (not a NEMESIS).",
  arc: v => 'Activate the Archivist NPO, APL ' + v + '. No more than twice per TP, no more than 9" of movement per TP.',
  bw: 'Borewyrm activation: activate a ready Borewyrm, otherwise an expended one.',
  rad: 'Rad-Maggot Outbreak: roll a D6 for each operative on the killzone floor (except the Ambull and Borewyrms). If the result is less than its Save stat, it suffers damage equal to half the result (rounding up).',
  pulse:
    'Energy Pulse: each operative within 6" of the Ambull (except the Ambull and Borewyrms) suffers D6 damage, rolled separately for each.',
  amb: v =>
    v === 3
      ? 'Enraged Ambull: activate with APL 3; it can perform two Fight actions. No more than twice per TP, no more than 12" per TP.'
      : 'Activate the Ambull, APL 2. No more than twice per TP, no more than 12" of movement per TP.',
  skip: 'This activation is skipped.',
  arcb: v => 'The Archivist would activate (APL ' + v + ', no more than twice and 12" per TP). First comes the negotiation.',
};
const nCtxt = c => {
  const t = NCTXT[c.ty];
  return typeof t === 'function' ? t(c.v) : t;
};
function nTabHtml(w) {
  return `<details class="sm"><summary>Card table</summary><table class="vp"><tbody>${nTab(w)
    .map(
      r =>
        `<tr><td>${r[0] === r[1] ? r[0] : r[0] + '–' + r[1]}</td><td style="text-align:left">${esc(nCtxt({ ty: r[2], v: r[3] }))}</td></tr>`,
    )
    .join('')}</tbody></table></details>`;
}
function nDeckHtml(w) {
  const G = g(),
    D = G.dk[w],
    c = G.cur,
    who = w === 'third' ? pname(2) : pname(1);
  let h = `<div class="box" style="border-color:${col(w === 'third' ? 2 : 1)}"><h3 style="color:${col(w === 'third' ? 2 : 1)}">${esc(who)}: NPO activation card${ib('nr|deck', 'Explain activation cards')}</h3>`;
  if (!c) {
    h += `<p class="sm">${D.pile.length} of ${D.pile.length + D.disc.length} cards left in the deck. Discarded: ${D.disc.length ? D.disc.join(', ') : 'none'}.</p><div class="row"><button class="pri" data-a="n:draw" data-v="${w}">Draw card</button></div>${nTabHtml(w)}<p class="hint">When the deck is empty, the tracker reshuffles all cards. It is always reshuffled in the Ready step.</p></div>`;
    return h;
  }
  h += `<div class="ncard"><b>${c.c}</b><span>${esc(nCtxt(c))}</span></div>`;
  const skip = l => `<button data-a="n:skip">${esc(l || 'Next: activation skipped')}</button>`;
  if (G.nm === 'jo1' && w === 'main' && G.mv.sabPts > 0 && !c.ap)
    h += `<div class="row"><button data-a="n:sab">Spend sabotage point: discard card (${G.mv.sabPts} left)</button></div>`;
  const npoList = () => {
    const L = G.ops[1].filter(o => !gone(o) && !o.nem && o.st === 'R');
    return L.length
      ? nThreatBox() + `<div class="olist">${L.map(o => nOpBtn(1, o, 'act')).join('')}</div>`
      : `<p class="hint">No ready NPO.</p><div class="row">${skip()}</div>`;
  };
  switch (c.ty) {
    case 'npo':
      h += npoList();
      break;
    case 'obj':
      if (c.obj == null)
        h += `<div class="row"><button data-a="n:obj" data-v="1">We control a marker: −1 point</button><button data-a="n:obj" data-v="0">None: +1 point</button></div>`;
      else h += npoList();
      break;
    case 'rein':
      if (!c.ap) h += `<div class="row"><button data-a="n:apply">Resolve: +${G.nm === 'jo3' && G.mv.extr ? 2 : c.v} point</button></div>`;
      else h += nReinHtml(true) + `<div class="row">${skip('Next: NPO turn over')}</div>`;
      break;
    case 'nem':
    case 'arc': {
      const o = c.ty === 'arc' ? G.ops[1].find(x => x.fix === 'archivist' && !x.inc) : nNemNPO();
      if (!o)
        h += `<p class="hint">${c.ty === 'arc' ? (G.mv.betr ? 'The Archivist is incapacitated.' : 'The Archivist is still your operative.') : 'There is no NEMESIS NPO.'}</p><div class="row">${skip()}</div>`;
      else if ((o.na || 0) >= 2)
        h += `<p class="hint">${esc(o.name)} has already activated twice this TP.${c.ap ? ' 1 point was added to the pool for this.' : ''}</p><div class="row">${skip()}</div>`;
      else h += `<div class="olist">${nOpBtn(1, o, 'n:nact', c.v)}</div>`;
      break;
    }
    case 'bw': {
      const L = G.ops[2].filter(o => o.fix === 'borewyrm' && !o.inc && !o.res);
      const R = L.filter(o => o.st === 'R');
      const use = R.length ? R : L;
      h += use.length
        ? `<div class="olist">${use.map(o => nOpBtn(2, o, 'act')).join('')}</div>${nMTP()}`
        : `<p class="hint">No Borewyrm in the killzone.</p><div class="row">${skip()}</div>`;
      break;
    }
    case 'amb': {
      const o = G.ops[2].find(x => x.fix === 'ambull' && !x.inc && !x.res);
      h += !o
        ? `<p class="hint">The Ambull is not in the killzone.</p><div class="row">${skip()}</div>`
        : (o.na || 0) >= 2
          ? `<p class="hint">The Ambull has already activated twice this TP.</p><div class="row">${skip()}</div>`
          : `<div class="olist">${nOpBtn(2, o, 'n:nact', c.v)}</div>${nMTP()}`;
      break;
    }
    case 'rad':
    case 'pulse':
    case 'skip':
      h += `<div class="row">${skip(c.ty === 'skip' ? 'Next' : 'Done: turn over')}</div>`;
      break;
    case 'arcb': {
      const o = G.ops[2].find(x => x.fix === 'archivist' && !x.inc && !x.res);
      if (!o || (o.na || 0) >= 2) {
        h += `<p class="hint">${o ? 'The Archivist has already activated twice this TP.' : 'The Archivist is not in the killzone.'}</p><div class="row">${skip()}</div>`;
        break;
      }
      h += `<p class="sm">Negotiation points: ${esc(pname(0))} ${G.mv.neg[0]}, ${esc(pname(1))} ${G.mv.neg[1]}. Both bid in secret (dice in hand), then reveal.</p>
  <div class="row"><span class="sm">Higher bid:</span><button data-a="n:bidn" data-d="-1" aria-label="less">−</button><b>${c.bid}</b><button data-a="n:bidn" data-d="1" aria-label="more">+</button></div>
  <div class="row">${[0, 1].map(s => `<button data-a="n:bid" data-s="${s}" ${G.mv.neg[s] < c.bid ? 'disabled' : ''}>${esc(pname(s))} bids more: controls him</button>`).join('')}<button data-a="n:bid" data-s="-1">No higher bid: NPO</button></div>
  <p class="hint">If he remains an NPO: the target is the closest player operative within his control range, otherwise the closest visible one with an infocore. He is then controlled by the opponent of the player the target belongs to. If nobody controls an infocore, the activation is skipped.</p><div class="row">${skip('Nobody controls an infocore: skipped')}</div>`;
      break;
    }
  }
  return h + '</div>';
}
function nMTP() {
  const id = g().nm;
  return id === 'amb2'
    ? `<p class="hint">Modified Threat Principle: the target is the closest visible player operative it can fight or move towards. In a tie, roll off. The opponent of the player the target belongs to controls it. With Reposition and Dash it moves towards the closest objective marker (Drawn to Energy).</p>`
    : '';
}
function nThreatBox() {
  return `<div class="box"><h3>Which NPO?${ib('nr|threat', 'Explain the threat principle')}</h3><ol class="flow"><li>One that can shoot or fight according to its behaviour and is the most threatening doing so (more likely to incapacitate one of your operatives or prevent your victory)</li><li>One that is not in cover from a player operative</li><li>One that is closer to a player operative</li></ol><p class="hint">If in doubt, the option that is worst for you, otherwise random.</p></div>`;
}
function nOpBtn(s, o, a, apl) {
  const nm = o.nem ? ` · Nemesis ${(o.na || 0) + 1}/2` : '';
  return `<button style="--c:${col(s)}" data-a="${a}" data-s="${s}" data-id="${o.id}"${apl ? ` data-v="${apl}"` : ''}><span>${esc(o.name)}</span><span class="sm mut">${o.w}/${o.mw} W${o.nem ? ' · Control ' + o.nem.ctl : ' · APL ' + o.apl}${o.beh ? ' · ' + behOf(o.beh).n : ''}${nm}${apl ? ' · APL ' + apl : ''}${o.st === 'X' && !o.nem ? ' · expended' : ''}</span></button>`;
}
/* ---------- Verstärkung ---------- */
function nReinHtml(inCard) {
  const G = g(),
    C = nC();
  const L = Object.entries(NPOD).filter(([k, d]) => d[0] === C.nalg);
  return `<div class="box"><h3>Reinforcement pool: ${fpt(G.pool)} points</h3><div class="row"><button data-a="n:pool" data-d="-1" aria-label="Pool minus 1">−1</button><button data-a="n:pool" data-d="1" aria-label="Pool plus 1">+1</button></div>
 <div class="acts" style="margin-top:6px">${L.map(([k, d]) => `<button data-a="n:rein" data-k="${k}" ${G.pool + 1e-9 < d[6] ? 'disabled' : ''}>+ ${esc(d[1])}<i>${fpt(d[6])} P</i></button>`).join('')}</div>
 <p class="hint">${esc(nReinWhere())} Tapping sets up the NPO ready with a Conceal order and deducts the points.</p></div>`;
}
function nReinWhere() {
  const G = g(),
    id = G.nm;
  if (id === 'jo4')
    return G.mv.role === 'off'
      ? 'NPOs are Defence: set up wholly within the base area, with the defence edge within their control range.'
      : 'NPOs are Offence: set up wholly within the offence drop zone.';
  if (id === 'arc1') return 'Set up wholly within NPO territory, not in the vault.';
  return 'Base touching the NPO killzone edge.';
}

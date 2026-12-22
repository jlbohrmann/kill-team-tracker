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
  log('Spiel gestartet: ' + M.pk + ' ' + M.nr + ' ' + M.n + ' · ' + tname(0) + ' gegen ' + tname(1));
}
/* ---------- Ablauf ---------- */
function nEnter(st) {
  const G = g(),
    M = NMIS[G.nm];
  if (st === 'init') {
    if (njo() && G.nm !== 'amb1' && G.tp === 1) {
      G.init = 0;
      G.rollWin = 0;
      log('TP 1: Ihr habt die Initiative');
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
        log('Der Archivist erscheint an der Mitte einer zufälligen neutralen Kante');
      }
    }
    if (G.nm === 'arc1' && G.tp === 5 && !G.mv.betr) {
      nBetray();
      log('TP 5: Der Archivist verrät euch automatisch');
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
    if (nWillEnd()) return ['Schlachtende', 'Ergebnis der Mission'];
    return [
      'TP ' + (G.tp + 1) + ' · ' + (G.nm === 'amb1' ? 'Reihenfolge' : 'Initiative'),
      G.nm === 'amb1' ? 'Jede Seite würfelt einen W6' : njo() ? 'Roll-off gegen die NPOs' : 'Roll-off um die Initiative',
    ];
  }
  if (G.step === 'pre-deploy')
    return [
      'TP 1 · ' + (G.nm === 'amb1' ? 'Reihenfolge' : 'Initiative'),
      njo() && G.nm !== 'amb1'
        ? 'In TP 1 habt ihr die Initiative'
        : G.nm === 'amb1'
          ? 'Jede Seite würfelt einen W6'
          : 'Roll-off um die Initiative',
    ];
  if (G.step === 'pre-setup')
    return ['Operatoren wählen', njo() ? 'Kill Team, NPO-Datenkarten, Ausrüstung' : 'Verdeckt wählen und aufdecken'];
  if (G.step === 'gambit') return ['Firefight', njo() ? 'Ihr aktiviert, die NPOs ziehen Karten' : 'Abwechselnd Operatoren aktivieren'];
  return NEXTTXT[G.step];
}
function nCanAdv() {
  const G = g();
  if (G.step === 'pre-setup') return nvs() && G.setupWin == null ? 'Tragt ein, wer beim Aufbau die Initiative hat.' : '';
  if (G.step === 'init' && G.nm === 'amb1') return G.mv.order ? '' : 'Legt die Reihenfolge der drei Seiten fest.';
  if (G.step === 'fire') {
    if (G.act) return 'Beende zuerst die laufende Aktivierung.';
    if (G.cur) return 'Handle zuerst die gezogene Karte ab.';
    return nDone() ? '' : 'Es sind noch Operatoren zu aktivieren.';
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
  log('Verrat: Der Archivist wird zum NPO');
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
    log('Deck neu gemischt');
  }
  const c = D.pile.shift();
  D.disc.push(c);
  const row = nTab(w).find(r => c >= r[0] && c <= r[1]);
  G.cur = { w, c, ty: row[2], v: row[3], ap: false, obj: null, bid: 1, bw: null };
  log((w === 'third' ? pname(2) : pname(1)) + ': Karte ' + c + ' gezogen');
  const sab = G.nm === 'jo1' && G.mv.sabPts > 0 && w === 'main';
  if (G.cur.ty === 'rein' && !sab) nApply();
  if (G.cur.ty === 'nem' && G.nm === 'jo4' && G.cur.v === 3 && !sab) {
    const n = nNemNPO();
    if (n && (n.na || 0) >= 2) {
      G.pool += 1;
      G.cur.ap = true;
      log('Der NEMESIS-NPO hat schon zweimal aktiviert: +1 Punkt in den Verstärkungspool');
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
    log('+' + n + ' Punkt' + (n > 1 ? 'e' : '') + ' in den Verstärkungspool (jetzt ' + fpt(G.pool) + ')');
  }
}
const NCTXT = {
  npo: 'Einen NPO aktivieren (keinen NEMESIS).',
  rein: v => v + ' Punkt in den Verstärkungspool, dann Verstärkung aufstellen, falls genug Punkte da sind.',
  nem: v => 'NEMESIS-NPO aktivieren, in dieser Aktivierung mit APL ' + v + '. Höchstens zweimal pro TP, höchstens 12" Bewegung pro TP.',
  obj: 'Kontrollieren eure Operatoren mindestens einen Ziel-Marker: 1 Punkt aus dem Verstärkungspool entfernen. Sonst 1 Punkt hinzufügen (noch keine Verstärkung aufstellen). Danach einen NPO aktivieren (keinen NEMESIS).',
  arc: v => 'Archivist-NPO aktivieren, APL ' + v + '. Höchstens zweimal pro TP, höchstens 9" Bewegung pro TP.',
  bw: 'Borewyrm-Aktivierung: einen bereiten Borewyrm aktivieren, sonst einen abgehandelten.',
  rad: 'Rad-Maggot Outbreak: Würfle für jeden Operator auf dem Killzone-Boden (außer Ambull und Borewyrms) einen W6. Ist das Ergebnis kleiner als sein Save-Wert, erleidet er Schaden in Höhe des halben Ergebnisses (aufgerundet).',
  pulse: 'Energy Pulse: Jeder Operator bis 6" vom Ambull (außer Ambull und Borewyrms) erleidet W6 Schaden, für jeden einzeln gewürfelt.',
  amb: v =>
    v === 3
      ? 'Wütender Ambull: aktivieren mit APL 3, er darf zwei Fight-Aktionen ausführen. Höchstens zweimal pro TP, höchstens 12" pro TP.'
      : 'Ambull aktivieren, APL 2. Höchstens zweimal pro TP, höchstens 12" Bewegung pro TP.',
  skip: 'Diese Aktivierung entfällt.',
  arcb: v => 'Der Archivist würde aktivieren (APL ' + v + ', höchstens zweimal und 12" pro TP). Erst wird verhandelt.',
};
const nCtxt = c => {
  const t = NCTXT[c.ty];
  return typeof t === 'function' ? t(c.v) : t;
};
function nTabHtml(w) {
  return `<details class="sm"><summary>Kartentabelle</summary><table class="vp"><tbody>${nTab(w)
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
  let h = `<div class="box" style="border-color:${col(w === 'third' ? 2 : 1)}"><h3 style="color:${col(w === 'third' ? 2 : 1)}">${esc(who)}: NPO-Aktivierungskarte${ib('nr|deck', 'Aktivierungskarten erklären')}</h3>`;
  if (!c) {
    h += `<p class="sm">Noch ${D.pile.length} von ${D.pile.length + D.disc.length} Karten im Deck. Abgeworfen: ${D.disc.length ? D.disc.join(', ') : 'keine'}.</p><div class="row"><button class="pri" data-a="n:draw" data-v="${w}">Karte ziehen</button></div>${nTabHtml(w)}<p class="hint">Ist das Deck leer, mischt der Tracker alle Karten neu. Im Ready-Schritt wird immer neu gemischt.</p></div>`;
    return h;
  }
  h += `<div class="ncard"><b>${c.c}</b><span>${esc(nCtxt(c))}</span></div>`;
  const skip = l => `<button data-a="n:skip">${esc(l || 'Weiter: Aktivierung entfällt')}</button>`;
  if (G.nm === 'jo1' && w === 'main' && G.mv.sabPts > 0 && !c.ap)
    h += `<div class="row"><button data-a="n:sab">Sabotagepunkt ausgeben: Karte abwerfen (${G.mv.sabPts} übrig)</button></div>`;
  const npoList = () => {
    const L = G.ops[1].filter(o => !gone(o) && !o.nem && o.st === 'R');
    return L.length
      ? nThreatBox() + `<div class="olist">${L.map(o => nOpBtn(1, o, 'act')).join('')}</div>`
      : `<p class="hint">Kein bereiter NPO.</p><div class="row">${skip()}</div>`;
  };
  switch (c.ty) {
    case 'npo':
      h += npoList();
      break;
    case 'obj':
      if (c.obj == null)
        h += `<div class="row"><button data-a="n:obj" data-v="1">Wir kontrollieren einen Marker: −1 Punkt</button><button data-a="n:obj" data-v="0">Keinen: +1 Punkt</button></div>`;
      else h += npoList();
      break;
    case 'rein':
      if (!c.ap) h += `<div class="row"><button data-a="n:apply">Abhandeln: +${G.nm === 'jo3' && G.mv.extr ? 2 : c.v} Punkt</button></div>`;
      else h += nReinHtml(true) + `<div class="row">${skip('Weiter: NPO-Zug beendet')}</div>`;
      break;
    case 'nem':
    case 'arc': {
      const o = c.ty === 'arc' ? G.ops[1].find(x => x.fix === 'archivist' && !x.inc) : nNemNPO();
      if (!o)
        h += `<p class="hint">${c.ty === 'arc' ? (G.mv.betr ? 'Der Archivist ist ausgeschaltet.' : 'Der Archivist ist noch euer Operator.') : 'Es gibt keinen NEMESIS-NPO.'}</p><div class="row">${skip()}</div>`;
      else if ((o.na || 0) >= 2)
        h += `<p class="hint">${esc(o.name)} hat in diesem TP schon zweimal aktiviert.${c.ap ? ' Dafür kam 1 Punkt in den Pool.' : ''}</p><div class="row">${skip()}</div>`;
      else h += `<div class="olist">${nOpBtn(1, o, 'n:nact', c.v)}</div>`;
      break;
    }
    case 'bw': {
      const L = G.ops[2].filter(o => o.fix === 'borewyrm' && !o.inc && !o.res);
      const R = L.filter(o => o.st === 'R');
      const use = R.length ? R : L;
      h += use.length
        ? `<div class="olist">${use.map(o => nOpBtn(2, o, 'act')).join('')}</div>${nMTP()}`
        : `<p class="hint">Kein Borewyrm in der Killzone.</p><div class="row">${skip()}</div>`;
      break;
    }
    case 'amb': {
      const o = G.ops[2].find(x => x.fix === 'ambull' && !x.inc && !x.res);
      h += !o
        ? `<p class="hint">Der Ambull ist nicht in der Killzone.</p><div class="row">${skip()}</div>`
        : (o.na || 0) >= 2
          ? `<p class="hint">Der Ambull hat in diesem TP schon zweimal aktiviert.</p><div class="row">${skip()}</div>`
          : `<div class="olist">${nOpBtn(2, o, 'n:nact', c.v)}</div>${nMTP()}`;
      break;
    }
    case 'rad':
    case 'pulse':
    case 'skip':
      h += `<div class="row">${skip(c.ty === 'skip' ? 'Weiter' : 'Erledigt: Zug beendet')}</div>`;
      break;
    case 'arcb': {
      const o = G.ops[2].find(x => x.fix === 'archivist' && !x.inc && !x.res);
      if (!o || (o.na || 0) >= 2) {
        h += `<p class="hint">${o ? 'Der Archivist hat in diesem TP schon zweimal aktiviert.' : 'Der Archivist ist nicht in der Killzone.'}</p><div class="row">${skip()}</div>`;
        break;
      }
      h += `<p class="sm">Verhandlungspunkte: ${esc(pname(0))} ${G.mv.neg[0]}, ${esc(pname(1))} ${G.mv.neg[1]}. Beide bieten verdeckt (Würfel in der Hand), dann aufdecken.</p>
  <div class="row"><span class="sm">Höheres Gebot:</span><button data-a="n:bidn" data-d="-1" aria-label="weniger">−</button><b>${c.bid}</b><button data-a="n:bidn" data-d="1" aria-label="mehr">+</button></div>
  <div class="row">${[0, 1].map(s => `<button data-a="n:bid" data-s="${s}" ${G.mv.neg[s] < c.bid ? 'disabled' : ''}>${esc(pname(s))} bietet mehr: steuert ihn</button>`).join('')}<button data-a="n:bid" data-s="-1">Kein höheres Gebot: NPO</button></div>
  <p class="hint">Bleibt er NPO: Ziel ist der nächste Spieler-Operator in seiner Kontrollreichweite, sonst der nächste sichtbare mit einem Infocore. Gesteuert wird er dann vom Gegner des Spielers, dem das Ziel gehört. Kontrolliert niemand einen Infocore, entfällt die Aktivierung.</p><div class="row">${skip('Niemand kontrolliert einen Infocore: entfällt')}</div>`;
      break;
    }
  }
  return h + '</div>';
}
function nMTP() {
  const id = g().nm;
  return id === 'amb2'
    ? `<p class="hint">Modified Threat Principle: Ziel ist der nächste sichtbare Spieler-Operator, den es bekämpfen oder ansteuern kann. Bei Gleichstand Roll-off. Es steuert der Gegner des Spielers, dem das Ziel gehört. Bei Reposition und Dash zieht es zum nächsten Ziel-Marker (Drawn to Energy).</p>`
    : '';
}
function nThreatBox() {
  return `<div class="box"><h3>Welcher NPO?${ib('nr|threat', 'Bedrohungsprinzip erklären')}</h3><ol class="flow"><li>Einer, der laut Verhalten schießen oder kämpfen kann und dabei am bedrohlichsten ist (schaltet eher einen eurer Operatoren aus oder verhindert eher euren Sieg)</li><li>Einer, der nicht in Deckung vor einem Spieler-Operator ist</li><li>Einer, der näher an einem Spieler-Operator ist</li></ol><p class="hint">Im Zweifel die Option, die für euch am schlechtesten ist, sonst zufällig.</p></div>`;
}
function nOpBtn(s, o, a, apl) {
  const nm = o.nem ? ` · Nemesis ${(o.na || 0) + 1}/2` : '';
  return `<button style="--c:${col(s)}" data-a="${a}" data-s="${s}" data-id="${o.id}"${apl ? ` data-v="${apl}"` : ''}><span>${esc(o.name)}</span><span class="sm mut">${o.w}/${o.mw} W${o.nem ? ' · Control ' + o.nem.ctl : ' · APL ' + o.apl}${o.beh ? ' · ' + behOf(o.beh).n : ''}${nm}${apl ? ' · APL ' + apl : ''}${o.st === 'X' && !o.nem ? ' · abgehandelt' : ''}</span></button>`;
}
/* ---------- Verstärkung ---------- */
function nReinHtml(inCard) {
  const G = g(),
    C = nC();
  const L = Object.entries(NPOD).filter(([k, d]) => d[0] === C.nalg);
  return `<div class="box"><h3>Verstärkungspool: ${fpt(G.pool)} Punkte</h3><div class="row"><button data-a="n:pool" data-d="-1" aria-label="Pool minus 1">−1</button><button data-a="n:pool" data-d="1" aria-label="Pool plus 1">+1</button></div>
 <div class="acts" style="margin-top:6px">${L.map(([k, d]) => `<button data-a="n:rein" data-k="${k}" ${G.pool + 1e-9 < d[6] ? 'disabled' : ''}>+ ${esc(d[1])}<i>${fpt(d[6])} P</i></button>`).join('')}</div>
 <p class="hint">${esc(nReinWhere())} Antippen stellt den NPO bereit mit Conceal-Order auf und zieht die Punkte ab.</p></div>`;
}
function nReinWhere() {
  const G = g(),
    id = G.nm;
  if (id === 'jo4')
    return G.mv.role === 'off'
      ? 'NPOs sind Defence: ganz im Base-Bereich aufstellen, die Defence-Kante in ihrer Kontrollreichweite.'
      : 'NPOs sind Offence: ganz in der Offence-Drop-Zone aufstellen.';
  if (id === 'arc1') return 'Ganz im NPO-Gebiet aufstellen, nicht im Tresor.';
  return 'Base an der NPO-Killzone-Kante.';
}

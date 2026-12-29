/* core/rolls: Roll-offs (roll in the app or tap the winner), D3 rolls and quick rolls */
/* ---------- roll-off between the two sides: G.ro = {d: [value, value], n: number of ties rolled again} ---------- */
const roCards = s => {
  const G = g();
  if (!PK().cards || G.step !== 'init' || (s === 1 && pve())) return [];
  return Object.keys(G.cards[s]).filter(k => !G.cards[s][k] && k !== 'c' + G.tp);
};
/* who wins a tie: null = roll again */
function roTie() {
  const G = g();
  if (G.step !== 'init' || (pve() && G.tp === 1)) return null;
  return 1 - (G.prevInit != null ? G.prevInit : G.setupWin || 0);
}
/* initiative cards after the roll: G.ro.c = {t: player to act, p: passes in succession}; null = no roll or everybody has passed */
const roTurn = () => {
  const G = g();
  return (G.step === 'init' && G.ro && G.ro.c) || null;
};
/* who is ahead: {w: player, tie} */
function roLead() {
  const [a, b] = g().ro.d;
  return a === b ? { w: roTie(), tie: true } : { w: a > b ? 0 : 1, tie: false };
}
/* players without a card pass by themselves; after two passes in succession the result is final */
function roCardsGo() {
  const G = g(),
    c = G.ro.c;
  while (c.p < 2 && !roCards(c.t).length) {
    c.p++;
    c.t = 1 - c.t;
  }
  if (c.p < 2) return;
  G.ro.c = null;
  const L = roLead();
  setRollWin(L.w, L.tie);
}
function roPass() {
  const c = roTurn();
  if (!c) return;
  log(pname(c.t) + ' plays no initiative card');
  c.p++;
  c.t = 1 - c.t;
  roCardsGo();
}
function rollOffHtml() {
  const G = g(),
    d = (G.ro && G.ro.d) || [null, null],
    done = d[0] != null && d[1] != null,
    c = roTurn(),
    init = G.step === 'init';
  let h = c ? '' : `<div class="ro"><button class="pri" data-a="ro-roll">🎲 Roll off</button></div>`;
  if (done && d[0] === d[1]) h += `<p class="sm"><b>Tie, ${d[0]} to ${d[1]}.</b> ${roTie() == null ? 'Roll again.' : esc(pname(roTie())) + (c ? ' would win the tie.' : ' wins the tie.')}</p>`;
  else if (done) h += `<p class="sm"><b style="color:${col(d[0] > d[1] ? 0 : 1)}">${esc(pname(d[0] > d[1] ? 0 : 1))}</b> ${c ? 'is ahead' : 'wins the roll-off'}, ${Math.max(...d)} to ${Math.min(...d)}.${G.ro.n ? ' Ties rolled again: ' + G.ro.n + '.' : ''}</p>`;
  if (c)
    return (
      h +
      iniRr() +
      `<h4 class="ask">${askBy(c.t)}: play an initiative card or pass?</h4><div class="acts">${roCards(c.t)
        .map(k =>
          k === 'rr'
            ? `<button data-a="ro-card" data-s="${c.t}" data-k="rr">Re-roll</button>`
            : [1, -1].map(q => `<button data-a="ro-card" data-s="${c.t}" data-k="${k}" data-v="${q * +k[1]}">${q > 0 ? '+' : '−'}${k[1]}</button>`).join(''),
        )
        .join('')}<button class="pri" data-a="ro-pass">Pass</button></div><p class="hint">You alternate until both pass in succession. Team rules for the roll-off come before the cards.</p>`
    );
  h += iniRr();
  return h + (done ? '' : `<p class="hint">With real dice: ${PK().cards && init ? 'roll, play your initiative cards in turn, then ' : ''}tap the winner below.</p>`);
}
/* roll-off with real dice: the cards that were played are ticked afterwards */
function roUsedHtml() {
  const G = g();
  if (G.ro || G.rollWin == null) return '';
  const l = [0, 1].filter(s => PK().cards && !(s === 1 && pve()) && Object.keys(G.cards[s]).some(k => k !== 'c' + G.tp));
  return l.length
    ? `<p class="sm">Initiative cards you played: tap them.</p>${l
        .map(
          s =>
            `<div class="row" style="margin:4px 0"><b class="sm" style="color:${col(s)}">${esc(pname(s))}</b>${Object.keys(G.cards[s])
              .filter(k => k !== 'c' + G.tp)
              .map(k => `<button class="mini ${G.cards[s][k] ? 'on' : ''}" data-a="card" data-s="${s}" data-k="${k}">${k === 'rr' ? 'Re-roll' : '±' + k[1]}${G.cards[s][k] ? ' used' : ''}</button>`)
              .join('')}</div>`,
        )
        .join('')}`
    : '';
}
function setSetupWin(w) {
  const G = g();
  G.setupWin = w;
  G.init = w;
  delete G.dzo;
  if (PK().cards) {
    G.cards = [{}, {}];
    if (w != null) G.cards[1 - w].rr = false;
  }
  if (w != null)
    log(pname(w) + ' has the initiative during the battle setup' + (PK().cards ? ', ' + pname(1 - w) + ' gains the Re-roll card' : ''));
}
function setRollWin(w, tie) {
  const G = g(),
    c = PK().cards && !pve() && G.tp < 4;
  if (w === G.rollWin && !!tie === !!G.rollTie) return;
  if (c && G.rollWin != null) delete G.cards[1 - G.rollWin]['c' + G.tp];
  G.rollWin = w;
  G.init = pve() && w === 1 ? 1 : null; // the winner decides, NPOs always take it
  G.rollTie = !!tie;
  if (w == null) return;
  if (c) giveCard(1 - w);
  log(
    pve() && w === 1 ? pname(w) + ' has the initiative' : tie ? 'Roll-off tie: ' + pname(w) + (PK().cards ? ' wins' : ' decides') : pname(w) + ' wins the roll-off',
  );
}
function roApply() {
  const G = g(),
    [a, b] = G.ro.d;
  if (a == null || b == null) return;
  const L = roLead();
  /* battle setup: the winner still has to decide */
  if (G.step === 'pre-setup') {
    setSetupWin(null);
    G.ro.w = L.w;
    return;
  }
  if (L.w == null) return;
  if (!PK().cards || pve()) return setRollWin(L.w, L.tie);
  if (G.rollWin != null) setRollWin(null);
  G.ro.c = { t: 1 - L.w, p: 0 };
  roCardsGo();
}
function roRoll() {
  const G = g();
  let a,
    b,
    n = 0;
  do {
    a = d6();
    b = d6();
  } while (a === b && roTie() == null && ++n);
  G.ro = { d: [a, b], n };
  log('Roll-off: ' + pname(0) + ' ' + a + ', ' + pname(1) + ' ' + b + (n ? ' (ties rolled again: ' + n + ')' : ''));
  roApply();
}
/* ---------- D3: a button instead of an automatic roll; the result of a real dice can be tapped as well. o.n = number of dice, o.d = 6 for a D6 ---------- */
const d3 = () => Math.ceil(d6() / 2);
function d3Html(lab, k, o) {
  o = o || {};
  const n = o.n || 1,
    d = o.d || 3;
  return `<div class="d3b"><span class="sm">${lab}</span><button class="pri" data-a="d3" data-k="${esc(k)}" ${o.dis ? 'disabled' : ''}>🎲 Roll ${n > 1 ? n : ''}D${d}</button><span class="sm mut">or real dice:</span>${Array.from(
    { length: (d - 1) * n + 1 },
    (_, i) => i + n,
  )
    .map(v => `<button class="mini" data-a="d3" data-k="${esc(k)}" data-v="${v}" ${o.dis ? 'disabled' : ''}>${v}</button>`)
    .join('')}</div>`;
}
/* rolls an activation is waiting for: a.d3s = [{k, lab, n, d, s, id}], d: 6 = D6 */
const d3Act = a => (a.d3s || []).map((x, i) => d3Html(esc(x.lab), 'act|' + i, { n: x.n, d: x.d })).join('');
function d3Add(a, x) {
  a.d3s = (a.d3s || []).concat(x);
}
function onD3(k, v) {
  const G = g(),
    p = k.split('|'),
    a = G.act,
    q = p[0] === 'act' && a && a.d3s ? a.d3s[+p[1]] : null,
    hp = p[0] === 'harm' ? (G.pend || [])[+p[1]] : null,
    n = (q && q.n) || (hp && harmDn(hp)) || 1;
  let r = +v || 0;
  if (!r && p[0] === 'syn') r = d6();
  if (!r) for (let i = 0; i < n; i++) r += (hp && HARM[hp.h].d === 6) || (q && q.d === 6) ? d6() : d3();
  push();
  if (p[0] === 'crit') {
    S.cfg.crit = PK().crit[r - 1][0];
    log('Crit Op rolled: D3 = ' + r + ', ' + S.cfg.crit);
  } else if (p[0] === 'syn') rvSynapse(+p[1], r);
  else if (p[0] === 'gam') nGam(r);
  else if (p[0] === 'heal') nHeal(p[1], r);
  else if (p[0] === 'blaze' && a) {
    const o = G.ops[a.s].find(x => x.id == a.id);
    a.blz = r;
    o.w = abMir(o, o.w - r);
    log(o.name + ' suffers ' + r + ' damage from Blaze');
    if (!o.w) {
      o.inc = true;
      log(o.name + ' incapacitated');
    }
  } else if (hp && hp.c) harmHit(hp, +p[1], r);
  else if (q) {
    const o = G.ops[a.s].find(x => x.id == a.id);
    a.d3s.splice(+p[1], 1);
    if (tmD3(a, o, q, r)) return;
    if (q.k === 'rej') {
      const w0 = o.w;
      o.w = Math.min(o.mw, o.w + r + 1);
      a.sgvl = 'Rejuvenate: D3+1 = ' + (r + 1) + ', ' + (o.w - w0) + ' wounds regained';
      log(o.name + ': ' + a.sgvl);
    } else if (q.k === 'lac') {
      hurt(o, r, 'Lacerate Flesh');
      if (!o.inc) {
        log(o.name + ': ' + (a.acts.map(y => y[2]).join(', ') || 'no action'));
        endAct();
      }
    } else if (q.k === 'med') {
      const x = G.ops[q.s].find(y => y.id == q.id),
        w0 = x.w;
      x.w = Math.min(x.mw, x.w + r);
      a.uaM = `2D3 = ${r}: ${x.name} regains ${x.w - w0} lost wounds`;
      log(a.uaM);
    }
  }
}
/* the active operative is incapacitated during its own activation */
function actGone() {
  const G = g(),
    s = G.act.s;
  const a = G.act;
  if (a.atk) atkEnd();
  if (a.amb) return rvAmbEnd();
  if (pairOf(a)) return pairEnd();
  if (!G.act.ca) smkTick();
  G.act = null;
  if (nem()) nAdvance();
  else G.turn = a.nx != null ? s : 1 - s;
}
/* ---------- quick rolls such as D3+3 for mines ---------- */
const rollBtn = (x, lab) => `<button class="mini" data-a="qr" data-x="${x}" data-n="${esc(lab || '')}">🎲 ${x}</button>`;
function quickRoll(x, lab) {
  const m = /^(\d*)D([36])(?:\+(\d+))?$/.exec(x);
  if (!m) return;
  const l = Array.from({ length: +m[1] || 1 }, () => (m[2] === '3' ? d3() : d6())),
    r = sum(l) + (+m[3] || 0),
    t = (lab ? lab + ': ' : '') + x + ' = ' + r + (l.length > 1 || m[3] ? ' (' + l.join(' + ') + (m[3] ? ' + ' + m[3] : '') + ')' : '');
  if (g() && S.view === 'game') {
    push();
    log(t);
  }
  D().q = t;
  toast(t);
}

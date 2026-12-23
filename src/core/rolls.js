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
function rollOffHtml() {
  const G = g(),
    d = (G.ro && G.ro.d) || [null, null],
    done = d[0] != null && d[1] != null;
  let h = `<div class="ro"><button class="pri" data-a="ro-roll">🎲 Roll off</button></div>`;
  if (done && d[0] === d[1]) h += `<p class="sm"><b>Tie, ${d[0]} to ${d[1]}.</b> ${roTie() == null ? 'Roll again.' : esc(pname(roTie())) + ' wins the tie.'}</p>`;
  else if (done) h += `<p class="sm"><b style="color:${col(d[0] > d[1] ? 0 : 1)}">${esc(pname(d[0] > d[1] ? 0 : 1))}</b> wins the roll-off, ${Math.max(...d)} to ${Math.min(...d)}.${G.ro.n ? ' Ties rolled again: ' + G.ro.n + '.' : ''}</p>`;
  if (done && PK().cards && G.step === 'init') {
    const lose = d[0] === d[1] ? 1 - roTie() : d[0] < d[1] ? 0 : 1;
    const cards = [lose, 1 - lose].filter(s => roCards(s).length);
    if (cards.length)
      h += `<p class="hint">Initiative cards: alternate playing one or passing, starting with ${esc(pname(lose))}, until both pass in succession.</p>${cards
        .map(
          s =>
            `<div class="row" style="margin:4px 0"><b class="sm" style="color:${col(s)}">${esc(pname(s))}</b>${roCards(s)
              .map(k =>
                k === 'rr'
                  ? `<button class="mini" data-a="ro-card" data-s="${s}" data-k="rr">Re-roll</button>`
                  : [1, -1]
                      .map(q => `<button class="mini" data-a="ro-card" data-s="${s}" data-k="${k}" data-v="${q * +k[1]}">${q > 0 ? '+' : '−'}${k[1]}</button>`)
                      .join(''),
              )
              .join('')}</div>`,
        )
        .join('')}`;
  }
  return h + `<p class="hint">With real dice: tap the winner below.${PK().cards && G.step === 'init' && !done ? ' Mark initiative cards you used in the score area at the top.' : ''}</p>`;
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
  G.init = w;
  G.rollTie = !!tie;
  if (w == null) return;
  if (c) giveCard(1 - w);
  log(
    pve() ? pname(w) + ' has the initiative' : tie ? 'Roll-off tie: ' + pname(w) + (PK().cards ? ' wins' : ' decides') : pname(w) + ' wins the roll-off',
  );
}
function roApply() {
  const G = g(),
    [a, b] = G.ro.d,
    set = (w, t) => (G.step === 'pre-setup' ? setSetupWin(w) : setRollWin(w, t));
  if (a == null || b == null) return;
  if (a !== b) set(a > b ? 0 : 1);
  else set(roTie(), roTie() != null);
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
/* ---------- D3: a button instead of an automatic roll; the result of a real dice can be tapped as well ---------- */
const d3 = () => Math.ceil(d6() / 2);
function d3Html(lab, k, o) {
  o = o || {};
  const n = o.n || 1;
  return `<div class="d3b"><span class="sm">${lab}</span><button class="pri" data-a="d3" data-k="${esc(k)}" ${o.dis ? 'disabled' : ''}>🎲 Roll ${n > 1 ? n : ''}D3</button><span class="sm mut">or real dice:</span>${Array.from(
    { length: 2 * n + 1 },
    (_, i) => i + n,
  )
    .map(v => `<button class="mini" data-a="d3" data-k="${esc(k)}" data-v="${v}" ${o.dis ? 'disabled' : ''}>${v}</button>`)
    .join('')}</div>`;
}
/* rolls an activation is waiting for: a.d3s = [{k, lab, n, s, id}] */
const d3Act = a => (a.d3s || []).map((x, i) => d3Html(esc(x.lab), 'act|' + i, { n: x.n })).join('');
function d3Add(a, x) {
  a.d3s = (a.d3s || []).concat(x);
}
function onD3(k, v) {
  const G = g(),
    p = k.split('|'),
    a = G.act,
    q = p[0] === 'act' && a && a.d3s ? a.d3s[+p[1]] : null,
    n = (q && q.n) || 1;
  let r = +v || 0;
  if (!r) for (let i = 0; i < n; i++) r += d3();
  push();
  if (p[0] === 'crit') {
    S.cfg.crit = PK().crit[r - 1][0];
    log('Crit Op rolled: D3 = ' + r + ', ' + S.cfg.crit);
  } else if (p[0] === 'gam') nGam(r);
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
  } else if (p[0] === 'pend' && G.pend[+p[1]]) {
    const q0 = G.pend.splice(+p[1], 1)[0],
      x = G.ops[1 - q0.s].find(y => y.id == q0.d3.id);
    if (x) hurt(x, r + (q0.lv || 0), q0.n);
  } else if (q) {
    const o = G.ops[a.s].find(x => x.id == a.id);
    if (q.k !== 'fla') a.d3s.splice(+p[1], 1);
    if (q.k === 'fla') {
      a.fla = (a.fla || []).concat(r);
      log(o.name + ': Flail, D3+2 = ' + (r + 2) + ' damage');
    } else if (q.k === 'rej') {
      const w0 = o.w;
      o.w = Math.min(o.mw, o.w + r + 1);
      a.sgvl = 'Rejuvenate: D3+1 = ' + (r + 1) + ', ' + (o.w - w0) + ' wounds regained';
      log(o.name + ': ' + a.sgvl);
    } else if (q.k === 'rak') {
      a.sgvl = 'Rake: D3 = ' + r + ' damage to one enemy operative within control range';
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
  if (G.act.atk) atkEnd();
  if (!G.act.ca) smkTick();
  G.act = null;
  if (nem()) nAdvance();
  else G.turn = 1 - s;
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

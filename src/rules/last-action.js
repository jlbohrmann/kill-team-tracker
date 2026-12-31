/* rules/last-action: The free action of an operative that was just incapacitated, before it is removed from the killzone */
/* Rules that allow it, by their name:
     team   the kill team that has the rule
     by     (s, o) => the operative whose rule it is (its token tok says "used"); an operative counts as visible to and within range of itself
     if     (s, o) => what the tracker knows about the condition
     no     actions that are excluded; fgt also means everything that is treated as a Fight action
     only   the only actions that are allowed;   live: the operative was not incapacitated by it, so it stays in play afterwards (rules started with tmFree) and keeps its order;   ord: its order can change all the same
     t      (o, by) => the condition that the players have to check
   The action is a G.act of its own that interrupts what is going on:
     int = {n: name of the rule, act, dice, pend: activation, dice helper and open questions that were interrupted}
   It is no activation, like a counteraction (ca is set, too), but without the limits of a counteraction (1AP, 2" of movement).
   Core Rules: only one free action; the operative has 0 wounds left, so it is injured. Actions that it has already performed in its own
   activation are entered first (0AP) and cannot be repeated. */
const LASTACT = {};
/* the active operative is an incapacitated one that performs its free action */
const isLast = o => !!(g() && g().act && g().act.int && actOp() === o);
/* cost c of an action: a free one costs nothing, but counts as 1 so that there is only one */
const apOf = (a, c) => (a.int ? 1 : c);
const apLab = (a, c) => (a.int ? 'free' : c + 'AP');
/* asks the player of an operative that was just incapacitated (incScan) */
function lastScan(s, o) {
  if (!isTeamOp(o)) return;
  Object.entries(LASTACT).forEach(([n, L]) => {
    if (L.ploy) return;
    const by = isT(s, L.team) && L.if(s, o) && L.by(s, o);
    if (!by) return;
    const own = lastOwn(s, o),
      t = L.t(o, by);
    abPend('last', s, n, `${n}: ${o.name} is incapacitated. ${t || 'It'} can perform one free action (${lastNo(L)}) before it is removed, and its order can change.`, { op: o.id, by: by.id, own });
  });
}
/* what it has already performed in its own activation */
const lastOwn = (s, o) => {
  const a = g().act;
  return a && a.s === s && a.id == o.id ? a.acts.map(x => [x[0], 0, x[2], 1, x[4], 0, x[6]]) : [];
};
const lastAct = k => (k === 'op' ? 'mission action' : /^ua:/.test(k) ? (Object.values(UACT).flat().find(x => 'ua:' + x[0] === k) || [0, (UAX[k.slice(3)] || {}).n || k])[1] : ACTN[k] || k);
const lastNo = L => L.only ? L.only.map(lastAct).join(' or ') : !L.no.length ? 'any 1AP action' : 'not ' + L.no.map(lastAct).join(' or ');
const lastAsk = (p, i) => {
  const o = g().ops[p.s].find(x => x.id == p.op);
  return `<p class="sm" style="margin:0 0 6px">${esc(p.txt)}</p><div class="row"><button class="pri" data-a="f:pend" data-i="${i}">Perform the free action</button><button data-a="f:pendx" data-i="${i}">Remove ${esc(o.name)} now</button></div>`;
};
function lastStart(p) {
  const G = g(),
    o = G.ops[p.s].find(x => x.id == p.op),
    by = G.ops[p.s].find(x => x.id == p.by);
  if (by) tokUse(by, LASTACT[p.n].tok);
  log(`${o.name}: ${p.n}, one free action${o.inc ? ' before it is removed' : ''}`);
  G.act = { s: p.s, id: p.op, acts: p.own, ca: true, int: { n: p.n, act: G.act, dice: S.dice, pend: G.pend || [], was: o.inc ? 1 : 0 } };
  G.pend = [];
  S.dice = JSON.parse(JSON.stringify(S.dice || null));
  Object.assign(D(), { res: null, fx: {}, dop: '' });
}
/* the operative is removed, and what was interrupted goes on */
function lastEnd() {
  const G = g(),
    o = actOp(),
    I = G.act.int;
  /* also when it has regained wounds meanwhile (official answer); iq: its loss was already asked about */
  if (!LASTACT[I.n].live || I.was) Object.assign(o, { w: 0, inc: true, iq: 1 });
  tmRun('freed', G.act);
  G.act = I.act;
  S.dice = I.dice;
  /* a marker that it has placed with its free action needs no question */
  /* and there is only one free action before it is removed */
  G.pend = I.pend.filter(p => !(p.k === 'last' && p.op == o.id && p.s === G.ops.findIndex(l => l.includes(o)))).filter(p => p.k !== 'carry' || p.n != o.id || (o.tok || {}).carry).concat(G.pend || []);
  const x = actOp();
  if (x && x.inc && !G.act.int) {
    log(x.name + ': the activation ends');
    actGone();
  }
}
/* the reason why the free action cannot be this one */
function lastWhy(a, k) {
  const L = a.int && LASTACT[a.int.n];
  if (L && L.only) return L.only.some(x => sameAct(x, k) || (x === 'op' && /^(mis|op:)/.test(k))) ? '' : 'not with ' + a.int.n;
  return L && L.no.some(x => sameAct(x, k)) ? 'excluded by ' + a.int.n : '';
}
/* the operative leaves the killzone after the free action */
const lastOut = o => {
  const I = g().act.int;
  return !!I && (!LASTACT[I.n].live || !!I.was || !!o.inc);
};
const lastBtn = (o, pri) => `<div class="row" style="margin-top:10px"><button ${pri ? 'class="pri"' : ''} data-a="endact">${lastOut(o) ? 'Remove ' + esc(o.name) : 'End the free action'}</button></div>`;
const lastHtml = (a, o) =>
  LASTACT[a.int.n].only
    ? `<p class="sm"><b>${esc(a.int.n)}:</b> ${esc(LASTACT[a.int.n].ploy ? LASTACT[a.int.n].t(o) : `one free action, ${lastNo(LASTACT[a.int.n])}.`)}${o.inc ? ' Then it is removed.' : ''}</p>`
    :
  `<p class="sm"><b>${esc(a.int.n)}:</b> one free action${LASTACT[a.int.n].no.length ? ` (${lastNo(LASTACT[a.int.n])})` : ''}${lastOut(o) ? ` before ${esc(o.name)} is removed. It has no wounds left, so it is injured.` : `. ${esc(LASTACT[a.int.n].t(o))}`}</p>`;

/* rules/harm: What a rule does to operatives outside of an attack (Crushing Impact, Violent Demise, Flail, Poison Vents, Mines, the "Demise" ploys ...): one question for all of them */
/* One entry per rule. New rule = a new entry here and harmAsk(key, side with the rule, its operative) at its moment.
   A Firefight Ploy used when an operative is incapacitated (at: 'inc' in MOM, ui/activation) is found by its name.
   n, i  name and key of the full text (without i: the ploy n);   t = what it does, in one sentence
   who   foe = enemy operatives of that side, other = every operative except the one with the rule, all = every operative
   many  several operatives, one after the other, each with a dice of its own
   d, p  dice (3 = D3, 6 = D6) and what is added to the result: number, or function of the question; without d there are no dice
   dn    (p) = number of dice, without it one
   hit   (p, s, o, r) = what happens to the operative o of side s with the result r; returns a short text. Without it: r + p damage
   act   it came with the last action: once there was damage, only Undo takes that action back
   lab   (p, o) = text before the dice;   no = button when nobody is hit;   off(p) = what this button changes
   The question is an entry of G.pend: {k: 'harm', h: key, s, op: operative with the rule, txt: what has happened,
   c: [side, id] of the operative that waits for its dice, fix: no other one is possible, did: [[id, result]]} */
const HARM = {
  crush: { n: 'Crushing Impact', i: 'nr|crushing', t: 'One enemy operative within its control range suffers D3+3 damage.', who: 'foe', d: 3, p: 3, act: 1 },
  blow: { n: 'Violent Demise', i: 'nr|violent', t: 'Before it is removed, each other operative within 3" suffers D6+1 damage, friendly ones too, but not if Heavy terrain is wholly intervening.', who: 'other', many: 1, d: 6, p: 1 },
  rake: {
    n: 'Rake',
    i: 'kw|sang',
    t: 'One enemy operative within its control range suffers D3 damage.',
    who: 'foe',
    d: 3,
    act: 1,
    hit: (p, s, o, r) => {
      const t = harmDo(p, s, o, r);
      frGoreKill(opAt(p.s, p.op), o, p.s);
      return t;
    },
    no: 'Do not use Rake',
    off: p => {
      const a = g().act;
      opAt(p.s, p.op).gore++;
      a.sgv = a.sgv.filter(x => x !== 'rak');
      a.sgvl = '';
    },
  },
  flail: {
    n: 'Flail',
    i: 'ua|fla',
    t: 'Each other operative visible to and within 2" of it suffers D3+2 damage, friendly ones too. An enemy operative also gains a Poison token if the D3 is a 3.',
    who: 'other',
    many: 1,
    d: 3,
    p: 2,
    act: 1,
    hit: (p, s, o, r) => harmDo(p, s, o, r + 2) + (r === 3 && s !== p.s && !o.inc && harmTok(s, o, 'poison') ? ' and a Poison token' : ''),
  },
  vents: {
    n: 'Poison Vents',
    i: 'fe|plague-marines|Poison Vents',
    t: 'If it is within 3" of a friendly Plague Marine: with a Poison token it suffers D3 damage instead of 1, without one it gains a token if the D3 is a 3.',
    who: 'foe',
    d: 3,
    lab: (p, o) => 'Within 3": ' + ((o.tok || {}).poison ? 'D3 damage' : 'a Poison token on a 3'),
    hit: (p, s, o, r) => ((o.tok || {}).poison ? harmDo(p, s, o, r) : r === 3 && harmTok(s, o, 'poison') ? 'Poison token' : 'no effect'),
    no: 'Not within 3"',
    off: p => poisonHit(...p.c),
  },
  mines: {
    n: 'Mines',
    i: 'eq|mines',
    t: 'The first operative that has the Mines marker within its control range suffers D3+3 damage. The marker is then removed.',
    who: 'all',
    d: 3,
    p: 3,
    no: 'Cancel',
    off: p => g().eq[p.s].mines++,
  },
  dest: { n: 'Destructive Demise', t: 'One enemy operative within its control range suffers D3 damage (Gore Tank empty), D3+1 (half) or D3+2 (full).', who: 'foe', d: 3, p: p => p.lv || 0 },
  pdem: {
    n: 'Poisonous Demise',
    t: 'Each enemy operative visible to and within 3" of it gains a Poison token, or suffers 1 damage if it already has one.',
    who: 'foe',
    many: 1,
    hit: (p, s, o) => (harmTok(s, o, 'poison') ? 'Poison token' : harmDo(p, s, o, 1)),
  },
  bstr: { n: 'Burrowing Strike', t: 'Each enemy operative within its control range suffers D3+1 damage.', who: 'foe', many: 1, d: 3, p: 1, act: 1 },
  frenzy: { n: 'Death Frenzy', t: 'Each enemy operative within its control range suffers D3 damage, 2D3 from a Venomspitter with Distend Dorsal Sac.', who: 'foe', many: 1, d: 3, dn: p => ((opAt(p.s, p.op) || {}).dds ? 2 : 1) },
  redm: {
    n: 'Redeemed Through Fire',
    t: 'Each enemy operative visible to and within 2" of it gains a Blaze token.',
    who: 'foe',
    many: 1,
    hit: (p, s, o) => (harmTok(s, o, 'blaze') ? 'Blaze token' : 'already has a Blaze token'),
  },
};
const harmOf = n => Object.keys(HARM).find(h => HARM[h].n === n);
const opAt = (s, id) => (g().ops[s] || []).find(o => o.id == id);
const harmAsk = (h, s, o, x) => abPend('harm', s, HARM[h].n, '', Object.assign({ h, op: o ? o.id : '', did: [] }, x));
const harmPlus = p => {
  const n = HARM[p.h].p || 0;
  return typeof n === 'function' ? n(p) : n;
};
const harmDn = p => (HARM[p.h].dn ? HARM[p.h].dn(p) : 1);
/* damage from a rule; abilities react to the lost wounds as they do after an attack */
function harmDmg(s, o, n, why) {
  const w0 = o.w;
  o._pois = !!(o.tok || {}).poison;
  hurt(o, n, why);
  abAfter(null, o, null, s, { n: '' }, w0 - o.w, 0);
}
function harmDo(p, s, o, n) {
  harmDmg(s, o, n, HARM[p.h].n);
  return n + ' damage' + (o.inc ? ', incapacitated' : '');
}
/* Poison: 1 damage on activation */
function poisonHit(s, id) {
  const o = opAt(s, id),
    w0 = o.w;
  if ((o.tok || {}).poison) harmDmg(s, o, 1, 'Poison');
  g().act.bk.hurt = w0 - o.w;
}
/* gives a token of the enemy team; false = the operative already has it */
function harmTok(s, o, k) {
  const D = tokDef(s, o, k);
  return !!D && !tokVal(s, o, D) && tokSet(s, o, D, 1);
}
/* the operatives that can be hit, enemies first: [side, operative] */
function harmL(p) {
  const w = HARM[p.h].who;
  return foeSides(p.s)
    .concat(w === 'foe' ? [] : p.s)
    .flatMap(s => g().ops[s].filter(o => inKz(o) && !(w === 'other' && s === p.s && o.id == p.op)).map(o => [s, o]));
}
function harmHtml(p, i) {
  const X = HARM[p.h],
    o = p.c && opAt(...p.c),
    n = harmPlus(p),
    row = b => `<div class="row" style="margin-top:8px">${b}</div>`,
    off = `<button ${p.did.length ? 'class="pri"' : ''} data-a="f:pendx" data-i="${i}">${esc(p.did.length ? 'Done' : X.no || 'Nobody in range')}</button>`,
    h = `<h3>${esc(X.n)}${ib(X.i || 'p|' + p.s + '|' + X.n, X.n + ' reveal')}</h3><p class="sm">${esc([p.txt, X.t].filter(Boolean).join(' '))}</p>${p.did.length ? `<ul class="sm rl">${p.did.map(x => `<li>${esc(x[1])}</li>`).join('')}</ul>` : ''}`;
  if (o) return h + d3Html(esc(X.lab ? X.lab(p, o) : `Damage to ${o.name}: ${harmDn(p) > 1 ? harmDn(p) : ''}D${X.d}${n ? ' + ' + n : ''}`), 'harm|' + i, { d: X.d, n: harmDn(p) }) + row(p.fix ? off : `<button data-a="f:pendb" data-i="${i}">Another operative</button>`);
  return `${h}<h4 class="ask">${X.many ? 'Which operatives? Tap one after the other.' : 'Which operative?'}</h4><div class="acts">${harmL(p)
    .map(([s, x]) => {
      const on = p.did.some(y => y[0] === x.id);
      return `<button data-a="f:pend" data-i="${i}" data-s="${s}" data-id="${esc(x.id)}" ${on ? 'disabled' : ''}><span style="color:${col(s)}">${esc(x.name)}</span><i>${on ? '✓' : `${x.w}/${x.mw} W`}</i></button>`;
    })
    .join('')}</div>${row(off)}`;
}
/* an operative was tapped: ask for its dice, or go on when there are none */
function harmTap(p, i, s, id) {
  p.c = [s, id];
  if (!HARM[p.h].d) harmHit(p, i, 0);
}
/* the result of the dice for the operative p.c */
function harmHit(p, i, r) {
  const X = HARM[p.h],
    a = g().act,
    [s, id] = p.c,
    o = opAt(s, id);
  p.did.push([id, `${o.name}: ${X.hit ? X.hit(p, s, o, r) : harmDo(p, s, o, r + harmPlus(p))}`]);
  p.c = null;
  if (a) {
    a.uaM = `${X.n}: ${p.did.map(x => x[1]).join(' · ')}`;
    if (X.act) a.acts[a.acts.length - 1][9] = 1;
  }
  if (!X.many) g().pend.splice(i, 1);
}
/* "nobody" or "done" */
function harmOff(p) {
  const X = HARM[p.h];
  if (X.off && !p.did.length) X.off(p);
}
/* ---------- Mines: G.eq[s].mines = 1 while the marker is in the killzone ---------- */
const mineOn = s => ((g().eq || [])[s] || {}).mines > 0;
/* offered to the active operative right after a move */
function mineHtml(a, o) {
  const x = a.acts[a.acts.length - 1];
  return x && /^(rep|dash|fb|chg|free)$/.test(x[0])
    ? [0, 1]
        .filter(mineOn)
        .map(s => `<div class="row nwr" style="margin:8px 0"><button data-a="f:mine" data-s="${s}" data-id="${esc(o.id)}">Mines of ${esc(pname(s))} within control range of ${esc(o.name)}</button>${ib('eq|mines', 'Mines explain')}</div>`)
        .join('')
    : '';
}
function mineAsk(s, id) {
  g().eq[s].mines--;
  harmAsk('mines', s, null, id ? { c: [g().act.s, id], fix: 1 } : {});
}

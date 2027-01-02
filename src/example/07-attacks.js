/* example/07-attacks: Attacks of the example missions: the box with all active effects of both sides (the same as in the tracker, ui/attack-effects) above the dice */
/* fn:   shot(a, b, weapon, o)  (06-commands) or  ft(a, b, weapon, weapon of b, o)  before the damage is taken: what applies is worked out at that moment
         o.w = weapon when the label on the map is another one, or { n, r }; o.to = who is hit instead of b;
         o.a, o.d = further effects of the attacker, defender: names or [name, addition, 1 = to its disadvantage, kind]; o.sv = Save, o.n = [dice of a, dice of b] when another number; o.no = names that do not apply
   text: AD([[attacker, dice], [defender, dice]], result)  instead of DI(): takes the attacks of the step in their order, one for each two rows.
         A rule written on a dice (c5:Hardy, see dspec) is added by itself. Several rolls of the same attack stand in one box.
   KX.compile warns when an attack has no text with its effects. */
let ATQ = [];
const TEAMO = id => DC[id].team || '';
/* a Sanctifier near the ORATOR (6" of the Confessor, 3" of others) benefits from the SERMON; o.srm = it did when it was activated */
const inSermon = id =>
  TEAMO(id) === 'sanctifiers' && (O(id).srm || S.ops.some(q => q.s === O(id).s && !q.inc && !q.off && (q.tok || []).includes('orator') && (q.id === id || gap(q.id, id) <= (/Confessor/.test(DC[q.id].n) ? 6 : 3))));
/* Strategy and Firefight Ploys that matter for an attack: true, or the addition behind the name, when they apply. x = { id, o operative, y the other one, m s | f, at attacker } */
const tank = o => +((o.tok || []).find(t => /^g[012]$/.test(t)) || 'g0')[1];
const PLYFX = {
  'Combat Doctrine: Devastator': x => x.m === 's' && x.at && gap(x.id, x.y) > 6 && 'Balanced',
  'Combat Doctrine: Tactical': x => x.m === 's' && x.at && gap(x.id, x.y) <= 6 && 'Balanced',
  'Combat Doctrine: Assault': x => x.m === 'f' && 'Balanced',
  'And They Shall Know No Fear': x => x.o.w * 2 < x.o.mw && 'injury ignored',
  'Fervent Brawl': x => x.m === 'f' && inSermon(x.id) && 'Ceaseless',
  'The Emperor Protects': x => x.m === 's' && !x.at && inSermon(x.id) && 're-roll one result',
  'Zealous Persecution': x => x.m === 'f' && x.at && x.o.chg && 'Lethal 5+',
  'Enhanced Violence': x => x.m === 'f' && [0, 'Balanced', 'Relentless'][tank(x.o)],
  'Augmented Endurance': x => x.m === 's' && !x.at && [0, 're-roll one dice', 're-roll any dice'][tank(x.o)],
  'Gory Tenacity': x => x.m === 'f' && 'first strike halved',
  'Lumbering Death': x => (x.at ? !x.o.exp0 && (x.o.mvd || 0) <= 3 : x.m === 'f') && 'Ceaseless',
  'Shock Assault': x => x.m === 'f' && x.at && 'Shock, +1 damage',
  'Unbridled Aggression': x => x.m === 'f' && x.at && 'Severe',
  'Ardent Eradication': x => x.at && 're-roll',
  Rosarius: x => !x.at && '1 normal success ignored',
  'Unwavering Devotion': x => !x.at,
};
/* Chapter Tactics of the scenario (tac4): { all: [names], id: [names] } */
const TACFX = {
  Aggressive: x => x.m === 'f' && 'Rending',
  Sharpshooter: x => x.m === 's' && x.at && /bolt/i.test(x.w.n) && !x.o.mvd && !x.o.exp0 && 'Accurate 1, Severe',
  Hardy: x => x.m === 's' && !x.at && 'critical saves on 5+',
  Stealthy: x => x.m === 's' && !x.at && x.cv && 'better cover save',
  'Siege Specialist': x => (x.m === 's' ? x.at && 'Saturate' : 'no assistance'),
  Dueller: x => x.m === 'f' && 'normal successes block critical ones',
};
function wpOf(id, n, m) {
  const l = DC[id].wp.filter(w => (w.t || KT_UI.wty(w.n, w.r)) === (m === 's' ? 'R' : 'M')),
    q = String(n || '').split(' (')[0].toLowerCase(),
    full = String(n || '').toLowerCase();
  const w = typeof n === 'object' && n ? n : n ? l.find(x => x.n.toLowerCase() === full) || l.find(x => x.n.toLowerCase().includes(full)) || l.find(x => x.n.toLowerCase().includes(q)) : l.length < 2 || m === 'f' ? l[0] : null;
  if (!w) WARN.push(`step ${SI} ${id}: weapon “${n || '?'}” not found for its effects (${l.map(x => x.n).join(', ')})`);
  return w;
}
/* everything that applies to operative id in this attack */
function atkFx(id, y, m, at, w, o) {
  const x = { id, o: O(id), y, m, at, w: w || { n: '', r: '' }, cv: o.cv },
    L = KT_UI.afList(),
    T = TEAMO(id),
    ap = (n, c, v, bad) => v && !(o.no || []).includes(n) && L.put(n, c, { sh: v === true ? '' : v, bad });
  if (w) w.r.split(', ').filter(Boolean).forEach(r => L.put(r, 'W'));
  const s = x.o.s,
    p = ((S.ply || [])[s] || []).filter(q => q.t === 'S' || q.nw);
  const near = SC.emis && S.mk.some(k => Math.hypot(k.x - x.o.x, k.y - x.o.y) - RR(x.o) - BR <= 1);
  p.forEach(q => T && !(near && /re-roll|Ceaseless|Balanced|Relentless/.test(PLYFX[q.n] && PLYFX[q.n](x))) && PLYFX[q.n] && ap(q.n, q.t, PLYFX[q.n](x)));
  /* mission rule at a marker: nothing of this operative can be re-rolled */
  if (near) L.put('Sickening Emissions', 'M', { sh: 'no re-rolls', bad: 1 });
  const C = SC.tac4;
  if (T === 'angel-of-death' && C) (C.all || []).concat(C[id] || []).forEach(n => TACFX[n] && ap(n, 'R', TACFX[n](x)));
  if (T === 'plague-marines' && (!at || m === 'f')) ap('Disgustingly Resilient', 'R', 'damage of 3+ may be 1 less');
  if (T === 'goremonger' && !at && m === 's') ap('Runes of Khorne', 'R', 'at most 8 damage');
  if ((!at || m === 'f') && inSermon(id)) ap('Ministorum Sermon', 'R', 'damage of 4+ is 1 less');
  const hurt = x.o.w * 2 < x.o.mw,
    /* a NEMESIS whose weapons stay as they are when it is injured */
    hard = DC[id].nem && (DC[id].alg === 'TYRANID' || (DC[id].ab || []).some(q => q[0] === 'Implacable'));
  if (DC[id].nem && !at && m === 's' && !hurt) ap('Extra Defence', 'M', '1 more defence dice');
  if (DC[id].alg === 'CHAOS' && at) ap(DC[id].algN, 'M', 'Balanced');
  (x.o.tok || []).forEach(t => {
    const q = KT_UI.tokInfo(t);
    if (q && !/^(cad|bwm|orator)$/.test(t)) ap(q.n, q.c, true, /^(poison|blaze|doused|bleed|stun|nurg)$/.test(t));
  });
  const inj = hurt,
    at2 = at || m === 'f';
  /* Contagion of the enemy: poisoned and within 3" of a Plague Marine, or within 3" of the Icon Bearer */
  const con =
    at2 &&
    ((S.ply || [])[1 - s] || []).some(q => q.n === 'Contagion') &&
    S.ops.some(q => q.s === 1 - s && !q.inc && !q.off && TEAMO(q.id) === 'plague-marines' && gap(q.id, id) <= 3 && (/Icon/.test(DC[q.id].n) || (x.o.tok || []).includes('poison')));
  if (con) ap('Contagion', 'S', inj ? 'not cumulative with injured' : 'Hit 1 worse', 1);
  if (inj) ap('Injured', 'C', p.some(q => q.n === 'And They Shall Know No Fear') || hard ? '' : at2 ? 'Hit 1 worse' : true, 1);
  (o[at ? 'a' : 'd'] || []).forEach(e => L.put(...(Array.isArray(e) ? [e[0], e[3], { sh: e[1], bad: e[2] }] : [e, ''])));
  /* what the dice of this operative have to show (checked in AD) */
  const nohurt = hard || (o.no || []).includes('Injured') || p.some(q => q.n === 'And They Shall Know No Fear');
  L.hit = at2 ? w && Math.min(6, w.h + ((inj && !nohurt) || con ? 1 : 0)) : o.sv || DC[id].sv;
  L.num = at2 ? (o.n && o.n[at ? 0 : 1]) || (w && w.a) : 0;
  return L;
}
/* the dice of a row must fit the Hit or Save stat and the number of dice of the weapon */
function dcheck(L, s, id) {
  const d = String(s).split(' ').filter(t => /\d/.test(t) || /^a/.test(t));
  /* what changed a dice must be in force: a rule in the list, or a weapon rule added by one of them */
  onDice(s).forEach(n => !/^(Cover|Obscured|Vantage|Defenders of the Imperium|Purity Seals|Imperial Cult Symbols)$/.test(n) && !L.some(e => (e.n + ' ' + (e.sh || '')).includes(n)) && WARN.push(`step ${SI} ${id}: “${n}” on the dice, but not in force`));
  if (L.num && d.length !== L.num) WARN.push(`step ${SI}: ${d.length} dice instead of ${L.num} (${s})`);
  d.forEach(t => {
    const m = t.replace(/:.*/, '').match(/^(?:r\d>)?([cnf])(\d)/);
    if (!m) return;
    const v = +m[2],
      k = v === 6 ? 'c' : v > 1 && v >= L.hit ? 'n' : 'f';
    if (k !== m[1]) WARN.push(`step ${SI}: ${t} should be ${k} on ${L.hit}+`);
  });
}
/* the number of defence dice: three, one more with Extra Defence, fewer with Piercing (o.dn: another number because of a rule) */
function defNum(q, a, d) {
  if (q.m !== 's' || !d || !/\d|cv/.test(d[1])) return;
  const c = q.s.map(z => z.L.map(e => e.n + ' ' + (typeof e.sh === 'string' ? e.sh : '')).join(' | ')),
    crit = a[1].split(' ').some(t => /^(c\d(?!>n)|.*>c)/.test(t)),
    pc = (c[0].match(/Piercing Crits (\d)/) || [])[1],
    pi = (c[0].match(/Piercing (\d)/) || [])[1],
    want = q.dn || 3 + (/Extra Defence/.test(c[1]) ? 1 : 0) - (pi ? +pi : pc && crit ? +pc : 0),
    got = d[1].split(' ').length;
  if (got !== want) WARN.push(`step ${SI} ${q.s[1].id}: ${got} defence dice instead of ${want} (${d[1]})`);
}
function atq(m, a, b, wa, wb, o) {
  b = o.to || b;
  const A = wpOf(a, o.w || wa, m),
    B = m === 'f' ? (wb === 0 ? null : wpOf(b, wb, m)) : null,
    side = (id, y, at, w) => ({ n: O(id).sh ? DC[id].n : id, id, c: SIDE[O(id).s].c, w: w ? w.n : '', team: TEAMO(id), L: atkFx(id, y, m, at, w, o) });
  if (O(a).exp0 && O(a).s < 2 && !O(a).ctd) WARN.push(`step ${SI} ${a}: attacks, but it is expended and does not counteract`);
  ATQ.push({ si: SI, m, dn: o.dn, k: a + '>' + b + m + (A || {}).n, s: [side(a, b, 1, A), side(b, a, 0, B)] });
}
/* a fight: a attacks b; wa, wb = names of the melee weapons (without them: the only one) */
const ft = (a, b, wa, wb, o) => atq('f', a, b, wa, wb, o || {});
/* names of the rules on the dice of a row */
const onDice = s => String(s).split(' ').flatMap(t => ((t.match(/:([^:]+)$/) || [])[1] || '').split(/\+(?=[A-Z])/)).filter(Boolean).map(n => n.replace(/_/g, ' ').replace('Cover save', 'Cover'));
function AD(rows, res) {
  const B = [];
  for (let i = 0; i < rows.length; i += 2) {
    const q = ATQ.shift();
    if (!q) {
      WARN.push(`step ${SI}: dice of an attack without shot() or ft()`);
      break;
    }
    const p = B[B.length - 1],
      u = p && p.k === q.k ? p : (B.push(q), q);
    if (u !== q) q.s.forEach((z, j) => z.L.forEach(e => u.s[j].L.put(e.n, e.c, e)));
    defNum(q, rows[i], rows[i + 1]);
    [rows[i], rows[i + 1]].forEach((r, j) => r && dcheck(q.s[j].L, r[1], q.s[j].id));
    [rows[i], rows[i + 1]].forEach((r, j) => r && onDice(r[1]).filter(n => !u.s[j].L.some(e => String(e.sh || '').includes(n))).forEach(n => u.s[j].L.put(n, '', { bad: n === 'Obscured' })));
  }
  return B.map(q => KT_UI.fxBoth(q.s)).join('') + DI(rows, res);
}

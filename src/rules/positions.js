/* rules/positions: Operatives on the map, for those who want it: an overview, and a way to set up the table again another day. Nothing in the game
   needs it and nothing asks for it. List and buttons: ui/placing, touch and drawing: map/killzone3d.
   o.at = {x, y, z height, r turned (oval bases), mv = moved so many times since}; o.bs = size of its base in mm, chosen by the player.
   For the map an operative is a thing as in rules/placing, with the key 'op.<id>' and the field op */
const POSK = 'op.';
/* sizes to choose from where the rules name none: NPOs of the Core Book, own Nemesis operatives, kill teams without stored datacards */
const BASES = [25, 28, 32, 40, 50, 60, 80, 90, 100];
/* own Nemesis operatives start with the sizes of the examples in the Nemesis Dossier */
const BASEN = { S: 50, M: 80, L: 90 };
/* the base of an operative: d = [length, width] in mm, l = the sizes to choose from, missing when the official size is fixed.
   `base` of a datacard: 32, '25/32' = depends on the model, '75x42' = oval. bs = size that is being chosen */
function baseOf(s, o, bs) {
  const b = String((o.fix && NFIX[o.fix].base) || (o.dc && (NPOD[o.dc] || [])[12]) || (tplOf(s, o) || {}).base || '').replace(/ |mm/g, ''),
    n = b.split(/[/x]/).map(Number);
  if (b && !b.includes('/')) return { d: [n[0], n[1] || n[0]] };
  const v = bs || o.bs || (o.nem ? BASEN[o.nem.sz] : b ? Math.max(...n) : (g().bs || [])[s]) || 32;
  return { d: [v, v], l: b ? n : BASES };
}
/* possible at every stage of a game, as soon as the operatives are known: with two players after the hidden selection, otherwise from the start on.
   A game without a map has the empty board */
const posCan = () => !!g() && (plMap() || mapNone()) && (plSetOn() || !lateSel());
const posAll = s => (posCan() ? (g().ops[s] || []).map((o, i) => ({ o, i, k: POSK + o.id })) : []);
/* the operatives that can be on the map: everybody in play. i = place in the list of its player */
const posList = s => posAll(s).filter(x => inKz(x.o));
/* the others are only named: [[state, operatives]] */
const posOut = s => ['incapacitated', 'in reserve', 'underground', 'above', 'escaped'].map(t => [t, posAll(s).filter(x => !inKz(x.o) && opState(x.o).split(',')[0] === t)]).filter(x => x[1].length);
/* behind the name of a side on the map, as soon as operatives stand there: the numbers of its incapacitated operatives, or how many if there are lots */
function posGone(s) {
  const all = S.view === 'game' ? posAll(s) : [],
    n = all.filter(x => x.o.inc).map(x => x.i + 1);
  return n.length && g().ops.flat().some(o => o.at && inKz(o)) ? ' ✕ ' + (n.length > 8 ? `${n.length} of ${all.length}` : n.join(', ')) : '';
}
/* the shortest end of its name that no other datacard of the list has: “Grenadier”, but “Heavy Intercessor Gunner” */
function posShort(s, o) {
  const bare = n => n.replace(/ +\d+$/, ''),
    me = bare(o.name),
    w = me.split(' '),
    L = g().ops[s].map(x => bare(x.name)).filter(n => n !== me);
  for (let k = w.length - 1; k > 0; k--) {
    const e = w.slice(k).join(' ');
    if (/^[A-Z]../.test(e) && !L.some(n => n === e || n.endsWith(' ' + e))) return e + o.name.slice(me.length);
  }
  return o.name;
}
/* up to the set up: wholly within the own drop zone. A Nemesis may be too big for it, NPOs of the Nemesis missions stand where the mission says */
const posZone = (s, o) => /^pre-(setup|select|deploy)$/.test(g().step) && plMap() && s < 2 && !o.nem && !(nem() && s === 1 && pve());
/* the operative as a thing: i = its number, d = length and width of its base in inches, tall = its height, l = sizes to choose from */
function posM(s, { o, i }, bs) {
  const B = baseOf(s, o, bs),
    d = B.d.map(v => v / 25.4);
  return { k: POSK + o.id, op: o, i: i + 1, n: o.name, sh: posShort(s, o), d, R: d[0] / 2, oval: d[0] !== d[1], tall: opTall(o.fix ? NFIX[o.fix].n : o.dc && NPOD[o.dc] ? NPOD[o.dc][1] : (tplOf(s, o) || {}).n || o.name, Math.min(...B.d)), mm: B.d, l: B.l, c: (posZone(s, o) ? 'dz ' : '') + 'base' };
}
const posFind = (s, k) => posList(s).find(x => x.k === k);
const posDef = (s, k, bs) => {
  const x = posFind(s, k);
  return x && posM(s, x, bs);
};
const posGet = (s, k) => {
  const x = posFind(s, k);
  return x && x.o.at ? Object.assign({ s, k }, x.o.at) : undefined;
};
/* at = its place, null = off the map; bs = the chosen size of its base, the next ones of this side start with it */
function posSet(s, k, at, bs) {
  const x = posFind(s, k),
    G = g();
  if (!x) return;
  if (at) x.o.at = at;
  else delete x.o.at;
  if (!at || !bs) return;
  x.o.bs = bs;
  if (!x.o.nem && !x.o.dc) (G.bs = G.bs || [])[s] = bs;
}
/* all operatives standing on the map: [{m: entry, M: thing}] */
const posOn = () => [0, 1, 2].flatMap(s => posList(s).filter(x => x.o.at).map(x => ({ m: Object.assign({ s, k: x.k }, x.o.at), M: posM(s, x) })));
/* the operative has moved, n = -1: it was taken back. Its place on the map is old until it is placed again */
const POSMV = ['rep', 'dash', 'fb', 'chg', 'ua:das', 'ua:sky'];
function posMove(o, n = 1) {
  if (!o || !o.at) return;
  const m = Math.max(0, (o.at.mv || 0) + n);
  if (m) o.at.mv = m;
  else delete o.at.mv;
}
/* how many places are missing or old, for the backup; 0 as long as nobody is on the map */
function posMissing() {
  const l = [0, 1, 2].flatMap(posList).map(x => x.o.at);
  return l.some(Boolean) ? l.filter(a => !a || a.mv).length : 0;
}

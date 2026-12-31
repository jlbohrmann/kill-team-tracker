/* ui/scouting: Scouting step of Approved Ops 2024: secret choice of each player, joint reveal, then each effect is resolved */
/* G.scP = secret choices so far, G.scout = both choices after the reveal, G.scR = effect resolved [player 1, player 2] (1 = yes), G.scoutWin = decides the initiative */
const SCN = { e: 'Equip', p: 'Ploy', r: 'Reposition' };
const SCT = {
  e: "One additional equipment option you haven't selected yet.",
  p: 'One Strategy Ploy for 0CP in the first Strategy phase.',
  r: 'A free Reposition for one operative wholly within your drop zone. It must end wholly within 3" of the drop zone.',
};
const scFirst = () => g().setupWin || 0;
const scShown = () => !!(g().scout && g().scout[0] && g().scout[1]);
/* the player who chooses in secret now, null = both have chosen */
const scTurn = () => [scFirst(), 1 - scFirst()].find(s => !(g().scP || [])[s]);
/* the player whose effect is resolved now, undefined = both are done. Games saved before this version have no G.scR */
const scNow = () => (g().scR ? [scFirst(), 1 - scFirst()].find(s => !g().scR[s]) : undefined);
function scWhy() {
  if (!scShown()) return pname(scTurn()) + ' has to choose a scouting option.';
  const s = scNow();
  return s == null ? '' : pname(s) + ' has to resolve ' + SCN[g().scout[s]] + ' first.';
}
function scPick(s, k) {
  const G = g();
  G.scP = (G.scP || [null, null]).slice();
  G.scP[s] = k;
  const [a, b] = G.scP;
  if (!a || !b) return;
  G.scout = [a, b];
  G.scP = null;
  G.scR = [0, 0];
  G.freeP = [a === 'p', b === 'p'];
  const BT = { e: 'p', p: 'r', r: 'e' };
  G.scoutWin = a === b ? 1 - scFirst() : BT[a] === b ? 0 : 1;
  /* a Strategy Ploy for 0CP needs no answer now */
  G.scout.forEach((x, i) => x === 'p' && (G.scR[i] = 1));
  log(`Scouting: ${pname(0)} ${SCN[a]}, ${pname(1)} ${SCN[b]}. ${pname(G.scoutWin)} decides the initiative`);
}
/* both choose once more: everything from the first choice is taken back */
function scAgain() {
  const G = g();
  [0, 1].forEach(xeqDrop);
  G.scout = G.scP = G.scR = G.scoutWin = null;
  G.freeP = [false, false];
}
function scDone(s, id) {
  const G = g();
  G.scR[s] = 1;
  if (G.scout[s] !== 'r') return;
  const o = id && G.ops[s].find(x => x.id == id);
  posMove(o);
  log(o ? o.name + ': free Reposition (Scouting)' : pname(s) + ' does not use the free Reposition');
}
/* the selected options of a player: [[keys, name]], both grenades of a pair are one option */
const eqOpts = s => Object.keys(g().eq[s]).filter((k, i, l) => !l.slice(0, i).includes(GRPAIR[k])).map(k => { const l = GRPAIR[k] && GRPAIR[k] in g().eq[s] ? [k, GRPAIR[k]] : [k]; return [l, eqName(l.join('+'))]; });
/* removes an option for the rest of the game: G.eqOut = what the player cannot select again */
function eqLose(s, l) {
  const G = g();
  l.forEach(k => delete G.eq[s][k]);
  (G.eqOut = G.eqOut || [[], []])[s] = G.eqOut[s].concat(l, l.map(k => GRPAIR[k]).filter(Boolean));
}
/* gives the additional equipment back */
function xeqDrop(s) {
  const G = g();
  if (!G.xeq || !G.xeq[s]) return;
  G.xeq[s].split('+').forEach(k => delete G.eq[s][k]);
  G.xeq[s] = null;
}
function scEquip(s) {
  const G = g(),
    td = TD[S.cfg.p[s].team],
    have = Object.keys(G.eq[s] || {});
  if (G.xeq && G.xeq[s])
    return `<p class="sm">Additionally selected: <b>${esc(eqName(G.xeq[s]))}</b> <button class="mini" data-a="unxeq" data-s="${s}">Change</button></p>${tmkDefs(s).some(M => plXeq(s, M)) && (!plMap() || G.plOff) ? '<p class="hint">Set it up now.</p>' : ''}<div class="row"><button class="pri" data-a="sc-ok" data-s="${s}">Done</button></div>`;
  const gone = (G.eqOut || [])[s] || [];
  const opts = EQUIP.filter(e => !gone.includes(e[0]) && !have.includes(e[0]) && !have.includes(GRPAIR[e[0]]))
    .flatMap(e => [[e[0], e[1] + (GRPAIR[e[0]] ? ' (2x)' : '')]].concat(/^(stun|krak)$/.test(e[0]) ? [[GRPAIR[e[0]] + '+' + e[0], 'one of each: ' + eqName(GRPAIR[e[0]] + '+' + e[0])]] : []))
    .concat(td ? td.eq.filter(e => !have.includes('f:' + e[0]) && !gone.includes('f:' + e[0]) && !(e[2] || {}).first).map(e => ['f:' + e[0], e[0]]) : []);
  return `${pickSel('Additional equipment', `data-g="xeq" data-s="${s}"`, opts.map(o => [o[0], o[1], o[0].startsWith('f:') ? 'fe|' + S.cfg.p[s].team + '|' + o[0].slice(2) : 'eq|' + o[0].split('+').pop()]), '', { none: 'Select option' })}<div class="row" style="margin:8px 0"><button data-a="sc-ok" data-s="${s}">No additional equipment</button></div>`;
}
const scRepos = s =>
  `<h4 class="ask">Which operative performs the free Reposition?</h4><div class="acts">${g()
    .ops[s].map(o => `<button data-a="sc-ok" data-s="${s}" data-id="${o.id}">${esc(o.name)}</button>`)
    .join('')}</div><div class="row" style="margin:8px 0"><button data-a="sc-ok" data-s="${s}">No Reposition</button></div><p class="hint">Move it on the table first, then tap it.</p>`;
function scHtml() {
  const G = g(),
    fs = scFirst(),
    who = s => `<b style="color:${col(s)}">${esc(pname(s))}</b>`;
  if (!scShown()) {
    const t = scTurn();
    return `<p>Both choose in secret. The choices are revealed together as soon as both have chosen.</p><div class="box prim"><h3>${esc(pname(t))}: choose your scouting option</h3><p class="sm">${esc(pname(1 - t))} should not look at the screen now.${t === fs ? '' : ' Your choice reveals both.'}</p><div class="fch2">${Object.keys(SCN)
      .map(k => `<button data-a="scout" data-s="${t}" data-k="${k}"><b>${SCN[k]}</b><span>${esc(SCT[k])}</span></button>`)
      .join('')}</div></div>${t === fs ? '' : `<p class="sm">${who(fs)} has chosen (hidden). <button class="mini" data-a="sc-again">Choose again</button></p>`}<p class="hint">The choice also decides who determines the initiative in TP 1: Equip beats Ploy, Ploy beats Reposition, Reposition beats Equip. With the same choice, the player who did <b>not</b> have the initiative during the battle setup decides.</p>`;
  }
  const n = scNow(),
    w = G.scoutWin;
  let h = `<div class="box"><h3>Revealed</h3>${[fs, 1 - fs]
    .map(s => `<p class="sm">${who(s)}: <b>${SCN[G.scout[s]]}</b>${G.xeq && G.xeq[s] ? ' (' + esc(eqName(G.xeq[s])) + ')' : ''}. ${G.scout[s] === 'p' ? 'One Strategy Ploy costs 0CP in the first Strategy phase.' : s === n ? '' : G.scR && !G.scR[s] ? 'Still to resolve.' : '✓ Resolved.'}</p>`)
    .join('')}<p>${who(w)} wins the scouting${G.scout[0] === G.scout[1] ? ' (same choice)' : ''} and decides who has the initiative in TP 1.</p><div class="row"><button class="mini" data-a="sc-again">Choose again</button></div></div>`;
  if (n != null) h += `<div class="box" style="border-color:${col(n)}"><h3 style="color:${col(n)}">${esc(pname(n))}: ${SCN[G.scout[n]]}</h3><p class="sm">${esc(SCT[G.scout[n]])}</p>${G.scout[n] === 'e' ? scEquip(n) : scRepos(n)}</div>`;
  return h;
}

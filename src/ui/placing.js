/* ui/placing: Placing equipment, markers, tokens and operatives on the map: panel under the map, prompts at the right moment, lists in the Killzone tab.
   What exists when and the official conditions: rules/placing, rules/positions; finger, arrows and drawing: map/killzone3d */
/* its symbol; an operative has its number in the colour of its side */
const plIco = (M, s) => (M.op ? `<span class="posn" style="--c:rgb(${sideDark(s)})">${M.i}</span>` : `<span class="tkbn" style="--t:${esc(M.col)}">${tokSvg(M, 1)}</span>`);
const plWhoTag = s => (s < 0 ? '' : `<span class="sm" style="color:${col(s)}">${esc(pname(s))}</span>`);
/* info button, unless the name itself is tappable */
const plIb = M => (M.info && !nib(M.n.replace(/ \d+$/, '')) ? ib(M.info, M.n + ' explain') : '');
const plCap = t => t[0].toUpperCase() + t.slice(1);
/* ---------- panel under the map while something is being placed; P = {s, k, M, x, y, z, r} ---------- */
const plBad = P => plCheck(P.s, P.M, P).some(c => c.ok === false);
const plOkTxt = P => (plBad(P) ? 'Place it anyway' : P.q && P.q.length ? 'Next' : 'Done');
/* the conditions of its place: ✓ kept, ✗ broken with the distance now, ? not decided yet */
const plHints = P =>
  plCheck(P.s, P.M, P)
    .filter(c => !/^(free|base)$/.test(c.k) || c.ok === false)
    .map(c => (c.ok === false ? `<span class="plx">✗ ${esc(plCap(c.t))}${c.d == null ? '' : ` (now ${(Math.floor(c.d * 10 + 0.001) / 10).toFixed(1)}"${c.n ? ' to ' + esc(c.n) : ''})`}</span>` : `<span>${c.ok ? '✓' : '?'} ${esc(plCap(c.t))}</span>`))
    .concat(P.M.h ? `<span>On the table: ${esc(P.M.h)}</span>` : [])
    .join('');
function plPanel(P, heights, step) {
  const M = P.M,
    e = tmkGet(P.s, P.k),
    b = (c, v, lab, x) => `<button type="button" data-kz="${c}" data-v="${v}" ${x || ''}>${lab}</button>`,
    seg = (lab, c, cur, l) => `<div class="plseg"><span class="sm mut">${lab}</span><div class="seg" role="group" aria-label="${lab}">${l.map(([v, t]) => b(c, v, t, `class="${v === cur ? 'on' : ''}" aria-pressed="${v === cur}"`)).join('')}</div></div>`;
  /* size of the base: official, or chosen with − and + */
  const base = M.op ? `<div class="plseg"><span>${posMm(M)}</span>${M.l ? `<span class="plbs">${b('pl-bs', -1, '−', 'aria-label="Smaller base"')}${b('pl-bs', 1, '+', 'aria-label="Larger base"')}</span>` : ''}</div>` : '';
  return `<div class="plh">${plIco(M, P.s)}<b>${esc(M.n)}</b>${plIb(M)}${plWhoTag(P.s)}${P.q ? `<span class="sm mut plsp">${P.n} of ${P.N}</span>` : ''}</div>
 <p class="hint">Tap its place or drag it by the round handle.${M.wall ? ' It always stands against a wall or the edge of a floor.' : ''}</p>${M.r || M.rg ? `<p class="sm plrg"><i></i>${M.r || M.rg[0]}": ${esc(M.r ? 'distance of its rule' : M.rg[1])}</p>` : ''}
 <div id="plhint" class="plcs">${plHints(P)}</div>
 <div class="plctl"><div class="plpad" role="group" aria-label="Move">${b('pl-mv', 'u', '↑', 'aria-label="Up"')}${b('pl-mv', 'l', '←', 'aria-label="Left"')}${b('pl-mv', 'd', '↓', 'aria-label="Down"')}${b('pl-mv', 'r', '→', 'aria-label="Right"')}</div>
 <div class="plside">${seg('Step', 'pl-st', step, [[0.1, '0.1"'], [0.5, '0.5"'], [1, '1"']])}${
   `<div class="plseg"><span class="sm mut">Height</span><span class="plbs plup">${b('pl-up', -1, '▼', 'aria-label="Lower"')}<b>${P.z.toFixed(2).replace(/0$/, '')}"</b>${b('pl-up', 1, '▲', 'aria-label="Higher"')}</span></div>`
 }${heights.length ? seg('Level', 'pl-lv', heights.find(z => Math.abs(z - P.z) < 0.02), heights.map(z => [z, z ? z + '"' : 'Floor'])) : ''}${base}${(M.b && !M.wall) || M.oval ? `<div class="plseg"><span class="sm mut">Turn</span><div class="row">${b('pl-rot', 15, '↺ 15°')}${b('pl-rot', -15, '↻ 15°')}</div></div>` : ''}</div></div>
 <div class="row plend"><button type="button" class="pri" id="plok" data-kz="pl-ok">${plOkTxt(P)}</button>${
   M.op
     ? P.q
       ? '<button type="button" data-kz="pl-no">Skip</button>'
       : e
         ? '<button type="button" data-kz="pl-no">Take it off the map</button>'
         : ''
     : (M.free || P.s < 0) && !(e && e.c != null)
       ? ''
       : `<button type="button" data-kz="pl-no">${e && e.mv ? 'Leave it there' : 'Not on the map'}</button>`
 }<button type="button" data-kz="pl-x">Cancel</button></div>`;
}
/* afterwards: stay at the map while more is waiting, otherwise back to the step that asked */
let PLBACK = 0; // where the page was before it moved to the map
function plAfter(P, c) {
  render();
  const more = plDue().length || plWhich().length;
  if (P.back && !(more && c !== 'pl-x') && innerWidth <= 980) {
    noHold();
    scrollTo({ top: PLBACK, behavior: 'smooth' });
  }
}
/* ---------- a thing on the map is tapped ---------- */
function plSelHtml(v) {
  const [s, k] = v.split('|'),
    M = plDef(+s, k),
    m = tmkGet(+s, k);
  if (!M || !plStands(m)) return '';
  if (M.op) return posSel(+s, M, m);
  const st = plState(+s, M),
    I = M.info && infoContent(M.info);
  return `<h3 class="plh">${plIco(M)}${esc(M.n)} ${plWhoTag(+s)}</h3>${st || m.z ? `<p class="sm">${[st && plCap(st), m.z && `Stands ${m.z}" above the killzone floor`].filter(Boolean).join(' · ')}</p>` : ''}${
    M.t ? `<p>${esc(M.t)}</p>` : I ? I.h : ''
  }<div class="row">${plBtns(v)}</div>`;
}
const plBtns = v => `<button data-kz="tmk-put" data-v="${esc(v)}">Move it</button><button data-kz="tmk-del" data-v="${esc(v)}">Take it off the map</button>`;
const posMm = M => 'Base ' + (M.oval ? M.mm.join(' x ') : M.mm[0]) + ' mm';
/* an operative on the map is tapped */
function posSel(s, M, m) {
  const o = M.op,
    c = plHeld(o).map(x => x.M.n);
  return `<h3 class="plh pln">${plIco(M, s)}<span>${esc(M.n)}</span>${plWhoTag(s)}</h3>${hpBar(o)}<p class="plh sm">${ordSym(o.order)}<span>${[
    ORDN[o.order],
    opState(o),
    posMm(M),
    m.z && `Stands ${m.z}" above the killzone floor`,
    c.length ? 'Carries: ' + esc(c.join(', ')) : (o.tok || {}).carry && 'Carries a marker',
    m.mv && 'Has moved since it was placed',
  ]
    .filter(Boolean)
    .join(' · ')}</span></p><div class="row">${plBtns(s + '|' + M.k)}${tplOf(s, o) ? `<button data-a="info" data-k="xdc|${s}|${esc(o.id)}">Datacard</button>` : ''}</div>`;
}
/* a chip with the info button of its rule inside */
const plWithI = (M, b) => (M.info ? `<span class="pw plt">${b}${ib(M.info, M.n + ' explain')}</span>` : b);
/* ---------- list in the Killzone tab ---------- */
/* what an operative carries cannot be put on the map before the battle */
function plChip(s, M) {
  const m = plEnt(s, M),
    c = plCarrier(m),
    st = plState(s, M),
    v = esc(s + '|' + M.k);
  if (m && m.gone) return '';
  return plWithI(
    M,
    plStands(m)
      ? `<button type="button" class="plq pls" data-kz="tmk-sel" data-v="tmk:${v}">${plIco(M)}${esc(M.n)}${st ? ' · ' + esc(st) : ''}</button>`
      : `<button type="button" class="plq" data-kz="tmk-put" data-v="${v}" ${c && /^pre-/.test(g().step) ? 'disabled' : ''}>${plIco(M)}${esc(M.n)}${c ? ' · ' + esc(c.name) + ' carries it' : ''}</button>`,
  );
}
/* the next free number for a marker that the app doesn't know */
const plNewFree = s => 'free' + (Math.max(0, ...plFree(s).map(M => +M.k.slice(4))) + 1);
const plCount = () => {
  const l = PLS.flatMap(s => tmkDefs(s).map(M => plEnt(s, M)).filter(m => !(m && m.gone)));
  return `${l.filter(plStands).length} of ${l.length}`;
};
function tmkBox() {
  const G = g();
  if (!G) return '';
  if (!plMap() || !plSetOn()) return posBox();
  return `${G.step === 'pre-deploy' ? plSetup() : plAsk()}${posBox()}<details class="box tmkb" data-k="tmk" ${OPEN.has('tmk') ? 'open' : ''}><summary>Equipment and markers <span class="sm mut">${plCount()}</span></summary>${PLS.filter(s => s < 0 || S.cfg.p[s] && !(s && pve()))
    .map(s => [s, tmkDefs(s).map(M => plChip(s, M)).join('')])
    .filter(([s, h]) => s >= 0 || h)
    .map(([s, h]) => `<div class="plr">${s < 0 ? '<b class="sm">Mission markers</b>' : `<b class="sm" style="color:${col(s)}">${esc(pname(s))}</b>`}<div class="plw">${h}${s < 0 ? '' : `<button type="button" class="plq" data-kz="tmk-put" data-v="${s}|${plNewFree(s)}">＋ Other marker</button>`}</div></div>`)
    .join('')}<p class="hint">Dashed: not on the map yet. Tap a name to place, move or remove it.</p></details>${G.plOff ? '<p><button type="button" class="mini" data-a="pl-on">Ask me again when something has to be placed</button></p>' : ''}`;
}
/* ---------- operatives on the map: a folded list, for those who want it ---------- */
const posChip = (s, { o, i, k }) =>
  `<button type="button" class="plq${o.at ? ' pls' : ''}" data-kz="${o.at ? 'tmk-sel' : 'tmk-put'}" data-v="${esc((o.at ? 'tmk:' : '') + s + '|' + k)}">${plIco({ op: o, i: i + 1 }, s)}${esc(posShort(s, o))}${o.at && o.at.mv ? '<span class="mut">moved</span>' : ''}</button>`;
function posBox() {
  const L = [0, 1, 2].map(posList),
    all = L.flat(),
    on = all.filter(x => x.o.at),
    old = on.filter(x => x.o.at.mv).length,
    b = (c, v, t) => `<button type="button" class="mini" data-kz="${c}" data-v="${v}">${t}</button>`;
  if (!all.length) return '';
  return `<details class="box posb" data-k="pos" ${OPEN.has('pos') ? 'open' : ''}><summary>Operatives on the map <span class="sm mut">${on.length} of ${all.length}</span></summary><p class="hint">Possible at any time, not needed for the game. The places are saved with it: you can set up the table again and go on another day.</p>${L.map((l, s) => {
    const n = l.filter(x => !x.o.at).length,
      out = posOut(s);
    return l.length || out.length
      ? `<div class="plr"><b class="sm" style="color:${col(s)}">${esc(pname(s))}</b><div class="plw">${l.map(x => posChip(s, x)).join('')}${n > 1 ? b('ps-all', s, n < l.length ? `Place the other ${n}` : 'Place all') : ''}</div>${out
          .map(([t, x]) => `<p class="sm posx">${x[0].o.inc ? '✕ ' : ''}${plCap(t)}: ${x.map(y => `<span class="nokw"><b>${y.i + 1}</b> ${esc(posShort(s, y.o))}</span>`).join(', ')}</p>`)
          .join('')}</div>`
      : '';
  }).join('')}${on.length ? `<div class="row">${old ? b('ps-upd', '', old > 1 ? `Place the ${old} that have moved` : 'Place the one that has moved') : ''}${b('ps-clr', '', 'Take all off the map')}</div>` : ''}</details>`;
}
/* below every step: leads to the list. Not in the middle of an attack and not after the battle, the list itself is there then as well */
const posBtn = () => (g().step !== 'end' && !(g().act && g().act.atk) && !battleDue() && [0, 1, 2].some(s => posList(s).length) ? '<p><button type="button" class="mini" data-a="pl-ops">Operatives on the map (optional)</button></p>' : '');
/* ---------- prompts ---------- */
const plGo = (s, M) => plWithI(M, `<button type="button" class="plq" data-a="pl-go" data-v="${esc(s + '|' + M.k)}">${plIco(M)}${esc(M.n)}</button>`);
/* set up: whose turn is it? Piece by piece, the player with the initiative first; who has nothing left is passed over */
function plTurnNow(due) {
  const G = g(),
    left = s => due.filter(x => x.s === s).length,
    f = pve() || G.setupWin == null ? 0 : G.setupWin,
    done = s => tmkDefs(s).filter(M => M.set).length - left(s),
    t = done(f) <= done(1 - f) ? f : 1 - f;
  return left(t) ? t : left(1 - t) ? 1 - t : null;
}
/* step Set up: the equipment */
function plSetup() {
  const G = g();
  if (!plMap() || G.plOff || ![0, 1].some(s => tmkDefs(s).some(M => M.set))) return '';
  const due = plDue().filter(x => x.M.set),
    t = plTurnNow(due);
  return `<div class="box plask"><h3>Equipment set up before the battle</h3>${
    t == null
      ? '<p class="sm">✓ Every piece is on the map.</p>'
      : `<p><b style="color:${col(t)}">${esc(pname(t))}</b> places ${due.length === 1 ? 'the last' : 'the next'} piece, on the table and on the map:</p><div class="plw">${due.filter(x => x.s === t).map(x => plGo(t, x.M)).join('')}</div><button type="button" class="mini" data-a="pl-off">Go on without the map</button>`
  }</div>`;
}
/* everything else: what has just come into play, has been dropped or has to be moved, and which marker something is about */
function plAsk() {
  if (!g() || g().step === 'pre-deploy') return '';
  const due = plDue(),
    q = plWhich();
  if (!due.length && !q.length) return '';
  return `<div class="box plask"><h3>On the map</h3>${due
    .map(({ s, M }) => {
      const m = plEnt(s, M),
        v = esc(s + '|' + M.k);
      return `<div class="row">${plIco(M)}<b>${esc(M.n)}</b>${plIb(M)}${plWhoTag(s)}<span class="plsp"></span><button type="button" class="pri" data-a="pl-go" data-v="${v}">${m && m.mv ? 'Move' : 'Place'}</button><button type="button" data-a="pl-no" data-v="${v}">Skip</button></div>`;
    })
    .join('')}${q
    .map(x => `<p class="ask">${esc(x.t)}</p><div class="plw">${x.o.map(([v, n]) => `<button type="button" class="plq" data-a="pl-w" data-e="${x.e}" data-v="${esc(v)}">${esc(n)}</button>`).join('')}<button type="button" class="plq" data-a="pl-w" data-e="${x.e}" data-v="-">${x.no || 'Skip'}</button></div>`)
    .join('')}<button type="button" class="mini" data-a="pl-off">Go on without the map</button></div>`;
}
function onPlClick(a, t) {
  const G = g(),
    v = t.dataset.v;
  if (a === 'go') {
    if (t.closest('#step')) PLBACK = scrollY;
    S.tab = 'kz';
    render();
    K.place(v, { map: 1, back: 1 });
    return;
  }
  if (a === 'ops') {
    S.tab = 'kz';
    OPEN.add('pos');
    K.cmd('desel');
    render();
    noHold();
    document.querySelector('#kzinfo .posb').scrollIntoView({ block: 'center' });
    return;
  }
  if (a === 'no') plSkip(...v.split('|').map((x, i) => (i ? x : +x)));
  if (a === 'w') {
    push();
    plWhichSet(t.dataset.e, v);
  }
  if (a === 'off' || a === 'on') push();
  if (a === 'off') G.plOff = 1;
  if (a === 'on') delete G.plOff;
  render();
}

/* example/01-reference: Helpers, Chapter Tactics, tappable ploys and equipment of the example game */
const $x = id => document.getElementById(id);
const esc = s =>
  String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
const fin = v => (Math.round(v * 10) / 10).toFixed(1).replace('.0', '') + '"';
const fmt = v => fin(v);

/* v17: Chapter Tactics boxes, tappable equipment and ploys (EXW), object depth sort */
const CTD = (l, note) =>
  `<div class="ctds">${l.map(k => `<details class="ctd"><summary>${k}${note && note[k] ? ` <span style="font-weight:400;color:#a7a493">${note[k]}</span>` : ''}</summary><p>${KT_UI.tactic(k)}</p></details>`).join('')}</div>`;
/* words of the example missions that the tracker has no info box for: [pattern, key, kind, text]. Everything else (ploys, abilities, equipment, ops ...) is tappable by itself, with the text of the tracker */
const EXW = [
  ['Scouting', 'scou', 'Approved Ops 2024', 'After setting up: each player picks Equip, Ploy or Reposition in secret. Equip beats Ploy, Ploy beats Reposition, Reposition beats Equip; the winner decides who has the initiative in TP 1 (same choice: the player who did not have the initiative at setup decides).'],
  ['[Ii]nitiative cards?', 'inic', 'Approved Ops 2025 and 2026', 'Re-roll, ±1, ±2, ±3. After the roll-off, starting with the player who is losing, players alternate playing a card or passing until both pass. ±x changes your result up or down by x. A tie goes to the player who does not currently have the initiative. The loser of the roll-off gains the card with the number of the Turning Point (not in TP 4).'],
  ['Wreathe in [Ff]ire', 'wrea', 'Weapon · Miraculist · Limited 1', 'Atk 4, Hit 2+, damage 4 (critical 4), Blast 1", Blaze. She can use it within control range of an enemy: everyone else visible to and within 1" of her is hit, without cover, she is not.'],
  ['Initiate Transmission', 'intr', 'Mission action · Transmission · 1AP', 'An objective marker the operative controls is transmitting until the start of the next Turning Point. Not in TP 1, not within control range of an enemy.'],
];
/* EXW is filled further by the scenario files (30-coop, 40-nemesis, 50-ao24 ...): build the index on first use */
const EXWI = {};
let EXRE = null;
let EXL = EXW;
function exwIndex() {
  const k = EXW.length + ':' + (SC ? SC.id : '');
  if (EXRE && EXWI._k === k) return;
  /* the words of this example first: Purity Seals, for example, mean something else for each kill team */
  EXL = EXW.filter(e => SC && e.scn === SC.id).concat(EXW.filter(e => !e.scn));
  EXL.forEach(e => (EXWI[e[1]] = e));
  EXWI._k = k;
  /* operatives go first: Icon Bearer is the operative here, not its ability */
  EXL = exNames()
    .sort((a, b) => b[0].length - a[0].length)
    .map(([n, id]) => [n.replace(/[()"]/g, '\\$&'), 'op:' + id, 'op'])
    .concat(EXL);
  EXRE = new RegExp(EXL.map(e => '\\b(' + e[0] + ')(?![A-Za-zÄÖÜäöüß])').join('|'), 'g');
}
/* which rules the words of this example mission mean, for the tappable keywords (rules/glossary.js) */
function exCtx(sel) {
  const T = SC.teams || ['angel-of-death'].concat(SC.mode === 'pvp' ? ['plague-marines'] : []),
    o = sel && sel.k === 'op' && ST[cur].ops.find(x => x.id === sel.id);
  return {
    teams: o ? (T[o.s] ? [T[o.s]] : []) : T,
    nem: SC.mode === 'njo' || SC.mode === 'nvs',
    pve: SC.mode === 'pve',
    pack: SC.pack || 'ao25',
    nm: SC.nm || (SC.mode === 'njo' ? 'jo1' : ''),
    ms: SC.mode === 'pve' ? 'breach' : '',
    ops: SC.ops2 || [SC.crit].concat(SC.tac || []).filter(Boolean),
  };
}
/* the operatives of this example by their names: full, without the name of the team, last word; al of the scenario { name: id } for everything else. Only names that mean one operative
   (several Termagants, Aspirants ...: rules/glossary.js opens their datacard) */
function exNames() {
  const M = {},
    al = SC.al || {},
    add = (n, id) => (M[n] = M[n] && M[n] !== id ? '-' : id);
  SC.ops.forEach(([id]) => {
    const n = DC[id].n.replace(/ ".*"/, '').replace(/ \((.*)\)/, ' $1'),
      s = n.replace(/^(Plague Marine|Malignant|Sanctifier|(Assault |Heavy )?Intercessor) /, '');
    [DC[id].n, n, s, n.split(' ').pop()].filter((x, i, l) => l.indexOf(x) === i).forEach(x => add(x, id));
  });
  return Object.entries(Object.assign(M, al)).filter(([, v]) => v && v !== '-');
}
function exWrap(root) {
  if (!root) return;
  const w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, {
    acceptNode(n) {
      const p = n.parentElement;
      if (!p || p.closest('a,button,summary,select,option,.kw,.xw,#kx-pop h3,#kx-pop h4,.kx-plyb')) return NodeFilter.FILTER_REJECT;
      return NodeFilter.FILTER_ACCEPT;
    },
  });
  const L = [];
  exwIndex();
  while (w.nextNode()) L.push(w.currentNode);
  L.forEach(n => {
    const s = n.nodeValue;
    EXRE.lastIndex = 0;
    let m,
      last = 0,
      fr = null;
    while ((m = EXRE.exec(s))) {
      let gi = 1;
      while (gi < m.length && m[gi] === undefined) gi++;
      const e = EXL[gi - 1];
      if (!e) continue;
      if (!fr) fr = document.createDocumentFragment();
      if (m.index > last) fr.append(s.slice(last, m.index));
      const a = document.createElement('a');
      a.href = '#';
      a.className = e[2] === 'op' ? 'xo' : 'xw';
      a.dataset.pk = e[2] === 'op' ? e[1] : 'xw:' + e[1];
      a.textContent = m[0];
      a.setAttribute('onclick', 'return false');
      fr.append(a);
      last = m.index + m[0].length;
    }
    if (fr) {
      if (last < s.length) fr.append(s.slice(last));
      n.replaceWith(fr);
    }
  });
}
/* doors of the stronghold and ruins, found when the terrain is built */
let DOORS = [],
  FIXG = null;

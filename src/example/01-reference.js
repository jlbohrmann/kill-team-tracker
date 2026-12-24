/* example/01-reference: Helpers, Chapter Tactics, tappable ploys and equipment of the example game */
const $x = id => document.getElementById(id);
const esc = s =>
  String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
const fin = v => (Math.round(v * 10) / 10).toFixed(1).replace('.0', '') + '"';
const fmt = v => fin(v);

/* v17: Chapter Tactics boxes, tappable equipment and ploys (EXW), object depth sort */
const CTE = {
  Aggressive: 'Melee weapons have Rending: if you retain any critical successes, you can retain one of your normal successes as a critical success instead.',
  Sharpshooter:
    'When the operative shoots in an activation in which it did not Charge, Fall Back or Reposition, its bolt weapons have Accurate 1 and Severe.',
  Hardy: 'When the operative is shot at, defence dice results of 5+ are critical saves.',
  Stealthy:
    'When the operative is shot at and can retain cover saves, it retains one additional cover save, or one cover save as a critical save.',
};
const CTD = (l, note) =>
  `<div class="ctds">${l.map(k => `<details class="ctd"><summary>${k}${note && note[k] ? ` <span style="font-weight:400;color:#a7a493">${note[k]}</span>` : ''}</summary><p>${CTE[k]}</p></details>`).join('')}</div>`;
const EXW = [
  [
    'Combat Doctrine',
    'cd',
    'Strategy Ploy · Angels of Death · 1CP',
    'Select one doctrine; it applies to all your operatives until the end of the Turning Point. <b>Devastator:</b> ranged weapons have Balanced against targets more than 6" away. <b>Tactical:</b> ranged weapons have Balanced against targets within 6". <b>Assault:</b> melee weapons have Balanced. Balanced: re-roll one of your attack dice.',
  ],
  [
    'Cloud of Flies',
    'cof',
    'Strategy Ploy · Plague Marines · 1CP',
    'Place the Cloud of Flies marker. A Plague Marine wholly within 1" of it is obscured against shooters more than 3" away. The marker is removed in the next Ready step.',
  ],
  [
    'Contagion',
    'cont',
    'Strategy Ploy · Plague Marines · 1CP',
    'Until the end of the Turning Point, an enemy operative has −2" Move and the Hit stat of its weapons is worsened by 1 (not cumulative with being injured) if one of these is true: it has a Poison token and is visible to and within 3" of a Plague Marine; or it is visible to and within 3" of the Icon Bearer.',
  ],
  [
    'Lumbering Death',
    'lum',
    'Strategy Ploy · Plague Marines · 1CP',
    'Until the end of the Turning Point, Plague Marine weapons have Ceaseless (re-roll any dice showing one chosen result) if the operative moved no more than 3" in its activation, and always when retaliating.',
  ],
  [
    'Poisonous Demise',
    'pdem',
    'Firefight Ploy · Plague Marines · 1CP',
    'When a Plague Marine is incapacitated: each enemy operative visible to and within 3" of it gains a Poison token, or suffers 1 damage if it already has one.',
  ],
  ['Command Re-roll', 'crr', 'Firefight Ploy · core rules · 1CP', 'After rolling your attack or defence dice, re-roll one of them.'],
  [
    'Purity Seals',
    'pur',
    'Faction equipment · Angels of Death',
    'Once per Turning Point, when an Angels of Death operative shoots, fights or retaliates and you have two or more fails: discard one of them and retain another as a normal success.',
  ],
  [
    'Tilting Shields',
    'tilt',
    'Faction equipment · Angels of Death',
    'Once per Turning Point, when an Angels of Death operative fights or retaliates, after the enemy rolls its attack dice: in this sequence the enemy cannot retain results lower than 6 as critical successes (e.g. through Lethal, Rending or Severe).',
  ],
  [
    'Blight [Gg]renades?|Blight-Granaten?',
    'blg',
    'Faction equipment · Plague Marines',
    'Plague Marines have this ranged weapon, usable no more than twice per battle by the team: <b>Blight grenade</b> Atk 4, Hit 4+, Dmg 2/4, Range 6", Blast 2", Saturate, Severe, Poison. The Bombardier (Grenadier) uses it without counting towards the uses, with Hit improved by 1 and with Toxic.',
  ],
  ['Plague Rounds', 'plr', 'Faction equipment · Plague Marines', "The Plague Marines' boltguns and bolt pistols have Poison and Severe."],
  [
    'Explosive Grenades',
    'exg',
    'Universal equipment',
    'Frag grenade (Range 6", Blast 2", Saturate, Atk 4, Hit 4+, Dmg 2/4) and krak grenade (Range 6", Piercing 1, Saturate, Atk 4, Hit 4+, Dmg 4/5). Each counts as one use; the team has two uses in total.',
  ],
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
  EXRE = new RegExp(EXL.map(e => '\\b(' + e[0] + ')(?![A-Za-zÄÖÜäöüß])').join('|'), 'g');
}
/* which rules the words of this example mission mean, for the tappable keywords (rules/glossary.js) */
function exCtx(sel) {
  const T = SC.teams || ['angel-of-death'].concat(SC.mode === 'pvp' ? ['plague-marines'] : []),
    o = sel && sel.k === 'op' && ST[cur].ops.find(x => x.id === sel.id);
  return {
    teams: o ? (T[o.s] ? [T[o.s]] : []) : T,
    nem: SC.mode === 'njo',
    pve: SC.mode === 'pve',
    pack: SC.pack || 'ao25',
    nm: SC.mode === 'njo' ? 'jo1' : '',
    ms: SC.mode === 'pve' ? 'breach' : '',
    ops: SC.ops2 || (SC.mode === 'pvp' ? ['Secure', 'Plant Banner', 'Sweep & Clear'] : []),
  };
}
function exWrap(root) {
  if (!root) return;
  const w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, {
    acceptNode(n) {
      const p = n.parentElement;
      if (!p || p.closest('a,button,summary,select,option,.kw,.xw,h3,h4,.kx-plyb')) return NodeFilter.FILTER_REJECT;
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
      a.className = 'xw';
      a.dataset.pk = 'xw:' + e[1];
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

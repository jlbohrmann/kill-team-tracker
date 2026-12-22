/* example/01-reference: Helpers, Chapter Tactics, tappable ploys and equipment of the example game */
const $x = id => document.getElementById(id);
const esc = s =>
  String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
const fin = v => (Math.round(v * 10) / 10).toFixed(1).replace('.0', '') + '"';
const fmt = v => fin(v).replace('.', ',');

/* v17: Chapter Tactics boxes, tappable equipment and ploys (EXW), object depth sort */
const CTE = {
  Aggressive:
    'Nahkampfwaffen haben Rending: Behältst du einen kritischen Erfolg, darfst du einen normalen Erfolg in einen kritischen ändern.',
  Sharpshooter:
    'Schießt der Operator in einer Aktivierung ohne Charge, Fall Back oder Reposition, haben seine Bolt-Waffen Accurate 1 und Severe.',
  Hardy: 'Wird auf den Operator geschossen, sind Verteidigungswürfe ab 5 kritische Saves.',
  Stealthy:
    'Wird auf den Operator geschossen und darf er Cover-Saves behalten, behält er einen zusätzlichen Cover-Save oder einen Cover-Save als kritischen Save.',
};
const CTD = (l, note) =>
  `<div class="ctds">${l.map(k => `<details class="ctd"><summary>${k}${note && note[k] ? ` <span style="font-weight:400;color:#a7a493">${note[k]}</span>` : ''}</summary><p>${CTE[k]}</p></details>`).join('')}</div>`;
const EXW = [
  [
    'Combat Doctrine',
    'cd',
    'Strategy Ploy · Angels of Death · 1CP',
    'Wähle eine Doktrin; sie gilt für alle deine Operatoren bis zum Ende des Turning Point. <b>Devastator:</b> Fernkampfwaffen haben Balanced gegen Ziele weiter als 6". <b>Tactical:</b> Fernkampfwaffen haben Balanced gegen Ziele bis 6". <b>Assault:</b> Nahkampfwaffen haben Balanced. Balanced: einen deiner Angriffswürfel neu würfeln.',
  ],
  [
    'Cloud of Flies',
    'cof',
    'Strategy Ploy · Plague Marines · 1CP',
    'Lege den Cloud-of-Flies-Marker. Ein Plague Marine ganz bis 1" darum ist gegen Schützen weiter als 3" obscured. Der Marker wird im nächsten Ready-Schritt entfernt.',
  ],
  [
    'Contagion',
    'cont',
    'Strategy Ploy · Plague Marines · 1CP',
    'Bis zum Ende des Turning Point haben gegnerische Operatoren mit Gift-Token bis 3" an einem Plague Marine (oder am Icon Bearer) −2" Move, und ihre Waffen treffen 1 schlechter.',
  ],
  [
    'Lumbering Death',
    'lum',
    'Strategy Ploy · Plague Marines · 1CP',
    'Bis zum Ende des Turning Point haben die Waffen der Plague Marines Ceaseless (alle Würfel mit einem gewählten Ergebnis neu würfeln), wenn sich der Operator in seiner Aktivierung höchstens 3" bewegt hat, und immer beim Zurückschlagen.',
  ],
  [
    'Poisonous Demise',
    'pdem',
    'Firefight Ploy · Plague Marines · 1CP',
    'Wenn ein Plague Marine ausgeschaltet wird: Jeder gegnerische Operator bis 3" um ihn erhält einen Gift-Token, oder 1 Schaden, wenn er schon einen hat.',
  ],
  [
    'Command Re-roll',
    'crr',
    'Firefight Ploy · Grundregeln · 1CP',
    'Nachdem du deine Angriffs- oder Verteidigungswürfel geworfen hast, würfle einen davon neu.',
  ],
  [
    'Purity Seals',
    'pur',
    'Fraktionsausrüstung · Angels of Death',
    'Einmal pro Turning Point, wenn ein Angels-of-Death-Operator schießt, kämpft oder zurückschlägt und du zwei oder mehr Fehlwürfe hast: einen davon verwerfen und einen anderen als normalen Erfolg behalten.',
  ],
  [
    'Tilting Shields',
    'tilt',
    'Fraktionsausrüstung · Angels of Death',
    'Einmal pro Turning Point, wenn ein Angels-of-Death-Operator kämpft oder zurückschlägt, nachdem der Gegner seine Angriffswürfel gewürfelt hat: In dieser Sequenz darf der Gegner Ergebnisse unter 6 nicht als kritische Erfolge behalten (etwa durch Lethal, Rending oder Severe).',
  ],
  [
    'Blight [Gg]renades?|Blight-Granaten?',
    'blg',
    'Fraktionsausrüstung · Plague Marines',
    'Plague Marines haben diese Fernkampfwaffe, die das Team höchstens zweimal pro Schlacht einsetzen darf: <b>Blight grenade</b> Atk 4, Hit 4+, Dmg 2/4, Range 6", Blast 2", Saturate, Severe, Poison. Der Bombardier (Grenadier) nutzt sie ohne Verbrauch, mit Hit 1 besser und mit Toxic.',
  ],
  ['Plague Rounds', 'plr', 'Fraktionsausrüstung · Plague Marines', 'Boltguns und Bolt pistols der Plague Marines haben Poison und Severe.'],
  [
    'Explosive Grenades',
    'exg',
    'Universelle Ausrüstung',
    'Frag-Granate (Range 6", Blast 2", Saturate, Atk 4, Hit 4+, Dmg 2/4) und Krak-Granate (Range 6", Piercing 1, Saturate, Atk 4, Hit 4+, Dmg 4/5). Jeder Wurf verbraucht einen Einsatz; das Team hat insgesamt zwei.',
  ],
];
const EXWI = {};
EXW.forEach(e => (EXWI[e[1]] = e));
const EXRE = new RegExp(EXW.map(e => '\\b(' + e[0] + ')(?![A-Za-zÄÖÜäöüß])').join('|'), 'g');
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
      const e = EXW[gi - 1];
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

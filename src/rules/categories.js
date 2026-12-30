/* rules/categories: Titles that name a kind of effect (Strategy Ploy, Operative ability, Equipment ...) look like the effect badges: colour, outline and letter of SRC (rules/effects) */
/* Works on the finished page for every screen, box, team and example game, like the tappable keywords (kwify calls it first). A new name of a category = one entry here.
   Texts, buttons and lists stay as they are; class cat-t marks a title that is not found by CATEL */
const CATS = [
  ['S', 'Strategy Ploys?|Combat Doctrine'],
  ['F', 'Firefight Ploys?'],
  ['R', "Faction [Rr]ules?|Chapter Tactics?|Boons? of Tzeentch"],
  ['A', 'Operative abilit(?:y|ies)|Unique actions?'],
  ['E', '(?:Universal|Faction) equipment'],
  ['W', 'Weapon rules?'],
  ['C', 'Core [Rr]ules?|Killzone rules?|Terrain traits?'],
  ['M', '(?:Mission|Nemesis|NPO) rules?|(?:Nemesis|Faction) traits?|NEMESIS core rules?|NPO abilit(?:y|ies)'],
];
/* words that are only a category when they are the whole title */
const CATS1 = [
  ['A', 'Abilities'],
  ['E', 'Equipment'],
  ['C', 'Terrain'],
];
const CATRE = new RegExp('(^\\s*|[:·] )(?:' + CATS.map(c => `(${c[1]})(?=$|[\\s:,·(])`).concat(CATS1.map(c => `(${c[1]})(?=\\s*(?:$|[(·]))`)).join('|') + ')');
const CATL = CATS.concat(CATS1).map(c => c[0]);
const CATEL = 'h2,h3,h4,h5,dt,summary,label.f>span,p.sm>b:first-child,.isub,.ih,.st,.sm.mut,.cat-t';
const catL = (c, t) => `<span class="cat" style="--s:${SRC[c][1]}">${srcB(c)}<span>${esc(t)}</span></span>`;
/* letter of the category a title names, '' = none */
const catOf = t => {
  const m = CATRE.exec(t);
  return m ? CATL[m.slice(2).findIndex(Boolean)] : '';
};
function catify(root) {
  const L = [...root.querySelectorAll(CATEL)];
  if (root.matches(CATEL)) L.push(root);
  L.forEach(el => {
    if (el.querySelector('.cat,.srcb') || el.closest('.cat') || (el.matches('.sm.mut') && el.textContent.length > 60)) return;
    const w = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
    while (w.nextNode()) {
      const n = w.currentNode,
        m = !n.parentElement.closest('button:not(#rqk button),select,.kw,script,style') && CATRE.exec(n.nodeValue);
      if (!m) continue;
      const i = m.index + m[1].length,
        k = m.slice(2).findIndex(Boolean),
        r = n.splitText(i);
      r.nodeValue = r.nodeValue.slice(m[k + 2].length);
      r.before(document.createRange().createContextualFragment(catL(CATL[k], m[k + 2])));
      break;
    }
  });
}

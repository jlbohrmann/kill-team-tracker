/* core/lang: other languages. The code stays English; a language is one file with a dictionary (src/lang/<key>.js), applied to every text on its way to the screen */
/* window.KTX.langs.de = { n: 'Deutsch', t: { 'English text': 'translation', 'Turning Point {1} of {2}': '…{1}…{2}…' }, kw: { ca: 'Gegenangriff\\w*' } }
   t = whole texts between two tags; {1}, {2} … stand for anything and are translated themselves. t can also be a function (tools/test-lang.cjs).
   kw = how a keyword of rules/keywords is written in this language (regular expression). What is missing stays English. Guide: EXTENDING.md, "Languages".
   As long as no language is registered, nothing here runs and the setup shows no choice. */
const LANGS = window.KTX.langs || {};
const LANG = (() => {
  try {
    const k = localStorage.getItem('kt-lang');
    return Object.hasOwn(LANGS, k) ? k : '';
  } catch (e) {
    return '';
  }
})();
const setLang = k => {
  localStorage.setItem('kt-lang', k);
  location.reload();
};
/* a text in the chosen language */
const tr = (() => {
  if (!LANG) return s => s;
  const { t = {} } = LANGS[LANG];
  if (typeof t === 'function') return t;
  const pats = Object.keys(t)
      .filter(k => /\{\d\}/.test(k))
      .sort((a, b) => b.length - a.length)
      .map(k => ({ v: t[k], n: k.match(/\{\d\}/g), re: new RegExp('^' + k.split(/\{\d\}/).map(x => x.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('(.+?)') + '$') })),
    done = new Map();
  const one = s => {
    if (Object.hasOwn(t, s)) return t[s];
    for (const p of pats) {
      const m = p.re.exec(s);
      if (m) return p.v.replace(/\{\d\}/g, x => (p.n.includes(x) ? tr(m[p.n.indexOf(x) + 1]) : x));
    }
    return s;
  };
  return s => {
    if (!done.has(s)) done.set(s, /[A-Za-z]/.test(s) ? s.replace(/^(\s*)([^]*?)(\s*)$/, (_, a, x, b) => a + one(x.replace(/\s+/g, ' ')) + b) : s);
    return done.get(s);
  };
})();
/* node -> the translation we wrote, so that it is not translated again; the keyword marker adds the parts into which it splits a text */
const LANGDONE = new WeakMap();
if (LANG) {
  document.documentElement.lang = LANG;
  const ours = LANGDONE,
    ATT = ['title', 'aria-label', 'placeholder', 'label'];
  const text = n => {
    if (ours.get(n) === n.nodeValue || !/[A-Za-z]/.test(n.nodeValue) || (n.parentElement && n.parentElement.closest('script,style,textarea,[translate=no]'))) return;
    const v = tr(n.nodeValue);
    ours.set(n, v);
    if (v !== n.nodeValue) n.nodeValue = v;
  };
  const attr = (e, a) => {
    const v = e.getAttribute(a),
      o = ours.get(e) || {};
    if (!v || o[a] === v) return;
    o[a] = tr(v);
    ours.set(e, o);
    if (o[a] !== v) e.setAttribute(a, o[a]);
  };
  const walk = n => {
    if (n.nodeType === 3) return text(n);
    if (n.nodeType !== 1) return;
    [n, ...n.querySelectorAll('[' + ATT.join('],[') + ']')].forEach(e => ATT.forEach(a => attr(e, a)));
    const w = document.createTreeWalker(n, NodeFilter.SHOW_TEXT);
    while (w.nextNode()) text(w.currentNode);
  };
  /* before the next picture, and before the keywords are marked (rules/keywords waits for that) */
  new MutationObserver(l => l.forEach(m => (m.type === 'childList' ? m.addedNodes.forEach(walk) : m.type === 'attributes' ? attr(m.target, m.attributeName) : text(m.target)))).observe(document.documentElement, {
    childList: true,
    subtree: true,
    characterData: true,
    attributes: true,
    attributeFilter: ATT,
  });
  walk(document.documentElement);
  /* the labels on the maps are drawn */
  const C = CanvasRenderingContext2D.prototype;
  ['fillText', 'strokeText', 'measureText'].forEach(k => {
    const f = C[k];
    C[k] = function (s, ...a) {
      return f.call(this, tr(String(s)), ...a);
    };
  });
}

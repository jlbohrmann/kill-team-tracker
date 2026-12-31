/* rules/ploy-price: What a ploy costs, and the abilities that make it free or allow it at another moment */
/* has this player selected this faction equipment, in the setup or with the scouting option Equip? */
const eqHas = (s, n) => {
  const G = g(),
    p = S.cfg.p[s] || {};
  return G && G.eq && G.eq[s] ? 'f:' + n in G.eq[s] : !!(p.equip && p.equip['f:' + n]);
};
const ployBy = (s, n) => ((S.cfg.p[s] || {}).ploys || []).find(x => x.n === n);
/* why this ploy costs 0CP right now: a rule that the tracker can check by itself ('fr') or the scouting ploy ('sc'); '' = normal price */
function freeP(s, x) {
  const G = g(),
    a = G && G.act;
  if (!G || !x) return '';
  if (x.n === 'Wrath of Vengeance' && a && a.s === s && a.ca && eqHas(s, 'Chapter Reliquaries') && G.ops[s].find(o => o.id == a.id).order === 'E') return 'fr';
  /* Adaptive Orders: the Watchmaster has not issued an order as a gambit in this Turning Point */
  if (x.n === 'Inspirational Leadership' && a && a.s === s && !a.ca && G.ops[s].find(o => o.id == a.id).tpl === 'dkwm' && !gmUsed(s, 'ord')) return 'fr';
  /* selected instead of an operative (ui/loadouts) */
  if (free0(s).includes(x.n) || hook1('freeP', s, x)) return 'fr';
  return x.t === 'S' && G.tp === 1 && G.step === 'gambit' && G.freeP && G.freeP[s] ? 'sc' : '';
}
/* additional CP that a rule of the opponent demands for this ploy (hook ployUp), and what it costs now */
const ployUp = (s, x) => (g() ? hook1('ployUp', s, x) || 0 : 0);
const ployC = (s, x) => (freeP(s, x) ? 0 : +x.c || 0) + ployUp(s, x);
/* Abilities that let a player use a ploy in another way than for its price at its normal moment. Each way gets a button of its own:
   {k: ability, v: selection that comes with it, n: text of the button, c: CP}. What the tracker cannot see (positions) is part of the text. */
function ployWays(s, x) {
  const G = g(),
    a = G && G.act,
    L = [];
  if (!G || !x || x.id === 'cr' || gbNpo(s) || G.used[s][x.id]) return L;
  const has = k => alive(s).some(o => o.tpl === k),
    own = !!a && a.s === s;
  if (x.n === 'Contagion' && isT(s, 'plague-marines') && has('icon')) L.push({ k: 'icon', n: x.n + ': Icon Bearer in enemy territory', c: 0 });
  L.push(...hookL('ways', s, x));
  if (!isT(s, 'angel-of-death')) return L;
  const hero = has('cap') && (G.hlTP || {})[s] !== G.tp;
  if (x.n === 'Combat Doctrine') {
    /* Doctrine Warfare: each of these doctrines once per battle for 0CP */
    const free = [...new Set((has('asg') ? ['Assault', 'Tactical'] : []).concat(has('isg') ? ['Devastator', 'Tactical'] : []))].filter(v => !((G.dw || [])[s] || {})[v]);
    if (G.step === 'gambit') free.forEach(v => L.push({ k: 'dw', v, n: 'Doctrine Warfare: ' + v, c: 0 }));
    /* Heroic Leader: when an operative is activated */
    if (G.step === 'fire' && hero && own && !a.ca && !a.acts.length)
      ['Devastator', 'Tactical', 'Assault'].forEach(v => L.push({ k: 'hl', v, n: v, c: free.includes(v) ? 0 : +x.c }));
  } else if (x.t === 'F' && hero && a && !freeP(s, x)) {
    const n = x.n + ': Heroic Leader';
    if (x.n === 'Adjust Doctrine') L.push({ k: 'hl', n: n + ' (Captain not within enemy control range)', c: 0 });
    else if (own ? G.ops[s].find(o => o.id == a.id).tpl === 'cap' : a.atk && !a.atk.hand && (dOp(1) || {}).tpl === 'cap') L.push({ k: 'hl', n, c: 0 });
    else if (!own && a.atk && a.atk.hand) L.push({ k: 'hl', n: n + ' (for the Captain)', c: 0 });
  }
  return L;
}
/* can this ploy be used now, for its price or in one of these ways? */
const ployOpen = (s, x) => [null, ...ployWays(s, x)].some(w => !ployWhy(s, x, w));
const wayId = w => w.k + ':' + (w.v || '');
const wayBtns = (s, x) =>
  ployWays(s, x)
    .map(w => {
      const why = ployWhy(s, x, w);
      return `<span class="pw"><button data-a="ploy" data-s="${s}" data-id="${esc(x.id)}" data-w="${wayId(w)}" title="${esc(why || plk(s, x))}" ${why ? 'disabled' : ''}>${esc(w.n)}<i>${w.c}CP</i></button>${nib({ dw: 'Doctrine Warfare', hl: 'Heroic Leader', cmn: 'Commune', tv: 'Tempestus Veteran' }[w.k] || x.n, s)}</span>`;
    })
    .join('');
/* the ploy was used in this way (on) or is taken back */
function wayMark(s, x, w, on) {
  const G = g();
  tmRun('way', s, x, w, on);
  if (w.k === 'hl') (G.hlTP = G.hlTP || {})[s] = on ? G.tp : 0;
  if (!w.v) return;
  if (on) G.pch[s][x.n] = w.v;
  if (w.c) return;
  G.dw = G.dw || {};
  G.dw[s] = Object.assign({}, G.dw[s], { [w.v]: on ? 1 : 0 });
}
/* a doctrine that Doctrine Warfare made free cannot be exchanged for another one, except with Adjust Doctrine */
function wayFixed(s, x) {
  const G = g(),
    p = ((G.paid || [])[s] || {})[x.id],
    ad = ployBy(s, 'Adjust Doctrine');
  return !!(p && p.w && p.w.v && !p.c && !(ad && G.used[s][ad.id]));
}
/* Heroic Leader in the Firefight phase: Combat Doctrine when an operative is activated */
function heroHtml(s) {
  const x = ployBy(s, 'Combat Doctrine'),
    h = x && g().step === 'fire' ? wayBtns(s, x) : '';
  return h
    ? `<div class="box" style="margin-bottom:8px"><p class="sm" style="margin:0 0 6px"><b>Heroic Leader:</b> once per Turning Point you can use Combat Doctrine now, before the first action (Captain in the killzone, not within enemy control range).</p><div class="acts">${h}</div></div>`
    : '';
}

/* ui/npo-loadouts: Weapons of the NPOs: which datacard allows what (lo in NPOW, table NLO), how many of them can have a special weapon, the choice in the setup and for reinforcements */
/* A loadout = ['Weapon + Weapon', n, group, behaviour]. n = only 1 in n NPOs with this datacard can have it, 0 = any number.
   All loadouts of a group share one limit. The behaviour is only given when it differs from the usual one of the datacard.
   The choice is kept as the text of the loadout: C.npo[].lo, C.nnpo[].lo, and on the operative o.lo = [weapon, weapon]. */
const nloOf = k => (NPOW[k] || {}).lo || NLO[k] || null;
/* the usual weapons, for an NPO that was just added; undefined = the datacard offers no choice */
const nloDef = k => (nloOf(k) || [[]])[0][0];
const nloGet = (k, v) => (nloOf(k) || []).find(x => x[0] === v) || null;
/* the weapon rows of the datacard that this loadout has; without a loadout (older saved games) all of them */
const nloWps = (k, v, wp) => {
  const x = nloGet(k, v),
    has = x && loSplit([x[0]]);
  return has ? wp.filter(w => has.includes(wpBase(w[0]))).map(w => [w[0].replace('*', '')].concat(w.slice(1))) : wp;
};
const nloName = k => (NPOC[k] || [])[0] || (NPOD[k] || [])[1];
/* gives an NPO of the Nemesis Dossier these weapons, with the behaviour and the rules that depend on them */
function nloArm(o, v) {
  const d = NPOD[o.dc],
    x = nloGet(o.dc, v);
  if (!x) return o;
  o.lo = loSplit([v]);
  o.beh = x[3] || d[7];
  o.tpx.wp = nloWps(o.dc, v, d[9].map(w => w.slice(0, 7)));
  o.tpx.opt = '';
  o.tpx.ab = d[11].filter(a => a[0] !== 'Shield' || /shield/.test(v));
  return o;
}
/* with a weapon that is Heavy (Dash only) a Marksman performs Dash before Reposition: the places of its list in the order they are asked */
function nloOrder(o, n) {
  const l = Array.from({ length: n }, (_, i) => i),
    K = behKeys(o.beh),
    r = K.indexOf('rep'),
    d = K.indexOf('dash');
  if (o.dc && o.lo && o.beh === 'nM' && r >= 0 && d > r && o.tpx.wp.some(w => /Heavy \(Dash only\)/.test(w[6] || ''))) [l[r], l[d]] = [d, r];
  return l;
}
/* the NPOs of the selection as [datacard, loadout, own name] */
const nloSel = () => (nem() ? nC().nnpo.map(n => [n.k, n.lo, n.name]) : S.cfg.npo.map(n => [n.card, n.lo, n.name]));
/* the name of an NPO, with a number when there are several of its kind */
const nloNm = (L, j) => L[j][2] || nloName(L[j][0]) + (L.filter(x => x[0] === L[j][0]).length > 1 ? ' ' + L.slice(0, j + 1).filter(x => x[0] === L[j][0]).length : '');
/* limits that apply to these NPOs: {k, n: NPOs with the datacard, in, g: group, has: with such a weapon, max} */
function nloLimits(L) {
  return [...new Set(L.map(x => x[0]))].flatMap(k => {
    const lo = nloOf(k) || [],
      own = L.filter(x => x[0] === k);
    return [...new Set(lo.filter(x => x[1]).map(x => x[2]))].map(gr => {
      const l = lo.filter(x => x[2] === gr);
      return { k, n: own.length, in: l[0][1], g: gr, has: own.filter(x => l.some(y => y[0] === x[1])).length, max: Math.floor(own.length / l[0][1]) };
    });
  });
}
const nloOver = L =>
  nloLimits(L)
    .filter(x => x.has > x.max)
    .map(x => `${nloName(x.k)}: ${x.has} with ${x.g}, allowed ${x.max ? 'no more than ' + x.max : 'none'} (1 in ${x.in}, you have ${x.n}).`);
/* What breaks the selection rules of the NPOs. A hint like loLegal for kill teams, the game can start all the same */
function npoLegal() {
  const L = nloSel(),
    w = [];
  if (!nem()) {
    const tot = sum(S.cfg.npo.map(n => NPOC[n.card][4])),
      cap = MISSIONS[S.cfg.mission][1];
    if (tot > cap) w.push(`${tot} wounds in total, this mission allows up to ${cap}. Only go above that on purpose, for a harder game.`);
  }
  w.push(...nloOver(L));
  const miss = L.map((x, j) => (nloOf(x[0]) && !nloGet(x[0], x[1]) ? nloNm(L, j) : '')).filter(Boolean);
  if (miss.length) w.push(SSL.loMiss(miss.join(', ')));
  return w;
}
const nloWarn = (l, t) => (l.length ? `<div class="box legal" role="status"><p><b>${t}</b></p><ul class="sm rl">${l.map(x => `<li>${esc(x)}</li>`).join('')}</ul></div>` : '');
/* the weapons of one NPO: at = data of its buttons. Each button is one loadout of the datacard */
function nloBox(k, v, nm, at) {
  const L = nloOf(k),
    wp = NPOD[k] ? NPOD[k][9] : NPOW[k].wp,
    G = loGroups(wp, L.map(x => loSplit([x[0]])), 1),
    val = b => (b.q ? b.q.join(' + ') : b.v);
  return loBox(nm, wp, G, !nloGet(k, v), b => val(b) === v, () => 1, b => `${at} data-v="${esc(val(b))}"`, b => (nloGet(k, val(b))[1] ? ` <small>1 in ${nloGet(k, val(b))[1]}</small>` : ''));
}
const nloLimTxt = L =>
  nloLimits(L)
    .map(x => `<li>${esc(nloName(x.k))}, ${esc(x.g)}: <b style="${x.has > x.max ? 'color:var(--redt)' : ''}">${x.has} of ${x.max}</b> (1 in ${x.in})</li>`)
    .join('');
/* the weapons below the list of NPOs, and the note about the selection rules */
function nloHtml() {
  const L = nloSel(),
    at = `data-a="${nem() ? 'n:nlo' : 'nlo'}"`,
    l = L.map((x, j) => (nloOf(x[0]) ? nloBox(x[0], x[1], nloNm(L, j), `${at} data-j="${j}"`) : '')).join(''),
    lim = nloLimTxt(L),
    w = npoLegal();
  return `${l ? `<h3>Weapons${ib('su|nlo', 'How to select the weapons of NPOs')}</h3><div class="los lob">${l}</div>${lim ? `<p class="sm" style="margin:8px 0 0">Special weapons</p><ul class="sm rl">${lim}</ul>` : ''}` : ''}${L.length ? nloWarn(w, 'Not a legal selection') || '<p class="sm" style="color:var(--ok)">✓ This selection follows the rules for NPOs.</p>' : ''}`;
}
/* the NPOs that were set up as reinforcements this Turning Point: their weapons. All NPOs of the battle count for the limits, incapacitated ones too */
const nloAll = () => g().ops[1].filter(o => o.dc).map(o => [o.dc, (o.lo || []).join(' + '), o.name]);
function nloReinHtml() {
  const G = g(),
    N = G.ops[1].filter(o => o.dc && o.setTP === G.tp && !o.inc && o.st === 'R' && nloOf(o.dc)),
    L = nloAll(),
    K = N.map(o => o.dc),
    own = L.filter(x => K.includes(x[0])),
    lim = nloLimTxt(own);
  return N.length
    ? `<h4 class="ask">Weapons of the reinforcements${ib('su|nlo', 'How to select the weapons of NPOs')}</h4><div class="los lob">${N.map(o => nloBox(o.dc, (o.lo || []).join(' + '), o.name, `data-a="n:nlr" data-id="${esc(String(o.id))}"`)).join('')}</div>${lim ? `<p class="sm" style="margin:8px 0 0">Special weapons, all NPOs of this battle</p><ul class="sm rl">${lim}</ul>` : ''}${nloWarn(nloOver(own), 'Too many special weapons')}`
    : '';
}

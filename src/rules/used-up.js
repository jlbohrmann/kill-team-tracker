/* rules/used-up: What is used up: weapons with Limited x, grenades, equipment once per Turning Point. Counts each use and gives it back when its action is taken back */
/* A use = {k, s: player, n: name, id}
   k = lim  weapon n of the operative id with Limited x, counted in o.lim[n] for the battle
       eq   equipment n with a number of uses: G.eq[s][n] = uses left
       tp   faction equipment once per Turning Point: onceUsed() in rules/equipment-dice
       bat  weapon n of faction equipment once per battle (G.once)
       per  rule n that some operatives can use once per Turning Point (G.once)
   The uses of an action are the 6th field of its entry in G.act.acts. */
const limOf = x => +(/\bLimited (\d+)/.exec((x && x[6]) || '') || [0, 0])[1];
function useSet(u, back) {
  const G = g(),
    q = back ? -1 : 1;
  if (u.k === 'eq') G.eq[u.s][u.n] -= q;
  else if (u.k === 'tp') onceSet(u.s, u.n, !back);
  else if (u.k === 'per' || u.k === 'bat') {
    if (back) delete G.once[u.s][u.n];
    else onceDo(u.s, u.n);
  } else {
    const o = G.ops[u.s].find(x => x.id == u.id);
    if (o) o.lim = Object.assign({}, o.lim, { [u.n]: Math.max(0, ((o.lim || {})[u.n] || 0) + q) });
  }
}
/* what one action with the weapon row x uses, with left = uses left; null = nothing is counted.
   The 8th field of a row says which equipment the weapon comes from, {} = a rule that is not counted (rules in dice/team-helpers: wpsOf) */
function useOf(s, o, x) {
  const q = x[7],
    G = g();
  if (!G) return null;
  if (q) return !q.k ? null : { k: q.k, s, n: q.n, left: q.k === 'eq' ? (G.eq[s] || {})[q.n] || 0 : q.k === 'per' ? (onceTP(s, q.n) === G.tp ? 0 : 1) : q.k === 'bat' ? (onceTP(s, q.n) ? 0 : 1) : onceLeft(s, q.n) ? 1 : 0 };
  const n = limOf(x);
  return n && o ? { k: 'lim', s, n: x[0], id: o.id, left: Math.max(0, n - ((o.lim || {})[x[0]] || 0)) } : null;
}
/* reason why an operative cannot use this weapon now, '' = possible */
function wpNo(a, s, o, x) {
  const u = useOf(s, o, x);
  return u && !u.left ? 'no uses left' : wpWhy(a, o, x);
}
/* notes uses with the action number i of the active operative */
function useBook(i, L) {
  const x = g().act.acts[i];
  L = L.filter(Boolean);
  L.forEach(u => useSet(u));
  x[5] = L.map(({ k, s, n, id }) => ({ k, s, n, id }));
}
/* The attack on the table was made, so its weapons have been used: once per action, however many targets it has (Core Rules, Limited x).
   The weapon of a Shoot action is noted for the second one (shot2 in rules/action-limits).
   In the free dice helper every "Apply damage" counts, but not another target of the same Blast or Torrent weapon */
function useAtk() {
  const d = D(),
    a = frActOf(),
    t = a && a.atk,
    L = [0, 1]
      .filter(w => !w || d.mode === 'fight')
      .map(w => {
        const s = w ? d.ds : d.as,
          o = dOp(w),
          x = o && findWp(w ? 'dw' : 'aw', d[w ? 'dw' : 'aw'].n);
        return x && useOf(s, o, x);
      })
      .filter(Boolean);
  if (!g()) return;
  manLog();
  if (t) {
    const e = a.acts[t.i],
      x = t.k === 'sht' && !e[6] && findWp('aw', d.aw.n);
    if (!e[5]) useBook(t.i, L);
    if (x) {
      e[1] += shotMore(a, dOp(0), x);
      e[6] = x[0];
    } else if (t.k === 'fgt' && !e[6]) e[6] = d.aw.n;
    return;
  }
  const same = u => a.acts.some(x => (x[5] || []).some(y => y.k === u.k && y.n === u.n));
  if (a && (rl(d.aw, 'blast') || rl(d.aw, 'tor')) && L.length && L.every(same)) return;
  L.forEach(u => useSet(u));
}
/* uses left of a weapon on the datacard, for its token */
const limLeft = (s, o, n) => {
  const x = ((tplOf(s, o) || {}).wp || []).find(y => y[0] === n);
  return x ? limOf(x) - ((o.lim || {})[n] || 0) : 1;
};

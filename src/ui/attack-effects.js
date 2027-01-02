/* ui/attack-effects: Box "Active effects" of an attack: everything that applies to the attacker and to the defender, always complete and in the same place (Herbert, 1 Jan 2027) */
/* Used in every stage of a guided attack (dice/attack), in the Dice tab and its free mode; the example missions draw their own list with the same function (KT_UI.fxBoth).
   One effect: { c kind (SRC), n name, sh short addition, bad = to its disadvantage, t text for the title }. The names become tappable by themselves (rules/keywords) */
const afChip = e =>
  `<span class="fxc${e.bad ? ' bad' : ''}" style="--s:${SRC[e.c][1]}" title="${esc(SRC[e.c][0] + ': ' + e.n + (e.t ? ', ' + e.t : ''))}">${srcB(e.c)}<span><span>${esc(e.n)}</span>${e.sh ? ` <b>${esc(e.sh)}</b>` : ''}</span></span>`;
/* sides: [{ n name, c colour, w weapon, team, L effects }] */
const fxBoth = sides =>
  `<div class="afx"><h4>Active effects in this attack</h4>${sides
    .map(
      (x, i) =>
        `<div class="afs" style="--c:${x.c}"${x.team ? ` data-kwt="${esc(x.team)}"` : ''}><p><b>${[i ? 'Defender' : 'Attacker', x.n].filter((n, j) => !j || !/^(Attacker|Defender|Target)$/.test(n)).map(esc).join(': ')}</b>${x.w ? `, ${esc(x.w)}` : ''}</p>${x.L.length ? `<div class="fxr">${x.L.map(afChip).join('')}</div>` : '<p class="hint">None</p>'}</div>`,
    )
    .join('')}</div>`;
/* the same rule under two names: “Accurate 1” and “Accurate 2”, “Enhanced Violence” and “Enhanced Violence: Balanced” */
const afKey = n => glBare(n).toLowerCase().replace(/^cover \(.*/, 'cover').replace(/ \d+\+?"?$/, '');
function afList() {
  const L = [];
  L.put = (n, c, x) => {
    if (!n) return;
    const k = afKey(n),
      o = L.find(e => e.k === k || k.startsWith(e.k + ':'));
    if (!o) L.push(Object.assign({ k, n, c: c || srcOf(n) }, x));
    else if (o.k === k && /\d/.test(n) && parseInt(n.match(/\d+/)) > parseInt((o.n.match(/\d+/) || [0])[0]) && !/^lethal/.test(k)) o.n = n;
  };
  return L;
}
/* everything that applies to side i (0 attacker, 1 defender) in the attack of the dice helper */
function afSide(i) {
  const d = D(),
    L = afList(),
    shoot = d.mode === 'shoot',
    m = shoot ? 's' : 'f',
    s = i ? d.ds : d.as,
    o = dOp(i),
    R = d.res,
    w = i ? (shoot ? null : d.dw) : d.aw,
    grp = i ? (shoot ? 'd' : 'b') : 'a',
    note = l => l.forEach(([n, t]) => L.put(n, '', { t }));
  /* the weapon: printed rules and those that other rules give it */
  if (w) {
    Object.keys(WRK).forEach(k => {
      const v = WRK[k][3].includes(m) && rl(w, k);
      if (v) L.put(rname(k, v), 'W');
    });
    (w.x || []).forEach(x => L.put(x, 'W'));
  }
  const A = evalAtk(0, R ? R.a : []);
  if (!i || !shoot) note((i ? evalAtk(1, R ? R.b || [] : []) : A).L);
  else {
    const P = defPlan(A),
      X = resolveShot(A, R ? R.d.slice(0, P.roll) : [], P),
      have = afSideW(d.aw, m);
    note(P.L.filter(([n]) => !have.includes(afKey(n))));
    X.by.flat().forEach(n => L.put(n));
    if (autoCrit5()) L.put(autoCrit5());
  }
  note(effDmg(i ? 'aw' : 'dw', i).L.filter(([n]) => !(shoot && !i) && !/^(Toxic|Mob)$/.test(n)));
  if (w) note(effDmg(i ? 'dw' : 'aw', 1 - i).L.filter(([n]) => /^(Toxic|Mob)$/.test(n)));
  if (!shoot || i) {
    const dr = drRule(i);
    if (dr) L.put(dr[0]);
  }
  rList(i).forEach(e => L.put(e.n));
  if (FRM) FRON[i].forEach(e => L.put(e.n + (e.x ? ': ' + e.x : ''), e.g));
  if (R) rrRules(grp).forEach(r => !r.cp && !/^(cr|fre|team)$/.test(r.k) && L.put(r.n));
  if (o && g()) {
    atkFxL().forEach(([n, sd]) => sd === s && L.put(n, 'F'));
    fxOwn(s, o).forEach(e => L.put(e.n, e.c, { sh: e.sh, bad: e.bad, t: e.t }));
    fxPloys(s, o).forEach(e => L.put(e.n, e.c, { bad: e.bad, t: e.t, sh: e.cond ? 'only if ' + e.cond : '' }));
  }
  return L;
}
/* weapon rules of the attacker: they stand in its own list, not in the one of the defender */
const afSideW = (w, m) => Object.keys(WRK).filter(k => WRK[k][3].includes(m) && rl(w, k)).map(k => afKey(rname(k, rl(w, k))));
function afBox() {
  const d = D(),
    nm = FRM ? freeNames() : [0, 1].map(i => (dOp(i) || {}).name || (i ? (d.mode === 'shoot' ? 'Target' : 'Defender') : 'Attacker'));
  return fxBoth([0, 1].map(i => ({ n: nm[i], c: FRM ? freeCol(i) : col(i ? d.ds : d.as), w: i && d.mode === 'shoot' ? '' : d[i ? 'dw' : 'aw'].n, team: FRM ? S.cfg.p[i].team : teamOf(i ? d.ds : d.as), L: afSide(i) })));
}

/* rules/control: Who controls a marker? Worked out from the operatives on the map: total APL of those that contest it (within control range), with every rule that counts there.
   The rules of a team stand in its file as `ctl` (addTeam), a list of { n name of the rule, if(s) condition and one of these:
     op [keys], me +1 or -1: APL of these operatives, as: value instead of their APL (max: 1 = only if that is more), no: 1 = they never contest, win: 1 = they control whatever they contest
     foe -1: total APL of the enemy, if one of the enemies that contest it is within d inches of one of its places at(s)
     own +1: total APL of the own operatives, if one of them contests it and the marker is within d inches of one of its places at(s)
     sel 1: only at the marker that the rule has selected; it is chosen in the box of the marker, G.ctm[s][name] = 'obj1', or mk = team marker standing on it
     far 1: the operative with the rule contests the selected marker from any distance with an APL of 1 and controls it as long as the enemy does not
     node(s) places that count like an operative with the APL apl; apl 0 = they only control what no enemy contests }
   tok: name of a token instead of op. Against an enemy operative: foeTok (its token) or foeIs(s, o) with me, or zero: 1 = it cannot control markers */
const MCTL = {};
const ctlOps = (s, k) => alive(s).filter(o => isTeamOp(o) && inKz(o) && k.includes(o.tpl));
/* places of operatives (their keys) and of team markers, to measure from */
const ctlAt = (s, k) => ctlOps(s, k).map(mPl).filter(Boolean);
const ctlMk = (s, re) => mOwnMk(s, M => re.test(M.k));
const ctlL = s => (MCTL[teamOf(s)] || []).filter(e => s < 2 && !gbNpo(s) && (!e.if || e.if(s)));
const ctlIs = (e, o) => (e.op ? e.op.includes(o.tpl) : e.tok ? hasTok(o, e.tok) : !!e.is && e.is(sideOf(o), o));
/* is marker Q the one that the rule has selected? */
function ctlSel(s, e, Q) {
  const l = e.mk ? ctlMk(s, e.mk) : [];
  return l.length ? l.some(m => mGap(m, Q) < 0.3) : (((g().ctm || [])[s] || {})[e.n] || '') === Q.m;
}
const ctlHere = (s, e, Q) => !e.sel || ctlSel(s, e, Q);
/* the objective marker i now: { t: [total of each player], w: 0 | 1 | 2 = nobody | null = not certain, l: [[player, line]], old: operatives without a current place } */
function ctlOf(i) {
  if (!mOn()) return null;
  const Q = mObj().find(q => q.m === 'obj' + i),
    m = mkNow()[i],
    S3 = [0, 1, 2].filter(s => (g().ops[s] || []).length);
  if (m && m.c) return { t: [0, 1, 2].map(s => (sideOf(m.c) === s ? 1 : 0)), w: sideOf(m.c), l: [[sideOf(m.c), `${m.c.name} carries it`]], old: [] };
  if (!Q || !posOn().length) return null;
  return mMemo('ctl' + i + JSON.stringify([g().ctm, g().hkF, g().xvJ, S3.map(s => g().ops[s].map(o => [o.tok, o.w]))]), () => {
    const all = S3.flatMap(s => g().ops[s].filter(inKz).map(o => ({ s, o, P: mPl(o) }))),
      old = all.filter(x => !x.P).map(x => x.o),
      l = [],
      t = [0, 0, 0],
      win = [];
    let sure = !old.length;
    const C = [0, 1, 2].map(s =>
      all.filter(x => {
        if (x.s !== s || !x.P || mGap(x.P, Q) > 1.005 || (isTeamOp(x.o) && ctlL(s).some(e => e.no && ctlIs(e, x.o)))) return false;
        const v = mCtl(x.P, Q);
        if (v == null) sure = false;
        return v !== false;
      }),
    );
    C.forEach((L, s) => {
      const R = ctlL(s);
      L.forEach(({ o }) => {
        const mine = isTeamOp(o) ? R.filter(e => (e.me || e.as != null || e.win) && ctlIs(e, o) && ctlHere(s, e, Q)) : [],
          mod = mine.filter(e => e.me).concat([0, 1].filter(f => f !== s).flatMap(f => ctlL(f).filter(e => (e.foeTok && hasTok(o, e.foeTok)) || (e.foeIs && e.foeIs(f, o))))),
          fix = mine.find(e => e.as != null && !(e.max && aplOf(s, o) + sum(mod.map(y => y.me || 0)) >= e.as)),
          v = mod.some(e => e.zero) ? 0 : fix ? fix.as : Math.max(0, aplOf(s, o) + sum(mod.map(e => e.me)));
        t[s] += v;
        l.push([s, `${o.name} ${v}${mod.length || fix ? ` (${[...(fix ? [fix.n] : []), ...mod.filter(e => !fix || e.zero).map(e => e.n + (e.zero ? '' : e.me > 0 ? ' +1' : ' −1'))].join(', ')})` : ''}`]);
        if (mine.some(e => e.win)) win.push(s);
      });
      R.filter(e => e.node && e.apl).forEach(e =>
        e.node(s).filter(q => mGap(q, Q) <= 1.005).forEach(q => {
          t[s] += e.apl;
          l.push([s, `${q.n} ${e.apl} (${e.n})`]);
        }),
      );
    });
    /* rules about the total */
    const tot = (s, n, v) => {
      t[s] = Math.max(0, t[s] + v);
      l.push([s, `${n} ${v > 0 ? '+' : '−'}${Math.abs(v)}`]);
    };
    [0, 1].forEach(s =>
      ctlL(s).forEach(e => {
        if (!ctlHere(s, e, Q)) return;
        if (e.own && C[s].some(x => isTeamOp(x.o)) && (!e.at || e.at(s).some(p => mGap(p, Q) <= e.d + 0.005))) tot(s, e.n, e.own);
        if (e.foe) foeSides(s).forEach(f => C[f] && C[f].some(x => e.at(s).some(p => mGap(p, x.P) <= e.d + 0.005)) && tot(f, e.n, e.foe));
      }),
    );
    let w = [0, 1, 2].find(s => t[s] > sum([0, 1, 2].filter(f => f !== s && foeSides(s).includes(f)).map(f => t[f])));
    /* Obelisk Nodes: they control what no enemy contests */
    const nd = [0, 1].filter(s => ctlL(s).some(e => e.node && !e.apl && e.node(s).some(q => mGap(q, Q) <= 1.005)) && !foeSides(s).some(f => (C[f] || []).length));
    if (nd.length === 1 && w !== nd[0]) {
      w = nd[0];
      l.push([w, ctlL(w).find(e => e.node && !e.apl).n]);
    }
    /* Sow the Seeds: from any distance, until an enemy operative controls it */
    [0, 1].forEach(s =>
      ctlL(s).filter(e => e.far && ctlSel(s, e, Q)).forEach(e => {
        t[s] += 1;
        l.push([s, `${e.n} 1`]);
        if (w == null || !foeSides(s).includes(w) || t[s] >= t[w]) w = s;
      }),
    );
    if (win.length && new Set(win).size === 1) w = win[0];
    return { t, w: !sure ? null : w == null ? 2 : w, np: w === 2, l, old };
  });
}
/* rules whose marker is not known yet: buttons in the box of a marker */
const ctlSels = i => [0, 1].flatMap(s => ctlL(s).filter(e => e.sel && !(e.mk && ctlMk(s, e.mk).length)).map(e => ({ s, e, on: (((g().ctm || [])[s] || {})[e.n] || '') === 'obj' + i })));
function ctlSelDo(s, n, i) {
  const G = g(),
    c = ((G.ctm = G.ctm || [{}, {}])[s] = Object.assign({}, G.ctm[s])),
    on = c[n] === 'obj' + i;
  if (on) delete c[n];
  else c[n] = 'obj' + i;
  log(`${pname(s)}: ${n}, ${on ? 'no marker selected' : mcMk(i)}`);
}
function ctlHtml(i) {
  const r = ctlOf(i);
  if (!mOn()) return '';
  const S1 = ctlSels(i),
    b = S1.length ? `<h4 class="ask">Is this the marker selected for one of these rules?</h4><div class="acts">${S1.map(x => `<button data-a="mc:sel" data-i="${i}" data-s="${x.s}" data-n="${esc(x.e.n)}" class="${x.on ? 'on' : ''}" aria-pressed="${x.on}">${esc(x.e.n)}<i>${esc(pname(x.s))}</i></button>`).join('')}</div>` : '';
  if (!r) return b;
  const n = s => (s === 2 ? 'NPOs' : pname(s)),
    L = [0, 1, 2].filter(s => r.l.some(x => x[0] === s)),
    m = r.old.length;
  return `<div class="ctl"><p class="sm"><b>From the map:</b> ${r.w == null ? 'not certain' : r.w === 2 && !r.np ? 'nobody controls it' : `${esc(n(r.w))} control${r.w === 2 ? '' : 's'} it`}</p>${L.length ? `<ul class="sm rl">${L.map(s => `<li><b style="color:${col(s)}">${esc(n(s))}: ${r.t[s]}</b> ${esc(r.l.filter(x => x[0] === s).map(x => x[1]).join('; '))}</li>`).join('')}</ul>` : ''}${m ? `<p class="hint">${m === 1 ? esc(r.old[0].name) + ' has' : m + ' operatives have'} no current place on the map, so this may be incomplete.</p>` : ''}</div>${b}`;
}

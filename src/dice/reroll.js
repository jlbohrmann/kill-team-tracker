/* dice/reroll: Re-rolls only through a rule that allows them: finds the available rules and the pop-up to choose one */
/* R.ru = rules used in this roll: 'a:bal' = Balanced used for the attacker's dice. how: one = one dice, val = any dice of one result, any = any dice.
   Several dice can be re-rolled one after the other, seeing each result first (Core Rules, Dice): 'any' stays available for the other dice, 'val' for
   the other dice of the same result (R.ru holds that result, the rule carries it as v). */
/* R.rs = re-roll being chosen: { g: group of dice, k: rule, i: [marked dice] }. Works the same for attack dice (a), the defender's dice in a fight (b) and defence dice (d) */
/* weapon rules that allow a re-roll */
const RRCR = { id: 'cr', n: 'Command Re-roll', c: 1, t: 'F' };
const RRHOW = { bal: 'one', cea: 'val', rel: 'any' };
/* Firefight Ploys that re-roll attack dice: their key here, the kill team, condition */
const RRPLOY = {};
/* two teams with a ploy of the same name: the key is 'team:name' */
const rrDef = (tm, n) => RRPLOY[tm + ':' + n] || RRPLOY[n];
const rrSide = grp => (grp === 'a' ? 0 : 1);
/* the player who rolls these dice and pays the CP: a third side is controlled by a player for single activations (G.act.ctrl), otherwise nobody pays */
function rrPl(grp) {
  const s = rrSide(grp) ? D().ds : D().as,
    a = g() && g().act;
  return a && a.ctrl != null && ((s === 2 && a.s === 2) || (a.mc && !rrSide(grp))) ? a.ctrl : s;
}
/* the rule that forbids re-rolls of these dice: its name, or '' */
function rrBlocked(grp) {
  const d = D(),
    e = dOp(1 - rrSide(grp));
  if (FRM) return fmN(1 - rrSide(grp), 'norrd') || fmN(1 - rrSide(grp), 'norr');
  if (rvCrest(rrSide(grp))) return 'Neuropredatory Crest';
  if (nSick(rrSide(grp))) return 'Sickening Emissions';
  if (grp !== 'd' && totemOn(rrSide(grp))) return 'Gory Totem';
  if (grp === 'a' && nOn(1, 'shr')) return 'Shrouded';
  if (grp !== 'd' && rName(1 - rrSide(grp), 'norr')) return rName(1 - rrSide(grp), 'norr');
  if (rName(1 - rrSide(grp), 'norrd')) return rName(1 - rrSide(grp), 'norrd');
  return grp !== 'd' && d.mode === 'fight' && nAb(e, 'Murderous Dexterity') ? 'Murderous Dexterity' : '';
}
function rrRules(grp) {
  const d = D(),
    R = d.res,
    G = g(),
    side = rrSide(grp),
    s = side ? d.ds : d.as,
    m = d.mode === 'shoot' ? 's' : 'f',
    role = side ? 'd' : 'a',
    w = grp === 'a' ? d.aw : grp === 'b' ? d.dw : null,
    o = dOp(side),
    ru = (R && R.ru) || {},
    pl = rrPl(grp),
    npo = gbNpo(pl),
    L = [];
  if (!R || rrBlocked(grp)) return L;
  const HOW = RRHOW,
    add = (k, n, how, note, x) => {
      if (L.some(y => y.k === k) || (how === 'one' && k !== 'cr' && ru[grp + ':' + k])) return;
      const v = how === 'val' ? ru[grp + ':' + k] : 0;
      if (v && !rrDice(grp).some(y => rrOpen(grp, y) && y.v === v)) return;
      L.push(Object.assign({ k, n, how, note }, v && { v }, x));
    };
  if (FRM) fmRr(grp, add);
  if (w) ['bal', 'cea', 'rel'].forEach(k => {
      if (!rl(w, k)) return;
      const why = !w.r[k] && tmWhy(side, o, k, w);
      why ? add(k, why + ': ' + WRK[k][1], HOW[k], 'From ' + why + '.') : add(k, WRK[k][1], HOW[k], 'Weapon rule of ' + (w.n || 'the weapon'));
    });
  if (G && !npo && S.cfg.p[s] && !noFac(side)) {
    const tm = S.cfg.p[s].team,
      gore = o && o.gore != null ? o.gore : null;
    S.cfg.p[s].ploys
      .filter(x => x.t === 'S' && G.used[s][x.id])
      .forEach(x => {
        const X = plx(s, x.n);
        if (!X || ployNoCa(side, x.n)) return;
        const ch = pch(s, x.n),
          dn = X.dnc ? (X.dnc[ch] || [])[1] : X.dn;
        if (w)
          (X.ap || [])
            .concat((X.apc && X.apc[ch]) || [])
            .filter(a => (a[0].includes(m) || (w.thr && x.n === 'Enhanced Violence')) && a[1].includes(role) && HOW[a[2]])
            .forEach(a => {
              if (x.n === 'Enhanced Violence' && gore != null && gore !== { bal: 1, rel: 2 }[a[2]]) return;
              add(a[2], x.n + ': ' + WRK[a[2]][1], HOW[a[2]], 'Strategy Ploy. ' + (dn || ''));
            });
        if (grp === 'd' && x.n === 'Augmented Endurance' && gore !== 0) {
          if (gore !== 2) add('aeh', x.n + ' (half Gore Tank)', 'one', 'Strategy Ploy. Re-roll one defence dice.');
          if (gore !== 1) add('aef', x.n + ' (full Gore Tank)', 'any', 'Strategy Ploy. Re-roll any defence dice.');
        }
        if (grp === 'd' && x.n === 'The Emperor Protects') add('emp', x.n, 'val', 'Strategy Ploy. ' + dn);
      });
    tmRr(grp, add, side, s, o);
    if (grp === 'a')
      S.cfg.p[s].ploys
        .filter(x => rrDef(tm, x.n) && rrDef(tm, x.n)[1] === tm && (!rrDef(tm, x.n)[2] || rrDef(tm, x.n)[2](m)))
        .forEach(x => {
          const k = rrDef(tm, x.n)[0];
          if (ru['a:' + k]) add(k, x.n, 'any', 'Firefight Ploy, already used for this roll.');
          else if (!ployWhy(s, x)) add(k, x.n, 'any', 'Firefight Ploy. ' + plx(s, x.n).dn, { cp: ployC(s, x), id: x.id });
        });
    if (grp === 'a' && m === 's' && o && o.ammoTP === G.tp && ammoWp(s, o, w)) add('ammo', 'Ammo Cache', 'one', 'It performed Ammo Resupply in this Turning Point.');
    if (tm && !TD[tm]) add('team', 'Rule of ' + tname(s), 'any', "This team's rules are not stored in the tracker. Check that the rule allows a re-roll.");
  }
  if (w && o && o.nem) {
    const al = o.nem.alg,
      f = NALG[al];
    /* fighting = not when it retaliates */
    if (al === 'AELDARI' && !side && (dOp(1) || {}).st === 'R' && R.a.filter(x => !x.auto && rrCls('a', x) === 'f').length > 1) add('aeld', f[1], 'one', f[2], { fail: 1 });
    if (al === 'CHAOS' || (!side && (al === 'VOTANN' || (al === 'ORK' && m === 'f')))) add('bal', f[1] + ': Balanced', 'one', f[2]);
  }
  if (!npo) {
    if (!G) add('cr', 'Command Re-roll', 'one', FRM ? 'Firefight Ploy, 1CP. CP are not counted in the free mode.' : 'Firefight Ploy, 1CP (no game is running, CP are not counted).');
    else if (G.step === 'fire' && G.cp[pl] >= 1 + ployUp(pl, RRCR)) add('cr', 'Command Re-roll', 'one', 'Firefight Ploy, any number of times per TP.', { cp: 1 + ployUp(pl, RRCR) });
  }
  if (FRM) add('fre', 'Without a rule', 'any', 'For anything that is not listed.');
  return L;
}
/* Ammo Resupply only helps with weapons of the datacard */
const ammoWp = (s, o, w) => {
  const t = tplOf(s, o);
  return !t || t.wp.some(x => x[0] === w.n);
};
const rrOpen = (grp, x) => !!x && atkOpenGrp(grp) && !x.auto && !x.rr && !x.off && !cursed(grp, x) && !(x.v === 1 && grp !== 'd' && rVal(1 - rrSide(grp), 'norr1')) && !(D().res.f && grp !== 'd');
/* can this rule re-roll this dice? fail = only fails */
const rrFits = (grp, r, x) => rrOpen(grp, x) && (!r.v || x.v === r.v) && (!r.fail || rrCls(grp, x) === 'f');
/* dice that count in this roll: cover saves can reduce the number of defence dice */
const rrDice = grp => (grp === 'd' ? D().res.d.slice(0, defPlan(evalAtk(0, D().res.a)).roll) : D().res[grp]);
const rrCls = (grp, x) => {
  const w = grp === 'b' ? D().dw : D().aw;
  return grp === 'd' ? clsSave(x.v, abSv(), false) : cls(x.v, effHit(rrSide(grp)).h, rl(w, 'leth'));
};
/* the running choice of dice, null if there is none or its rule is no longer available */
function rrSel(grp) {
  const R = D().res,
    q = R && R.rs;
  if (!q || q.g !== grp || (R.f && grp !== 'd')) return null;
  const r = rrRules(grp).find(y => y.k === q.k);
  return r ? { r, i: q.i.filter(i => rrFits(grp, r, rrDice(grp)[i])) } : null;
}
/* choose a rule; without a tapped dice the fails are marked in advance */
function rrStart(grp, k, i) {
  const R = D().res,
    r = R && rrRules(grp).find(y => y.k === k);
  if (!r) return;
  const l = rrDice(grp)
      .map((x, j) => ({ x, i: j }))
      .filter(({ x }) => rrFits(grp, r, x)),
    fail = l.filter(({ x }) => rrCls(grp, x) === 'f').sort((p, q) => p.x.v - q.x.v);
  let m = i != null ? (r.how === 'val' ? l.filter(y => y.x.v === rrDice(grp)[i].v).map(y => y.i) : [i]) : fail.map(y => y.i);
  if (i == null && r.how === 'one') m = m.slice(0, 1);
  if (r.how === 'every') m = l.map(y => y.i);
  if (i == null && r.how === 'val' && r.v) m = l.map(y => y.i);
  else if (i == null && r.how === 'val' && fail.length) {
    const n = v => fail.filter(y => y.x.v === v).length,
      v = fail.map(y => y.x.v).sort((p, q) => n(q) - n(p) || p - q)[0];
    m = l.filter(y => y.x.v === v).map(y => y.i);
  }
  R.rs = { g: grp, k, i: m };
}
/* tap on a dice while a rule is chosen */
function rrTap(grp, i) {
  const q = D().res.rs,
    { r, i: m } = rrSel(grp),
    L = rrDice(grp),
    on = m.includes(i);
  if (!rrFits(grp, r, L[i])) return;
  if (r.how === 'every') return;
  if (on) q.i = m.filter(j => j !== i);
  else if (r.how === 'one') q.i = [i];
  else if (r.how === 'any' || (m.length && L[m[0]].v === L[i].v)) q.i = m.concat(i);
  else q.i = L.map((x, j) => j).filter(j => rrFits(grp, r, L[j]) && L[j].v === L[i].v);
}
/* below the dice of each side: its re-roll rules, or the dice being chosen */
function rrBar(grp) {
  const d = D(),
    s = rrPl(grp),
    L = d.tap === 'set' || (d.res.f && grp !== 'd') ? null : rrRules(grp),
    q = L && rrSel(grp),
    n = q && q.i.length;
  if (!L || !rrDice(grp).some(x => rrOpen(grp, x))) return '';
  if (q)
    return `<div class="rrb"><p class="sm"><b>${esc(q.r.n)}</b>: ${{ one: 'tap the dice to re-roll.', val: q.r.v ? `only dice showing ${q.r.v}.` : 'any dice of one result. Tap a marked dice to keep it.', every: 'all dice, not only some.', any: 'tap all dice to re-roll.' }[q.r.how]}</p><button class="pri" data-a="d-rrgo" data-g="${grp}" ${n ? '' : 'disabled'}>Re-roll ${n || ''} dice${q.r.cp ? ` · ${q.r.cp}CP` : ''}</button><button data-a="d-rrx">Cancel</button></div>`;
  if (L.length)
    return `<div class="rrb"><span class="sm mut">Re-roll:</span>${L.map(r => `<span class="nw"><button data-a="d-rrs" data-g="${grp}" data-k="${r.k}">${esc(r.n)}${r.cp != null ? ` · ${r.cp}CP` : ''}</button>${nib(r.n.split(/:| \(/)[0], s)}</span>`).join('')}</div>`;
  if (gbNpo(s)) return '';
  const G = g();
  return `<p class="hint">${rrBlocked(grp) ? rrBlocked(grp) + ': these dice cannot be re-rolled.' : `No re-roll available${G && G.step === 'fire' && G.cp[s] < 1 ? `: ${esc(pname(s))} has no CP left for Command Re-roll` : ''}.`}</p>`;
}
function rrInfo(grp, i) {
  const R = D().res,
    x = R && R[grp] && R[grp][i];
  if (!rrOpen(grp, x)) return null;
  const s = rrPl(grp),
    L = rrRules(grp).filter(r => rrFits(grp, r, x));
  const eff = { one: 'Re-rolls this dice', val: 'Re-rolls any dice showing ' + x.v, every: 'Re-rolls all of these dice', any: 'Re-rolls this dice and any others you mark next' };
  return {
    t: 'Re-roll the ' + x.v + ': which rule?',
    s: esc(pname(s)) + ' · ' + (grp === 'd' ? 'defence dice' : 'attack dice'),
    h: L.length
      ? `<div class="rrl">${L.map(r => `<button data-a="d-rr"${FRM ? ' data-free="1"' : ''} data-g="${grp}" data-i="${i}" data-k="${r.k}"><b>${esc(r.n)}${r.cp != null ? ` · ${r.cp}CP` : ''}</b><span class="sm">${eff[r.how]}. ${esc(r.note)}</span></button>`).join('')}</div><p class="hint">A dice can never be re-rolled more than once, and the new result counts even if it is worse.</p>`
      : '<p>No rule currently allows a re-roll of this dice.</p>',
  };
}
/* re-roll the dice m (indexes) with rule k */
function rrDo(grp, m, k) {
  const d = D(),
    R = d.res,
    G = g(),
    l = R ? m.map(i => rrDice(grp)[i]).filter(x => rrOpen(grp, x)) : [],
    r = l.length && rrRules(grp).find(y => y.k === k),
    s = rrPl(grp);
  if (!r || (r.how === 'one' && l.length > 1) || (r.how === 'val' && l.some(x => x.v !== (r.v || l[0].v)))) return;
  delete R.rs;
  push();
  eqBack(grp);
  R.ru = R.ru || {};
  if (k === 'cr' && G) {
    G.cp[s]--;
    G.used[s].cr = (G.used[s].cr || 0) + 1;
  }
  if (r.id && Object.values(RRPLOY).some(x => x[0] === k)) usePloy(s, r.id, '', 1);
  tmRun('rrDone', k, grp, s, dOp(rrSide(grp)));
  R.ru[grp + ':' + k] = r.how === 'val' ? l[0].v : 1;
  const old = l.map(y => y.v);
  /* Arrogant Superiority: another fail is discarded for it, rather one that cannot be re-rolled any more */
  if (r.fail) {
    const q = R[grp].filter(y => !l.includes(y) && !y.auto && !y.off && rrCls(grp, y) === 'f');
    (q.find(y => y.rr) || q[0]).off = 1;
  }
  l.forEach(y => {
    y.v = d6();
    y.rr = 1;
    delete y.v0;
    y.fresh = 1;
  });
  tmRun('rrGot', k, grp, s, l);
  if (G) log(pname(s) + ': ' + r.n + ', re-rolled ' + old.join(', ') + ' → ' + l.map(y => y.v).join(', '));
}
/* ---------- automatic conditions: whatever follows from the state of the selected operatives ---------- */
function syncDice() {
  const d = D();
  if (!g() || d.res) return;
  [0, 1].forEach(w => {
    const o = G_op(w ? 'd' : 'a');
    if (!o) return;
    d[w ? 'dW' : 'aW'] = o.w;
    d.cond[w ? 'injD' : 'injA'] = isInj(o);
    if (w) d.cond.tord = o.order;
    dOpt(w).pois = !!(o.tok && o.tok.poison);
  });
}
/* rule that lets an injured operative ignore the changes to its weapons, '' if none */
const noInjOn = [0, 0]; // the rules asked here can ask for the Hit stat, which asks for this again
function noInj(side) {
  if (FRM) return fmN(side, 'noinj');
  if (noInjOn[side]) return '';
  noInjOn[side] = 1;
  try {
    return noInj0(side);
  } finally {
    noInjOn[side] = 0;
  }
}
function noInj0(side) {
  const d = D(),
    s = side ? d.ds : d.as,
    o = dOp(side),
    G = g();
  if (rName(side, 'noinj') || rName(side, 'nohit')) return rName(side, 'noinj') || rName(side, 'nohit');
  if (abNoInj(side)) return 'Schola Progenium Disciplinarian';
  if (o && o.nem) {
    if ((o.nem.tr || []).includes('implacable')) return 'Implacable';
    if (o.nem.alg === 'TYRANID') return NALG.TYRANID[1];
  }
  if (G && !noFac(side) && injIgn(s, o)) return injIgn(s, o);
  return '';
}
const injHtml = w => {
  const c = D().cond,
    k = w ? 'injD' : 'injA',
    o = dOp(w);
  return `<label class="ckl"><input type="checkbox" data-df="cond.${k}" ${c[k] ? 'checked' : ''} ${o ? 'disabled' : ''}> Injured (Hit worsened by 1)${o ? ' <span class="mut">· set automatically</span>' : ''}</label>`;
};
/* critical saves on 5+: rule that applies automatically, '' if none */
function autoCrit5() {
  const d = D(),
    t = tplOf(d.ds, dOp(1));
  if (frHardy()) return 'Hardy';
  if (rName(1, 'crit5')) return rName(1, 'crit5');
  if (t && t.def && t.def.dcrit5) return 'Repulsive Fortitude';
  return '';
}

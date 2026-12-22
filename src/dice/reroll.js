/* dice/reroll: Re-rolls only through a rule that allows them: finds the available rules and the pop-up to choose one */
/* R.ru = rules used in this roll: 'a:bal' = Balanced used for the attacker's dice. how: one = one dice, val = all dice with the tapped result, any = any dice */
const rrSide = grp => (grp === 'a' ? 0 : 1);
function rrBlocked(grp) {
  const d = D(),
    e = dOp(1 - rrSide(grp)),
    t = e && e.tpx;
  if (nSick(rrSide(grp))) return true;
  return grp !== 'd' && d.mode === 'fight' && !!t && (t.ab || []).some(x => /^Murderous Dexterity/.test(x[0]));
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
    npo = s === 1 && pve(),
    L = [];
  if (!R || rrBlocked(grp)) return L;
  const HOW = { bal: 'one', cea: 'val', rel: 'any' },
    add = (k, n, how, note, x) => {
      if (L.some(y => y.k === k) || (how !== 'any' && k !== 'cr' && ru[grp + ':' + k])) return;
      L.push(Object.assign({ k, n, how, note }, x));
    };
  if (w) ['bal', 'cea', 'rel'].forEach(k => rl(w, k) && add(k, WRK[k][1], HOW[k], 'Weapon rule of ' + (w.n || 'the weapon')));
  if (G && !npo && S.cfg.p[s]) {
    const tm = S.cfg.p[s].team,
      gore = frOn() && o && o.gore != null ? o.gore : null;
    S.cfg.p[s].ploys
      .filter(x => x.t === 'S' && G.used[s][x.id])
      .forEach(x => {
        const X = plx(s, x.n);
        if (!X) return;
        const ch = pch(s, x.n),
          dn = X.dnc ? (X.dnc[ch] || [])[1] : X.dn;
        if (w)
          (X.ap || [])
            .concat((X.apc && X.apc[ch]) || [])
            .filter(a => a[0].includes(m) && a[1].includes(role) && HOW[a[2]])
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
    if (grp === 'a')
      S.cfg.p[s].ploys
        .filter(x => x.n === 'Ardent Eradication' && tm === 'sanctifiers')
        .forEach(x => {
          if (ru['a:ard']) add('ard', x.n, 'any', 'Firefight Ploy, already paid for this roll.');
          else if (!ployWhy(s, x)) add('ard', x.n, 'any', 'Firefight Ploy. ' + plx(s, x.n).dn, { cp: freeP(s, x) ? 0 : +x.c, id: x.id });
        });
    if (grp === 'a' && m === 's' && G.eq && G.eq[s]) {
      if (o && o.ammoTP === G.tp) add('ammo', 'Ammo Cache', 'one', 'Ammo Resupply performed this Turning Point.');
      else if (G.eq[s].ammo > 0) add('ammo', 'Ammo Cache', 'one', 'Only if this operative performed Ammo Resupply (0AP) at the marker. Uses the cache for this TP.');
    }
    if (tm && !TD[tm]) add('team', 'Rule of ' + tname(s), 'any', "This team's rules are not stored in the tracker. Check that the rule allows a re-roll.");
  }
  if (w && o && o.nem) {
    const al = o.nem.alg,
      f = NALG[al];
    if (al === 'AELDARI') add('aeld', f[1], 'one', f[2]);
    if (al === 'CHAOS' || al === 'VOTANN' || (al === 'ORK' && m === 'f')) add('bal', f[1] + ': Balanced', 'one', f[2]);
  }
  if (!npo) {
    if (!G) add('cr', 'Command Re-roll', 'one', 'Firefight Ploy, 1CP (no game is running, CP are not counted).');
    else if (G.step === 'fire' && G.cp[s] >= 1) add('cr', 'Command Re-roll', 'one', 'Firefight Ploy, any number of times per TP.', { cp: 1 });
  }
  return L;
}
const rrOpen = (grp, x) => !!x && !x.auto && !x.rr && !(D().res.f && grp !== 'd');
function rrInfo(grp, i) {
  const R = D().res,
    x = R && R[grp] && R[grp][i];
  if (!rrOpen(grp, x)) return null;
  const s = rrSide(grp) ? D().ds : D().as,
    L = rrRules(grp);
  const eff = { one: 'this dice', val: 'all dice showing ' + x.v, any: 'this dice, further dice are possible' };
  return {
    t: 'Re-roll the ' + x.v + ': which rule?',
    s: esc(pname(s)) + ' · ' + (grp === 'd' ? 'defence dice' : 'attack dice'),
    h: L.length
      ? `<div class="rrl">${L.map(r => `<button data-a="d-rr" data-g="${grp}" data-i="${i}" data-k="${r.k}"><b>${esc(r.n)}${r.cp != null ? ` · ${r.cp}CP` : ''}</b><span class="sm">Re-rolls ${eff[r.how]}. ${esc(r.note)}</span></button>`).join('')}</div><p class="hint">A dice can never be re-rolled more than once, and the new result counts even if it is worse.</p>`
      : '<p>No rule currently allows a re-roll of this dice.</p>',
  };
}
function rrDo(grp, i, k) {
  const d = D(),
    R = d.res,
    G = g(),
    x = R && R[grp] && R[grp][i];
  if (!rrOpen(grp, x)) return;
  const r = rrRules(grp).find(y => y.k === k),
    s = rrSide(grp) ? d.ds : d.as;
  if (!r) return;
  push();
  R.ru = R.ru || {};
  if (k === 'cr' && G) {
    G.cp[s]--;
    G.used[s].cr = (G.used[s].cr || 0) + 1;
  }
  if (k === 'ard' && r.id) usePloy(s, r.id);
  if (k === 'ammo') {
    const o = dOp(rrSide(grp));
    if (!(o && o.ammoTP === G.tp)) G.eq[s].ammo--;
    if (o) o.ammoTP = G.tp;
  }
  R.ru[grp + ':' + k] = 1;
  const v = x.v,
    l = r.how === 'val' ? R[grp].filter(y => rrOpen(grp, y) && y.v === v) : [x];
  l.forEach(y => {
    y.v = d6();
    y.rr = 1;
    y.fresh = 1;
  });
  if (G) log(pname(s) + ': ' + r.n + ', ' + l.length + ' × ' + v + ' re-rolled → ' + l.map(y => y.v).join(', '));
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
    if (frOn()) dOpt(w).pois = !!(o.tok && o.tok.poison);
  });
}
/* rule that lets an injured operative ignore the changes to its weapons, '' if none */
function noInj(side) {
  const d = D(),
    s = side ? d.ds : d.as,
    o = dOp(side),
    G = g();
  if (abNoInj(side)) return 'Schola Progenium Disciplinarian';
  if (o && o.nem) {
    if ((o.nem.tr || []).includes('implacable')) return 'Implacable';
    if (o.nem.alg === 'TYRANID') return NALG.TYRANID[1];
  }
  if (G && noFear(s)) return 'And They Shall Know No Fear';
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
  if (abOn() && t && t.def && t.def.dcrit5) return 'Repulsive Fortitude';
  return '';
}

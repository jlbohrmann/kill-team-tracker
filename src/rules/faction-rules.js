/* rules/faction-rules: Chapter Tactics and other faction rules that change the game */
/* ================= FACTION RULES & OPERATIVE ABILITIES (always on: Herbert, 28 Dec 2026) ================= */
function isT(s, team) {
  return !!(tdOf(s) && S.cfg.p[s].team === team);
}
/* the kill team has the Astartes rule: two Shoot or two Fight actions, counteracts regardless of its order.
   Raveners (Predatory Instincts, ast.fgt in the data): only two Fight actions, and the same when counteracting */
function astartes(s) {
  return !!(tdOf(s) || {}).ast;
}
function dOp(side) {
  return G_op(side ? 'd' : 'a');
}
/* the operative on this side of the attack is a Nemesis or an NPO: rules, ploys and equipment of the kill team are not for it */
const noFac = side => {
  const o = dOp(side);
  return !!o && !isTeamOp(o);
};
function abO(side, k) {
  if (FRM) return !!fm(side, 'op:' + k);
  const o = dOp(side);
  return !!o && o.tpl === k;
}
function frActOf() {
  const d = D(),
    G = g(),
    a = G && G.act;
  return a && a.s === d.as && a.id == d.aop ? a : null;
}
/* The operative that attacks counteracts. Counteracting is no activation (Core Rules): what only counts "during an activation" does not help it */
const caNow = () => {
  const a = frActOf();
  return !!(a && a.ca);
};
const NOCA = 'Only during an activation, not when counteracting';
function frRl(w, k) {
  const d = D(),
    s = frWSide(w);
  if (s == null) return 0;
  const side = w === d.aw ? 0 : 1,
    o = dOp(side);
  if (FRM) return fmWr(side, k) || (rAll(1 - side, 'fwr').find(x => x[1][k]) || [0, {}])[1][k] || 0;
  {
    const v = tmRl(side, o, k, w);
    if (v) return v;
  }
  if (d.mode === 'fight') {
    if (!side && (k === 'sev' || k === 'sho') && dFx(k)) return 1;
  }
  return 0;
}
function frWSide(w) {
  const d = D();
  return w === d.aw ? d.as : w === d.dw ? d.ds : null;
}
function atkOf(p) {
  const w = D()[p];
  return (+w.atk || 0) + fm(p === 'aw' ? 0 : 1, 'atk') + fm(p === 'aw' ? 1 : 0, 'fatk') + (p === 'aw' && frRage() ? 1 : 0) + rvAtk(p === 'aw' ? 0 : 1, w) + sum((FRM ? [] : hookL('atk', p === 'aw' ? 0 : 1, w, dOp(p === 'aw' ? 0 : 1))));
}
function frNotes(side) {
  if (FRM) return fmNotes(side);
  const d = D(),
    w = side ? d.dw : d.aw,
    s = side ? d.ds : d.as,
    o = dOp(side),
    L = tmNotes(side, o, w).concat(hookL('hit', side, o, w).map(x => x.slice(1)));
  if (o && !side && d.mode === 'shoot' && o.optics && obsNow()) L.push(['Optics', 'Target cannot be obscured']);
  return L;
}
function abGren(side) {
  const d = D(),
    o = dOp(side);
  return !side && d.mode === 'shoot' && !!o && !!GRENS[o.tpl] && (GRENS[o.tpl] === 1 ? /grenade/i : GRENS[o.tpl]).test(d.aw.n || '');
}
function abBlight(p) {
  const d = D();
  return p === 'aw' && abGren(0) && dOp(0).tpl === 'bomb' && /blight/i.test(d.aw.n || '');
}
function abOptics() {
  const o = dOp(0);
  return D().mode === 'shoot' && !!o && !!o.optics;
}
function abCamo() {
  return (abO(1, 'es') || !!rVal(1, 'nosat')) && D().mode === 'shoot';
}
function abNoInj(side) {
  return !!dOpt(side).sch;
}
function abBrut(tw) {
  return abO(tw, 'sk');
}
/* the cover saves after the rules of the target */
function frStealth(cs, cc, n, vimp) {
  const d = D(),
    tm = d.mode === 'shoot' && cs + cc && hook1('saves', cs, cc, n, vimp);
  if (tm) return tm;
  if (d.mode === 'shoot' && cs + cc && rvChro()) {
    if (vimp) return { cs, cc, l: ['Chromatospore Camouflage', 'Not cumulative with improved cover saves from Vantage terrain'] };
    return cs + cc < n ? { cs: cs + 1, cc, l: ['Chromatospore Camouflage', '1 additional cover save'] } : null;
  }
  return null;
}
function abCherub() {
  const d = D(),
    c = condNow(),
    tm = d.mode === 'shoot' && hook1('hide', c);
  return tm || null;
}
function abSv() {
  const d = D(),
    O = dOpt(1);
  const L = rAll(1, 'sv').map(x => +x[1]);
  return Math.max(2, (+d.sv || 4) - Math.max(O.cvf && isT(d.ds, 'sanctifiers') ? 1 : 0, ...L) - Math.min(0, ...L) - (nArm() ? 1 : 0) - (dkTakeCover() ? 1 : 0));
}
function frHardy() {
  const d = D();
  return d.mode === 'shoot' && ctO(d.ds, dOp(1), 'Hardy');
}
function frNoAss(side) {
  const d = D();
  return ctO(side ? d.as : d.ds, dOp(side ? 0 : 1), 'Siege Specialist') || !!rVal(1 - side, 'noass');
}
function frDuel(s) {
  const d = D();
  return ctO(s ? d.ds : d.as, dOp(s), 'Dueller') || !!rVal(s, 'duel');
}
function frResol(s) {
  const d = D();
  return ctO(s ? d.ds : d.as, dOp(s), 'Resolute') || !!rVal(s, 'nosho');
}
/* activation */
function frApl(a, o) {
  const n = aplBase(a, o);
  if (ctO(a.s, o, 'Resolute')) return n;
  /* core rules: never more than 1 above or below the normal APL */
  const v = sum(aplFx(a, o).map(x => x[2]).filter(x => (x > 0 ? !hook1('noAplUp', a, o) : !hook1('noApl', a, o))));
  /* aplMax: a rule limits the AP of this activation (Alpha Predator) */
  const m = a.id == o.id && g().act === a && hook1('aplMax', a, o);
  return Math.max(0, Math.min(n + Math.max(-1, Math.min(1, v)), m ? m[0] : 99));
}
/* the APL stat before any changes; a rule can give it another one */
const aplBase = (a, o) => hook1('aplB', a.s, o) || o.apl;
/* the second Fight action is free: Fury, or Merciless Castigation right after the first one if nobody was incapacitated in it */
function frFgt2(a, o) {
  const l = a.acts.filter(x => sameAct(x[0], 'fgt'));
  if (l.length !== 1) return false;
  return (!!a.fury) || (!!o && o.tpl === 'pers' && !a.ca && !a.fgx && a.acts[a.acts.length - 1] === l[0]);
}
function frCost(a, o, k, c) {
  const tm = tmCost(a, o, k, c);
  if (tm !== c) return tm;
  if (k === 'fb' && a.sli) return Math.max(0, c - 1);
  return k === 'fgt' && frFgt2(a, o) ? 0 : c;
}
function frTwice(a, k) {
  if (k === 'door') k = 'fgt';
  if (!/^(sht|fgt|chg)$/.test(k)) return false;
  const n = x => a.acts.filter(y => sameAct(y[0], x)).length;
  if (k === 'chg') return n(k) === 1 && !!hook1('twice', a, g().ops[a.s].find(x => x.id == a.id), k); // a second Charge, only with a rule of the kill team
  if (n(k) > 1) return !!hook1('more', a, g().ops[a.s].find(x => x.id == a.id), k, n(k));
  if (!n(k)) return false;
  const o = g().ops[a.s].find(x => x.id == a.id);
  if (k === 'fgt' && frFgt2(a, o)) return true;
  if (hook1('twice', a, o, k)) return true;
  if (astartes(a.s) && (!isTeamOp(o) || !astTwo(a.s, o))) return false;
  if (astartes(a.s) && tdOf(a.s).ast.fgt) return k === 'fgt' && isTeamOp(o);
  return astartes(a.s) && n(k === 'sht' ? 'fgt' : 'sht') < 2;
}
function frActHtml(a, o) {
  return frActF(a, o) + tmActHtml(a, o) + abActHtml(a, o);
}
function frActF(a, o) {
  let h = '';
  const s = a.s,
    n = [];
  /* with a Conceal order only what it can really do: no Charge, Shoot only with Silent weapons */
  const hid = o.order === 'C',
    sh = !hid || wpsOf(s, o).some(x => x[1] === 'R' && /\bSilent\b/.test(x[6] || ''));
  if (astartes(s) && !tdOf(s).ast.fgt && !a.ca && isTeamOp(o) && astTwo(s, o)) n.push(`<b>${esc(tdOf(s).ast.n || 'Astartes')}:</b> can perform ${sh ? 'two Shoot or ' : ''}two Fight actions.${sh && tdOf(s).ast.t ? ` One of two Shoot actions needs ${esc(tdOf(s).ast.t)}.` : ''}${sh && tdOf(s).ast.say ? ' ' + esc(tdOf(s).ast.say) : ''}`);
  n.push(...hookL('say', a, o));
  if (n.length) h += `<p class="hint">${n.join(' ')}</p>`;
  return h;
}
function frBlazeHtml(a, o) {
  if (a.ca) return '';
  if (a.blzM) return `<p class="sm">${esc(a.blzM)}</p>`;
  if (!a.blz || !(o.tok && o.tok.blaze)) return '';
  return `<div class="row" style="margin:0 0 8px"><span class="sm">Remove Blaze token:</span><button data-a="f:blz6" style="min-height:34px;padding:2px 10px">D6, on a 3+</button><button data-a="f:blzapl" style="min-height:34px;padding:2px 10px">−1 APL until the end of the activation</button></div>`;
}
/* strategy phase */
/* gambits and Chapter Tactics of one player in the Gambit step */
const frGambit = s => tmGambit(s);
/* dice section */
function frOptHtml(w) {
  return frOptF(w) + tmOptHtml(w) + rangeHtml(w) + abOptHtml(w) + nOptHtml(w);
}
function frOptF(w) {
  const d = D(),
    shoot = d.mode === 'shoot',
    s = w ? d.ds : d.as;
  let h = '';
  if (noFac(w)) return h;
  h += hookS('optTop', w);
  if (w && shoot && (rVal(1, 'cov') === 2 || (ctO(s, dOp(1), 'Stealthy') && !(abCamo() && ctHas(s, 'Stealthy')))))
    h += `<label class="f" style="margin-top:6px">${rVal(1, 'cov') === 2 ? esc(rName(1, 'cov')) : 'Stealthy (Chapter Tactic)'}<select data-df="cond.stl"><option value="extra" ${d.cond.stl !== 'crit' ? 'selected' : ''}>1 additional cover save</option><option value="crit" ${d.cond.stl === 'crit' ? 'selected' : ''}>Cover save as a critical success</option></select></label>`;
  return h;
}
/* setup */
const ctSel = i => hookS('sel', i);
/* choices of the kill team that are still missing */
function frSelWhy(i) {
  return hook1('selWhy', i) || '';
}
/* a rule selected with a button (ruleSel); the selected one again takes it back */
const frPick = t => frSet(t, t.classList.contains('on') || t.classList.contains('sel') ? '' : t.dataset.v);
const onFrField = t => frSet(t, t.value);
function frSet(t, v) {
  const k = t.dataset.fr,
    C = S.cfg;
  if (/^(ct[12v]|cmn|sx\w+)$/.test(k)) C.p[+t.dataset.i][k] = v;
  /* y: = a choice of the whole kill team */
  if (k.startsWith('y:')) C.p[+t.dataset.i].y = Object.assign({}, C.p[+t.dataset.i].y, { [k.slice(2)]: v });
  if (k.startsWith('x:')) {
    const r = C.p[+t.dataset.i].roster[+t.dataset.j];
    if (r) r.x = Object.assign({}, r.x, { [k.slice(2)]: v });
    saveLib(+t.dataset.i);
  }
  save();
  render();
}

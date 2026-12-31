/* rules/shared-abilities: Abilities that several kill teams have: Medic!, remotely detonated markers, Haywire Mine, mission actions for 1 less AP, a second dice right after the first one of a Fight action */
/* ---------- Medic!: asked before an incapacitated operative is removed ---------- */
/* operative with the ability: { w wounds that remain, or d3: 1 = D3;   where it has another name: n, tok = its token and key in APE, r = where the other one has to be, to = where the Dash ends } */
/* noAp: 1 = no change of the APL stats; noMed: 1 on a datacard = it cannot be saved */
const MEDK = { dkmd: { w: 1 }, phhe: { d3: 1 }, hsmd: { w: 1 }, bbmd: { w: 1 } };
const medK = o => (o && MEDK[o.tpl] && MEDK[o.tpl].tok) || 'medic';
function medAsk(s, o) {
  const m = s < 2 && !gbNpo(s) && isTeamOp(o) && !o.mdNo && !(tplOf(s, o) || {}).noMed && !MEDK[o.tpl] && !isDrone(s, o) && ownOps(s).find(x => MEDK[x.tpl] && !tokUsed(x, medK(x)));
  if (!m) return false;
  const M = MEDK[m.tpl],
    d = M.d3;
  abPend('dkm', s, M.n || 'Medic!', `${o.name} would be incapacitated. Is it visible to and within ${M.r || '3"'} of ${m.name}${M.or || ''}, is neither of them within control range of an enemy operative, and was ${m.name} no target of this attack? Then it stays in play with ${d ? 'D3 wounds' : M.w > 1 ? M.w + ' wounds' : '1 wound'} and performs a free Dash into the control range of ${m.name}${M.to || ''}. ${M.noAp ? '' : 'Both have APL −1 until the end of their next activation.'}`, { op: o.id, by: m.id, d3: d });
  return true;
}
function medDo(p, v) {
  const G = g(),
    o = opAt(p.s, p.op),
    m = opAt(p.s, p.by),
    a = G.act,
    n = p.d3 ? +v || d3() : MEDK[m.tpl].w || 1;
  Object.assign(o, { inc: false, w: n, mdTP: G.tp, iq: 0 });
  tokUse(m, medK(m));
  if (!MEDK[m.tpl].noAp) [o, m].forEach(x => apeAdd(x, medK(m)));
  posMove(o);
  log(`${o.name}: ${p.n}, stays in play with ${n} wound${n > 1 ? 's' : ''}`);
  if (a && a.s === p.s && a.id == o.id && !a.int) {
    log(o.name + ': the activation ends');
    if (a.atk) atkEnd();
    if (a.ca) o.ca = true;
    else o.st = 'X';
    actGone();
  }
}
/* ---------- unique actions that last until the next activation of the operative that performed them, until it is incapacitated or until the action is performed again ---------- */
/* G.lst[s][k] = { id operative it is for (itself when it needs none), by the operative that performed it, ... more }; k = key of the action */
const lstX = (s, k) => {
  const x = (((g() || {}).lst || [])[s] || {})[k],
    by = x && opAt(s, x.by);
  return by && !by.inc ? x : null;
};
/* id of the operative it is for, '' = not in use */
const lstE = (s, k) => (lstX(s, k) || { id: '' }).id;
const lstOn = (k, o) => [0, 1].some(s => lstE(s, k) === o.id);
function lstCast(a, o, k, x, t, more) {
  const G = g();
  G.lst = G.lst || [{}, {}];
  G.lst[a.s][k] = Object.assign({ id: x.id, by: o.id }, more);
  return `${x.name}: ${t}`;
}
/* the operative is out of the game: what it has performed, and what was performed on it, is over */
const lstGone = o => (g().lst || []).forEach(E => Object.keys(E).forEach(k => (E[k].by === o.id || E[k].id === o.id) && delete E[k]));
/* ---------- Detonate: the marker that the weapon hits around ---------- */
const DETM = { 'death-korps': ['dkmine', 'Mine'], 'phobos-strike-team': ['phexp', 'Explosives'] };
const detM = s => DETM[teamOf(s)] || ['', 'Mine'];
/* a marker is still carried by the operative that has it from the start; k = key of the marker */
function mkCarried(s, o, k) {
  const M = plMap() && !g().plOff && tmkDefs(s).find(x => x.k === k),
    e = M && plEnt(s, M);
  return M ? !!plCarrier(e) || !!(e && e.gone) : !!(o.tok || {}).carry;
}
const detWhy = (a, o, x) => (/\bDetonate\b/.test(x[6] || '') && mkCarried(a.s, o, detM(a.s)[0]) ? `the ${detM(a.s)[1]} marker is not in the killzone` : '');
const detoOn = () => D().mode === 'shoot' && (D().aw.x || []).includes('Detonate');
/* after the action the marker is removed */
function detoEnd(s) {
  const k = detM(s)[0];
  if (detoOn() && plMap() && tmkDefs(s).some(M => M.k === k)) plSet(s, k, { gone: 1 });
}
/* ---------- Haywire Mine: carried by one operative, goes off when another one comes near it. G.hwm[s] = 1: it has gone off ---------- */
const HWM = { phmi: { mk: 'phhw' }, wftr: { mk: 'wfhw', st: 1 }, krde: { mk: 'krmm', n: 'Proximity Mine', h: 'krpm' }, spgr: { mk: 'spmm', n: 'Proximity Mine', h: 'krpm' } };
/* another mine of this kind: { mk marker, n name, h its entry in HARM }. mineGone(p) in hit: its marker is removed.
   D3+6 instead when the marker is within the STORM of the Wolf Scouts: second button (st) */
const mineGone = p => plMap() && tmkDefs(p.s).some(M => M.k === HWM[hwMan(p.s).tpl].mk) && plSet(p.s, HWM[hwMan(p.s).tpl].mk, { gone: 1 });
const hwMan = s => (s < 2 ? g().ops[s].find(o => HWM[o.tpl]) : null);
/* 'c' carried, 'k' in the killzone, '' = gone */
function hwState(s) {
  const o = hwMan(s);
  if (!o || gbNpo(s) || (g().hwm || [])[s]) return '';
  return !o.inc && (o.tok || {}).carry ? 'c' : (g().hwp || [])[s] ? 'k' : '';
}
Object.assign(HARM, {
  /* x" Devastating y: the damage of the target is part of the attack */
  devn: {
    n: 'Devastating',
    i: 'kw|dev',
    t: 'Each other operative visible to and within that distance of the target suffers the same damage, friendly ones too.',
    who: 'all',
    many: 1,
    no: 'Nobody there',
    lab: () => '',
    hit: (p, s, o) => harmDo(p, s, o, p.n1),
  },
  hwm: {
    n: 'Haywire Mine',
    i: 'kw|haywire',
    t: 'It suffers the damage, and its APL stat is 1 lower until the end of its next activation. Its action ends. The marker is removed.',
    who: 'all',
    d: 3,
    dn: p => (p.st ? 1 : 2),
    p: p => (p.st ? 6 : 3),
    no: 'Cancel',
    off: p => (g().hwm[p.s] = 0),
    hit: (p, s, o, r) => {
      apeAdd(o, 'hwm');
      if (plMap() && tmkDefs(p.s).some(M => M.k === HWM[hwMan(p.s).tpl].mk)) plSet(p.s, HWM[hwMan(p.s).tpl].mk, { gone: 1 });
      return harmDo(p, s, o, r + harmPlus(p)) + ', APL −1';
    },
  },
});

/* the last action of this activation was a move */
const justMoved = a => /^(rep|dash|fb|chg|free|ua:sky|ua:das|ua:edsp)$/.test((a.acts[a.acts.length - 1] || [''])[0]);
const hwHtml = (a, o) =>
  justMoved(a)
    ? [0, 1]
        .filter(s => hwState(s) === 'k' && o !== hwMan(s))
        .map(s => {
          const b = (st, t) => `<button data-a="f:hwm" data-s="${s}" data-st="${st}">${esc(HWM[hwMan(s).tpl].n || 'Haywire Mine')} of ${esc(pname(s))} within control range of ${esc(o.name)}${t}</button>`,
            two = HWM[hwMan(s).tpl].st && wfOn(s);
          return `<div class="row${two ? '' : ' nwr'}" style="margin:8px 0">${b(0, two ? ', marker outside the STORM (2D3+3)' : '')}${two ? b(1, ', marker wholly within the STORM (D3+6)') : ''}${HWM[hwMan(s).tpl].n ? nib(HWM[hwMan(s).tpl].n, s) : ib('kw|haywire', 'Haywire Mine explain')}</div>`;
        })
        .join('')
    : '';
/* ---------- one Pick Up Marker or mission action of this activation costs 1 less AP: a.lm = { i: number of actions when it was used, n: rule, re: which actions } ---------- */
const LMRE = /^(pick|mis|op:)/;
const lessMis = (a, n, re) => {
  a.lm = { i: a.acts.length, n, re: re || LMRE.source };
  return `${re ? 'a mission action' : 'one Pick Up Marker or mission action'} costs 1 less AP in this activation`;
};
Object.entries({
  foe: hwHtml,
  start: (a, o) => {
    const E = !a.ca && !a.int && g().lst;
    if (!E || !E.some(x => Object.values(x).some(y => y.by === o.id))) return;
    a.lst0 = JSON.parse(JSON.stringify(E));
    E.forEach(x => Object.keys(x).forEach(k => x[k].by === o.id && delete x[k]));
  },
  unact: a => a.lst0 && (g().lst = a.lst0),
  less: (a, o, k, c) => {
    const L = a.lm;
    return L && new RegExp(L.re).test(k) && !a.acts.some((x, i) => i >= L.i && new RegExp(L.re).test(x[0])) ? [Math.max(0, c - 1)] : null;
  },
  /* its marker is placed: from now on it can go off */
  did: (a, o, k) => {
    if (!HWM[o.tpl] || !/^(place|pick)$/.test(k)) return;
    const G = g();
    (G.hwp = G.hwp || [0, 0])[a.s] = k === 'place' ? 1 : 0;
  },
  wpWhy: detWhy,
  /* x" Devastating y */
  shot: (att, o, as, ds, A, X, t) => {
    if (t && A.dev && (t.ghe || (D().aw.x || []).some(x => /^\d+" Devastating/.test(x)))) (t.devn = t.devn || []).push([as, att && att.id, o.id, o.name, A.dev, +t.ghe || parseInt((D().aw.x || []).find(x => /^\d+" Devastating/.test(x))) || 1]);
  },
  fired: (a, d, t) => (t.devn || []).forEach(([s, id, not, n, n1, q]) => harmAsk('devn', s, opAt(s, id), { not, n1, txt: `${n1} damage within ${q}" of ${n}.` })),
  click: (k, t) => {
    const a = g().act,
      s = +t.dataset.s;
    if (k !== 'hwm' || !a || hwState(s) !== 'k') return false;
    push();
    (g().hwm = g().hwm || [0, 0])[s] = 1;
    harmAsk(HWM[hwMan(s).tpl].h || 'hwm', s, null, { c: [a.s, a.id], fix: 1, st: +t.dataset.st || 0 });
    return true;
  },
  /* what is carried when the battle begins */
  deploy: () =>
    [0, 1].forEach(s => {
      const by = (TMKT[teamOf(s)] || []).filter(M => M.by && M.pick).map(M => M.by);
      if (!gbNpo(s)) g().ops[s].filter(o => by.includes(o.tpl)).forEach(o => (o.tok = Object.assign({}, o.tok, { carry: 1 })));
    }),
}).forEach(([k, f]) => (TMH[k] = TMH[k] || []).push(f));
/* ---------- Phase Shifter (both Necron teams): once per Turning Point, before the defence dice are rolled, Piercing is 1 lower for its operatives ---------- */
const PHS = ['cnge', 'hkch', 'hkps', 'hkte'];
Object.entries({
  react: t => {
    const o = dOp(1),
      s = D().ds,
      n = 'Phase Shifter';
    if (t.st !== 'atk' || D().mode !== 'shoot' || !D().res || !o || s > 1 || gbNpo(s) || !isTeamOp(o) || !PHS.includes(o.tpl) || !onceLeft(s, n) || dFx('phs') === o.id) return [];
    const E = evalAtk(0, D().res.a),
      P = E.C + E.N ? defPlan(E) : null;
    if (!P || !(P.pr > 0)) return [];
    return [{ s, n, h: `<h3>${esc(pname(s))}: use ${n}?${nib(n, s)}</h3><p class="sm">${esc(o.name)}: Piercing is 1 lower for this attack, so 1 more defence dice. Once per Turning Point.</p><div class="row"><button class="pri" data-a="f:phs" data-s="${s}">Use it</button></div>` }];
  },
  click: (k, t) => {
    const a = g().act,
      s = +t.dataset.s,
      o = dOp(1);
    if (k !== 'phs' || !a || !a.atk || !o || D().ds !== s || !onceLeft(s, 'Phase Shifter')) return false;
    push();
    onceSet(s, 'Phase Shifter', 1);
    (D().fx = D().fx || {}).phs = o.id;
    return true;
  },
}).forEach(([k, f]) => (TMH[k] = TMH[k] || []).push(f));

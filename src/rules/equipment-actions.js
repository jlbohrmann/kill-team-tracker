/* rules/equipment-actions: Actions that come with equipment (Stun and Smoke Grenade, Sanctification Orb, Ammo Resupply, Move with Barricade), D6 tests for several operatives, standing smoke */
/* key: n name, c AP, t what it does, i info key of the full rule
   eq   universal equipment that allows it; its uses are counted in G.eq
   tp   faction equipment that allows it once per Turning Point;  own = operatives that can do it without the equipment and without counting
   not  operatives that can never perform it;  uni = unique action (not for operatives with solo in their data)
   per  { operatives: rule } that can do it once per Turning Point (together) without the equipment and without counting it
   test the operatives that are chosen take a test with a D6: { who: 'foe' | 'all', on: a success, set(s, o) = what happens, ok = its name } */
const EQACT = {
  stun: {
    n: 'Stun Grenade',
    c: 1,
    eq: 'stun',
    own: ['aqgr', 'hsgr', 'xvli'],
    per: { scwa: 'Adaptive Equipment', krtr: 'Adaptive Equipment', iqst: 'Adaptive Equipment', kobo: 'Taktical Wot-notz' },
    uni: 1,
    i: 'eq|stun',
    t: 'One enemy operative visible to and within 6" of it, and each other operative within 1" of that one (friendly ones too), takes a stun test: D6, on a 3+ its APL is 1 lower until the end of its next activation. On a 2+ if it is a valid target.',
    test: { n: 'Stun test', who: 'all', on: 3, valid: 2, set: (s, o) => apeAdd(o, 'sgr'), ok: 'APL −1' },
  },
  orb: {
    n: 'Sanctification Orb',
    c: 1,
    tp: 'Sanctification Orbs',
    own: ['cfl'],
    not: ['dca', 'mira'],
    uni: 1,
    i: 'fe|sanctifiers|Sanctification Orbs',
    t: 'One enemy operative visible to and within 6" of it, and each other enemy operative within 1" of that one, takes a test: D6, on a 3+ it gains a Doused token.',
    test: { n: 'Doused test', who: 'foe', on: 3, set: (s, o) => tokSet(s, o, tokDef(s, o, 'doused'), 1), ok: 'Doused' },
  },
  smoke: {
    n: 'Smoke Grenade',
    c: 1,
    eq: 'smoke',
    own: ['aqgr', 'hsgr', 'xvli'],
    per: { scwa: 'Adaptive Equipment', krtr: 'Adaptive Equipment', iqst: 'Adaptive Equipment', kobo: 'Taktical Wot-notz' },
    uni: 1,
    i: 'eq|smoke',
    t: 'Place a Smoke Grenade marker within 6" of it, where it can see it. Smoke covers 1" around the marker and everything above it.',
  },
  ammo: {
    n: 'Ammo Resupply',
    c: 0,
    eq: 'ammo',
    i: 'eq|ammo',
    t: 'Only while it controls your own Ammo Cache marker. Until the next Turning Point it can re-roll one attack dice whenever it shoots with a weapon of its datacard.',
  },
  pbar: {
    n: 'Move with Barricade',
    c: 1,
    eq: 'pbar',
    uni: 1,
    i: 'eq|pbar',
    t: 'Only while it is connected to the portable barricade. Counts as a Reposition with 2" less, without climbing, dropping or jumping. Then the barricade is set up again so that it is connected.',
  },
};
const eaOwn = (o, X) => (X.own || []).includes(o.tpl);
/* it can still do it with its own rule in this Turning Point */
const eaPer = (s, o, k) => !!(EQACT[k].per || {})[o.tpl] && onceTP(s, 'ea' + k) !== g().tp;
/* does this operative have the action at all? */
function eaHas(s, o, X) {
  if (!isTeamOp(o) || (X.not || []).includes(o.tpl) || (X.uni && (tplOf(s, o) || {}).solo)) return false;
  return X.eq ? eaOwn(o, X) || (X.per || {})[o.tpl] || X.eq in ((g().eq || [])[s] || {}) : (eaOwn(o, X) || onceEq(s, X.tp));
}
/* reason why it is impossible now, '' = possible */
function eaWhy(a, o, k, apl) {
  const X = EQACT[k];
  if (k === 'pbar' && (tmkGet(a.s, 'pbar') || {}).gone) return 'it was removed from the killzone';
  if (k === 'pbar') return tmActWhy(a, o, 'ua:pbar') || actWhy(a, o, 'rep', apOf(a, X.c), apl);
  if (stopped(a, 'ua:' + k)) return STOP;
  if (a.acts.some(x => x[0] === 'ua:' + k)) return 'already performed';
  if (a.cr === 1) return CRWHY;
  if (a.gth) return 'Gorethirst: only Charge, Shoot or Fight';
  if (a.ca && !a.int && !X.c) return 'only a 1AP action';
  if (!eaOwn(o, X) && !eaPer(a.s, o, k) && (X.eq ? !((g().eq[a.s] || {})[X.eq] > 0) : onceUsed(a.s, X.tp))) return X.eq && k !== 'ammo' ? 'no uses left' : 'already used in this Turning Point';
  return actAP() + apOf(a, X.c) <= apl ? '' : a.int ? 'only one free action' : 'not enough AP';
}
const eaList = (a, o, apl) =>
  Object.entries(EQACT)
    .filter(([, X]) => eaHas(a.s, o, X))
    .map(([k, X]) => ({ k, n: X.n, c: apOf(a, X.c), u: 1, t: X.t, i: X.i, w: eaWhy(a, o, k, apl) }));
function eaDo(a, o, k) {
  const X = EQACT[k],
    G = g(),
    s = a.s;
  if (!X || !eaHas(s, o, X) || eaWhy(a, o, k, actCtx(a, o).apl)) return false;
  push();
  actAdd(k === 'pbar' ? 'rep' : 'ua:' + k, apOf(a, X.c), X.n);
  if (eaPer(s, o, k)) useBook(a.acts.length - 1, [{ k: 'per', s, n: 'ea' + k }]);
  else if (k !== 'pbar' && !eaOwn(o, X)) useBook(a.acts.length - 1, [X.eq ? { k: 'eq', s, n: X.eq } : { k: 'tp', s, n: X.tp }]);
  log(o.name + ': ' + X.n);
  if (k === 'pbar') {
    const mv = (tplOf(s, o) || {}).mv;
    if (plStands(tmkGet(s, 'pbar'))) plAct(a.acts[a.acts.length - 1], s, 'pbar', m => (m.mv = 1));
    a.uaM = `Move with Barricade: ${mv ? `no more than ${moveNow(s, o, mv) - 2}"` : '2" less than its Move stat'}, without climbing, dropping or jumping`;
  } else if (k === 'ammo') {
    o.ammoTP = G.tp; // shown as an active effect of the operative
    a.uaM = '';
  } else if (k === 'smoke') {
    const id = uid();
    (G.smk = G.smk || []).push({ id, s, left: null });
    a.smk = id;
    a.uaM = 'Smoke Grenade: place the marker within 6" of the operative';
  } else a.tst = { k, l: [], cur: null };
  return true;
}
/* the action is taken back */
function eaBack(a, o, k) {
  if (k === 'ammo') delete o.ammoTP;
  if (k === 'smoke') smkDel(a.smk);
}
/* ---------- tests with a D6, one operative after the other: G.act.tst = {k, l: [[side, id, name, D6, success]], cur: [side, id], vt: valid target} ---------- */
function tstOps(a) {
  const G = g(),
    T = a.tst,
    sides = foeSides(a.s).concat(EQACT[T.k].test.who === 'foe' ? [] : a.s);
  return sides.flatMap(s => G.ops[s].filter(o => inKz(o) && !(s === a.s && o.id == a.id) && !T.l.some(x => x[0] === s && x[1] == o.id)).map(o => [s, o]));
}
const tstNeed = T => (T.vt ? EQACT[T.k].test.valid : EQACT[T.k].test.on);
const tstSay = (T, x) => `${x[2]}: D6 = ${x[3]}, ${x[4] ? EQACT[T.k].test.ok : 'no effect'}`;
function tstHtml(a) {
  const T = a.tst,
    X = EQACT[T.k],
    q = T.cur && g().ops[T.cur[0]].find(o => o.id == T.cur[1]);
  let h = `<div class="box"><h3>${esc(X.n)}${ib(X.i, X.n + ' reveal')}</h3><p class="sm">${esc(X.t)}</p>${T.l.length ? `<ul class="sm rl">${T.l.map(x => `<li>${esc(tstSay(T, x))}</li>`).join('')}</ul>` : ''}`;
  if (q)
    return `${h}<h4 class="ask">${esc(X.test.n)} of ${esc(q.name)}: success on a ${tstNeed(T)}+</h4>${
      X.test.valid && T.cur[0] !== a.s
        ? `<div class="seg">${[1, 0].map(v => `<button data-a="f:tsv" data-v="${v}" class="${T.vt === v ? 'on' : ''}">${v ? 'Valid target' : 'Not a valid target'}: ${v ? X.test.valid : X.test.on}+</button>`).join('')}</div>`
        : ''
    }<div class="d3b"><span class="sm">D6</span><button class="pri" data-a="f:tst">🎲 Roll D6</button><span class="sm mut">or real dice:</span>${[1, 2, 3, 4, 5, 6].map(v => `<button class="mini" data-a="f:tst" data-v="${v}">${v}</button>`).join('')}</div><div class="row"><button data-a="f:tsb">Another operative</button></div></div>`;
  const L = tstOps(a);
  return `${h}<h4 class="ask">${T.l.length ? 'Who else is within 1" of the first one?' : 'Which enemy operative?'}</h4><div class="acts">${
    (T.l.length ? L : L.filter(([s]) => s !== a.s)).map(([s, o]) => `<button data-a="f:tg" data-s="${s}" data-id="${esc(o.id)}"><span style="color:${col(s)}">${esc(o.name)}</span><i>${o.w}/${o.mw} W</i></button>`).join('') || '<span class="hint">Nobody left.</span>'
  }</div><div class="row" style="margin-top:8px">${T.l.length ? '<button class="pri" data-a="f:tsx">Nobody else: done</button>' : '<button data-a="at-uax">Cancel this action</button>'}</div></div>`;
}
/* clicks: tg = operative chosen, tsv = valid target or not, tsb = another operative, tst = the dice, tsx = done */
function onTst(k, t, a) {
  const T = a.tst;
  if (!T) return false;
  if (k === 'tg') {
    const s = +t.dataset.s,
      o = g().ops[s].find(x => x.id == t.dataset.id);
    if (!o) return false;
    push();
    T.cur = [s, o.id];
    /* the first one is visible, so with an Engage order it is a valid target */
    T.vt = EQACT[T.k].test.valid && s !== a.s && o.order === 'E' ? 1 : 0;
    return true;
  }
  if (k === 'tsx') {
    push();
    a.uaM = EQACT[T.k].n + '. ' + T.l.map(x => tstSay(T, x)).join('. ');
    a.tst = null;
    return true;
  }
  if (!T.cur) return false;
  push();
  if (k === 'tsv') T.vt = +t.dataset.v;
  else if (k === 'tsb') T.cur = null;
  else {
    const [s, id] = T.cur,
      X = EQACT[T.k].test,
      o = g().ops[s].find(x => x.id == id),
      r = +t.dataset.v || d6(),
      x = [s, id, o.name, r, r >= tstNeed(T) ? 1 : 0];
    T.l.push(x);
    T.cur = null;
    log(X.n + ', ' + tstSay(T, x));
    if (x[4]) X.set(s, o);
    tmRun('tested', a, T.k, o, r);
  }
  return true;
}
/* ---------- standing smoke: G.smk = [{id, s: player, left: activations until it goes away, null = the D3 is rolled in the next Ready step}] ---------- */
const smkAll = () => (g() && g().smk) || [];
function smkDel(id) {
  const G = g();
  G.smk = smkAll().filter(x => x.id !== id);
  if (G.tmk) G.tmk = G.tmk.filter(m => m.k !== 'smk' + id);
}
function smkReady() {
  smkAll().forEach(x => {
    if (x.left != null) return;
    x.left = d3();
    log(`Smoke Grenade of ${pname(x.s)}: D3 = ${x.left}, the smoke is removed after that many activations`);
  });
}
/* an activation is completed (all = the Turning Point ends) */
function smkTick(all) {
  tmRun('tick', all);
  smkAll()
    .filter(x => x.left != null)
    .forEach(x => {
      x.left--;
      if (x.left > 0 && !all) return;
      smkDel(x.id);
      log(`Smoke Grenade of ${pname(x.s)}: the smoke is gone, remove the marker`);
      toast('The smoke is gone: remove the Smoke Grenade marker.');
    });
}
const smkHtml = () =>
  smkAll()
    .map(
      x =>
        `<div class="box smk"><p class="sm"><b style="color:${col(x.s)}">Smoke of ${esc(pname(x.s))}${ib('eq|smoke', 'Smoke Grenade reveal')}</b> ${
          x.left == null
            ? 'It stays until the next Turning Point. In the Ready step a D3 decides how long after that.'
            : `It is removed after <b>${x.left}</b> more activation${x.left > 1 ? 's' : ''}, at the latest at the end of this Turning Point.`
        }</p><div class="row">${x.left == null ? '' : `<span class="sm mut">Real dice:</span>${[1, 2, 3].map(v => `<button class="mini${x.left === v ? ' on' : ''}" data-a="smk" data-id="${esc(x.id)}" data-v="${v}">${v}</button>`).join('')}`}<button class="mini" data-a="smk" data-id="${esc(x.id)}">Remove</button></div></div>`,
    )
    .join('');
function smkSet(id, v) {
  const x = smkAll().find(y => y.id === id);
  if (!x) return;
  push();
  if (v) x.left = v;
  else smkDel(id);
  log(`Smoke Grenade of ${pname(x.s)}: ${v ? `removed after ${v} more activation${v > 1 ? 's' : ''}` : 'removed'}`);
}
/* the markers on the map, one for each standing smoke */
const smkMarks = s =>
  smkAll()
    .filter(x => x.s === s)
    .map((x, i) => ({ k: 'smk' + x.id, n: 'Smoke' + (i ? ' ' + (i + 1) : ''), t: 'Operatives wholly within 1" of it are obscured to operatives more than 2" away, and the other way round.', sym: 'cloud', col: '#c9d3d9', oval: 1, d: [1.42, 0.71], h0: 0.7, r: 1, info: 'eq|smoke' }));
/* Smoke in the conditions of a shot: D().cond.smk = 't' the target is wholly within smoke, 's' only the shooter. No effect within 2" */
const smkOn = () => {
  const c = condNow();
  return D().mode === 'shoot' && !c.near2 ? c.smk || '' : '';
};
const smkCond = () => {
  const v = D().cond.smk || '';
  return v || smkAll().length
    ? `<label class="f" style="margin-top:8px">Smoke (wholly within 1" of the marker)<select data-df="cond.smk">${[
        ['', 'Nobody in smoke'],
        ['t', 'Target in smoke'],
        ['s', 'Only shooter in smoke'],
      ]
        .map(([k, l]) => `<option value="${k}" ${v === k ? 'selected' : ''}>${l}</option>`)
        .join('')}</select></label>`
    : '';
};
/* is the target obscured, by terrain or by smoke? */
const obsNow = () => !!(condNow().obs || smkOn() || fm(1, 'obs'));

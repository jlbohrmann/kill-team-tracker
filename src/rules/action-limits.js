/* rules/action-limits: Which actions, orders and weapons are possible right now, with the reason if not */
/* Core rules: actions that exclude each other within one activation (first action -> actions that are then impossible, both ways) */
const EXCL = {
  rep: ['fb', 'chg'],
  dash: ['chg'],
  fb: ['rep', 'chg'],
  chg: ['rep', 'dash', 'fb'],
  pick: ['place'],
};
const ACTN = { rep: 'Reposition', dash: 'Dash', fb: 'Fall Back', chg: 'Charge', sht: 'Shoot', fgt: 'Fight', pick: 'Pick Up Marker' };
/* Dash and Spray contains a free Dash and a free Shoot, Skytorch Assault a free Reposition and a free Shoot */
/* Door Fight is treated as a Fight action */
const sameAct = (x, k) => x === k || (/^(fgt|door)$/.test(x) && /^(fgt|door)$/.test(k));
const didAct = (a, k) => a.acts.some(x => sameAct(x[0], k) || (x[0] === 'ua:das' && (k === 'dash' || k === 'sht')) || (x[0] === 'ua:sky' && (k === 'rep' || k === 'sht')));
/* An action that was stopped before it was performed (Commanding Declamation) is an entry 'no:' + key in G.act.acts:
   its AP are spent, and it is impossible for the rest of the activation */
const stopKey = x => (x.k === 'pbar' ? 'rep' : (x.u ? 'ua:' : '') + x.k);
const stopped = (a, k) => a.acts.some(x => x[0].startsWith('no:') && sameAct(x[0].slice(3), k));
const STOP = 'stopped by Commanding Declamation';
/* the actions it can have wanted to perform: an NPO the next one of its behaviour, otherwise everything that is possible now */
function stopList(a, o) {
  const q = npoSelf(a, o) && npoNext(a, o);
  return q ? [q.x] : actsNow(a, o).filter(x => !x.w).concat(a.int ? [] : { k: 'free', n: 'Free action', c: 0 });
}
const stopHtml = (a, o) =>
  `<div class="box"><h3>Commanding Declamation</h3><p class="sm">${esc(a.abM)}</p><h4 class="ask">Which action did ${esc(o.name)} want to perform?</h4><div class="acts">${stopList(a, o)
    .map(x => `<button data-a="f:stp" data-k="${esc(stopKey(x))}">${esc(x.n)}<i>${apLab(a, x.c)}</i></button>`)
    .join('')}</div></div>`;
const heavyOf = str => {
  const m = /Heavy(?: \((Dash|Reposition) only\))?(?=,|$)/.exec(str || '');
  return m ? (m[1] === 'Dash' ? 'dash' : m[1] ? 'rep' : 'none') : '';
};
/* Two Shoot actions in one activation: the conditions of the team (ast in its data) or of the NPO (NSHOT2), null = none.
   one, both  weapons (regular expression for the name or the rules) that one of the two or both actions have to use; t = how the texts call them
   or         two of these are possible, too, if a ploy allows two actions (a.two), for 1 additional AP
   once       such a weapon cannot be used in both
   not        never two weapons of this kind
   any        with such a weapon in one of the two, the second action costs 1 additional AP
   more       with the same weapon of this kind in both, the second action costs 1 additional AP;   plus = it always does
   op         only these operatives have the rule;   n = its name, say = more text;   ca = 1 or (s, o): two different actions when counteracting (no Shoot and Fight)
   if, tw     (s, o) = condition for counteracting with any order, and for two Shoot or two Fight actions
   The weapon of an action is the field 6 of its entry in G.act.acts (rules/used-up: useAtk). */
const shot2 = (s, o) => (o.dc ? NSHOT2[o.dc] : isTeamOp(o) && astartes(s) && !tdOf(s).ast.fgt && astTwo(s, o) && tdOf(s).ast) || null;
/* a ploy has given it to the active operative for this activation: a.two = 1 */
const actTwo = (s, o) => !!(g().act && g().act.two && g().act.s === s && g().act.id == o.id);
/* this operative of a team with ast can perform two of them (tw = condition) */
const astTwo = (s, o) => (!tdOf(s).ast.op || tdOf(s).ast.op.includes(o.tpl) || actTwo(s, o)) && (!tdOf(s).ast.tw || tdOf(s).ast.tw(s, o));
const wpIs = (re, x) => !!re && [x[0].replace('*', ''), x[6] || ''].some(t => new RegExp(re, 'i').test(t));
/* profiles such as "(focused)" and "(sweeping)" are the same weapon */
const wpBase = n => n.replace('*', '').replace(/ \([^)]*\)$/, '');
/* weapon of the other Shoot action of this activation, null = there was none */
function shot1(a, o) {
  const x = a.acts.find((y, i) => y[0] === 'sht' && y[6] && !(a.atk && a.atk.i === i));
  return x ? wpsOf(a.s, o).find(w => w[0] === x[6] && w[1] === 'R') || [x[6]] : null;
}
/* without any weapon of the kind one, but both of the kind or: possible for 1 additional AP */
const shotOr = (R, x, y) => !!R.or && !wpIs(R.one, x) && !wpIs(R.one, y) && wpIs(R.or, x) && wpIs(R.or, y);
/* additional AP of the second Shoot action with the weapon x */
function shotMore(a, o, x) {
  const R = shot2(a.s, o),
    y = R && (R.more || R.any) && shot1(a, o);
  if (y && shotOr(R, x, y)) return 1;
  return y && ((wpIs(R.more, x) && wpBase(x[0]) === wpBase(y[0])) || wpIs(R.any, x) || wpIs(R.any, y)) ? 1 : 0;
}
function shotWhy(a, o, x) {
  const R = shot2(a.s, o),
    y = R && shot1(a, o),
    now = a.atk && a.acts[a.atk.i];
  if (!y) return '';
  if (R.one && !wpIs(R.one, x) && !wpIs(R.one, y) && !(actTwo(a.s, o) && shotOr(R, x, y))) return 'one of two Shoot actions needs ' + R.t;
  if (R.both && !(wpIs(R.both, x) && wpIs(R.both, y))) return 'two Shoot actions only with ' + R.t;
  if (R.not && wpIs(R.not, x) && wpIs(R.not, y)) return 'not two ' + (/psychic/i.test(R.not) ? 'PSYCHIC weapons' : 'of these weapons');
  if (R.once && wpIs(R.once, x) && wpBase(x[0]) === wpBase(y[0])) return 'only once per activation';
  return shotMore(a, o, x) && !(now && now[6]) && actAP() + (now ? 1 : 2) > actCtx(a, o).apl ? 'costs 1 additional AP the second time, not enough AP' : '';
}
/* Wreathed: the weapon hits the operatives around the one that shoots, also within control range of an enemy operative.
   No target is selected, and nobody is in cover or obscured (condNow in dice/roller) */
const isWrth = x => /\bWreathed\b/.test(x[6] || '');
/* weapon x = [name, type, atk, hit, dmg, crit, rules] */
function wpWhy(a, o, x) {
  if (!a || x[1] !== 'R') return '';
  if (dkWpWhy(a, o, x)) return dkWpWhy(a, o, x);
  const tm = hook1('wpWhy', a, o, x);
  if (tm) return tm;
  if (a.cr === 1 && !isWrth(x) && !grdNow(a) && !hook1('shtCr', a, o)) return CRWHY;
  if (o.order === 'C' && !/\bSilent\b/.test(x[6] || '') && !hook1('silent', a, o, x)) return 'Conceal order: only Silent weapons';
  const hv = !a.noHv && heavyOf(x[6]) && (hook1('heavy', a, o, x) || heavyOf(x[6]));
  if (hv) {
    const m = ['rep', 'dash', 'fb', 'chg'].find(k => k !== hv && didAct(a, k));
    if (m) return 'Heavy: not after ' + ACTN[m];
  }
  return shotWhy(a, o, x);
}
function shootWhy(a, o) {
  if (!tplOf(a.s, o)) return o.order === 'C' ? 'Conceal order' : '';
  const L = wpsOf(a.s, o).filter(x => x[1] === 'R');
  if (!L.length) return 'no ranged weapon';
  const w = L.map(x => wpNo(a, a.s, o, x));
  return w.every(Boolean) ? w.find(y => !/^Conceal/.test(y)) || w[0] : '';
}
/* reason why action k (cost c) is impossible, '' = possible. twice = a rule allows it a second time */
function actWhy(a, o, k, c, apl, twice) {
  if (stopped(a, k)) return STOP;
  if (lastWhy(a, k)) return lastWhy(a, k);
  if (o.ug) return UGWHY;
  const tm = tmActWhy(a, o, k);
  if (tm) return tm;
  /* its Burrow action was free */
  if (a.ca && a.bur && rvMis({ acts: [[k]] })) return 'not after the free Burrow';
  if (didAct(a, k) && !twice) return 'already performed';
  const cr = crWhy(a, o, k);
  if (cr) return cr;
  if (k === 'dash' && opKeyHold(a, o)) return 'carries the key marker';
  if (/^(dash|chg)$/.test(k) && opLoad(o)) return 'carries the extraction marker';
  if (k === 'pick' && (o.tok || {}).carry && !opTwo(a.s)) return 'already carries a marker';
  if (k === 'place' && tokDef(a.s, o, 'carry') && !(o.tok || {}).carry) return 'carries no marker';
  if (a.ca && !a.int && a.wrB && a.acts.some(x => a.wrB.includes(x[0])) && a.wrB.includes(k)) return `${a.wrN}: not Shoot and Fight in one counteraction`;
  if (a.ca && k === 'guard') return 'not when counteracting';
  if (a.gth && !/^(chg|sht|fgt)$/.test(k)) return 'Gorethirst: only Charge, Shoot or Fight';
  /* Hypersensory Hunter: after Burrow in the same activation */
  if (k === 'chg' && o.order === 'C' && !(o.tpl === 'rvtr' && a.bur) && !hook1('chgC', a, o)) return 'Conceal order';
  /* a.chgD: its only Charge was a free one that still allows a Dash */
  /* a counteraction is no activation: these restrictions do not apply there, the ones of Heavy weapons do */
  const p = (!a.ca || a.int) && Object.keys(EXCL).find(x => didAct(a, x) && EXCL[x].includes(k) && !(a.chgD && x === 'chg' && k === 'dash'));
  if (p) return 'not after ' + ACTN[p];
  if (a.hv && !a.noHv && /^(rep|dash|fb|chg)$/.test(k) && k !== a.hv) return 'not after shooting a Heavy weapon';
  if (k === 'sht') {
    const w = shootWhy(a, o);
    if (w) return w;
  }
  if (a.ca && c > 1) return 'only a 1AP action';
  if (actAP() + c > apl) return a.int ? 'only one free action' : 'not enough AP';
  return '';
}
/* actions of a counteraction; Wrath of Vengeance and rules of single teams (a.wrN = name) allow a second, different one */
const caAP = a => (a.wr ? 2 : 1);
/* the order is chosen before the first action */
const orderLocked = a => a.acts.some(x => !x[3]);
/* a free action that a rule allows an operative in play (tmFree): it keeps its order. Only an incapacitated one may change it */
const ordKeep = a => !!a.int && !!LASTACT[a.int.n].live && !LASTACT[a.int.n].ord;
/* step "order" of an activation; afterwards one line, changeable until the first action */
function orderHtml(a, o) {
  if (a.ok)
    return `<p class="sm asum"><span>Order: ${ordSym(o.order)} <b>${ORDN[o.order]}</b></span>${orderLocked(a) || ordKeep(a) || hook1('ordFix', a, o) || (o.nem && o.nem.tower) ? '' : '<button class="mini" data-a="at-ord">Change</button>'}</p>`;
  if (npoSelf(a, o)) return npoOrderHtml(a, o);
  const b = (v, t) => `<button data-a="order" data-v="${v}"><b>${ordSym(v)} ${ORDN[v]}</b><span>${t}</span></button>`;
  return `<h4 class="ask">Which order does ${esc(o.name)} get?</h4><div class="fch2">${b('E', a.int ? 'All actions allowed.' : 'All actions allowed, can counteract later.')}${b('C', a.int ? 'No Charge, no Shoot (except Silent weapons).' : 'No Charge, no Shoot (except Silent weapons), no counteraction. Not a valid target while in cover.')}</div><p class="hint">${a.int ? '' : 'It applies until the next activation. '}Now: ${ORDN[o.order]}.</p>`;
}
/* a button with an info button in its corner */
const withInfo = (b, k, n) => (k ? `<span class="pw">${b}${ib(k, n + ' reveal')}</span>` : b);
/* every action with its reason why it is impossible now ('' = possible): {k, n, c, w, u: unique action} */
function actsNow(a, o) {
  const X = actCtx(a, o),
    ap = actAP();
  return actList()
    .filter(([k]) => actShown(a, o, k) && (k !== 'mis' || opGen(a)))
    .map(([k, n, c0]) => {
      const c = X.cost(k, c0);
      return { k, n: actName(a, o, k, n), c, w: X.extra(k) || actWhy(a, o, k, c, X.apl, X.twice(k)) };
    })
    .concat(uaOf(a.s, o).map(([k, n]) => ({ k, n, c: apOf(a, uaCost(a, k)), u: 1, t: UTX[k], i: 'ua|' + k, w: uaWhy(a, o, k) || (ap + apOf(a, uaCost(a, k)) > X.apl ? (a.int ? 'only one free action' : 'not enough AP') : '') })))
    .concat(eaList(a, o, X.apl))
    .concat(opActsNow(a, o))
    .map(x => (o.ug && !x.w && !/^(bur|lun)$/.test(x.k) ? Object.assign(x, { w: UGWHY }) : x))
    .map(x => (x.w ? x : Object.assign(x, { w: tmActWhy(a, o, stopKey(x)) })));
}
/* only what is possible now; everything else is named under "Why not?" */
function actsHtml(a, o) {
  const L = actsNow(a, o),
    b = x =>
      x.op
        ? withInfo(`<button data-a="o:act" data-k="${esc(x.n)}">${esc(x.n)}<i>${apLab(a, x.c)}</i></button>`, opKey(x.op), x.n)
        : x.u
          ? withInfo(`<button data-a="f:ua" data-k="${x.k}" title="${esc(x.t)}">${esc(x.n)}<i>${apLab(a, x.c)}</i></button>`, x.i, x.n)
          : withInfo(`<button data-a="do" data-k="${x.k}" data-c="${x.c}">${esc(x.n)}<i>${apLab(a, x.c)}</i></button>`, actKey(x.k), x.n);
  return `<div class="acts">${L.filter(x => !x.w).map(b).join('')}${opTacBtn(a)}${a.int || o.ug ? '' : withInfo('<button data-a="do" data-k="free" data-c="0">Free action<i>0AP</i></button>', 'kw|free', 'Free action')}</div>${whyHtml(
    L.filter(x => x.w).concat(hookL('why', a, o)),
    L.some(x => !x.w),
  )}`;
}
const whyHtml = (l, any) =>
  l.length
    ? `<details class="sm fold why" data-k="why" ${OPEN.has('why') ? 'open' : ''}><summary>${any ? 'Why not something else?' : 'No other action is possible. Why?'}</summary><ul class="rl">${l.map(x => `<li data-k="${x.p || (x.u ? 'ua:' : '')}${x.k}" data-c="${x.c}" data-why="${esc(x.w)}"><b>${esc(x.n)}:</b> ${esc(x.w)}</li>`).join('')}</ul></details>`
    : '';
const doneHtml = a =>
  a.acts.length
    ? `<div class="row sm" style="margin:6px 0"><span>Performed:</span>${a.acts
        .map(
          (x, i) =>
            `<span class="chip">${esc(x[2])}${undoable(x) ? ` <button class="chx" data-a="undoact" data-i="${i}" data-act="${x[0]}" aria-label="Take back ${esc(x[2])}">✕</button>` : ''}</span>`,
        )
        .join('')}</div>`
    : '';
const actTitle = a => (a.int ? 'Free action' : a.ca ? 'Counteraction' : 'Activation');
const cancelBtn = a => (canUnact() ? `<button data-a="unact">${a.ca ? 'Cancel counteraction' : 'Cancel activation'}</button>` : '');
/* Gorethirst: this player may counteract with one operative with a Conceal order */
const gorethirst = s => {
  const G = g();
  return !!(G.gth && G.gth.s === s && G.gth.tp === G.tp);
};

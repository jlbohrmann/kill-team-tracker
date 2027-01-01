/* ui/ops: The screens of the Crit Ops and Tac Ops (rules/ops): mission action, gambit, Ready step, scoring by question; confirmation of the setup */
const opBtns = (l, a, x) => `<div class="acts">${l.map(([v, n]) => `<button data-a="${a}" ${x || ''} data-v="${esc(v)}">${esc(n)}</button>`).join('')}</div>`;
const askBy = s => `<b style="color:${col(s)}">${esc(pname(s))}</b>`;
/* ---------- mission action of the active operative: a.opp = {k: action, m: marker}, a.opt = the hidden Tac Op is open ---------- */
const opActKey = k => 'op:' + k;
/* the actions as the list of the activation needs them */
function opActsNow(a, o) {
  if (!opOn() || a.s > 1) return [];
  const apl = actCtx(a, o).apl;
  return opActs(a.s).map(({ d, tac }) => {
    const k = opActKey(d.k),
      c = opAP(a, o, d);
    return { k, n: d.k, c, op: tac ? tacName(a.s) : S.cfg.crit, w: opActWhy(d, a, o) || actWhy(a, o, k, c, apl) };
  });
}
/* its AP for this operative */
const opAP = (a, o, d) => apOf(a, tmCost(a, o, opActKey(d.k), opActAP(d)));
/* the general "Mission action" is only needed for ops that are not in rules/ops */
const opGen = a => !opOn() || !opCrit() || (!!PK().tac && !opTac(a.s) && !!tacName(a.s) && a.s < 2);
const opTacBtn = a =>
  opOn() && PK().tac && a.s < 2 && !g().tacRev[a.s] && !g().over && tacName(a.s) && g().tp > 1 ? `<button data-a="o:tac">Tac Op action<i>hidden</i></button>` : '';
function opActHtml(a, o) {
  if (a.opt) {
    const T = opTac(a.s),
      l = ((T && T.act) || []).map(d => ({ d, w: opActWhy(d, a, o) || actWhy(a, o, opActKey(d.k), opAP(a, o, d), actCtx(a, o).apl) }));
    return `<div class="box"><h3>Only ${esc(pname(a.s))} looks at the screen now</h3><p class="sm">Your Tac Op: <b>${esc(tacName(a.s))}</b>${ib(opKey(tacName(a.s)), tacName(a.s) + ' reveal')}</p>${
      l.length
        ? `<div class="acts">${l.map(({ d, w }) => `<button data-a="o:act" data-k="${esc(d.k)}" ${w ? 'disabled' : ''}>${esc(d.k)}<i>${apLab(a, opAP(a, o, d))}</i></button>`).join('')}</div>${l
            .filter(x => x.w)
            .map(x => `<p class="hint">${esc(x.d.k)}: ${esc(x.w)}.</p>`)
            .join('')}<p class="hint">The first one reveals your Tac Op.</p>`
        : `<p class="sm">${T ? 'It has no mission action.' : 'Its actions are not stored. Use “Mission action” and reveal it yourself.'}</p>`
    }<div class="row"><button data-a="o:back">Back to the actions</button></div></div>`;
  }
  const { d } = opActBy(a.opp.k),
    e = { s: a.s, m: a.opp.m },
    t = d.t ? d.t(a.s) : '';
  let h = `<div class="box"><h3>${esc(d.k)}</h3>${t ? `<p class="sm">${esc(t)}</p>` : ''}`;
  if (d.mk && a.opp.m == null)
    h +=
      `<h4 class="ask">Which objective marker does ${esc(o.name)} control?</h4>` +
      opBtns(
        opAll()
          .filter(i => !d.mk(i, a.s, a, o))
          .map(i => [i, opMkName(i)]),
        'o:mk',
      );
  else if (d.ask) {
    const q = d.ask(e, a, o);
    h += `<h4 class="ask">${esc(q.t)}</h4>${opBtns(q.o, 'o:v')}${q.bad ? `<div class="row"><button data-a="o:back">${esc(q.bad)}</button></div>` : ''}`;
  } else h += `<div class="row"><button class="pri" data-a="o:v">Done</button></div>`;
  return h + `<div class="row"><button data-a="o:back">Cancel this action</button></div></div>`;
}
function opCommit(a, o, v) {
  const { d, tac } = opActBy(a.opp.k),
    s = a.s,
    e = { k: d.k, s, id: o.id };
  if (a.opp.m != null) e.m = a.opp.m;
  if (v != null) e.v = /^\d+$/.test(v) && !g().ops.flat().some(x => x.id === v) ? +v : v;
  if (d.k === 'Send Data') e.n = opData(e.m);
  actAdd(opActKey(d.k), opAP(a, o, d), d.k);
  a.acts[a.acts.length - 1][7] = opAdd(e);
  if (d.car && !(o.tok || {}).carry) {
    tokCarry(s, o, 1);
    a.acts[a.acts.length - 1][8] = 1;
  }
  /* it carries the objective marker itself (Energy Cells) */
  if (d.mkc && plMap()) plPicked(a, o, '-1|obj' + e.m);
  a.opp = null;
  a.opt = 0;
  if (tac) opReveal(s);
  log(`${o.name}: ${d.k}${e.m != null ? ', ' + opMkName(e.m) : ''}`);
}
/* an action was taken back: fields 7 (event) and 8 (marker picked up) of its entry */
function opUndo(x, s, o) {
  if (x[7]) opDel(e => e.e === x[7]);
  if (x[8]) tokCarry(s, o, 0);
}
/* ---------- an operative was incapacitated ---------- */
function opIncAsk(s, o) {
  const G = g();
  if (!opOn() || !PK().tac || s > 1 || noKO(s, o)) return;
  [0, 1].forEach(p => {
    const T = opTac(p),
      own = p === s,
      fits = D => D.inc && !!D.inc.own === own && G.tp >= (D.inc.tp || 1);
    if (G.tacRev[p]) {
      if (T && fits(T)) opIncOne(p, o);
      return;
    }
    if (!T) return;
    /* the Tac Op is still secret: the question names everything that this team could have, not what it has */
    const l = (TD[S.cfg.p[p].team] ? archOf(p) : ARCH).flatMap(a => PK().tac[a] || []).filter(x => OPST[x[0]] && fits(OPST[x[0]]) && !OPST[x[0]].inc.rev);
    if (l.length) abPend('opr', p, '', `${o.name} is incapacitated.`, { op: o.id, l: l.map(x => x[0]) });
  });
}
function opIncOne(p, o) {
  const n = tacName(p),
    I = opTac(p).inc;
  if (I.no && I.no(p, o)) return;
  if (I.auto) {
    opAdd({ k: 'inc', n, s: p, id: o.id, v: 1 });
    log(`${o.name}: ${I.log || 'intelligence marker placed'} (${pname(p)})`);
    return;
  }
  abPend('op', p, n, I.ask(o, p).t, { op: o.id, o: I.ask(o, p).o });
}
/* the operative is back in play: what its loss brought no longer counts */
const opUninc = o => opOn() && opDel(e => e.k === 'inc' && e.id === o.id);
function opPendHtml(p) {
  if (p.k === 'op') return `<h3 style="color:${col(p.s)}">${esc(p.n)}${ib(opKey(p.n), p.n + ' reveal')}</h3><h4 class="ask">${esc(p.txt)}</h4>${opBtns(p.o, 'o:inc')}`;
  return `<h3>${esc(p.txt)}</h3><h4 class="ask">${askBy(p.s)}: does this concern your secret Tac Op?</h4><p class="hint">Possible for this team: ${esc(p.l.join(', '))}. “Yes” reveals it.</p><div class="row"><button class="pri" data-a="o:incr" data-v="0">No</button><button data-a="o:incr" data-v="1">Yes, reveal it</button></div>`;
}
/* ---------- Gambit step ---------- */
/* choices that come before the first gambit: Stake Claim (from Turning Point 2) and Reboot */
function opStart() {
  const G = g(),
    D = opCrit();
  if (!D || !D.start || G.step !== 'gambit') return '';
  if (D.start === 'inert') return opEv('inert', null, G.tp).length ? '' : 'inert';
  return G.tp > 1 && opEv('claim', null, G.tp).length < 2 ? 'claim' : '';
}
const opClaimBy = () => (opEv('claim', null, g().tp).length ? 1 - g().init : g().init || 0);
function opStartHtml() {
  const G = g(),
    k = opStart(),
    c = opKey(S.cfg.crit);
  if (k === 'claim') {
    const s = opClaimBy(),
      used = opEv('claim', s).map(e => e.m),
      p = G.gp || {};
    return `<div class="box gbx" style="border-color:${col(s)}"><h3 style="color:${col(s)}">Stake Claim${ib(c, 'Stake Claim reveal')}</h3><h4 class="ask">${esc(pname(s))}: ${p.m == null ? 'which objective marker?' : 'what do you claim for the end of this Turning Point?'}</h4>${
      p.m == null
        ? opBtns(
            opAll()
              .filter(i => !used.includes(i))
              .map(i => [i, opMkName(i)]),
            'o:claim',
          ) + '<p class="hint">Each marker once per battle.</p>'
        : `<p class="sm">${esc(opMkName(p.m))}</p>${opBtns(
            [
              ['ctl', `${pname(s)} controls it`],
              ['free', `No operative of ${pname(1 - s)} contests it`],
            ],
            'o:claim',
          )}<div class="row"><button data-a="o:claimx">Other marker</button></div>`
    }</div>`;
  }
  const p = (G.gp || {}).p || [null, null];
  return `<div class="box gbx"><h3>Reboot${ib(c, 'Reboot reveal')}</h3><h4 class="ask">Which objective marker did each player select?</h4><p class="sm">Both select a number from 1 to ${opMkN()} in secret (dice in the hand) and reveal it at the same time.</p>${[0, 1]
    .map(s => `<div class="row" style="margin:6px 0"><b style="color:${col(s)};min-width:110px">${esc(pname(s))}</b><div class="seg">${opAll().map(i => `<button data-a="o:inert" data-s="${s}" data-v="${i}" class="${p[s] === i ? 'on' : ''}">${i + 1}</button>`).join('')}</div></div>`)
    .join('')}</div>`;
}
/* what was chosen, as one line */
function opStartInfo() {
  const G = g(),
    l = opEv('claim', null, G.tp),
    e = opEv('inert', null, G.tp)[0];
  const x = l.length === 2 ? l.map(c => `${pname(c.s)}: ${opMkName(c.m)}, ${c.v === 'ctl' ? 'controlled' : 'not contested by the enemy'}`).join(' · ') : e ? `${opMkName(e.m)} is inert` : '';
  return x ? `<p class="sm asum"><span>${esc(S.cfg.crit)}: <b>${esc(x)}</b></span><button class="mini" data-a="o:startx">Change</button></p>` : '';
}
/* gambits of the Tac Op */
const opGamDef = s => (opTac(s) || {}).gam;
const opGamWhy = s => {
  const D = opGamDef(s),
    n = tacName(s);
  return !D ? 'none' : opGam(n, s, g().tp).length ? 'already used in this Turning Point' : D.no(s, g().tp) || (opGamList(s).length ? '' : 'no suitable operative');
};
function opGamList(s) {
  const D = opGamDef(s),
    not = D.not ? D.not(s) : [];
  return D.pick ? opMe(D.pick === 'en3' ? 1 - s : s).filter(o => !not.includes(o.id)) : [1];
}
function opGamBtn(s) {
  const G = g();
  if (!opOn() || !PK().tac || !tacName(s) || gbNpo(s)) return '';
  const n = tacName(s);
  if (!G.tacRev[s]) return `<div class="acts"><button data-a="o:gam" data-v="?">Gambit of the Tac Op<i>hidden</i></button></div>`;
  if (!opGamDef(s) || opGamWhy(s)) return '';
  return `<div class="acts">${withInfo(`<button data-a="o:gam" data-v="1">${esc(n)}<i>Tac Op</i></button>`, opKey(n), n)}</div>`;
}
/* Power Surge: player s selects the marker of this Turning Point, first the one without the initiative, then in turns. It has to be done before this player passes */
function opSurgeDue(s) {
  const G = g();
  if (!(opCrit() || {}).surge || G.tp < 2 || opSurge(G.tp) != null || !opSurgeL().length) return false;
  const e = opEv('surge').slice(-1)[0];
  return s === 1 - (e ? e.s : G.init || 0);
}
const opSurgeL = () => opAll().filter(i => !opEv('surge').some(e => e.m === i));
const opSurgeBtn = s => (opSurgeDue(s) ? `<div class="acts">${withInfo(`<button data-a="o:gam" data-v="surge">Power Surge<i>select a marker</i></button>`, opKey(S.cfg.crit), 'Power Surge')}</div>` : '');
/* the open selection: G.gb.op = {s, st: look, pick, opp, surge; ids} */
function opGamHtml() {
  if (gbG().op.st === 'surge')
    return `<h4 class="ask">${askBy(gbG().op.s)}: which objective marker is surged in this Turning Point?</h4><p class="sm">Each marker once per battle.</p>${opBtns(
      opSurgeL().map(i => [i, opMkName(i)]),
      'o:surge',
    )}<div class="row"><button data-a="o:gamx">Back</button></div>`;
  const p = gbG().op,
    s = p.s,
    n = tacName(s),
    D = opGamDef(s),
    back = '<div class="row"><button data-a="o:gamx">Back</button></div>';
  if (p.st === 'look') {
    const w = D ? opGamWhy(s) : 'none';
    return `<h4 class="ask">Only ${esc(pname(s))} looks at the screen now</h4><p class="sm">Your Tac Op: <b>${esc(n)}</b>${ib(opKey(n), n + ' reveal')}</p>${
      !D ? `<p class="sm">${opTac(s) ? 'It has no Strategic Gambit.' : 'Its gambit is not stored. Tap “Other gambit used” and reveal it yourself.'}</p>` : w ? `<p class="sm">Its gambit is not possible now: ${esc(w)}.</p>` : `<p class="sm">${esc(D.t)}</p><div class="row"><button class="pri" data-a="o:gam" data-v="1">Use the gambit and reveal ${esc(n)}</button></div>`
    }${back}`;
  }
  const en = D.pick === 'en3',
    L = p.st === 'opp' ? opMe(en ? 1 - s : s).filter(o => p.ids.includes(o.id)) : opGamList(s),
    sel = p.st === 'opp' ? p.two : p.ids,
    m = p.st === 'opp' ? 2 : D.pick === 'own1' ? 1 : 3,
    by = p.st === 'opp' ? 1 - s : s;
  return `<h4 class="ask">${esc(n)}, ${askBy(by)}: ${p.st === 'opp' ? 'select two of the three' : m === 1 ? 'select one operative' : `select three ${en ? 'enemy' : 'of your'} operatives`}</h4><p class="sm">${esc(D.t)}${m > 1 ? ' None that are ignored for the Kill Op.' : ''}</p><div class="acts">${L.map(o => `<button data-a="o:gsel" data-id="${o.id}" class="${sel.includes(o.id) ? 'on' : ''}">${esc(o.name)}<i>${o.w}/${o.mw} W</i></button>`).join('')}</div>${m > 1 ? `<p class="hint">${sel.length} of ${m} selected.</p>` : ''}${back}`;
}
function opGamDone(s, ids) {
  const n = tacName(s);
  opReveal(s);
  opAdd({ k: 'gam', n, s, ids });
  const D = opGamDef(s),
    side = D.pick === 'en3' ? 1 - s : s;
  log(`${pname(s)} uses the gambit of ${n}${ids ? ': ' + opNames(side, ids) : ''}`);
  gbG().op = null;
  gbUsed(s);
}
/* used gambits of the Tac Ops as chips */
const opGamUsed = s =>
  opOn()
    ? opEv('gam', s, g().tp)
        .concat(opEv('surge', s, g().tp))
        .map(e => `<span class="chip on">${esc(e.n)}${e.k === 'surge' ? ': ' + esc(opMkName(e.m)) : ''}${e.ids ? ': ' + esc(opNames(opGamDef(s).pick === 'en3' ? 1 - s : s, e.ids)) : ''}<button class="chx" data-a="o:gamdel" data-s="${s}" data-id="${e.e}" aria-label="Take back ${esc(e.n)}">✕</button></span>`)
        .join('')
    : '';
/* scouts, targets, Seekers and the envoy of this Turning Point */
const opNow = () =>
  [0, 1]
    .filter(s => opOn() && g().tacRev[s])
    .flatMap(s => opEv('gam', s, g().tp).filter(e => e.ids && e.ids.length).map(e => `<p class="sm">${askBy(s)}: ${esc(e.n)}, ${esc(opNames(opGamDef(s).pick === 'en3' ? 1 - s : s, e.ids))}</p>`))
    .join('');
/* ---------- Ready step: every rule that applies now ---------- */
function rdItems() {
  const G = g(),
    R = (G.rd || {})[G.tp] || {},
    L = [],
    order = G.init ? [1, 0] : [0, 1];
  order.forEach(s => {
    if (gbNpo(s)) return;
    L.push(...hookL('rd', s));
  });
  const D = opCrit();
  if (D && D.ready === 'align' && G.tp > 1) opAll().forEach(i => L.push({ k: 'al' + i, i, n: 'Align Data-Spirits' }));
  if (D && D.ready === 'code' && G.tp > 1) {
    const f = G.init || 0,
      c = opOwnMk(2),
      l = c == null ? opAll().map((i, j) => [i, j === 1 ? 1 - f : f]) : [[opOwnMk(f), f], [opOwnMk(1 - f), 1 - f], [c, f]];
    l.forEach(([i, s]) => L.push({ k: 'co' + i, i, s, n: 'Sequence Code' }));
  }
  return L.map(x => Object.assign(x, { v: R[x.k] }));
}
const rdWhy = () => {
  const x = rdItems().find(y => y.v == null);
  return x ? `First answer: ${x.n}.` : '';
};
function rdHtml() {
  const L = rdItems(),
    q = L.find(x => x.v == null),
    done = L.filter(x => x.v != null && x !== q);
  if (!L.length) return '';
  const B = (v, n, x) => `<button data-a="o:rd" data-k="${q.k}" data-v="${esc(v)}" ${x || ''}>${n}</button>`;
  const val = x =>
    x.val ? x.val(x.v) : x.k.startsWith('tx') ? (x.v === 'no' ? 'not used' : x.v === 'yes' ? '+1CP' : 'no CP') : x.k.startsWith('cad') ? (x.v === 'no' ? 'nobody' : (opMan(x.s, x.v) || {}).name + ', Gore Tank +1') : x.k.startsWith('al') ? opMkName(x.i) + ': ' + (x.v === 2 ? 'nobody' : pname(x.v)) : opMkName(x.i) + ': ' + x.v;
  let h = '';
  if (q) {
    h = `<div class="box" ${q.s != null ? `style="border-color:${col(q.s)}"` : ''}><h3>${esc(q.n)}${ib(q.info || opKey(q.n), q.n + ' reveal')}</h3>`;
    if (q.h) h += q.h(B);
    else if (q.o)
      h += `<h4 class="ask">${askBy(q.s)}: roll 3D6. Below ${q.o.w}, the remaining wounds of ${esc(q.o.name)}, gives 1CP.</h4><div class="row"><button class="pri" data-a="o:rd" data-k="${q.k}" data-v="roll">🎲 Roll 3D6</button></div><div class="row" style="margin-top:8px"><span class="sm mut">or real dice:</span>${B('yes', 'Below ' + q.o.w)}${B('fail', q.o.w + ' or more')}</div><div class="row" style="margin-top:8px">${B('no', 'Do not use it')}</div>`;
    else if (q.l) h += `<h4 class="ask">${askBy(q.s)}: which Goremonger controls the cadaver marker?</h4><p class="sm">Its Gore Tank increases, unless it is within control range of an enemy operative.</p><div class="acts">${q.l.map(o => B(o.id, esc(o.name))).join('')}</div><div class="row">${B('no', 'Nobody')}</div>`;
    else if (q.k.startsWith('al')) h += `<h4 class="ask">Who controls ${esc(opMkName(q.i))}?</h4><div class="acts">${[0, 1].map(s => B(s, esc(pname(s)))).join('')}${B(2, 'Nobody')}</div>`;
    else {
      const u = L.filter(x => x.k.startsWith('co')).map(x => x.v);
      h += `<h4 class="ask">${askBy(q.s)}: which code number goes on ${esc(opMkName(q.i))}?</h4><div class="acts">${[1, 2, 3, 4, 5, 6].filter(n => !u.includes(n)).map(n => B(n, n)).join('')}</div>`;
    }
    h += '</div>';
  }
  if (done.length) h += `<ul class="rl">${done.map(x => `<li><b>${esc(x.n)}</b>${x.s != null ? ` (${esc(pname(x.s))})` : ''}: ${esc(val(x))}</li>`).join('')}</ul>${q ? '' : '<p class="hint">Something is wrong? Use ↶ at the top.</p>'}`;
  return h;
}
function rdDo(k, v) {
  const G = g(),
    q = rdItems().find(x => x.k === k);
  if (!q || q.v != null) return;
  push();
  G.rd = G.rd || {};
  const R = (G.rd[G.tp] = G.rd[G.tp] || {});
  if (q.do) v = q.do(v);
  else if (q.o) {
    if (v === 'roll') {
      const l = [d6(), d6(), d6()];
      log(`${pname(q.s)}: Ecclesiarchy Texts, 3D6 = ${sum(l)} (${l.join(' + ')})`);
      toast(`3D6 = ${sum(l)}`);
      v = sum(l) < q.o.w ? 'yes' : 'fail';
    }
    if (v === 'yes') G.cp[q.s]++;
    log(`${pname(q.s)}: Ecclesiarchy Texts, ${{ yes: '+1CP', fail: 'no CP', no: 'not used' }[v]}`);
  } else if (q.l) {
    const o = q.l.find(x => x.id == v);
    if (o) {
      o.gore++;
      log(`${o.name}: Bloody Cadaver, Gore Tank ${['empty', 'half', 'full'][o.gore]}`);
    }
  } else {
    v = +v;
    log(`${q.n}: ${opMkName(q.i)}, ${q.k.startsWith('al') ? (v === 2 ? 'nobody' : pname(v)) : v}`);
  }
  R[k] = v;
}
/* ---------- scoring by question at the end of a Turning Point ---------- */
function opQs() {
  const G = g(),
    tp = G.tp,
    L = [],
    D = opCrit();
  if (!opOn()) return L;
  const T = [0, 1].map(s => (G.tacRev[s] ? opTac(s) : null));
  /* a Tac Op that is revealed with its first VP at the end of a Turning Point */
  if (tp > 1 && PK().tac)
    [0, 1].forEach(s => {
      const l = (TD[S.cfg.p[s].team] ? archOf(s) : ARCH).flatMap(a => PK().tac[a] || []).filter(x => (OPST[x[0]] || {}).late);
      if (opTac(s) && l.length && (!G.tacRev[s] || opAns(tp, 'late' + s) != null))
        L.push({
          k: 'late' + s,
          t: `${pname(s)}: do you score VP for your secret Tac Op now? Possible for this team: ${l.map(x => x[0]).join(', ')}.`,
          o: [
            [0, 'No'],
            [1, 'Yes, reveal it'],
          ],
        });
    });
  const c = new Set([...((D && D.ctl && D.ctl(tp)) || []), ...[0, 1].flatMap(s => (T[s] && T[s].ctl && T[s].ctl(tp, s)) || [])]);
  [...c]
    .sort()
    .forEach(i =>
      L.push({
        k: 'ctl' + i,
        t: `Who controls ${opMkName(i)}?`,
        o: [
          [0, pname(0)],
          [1, pname(1)],
          [2, 'Nobody'],
        ],
      }),
    );
  const f = G.init ? [1, 0] : [0, 1];
  if (D && D.q) f.forEach(s => L.push(...D.q(s, tp)));
  f.forEach(s => T[s] && T[s].q && L.push(...T[s].q(s, tp)));
  return L.map(q => Object.assign(q, { v: opAns(tp, q.k) }));
}
const opQOpen = () => opQs().find(q => q.v == null);
const opSel = () => (g().oq && g().oq[g().tp] && g().oq[g().tp].sel) || [];
function opScoreWhy() {
  const G = g();
  if (!opOn()) return '';
  if (opQOpen()) return 'First answer the questions for the scoring.';
  const w = [0, 1].filter(s => !((G.oq || {})[G.tp] || { ok: [] }).ok[s]);
  return w.length ? w.map(pname).join(' and ') + (w.length > 1 ? ' have' : ' has') + ' to confirm the VP of this Turning Point.' : '';
}
function opScoreHtml() {
  const G = g(),
    tp = G.tp,
    L = opQs(),
    q = L.find(x => x.v == null),
    lab = x => (x.multi ? x.o.filter(([v]) => x.v.includes(v)).map(y => y[1]).join(', ') || 'none' : (x.o.find(([v]) => v === x.v) || ['', '?'])[1]);
  let h = '';
  if (q)
    h += `<div class="box crq"><p class="sm mut">Question ${L.indexOf(q) + 1} of ${L.length}</p><h4 class="ask">${esc(q.t)}</h4>${
      q.multi
        ? `<div class="acts">${q.o.map(([v, n]) => `<button data-a="o:mul" data-v="${esc(v)}" class="${opSel().includes(v) ? 'on' : ''}">${esc(n)}</button>`).join('')}</div><div class="row"><button class="pri" data-a="o:q" data-k="${esc(q.k)}" data-m="1">${opSel().length ? 'Done' : 'None'}</button></div>`
        : opBtns(q.o, 'o:q', `data-k="${esc(q.k)}"`)
    }</div>`;
  const done = L.filter(x => x.v != null);
  if (done.length)
    h += `<details class="box fold" data-k="opq" ${OPEN.has('opq') ? 'open' : ''}><summary>Answers (${done.length})</summary>${done.map(x => `<p class="sm asum"><span>${esc(x.t)} <b>${esc(lab(x))}</b></span><button class="mini" data-a="o:qx" data-k="${esc(x.k)}">Change</button></p>`).join('')}</details>`;
  if (q) return h;
  const ok = G.oq[tp].ok;
  h += scoreEntry();
  h += [0, 1]
    .map(s => {
      const l = ['c', 't'].flatMap(k => opVPs(k, s, tp).map(([n, t]) => `<li><b>${n}VP</b> ${esc(k === 'c' ? S.cfg.crit : tacName(s))}: ${esc(t)}</li>`)),
        n = G.vp.c[s][tp - 1] + G.vp.t[s][tp - 1];
      return `<div class="box" style="border-color:${ok[s] ? 'var(--ok)' : col(s)}"><h3 style="color:${col(s)}">${esc(pname(s))}: ${n}VP in this Turning Point</h3>${l.length ? `<ul class="rl">${l.join('')}</ul>` : ''}${ok[s] ? '<p class="sm"><b>✓ Confirmed</b></p>' : `<div class="row"><button class="pri" data-a="o:ok" data-s="${s}">${esc(pname(s))} confirms ${n}VP</button></div>`}</div>`;
    })
    .join('');
  return h;
}
/* a Tac Op whose rules are not stored */
const opHand = () => opOn() && !opFull();
/* ---------- setup: everything is placed ---------- */
const depSides = () => (g().ops[1].length || !pve() ? [0, 1] : [0]);
const depWhy = () => {
  const G = g(),
    w = depSides().filter(s => !(G.dep || [])[s]);
  const t = hook1('setupWhy');
  if (t) return t;
  return w.length ? 'Still to confirm that everything is placed: ' + w.map(pname).join(' and ') + '.' : '';
};
const depHtml = () =>
  hookS('setup') +
  `<div class="box"><h3>Is everything placed?</h3>${depSides()
    .map(s => `<div class="row" style="margin:6px 0">${(g().dep || [])[s] ? `<span class="chip on">✓ ${esc(pname(s))}</span><button class="mini" data-a="o:dep" data-s="${s}">Change</button>` : `<button class="pri" data-a="o:dep" data-s="${s}">${esc(pname(s))}: everything is placed</button>`}</div>`)
    .join('')}</div>`;
/* ---------- when a step begins ---------- */
function opEnter(st) {
  const G = g();
  if (st === 'pre-deploy') G.dep = [0, 0];
  if (!opOn()) return;
  if (st === 'endtp') {
    G.oq = G.oq || {};
    G.oq[G.tp] = { a: {}, ok: [0, 0], sel: [] };
    mcPrefill();
  }
  if (st === 'gambit') G.gp = null;
}
/* the players go on from the end of a Turning Point */
function opLeave() {
  const G = g(),
    q = opOn() && (G.oq || {})[G.tp];
  if (!q) return;
  q.dom = [0, 1].map(s => (opTac(s) === OPST.Dominate ? opDomUse(s, G.tp) : []));
  opEv('Intercept Enemy Plans', null, G.tp).forEach(e => {
    const o = opMan(e.s, e.id);
    if (o && !o.inc && (o.tok || {}).carry) tokCarry(e.s, o, 0);
  });
}
/* ---------- taps ---------- */
function onOpClick(k, t) {
  const G = g(),
    a = G && G.act,
    v = t.dataset.v,
    s = +t.dataset.s;
  if (!G) return false;
  const j = onJointClick(k, t);
  if (j != null) return j;
  const o = a && actOp();
  const reset = () => {
    const q = G.oq[G.tp];
    q.ok = [0, 0];
    q.sel = [];
    return q;
  };
  switch (k) {
    case 'act':
      if (!a) return false;
      push();
      a.opt = 0;
      a.opp = { k: t.dataset.k };
      return true;
    case 'tac':
      if (!a) return false;
      a.opt = 1;
      return true;
    case 'back':
      if (!a) return false;
      a.opt = 0;
      a.opp = null;
      return true;
    case 'mk': {
      if (!a || !a.opp) return false;
      push();
      a.opp.m = +v;
      if (!opActBy(a.opp.k).d.ask) opCommit(a, o);
      return true;
    }
    case 'v':
      if (!a || !a.opp) return false;
      push();
      opCommit(a, o, v);
      return true;
    case 'inc': {
      push();
      const p = G.pend.shift(),
        x = p.o.find(([y]) => String(y) === v)[0];
      opAdd({ k: 'inc', n: p.n, s: p.s, id: p.op, v: x });
      return true;
    }
    case 'incr': {
      push();
      const p = G.pend.shift();
      if (v === '0') return true;
      const x = G.ops.flat().find(y => y.id === p.op),
        T = opTac(p.s);
      if (!p.l.includes(tacName(p.s))) {
        toast('Your Tac Op is not revealed by this.');
        return true;
      }
      opReveal(p.s);
      const n = G.pend.length;
      if (T && T.inc) opIncOne(p.s, x);
      if (G.pend.length > n) G.pend.unshift(G.pend.pop());
      return true;
    }
    case 'claim': {
      const p = opClaimBy();
      push();
      if (!G.gp || G.gp.m == null) G.gp = { m: +v };
      else {
        opAdd({ k: 'claim', s: p, m: G.gp.m, v });
        log(`${pname(p)} claims ${opMkName(G.gp.m)}: ${v === 'ctl' ? 'will be controlled' : 'not contested by the enemy'}`);
        G.gp = null;
      }
      return true;
    }
    case 'claimx':
      push();
      G.gp = null;
      return true;
    case 'inert': {
      push();
      G.gp = G.gp || { p: [null, null] };
      G.gp.p[s] = +v;
      const [x, y] = G.gp.p;
      if (x != null && y != null) {
        const m = x === y ? x : opAll().find(i => i !== x && i !== y);
        opAdd({ k: 'inert', m });
        log(`Reboot: ${pname(0)} ${x + 1}, ${pname(1)} ${y + 1}. ${opMkName(m)} is inert`);
        G.gp = null;
      }
      return true;
    }
    case 'startx':
      push();
      opDel(e => e.tp === G.tp && (e.k === 'claim' || e.k === 'inert'));
      G.gp = null;
      return true;
    case 'gam': {
      const b = gbG(),
        p = b.t;
      if (v === 'surge') {
        if (!opSurgeDue(p)) return false;
        push();
        b.op = { s: p, st: 'surge', ids: [] };
        b.w = { s: p, n: 'Power Surge' };
        return true;
      }
      if (v === '?') {
        push();
        b.op = { s: p, st: 'look', ids: [] };
        b.w = { s: p, n: 'the Tac Op' };
        return true;
      }
      if (opGamWhy(p)) return false;
      push();
      const D = opGamDef(p),
        L = opGamList(p);
      if (!D.pick) opGamDone(p);
      else if (D.pick !== 'own1' && L.length < 3) opGamDone(p, L.map(x => x.id));
      else {
        b.op = { s: p, st: 'pick', ids: [] };
        b.w = { s: p, n: tacName(p) };
        opReveal(p);
      }
      return true;
    }
    case 'surge': {
      const p = gbG().op.s;
      push();
      opAdd({ k: 'surge', n: 'Power Surge', s: p, m: +v });
      log(`${pname(p)}: ${opMkName(+v)} is surged (Power Surge)`);
      gbG().op = null;
      gbUsed(p);
      return true;
    }
    case 'rec': {
      push();
      G.rec = G.rec || [null, null];
      const y = v === '1' && tacName(s) === 'Recover Items';
      if (v === '1' && !y) toast('Your Tac Op is not revealed by this.');
      G.rec[s] = y ? 1 : 0;
      if (y) {
        opReveal(s);
        opAdd({ k: 'Recover Items', s });
      }
      return true;
    }
    case 'recx':
      push();
      [0, 1].forEach(p => (G.rec || [])[p] && (G.tacRev[p] = false));
      opDel(e => e.k === 'Recover Items');
      G.rec = [null, null];
      return true;
    /* Implant: in a fight (v = the success is used up), with a success of a shot that got through (i = c or n), or entered by hand */
    case 'imp': {
      const x = G.ops.flat().find(y => y.id == t.dataset.id);
      if (!x || !opImpOK(1 - sideOf(x), x)) return false;
      push();
      const e = opImpDo(1 - sideOf(x), x),
        R = D().res;
      if (!e) return true;
      if (t.dataset.i) Object.assign(R, { im: t.dataset.i, ie: e });
      if (t.dataset.f) {
        const F = R.f;
        F.tok[F.turn][F.pick].u = 1;
        F.bs = null;
        F.log.push(`${fNames()[F.turn]} uses a ${F.tok[F.turn][F.pick].k === 'c' ? 'critical' : 'normal'} success to implant ${x.name}.`);
        fNext();
      }
      return true;
    }
    case 'impx':
      push();
      opDel(y => y.e === D().res.ie);
      delete D().res.im;
      delete D().res.ie;
      return true;
    case 'gamx':
      push();
      gbG().op = null;
      gbG().w = null;
      return true;
    case 'gsel': {
      const p = gbG().op,
        D = opGamDef(p.s),
        l = p.st === 'opp' ? 'two' : 'ids',
        id = opMe(0).concat(opMe(1)).find(x => x.id == t.dataset.id).id;
      push();
      p[l] = p[l].includes(id) ? p[l].filter(x => x !== id) : p[l].concat(id);
      if (D.pick === 'own1') opGamDone(p.s, p.ids);
      else if (p.st === 'pick' && p.ids.length === 3) Object.assign(p, { st: 'opp', two: [] });
      else if (p.st === 'opp' && p.two.length === 2) opGamDone(p.s, p.two);
      return true;
    }
    case 'gamdel': {
      push();
      const e = (G.ov || []).find(x => x.e === t.dataset.id);
      opDel(x => x === e);
      log(pname(s) + ' takes back the gambit of ' + (e ? e.n : 'the Tac Op'));
      gbBack(s);
      return true;
    }
    case 'rd':
      rdDo(t.dataset.k, v);
      return true;
    case 'mul': {
      const q = opQOpen(),
        S0 = G.oq[G.tp],
        x = q.o.find(([y]) => String(y) === v)[0];
      push();
      S0.sel = S0.sel.includes(x) ? S0.sel.filter(y => y !== x) : S0.sel.length < q.multi ? S0.sel.concat(x) : S0.sel;
      return true;
    }
    case 'q': {
      const q = opQs().find(x => x.k === t.dataset.k);
      if (!q) return false;
      push();
      const x = t.dataset.m ? G.oq[G.tp].sel.slice() : q.o.find(([y]) => String(y) === v)[0];
      reset().a[q.k] = x;
      if (/^late/.test(q.k) && x) {
        const p = +q.k.slice(4);
        if (opTac(p).late) opReveal(p);
        else toast('Your Tac Op does not score now.');
      }
      if (/^trk/.test(q.k)) log(`Track Enemy, ${pname(+q.k.slice(3))}: ${x}`);
      return true;
    }
    case 'qx':
      push();
      delete reset().a[t.dataset.k];
      return true;
    case 'ok':
      push();
      G.oq[G.tp].ok[s] = 1;
      log(`${pname(s)} confirms ${G.vp.c[s][G.tp - 1] + G.vp.t[s][G.tp - 1]}VP in this Turning Point`);
      return true;
    case 'dep':
      push();
      G.dep = G.dep || [0, 0];
      G.dep[s] = G.dep[s] ? 0 : 1;
      if (G.dep[s]) log(pname(s) + ': everything is placed');
      return true;
  }
  return false;
}

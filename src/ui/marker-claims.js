/* ui/marker-claims: Objective markers on the map: who controls one, which operative performed the mission action of this game at it (also entered later, before scoring) and the actions an operative has performed in this Turning Point */
/* G.mc[tp][i] = who controls objective marker i in that Turning Point (0, 1, 2 = nobody); it is the answer to the question of the scoring step.
   o.acd = {tp, l: [{n: action, m: marker, late: entered afterwards, e: its event, jm: 1}]}: what the operative has performed; the active operative: G.act.acts.
   The mission action always runs over the rules of the mode: rules/ops (Crit Op, Tac Op), rules/joint (Sabotage), nemesis/mission, or the general one (ops entered by hand) */
/* what is open on the screen: i = marker, k = action, id = operative that is asked for its choice, any = the check box of the scoring step */
let MCQ = {};
/* ---------- control ---------- */
const mcCtl = i => {
  const G = g();
  if (!G) return null;
  const v = opOn() ? opAns(G.tp, 'ctl' + i) : null;
  return v != null ? v : ((G.mc || {})[G.tp] || {})[i] != null ? G.mc[G.tp][i] : (ctlOf(i) || { w: null }).w;
};
/* does control matter in this game, and is it set here? Ops entered by hand have their own lists */
const mcCtlOn = () => !!g() && (!!opCrit() || (nem() && !njo()) || (nem() && /^jo[1-4]$/.test(g().nm)));
/* the first answers of the scoring step: what was set on the map in this Turning Point */
function mcPrefill() {
  const G = g(),
    c = (G.mc || {})[G.tp] || {};
  opQs().forEach(q => {
    if (q.auto != null) G.oq[G.tp].a[q.k] = q.auto;
    const m = /^ctl(\d+)$/.exec(q.k);
    if (!m) return;
    const v = c[m[1]] != null ? c[m[1]] : (ctlOf(+m[1]) || {}).w;
    if (v != null) G.oq[G.tp].a[q.k] = v;
  });
}
/* something changed after the VP were confirmed */
function mcOpen() {
  const G = g(),
    q = opOn() && G.step === 'endtp' && (G.oq || {})[G.tp];
  if (q) q.ok = [0, 0];
  return q;
}
/* ---------- what an operative has performed ---------- */
const mcMk = i => (opOn() ? opMkName(i) : 'Objective ' + (i + 1));
function mcActs(a) {
  return a.acts
    .filter(x => !x[0].startsWith('no:'))
    .map(x => {
      const e = x[7] && (g().ov || []).find(y => y.e === x[7]),
        m = e ? e.m : x[0] === 'mis' ? (x[12] != null ? x[12] : a.jm != null ? a.jm : a.sec) : null;
      return Object.assign({ n: x[2], mis: /^(op:|mis$)/.test(x[0]) ? 1 : 0 }, m != null ? { m } : {});
    });
}
/* the active operative is finished */
function mcRec(a) {
  const o = a && g().ops[a.s].find(x => x.id == a.id),
    l = o ? mcActs(a) : [];
  if (l.length) o.acd = { tp: g().tp, l: mcDid(o).concat(l) };
}
const mcDid = o => (o.acd && g() && o.acd.tp === g().tp ? o.acd.l : []);
const mcAll = o => {
  const a = g() && g().act;
  return mcDid(o).concat(a && a.id == o.id ? mcActs(a) : []);
};
const mcTxt = x => x.n + (x.m != null ? ', ' + mcMk(x.m) : '');
/* Operatives tab: mission actions on the closed line, everything on the open card */
const mcChip = o =>
  mcAll(o)
    .filter(x => x.mis)
    .map(x => `<span class="chip mcd">✓ ${esc(x.n)}${x.m != null ? ' · Obj. ' + (x.m + 1) : ''}</span>`)
    .join('');
const mcLine = o => {
  const l = mcAll(o);
  return l.length ? `<p class="sm mut">Performed in this Turning Point: ${esc(l.map(mcTxt).join('; '))}</p>` : '';
};
/* ---------- the mission actions at a marker: [{k, n, s: [players], t: kind, d}] ---------- */
function mcList(i) {
  const G = g();
  if (!G || G.over) return [];
  if (jmOn()) return [{ k: 'mis', n: 'Sabotage', s: [0], t: 'jm' }];
  if (nem()) {
    const M = NMIS[G.nm];
    return M.act ? [{ k: 'mis', n: M.act[0][0], s: njo() ? [0] : [0, 1], t: 'nem' }] : [];
  }
  if (!opOn()) return [];
  const c = opCrit()
      ? (opCrit().act || []).filter(d => d.mk).map(d => ({ k: 'op:' + d.k, n: d.k, s: [0, 1], t: 'op', d }))
      : S.cfg.crit
        ? [{ k: 'mis', n: 'Mission action: ' + S.cfg.crit, s: [0, 1], t: 'hand' }]
        : [],
    t = [0, 1].flatMap(s => (G.tacRev[s] && opTac(s) ? (opTac(s).act || []).filter(d => d.mk).map(d => ({ k: 'op:' + d.k, n: d.k, s: [s], t: 'op', d, tac: 1 })) : []));
  return c.concat(t.filter(x => !c.some(y => y.k === x.k)));
}
/* does the mission use its objective markers at all? */
const mcUsed = () => !!g() && (!cpve() || jmOn());
/* the activation is far enough for an action: the order is chosen, no attack or question is open */
const mcNow = (s, o) => {
  const a = g().act;
  return !!a && a.s === s && a.id == o.id && (a.ok || a.ca) && !a.atk && !a.opp && !a.jq;
};
/* an operative that is not active: as if it still had its activation */
const mcLate = (s, o) => ({ s, id: o.id, acts: [], cr: 0, ok: 1, late: 1 });
/* why this operative cannot have performed action A at marker i, '' = possible */
function mcWhy(A, s, o, i) {
  const G = g(),
    gone = (mkNow()[i] || {}).off;
  if (gone && A.t !== 'op') return 'the marker is ' + gone;
  if (A.t === 'nem' && !nMisAct(s, o)) return 'it cannot perform this action';
  if (mcNow(s, o)) {
    const a = G.act,
      x = actsNow(a, o).find(y => y.k === A.k);
    return !x ? 'it cannot perform this action' : (A.d && A.d.mk(i, s, a, o)) || x.w;
  }
  if (G.act && G.act.id == o.id) return 'finish the step that is open in its activation first';
  if (!/^(fire|endtp)$/.test(G.step)) return 'possible in the Firefight phase and before scoring';
  const n = A.d ? A.d.tp || 2 : 2;
  if (G.tp < n) return n === 2 ? 'not during the first Turning Point' : 'from Turning Point ' + n;
  if (o.st !== 'X' || o.res) return 'not activated yet in this Turning Point';
  if (mcDid(o).some(x => x.mis && x.n === mcName(A))) return 'has already performed it';
  const a = mcLate(s, o);
  if (A.t === 'jm') return jmL().includes(i) ? 'already sabotaged' : '';
  if (A.t === 'nem') return nMisWhy(a);
  return A.d ? (A.d.no && A.d.no(s, a, o)) || A.d.mk(i, s, a, o) || '' : '';
}
const mcName = A => (A.t === 'hand' ? 'Mission action' : A.n);
/* ---------- taps ---------- */
/* operative o of player s performs A at marker i; v = its choice */
function mcDo(A, s, o, i, v) {
  const G = g(),
    a = G.act,
    now = mcNow(s, o);
  if (mcWhy(A, s, o, i)) return false;
  push();
  if (A.t === 'op') {
    if (now) {
      a.opt = 0;
      a.opp = { k: A.d.k, m: i };
      opCommit(a, o, v);
      return true;
    }
    const e = { k: A.d.k, s, id: o.id, m: i };
    if (v != null) e.v = /^\d+$/.test(v) && !G.ops.flat().some(x => x.id === v) ? +v : v;
    if (A.d.k === 'Send Data') e.n = opData(i);
    const car = A.d.car && !o.inc && !(o.tok || {}).carry ? 1 : 0;
    mcAdd(o, { e: opAdd(e), car }, A, i);
    if (car) tokCarry(s, o, 1);
    if (A.d.mkc && plMap() && !o.inc) plTake('-1|obj' + i, o);
    mcOpen();
    return true;
  }
  if (now) {
    const x = actsNow(a, o).find(y => y.k === 'mis');
    actAdd('mis', x.c, x.n);
    a.acts[a.acts.length - 1][12] = i;
    if (A.t === 'nem') mcNem(i);
    else if (A.t === 'jm') {
      G.jm = jmL().concat(i);
      a.jm = i;
    }
    log(`${o.name}: ${mcName(A)}, ${mcMk(i)}`);
    return true;
  }
  if (A.t === 'jm') G.jm = jmL().concat(i);
  if (A.t === 'nem') {
    /* the rules of the mission ask the active operative */
    G.act = mcLate(s, o);
    const n = [0, 1].map(nSecN);
    mcNem(i);
    G.act = a;
    /* the VP of secured markers were entered when the step began */
    const p = G.step === 'endtp' && nScoreNow() && nSecVP();
    if (p) [0, 1].forEach(q => (G.nvp[q][G.tp - 1] = Math.max(0, G.nvp[q][G.tp - 1] + (nSecN(q) - n[q]) * p)));
    if (p) G.mv.vpok = 0;
  }
  mcAdd(o, A.t === 'jm' ? { jm: 1 } : A.t === 'nem' ? { fix: 1 } : {}, A, i);
  return true;
}
function mcNem(i) {
  nMisDo();
  if (nMisAct(g().act.s, actOp())[0] === 'Secure') nSecure(i);
}
function mcAdd(o, x, A, i) {
  o.acd = { tp: g().tp, l: mcDid(o).concat(Object.assign({ n: mcName(A), mis: 1, m: i, late: 1 }, x)) };
  log(`${o.name}: ${mcName(A)}, ${mcMk(i)} (entered afterwards)`);
}
/* an entry that was made afterwards is taken back */
function mcDel(s, o, j) {
  const x = mcDid(o)[j];
  if (!x || !x.late || x.fix) return false;
  push();
  if (x.e) opDel(e => e.e === x.e);
  if (x.car) tokCarry(s, o, 0);
  if (x.jm) g().jm = jmL().filter(i => i !== x.m);
  o.acd.l.splice(j, 1);
  log(`${o.name}: ${mcTxt(x)} taken back`);
  mcOpen();
  return true;
}
/* ---------- screens ---------- */
/* everything about marker i: on the map, and in the scoring step */
function mcPanel(i) {
  const G = g();
  if (!mcUsed()) return '<p class="hint">Objective markers have no function in this mission.</p>';
  if (G.step.startsWith('pre') || G.over) return '';
  const L = mcList(i),
    A = MCQ.i === i && L.find(x => x.k === MCQ.k),
    c = mcCtl(i);
  let h = '';
  if (mcCtlOn()) {
    const b = (v, n) => `<button data-a="mc:ctl" data-i="${i}" data-v="${v}" class="${c === v ? 'on' : ''}" aria-pressed="${c === v}">${n}</button>`;
    h += `<h4 class="ask">Who controls it now?</h4><div class="seg mcs">${[0, 1].map(s => b(s, esc(pname(s)))).join('')}${b(2, 'Nobody')}</div>${ctlHtml(i)}${opCrit() ? '<p class="hint">Used for scoring at the end of this Turning Point; you can change it there.</p>' : ''}`;
  }
  if (!opOn() || opCrit()) h += '';
  else h += `<h4 class="ask">Its state</h4>${mksRow(i)}`;
  if (!L.length) return h;
  if (!A) return h + `<h4 class="ask">Mission action at this marker</h4><div class="acts">${L.map(x => `<button data-a="mc:k" data-i="${i}" data-k="${esc(x.k)}">${esc(x.n)}</button>`).join('')}</div>`;
  const o = MCQ.id && G.ops.flat().find(x => x.id === MCQ.id);
  if (o) {
    const s = sideOf(o),
      q = A.d.ask({ s, m: i }, mcNow(s, o) ? G.act : mcLate(s, o), o);
    return `${h}<div class="box"><h3>${esc(A.n)}: ${esc(o.name)}</h3><h4 class="ask">${esc(q.t)}</h4><div class="acts">${q.o.map(([v, n]) => `<button data-a="mc:v" data-i="${i}" data-v="${esc(v)}">${esc(n)}</button>`).join('')}</div><div class="row"><button data-a="mc:x">Cancel</button></div></div>`;
  }
  const why = [];
  const list = A.s
    .map(s => {
      const l = G.ops[s].filter(x => !x.esc && !(x.nem || x.beh) && (!x.inc || x.st === 'X')).map(x => [x, mcWhy(A, s, x, i)]),
        ok = l.filter(x => !x[1]);
      if (l.length && !ok.length) why.push(`${pname(s)}: ${[...new Set(l.map(x => x[1]))].slice(0, 2).join('; ')}`);
      return ok.length
        ? `<p class="sm" style="margin:6px 0 4px"><b style="color:${col(s)}">${esc(pname(s))}</b></p><div class="acts">${ok
            .map(([x]) => `<button data-a="mc:o" data-i="${i}" data-id="${esc(x.id)}">${esc(x.name)}<i>${mcNow(s, x) ? 'active, spends its AP' : x.inc ? 'incapacitated' : 'already activated'}</i></button>`)
            .join('')}</div>`
        : '';
    })
    .join('');
  return `${h}<div class="box"><h3>${esc(A.n)}</h3><h4 class="ask">Which operative performs it?</h4>${list}${why.length ? `<p class="hint">${esc(why.join('. '))}.</p>` : ''}<div class="row"><button data-a="mc:x">Cancel</button></div></div>`;
}
/* scoring step: what was entered, and whether something is missing */
function mcScore() {
  const G = g(),
    n = (curLay().mk || []).length;
  if (!mcUsed() || !n || !mcList(0).length) return '';
  const L = G.ops.flatMap((l, s) => l.flatMap(o => mcDid(o).map((x, j) => ({ s, o, x, j })))).filter(q => q.x.mis),
    i = MCQ.any && MCQ.i != null && MCQ.i < n ? MCQ.i : null;
  return `<div class="box mcb"><h3>Objective markers</h3>${
    L.length
      ? `<ul class="rl">${L.map(q => `<li><b style="color:${col(q.s)}">${esc(q.o.name)}</b>: ${esc(mcTxt(q.x))}${q.x.late && !q.x.fix ? ` <button class="mini" data-a="mc:del" data-s="${q.s}" data-id="${esc(q.o.id)}" data-j="${q.j}">Take back</button>` : ''}</li>`).join('')}</ul>`
      : '<p class="sm">No mission action was entered in this Turning Point.</p>'
  }<label class="ckl"><input type="checkbox" data-mcany ${MCQ.any ? 'checked' : ''}> Another marker was claimed: enter it now</label>${
    MCQ.any
      ? `<h4 class="ask">Which objective marker?</h4><div class="acts">${Array.from({ length: n }, (_, j) => `<button data-a="mc:i" data-i="${j}" class="${i === j ? 'on' : ''}">${esc(mcMk(j))}</button>`).join('')}</div>${i != null ? mcPanel(i) : ''}`
      : ''
  }</div>`;
}
function onMcClick(k, t) {
  const G = g(),
    i = +t.dataset.i,
    v = t.dataset.v;
  if (!G) return false;
  const op = id => G.ops.flat().find(x => x.id == id);
  switch (k) {
    case 'i':
      MCQ = { any: 1, i };
      return true;
    case 'k':
      MCQ = { any: MCQ.any, i, k: t.dataset.k };
      return true;
    case 'x':
      MCQ = { any: MCQ.any, i: MCQ.i };
      return true;
    case 'sel':
      push();
      ctlSelDo(+t.dataset.s, t.dataset.n, i);
      return true;
    case 'ctl': {
      push();
      G.mc = G.mc || {};
      const M = (G.mc[G.tp] = G.mc[G.tp] || {}),
        x = mcCtl(i) === +v ? null : +v;
      if (x == null) delete M[i];
      else M[i] = x;
      const q = mcOpen();
      if (q && opQs().some(y => y.k === 'ctl' + i)) {
        if (x == null) delete q.a['ctl' + i];
        else q.a['ctl' + i] = x;
      }
      log(`${mcMk(i)}: ${x == null ? 'control not set' : x === 2 ? 'controlled by nobody' : 'controlled by ' + pname(x)}`);
      return true;
    }
    case 'o':
    case 'v': {
      const A = mcList(i).find(x => x.k === MCQ.k),
        o = op(k === 'o' ? t.dataset.id : MCQ.id);
      if (!A || !o) return false;
      if (k === 'o' && A.d && A.d.ask) {
        MCQ.id = o.id;
        return true;
      }
      const ok = mcDo(A, sideOf(o), o, i, v);
      if (ok) MCQ = { any: MCQ.any };
      return ok;
    }
    case 'del': {
      const o = op(t.dataset.id);
      return !!o && mcDel(+t.dataset.s, o, +t.dataset.j);
    }
  }
  return false;
}
document.addEventListener('change', e => {
  const t = e.target;
  if (!t || !t.dataset || t.dataset.mcany == null) return;
  MCQ = t.checked ? { any: 1 } : {};
  flowRender();
});

/* nemesis/events: Clicks and inputs of the Nemesis modes */
/* ---------- Eingaben ---------- */
document.addEventListener('input', e => {
  const t = e.target,
    f = t.dataset && t.dataset.nf;
  if (!f) return;
  const C = nC(),
    s = +t.dataset.s,
    j = +t.dataset.j;
  if (f === 'name' || f === 'nick') {
    const c = nemGet(s);
    c[f] = t.value;
    c.pre = '';
    save();
    setWhy();
    return;
  }
  if (f === 'npn' && C.nnpo[j]) {
    C.nnpo[j].name = t.value;
    save();
  }
});
document.addEventListener('change', e => {
  const t = e.target,
    f = t.dataset && t.dataset.nf;
  if (!f) return;
  const C = nC(),
    s = +t.dataset.s,
    j = +t.dataset.j,
    v = t.value,
    G = g();
  switch (f) {
    case 'nm':
      C.nm = v;
      C.kz = NMIS[v].kz || 'volkus';
      break;
    case 'nv':
      C.nv = v;
      C.kz = 'volkus';
      break;
    case 'nst':
      C.nst[s] = +v;
      break;
    case 'nra':
      C.nra = +v;
      break;
    case 'nrole':
      C.nrole = v;
      break;
    case 'nobj':
      C.nobj = Math.max(1, +v || 5);
      break;
    case 'nemon':
      nemGet(s).on = t.checked;
      break;
    case 'pre': {
      const c = nemGet(s);
      if (v && NPRE[v]) {
        const p = NPRE[v];
        Object.assign(c, {
          pre: v,
          name: p.name,
          nick: p.nick,
          alg: s === 1 && ML(C.mode) === 'njo' ? C.nalg : p.alg,
          sz: p.sz,
          beh: p.beh,
          wp: p.wp.slice(),
          mod: Object.assign({}, p.mod),
          tr: p.tr.slice(),
        });
      } else c.pre = '';
      break;
    }
    case 'alg':
    case 'sz':
    case 'beh': {
      const c = nemGet(s);
      c[f] = v;
      if (f !== 'beh') c.pre = '';
      break;
    }
    case 'wp': {
      const c = nemGet(s),
        k = t.dataset.k;
      c.pre = '';
      if (t.checked) {
        if (!c.wp.includes(k)) c.wp.push(k);
      } else {
        c.wp = c.wp.filter(x => x !== k);
        delete c.mod[k];
        ['twinned', 'paired'].forEach(m => {
          if (c.mod[m] === k) delete c.mod[m];
        });
      }
      break;
    }
    case 'mod':
      nemGet(s).mod[t.dataset.k] = v;
      nemGet(s).pre = '';
      break;
    case 'tr': {
      const c = nemGet(s),
        k = t.dataset.k;
      c.pre = '';
      if (t.checked) {
        if (!c.tr.includes(k)) c.tr.push(k);
      } else c.tr = c.tr.filter(x => x !== k);
      break;
    }
    case 'nalg':
      C.nalg = v;
      C.nnpo = C.nnpo.filter(n => NPOD[n.k] && NPOD[n.k][0] === v);
      if (C.nem[1]) C.nem[1].alg = v;
      break;
    case 'nnorm':
      C.nnorm[s] = Math.max(5, Math.min(14, +v || 10));
      break;
    case 'carry':
      push();
      if (G) G.mv.carry = t.checked;
      break;
    case 'bm1':
      push();
      if (G) G.mv.bm1 = t.checked;
      break;
    default:
      return;
  }
  render();
});
function onNemClick(a, t) {
  const G = g(),
    C = nC(),
    s = +t.dataset.s,
    op = () => G.ops[s].find(x => x.id == t.dataset.id);
  switch (a) {
    case 'nlo':
      if (C.nnpo[+t.dataset.j]) C.nnpo[+t.dataset.j].lo = t.dataset.v;
      return true;
    /* weapons of a reinforcement */
    case 'nlr': {
      const v = t.dataset.v,
        find = () => G && g().ops[1].find(x => String(x.id) === t.dataset.id);
      if (!find() || !nloGet(find().dc, v)) return true;
      push();
      nloArm(find(), v);
      log(find().name + ': ' + v.replace(/ \+ /g, ', '));
      return true;
    }
    case 'npadd':
      if (t.dataset.d) {
        const j = C.nnpo.map(n => n.k).lastIndexOf(t.dataset.k);
        if (j >= 0) C.nnpo.splice(j, 1);
        return true;
      }
      if (nPts() + NPOD[t.dataset.k][6] > nBudget() + 1e-9) return true;
      C.nnpo.push({ id: uid(), k: t.dataset.k, name: '', lo: nloDef(t.dataset.k) });
      return true;
    case 'amb1pts':
      C.amb1 = d6() + 10;
      toast('D6+10 = ' + C.amb1 + ' points for the sentries');
      return true;
    case 'camp0':
      C.ncamp[ML(C.mode) === 'njo' ? 'jo' : 'no'] = [];
      return true;
  }
  if (!G) return false;
  switch (a) {
    case 'draw':
      nDraw(t.dataset.v);
      return true;
    case 'apply':
      push();
      nApply();
      return true;
    case 'skip': {
      push();
      const c = G.cur;
      log(
        pname(c && c.w === 'third' ? 2 : G.turn) +
          ': ' +
          (c && c.ty === 'rad'
            ? 'Rad-Maggot Outbreak resolved'
            : c && c.ty === 'pulse'
              ? 'Energy Pulse resolved'
              : c && c.ty === 'rein'
                ? 'Reinforcements resolved, turn over'
                : 'Activation skipped'),
      );
      nAdvance();
      return true;
    }
    case 'sab':
      push();
      G.mv.sabPts--;
      log('Sabotage point spent: card ' + G.cur.c + ' discarded without effect');
      nAdvance();
      return true;
    case 'obj':
      push();
      if (t.dataset.v === '1') {
        G.pool = Math.max(0, G.pool - 1);
        log('Players control a marker: −1 point in the pool');
      } else {
        G.pool += 1;
        log('No marker controlled: +1 point in the pool');
      }
      G.cur.obj = +t.dataset.v;
      return true;
    case 'nact': {
      const apl = +t.dataset.v;
      startAct(s, t.dataset.id, false);
      if (!G.act) return true;
      G.act.apl = apl;
      nResStart();
      if (!G.act) return true;
      const o = op();
      if (o && o.fix === 'ambull') {
        const hl = Math.min(o.mw - o.w, apl + 1);
        o.w += hl;
        G.act.bk.heal = hl;
        log('Rad-Maggot Symbiosis: ' + o.name + ' gains ' + hl + ' wounds regained');
        if (apl === 3) {
          G.act.fx = 'Enraged: can perform two Fight actions.';
          G.act.v3 = 1;
        }
      }
      if (o && o.fix === 'archivist' && G.nm === 'arc1') G.act.fx = 'No more than 9" of movement per TP.';
      return true;
    }
    case 'bidn':
      push();
      G.cur.bid = Math.max(1, G.cur.bid + +t.dataset.d);
      return true;
    case 'bid': {
      const o = G.ops[2].find(x => x.fix === 'archivist' && !x.inc && !x.res);
      if (!o) return true;
      const apl = G.cur.v,
        bid = G.cur ? Math.min(G.cur.bid, G.mv.neg[s] || 0) : 0;
      if (s >= 0) {
        push();
        G.mv.neg[s] = Math.max(0, G.mv.neg[s] - G.cur.bid);
        log(pname(s) + ' bids ' + G.cur.bid + ' negotiation points and controls the Archivist');
      }
      startAct(2, o.id, false);
      if (!G.act) return true;
      G.act.apl = apl;
      if (s >= 0) {
        G.act.ctrl = s;
        G.act.bk.bid = [s, bid];
      }
      return true;
    }
    case 'rein': {
      const k = t.dataset.k,
        d = NPOD[k];
      if (!d || G.pool + 1e-9 < d[6]) return true;
      push();
      G.pool -= d[6];
      const n = G.ops[1].filter(o => o.dc === k).length + 1;
      const o = npoOp(k, false, d[1] + ' ' + n, nloDef(k));
      o.setTP = G.tp;
      G.ops[1].push(o);
      log('Reinforcements: ' + o.name + ' (' + fpt(d[6]) + ' pts), pool now ' + fpt(G.pool));
      return true;
    }
    case 'pool':
      push();
      G.pool = Math.max(0, G.pool + +t.dataset.d);
      return true;
    case 'gam':
      push();
      nGam(0);
      return true;
    case 'reinok':
      push();
      G.mv.rein = 0;
      gbUsed(1);
      return true;
    case 'betr': {
      push();
      const md = (G.mv.bm1 ? 1 : 0) + (G.tp === 3 || G.tp === 4 ? 1 : 0) + (G.mv.carry ? 2 : 0),
        r = d6();
      G.mv.bet = [G.tp, r, md];
      log('Betrayal: D6 ' + r + ' +' + md);
      if (r + md >= 7) nBetray();
      return true;
    }
    case 'betrgo':
      push();
      nBetray();
      return true;
    case 'intr':
      nIntr(t.dataset.v);
      return true;
    case 'esc': {
      push();
      const o = op();
      o.esc = !o.esc;
      if (o.esc) o.st = 'X';
      log(o.name + (o.esc ? ' has escaped' : ' is back in the killzone'));
      if (nem() && G.step === 'fire' && !G.act && !G.cur) nAdvance(true);
      return true;
    }
    case 'res2': {
      push();
      const o = op();
      o.res = o.res ? 0 : 1;
      return true;
    }
    case 'dep': {
      push();
      const o = op();
      if (!o.res) {
        o.res = 1;
        log(o.name + ' is back in reserve');
        return true;
      }
      o.res = 0;
      o.st = 'R';
      o.order = 'C';
      log(o.name + ' is set up');
      return true;
    }
    case 'mv': {
      push();
      const o = G.ops[G.act.s].find(x => x.id == G.act.id);
      o.mv = Math.max(0, (o.mv || 0) + +t.dataset.d);
      return true;
    }
    case 'mvp': {
      push();
      const k = t.dataset.k,
        d = +t.dataset.d,
        V = G.mv;
      if (k === 'mk0' || k === 'mk1') {
        const i = +k[2];
        V.mk[i] = Math.max(1, Math.min(3, V.mk[i] + d));
      } else if (k === 'neg' || k === 'bwm' || k === 'ic') V[k][s] = Math.max(0, V[k][s] + d);
      else if (k === 'left') V.left = Math.max(0, Math.min(3, V.left + d));
      else if (k === 'objN') V.objN = Math.max(1, V.objN + d);
      return true;
    }
    case 'sab1':
      push();
      nSab();
      return true;
    case 'sab0': {
      push();
      const V = G.mv;
      if (G.nvp[0][G.tp - 1] > 0) {
        G.nvp[0][G.tp - 1]--;
        if (V.sabTP === 3 && V.sabPts > 0) V.sabPts--;
        V.sabTP = Math.max(0, V.sabTP - 1);
      }
      return true;
    }
    case 'elim':
      push();
      nElim();
      return true;
    case 'elim0':
      push();
      if (G.mv.elim > 0) {
        G.mv.elim--;
        G.nvp[0][G.tp - 1] = Math.max(0, G.nvp[0][G.tp - 1] - 1);
      }
      return true;
    case 'siph':
      push();
      nSiph(s);
      return true;
    case 'kill3':
      push();
      G.nve[s] = (G.nve[s] || 0) + +t.dataset.v;
      log(pname(s) + ' incapacitates ' + pname(2) + ' (+' + t.dataset.v + 'VP)');
      return true;
    case 'extr':
      push();
      nExtr();
      return true;
    case 'dz':
      push();
      G.mv.dz = G.mv.dz === +t.dataset.v ? null : +t.dataset.v;
      return true;
    case 'flank':
      push();
      nFlank(t.dataset.v);
      return true;
    case 'dem':
      push();
      G.act.dem = +t.dataset.v;
      return true;
    case 'sec':
      push();
      nSecure(+t.dataset.i);
      return true;
    case 'vpok':
      push();
      G.mv.vpok = G.mv.vpok === G.tp ? 0 : G.tp;
      return true;
    case 'mq': {
      push();
      const i = +t.dataset.i,
        v = +t.dataset.v,
        q = nMq();
      if (q[i] != null) G.mv.mk[i] -= q[i];
      G.mv.mk[i] += v;
      q[i] = v;
      G.mv.mq = { tp: G.tp, a: q };
      log('Objective marker ' + 'AB'[i] + (v ? ' moves to position ' : ' stays on position ') + G.mv.mk[i]);
      return true;
    }
    case 'nq': {
      push();
      const v = +t.dataset.v,
        q = nNq();
      G.mv.neg[s] = Math.max(0, G.mv.neg[s] - (q[s] || 0)) + v;
      q[s] = v;
      G.mv.nq = { tp: G.tp, a: q };
      log(pname(s) + ' gains ' + v + ' negotiation point' + (v === 1 ? '' : 's'));
      return true;
    }
    case 'resup': {
      push();
      const a = G.act,
        o = G.ops[a.s].find(x => x.id == a.id);
      delete a.wait;
      o.res = 0;
      a.setup = 1;
      a.acts.push(['dash', 1, 'Dash (set up from reserve)', 1]);
      log(o.name + ' is set up from reserve (Dash)');
      return true;
    }
    case 'resx':
      push();
      nResExpend(
        G.ops[G.act.s].find(x => x.id == G.act.id),
        'stays in reserve and is expended',
      );
      return true;
    case 'vp':
      push();
      G.nvp[s][G.tp - 1] = Math.max(0, G.nvp[s][G.tp - 1] + +t.dataset.d);
      G.mv.vpok = 0;
      return true;
    case 'ext': {
      push();
      const v = t.dataset.v,
        r = v === 'no' ? 0 : +v || d6();
      G.mv.extR = r;
      G.mv.extTP = G.tp;
      G.mv.ext = r >= 3;
      log('Besieged: ' + (r ? 'D6 ' + r : 'no roll') + (r >= 3 ? ', another TP follows' : ', the battle ends'));
      return true;
    }
    case 'end':
      push();
      G.mv.end = true;
      G.act = null;
      G.cur = null;
      enter('end');
      toTop();
      return true;
    case 'fend':
      push();
      G.ops.forEach(L =>
        L.forEach(o => {
          if (!o.inc) {
            o.st = 'X';
            if (o.nem) o.na = 2;
          }
        }),
      );
      G.act = null;
      G.cur = null;
      G.turn = null;
      log('Firefight phase ended');
      return true;
    case 'ord3':
      push();
      if (G.mv.order && G.mv.order.join('') === t.dataset.v) {
        G.mv.order = null;
        G.init = null;
        return true;
      }
      G.mv.order = t.dataset.v.split('').map(Number);
      G.init = G.mv.order[0];
      log('Order: ' + G.mv.order.map(x => pname(x)).join(' → '));
      return true;
    case 'ord3r': {
      push();
      const r = [0, 1, 2].map(x => [x, d6() + Math.random()]);
      r.sort((a, b) => b[1] - a[1]);
      G.mv.order = r.map(x => x[0]);
      G.init = G.mv.order[0];
      log('Rolled: ' + r.map(x => pname(x[0]) + ' ' + Math.floor(x[1])).join(', '));
      return true;
    }
    case 'res':
      push();
      G.mv.res = +t.dataset.v < 0 ? null : +t.dataset.v;
      return true;
    case 'camp': {
      const R = nResult();
      C.ncamp.jo.push({ m: G.nm, r: R ? R.lab : '' });
      const q = NNX[t.dataset.v] || [t.dataset.v, ''];
      C.nm = q[0];
      if (q[1]) C.nrole = q[1];
      C.kz = NMIS[q[0]].kz || 'volkus';
      S.g = null;
      histClear();
      S.view = 'setup';
      toTop();
      return true;
    }
    case 'campno': {
      const t0 = nTotal(0),
        t1 = nTotal(1);
      C.ncamp.no.push({ m: G.nm, w: t0 === t1 ? -1 : t0 > t1 ? 0 : 1 });
      C.nst = [0, 0];
      C.nv = 'strat';
      S.g = null;
      histClear();
      S.view = 'setup';
      toTop();
      return true;
    }
  }
  return false;
}
/* NPO gambit: r = result of the D3 (not needed for the fixed +1 point) */
function nGam(r) {
  const G = g(),
    gm = NMIS[G.nm].gam[0],
    n = gm === 'amb3' && !G.mv.extr ? 1 : r + (gm === 'd3p2' ? 2 : 0);
  if (G.mv.gamTP === G.tp) return;
  G.pool += n;
  G.mv.gamTP = G.tp;
  log('NPO gambit: +' + n + ' points into the reinforcement pool (now ' + fpt(G.pool) + ')');
  /* the NPOs that can be set up now come first, then it is the other side's turn */
  if (nReinCan()) G.mv.rein = 1;
  else gbUsed(1);
}
function nHeal(id, r) {
  const G = g(),
    o = G.ops.flat().find(x => x.id == id);
  if (!o) return;
  const h = Math.min(o.mw - o.w, r + 1);
  o.w += h;
  o.lm = [G.tp, h];
  log('Living Metal: ' + o.name + ' +' + h + ' wounds');
}
function nDots() {
  const G = g(),
    M = nem() && G.nm ? NMIS[G.nm] : {};
  const n = Math.max(4, M.tp || 0, G.tp);
  return Array.from({ length: n }, (_, i) => i + 1);
}
function nMaxTxt() {
  const G = g();
  if (cpve()) return 'until victory';
  const M = NMIS[G.nm] || {};
  if (M.tp) return M.ext ? 'of 4+' : 'of ' + M.tp;
  return M.minTP ? 'open from 4' : 'open';
}

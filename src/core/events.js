/* core/events: Click and input handling */
/* ================= EVENTS ================= */
document.addEventListener('click', function onDocClick(e) {
  if (ofRun(e, onDocClick)) return;
  const ibt = e.target.closest('[data-a=info],[data-a=info-x],[data-a=info-back]');
  if (ibt) {
    e.preventDefault();
    e.stopPropagation();
    if (ibt.dataset.a === 'info') showInfo(ibt.dataset.k);
    else if (ibt.dataset.a === 'info-back') {
      const pk = INFO_ST.pop();
      if (pk) showInfo(pk, true);
    } else hideInfo();
    return;
  }
  const tb = e.target.closest('[data-tab]');
  if (tb) {
    S.tab = tb.dataset.tab;
    renderTab();
    save();
    if (!tb.closest('.tabs')) showTool(true, 0);
    return;
  }
  const kb = e.target.closest('[data-kz]');
  if (kb) {
    K.cmd(kb.dataset.kz, kb);
    return;
  }
  const t = e.target.closest('[data-a]');
  if (!t) return;
  const a = t.dataset.a,
    s = +t.dataset.s,
    G = g(),
    C = S.cfg;
  if (a.startsWith('d-')) {
    if (onDiceClick(a, t)) flowRender();
    return;
  }
  if (a.startsWith('fm:')) {
    if (onFreeClick(a.slice(3), t)) render();
    return;
  }
  if (a.startsWith('n:')) {
    if (onNemClick(a.slice(2), t)) flowRender();
    return;
  }
  if (a.startsWith('f:')) {
    if (onFrClick(a.slice(2), t)) flowRender();
    return;
  }
  if (a.startsWith('o:')) {
    if (onOpClick(a.slice(2), t)) flowRender();
    return;
  }
  if (a.startsWith('mc:')) {
    if (onMcClick(a.slice(3), t)) flowRender();
    return;
  }
  if (a.startsWith('pl-')) {
    onPlClick(a.slice(3), t);
    return;
  }
  if (a.startsWith('at-')) {
    if (onActClick(a.slice(3), t)) flowRender();
    return;
  }
  const op = () => G.ops[s].find(x => x.id == t.dataset.id);
  switch (a) {
    case 'of-side':
      ofS().side = +t.dataset.v;
      break;
    case 'tosetup':
      tutS().on = false;
      if (smOn()) {
        S.sim.on = false;
        toTop();
        break;
      }
      if (S.view === 'game') {
        S.view = 'setup';
        S.stab = 'gen'; // not the section of a player that was open last
      } else if (G) S.view = 'game';
      toTop();
      break;
    case 'totop':
      toTop();
      break;
    case 'resetall-go':
      hideInfo();
      resetAll();
      toTop();
      toast('Everything reset. Your favourite teams and the match log are still there.');
      break;
    case 'tut-go':
      tutS().i = Math.max(0, Math.min(tutList().length - 1, +t.dataset.v || 0));
      toTop();
      break;
    /* the first screen: choice of the game mode; a game mode tapped there; back to where the tutorial was closed */
    case 'tut-pick':
      Object.assign(tutS(), { on: true, pick: true });
      toTop();
      break;
    case 'tut-way':
      tutWay(t.dataset.v);
      Object.assign(tutS(), { i: 0, pick: false });
      toTop();
      break;
    case 'tut-cont':
      Object.assign(tutS(), { on: true, pick: false });
      toTop();
      break;
    case 'tut-open': {
      const T = tutS();
      T.on = true;
      T.pick = false;
      T.i = +t.dataset.v || 0;
      T.md = TUTM[S.cfg.mode] ? S.cfg.mode : 'pvp';
      if (ML(S.cfg.mode) === 'pvp' && PACKLIST.includes(S.cfg.pack)) T.pk = S.cfg.pack;
      toTop();
      break;
    }
    case 'tut-close':
      tutS().on = false;
      toTop();
      break;
    case 'tut-exoff':
      tutS().ex = false;
      break;
    case 'tut-setup': {
      const T = tutS();
      T.on = false;
      S.view = 'setup';
      toTop();
      break;
    }
    case 'tut-demo':
      tutDemo(t.dataset.v);
      render();
      showTool(true, 0);
      return;
    case 'back':
      S.view = 'game';
      toTop();
      break;
    case 'start':
      hideInfo();
      if (setupProblem()) return;
      if (G) cfgNext();
      startGame();
      toTop();
      break;
    case 'newgame':
      hideInfo();
      newCfg();
      toTop();
      break;
    case 'rematch':
      if (!pve() && !PK().tac) C.crit = ''; // rolled for each battle
      startGame();
      toTop();
      break;
    case 'undo':
    case 'redo': {
      const st0 = G && G.step + '|' + G.tp;
      a === 'undo' ? undo() : redo();
      const G2 = g();
      if (G2 && G2.step + '|' + G2.tp !== st0) toTop();
      break;
    }
    case 'next':
      if (canAdvance()) return;
      push();
      nextStep();
      toTop();
      break;
    case 'map':
    case 'map-tab':
    case 'map-rnd':
    case 'map-chg':
      onMapClick(a, t.dataset.v);
      break;
    case 'nosave':
      $('nosave').hidden = true;
      return;
    case 'ck':
      push();
      G.ck[t.dataset.i] = !G.ck[t.dataset.i];
      break;
    case 'setupwin':
      push();
      if (G.setupWin === s) G.ro = null;
      setSetupWin(G.setupWin === s ? null : s);
      break;
    case 'rolltie': {
      push();
      G.ro = null;
      const pv = G.prevInit != null ? G.prevInit : G.setupWin || 0;
      G.rollTie ? setRollWin(null) : setRollWin(1 - pv, true);
      break;
    }
    case 'ro-roll':
      push();
      roRoll();
      break;
    case 'ro-pass':
      push();
      roPass();
      break;
    case 'ro-card': {
      if (!roTurn() || roTurn().t !== s) return;
      push();
      const k = t.dataset.k;
      G.cards[s][k] = true;
      G.ro.d[s] = k === 'rr' ? d6() : G.ro.d[s] + +t.dataset.v;
      log(pname(s) + ': initiative card ' + (k === 'rr' ? 'Re-roll' : '±' + k[1]) + ' → ' + G.ro.d[s]);
      Object.assign(G.ro, { c: { t: 1 - s, p: 0 }, cd: 1 }); // cd = a card was played
      roCardsGo();
      break;
    }
    case 'd3':
      onD3(t.dataset.k, t.dataset.v);
      break;
    case 'qr':
      quickRoll(t.dataset.x, t.dataset.n);
      break;
    case 'gb-pass':
      push();
      gbPass();
      break;
    case 'gb-other':
      push();
      log(pname(gbG().t) + ' uses another gambit');
      gbUsed(gbG().t);
      break;
    case 'scout':
      push();
      scPick(s, t.dataset.k);
      break;
    case 'sc-again':
      push();
      scAgain();
      break;
    case 'sc-ok':
      push();
      scDone(s, t.dataset.id);
      break;
    case 'rollwin':
      push();
      G.ro = null;
      setRollWin(G.rollWin === s && !G.rollTie ? null : s);
      break;
    case 'setinit':
      push();
      G.init = G.init === s ? null : s;
      if (G.init != null) log(pname(s) + ' takes the initiative');
      break;
    case 'card':
      push();
      G.cards[s][t.dataset.k] = !G.cards[s][t.dataset.k];
      break;
    case 'cp':
      push();
      G.cp[s] = Math.max(0, G.cp[s] + +t.dataset.d);
      break;
    case 'peek':
      G.peek[s] = !G.peek[s];
      break;
    case 'prim': {
      push();
      const p0 = G.prim[s];
      G.prim[s] = p0 === t.dataset.k ? null : t.dataset.k;
      if (!G.prim[s]) gbBack(s);
      else if (!p0) {
        log(pname(s) + ' has selected a Primary Op');
        G.peek[s] = false;
        gbUsed(s);
      }
      break;
    }
    case 'tacrev':
      push();
      G.tacRev[s] = !G.tacRev[s];
      if (G.tacRev[s]) log(pname(s) + ' reveals Tac Op: ' + tacName(s));
      break;
    case 'pch': {
      push();
      G.pch = G.pch || [{}, {}];
      const nm = t.dataset.n,
        adj = G.act && G.act.adj,
        v = G.pch[s][nm] === t.dataset.v && !adj ? '' : t.dataset.v;
      if (adj) G.act.adj = 0;
      pickFx(s, nm, G.pch[s][nm], 1);
      G.pch[s][nm] = v;
      pickFx(s, nm, v);
      if (nm === 'Adaptive Tactics') {
        G.ctTmp = G.ctTmp || {};
        G.ctTmp[s] = { tp: G.tp, v };
      }
      if (v) log(pname(s) + ': ' + nm + ' → ' + pchTx(s, nm));
      if (v && G.step === 'gambit' && G.gb && G.gb.w && G.gb.w.n === nm) gbUsed(s);
      break;
    }
    case 'ploy':
      push();
      usePloy(s, t.dataset.id, t.dataset.w);
      break;
    case 'unploy':
      push();
      unPloy(s, t.dataset.id);
      break;
    case 'eq':
      push();
      G.eq[s][t.dataset.k]--;
      log(pname(s) + ' uses ' + eqName(t.dataset.k));
      break;
    case 'uneq':
      push();
      G.eq[s][t.dataset.k]++;
      log(pname(s) + ' takes back ' + eqName(t.dataset.k));
      break;
    case 'smk':
      smkSet(t.dataset.id, +t.dataset.v || 0);
      break;
    case 'eqo':
      push();
      onceSet(s, t.dataset.k, !onceUsed(s, t.dataset.k));
      break;
    case 'unxeq':
      push();
      xeqDrop(s);
      break;
    case 'unact':
      push();
      unAct();
      break;
    case 'act':
      startAct(s, t.dataset.id, false);
      if (nNemG()) nResStart();
      break;
    case 'ca':
      startAct(s, t.dataset.id, true);
      break;
    case 'passca':
      passCA();
      break;
    case 'order': {
      push();
      const o = G.ops[G.act.s].find(x => x.id == G.act.id);
      o.order = t.dataset.v;
      G.act.ok = 1;
      break;
    }
    case 'do': {
      push();
      const k = t.dataset.k,
        c = +t.dataset.c;
      const o = G.ops[G.act.s].find(x => x.id == G.act.id),
        n = k === 'free' ? 'Free action' : actName(G.act, o, k, (actList().find(x => x[0] === k) || [0, k])[1]);
      actAdd(k, c, n);
      if (k === 'pick' || k === 'place') {
        const l = plHeld(o).length;
        if (k === 'pick') tokCarry(G.act.s, o, 1);
        if (k === 'pick') plPickUp(G.act, o);
        else if (l) plPutDown(G.act, o);
        if (k === 'place' && l < 2) tokCarry(G.act.s, o, 0);
      }
      if (k === 'chg' && nemHas(o, 'crushing')) harmAsk('crush', G.act.s, o, { txt: `When ${o.name} has finished its Charge move:` });
      if (k === 'mis' && nNemG()) nMisDo();
      else if (k === 'mis' && jmOn()) G.act.jq = 1;
      if (k === 'sht' || k === 'fgt') {
        atkStart(k);
        atkShow();
      }
      break;
    }
    case 'undoact': {
      push();
      const l = G.act.acts;
      unDo(t.dataset.k ? l.map(x => x[0]).lastIndexOf(t.dataset.k) : +t.dataset.i);
      break;
    }
    case 'endact':
      actEnd();
      break;
    case 'w': {
      push();
      const o = op();
      o.w = Math.max(0, Math.min(o.mw, o.w + +t.dataset.d));
      const was = o.inc;
      o.inc = o.w === 0;
      if (o.inc && !was) log(o.name + ' incapacitated');
      break;
    }
    case 'pickteam':
      setTeam(+t.dataset.i, C.p[+t.dataset.i].team === t.dataset.k ? '' : t.dataset.k);
      break;
    case 'tfil':
      tfTap(t.dataset.v);
      break;
    case 'fav':
      favTap(t.dataset.k);
      break;
    case 'lo':
      loSet(+t.dataset.i, +t.dataset.j, t.dataset.n, t.dataset.v);
      saveLib(+t.dataset.i);
      break;
    case 'nlo':
      if (C.npo[+t.dataset.j]) C.npo[+t.dataset.j].lo = t.dataset.v;
      break;
    case 'radt': {
      const i = +t.dataset.i,
        p = C.p[i],
        o = TD[p.team].ops.find(x => x.k === t.dataset.k);
      const c = p.roster.filter(r => r.tpl === o.k).length;
      if (t.dataset.d) {
        const j = p.roster.map(r => r.tpl).lastIndexOf(o.k);
        if (j >= 0) p.roster.splice(j, 1);
        saveLib(i);
        break;
      }
      if (nNoFit(i, o.k)) break;
      p.roster.push({ id: uid(), name: o.n + (o.multi || o.slots ? ' ' + (c + 1) : ''), w: o.w, apl: o.apl, tpl: o.k });
      saveLib(i);
      break;
    }
    case 'tok': {
      const o = op(),
        D = o && tokDef(s, o, t.dataset.k);
      if (!D) return;
      push();
      tokSet(s, o, D, +t.dataset.v);
      if (/^(fx|tok)\|/.test(INFO_CUR || '')) showInfo(INFO_CUR, true);
      break;
    }
    case 'kill': {
      push();
      const o = op();
      o.inc = !o.inc;
      o.w = o.inc ? 0 : Math.max(1, o.w);
      log(o.name + (o.inc ? ' incapacitated' : ' back in the game'));
      break;
    }
    case 'ord': {
      push();
      const o = op();
      o.order = o.order === 'E' ? 'C' : 'E';
      break;
    }
    case 'st': {
      push();
      const o = op();
      o.st = o.st === 'R' ? 'X' : 'R';
      if (o.nem) o.na = o.st === 'X' ? 2 : 0;
      break;
    }
    case 'vp': {
      push();
      const k = t.dataset.k,
        tp = +t.dataset.tp;
      G.vp[k][s][tp] = Math.max(0, G.vp[k][s][tp] + +t.dataset.d);
      if (G.step === 'endtp' && (G.oq || {})[G.tp]) G.oq[G.tp].ok = [0, 0];
      break;
    }
    /* corrections in the Scoring tab: Kill Op (ka), VP of a Nemesis mission per Turning Point (n), other VP (b) */
    case 'vpx': {
      push();
      const k = t.dataset.k,
        i = +t.dataset.tp,
        d = +t.dataset.d;
      if (k === 'k') {
        G.ka = G.ka || [0, 0];
        G.ka[s] += d;
      } else if (k === 'b') G.nve[s] = (G.nve[s] || 0) + d;
      else {
        const v = Math.max(0, G.nvp[s][i] + d);
        /* VP of secured markers are entered at the end of the Turning Point: the correction is added then */
        if (i === G.tp - 1 && G.step !== 'endtp' && !G.over) {
          G.nva = G.nva || {};
          G.nva[s + '|' + G.tp] = (G.nva[s + '|' + G.tp] || 0) + v - G.nvp[s][i];
        }
        G.nvp[s][i] = v;
        if (i === G.tp - 1) G.mv.vpok = 0;
      }
      break;
    }
    case 'reinf': {
      push();
      const dead = G.ops[1].filter(o => o.inc);
      const hv = dead.filter(o => o.card && o.card[0] === 'h'),
        nh = dead.filter(o => !(o.card && o.card[0] === 'h'));
      let back = [];
      const pick = arr => arr.splice(Math.floor(Math.random() * arr.length), 1)[0];
      if (nh.length >= 2 || !hv.length) {
        back = [pick(nh), pick(nh)].filter(Boolean);
      } else back = [pick(hv)];
      G.ops[1] = G.ops[1].map(o => (back.includes(o) ? npoNew(o) : o));
      G.reinfTP = G.tp;
      gbUsed(1);
      log('Reinforcements: ' + back.map(o => o.name).join(', ') + ' return');
      break;
    }
    case 'pveend':
      push();
      G.result = t.dataset.r;
      enter('end');
      break;
    /* setup */
    case 'pk':
      pkTap(t);
      return;
    case 'frp':
      pkClose(t);
      frPick(t);
      return;
    case 'p0':
      p0Tap(+t.dataset.i, t.dataset.k);
      saveLib(+t.dataset.i);
      break;
    case 'radd': {
      const i = +t.dataset.i;
      if (nFull(i)) break;
      C.p[i].roster.push({ id: uid(), name: 'Operative ' + (C.p[i].roster.length + 1), w: 8, apl: 2 });
      saveLib(i);
      break;
    }
    case 'rdel':
      C.p[+t.dataset.i].roster.splice(+t.dataset.j, 1);
      saveLib(+t.dataset.i);
      break;
    case 'padd':
      C.p[+t.dataset.i].ploys.push({ id: uid(), n: '', t: t.dataset.t, c: 1 });
      saveLib(+t.dataset.i);
      break;
    case 'pdel':
      C.p[+t.dataset.i].ploys.splice(+t.dataset.j, 1);
      saveLib(+t.dataset.i);
      break;
    case 'nadd':
      if (t.dataset.d) {
        const j = C.npo.map(n => n.card).lastIndexOf(t.dataset.k);
        if (j >= 0) C.npo.splice(j, 1);
        break;
      }
      C.npo.push({ id: uid(), card: t.dataset.k, name: '', lo: nloDef(t.dataset.k) });
      break;
    default:
      return;
  }
  flowRender();
});
/* after every tap: what follows by itself, then draw */
function flowRender() {
  if (OFM) return render();
  flowTick();
  render();
  diceSeen();
}
/* use a ploy: pay the CP and remember what was paid, so it can be taken back; wid = way that comes from an ability (rules/ploy-price) */
function usePloy(s, id, wid, go) {
  const G = g(),
    pl = id === 'cr' ? { id, n: 'Command Re-roll', c: 1, t: 'F' } : S.cfg.p[s].ploys.find(x => x.id == id),
    w = wid ? ployWays(s, pl).find(x => wayId(x) === wid) : null;
  if (!pl || (wid && !w) || ployWhy(s, pl, w) || (id !== 'cr' && G.used[s][id])) return;
  const fr = w ? '' : freeP(s, pl),
    cost = (w ? w.c : fr ? 0 : +pl.c || 0) + ployUp(s, pl);
  if (cost && !go && id !== 'cr' && tmPloyAsk(s, pl, cost, wid)) return;
  G.cp[s] -= cost;
  if (fr === 'sc') G.freeP[s] = false;
  G.used[s][id] = (G.used[s][id] || 0) + 1;
  G.paid = G.paid || [{}, {}];
  G.paid[s][id] = { c: cost, sc: fr === 'sc' ? 1 : 0, w };
  if (w) wayMark(s, pl, w, 1);
  tmRun('paid', s, pl, cost, 0);
  if (pl.n === 'Wrath of Vengeance' && G.act) G.act.wr = 1;
  if (pl.t === 'F' && G.act && (FPLAST.includes(pl.n) || rFp(s, pl.n) === 'act' || (momOf(s, pl.n) || {}).keep)) (G.act.fp = G.act.fp || []).push([s, pl.n]);
  if (pl.n === 'Gorethirst') G.gth = { s, tp: G.tp };
  log(pname(s) + (fr === 'sc' ? ' uses the scouting ploy: ' : ' uses ') + (w && w.v ? pl.n + ', ' : '') + (w ? w.n : pl.n) + ' (' + cost + 'CP)');
  if (pl.t !== 'S') return ployFx(s, pl.n);
  tmRun('ploy', s, pl.n, 0);
  if (G.step !== 'gambit') return;
  const X = plx(s, pl.n) || {};
  if ((X.ch || X.pick) && !(w && w.v)) gbG().w = { s, n: pl.n };
  else gbUsed(s);
}
function giveCard(s) {
  const G = g();
  if (!PK().cards || G.tp >= 4) return;
  G.cards[s]['c' + G.tp] = false;
}
/* setup inputs: update state without re-render, re-render on structural selects */
document.addEventListener('input', function onDocInput(e) {
  if (ofRun(e, onDocInput)) return;
  const t = e.target,
    f = t.dataset.f;
  if (t.dataset.dfi) {
    onDiceField(t);
    save();
    const b = t.closest('.pbox') && t.closest('.pbox').querySelector('[data-a=d-save]');
    if (b) b.disabled = !t.value;
    return;
  }
  if (!f) return;
  const C = S.cfg,
    i = +t.dataset.i,
    j = +t.dataset.j,
    v = t.value;
  const p = C.p[i];
  switch (f) {
    case 'name':
      p.name = v;
      break;
    case 'custom':
      p.custom = v;
      break;
    case 'tacCustom':
      p.tacCustom = v;
      break;
    case 'rn':
      p.roster[j].name = v;
      saveLib(i);
      break;
    case 'rw':
      p.roster[j].w = Math.max(1, +v || 1);
      saveLib(i);
      break;
    case 'ra':
      p.roster[j].apl = Math.max(1, +v || 2);
      saveLib(i);
      break;
    case 'pn':
      p.ploys[j].n = v;
      saveLib(i);
      break;
    case 'pc':
      p.ploys[j].c = Math.max(0, +v || 0);
      saveLib(i);
      break;
    case 'nn':
      C.npo[j].name = v;
      break;
    default:
      return;
  }
  save();
  setWhy();
  if (f === 'name') {
    renderTop();
  }
});
document.addEventListener('change', function onDocChange(e) {
  if (ofRun(e, onDocChange)) return;
  const t = e.target,
    f = t.dataset.f;
  if (t.id === 'lang') return setLang(t.value);
  if (t.dataset.df) {
    onDiceField(t);
    render();
    return;
  }
  if (t.dataset.fr) {
    onFrField(t);
    return;
  }
  if (t.dataset.g === 'xeq' && t.value) {
    const G = g();
    if (!G) return;
    push();
    const sd = +t.dataset.s,
      k = t.value;
    const C0 = S.cfg.p[sd];
    const l = k.split('+');
    l.forEach(x => (G.eq[sd][x] = eqUses(x, Object.assign({}, C0.equip, ...l.map(y => ({ [y]: 1 })))) + eqTwo(sd, x)));
    G.xeq = G.xeq || [null, null];
    G.xeq[sd] = k;
    log(pname(sd) + ' additionally selects via Equip: ' + eqName(k));
    render();
    return;
  }
  if (!f) return;
  const C = S.cfg,
    i = +t.dataset.i,
    j = +t.dataset.j,
    v = t.value;
  switch (f) {
    case 'mode':
      if (C.mode !== v && g()) {
        S.g = null;
        histClear();
        toast('Game mode changed: the game in progress has ended.');
      }
      C.mode = v;
      C.crit = '';
      C.layout = '';
      break;
    case 'pack':
      C.pack = v;
      C.crit = '';
      C.layout = '';
      C.p.forEach(p => {
        p.tac = '';
      });
      break;
    case 'crit':
      C.crit = v;
      break;
    case 'kz':
      C.kz = v;
      C.layout = '';
      break;
    case 'mission':
      C.mission = v;
      break;
    case 'tac':
      C.p[i].tac = v;
      break;
    case 'pt':
      C.p[i].ploys[j].t = v;
      saveLib(i);
      break;
    case 'eq':
      C.p[i].equip[t.dataset.k] = t.checked;
      eqExcl(i, t.dataset.k);
      break;
    default:
      return;
  }
  render();
});

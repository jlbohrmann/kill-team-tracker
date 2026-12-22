/* core/events: Click and input handling */
/* ================= EVENTS ================= */
document.addEventListener('click', e => {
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
    if (!tb.closest('.tabs') && innerWidth <= 980) $('side').scrollIntoView({ behavior: 'smooth', block: 'start' });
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
    if (onDiceClick(a, t)) render();
    return;
  }
  if (a.startsWith('n:')) {
    if (onNemClick(a.slice(2), t)) render();
    return;
  }
  if (a.startsWith('f:')) {
    if (onFrClick(a.slice(2), t)) render();
    return;
  }
  const op = () => G.ops[s].find(x => x.id == t.dataset.id);
  switch (a) {
    case 'tosetup':
      tutS().on = false;
      if (S.view === 'game') S.view = 'setup';
      else if (G) S.view = 'game';
      toTop();
      break;
    case 'totop':
      toTop();
      break;
    case 'resetall':
      showInfo('reset');
      return;
    case 'resetall-go':
      hideInfo();
      resetAll();
      toTop();
      toast('Alles zurückgesetzt. Eigene Karten-Layouts sind erhalten.');
      break;
    case 'tut': {
      const T = tutS();
      T.on = !T.on;
      toTop();
      break;
    }
    case 'tut-go':
      tutS().i = Math.max(0, Math.min(tutList().length - 1, +t.dataset.v || 0));
      toTop();
      break;
    case 'tut-open': {
      const T = tutS();
      T.on = true;
      T.i = +t.dataset.v || 0;
      T.md = TUTM[S.cfg.mode] ? S.cfg.mode : 'pvp';
      if (ML(S.cfg.mode) === 'pvp' && TPK.includes(S.cfg.pack)) T.pk = S.cfg.pack;
      toTop();
      break;
    }
    case 'tut-close':
      tutS().on = false;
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
      if (innerWidth <= 980) setTimeout(() => $('side').scrollIntoView({ behavior: 'smooth', block: 'start' }), 50);
      break;
    case 'back':
      S.view = 'game';
      toTop();
      break;
    case 'start':
      if (setupProblem()) return;
      startGame();
      toTop();
      break;
    case 'newgame':
      S.g = null;
      S.hist = [];
      S.view = 'setup';
      toTop();
      break;
    case 'rematch':
      startGame();
      toTop();
      break;
    case 'undo':
      if (S.hist.length) {
        const st0 = G && G.step + '|' + G.tp;
        S.g = JSON.parse(S.hist.pop());
        const G2 = g();
        if (G2 && G2.step + '|' + G2.tp !== st0) toTop();
      }
      break;
    case 'next':
      if (canAdvance()) return;
      push();
      nextStep();
      toTop();
      break;
    case 'ck':
      G.ck[t.dataset.i] = !G.ck[t.dataset.i];
      break;
    case 'setupwin':
      push();
      G.setupWin = s;
      G.init = s;
      if (PK().cards) {
        G.cards = [{}, {}];
        G.cards[1 - s].rr = false;
        log(pname(s) + ' hat beim Aufbau die Initiative, ' + pname(1 - s) + ' erhält die Re-roll-Karte');
      } else log(pname(s) + ' hat beim Aufbau die Initiative');
      break;
    case 'rolltie': {
      push();
      const pv = G.prevInit != null ? G.prevInit : G.setupWin || 0;
      const w = 1 - pv;
      if (G.rollWin != null && PK().cards && G.tp < 4) delete G.cards[1 - G.rollWin]['c' + G.tp];
      G.rollWin = w;
      G.init = w;
      G.rollTie = true;
      giveCard(1 - w);
      log('Gleichstand beim Roll-off: ' + pname(w) + (PK().cards ? ' gewinnt' : ' entscheidet'));
      break;
    }
    case 'scout': {
      push();
      G.scout = G.scout || [null, null];
      G.scout[s] = t.dataset.k;
      const a = G.scout[0],
        b2 = G.scout[1];
      G.freeP = [a === 'p', b2 === 'p'];
      if (a && b2) {
        const BT = { e: 'p', p: 'r', r: 'e' };
        G.scoutWin = a === b2 ? 1 - (G.setupWin || 0) : BT[a] === b2 ? 0 : 1;
        log(
          'Scouting: ' +
            pname(0) +
            ' ' +
            a.toUpperCase() +
            ', ' +
            pname(1) +
            ' ' +
            b2.toUpperCase() +
            ' → ' +
            pname(G.scoutWin) +
            ' entscheidet über die Initiative',
        );
      } else G.scoutWin = null;
      break;
    }
    case 'rollcrit': {
      const P = PK();
      const c = P.crit[Math.floor(Math.random() * 3)];
      C.crit = c[0];
      if (G) log('Crit Op ausgewürfelt: ' + c[0]);
      toast('W3: ' + c[0]);
      break;
    }
    case 'rollwin':
      push();
      if (!pve() && G.rollWin != null && PK().cards && G.tp < 4) delete G.cards[1 - G.rollWin]['c' + G.tp];
      G.rollWin = s;
      G.init = s;
      G.rollTie = false;
      if (pve()) {
        log(pname(s) + ' hat die Initiative');
      } else {
        giveCard(1 - s);
        log(pname(s) + ' gewinnt den Roll-off');
      }
      break;
    case 'setinit':
      push();
      G.init = s;
      log(pname(s) + ' nimmt die Initiative');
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
    case 'prim':
      push();
      G.prim[s] = t.dataset.k;
      log(pname(s) + ' hat eine Primary Op gewählt');
      break;
    case 'tacrev':
      push();
      G.tacRev[s] = !G.tacRev[s];
      if (G.tacRev[s]) log(pname(s) + ' deckt Tac Op auf: ' + tacName(s));
      break;
    case 'pch': {
      push();
      G.pch = G.pch || [{}, {}];
      G.pch[s][t.dataset.n] = t.dataset.v;
      log(pname(s) + ': ' + t.dataset.n + ' → ' + t.dataset.v);
      break;
    }
    case 'ploy': {
      push();
      const id = t.dataset.id;
      const pl = id === 'cr' ? { n: 'Command Re-roll', c: 1 } : C.p[s].ploys.find(x => x.id == id);
      const fr = freeP(s, pl);
      const cost = fr ? 0 : +(pl && pl.c);
      if (!pl || G.cp[s] < cost) return;
      G.cp[s] -= cost;
      if (fr) {
        if (abHL(s, pl)) {
          G.hlFree[s] = 0;
          log(pname(s) + ': Heroic Leader, ' + pl.n + ' für 0CP');
        } else {
          G.freeP[s] = false;
          log(pname(s) + ' nutzt den Scouting-Ploy: ' + pl.n + ' für 0CP');
        }
      }
      G.used[s][id] = (G.used[s][id] || 0) + 1;
      if (id !== 'cr' && (plx(s, pl.n) || {}).ch) {
        OPEN.add('pl-g-' + s + '-' + id);
        OPEN.add('pl-t-' + s + '-' + id);
      }
      if (!fr) log(pname(s) + ' nutzt ' + pl.n + ' (' + pl.c + 'CP)');
      break;
    }
    case 'eq':
      push();
      G.eq[s][t.dataset.k]--;
      log(pname(s) + ' nutzt ' + eqName(t.dataset.k));
      break;
    case 'act':
      startAct(s, t.dataset.id, false);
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
      break;
    }
    case 'do': {
      push();
      const k = t.dataset.k,
        c = +t.dataset.c;
      const n = k === 'free' ? 'Gratis-Aktion' : (actList().find(x => x[0] === k) || [0, k])[1];
      G.act.acts.push([k, c, n]);
      if ((k === 'sht' || k === 'fgt') && G.act.s !== 2) {
        diceFromAct(k);
        if (innerWidth < 980) setTimeout(() => $('side').scrollIntoView({ behavior: 'smooth' }), 60);
      }
      break;
    }
    case 'undoact':
      push();
      G.act.acts.pop();
      break;
    case 'endact': {
      const o = G.ops[G.act.s].find(x => x.id == G.act.id);
      log(o.name + ': ' + (G.act.acts.map(x => x[2]).join(', ') || 'keine Aktion'));
      endAct();
      break;
    }
    case 'w': {
      push();
      const o = op();
      o.w = Math.max(0, Math.min(o.mw, o.w + +t.dataset.d));
      const was = o.inc;
      o.inc = o.w === 0;
      if (o.inc && !was) {
        log(o.name + ' ausgeschaltet');
        if (G.act && G.act.s === s && G.act.id == o.id) {
          G.act = null;
          if (nem()) nAdvance();
          else G.turn = 1 - s;
        }
      }
      break;
    }
    case 'pickteam':
      setTeam(+t.dataset.i, t.dataset.k);
      break;
    case 'radt': {
      const i = +t.dataset.i,
        p = C.p[i],
        o = TD[p.team].ops.find(x => x.k === t.dataset.k);
      const c = p.roster.filter(r => r.tpl === o.k).length;
      p.roster.push({ id: uid(), name: o.n + (o.multi || o.slots ? ' ' + (c + 1) : ''), w: o.w, apl: o.apl, tpl: o.k });
      saveLib(i);
      break;
    }
    case 'tok': {
      push();
      const o = op();
      o.tok = o.tok || {};
      o.tok[t.dataset.k] = !o.tok[t.dataset.k];
      log(o.name + (o.tok[t.dataset.k] ? ' erhält ' : ' verliert ') + TOKN[t.dataset.k] + '-Token');
      break;
    }
    case 'gore': {
      push();
      const o = op();
      o.gore = (o.gore + 1) % 3;
      break;
    }
    case 'blaze': {
      push();
      const a = G.act,
        o = G.ops[a.s].find(x => x.id == a.id);
      const r = Math.ceil(d6() / 2);
      a.blz = r;
      o.w = abMir(o, o.w - r);
      log(o.name + ' nimmt ' + r + ' Schaden durch Blaze');
      if (!o.w) {
        o.inc = true;
        G.act = null;
        G.turn = 1 - a.s;
        log(o.name + ' ausgeschaltet');
      }
      break;
    }
    case 'kill': {
      push();
      const o = op();
      o.inc = !o.inc;
      o.w = o.inc ? 0 : Math.max(1, o.w);
      log(o.name + (o.inc ? ' ausgeschaltet' : ' zurück im Spiel'));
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
      back.forEach(o => {
        o.inc = false;
        o.w = o.mw;
        o.st = 'R';
        o.order = 'C';
      });
      log('Verstärkung: ' + back.map(o => o.name).join(', ') + ' kehren zurück');
      break;
    }
    case 'pveend':
      push();
      G.result = t.dataset.r;
      enter('end');
      break;
    /* setup */
    case 'radd': {
      const i = +t.dataset.i;
      C.p[i].roster.push({ id: uid(), name: 'Operator ' + (C.p[i].roster.length + 1), w: 8, apl: 2 });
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
      C.npo.push({ id: uid(), card: t.dataset.k, name: '' });
      break;
    case 'ndel':
      C.npo.splice(+t.dataset.j, 1);
      break;
    default:
      return;
  }
  render();
});
function giveCard(s) {
  const G = g();
  if (!PK().cards || G.tp >= 4) return;
  G.cards[s]['c' + G.tp] = false;
}
/* setup inputs: update state without re-render, re-render on structural selects */
document.addEventListener('input', e => {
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
document.addEventListener('change', e => {
  const t = e.target,
    f = t.dataset.f;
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
    const e0 = EQUIP.find(x => x[0] == k);
    G.eq[sd][k] = e0 && e0[2] ? e0[2] : /Grenades/.test(k) ? 2 : 0;
    G.xeq = G.xeq || [null, null];
    G.xeq[sd] = k;
    log(pname(sd) + ' wählt durch Equip zusätzlich ' + eqName(k));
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
        S.hist = [];
        toast('Spielmodus gewechselt: Das laufende Spiel wurde beendet.');
      }
      C.mode = v;
      if (!nem() && /^nem-/.test(C.layout || '')) {
        C.layout = '';
        try {
          K.build(true);
        } catch (e) {}
      }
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
      K.build(true);
      break;
    case 'layout':
      C.layout = v;
      K.build(true);
      break;
    case 'mission':
      C.mission = v;
      break;
    case 'team':
      setTeam(i, v);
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
      break;
    default:
      return;
  }
  render();
});

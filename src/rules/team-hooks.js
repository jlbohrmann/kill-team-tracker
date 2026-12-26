/* rules/team-hooks: The places where the game asks the rules of single kill teams (rules/raveners, rules/death-korps). New team with rules of this kind = one more line here */
/* unique actions of a whole kill team, and all unique actions of an operative: [[key, name]] */
const UACTT = { raveners: [['bur', 'Burrow']] };
const uaOf = (s, o) => (frOn() && isTeamOp(o) && UACTT[teamOf(s)] ? UACTT[teamOf(s)] : []).concat((abOn() && UACT[o.tpl]) || []);
const uaCost = (a, k) => (k === 'bur' ? rvBurCost(a) : 1);
/* weapon rule k that the weapon w of this side gains */
const tmRl = (side, o, k, w) => rvRl(side, o, k, w) || dkRl(side, o, k, w);
/* the name of the rule that gives it a re-roll */
const tmWhy = (side, o, k, w) => (/^(bal|cea)$/.test(k) && rvRl(side, o, k, w) ? 'Death From Below' : dkWhyRl(side, o, k, w));
const tmNotes = (side, o, w) => rvNotes(side, o, w).concat(dkNotes(side, o, w));
function tmRr(grp, add, side, s, o) {
  rvRr(grp, add, side, s, o);
  dkRr(grp, add, side, s, o);
}
const tmOptHtml = w => rvOptHtml(w) + dkOptHtml(w);
/* result of a D3 or 2D3 in an activation (core/rolls); true = handled */
const tmD3 = (a, o, q, r) => rvD3(a, o, q, r);
/* reason why a ploy is impossible, beyond its moment and its price */
const tmPloyNo = (s, x) => (x.n === 'Regroup' && ((g().chr || [])[s] || 0) === g().tp ? 'Not in the same Turning Point as the Chronometer' : '');
const tmGambit = s => (isRv(s) ? rvGambit(s) : isDk(s) ? dkGambit(s) : '');
const tmActHtml = (a, o) => rvActHtml(a, o) + dkActHtml(a, o);
/* an activation or counteraction begins */
function tmStart(a, o) {
  const G = g();
  if (!a.ca && G.force) {
    a.grp = !G.force.id && dkForce(a.s) ? 1 : 0;
    if (G.force.id && G.force.id == a.id) a.grp = 1;
    a.fc = G.force;
    G.force = null;
  }
  rvStart(a, o);
}
/* it ends: noted for the rest of the battle */
function tmEnd(a, o) {
  if (a.acts.some(x => x[0] === 'sht')) o.shB = 1;
}
/* what is carried when the battle begins: the Mine marker */
function tmDeploy() {
  const G = g();
  [0, 1].forEach(s => isDk(s) && abOn() && !gbNpo(s) && G.ops[s].filter(o => o.tpl === 'dksa').forEach(o => (o.tok = Object.assign({}, o.tok, { carry: 1 }))));
}
/* buttons f:… of both teams */
function tmClick(k, t) {
  const G = g(),
    a = G.act,
    s = +t.dataset.s,
    id = t.dataset.id,
    o = a && actOp();
  switch (k) {
    /* Raveners */
    case 'ugs': {
      const x = opAt(s, id);
      if (!x || G.step !== 'pre-deploy' || (!x.ug && G.ops[s].filter(y => y.ug).length >= rvMaxUg(s))) return false;
      push();
      x.ug = x.ug ? 0 : 1;
      delete x.at;
      return true;
    }
    case 'tun0':
      if (G.step !== 'pre-deploy' || !isRv(s) || rvIs0(s)) return false;
      push();
      (G.tun0 = G.tun0 || [0, 0])[s] = 1;
      log(`${pname(s)}: Tunnel marker 0`);
      return true;
    case 'tun':
      if (gmUsed(s, 'tun') || G.step !== 'gambit') return false;
      push();
      G.tun = G.tun || [0, 0];
      G.tun[s]++;
      log(`${pname(s)}: Tunnel marker ${G.tun[s]}`);
      gmUse(s, 'tun');
      return true;
    case 'hs': {
      if (!rvSenses()) return false;
      push();
      const v = G.ro.d[s];
      G.hs = G.hs || [0, 0];
      G.hs[s] = 1;
      G.ro.d[s] = d6();
      log(`${pname(s)}: Heightened Senses, ${v} re-rolled → ${G.ro.d[s]}`);
      if (G.rollWin != null) setRollWin(null);
      G.ro.c = null;
      roApply();
      return true;
    }
    case 'pord':
      if (!o || !a.ca || a.acts.length) return false;
      push();
      o.order = o.order === 'E' ? 'C' : 'E';
      a.pord = o.order === a.bk.order ? 0 : 1;
      return true;
    case 'amb': {
      const x = opAt(s, id);
      if (!x || !a || a.amb) return false;
      push();
      rvAmbStart(s, x);
      return true;
    }
    /* Death Korps */
    case 'dkg': {
      const l = dkLeader(s);
      if (!l || gmUsed(s, 'ord')) return false;
      push();
      dkIssue(s, l.id, 'gam');
      return true;
    }
    case 'dko':
      return dkoTap(t.dataset.v);
    case 'btd': {
      const x = G.ops.flat().find(y => y.id == id);
      if (!x || gmUsed(s, 'btd')) return false;
      push();
      (G.btd = G.btd || [0, 0])[s] = x.id;
      log(`${pname(s)}: Bring it Down!, ${x.name}`);
      gmUse(s, 'btd');
      return true;
    }
    case 'chr':
      push();
      (G.chr = G.chr || [0, 0])[s] = G.tp;
      log(pname(s) + ': Chronometer, free Dash actions');
      dkOps(s).forEach(x => posMove(x));
      gmUse(s, 'chr');
      return true;
    case 'gasm':
      push();
      (G.gasTP = G.gasTP || [0, 0])[s] = G.tp;
      log(pname(s) + ': Gas Bombardment');
      gmUse(s, 'gas');
      return true;
    case 'gas':
      if (!a) return false;
      push();
      a.gas = a.gas ? 0 : 1;
      return true;
    case 'dir':
      if (!a) return false;
      push();
      a.dir = a.dir == id ? null : id;
      return true;
    case 'vet':
      if (!o || a.vet) return false;
      push();
      a.vet = 1;
      dkGive(o, t.dataset.k);
      log(`${o.name}: Veteran Guardsman, ${DKO[t.dataset.k]}`);
      return true;
  }
  return false;
}

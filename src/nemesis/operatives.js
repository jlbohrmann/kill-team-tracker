/* nemesis/operatives: Nemesis and NPO operatives, budgets, roles */
function nC() {
  const C = S.cfg;
  if (!Array.isArray(C.nem)) C.nem = [null, null];
  if (!NJOM.includes(C.nm)) C.nm = 'jo1';
  if (!C.nv) C.nv = 'strat';
  if (!Array.isArray(C.nst)) C.nst = [0, 0];
  if (C.nra == null) C.nra = 0;
  if (!C.nrole) C.nrole = 'off';
  if (!NALG[C.nalg]) C.nalg = 'IMPERIUM';
  if (!Array.isArray(C.nnpo)) C.nnpo = [];
  if (!C.ncamp) C.ncamp = { jo: [], no: [] };
  if (!Array.isArray(C.nnorm)) C.nnorm = [10, 10];
  if (C.nobj == null) C.nobj = 5;
  return C;
}
const stratMis = (a, b) => (!a || !b ? null : a === b ? 'no1' : { 12: 'no4', 23: 'no2', 13: 'no3' }[[a, b].sort().join('')]);
function nmId() {
  const G = g();
  if (G && G.nm && S.view === 'game') return G.nm;
  const C = nC();
  if (ML(C.mode) === 'njo') return C.nm;
  if (ML(C.mode) === 'nvs') {
    if (C.nv === 'strat') return stratMis(+C.nst[0], +C.nst[1]) || 'no1';
    return NMIS[C.nv] ? C.nv : 'no1';
  }
  return 'jo1';
}
function nRoles(id) {
  const C = nC();
  id = id || nmId();
  const R = { no2: ['Holding', 'Manoeuvring'], no3: ['Advancing', 'Manoeuvring'], no4: ['Advancing', 'Holding'] }[id];
  if (!R) return null;
  let a;
  if (C.nv === 'strat') {
    const st = C.nst.map(Number);
    const want = { no2: 2, no3: 1, no4: 1 }[id];
    a = st[0] === want ? 0 : 1;
  } else a = +C.nra ? 1 : 0;
  const r = ['', ''];
  r[a] = R[0];
  r[1 - a] = R[1];
  return r;
}
function nemDef(alg) {
  return { on: true, pre: '', name: '', nick: '', alg: alg || 'IMPERIUM', sz: 'M', beh: 'nG', wp: [], mod: {}, tr: [] };
}
/* the only allegiance that a Nemesis can have: the one of its kill team, or of the other NPOs; '' = the kill team is not known */
const nemAlg = s => (s === 1 && ML(S.cfg.mode) === 'njo' ? S.cfg.nalg : teamAlg(S.cfg.p[s].team));
function nemGet(s) {
  const C = nC();
  if (!C.nem[s]) C.nem[s] = nemDef(s === 1 && ML(C.mode) === 'njo' ? C.nalg : 'IMPERIUM');
  const c = C.nem[s];
  if (!Array.isArray(c.wp)) c.wp = [];
  if (!Array.isArray(c.tr)) c.tr = [];
  if (!c.mod) c.mod = {};
  if (!NSZ[c.sz]) c.sz = 'M';
  c.alg = nemAlg(s) || (NALG[c.alg] ? c.alg : 'IMPERIUM');
  if (c.pre && (NPRE[c.pre] || {}).alg !== c.alg) c.pre = '';
  return c;
}
function nemOn(s) {
  const C = nC(),
    M = NMIS[nmId()];
  if (ML(C.mode) === 'njo') return s === 0 ? !!(C.nem[0] && C.nem[0].on) : M.set === 'jo' && !!(C.nem[1] && C.nem[1].on);
  if (ML(C.mode) === 'nvs') return M.set === 'no';
  return false;
}
const nemSelUsed = c => c.wp.reduce((a, id) => a + (NWPI[id] ? NWPI[id][8] : 0), 0);
const nemTrMax = c => 1 + Math.max(0, (NSZ[c.sz] || NSZ.M).ws - nemSelUsed(c));
const wrSort = (a, b) => /^Range/.test(b) - /^Range/.test(a) || a.localeCompare(b);
function nemProf(c) {
  const Z = NSZ[c.sz] || NSZ.M,
    al = NALG[c.alg] || NALG.IMPERIUM,
    wp = [],
    has = id => c.wp.includes(id),
    fury = c.tr.includes('fury'),
    ork = c.alg === 'ORK';
  c.wp.forEach(id => {
    const w = NWPI[id];
    if (!w || id === 'twinned' || id === 'paired') return;
    const prs = w[10]
      ? w[10].map(p => [w[1] + ' (' + p[0] + ')', w[2], p[1], p[2], p[3], p[4], p[5]])
      : [[w[1], w[2], w[3], w[4], w[5], w[6], w[7]]];
    prs.forEach(p => {
      let [n, ty, atk, hit, nd, cd, r] = p;
      let rr = r ? r.split(', ') : [];
      if (has('twinned') && c.mod.twinned === id && ty === 'R') {
        if (id === 'burst') atk++;
        else if (!rr.includes('Ceaseless')) rr.push('Ceaseless');
        n = 'Twinned ' + n;
      }
      if (has('paired') && c.mod.paired === id && ty === 'M') {
        atk++;
        n = 'Paired ' + n;
      }
      if (ty === 'R') hit = Math.min(6, hit + (fury ? 1 : 0) + (ork ? 1 : 0));
      if (ty === 'M' && fury) {
        if (rr.includes('Ceaseless')) rr = rr.map(x => (x === 'Ceaseless' ? 'Relentless' : x));
        else if (!rr.includes('Relentless')) rr.push('Ceaseless');
      }
      if (ty === 'M' && ork && !rr.includes('Severe')) rr.push('Severe');
      wp.push([n, ty, atk, hit, nd, cd, rr.sort(wrSort).join(', ')]);
    });
  });
  return { Z, al, wp };
}
function nemErr(c, lab) {
  const Z = NSZ[c.sz] || NSZ.M,
    u = nemSelUsed(c),
    m = nemTrMax(c);
  lab = lab || 'Nemesis';
  if (!c.wp.filter(x => x !== 'twinned' && x !== 'paired').length) return lab + ': Select at least one weapon.';
  if (u > Z.ws) return lab + ': ' + u + ' weapon selections, allowed are ' + Z.ws + '.';
  if (c.wp.includes('twinned') && !(c.mod.twinned && c.wp.includes(c.mod.twinned))) return lab + ': Select which ranged weapon is Twinned.';
  if (c.wp.includes('paired') && !(c.mod.paired && c.wp.includes(c.mod.paired))) return lab + ': Select which melee weapon is Paired.';
  if (!c.tr.length) return lab + ': Select a Nemesis trait.';
  if (c.tr.length > m) return lab + ': No more than ' + m + ' Nemesis trait' + (m > 1 ? 's' : '') + '.';
  return '';
}
function nemOp(c, npo) {
  const P = nemProf(c),
    Z = P.Z;
  const ab = [[P.al[1] + ' (faction)', P.al[2]]].concat(c.tr.map(t => (NTRI[t] ? [NTRI[t][1], NTRI[t][2]] : null)).filter(Boolean));
  return {
    id: uid(),
    name: (c.name || 'Nemesis') + (c.nick ? ' ‘' + c.nick + '’' : ''),
    w: Z.w,
    mw: Z.w,
    apl: npo ? 2 : 5,
    order: 'C',
    st: 'R',
    ca: false,
    inc: false,
    na: 0,
    apu: 0,
    mv: 0,
    tok: {},
    beh: npo ? c.beh : undefined,
    nem: { sz: c.sz, ctl: Z.ctl, tower: true, player: !npo, core: ['xdef', 'bulky', 'tower'], tr: c.tr.slice(), alg: c.alg },
    tpx: { k: 'nem', apl: '– · Control ' + Z.ctl, mv: Z.mv, sv: Z.sv, wp: P.wp, ab },
  };
}
function fixOp(k, x) {
  const f = NFIX[k],
    N = !!f.sz;
  return Object.assign(
    {
      id: uid(),
      name: f.n,
      w: f.w,
      mw: f.w,
      apl: f.apl || 2,
      beh: f.beh,
      order: 'C',
      st: 'R',
      ca: false,
      inc: false,
      na: 0,
      apu: 0,
      mv: 0,
      tok: {},
      fix: k,
      nem: N ? { sz: f.sz, ctl: f.ctl, tower: false, player: false, core: ['xdef', 'bulky'], tr: [] } : undefined,
      tpx: { k: 'fix', apl: N ? '– · Control ' + f.ctl : f.apl, mv: f.mv, sv: f.sv, wp: f.wp, ab: f.ab },
    },
    x || {},
  );
}
/* lo = its loadout (ui/npo-loadouts); without one (older saved games) it has all weapons of the datacard, alt = the other behaviour */
function npoOp(k, alt, name, lo) {
  const d = NPOD[k];
  const o = {
    id: uid(),
    name: name || d[1],
    w: d[5],
    mw: d[5],
    apl: d[2],
    beh: alt && d[8] ? d[8][0] : d[7],
    dc: k,
    order: 'C',
    st: 'R',
    ca: false,
    inc: false,
    tok: {},
    tpx: { k: 'npo', apl: d[2], mv: d[3], sv: d[4], wp: d[9].map(w => w.slice(0, 7)), ab: d[11], opt: d[10] },
  };
  return lo ? nloArm(o, lo) : o;
}
function nBudget() {
  const C = nC(),
    id = nmId(),
    M = NMIS[id];
  if (id === 'amb1') return C.amb1 || 0;
  if (id === 'arc1') return 15;
  return M.pts ? M.pts[nemOn(1) ? nemGet(1).sz : 'N'] : 0;
}
const nPts = () => sum(nC().nnpo.map(n => (NPOD[n.k] ? NPOD[n.k][6] : 0)));
function nThirdName() {
  const G = g(),
    id = (G && G.nm) || nmId();
  return id === 'arc2' ? 'Archivist' : id === 'amb1' ? 'Ambull side' : 'Ambull & Borewyrms';
}
function nTeamName(s) {
  const id = nmId(),
    M = NMIS[id];
  if (s === 1 && njo()) return (id === 'amb1' ? 'Sentries' : 'NPOs') + ' · ' + M.pk + ' ' + M.nr + ' ' + M.n;
  return '';
}

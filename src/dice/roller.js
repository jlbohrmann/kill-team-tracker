/* dice/roller: Dice roller: attack, defence, damage */
/* ================= DICE ROLLER ================= */
const WR = [
  ['acc', 'Accurate', [1, 2], 'sf', 'Retain up to x attack dice as normal successes without rolling.'],
  ['bal', 'Balanced', 0, 'sf', 'Re-roll one attack dice.'],
  ['cea', 'Ceaseless', 0, 'sf', 'Re-roll any of your attack dice results of one result, e.g. all 2s.'],
  ['rel', 'Relentless', 0, 'sf', 'Re-roll any attack dice.'],
  ['leth', 'Lethal', [5, 4, 3], 'sf', 'Successes of x+ are critical.'],
  [
    'dev',
    'Devastating',
    [1, 2, 3, 4],
    'sf',
    'Each retained critical success immediately inflicts x damage. The critical success remains and is resolved as normal later.',
  ],
  ['prc', 'Piercing', [1, 2], 's', 'The defender collects x fewer defence dice.'],
  ['prcc', 'Piercing Crits', [1, 2], 's', 'The defender collects x fewer defence dice if you retain any critical successes.'],
  ['pun', 'Punishing', 0, 'sf', 'If you retain any critical successes, retain one of your fails as a normal success.'],
  ['ren', 'Rending', 0, 'sf', 'If you retain any critical successes, retain one of your normal successes as a critical success.'],
  [
    'sev',
    'Severe',
    0,
    'sf',
    "If you don't retain any critical successes, change one of your normal successes to a critical success. Devastating and Piercing Crits then still take effect, Punishing and Rending don't.",
  ],
  ['sat', 'Saturate', 0, 's', 'The defender cannot retain cover saves.'],
  ['seek', 'Seek', 0, 's', 'Operatives cannot use terrain for cover when the target is selected. The cover save is kept.'],
  ['seekl', 'Seek Light', 0, 's', 'Like Seek, but only for Light terrain.'],
  ['bru', 'Brutal', 0, 'f', 'The enemy can only block with critical successes.'],
  [
    'sho',
    'Shock',
    0,
    'f',
    "The first time you strike with a critical success, also discard one of the opponent's unresolved normal successes (a critical one if there are none).",
  ],
  ['stun', 'Stun', 0, 'sf', "If you retain any critical successes, the target has APL −1 until the end of its next activation."],
  ['hot', 'Hot', 0, 's', 'After using it, roll a D6: if lower than the Hit stat, the shooter suffers 2× the result as damage.'],
  [
    'blast',
    'Blast',
    ['1"', '2"', '3"'],
    's',
    "Then shoot each other operative (friendly ones too) visible to and within x of the primary target, one after the other, whatever its order. They are in cover and obscured if the primary target was.",
  ],
  ['tor', 'Torrent', ['1"', '2"', '3"'], 's', 'Also select any number of other valid targets within x of the primary target, not within control range of friendly operatives. Shoot each separately.'],
  ['heavy', 'Heavy', 0, 's', 'Cannot be used during an activation in which the operative has moved (and vice versa).'],
  ['sil', 'Silent', 0, 's', 'Can shoot even with a Conceal order.'],
  ['lim', 'Limited', [1, 2], 'sf', 'No longer available after x uses per battle.'],
];
const WRK = {};
WR.forEach(r => (WRK[r[0]] = r));
/* the text of a weapon rule with its value instead of the x */
const wrSay = (k, v) => WRK[k][4].replace(/\bx\b/, v);
const defW = h => ({ n: '', atk: 4, hit: h || 3, nd: 3, cd: 4, r: {} });
const defD = () => ({
  mode: 'shoot',
  as: 0,
  aop: '',
  ds: 1,
  dop: '',
  aw: defW(3),
  dw: defW(4),
  sv: 3,
  dW: 10,
  aW: 10,
  cond: { cover: 'none', obs: false, van: 0, tord: 'E', near2: false, vimp: 'extra', assA: 0, assD: 0, injA: false, injD: false, strg: false, ausp: false, smk: '' },
  res: null,
  tap: 'rr',
});
function D() {
  if (!S.dice || !S.dice.cond) S.dice = defD();
  return S.dice;
}
const d6 = () => {
  try {
    const a = new Uint8Array(1);
    do {
      crypto.getRandomValues(a);
    } while (a[0] > 251);
    return (a[0] % 6) + 1;
  } catch (e) {
    return 1 + Math.floor(Math.random() * 6);
  }
};
const tk = s => (s == 1 && pve() ? '_npo' : (S.cfg.p[s] || {}).team || '_');
/* Lethal: the best of all sources counts */
/* a rule can make Torrent of the weapon wider */
const torUp = w => {
  const v = w.r.tor && frRl(w, 'tor');
  return v && parseInt(v) > parseInt(w.r.tor) ? v : 0;
};
/* a rule takes Blast away from the weapon of the attacker (fx noblast) or makes it 1" larger (blast1) */
const blUp = v => (!v || rVal(0, 'noblast') ? 0 : rVal(0, 'blast1') ? parseInt(v) + 1 + '"' : v);
/* a rule takes all weapon rules away from the PSYCHIC melee weapon of the enemy operative (fx norul: Null Rod, Psychic Null ...) */
let norulNow = 0;
function noRules(w) {
  if (norulNow || FRM || !w || !isPsyW(w) || D().mode !== 'fight') return false;
  norulNow = 1; // the conditions of the rules can ask for weapon rules, too
  try {
    return !!rVal(w === D().dw ? 0 : 1, 'norul');
  } finally {
    norulNow = 0;
  }
}
const rl = (w, k) => (noRules(w) ? 0 : k === 'blast' ? blUp(rl0(w, k)) : rl0(w, k));
const rl0 = (w, k) => (k === 'tor' && torUp(w)) || (/^(dev|prc|prcc)$/.test(k) ? Math.max(w.r[k] || 0, +frRl(w, k) || 0, +nRl(w, k) || 0) : 0) || (k === 'leth' ? Math.min(...[w.r.leth, frRl(w, k), nRl(w, k), strgLethal(w) ? 5 : 0].map(x => x || 9)) % 9 : 0) || w.r[k] || frRl(w, k) || nRl(w, k) || (k === 'leth' && strgLethal(w) ? 5 : 0);
const rname = (k, v) => {
  const r = WRK[k];
  return r[1] + (Array.isArray(r[2]) ? ' ' + (k === 'leth' ? v + '+' : typeof r[2][0] === 'string' ? v : v) : '');
};
function effHit(side) {
  const d = D(),
    w = side ? d.dw : d.aw,
    c = d.cond;
  let h = +w.hit || 4;
  const L = [];
  const inj = side ? c.injD : c.injA,
    ig = inj && noInj(side),
    con = contOn(side);
  if (ig) L.push([ig, 'Injury ignored']);
  const no = FRM ? fmN(side, 'nohit') : rName(side, 'nohit');
  if (no) L.push([no, 'Changes of the Hit stat are ignored']);
  if (((inj && !ig) || con) && !no) {
    h++;
    L.push([inj && !ig ? 'Injured' : 'Contagion', 'Hit ' + +w.hit + '+ → ' + Math.min(6, h) + '+']);
    if (inj && !ig && con) L.push(['Contagion', 'Not cumulative with injured']);
  }
  if (!FRM && !no && opLoad(dOp(side))) {
    h++;
    L.push(['Extraction marker', 'Hit 1 worse']);
  }
  if (nReflex(side)) {
    h++;
    L.push(['Lightning Reflexes', 'Hit 1 worse']);
  }
  fmL(side, 'hit').forEach(e => {
    h += e.p.hit;
    L.push([e.n, 'Hit ' + (e.p.hit < 0 ? 'improved' : 'worsened') + ' by 1']);
  });
  if (!no)
    fmL(1 - side, 'fhit').forEach(e => {
      h += e.p.fhit;
      L.push([e.n, 'Hit worsened by ' + e.p.fhit]);
    });
  if (!FRM) hookL('hit', side, dOp(side), w).forEach(x => (h += x[0]));
  if (abGren(side)) {
    h--;
    L.push(['Grenadier', 'Hit improved by 1']);
  }
  if (d.mode === 'fight') {
    const n = +(side ? c.assD : c.assA) || 0;
    if (n && frNoAss(side)) L.push([rName(1 - side, 'noass') || 'Siege Specialist', 'Enemy operatives cannot assist']);
    else if (n) {
      h -= n;
      L.push(['Assist', n + ' friendly operatives: Hit ' + n + ' better']);
    }
  }
  h = Math.max(2, Math.min(6, h));
  return { h, L };
}
function accOf(side) {
  const d = D(),
    w = side ? d.dw : d.aw,
    c = condNow();
  const wa = rl(w, 'acc');
  const va = d.mode === 'shoot' && !side && c.van && c.tord === 'E' ? +c.van : 0,
    na = nAcc(side), // further rules
    all = [wa, va, ...na.map(x => x[1])].filter(Boolean),
    most = Math.max(0, ...all);
  /* several instances can be treated as Accurate 2 */
  return { A: all.length > 1 ? Math.max(2, most) : most, wa, va, na: na.map(x => x[0]) };
}
function cls(v, h, leth) {
  if (v === 1) return 'f';
  if (v === 6) return 'c';
  if (v >= h) return leth && v >= leth ? 'c' : 'n';
  return 'f';
}
/* the rule that ignores one Normal Dmg dice in this attack (fx.ros); another one than Rosarius has its name in fx.rosN */
const rosNm = () => dFx('rosN') || 'Rosarius';
/* Firefight Ploys used in this attack (set by ployFx): trans, curse, sev, sho = 1, ros = [attacker, defender] ignores one Normal Dmg */
const dFx = k => (D().fx || {})[k];
/* Curse of Rot: this 3 of the enemy is no success and cannot be re-rolled */
const cursed = (grp, x) => !!dFx('curse') && grp === (D().mode === 'fight' ? 'b' : 'd') && !x.auto && x.v === 3;
const curseL = n => ['Curse of Rot', n + ' dice with a 3: discarded, ' + n + ' damage'];
/* two or more fails: one is discarded, another becomes a normal success (Purity Seals, Indomitus). rot = fails that are 3s taken by Curse of Rot */
const sealFits = (F, rot) => F > 1 && F > rot;
/* Dice that a rule has changed: kk = what each dice counts as in the end (c, n, f, x = discarded), by = names of the rules that changed it.
   ch(from, to, name, n, free) changes n dice; untouched ones first, free = none that are retained already (Accurate) */
function dieTrack(k, dice, rotten) {
  const kk = k.slice(),
    by = k.map(() => []);
  return {
    kk,
    by,
    set: (i, to, name) => {
      kk[i] = to;
      if (!by[i].includes(name)) by[i].push(name);
    },
    ch(from, to, name, n = 1, free = 0) {
      const w = i => (to === 'x' ? !rotten(dice[i]) : rotten(dice[i])) * 4 + by[i].length * 2 + (dice[i].auto ? 1 : 0);
      kk.map((x, i) => i)
        .filter(i => kk[i] === from && !dice[i].off && !(free && dice[i].auto))
        .sort((a, b) => w(a) - w(b) || a - b)
        .slice(0, n)
        .forEach(i => this.set(i, to, name));
    },
  };
}
function evalAtk(side, dice) {
  const d = D(),
    w = side ? d.dw : d.aw,
    c = d.cond;
  const E = effHit(side),
    h = E.h,
    L = E.L.slice();
  L.push(...frNotes(side), ...nNotes(side));
  const ac = accOf(side);
  if (ac.A)
    L.push([
      'Accurate ' + ac.A,
      (ac.va
        ? 'Vantage ' + (ac.va == 2 ? '≥4"' : '≥2"') + ' better' + (ac.wa ? ' + weapon (max. Accurate 2 combined)' : '')
        : ac.wa || !ac.na.length
          ? 'Weapon rule'
          : '') +
        (ac.na.length ? (ac.wa || ac.va ? ' + ' : '') + ac.na.join(' + ') : '') +
        ': ' +
        ac.A +
        ' dice automatically a normal success',
    ]);
  const only6 = rName(1 - side, 'only6'),
    tilt = eqDice('tilt', 1 - side) || only6,
    lt = tilt ? 0 : rl(w, 'leth'),
    lw = w.r.leth ? '' : strgLethal(w) ? strgOn() : nOn(side, 'crl') ? 'Close-range Lethality' : !side && zealOn() ? 'Zealous Persecution' : '', // where Lethal comes from
    rot = side ? dice.filter(x => cursed('b', x)).length : 0;
  let au = dice.filter(x => x.auto).length; // already retained as normal successes: Rending cannot retain them again
  if (tilt) L.push([only6 || 'Tilting Shields', 'Only results of 6 are critical successes']);
  if (lt) L.push(lw ? [lw, 'Lethal ' + lt + '+: successes of ' + lt + '+ are critical'] : ['Lethal ' + lt + '+', 'Successes of ' + lt + '+ are critical']);
  if (d.mode === 'shoot' && !side && obsNow() && noObs() === 'Auspex') L.push(['Auspex', 'Target cannot be obscured']);
  if (side && d.mode === 'fight' && strgOn()) L.push([strgOn(), 'Resolves first']);
  const no3 = rName(1 - side, 'no3'),
    k = dice.map(x => (x.auto ? 'n' : (side && cursed('b', x)) || (no3 && x.v === 3) ? 'f' : cls(x.v, h, lt)));
  const T = dieTrack(k, dice, x => side && cursed('b', x)),
    acN = ac.wa ? 'Accurate' : ac.va ? 'Vantage' : ac.na[0] || 'Accurate';
  dice.forEach((x, i) => {
    if (x.auto) return T.by[i].push(acN);
    const k0 = cls(x.v, h, 0);
    if (k[i] === k0) return;
    T.by[i].push(k[i] === 'c' ? lw || 'Lethal ' + lt + '+' : side && cursed('b', x) ? 'Curse of Rot' : no3);
  });
  if (no3 && h < 4) L.push([no3, 'Results of 3 are fails']);
  if (rot) L.push(curseL(rot));
  let C = k.filter(x => x === 'c').length,
    N = k.filter(x => x === 'n').length,
    F = k.filter((x, i) => x === 'f' && !dice[i].off).length;
  /* results that Curse of Rot has taken can be the discarded fail, but not the one that becomes a success */
  let rf = rot;
  if (eqDice('seal', side) && sealFits(F, rot)) {
    F -= 2;
    if (rf) rf--;
    N++;
    au++;
    const sn = FRM ? 'Purity Seals' : eqkN('seal', side ? d.ds : d.as);
    T.ch('f', 'x', sn);
    T.ch('f', 'n', sn);
    L.push([sn, '1 fail discarded, another one is a normal success']);
  }
  /* No Kin Left Behind, Idolisation: one fail is retained as a normal success */
  const f2 = rVal(side, 'f2s'); // 2, 3: only with so many fails, and a second one is discarded
  if (f2 && F - rf >= f2) {
    F -= f2 > 1 ? 2 : 1;
    N++;
    au++;
    if (f2 > 1) T.ch('f', 'x', rName(side, 'f2s'));
    T.ch('f', 'n', rName(side, 'f2s'));
    L.push([rName(side, 'f2s'), '1 fail → normal success']);
  } else if (rVal(side, 'f2c') && F > rf && N && C + N > 2) {
    F--;
    N--;
    C++;
    au = Math.min(au, N);
    T.ch('f', 'x', rName(side, 'f2c'));
    T.ch('n', 'c', rName(side, 'f2c'));
    L.push([rName(side, 'f2c'), '1 fail discarded, 1 normal success → critical']);
  }
  /* Wrecka Rampage: so many fails become normal successes */
  const fm = Math.min(+rVal(side, 'f2m') || 0, F - rf);
  if (fm > 0) {
    F -= fm;
    N += fm;
    au += fm;
    T.ch('f', 'n', rName(side, 'f2m'), fm);
    L.push([rName(side, 'f2m'), `${fm} fail${fm > 1 ? 's' : ''} → normal success${fm > 1 ? 'es' : ''}`]);
  }
  if (d.mode === 'shoot' && !side && obsNow() && !noObs()) {
    const t = C + N;
    if (t) {
      const on = c.obs || (dOp(1) || {}).lnd ? 'Obscured' : rName(1, 'obs') || 'Obscured by smoke';
      if (!rVal(0, 'noobd')) T.ch(N ? 'n' : 'c', 'x', on);
      T.ch('c', 'n', on, C);
      L.push([on, (C ? C + ' crit' + (C > 1 ? 's' : '') + ' → normal, ' : '') + (rVal(0, 'noobd') ? 'no success discarded: ' + rName(0, 'noobd') : '1 success discarded')]);
    }
    C = 0;
    N = rVal(0, 'noobd') ? t : Math.max(0, t - 1);
  } else {
    /* n2c = how many: each source adds its own (Grudge tokens). Before Rending and Punishing, which need a critical success, but after Severe */
    const up = () =>
      !tilt &&
      rAll(side, 'n2c').forEach(([n, v]) => {
        const x = Math.min(v, N);
        if (!x) return;
        N -= x;
        C += x;
        T.ch('n', 'c', n, x);
        L.push([n, `${x} normal success${x > 1 ? 'es' : ''} → critical`]);
      });
    if (rl(w, 'sev') && !tilt && C === 0 && N > 0) {
      N--;
      C++;
      T.ch('n', 'c', 'Severe');
      L.push(['Severe', '1 normal success → critical']);
      up();
    } else {
      up();
      /* Severe excludes these two only when it has changed a dice */
      if (rl(w, 'ren') && !tilt && C > 0 && N > au) {
        N--;
        C++;
        T.ch('n', 'c', 'Rending', 1, 1);
        L.push(['Rending', '1 normal success → critical']);
      }
      if (rl(w, 'pun') && C > 0 && F > rf) {
        F--;
        N++;
        T.ch('f', 'n', 'Punishing');
        L.push(['Punishing', '1 fail → normal success']);
      }
    }
  }
  /* what follows from retaining critical successes is settled before the defender changes one of them */
  const crit = C > 0,
    cr0 = C,
    dev = C * rl(w, 'dev');
  if (crit && !side && eqDice('sym', 1)) {
    C--;
    N++;
    T.ch('c', 'n', 'Imperial Cult Symbols');
    L.push(['Imperial Cult Symbols', '1 critical success → normal']);
  }
  /* Sturdy: the critical successes become normal ones, what they have caused stays */
  if (C && !side && d.mode === 'shoot' && rVal(1, 'c2n')) {
    L.push([rName(1, 'c2n'), `${C} critical success${C > 1 ? 'es' : ''} → normal`]);
    T.ch('c', 'n', rName(1, 'c2n'), C);
    N += C;
    C = 0;
  }
  /* Holowave Countermeasures: one success is discarded, not cumulative with being obscured */
  if (!side && d.mode === 'shoot' && rVal(1, 'hol') && !obsHit() && C + N) {
    L.push([rName(1, 'hol'), `1 ${N ? 'normal' : 'critical'} success discarded`]);
    T.ch(N ? 'n' : 'c', 'x', rName(1, 'hol'));
    if (N) N--;
    else C--;
  }
  /* cr0 = critical successes that were retained, whatever became of them */
  return { h, k, kk: T.kk, by: T.by, C, N, F, L, crit, cr0, dev, rot };
}
/* Wreathed: the target is somebody around the operative that shoots, so none of the conditions of a normal shot apply */
const wrthOn = () => D().mode === 'shoot' && (D().aw.x || []).includes('Wreathed');
/* Skytorch: everybody in the torch zone is hit, nobody is selected as the target */
const skyOn = () => D().mode === 'shoot' && (D().aw.x || []).includes('Skytorch');
/* the target counts as obscured in this shot */
const obsHit = () => D().mode === 'shoot' && !!obsNow() && !noObs();
const areaOn = () => wrthOn() || detoOn() || skyOn();
const condNow = () => (areaOn() ? Object.assign({}, D().cond, { cover: 'none', obs: false, van: 0, near2: false, smk: '' }) : (TMH.cond || []).reduce((c, f) => f(c) || c, D().cond));
function defPlan(A) {
  const d = D(),
    c = rvCover(condNow()),
    r = Object.assign({}, d.aw.r, { seekl: rVal(1, 'fsl') || (rVal(0, 'nosl') ? 0 : rl(d.aw, 'seekl')) }),
    sk = rl(d.aw, 'seek'),
    fsl = rVal(1, 'fsl'),
    seek = sk || frDoused(),
    L = [];
  const dd = d.mode === 'shoot' ? rVal(1, 'ddn') || 0 : 0,
    n0 = 3 + nXdef() + dd;
  let n = n0;
  /* smoke: Piercing 2 and Piercing Crits 2 count as 1 */
  const thin = v => (smkOn() === 't' && v === 2 ? 1 : v),
    pc = rl(d.aw, 'prc'),
    pk = rl(d.aw, 'prcc'),
    shl = thin(pc) === 1 && nShield(),
    pr0 = shl ? (A.crit ? Math.max(1, thin(pk)) : 0) : thin(pc) + (A.crit ? thin(pk) : 0),
    sig = pr0 && eqDice('sig', 1) ? 1 : 0,
    np = nXeno() ? 'Xenotech Shielding' : d.mode === 'shoot' ? hook1('noPrc') : '',
    low = pr0 > sig && rVal(1, 'prcm') ? 1 : 0,
    pr = np ? 0 : pr0 - sig - low;
  if (n0 > 3) L.push([dd ? rName(1, 'ddn') : 'Extra Defence', 'Defender collects 1 additional dice']);
  if (thin(pc) < pc || (A.crit && thin(pk) < pk)) L.push(['Smoke Grenade', 'Piercing 2 counts as Piercing 1']);
  if (shl) L.push([rName(1, 'shl') || 'Shield', 'Piercing 1 counts as Piercing Crits 1']);
  if (pr0 && np) L.push([np, 'Piercing is ignored']);
  if (sig) L.push(['Chaos Sigil', pr ? 'Piercing 1 lower' : 'Piercing 1 lower: no effect any more']);
  if (low && !np) L.push([rName(1, 'prcm'), 'Piercing 1 lower' + (pr ? '' : ': no effect any more')]);
  if (pr) {
    n = Math.max(0, n0 - pr);
    L.push([
      'Piercing' + (A.crit && (shl || (pk && !pc)) ? ' Crits' : '') + ' ' + pr,
      'Defender collects ' + n + ' instead of ' + n0 + ' dice',
    ]);
  }
  let covRaw = c.cover !== 'none',
    why = '', // reason why it is not a valid target
    valid = true,
    cs = 0,
    cc = 0;
  if (c.cover !== condNow().cover) L.push(['Tunnel Lurkers', 'On the Tunnel: in cover as if by Light terrain']);
  if (c.cvw) L.push(c.cvw); // a hook cond that takes the cover away says why: [name, text]
  if (covRaw && c.near2) {
    covRaw = false;
    L.push(['No cover', 'Shooter is within 2"']);
  }
  const far = atkFar(),
    vimp = far ? !!atkNow().imp : c.van && c.tord === 'C' && c.cover === 'light' && !(seek || (!rVal(0, 'nosl') && rl(d.aw, 'seekl')));
  if (c.tord === 'C' && covRaw && !far) {
    const ok = seek || (r.seekl && c.cover === 'light') || (c.van && c.cover === 'light');
    if (!ok) {
      valid = false;
      why = 'it has a Conceal order and is in cover';
      L.push(['Not a valid target', 'Conceal order in cover cannot be shot' + (r.blast ? ', except as a further target of Blast' : '')]);
    } else
      L.push([
        seek ? (sk ? 'Seek' : 'Seek (Doused token)') : r.seekl && c.cover === 'light' ? (fsl ? rName(1, 'fsl') : 'Seek Light') : 'Vantage',
        'Conceal target can be selected despite cover, but keeps its cover save',
      ]);
  }
  /* a rule that determines the cover save in another way (hook coverAs = [name, true | false]) */
  const cvo = d.mode === 'shoot' && !far && hook1('coverAs');
  if (cvo) {
    covRaw = cvo[1];
    L.push([cvo[0], covRaw ? 'the target has a cover save' : 'no cover save']);
  }
  if (covRaw) {
    if (rl(d.aw, 'sat') && abCamo()) L.push([rName(1, 'nosat') || 'Camo Cloak', 'Saturate is ignored']);
    if (rl(d.aw, 'sat') && !abCamo()) L.push(['Saturate', 'No cover save']);
    else {
      cs = 1;
      if (vimp) {
        if (c.vimp === 'crit') {
          cs = 0;
          cc = 1;
          L.push(['Vantage bonus', 'Cover save counts as critical']);
        } else {
          cs = 2;
          L.push(['Vantage bonus', '1 additional cover save']);
        }
      }
      const t = Math.min(n, cs + cc);
      if (cc && t < 1) cc = 0;
      cs = Math.min(cs, n - cc);
      if (cs + cc)
        L.push([
          'Cover (' + (c.cover === 'light' ? 'Light' : 'Heavy') + ')',
          cs + cc + ' defence dice automatically ' + (cc ? 'as a critical save' : 'as a normal save') + ' retained',
        ]);
    }
  }
  {
    const cb = !far && (abCherub() || nHide());
    if (cb) {
      valid = false;
      why = cb[0] + '. ' + cb[1];
      L.push(cb);
    }
  }
  {
    const st = frStealth(cs, cc, n, vimp);
    if (st) {
      cs = st.cs;
      cc = st.cc;
      L.push(st.l);
    }
  }
  /* nc1: only as long as there is no cover save */
  const ownN = nOn(1, 'doi') ? NALG.IMPERIUM[1] : cs + cc === 0 ? rName(1, 'nc1') : '',
    own0 = n - cs - cc > 0 && ownN ? 1 : 0,
    /* as1: one more dice is retained without rolling it, in addition to a cover save (1 normal, 2 critical) */
    a1 = n - cs - cc - own0 > 0 ? rVal(1, 'as1') : 0,
    own1 = a1 === 1 ? Math.min(rVal(1, 'asn') || 1, n - cs - cc - own0) : 0,
    own = own0 + own1,
    ownC = a1 > 1 ? 1 : 0;
  if (own0) L.push([ownN, '1 defence dice is a normal success without rolling']);
  if (a1) L.push([rName(1, 'as1'), `${own1 > 1 ? own1 + ' defence dice are normal successes' : `1 defence dice is a ${ownC ? 'critical' : 'normal'} success`} without rolling`]);
  return { n, cs, cc, own, ownC, ownN: own0 ? ownN : '', own1: a1 ? rName(1, 'as1') : '', ownX: Math.max(0, own1 - 1), roll: Math.max(0, n - cs - cc - own - ownC), L, valid, why, vimp, pr };
}
/* weapons with Soulstrike: a save has to be equal to or less than the APL stat of the target (4 without one), 1 is critical, 6 always fails */
function soulApl() {
  if (!((D().aw || {}).x || []).includes('Soulstrike')) return 0;
  const o = dOp(1);
  return !o || !g() ? 2 : o.nem || !o.apl ? 4 : aplOf(D().ds, o);
}
const svLab = () => {
  const n = Math.min(5, soulApl());
  return n ? `Soulstrike: saved with ${n > 1 ? `1 to ${n}` : 'a 1'}` : `Save ${D().sv}+`;
};
function clsSave(v, sv, c5) {
  const sl = soulApl();
  if (sl) return v === 1 ? 'c' : v === 6 || v > sl ? 'f' : 'n';
  if (v === 1) return 'f';
  if (v === 6) return 'c';
  if (v >= sv) return c5 && v >= 5 ? 'c' : 'n';
  return 'f';
}
/* the result that ignores a dice: 6, or a lower one (fx.igT) */
const igT = side => rVal(side, 'igT') || 6;
function resolveShot(A, ds, P) {
  const d = D(),
    O = dOpt(1),
    E = effDmg('aw', 1);
  const nd = E.nd,
    cd = E.cd;
  const c5 = O.dcrit5 || autoCrit5();
  const sv = abSv();
  const rot = ds.filter(x => cursed('d', x)).length,
    k = ds.map(x => (cursed('d', x) ? 'f' : clsSave(x.v, sv, c5))),
    tr = dFx('trans') || rVal(1, 'd2c') ? k.indexOf('n') : -1,
    ind = indomOn() && sealFits(k.filter(x => x === 'f').length, rot) ? 1 : 0;
  const k0 = k.slice(),
    T = dieTrack(k, ds, x => cursed('d', x));
  ds.forEach((x, i) => {
    const o = clsSave(x.v, sv, '');
    if (cursed('d', x)) o !== 'f' && T.by[i].push('Curse of Rot');
    else if (o !== k[i] && k[i] === 'c') T.by[i].push(typeof c5 === 'string' ? c5 : 'Critical on 5+');
  });
  if (tr >= 0) {
    k[tr] = 'c';
    T.set(tr, 'c', typeof dFx('trans') === 'string' ? dFx('trans') : dFx('trans') ? 'Transhuman Physiology' : rName(1, 'd2c'));
  }
  if (ind) {
    T.ch('f', 'x', 'Indomitus');
    T.ch('f', 'n', 'Indomitus');
  }
  /* Fickle Fates: with a critical save one fail becomes a normal one */
  const f2 = rVal(1, 'f2n') && k.filter(x => x === 'f').length > rot && k.filter(x => x === 'c').length + P.cc > 0 ? 1 : 0;
  /* Wrought Defence: with no more than one rolled success one fail becomes a normal one */
  const w1 = rVal(1, 'f1n') && k.filter(x => x !== 'f').length < 2 && k.filter(x => x === 'f').length - ind > rot ? 1 : 0;
  /* one result of 3 counts as a normal save */
  const n3f = ds.filter((x, i) => k[i] === 'f' && !cursed('d', x)).map(x => x.v),
    n3l = rAll(1, 'n3') // each source its own dice; those that need a certain result come first
      .sort((x, y) => (x[1] === 'any') - (y[1] === 'any'))
      .filter(([n, v]) => {
        const i = v === 'any' ? (n3f.length ? 0 : -1) : n3f.indexOf(v > 1 ? v : 3);
        if (i >= 0) {
          const j = ds.findIndex((x, q) => T.kk[q] === 'f' && !cursed('d', x) && x.v === n3f[i]);
          if (j >= 0) T.set(j, 'n', n);
        }
        return i >= 0 && n3f.splice(i, 1);
      }),
    n3 = n3l.length;
  let CS = k.filter(x => x === 'c').length + P.cc + (P.ownC || 0),
    NS = k.filter(x => x === 'n').length + P.cs + P.own + ind + f2 + w1 + n3;
  /* one save blocks more: a normal one like a critical one, a critical one twice */
  if (f2) T.ch('f', 'n', rName(1, 'f2n'));
  if (w1) T.ch('f', 'n', rName(1, 'f1n'));
  if (rVal(1, 'blk1')) {
    if (!CS) T.ch('n', 'c', rName(1, 'blk1'));
    CS ? CS++ : NS && (NS--, CS++);
  }
  /* Domino Field: one rolled save blocks all attack successes with the same result (fx.domi) */
  let dom = '';
  if (dFx('domi') && d.res && d.res.a) {
    const h = effHit(0).h,
      l = rl(d.aw, 'leth'),
      O1 = ds
        .map((x, i) => ({ k: k[i], v: x.v }))
        .filter(x => x.k !== 'f')
        .map(x => {
          const m = d.res.a.filter(y => !y.auto && !y.off && y.v === x.v).map(y => cls(y.v, h, l)),
            c = m.filter(y => y === 'c').length,
            n = m.filter(y => y === 'n').length;
          return Object.assign(x, { c, n, w: c * cd + n * nd });
        })
        .sort((x, y) => y.w - x.w)[0];
    if (O1 && O1.w) {
      A = Object.assign({}, A, { C: Math.max(0, A.C - O1.c), N: Math.max(0, A.N - O1.n) });
      O1.k === 'c' && CS ? CS-- : NS--;
      dom = `Domino Field: a save with a ${O1.v} blocks all attack dice with this result (${O1.c + O1.n})`;
    } else dom = 'Domino Field: no matching results';
  }
  /* the defender blocks so that it can expect as little damage as possible: dr = damage lowered by a D6 later, ig = one normal dice is ignored,
     shd = one dice of any kind is ignored (Shielded).
     With the same damage it blocks the critical successes, because some of them do more than damage (Blaze) */
  const dr = drRule(1),
    avg = (v, c) => (drOn(dr, v, c) ? v - (7 - dr[2]) / 6 : v),
    igs = [O.ih && !(dOp(1) || {}).ihU && abIh(1), (dFx('ros') || [])[1] && rosNm()].filter(Boolean),
    ig = igs.length,
    shd = nOn(1, 'shd'),
    most = (c, n) => Math.max(c ? avg(cd, 1) : 0, n ? avg(nd) : 0);
  let best = null;
  for (let a = 0; a <= Math.min(CS, A.C); a++)
    for (let b = 0; b <= Math.floor(NS / 2) && a + b <= A.C; b++) {
      const remC = A.C - a - b;
      const blkN = CS - a + (NS - 2 * b);
      const remN = Math.max(0, A.N - blkN);
      const dm = remC * avg(cd, 1) + Math.max(0, remN - ig) * avg(nd) - (shd ? most(remC, remN) : 0),
        less = best ? best.dm - dm : 1;
      if (less > 1e-9 || (less > -1e-9 && remC < best.remC)) best = { a, b, remC, remN, dm };
    }
  /* Drag: thr = successes that got through [critical, normal], out = the ones the attacker discards */
  const thr = [best.remC, best.remN],
    out = dragOn() && d.res && d.res.dc ? d.res.dc.map((n, i) => Math.min(n, thr[i])) : [0, 0];
  best.remC -= out[0];
  best.remN -= out[1];
  /* Implant (Tac Op of 2024): one success that got through implants the target instead of inflicting damage */
  const im = d.res && d.res.im && best.remC + best.remN ? (d.res.im === 'c' ? (best.remC ? 'c' : 'n') : best.remN ? 'n' : 'c') : '';
  if (im) best[im === 'c' ? 'remC' : 'remN']--;
  const L = [];
  if (dom) L.push(dom);
  if (tr >= 0) L.push((typeof dFx('trans') === 'string' ? dFx('trans') : dFx('trans') ? 'Transhuman Physiology' : rName(1, 'd2c')) + ': one normal save counts as critical');
  if (w1) L.push(rName(1, 'f1n') + ': one fail counts as a normal save');
  n3l.forEach(([n, v]) => L.push(n + `: ${v === 'any' ? 'one fail' : 'one result of ' + (v > 1 ? v : 3)} counts as a normal save`));
  if (f2) L.push(rName(1, 'f2n') + ': one fail counts as a normal save');
  if (rot) L.push(curseL(rot).join(': '));
  if (best.a) L.push(best.a + ' critical save' + (best.a > 1 ? 's' : '') + ' blocks ' + best.a + ' crit');
  if (CS - best.a > 0 && A.N) L.push(Math.min(CS - best.a, A.N) + ' critical save blocks normal successes');
  if (best.b) L.push(2 * best.b + ' normal saves block ' + best.b + ' crit');
  const nn = Math.min(NS - 2 * best.b, Math.max(0, A.N - (CS - best.a)));
  if (nn > 0) L.push(nn > 1 ? nn + ' normal saves block ' + nn + ' normal successes' : '1 normal save blocks 1 normal success');
  if (out[0] + out[1]) L.push(`Drag: ${[[out[0], 'critical'], [out[1], 'normal']].filter(x => x[0]).map(([n, k]) => n + ' ' + k).join(' and ')} success${out[0] + out[1] > 1 ? 'es' : ''} discarded`);
  if (im) L.push(`Implant: one ${im === 'c' ? 'critical' : 'normal'} success implants the target and inflicts no damage`);
  const gone = Math.min(ig, best.remN),
    ih = gone && igs[0] !== rosNm() ? 1 : 0;
  igs.slice(0, gone).forEach(n => L.push(n + ': one Normal Dmg attack dice ignored'));
  /* Shielded takes the dice with the most damage: noC critical, noN normal */
  const noC = shd && best.remC && avg(cd, 1) === most(best.remC, best.remN) ? 1 : 0,
    noN = shd && !noC && best.remN ? 1 : 0;
  if (noC + noN) L.push(`Shielded: the damage of one ${noC ? 'critical' : 'normal'} success is ignored`);
  /* one Normal Dmg dice is ignored on a 5+ (Aerial Agility): a D6 for each dice, no more than one is ignored */
  const dg = nd > 0 ? hook1('dodge') : '',
    dgr = dg ? ((d.res && d.res.dr) || []).slice(20, 20 + Math.max(0, best.remN - gone - noN)) : [],
    dgo = dgr.some(r => r > 4) ? 1 : 0;
  if (dgr.length) L.push(`${dg}: D6 ${dgr.join(', ')}, ${dgo ? 'one Normal Dmg attack dice ignored' : 'no effect'}`);
  let inst = [...Array(best.remC - noC)].map(() => cd).concat([...Array(best.remN - gone - noN - dgo)].map(() => nd));
  const DR = [];
  if (dr) {
    const rr = (d.res && d.res.dr) || [];
    inst = inst.map((v, i) => {
      if (!drOn(dr, v, i < best.remC - noC)) return v;
      const r = rr[i] || 1;
      DR.push([v, r]);
      return r >= dr[2] ? v - 1 : v;
    });
  }
  /* Saintly Relics: a D6 (or more) for each dice, a 6 ignores its damage, no more than one */
  const g6 = rVal(1, 'ign6');
  let ig6 = 0;
  if (g6) {
    const dd = (d.res && d.res.dr) || [];
    inst = inst.map((v, i) => {
      if (ig6 || !v || !dd.slice(8 + i * g6, 8 + (i + 1) * g6).some(x => x >= igT(1))) return v;
      ig6 = 1;
      L.push(`${rName(1, 'ign6')}: a success on ${igT(1)}+, the ${v} damage of one attack dice is ignored`);
      return 0;
    });
    if (!ig6 && inst.some(Boolean)) L.push(`${rName(1, 'ign6')}: no result of ${igT(1)} or more, no effect`);
  }
  /* All Is Dust, Arcane Robes, Shield Flare: one dice inflicts 1 damage, Normal instead of Critical Dmg, or nothing */
  const ct = rCut(1),
    cn = best.remC - noC,
    ci = !ct ? -1 : ct[1] === 'c' ? (cn > 0 && cd > nd ? 0 : -1) : inst.findIndex((v, i) => i >= cn && v === Math.max(0, ...inst.slice(cn)) && v > (ct[1] === 'z' ? 0 : 1));
  if (ci >= 0) {
    const v = ct[1] === 'c' ? Math.min(inst[ci], nd) : ct[1] === 'z' ? 0 : 1;
    L.push(v ? `${ct[0]}: one attack dice inflicts ${v} instead of ${inst[ci]} damage` : `${ct[0]}: the ${inst[ci]} damage of one attack dice is ignored`);
    inst[ci] = v;
  }
  /* Boons of Damnation: one dice that inflicts 3 or more damage inflicts less */
  const bn = !FRM && rBoon(1),
    bi = bn ? inst.indexOf(Math.max(...inst)) : -1;
  if (bi >= 0 && inst[bi] > 2) {
    L.push(`${bn[0]}: ${Math.min(inst[bi], bn[1])} damage of one attack dice is ignored`);
    inst[bi] = Math.max(0, inst[bi] - bn[1]);
  }
  /* Tough Survivalists: one dice is halved (the one with the most damage);   Secure Salvage: one dice inflicts 1 less */
  const mx = inst.indexOf(Math.max(...inst));
  if (rVal(1, 'hf1') && inst[mx] > 2) {
    const v = Math.max(2, Math.ceil(inst[mx] / 2));
    L.push(`${rName(1, 'hf1')}: one attack dice inflicts ${v} instead of ${inst[mx]} damage`);
    inst[mx] = v;
  }
  /* the first Normal Dmg dice of at least this much inflicts 1 less */
  const nx = rVal(1, 'l1') ? inst.findIndex((v, i) => i >= best.remC - noC && v > 0 && v >= rVal(1, 'l1')) : -1;
  if (nx >= 0) {
    L.push(rName(1, 'l1') + ': one normal success inflicts 1 less damage');
    inst[nx]--;
  }
  const l1i = inst.findIndex(v => v > 0);
  if (rVal(1, 'ls1') && l1i >= 0) {
    L.push(rName(1, 'ls1') + ': one success inflicts 1 less damage');
    inst[l1i]--;
  }
  /* the damage of Devastating cannot be reduced (official FAQ) */
  const dv = nullHit() ? 0 : A.dev;
  let dmg = dv + sum(inst) + (best.remC ? +dFx('over') || 0 : 0);
  const raw = dmg;
  dmg += rot;
  if (O.cap8 && dmg > 8) dmg = 8;
  if (ind) L.unshift('Indomitus: 1 fail discarded, another one is a normal save');
  if (O.dcrit5) L.unshift('Defence: critical save on 5+');
  else if (c5) L.unshift(`${c5 === 'Hardy' ? 'Hardy (Chapter Tactic)' : c5}: critical save on 5+`);
  if (sv < (+d.sv || 4)) L.unshift((nArm() ? 'Armoured' : dkTakeCover() ? 'Take Cover' : rName(1, 'sv') || 'Conversion Field') + ': Save ' + sv + '+');
  return { k, kk: T.kk, by: T.by, CS, NS, best, thr, L, dmg, rot, E, DR, dr, raw: raw + rot, ih, ig6, sh: noC + noN, hitC: best.remC - noC, hitN: nd ? inst.length - (best.remC - noC) : 0, cap: O.cap8 && raw + rot > 8 };
}
/* the weapon cannot inflict any damage on the target (PSYCHIC ranged weapons), Devastating included */
function nullHit() {
  return !FRM && D().mode === 'shoot' && rAll(1, 'less').some(([, v]) => v[1] >= 99);
}
function opsOpt(s, cur) {
  const G = g();
  if (!G) return '';
  return `<select data-df="${s === 'd' ? 'dop' : 'aop'}" aria-label="Operative"><option value="">No operative selected</option>${G.ops[
    s === 'd' ? D().ds : D().as
  ]
    .filter(o => !o.inc || isLast(o))
    .map(o => `<option value="${o.id}" ${cur == o.id ? 'selected' : ''}>${esc(o.name)} (${o.w}/${o.mw} W)</option>`)
    .join('')}</select>`;
}
function sideOpt(key, cur) {
  return `<select data-df="${key}" data-num="1" aria-label="Side">${[0, 1, 2].filter(s => s < 2 || (g() && (g().ops[2] || []).length)).map(s => `<option value="${s}" ${cur == s ? 'selected' : ''}>${esc(pname(s))}</option>`).join('')}</select>`;
}
function weapHtml(p, side) {
  const d = D(),
    w = d[p],
    m = d.mode === 'shoot' ? 's' : 'f';
  const sv = (LIB[tk(side ? d.ds : d.as)] || {}).weapons || [];
  const rules = WR.filter(r => r[3].includes(m)).filter(r => !(side && m === 's'));
  return `<div class="fg4"><label class="f">Weapon<input data-dfi="${p}.n" value="${esc(w.n)}" placeholder="e.g. Boltgun"></label>
 <label class="f">Atk<input type="number" min="1" max="12" data-df="${p}.atk" value="${w.atk}"></label><label class="f">Hit<select data-df="${p}.hit" data-num="1">${[2, 3, 4, 5, 6].map(v => `<option value="${v}" ${w.hit == v ? 'selected' : ''}>${v}+</option>`).join('')}</select></label>
 <label class="f">Dmg<input type="number" min="0" max="12" data-df="${p}.nd" value="${w.nd}"></label><label class="f">Crit<input type="number" min="0" max="12" data-df="${p}.cd" value="${w.cd}"></label></div>
 <div class="row" style="margin:6px 0">${sv.length ? `<select data-df="${p}.load" aria-label="Saved weapon" style="width:auto;flex:1"><option value="">Load saved weapon…</option>${sv.map((x, i) => `<option value="${i}">${esc(x.n)}</option>`).join('')}</select>` : ''}<button data-a="d-save" data-w="${p}" data-s="${side ? d.ds : d.as}" ${w.n ? '' : 'disabled'} style="min-height:38px;padding:4px 10px;font-size:14px">Remember weapon</button></div>
 <div class="wr">${rules
   .map(r => {
     const v = w.r[r[0]];
     return `<button data-a="d-rule" data-w="${p}" data-k="${r[0]}" class="${v ? 'on' : ''}" title="${esc(r[4])}">${esc(v ? rname(r[0], v) : r[1] + (Array.isArray(r[2]) ? ' x' : ''))}</button>`;
   })
   .join('')}${ib('wrs', 'Explain all weapon rules')}</div>`;
}
/* a stored weapon is picked above; its values are folded away and only needed to change them. Own weapons: always open */
function weapFold(p, side) {
  const w = p === 'dw' ? 'dw' : 'aw',
    k = 'dv-' + p;
  const n = D()[p].n;
  return (n ? findWp(w, n) : tplOf(side ? D().ds : D().as, dOp(side)) && wpPick(side).includes('d-wp'))
    ? `<details class="sm fold" data-k="${k}" ${OPEN.has(k) ? 'open' : ''}><summary>Change weapon values</summary>${weapHtml(p, side)}</details>`
    : weapHtml(p, side);
}
const torZero = w => w.r.tor === '0"';
function activeRules(p) {
  const d = D(),
    w = d[p],
    m = d.mode === 'shoot' ? 's' : 'f';
  const a = Object.keys(w.r).filter(k => w.r[k] && WRK[k] && WRK[k][3].includes(m));
  return a.length ? `<ul class="sm rl">${a.map(k => `<li><b>${esc(rname(k, w.r[k]))}:</b> ${esc(torZero(w) && k === 'tor' ? 'No secondary targets. It still counts as a Torrent weapon for other rules.' : wrSay(k, w.r[k]))}</li>`).join('')}</ul>` : '';
}
/* A dice that a rule has changed shows what it counts as now, a small sign for what it was, and the name of the rule below (Herbert, 1 Jan 2027).
   was, now: c critical, n normal, f fail, x discarded. Also used by the example missions (KT_UI.dieBox) */
const DIEK = { c: 'critical success', n: 'normal success', f: 'fail', x: 'discarded' };
const dieBox = (h, was, now, by) =>
  by.length
    ? `<span class="dbx" title="${esc(was === now ? by.join(', ') : `${by.join(', ')}: ${DIEK[was]} → ${DIEK[now]}`)}">${h}${was === now ? '' : `<i class="dwas ${was}" aria-label="was a ${DIEK[was]}">${now === 'x' || (now === 'n' && was === 'c') || (now === 'f' && was !== 'f') ? '↓' : '↑'}</i>`}<small>${by.map(esc).join('<br>')}</small></span>`
    : h;
/* the dice of an attack or defence: E = { k, kk, by } of evalAtk or resolveShot; k0 = what the dice would be without the rule */
const diceRow = (ds, E, grp, k0) => ds.map((x, i) => dieBox(dieHtml(x, E.kk[i], grp, i), k0(x), E.kk[i], E.by[i])).join('');
function dieHtml(x, k, grp, i) {
  const lab = x.auto ? 'A' : x.v,
    q = D().tap !== 'set' && rrSel(grp),
    can = !x.auto && (D().tap === 'set' ? atkOpenGrp(grp) && !(D().res.f && grp !== 'd') : rrRules(grp).some(r => rrFits(grp, r, x)));
  return `<button class="die ${k}${can ? '' : ' norr'}${x.auto ? ' auto' : ''}${x.off ? ' off' : ''}${x.rr ? ' rr' : ''}${x.v0 != null ? ' man' : ''}${q && q.i.includes(i) ? ' sel' : ''}${x.fresh ? ' roll' : ''}" data-a="d-die" data-g="${grp}" data-i="${i}" aria-label="Dice ${lab}${x.v0 != null ? ', changed by hand, rolled ' + x.v0 : ''}" title="${can ? (D().tap === 'set' ? 'Change value' : 'Re-roll: choose a rule') : x.off ? 'Discarded' : x.rr ? 'Already re-rolled' : 'No re-roll available'}" ${can ? '' : 'disabled'}>${lab}</button>`;
}
/* dice whose value was changed by hand (v0 = the value before): a pencil on the dice, a line below them and one in the log */
const manDice = grp => ((D().res || {})[grp] || []).filter(x => x.v0 != null).map(x => x.v0 + ' → ' + x.v).join(', ');
const manHtml = grp => (manDice(grp) ? `<p class="hint mann"><span aria-hidden="true">✎</span> Changed by hand: ${manDice(grp)}</p>` : '');
function manLog() {
  const L = [['a', 'attack'], ['b', 'defender'], ['d', 'defence']].filter(([k]) => manDice(k)).map(([k, n]) => n + ' ' + manDice(k));
  if (L.length) log('Dice changed by hand: ' + L.join('; '));
}
function effList(L) {
  return L.length
    ? `<ul class="eff">${L.map(([a, b]) => `<li>${srcB(srcOf(a))}<span><b>${esc(a)}</b> ${esc(b)}</span></li>`).join('')}</ul>`
    : '<p class="hint">No modifiers.</p>';
}
/* the question about cover in a guided attack: nothing is preselected, the dice wait for the answer (cond.cq = answered, also by the map) */
const cvDue = () => {
  const c = D().cond;
  return !(c.cq || c.cover !== 'none' || c.near2);
};
const cvHtml = () => {
  const c = D().cond;
  return `<h4 class="ask">Is the target in cover?</h4><div class="acts wide cvq${cvDue() ? ' need' : ''}" role="group">${[
    ['none', 'No cover', ''],
    ['light', 'Light terrain', ''],
    ['heavy', 'Heavy terrain', ''],
  ]
    .map(([v, n]) => {
      const on = !cvDue() && (c.near2 ? 'none' : c.cover) === v;
      return `<button data-a="at-cv" data-v="${v}" class="${on ? 'sel' : ''}" aria-pressed="${on}">${n}</button>`;
    })
    .join('')}</div>`;
};
/* cover, Vantage, obscured: what the tracker cannot see on the table */
function condHtml() {
  const d = D(),
    c = d.cond;
  if (areaOn()) return `<div class="pbox" style="--c:var(--mut)"><h3>Conditions</h3><p class="sm">Nobody is in cover or obscured, and a Conceal order does not protect.</p>${strgHtml()}</div>`;
  const van = `<label class="f">Shooter on Vantage<select data-df="cond.van" data-num="1"><option value="0" ${!c.van ? 'selected' : ''}>No</option><option value="1" ${c.van == 1 ? 'selected' : ''}>≥2" higher than target</option><option value="2" ${c.van == 2 ? 'selected' : ''}>≥4" higher than target</option></select></label>`,
    imp = `<label class="f" style="margin-top:8px">Defender's Vantage bonus<select data-df="cond.vimp"><option value="extra" ${c.vimp === 'extra' ? 'selected' : ''}>1 additional cover save</option><option value="crit" ${c.vimp === 'crit' ? 'selected' : ''}>Cover save as critical</option></select></label>`;
  if (atkFar()) {
    const cov = c.cover !== 'none' && !c.near2;
    return `<div class="pbox" style="--c:var(--mut)"><h3>Conditions</h3><p class="sm">As for the primary target: <b>${cov ? 'in cover (' + (c.cover === 'light' ? 'Light' : 'Heavy') + ' terrain)' : 'not in cover'}, ${obsNow() && !noObs() ? 'obscured' : 'not obscured'}</b>.${c.tord === 'C' && cov ? ' Its Conceal order does not protect it.' : ''}</p>${c.tord === 'E' ? van : ''}${cov && atkNow().imp ? imp : ''}${strgHtml()}</div>`;
  }
  const ask = !!atkNow() && !FRM; // guided attack: a question of its own
  return `<div class="pbox" style="--c:var(--mut)"><h3>Conditions</h3>${mShotHtml()}${ask ? cvHtml() : ''}<div class="fg">${
    ask
      ? ''
      : `<label class="f">Target's cover<select data-df="cond.cover"><option value="none" ${c.cover === 'none' ? 'selected' : ''}>None</option><option value="light" ${c.cover === 'light' ? 'selected' : ''}>Light terrain</option><option value="heavy" ${c.cover === 'heavy' ? 'selected' : ''}>Heavy terrain</option></select></label>`
  }
  ${van}</div>
  <div class="row" style="margin-top:8px"><label class="ckl"><input type="checkbox" data-df="cond.obs" ${c.obs ? 'checked' : ''}> Target obscured (intervening Heavy terrain more than 1" from both)</label><label class="ckl"><input type="checkbox" data-df="cond.near2" ${c.near2 ? 'checked' : ''}> Shooter within 2" of the target (no cover)</label></div>${(dOp(1) || {}).lnd ? '<p class="hint">Obscured after landing: the tracker counts it.</p>' : ''}${smkCond()}${auspHtml()}
  ${c.obs && c.cover && c.cover !== 'none' ? '<p class="hint">Cover and obscuring from <b>the same</b> terrain feature don\'t combine: the defender chooses one of the two when the target is determined. If they come from different terrain features, both apply.</p>' : ''}
  ${c.van && c.tord === 'C' && c.cover === 'light' && !(d.aw.r.seek || d.aw.r.seekl) ? imp : ''}${strgHtml()}</div>`;
}
const assHtml = (k, n) =>
  `<label class="ckl">Assisting ${n ? esc(n) + ' ' : ''}<input type="number" min="0" max="3" data-df="cond.ass${k}" value="${D().cond['ass' + k]}" style="width:64px"></label>`;
/* the numbers of the next roll in one line */
function pvHtml() {
  const d = D(),
    shoot = d.mode === 'shoot';
  const pa = effHit(0),
    acA = accOf(0);
  let pv = [
    `Hit ${pa.h}+`,
    acA.A ? `${acA.A} auto` : '',
    `${Math.max(0, atkOf('aw') - acA.A)} dice`,
    rl(d.aw, 'leth') ? `Critical on ${rl(d.aw, 'leth')}+` : 'Critical on 6',
  ];
  if (shoot) {
    const P = defPlan({ crit: true });
    const P0 = defPlan({ crit: false });
    pv.push(
      `Defence ${P0.n === P.n ? P0.n : P.n + '–' + P0.n} dice`,
      `${svLab()}`,
      P0.cs + P0.cc ? `Cover saves: ${P0.cs + P0.cc}` : 'no cover save',
    );
    if (!P0.valid) pv.unshift('⚠ not a valid target');
  } else {
    const pd = effHit(1);
    pv.push(`Defender Hit ${pd.h}+`, `${d.dw.atk} dice`);
  }
  return `<div class="pv">${pv
    .filter(Boolean)
    .map(x => `<span class="chip${x.startsWith('⚠') ? ' warn' : ''}">${esc(x)}</span>`)
    .join('')}</div>`;
}
function renderDice() {
  const el = $('p-dice'),
    qk = () =>
      `<div class="row" style="margin-top:12px"><span class="sm mut">Quick roll:</span>${['D3', '2D3', 'D6', '2D6', 'D3+3'].map(x => rollBtn(x)).join('')}${D().q ? `<b class="sm">${esc(D().q)}</b>` : ''}</div>`;
  if (freeIs()) {
    el.innerHTML = freeSw() + freeDiceHtml() + qk();
    return;
  }
  if (atkNow()) {
    el.innerHTML = `${freeSw()}<div class="box"><p>An attack is being resolved in the activation, step by step.</p><p class="hint">To roll freely here instead, tap "Resolve by hand" there.</p></div>${qk()}`;
    return;
  }
  syncDice();
  const d = D(),
    c = d.cond,
    G = g();
  const shoot = d.mode === 'shoot';
  let h = `${freeSw()}<div class="row" style="justify-content:space-between"><div class="seg"><button data-a="d-mode" data-v="shoot" class="${shoot ? 'on' : ''}">Shooting</button><button data-a="d-mode" data-v="fight" class="${!shoot ? 'on' : ''}">Melee</button></div>${G ? '<span class="hint">Operatives from the current game can be selected</span>' : ''}</div>`;
  h += `<div class="pbox" style="--c:${col(d.as)};margin-top:10px"><h3>Attacker</h3><div class="fg">${sideOpt('as', d.as)}${G ? opsOpt('a', d.aop) : ''}</div>${wpPick(0)}${weapFold('aw', 0)}${activeRules('aw')}${xRules(d.aw)}${!shoot ? optHtml(0) : frOptHtml(0)}
  <div class="row" style="margin-top:6px">${injHtml(0)}${!shoot ? `${assHtml('A')}<label class="ckl">Wounds <input type="number" min="1" max="40" data-df="aW" value="${d.aW}" ${dOp(0) ? 'disabled' : ''} style="width:70px"></label>` : ''}</div></div>`;
  h += `<div class="pbox" style="--c:${col(d.ds)}"><h3>${shoot ? 'Target' : 'Defender'}</h3><div class="fg">${sideOpt('ds', d.ds)}${G ? opsOpt('d', d.dop) : ''}</div>
  <div class="fg" style="margin-top:8px">${shoot ? `<label class="f">Save<select data-df="sv" data-num="1">${[2, 3, 4, 5, 6].map(v => `<option value="${v}" ${d.sv == v ? 'selected' : ''}>${v}+</option>`).join('')}</select></label>` : ''}<label class="f">Wounds<input type="number" min="1" max="40" data-df="dW" value="${d.dW}" ${dOp(1) ? 'disabled' : ''}></label>${shoot ? `<label class="f">Order<select data-df="cond.tord" ${dOp(1) ? 'disabled title="Order of the selected operative"' : ''}><option value="E" ${c.tord === 'E' ? 'selected' : ''}>Engage</option><option value="C" ${c.tord === 'C' ? 'selected' : ''}>Conceal</option></select></label>` : ''}</div>
  ${optHtml(1)}${!shoot ? wpPick(1) + weapFold('dw', 1) + activeRules('dw') + xRules(d.dw) + `<div class="row" style="margin-top:6px">${injHtml(1)}${assHtml('D')}</div>` + strgHtml() : ''}</div>`;
  if (shoot) h += condHtml();
  h += stratDice(d, shoot);
  h += nDiceHtml();
  h += pvHtml() + afBox();
  h += `<div class="row" style="margin:10px 0"><button class="pri big" data-a="d-roll">🎲 Roll</button>${d.res ? '<button class="big" data-a="d-clear">Reset</button>' : ''}</div>`;
  if (d.res) h += shoot ? shotRes() : fightRes();
  if (G && G.step !== 'fire') h += abPendHtml();
  h += qk();
  el.innerHTML = h;
  diceSeen();
}
/* dice roll in only once */
function diceSeen() {
  const R = D().res;
  R && ['a', 'd', 'b'].forEach(k => (R[k] || []).forEach(x => delete x.fresh));
}
function tapBar() {
  const d = D();
  return `<div class="row sm" style="margin:6px 0"><span class="mut">Tap dice:</span><div class="seg"><button data-a="d-tap" data-v="rr" class="${d.tap === 'rr' ? 'on' : ''}">re-roll</button><button data-a="d-tap" data-v="set" class="${d.tap === 'set' ? 'on' : ''}">change value</button></div><span class="hint">Re-rolls need a rule: choose it below the dice. Each dice can be re-rolled once. "Change value" is for real dice.</span></div>`;
}
/* Implant: one success that got through implants the target */
function impHtml(X) {
  const d = D(),
    v = dOp(1),
    o = dOp(0);
  if (FRM || !v) return '';
  if (d.res.im) return `<p class="sm"><b>Implant:</b> ${esc(v.name)} is implanted. <button class="mini" data-a="o:impx">Take back</button></p>`;
  if (!X.best.remC && !X.best.remN) return '';
  if (!opImpOK(d.as, v, o)) return '';
  return `<p class="sm"><b>Tac Op Implant:</b> ${esc(pname(d.as))} can use one success to implant the target instead of inflicting damage${mDist(o, v) == null ? ', if it is within 6"' : ''}.</p><div class="row" style="margin-bottom:8px">${[['n', 'normal', X.best.remN], ['c', 'critical', X.best.remC]]
    .filter(x => x[2])
    .map(([k, n]) => `<button data-a="o:imp" data-id="${esc(v.id)}" data-i="${k}">Implant with 1 ${n}</button>`)
    .join('')}</div>`;
}
/* the parts of a shot: attack dice, defence dice, result without buttons, damage */
function shotParts() {
  const d = D(),
    R = d.res;
  const A = evalAtk(0, R.a);
  const P = defPlan(A);
  const ds = R.d.slice(0, P.roll);
  const X = resolveShot(A, ds, P);
  const auto = [...Array(P.cs)].map(() => ({ t: 'Cover save' })).concat([...Array(P.cc)].map(() => ({ t: 'Cover save', c: 1 })), P.ownN ? { t: P.ownN } : [], P.own1 ? { t: P.own1, c: P.ownC } : [], [...Array(P.ownX || 0)].map(() => ({ t: P.own1 })));
  const after = +d.dW - X.dmg;
  const a =
    `<div class="res"><h4>Attack <span class="mut sm">Hit ${A.h}+</span></h4><div class="dice">${diceRow(R.a, A, 'a', x => (x.auto ? 'n' : cls(x.v, A.h, 0)))}</div>${rrBar('a')}${eqBar('a')}${manHtml('a')}
 <p class="tally"><b class="c">${A.C}</b> critical · <b>${A.N}</b> normal · <span class="mut">${A.F} fail</span>${A.dev && !nullHit() ? ` · <b class="c">${A.dev}</b> Devastating damage immediately` : ''}</p>${effList(A.L)}</div>`;
  const dd = `<div class="res"><h4>Defence <span class="mut sm">${svLab()} · ${P.n} dice</span></h4><div class="dice">${auto.map(x => dieBox(`<span class="die ${x.c ? 'c' : 'n'} auto" title="${esc(x.t)}">D</span>`, 'n', 'n', [x.t])).join('')}${diceRow(ds, X, 'd', x => clsSave(x.v, abSv(), ''))}${P.n ? '' : '<span class="hint">No defence dice.</span>'}</div>${rrBar('d')}${eqBar('d')}${manHtml('d')}
 <p class="tally"><b class="c">${X.CS}</b> critical save · <b>${X.NS}</b> normal</p>${effList(P.L)}</div>`;
  const out = `<div class="res out"><h4>Result</h4>${X.L.length ? `<ul class="sm" style="margin:0 0 6px;padding-left:18px">${X.L.map(x => `<li>${esc(x)}</li>`).join('')}</ul>` : ''}
 ${X.E.L.length ? effList(X.E.L) : ''}<p class="tally">Through: <b class="c">${X.best.remC}</b> critical × ${X.E.cd} + <b>${X.best.remN}</b> normal × ${X.E.nd}${A.dev && !nullHit() ? ` + ${A.dev} Devastating` : ''}${dFx('over') && X.best.remC ? ` + ${dFx('over')} ${overN(d.as)}` : ''}</p>
 ${X.DR.length ? `<p class="sm">${X.dr[0]}: ${X.DR.map(([v, r]) => `${v} damage${X.dr[2] > 1 ? ', D6 ' + r : ''}${r >= X.dr[2] ? ' → −1' : ''}`).join(' · ')}</p>` : ''}${X.cap ? `<p class="sm">Runes of Khorne: ${X.raw} capped at 8 damage.</p>` : ''}
 ${dragHtml(X)}${impHtml(X)}<div class="dmg"><b>${X.dmg}</b> damage <span>${after <= 0 ? '· target incapacitated' : `· target has ${after} W left`}</span></div>
 ${A.crit && rl(d.aw, 'stun') ? '<p class="hint"><b>Stun:</b> the target\'s APL −1 until the end of its next activation.</p>' : ''}
 <p class="hint">The saves are allocated so that as little damage as possible gets through.</p></div>`;
  return { a, d: dd, out, dmg: X.dmg };
}
function shotRes() {
  const d = D(),
    R = d.res,
    A = evalAtk(0, R.a),
    P = shotParts();
  return `${tapBar()}${P.a}${P.d}${P.out}${rl(d.aw, 'blast') || rl(d.aw, 'tor') ? '<p class="hint">Blast/Torrent: roll again for each additional target.</p>' : ''}<div class="row">${G_op('d') ? `<button class="pri" data-a="d-apply">Apply damage to ${esc(G_op('d').name)}</button>` : ''}${rl(d.aw, 'hot') ? `<button data-a="d-hot">Roll Hot test</button>` : ''}</div>
 ${R.hot ? `<p class="sm">Hot test: <b>${R.hot}</b> ${R.hot < A.h ? `below Hit ${A.h}+ → shooter suffers <b>${R.hot * 2}</b> damage` : '– no damage'}</p>` : ''}`;
}
function G_op(w) {
  const d = D(),
    G = g();
  if (!G) return null;
  const s = w === 'd' ? d.ds : d.as,
    id = w === 'd' ? d.dop : d.aop;
  return id ? G.ops[s].find(o => o.id == id && (!o.inc || isLast(o))) : null;
}
function fightRes() {
  const P = fightParts();
  return `${tapBar()}${P.a}${P.b}${P.f || '<div class="row"><button class="pri" data-a="d-fstart">Resolve fight →</button></div><p class="hint">Handle re-rolls first. The dice are then locked in.</p>'}`;
}
/* the parts of a fight: dice of both sides, state of the fight, the fight with its buttons */
function fightParts() {
  const d = D(),
    R = d.res;
  const A = evalAtk(0, R.a),
    B = evalAtk(1, R.b);
  const blk = (X, grp, dice, lab) =>
    `<div class="res"><h4>${lab} <span class="mut sm">Hit ${X.h}+</span></h4><div class="dice">${diceRow(dice, X, grp, x => (x.auto ? 'n' : cls(x.v, X.h, 0)))}</div>${rrBar(grp)}${eqBar(grp)}${manHtml(grp)}<p class="tally"><b class="c">${X.C}</b> critical · <b>${X.N}</b> normal${X.dev ? ` · <b class="c">${X.dev}</b> Devastating immediately` : ''}</p>${effList(X.L)}</div>`;
  const a = blk(A, 'a', R.a, 'Attacker'),
    b = blk(B, 'b', R.b, 'Defender');
  if (!R.f) return { a, b, stat: '', f: '' };
  const F = R.f,
    W = [+d.aW, +d.dW],
    lw = s => Math.max(0, W[s] - F.dmg[s]),
    M = W.map((x, s) => Math.max(x, (dOp(s) || {}).mw || 0)), // all wounds of an operative that begins the fight wounded
    nm = fNames().map(esc),
    ws = [d.aw, d.dw],
    un = s => F.tok[s].filter(t => !t.u),
    kn = k => (k === 'c' ? 'critical' : 'normal'),
    cl = s => col(s ? d.ds : d.as);
  /* what is left: wounds and unused successes of both sides */
  const left = s => {
    const c = un(s).filter(t => t.k === 'c').length,
      n = un(s).length - c;
    return c + n ? [c && c + ' critical', n && n + ' normal'].filter(Boolean).join(', ') : 'none';
  };
  const stat = `<div class="fstat">${[0, 1].map(s => `<div style="--c:${cl(s)}"><b>${nm[s]}</b><span>${lw(s)} of ${M[s]} wounds</span><span class="sm mut">Successes left: ${left(s)}</span></div>`).join('')}</div>`;
  let h = `<div class="res out"><h4>The fight, one success at a time</h4>${F.done ? '' : stat}`;
  if (F.log.length)
    h += fightList(
      [0, 1].map(s => ({ n: nm[s], c: cl(s), w: W[s], m: M[s] })),
      F.log.map(x => (typeof x === 'string' ? esc(x) : { ...x, t: x.t && esc(x.t) })),
    );
  if (F.done)
    h += `<p><b>The fight is over.</b> ${[0, 1].map(s => `${nm[s]}: ${lw(s) ? `${lw(s)} of ${M[s]} wounds left` : '<b>incapacitated</b>'}.`).join(' ')}</p>`;
  else {
    const s = F.turn,
      o = 1 - s;
    const mine = F.tok[s];
    h += abFightHint(F, s);
    h += `<p><b style="color:${cl(s)}">${nm[s]}</b> is up${un(o).length ? '' : ` (${nm[o]} has no successes left)`}. Use one success:</p><div class="row fuse">${mine.map((t, i) => (t.u ? '' : `<button class="${t.k === 'c' ? 'c' : ''}${F.pick === i ? ' sel' : ''}" data-a="d-fpick" data-i="${i}" aria-pressed="${F.pick === i}">${t.k === 'c' ? 'Critical' : 'Normal'}</button>`)).join('')}</div>`;
    if (F.pick != null && mine[F.pick] && !mine[F.pick].u) {
      const t = mine[F.pick];
      const { dm, ih, hf, l1 } = strikeDm(F, s, t);
      const dr = drRule(o),
        less = drOn(dr, dm, t.k === 'c') ? (dr[2] > 1 ? `. ${dr[0]}: 1 less on a ${dr[2]}+` : '. Sickening Resilience: 1 less') : '';
      const bru = rl(ws[o], 'bru'),
        two = j => (y => (y ? ' and a ' + kn(y.x.k) + ' one' : ''))(fSecond(F, s, t, j)),
        can = fBlocks(F, s, t),
        v = dOp(o),
        impBtn = !FRM && F.bs !== s && F.fanat !== s && F.must !== s && lw(o) && opImpOK(s ? d.ds : d.as, v) ? `<button data-a="o:imp" data-id="${esc(v.id)}" data-f="1"><b>Implant</b><span>Tac Op: no damage, the success is used up</span></button>` : '';
      h += `<div class="fch2">${F.bs === s ? '' : `<button class="pri" data-a="d-strike"><b>Strike</b><span>${dm} damage${ih || l1 ? ' (' + (ih || l1) + ')' : hf ? ` (${hf})` : ''}: ${nm[o]} ${lw(o)} → ${Math.max(0, lw(o) - dm) || 'incapacitated'}${!ih && (ws[s].x || []).includes('Crush') && dm < lw(o) ? ', up to 3 more with Crush' : ''}${less}</span></button>`}${can.map(({ x, j }) => `<button data-a="d-block" data-j="${j}"><b>Block</b><span>${nm[o]} loses a ${kn(x.k)} success${two(j)}</span></button>`).join('')}${un(o).length || (bru && t.k !== 'c') || F.fanat === s || F.must === s ? '' : '<button data-a="d-block" data-j="-1"><b>Block nothing</b><span>Use it up without damage</span></button>'}${impBtn}</div>${F.bs !== s && (ih || hf || less) ? `<p class="hint">Lowers the damage: ${esc([ih || hf, less && (dr[2] > 1 ? dr[0] : 'Sickening Resilience')].filter(Boolean).join(', '))}.</p>` : ''}${bru && t.k !== 'c' ? '<p class="hint">Brutal: you cannot block with normal successes.</p>' : ''}`;
    } else h += '<p class="hint">Strike inflicts damage at once. Block cancels one success of the enemy; a normal success cannot block a critical one.</p>';
  }
  if (F.done) h += hookS('fightEnd', F); // what is still possible before the damage is applied
  h += `${F.done && (G_op('a') || G_op('d')) ? `<button class="pri" data-a="d-fapply">Apply damage to the game</button>` : ''}${!F.done ? '<button data-a="d-fend" style="margin-top:6px">End the fight here</button>' : ''}</div>`;
  return { a, b, stat, f: h };
}
/* names of both sides in a fight: the operatives, or attacker and defender when none are selected */
function fNames() {
  if (FRM) return freeNames();
  const a = G_op('a'),
    b = G_op('d');
  return [a ? a.name + (b && b.name === a.name ? ' (attacker)' : '') : 'Attacker', b ? b.name + (a && b.name === a.name ? ' (defender)' : '') : 'Defender'];
}
/* a strike of side s with the success t: its damage before a D6 such as Disgustingly Resilient lowers it; ih = the rule that ignores it,
   hf = name of the rule that halves it (Gory Tenacity, Tough Survivalists) */
function strikeDm(F, s, t) {
  const o = 1 - s,
    E = effDmg(s ? 'dw' : 'aw', o),
    first = !F.log.some(x => x.s === s && /^[cn]$/.test(x.k)),
    d0 = t.k === 'c' ? E.cd : E.nd,
    /* Shock Assault: the first strike of the attacker inflicts 1 more, up to 7 */
    fs = first && !s ? (dFx('sho') ? 1 : rVal(0, 'fs')) : 0,
    d1 = fs > 1 ? d0 + fs : fs ? Math.max(d0, Math.min(7, d0 + 1)) : d0,
    hf = first && d1 > 2 && (goryOn(o) ? 'Gory Tenacity' : rName(o, 'hf1')),
    dm = (hf ? Math.max(2, Math.ceil(d1 / 2)) : d1) + (!s && t.k === 'c' ? +dFx('ven') || 0 : 0) + (!F.log.some(x => x.s === s && x.k === t.k) ? +rVal(s, t.k === 'c' ? 'fc1' : 'fn1') || 0 : 0);
  if (t.k === 'n' && dm > 0 && dkBruiser(F, o)) return { dm: 0, ih: bruName(o) };
  if (dm > 0 && nOn(o, 'shd') && !(F.shd && F.shd[o])) return { dm: 0, ih: 'Shielded' };
  if (t.k === 'n' && dm > 0 && (dFx('ros') || [])[o] && !(F.ros && F.ros[o])) return { dm: 0, ih: rosNm() };
  /* Talismanic Trophies and similar rules: one normal success inflicts 1 less */
  if (t.k === 'n' && dm > 0 && dm >= rVal(o, 'l1') && rVal(o, 'l1') && !F.log.some(x => x.s === s && x.k === 'n')) return { dm: dm - 1, l1: rName(o, 'l1') };
  if (dm > 0 && rVal(o, 'ls1') && first) return { dm: dm - 1, l1: rName(o, 'ls1') };
  return t.k === 'n' && dm > 0 && dOpt(o).ih && !(dOp(o) || {}).ihU && !(F.ihs && F.ihs[o]) ? { dm: 0, ih: abIh(o) } : { dm, hf };
}
/* the enemy successes that side s can block with its success t, each kind once: [{ x: success, j: its index }] */
function fBlocks(F, s, t) {
  const d = D(),
    o = 1 - s;
  if (F.fanat === s || F.must === s || rVal(s, 'noblk') || rVal(1 - s, 'noblkE') || (rl(o ? d.dw : d.aw, 'bru') && t.k !== 'c')) return [];
  return F.tok[o]
    .map((x, j) => ({ x, j }))
    .filter(({ x }) => !x.u && (t.k === 'c' || x.k === 'n' || frDuel(s)))
    .filter(({ x }, i, l) => l.findIndex(y => y.x.k === x.k) === i);
}
/* Lychguard with its shield: the block that cancels success j also cancels a second one, of the same kind if possible: { x, j }, or null */
function fSecond(F, s, t, j) {
  const T = F.tok[1 - s],
    L = (nBlock2(s) || hook1('block2', F, s)) && T[j] ? T.map((x, i) => ({ x, j: i })).filter(({ x, j: i }) => !x.u && i !== j && (t.k === 'c' || x.k === 'n')) : [];
  return L.find(y => y.x.k === T[j].k) || L[0] || null;
}
/* side i is out of the fight; hook fdead: a team decides it by another rule ('y' or 'n', Frenzy) */
function fGone(F, W, i) {
  const h = hook1('fdead', F, i);
  return h ? h === 'y' : W[i] - F.dmg[i] <= 0;
}
/* whose turn is it? bs = the success was used before the normal order (Bladed Stance), which begins now */
function fNext(bs) {
  const F = D().res.f,
    W = [+D().aW, +D().dW];
  const un = s => F.tok[s].filter(t => !t.u).length;
  F.pick = null;
  /* Dirty Fighter: only one success */
  [0, 1].forEach(i => rVal(i, 'once') && F.log.some(x => x.s === i && (i ? /^b?[cn]$/ : /^[cn]$/).test(x.k)) && F.tok[i].forEach(t => (t.u = 1)));
  delete F.must; // a second strike at once (rules/team-rules: dbl)
  if (!bs) F.go = 1;
  {
    const fx = abFanat(F, W, un);
    if (fx != null) {
      F.turn = fx;
      F.fanat = fx;
      return;
    }
  }
  if (fGone(F, W, 0) || fGone(F, W, 1) || (!un(0) && !un(1))) {
    F.done = true;
    return;
  }
  if (!bs && un(F.turn) && hook1('again', F, F.turn)) return;
  const nx = bs ? F.start || 0 : 1 - F.turn;
  F.turn = un(nx) ? nx : 1 - nx;
}
function diceRoll() {
  const d = D();
  const mk = (p, side) => {
    const A = Math.min(atkOf(p), accOf(side).A);
    return [...Array(A)].map(() => ({ auto: 1, v: 0 })).concat([...Array(Math.max(0, atkOf(p) - A))].map(() => ({ v: d6(), fresh: 1 })));
  };
  const act = frActOf();
  if (act && d.mode === 'shoot' && d.aw.r.heavy) act.hv = d.aw.hx || 'none';
  auspShot();
  d.res = {
    ru: {},
    a: mk('aw', 0),
    d: [...Array(3 + nXdef())].map(() => ({ v: d6(), fresh: 1 })),
    b: d.mode === 'fight' ? mk('dw', 1) : [],
    f: null,
    hot: null,
    dr: [...Array(30)].map(() => d6()),
  };
  /* Ravage Destiny: the enemy has to re-roll its attack dice with a 6 */
  [d.res.a, d.res.b].forEach((l, side) => rVal(1 - side, 'f6') && l.forEach(x => !x.auto && x.v === 6 && Object.assign(x, { v: d6(), rr: 1 })));
  defSix();
}
/* the defender has to re-roll its defence dice with a 6 (Omen) */
function defSix() {
  if (D().mode === 'shoot' && rVal(0, 'f6d')) D().res.d.forEach(x => x.v === 6 && Object.assign(x, { v: d6(), rr: 1 }));
}
function onDiceClick(a, t) {
  if (freeEl(t)) return freeDo(() => onDiceClick(a, t));
  const d = D(),
    R = d.res,
    /* a step of the guided attack has already called push() */
    save1 = () => t.quiet || push();
  switch (a) {
    case 'd-mode':
      auspClear(1);
      d.mode = t.dataset.v;
      d.cond.strg = false;
      d.res = null;
      loadTplWeapon(0);
      break;
    case 'd-wp': {
      const x = findWp(t.dataset.w, t.dataset.n);
      if (x) {
        d[t.dataset.w] = wpObj(x);
        d.res = null;
      }
      break;
    }
    case 'd-roll':
      push();
      diceRoll();
      break;
    case 'd-clear':
      push();
      d.res = null;
      break;
    case 'd-eq':
      return eqTap(t.dataset.g, t.dataset.k);
    case 'd-tap':
      if (R) delete R.rs;
      d.tap = t.dataset.v;
      break;
    case 'd-srule': {
      const w = d[t.dataset.w];
      if (w) {
        if (w.r[t.dataset.k]) delete w.r[t.dataset.k];
        else w.r[t.dataset.k] = +t.dataset.v || 1;
        /* the dice stay; only a fight that has begun starts again */
        if (R && R.f) d.res = null;
      }
      break;
    }
    case 'd-rule': {
      const w = d[t.dataset.w],
        k = t.dataset.k,
        r = WRK[k];
      if (Array.isArray(r[2])) {
        const o = r[2],
          i = o.indexOf(w.r[k]);
        w.r[k] = i < 0 ? o[0] : i < o.length - 1 ? o[i + 1] : 0;
      } else w.r[k] = w.r[k] ? 0 : 1;
      if (!w.r[k]) delete w.r[k];
      break;
    }
    case 'd-die': {
      if (!R) return;
      const x = R[t.dataset.g][+t.dataset.i];
      if (!x || x.auto) return;
      if ((R.f && t.dataset.g !== 'd') || !atkOpenGrp(t.dataset.g)) return;
      if (d.tap !== 'set') {
        if (rrSel(t.dataset.g)) {
          rrTap(t.dataset.g, +t.dataset.i);
          break;
        }
        showInfo('rr|' + t.dataset.g + '|' + t.dataset.i + (FRM ? '|free' : ''));
        return false;
      }
      push();
      /* v0 = the value that was rolled: back to it, the dice counts as unchanged again */
      if (x.v0 == null) x.v0 = x.v;
      x.v = (x.v % 6) + 1;
      if (x.v === x.v0) delete x.v0;
      break;
    }
    case 'd-rr': {
      const { g: q, k, i } = t.dataset,
        r = R && rrRules(q).find(y => y.k === k);
      hideInfo();
      if (!r) break;
      /* with several possible dice the player first marks them */
      if (r.how !== 'one') rrStart(q, k, +i);
      if (r.how === 'one' || (r.how === 'val' && rrSel(q).i.length === 1)) rrDo(q, [+i], k);
      break;
    }
    case 'd-rrs':
      rrStart(t.dataset.g, t.dataset.k);
      break;
    case 'd-rrx':
      delete R.rs;
      break;
    case 'd-rrgo': {
      const q = rrSel(t.dataset.g);
      if (q) rrDo(t.dataset.g, q.i, q.r.k);
      break;
    }
    case 'd-save': {
      const s = +t.dataset.s,
        w = d[t.dataset.w];
      const key = tk(s);
      LIB[key] = LIB[key] || { roster: [], ploys: [] };
      const L = (LIB[key].weapons = LIB[key].weapons || []);
      const j = L.findIndex(x => x.n === w.n);
      const cp = JSON.parse(JSON.stringify(w));
      if (j >= 0) L[j] = cp;
      else L.push(cp);
      ls.set(LK, LIB);
      break;
    }
    case 'd-dc':
      push();
      if (t.dataset.i) (R.dc = R.dc || [0, 0])[+t.dataset.i]++;
      else delete R.dc;
      break;
    case 'd-hot':
      push();
      R.hot = d6();
      R.hot = (hook1('hot', R.hot, evalAtk(0, R.a).h) || [R.hot])[0];
      break;
    case 'd-apply': {
      const o = G_op('d');
      if (!o) return;
      const A = evalAtk(0, R.a),
        P = defPlan(A),
        X = resolveShot(A, R.d.slice(0, P.roll), P);
      save1();
      useAtk();
      const att = G_op('a');
      o._pois = !!(o.tok && o.tok.poison);
      if (X.ih) o.ihU = 1;
      if (X.sh) o.shdU = 1;
      if (A.crit && rl(d.aw, 'stun')) apeAdd(o, 'stun');
      const w0 = o.w;
      o.w = abMir(o, o.w - X.dmg, X);
      o.tok = o.tok || {};
      const xs = d.aw.x || [];
      tmRun('hitBy', o, d.as, d.aw);
      dkShot(o, d.as, d.aop);
      rvAmbHit();
      if (isRv(d.as)) {
        if (xs.includes('Poison') && d.ds !== d.as) rvPoison(d.as, o, X.hitC > 0);
      } else if (X.dmg > X.rot && xs.includes('Poison') && !o.tok.poison && d.ds !== d.as) {
        o.tok.poison = 1;
        log(o.name + ' gains a Poison token');
      }
      if (X.hitC > 0 && xs.includes('Blaze') && !o.tok.blaze) {
        o.tok.blaze = 1;
        log(o.name + ' gains a Blaze token');
      }
      if (o.w === 0) {
        o.inc = true;
        log(o.name + ' incapacitated (' + X.dmg + ' damage)');
        if (d.aw.thr) tmRun('slain', att, o, d.as);
        else if (isT(d.as, 'goremonger')) toast('Gore Tank: if the target was visible and within 2", increase the shooter\'s tank.');
      } else log(o.name + ' suffers ' + X.dmg + ' damage');
      abAfter(att, o, d.as, d.ds, d.aw, w0 - o.w, X.best.remC > 0);
      tmRun('shot', att, o, d.as, d.ds, A, X, atkNow(), w0);
      if (R.hot && R.hot < A.h) {
        const ao = G_op('a');
        if (ao) {
          ao.w = abMir(ao, ao.w - R.hot * 2);
          if (!ao.w) ao.inc = true;
          log(ao.name + ' suffers ' + R.hot * 2 + ' damage from Hot');
        }
      }
      d.dW = o.w;
      d.res = null;
      if (o.inc) d.dop = '';
      atkApplied(o.inc);
      break;
    }
    case 'd-fstart': {
      delete R.rs;
      save1();
      const A = evalAtk(0, R.a),
        B = evalAtk(1, R.b);
      const L0 = [];
      const tok = X => [...Array(X.C)].map(() => ({ k: 'c' })).concat([...Array(X.N)].map(() => ({ k: 'n' })));
      const fr = dFx('subh') ? 'Subterranean Horror' : rName(1, 'first'),
        first = strgOn() || fr ? 1 : 0;
      if (fr) L0.push(fr + ': the defender resolves the first attack dice.');
      /* Vicious Duellist: each fail of the enemy inflicts 1 damage on the enemy */
      const cv = i => rAll(i, 'cut1').reduce((n, x) => n + x[1], 0),
        cut = [cv(1) * A.F, cv(0) * B.F];
      cut.forEach((n, i) => n && L0.push(`${rName(1 - i, 'cut1')}: ${i ? B.F : A.F} fail${(i ? B.F : A.F) > 1 ? 's' : ''} of ${fNames()[i]}, ${n} damage to it.`));
      R.f = { tok: [tok(A), tok(B)], turn: first, start: first, dmg: [B.dev + (R.tal || 0) + cut[0], A.dev + B.rot + cut[1]], shock: [0, 0], log: L0, pick: null, done: false };
      if (A.dev) R.f.log.push({ s: 0, k: 'dev', d: A.dev });
      if (B.dev) R.f.log.push({ s: 1, k: 'dev', d: B.dev });
      const F = R.f;
      if (!F.tok[first].length) F.turn = 1 - first;
      if ((!F.tok[0].length && !F.tok[1].length) || +d.aW - F.dmg[0] <= 0 || +d.dW - F.dmg[1] <= 0) F.done = true;
      break;
    }
    case 'd-fpick':
      R.f.pick = R.f.pick === +t.dataset.i ? null : +t.dataset.i;
      break;
    case 'd-strike': {
      if (R.f && R.f.bs === R.f.turn) return false;
      save1();
      /* guided: first ask for the ploys of the side that suffers the damage, then atkFlow strikes */
      if (atkNow() && !t.quiet) {
        atkNow().st = 'strike';
        break;
      }
      const F = R.f,
        s = F.turn,
        o = 1 - s,
        t0 = F.tok[s][F.pick],
        w = s ? d.dw : d.aw;
      let { dm, ih, hf, l1 } = strikeDm(F, s, t0);
      const rem = [];
      t0.u = 1;
      if (ih) {
        if (ih === rosNm()) (F.ros = F.ros || [0, 0])[o] = 1;
        else if (ih === bruName(o)) (F.bru = F.bru || [0, 0])[o] = 1;
        else if (ih === 'Shielded') (F.shd = F.shd || [0, 0])[o] = 1;
        else {
          F.ihs = F.ihs || [0, 0];
          F.ihs[o] = 1;
        }
        rem.push(ih + ': the damage is ignored.');
      }
      if (l1) rem.push(l1 + ': 1 damage less.');
      if (hf) rem.push(hf + ': the first strike is halved.');
      const nm = fNames();
      const dr = drRule(o);
      if (drOn(dr, dm, t0.k === 'c')) {
        const r = d6();
        rem.push(dr[2] > 1 ? `${dr[0]}: ${nm[o]} rolls a ${r}, ${r >= dr[2] ? '1 damage less' : 'no effect'}.` : `${dr[0]} (Sickening Resilience): 1 damage less.`);
        if (r >= dr[2]) dm--;
      }
      const g6 = dm > 0 && !(F.ig6 || [])[o] ? rVal(o, 'ign6') : 0;
      if (g6) {
        const l = [...Array(g6)].map(() => d6()),
          ok = l.some(x => x >= igT(o));
        rem.push(`${rName(o, 'ign6')}: D6 ${l.join(', ')}, ${ok ? 'the damage is ignored' : 'no effect'}.`);
        if (ok) {
          dm = 0;
          (F.ig6 = F.ig6 || [0, 0])[o] = 1;
        }
      }
      /* All Is Dust, Arcane Robes (F.ct = used for this strike) */
      const ct = F.ct || (FRM && !(F.ctu || [])[o] && rCut(o));
      if (ct && (ct[1] === 'z' ? 'n' : ct[1]) === t0.k && dm > 0) {
        const v = ct[1] === 'c' ? Math.min(dm, strikeDm(F, s, { k: 'n' }).dm) : ct[1] === 'z' ? 0 : 1;
        if (v < dm) {
          rem.push(`${ct[0]}: ${v} instead of ${dm} damage.`);
          (F.ctu = F.ctu || [0, 0])[o] = 1;
          dm = v;
        }
      }
      delete F.ct;
      /* Boons of Damnation: this strike inflicts more or less */
      if (F.bn && dm > 0) {
        if (F.bn.d > 0) dm += F.bn.d;
        else dm = Math.max(0, dm + F.bn.d);
        rem.push(`${F.bn.n}: ${Math.abs(F.bn.d)} damage ${F.bn.d > 0 ? 'more' : 'less'}.`);
      }
      delete F.bn;
      const cr = !ih && rvCrush(w, o);
      if (cr) {
        dm += cr[0];
        rem.push(cr[1]);
      }
      F.dmg[o] += dm;
      /* Counterattack: a normal success of the enemy hurts the enemy */
      if (t0.k === 'n' && rVal(o, 'cnt1')) {
        F.dmg[s]++;
        rem.push(`${rName(o, 'cnt1')}: 1 damage to ${nm[s]}.`);
      }
      if (dm > 0 && rvAcid(o)) {
        const r = d6();
        if (r > 4) F.dmg[s]++;
        rem.push(`Acid Blood: ${r}, ${r > 4 ? '1 damage to ' + nm[s] : 'no damage'}.`);
      }
      F.hit = F.hit || [0, 0];
      F.cr = F.cr || [0, 0];
      if (dm > 0) {
        F.hit[s] = 1;
        if (t0.k === 'c') F.cr[s] = 1;
      }
      const L = { s, k: t0.k, d: dm };
      F.log.push(L);
      if (t0.k === 'c' && rl(w, 'sho') && !F.shock[s] && frResol(o)) {
        F.shock[s] = 1;
        rem.push((rName(o, 'nosho') || 'Resolute') + ': not affected by Shock.');
      }
      if (t0.k === 'c' && rl(w, 'sho') && !F.shock[s]) {
        F.shock[s] = 1;
        const op = F.tok[o];
        const j = op.findIndex(x => !x.u && x.k === 'n');
        const j2 = j >= 0 ? j : op.findIndex(x => !x.u);
        if (j2 >= 0) {
          op[j2].u = 1;
          rem.push(`Shock: ${nm[o]} also loses a ${op[j2].k === 'c' ? 'critical' : 'normal'} success.`);
        }
      }
      if (F.fanat != null) {
        F.fanatUsed = 1;
        F.fanat = null;
        rem.push(fanName(s) + ': struck before being removed.');
      }
      if (!s && t0.k === 'c' && dFx('ven')) {
        rem.push(`Vicious Venom: ${dFx('ven')} additional damage.`);
        delete d.fx.ven;
      }
      if (rem.length) L.t = rem.join(' ');
      fNext();
      break;
    }
    case 'd-bs': {
      push();
      const F = R.f,
        s = +t.dataset.s;
      F.bs = s;
      F.bsd = (F.bsd || []).concat(s);
      F.turn = s;
      F.pick = null;
      F.log.push(bsName(s) + ': ' + fNames()[s] + ' blocks with one success before the normal order.');
      break;
    }
    case 'd-block': {
      push();
      const F = R.f,
        s = F.turn,
        o = 1 - s,
        bs = F.bs === s;
      F.bs = null;
      const x = F.tok[o][+t.dataset.j], // -1: nothing is left to block
        y = x && fSecond(F, s, F.tok[s][F.pick], +t.dataset.j);
      const b2 = y && !nBlock2(s) && hook1('block2', F, s);
      if (b2) (F.two = F.two || [0, 0])[s] = 1;
      const tk0 = F.tok[s][F.pick];
      tk0.u = 1;
      if (x) x.u = 1;
      if (y) y.x.u = 1;
      if (tk0.k === 'n' && rVal(o, 'cnt1')) F.dmg[s]++;
      const rip = x && tk0.k === 'c' && rVal(s, 'rip') ? effDmg(s ? 'dw' : 'aw', o).cd : 0;
      F.dmg[o] += rip;
      F.log.push(x ? { s, k: x.k === 'c' ? 'bc' : 'bn', t: y ? `${b2 || 'Shield'}: a ${y.x.k === 'c' ? 'critical' : 'normal'} success is blocked, too.` : rip ? `${rName(s, 'rip')}: ${rip} damage.` : '' } : fNames()[s] + ' uses a success to block nothing.');
      fNext(bs);
      break;
    }
    case 'd-fend':
      push();
      R.f.done = true;
      break;
    case 'd-fapply': {
      const F = R.f;
      push();
      useAtk();
      rvAmbHit();
      const GG = g(),
        A0 = GG && GG.ops[d.as] && GG.ops[d.as].find(x => x.id == d.aop),
        D0 = GG && GG.ops[d.ds] && GG.ops[d.ds].find(x => x.id == d.dop);
      [
        ['a', 0],
        ['d', 1],
      ].forEach(([w, s]) => {
        const o = G_op(w);
        if (!o) return;
        o.tok = o.tok || {};
        o._pois = !!o.tok.poison;
        const xs = (s ? d.aw : d.dw).x || [];
        if (rl(s ? d.aw : d.dw, 'stun') && evalAtk(1 - s, s ? R.a : R.b).crit) apeAdd(o, 'stun');
        const st = 1 - s;
        tmRun('hitBy', o, s ? d.as : d.ds, s ? d.aw : d.dw);
        if (isRv(s ? d.as : d.ds)) {
          if (xs.includes('Poison') && d.ds !== d.as) rvPoison(s ? d.as : d.ds, o, F.cr && F.cr[st]);
        } else if (F.hit && F.hit[st] && xs.includes('Poison') && !o.tok.poison && d.ds !== d.as) {
          o.tok.poison = 1;
          log(o.name + ' gains a Poison token');
        }
        if (F.cr && F.cr[st] && xs.includes('Blaze') && !o.tok.blaze) {
          o.tok.blaze = 1;
          log(o.name + ' gains a Blaze token');
        }
        if (!F.dmg[s]) return;
        o.w = abMir(o, o.w - F.dmg[s], F);
        if (!o.w) {
          o.inc = true;
          log(o.name + ' incapacitated in melee');
        } else log(o.name + ' suffers ' + F.dmg[s] + ' damage in melee');
      });
      tmRun('slain', A0, D0, d.as);
      tmRun('slain', D0, A0, d.ds);
      abAfter(A0, D0, d.as, d.ds, d.aw, F.dmg[1], 0);
      abAfter(D0, A0, d.ds, d.as, d.dw, F.dmg[0], 0);
      tmRun('fought', F, A0, D0);
      if (F.ihs) {
        if (F.ihs[0] && A0) A0.ihU = 1;
        if (F.ihs[1] && D0) D0.ihU = 1;
      }
      (F.bru || []).forEach((x, i) => x && (i ? D0 : A0) && tokUse(i ? D0 : A0, BRUS[(i ? D0 : A0).tpl][1]));
      (F.shd || []).forEach((x, i) => x && (i ? D0 : A0) && ((i ? D0 : A0).shdU = 1));
      {
        const ga = frActOf();
        if (ga) ga.rage = 0;
        /* somebody was incapacitated in this Fight action */
        if (ga && ((A0 && A0.inc) || (D0 && D0.inc))) ga.fgx = 1;
      }
      const ao = G_op('a'),
        dop = G_op('d');
      d.aW = ao ? ao.w : d.aW;
      d.dW = dop ? dop.w : d.dW;
      d.res = null;
      atkApplied((D0 && D0.inc) || (A0 && A0.inc));
      break;
    }
    default:
      return false;
  }
  return true;
}
function onDiceField(t) {
  if (freeEl(t)) return freeDo(() => onDiceField(t));
  const d = D();
  const path = t.dataset.df || t.dataset.dfi;
  const parts = path.split('.');
  let o = d;
  for (let i = 0; i < parts.length - 1; i++) o = o[parts[i]];
  const k = parts[parts.length - 1];
  let v = t.type === 'checkbox' ? t.checked : t.value;
  if (k === 'load') {
    if (v === '') return;
    const w = parts[0];
    const s = w === 'aw' ? d.as : d.ds;
    const L = (LIB[tk(s)] || {}).weapons || [];
    if (L[+v]) d[w] = JSON.parse(JSON.stringify(L[+v]));
    d.res = null;
    return;
  }
  if (t.type === 'number' || t.dataset.num) v = +v;
  if (path === 'cond.ausp') {
    push();
    auspSet(v);
  }
  const obs = d.cond.ausp && /^cond\.(obs|smk|near2)$/.test(path);
  if (obs) push();
  o[k] = v;
  if (parts[0] === 'opt') nBoxSet(+parts[1], k, v);
  if (obs && !obsNow()) {
    auspSet(false);
    d.cond.ausp = false;
  }
  if (path === 'as' || path === 'ds') {
    if (path === 'as') d.aop = '';
    else d.dop = '';
  }
  if (path === 'as' || path === 'aop') auspClear(1); // it belongs to the operative that shoots
  if (path === 'aop' || path === 'dop') {
    d.cond[path === 'aop' ? 'sickA' : 'sickD'] = false;
    const op = G_op(path[0]);
    if (op) {
      if (path === 'aop') {
        d.cond.injA = isInj(op);
        d.aW = op.w;
      } else {
        d.dW = op.w;
        d.cond.injD = isInj(op);
        d.cond.tord = op.order;
      }
    }
    const w = path === 'dop' ? 1 : 0;
    if (w) nBoxTg();
    autoOpt(w);
    const t = op && tplOf(w ? d.ds : d.as, op);
    if (t) {
      if (w) d.sv = t.sv;
      loadTplWeapon(w);
    }
    d.res = null;
  }
  if (path !== 'aw.n' && path !== 'dw.n' && d.res && !d.res.f && /^(aw|dw)\.(atk)$/.test(path)) d.res = null;
}
function diceFromAct(k) {
  const G = g(),
    a = G.act;
  if (!a) return;
  const d = D();
  const o = G.ops[a.s].find(x => x.id == a.id);
  d.mode = k === 'fgt' ? 'fight' : 'shoot';
  d.as = a.s;
  d.aop = a.id;
  d.ds = foeSides(a.s, a.ctrl)[0];
  d.dop = '';
  d.cond.injA = isInj(o);
  auspClear();
  d.cond.sickA = d.cond.sickD = d.cond.strg = false;
  d.cond.smk = '';
  d.aW = o.w;
  d.res = null;
  autoOpt(0);
  dOpt(1);
  d.opt[1] = {};
  loadTplWeapon(0);
}

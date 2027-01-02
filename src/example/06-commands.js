/* example/06-commands: Commands used by the steps: mv, shot, dmg, vp, cp, ply, st ... */
/* ---------- compile helpers ---------- */
let S = null;
let STEPS = [];
let CH = [];
/* ---------- scenarios: each example mission has its own map, sides, operatives, markers and steps ----------
   scenario(id, d) starts a new one; the step files that follow it add their steps to it.
   d: n (name in the list), mode (tracker game mode), lay (map), side, ops [id, side, short name, x, y, z, extra],
   crit, tac (Crit Op and the Tac Ops of both sides, see tacs() and reveal()), mk (markers), fac (faction rules per side), mkd (marker texts), mkInfo (mission text in the marker pop-up),
   ctl (control value of an operative), ctlx (what changes the total of a side at a marker: [[name, value]]), ctlOn (1 = the label of a marker shows the totals), teams, nm, ops2 (for the tappable words), legend (keys of the tokens to explain), sb (score card line for a side without VP/CP), cp (starting CP). */
const SCN = {},
  SCNL = [];
let SC = null,
  OP0 = [];
/* rule words that belong to one scenario only (tappable in its texts) */
function exw(...l) {
  l.forEach(e => EXW.push(Object.assign(e.slice(), { scn: SC.id })));
}
function useScn(id) {
  SC = SCN[id];
  LAY = SC.lay;
  SIDE = SC.side;
  OP0 = SC.ops;
  FAC = SC.fac;
  MKD = SC.mkd;
  STEPS = SC.STEPS;
  CH = SC.CH;
  OP0.forEach(([id]) => (NAME[id] = DC[id].n));
}
function scenario(id, d) {
  SCN[id] = Object.assign({ id, STEPS: [], CH: [] }, d);
  SCNL.push(id);
  useScn(id);
}
function initState() {
  return {
    ops: OP0.map(([id, s, sh, x, y, z, x2]) =>
      Object.assign(
        {
          id,
          s,
          sh,
          n: DC[id].n,
          mw: DC[id].w,
          w: DC[id].w,
          x,
          y,
          z: z || 0,
          ord: 'C',
          exp: false,
          inc: false,
          off: true,
          tok: [],
        },
        /* the base as on the datacard: diameter in mm -> radius in inches; hs = height beside a figure of 2.08" (shared/heights) */
        { r: Math.round((parseInt(DC[id].base) / 50.8) * 100) / 100, hs: opTall(DC[id].n, parseInt(DC[id].base)) / 2.08 },
        DC[id].op || {},
        x2 || {},
      ),
    ),
    mk: SC.mk.map(m => Object.assign({}, m)),
    mks: {},
    ply: [[], []],
    eq: [],
    vp: [0, 0],
    cp: (SC.cp || [2, 2]).slice(),
    ini: null,
    ov: [],
    f: null,
    ph: '',
    notes: {},
    kills: [0, 0],
    sb: ['', ''],
    tac: null,
  };
}
const O = id => S.ops.find(o => o.id === id);
const WARN = [];
/* ground-level terrain rectangles [x0, y0, x1, y1, piece]: walls (A-F) and low pieces (G-N) */
let WALL = null;
function ground(low) {
  if (!WALL) {
    if (!FIXG) terrain();
    WALL = [FIXG.filter(r => r[4] < 'G'), FIXG.filter(r => r[4] >= 'G')];
  }
  return WALL[low ? 1 : 0];
}
const hitsIn = (L, x, y, r) => L.find(([x0, y0, x1, y1]) => Math.hypot(Math.max(x0 - x, 0, x - x1), Math.max(y0 - y, 0, y - y1)) < r - 0.05);
function hitsWall(x, y, r) {
  return !!hitsIn(ground(), x, y, r);
}
function pathLen(p) {
  let d = 0;
  for (let i = 1; i < p.length; i++) d += Math.hypot(p[i][0] - p[i - 1][0], p[i][1] - p[i - 1][1]);
  return d;
}
let SI = 0;
/* move along a path; checks distance and walls */
function hitsLow(x, y, r) {
  const h = hitsIn(ground(1), x, y, r);
  return h ? h[4] : null;
}
const CEIL = v => Math.ceil(v - 0.005);
function seen(ax, ay, bx, by) {
  const n = 40;
  for (let k = 1; k < n; k++) {
    if (hitsWall(ax + ((bx - ax) * k) / n, ay + ((by - ay) * k) / n, 0.12)) return false;
  }
  return true;
}
function throughDoor(q, a, b) {
  const wall = ground().filter(w => w[4] === q.p),
    /* a door in a wall that runs along x has wall parts left and right of it */
    alongX = wall.some(w => w[1] < q.y && w[3] > q.y && (Math.abs(w[0] - q.x - q.w / 2) < 0.2 || Math.abs(w[2] - q.x + q.w / 2) < 0.2)),
    k = alongX ? 1 : 0,
    c = [q.x, q.y],
    t = (c[k] - a[k]) / (b[k] - a[k] || 1e-9);
  return t > 0 && t < 1 && Math.abs(a[1 - k] + (b[1 - k] - a[1 - k]) * t - c[1 - k]) < q.w / 2;
}
/* true if the whole path could be one straight line past walls and rubble, without entering enemy control range, for no more inches */
function straight(op, p) {
  const a = p[0],
    b = p[p.length - 1],
    n = Math.ceil(Math.hypot(b[0] - a[0], b[1] - a[1]) / 0.1);
  if (p.length < 3) return false;
  for (let k = 0; k <= n; k++) {
    const x = a[0] + ((b[0] - a[0]) * k) / n,
      y = a[1] + ((b[1] - a[1]) * k) / n;
    if (hitsWall(x, y, RR(op)) || hitsLow(x, y, RR(op))) return false;
    if (S.ops.some(q => q.s !== op.s && !q.inc && !q.off && Math.hypot(q.x - x, q.y - y) - RR(op) - RR(q) <= 1)) return false;
  }
  return true;
}
/* move along a path. Rules: each straight increment is rounded up to the next inch; a climb counts its total vertical distance
   rounded up once, minimum 2" (o.climb = vertical inches); a ladder climb (o.ladder) counts 1" in total (Herbert's item 27);
   o.a = word before the distance on the map ("Dash"); the distance itself is always worked out here, never typed in;
   o.back = 1: Fall Back, starts within enemy control range;
   o.fly = 1: the operative is removed and set up again within the distance; o.door = doors passed (Accessible terrain: +1" each); o.drop = height dropped (2" ignored per action, the rest rounded up). Checks Move, walls, rubble, enemy control range. */
function mv(id, pts, o) {
  o = o || {};
  const op = O(id);
  const p = [[op.x, op.y, op.z]].concat(pts);
  let d = 0;
  const inc = [],
    n = []; /* the straight parts only: one label each on the map */
  for (let i = 1; i < p.length; i++) {
    const h = Math.hypot(p[i][0] - p[i - 1][0], p[i][1] - p[i - 1][1]);
    if (h < 0.01) continue;
    inc.push(CEIL(h) + '"');
    n.push(CEIL(h) + '"');
    d += CEIL(h);
  }
  if (o.ladder) {
    inc.push('ladder 1"');
    d += 1;
  } else if (o.climb) {
    const c = Math.max(2, CEIL(o.climb));
    inc.push('climb ' + c + '"');
    d += c;
  }
  if (o.door) {
    inc.push('door ' + o.door + '"');
    d += o.door;
  }
  if (o.drop) {
    const c = CEIL(Math.max(0, o.drop - 2));
    if (c) {
      inc.push('drop ' + c + '"');
      d += c;
    }
  }
  if (o.fly) d = pathLen(p); /* removed and set up again: one straight measurement, no increments */
  if (o.max != null && d > o.max) WARN.push(`step ${SI} ${id}: move counts ${d}" (${inc.join('+')}) > ${o.max}`);
  /* Move of the datacard: +2" for a Charge, −2" when injured (inj: 1 = something ignores that, free: 1 = a rule gives another distance) */
  const lim = DC[id] && DC[id].mv + (o.charge ? 2 : 0) - (op.w * 2 < op.mw && !o.inj ? 2 : 0);
  if (lim && !o.free && (!o.a || o.a === 'Charge') && Math.max(d, 0) > lim) WARN.push(`step ${SI} ${id}: move counts ${d}", its Move allows ${lim}"`);
  if (o.max == null) WARN.push(`step ${SI} ${id}: move without a limit`);
  if (inc.length > 1 && !o.nochk && !o.ladder && !o.climb && !o.drop && straight(op, p)) WARN.push(`step ${SI} ${id}: bend without a reason, the straight line is free`);
  /* doors on the way; the path leads through a door if it changes the side within its width */
  const dr = o.fly ? [] : DOORS.filter(q => p.some((b, i) => i && (b[2] || 0) < 2 && ((p[i - 1][2] || 0) < 2) && throughDoor(q, p[i - 1], b)));
  if (dr.length !== (o.door || 0)) WARN.push(`step ${SI} ${id}: ${dr.length} doors on the way, ${o.door || 0} counted`);
  const foes = S.ops.filter(q => q.s !== op.s && !q.inc && !q.off);
  for (let i = 1; i < p.length; i++) {
    const a = p[i - 1],
      b = p[i];
    const n = Math.max(1, Math.ceil(Math.hypot(b[0] - a[0], b[1] - a[1]) / 0.1));
    let wall = false,
      low = false,
      cr = false;
    for (let k = 0; k <= n; k++) {
      const x = a[0] + ((b[0] - a[0]) * k) / n,
        y = a[1] + ((b[1] - a[1]) * k) / n,
        z = (a[2] || 0) + (((b[2] || 0) - (a[2] || 0)) * k) / n;
      /* at a door only the centre of the base has to fit (Accessible terrain) */
      const near = dr.some(q => Math.hypot(q.x - x, q.y - y) < 1.4);
      if (!o.nochk && !o.fly && !wall && z < 2 && hitsWall(x, y, near ? 0.1 : RR(op))) {
        WARN.push(`step ${SI} ${id}: path hits wall near ${x.toFixed(1)},${y.toFixed(1)}`);
        wall = true;
      }
      if (!low && z < 0.4) {
        const pc = o.over || o.fly ? null : hitsLow(x, y, RR(op));
        if (pc) {
          WARN.push(`step ${SI} ${id}: base crosses terrain ${pc} near ${x.toFixed(1)},${y.toFixed(1)}`);
          low = true;
        }
      }
      const last = i === p.length - 1 && k === n;
      if (!cr && !o.charge && (!o.fly || last) && (!o.back || last))
        foes.forEach(q => {
          if (!cr && Math.hypot(q.x - x, q.y - y) - RR(op) - RR(q) <= 1 && Math.abs((q.z || 0) - z) < 2 && seen(x, y, q.x, q.y)) {
            WARN.push(`step ${SI} ${id}: within control range of ${q.id} near ${x.toFixed(1)},${y.toFixed(1)}`);
            cr = true;
          }
        });
    }
  }
  if (o.charge) {
    const L = p[p.length - 1];
    if (!foes.some(q => Math.hypot(q.x - L[0], q.y - L[1]) - RR(op) - RR(q) <= 1))
      WARN.push(`step ${SI} ${id}: charge does not end in control range`);
  }
  const L = p[p.length - 1];
  op.mvd = (op.mvd || 0) + d;
  if (o.charge) op.chg = 1;
  op.x = L[0];
  op.y = L[1];
  op.z = L[2] || 0;
  S.ops.forEach(q => {
    if (q !== op && !q.inc && !q.off && Math.hypot(q.x - op.x, q.y - op.y) < RR(q) + RR(op) - 0.02 && Math.abs((q.z || 0) - op.z) < 1)
      WARN.push(`step ${SI} ${id} overlaps ${q.id} (${Math.hypot(q.x - op.x, q.y - op.y).toFixed(2)})`);
  });
  S.ov.push({ k: 'mv', p: p.map(q => [q[0], q[1], (q[2] || 0) + 0.06]), c: op.s, n, l: o.fly ? 'Fly ' + fmt(d) : (o.a ? o.a + ' ' : '') + (inc.length > 1 ? inc.join(' + ') + ' = ' : '') + d + '"' });
  return d;
}
function put(id, x, y, z) {
  const op = O(id);
  op.x = x;
  op.y = y;
  op.z = z || 0;
  op.off = false;
}
/* radius of a circle that shows r" around a 20 mm marker (the distance counts from its edge) */
const around = r => MR + r;
/* distance between two operatives (bases, seen from above) or an operative and a point with a radius r */
function gap(a, b, r) {
  const A = O(a),
    B = typeof b === 'string' ? O(b) : { x: b[0], y: b[1], r: r == null ? MR : r };
  return Math.max(0, Math.hypot(A.x - B.x, A.y - B.y) - RR(A) - RR(B));
}
/* a shot; o.seen = the straight line crosses a wall, but part of the target can be seen (checked with tools/los.cjs); o.nochk = no check */
function shot(a, b, l, o) {
  const A = O(a),
    B = O(b);
  o = o || {};
  /* distance as in the rules: between the closest parts of the two bases */
  if (!o.noatk) atq('s', a, b, l, 0, o);
  const ds = gap(a, b),
    wn = String(l || '').split(' (')[0].toLowerCase(),
    w = l && DC[a].wp.find(x => x.n.toLowerCase().includes(wn)),
    rg = w && w.r.match(/Range (\d+)"/);
  if (rg && ds > +rg[1] + 0.005) WARN.push(`step ${SI} ${a}->${b}: ${ds.toFixed(1)}" is out of range ${rg[1]}"`);
  S.ov.push({
    k: 'sh',
    id: [a, b],
    a: [A.x, A.y, (A.z || 0) + 1.6 * (A.hs || 1)],
    b: [B.x, B.y, (B.z || 0) + 1.3 * (B.hs || 1)],
    c: A.s,
    l: (l ? l + ' · ' : '') + fmt(ds),
  });
  if (!o.nochk && (A.z || 0) < 2 && (B.z || 0) < 2) {
    const n = 60;
    for (let k = 6; k < n - 6; k++) {
      const x = A.x + ((B.x - A.x) * k) / n,
        y = A.y + ((B.y - A.y) * k) / n;
      if (hitsWall(x, y, 0.06) && !o.seen) {
        WARN.push(`step ${SI} LoS ${a}->${b} crosses wall near ${x.toFixed(1)},${y.toFixed(1)}`);
        break;
      }
    }
  }
}
function ord(id, v) {
  O(id).ord = v;
}
function ex(id) {
  O(id).exp = true;
}
/* the rules of the sequence, checked while the examples are built: who can be activated or counteract now (players only) */
const rdy = s => S.ops.filter(q => q.s === s && !q.inc && !q.off && !q.exp);
/* both sides are players */
const VS = () => /^(pvp|nvs)$/.test(SC.mode);
function act(id, v) {
  const o = O(id),
    L = S.seq;
  if (o.exp) WARN.push(`step ${SI} ${id}: activated twice in this Turning Point`);
  if (VS()) {
    if (!L && o.s !== S.ini) WARN.push(`step ${SI} ${id}: the player with the initiative activates first`);
    if (L && L.s === o.s && rdy(1 - o.s).length) WARN.push(`step ${SI} ${id}: the other player has ready operatives and would be next`);
  }
  S.seq = { s: o.s, k: 'a' };
  ord(id, v);
  o.act = true;
  o.srm = inSermon(id) ? 1 : 0;
}
/* counteract: one free 1AP action of an expended operative, between two activations of the other player */
function ctr(id, v) {
  const o = O(id),
    L = S.seq,
    ast = /Astartes/.test(JSON.stringify(FAC[o.s]));
  const no = !o.exp
    ? 'it is not expended'
    : o.ctd
      ? 'it has already counteracted in this Turning Point'
      : rdy(o.s).length
        ? 'its player still has ready operatives'
        : VS() && !rdy(1 - o.s).length
          ? 'the other player has no ready operative'
          : VS() && (!L || L.s === o.s)
            ? 'it is not its turn'
            : (v || o.ord) !== 'E' && !ast
              ? 'it has a Conceal order'
              : '';
  if (no) WARN.push(`step ${SI} ${id}: cannot counteract, ${no}`);
  if (v) ord(id, v);
  S.seq = { s: o.s, k: 'c' };
  o.ctd = true;
  o.mvd = o.chg = 0;
  o.srm = inSermon(id) ? 1 : 0;
}
function dmg(id, n) {
  const o = O(id);
  o.w = Math.max(0, o.w - n);
  if (!o.w) {
    o.inc = true;
    if (o.s < 2) S.kills[1 - o.s]++;
  }
  return o.w;
}
function heal(id, n) {
  const o = O(id);
  o.w = Math.min(o.mw, o.w + n);
  return o.w;
}
function tok(id, t) {
  const o = O(id);
  if (!o.tok.includes(t)) o.tok.push(t);
}
function untok(id, t) {
  const o = O(id);
  o.tok = o.tok.filter(x => x !== t);
}
/* Goremonger Gore Tank: 0 empty, 1 half, 2 full (shown as a token) */
function gt(id, n) {
  const o = O(id);
  o.tok = o.tok.filter(x => !/^g[012]$/.test(x)).concat('g' + Math.max(0, Math.min(2, n)));
}
function vp(s, n) {
  S.vp[s] += n;
}
/* a ploy is used: s = side, t = S or F, n = its name as in the tracker, with the selected option after a colon */
function ply(s, t, n) {
  (S.ply = S.ply || [[], []])[s].push({ t, n, k: n.split(':')[0], nw: 1 });
}
function cp(s, n) {
  S.cp[s] += n;
}
/* the Tac Ops (tac of the scenario) are chosen, still hidden / side s reveals its Tac Op: shown in the row below the score cards */
function tacs() {
  S.tac = [0, 0];
}
function reveal(s) {
  S.tac[s] = 1;
}
function eqAdd(e) {
  S.eq.push(e);
}
function eqDel(id) {
  S.eq = S.eq.filter(e => e.id !== id);
}
function eqGet(id) {
  return S.eq.find(e => e.id === id);
}
function sec(m, s) {
  (S.mks[m] = S.mks[m] || {}).sec = s;
}
function mkf(m, k, v) {
  (S.mks[m] = S.mks[m] || {})[k] = v;
}
/* the marker leaves the killzone */
function unmk(m) {
  S.mk = S.mk.filter(x => x.id !== m);
}
/* who controls a marker, always worked out from the positions, never typed in: for each side { l: [[operative, value, note]], x: [[name, value]], t: total } */
function control(m, S) {
  const sum = l => l.reduce((a, x) => a + x[1], 0);
  return SIDE.map((_, s) => {
    const l = S.ops
        .filter(o => o.s === s && !o.inc && !o.off && (o.z || 0) < 1 && Math.hypot(o.x - m.x, o.y - m.y) <= 1 + RR(o) + BR + 0.05)
        .map(o => [o].concat(SC.ctl(o))),
      x = SC.ctlx ? SC.ctlx(m, s, S, l) : [];
    return { l, x, t: sum(l) + sum(x) };
  });
}
/* index of the side that controls it, -1 = nobody */
const holds = c => {
  const b = Math.max(...c.map(x => x.t));
  return b > 0 && c.filter(x => x.t === b).length === 1 ? c.findIndex(x => x.t === b) : -1;
};
/* the sum in words, one line for each side */
const ctlList = c =>
  UL(
    c
      .map((x, s) => [x, s])
      .filter(([x]) => x.l.length)
      .map(([x, s]) => `${SIDE[s].n}: ${x.l.map(([o, v, t]) => `${LK('op:' + o.id, o.n)} ${v}${t ? ` (${t})` : ''}`).join(' + ')}${x.x.map(([n, v]) => ` ${v < 0 ? '−' + -v : '+' + v} (${n})`).join('')} = <b>${x.t}</b>`),
  );
/* box for the text of a step: who controls marker m */
function CT(m, h) {
  const k = S.mk.find(x => x.id === m),
    c = control(k, S),
    w = holds(c);
  return `<div class="kx-rule"><b>Who controls ${LK('mk:' + m, k.lb)}?</b>${ctlList(c)}<b>${w < 0 ? 'Nobody controls it.' : SIDE[w].n.split(' + ')[0] + (/s$/.test(SIDE[w].n.split(' + ')[0]) ? ' control it.' : ' controls it.')}</b>${h ? ' ' + h : ''}</div>`;
}
function ring(x, y, r, l, c, top) {
  S.ov.push({ k: 'rg', x, y, r, l, c, top });
}
function note(k, h) {
  S.notes[k] = h;
}
function readyAll() {
  S.ops.forEach(o => {
    if (S.seq && !o.exp && !o.inc && !o.off && o.s < 2) WARN.push(`step ${SI} ${o.id}: was not activated in the last Turning Point`);
    o.exp = o.exp0 = o.ctd = false;
    o.mvd = o.chg = o.srm = 0;
    if (o.inc) o.gone = true;
  });
  S.ply = [[], []];
  S.seq = null;
}
function fo(id, d, o) {
  const op = typeof id === 'string' ? O(id) : null;
  const p = op ? { x: op.x, y: op.y, z: op.z || 0 } : { x: id[0], y: id[1], z: 0 };
  return Object.assign(p, { d: d || 20 }, o || {});
}
/* step */
function st(o) {
  STEPS.push(o);
}
function chap(n) {
  CH.push([STEPS.length, n]);
}
/* text helpers */
const P = s => `<p>${s}</p>`;
const R = (n, s) => `<div class="kx-rule"><b>${n}</b> ${s}</div>`;
/* length of the n-th move of this step as worked out by mv(), for the text */
const ML = n => (S.ov.filter(x => x.k === 'mv')[n || 0] || { l: '?' }).l.replace(/^[A-Za-z: ]+/, '');
const LK = (k, s) => `<a href="#" data-pk="${k}" onclick="return false">${s}</a>`;
/* dice in words: c6 critical, n4 normal, f1 fail, x3 discarded, a retained without rolling, cv cover save, r1>n5 re-rolled.
   Changed by a rule: n5>c:Severe, f2>n:Punishing, a:Accurate (names with _ instead of a space); looks like the dice of the tracker */
function dspec(s) {
  return s
    .split(' ')
    .filter(Boolean)
    .map(t => {
      if (t === 'a') return `<span class="die n auto" title="automatic normal success">A</span>`;
      if (t === 'cv') return `<span class="die n auto" title="cover save">🛡</span>`;
      let m = t.match(/^(.*?)(?:>([cnfx]))?:([^:]+)$/);
      if (m) {
        const was = m[1] === 'a' || m[1] === 'cv' ? 'n' : m[1].slice(-2, -1),
          now = m[2] || was;
        return KT_UI.dieBox(dspec(m[1]).replace(/class="die \w/, 'class="die ' + now), was, now, m[3].split(/\+(?=[A-Z])/).map(n => n.replace(/_/g, ' ')));
      }
      m = t.match(/^r(\d)>([cnf])(\d)$/);
      if (m) return `<span class="die ${m[2]} rr" title="re-rolled, was ${m[1]}">${m[3]}<sup>${m[1]}↻</sup></span>`;
      m = t.match(/^([cnfx])(\d)$/);
      return m ? `<span class="die ${m[1]}">${m[2]}</span>` : esc(t);
    })
    .join('');
}
function DI(rows, res) {
  return `<div class="res kx-dice">${rows.map(([l, s]) => `<div class="dl">${l}</div><div class="dice">${dspec(s)}</div>`).join('')}${res ? `<div class="rs">${res}</div>` : ''}</div>`;
}
/* a fight, one success at a time: FI([attacker, wounds], [defender, wounds], [[who, kind, damage, sentence, wounds regained], ...]), kinds see shared/fight.js */
function FI(a, b, l) {
  const sd = [a, b].map(([id, w]) => ({ n: LK('op:' + id, O(id).n.replace(/^(Plague Marine|Goremonger|Sanctifier|(Assault |Heavy )?Intercessor) | Dreadnought| ".*| \(|\)/g, x => (x === ' (' ? ' ' : ''))), c: SIDE[O(id).s].c, w, m: O(id).mw }));
  return `<h3 class="kx-fh">The fight, one success at a time</h3>` + fightList(sd, l.map(x => (typeof x === 'string' ? x : { s: x[0] === a[0] ? 0 : 1, k: x[1], d: x[2] || 0, t: x[3], h: x[4] })));
}
const UL = a => `<ul>${a.map(x => `<li>${x}</li>`).join('')}</ul>`;
/* how to use the example game: in the first step of the first example and of the most detailed one */
const HOWTO = UL([
  '<b>Next</b> (or the → key) moves on by one step. The camera follows the action.',
  '<b>Tap anything</b> on the battlefield: an operative, a marker, a piece of equipment or a terrain piece. A window explains it and what it means right now.',
  'Dashed arrows show moves with their length, dotted lines show shots with the distance, both in the colour of the player. Above each miniature: order (crosshair = Engage, shield = Conceal), name, tokens and the wounds as a line.',
  'One finger moves the map, two fingers zoom, turn and tilt it (mouse: drag, scroll, Shift-drag). "Map view" shows the killzone from above.',
]);
const NAME = {};
const N = id => LK('op:' + id, (O(id) || { sh: id }).sh);
/* phase labels */
const PH = (tp, p) => (tp ? `TP ${tp} · ${p}` : p);
const SP = 'Strategy phase',
  FP = 'Firefight phase';

/* dice/free: Free mode of the Dice tab: any team, datacard, weapon and rule can be selected by hand, nothing depends on the game */
/* One selection for the tabs Dice, Operatives and Ploys & Equipment (Herbert, 1 Jan 2027): the teams, equipment and Chapter Tactics chosen in one of them are chosen in all.
   S.free = { on, d: dice state like S.dice, team: [attacker, target], op: [datacard of each side or null], fx: [{ key of freeCat: 1 }, ..], tg: 'side|id', of: kill teams of the Operatives tab (ui/ops-free) }.
   It never changes the game, except with the buttons of the box "Change the game". Its dice are not part of Undo.
   op = { n name, sv, w, mw, wp weapons, ab, id: [side, id] of an operative in the game, k key in the list } */
const FREETM = '_n';
function freeS() {
  if (!S.free) S.free = { on: 0, d: null, team: ['', ''], op: [null, null], fx: [{}, {}], tg: '' };
  if (!S.free.d || !S.free.d.cond) S.free.d = Object.assign(defD(), { ds: 1 });
  if (!S.free.of) ofInit(S.free);
  return S.free;
}
const freeIs = () => !!((S.free || S.ofree) && freeS().on);
/* runs f with the dice of the free mode and without the game, so that only what is selected applies */
function freeDo(f) {
  if (FRM) return f();
  const F = freeS(),
    keep = [S.g, S.dice, S.cfg];
  S.g = null;
  S.dice = F.d;
  S.cfg = Object.assign({}, keep[2], { mode: 'pvp', p: [0, 1].map(i => Object.assign(defP(i), { name: i ? 'Defender' : 'Attacker', team: TD[F.team[i]] ? F.team[i] : '' })) });
  FRM = true;
  FRON = [freeOn(F, 0), freeOn(F, 1)];
  try {
    freeSync();
    return f();
  } finally {
    F.d = S.dice;
    [S.g, S.dice, S.cfg] = keep;
    FRM = false;
  }
}
/* a tap or input belongs to the free mode */
const freeEl = t => !FRM && freeIs() && (!!(t.closest && t.closest('.frm')) || !!(t.dataset || {}).free);
/* selected rules -> state that the dice helper reads */
function freeSync() {
  const d = S.dice;
  d.as = 0;
  d.ds = 1;
  d.aop = d.dop = '';
  d.fx = { ros: [0, 1].map(i => (fmL(i, 'fx').some(e => e.p.fx === 'ros') ? 1 : 0)) };
  fmL(0, 'fx').forEach(e => e.p.fx !== 'ros' && (d.fx[e.p.fx] = 1));
  fmL(1, 'fx').forEach(e => /^(trans|subh)$/.test(e.p.fx) && (d.fx[e.p.fx] = 1));
  d.opt = [0, 1].map(i => ({ ih: !!fm(i, 'ih'), dr: !!(fm(i, 'dr') || fm(i, 'sick')), red4: !!fm(i, 'red4'), cap8: !!fm(i, 'cap8'), dcrit5: !!fm(i, 'crit5'), pois: !!fm(1 - i, 'tox') }));
  d.cond.stl = fm(1, 'ct:Stealthy') || 'extra';
}
/* number of dice that were rolled: when a change makes it another one, the roll no longer fits */
const freeNum = () => JSON.stringify([atkOf('aw'), accOf(0).A, S.dice.mode === 'fight' && [atkOf('dw'), accOf(1).A]]);
function freeKeep(f) {
  const n = freeDo(freeNum);
  f();
  freeDo(() => {
    const R = S.dice.res;
    if (!R) return;
    if (freeNum() !== n) {
      S.dice.res = null;
      toast('The number of attack dice has changed: roll again.');
    } else if (!R.f) while (R.d.length < 3 + nXdef()) R.d.push({ v: d6(), fresh: 1 });
  });
}
/* ---------- teams, operatives, weapons ---------- */
/* the datacard of an operative of the game */
function freeOpG(s, o) {
  const t = tplOf(s, o);
  return { n: o.name, sv: (t && t.sv) || 4, w: o.w, mw: o.mw, wp: (t && t.wp) || [], ab: (t && t.ab) || [], id: [s, o.id], k: `g|${s}|${o.id}` };
}
const freeGOp = x => (x && g() && ((g().ops[x[0]] || []).find(o => o.id == x[1]))) || null;
/* the datacards of a team: [key, name, card] */
function freeCards(team) {
  if (team === FREETM) return Object.entries(NPOD).map(([k, d]) => ['c|' + k, d[1], { n: d[1], sv: d[4], w: d[5], mw: d[5], wp: d[9], ab: d[11] || [] }]);
  return ((TD[team] || {}).ops || []).map(o => ['c|' + o.k, o.n, { n: o.n, sv: o.sv, w: o.w, mw: o.w, wp: o.wp, ab: o.ab }]);
}
/* everything that can be used as a weapon: the datacard, grenades, and melee weapons that equipment allows to throw */
function freeWps(side, ty) {
  const F = freeS(),
    td = TD[F.team[side]],
    c = F.op[side];
  if (!c) return [];
  const L = c.wp.slice();
  EQUIP.filter(e => e[4]).forEach(e => L.push(e[4]));
  Object.values((td && td.xw) || {}).forEach(w => L.push(w));
  ((td && td.eq) || []).filter(e => (e[2] || {}).thr).forEach(e => c.wp.filter(w => w[1] === 'M' && e[2].thr.includes(w[0])).forEach(w => L.push([w[0], 'R', ...w.slice(2, 6), ['Range 2"'].concat((w[6] || '').split(', ').filter(x => x && x !== 'Brutal')).join(', '), { thr: 1 }])));
  return L.filter((w, i) => w[1] === ty && L.findIndex(y => y[0] === w[0] && y[1] === ty) === i);
}
const freeTy = side => (side || freeS().d.mode === 'fight' ? 'M' : 'R');
function freeWp(side, n) {
  const d = freeS().d,
    L = freeWps(side, freeTy(side)),
    x = n ? L.find(w => w[0] === n) : L[0];
  if (x) d[side ? 'dw' : 'aw'] = wpObj(x);
  else if (!n && freeS().op[side]) d[side ? 'dw' : 'aw'] = defW(side ? 4 : 3);
}
/* the operatives selected in the Operatives tab, with their weapons, equal ones once: [key, name, card] */
function freeRoster(side) {
  const F = freeS(),
    p = F.of.p[side],
    td = TD[p.team],
    L = [];
  if (!td || p.team !== F.team[side]) return L;
  p.roster.forEach(r => {
    const t = td.ops.find(x => x.k === r.tpl);
    if (!t) return;
    const wp = loTpl(t, r).wp,
      q = JSON.stringify([t.k, wp]);
    if (!L.some(x => x[3] === q)) L.push(['r|' + r.id, t.n + ((r.lo || []).filter(Boolean).length ? ` (${r.lo.filter(Boolean).join(', ')})` : ''), { n: t.n, sv: t.sv, w: t.w, mw: t.w, wp, ab: t.ab }, q]);
  });
  return L;
}
/* k = key of the list, '' = no operative */
function freePick(side, k) {
  const F = freeS(),
    d = F.d,
    r = String(k).split('|');
  let c = null;
  if (r[0] === 'g') {
    const o = freeGOp([+r[1], r[2]]);
    if (o) {
      const tm = isTeamOp(o) ? teamOf(+r[1]) : FREETM;
      if (tm !== F.team[side]) freeTeam(side, tm);
      c = freeOpG(+r[1], o);
      d.cond[side ? 'injD' : 'injA'] = isInj(o);
      if (side) {
        d.cond.tord = o.order;
        F.tg = r[1] + '|' + r[2];
      }
    }
  } else if (k) {
    c = Object.assign({ k }, (freeRoster(side).concat(freeCards(F.team[side])).find(x => x[0] === k) || [])[2]);
    d.cond[side ? 'injD' : 'injA'] = false;
  }
  F.op[side] = c;
  if (c) {
    d[side ? 'dW' : 'aW'] = c.w || 1;
    if (side) d.sv = c.sv;
    freeWp(side);
  }
  d.res = null;
}
function freeTeam(side, t) {
  const F = freeS();
  F.team[side] = t;
  F.op[side] = null;
  F.fx[side] = {};
  F.d.res = null;
  ofTeam(side);
  ofToFx(side);
}
/* starts with what the dice helper already knows: operatives, weapons, conditions, Strategy Ploys in use and rules that are always on */
function freeTake() {
  const F = freeS(),
    d = D(),
    G = g();
  F.d = Object.assign(JSON.parse(JSON.stringify(d)), { res: null, q: '' });
  const c = JSON.stringify(d.cond);
  [0, 1].forEach(i => {
    const s = i ? d.ds : d.as,
      o = dOp(i),
      w = JSON.stringify(d[i ? 'dw' : 'aw']);
    ofClear(i);
    freeTeam(i, o && !isTeamOp(o) ? FREETM : teamOf(s) || '');
    if (o) freePick(i, `g|${s}|${o.id}`);
    F.d[i ? 'dw' : 'aw'] = JSON.parse(w);
    const on = new Set();
    if (G && F.team[i] !== FREETM && S.cfg.p[s]) {
      S.cfg.p[s].ploys.filter(x => x.t === 'S' && G.used[s][x.id]).forEach(x => on.add(x.n + '|' + (pch(s, x.n) || '')));
      Object.keys(CTX).forEach(k => o && ctO(s, o, k) && on.add(k + '|' + (k === 'Stealthy' ? (d.cond.stl === 'crit' ? 'critical cover save' : 'additional cover save') : '')));
      const O = o ? dOpt(i) : {};
      [['dr', 'Disgustingly Resilient'], ['cap8', 'Runes of Khorne'], ['dcrit5', 'Repulsive Fortitude'], ['red4', 'Ministorum Sermon']].forEach(([k, n]) => O[k] && on.add(n + '|'));
      if (o && o.gore) ['Enhanced Violence', 'Augmented Endurance'].forEach(n => on.has(n + '|') && on.add(n + '|' + (o.gore > 1 ? 'full tank' : 'half tank')));
    }
    freeCat(F.team[i], F.op[i]).forEach(e => on.has(e.n + '|' + e.x) && (F.fx[i][e.key] = 1));
    ofFromFx(i);
  });
  F.d.cond = JSON.parse(c);
}
/* ---------- display ---------- */
const freeSw = () =>
  `<div class="row frsw"><div class="seg" role="group" aria-label="Mode of this tab"><button data-a="fm:on" data-v="0" class="${freeIs() ? '' : 'on'}" aria-pressed="${!freeIs()}">With the game</button><button data-a="fm:on" data-v="1" class="${freeIs() ? 'on' : ''}" aria-pressed="${freeIs()}">Free mode</button></div>${ib('free', 'Explain the free mode')}${freeIs() ? '<button class="mini" data-a="fm:reset" aria-label="Reset the free mode">Reset all</button>' : ''}</div>`;
const freeInfo = () => ({
  t: 'Free mode',
  s: 'Dice, Operatives, Ploys & Equipment',
  h: `<p>Select any team, operative, weapon and rule yourself. Every ploy, faction rule, equipment and ability can be switched on.</p><ul class="rl"><li>The three tabs share one selection: a team, equipment or Chapter Tactic chosen in one of them is chosen in all.</li><li>In the Operatives tab you put together a kill team with the official selection rules. The Dice tab lists its operatives first.</li><li>Rules that change the dice are calculated.</li><li>The game only changes when you tap a button in “Change the game”. Those steps can be undone.</li><li>“Reset all” clears the whole selection of the free mode in the three tabs. The game stays as it is.</li></ul>`,
});
const FREEG = [['S', 'Strategy Ploys'], ['F', 'Firefight Ploys'], ['R', 'Faction rules'], ['A', 'Operative abilities'], ['E', 'Equipment'], ['M', 'Nemesis rules']];
/* name of a side */
const freeWho = i => (!i ? 'Attacker' : freeS().d.mode === 'shoot' ? 'Target' : 'Defender');
const freeTName = i => (freeS().team[i] === FREETM ? 'Nemesis and NPOs' : TEAM[freeS().team[i] || freeS().of.p[i].team] || (freeS().of.p[i].team ? 'Own team' : 'no team'));
/* the kill team of a side, in the Dice tab and in the Ploys & Equipment tab */
const freeTeamSel = i =>
  pickSel('Team', `data-a2="team" data-frs="${i}"`, [['', 'No team']].concat(TEAMS.flatMap(([g, l]) => l.filter(x => TD[x[1]]).map((x, j) => [x[1], x[0], 'su|tm|' + x[1], clsOf(x[1]), 0, j ? '' : g])), [[FREETM, 'Nemesis and NPOs', '', '', 0, 'Without a kill team']]), freeS().team[i], { k: 'frt-' + i, none: 'No team' });
const freeCol = i => (i ? 'var(--p1)' : 'var(--p0)');
/* does the rule change the dice of this attack? */
const freeFits = (e, i) => (e.v || []).some(v => v[0].includes(freeS().d.mode === 'shoot' ? 's' : 'f') && v[1].includes(i ? 'd' : 'a'));
/* the rules of one side as switches, grouped */
function freeRules(i) {
  const F = freeS(),
    L = freeCat(F.team[i], F.op[i]),
    n = L.filter(e => F.fx[i][e.key]).length;
  const chip = e => {
    const on = !!F.fx[i][e.key];
    return `<span class="frc"><button class="tk${on ? ' on' : ''}" data-a="fm:fx" data-s="${i}" data-k="${esc(e.key)}" aria-pressed="${on}">${srcB(e.g)} ${on ? '✓ ' : ''}${esc(e.n)}${e.x ? ': ' + esc(e.x) : ''}</button>${e.k ? ib(e.k, e.n + ' reveal') : ''}</span>`;
  };
  return `<div class="frg">${FREEG.map(([g, t]) => {
    const l = L.filter(e => e.g === g),
      k = `fr-${i}-${g}`,
      m = l.filter(e => F.fx[i][e.key]).length,
      a = l.filter(e => freeFits(e, i)),
      b = l.filter(e => !freeFits(e, i)).sort((x, y) => y.me - x.me);
    return l.length
      ? `<details class="sm fold" data-k="${k}" ${OPEN.has(k) ? 'open' : ''}><summary>${t}${m ? ` <b class="frn">${m} on</b>` : ''}</summary>${a.length ? `<p class="hint">Changes these dice:</p><div class="fxr">${a.map(chip).join('')}</div>` : ''}${b.length ? `<p class="hint">${a.length ? 'No effect on these dice, shown with their text' : 'Shown with their text, you resolve them'}:</p><div class="fxr">${b.map(chip).join('')}</div>` : ''}</details>`
      : '';
  }).join('')}${n ? `<button class="mini" data-a="fm:none" data-s="${i}">Switch all off (${n})</button>` : ''}</div>`;
}
function freeSide(i) {
  const F = freeS(),
    d = F.d,
    shoot = d.mode === 'shoot',
    c = F.op[i],
    G = g(),
    W = i ? 'dw' : 'aw',
    wps = !i || !shoot ? freeWps(i, freeTy(i)) : [],
    o = (k, n) => `<option value="${esc(k)}" ${(c ? c.k : '') === k ? 'selected' : ''}>${esc(n)}</option>`,
    mine = freeRoster(i),
    ops = `<select data-a2="op" data-frs="${i}" aria-label="Operative"><option value="">Own values</option>${mine.length ? `<optgroup label="Selected in the Operatives tab">${mine.map(x => o(x[0], x[1])).join('')}</optgroup>` : ''}${G ? [0, 1, 2].filter(s => (G.ops[s] || []).length).map(s => `<optgroup label="In the game: ${esc(pname(s))}">${G.ops[s].filter(x => !x.inc).map(x => o(`g|${s}|${x.id}`, `${x.name} (${x.w}/${x.mw} W)`)).join('')}</optgroup>`).join('') : ''}${F.team[i] ? `<optgroup label="All datacards">${freeCards(F.team[i]).map(x => o(x[0], x[1])).join('')}</optgroup>` : ''}</select>`;
  const inj = `<label class="ckl"><input type="checkbox" data-df="cond.${i ? 'injD' : 'injA'}" ${d.cond[i ? 'injD' : 'injA'] ? 'checked' : ''}> Injured</label>`,
    wnd = `<label class="ckl">Wounds <input type="number" min="1" max="60" data-df="${i ? 'dW' : 'aW'}" value="${d[i ? 'dW' : 'aW']}" style="width:70px"></label>`;
  const fold = `frw-${i}`;
  return `<div class="pbox" style="--c:${freeCol(i)}"><h3>${freeWho(i)}</h3>${freeTeamSel(i)}<div class="fg">${ops}</div>${
    wps.length ? `<div class="wpick"><div class="acts">${wps.map(x => `<button data-a="fm:wp" data-s="${i}" data-n="${esc(x[0])}" class="${d[W].n === x[0] ? 'on' : ''}" aria-pressed="${d[W].n === x[0]}">${esc(x[0])}<i>${x[2]}× ${x[3]}+ ${x[4]}/${x[5]}</i></button>`).join('')}</div></div>` : ''
  }${!i || !shoot ? (wps.length ? `<details class="sm fold" data-k="${fold}" ${OPEN.has(fold) ? 'open' : ''}><summary>Change weapon values</summary>${freeDo(() => weapHtml(W, i))}</details>` : freeDo(() => weapHtml(W, i))) + freeDo(() => activeRules(W) + xRules(S.dice[W])) : ''}
  <div class="row" style="margin-top:6px">${i && shoot ? `<label class="ckl">Save <select data-df="sv" data-num="1" style="width:auto">${[2, 3, 4, 5, 6].map(v => `<option value="${v}" ${d.sv == v ? 'selected' : ''}>${v}+</option>`).join('')}</select></label><label class="ckl">Order <select data-df="cond.tord" style="width:auto"><option value="E" ${d.cond.tord === 'E' ? 'selected' : ''}>Engage</option><option value="C" ${d.cond.tord === 'C' ? 'selected' : ''}>Conceal</option></select></label>` : inj}${i || !shoot ? wnd : ''}${shoot ? '' : freeDo(() => assHtml(i ? 'D' : 'A'))}</div>
  <h4 class="ask">Rules in effect</h4>${freeRules(i)}</div>`;
}
/* selected rules that the dice do not show: text and rolls */
function freeHand() {
  const F = freeS(),
    L = [0, 1].flatMap(i => freeOn(F, i).filter(e => !freeFits(e, i)).map(e => [i, e]));
  return L.length
    ? `<div class="box"><h3>Resolve these yourself</h3><ul class="frh">${L.map(([i, e]) => `<li>${srcB(e.g)}<div><b style="color:${freeCol(i)}">${esc(e.n)}</b>${e.k ? ib(e.k, e.n + ' reveal') : ''} <span class="sm">${esc(e.t)}</span>${(r => (r.length ? `<div class="row">${r.map(x => rollBtn(x, e.n)).join('')}</div>` : ''))(freeRolls(e.t))}</div></li>`).join('')}</ul></div>`
    : '';
}
/* names of both sides in a fight */
function freeNames() {
  const n = freeS().op.map((c, i) => (c ? c.n : i ? 'Defender' : 'Attacker'));
  return n[0] === n[1] ? [n[0] + ' (attacker)', n[1] + ' (defender)'] : n;
}
/* damage of the roll: [to the attacker, to the target] */
function freeDmg() {
  return freeDo(() => {
    const R = S.dice.res;
    if (!R) return null;
    const hot = R.hot && R.hot < effHit(0).h ? R.hot * 2 : 0;
    if (S.dice.mode === 'fight') return R.f && R.f.done ? R.f.dmg.slice() : null;
    const A = evalAtk(0, R.a),
      P = defPlan(A);
    return [hot, resolveShot(A, R.d.slice(0, P.roll), P).dmg];
  });
}
/* the only place where the free mode changes the game, always as a step that can be undone */
function freeGame() {
  const G = g();
  if (!G) return '';
  const F = freeS(),
    dm = freeDmg(),
    all = [0, 1, 2].flatMap(s => (G.ops[s] || []).map(o => [s, o])),
    cur = all.find(([s, o]) => F.tg === s + '|' + o.id);
  const hit = dm
    ? [0, 1]
        .map(i => {
          const o = F.op[i] && freeGOp(F.op[i].id);
          return o && dm[i] && !o.inc ? `<button class="pri" data-a="fm:dmg" data-s="${F.op[i].id[0]}" data-id="${esc(o.id)}" data-v="${dm[i]}">${dm[i]} damage to ${esc(o.name)}</button>` : '';
        })
        .join('')
    : '';
  return `<div class="box"><h3>Change the game</h3>${hit ? `<div class="row">${hit}</div>` : ''}<select data-a2="tg" aria-label="Operative to change"><option value="">Select an operative …</option>${[0, 1, 2].filter(s => (G.ops[s] || []).length).map(s => `<optgroup label="${esc(pname(s))}">${G.ops[s].map(o => `<option value="${s}|${esc(o.id)}" ${F.tg === s + '|' + o.id ? 'selected' : ''}>${esc(o.name)} (${o.w}/${o.mw} W)</option>`).join('')}</optgroup>`).join('')}</select>${
    cur ? `<div class="frpm"><span>Wounds</span>${wBtn(cur[0], cur[1], -1)}<b>${cur[1].w}/${cur[1].mw}</b>${wBtn(cur[0], cur[1], 1)}</div>${cur[1].inc ? '' : `<button data-a="info" data-k="fx|${cur[0]}|${esc(cur[1].id)}">Tokens and effects</button>`}` : ''
  }${[0, 1].filter(s => !gbNpo(s)).map(s => `<div class="frpm"><span style="color:${col(s)}">${esc(pname(s))}</span><button data-a="cp" data-s="${s}" data-d="-1" aria-label="${esc(pname(s))} loses 1CP">−</button><b>${G.cp[s]}CP</b><button data-a="cp" data-s="${s}" data-d="1" aria-label="${esc(pname(s))} gains 1CP">+</button></div>`).join('')}</div>`;
}
/* the Dice tab in the free mode */
function freeDiceHtml() {
  const d = freeS().d,
    shoot = d.mode === 'shoot',
    h = `<div class="frm"><div class="row" style="margin:10px 0"><div class="seg"><button data-a="d-mode" data-v="shoot" class="${shoot ? 'on' : ''}">Shooting</button><button data-a="d-mode" data-v="fight" class="${shoot ? '' : 'on'}">Melee</button></div>${g() && (g().act || {}).atk ? '<button data-a="fm:take">Take over the current attack</button>' : ''}<button data-a="fm:swap">⇄ Swap sides</button></div>${freeSide(0)}${freeSide(1)}${freeDo(
      () => `${shoot ? condHtml() : strgHtml()}${pvHtml()}${afBox()}<div class="row" style="margin:10px 0"><button class="pri big" data-a="d-roll">🎲 Roll</button>${S.dice.res ? '<button class="big" data-a="d-clear">Reset</button>' : ''}</div>${S.dice.res ? (shoot ? shotRes() : fightRes()) : ''}`,
    )}</div>${freeHand()}${freeGame()}`;
  freeDo(diceSeen);
  return h;
}
/* top of the Ploys & Equipment tab: the same switches */
const freePloyHtml = () =>
  freeSw() +
  (freeIs()
    ? `<p class="hint">Every rule can be switched on here. The tabs Dice and Operatives use the same selection. <button class="mini" data-tab="dice">Go to the dice</button></p>${[0, 1].map(i => `<div class="pbox" style="--c:${freeCol(i)}"><h3>${freeWho(i)}</h3>${freeTeamSel(i)}${freeRules(i)}</div>`).join('')}${freeHand()}${freeGame()}`
    : '');
/* ---------- taps ---------- */
function onFreeClick(k, t) {
  if (k === 'on' && freeIs() === !!+t.dataset.v) return false; // selected already
  const F = freeS(),
    s = +t.dataset.s;
  switch (k) {
    case 'on': {
      const on = +t.dataset.v;
      /* first time, or an attack is waiting: start with what is known */
      if (on && (atkNow() || !F.seen)) freeTake();
      F.on = on;
      F.seen = 1;
      return true;
    }
    case 'reset':
      /* everything that was selected for the three tabs; seen: it stays empty and is not filled from the game again */
      S.free = null;
      Object.assign(freeS(), { on: 1, seen: 1 });
      toast('Free mode reset.');
      return true;
    case 'take':
      freeTake();
      return true;
    case 'swap':
      ['team', 'op', 'fx'].forEach(x => F[x].reverse());
      F.of.p.reverse();
      [F.d.aW, F.d.dW] = [F.d.dW, F.d.aW];
      [F.d.cond.injA, F.d.cond.injD] = [F.d.cond.injD, F.d.cond.injA];
      [F.d.cond.assA, F.d.cond.assD] = [F.d.cond.assD, F.d.cond.assA];
      if (F.op[1]) F.d.sv = F.op[1].sv;
      if (F.d.mode === 'fight') [F.d.aw, F.d.dw] = [F.d.dw, F.d.aw];
      else freeWp(0);
      F.d.res = null;
      return true;
    case 'wp':
      freeWp(s, t.dataset.n);
      F.d.res = null;
      return true;
    case 'fx':
      freeKeep(() => {
        const key = t.dataset.k,
          on = F.fx[s][key],
          base = key.split('|').slice(0, 3).join('|') + '|';
        /* one variant of a rule at a time */
        Object.keys(F.fx[s]).forEach(q => q.startsWith(base) && delete F.fx[s][q]);
        if (!on) F.fx[s][key] = 1;
        ofFromFx(s);
      });
      return true;
    case 'none':
      freeKeep(() => {
        F.fx[s] = {};
        ofFromFx(s);
      });
      return true;
    case 'dmg': {
      const o = freeGOp([s, t.dataset.id]);
      if (!o || o.inc) return false;
      push();
      hurt(o, +t.dataset.v, 'an attack in the free mode');
      F.op.forEach((c, i) => c && c.id && c.id[0] === s && c.id[1] == o.id && ((c.w = o.w), (F.d[i ? 'dW' : 'aW'] = o.w || 1), (F.d.cond[i ? 'injD' : 'injA'] = isInj(o))));
      F.d.res = null;
      return true;
    }
  }
  return false;
}
document.addEventListener('change', e => {
  const t = e.target,
    k = t.dataset && t.dataset.a2;
  if (!k) return;
  if (k === 'team') freeTeam(+t.dataset.frs, t.value);
  else if (k === 'op') freePick(+t.dataset.frs, t.value);
  else if (k === 'tg') freeS().tg = t.value;
  render();
});

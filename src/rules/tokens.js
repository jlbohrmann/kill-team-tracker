/* rules/tokens: One table of all operative tokens and team markers (Gore Tank, Poison, Totem ...) and their symbols beside the health bar. New team = new entry, see EXTENDING.md */
/* symbols, 24 x 24, drawn in the token's colour; l = level, m = highest level */
const TSYM = {
  tank: (l, m) => {
    const h = (14 * l) / m;
    return `<path d="M9 1.5h6v3H9z" fill="currentColor"/>${l ? `<rect x="6" y="${20.5 - h}" width="12" height="${h}" fill="currentColor"/>` : ''}<rect x="5" y="5.5" width="14" height="16" rx="3"/><path d="M5 13.5h4"/>`;
  },
  drop: () => '<path d="M12 2.5c4 5.5 6.5 8.5 6.5 12a6.5 6.5 0 0 1-13 0c0-3.5 2.5-6.5 6.5-12z" fill="currentColor"/>',
  poison: () =>
    '<circle cx="12" cy="7" r="4"/><circle cx="7.5" cy="15" r="4"/><circle cx="16.5" cy="15" r="4"/><circle cx="12" cy="12.5" r="2" fill="currentColor"/>',
  flame: () => '<path d="M12 2c1 4 6 6 6 12a6 6 0 0 1-12 0c0-3 2-4 2.5-6.5 1.5 1 2 2 2 3.5C12 9 12.5 5.5 12 2z" fill="currentColor"/>',
  splash: () =>
    '<path d="M12 3c2.5 3.5 4 5.5 4 7.5a4 4 0 0 1-8 0c0-2 1.5-4 4-7.5z" fill="currentColor"/><path d="M3 17c2-2 4-2 6 0s4 2 6 0 4-2 6 0M3 21c2-2 4-2 6 0s4 2 6 0 4-2 6 0"/>',
  voice: () => '<path d="M3 9v6h4l7 5V4L7 9z" fill="currentColor"/><path d="M17.5 8.5a5 5 0 0 1 0 7M20 5.5a9 9 0 0 1 0 13"/>',
  flag: () => '<path d="M6 22V2.5"/><path d="M6 3.500h13l-3.5 4.5 3.5 4.500H6z" fill="currentColor"/>',
  skull: () =>
    '<path d="M12 2.500a8 8 0 0 0-5 14.200V21h10v-4.300A8 8 0 0 0 12 2.500z"/><circle cx="9" cy="11" r="1.8" fill="currentColor"/><circle cx="15" cy="11" r="1.8" fill="currentColor"/><path d="M12 17v4"/>',
  shield: () => '<path d="M12 2l8.5 3v6.500c0 5-3.5 8.5-8.5 10.5-5-2-8.5-5.5-8.5-10.500V5z" fill="currentColor"/>',
  star: () => '<path d="M12 2l3 6.7 7.2.800-5.4 4.9 1.5 7.200L12 18l-6.3 3.6 1.5-7.200L1.8 9.5 9 8.700z" fill="currentColor"/>',
  dot: () => '<circle cx="12" cy="12" r="8" fill="currentColor"/>',
  cloud: () => '<path d="M7 19a4.8 4.8 0 0 1-.6-9.5A6 6 0 0 1 17.7 8.5 5.3 5.3 0 0 1 17 19z" fill="currentColor"/>',
};
/* Tokens on operatives. Key = team slug, '*' = every team. Fields of an entry:
   k   key (unique), stored in o.tok[k]; f = own field of the operative instead (o.gore)
   n   name;  t = what it does (one sentence);  sym = symbol from TSYM, or up to two letters;  col = colour
   on  'own' = on this team's operatives, 'foe' = put on enemy operatives
   lv  names of the levels, start = level at the start of the battle; without lv the token is either there or not
   c   kind of source for the colour coding (SRC in rules/effects.js);  bad = to the operative's disadvantage
   ab  belongs to an operative ability, not to a faction rule;  kw = info key of the full rule
   op  only operatives with these keys can have it;  tp = removed in the next Ready step
   used = the token means "used up": the tracker puts it there by itself, the symbol is crossed out
   wp  name of a weapon with Limited x: there when no uses are left (rules/used-up)
   get(s, o) = worked out from another rule, not set by hand
   Faction equipment once per Turning Point needs no entry: { tp: 1 } in the data of the team, shown in the Ploys & Equipment tab */
const TOKT = {
  '*': [
    { k: 'carry', n: 'Carried marker', t: 'It carries, contests and controls a marker. It cannot pick up another one and must place the marker when it is incapacitated.', sym: 'flag', col: '#e9d77a', on: 'own', c: 'C', core: 1 },
  ],
  'angel-of-death': [
    { k: 'halo', f: 'ihU', n: 'Iron Halo', t: 'No more damage can be ignored with it in this battle.', sym: 'shield', col: '#ffd34d', on: 'own', op: ['cap'], used: 1, c: 'A', ab: 1 },
  ],
  goremonger: [
    { k: 'gore', f: 'gore', n: 'Gore Tank', t: 'Sanguavitae rules decrease it by one level; incapacitating an operative close by can increase it.', sym: 'tank', col: '#ff5a4d', on: 'own', lv: ['empty', 'half', 'full'], start: 1, c: 'R', kw: 'kw|gore' },
    { k: 'bleed', n: 'Bleeding', t: 'a Goremonger within 8" can remove it to increase its Gore Tank', sym: 'drop', col: '#ff7d72', on: 'foe', c: 'A', bad: 1, ab: 1, kw: 'kw|bleed' },
    { k: 'skull', n: 'Claim Skull', t: 'It has gained 1CP. Not again before the next Turning Point.', sym: 'skull', col: '#ffb36b', on: 'own', op: ['sk'], used: 1, tp: 1, c: 'A', ab: 1 },
    { k: 'apo', f: 'ihU', n: 'Impending Apotheosis', t: 'No more damage can be ignored with it in this battle.', sym: 'shield', col: '#ffb36b', on: 'own', op: ['her'], used: 1, c: 'A', ab: 1 },
  ],
  'plague-marines': [
    { k: 'poison', n: 'Poison', t: '1 damage whenever it is activated', sym: 'poison', col: '#a5d64c', on: 'foe', c: 'R', bad: 1, kw: 'kw|pois' },
  ],
  sanctifiers: [
    { k: 'blaze', n: 'Blaze', t: 'D3 damage whenever it is activated, then remove the token on a 3+ or for APL −1', sym: 'flame', col: '#ff9a3d', on: 'foe', c: 'R', bad: 1, kw: 'kw|blaze' },
    { k: 'doused', n: 'Doused', t: 'weapons with Blaze have Seek when a Sanctifier shoots it; the token is removed after that', sym: 'splash', col: '#6fc3ff', on: 'foe', c: 'E', bad: 1, kw: 'kw|dous' },
    { k: 'orator', n: 'ORATOR', t: 'friendly Sanctifiers within 3" (6" if it is the Confessor) benefit from the SERMON', sym: 'voice', col: '#ffd34d', on: 'own', c: 'R', kw: 'kw|orat', get: (s, o) => (frOrator(s) || {}).id == o.id },
    { k: 'decl', n: 'Commanding Declamation', t: 'It stopped an action, so it cannot be used again in this battle.', sym: 'CD', col: '#ffd34d', on: 'own', op: ['conf'], used: 1, c: 'A', ab: 1 },
    { k: 'icd', n: 'Imperial Cult Devotion', t: 'Not again before the next Turning Point.', sym: 'ID', col: '#ffd34d', on: 'own', op: ['reli'], used: 1, tp: 1, c: 'A', ab: 1 },
    { k: 'mir', f: 'mir', n: 'Miracle', t: 'It has survived with 1 wound. That works once per battle.', sym: 'star', col: '#ffd34d', on: 'own', op: ['mira'], used: 1, c: 'A', ab: 1 },
    { k: 'hol', wp: 'Holy light', n: 'Holy Light', t: 'Limited 1: this weapon cannot be used again in this battle.', sym: 'HL', col: '#ffd34d', on: 'own', op: ['mira'], used: 1, c: 'W', ab: 1 },
    { k: 'wre', wp: 'Wreathe in fire', n: 'Wreathe in Fire', t: 'Limited 1: this weapon cannot be used again in this battle.', sym: 'WF', col: '#ff9a3d', on: 'own', op: ['mira'], used: 1, c: 'W', ab: 1 },
    { k: 'bur', wp: 'Burning hands', n: 'Burning Hands', t: 'Limited 1: this weapon cannot be used again in this battle.', sym: 'BH', col: '#ff9a3d', on: 'own', op: ['mira'], used: 1, c: 'W', ab: 1 },
  ],
};
/* tokens of a Nemesis with this trait (nem), of a player or an NPO */
const TOKN = [{ k: 'shd', f: 'shdU', nem: 'shielded', n: 'Shielded', t: 'No more damage can be ignored with it in this battle.', sym: 'shield', col: '#4fd6c3', on: 'own', used: 1, c: 'M', kw: 'nr|shielded' }];
/* Markers a team places in the killzone. eq = faction equipment that brings it, ploy = Strategy Ploy that brings it;
   r = distance in inches its rule uses, drawn as a circle;  tp = removed in the next Ready step;  pick = can be picked up;
   gap = must be more than this many inches from other markers, and wholly within your territory */
const TMKT = {
  goremonger: [
    { k: 'totem', n: 'Gory Totem', t: 'Enemy operatives within 3" cannot re-roll their attack dice when shooting, fighting or retaliating.', sym: 'skull', col: '#ff5a4d', eq: 'Gory Totem', r: 3, gap: 2, info: 'fe|goremonger|Gory Totem' },
    { k: 'cadaver', n: 'Bloody Cadaver', t: 'In each Ready step, the Gore Tank of one Goremonger that controls it can increase (not within control range of an enemy operative).', sym: 'drop', col: '#ff7d72', eq: 'Bloody Cadaver', pick: 1, gap: 2, info: 'fe|goremonger|Bloody Cadaver' },
  ],
  'plague-marines': [
    { k: 'flies', n: 'Cloud of Flies', t: 'A Plague Marine wholly within 1" of it is obscured when the shooter is more than 3" away. Removed in the next Ready step.', sym: 'poison', col: '#a5d64c', ploy: 'Cloud of Flies', r: 1, tp: 1, info: 'tp|plague-marines|Cloud of Flies' },
  ],
};
/* ---------- which tokens an operative can have ---------- */
const teamOf = s => (S.cfg && S.cfg.p[s] && !(s == 1 && pve()) ? S.cfg.p[s].team : '');
const tokOn = D => D.core || (D.used ? abOn() : D.ab ? frOn() && abOn() : frOn());
/* an operative selected from its kill team's list; NPOs and Nemeses have no faction rules */
const isTeamOp = o => !(o.nem || o.beh || o.dc);
function tokDefs(s, o) {
  const L = [],
    add = (t, on) => (TOKT[t] || []).forEach(D => D.on === on && tokOn(D) && (!D.op || D.op.includes(o.tpl)) && !L.includes(D) && L.push(D));
  if (isTeamOp(o)) add(teamOf(s), 'own');
  [0, 1].forEach(x => x !== s && teamOf(x) && add(teamOf(x), 'foe'));
  if (!o.beh && !o.dc) add('*', 'own');
  return L.concat(TOKN.filter(D => nemHas(o, D.nem)));
}
const tokDef = (s, o, k) => tokDefs(s, o).find(D => D.k === k);
/* level, or 1/0 */
function tokVal(s, o, D) {
  if (D.get) return D.get(s, o) ? 1 : 0;
  if (D.wp) return limLeft(s, o, D.wp) > 0 ? 0 : 1;
  const v = D.f ? o[D.f] : (o.tok || {})[D.k];
  return v == null ? (D.lv ? D.start || 0 : 0) : +v;
}
function tokSet(s, o, D, v) {
  v = Math.max(0, Math.min(D.lv ? D.lv.length - 1 : 1, v));
  if (D.get || v === tokVal(s, o, D)) return false;
  if (D.f) o[D.f] = v;
  else if (D.wp) o.lim = Object.assign({}, o.lim, { [D.wp]: v ? limOf(tplOf(s, o).wp.find(x => x[0] === D.wp)) : 0 });
  else (o.tok = o.tok || {})[D.k] = v;
  log(o.name + (D.lv ? ': ' + D.n + ' ' + D.lv[v] : D.used ? ': ' + D.n + (v ? ' is used up' : ' can be used again') : (v ? ' gains ' : ' loses ') + D.n));
  return true;
}
/* Ready step: tokens for one Turning Point disappear */
const tokReady = () => g().ops.forEach((l, s) => l.forEach(o => o.tok && tokDefs(s, o).forEach(D => D.tp && delete o.tok[D.k])));
/* an ability with a "used" token: used up already? / it is used now */
const tokUsed = (o, k) => !!(o.tok || {})[k];
const tokUse = (o, k) => void ((o.tok = o.tok || {})[k] = 1);
/* ---------- drawing ---------- */
function tokSvg(D, v) {
  const f = TSYM[D.sym],
    m = D.lv ? D.lv.length - 1 : 1;
  /* a levelled token without a tank symbol gets one pip per level */
  const pips = D.lv && D.sym !== 'tank' ? `<span class="tpip">${v}/${m}</span>` : '';
  return `${f ? `<svg class="tsym" viewBox="0 0 24 24" aria-hidden="true">${f(v, m)}</svg>` : `<span class="tltr" aria-hidden="true">${esc(String(D.sym || D.n).slice(0, 2))}</span>`}${pips}`;
}
const tokName = (D, v) => D.n + (D.lv ? ': ' + D.lv[v] : D.used ? ' used' : '');
/* the symbols beside the health bar: levels always, other tokens while the operative has them. Tapping one explains it. */
function tokBar(s, o, noLv) {
  if (o.inc) return '';
  return tokDefs(s, o)
    .map(D => [D, tokVal(s, o, D)])
    .filter(([D, v]) => (D.lv ? !noLv : v))
    .map(([D, v]) => {
      const n = tokName(D, v);
      return `<button type="button" class="tkb${D.used ? ' usd' : ''}" style="--t:${esc(D.col || '#ddd')}" data-a="info" data-k="tok|${s}|${esc(o.id)}|${esc(D.k)}" title="${esc(n)}" aria-label="${esc(n)}">${tokSvg(D, v)}</button>`;
    })
    .join('');
}
/* noLv: the levels stand below with minus and plus */
const hpRow = (s, o, noLv) => `<div class="hpr">${hpBar(o)}${tokBar(s, o, noLv)}</div>`;
/* Levels (Gore Tank ...) are changed with minus and plus, like the wounds. Every entry of TOKT with lv gets them by itself: on the operative cards,
   in the Operatives tab, in the box of the active operative and in the pop-ups */
const lvDefs = (s, o) => (o.inc ? [] : tokDefs(s, o).filter(D => D.lv && !D.get));
function lvBtn(s, o, D, info) {
  const v = tokVal(s, o, D),
    nm = `${tokSvg(D, v)}<span>${esc(D.n)}<b>${esc(D.lv[v])}</b></span>`,
    b = d => {
      const x = v + d,
        no = x < 0 || x >= D.lv.length;
      return `<button type="button" data-a="tok" data-s="${s}" data-id="${esc(o.id)}" data-k="${esc(D.k)}" data-v="${x}" aria-label="${esc(D.n)} of ${esc(o.name)} ${d < 0 ? 'down' : 'up'}" ${no ? 'disabled' : ''}>${d < 0 ? '−' : '+'}</button>`;
    };
  return `<span class="lvc" style="--t:${esc(D.col || '#ddd')}" role="group" aria-label="${esc(tokName(D, v))}">${b(-1)}${info ? `<button type="button" class="tkb lvn" data-a="info" data-k="tok|${s}|${esc(o.id)}|${esc(D.k)}" title="${esc(D.n)}: explain">${nm}</button>` : `<span class="lvn">${nm}</span>`}${b(1)}</span>`;
}
const lvBtns = (s, o) => lvDefs(s, o).map(D => lvBtn(s, o, D, 1)).join('');
/* buttons to change a token by hand */
function tokBtn(s, o, D) {
  const v = tokVal(s, o, D),
    b = (x, lab, on) =>
      `<button type="button" class="tkc${on ? ' on' : ''}" style="--t:${esc(D.col || '#ddd')}" data-a="tok" data-s="${s}" data-id="${esc(o.id)}" data-k="${esc(D.k)}" data-v="${x}" aria-pressed="${!!on}">${lab}</button>`;
  return D.lv ? lvBtn(s, o, D) : b(v ? 0 : 1, tokSvg(D, v) + esc(tokName(D, v)), v);
}
function tokCtl(s, o) {
  const L = o.inc ? [] : tokDefs(s, o).filter(D => !D.get);
  return L.length ? `<div class="tkr"><span class="sm mut">Tokens:</span>${L.map(D => `<span class="nw">${tokBtn(s, o, D)}${ib(`tok|${s}|${o.id}|${D.k}`, D.n + ' explain')}</span>`).join('')}</div>` : '';
}
/* entries for the list of active effects. A level or "used up" is a state of the operative, not an effect on it: only its symbol shows it */
const tokFx = (s, o) =>
  tokDefs(s, o)
    .map(D => [D, tokVal(s, o, D)])
    .filter(([D, v]) => v && !D.lv && !D.used)
    .map(([D, v]) => ({ c: D.c || 'R', n: tokName(D, v) + (D.on === 'foe' ? ' token' : ''), t: D.t || '', sh: '', bad: D.bad, k: D.kw || '', tk: 1 }));
function tokInfo(r) {
  const G = g(),
    s = +r[1],
    o = G && G.ops[s] && G.ops[s].find(x => String(x.id) === r[2]),
    D = o && tokDef(s, o, r[3]);
  if (!D) return null;
  const v = tokVal(s, o, D),
    full = D.kw && infoContent(D.kw),
    ab = ((tplOf(s, o) || {}).ab || []).find(x => x[0] === D.n);
  return {
    t: tokName(D, v),
    s: 'Token · ' + esc(o.name),
    h: `<div class="tkbig" style="--t:${esc(D.col || '#ddd')}">${tokSvg(D, v)}</div>${full ? full.h : `<p>${esc(D.t || '')}</p>${ab ? `<p class="hint">${esc(ab[1])}</p>` : ''}`}${D.get ? '' : `<div class="tkr">${tokBtn(s, o, D)}</div>`}`,
  };
}
/* Pick Up Marker / Place Marker */
function tokCarry(s, o, v) {
  const D = tokDef(s, o, 'carry');
  if (D) tokSet(s, o, D, v);
}
/* ---------- team markers in the killzone: G.tmk = [{k, s, x, y}], x/y in inches, no x = not placed yet ---------- */
function tmkDefs(s) {
  const G = g(),
    p = S.cfg.p[s];
  if (!G) return [];
  return (frOn() && TMKT[teamOf(s)] ? TMKT[teamOf(s)] : [])
    .filter(M => {
      if (M.eq) return !!(G.eq && G.eq[s] && 'f:' + M.eq in G.eq[s]);
      if (M.ploy) return (p.ploys || []).some(x => x.n === M.ploy && G.used[s][x.id]);
      return true;
    })
    .concat(smkMarks(s));
}
/* all markers standing in the killzone */
function tmkOn() {
  const G = g();
  return ((G && G.tmk) || []).map(m => ({ m, M: tmkDefs(m.s).find(x => x.k === m.k) })).filter(x => x.M);
}
const tmkGet = (s, k) => ((g() && g().tmk) || []).find(m => m.s === s && m.k === k);
function tmkPut(s, k, x, y) {
  const G = g(),
    M = tmkDefs(s).find(z => z.k === k),
    old = tmkGet(s, k);
  if (!M) return;
  push();
  if (old) Object.assign(old, { x, y });
  else (G.tmk = G.tmk || []).push({ k, s, x, y });
  log(pname(s) + ': ' + M.n + (old ? ' moved' : ' placed'));
}
function tmkDel(s, k) {
  const G = g(),
    m = tmkGet(s, k);
  if (!m) return;
  push();
  G.tmk = G.tmk.filter(x => x !== m);
  log(pname(s) + ': ' + (tmkDefs(s).find(z => z.k === k) || { n: 'Marker' }).n + ' removed');
}
/* buttons for the killzone tab */
function tmkBox(cur) {
  const L = [0, 1].flatMap(s => tmkDefs(s).map(M => [s, M])).filter(([s, M]) => !cur || cur === s + '|' + M.k);
  if (!L.length) return '';
  return `<div class="box tmkb"><h3>Team markers</h3>${L.map(([s, M]) => {
    const on = tmkGet(s, M.k),
      v = `data-v="${s}|${esc(M.k)}"`;
    return `<div class="row"><span class="tkbn" style="--t:${esc(M.col)}">${tokSvg(M, 1)}</span><b>${esc(M.n)}</b>${M.info ? ib(M.info, M.n + ' explain') : ''}<span class="sm" style="color:${col(s)}">${esc(pname(s))}</span><span style="flex:1"></span><button data-kz="tmk-put" ${v}>${on ? 'Move' : 'Place'}</button>${on ? `<button data-kz="tmk-del" ${v}>${M.pick ? 'Picked up' : 'Remove'}</button>` : ''}</div><p class="hint">${esc(M.t)}${M.gap ? ` Place it wholly within your territory, more than ${M.gap}" from other markers.` : ''}</p>`;
  }).join('')}</div>`;
}
/* Ready step: markers that last one Turning Point disappear */
function tmkReady() {
  const G = g();
  if (!G.tmk) return;
  G.tmk = G.tmk.filter(m => {
    if (/^smk/.test(m.k)) return true; // smoke: rules/equipment-actions
    const M = (TMKT[teamOf(m.s)] || []).find(x => x.k === m.k);
    if (M && M.tp) log(pname(m.s) + ': ' + M.n + ' removed');
    return M && !M.tp;
  });
  G.tmk.forEach(m => m.k === 'cadaver' && toast('Bloody Cadaver: the Gore Tank of one Goremonger that controls it can increase by one level.'));
}

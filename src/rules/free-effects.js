/* rules/free-effects: What every ploy, faction rule, equipment and ability does to the dice in the free mode (dice/free), without any condition of the game */
/* FREEFX: name (or "team:name", "M:name" for Nemesis and NPO rules) -> parts, or { variant: parts }. A part = [modes, roles, what]:
   modes s shooting, f fighting;  roles a attacker, d target or defender = the side that has the rule.
   what: wr weapon rules its weapon gains;  hit changes its Hit stat;  atk more attack dice;  noinj injury ignored;  noobs / obs target not obscured / obscured;
         noinj, flare (one Normal Dmg dice inflicts nothing), cont (Contagion against the enemy), norr (the enemy cannot re-roll its attack dice), seal, tilt, sig, sym (equipment below the dice), fx (Firefight Ploys, D().fx);
         ih one Normal Dmg dice ignored, dr / sick Disgustingly Resilient, red4, cap8, tox, sv better save, tough, shd, xdef, arm, xeno, shl, bl2, bs, doi ... as in the hooks;
         the effects of the lists in rules/team-rules (fx) have the same names there;
         rr re-roll of defence or attack dice [key, one | val | any];  "ct:..", "op:.." a Chapter Tactic or the ability of that operative
   A rule without an entry gets what PLOYX (ui/steps) says about its weapon rules; otherwise it is shown with its text and its rolls, and the players resolve it. */
const FREEFX = {
  /* universal equipment */
  'Ammo Cache': [['s', 'a', { rr: ['ammo', 'one'] }]],
  'Smoke Grenade': [['s', 'd', { obs: 1 }]],
  /* Nemesis and NPO rules */
  'M:Armoured': [['s', 'd', { arm: 1 }]],
  'M:Blitz': [['f', 'a', { wr: { sev: 1, sho: 1 } }]],
  'M:Duellist': [['f', 'ad', { bs: 1 }]],
  'M:Focused Targeting': [['s', 'a', { wr: { pun: 1 } }]],
  'M:Close-range Lethality': { 'Lethal 5+': [['s', 'a', { wr: { leth: 5 } }]], 'weapon already has it': [['s', 'a', { wr: { sev: 1 } }]] },
  'M:Fury': { Ceaseless: [['f', 'ad', { wr: { cea: 1 } }], ['s', 'a', { hit: 1 }]], Relentless: [['f', 'ad', { wr: { rel: 1 } }], ['s', 'a', { hit: 1 }]] },
  'M:Implacable': [['s', 'a', { noinj: 1 }], ['f', 'ad', { noinj: 1 }]],
  'M:Shielded': [['s', 'd', { shd: 1 }], ['f', 'ad', { shd: 1 }]],
  'M:Shrouded': [['s', 'd', { norr: 1 }]],
  'M:Tough': [['s', 'd', { tough: 1 }], ['f', 'ad', { tough: 1 }]],
  'M:Extra Defence': [['s', 'd', { xdef: 1 }]],
  'M:Murderous Dexterity': [['f', 'ad', { norr: 1 }]],
  'M:Unrelenting': [['s', 'a', { unr: 1 }]],
  'M:Mob': [['s', 'a', { mob: 1 }], ['f', 'ad', { mob: 1 }]],
  'M:Lightning Reflexes': [['f', 'a', { reflex: 1 }]],
  'M:Shield': [['s', 'd', { shl: 1 }], ['f', 'ad', { bl2: 1 }]],
};
/* faction traits of a Nemesis, by allegiance (their names come from NALG) */
const FREEALG = {
  AELDARI: [['sf', 'a', { rr: ['aeld', 'one'] }]],
  CHAOS: [['s', 'a', { wr: { bal: 1 } }], ['f', 'ad', { wr: { bal: 1 } }]],
  IMPERIUM: [['s', 'd', { doi: 1 }]],
  VOTANN: [['sf', 'a', { wr: { bal: 1 } }]],
  ORK: [['f', 'a', { wr: { bal: 1 } }]],
  TAU: [['s', 'a', { tau: 1 }]],
  TYRANID: [['s', 'a', { noinj: 1 }], ['f', 'ad', { noinj: 1 }]],
};
/* effects of a ploy that PLOYX describes as weapon rules: parts, { choice: parts }, or 0 */
function freePloy(team, n) {
  const X = (PLOYX[team] || {})[n],
    P = l => (l || []).map(([m, r, k, v]) => [m, r, { wr: { [k]: v || 1 } }]);
  if (!X) return 0;
  if (X.apc) return Object.fromEntries(Object.entries(X.apc).map(([c, l]) => [c, P(l)]));
  return X.ap ? P(X.ap) : 0;
}
/* D6 and D3 rolls in the text of a rule, for the roll buttons */
const freeRolls = t => [...new Set((String(t).match(/\b\d?D[36](?:\+\d+)?\b/g) || []))];
/* all rules of a team, or of the Nemeses and NPOs (team "_n"): { key, g group, n name, x variant, t text, v parts or 0, k key of the pop-up }.
   card = the selected datacard: abilities of NPOs come from it, and its own abilities are marked (me) */
function freeCat(team, card) {
  const L = [],
    add = (g, n, t, k, v, me) => {
      const n0 = glBare(n),
        one = (x, p) => L.push({ key: [team, g, n0, x].join('|'), g, n: n0, x, t, k, v: p || 0, me: !!me });
      if (v && !Array.isArray(v)) Object.entries(v).forEach(([x, p]) => one(x, p));
      else one('', v);
    },
    fx = n => (n = glBare(n), `${team}:${n}` in FREEFX ? FREEFX[`${team}:${n}`] : (RFREE[n] || {})[team] || FREEFX[n]),
    td = TD[team];
  if (td) {
    td.ploys.forEach(([n, t, d]) => add(t, n, d, 'tp|' + team + '|' + n, fx(n) === undefined ? freePloy(team, n) : fx(n)));
    td.fac.forEach(([n, t], i) => n !== 'Chapter Tactics' && n !== 'Sanguavitae' && add('R', n, t, 'tf|' + team + '|' + i, fx(n)));
    if (td.fac.some(x => x[0] === 'Chapter Tactics')) Object.keys(CTX).forEach(n => add('R', n, CTX[n], 'ctx|' + n, fx(n)));
    if (td.fac.some(x => x[0] === 'Sanguavitae')) SGV.forEach(([, n, t]) => add('R', n, t, 'kw|sang', fx(n)));
    td.eq.forEach(([n, t]) => add('E', n, t, 'fe|' + team + '|' + n, fx(n)));
    const seen = {};
    td.ops.forEach((o, i) =>
      o.ab.forEach(([n, t], j) => {
        const old = seen[n];
        if (old) return void L.filter(y => y.g === 'A' && y.n === glBare(n)).forEach(y => (y.me = y.me || (card && card.n === o.n)));
        seen[n] = 1;
        add('A', n, t, 'ta|' + team + '|' + i + '|' + j, fx(n), card && card.n === o.n);
      }),
    );
  } else if (team === '_n') {
    NCORE.forEach(([k, n, t]) => add('M', n, t, 'nr|' + k, FREEFX['M:' + n]));
    NTR.forEach(([k, n, t]) => add('M', n, t, 'nr|' + k, FREEFX['M:' + n]));
    Object.entries(NALG).forEach(([k, a]) => add('M', a[1], a[2], 'nr|' + k, FREEALG[k]));
    ((card && card.ab) || []).forEach(([n, t]) => add('A', n, t, '', FREEFX['M:' + n], 1));
  }
  EQUIP.forEach(e => add('E', e[1], e[3], 'eq|' + e[0], FREEFX[glBare(e[1])]));
  return L;
}
/* ---------- what the hooks in the dice helper ask ---------- */
/* true only while the free mode calculates or draws (dice/free: freeDo). S.g is empty then, so nothing of the game applies by itself */
let FRM = false,
  FRON = [[], []]; /* selected rules of both sides, set by freeDo */
/* the selected rules of a side (0 attacker, 1 target or defender) that do something for the dice right now: [{ n name, p what }] */
function fmAll(side) {
  if (!FRM) return [];
  const m = S.dice.mode === 'shoot' ? 's' : 'f',
    r = side ? 'd' : 'a';
  return FRON[side].flatMap(e => (e.v || []).filter(v => v[0].includes(m) && v[1].includes(r)).map(v => ({ n: e.n, x: e.x, p: v[2] })));
}
const freeOn = (F, side) => freeCat(F.team[side], F.op[side]).filter(e => F.fx[side][e.key]);
const fmL = (side, k) => fmAll(side).filter(e => e.p[k] != null);
/* value of the first one, or 0 / its name, or '' */
const fm = (side, k) => (fmL(side, k)[0] || { p: {} }).p[k] || 0;
const fmN = (side, k) => (fmL(side, k)[0] || {}).n || '';
/* weapon rule k that the weapon of this side gains: the best value */
const fmWr = (side, k) => {
  const l = fmL(side, 'wr').map(e => e.p.wr[k]).filter(Boolean);
  return typeof l[0] === 'string' ? l[0] : l.length ? (k === 'leth' ? Math.min(...l) : Math.max(...l)) : 0;
};
/* the list below the dice */
const fmNotes = side =>
  fmAll(side).flatMap(e => [
    e.p.wr && [e.n, 'Weapon has ' + Object.entries(e.p.wr).map(([k, v]) => rname(k, v)).join(' and ')],
    e.p.atk && [e.n, `+${e.p.atk} Atk`],
    e.p.fatk && [e.n, `Atk of the enemy weapon −${-e.p.fatk}`],
    e.p.noobs && !side && obsNow() && [e.n, 'Target cannot be obscured'],
  ].filter(Boolean));
/* re-rolls that a selected rule gives, and one without any rule */
function fmRr(grp, add) {
  const side = grp === 'a' ? 0 : 1;
  fmL(side, 'rr').forEach(e => (grp === 'd') === (S.dice.mode === 'shoot' && side === 1) && add(e.p.rr[0], e.n, e.p.rr[1], 'Selected in the free mode.'));
  if (grp !== 'd') ['bal', 'cea', 'rel'].forEach(k => fmL(side, 'wr').filter(e => e.p.wr[k]).forEach(e => add(k, e.n + ': ' + WRK[k][1], { bal: 'one', cea: 'val', rel: 'any' }[k], 'Selected in the free mode.')));
}

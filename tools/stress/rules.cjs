/* Independent reference for the dice rules of Kill Team, written from the official rules (Core Rules with FAQ, Vantage terrain,
   team rules), not from the tracker. The stress test feeds the same dice to both and compares the results.

   A side (attacker or defender) = { w: weapon, injured, mods: [modifier, ...] }. A modifier describes what one rule does, see MODS below.
   quirks = known deviations of the tracker, as switches. A difference is explained by the smallest set of quirks that reproduces it,
   so one wrong rule gives one finding, not thousands. A difference that no quirk explains is a new problem. */

/* ---------- weapon rules as printed on the datacards ---------- */
const WEAPON_RULES = [
  [/^Accurate (\d)$/, m => ({ accurate: +m[1] })],
  [/^Balanced$/, () => ({ balanced: 1 })],
  [/^Blast (\d)"$/, m => ({ blast: +m[1] })],
  [/^Brutal$/, () => ({ brutal: 1 })],
  [/^Ceaseless$/, () => ({ ceaseless: 1 })],
  [/^(?:(\d)" )?Devastating (\d)$/, m => ({ devastating: +m[2], devastatingRange: +m[1] || 0 })],
  [/^Heavy(?: \((Dash|Reposition) only\))?$/, m => ({ heavy: m[1] ? m[1].toLowerCase() : 'none' })],
  [/^Hot$/, () => ({ hot: 1 })],
  [/^Lethal (\d)\+$/, m => ({ lethal: +m[1] })],
  [/^Limited (\d)$/, m => ({ limited: +m[1] })],
  [/^Piercing (\d)$/, m => ({ piercing: +m[1] })],
  [/^Piercing Crits (\d)$/, m => ({ piercingCrits: +m[1] })],
  [/^Punishing$/, () => ({ punishing: 1 })],
  [/^Range (\d+)"$/, m => ({ range: +m[1] })],
  [/^Minimum Range (\d+)"$/, m => ({ minRange: +m[1] })],
  [/^Relentless$/, () => ({ relentless: 1 })],
  [/^Rending$/, () => ({ rending: 1 })],
  [/^Saturate$/, () => ({ saturate: 1 })],
  [/^Seek$/, () => ({ seek: 1 })],
  [/^Seek Light$/, () => ({ seekLight: 1 })],
  [/^Severe$/, () => ({ severe: 1 })],
  [/^Shock$/, () => ({ shock: 1 })],
  [/^Silent$/, () => ({ silent: 1 })],
  [/^Stun$/, () => ({ stun: 1 })],
  [/^Torrent (\d)"$/, m => ({ torrent: +m[1] || 0.5 })],
];
/* rules of single teams or datacards that are printed like weapon rules: name -> what they do */
const TEAM_WEAPON_RULES = {
  Terrorchem: {},
  Mindburn: 'token after a critical success with damage (stories/warpcoven.cjs)',
  'Siphon Life': 'regains wounds after the attack (stories/legionaries.cjs)',
  Poison: { token: 'poison', when: 'damage' }, // Raveners: only critical successes, own token
  Crush: {},
  Detonate: {},
  Magnify: {}, // Hierotek Circle: Ceaseless from the view of another one, in effects.cjs
  'Dimensional Banishment': {}, // stories/canoptek.cjs
  Beam: {}, // Hearthkyn Salvagers: D3 for others along the line, stories/hearthkyn.cjs
  'Force Impact': {}, // Brutal after a Charge, ALWAYS in effects.cjs
  Bipod: {}, // Ceaseless without a move, ALWAYS in effects.cjs
  Hypersense: {}, // not obscured, ALWAYS in effects.cjs
  Custom: {}, // chosen in the setup, none in the comparisons
  'Concealed Position': {},
  Salvo: {},
  'Neutron Fragment': {},
  'Neutron Bombardment': {},
  Skytorch: {},
  Blaze: { token: 'blaze', when: 'critDamage' },
  Toxic: { dmgIfPoison: 1 },
  PSYCHIC: {},
  Ritual: {},
  Drag: {},
  Shield: {}, // Lychguard
  'Shield*': {}, // stories and ALWAYS in effects.cjs
  'Phase Sweep': {},
  Wreathed: {},
  'Twin Torrent': {},
  Explosive: {}, // Bomb Squigs: the operative itself is the primary target
  Smash: {}, // Krusha: moves the enemy operative
  Pulsa: {}, // Rokkiteer: places a marker
  Spray: {}, // Dakka Boss: any number of targets
  /* what these do is played by hooks of the team (src/teams), not by the dice of the reference */
  'Blood Offering': {},
  Stalk: {},
  'Anti-PSYKER': {},
  Repress: {},
  Aimed: {},
  Headtaker: {},
  'Tactual Hunter': {},
  'Vicious Blows': {},
  Engineered: {},
  Swipe: {},
  Feast: {},
  Tangle: {},
  Stinger: {},
  Flay: {},
  Soulstrike: {},
  Squeeze: {},
  Burn: {},
  'Kaboom!': {},
  Riposte: {},
  'Zealous Rage': {},
  'Humbling Cruelty': {},
};
/* a weapon row [name, 'R'|'M', atk, hit, normal, critical, 'Rule, Rule'] -> weapon for the reference */
function weapon(row) {
  const r = {},
    x = [],
    unknown = [];
  String(row[6] || '').split(',').map(t => t.trim()).filter(Boolean).forEach(t => {
    const k = WEAPON_RULES.find(([re]) => re.test(t));
    if (k) Object.assign(r, k[1](k[0].exec(t)));
    else {
      const n = Object.keys(TEAM_WEAPON_RULES).find(y => y.toLowerCase() === t.toLowerCase());
      n ? x.push(n) : unknown.push(t);
    }
  });
  return { n: row[0], ty: row[1], atk: row[2], hit: row[3], nd: row[4], cd: row[5], r, x, unknown };
}

/* ---------- modifiers: what a status, ability, ploy or piece of equipment does to the dice ----------
   dice of the operative that has it:
     rules {rule: value}   its weapon gains weapon rules          hit +1 / -1      Hit stat worse / better
     x ['Poison']          its weapon gains team weapon rules     minusThree       Curse of Rot: results of 3 of the opponent are discarded, 1 damage each
     atk +1                more attack dice                       noInjury         ignores the changes from being injured
     asInjured             Hit 1 worse, not cumulative with being injured, but no change "from being injured" (Contagion)
     noWorse               ignores everything that makes its Hit stat worse (Adaptive Swordsmanship)
     noObscured            its target cannot be obscured          dmg +1           both Dmg stats
     dmgC +1               only the Critical Dmg stat               dimmed           both Dmg stats of the attacker are 1 lower, minimum 1 (Balefire)
     dmgN +1               only the Normal Dmg stat               severeAssist     Severe when it is assisted (Savage Herd)
     firstStrike +1        damage of the first strike in a fight (max. 7)
     firstCrit             the first strike with a critical success in a fight inflicts 1 more (Canticle of Destruction)
     normalBlocksCrit      Dueller                                noShock          Resolute
     blockTwo              each of its blocks cancels two successes (Shield of the Lychguard)
     blockFirst            may resolve one success before the normal order, to block
     lastStrike            may strike with one unresolved success when incapacitated
     firstResolve          the defender resolves the first attack dice (Subterranean Horror)
     acid                  D6 for each attack dice that inflicts damage on it in a fight: 5+ = 1 damage to the enemy operative
     oneMore               two or more fails: discard one, another one is a normal success
     failDmg               in a fight: each fail that the opponent discards inflicts 1 damage on the enemy operative (Vicious Duellist)
     psyNull               PSYCHIC weapons of the enemy operative: no damage when it is shot at, no rules and Dmg of no more than 3/4 in a fight
     enemy {...}           any of these modifiers for the enemy operative
     foeHit +1             in a fight: Hit stat of the enemy operative worse (Grav-inhibitor)
     blessings             three or more fails: one is discarded, another one a normal success; three or more successes: one fail is discarded, one normal success becomes critical (Blessings of Infection)
     noThree               results of 3 are no successes (Rust Emanations, for the opponent's dice)
     cut1                  in a fight: 1 damage to the enemy operative if it discards any fail (Screaming Rustspikes)
     onlySix               results below 6 are never critical successes (Tilting Shields, for the opponent's dice)
   when it is attacked:
     save -1               Save stat better                       crit5            saves of 5+ are critical
     failSave x            one failed save of x becomes a normal success, 'any' = whatever its result (Armoured Undersuit)
     saveCrit              one rolled normal save becomes critical (Transhuman Physiology)
     dice +1               more defence dice                      autoSave         one defence dice is a normal success without rolling
     noPiercing            ignores Piercing                       piercing -1      x of Piercing 1 lower
     noSaturate            keeps its cover save against Saturate  cover 'one'      Stealthy: one more cover save or one as critical
     cover 'both'          Stealthy with both options             obscured         counts as obscured
     hide                  cannot be selected while it has a Conceal order and is in cover
     openLight             Light terrain gives it no cover at all (Draconic Cavalry Tactics)
     noLight               with a Conceal order Light terrain does not protect it from being a valid target (Weapon Sentinel)
     unseen                is not visible while it has a Conceal order (Stealth Field, from further away than 3")
     dmg4 -1               Dmg stats of 4 or more inflict 1 less  critAsNormal     Critical Dmg counts as Normal Dmg
     resist {min, on}      D6 per attack dice with that much damage, 1 less on that roll
     resistAlways {min, floor}  1 less without a roll             cap 8            most damage of one Shoot action
     ignoreNormal          ignores one Normal Dmg attack dice     ignoreAny        ignores one attack dice
     halfFirst             the first strike against it is halved (rounded up, minimum 2)
     oneLess               one normal success inflicts 1 less in a fight
     statLess [from, n, c] Dmg stats of the enemy weapon lower    noStat           its own Atk and Dmg stats cannot be lowered
     noAssist              enemy operatives cannot assist against it
     coverSave -1          Save stat better if it can retain a cover save (Take Cover)
     lurk                  in cover (Light terrain) unless near    moreCover        one more cover save, if any (not with improved ones)
     nd3                   Normal Dmg of 3 or more inflicts 1 less      hard4       the same for 4 or more
     coverCrit             all cover saves are critical successes  again          resolves another dice right after its first one
     dmg3                  Dmg stats of 3 or more inflict 1 less  strikeTwice      a second strike right after its first strike
     critSavesOne          with a critical save, one failed save becomes a normal success (Fickle Fates)
     softPiercing          Piercing 1 counts as Piercing Crits 1 (Implacable);   resist {normal: 1} only for Normal Dmg
     lessCrit              one retained critical success of the attacker becomes normal
     discardOne            the attacker discards one normal success, or a critical one, not cumulative with obscured (Holowave Countermeasures)
     keepAll               (attacker) no success is discarded for an obscured target (Advanced Blacksun Filters)
     riposte               a block with a critical success also inflicts Critical Dmg (Riposte)
     noCrits               all of them become normal, what they have caused stays (Sturdy)
     n2c 1                 (own attack dice) so many normal successes become critical       f2n   one fail becomes a normal success
     oneSave               with no more than one rolled success one failed save becomes a normal one (Wrought Defence)
     firstN x              the first dice with Normal Dmg of x or more inflicts 1 less (Ice in Your Veins)
     anyLess               one success, whatever kind, inflicts 1 less (Secure Salvage)
     counter               each normal success that the enemy resolves in a fight inflicts 1 on the enemy (Counterattack)
     autoCrit              one defence dice is a critical success without rolling
     panoply               x of Piercing 1 lower without a critical success (Harlequin's Panoply)
     devoted               like lastStrike, but only with a successful D6; a normal one allows only a normal success (Cult Devotion) */
const has = (side, k) => (side.mods || []).some(m => m[k] !== undefined && m[k] !== 0);
const total = (side, k) => (side.mods || []).reduce((n, m) => n + (m[k] || 0), 0);
const pick = (side, k) => ((side.mods || []).find(m => m[k] !== undefined) || {})[k];

/* weapon rules including those gained; several instances of Accurate count as Accurate 2 */
function rulesOf(side, extraAccurate) {
  const r = Object.assign({}, side.w.r),
    acc = [r.accurate, extraAccurate].filter(Boolean);
  (side.mods || []).forEach(m => Object.entries(m.rules || {}).forEach(([k, v]) => {
    if (k === 'accurate') acc.push(v);
    else if (k === 'lethal') r.lethal = r.lethal ? Math.min(r.lethal, v) : v;
    else r[k] = typeof v === 'number' && typeof r[k] === 'number' ? Math.max(r[k], v) : v;
  }));
  r.accurate = acc.length > 1 ? Math.max(2, ...acc) : acc[0] || 0;
  if (side.assist > 0 && has(side, 'severeAssist')) r.severe = 1;
  return r;
}
function hitOf(side, assist) {
  // "you can ignore any changes": the worse ones are ignored, an assist still helps
  if (has(side, 'noWorse')) return Math.max(2, side.w.hit + Math.min(0, total(side, 'hit')) - (assist || 0));
  let h = side.w.hit + total(side, 'hit') - (assist || 0);
  /* not cumulative with being injured, but with each other */
  h += side.injured && !has(side, 'noInjury') ? 1 : total(side, 'asInjured');
  return Math.max(2, Math.min(6, h)); // a 6 is always a success, a 1 always a fail
}

/* one side's attack dice: from the rolled values to retained successes */
function attackDice(side, o, dice, q) {
  const r = rulesOf(side, o.accurate),
    hit = hitOf(side, o.assist),
    atk = Math.max(0, side.w.atk + (has(side, 'noStat') ? (side.mods || []).reduce((n, x) => n + Math.max(0, x.atk || 0), 0) : total(side, 'atk'))),
    auto = Math.min(atk, r.accurate),
    rolled = dice.slice(0, atk - auto);
  const crit = v => v === 6 || (v !== 1 && v >= hit && r.lethal && v >= r.lethal),
    success = v => v !== 1 && (v === 6 || v >= hit) && !(v === 3 && has(side, 'noThree'));
  if (o.lethal5) r.lethal = Math.min(r.lethal || 5, 5);
  const six = has(side, 'onlySix'),
    lost = side.lost || (() => false); // results that count for nothing (Curse of Rot)
  if (six) ['lethal', 'rending', 'severe'].forEach(k => delete r[k]);
  let C = rolled.filter(v => crit(v) && !lost(v)).length,
    N = rolled.filter(v => success(v) && !crit(v) && !lost(v)).length,
    gone = rolled.filter(lost).length,
    F = rolled.length - C - N - gone,
    A = auto; // normal successes retained without rolling
  const natural = { C, N: N + A, F };
  if (has(side, 'oneMore') && F + gone >= 2 && F) {
    gone ? gone-- : F--; // discarded: a result that counts for nothing is a fail, too
    F--;
    A++; // retained as a normal success: it cannot be retained once more as a critical one
  }
  if (has(side, 'blessings')) {
    if (F >= 3) {
      F -= 2;
      A++;
    } else if (F && C + N + A >= 3 && N + A) {
      F--;
      C++;
      N ? N-- : A--;
    }
  }
  if (has(side, 'f2n') && F > 0) {
    F--;
    A++;
  }
  const done = () => ({ r, hit, atk, auto, natural, C, N: N + A, F, dev: C * (r.devastating || 0) });
  if (o.obscured) {
    const all = C + N + A;
    C = 0;
    A = 0;
    N = Math.max(0, all - (has(side, 'keepAll') ? 0 : 1));
  } else {
    const severe = C === 0 && r.severe && N + A > 0;
    if (severe) {
      C = 1;
      N > 0 ? N-- : A--;
    }
    /* a rule that retains normal successes as critical ones: the player does that first, because Rending and Punishing need a critical success */
    if (!six)
      for (let up = Math.min(total(side, 'n2c'), N + A); up > 0; up--) {
        C++;
        N > 0 ? N-- : A--;
      }
    if (!C || severe || (q.severeOff && r.severe)) return done();
    if (r.rending && (N > 0 || (q.rendAuto && A > 0))) {
      C++;
      N > 0 ? N-- : A--;
    }
    if (r.punishing && F > 0) {
      F--;
      A++;
    }
  }
  return done();
}

/* can this target be selected, and which cover saves does it have? */
function coverOf(def, c, r, noDice) {
  if (has(def, 'lurk') && c.cover === 'none') c = Object.assign({}, c, { cover: 'light' });
  if (has(def, 'openLight') && c.cover === 'light') c = Object.assign({}, c, { cover: 'none' });
  const inCover = c.cover !== 'none' && !c.near,
    light = c.cover === 'light',
    seek = r.seek || ((r.seekLight || has(def, 'noLight')) && light),
    high = c.vantage > 0 && light; // the shooter is on Vantage terrain at least 2" higher: Light terrain gives no protection from being selected
  let valid = !(c.conceal && inCover && !seek && !high);
  if (has(def, 'hide') && c.conceal && inCover) valid = false;
  if (has(def, 'unseen') && c.conceal && !c.near && !c.zone) valid = false;
  let n = 0,
    k = 0; // cover saves: normal, critical
  if (inCover && (!r.saturate || has(def, 'noSaturate'))) {
    n = 1;
    const improved = c.conceal && high && !(r.seek || r.seekLight);
    if (improved) c.improved === 'crit' ? (n--, k++) : n++;
    else if (has(def, 'moreCover')) n++;
    else if (pick(def, 'cover') === 'both') k++;
    else if (pick(def, 'cover') === 'one') c.stealthy === 'crit' ? (n--, k++) : n++;
  }
  if (has(def, 'coverCrit')) (k += n), (n = 0);
  k = Math.min(k, noDice);
  n = Math.min(n, noDice - k);
  return { valid, n, k };
}
/* enemy {…}: modifiers that a rule puts on the enemy operative */
function crossed(s) {
  /* psyNull: PSYCHIC ranged weapons inflict no damage, PSYCHIC melee weapons have no rules and Dmg of no more than 3/4 (Psychic Null) */
  const nul = (x, y) => {
    if (!has(y, 'psyNull') || !(x.w.x || []).includes('PSYCHIC')) return x;
    const ra = x.w.ty === 'R';
    return Object.assign({}, x, { w: Object.assign({}, x.w, ra ? { nd: 0, cd: 0, r: Object.assign({}, x.w.r, { devastating: 0 }) } : { nd: Math.min(3, x.w.nd), cd: Math.min(4, x.w.cd), r: {}, x: [] }) });
  };
  if (has(s.att, 'psyNull') || has(s.def, 'psyNull')) s = Object.assign({}, s, { att: nul(s.att, s.def), def: s.def.w ? nul(s.def, s.att) : s.def });
  const m = x => (x.mods || []).map(y => y.enemy).filter(Boolean),
    a = m(s.att),
    d = m(s.def);
  return a.length || d.length ? Object.assign({}, s, { att: Object.assign({}, s.att, { mods: (s.att.mods || []).concat(d) }), def: Object.assign({}, s.def, { mods: (s.def.mods || []).concat(a) }) }) : s;
}
function shoot(s, q) {
  s = crossed(s);
  q = q || {};
  /* Wreathed hits everybody around the operative: nobody is in cover or obscured, and nobody within 1" stands 2" lower */
  if ((s.att.w.x || []).some(x => /^(Wreathed|Detonate|Skytorch)$/.test(x))) s = Object.assign({}, s, { c: Object.assign({}, s.c, { cover: 'none', near: 0, obscured: 0, smoke: '', vantage: 0 }, (s.att.w.x || []).includes('Detonate') ? { conceal: 0 } : {}) }); // Detonate selects no target
  /* Burn hits everybody in its zone: nobody is selected or in cover, but obscured counts */
  if ((s.att.w.x || []).includes('Burn')) s = Object.assign({}, s, { c: Object.assign({}, s.c, { cover: 'none', zone: 1 }) });
  const { att, def, c } = s,
    accurate = c.vantage && !c.conceal ? c.vantage : 0,
    /* Condensed Stronghold: the target is in a stronghold */
    lethal5 = c.stronghold && !!(att.w.r.blast || att.w.r.torrent || att.w.r.devastatingRange),
    /* Smoke Grenade: c.smoke = 't' the target, 's' only the shooter is wholly within smoke; no effect within 2" */
    smoke = c.near ? '' : c.smoke || '',
    thin = v => (smoke === 't' && v === 2 ? 1 : v || 0), // Piercing 2 and Piercing Crits 2 count as 1
    A = attackDice(att, { accurate, lethal5, obscured: (c.obscured || smoke || has(def, 'obscured')) && !has(att, 'noObscured') }, s.dice.a, q),
    r = A.r;
  const crits = A.C; // critical successes retained at first (also one from Severe): what follows from them is already settled
  if (has(def, 'lessCrit') && A.C > 0) {
    A.C--;
    A.N++;
  }
  const hidden = (c.obscured || smoke || has(def, 'obscured')) && !has(att, 'noObscured');
  if (has(def, 'discardOne') && !hidden) A.N > 0 ? A.N-- : A.C > 0 && A.C--;
  if (has(def, 'noCrits')) {
    A.N += A.C;
    A.C = 0;
  }
  /* defence dice */
  const soft = has(def, 'softPiercing') && thin(r.piercing) === 1;
  let pierce = soft ? (crits ? Math.max(1, thin(r.piercingCrits)) : 0) : thin(r.piercing) + (crits ? thin(r.piercingCrits) : 0);
  pierce = has(def, 'noPiercing') ? 0 : Math.max(0, pierce + total(def, 'piercing') - (has(def, 'panoply') && !crits ? 1 : 0));
  const dice = Math.max(0, 3 + total(def, 'dice') - pierce),
    cov = coverOf(def, c, r, dice);
  const freeCrit = has(def, 'autoCrit') && dice - cov.n - cov.k > 0 ? 1 : 0; // a critical save without rolling
  let own = has(def, 'autoSave') && dice - cov.n - cov.k - freeCrit > 0 ? 1 : 0;
  const rollN = dice - cov.n - cov.k - own - freeCrit,
    rolled = s.dice.d.slice(0, rollN),
    save = Math.max(2, def.save + total(def, 'save') + (cov.n + cov.k ? total(def, 'coverSave') : 0));
  const rot = has(att, 'minusThree') ? v => v === 3 : () => false, // Curse of Rot: 3s are discarded, 1 damage each
    /* Soulstrike: the APL stat of the target instead of its Save stat, a 1 is critical, a 6 fails */
    soul = (att.w.x || []).includes('Soulstrike'),
    sc = v => soul ? v === 1 : !rot(v) && (v === 6 || (has(def, 'crit5') && v === 5)),
    sn = v => soul ? v !== 1 && v !== 6 && v <= def.apl : !rot(v) && v !== 1 && !sc(v) && v >= save;
  let CS = rolled.filter(sc).length + cov.k + freeCrit,
    NS = rolled.filter(sn).length + cov.n + own;
  if (has(def, 'saveCrit') && rolled.some(sn)) {
    NS--;
    CS++;
  }
  const fails = rolled.filter(v => !sc(v) && !sn(v));
  if (has(def, 'oneMore') && fails.length >= 2 && !fails.every(rot)) NS++;
  if (has(def, 'oneSave') && rolled.length - fails.length < 2 && fails.some(v => !rot(v))) NS++;
  const left = fails.slice(); // every such rule needs a dice of its own
  (def.mods || []).filter(m => m.failSave).map(m => m.failSave).sort((x, y) => (x === 'any') - (y === 'any')).forEach(x => {
    const i = x === 'any' ? 0 : left.indexOf(x);
    if (i < 0 || !left.length) return;
    left.splice(i, 1);
    NS++;
  });
  if (has(def, 'critSavesOne') && CS > 0 && fails.some(v => !rot(v))) NS++;
  /* damage of one attack dice against this target */
  const D = damageOf(att, def);
  /* the defender blocks so that it can expect as little damage as possible (rolls such as Disgustingly Resilient lower large damage);
     when that is equal it blocks the critical successes, because some of them do more than damage */
  const roll = has(def, 'noRoll') ? null : pick(def, 'resist'),
    sure = pick(def, 'resistAlways') ? resistance(def, 0) : null,
    expect = (d, crit) => {
      if (q.tieCrit) return d;
      if (sure) d = sure(d);
      return roll && d >= roll.min && !(crit && roll.normal) ? d - (7 - roll.on) / 6 : d;
    },
    /* a rule such as Iron Halo ignores one attack dice of those that get through */
    spare = (c, n) => (has(def, 'ignoreAny') ? Math.max(c && expect(D.c, 1), n && expect(D.n)) : has(def, 'ignoreNormal') && n ? expect(D.n) : 0);
  let best = null;
  for (let cc = 0; cc <= Math.min(CS, A.C); cc++) // critical saves on critical successes
    for (let nc = 0; nc <= Math.min(Math.floor(NS / 2), A.C - cc); nc++) {
      const remC = A.C - cc - nc,
        remN = Math.max(0, A.N - (CS - cc) - (NS - 2 * nc)),
        dm = remC * expect(D.c, 1) + remN * expect(D.n) - spare(remC, remN),
        less = best ? best.dm - dm : 1;
      if (less > 1e-9 || (less > -1e-9 && (q.tieCrit ? remC > best.remC : remC < best.remC))) best = { dm, remC, remN };
    }
  /* damage */
  let hits = [].concat(Array(best.remC).fill(['c', D.c]), Array(best.remN).fill(['n', D.n]));
  if (has(def, 'ignoreNormal') || has(def, 'ignoreAny')) {
    const i = has(def, 'ignoreAny') ? hits.reduce((b, h, j) => (b < 0 || h[1] > hits[b][1] ? j : b), -1) : hits.findIndex(h => h[0] === 'n');
    if (i >= 0) hits.splice(i, 1);
  }
  if (has(def, 'firstN') && D.n >= pick(def, 'firstN')) {
    const i = hits.findIndex(h => h[0] === 'n');
    if (i >= 0) hits[i] = ['n', hits[i][1] - 1];
  }
  if (has(def, 'halfFirst') || has(def, 'anyLess')) {
    const i = hits.reduce((b, h, j) => (b < 0 || h[1] > hits[b][1] ? j : b), -1);
    if (i >= 0) hits[i] = [hits[i][0], has(def, 'anyLess') ? Math.max(0, hits[i][1] - 1) : hits[i][1] > 2 ? Math.max(2, Math.ceil(hits[i][1] / 2)) : hits[i][1]];
  }
  const less = resistance(def, s.dice.resist);
  let dmg = hits.reduce((n, h) => n + less(h[1], h[0] === 'c'), 0) + (q.resistDev && r.devastating ? A.C * less(r.devastating) : A.dev);
  dmg += rolled.filter(rot).length;
  if (has(def, 'cap')) dmg = Math.min(dmg, pick(def, 'cap'));
  const x = att.w.x.concat(...(att.mods || []).map(m => m.x || []));
  return {
    valid: cov.valid, hit: A.hit, atk: A.atk, auto: A.auto, C: A.C, N: A.N, dev: A.dev,
    dice, coverN: cov.n, coverC: cov.k, roll: rollN, CS, NS, remC: best.remC, remN: best.remN, dmg,
    poison: x.includes('Poison') && best.remC + best.remN > 0, blaze: x.includes('Blaze') && best.remC > 0, stun: !!r.stun && crits > 0,
    hot: !!r.hot,
  };
}
/* damage of a normal and of a critical success against this target, before rolls and limits */
function damageOf(att, def) {
  /* dmg7: 1 more, to a maximum of 7 (Blood for the Blood God) */
  const to7 = x => (has(att, 'dmg7') && x < 7 ? 1 : 0);
  let n = att.w.nd + total(att, 'dmg') + total(att, 'dmgN') + to7(att.w.nd),
    c = att.w.cd + total(att, 'dmg') + total(att, 'dmgC') + to7(att.w.cd);
  const low = !has(att, 'noStat') && pick(def, 'statLess');
  if (low) (n -= n >= low[0] ? low[1] : 0), (c -= c >= low[0] ? low[2] : 0);
  if (has(def, 'dimmed') && !has(att, 'noStat')) (n = Math.max(1, n - 1)), (c = Math.max(1, c - 1));
  if (has(def, 'dmg4')) {
    if (n >= 4) n--;
    if (c >= 4) c--;
  }
  if (has(def, 'dmg3')) {
    if (n >= 3) n--;
    if (c >= 3) c--;
  }
  if (has(def, 'nd3') && n >= 3) n--;
  if (has(def, 'hard4') && n >= 4) n--;
  if (has(def, 'critAsNormal') && c > n) c = n;
  return { n, c };
}
/* Disgustingly Resilient, Tough: 1 less on a roll; v = result of every such roll in this test */
function resistance(def, v, notAll) {
  const R = has(def, 'noRoll') ? null : pick(def, 'resist'), // Sickening Resilience: no roll any more
    all = notAll ? null : pick(def, 'resistAlways');
  return (d, crit) => {
    if (all && d >= all.min) d = Math.max(all.floor, d - 1); // first what always counts: it changes the damage that is inflicted
    return R && d >= R.min && v >= R.on && !(crit && R.normal) ? d - 1 : d;
  };
}

/* ---------- a fight, step by step ---------- */
function fightStart(s, q) {
  s = crossed(s);
  /* a rule that makes the Hit stat of the enemy operative worse (Grav-inhibitor) */
  const worse = (x, y) => (has(y, 'foeHit') ? Object.assign({}, x, { mods: x.mods.concat({ hit: total(y, 'foeHit') }) }) : x);
  s = Object.assign({}, s, { att: worse(s.att, s.def), def: worse(s.def, s.att) });
  q = q || {};
  const rot = i => has(i ? s.att : s.def, 'minusThree');
  const side = i => {
    const me = i ? s.def : s.att,
      foe = i ? s.att : s.def,
      o = { assist: has(foe, 'noAssist') ? 0 : me.assist || 0 };
    return attackDice(rot(i) ? Object.assign({}, me, { lost: v => v === 3 }) : me, o, i ? s.dice.b : s.dice.a, q);
  };
  const A = [side(0), side(1)],
    threes = i => (rot(i) ? (i ? s.dice.b : s.dice.a).slice(0, A[i].atk - A[i].auto).filter(v => v === 3).length : 0);
  const fails = i => (has(i ? s.att : s.def, 'failDmg') ? A[i].F : has(i ? s.att : s.def, 'cut1') && A[i].F ? 1 : 0);
  const begin = s.garrisoned || has(s.def, 'firstResolve') ? 1 : 0; // Garrisoned Stronghold: only the defender is in a stronghold, it resolves first
  const f = {
    s, q, A,
    tok: A.map(x => ({ c: x.C, n: x.N })),
    left: [s.att.wounds - A[1].dev - threes(0) - fails(0), s.def.wounds - A[0].dev - threes(1) - fails(1)],
    turn: begin, first: [true, true], shock: [true, true], ignored: [false, false], inflicted: [false, false], crit: [false, false], bs: false, done: false, start: true,
  };
  if (!open(f, begin)) f.turn = 1 - begin;
  f.done = f.left[0] <= 0 || f.left[1] <= 0 || (!open(f, 0) && !open(f, 1));
  return f;
}
const open = (f, i) => f.tok[i].c + f.tok[i].n;
const fighter = (f, i) => (i ? f.s.def : f.s.att);
/* what the player to act may do: [dice, 'strike' | 'c' | 'n' (block a critical or normal success) | 'idle' (block nothing)] */
function fightMoves(f) {
  if (f.done) return [];
  const i = f.turn,
    me = fighter(f, i),
    foe = f.tok[1 - i],
    brutal = f.A[1 - i].r.brutal,
    L = [];
  ['c', 'n'].filter(k => f.tok[i][k]).forEach(k => {
    if (!f.bs) L.push([k, 'strike']);
    if (f.last || f.must) return; // Fanatical Retribution: only a strike
    if (k === 'n' && brutal) return;
    if (foe.c && (k === 'c' || has(me, 'normalBlocksCrit'))) L.push([k, 'c']);
    if (foe.n) L.push([k, 'n']);
    if (!foe.c && !foe.n && !f.q.noIdleBlock) L.push([k, 'idle']);
  });
  return L;
}
function fightDo(f, [k, what]) {
  const i = f.turn,
    j = 1 - i,
    me = fighter(f, i),
    foe = fighter(f, j),
    r = f.A[i].r;
  f.start = false;
  delete f.must;
  f.tok[i][k]--;
  if (k === 'n' && has(foe, 'counter')) f.left[i]--;
  if (what === 'strike') {
    const D = damageOf(me, foe);
    let d = k === 'c' ? D.c : D.n;
    /* "Dmg of 3 or more inflicts 1 less" looks at the Dmg stat; damage that is added to the first strike comes after it */
    const all = pick(foe, 'resistAlways'),
      stat = d;
    if (f.first[i]) {
      const up = pick(me, 'firstStrike');
      if (up && d < 7) (d = Math.min(7, d + up)), (f.up = true);
      if (has(foe, 'halfFirst')) d = Math.min(d, Math.max(2, Math.ceil(d / 2)));
    }
    f.first[i] = false;
    if (k === 'c' && has(me, 'firstCrit') && !(f.crit = f.crit || {})[i]) {
      f.crit[i] = true;
      d++;
    }
    /* Talismanic Trophies: the first normal success */
    if (k === 'n' && d > 0 && has(foe, 'oneLess') && !(f.less = f.less || {})[j]) {
      f.less[j] = true;
      d--;
    }
    if (k === 'n' && has(foe, 'firstN') && D.n >= pick(foe, 'firstN') && !(f.less = f.less || {})[j]) {
      f.less[j] = true;
      d--;
    }
    if (d > 0 && has(foe, 'anyLess') && !(f.less = f.less || {})[j]) {
      f.less[j] = true;
      d--;
    }
    let lost = false;
    if (!f.ignored[j] && ((has(foe, 'ignoreNormal') && k === 'n') || has(foe, 'ignoreAny'))) {
      f.ignored[j] = true;
      lost = true;
      d = 0;
    }
    d = resistance(foe, f.s.dice.resist, all && f.up && stat < all.min)(d, k === 'c');
    f.up = false;
    /* all dice of the test show the same: a roll-off is only won with the +1 against 9 wounds or less */
    if (!lost && me.w.x.includes('Crush') && foe.stat <= 9) d++;
    f.left[j] -= d;
    if (d > 0 && has(foe, 'acid') && f.s.dice.resist >= 5) f.left[i]--;
    if (d > 0) {
      f.inflicted[i] = true;
      if (k === 'c') f.crit[i] = true;
    }
    if (k === 'c' && r.shock && f.shock[i]) {
      f.shock[i] = false;
      if (!has(foe, 'noShock')) f.tok[j].n ? f.tok[j].n-- : f.tok[j].c && f.tok[j].c--;
    }
  } else if (what !== 'idle') {
    f.tok[j][what]--;
    /* damage of a block, not of an attack dice: rules with a roll (Disgustingly Resilient, Emboldened) do not lower it */
    if (k === 'c' && has(me, 'riposte')) f.left[j] -= has(foe, 'noRoll') ? damageOf(me, foe).c : resistance(foe, 0)(damageOf(me, foe).c, true);
    /* a second success with the same dice: of the same kind, otherwise another one that this dice can block */
    if (has(me, 'blockTwo')) {
      const more = [what, k === 'c' ? 'c' : 'n', 'n'].find(x => f.tok[j][x]);
      if (more) f.tok[j][more]--;
    }
  }
  if (f.last) {
    f.last = false;
    f.done = true;
    return f;
  }
  const dead = f.left.findIndex(w => w <= 0);
  if (dead >= 0) {
    if (has(fighter(f, dead), 'devoted') && !has(fighter(f, dead), 'lastStrike') && f.left[1 - dead] > 0) {
      const y = fighter(f, dead),
        v = f.s.dice.resist,
        A = f.A[dead],
        crit = v === 6 || (A.r.lethal && v >= A.r.lethal && v >= A.hit);
      if (!crit) f.tok[dead].c = 0;
      if (y && v !== 1 && (crit || v >= A.hit) && open(f, dead)) {
        f.last = true;
        f.turn = dead;
        return f;
      }
    }
    if (has(fighter(f, dead), 'lastStrike') && open(f, dead) && f.left[1 - dead] > 0) {
      f.last = true;
      f.turn = dead;
      return f;
    }
    f.done = true;
    return f;
  }
  /* Vicious Knife Fighter: once, right after its first dice */
  if (has(me, 'again') && !f.again && open(f, i)) {
    f.again = true;
    return f;
  }
  /* Clandestine Headtaker and similar rules: once, right after its first strike */
  if (has(me, 'strikeTwice') && !f.again && !f.bs && what === 'strike' && open(f, i)) {
    f.again = f.must = true;
    return f;
  }
  if (f.bs) {
    f.bs = false;
    f.turn = f.back;
    if (!open(f, f.turn)) f.turn = 1 - f.turn;
  } else f.turn = open(f, j) ? j : i;
  f.done = !open(f, 0) && !open(f, 1);
  return f;
}
/* Bladed Stance, Duellist: side i resolves one success before the normal order; it must block */
function blockFirst(f, i) {
  f.bs = true;
  f.back = f.turn;
  f.turn = i;
  return f;
}

/* ---------- quirks: smallest set of known deviations that explains what the tracker showed ---------- */
function explain(run, same, names) {
  const sets = [[]];
  names.forEach(n => sets.slice().forEach(x => x.length < 3 && sets.push(x.concat(n))));
  sets.sort((a, b) => a.length - b.length);
  for (const x of sets) if (same(run(Object.fromEntries(x.map(n => [n, true]))))) return x;
  return null;
}

/* does the reference know a weapon rule of this name (with or without its number)? */
const knows = n => [n, n + ' 1', n + ' 1"', n + ' 5+'].some(x => WEAPON_RULES.some(r => r[0].test(x))) || Object.keys(TEAM_WEAPON_RULES).includes(n);
module.exports = { knows, weapon, WEAPON_RULES, TEAM_WEAPON_RULES, shoot, fightStart, fightMoves, fightDo, blockFirst, explain, attackDice, rulesOf, hitOf, damageOf, has, total, pick };

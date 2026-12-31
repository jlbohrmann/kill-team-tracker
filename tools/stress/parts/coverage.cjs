/* Is every official rule looked at somewhere? A rule must be in one of these places:
     dice     tools/stress/effects.cjs or the tables of nemesis.cjs (it changes dice)
     story    a story in status, actions, nemesis, joint or killzone.cjs whose description contains the name of the rule
     actions  the action table and the ploy timing of actions.cjs
     weapon   a weapon rule of the reference (rules.cjs)
     text     TEXT below: the rule is about positions, visibility or what the players do on the table; its text on the datacard is enough
   A new kill team, NPO, piece of equipment or killzone therefore shows up here with all its rules until somebody has decided how each of
   them is checked. Also: can the tracker show every token of the official marker and token guides? */
const { EFFECTS, ALWAYS, KITS } = require('../effects.cjs'),
  { knows } = require('../rules.cjs'),
  { norm } = require('../duel.cjs');

const TEXT = {
  'farstalker-kinband': {
    Bound: 'climbing on the table; a note in every activation',
    Poach: 'control of markers, decided on the table; the timing is in actions.cjs, a note in the activation',
  },
  pathfinders: {
    'Supporting Fire': 'control range on the table; the text of the ploy in the dice helper',
  },
  'hearthkyn-salvager': { 'Climbing Rigs': 'movement on the table; the text of the equipment' },
  'brood-brother': { Pervasive: 'climbing on the table; a note in every activation', 'Cult Icon': 'control of markers, decided on the table; the text on the datacard' },
  'canoptek-circle': {
    'Cryptogravitic Repulsion': 'movement on the table; a note in every enemy activation',
    Steadfast: 'control of markers, decided on the table; a note in its activation',
    'Phase Shifter': 'Piercing 1 lower: a story, and every switch in test-free.cjs',
  },
  'hierotek-circle': {
    Steadfast: 'control of markers, decided on the table; a note in its activation',
  },
  warpcoven: {
    'Icon Bearer': 'control of markers, decided on the table',
  },
  'nemesis-claw': {
    'Icon Bearer': 'control of markers, decided on the table',
    'Comms Jammers': 'distance on the table; a note in every enemy activation',
  },
  legionary: {
    'Icon Bearer': 'control of markers, decided on the table',
  },
  'angel-of-death': {
    'Chapter Tactics': 'every single tactic has its own check',
  },
  'plague-marines': {
    'Icon Bearer': 'control of markers, decided on the table',
  },
  goremonger: {
    'Climbing Picks': 'movement on terrain',
  },
  sanctifiers: {
    'Lead the Procession': 'moves on the table',
    Fly: 'movement over terrain',
    'Holy Relic': 'always in range of the Sermon: a control of the dice helper, see Ministorum Sermon',
    'Cult Icon': 'control of markers, decided on the table',
    'Defend the Faith': 'in range of the Sermon while it controls a marker: the same control, see Ministorum Sermon',
  },
  'tempestus-aquilons': {
    'Grav‑Chute': 'movement on terrain',
  },
  'vespid-stingwings': {
    Fly: 'movement over terrain',
    'Accelerant Stimulant': 'movement on the table',
  },
  'phobos-strike-team': {
    'Grav-chute and Grapnel Launcher': 'movement on terrain',
  },
  'scout-squad': {
    'Grapnel Launcher': 'movement on terrain',
  },
  deathwatch: {
    'Adaptable Armoury': 'one more option of equipment in the setup',
    'Grav-chute and Grapnel Launcher': 'movement on terrain',
  },
  equipment: {
    'Razor Wire': 'terrain on the table',
    'Comms Device': 'range of support rules on the table',
    'Light Barricades': 'terrain on the table',
    'Heavy Barricade': 'terrain on the table',
    Ladders: 'terrain on the table',
    'Portable Barricade': 'terrain on the table; its action: Move with Barricade',
    'Breaching Charge': 'only in killzones with breach points',
  },
  npo: {
    'Minimum Range 8"': 'a distance on the table',
  },
  killzone: {
    'Broken vent and gaps': 'visibility on the table',
    'Fire steps': 'climbing and cover on the table; the map uses it (test-measure.cjs, los.cjs --check)',
  },
};
/* official token -> its name in the tracker, when it is another one; '=reason' when the tracker needs no token for it */
const TOKENS = {
  'farstalker-kinband': { "Pech'ra marker": 'Pech’ra Marker' },
  'xv26-stealth-battlesuits': { 'Ambush marker': 'Ambush Marker', 'Homing Beacon marker': 'Homing Beacon Marker' },
  pathfinders: { 'Markerlight tokens (Values 1 & 2)': 'Markerlight', 'Medic token': 'Medic!' },
  'hearthkyn-salvager': { 'Grudge tokens (Values 1 & 2)': 'Grudge', 'Utility Grenade marker': 'Utility Grenade Marker 1' },
  'hernkyn-yaegir': { 'Resourceful points (Values 1 & 2)': 'Resourceful points', 'HY-Pex Mine marker': 'Minefield Marker 1', 'Minefield marker': 'Minefield Marker 1' },
  'brood-brother': { 'Crossfire Tokens (Values 1 & 2)': 'Crossfire', 'Medic Token': 'Medic!' },
  'hierotek-circle': { 'Multidimensional Vision Token': 'Multi-dimensional Vision' },
  'canoptek-circle': { 'Obelisk Node marker': 'Obelisk Node marker 1', 'Obelisk Node Matrix template': 'Within the Matrix', 'Awakened Obelisk Node token': 'Awakened Obelisk Nodes' },
  'nemesis-claw': { 'Poison Objective token': 'Poison Objective Token 1' },
  raveners: { 'Poison token': 'Ravener Poison' },
  'tempestus-aquilons': { 'Drop marker': 'Drop Marker 1' },
  'vespid-stingwings': { 'Neutron Fallout marker': 'Neutron Fallout Marker 1' },
  deathwatch: { 'Vigilant Marksman token': 'Guard' },
  'legion-of-the-damned': { 'Manifestation marker': 'Manifestation Marker 1' },
  'phobos-strike-team': { 'Tactical Advantage Token': 'Tactical Advantage: Firefight Ploy', 'Medic token': 'Medic!' },
  'scout-squad': { 'Trip Alarm marker': 'Trip Alarm Marker 1' },
  'wolf-scouts': { "Hunter's Senses token": "Hunter's Senses: Severe" },
  goremonger: { 'Gore Tank token (full)': 'Gore Tank', 'Gore Tank token (half)': 'Gore Tank' },
};
KITS.forEach(k => (Object.assign((TEXT[k.team] = TEXT[k.team] || {}), k.text), Object.assign((TOKENS[k.team] = TOKENS[k.team] || {}), k.tokens)));
const same = (a, b) => {
  const f = x => norm(x).replace(/(token|marker)s?$/, '').trim().replace(/s$/, '');
  return f(a) === f(b);
};
/* what the other parts say about themselves: descriptions of their stories, names in their tables */
function parts() {
  const L = ['status', 'actions', 'nemesis', 'joint', 'killzone', 'teams'].map(f => require('./' + f + '.cjs'));
  return { texts: L.flatMap(m => (m.stories || []).map(s => norm(s[1]))), actions: L[1].names, npo: L[2].names };
}
/* where a rule is checked, '' = nowhere */
function where(group, name, P) {
  if ((TEXT[group] || {})[name]) return 'text';
  if (EFFECTS.some(e => e.team === group && same(e.rule, name)) || Object.keys(ALWAYS[group] || {}).some(n => same(n, name)) || (group === 'npo' && P.npo.some(n => same(n, name)))) return 'dice';
  if (P.actions.some(n => same(n, name))) return 'actions';
  if (P.texts.some(x => x.includes(norm(name).replace(/s$/, '')))) return 'story';
  return knows(name) ? 'weapon' : '';
}
const HOW = {
  team: 'Add it to effects.cjs (it changes dice), as a story in status.cjs or actions.cjs (state, limit, action), or to TEXT in parts/coverage.cjs if the text on the datacard is enough',
  npo: 'Add it to ON or TRAITS in parts/nemesis.cjs, as a story there, or to TEXT in parts/coverage.cjs',
  core: 'Add it to rules.cjs',
  equipment: 'Add a story or an entry in TEXT of parts/coverage.cjs',
  killzone: 'Add a story in parts/killzone.cjs or an entry in TEXT of parts/coverage.cjs',
};
module.exports = {
  name: 'coverage',
  what: 'is every official rule of every team checked by this test, and can every official token be shown?',
  async run(t) {
    await t.app();
    const P = parts(),
      d = t.data,
      F = t.official,
      one = (group, title, names, how) =>
        [...new Set(names)].forEach(n => {
          const w = where(group, n, P);
          t.seen(group + n);
          t.log(`${group} ${n}: ${w}`);
          t.row({ group: title, rule: n, where: w, why: (TEXT[group] || {})[n] || '' });
          t.check(w, 'suite.coverage.' + group, `${title}, "${n}": no check yet. ${how}`);
        });
    d.teams.forEach(x => {
      const f = F.teams[x.key];
      one(x.key, x.name, f ? f.fac.concat(f.ploys, f.eq, f.ops.flatMap(o => (o.ab || []).concat(o.act || []))).map(r => r[0]) : x.fac.concat(x.ploys.map(p => p[0]), x.eq, x.ops.flatMap(o => o.ab.concat(o.act))), HOW.team);
      if (!f) return;
      const have = x.tokens.map(y => y.n).concat(x.markers, x.once); // equipment once per Turning Point is marked as used in its tab
      /* tokens that only remind of something: the old place while the operative is moved, an ability that is always on, who takes the shot */
      f.tokens.filter(n => !/^(Skytorch marker|Multi-dimensional token|Saviour Protocols tokens)$/.test(n)).forEach(n => {
        const alias = (TOKENS[x.key] || {})[n];
        if (/^=/.test(alias || '')) return; // no token needed: the reason is in the kit
        t.check(have.some(y => same(y, alias || n)), 'tokens.missing', `${x.name}: the official ${/marker/i.test(n) ? 'marker' : 'token'} "${n}" cannot be shown`, n);
      });
    });
    /* the tracker explains some weapons as if they were abilities: only NPOs without official facts count with the names of the tracker */
    one('npo', 'NPOs and Nemesis', d.npo.filter(o => !F.npo.cards.some(y => norm(y.n) === norm(o.n))).flatMap(o => o.ab).concat(F.npo.cards.flatMap(o => o.ab.map(a => a[0])), F.npo.traits.map(a => a[0]), F.npo.allegiances.map(a => a[1]), d.nemTraits), HOW.npo);
    one('core', 'Weapon rules', d.rules.concat(F.core.weaponRules), HOW.core);
    one('core', 'Actions', d.actions.map(a => a[1]).concat(Object.keys(F.core.actions)), HOW.core);
    one('equipment', 'Universal equipment', d.equip.map(e => e.n.replace(/^(Utility|Explosive): | \(\d+x\)$/g, '')).concat(F.core.equipment.flatMap(e => e.of || [e.n]), Object.keys(F.core.equipmentActions)), HOW.equipment);
    one('killzone', 'Killzones', d.killzoneRules, HOW.killzone);
  },
};

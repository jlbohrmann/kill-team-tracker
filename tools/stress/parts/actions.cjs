/* What an operative may do: actions, costs, orders, weapons, counteracting, ploys at the right moment, legal kill teams, equipment, CP.
   sequences = every operative performs random actions; after each one the buttons are compared with the core rules.
   rules     = scripted cases in the style of status.cjs. */
const D = require('../duel.cjs'),
  { KITS } = require('../effects.cjs'),
  { tell } = require('./status.cjs');
/* what is special about the actions of a team: kits/<team>.cjs, moves = { may, unique, cost, gear }, explained in README.md */
const kit = x => (KITS.find(k => k.team === x.team) || {}).moves || {};
const has = (l, k) => !!l && l.includes(k);
/* how often it can perform the core action k in this activation (kit: two(x, k) = 2 instead of 1) */
const often = (x, k) => (!x.counter && kit(x).two && kit(x).two(x, k)) || 1;
/* one mission action or action with a marker per activation for 1 less AP (handy: operatives, handyU: their unique actions that count, too) */
const light = x => has(kit(x).handy, x.op.k) && !x.counter && !x.done.some(a => /^(pick|place)$/.test(a)) && !x.used.some(u => has((kit(x).handyU || {})[x.op.k], u));
/* what the action k costs because of rules of its kill team; undefined = nothing special */
function price(x, k, cost) {
  const M = kit(x),
    own = M.cost && M.cost(x, k);
  if (own != null) return own;
  if (/^(pick|place)$/.test(k)) {
    if (light(x)) return 0; // one of them for 1 less AP in each activation
    if (has(M.slow, x.op.k)) return cost[k] + 1;
  }
  if (k === 'fb' && has(M.slips, x.op.k)) return cost.fb - 1;
  if (k === 'sht' && x.barrage && x.done.filter(y => y === 'sht').length < 2) return 0;
}
const AoD = 'angel-of-death',
  PM = 'plague-marines',
  GM = 'goremonger',
  SA = 'sanctifiers';
/* the rest of a guided attack: these attack dice, all other dice as low as possible, "no" to all ploys; until = stops as soon as this is true */
const LOW = Array(12).fill(1);
async function play(s, dice, until) {
  await s.run('dice', dice.concat(LOW));
  for (let n = 0; n < 12 && (await s.run('next')) && !(until && (await until())); n++) await s.run('dice', LOW);
  await s.run('dice', []);
}
const NAME = { rep: 'Reposition', dash: 'Dash', fb: 'Fall Back', chg: 'Charge', sht: 'Shoot', fgt: 'Fight', pick: 'Pick Up Marker', place: 'Place Marker' };
/* actions that cannot follow each other in one activation (core rules) */
const NOT = { rep: ['fb', 'chg'], dash: ['chg'], fb: ['rep', 'chg'], chg: ['rep', 'dash', 'fb'], pick: ['place'] };

/* Merciless Castigation, Savage Brutality: right after the first Fight of an activation a second one for free (nobody is incapacitated in these sequences) */
const castigates = x => /^(pers|wctc)$/.test(x.op.k) && !x.counter && x.done.filter(y => y === 'fgt').length === 1 && x.last === 'fgt';

/* Raveners. under = it is underground: only Burrow, for the Felltalon also Toxic Lunge. Burrow is free once in a counteraction that contains no
   mission action */
const MISSION = ['pick', 'place'];
const hidden = (x, n) => x.under && !/^(Burrow|Toxic Lunge)$/.test(n);
/* operatives with a list of actions: Aquilon Servo-sentry (Machine), Vespid Oversight Drone (Evasive Drone) */
const DRONE = ['chg', 'dash', 'fb', 'fgt', 'rep'],
  BEASTS = ['pfrd', 'pfgd', 'pfsd', 'pfkd', 'pfpa', 'pfgi', 'xvmd', 'xvgd', 'fkho'];
const ONLY = { aqss: ['dash', 'fb', 'rep', 'sht'], vsdr: ['chg', 'dash', 'fb', 'fgt', 'rep', 'Aerial Guidance'], wffw: ['chg', 'dash', 'fb', 'fgt', 'rep'],
  /* T'au drones, Kroot Hound */
  pfrd: DRONE.concat('sht', 'Markerlight'), pfgd: DRONE.concat('sht'), pfsd: DRONE, pfkd: DRONE.concat('Markerlight'), pfpa: DRONE.concat('Pulse Accelerator'), pfgi: DRONE,
  xvmd: DRONE.concat('sht'), xvgd: DRONE.concat('sht', 'Photon Grenade Launcher'), fkho: DRONE.concat('Gather', 'pick', 'place'),
  /* the 24 teams of v71 */
  ...Object.fromEntries(['gxcu', 'gxey', 'gxsl'].map(k => [k, DRONE.concat('sht')])), rtba: DRONE, spbe: ['Signal'], esca: DRONE.concat('Gather', 'pick', 'place'), exdo: DRONE.concat('Apprehend', 'pick', 'place'),
  nbgh: ['chg', 'dash', 'fb', 'rep', 'Boost'], nbca: ['chg', 'dash', 'fb', 'rep', 'Spot'], iqts: ['chg', 'dash', 'fb', 'rep'], eddr: DRONE.concat('pick', 'place', 'Ammo Resupply'),
  kosq: ['chg', 'dash', 'fgt', 'rep', 'sht'], wksq: ['chg', 'dash', 'fgt', 'rep', 'sht'], nzkl: DRONE };
/* no unique actions, also not those that come with equipment */
const NOUNI = ['ccmu', 'ccto', 'gxvu', 'gxbl', 'gxfl', 'gxlu', 'gxgl', 'iqas'];
/* operatives that can perform Charge with a Conceal order */
const SLY = ['bdfl', 'rtha', 'iqdw', 'nzkg', 'kobn', 'kobo', 'kobr', 'kobu', 'koco', 'koda', 'kogr', 'koro', 'kosl', 'kosn', 'dwhe', 'wffw', 'hybl', 'wyst', 'bbkn', 'fkst'];
/* further actions of the core rules on the datacard */
const MORE = { dwma: [['Guard', '1AP']], phma: [['Guard', '1AP']], wffr: [['Guard', '1AP']] };
/* a unique action can have a button for each of its choices (Hunter's Senses: Severe) */
const same = (k, n) => /^unique:/.test(k) && [k.slice(7), k.slice(7).replace(/(: | \(|, ).*$/, '')].some(y => D.norm(y) === D.norm(n));
/* conditions of single actions that the walk through the actions does not follow */
const OWN = /nobody is wounded|no suitable operative|marker is in the killzone|already in use|once per battle|once per Turning Point|right after a BOOST|not when counteracting|only wholly within your STORM|already performed|no uses left|not in the first Turning Point|nobody that can regain wounds|one unique action of the Cryptek|no Dash or Reposition possible any more|has no Blooded token|terrain feature|no Gheistskull in the killzone/;
/* unique actions and other actions that exclude each other in one activation */
const UNOT = { Explosives: ['chg', 'dash', 'fb'] };
const unot = (x, u) => (UNOT[u] || []).concat(((kit(x).not || {})[u]) || []);
const as = (x, u) => (AS[u] || []).concat(((kit(x).as || {})[u]) || []);
const never = (x, k) => (ONLY[x.op.k] && !ONLY[x.op.k].includes(k) ? 'not one of its actions' : '');
/* the Infiltrator counteracts with a Conceal order, but only with these actions */
const covert = (x, k) => (x.op.k === 'xvin' && x.counter && x.order === 'Conceal' && !/^(pick|place|Ammo Resupply)$/.test(k) ? 'Covert Protocols' : '');
/* Astartes. op = only these operatives; once = not two Shoot or Fight actions in Turning Point 1 (Pyromortis);
   ca = these counteract regardless of their order (without it: all of them); two = a second, different action when they counteract, but not Fight and Shoot */
const SORC = ['wcsd', 'wcst', 'wcsw'];
const ASTARTES = {
  [AoD]: {},
  [PM]: {},
  deathwatch: { two: () => true },
  'legion-of-the-damned': { once: 1, ca: ['ldse'] },
  'phobos-strike-team': {},
  'scout-squad': { op: ['scse'] },
  'wolf-scouts': {},
  legionary: {},
  'nemesis-claw': {},
  murderwing: {},
  warpcoven: { op: SORC.concat('wcgu', 'wcri', 'wcrw'), two: k => SORC.includes(k) },
};
const astartes = (team, k) => {
  const a = ASTARTES[team];
  return a && !(a.op && !a.op.includes(k)) ? a : null;
};
const second2 = (x, k) => {
  const a = astartes(x.team, x.op.k),
    foul = { sht: 'fgt', fgt: 'sht' }[k];
  return !!(a && a.two && a.two(x.op.k) && x.n === 1 && !x.done.includes(k) && !x.used.includes(k) && !(foul && x.done.includes(foul)));
};
/* Gather of the Kroot Hound contains a free Dash or Reposition and a free Pick Up Marker or Place Marker */
const gathers = (x, k) => (x.gather || []).some(l => l.includes(k));
/* May this operative perform action k now? '' = yes, otherwise the reason. x: {team, op, tactics, order, apl, counter, done: [k, ...],
   carry, heavy (move action that is still allowed after a Heavy weapon was used: 'dash', 'rep' or 'none')} */
function may(x, k, cost) {
  const own = kit(x).may && kit(x).may(x, k);
  if (own != null) return own;
  const no = never(x, k) || covert(x, k);
  if (no) return no;
  const n = a => x.done.filter(y => y === a).length,
    ast = astartes(x.team, x.op.k),
    twice = (/^(aqss|wyke)$/.test(x.op.k) && !x.counter && k === 'sht') || (x.op.k === 'wylo' && !x.counter && k === 'fgt') || (x.op.k === 'bbpr' && !x.counter && ((k === 'sht' && n('fgt') < 2) || (k === 'fgt' && n('sht') < 2))) || (x.team === 'raveners' && !x.counter && k === 'fgt') || (ast && !ast.once && !x.counter && ((k === 'sht' && n('fgt') < 2) || (k === 'fgt' && n('sht') < 2))),
    again = k === 'fgt' && castigates(x),
    c = price(x, k, cost) != null ? price(x, k, cost) : k === 'fb' && x.team === AoD && x.tactics.includes('Mobile') ? cost.fb - 1 : k === 'fb' && (/^(hk(ac|re)|bbfa|pfsl)$/.test(x.op.k) || (x.team === 'xv26-stealth-battlesuits' && x.order === 'Conceal')) ? cost.fb - 1 : again ? 0 : cost[k];
  if (hidden(x, k)) return 'underground';
  if (x.used.some(u => !(x.barrage && k === 'sht') && unot(x, u).includes(k))) return 'not in the same activation';
  if (x.counter && x.used.includes('Burrow') && MISSION.includes(k)) return 'Burrow was free';
  const free = gathers(x, k);
  if (x.counter) {
    if (x.n && !second2(x, k) && !free) return 'one action per counteraction';
    if (c > 1) return 'costs more than 1AP';
  } else {
    if (n(k) >= (twice || again || (x.barrage && k === 'sht') ? 2 : often(x, k))) return 'action restrictions';
    if (x.spent + (free ? 0 : c) > x.apl) return 'not enough AP';
    const bad = x.done.find(a => (NOT[a] || []).includes(k));
    if (bad) return 'not after ' + NAME[bad];
    if (x.heavy && /^(rep|dash|fb|chg)$/.test(k) && k !== x.heavy) return 'no move after a Heavy weapon';
  }
  if (k === 'chg' && x.order === 'Conceal' && !SLY.includes(x.op.k) && !(x.game && x.game.storm) && !(x.op.k === 'rvtr' && x.used.includes('Burrow'))) return 'Conceal order';
  if (k === 'pick' && x.carry) return 'already carries a marker';
  if (k === 'place' && !x.carry) return 'carries no marker';
  /* the Sapper has grenades of its own */
  if (k === 'sht' && !weapons(x).length && !(kit(x).armed && kit(x).armed(x)) && !(x.op.k === 'bbsa' && x.order === 'Engage')) return 'no weapon can be used';
  return '';
}
/* Astartes: two Shoot actions in one activation. one = one of them has to use such a weapon; once = the same weapon of this kind only in one of
   them; more = 1 additional AP for the second one if both use the same weapon of this kind. w, y = the weapons of the two actions */
const PAIR = {
  [AoD]: { one: w => /bolt/i.test(w[0]), once: () => false, more: w => /^(bolt sniper rifle|heavy bolter)/i.test(w[0]) },
  [PM]: { one: w => /^(bolt pistol|boltgun)$/i.test(w[0]) || /PSYCHIC/i.test(w[6]), once: w => /PSYCHIC/i.test(w[6]), more: () => false },
  deathwatch: { one: () => true, once: () => false, more: w => /^(aux\. grenade launcher|auxiliary grenade launcher|frag cannon|heavy plasma incinerator|infernus heavy bolter|plasma pistol|stalker bolt rifle)/i.test(w[0]), any: w => /^melta bomb/i.test(w[0]) },
  'phobos-strike-team': { one: w => /bolt/i.test(w[0]), once: () => false, more: () => false },
  'scout-squad': { one: w => /shotgun|bolt pistol|boltgun/i.test(w[0]), once: () => false, more: () => false },
  'wolf-scouts': { one: () => true, once: () => false, more: w => /^plasma (gun|pistol)/i.test(w[0]), not: w => /PSYCHIC/i.test(w[6]) },
  legionary: { one: w => /^((tainted )?bolt pistol|boltgun)/i.test(w[0]), once: () => false, more: () => false },
  'nemesis-claw': { one: w => /^((scoped )?bolt pistol|boltgun)/i.test(w[0]), once: () => false, more: () => false },
  murderwing: { one: w => /^bolt pistol/i.test(w[0]), once: () => false, more: () => false },
  warpcoven: { one: () => true, once: w => /PSYCHIC/i.test(w[6]), more: w => /^(soulreaper cannon|warpflamer)/i.test(w[0]) },
};
/* 1 additional AP for the second of these two weapons */
const dear = (p, w, y) => (gun(w) === gun(y) && p.more(w)) || (!!p.any && (p.any(w) || p.any(y)));
const gun = w => w[0].split(' (')[0]; // without the profile
function second(x, w, y) {
  const p = PAIR[x.team];
  if (!p || !x.done.includes('sht')) return true;
  if (!p.one(w) && !(y ? [y] : x.op.wp.filter(v => v[1] === 'R')).some(p.one)) return false; // y is not known in the pairs of actions
  if (!y) return true;
  if (p.not && p.not(w) && p.not(y)) return false;
  if (dear(p, w, y) && !x.counter && x.spent + 2 > x.apl) return false;
  return gun(w) !== gun(y) || !p.once(w);
}
/* actions of equipment: [name, AP, what has to be selected in the setup, operatives that cannot perform it]. How often a kill team can perform
   them in a battle or Turning Point: status.cjs. The Cherub has no unique action but its own; Ammo Resupply is a mission action */
const GEAR = [
  ['Stun Grenade', '1AP', 'stun', [...NOUNI, 'cher', 'aqss', 'vsdr', 'wffw', 'hkac', 'hkre', 'bbpa', 'bbfa'].concat(BEASTS)],
  ['Smoke Grenade', '1AP', 'smoke', [...NOUNI, 'cher', 'aqss', 'vsdr', 'wffw', 'hkac', 'hkre', 'bbpa', 'bbfa'].concat(BEASTS)],
  ['Ammo Resupply', '0AP', 'ammo', []],
  ['Move with Barricade', '1AP', 'pbar', [...NOUNI, 'cher', 'aqss', 'vsdr', 'wffw', 'hkac', 'hkre', 'bbpa', 'bbfa'].concat(BEASTS)],
  ['Sanctification Orb', '1AP', 'f:Sanctification Orbs', ['cher', 'dca', 'mira'], SA],
];
/* the same for a unique action u: [name, AP] */
const AS = { Flail: ['fgt'], 'Dash and Spray': ['dash', 'sht'], 'Move with Barricade': ['rep'], 'Skytorch Assault': ['rep', 'sht'], Assassinate: ['chg', 'fgt'], 'Stealth Attack': ['chg', 'fgt'] }; // counts as / contains these actions
function mayUnique(x, u, cost) {
  const own = kit(x).unique && kit(x).unique(x, u[0], u[1]);
  if (own != null) return own;
  if (x.used.filter(y => y === u[0]).length >= ((kit(x).times ? kit(x).times(x) : {})[u[0]] || 1) && u[0] !== 'Remote Pilot') return 'action restrictions'; // Remote Pilot: more than once
  if (hidden(x, u[0])) return 'underground';
  if (never(x, u[0]) || covert(x, u[0])) return never(x, u[0]) || covert(x, u[0]);
  if (has(kit(x).loud, u[0]) && x.order === 'Conceal') return 'Conceal order';
  if (u[0] === 'Skytorch Assault' && x.order === 'Conceal') return 'Conceal order';
  if (u[0] === 'Burrow') {
    if (x.carry) return 'carries a marker';
    if (x.counter && !x.done.some(k => MISSION.includes(k))) return '';
  }
  if (!x.counter && x.spent + u[1] > x.apl) return 'not enough AP';
  /* a part of the Charge or Reposition, not an action of its own */
  const part = kit(x).during && kit(x).during(x, u[0]);
  if (x.counter && x.n && !second2(x, u[0]) && !part) return 'one action per counteraction';
  if (x.counter && u[1] !== 1 && !part) return 'not a 1AP action';
  if (/Flail|Spray|Carving Blow|Shriek|Geomantic Disturbance/.test(u[0]) && x.order === 'Conceal') return 'Conceal order';
  if (u[0] === 'System Jam' && /^pf/.test(x.op.k) && x.order === 'Conceal') return 'Conceal order';
  if (/^(Assassinate|Stealth Attack)$/.test(u[0]) && x.order === 'Engage') return 'Engage order';
  if (unot(x, u[0]).some(k => x.done.includes(k))) return 'not in the same activation';
  if (u[0] === 'Guard' && x.order === 'Conceal' && !/^(wffr|phma)$/.test(x.op.k)) return 'Conceal order';
  for (const k of as(x, u[0])) {
    const why = may(Object.assign({}, x, { spent: 0 }), k, cost);
    if (why) return `${NAME[k]}: ${why}`;
  }
  return '';
}
/* ranged weapons that can be selected now */
function weapons(x) {
  return x.op.wp.filter(w => {
    if (w[1] !== 'R') return false;
    if (/Skytorch/.test(w[6])) return false; // only for Skytorch Assault
    if (/Kaboom!/.test(w[6])) return false; // only when it is incapacitated
    if (x.used.includes('Pistol Barrage') && x.shot && gun(w) === gun(x.shot)) return false; // one action with each of the two pistols
    if (/Detonate/.test(w[6]) && x.carry) return false; // the Mine marker is not in the killzone
    if (x.order === 'Conceal' && !/Silent/.test(w[6])) return false;
    const h = /Heavy(?: \((Dash|Reposition) only\))?/.exec(w[6]);
    if (h && !x.counter) {
      const ok = h[1] === 'Dash' ? 'dash' : h[1] ? 'rep' : '';
      if (x.done.some(a => /^(rep|dash|fb|chg)$/.test(a) && a !== ok)) return false;
    }
    return second(x, w, x.shot);
  });
}

/* the Apprentek has the unique actions of the Cryptek of its kill team */
const cryptek = (t, team, ros) => t.official.teams[team.key].ops.find(o => /^hk(ch|ps|te)$/.test(ros.find(k => k === (D.card(team, o.n) || {}).k) || '')).act;
/* the official datacard; some kill teams borrow operatives of others (Inquisitorial Agents) */
const cardOf = (t, team, k) => {
  const at = x => ((t.official.teams[x.key] || {}).ops || []).find(o => (D.card(x, o.n) || {}).k === k);
  return at(team) || t.data.teams.map(at).find(Boolean);
};
/* one part per kill team; the names come from the attack parts, '' = teams that were added later */
const names = require('./attack.cjs').teams;
const sequences = names.concat('').map(key => ({
  name: 'actions ' + (key || 'other teams'),
  what: 'every operative with every first action and with random actions: which actions and weapons are possible, what they cost',
  async run(t) {
    const app = await t.app(),
      cost = {};
    Object.entries(NAME).forEach(([k, n]) => (cost[k] = t.official.core.actions[n]));
    for (const team of t.data.teams.filter(x => (key ? x.key === key : !names.includes(x.key)))) {
      const foe = t.data.teams.find(x => x.key !== team.key);
      for (const ros of D.rosters(team)) {
        const tactics = [t.pick(['Mobile', 'Hardy']), t.pick(['Resolute', 'Dueller'])];
        const gear = GEAR.filter(g => !g[4] || g[4] === team.key),
          round = {}; // what lasts for all operatives of this game
        await app.run('start', { teams: [team.key, foe.key], rosters: [ros, D.rosters(foe)[0]], tactics: [tactics], equip: [Object.fromEntries(gear.map(g => [g[2], 1]))] }, 'fire');
        const target = (await app.run('state')).ops[1][0].id;
        for (const [i, k] of ros.entries()) {
          if (ros.indexOf(k) !== i) continue;
          const op = team.ops.find(o => o.k === k),
            card = cardOf(t, team, k);
          const w = { game: round, team: team.key, op, unique: (k === 'hkap' ? cryptek(t, team, ros) : card ? card.act : []).concat(MORE[k] || [], team.key === 'raveners' ? [['Burrow', '1AP']] : [], gear.filter(g => !g[3].includes(k) && !(ONLY[k] && !ONLY[k].includes(g[0]))), (kit({ team: team.key }).more || {})[k] || []), tactics, id: 'p0' + i, target, cost };
          /* every action as the first one: what is possible after it */
          for (const order of ['Engage', 'Conceal'].slice(0, has(kit(w).bold, k) ? 1 : 2))
            for (const [first, y] of Object.entries(await app.run('pairs', w.id, order, Object.keys(NAME)))) {
              const x = begin(w, order);
              did(x, w, first, y.ap);
              x.apl = y.apl;
              compare(t, w, x, y.actions);
              t.check(!y.more, 'actions.targets', () => `${situation(w, x)}: the target is chosen, but another one can be tapped`);
            }
          for (let n = t.quick ? 1 : 0; n < (t.long ? 10 : 3); n++) await walk(t, app, Object.assign({ counter: n % 3 === 2 }, w));
        }
      }
    }
  },
}));
/* what an operative has done so far; order = its order now, shot = the weapon of its first Shoot action */
const begin = (w, order) => ({ game: w.game, team: w.team, op: w.op, tactics: w.tactics, order, given: order, done: [], used: [], said: [], n: 0, spent: 0, carry: false, counter: w.counter });
/* it performs action k (the key of its button) for this many AP */
function did(x, w, k, ap) {
  x.n++;
  x.last = k;
  x.spent += ap;
  x.said.push(NAME[k] || k.slice(7));
  if (NAME[k]) {
    x.done.push(k);
    if (!ap && !x.counter) x.free = 1;
    x.gather = gathers(x, k) ? x.gather.filter(l => !l.includes(k)) : null;
    if (k === 'pick') x.carry = true;
    if (k === 'place') x.carry = false;
    return;
  }
  const u = (w.unique.find(y => same(k, y[0])) || [k.slice(7)])[0]; // one that it should not have is reported by compare
  x.used.push(u);
  x.doneAt = Object.assign({}, x.doneAt, { [u]: x.done.length }); // where the actions after it begin
  if (u === 'Call the Storm' && w.game) w.game.storm = 1; // for the rest of the Turning Point, for the whole kill team
  x.gather = u === 'Gather' ? [['rep', 'dash'], ['pick', 'place']] : null;
  if (u === 'Burrow') {
    x.under = !x.under;
    if (x.counter && !ap) x.n--; // free, besides the action of the counteraction
  }
  x.done.push(...as(x, u));
  if (has(kit(x).barrage, u)) x.barrage = 1;
  if (/^(Trained Assassin|Into Shadow)$/.test(u)) x.order = x.order === 'Engage' ? 'Conceal' : 'Engage';
}
/* compares the action buttons with the rules; returns the actions that are possible */
function compare(t, w, x, got) {
  const said = situation(w, x),
    open = [];
  for (const u of w.unique) {
    const key = Object.keys(got).find(k => same(k, u[0])),
      ap = u[0] === 'Burrow' && x.counter && !x.done.some(k => MISSION.includes(k)) ? 0 : u[1] === '1/2AP' && w.op.k === 'xvne' ? (x.order === 'Conceal' ? 2 : 1) : kit(x).costU && kit(x).costU(x, u[0]) != null ? kit(x).costU(x, u[0]) : has((kit(x).handyU || {})[x.op.k], u[0]) && light(x) ? 0 : parseInt(u[1], 10) || 0, // System Jam of the Neutraliser
      why = mayUnique(x, [u[0], ap], w.cost);
    if (!key && kit(x).absent && kit(x).absent(x, u[0])) continue;
    if (!t.check(key, 'actions.missing.unique', () => `${said}: no button for ${u[0]}`)) continue;
    const [, c, off] = got[key];
    t.check(c === ap, 'actions.cost.unique', () => `${said}: ${u[0]} costs ${c}AP instead of ${ap}AP`);
    if (!why && off && OWN.test(off)) continue;
    if (!why && off) t.find('actions.blocked.' + u[0], `${said}: ${u[0]} is not possible (${off}), but the rules allow it`, off);
    else if (why && !off) t.find('actions.allowed.' + u[0], `${said}: ${u[0]} is offered, but the rules forbid it (${why})`, why);
    else if (!why) open.push(key);
  }
  Object.keys(got).forEach(k => /^unique:/.test(k) && t.check(w.unique.some(u => same(k, u[0])) || got[k][2], 'actions.unknown.unique', () => `${said}: ${k.slice(7)} is offered, but it does not have this action`));
  Object.keys(NAME).forEach(k => {
    if (!got[k] && k === 'rep' && x.used.includes('Move with Barricade')) return; // counts as the Reposition of this activation
    if (!got[k]) return void t.check(false, 'actions.missing.' + k, said + ': no button for ' + NAME[k]);
    const why = may(x, k, w.cost),
      [, c, off] = got[k];
    t.count();
    if (!why && off && OWN.test(off)) return;
    if (!why && k === 'sht' && /marker is not in the killzone/.test(off) && !x.said.includes(NAME.place)) return; // still carried since the start, no other silent weapon
    if (k === 'chg' && w.team === 'wolf-scouts' && w.game.storm) return why || off || open.push(k); // Elemental Storm: may be over
    if (!why && off) t.find('actions.blocked.' + k, `${said}: ${NAME[k]} is not possible (${off}), but the rules allow it`, off);
    else if (why && !off) t.find('actions.allowed.' + k, `${said}: ${NAME[k]} is offered, but the rules forbid it (${why})`, why);
    else if (!why) {
      open.push(k);
      const want = x.counter ? null : price(x, k, w.cost) != null ? price(x, k, w.cost) : gathers(x, k) ? 0 : k === 'fb' && w.team === AoD && w.tactics.includes('Mobile') ? w.cost.fb - 1 : k === 'fb' && (/^(hk(ac|re)|bbfa|pfsl)$/.test(x.op.k) || (w.team === 'xv26-stealth-battlesuits' && x.order === 'Conceal')) ? w.cost.fb - 1 : k === 'fgt' && castigates(x) ? 0 : w.cost[k];
      if (want !== null) t.check(c === want, 'actions.cost.' + k, () => `${said}: ${NAME[k]} costs ${c}AP instead of ${want}AP`);
    }
  });
  t.log(Object.entries(got).map(([k, v]) => k + v[1] + (v[2] ? '-' : '+')).join());
  return open;
}
const situation = (w, x) => `${w.op.n} (${w.team}${w.team === AoD ? ', ' + w.tactics.join(' + ') : ''}), ${x.given} order${x.counter ? ', counteracting' : ''}, ${x.n ? 'after ' + x.said.join(', ') : 'before the first action'}`;
async function walk(t, app, w) {
  const order = has(kit(w).bold, w.op.k) ? 'Engage' : t.pick(['Engage', 'Engage', 'Conceal']),
    ast = astartes(w.team, w.op.k),
    any = w.team === 'raveners' || w.op.k === 'xvin' || w.op.k === 'esvo' || (!!ast && (!ast.ca || ast.ca.includes(w.op.k))), // counteracts regardless of the order
    x = begin(w, order);
  t.seen(w.team + w.op.k);
  await app.run('put', w.id, { fresh: 1, order, com: 9 });
  if (w.counter) {
    const can = await app.run('counter', w.id),
      want = (any || order === 'Engage') && !has(kit(w).idle, w.op.k);
    t.check(!!can === want, 'actions.counteract', () => `${w.op.n} with ${order} order ${can ? 'can' : 'cannot'} counteract`);
    if (!can) return;
  } else await app.run('activate', w.id, order);
  for (let step = 0; step < 5; step++) {
    const st = await app.run('op', w.id),
      got = await app.run('actions');
    x.apl = st.aplNow;
    const said = situation(w, x),
      open = compare(t, w, x, got);
    if (!open.length) break;
    const k = t.pick(open),
      before = Object.assign({}, x, { done: x.done.slice() }); // the weapons are chosen in the situation before the action
    await app.run('act', k);
    if (NAME[k] && !/^(sht|fgt)$/.test(k)) await app.run('firstAnswer'); // a question about this action (Preternatural Evasion)
    did(x, w, k, got[k][1]);
    if (!NAME[k]) {
      const l = await app.run('targets');
      if (l.length) await app.run('target', l[0]);
      await app.run('firstAnswer');
      await app.run('skipFree', w.id);
      continue;
    }
    if (k === 'sht') {
      /* the weapons that are offered, then a shot with one of them */
      await app.run('aim', { mode: 'shoot', att: w.id, def: w.target });
      const offer = await app.run('weapons', 0),
        ok = weapons(before).map(y => y[0]);
      w.op.wp.filter(y => y[1] === 'R').forEach(y => {
        const o = offer.find(z => z[0] === y[0]),
          can = !!o && !o[1];
        if (/Detonate/.test(y[6]) && o && o[1] && !before.said.includes(NAME.place)) return; // still carried: Detonate is impossible, too
        t.check(can === ok.includes(y[0]), can ? 'actions.weapon.allowed' : 'actions.weapon.blocked', () => `${said}: ${y[0]} (${y[6]}) ${can ? 'can be selected although it must not' : 'cannot be selected although it may'}`);
      });
      const l = ok.filter(n => (offer.find(z => z[0] === n) || [0, 1])[1] === false);
      if (l.length) {
        const n = t.pick(l),
          row = w.op.wp.find(y => y[0] === n && y[1] === 'R');
        await app.run('arm', 0, n);
        await app.run('rollNow');
        await app.run('clear');
        if (x.shot && PAIR[w.team] && dear(PAIR[w.team], row, x.shot)) x.spent++;
        x.shot = x.shot || row;
        const h = /Heavy(?: \((Dash|Reposition) only\))?/.exec(row[6]);
        if (h && !w.counter) x.heavy = h[1] === 'Dash' ? 'dash' : h[1] ? 'rep' : 'none';
      }
    }
  }
  await app.run('end');
}

/* ---------- scripted cases ---------- */
/* Situations for firefight ploys of player 1. Each one starts a game and stops at the right moment. */
const AT = {
  start: ['own activation, before the first action', async (s, a, b) => s.meet(a, b, Object.assign({ active: 0 }, s.o))],
  fight: ['own Fight action without a Charge', async (s, a, b) => (await s.meet(a, b, Object.assign({ active: 0 }, s.o)), s.run('act', 'fgt'))],
  charge: ['own Fight action after a Charge', async (s, a, b) => (await s.meet(a, b, Object.assign({ active: 0 }, s.o)), await s.run('act', 'chg'), s.run('act', 'fgt'))],
  shoot: ['own Shoot action', async (s, a, b) => (await s.meet(a, b, Object.assign({ active: 0 }, s.o)), s.run('act', 'sht'))],
  foe: ['activation of the opponent, before the first action', async (s, a, b) => s.meet(a, b, Object.assign({ active: 1 }, s.o))],
  foeShoot: ['Shoot action of the opponent', async (s, a, b) => (await s.meet(a, b, Object.assign({ active: 1 }, s.o)), s.run('act', 'sht'))],
  foeFight: ['Fight action of the opponent', async (s, a, b) => (await s.meet(a, b, Object.assign({ active: 1 }, s.o)), s.run('act', 'fgt'))],
  counter: ['own counteraction', async (s, a, b) => (await s.meet(a, b, s.o), s.run('counter', s.a))],
};
/* ploy: [operative, situations in which it must be possible, situations in which it must not] */
const TIMING = {
  [AoD]: {
    'Adjust Doctrine': ['iw', ['start'], ['foe', 'foeShoot', 'counter'], { ploys: [['Combat Doctrine'], []], choice: { 'Combat Doctrine': 'Assault' } }],
    'Transhuman Physiology': ['iw', ['foeShoot'], ['start', 'foe', 'foeFight']],
    'Shock Assault': ['aiw', ['charge'], ['start', 'fight', 'foeFight']],
    'Wrath of Vengeance': ['iw', ['counter'], ['start', 'foe']],
  },
  [PM]: {
    'Virulent Poison': ['icon', ['start', 'counter'], ['foe']],
    'Sickening Resilience': ['icon', ['foeShoot', 'foeFight', 'fight'], []],
    'Poisonous Demise': ['icon', [], ['start', 'foe']],
    'Curse of Rot': ['icon', ['shoot', 'fight'], ['start', 'foeShoot']],
  },
  [GM]: {
    'Unbridled Aggression': ['sk', ['charge'], ['start', 'fight', 'foeFight']],
    'Destructive Demise': ['sk', [], ['start', 'foe']],
    'Lacerate Flesh': ['sk', ['start'], ['foe'], { put: [{ gore: 0 }] }],
  },
  [SA]: {
    Rosarius: ['prea', ['foeShoot', 'foeFight', 'fight'], []],
    'Ardent Eradication': ['prea', ['shoot', 'fight'], ['start', 'foeShoot']],
    'Redeemed Through Fire': ['prea', [], ['start', 'foe']],
    'Unwavering Devotion': ['conf', ['foeShoot', 'foeFight'], ['start']],
  },
};
const RULES = [
  ['ploy.timing', 'Firefight ploys can be used when their text allows it', async s => {
    for (const [team, l] of Object.entries(TIMING)) for (const [n, [op, yes, , o]] of Object.entries(l)) for (const at of yes) {
      s.o = o;
      await AT[at][1](s, [team, op], team === PM ? [AoD, 'iw'] : [PM, 'icon']);
      const why = await s.run('ploy', 0, n);
      s.ok(!why, `${n} (${team}), ${AT[at][0]}: not possible (${why})`);
    }
  }],
  ['ploy.early', 'Firefight ploys are not offered when nothing in the game allows them', async s => {
    for (const [team, l] of Object.entries(TIMING)) for (const [n, [op, , no, o]] of Object.entries(l)) for (const at of no) {
      s.o = o;
      await AT[at][1](s, [team, op], team === PM ? [AoD, 'iw'] : [PM, 'icon']);
      s.ok(await s.run('ploy', 0, n), `${n} is offered too early (${AT[at][0]})`);
    }
  }],
  ['ploy.cost', 'Every ploy costs 1CP and can be used once per Turning Point; Command Re-roll again and again', async s => {
    for (const x of s.t.data.teams.filter(y => !process.env.STRESS_TEAM || new RegExp(process.env.STRESS_TEAM).test(y.key))) for (const [n, ty] of x.ploys.filter(p => p[1] === 'S')) {
      if (/^(Rally the Flock|Stealth Relocation|Recon Sweep|Relocate|Sssshhhh!|Creeping Horror|Plunderers|Righteous Advance|Scouting Protocol)$/.test(n)) continue; // not in the first Turning Point
      const e = await s.meet([x.key, x.ops[0].k], [x.key === PM ? AoD : PM, x.key === PM ? 'iw' : 'icon'], { ploys: [[n], []] }).then(() => '', e => e.message);
      if (e) { s.no(`${x.name}, ${n}: ${e}`); continue; }
      const st = await s.run('state');
      if (st.log.some(l => /(Cast the Runes|Well Supplied).*1CP gained/.test(l))) st.cp[0]--;
      s.is([st.cp[0], st.cp[1]], [/^(Attack|Defence) Order$/.test(n) ? 3 : 2, 3], `CP after ${n} (${ty})`);
      s.ok((await s.run('ployState', 0, n)).used, n + ' is not marked as used');
    }
    await s.meet([AoD, 'iw'], [PM, 'icon'], { active: 0 });
    for (const c of [2, 1, 0]) {
      s.is(await s.run('ploy', 0, 'Command Re-roll'), '', 'Command Re-roll');
      s.is((await s.run('state')).cp[0], c, 'CP after a Command Re-roll');
    }
    s.ok(await s.run('ploy', 0, 'Command Re-roll'), 'Command Re-roll without CP');
  }],
  ['ploy.first', 'Rally the Flock is not possible in the first Turning Point', async s => {
    await s.run('start', { teams: [SA, PM], rosters: [], tactics: [] }, 'gambit', {});
    s.ok((await s.run('ployState', 0, 'Rally the Flock')).why, 'offered in Turning Point 1');
  }],
  ['ploy.reliquaries', 'Chapter Reliquaries: Wrath of Vengeance for 0CP with an Engage order', async s => {
    await s.meet([AoD, 'iw'], [PM, 'icon'], { equip: [['Chapter Reliquaries']] });
    await s.run('put', s.a, { order: 'Engage' });
    await s.run('counter', s.a);
    const c = (await s.run('state')).cp[0];
    s.is(await s.run('ploy', 0, 'Wrath of Vengeance'), '', 'ploy');
    s.is((await s.run('state')).cp[0], c, 'CP');
    await s.meet([AoD, 'iw'], [PM, 'icon'], { equip: [['Chapter Reliquaries']] });
    await s.run('put', s.a, { order: 'Conceal' });
    await s.run('counter', s.a);
    s.is(await s.run('ploy', 0, 'Wrath of Vengeance'), '', 'ploy with a Conceal order');
    s.is((await s.run('state')).cp[0], c - 1, 'CP with a Conceal order');
  }],
  ['ploy.icon', 'Icon of Contagion: Contagion for 0CP while the Icon Bearer is in enemy territory', async s => {
    await s.run('start', { teams: [PM, AoD], rosters: [['champ', 'bomb', 'fight', 'hg', 'icon', 'mp']], tactics: [] }, 'gambit', {});
    const c = (await s.run('state')).cp[0];
    if (await s.run('ploy', 0, 'Contagion', 'Icon Bearer')) return s.no('no way to use Contagion for 0CP (the CP has to be corrected by hand)');
    s.is((await s.run('state')).cp[0], c, 'CP');
    s.ok((await s.run('ployState', 0, 'Contagion')).used, 'not marked as used');
    await s.run('start', { teams: [PM, AoD], rosters: [['champ', 'bomb', 'fight', 'hg', 'war', 'mp']], tactics: [] }, 'gambit', {});
    s.ok(await s.run('ploy', 0, 'Contagion', 'Icon Bearer'), 'offered for 0CP without an Icon Bearer');
  }],
  ['ploy.doctrine0', 'Doctrine Warfare: Combat Doctrine for 0CP is possible without any CP', async s => {
    await s.run('start', { teams: [AoD, PM], rosters: [['asg', 'aig', 'aiw', 'hig', 'ig', 'iw']], tactics: [] }, 'gambit', {});
    await s.run('cp', [0, 0]);
    const w = (await s.run('ployState', 0, 'Combat Doctrine')).why;
    s.ok(!w, `not possible with 0CP (${w}); the CP is only given back after it was paid`);
  }],
  ['ploy.doctrine', 'Doctrine Warfare: every doctrine of the Sergeant once per battle for 0CP; taking it back gives it back', async s => {
    const use = v => s.run('ploy', 0, 'Combat Doctrine', 'Doctrine Warfare: ' + v);
    for (const [k, l] of [['asg', ['Assault', 'Tactical', 'Devastator']], ['isg', ['Devastator', 'Tactical', 'Assault']]]) {
      await s.run('start', { teams: [AoD, PM], rosters: [[k, 'aig', 'aiw', 'hig', 'ig', 'iw']], tactics: [] }, 'gambit', {});
      s.ok(await use(l[2]), `${k}: ${l[2]} is offered for 0CP`);
      const c = (await s.run('state')).cp[0];
      s.is(await use(l[0]), '', `${k}: ${l[0]}`);
      s.is((await s.run('state')).cp[0], c, 'CP');
      await s.run('press', '#step [data-a=unploy][data-s="0"]');
      s.is([(await s.run('state')).cp[0], await use(l[0])], [c, ''], `${k}: ${l[0]} again after it was taken back`);
      await s.run('go', 'gambit', 2, {});
      s.ok(await use(l[0]), `${k}: ${l[0]} a second time in the battle`);
      s.is(await use(l[1]), '', `${k}: ${l[1]} in the second Turning Point`);
    }
  }],
  ['wrath', 'Wrath of Vengeance: a second, different action in the same counteraction', async s => {
    await s.meet([AoD, 'iw'], [PM, 'icon'], { tactics: [['Hardy', 'Sharpshooter'], ['Hardy', 'Sharpshooter']] }); // Mobile: Fall Back for 1AP
    await s.run('put', s.a, { order: 'Engage' });
    await s.run('counter', s.a);
    s.is(await s.run('ploy', 0, 'Wrath of Vengeance'), '', 'ploy');
    s.ok((await s.run('actions')).fb[2], 'an action for 2AP (Fall Back) is possible');
    await s.run('act', 'sht');
    const a = await s.run('actions');
    s.is([!!a.sht[2], !!a.dash[2], !!a.fb[2]], [true, false, true], 'after Shoot: Shoot blocked, Dash blocked, Fall Back blocked');
    await s.run('act', 'dash');
    s.ok((await s.run('actions')).fgt[2], 'a third action is possible');
  }],
  ['wrath.heavy', 'Heavy weapons also limit the moves in a counteraction with two actions (Wrath of Vengeance)', async s => {
    for (const [op, w, dash, rep] of [['iw', 'Stalker bolt rifle (heavy)', true, false], ['es', 'Bolt sniper rifle (executioner)', true, false], ['hig', 'Heavy bolter (focused)', true, true]]) {
      const start = async () => {
        await s.meet([AoD, op], [PM, 'icon']);
        await s.run('put', s.a, { order: 'Engage' });
        await s.run('counter', s.a);
        s.is(await s.run('ploy', 0, 'Wrath of Vengeance'), '', 'ploy');
      };
      await start();
      await shot(s, w);
      s.is(s.stop, '', w);
      const a = await s.run('actions');
      s.is([!a.dash[2], !a.rep[2]], [dash, rep], `${w}: Dash and Reposition possible after the shot`);
      for (const [k, can] of [['dash', dash], ['rep', rep]]) {
        await start();
        await s.run('act', k);
        await shot(s, w);
        s.is(!s.stop, can, `${w} can be used after ${NAME[k]}`);
      }
    }
  }],
  ['adjust', 'Adjust Doctrine only if Combat Doctrine was used in this Turning Point', async s => {
    await s.meet([AoD, 'iw'], [PM, 'icon'], { active: 0 });
    s.ok(await s.run('ploy', 0, 'Adjust Doctrine'), 'possible without Combat Doctrine');
  }],
  ['counter.once', 'Counteract: at most 2" of movement, once per Turning Point per operative, again in the next one', async s => {
    await s.meet([AoD, 'iw'], [PM, 'icon']);
    s.ok(await s.run('counter', s.a), 'not possible');
    s.ok(/2"/.test(await s.run('text', '#step')), 'the limit of 2" is not mentioned');
    await s.run('end');
    s.is(await s.run('counter', s.a), null, 'a second time');
    await s.nextTP();
    s.ok(await s.run('counter', s.a), 'not possible in the next Turning Point');
  }],
  ['counter.activation', 'Counteracting is no activation: Sharpshooter, Lumbering Death, Shock Assault and Khorne’s Favour do not help there', async s => {
    for (const on of [true, false]) {
      const what = on ? 'in its activation' : 'counteracting',
        go = async () => (await s.run('put', s.a, { order: 'Engage' }), s.run(on ? 'activate' : 'counter', s.a, 'Engage')),
        roll = async (mode, weapon) => {
          await s.run('act', mode === 'shoot' ? 'sht' : 'fgt');
          await s.run('aim', { mode, att: s.a, def: s.b, weapon, c: mode === 'shoot' ? { cover: 'none' } : {} });
        },
        ceaseless = async grp => (await s.run('rerolls', grp, 2)).some(x => /Lumbering/.test(x[0]));
      await s.meet([AoD, 'iw'], [PM, 'icon'], { tactics: [['Sharpshooter', 'Hardy']] });
      await go();
      await roll('shoot', 'Bolt rifle');
      const x = await s.run('shotNow', { a: [5, 4, 2, 2], d: [1, 1, 1] });
      s.is([x.auto, x.C, x.N], on ? [1, 1, 2] : [0, 0, 2], `Sharpshooter ${what}: automatic, critical and normal successes`);
      await s.meet([PM, 'war'], [AoD, 'iw'], { ploys: [['Lumbering Death'], []] });
      await go();
      await roll('shoot', 'Boltgun');
      await s.run('shotNow', { a: [5, 4, 2, 2], d: [1, 1, 1] });
      s.is(await ceaseless('a'), on, `Lumbering Death ${what}: re-roll offered`);
      /* the operative that retaliates against it still has the weapon rule */
      await s.meet([AoD, 'aiw'], [PM, 'war'], { ploys: [[], ['Lumbering Death']] });
      await go();
      await roll('fight', 'Chainsword');
      await s.run('shotNow', { a: [1, 1, 1, 1, 1], b: [5, 4, 2] });
      s.ok(await ceaseless('b'), `Lumbering Death does not help a Plague Marine that retaliates against an operative ${what}`);
      /* Wrath of Vengeance allows a Charge and a Fight in one counteraction */
      await s.meet([AoD, 'aiw'], [PM, 'icon']);
      await go();
      if (!on) s.is(await s.run('ploy', 0, 'Wrath of Vengeance'), '', 'Wrath of Vengeance');
      await s.run('act', 'chg');
      await roll('fight', 'Chainsword');
      s.is(!(await s.run('ploy', 0, 'Shock Assault')), on, `Shock Assault ${what}, after a Charge`);
      await s.meet([GM, 'her'], [AoD, 'iw'], { put: [{ gore: 0 }] });
      await go();
      s.is((await s.run('can', 'Khorne’s Favour')) === '', on, `Khorne’s Favour ${what}`);
    }
  }],
  ['turn.order', 'Activations alternate; the side without ready operatives counteracts or passes; the phase ends when all are expended', async s => {
    await s.meet([AoD, 'iw'], [SA, 'prea']);
    let n = 0,
      last = null;
    const log = [];
    for (;;) {
      const x = await s.run('state'),
        ready = x.ops.map(l => l.filter(o => o.ready && !o.dead).length);
      if (!ready[0] && !ready[1]) break;
      if (++n > 60) return s.no('the phase does not end');
      /* the tracker skips a side that cannot counteract */
      const alone = !ready[1 - x.turn] && !(await s.run('canCounter', 1 - x.turn));
      if (last !== null && !alone) s.is(x.turn, 1 - last, `side to act after step ${n - 1}`);
      last = x.turn;
      if (ready[x.turn]) {
        await s.run('activate', x.ops[x.turn].find(o => o.ready).id);
        await s.run('end');
        log.push(x.turn);
      } else await s.run('press', '#step [data-a=passca]');
    }
    s.is([log.filter(x => !x).length, log.filter(x => x).length], [6, 11], 'activations of both sides');
  }],
  ['order.fixed', 'The order is chosen before the first action and then stays', async s => {
    await s.meet([AoD, 'iw'], [PM, 'icon'], { active: 0 });
    await s.run('act', 'rep');
    s.ok(await s.run('orderLocked'), 'the order can still be changed after an action');
  }],
  ['astartes.bolt', 'Astartes: two Shoot actions only if one of them is with a bolt weapon (Plague Marines: bolt pistol, boltgun, PSYCHIC)', async s => {
    await s.meet([AoD, 'cap'], [PM, 'icon'], { active: 0 });
    for (let i = 0; i < 2; i++) await shot(s, 'Plasma pistol (standard)');
    s.ok(s.stop, 'the Captain shoots twice with the plasma pistol, no bolt weapon');
    await s.meet([PM, 'hg'], [AoD, 'iw'], { active: 0 });
    for (let i = 0; i < 2; i++) await shot(s, 'Plague spewer');
    s.ok(s.stop, 'the Heavy Gunner shoots twice with the plague spewer');
    /* one such weapon is enough, in any order; two profiles are one weapon */
    for (const [team, op, first, then, can] of [
      [AoD, 'ig', 'Aux. grenade launcher (frag)', 'Bolt rifle', 1],
      [AoD, 'ig', 'Auto bolt rifle', 'Aux. grenade launcher (krak)', 1],
      [AoD, 'ig', 'Aux. grenade launcher (frag)', 'Aux. grenade launcher (krak)', 0],
      [PM, 'hg', 'Plague spewer', 'Bolt pistol', 1],
      [PM, 'mp', 'Entropy', 'Plague wind', 1],
    ]) {
      await s.meet([team, op], team === PM ? [AoD, 'iw'] : [PM, 'icon'], { active: 0 });
      await shot(s, first);
      await shot(s, then);
      s.is(!s.stop, !!can, `${then} after ${first}`);
    }
  }],
  ['astartes.heavy', 'Astartes: the second Shoot action with the same heavy bolter or bolt sniper rifle costs 1 additional AP', async s => {
    for (const [op, w] of [['hig', 'Heavy bolter (focused)'], ['es', 'Bolt sniper rifle (executioner)']]) {
      await s.meet([AoD, op], [PM, 'icon'], { active: 0 });
      await shot(s, w);
      const a = (await s.run('actions')).sht;
      s.ok(a[1] === 2 || /additional AP|\+1 ?AP/.test((await s.run('text', '#step')) + (await s.run('text', '#p-dice'))), `${w}: the second Shoot action costs ${a[1]}AP and nothing points to the additional AP`);
      /* AP used after two shots, also with the other profile; then what is possible with the last AP */
      const ap = async () => (await s.run('actions'), (await s.run('state')).act.ap),
        other = op === 'hig' ? 'Heavy bolter (sweeping)' : 'Bolt sniper rifle (mortis)';
      for (const [second, n] of [[w, 3], [other, 3], ['Bolt pistol', 2]]) {
        await s.meet([AoD, op], [PM, 'icon'], { active: 0 });
        await shot(s, w);
        await shot(s, second);
        s.is([s.stop, await ap()], ['', n], `AP used after ${w} and ${second}`);
        await s.run('takeBack', 'Shoot');
        s.is(await ap(), 1, `AP used after ${w} and ${second}, one of them taken back`);
      }
      await s.meet([AoD, op], [PM, 'icon'], { active: 0 });
      await s.run('act', 'dash');
      await shot(s, w);
      await shot(s, w);
      s.ok(s.stop, `Dash and twice ${w} with APL 3`);
      await s.meet([AoD, op], [PM, 'icon'], { active: 0 });
      await s.run('act', 'dash');
      await shot(s, w);
      await shot(s, 'Bolt pistol');
      s.is([s.stop, await ap()], ['', 3], `Dash, ${w} and the bolt pistol with APL 3`);
    }
  }],
  ['astartes.psychic', 'Plague Marines: the same PSYCHIC ranged weapon only once per activation', async s => {
    await s.meet([PM, 'mp'], [AoD, 'iw'], { active: 0 });
    for (let i = 0; i < 2; i++) await shot(s, 'Entropy');
    s.ok(s.stop, 'the Plaguecaster shoots twice with Entropy');
  }],
  ['bloodlust.team', 'Obsessive Bloodlust: once per Turning Point for the team, not for every Aspirant', async s => {
    const two = ['her', 'asp', 'asp', 'bt', 'imp', 'inc', 'sk', 'st'];
    await s.run('start', { teams: [GM, AoD], rosters: [two], tactics: [] }, 'fire');
    for (const i of [1, 2]) {
      await s.run('activate', 'p0' + i, 'Engage');
      await s.run('act', 'fgt');
      await s.run('near', 0);
      const c = await s.run('can', 'Obsessive Bloodlust');
      if (i === 1) await s.run('tap', 'Obsessive Bloodlust');
      else s.ok(c !== '', 'a second Aspirant can use it in the same Turning Point');
    }
  }],
  ['cancel.pending', 'A cancelled activation leaves nothing behind: Poison, Miracle and the question about Grandfather’s Blessing', async s => {
    for (const [op, w] of [['iw', 9], ['mira', 1]]) {
      const t = op === 'mira' ? SA : AoD;
      await s.meet([PM, 'champ'], [t, op], { put: [{ w: 5 }, { w, tok: { poison: 1 } }] });
      await s.run('activate', s.b);
      s.ok((await s.run('controls', 'Apply|Dismiss', '#step')).length === (op === 'iw' ? 2 : 0), `${op}: question about Grandfather’s Blessing`);
      await s.run('press', '#step [data-a=unact]');
      const o = await s.op(s.b);
      s.is([o.w, o.dead, o.tok.poison], [w, false, 1], `${op} after the activation was cancelled: wounds, incapacitated, Poison`);
      s.is((await s.run('controls', 'Apply|Dismiss', '#step')).length, 0, `${op}: open questions after the activation was cancelled`);
      if (op === 'mira') s.ok(!/Miracle.*used/.test(await s.run('shown', s.b)), 'Miracle stays used up');
    }
  }],
  ['flail', 'Flail is treated as a Fight action', async s => {
    await s.meet([PM, 'fight'], [AoD, 'iw'], { active: 0 });
    await s.run('act', 'unique:Flail');
    await s.run('act', 'fgt');
    s.ok((await s.run('actions')).fgt[2], 'a third Fight action is possible');
    await s.meet([PM, 'fight'], [AoD, 'iw'], { active: 0, order: 'Conceal' });
    s.ok((await s.run('actions'))['unique:Flail'][2], 'possible with a Conceal order');
  }],
  ['castigation', 'Merciless Castigation: the free Fight only right after the first one', async s => {
    await s.meet([SA, 'pers'], [AoD, 'iw'], { active: 0 });
    await s.run('act', 'fgt');
    await s.run('act', 'dash');
    s.ok((await s.run('actions')).fgt[2], 'still possible after another action');
  }],
  ['dashspray', 'Dash and Spray contains a Dash and a Shoot action', async s => {
    await s.meet([GM, 'inc'], [AoD, 'iw'], { active: 0 });
    await s.run('act', 'unique:Dash and Spray');
    const a = await s.run('actions');
    s.is([!!a.dash[2], !!a.sht[2], !!a.fgt[2]], [true, true, false], 'Dash, Shoot and Fight blocked afterwards');
  }],
  ['equipment.grenades', 'Utility Grenades and Explosive Grenades: one option each, two grenades in any mix', async s => {
    for (const [a, b] of [['smoke', 'stun'], ['frag', 'krak']]) for (const l of [[a], [b], [a, b]]) {
      await s.run('start', { teams: [AoD, PM], equip: [Object.fromEntries(l.map(k => [k, 1]))] }, 'fire', {});
      const e = await s.run('eq', 0);
      s.is(l.reduce((n, k) => n + e[k], 0), 2, `grenades with ${l.join(' + ')}`);
    }
  }],
  ['equipment.max', 'At most four equipment options; both kinds of a grenade count as one', async s => {
    const four = { smoke: 1, stun: 1, frag: 1, krak: 1, ammo: 1, razor: 1 };
    /* the equipment is selected with the operatives, after the drop zones */
    for (const [equip, want] of [[four, false], [Object.assign({ mines: 1 }, four), true]]) {
      await s.run('start', { teams: [AoD, PM], equip: [equip] }, 'pre-select', {});
      s.is(/equipment/i.test((await s.run('why')) || ''), want, `${want ? 'five' : 'four'} options, refused`);
    }
  }],
  ['equipment.scout', 'Scouting option Equip: only an option that was not selected yet', async s => {
    await s.run('start', { teams: [AoD, PM], pack: 'ao24', equip: [{ smoke: 1 }] }, 'pre-scout', {});
    const l = await s.run('scoutEquip', 0);
    s.ok(l.length, 'no selection offered');
    s.ok(!l.some(n => /Stun/.test(n)), 'the second kind of Utility Grenades is offered although the option was selected already (three grenades instead of two)');
    /* two explosive grenades: two of a kind or one of each */
    for (const [re, want] of [['^Explosive: Frag', { smoke: 2, frag: 2 }], ['^one of each.*Krak', { smoke: 2, frag: 1, krak: 1 }]]) {
      s.is(await s.run('scoutTake', 0, re), want, `uses after selecting ${re}`);
      s.is(await s.run('scoutTake', 0, ''), { smoke: 2 }, 'uses after taking the choice back');
    }
  }],
  ['team.legal', 'The setup points out kill teams that are not legal: number of operatives, leader, operatives that must be there', async s => {
    for (const x of s.t.data.teams.filter(y => !process.env.STRESS_TEAM || new RegExp(process.env.STRESS_TEAM).test(y.key))) {
      const f = s.t.official.teams[x.key];
      if (!f) continue;
      const game = { teams: [x.key, x.key === PM ? AoD : PM] },
        key = n => (D.card(x, n) || {}).k,
        most = Object.fromEntries(Object.entries(f.most).map(([n, v]) => [key(n), v])),
        good = D.legal(x),
        leaders = f.free ? [] : f.pick[0][1].map(key), // free: no leader is required
        pick = l => s.run('pickTeam', game, 0, l),
        ok = await pick(good),
        bare = ok.hint; // hints that have nothing to do with the operatives
      s.is(ok.n.slice().sort(), good.slice().sort(), x.name + ': a legal kill team');
      s.ok(!/leader|normally fields/i.test(bare.replace(/Weapons not selected yet.*/, '')), `${x.name}, a legal kill team: ${bare}`);
      s.ok((await pick(good.slice(0, -1))).hint !== bare, `${x.name}, one operative too few: no hint`);
      if (!f.free) s.ok(/leader/i.test((await pick(good.filter(k => !leaders.includes(k)))).hint), `${x.name}, no leader: no hint`);
      if (leaders.length > 1) s.ok(/leader/i.test((await pick(leaders.concat(good.filter(k => !leaders.includes(k))).slice(0, good.length))).hint), `${x.name}, ${leaders.length} leaders: no hint`);
      for (const [n, l] of f.pick.slice(1)) {
        const must = l.map(key);
        if (l.length !== n || f.pick.every(([a, b]) => a === b.length || b.length === 1) || must.some(k => most[k] > 1)) continue; // otherwise these operatives must all be there
        const rest = x.ops.filter(o => !o.no && !must.includes(o.k) && !leaders.includes(o.k)),
          many = rest.find(o => most[o.k] > good.filter(k => k === o.k).length) || rest.find(o => !good.includes(o.k));
        if (!many) continue; // every place is fixed: nobody can take this one, and one operative too few is checked above
        const y = await pick(good.filter(k => !must.includes(k)).concat(many.k));
        s.is(y.n.length, good.length, `${x.name} without ${l.join(', ')}: number of operatives`);
        s.ok(y.hint !== bare, `${x.name} without ${l.join(', ')}: no hint`);
      }
      /* Nemesis missions: the same rules, but beside a Nemesis fewer operatives are taken and the leader may be left out */
      for (const nem of [[], [{}]]) {
        const what = `${x.name}, Nemesis mission ${nem.length ? 'with' : 'without'} a Nemesis`,
          hint = async l => (await s.run('pickTeam', Object.assign({ mode: 'njo', nem }, game), 0, l)).hint,
          fine = await hint(good);
        if (leaders.length > 1) s.ok((await hint(leaders.slice(0, 2))) !== fine, `${what}, 2 leaders: no hint`);
        if (nem.length) continue;
        s.ok((await hint(good.slice(0, -1))) !== fine, `${what}, one operative too few: no hint`);
        if (!f.free) s.ok((await hint(good.filter(k => !leaders.includes(k)))) !== fine, `${what}, no leader: no hint`);
      }
    }
  }],
  ['team.most', 'Every operative can be selected as often as the rules allow, not more often', async s => {
    for (const x of s.t.data.teams.filter(y => !process.env.STRESS_TEAM || new RegExp(process.env.STRESS_TEAM).test(y.key))) {
      const f = s.t.official.teams[x.key];
      if (!f) continue;
      const game = { teams: [x.key, x.key === PM ? AoD : PM] },
        lead = (x.ops.find(o => o.lead) || {}).k,
        free = Math.max(...f.pick.map(p => p[0])),
        often = Object.fromEntries(Object.entries(f.most).map(([n, v]) => [(D.card(x, n) || {}).k, v]));
      for (const o of x.ops.filter(y => !y.lead && !y.no)) {
        const most = Math.min(often[o.k] || 1, free),
          n = async k => (await s.run('pickTeam', game, 0, (lead ? [lead] : []).concat(Array(k).fill(o.k)))).n.filter(z => z === o.k).length;
        s.is(await n(most), most, `${o.n} (${x.name}), ${most} times`);
        if (most > 1 && often[o.k] < 99) s.is(await n(most + 1), most, `${o.n} (${x.name}), one more than allowed`);
        if (most === 1) s.ok((await n(2)) < 2, `${o.n} (${x.name}) can be selected twice`);
      }
    }
  }],
  ['tactics.veteran', 'Chapter Veteran: the setup asks for the additional Chapter Tactic of a Sergeant', async s => {
    const kt = k => [k, 'aig', 'aiw', 'hig', 'ig', 'iw'],
      asks = w => /Chapter Tactic/.test(w);
    for (const [k, rest, want] of [
      ['asg', {}, 1],
      ['isg', {}, 1],
      ['cap', {}, 0],
      ['asg', { tactics: [['Hardy', 'Dueller', 'Mobile']] }, 0],
    ]) {
      const what = `${k} ${JSON.stringify(rest)}`,
        game = Object.assign({ teams: [AoD, PM], rosters: [kt(k)], tactics: [['Hardy', 'Dueller', '']] }, rest);
      /* the operatives are selected after the drop zones, also against NPOs: asked there, not before */
      for (const [mode, n] of [['pvp', 'player against player'], ['pve', 'against NPOs']]) {
        const x = Object.assign({ mode }, game);
        s.ok(!asks(await s.run('setup', x)), n + ', asked before the operatives are selected: ' + what);
        await s.run('start', x, 'pre-select', {});
        s.is(asks(await s.run('why')), !!want, n + ', asked with the operatives: ' + what);
      }
    }
  }],
  ['range', 'Control range: an operative with an enemy within 1" can only fight, fall back and place a marker; Mobile allows a Charge, Wreathed a shot; Door Fight, unique actions and equipment as printed', async s => {
    const cost = Object.keys(NAME);
    for (const x of s.t.data.teams.filter((y, i) => (!s.share || i % s.share[1] === s.share[0]) && (!process.env.STRESS_TEAM || new RegExp(process.env.STRESS_TEAM).test(y.key)))) {
      const cards = (s.t.official.teams[x.key] || {}).ops || [],
        gear = GEAR.filter(g => !g[4] || g[4] === x.key);
      for (const o of x.ops) {
        const mobile = x.key === AoD;
        if (s.t.data.teams.some(y => y.key !== x.key && y.key !== 'legion' && x.key === 'inquisitorial-agent' && y.ops.some(z => z.k === o.k))) continue; // requisitioned: checked in their own team
        await s.meet([x.key, o.k], [x.key === PM ? AoD : PM, x.key === PM ? 'iw' : 'war'], { active: 0, tactics: [[mobile ? 'Mobile' : 'Hardy', 'Dueller']], equip: [gear.map(g => g[2].replace('f:', ''))] });
        const r = await s.run('range'),
          free = l => cost.filter(k => l[k] === ''),
          shoots = o.wp.some(w => w[1] === 'R'),
          holds = /^(krde|spgr|dksa|phsa|phmi|wftr|xvlo)$/.test(o.k); // they start with their Mine marker (Lodestar: Homing Beacon marker)
        const drive = /^ed(cl|le|st)$/.test(o.k), // Dragon Masters: Sprint and Turn instead of the actions with a move
          may = k => !never({ op: o }, k) && !(drive && /^(rep|dash|chg|fb|Move with Barricade)$/.test(k)) && !(k === 'fb' && o.k === 'iqgs') && !(k === 'fb' && o.k === 'nbca') && !(o.k === 'ccto' && /^(pick|Ammo Resupply)$/.test(k)); // APL 1; the C.A.T. Unit does nothing there
        s.is(free(r.near), cost.filter(may).filter(k => /^(fb|fgt)$/.test(k) || (k === 'place' && holds) || (k === 'chg' && (mobile || o.k === 'nzkg')) || (k === 'sht' && (/^(cvsd|exvi)$/.test(o.k) || o.wp.some(w => /Wreathed|Explosive/.test(w[6]))))), `${o.n}: possible with an enemy within control range`);
        s.is(free(r.far), cost.filter(may).filter(k => /^(rep|dash|chg)$/.test(k) || k === (holds ? 'place' : 'pick') || (k === 'sht' && shoots)), `${o.n}: possible without one`);
        /* actions of the killzone, the datacard and the equipment: the conditions "not within control range" and "not with a Conceal order" */
        s.is([r.near.door === '', r.far.door === ''], [false, may('fgt')], `${o.n}: Door Fight, possible with an enemy within control range and without one`);
        const card = cards.find(c => (D.card(x, c.n) || {}).k === o.k),
          own = (card ? card.act : []).concat(gear.filter(g => !g[3].includes(o.k) && may(g[0])).map(g => [g[0], g[1], ['near']])),
          say = (l, n) => l[Object.keys(l).find(k => same(k, n))],
          free1 = (l, n) => (/no suitable operative|it has no Blooded token|nobody is wounded|nobody that can regain wounds|not in the first Turning Point|right after a BOOST|only with a Conceal order/.test(say(l, n)) ? '' : say(l, n)); // nobody has lost wounds; Turning Point 1; no BOOST; Assassinate
        await s.run('put', s.a, { order: 'Conceal' });
        const hid = (await s.run('range')).far;
        for (const [n, , l] of own) {
          /* the card only points to the faction rule (Markerlights), or the free move is impossible there (Gather) */
          const f = /^(Markerlight|Gather)$/.test(n) && o.k !== 'pfsl' ? l.concat('near') : l;
          if (n === 'Stealth Attack') {
            s.is([say(r.far, n) === '', say(hid, n) === ''], [false, true], `${o.n}: ${n}, possible with an Engage order and with a Conceal order`);
            continue;
          }
          s.is(((n === 'Boost' ? /first Turning Point/ : /^R-VR/i.test(n) ? /no suitable operative/ : /BOOST/).test(say(r.near, n)) ? '' : say(r.near, n)) === '', (!f.includes('near') && n !== 'Cleaver Flurry') || n === 'Pistol Barrage' || /^(Mind Control|Pareidolic Projection)$/.test(n), `${o.n}: ${n}, possible with an enemy within control range`);
          if (f.includes('enemy')) s.ok(/only with an enemy/.test(r.far && say(r.far, n)), `${o.n}: ${n} without an enemy within control range`);
          else s.is(free1(r.far, n), '', `${o.n}: ${n} without one`);
          if (!f.includes('enemy')) s.is(free1(hid, n) === '', !f.includes('hidden'), `${o.n}: ${n}, possible with a Conceal order`);
        }
      }
    }
  }],
  ['wreathed', 'Wreathe in fire: also within control range, no target is selected, it hits friend and foe within 1", nobody is in cover or obscured', async s => {
    const list = async () => (await s.run('weapons', 0)).filter(w => !w[1]).map(w => w[0]);
    await s.meet([SA, 'mira'], [PM, 'war'], { active: 0, put: [null, { order: 'Conceal' }] });
    const all = (await s.run('state')).ops,
      mate = all[0].find(o => o.id !== s.a).id;
    await s.run('act', 'sht', 1, 1);
    s.is(await list(), ['Wreathe in fire'], 'weapons that can be selected with an enemy within control range');
    s.is((await s.run('aims')).sort(), all.flat().map(o => o.id).filter(id => id !== s.a).sort(), 'operatives that can be hit');
    /* whatever was set before does not count: a target with a Conceal order in cover, obscured */
    await s.run('pickTarget', s.b);
    await s.run('aim', { mode: 'shoot', att: s.a, def: s.b, weapon: 'Wreathe in fire', c: { cover: 'heavy', near: 0, obscured: 1, conceal: 1, vantage: 2 } });
    await s.run('put', s.b, { order: 'Conceal' });
    const x = await s.run('shotNow', { a: [6, 3, 3, 1], d: [1, 1, 1] });
    s.is([x.valid, x.C, x.N, x.dice, x.CS, x.NS], [true, 1, 2, 3, 0, 0], 'valid target, critical and normal successes, defence dice, saves');
    await s.run('clear');
    await s.run('end');
    /* only once per battle: afterwards no shot is possible within control range */
    await s.meet([SA, 'mira'], [PM, 'war'], { active: 0 });
    await s.run('act', 'sht', 1, 1);
    await s.run('guidedShot', s.b);
    s.ok(/another operative/.test(await s.run('text', '#step')), 'no question about the next operative around it');
    await s.run('guidedShot', mate);
    s.ok((await s.op(mate)).w < all[0].find(o => o.id === mate).w || (await s.op(mate)).tok.blaze || /no damage/i.test((await s.run('state')).log.join()), 'the friendly operative was not shot at');
    await s.run('press', '#step [data-a=at-next]'); // no other target
    await s.run('end');
    await s.nextTP();
    await s.run('activate', s.a, 'Engage');
    s.ok((await s.run('range')).near.sht, 'a second time in the battle within control range');
    s.is((await s.run('range')).far.sht, '', 'Holy light without an enemy within control range');
  }],
  ['last.action', 'Imperial Cult Devotion: a ready Sanctifier that is incapacitated performs one free action, not Fight, with any order; then it is removed and the enemy operative goes on', async s => {
    await s.meet([SA, 'reli'], [AoD, 'iw'], { active: 1 });
    const id = await s.run('idOf', 0, 'miss'),
      act = async () => (await s.run('state')).act || {},
      asked = async () => (await s.run('state')).pend.some(p => /Devotion/.test(p));
    /* the target is shot in the guided attack; dice = attack dice, one save that fails */
    await s.run('put', id, { w: 1, order: 'Conceal' });
    await s.run('act', 'sht', 1);
    await s.run('pickTarget', id);
    await s.run('arm', 0, 'Bolt rifle');
    await play(s, [6, 6, 6, 6], asked);
    s.is([(await s.op(id)).dead, await asked()], [true, true], 'incapacitated by the shot, free action offered');
    const was = await s.run('state');
    await s.run('tap', 'Perform the free action');
    s.is([(await act()).id, (await s.op(id)).dead], [id, true], 'operative that acts now, still incapacitated');
    s.ok(await s.run('tapOrder', 'Engage'), 'its order cannot be changed');
    const l = await s.run('actions');
    s.is(['fgt', 'door', 'rep', 'dash', 'chg', 'sht'].map(k => !(l[k] || [0, 0, 'missing'])[2]), [false, false, true, true, true, true], 'Fight, Door Fight, Reposition, Dash, Charge, Shoot possible');
    /* its shot: it is injured (0 wounds), so its weapons hit on 5+; every dice that is not a hit is a miss */
    const name = (await s.run('weaponsOf', id)).find(w => /^Plasma gun \(standard/.test(w[0]))[0];
    await s.run('act', 'sht', 1);
    await s.run('pickTarget', s.b);
    await s.run('arm', 0, name);
    await play(s, [4, 4, 4, 5]);
    const w = await s.op(s.b);
    s.is(w.mw - w.w, 4, 'damage of 4 4 4 5 with the plasma gun (4 per normal success)');
    const l2 = await s.run('actions');
    s.is(Object.keys(l2).filter(k => !l2[k][2]), [], 'actions that are possible after the free one');
    await s.run('tap', 'Remove ');
    /* the enemy operative goes on where it was, after the other questions about the loss */
    const now = await s.run('state');
    s.is([now.act && now.act.id, now.act && now.act.done, now.turn, now.cp], [s.b, ['sht'], was.turn, was.cp], 'active operative, its actions, side, CP after the free action');
    s.is([(await s.op(id)).dead, (await s.op(id)).w, (await s.op(id)).countered], [true, 0, false], 'the Sanctifier: incapacitated, wounds, has counteracted');
    s.is(now.pend, was.pend.filter(p => !/Devotion/.test(p)), 'open questions after the free action');
    await s.run('refuse');
    await s.run('act', 'rep');
    const end = await s.run('end');
    s.is([end.act, end.turn], [null, 0], 'after the activation: active operative, next player');
  }],
  ['last.back', 'Imperial Cult Devotion: undo leads back step by step, "No" removes the operative at once', async s => {
    await s.meet([SA, 'reli'], [AoD, 'iw'], { active: 1 });
    const id = await s.run('idOf', 0, 'miss'),
      used = async () => /Imperial Cult Devotion used/.test(JSON.stringify(await s.run('shown', s.a)));
    await s.run('hit', { mode: 'shoot', att: s.b, def: id, weapon: 'Bolt rifle', a: [6, 6, 6, 6], d: [1, 1, 1] });
    const q = await s.run('state');
    s.ok(q.pend.some(p => /Devotion/.test(p)), 'not offered');
    await s.run('tap', 'Perform the free action');
    s.ok(await used(), 'the Reliquant does not show that the rule is used');
    await s.run('undo');
    const u = await s.run('state');
    s.is([u.act && u.act.id, u.pend.length, await used()], [s.b, q.pend.length, false], 'after undo: active operative, open questions, used');
    await s.run('tap', 'Remove ');
    const n = await s.run('state');
    s.is([n.act && n.act.id, n.pend.length, await used()], [s.b, q.pend.length - 1, false], 'removed without the free action: active operative, open questions, used');
  }],
  ['last.death', 'Imperial Cult Devotion: the enemy operative dies by the free Shoot action, its activation ends', async s => {
    await s.meet([SA, 'reli'], [AoD, 'iw'], { active: 1 });
    const id = await s.run('idOf', 0, 'miss');
    await s.run('hit', { mode: 'shoot', att: s.b, def: id, weapon: 'Bolt rifle', a: [6, 6, 6, 6], d: [1, 1, 1] });
    await s.run('put', s.b, { w: 1 });
    await s.run('tap', 'Perform the free action');
    await s.run('tapOrder', 'Engage');
    await s.run('hit', { mode: 'shoot', att: id, def: s.b, weapon: 'Plasma gun (standard)', a: [6, 6, 6, 6], d: [1, 1, 1] });
    s.is([(await s.op(s.b)).dead, (await s.run('state')).act.id], [true, id], 'enemy operative incapacitated, operative that acts');
    await s.run('tap', 'Remove ');
    const x = await s.run('state');
    s.is([x.act, x.turn], [null, 0], 'active operative, next player');
  }],
  ['last.own', 'Imperial Cult Devotion in its own activation (still ready): a Shoot action it has already performed is not possible again', async s => {
    await s.meet([SA, 'reli'], [AoD, 'iw']);
    const id = await s.run('idOf', 0, 'miss');
    await s.run('activate', id, 'Engage');
    await s.run('act', 'sht');
    await s.run('hit', { mode: 'shoot', att: id, def: s.b, weapon: 'Plasma gun (standard)', a: [1, 1, 1, 1], d: [6, 6, 6] });
    await s.run('act', 'fgt', 0, 1);
    await s.run('hit', { mode: 'fight', att: id, def: s.b, weapon: 'Gun butt', defWeapon: 'Fists', a: [1, 1, 1], b: [6, 6, 6, 6] });
    if (!(await s.op(id)).dead) return s.no('the Missionary survived');
    s.is((await s.run('state')).act, null, 'its activation has ended');
    await s.run('tap', 'Perform the free action');
    await s.run('tapOrder', 'Engage');
    const l = await s.run('actions');
    s.is(['sht', 'rep', 'fgt'].map(k => !(l[k] || [0, 0, 'missing'])[2]), [false, true, false], 'Shoot, Reposition, Fight possible');
    await s.run('act', 'rep');
    await s.run('press', '#step [data-a=w][data-d="1"]'); // a regained wound does not save it
    await s.run('tap', 'Remove ');
    const x = await s.run('state');
    s.is([x.act, x.turn, (await s.op(id)).dead], [null, 1, true], 'active operative and next player afterwards, incapacitated');
  }],
  ['last.blast', 'Imperial Cult Devotion during a shot with Blast: the free action comes first, then the next target', async s => {
    await s.meet([SA, 'reli'], [AoD, 'iw'], { active: 1, equip: [[], ['frag']] });
    const [id, two] = [await s.run('idOf', 0, 'miss'), await s.run('idOf', 0, 'prea')],
      asked = async () => (await s.run('state')).pend.some(p => /Devotion/.test(p));
    await s.run('put', id, { w: 1 });
    await s.run('act', 'sht', 1);
    await s.run('pickTarget', id);
    await s.run('arm', 0, 'Frag grenade');
    await play(s, [6, 6, 6, 6], asked);
    await s.run('tap', 'Perform the free action');
    await s.run('tapOrder', 'Conceal');
    await s.run('act', 'dash');
    await s.run('tap', 'Remove ');
    await s.run('refuse');
    s.ok(/another operative hit/.test(await s.run('text', '#step')), 'the shot does not go on with the next target');
    s.ok(!(await s.run('aims')).includes(id), 'the incapacitated operative can be hit again');
    await s.run('pickTarget', two);
    s.ok(/Blast 2".*Saturate/.test(await s.run('text', '#step')), 'the weapon has changed');
  }],
  ['blast.further', 'Further targets of Blast: valid whatever their order, in cover, obscured and with the improved cover save of Vantage terrain if the primary target was', async s => {
    const seen = async () => {
      const t = await s.run('text', '#step');
      return { saves: +(/Cover saves\s*: (\d)/.exec(t) || [0, 0])[1], valid: !/not a valid target|cannot be s(hot|elected)/i.test(t) };
    };
    for (const [first, second, cond, who] of [
      ['Engage', 'Conceal', { cover: 'light' }],
      ['Engage', 'Conceal', { cover: 'heavy', obscured: true }],
      ['Engage', 'Conceal', { cover: 'none' }],
      ['Conceal', 'Engage', { cover: 'light', vantage: 1 }],
      ['Conceal', 'Conceal', { cover: 'light', vantage: 2 }],
      ['Engage', 'Conceal', { cover: 'light', vantage: 1 }],
      ['Engage', 'Conceal', { cover: 'light' }, 'cher'],
    ]) {
      await s.meet([SA, who || 'prea'], [AoD, 'ig'], { active: 1 });
      const a = await s.run('idOf', 0, 'miss'),
        what = `primary target ${first}, further target ${who || ''} ${second}, ${JSON.stringify(cond)}`;
      await s.run('put', a, { order: first });
      await s.run('put', s.a, { order: second });
      await s.run('act', 'sht', 1);
      await s.run('pickTarget', a);
      await s.run('arm', 0, 'Aux. grenade launcher (frag)');
      await s.run('cond', cond);
      const one = await seen();
      s.is(one.saves, cond.cover === 'none' ? 0 : first === 'Conceal' ? 2 : 1, what + ': cover saves of the primary target');
      await s.run('guidedShot');
      await s.run('pickTarget', s.a);
      s.is(await seen(), { saves: one.saves, valid: true }, what + ': cover saves, valid target');
      s.is(/1 auto/.test(await s.run('text', '#step')), second === 'Engage' && cond.vantage === 1, what + ': Accurate from Vantage terrain depends on the order of each target');
      await s.run('guidedShot');
      s.ok(!/not a valid target/i.test(await s.run('text', '#step')), what + ': the shot stops');
    }
  }],
  ['blast.torrent', 'Torrent: cover is determined for each target on its own, and a further target has to be valid', async s => {
    await s.meet([SA, 'cfl'], ['plague-marines', 'icon'], { active: 0 });
    const l = (await s.run('state')).ops[1].filter(o => !o.dead).map(o => o.id);
    await s.run('put', l[1], { order: 'Conceal' });
    await s.run('act', 'sht', 1);
    await s.run('arm', 0, 'Twin hand flamers (focused)');
    await s.run('pickTarget', l[0]);
    await s.run('cond', { cover: 'light', obscured: true, vantage: 1 });
    await s.run('guidedShot');
    await s.run('pickTarget', l[1]);
    s.is(await s.run('fieldsNow'), { 'cond.cover': 'none', 'cond.van': '0', 'cond.obs': false, 'cond.near2': false }, 'conditions of the second target');
    await s.run('cond', { cover: 'light' });
    s.ok(/Not a valid target/.test(await s.run('text', '#step')), 'a target with a Conceal order in cover can be selected');
  }],
  ['last.self', 'Imperial Cult Devotion: also for the Reliquant itself, for damage outside of attacks, only for ready operatives and once per Turning Point', async s => {
    const asked = async () => (await s.run('state')).pend.filter(p => /Devotion/.test(p)).length,
      shot = id => s.run('hit', { mode: 'shoot', att: s.b, def: id, weapon: 'Bolt rifle', a: [6, 6, 6, 6], d: [1, 1, 1] });
    await s.meet([SA, 'reli'], [AoD, 'iw'], { active: 1 });
    await s.run('put', s.a, { w: 1 });
    await shot(s.a);
    s.is(await asked(), 1, 'the Reliquant is incapacitated: offered');
    await s.meet([SA, 'reli'], [AoD, 'iw'], { active: 1 });
    const l = (await s.run('state')).ops[0].filter(o => o.id !== s.a && o.tpl !== 'mira').map(o => o.id);
    await s.run('put', l[0], { w: 1, ready: 0 });
    await shot(l[0]);
    s.is(await asked(), 0, 'an expended operative is incapacitated: offered');
    await s.meet([SA, 'reli'], [PM, 'champ']);
    const p = (await s.run('state')).ops[0].filter(o => o.id !== s.a && o.tpl !== 'mira').map(o => o.id)[0];
    await s.run('put', p, { w: 1, tok: { poison: 1 } });
    await s.run('activate', p, 'Engage');
    s.is([(await s.op(p)).dead, await asked()], [true, 1], 'incapacitated by Poison when it is activated: dead, offered');
  }],
  ['last.npo', 'Imperial Cult Devotion against NPOs and in a Nemesis mission: the turn of the NPO goes on after the free action', async s => {
    const d = s.t.data,
      kt = D.rosters(d.teams.find(x => x.key === SA)).find(l => l.includes('reli') && l.includes('miss')),
      card = d.core.find(c => c.n === 'Trooper, Marksman') || d.core[0];
    for (const mode of ['pve', 'njo']) {
      await s.run('start', mode === 'pve' ? { mode, mission: 'breach', teams: [SA, ''], rosters: [kt], npo: [{ id: 'n0', card: card.k, name: 'A' }, { id: 'n1', card: card.k, name: 'B' }] } : { mode, nm: 'jo1', nalg: 'CHAOS', teams: [SA, ''], rosters: [kt], nnpo: [{ k: 'legionary' }] }, 'fire', {});
      const l = (await s.run('state')).ops,
        id = l[0].find(o => o.tpl === 'miss').id;
      if (mode === 'pve') await s.run('activate', l[1][0].id, 'Engage');
      else {
        await s.run('stack', 1, [1, 12]);
        await s.run('byCard', (await s.run('draw', 1)).offers[0][0], 'Engage');
      }
      const was = (await s.run('state')).act,
        npo = was.id;
      await s.run('put', id, { w: 1 });
      const w = (await s.run('weaponsOf', npo)).find(x => x[1] === 'R');
      await s.run('hit', { mode: 'shoot', att: npo, def: id, weapon: w[0], a: [6, 6, 6, 6, 6], d: [1, 1, 1] });
      await s.run('tap', 'Perform the free action');
      await s.run('tapOrder', 'Conceal');
      s.is(((await s.run('state')).act || {}).id, id, mode + ': operative that performs the free action');
      await s.run('act', 'rep');
      await s.run('tap', 'Remove ');
      await s.run('refuse');
      const x = await s.run('state');
      s.is([x.act && x.act.id, x.act && x.act.done.length], [npo, was.done.length], mode + ': active operative afterwards, its actions');
      const e = await s.run('end');
      s.is(e.act, null, mode + ': the turn of the NPO can be ended');
    }
  }],
  ['select', 'Player against player: operatives are selected after the drop zones; the battle is played with them and nothing resets them later', async s => {
    const [a, b] = [AoD, PM].map(k => D.rosters(s.t.data.teams.find(x => x.key === k))),
      want = [a[a.length - 1], b[0]];
    await s.run('start', { teams: [AoD, PM], rosters: [a[0], b[0]] }, 'pre-select', {});
    await s.run('tapTeam', 0, want[0]);
    await s.run('go', 'init', 1, {});
    const { ops } = await s.run('state'),
      id = ops[0][0].id;
    s.is(ops.map(l => l.map(o => o.tpl).sort()), want.map(l => l.slice().sort()), 'operatives in the battle');
    s.is(ops.flat().filter(o => o.w !== o.mw || !o.w).length, 0, 'operatives that do not start with all wounds');
    await s.run('go', 'fire', 1, {});
    await s.run('put', id, { w: 2, tok: { poison: 1 } });
    await s.run('go', 'gambit', 2, { skip: 1 });
    const x = await s.run('op', id);
    s.is([x.w, x.tok.poison], [2, 1], 'wounds and token in the next Turning Point');
  }],
  ['rolloff', 'Roll-off in the tracker: the higher dice wins; a tie before the battle is rolled again, later it goes to the player without the initiative; a winner tapped by hand replaces the roll', async s => {
    const says = async () => ((await s.run('text', '#step')).match(/\w+ wins the roll-off, \d to \d|Tie, \d to \d/) || ['nothing'])[0],
      roll = async (dice, who, want, text) => {
        await s.run('dice', dice);
        await s.run('press', '#step [data-a=ro-roll]');
        await s.run('settle');
        s.is([(await s.run('state'))[who], await says()], want, `${text}, dice ${dice.join(' ')}: winner, text`);
      };
    for (const pack of s.t.data.packs.filter(p => p !== 'joint')) {
      await s.run('start', { pack, teams: [AoD, PM] }, 'pre-setup', {});
      await roll([2, 5], 'first', [1, 'Ben wins the roll-off, 5 to 2'], `${pack}, before the battle`);
      await roll([4, 4, 6, 1], 'first', [0, 'Anna wins the roll-off, 6 to 1'], `${pack}, before the battle`);
      await s.run('press', '#step [data-a=setupwin][data-s="1"]');
      s.is([(await s.run('state')).first, await says()], [1, 'Anna wins the roll-off, 6 to 1'], `${pack}, before the battle, Anna won and gives the initiative to Ben: who has it, text`);
      const had = (await s.run('go', 'fire', 1, { winner: 0 })).init;
      await s.run('go', 'init', 2, { winner: 0, skip: 1 });
      await roll([3, 6], 'init', [1, 'Ben wins the roll-off, 6 to 3'], `${pack}, Turning Point 2`);
      await roll([4, 4], 'init', [1 - had, 'Tie, 4 to 4'], `${pack}, Turning Point 2, player ${had + 1} had the initiative`);
      await s.run('press', `#step [data-a=rollwin][data-s="${had}"]`);
      await s.run('settle');
      s.is([(await s.run('state')).init, await says()], [had, 'nothing'], `${pack}, Turning Point 2, the other player tapped by hand: winner, text`);
    }
  }],
  ['critop', 'Preliminary Ops: a D3 decides the Crit Op, 1 Secure, 2 Loot, 3 Transmission', async s => {
    await s.run('start', { pack: 'prelim', teams: [AoD, PM] }, 'pre-setup', {});
    for (const [i, n] of ['Secure', 'Loot', 'Transmission'].entries()) {
      await s.run('d3', i + 1);
      s.is((await s.run('text', '#step [data-k=crit].on')).trim(), n, `a ${i + 1} does not select ${n}`);
    }
  }],
  ['gambits', 'Strategic gambits: the player with the initiative begins, then they alternate; two passes in a row end the step; the same in every Turning Point', async s => {
    for (const w of [0, 1]) {
      const mine = [['Indomitus', 'And They Shall Know No Fear'], ['Cloud of Flies', 'Lumbering Death']][w],
        turn = async (want, text) => {
          const x = await s.run('gambit');
          s.is([x.over ? 'over' : x.turn === w ? 'first' : 'second', x.next], [want, want === 'over'], `initiative of player ${w + 1}, ${text}: player to act, can the step be left`);
        };
      await s.run('start', { teams: [AoD, PM] }, 'fire', { winner: w });
      for (const tp of [2, 3]) {
        await s.run('go', 'gambit', tp, { winner: w, skip: 1 });
        await s.run('cp', [5, 5]);
        const at = `Turning Point ${tp}, `;
        await turn('first', at + 'start');
        await s.run('ploy', w, mine[0]);
        await turn('second', at + 'after a ploy');
        await s.run('tap', 'Pass');
        await turn('first', at + 'after one pass');
        await s.run('ploy', w, mine[1]);
        await turn('second', at + 'after a pass and a ploy');
        await s.run('tap', 'Pass');
        await s.run('tap', 'Pass');
        await turn('over', at + 'after two passes');
        s.ok(await s.run('ploy', 1 - w, w ? 'Indomitus' : 'Cloud of Flies'), at + 'after two passes: a ploy is still possible');
        await s.run('unploy', w, mine[1]);
        await turn('first', at + 'after a ploy was taken back');
        await s.run('tap', 'Pass');
        await s.run('tap', 'Pass');
      }
    }
  }],
  ['scouting', 'Scouting: Equip beats Ploy, Ploy beats Reposition, Reposition beats Equip, a tie goes to the player without the initiative; Ploy: one Strategy Ploy for 0CP in Turning Point 1', async s => {
    const beats = { e: 'p', p: 'r', r: 'e' };
    for (const w of [0, 1]) {
      await s.run('start', { teams: [AoD, PM], pack: 'ao24' }, 'pre-scout', { winner: w });
      for (const a of 'epr') for (const b of 'epr') s.is(await s.run('scout', a, b), a === b ? 1 - w : beats[a] === b ? 0 : 1, `${a} against ${b}, initiative of player ${w + 1}: winner`);
    }
    await s.run('scout', 'e', 'p');
    await s.run('go', 'gambit', 1, {});
    await s.run('cp', [3, 3]);
    const l = [];
    for (const [i, n] of [[0, 'Indomitus'], [1, 'Cloud of Flies'], [0, 'And They Shall Know No Fear'], [1, 'Lumbering Death']]) {
      if ((await s.run('gambit')).turn !== i) await s.run('tap', 'Pass');
      await s.run('ploy', i, n);
      l.push((await s.run('state')).cp[i]);
    }
    s.is(l, [2, 3, 1, 2], 'CP after two ploys of each player, the second player has the option Ploy');
  }],
  ['newgame', 'New game: nothing of the old battle is left', async s => {
    await s.run('start', { teams: [AoD, PM] }, 'fire', {});
    await s.run('put', 'p00', { w: 1 });
    await s.run('go', 'end', 4, { skip: 1 });
    s.is(await s.run('newGame'), { game: false, undo: 0, redo: 0 }, 'game running, steps for undo and redo');
    await s.run('start', { teams: [AoD, PM] }, 'fire', {});
    const x = await s.run('state');
    s.is([x.tp, x.ops[0][0].w === x.ops[0][0].mw], [1, true], 'Turning Point, all wounds');
  }],
  ['cp', 'CP: 1 each in the first Ready step, later 2 for the player without initiative', async s => {
    await s.run('start', { teams: [AoD, PM], tactics: [] }, 'fire', { winner: 0 });
    let c = (await s.run('state')).cp;
    s.is(c, [3, 3], 'CP in Turning Point 1');
    for (const w of [0, 1]) {
      const tp = (await s.run('state')).tp;
      await s.run('go', 'fire', tp + 1, { winner: w });
      const x = await s.run('state');
      s.is([x.init, x.cp[0] - c[0], x.cp[1] - c[1]], [w, w ? 2 : 1, w ? 1 : 2], `initiative and CP gained in Turning Point ${tp + 1}`);
      c = x.cp;
    }
  }],
];
/* a Shoot action with this weapon; s.stop = the tracker does not allow it any more */
async function shot(s, w) {
  s.stop = '';
  const a = (await s.run('actions')).sht;
  if (a[2]) return void (s.stop = a[2]);
  await s.run('act', 'sht');
  await s.run('aim', { mode: 'shoot', att: s.a, def: s.b });
  const y = (await s.run('weapons', 0)).find(z => z[0] === w);
  if (!y || y[1]) return void (s.stop = 'weapon');
  await s.run('arm', 0, w);
  await s.run('rollNow');
  await s.run('clear');
}
/* in several parts, so that they run beside each other; the control range is checked for every operative of a share of the kill teams */
const at = ['ploy.timing', 'wrath', 'equipment.grenades', 'range', 'wreathed', ''].map(id => (id ? RULES.findIndex(x => x[0] === id) : RULES.length)),
  cut = at[3];
const rules = [
  [0, 'ploys at the right moment and what they cost'],
  [1, 'counteracting, order of activations, Astartes limits'],
  [2, 'equipment, legal kill teams'],
  [4, 'last actions, Blast, selection, roll-off, gambits, scouting, CP'],
]
  .map(([i, what], n) => ({ name: 'actions rules ' + (n + 1), what, run: async t => tell(t, await t.app(), RULES.slice(at[i], at[i + 1]), 'actions') }))
  .concat([0, 1, 2, 3].map(i => ({ name: 'actions range ' + (i + 1), what: 'what is possible within and outside of control range, for every operative', run: async t => tell(t, await t.app(), [RULES[cut]], 'actions', { share: [i, 4] }) })));
module.exports = { parts: [...sequences, ...rules], stories: RULES, names: Object.values(NAME).concat(Object.keys(AS), Object.values(TIMING).flatMap(Object.keys)) };

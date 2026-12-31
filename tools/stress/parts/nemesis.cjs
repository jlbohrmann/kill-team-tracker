/* NPOs and Nemesis operatives.
     nemesis npo       every weapon and the Save of every NPO datacard in the dice helper, with the abilities that are always on
     nemesis traits    allegiance traits, Nemesis traits and abilities of NPOs that change dice (levels as in effects.cjs)
     nemesis faction   a Nemesis has no faction keyword: rules, ploys and equipment of its kill team must not change its dice
     nemesis rules     activations, action points, orders, activation cards, mission actions, victory points, double actions */
const R = require('../rules.cjs'),
  D = require('../duel.cjs'),
  { compare } = require('./fight.cjs'),
  { Situation, situation, LEVEL } = require('./effects.cjs'),
  { tell } = require('./status.cjs'),
  { always, EFFECTS } = require('../effects.cjs');
const AoD = 'angel-of-death',
  PM = 'plague-marines',
  SA = 'sanctifiers';
const QUIRKS = ['severeOff', 'rendAuto', 'tieCrit', 'resistDev'],
  FQUIRKS = ['severeOff', 'rendAuto', 'noIdleBlock'],
  KEYS = ['valid', 'hit', 'atk', 'auto', 'C', 'N', 'dev', 'dice', 'coverN', 'coverC', 'CS', 'NS', 'dmg'];
const same = (a, b) => D.norm(a.replace(/\*/g, '')) === D.norm(b.replace(/\*/g, ''));

/* ---------- the dice of NPOs ---------- */
/* abilities that are always on: name -> modifiers, or null when they do not matter here. x: {foe, mine, mode, att, injured} seen from the NPO
   (foe, mine = weapons); own, foe = modifiers of the two sides; w = changes the weapon rules of the enemy */
const ON = {
  'Core Nemesis Rules': x => (x.mode === 'shoot' && !x.att && !x.injured ? { own: { dice: 1 } } : null), // Extra Defence
  'Xenotech Shielding': x => (x.mode === 'shoot' && !x.att ? { own: { noPiercing: 1, dmg4: -1, ...(x.injured ? { dice: 1 } : {}) } } : null),
  'Lightning Reflexes': x => (x.mode === 'fight' && x.att && x.foe && x.foe.hit < 5 ? { foe: { hit: 1 } } : null),
  Shield: x =>
    x.mode === 'shoot'
      ? !x.att && x.foe.r.piercing === 1
        ? { w: w => Object.assign({}, w, { r: Object.assign({}, w.r, { piercing: 0, piercingCrits: 1 }) }) }
        : null
      : /shield/i.test((x.mine || {}).n)
        ? { own: { blockTwo: 1 } }
        : null,
  'Stealth Field': x => (x.mode === 'shoot' && !x.att ? { own: { unseen: 1 } } : null),
  Small: x => (x.mode === 'shoot' && !x.att ? { own: { hide: 1 } } : null),
};
/* one attack with an NPO: many dice against the reference */
async function check(t, app, x) {
  const { card, id, foe, row, foeRow, mode, att } = x,
    shoot = mode === 'shoot',
    c = shoot ? Object.assign({ cover: t.pick(['none', 'light', 'heavy']), near: 0, obscured: t.int(0, 3) ? 0 : 1, conceal: t.int(0, 3) ? 0 : 1, vantage: t.pick([0, 0, 1, 2]), improved: 'extra', stealthy: 'extra' }, x.c) : { assist: [t.int(0, 1), t.int(0, 1)] },
    said = `${card.n}${att ? '' : ' as the target'}, ${shoot ? 'shooting' : 'fighting'}${row ? ', ' + row[0] : ''}${foeRow ? ' against ' + foeRow[0] : ''} (${foe.op.n})`,
    list = Array.from({ length: t.quick ? 8 : 25 }, () => (shoot ? { a: t.roll(9), d: t.roll(6), resist: t.int(1, 6) } : { a: t.roll(9), b: t.roll(9), r: Array.from({ length: 12 }, t.rnd), resist: t.int(1, 6) }));
  t.seen(card.n + (row ? row[0] : ''));
  await app.run('put', att ? foe.id : id, { order: c.conceal ? 'Conceal' : 'Engage' });
  const st = [await app.run('op', att ? id : foe.id), await app.run('op', att ? foe.id : id)],
    offer = await app.run('aim', { mode, att: att ? id : foe.id, def: att ? foe.id : id, c }),
    find = (l, r) => (l.find(y => same(y[0], r[0])) || [])[0],
    a = att ? row : foeRow,
    b = shoot ? null : att ? foeRow : row,
    mine = att ? offer : await app.run('weapons', 1);
  if (row && !find(mine, row)) return void t.find(`npo.weapons.${x.set}`, `${said}: its weapons are not offered in the dice helper, all values have to be entered by hand`);
  await app.run('arm', 0, find(offer, a));
  if (b) await app.run('arm', 1, find(await app.run('weapons', 1), b));
  const inj = st[att ? 0 : 1].injured,
    fw = foeRow ? R.weapon(foeRow) : null,
    ab = card.ab.map(y => y[0]).filter(n => ON[n]).map(n => [n, ON[n]({ mode, att, injured: inj, foe: fw, mine: row ? R.weapon(row) : null })]).filter(y => y[1]),
    side = (own, on) => {
      const r = own ? row : foeRow,
        isAtt = own === att;
      let w = r ? R.weapon(r) : { n: '', x: [], r: {} };
      const mods = own ? [] : always({ team: foe.team, op: foe.op.k, att: isAtt, def: !isAtt, shoot, fight: !shoot, w, tactics: foe.tactics, moved: false, foeTok: {}, tok: {} });
      on.forEach(([, m]) => {
        if (own ? m.own : m.foe) mods.push(own ? m.own : m.foe);
        if (!own && m.w) w = m.w(w);
      });
      return { w, injured: st[isAtt ? 0 : 1].injured, save: parseInt(own ? card.sv : foe.op.sv, 10), wounds: st[isAtt ? 0 : 1].w, mods, assist: (c.assist || [0, 0])[isAtt ? 0 : 1] };
    },
    spec = (dice, on) => ({ att: side(att, on), def: side(!att, on), c, dice }),
    got = await app.run(shoot ? 'shotsNow' : 'fightsNow', list),
    fits = (dice, g, on) => (shoot ? R.explain(q => R.shoot(spec(dice, on), q), y => KEYS.every(k => y[k] === g[k]), QUIRKS) : R.explain(q => compare(spec(dice, on), g, q), y => !y, FQUIRKS));
  list.forEach((dice, i) => {
    t.count();
    t.log(shoot ? KEYS.map(k => got[i][k]) : got[i].log.map(y => y.after.left.join('/')).join(' '));
    const q = fits(dice, got[i], ab);
    if (q) return void q.forEach(k => t.find('dice.' + k, said));
    const sp = spec(dice, ab),
      e = shoot ? R.shoot(sp) : null,
      text = `${said}, dice ${dice.a.slice(0, 6).join(' ')} against ${(dice.d || dice.b).slice(0, 5).join(' ')}: ${shoot ? KEYS.filter(k => e[k] !== got[i][k]).map(k => `${k} ${got[i][k]} instead of ${e[k]}`).join(', ') : compare(sp, got[i], {}).t}`;
    if (ab.length && fits(dice, got[i], [])) return void ab.forEach(([n]) => t.find('npo.ability.' + n, text));
    if (!att && shoot && e.CS === got[i].CS && e.dice === got[i].dice && e.NS !== got[i].NS) return void t.find(`npo.save.${x.set}`, `the Save ${card.sv}+ of the datacard is not used. ${text}`);
    t.find(`npo.dice.${x.set}`, text);
  });
}
const npo = {
  name: 'nemesis npo',
  what: 'NPOs of Joint Ops and of the Nemesis missions: every weapon, Save and permanent ability in the dice helper',
  async run(t) {
    const app = await t.app(),
      team = t.data.teams.find(x => x.key === AoD),
      tactics = ['Mobile', 'Resolute'],
      meet = async (set, cards, ids) => {
        const mine = (await app.run('state')).ops[0].filter(o => o.tpl);
        for (let i = 0; i < cards.length; i++) {
          const card = cards[i],
            melee = card.wp.filter(w => w[1] === 'M'),
            foe = () => {
              const o = t.pick(mine);
              return { id: o.id, team: AoD, op: team.ops.find(y => y.k === o.tpl), tactics };
            };
          for (const w of card.wp) {
            const f = foe();
            await check(t, app, { set, card, id: ids[i], foe: f, row: w, foeRow: w[1] === 'M' ? t.pick(f.op.wp.filter(y => y[1] === 'M')) : null, mode: w[1] === 'M' ? 'fight' : 'shoot', att: true });
          }
          for (let n = 0; n < (t.long ? 6 : 2); n++) {
            const f = foe(),
              guns = f.op.wp.filter(y => y[1] === 'R');
            if (n) await app.run('put', ids[i], { w: t.int(1, card.w) });
            await check(t, app, { set, card, id: ids[i], foe: f, row: null, foeRow: t.pick(guns), mode: 'shoot', att: false });
            /* the situation that the ability is about */
            const has = k => card.ab.some(y => y[0] === k);
            if (has('Shield')) {
              const g = mine.map(o => [o, team.ops.find(y => y.k === o.tpl)]).flatMap(([o, op]) => op.wp.filter(w => /Piercing 1/.test(w[6])).map(w => [o, op, w]))[0];
              if (g) await check(t, app, { set, card, id: ids[i], foe: { id: g[0].id, team: AoD, op: g[1], tactics }, row: null, foeRow: g[2], mode: 'shoot', att: false });
            }
            if (has('Small')) await check(t, app, { set, card, id: ids[i], foe: f, row: null, foeRow: t.pick(guns), mode: 'shoot', att: false, c: { conceal: 1, cover: 'light', vantage: 1 } });
            if (melee.length) await check(t, app, { set, card, id: ids[i], foe: f, row: t.pick(melee), foeRow: t.pick(f.op.wp.filter(y => y[1] === 'M')), mode: 'fight', att: false });
          }
        }
      },
      of = c => t.official.npo.cards.find(o => D.norm(o.n) === D.norm(c.n));
    /* Joint Ops of the Core Book */
    const core = t.data.core;
    await app.run('start', { mode: 'pve', teams: [AoD, ''], tactics: [tactics], npo: core.map((c, i) => ({ id: 'n' + i, card: c.k, name: c.n })) }, 'fire', {});
    await meet('joint', core.map(c => Object.assign({ ab: [] }, t.official.core.npo.find(o => D.norm(o.n) === D.norm(c.n)) || c)), core.map((c, i) => 'n' + i));
    /* the NPO datacards of the Nemesis missions, a few per game because of the points */
    const games = [];
    t.data.npo.filter(c => !c.fixed).forEach(c => {
      const g = games[games.length - 1],
        side = t.data.npoSide[c.k];
      if (g && g.side === side && g.pts + c.pts <= 15) {
        g.l.push(c);
        g.pts += c.pts;
      } else games.push({ side, pts: c.pts, l: [c] });
    });
    for (const g of games) {
      const s = await app.run('start', { mode: 'njo', nm: 'jo1', nalg: g.side, teams: [AoD, ''], tactics: [tactics], nnpo: g.l.map(c => ({ k: c.k })) }, 'fire', {});
      await meet('nemesis', g.l.map(of), s.ops[1].map(o => o.id));
    }
    /* Ambull, Borewyrm Infestation and Archivist: the third side in a game of two players */
    for (const m of t.data.nemMissions.filter(m => m.mode === 'nvs' && m.set !== 'no')) {
      await app.run('start', { mode: 'nvs', nv: m.k, teams: [AoD, PM], tactics: [tactics] }, 'fire', {});
      const s = await app.run('state'),
        l = (s.ops[2] || []).filter((o, i, a) => a.findIndex(y => y.name.replace(/ \d+$/, '') === o.name.replace(/ \d+$/, '')) === i);
      for (const o of l) await app.run('arrive', t.data.npo.find(c => D.norm(o.name).includes(D.norm(c.n.replace(/^The /, '').split(' ')[0]))).k);
      t.count();
      if (l.length && !(await app.run('canAim', l[0].id))) t.find('npo.third', `${m.n}: ${l.map(o => o.name).join(', ')} cannot be selected in the dice helper, neither as attacker nor as target; all values and the damage have to be entered by hand`);
      else await meet('third', l.map(o => t.official.npo.cards.find(c => D.norm(o.name).includes(D.norm(c.n.replace(/^The /, '').split(' ')[0])))), l.map(o => o.id));
    }
  },
};

/* ---------- games with a Nemesis on both sides ---------- */
const GUN = 'Autocannon',
  FIST = 'Power fist';
const KEYWORD = { 'angel-of-death': 'IMPERIUM', sanctifiers: 'IMPERIUM', 'plague-marines': 'CHAOS', goremonger: 'CHAOS', raveners: 'TYRANID', 'death-korps': 'IMPERIUM', 'tempestus-aquilons': 'IMPERIUM', 'vespid-stingwings': 'TAU', deathwatch: 'IMPERIUM', 'legion-of-the-damned': 'IMPERIUM', 'phobos-strike-team': 'IMPERIUM', 'scout-squad': 'IMPERIUM', 'wolf-scouts': 'IMPERIUM', legionary: 'CHAOS', 'nemesis-claw': 'CHAOS', murderwing: 'CHAOS', warpcoven: 'CHAOS', 'canoptek-circle': 'NECRON', 'hierotek-circle': 'NECRON', 'hernkyn-yaegir': 'VOTANN', 'hearthkyn-salvager': 'VOTANN', wyrmblade: 'TYRANID', 'brood-brother': 'TYRANID', pathfinders: 'TAU', 'xv26-stealth-battlesuits': 'TAU', 'farstalker-kinband': 'TAU', battleclade: 'IMPERIUM', 'celestian-insidiants': 'IMPERIUM', 'inquisitorial-agent': 'IMPERIUM', ratlings: 'IMPERIUM', 'spectre-squad': 'IMPERIUM', 'elucidian-starstrider': 'IMPERIUM', 'exaction-squad': 'IMPERIUM', 'hunter-clade': 'IMPERIUM', 'imperial-navy-breacher': 'IMPERIUM', kasrkin: 'IMPERIUM', novitiates: 'IMPERIUM', blooded: 'CHAOS', 'chaos-cult': 'CHAOS', 'fellgor-ravager': 'CHAOS', 'gellerpox-infected': 'CHAOS', 'blades-of-khaine': 'AELDARI', 'corsair-voidscarred': 'AELDARI', 'exodite-dragon-masters': 'AELDARI', 'hand-of-the-archon': 'AELDARI', mandrakes: 'AELDARI', 'void-dancer-troupe': 'AELDARI', kommandos: 'ORK', 'nobz-mob': 'ORK', 'wrecka-krew': 'ORK' };
/* a kill team with this allegiance (those without a stored datacard are only names) */
const OTHER = { AELDARI: 'mandrakes', VOTANN: 'hearthkyn-salvager', ORK: 'kommandos', TAU: 'pathfinders', TYRANID: 'raveners' };
const teamOf = (alg, foe) => OTHER[alg] || Object.keys(KEYWORD).find(k => KEYWORD[k] === alg && k !== foe);
/* some operatives for a game with a medium Nemesis; ops = those that must be there */
function few(d, team, ops) {
  const x = d.teams.find(y => y.key === team),
    n = d.nemTable[(x && x.size) || 10][1];
  if (!x) return Array.from({ length: n }, (_, i) => 'x' + i);
  const l = (ops || []).concat(D.roster(x, ops || [])).filter((k, i, a) => a.indexOf(k) === i);
  const out = [];
  l.forEach(k => D.places(x, out.concat(k)) <= n && out.push(k)); // some operatives take more than one place
  return out;
}
const nemesis = (d, alg, tr, wp) => ({ alg, tr: tr.map(n => d.nemTraitKeys[n] || n), wp: (wp || [GUN, FIST]).map(n => d.nemWeaponKeys[n] || n) });

/* ---------- traits ---------- */
/* Player 1 has the Nemesis (nem) or player 2 the NPO (npo). Fields as in effects.cjs; choice = depends on distances or on a decision, so
   a control to tap is right; as = the re-roll is offered under this name; before = blocks before the normal order */
const both = x => [Object.assign({ mode: 'fight', role: 'att' }, x), Object.assign({ mode: 'fight', role: 'def' }, x)],
  T = (rule, x) => Object.assign({ team: 'nemesis', rule, nem: { alg: 'IMPERIUM', tr: [rule] } }, x),
  A = (rule, alg, x) => Object.assign({ team: 'nemesis', rule, nem: { alg, tr: ['Violent Demise'] } }, x),
  P = (rule, k, x) => Object.assign({ team: 'npo', rule, npo: k }, x);
const TRAITS = [
  A('Extra Defence', 'IMPERIUM', { mode: 'shoot', role: 'def', own: [{ dice: 1 }] }),
  T('Armoured', { mode: 'shoot', role: 'def', foeND: [1, 3], own: [{ save: -1 }] }),
  T('Armoured', { note: 'Normal Dmg 4 or more', mode: 'shoot', role: 'def', foeND: [4, 9], own: [{}], noChange: 1 }),
  T('Blitz', { w: FIST, mode: 'fight', role: 'att', act: ['chg'], own: [{ rules: { severe: 1, shock: 1 } }] }),
  T('Blitz', { note: 'without a Charge action', w: FIST, mode: 'fight', role: 'att', own: [{}], noChange: 1 }),
  ...both(T('Duellist', { w: FIST, before: 1 })),
  T('Focused Targeting', { w: GUN, mode: 'shoot', role: 'att', own: [{ rules: { punishing: 1 } }] }),
  T('Focused Targeting', { note: 'after another action', w: GUN, mode: 'shoot', role: 'att', act: ['rep'], own: [{}], noChange: 1 }),
  T('Close-range Lethality', { w: GUN, mode: 'shoot', role: 'att', own: [{ rules: { lethal: 5 } }], choice: 1 }),
  ...both(T('Fury', { w: FIST, reroll: 'value', as: 'Ceaseless' })),
  T('Fury', { note: 'ranged weapons', w: GUN, mode: 'shoot', role: 'att', own: [{ hit: 1 }], built: 1 }),
  T('Implacable', { w: GUN, mode: 'shoot', role: 'att', wounds: 20, own: [{ noInjury: 1 }] }),
  ...both(T('Implacable', { w: FIST, wounds: 20, own: [{ noInjury: 1 }] })),
  T('Shielded', { mode: 'shoot', role: 'def', own: [{ ignoreAny: 1 }], choice: 1 }),
  T('Shrouded', { mode: 'shoot', role: 'def', foeReroll: 'none', choice: 1 }),
  T('Tough', { mode: 'shoot', role: 'def', foeND: [4, 9], own: [{ resist: { min: 4, on: 5 } }] }),
  ...both(T('Tough', { w: FIST, foeND: [4, 9], own: [{ resist: { min: 4, on: 5 } }] })),
  A('Arrogant Superiority', 'AELDARI', { w: GUN, mode: 'shoot', role: 'att', reroll: 'one' }),
  A('Arrogant Superiority', 'AELDARI', { w: FIST, mode: 'fight', role: 'att', c: { assist: [0, 0] }, reroll: 'one' }),
  A('Arrogant Superiority', 'AELDARI', { note: 'only one fail (Hit 2+ with an assisting operative)', w: FIST, mode: 'fight', role: 'att', c: { assist: [1, 0] }, reroll: 'none' }),
  A('Arrogant Superiority', 'AELDARI', { note: 'against an expended operative', w: GUN, mode: 'shoot', role: 'att', foeDone: 1, reroll: 'none' }),
  A('Arrogant Superiority', 'AELDARI', { w: FIST, mode: 'fight', role: 'def', reroll: 'none' }),
  A('Let the Galaxy Burn', 'CHAOS', { w: GUN, mode: 'shoot', role: 'att', reroll: 'one', choice: 1 }),
  ...both(A('Let the Galaxy Burn', 'CHAOS', { w: FIST, reroll: 'one', choice: 1 })),
  A('Defenders of the Imperium', 'IMPERIUM', { mode: 'shoot', role: 'def', own: [{ autoSave: 1 }], choice: 1 }),
  A('Acquisition at All Costs', 'VOTANN', { w: GUN, mode: 'shoot', role: 'att', reroll: 'one', choice: 1 }),
  A('Acquisition at All Costs', 'VOTANN', { w: FIST, mode: 'fight', role: 'att', reroll: 'one', choice: 1 }),
  A('Waaagh!', 'ORK', { w: FIST, mode: 'fight', role: 'att', reroll: 'one' }),
  A('Waaagh!', 'ORK', { w: FIST, mode: 'fight', role: 'def', reroll: 'none' }),
  ...both(A('Waaagh!', 'ORK', { note: 'melee weapons', w: FIST, own: [{ rules: { severe: 1 } }] })),
  A('Waaagh!', 'ORK', { note: 'ranged weapons', w: GUN, mode: 'shoot', role: 'att', own: [{ hit: 1 }], built: 1 }),
  A('Waaagh!', 'ORK', { note: 'ranged weapons, together with Fury', nem: { alg: 'ORK', tr: ['Fury'] }, w: GUN, mode: 'shoot', role: 'att', own: [{ hit: 2 }], built: 1 }),
  A('Supporting Fire', 'TAU', { w: GUN, mode: 'shoot', role: 'att', own: [{ rules: { accurate: 1 } }], choice: 1 }),
  A('Will of the Hive Mind', 'TYRANID', { w: GUN, mode: 'shoot', role: 'att', wounds: 20, own: [{ noInjury: 1 }] }),
  ...both(A('Will of the Hive Mind', 'TYRANID', { w: FIST, wounds: 20, own: [{ noInjury: 1 }] })),
  P('Murderous Dexterity', 'Wych', { w: 'Hekatarii blade', mode: 'fight', role: 'att', foeReroll: 'none' }),
  P('Mob', 'Chaos Cultist', { w: 'Pistol', mode: 'shoot', role: 'att', own: [{ dmg: 1, rules: { accurate: 1 } }], choice: 1 }),
  ...both(P('Mob', 'Chaos Cultist', { w: 'Close combat weapon', own: [{ dmg: 1, rules: { accurate: 1 } }], choice: 1 })),
  P('Unrelenting', 'Necron Warrior', { w: 'Gauss flayer', mode: 'shoot', role: 'att', own: [{ rules: { accurate: 1 } }], choice: 1 }),
  P('Ambush Advantage', 'Guardian', { nm: 'jo3', w: 'Shuriken catapult', mode: 'shoot', role: 'att', fresh: 1, own: [{ rules: { accurate: 1 } }] }),
  P('Stealth Field', 'XV26 Stealth Battlesuit', { mode: 'shoot', role: 'def', c: { conceal: 1 }, mention: 1 }),
];
class NemSituation extends Situation {
  constructor(t, app, e, foe) {
    super(t, app, Object.assign({}, e, { team: foe.team, op: foe.op }), foe);
    this.e = e;
    const F = t.official;
    if (e.nem) {
      const z = F.core.nemesis.sizes.Medium;
      this.op = { n: 'Nemesis', sv: z.save, w: z.wounds, wp: F.npo.weapons };
    } else this.op = F.npo.cards.find(o => o.n === e.npo);
    this.tactics = [];
  }
  rows() {
    const { e } = this,
      own = e.w && this.op.wp.find(w => same(w[0], e.w)),
      mine = own && own.slice(0, 7);
    return this.ownAtt ? [mine, this.shoot ? null : this.foe.w] : [this.foe.w, this.shoot ? null : mine];
  }
  rosterOf(own) {
    return own ? [] : this.e.nem ? few(this.t.data, this.foe.team, [this.foe.op]) : super.rosterOf(own);
  }
  async start() {
    const { app, e, foe, t } = this,
      d = t.data,
      foeOps = few(d, foe.team, [foe.op]),
      strat = e.strat ? { ploys: [[e.strat[0]], []], choice: e.strat[1] ? { [e.strat[0]]: e.strat[1] } : {} } : {};
    if (e.nem) {
      const own = e.own4 || teamOf(e.nem.alg, foe.team);
      await app.run('start', {
        mode: 'nvs', nv: 'no1', teams: [own, foe.team], rosters: [few(d, own), foeOps], tactics: [e.tactics || ['Mobile', 'Mobile'], this.ftactics], equip: [e.equip ? { ['f:' + e.equip]: 1 } : {}, {}],
        nem: [nemesis(d, e.nem.alg, e.nem.tr), nemesis(d, KEYWORD[foe.team], ['Violent Demise'])],
      }, 'fire', strat);
      this.ids = [await app.run('nem', 0), await app.run('idOf', 1, foe.op)];
    } else {
      const k = d.npo.find(x => x.n === e.npo).k,
        to = e.fresh ? 'ready' : 'fire';
      await app.run('start', { mode: 'njo', nm: e.nm || 'jo1', nalg: d.npoSide[k], teams: [foe.team, ''], rosters: [D.roster(d.teams.find(y => y.key === foe.team), [foe.op])], tactics: [this.ftactics], nnpo: [{ k }, { k }] }, to, {});
      let own = (await app.run('state')).ops[1][0].id;
      if (e.fresh) {
        await app.run('go', 'gambit', 2, { skip: 1 });
        await app.run('pool', 10);
        own = await app.run('reinforce', k);
        await app.run('go', 'fire', 2, {});
      }
      this.ids = [own, await app.run('idOf', 0, foe.op)];
    }
    const own = this.ids[0];
    if (e.wounds) await app.run('put', own, { w: e.wounds });
    if (e.foeDone) await app.run('put', this.ids[1], { ready: false });
    if (e.own4 && !this.ownAtt) await app.run('activate', this.ids[1], 'Engage'); // some rules only count for the active operative
    if (e.act) {
      await app.run('activate', own, 'Engage');
      for (const a of e.act) await app.run('act', a);
      if (e.mode === 'fight') await app.run('act', 'fgt');
    }
  }
  /* Extra Defence is always there */
  spec(dice, effect) {
    const s = super.spec(dice, effect);
    if (this.e.nem && this.shoot && !this.ownAtt && this.e.rule !== 'Extra Defence' && !this.info[0].injured) s.def.mods.push({ dice: 1 });
    return s;
  }
}
/* enemy operatives and weapons that can show the effect */
const foes = (d, e) => d.teams.flatMap(x => x.ops.flatMap(o => o.wp.filter(w => w[1] === (e.mode === 'shoot' && e.role === 'def' ? 'R' : 'M') && !/Heavy|Torrent|Blast/.test(w[6]) && (!e.foeND || (w[4] >= e.foeND[0] && w[4] <= e.foeND[1])) && !(o.k === 'cher' && e.role === 'att')).map(w => ({ team: x.key, op: o.k, w }))));
const say = e => (e.mode === 'shoot' ? (e.role === 'att' ? 'shooting' : 'being shot at') : e.role === 'att' ? 'fighting' : 'retaliating');
const traits = {
  name: 'nemesis traits',
  what: 'allegiance traits, Nemesis traits and NPO abilities that change dice, each in a real game',
  async run(t) {
    const app = await t.app(),
      d = t.data;
    for (const e of TRAITS) {
      const id = [e.rule, e.note, e.mode, e.role].filter(Boolean).join(', '),
        /* not the Ravener Prime and the Screecher for re-rolls: they forbid them */
        L = foes(d, e).filter(f => (!e.npo || f.team === AoD) && !(e.reroll && /^(rvpr|ncsc)$/.test(f.op)));
      t.seen(e.rule);
      const rank = ['auto', 'tap', 'reminder', 'none', 'wrong'];
      let level = '',
        ex = '';
      /* the dice of some enemies never show a difference: then another one is taken */
      for (let i = 0; i < (t.quick ? 1 : t.long ? 6 : 2) || (!level && i < 8); i++) {
        const foe = t.pick(L.filter(f => f.op !== 'mdnf'));
        let r;
        try {
          if (e.before || e.mention) r = await offered(t, app, e, foe);
          else if (e.built) r = await built(t, app, e, foe);
          else r = await situation(t, app, e, foe, NemSituation);
        } catch (err) {
          r = { level: 'none', ex: String(err.message).split('\n')[0].replace(/^page.evaluate: Error: /, '') };
        }
        if (r && rank.indexOf(r.level) > rank.indexOf(level)) {
          level = r.level;
          ex = r.ex;
        }
      }
      t.log(id + ': ' + level);
      if (!level) t.find('suite.effect', `${id}: no dice showed a difference; the entry in TRAITS needs other weapons or conditions`);
      const fine = e.noChange ? level === 'auto' : level === 'auto' || (level === 'tap' && (e.choice || e.before)) || (e.mention && level === 'reminder');
      if (level && !fine) t.find(`effect.${level}.${e.team}.${e.rule}`, `${e.note ? e.note + ', ' : ''}${say(e)}: ${LEVEL[level]}${ex ? '. ' + ex : ''}`);
    }
  },
};
/* a block before the normal order: is there a button in the fight? or: is the rule mentioned at all? */
async function offered(t, app, e, foe) {
  const s = new NemSituation(t, app, e, foe);
  await s.start();
  await s.aim();
  t.count();
  if (e.before) {
    await app.run('openFight', { a: [6, 4, 4, 4, 4, 4], b: [6, 4, 4, 4, 4, 4] });
    if ((await app.run('controls', e.rule)).some(x => !x.off)) return { level: 'tap' };
  }
  return { level: (await app.run('says', e.rule)) ? 'reminder' : 'none', ex: '' };
}
/* a rule that is part of the weapon of the datacard: the dice helper has no control for it */
async function built(t, app, e, foe) {
  const s = new NemSituation(t, app, e, foe);
  await s.start();
  await s.aim();
  const m = await s.measure(30);
  return m.w === 30 ? { level: 'auto' } : m.o === 30 ? { level: 'none', ex: m.ex } : { level: 'wrong', ex: m.ex };
}

/* ---------- no faction keyword ---------- */
const FSHARES = 4; // parts of the teams that run side by side
const faction = share => ({
  name: 'nemesis faction ' + (share + 1),
  what: 'faction rules, Strategy Ploys, Chapter Tactics and faction equipment must not change the dice of the Nemesis of the kill team',
  async run(t) {
    const app = await t.app(),
      d = t.data,
      jobs = [];
    d.teams.filter((x, i) => i % FSHARES === share).forEach(x => {
      const alg = KEYWORD[x.key];
      if (!t.check(alg, 'suite.keyword', `the allegiance of ${x.name} is missing; add it to KEYWORD in parts/nemesis.cjs`)) return;
      const base = { team: 'nemesis', nem: { alg, tr: ['Violent Demise'] }, own4: x.key },
        /* own = what the faction rules that are always on would do: they are a finding of their own, not one of every ploy */
        add = (rule, y) => jobs.push(Object.assign({}, base, { rule, base: alg === 'ORK' ? [y.mode === 'shoot' ? { hit: 1 } : { rules: { severe: 1 } }] : [], own: rule === 'faction rules' ? [] : always({ team: x.key, op: '', att: y.role === 'att', def: y.role === 'def', shoot: y.mode === 'shoot', fight: y.mode === 'fight', w: { n: '', x: [], r: {} }, tactics: [], moved: false, foeTok: {}, tok: {} }) }, y));
      [['shoot', 'def'], ['fight', 'att'], ['fight', 'def'], ['shoot', 'att']].forEach(([mode, role]) => {
        const w = role === 'def' && mode === 'shoot' ? undefined : mode === 'shoot' ? GUN : FIST;
        add('faction rules', { mode, role, w });
        if (x.key === AoD) d.tactics.forEach(n => add('Chapter Tactics', { note: n, mode, role, w, tactics: [n, n === 'Mobile' ? 'Resolute' : 'Mobile'] }));
        const seen = {};
        EFFECTS.filter(e => e.team === x.key && e.mode === mode && e.role === role && (e.strat || e.equip) && !e.extra).forEach(e => {
          const k = JSON.stringify([e.strat, e.equip]);
          if (seen[k] || (alg === 'ORK' && e.rule === 'Waaagh!')) return; // an ORK Nemesis has a trait with the same name
          seen[k] = 1;
          add(e.rule, { note: e.note, mode, role, w, strat: e.strat, equip: e.equip, tactics: e.tactics, reroll: e.reroll ? 'none' : undefined });
        });
      });
    });
    for (const e of jobs) {
      const foe = t.pick(foes(d, e).filter(f => f.team !== e.own4 && f.op !== 'mdnf')); // its active Oubliex can ignore a dice
      t.seen(e.own4 + e.rule);
      let r;
      try {
        r = await untouched(t, app, e, foe);
      } catch (err) {
        r = { id: 'suite.faction', ex: String(err.message).split('\n')[0].replace(/^page.evaluate: Error: /, '') };
      }
      t.log(`${e.own4} ${e.rule} ${e.mode} ${e.role}: ${r ? 'changed' : 'untouched'}`);
      if (r) t.find(r.id || 'nemesis.faction.' + (e.rule === 'faction rules' ? 'rules' : /Tactics/.test(e.rule) ? 'tactics' : e.equip ? 'equipment' : 'ploys'), `Nemesis of ${d.teams.find(x => x.key === e.own4).name}, ${e.rule}${e.note ? ' (' + e.note + ')' : ''}, ${say(e)}: ${r.ex}`);
    }
  },
});

/* null = the dice of the Nemesis are what its datacard says */
async function untouched(t, app, e, foe) {
  const s = new NemSituation(t, app, e, foe);
  await s.start();
  await s.aim();
  if (e.reroll) {
    const l = (await s.offered(e.role === 'att' ? 'a' : e.mode === 'shoot' ? 'd' : 'b')).filter(x => x[0].startsWith(e.rule));
    t.count();
    return l.length ? { ex: 're-roll offered: ' + l.map(x => x[0]).join(', ') } : null;
  }
  const m = await s.measure(30);
  return m.w === 30 || m.o === 30 ? null : { ex: m.ex };
}

/* ---------- activations, cards, missions ---------- */
/* game of two players with a Nemesis each: AoD against Plague Marines; x: {nm, tr, alg, wounds, to, opt} */
async function versus(s, x) {
  x = x || {};
  const d = s.t.data,
    alg = x.alg || 'IMPERIUM',
    own = teamOf(alg, PM);
  await s.run('start', { mode: 'nvs', nv: x.nst ? 'strat' : x.nm || 'no1', nst: x.nst, nra: x.nra || 0, teams: [own, PM], rosters: [few(d, own), few(d, PM, x.foes)], nem: [nemesis(d, alg, x.tr || ['Violent Demise']), nemesis(d, 'CHAOS', ['Violent Demise'])] }, x.to || 'fire', x.opt || {});
  s.n = await s.run('nem', 0);
  s.e = await s.run('nem', 1);
  if (x.wounds) await s.run('put', s.n, { w: x.wounds });
}
/* game against NPOs; x: {nm, npo: [keys], side, nem: Nemesis of the NPOs, mine: Nemesis of the player, role, to} */
async function against(s, x) {
  const d = s.t.data,
    npoKeys = x.npo || ['cadian', 'cadian', 'cadian'];
  await s.run('start', { mode: 'njo', nm: x.nm || 'jo1', nalg: x.side || d.npoSide[npoKeys[0]], nrole: x.role, teams: [AoD, ''], rosters: x.mine ? [few(d, AoD)] : undefined, nnpo: npoKeys.map((k, i) => ({ k, name: (x.names || [])[i] })), nem: [x.mine ? nemesis(d, 'IMPERIUM', ['Violent Demise']) : null, x.nem ? nemesis(d, d.npoSide[npoKeys[0]], ['Violent Demise']) : null], equip: x.equip }, x.to || 'fire', x.opt || {});
  s.n = await s.run('nem', 0);
  s.e = await s.run('nem', 1);
}
const cost = (l, k) => (l[k] ? (l[k][2] ? 'no' : l[k][1]) : 'no button');
/* the official activation cards of a mission: what a card does */
const CARDS = {
  jo1: c => (c <= 8 ? 'NPO' : c <= 10 ? 'pool' : 'Nemesis APL 3'),
  jo2: c => (c <= 8 ? 'NPO' : c === 9 ? 'markers, NPO' : c === 10 ? 'pool' : 'Nemesis APL 3'),
  jo3: c => (c <= 7 ? 'NPO' : c <= 9 ? 'pool' : c <= 11 ? 'Nemesis APL 2' : 'Nemesis APL 3'),
  jo4: c => (c <= 7 ? 'NPO' : c <= 9 ? 'pool' : c <= 11 ? 'Nemesis APL 2' : 'Nemesis APL 3'),
  amb: c => (c <= 4 ? 'Borewyrm' : c === 5 ? 'Rad-Maggot Outbreak' : c === 6 ? 'Energy Pulse' : c === 7 ? 'Ambull APL 2' : 'Ambull APL 3, two Fights'),
  arc2: c => (c <= 8 ? 'nothing' : c <= 11 ? 'Archivist APL 2' : 'Archivist APL 3'),
};
/* the tracker's words for a card */
function meaning(x) {
  const apl = (/APL of (\d)/.exec(x) || [])[1];
  if (/^Activate one NEMESIS NPO/.test(x)) return 'Nemesis APL ' + apl;
  if (/control 1 or more objective markers.*activate one non-NEMESIS NPO/.test(x)) return 'markers, NPO';
  if (/^Activate one non-NEMESIS NPO/.test(x)) return 'NPO';
  if (/^Add \d point/.test(x)) return 'pool';
  if (/Borewyrm Activation/.test(x)) return 'Borewyrm';
  if (/Ambull Activation/.test(x)) return 'Ambull APL ' + apl + (/two Fight/.test(x) ? ', two Fights' : '');
  if (/Archivist would activate/.test(x)) return 'Archivist APL ' + apl;
  return (/Rad-Maggot Outbreak|Energy Pulse/.exec(x) || [/^Skip/.test(x) ? 'nothing' : x])[0];
}
/* Fight and Shoot actions per activation: which of them the behaviour contains, and who can perform one of them twice */
const DOES = { Brawler: [1, 0], Marksman: [0, 1], Battler: [1, 1], Guardian: [1, 1] },
  TWICE = { Legionary: [2, 2], Intercessor: [2, 2], 'Brôkhyr Thunderkyn': [1, 2], Lychguard: [2, 1], Nob: [2, 2], Aberrant: [2, 1], 'Heavy, Brawler': [2, 1], 'Heavy, Marksman': [1, 2] };
const actions = (n, beh) => DOES[beh].map((x, i) => x * (TWICE[n] || [1, 1])[i]);
/* the player passes, now it is the turn of the NPOs in the Gambit step */
const pass = async s => {
  const x = await s.run('state');
  if (x.init !== 0) return;
  /* Outmanoeuvre: the gambit of the player in Turning Point 2 is required */
  await s.run('press', x.mission === 'jo2' && x.tp === 2 ? '#step [data-a="n:flank"]' : '#step [data-a=gb-pass]');
};
const STORIES = [
  /* ---------- the Nemesis of a player ---------- */
  ['activations', 'The Nemesis activates twice per Turning Point, the second time only after all other friendly operatives, never a third time', async s => {
    await versus(s);
    const can = async () => (await s.run('turn', 0), s.run('offers', s.n));
    s.ok(await can(), 'the first activation is not offered');
    await s.run('activate', s.n);
    await s.run('end');
    s.ok(!(await can()), 'the second activation is offered while other operatives are ready');
    await s.run('expend', 0, s.n);
    s.ok(await can(), 'the second activation is not offered after all others are expended');
    await s.run('activate', s.n);
    await s.run('end');
    s.ok(!(await can()), 'a third activation is offered');
    await s.nextTP();
    s.ok(await can(), 'not offered in the next Turning Point');
  }],
  ['points', 'A player cannot spend more than 5AP for the Nemesis per Turning Point in total', async s => {
    await versus(s);
    await s.run('activate', s.n);
    for (const a of ['rep', 'dash', 'sht']) await s.run('act', a);
    await s.run('end');
    await s.run('expend', 0, s.n);
    await s.run('activate', s.n);
    let l = await s.run('actions');
    s.is([cost(l, 'rep'), cost(l, 'fb')], [1, 2], 'cost of Reposition and Fall Back with 2AP left');
    await s.run('act', 'rep');
    l = await s.run('actions');
    s.is([cost(l, 'fgt'), cost(l, 'sht')], [1, 1], 'Fight and Shoot with 1AP left');
    await s.run('act', 'sht');
    l = await s.run('actions');
    s.is([cost(l, 'dash'), cost(l, 'fgt'), cost(l, 'sht')], ['no', 'no', 'no'], 'actions after 5AP');
  }],
  ['order', 'Towering Size: no Conceal order', async s => {
    await versus(s);
    await s.run('activate', s.n);
    s.ok((await s.run('can', 'Conceal')) !== '', 'a Conceal order can be given');
  }],
  ['bulky', 'Bulky: changes of the APL are ignored, the 5AP stay', async s => {
    await versus(s);
    await s.run('minus', s.n, 'stun');
    await s.run('activate', s.n);
    for (const a of ['rep', 'dash', 'sht', 'fgt']) await s.run('act', a);
    s.is(await s.run('state').then(x => x.act.ap), 4, 'AP spent');
    await s.run('end');
    await s.run('expend', 0, s.n);
    await s.run('activate', s.n);
    s.is(cost(await s.run('actions'), 'sht'), 1, 'the fifth AP after Stun');
  }],
  ['stun', 'Bulky: an attack with Stun does not lower the APL of a Nemesis; the tracker says nothing else', async s => {
    await versus(s);
    const hg = await s.run('idOf', 1, 'fight');
    const by = hg || (await s.run('state')).ops[1].find(o => o.tpl).id;
    await s.run('activate', by, 'Engage');
    await s.run('minus', s.n, 'stun');
    s.ok(!/APL/.test((await s.run('shown', s.n)).replace(/Ignore[^.]*APL[^.]*\./gi, '')), 'its card shows a changed APL: ' + (await s.run('shown', s.n)).slice(0, 160));
  }],
  ['livingmetal', 'Living Metal: D3+1 lost wounds regained in every Ready step', async s => {
    await versus(s, { alg: 'NECRON' });
    await s.run('go', 'endtp', 1, { skip: 1 });
    await s.run('put', s.n, { w: 20 });
    await s.run('go', 'ready', 2, { skip: 1 });
    s.ok((await s.run('asks')).some(x => /Living Metal/.test(x)), 'not offered in the Ready step');
    await s.run('d3', 2);
    s.is((await s.op(s.n)).w, 23, 'wounds after a D3 of 2');
    await s.run('go', 'endtp', 2, { skip: 1 });
    await s.run('put', s.n, { w: 49 });
    await s.run('go', 'ready', 3, { skip: 1 });
    await s.run('d3', 3);
    s.is((await s.op(s.n)).w, 50, 'not more than the starting wounds');
  }],
  ['move', 'Injured: Move 2" lower, except with Tenacious or Will of the Hive Mind (Implacable only covers weapons)', async s => {
    for (const [alg, tr, want] of [['IMPERIUM', 'Violent Demise', 4], ['IMPERIUM', 'Implacable', 4], ['IMPERIUM', 'Tenacious', 6], ['TYRANID', 'Violent Demise', 6]]) {
      await versus(s, { alg, tr: [tr], wounds: 20 });
      s.is((await s.op(s.n)).move, want, `Move of an injured Nemesis (${alg}, ${tr})`);
    }
  }],
  ['crushing', 'Crushing Impact: D3+3 damage to one enemy operative after a Charge', async s => {
    await versus(s, { tr: ['Crushing Impact'] });
    const foe = (await s.run('state')).ops[1].find(o => o.tpl);
    await s.run('activate', s.n);
    await s.run('act', 'rep');
    s.ok(!(await s.run('asksTarget', 'Crushing Impact')), 'asked after a Reposition');
    await s.run('end');
    await s.run('expend', 0, s.n);
    await s.run('activate', s.n);
    await s.run('act', 'chg');
    if (!(await s.run('asksTarget', 'Crushing Impact'))) return s.no('nothing is said about it after the Charge action');
    const own = (await s.run('state')).ops[0].map(o => o.id);
    s.is((await s.run('controls', '.', '#step')).filter(x => x.act === 'f:pend' && own.includes(x.id)).map(x => x.text), [], 'friendly operatives that can be chosen');
    await s.run('tapFor', 'f:pend', foe.id);
    await s.run('d3', 2);
    s.is((await s.op(foe.id)).w, foe.w - 5, 'wounds after a D3 of 2');
    s.is([await s.run('asksTarget', 'Crushing Impact'), await s.run('takeBack', 'Charge')], [false, false], 'asked again, Charge can be taken back');
  }],
  ['demise', 'Violent Demise: D6+1 damage to the other operatives within 3" when the Nemesis is incapacitated', async s => {
    await versus(s);
    await s.run('put', s.n, { w: 1 });
    const foe = (await s.run('state')).ops[1].find(o => o.tpl),
      gun = s.t.data.teams.find(x => x.key === PM).ops.find(o => o.k === foe.tpl).wp.find(w => w[1] === 'R')[0];
    await s.run('activate', foe.id, 'Engage');
    await s.run('act', 'sht');
    const r = await s.run('hit', { mode: 'shoot', att: foe.id, def: s.n, weapon: gun, a: [6, 6, 6, 6, 6, 6], d: [1, 1, 1, 1, 1, 1], c: { cover: 'none' } });
    s.ok(r.def.dead, 'not incapacitated');
    if (!/Violent Demise/.test((await s.run('text', '#step')) + (await s.run('state')).pend.join(' '))) return s.no('nothing is said about it');
    const mate = (await s.run('state')).ops[0].find(o => o.id !== s.n);
    for (const [o, v] of [[await s.op(foe.id), 6], [mate, 1]]) {
      await s.run('tapFor', 'f:pend', o.id);
      await s.run('d3', v);
      s.is((await s.op(o.id)).w, Math.max(0, o.w - v - 1), `wounds of ${o.name} after a D6 of ${v}`);
    }
    s.ok(!(await s.run('controls', '.', '#step')).some(x => x.act === 'f:pend' && x.id === s.n), 'the Nemesis itself can be chosen');
    await s.run('tap', 'Done');
    s.ok((await s.run('state')).pend.every(p => !/Violent/.test(p)), 'asked again');
  }],
  ['grenades', 'A Nemesis cannot use grenades from universal equipment, nor actions of equipment or faction rules', async s => {
    const d = s.t.data;
    await s.run('start', { mode: 'nvs', nv: 'no1', teams: [AoD, PM], rosters: [few(d, AoD), few(d, PM)], equip: [{ smoke: 1, frag: 1, breach: 1 }, {}], nem: [nemesis(d, 'IMPERIUM', ['Violent Demise']), nemesis(d, 'CHAOS', ['Violent Demise'])] }, 'fire', {});
    const n = await s.run('nem', 0);
    await s.run('activate', n);
    const l = Object.entries(await s.run('actions')).filter(([k, v]) => !v[2] && /grenade|charge|unique|barricade|resupply/i.test(k + v[0]) && !/^chg$/.test(k));
    s.is(l.map(x => x[1][0]), [], 'offered to the Nemesis');
  }],
  ['allegiance', 'A Nemesis always has the allegiance of its kill team, a NEMESIS NPO the one of the other NPOs', async s => {
    const d = s.t.data,
      is = async side => (await s.op(await s.run('nem', side))).allegiance;
    for (const [team, want] of Object.entries(KEYWORD).concat(Object.entries(OTHER).map(([a, k]) => [k, a]))) {
      const foe = team === PM ? AoD : PM,
        other = want === 'ORK' ? 'IMPERIUM' : 'ORK';
      await s.run('start', { mode: 'nvs', nv: 'no1', teams: [team, foe], rosters: [few(d, team), few(d, foe)], nem: [nemesis(d, other, ['Violent Demise']), nemesis(d, other, ['Violent Demise'])] }, 'fire', {});
      s.is([await is(0), await is(1)], [want, KEYWORD[foe]], `allegiance of the Nemesis of ${team}, and of ${foe}, when both were set to ${other}`);
    }
    await s.run('start', { mode: 'njo', nm: 'jo1', nalg: 'NECRON', teams: [AoD, ''], nnpo: [{ k: 'nwarrior' }], nem: [null, nemesis(d, 'ORK', ['Violent Demise'])] }, 'fire', {});
    s.is(await is(1), 'NECRON', 'allegiance of a NEMESIS NPO beside Necrons, when it was set to ORK');
  }],
  ['shielded', 'Shielded: the damage of one attack dice is ignored, once per battle; a symbol beside the health bar shows that it is used up', async s => {
    const d = s.t.data;
    for (const npo of [0, 1]) {
      if (npo) await s.run('start', { mode: 'njo', nm: 'jo1', nalg: 'CHAOS', teams: [AoD, ''], rosters: [few(d, AoD, ['iw'])], nnpo: [{ k: 'cultist' }], nem: [null, nemesis(d, 'CHAOS', ['Shielded'])] }, 'fire', {});
      else await versus(s, { tr: ['Shielded'], foes: ['bomb'] });
      const id = await s.run('nem', npo),
        what = npo ? 'NEMESIS NPO' : 'Nemesis of a player',
        foe = (await s.run('state')).ops[1 - npo].find(o => o.tpl === (npo ? 'iw' : 'bomb')).id,
        shot = async on => {
          await s.run('aim', { mode: 'shoot', att: foe, def: id, weapon: npo ? 'Bolt rifle' : 'Boltgun', c: { cover: 'none' } });
          const box = (await s.run('controls', 'Shielded')).length;
          if (on && box) await s.run('field', 'opt.1.shd', true);
          const x = await s.run('shotNow', { a: [4, 4, 4, 4], d: [1, 1, 1, 1] });
          await s.run('apply');
          return [!!box, x.dmg];
        };
      s.is(await shot(0), [true, 12], `${what}, four hits with 3 damage each, not used: offered, damage`);
      s.ok(!/Shielded used/.test(await s.run('bar', id)), `${what}: marked as used although it was not`);
      s.is(await shot(1), [true, 9], `${what}, four hits, used: offered, damage`);
      s.ok(/Shielded used/.test(await s.run('bar', id)), `${what}: nothing beside the health bar shows that it is used up`);
      s.is(await shot(1), [false, 12], `${what}, four hits, a second time: offered, damage`);
      await s.nextTP();
      s.is(await shot(1), [false, 12], `${what}, four hits, in the next Turning Point: offered, damage`);
    }
  }],
  ['warscythe', 'A Lychguard with a warscythe has no shield: Piercing 1 works as usual, and the tracker remembers it', async s => {
    await against(s, { npo: ['lychguard', 'lychguard'] });
    const [id, other] = (await s.run('state')).ops[1].map(o => o.id),
      foe = await s.run('idOf', 0, 'cap'),
      dice = async def => (await s.run('aim', { mode: 'shoot', att: foe, def, weapon: 'Plasma pistol (standard)', c: { cover: 'none' } }), (await s.run('shotNow', { a: [4, 4, 4, 4], d: [1, 1, 1] })).dice);
    s.is(await dice(id), 3, 'defence dice with a shield');
    await s.run('field', 'opt.1.wsc', true);
    await s.run('clear');
    s.is([await dice(other), await dice(id)], [3, 2], 'defence dice of another Lychguard, then of the one with a warscythe');
  }],
  ['ploys', 'Ploys of the kill team are not offered in an attack with a Nemesis, and nobody can use ploys for NPOs', async s => {
    const d = s.t.data,
      seen = async (n, side) => {
        const l = [];
        for (let i = 0; i < 12; i++) {
          l.push(...(await s.run('reactions')).filter(x => x[0] === side).map(x => x[1]));
          if (!(await s.run('next'))) break;
        }
        s.is(l, [], `${n}: ploys offered to player ${side + 1}`);
      };
    /* against the Nemesis and by the Nemesis of the Angels of Death (Transhuman Physiology, Shock Assault), the Plague Marines cannot use theirs either */
    await versus(s, { foes: ['bomb'] });
    const foe = (await s.run('state')).ops[1].find(o => o.tpl === 'bomb').id;
    await s.run('cp', [9, 9]);
    await s.run('activate', foe, 'Engage');
    await s.run('act', 'sht', 1);
    await s.run('dice', [6, 5, 4, 3, 4, 4, 1]);
    await s.run('pickTarget', s.n);
    await seen('the Nemesis is shot at', 0);
    await s.run('end');
    await s.run('activate', s.n);
    await s.run('act', 'chg');
    await s.run('act', 'fgt', 1);
    await s.run('dice', [6, 5, 4, 3, 1, 1, 1, 1, 1]);
    await s.run('pickTarget', foe);
    await seen('the Nemesis fights', 0);
  }],
  ['selection', 'Setup: number of weapons and traits by size, number of other operatives', async s => {
    const d = s.t.data,
      set = x => s.run('setup', { mode: 'nvs', nv: 'no1', teams: [AoD, PM], rosters: [x.ops || few(d, AoD), few(d, PM)], nem: [Object.assign(nemesis(d, 'IMPERIUM', x.tr || ['Violent Demise'], x.wp), x.sz ? { sz: x.sz } : {}), nemesis(d, 'CHAOS', ['Violent Demise'])] });
    s.is(await set({}), '', 'two weapons and one trait');
    s.ok(await set({ wp: [GUN, FIST, 'Heavy bolter'] }), 'three weapons for a medium Nemesis are accepted');
    s.ok(await set({ wp: ['Lascannon', 'Heavy rail rifle'] }), 'weapons for three selections are accepted for a medium Nemesis');
    s.is(await set({ wp: [GUN, 'Close combat weapon'], tr: ['Tough', 'Fury'] }), '', 'one selection saved, two traits');
    s.ok(await set({ tr: ['Tough', 'Fury'] }), 'two traits with two weapons are accepted');
    s.ok(await set({ tr: [] }), 'no trait is accepted');
    s.ok(await set({ ops: few(d, AoD).concat('es', 'hig') }), 'too many other operatives are accepted');
  }],

  ['weapons', 'Twinned weapon: one other ranged weapon has Ceaseless, a burst cannon 1 more Atk instead; Paired weapon: one other melee weapon has 1 more Atk; the third weapon stays as it is', async s => {
    const d = s.t.data,
      key = n => d.nemWeaponKeys[n],
      show = w => [w[0].replace(/^(Twinned|Paired) /, ''), ...w.slice(2, 6), String(w[6]).split(', ').filter(Boolean).sort().join(', ')].join(' ');
    for (const [list, mod, on, change] of [
      [[GUN, 'Burst cannon', 'Twinned weapon'], 'twinned', GUN, w => (w[6] = (w[6] ? w[6] + ', ' : '') + 'Ceaseless')],
      [[GUN, 'Burst cannon', 'Twinned weapon'], 'twinned', 'Burst cannon', w => w[2]++],
      [[FIST, 'Chain weapon', 'Paired weapon'], 'paired', FIST, w => w[2]++],
      [[FIST, 'Chain weapon', 'Paired weapon'], 'paired', 'Chain weapon', w => w[2]++],
    ]) {
      const nem = Object.assign(nemesis(d, 'IMPERIUM', ['Violent Demise'], list), { sz: 'L', mod: { [mod]: key(on) } }),
        want = list.slice(0, 2).map(n => s.t.official.npo.weapons.find(w => w[0] === n).slice(0, 7));
      change(want.find(w => w[0] === on));
      await s.run('start', { mode: 'nvs', nv: 'no1', teams: [AoD, PM], rosters: [few(d, AoD).slice(0, 2), few(d, PM)], nem: [nem, nemesis(d, 'CHAOS', ['Violent Demise'])] }, 'fire', {});
      s.is((await s.run('weaponsOf', await s.run('nem', 0))).map(show).sort(), want.map(show).sort(), `${list[2]} for the ${on}`);
    }
  }],

  /* ---------- NPOs, activation cards ---------- */
  ['cards', 'NPO activation cards of every mission: each card once, what it does, reshuffled when the deck is empty', async s => {
    for (const m of s.t.data.nemMissions) {
      const third = m.k === 'amb1' || m.k === 'amb2' ? 'amb' : m.k === 'arc2' ? 'arc2' : '',
        want = CARDS[third || m.k],
        who = third ? 2 : 1,
        n = third === 'amb' ? 8 : 13;
      if (m.set === 'no') continue;
      if (!s.t.check(want, 'suite.cards', `the activation cards of ${m.n} are missing in CARDS (parts/nemesis.cjs)`)) continue;
      if (m.mode === 'njo') await against(s, { nm: m.k, nem: m.set === 'jo' });
      else await s.run('start', { mode: 'nvs', nv: m.k, teams: [AoD, PM] }, 'fire', {});
      if (third === 'amb') for (const k of ['ambull', 'borewyrm']) await s.run('arrive', k);
      if (third === 'arc2') await s.run('arrive', 'archivist');
      const seen = [];
      for (let i = 0; i < n; i++) {
        const c = await s.run('draw', who);
        seen.push(c.card);
        s.is(meaning(c.text), want(c.card), `${m.n}, card ${c.card}`);
      }
      s.is(seen.slice().sort((a, b) => a - b), Array.from({ length: n }, (_, i) => i + 1), `${m.n}: the first ${n} cards`);
      s.ok((await s.run('draw', who)).card, `${m.n}: no card after the deck is empty`);
    }
  }],
  ['shuffle', 'The deck is complete again in every Ready step', async s => {
    await against(s, {});
    await s.run('draw', 1);
    await s.run('draw', 1);
    s.is((await s.run('mission')).deck.main, [11, 2], 'deck after two cards');
    await s.run('go', 'gambit', 2, { skip: 1 });
    s.is((await s.run('mission')).deck.main, [13, 0], 'deck in the next Turning Point');
  }],
  ['nemesisnpo', 'NEMESIS NPO: activated by its cards with their APL, at most twice per Turning Point, Engage order', async s => {
    await against(s, { nm: 'jo4', nem: 1, npo: ['cadian', 'cadian'] });
    const pool = (await s.run('mission')).pool;
    await s.run('stack', 1, [10, 12, 13, 11]);
    let c = await s.run('draw', 1);
    s.is(c.offers, [[s.e, 2]], 'offered with card 10');
    let x = await s.run('byCard', s.e);
    s.is(x.ops[1].find(o => o.id === s.e).order, 'Engage', 'order');
    s.is(x.act.id, s.e, 'active operative');
    let l = await s.run('actions'),
      n = 0;
    for (const k of ['chg', 'fgt', 'dash', 'sht', 'rep']) if (cost(l, k) === 1) {
      await s.run('act', k);
      n++;
      l = await s.run('actions');
    }
    s.is(n, 2, 'number of 1AP actions with APL 2');
    await s.run('end');
    c = await s.run('draw', 1);
    s.is(c.offers, [[s.e, 3]], 'offered with card 12');
    await s.run('byCard', s.e);
    await s.run('end');
    c = await s.run('draw', 1);
    s.is([c.offers, (await s.run('mission')).pool - pool], [[], 1], 'third activation with card 13: none, 1 point for the pool instead');
    c = await s.run('draw', 1);
    s.is([c.offers, (await s.run('mission')).pool - pool], [[], 1], 'third activation with card 11: none, no point');
  }],
  ['npo.names', 'NPOs of one kind can be told apart, and a name of your own is kept', async s => {
    await against(s, { names: ['', '', 'Old Rex'] });
    const l = (await s.run('state')).ops[1].map(o => o.name);
    s.is([new Set(l).size, l[2]], [l.length, 'Old Rex'], 'different names, name of the third one');
  }],
  ['npo.phase', 'NPOs do not counteract; when they are all expended, cards are still drawn until the players are done', async s => {
    await against(s, {});
    await s.run('expend', 1);
    await s.run('stack', 1, [1, 9]);
    let c = await s.run('draw', 1);
    s.is(c.offers, [], 'NPOs offered although all are expended');
    const pool = (await s.run('mission')).pool;
    c = await s.run('draw', 1);
    s.is((await s.run('mission')).pool, pool + 1, 'pool after card 9');
    s.ok(!(await s.run('text', '#step')).includes('Counteraction'), 'NPOs counteract');
  }],
  ['npo.initiative', 'Joint Ops: the players have the initiative in TP 1; later NPOs that win the roll-off take it; NPOs have no CP', async s => {
    await against(s, { to: 'init' });
    s.is([(await s.run('state')).init, await s.run('why')], [0, ''], 'TP 1: initiative, reason why the step cannot be left');
    await against(s, { to: 'gambit' });
    let x = await s.run('state');
    s.is([x.init, x.cp], [0, [3, 0]], 'TP 1: initiative and CP');
    await s.run('go', 'gambit', 2, { skip: 1, winner: 1 });
    x = await s.run('state');
    s.is([x.init, x.cp], [1, [5, 0]], 'TP 2 after the NPOs won: initiative and CP');
  }],
  ['npo.points', 'Starting points of the NPOs by mission and size of their Nemesis', async s => {
    const d = s.t.data,
      P = s.t.official.core.nemesis.npoPoints;
    for (const m of d.nemMissions.filter(m => m.set === 'jo')) for (const [i, sz] of ['', 'S', 'M', 'L'].entries()) {
      const max = P[m.n][i],
        nem = sz ? Object.assign(nemesis(d, 'IMPERIUM', ['Violent Demise'], sz === 'L' ? [GUN, FIST, 'Heavy bolter'] : undefined), { sz }) : null,
        set = n => s.run('setup', { mode: 'njo', nm: m.k, nalg: 'IMPERIUM', teams: [AoD, ''], nnpo: Array.from({ length: n }, () => ({ k: 'cadian' })), nem: [null, nem] });
      s.is([await set(max), !!(await set(max + 1))], ['', true], `${m.n}, NEMESIS NPO ${sz || 'none'}: ${max} points accepted, more refused`);
    }
  }],
  ['npo.gambit', 'NPO reinforcements: from TP 2 D3 points (Ambush: 1, or D3 after Coordinate Extraction), the new NPO is ready with a Conceal order', async s => {
    for (const m of s.t.data.nemMissions.filter(m => m.set === 'jo')) {
      await against(s, { nm: m.k, to: 'gambit' });
      await pass(s);
      s.is(await s.run('asks'), [], `${m.n}, TP 1: points for the pool`);
      await s.run('go', 'gambit', 2, { skip: 1 });
      await pass(s);
      const before = (await s.run('mission')).pool;
      if (m.k === 'jo3') {
        s.is((await s.run('can', '+1 point')), '', 'Ambush: 1 point');
        await s.run('tap', '+1 point');
      } else await s.run('d3', 3);
      s.is((await s.run('mission')).pool - before, m.k === 'jo3' ? 1 : 3, `${m.n}: points added`);
      await s.run('pool', 2);
      const id = await s.run('reinforce', 'intercessor').catch(() => null);
      s.is(id, null, 'an Intercessor for 3 points with 2 points in the pool');
      const o = await s.op(await s.run('reinforce', 'sister'));
      s.is([o.ready, o.order, (await s.run('mission')).pool], [true, 'Conceal', 0], 'Battle Sister: ready, order, points left');
    }
  }],
  ['npo.twice', 'NPOs: two Fight or two Shoot actions only for those that have the rule (Aberrant, Astartes, Lychguard, Nobz), all other actions once', async s => {
    const d = s.t.data;
    for (const c of d.npo.filter(c => !c.fixed)) {
      const want = actions(c.n, s.t.official.npo.cards.find(o => D.norm(o.n) === D.norm(c.n)).beh),
        got = [];
      for (const k of ['fgt', 'sht']) {
        await against(s, { npo: [c.k], side: d.npoSide[c.k] });
        await s.run('stack', 1, [1]);
        const o = (await s.run('draw', 1)).offers[0];
        if (!o) {
          s.no(`${c.n} cannot be activated`);
          break;
        }
        await s.run('byCard', o[0], 'Engage');
        let n = 0;
        while (n < 4 && ['no', 'no button'].indexOf(cost(await s.run('actions'), k)) < 0) {
          await s.run('act', k);
          n++;
        }
        got.push(n);
      }
      const has = c.wp.map(w => w[1]);
      s.is(got.map((n, i) => (has.includes('MR'[i]) ? n : '-')), want.map((n, i) => (has.includes('MR'[i]) ? n : '-')), `${c.n}: Fight, Shoot actions`);
    }
  }],
  ['npo.brokhyr', 'Brôkhyr Thunderkyn: the second Shoot action costs 1 additional AP', async s => {
    await against(s, { npo: ['thunderkyn'] });
    await s.run('stack', 1, [1]);
    await s.run('byCard', (await s.run('draw', 1)).offers[0][0], 'Engage');
    await s.run('act', 'sht');
    s.is(cost(await s.run('actions'), 'sht'), 2, 'AP of the second Shoot action');
  }],
  ['npo.legionary', 'Legionary: two Shoot actions only with a bolt pistol or boltgun', async s => {
    await against(s, { npo: ['legionary'] });
    await s.run('stack', 1, [1]);
    const id = (await s.run('draw', 1)).offers[0][0];
    await s.run('byCard', id, 'Engage');
    await s.run('act', 'sht');
    await s.run('act', 'sht');
    const l = await s.run('aim', { mode: 'shoot', att: id, def: (await s.run('state')).ops[0][0].id });
    s.is(l.filter(w => !w[1]).map(w => w[0]).filter(n => !/bolt ?(pistol|gun)/i.test(n)), [], 'weapons offered for the second Shoot action beside bolt weapons');
    /* after another weapon there is no second Shoot action */
    await against(s, { npo: ['legionary'] });
    await s.run('stack', 1, [1]);
    const other = (await s.run('draw', 1)).offers[0][0];
    await s.run('byCard', other, 'Engage');
    await s.run('act', 'sht');
    await s.run('aim', { mode: 'shoot', att: other, def: (await s.run('state')).ops[0][0].id, weapon: 'Meltagun*' });
    s.ok((await s.run('actions')).sht[2], 'a second Shoot action after one with the meltagun');
    await against(s, { npo: ['intercessor'] });
    await s.run('stack', 1, [1]);
    await s.run('byCard', (await s.run('draw', 1)).offers[0][0], 'Engage');
    await s.run('act', 'sht');
    s.is(cost(await s.run('actions'), 'sht'), 1, 'AP of the second Shoot action of an Intercessor');
  }],
  ['smoke', 'Smoke Grenade in games against NPOs: their activations count for its end, counteracting does not', async s => {
    await against(s, { equip: [{ smoke: 1 }] });
    const id = (await s.run('state')).ops[0][0].id,
      left = async () => (await s.run('state')).smoke.map(x => x.left);
    await s.run('activate', id, 'Engage');
    await s.run('act', 'unique:Smoke Grenade');
    await s.run('end');
    await s.nextTP();
    await s.run('press', '#step [data-a=smk][data-v="3"]');
    await s.run('stack', 1, [1]);
    await s.run('byCard', (await s.run('draw', 1)).offers[0][0], 'Engage');
    await s.run('end');
    s.is(await left(), [2], 'activations left after one of an NPO');
    await s.run('put', id, { order: 'Engage' });
    s.ok(await s.run('counter', id), 'the operative cannot counteract');
    await s.run('end');
    s.is(await left(), [2], 'activations left after counteracting');
  }],
  ['npo.limited', 'Limited x of an NPO: the uses of its weapon are counted', async s => {
    await against(s, { npo: ['acolyte'] });
    await s.run('stack', 1, [1]);
    const id = (await s.run('draw', 1)).offers[0][0],
      def = (await s.run('state')).ops[0][0].id,
      free = async () => (await s.run('aim', { mode: 'shoot', att: id, def })).filter(w => /Demolition/.test(w[0]) && !w[1]).length;
    await s.run('byCard', id, 'Engage');
    s.is(await free(), 1, 'offered at first');
    await s.run('hit', { mode: 'shoot', att: id, def, weapon: 'Demolition charge', a: [1, 1, 1, 1], d: [1, 1, 1], c: { cover: 'none' } });
    s.is(await free(), 0, 'offered after its only use');
  }],
  ['npo.shield', 'Shield of the Lychguard: one block can block two successes', async s => {
    await against(s, { npo: ['lychguard'] });
    const st = await s.run('state'),
      id = st.ops[1][0].id,
      gentle = o => (s.t.data.teams.find(x => x.key === AoD).ops.find(y => y.k === o.tpl).wp.find(y => y[1] === 'M' && !/Brutal/.test(y[6])) || [])[0], // Brutal cannot be blocked with normal successes
      foe = st.ops[0].find(gentle),
      w = s.t.official.npo.cards.find(c => c.n === 'Lychguard').wp.find(y => /shield/i.test(y[0]));
    await s.run('aim', { mode: 'fight', att: id, def: foe.id });
    await s.run('arm', 1, gentle(foe));
    const n = (await s.run('weapons', 0)).find(y => same(y[0], w[0]));
    await s.run('arm', 0, n[0]);
    await s.run('openFight', { a: [4, 4, 1, 1, 1, 1], b: [4, 4, 4, 1, 1, 1] });
    const before = (await s.run('fightLook')).tok[1],
      after = (await s.run('fightDo', 'n', 'n')).tok[1];
    s.is(before[1] - after[1], 2, 'successes blocked with one dice');
  }],
  ['ambull', 'Ambull (Rad-Maggot Symbiosis): APL+1 wounds regained on activation; card 8: two Fight actions', async s => {
    await s.run('start', { mode: 'nvs', nv: 'amb2', teams: [AoD, PM] }, 'fire', {});
    const id = await s.run('arrive', 'ambull');
    await s.run('put', id, { w: 10 });
    await s.run('stack', 2, [7, 8]);
    s.is((await s.run('draw', 2)).offers, [[id, 2]], 'offered with card 7');
    await s.run('byCard', id);
    s.is((await s.op(id)).w, 13, 'wounds after the activation with APL 2');
    await s.run('act', 'fgt');
    s.is(cost(await s.run('actions'), 'fgt'), 'no', 'a second Fight action with card 7');
    await s.run('end');
    await s.run('draw', 2);
    await s.run('byCard', id);
    s.is((await s.op(id)).w, 17, 'wounds after the activation with APL 3');
    await s.run('act', 'fgt');
    s.is(cost(await s.run('actions'), 'fgt'), 1, 'a second Fight action with card 8');
  }],

  ['third.attack', 'Ambull, Borewyrms and Archivist: both players are their enemies and can attack them; whoever controls the Archivist is not his enemy and pays for his Command Re-roll', async s => {
    const sides = async () => {
        const { ops } = await s.run('state');
        return [...new Set((await s.run('aims')).map(id => ops.findIndex(l => l.some(o => o.id === id))))].sort();
      },
      shoot = async (id, foe) => {
        await s.run('act', 'sht', 1);
        const l = await sides(),
          w = (await s.op(foe)).w;
        await s.run('dice', [6, 6, 6, 6, 6, 6, 1, 1, 1, 1, 1, 1]);
        await s.run('guidedShot', foe);
        await s.run('dice', []);
        s.ok((await s.op(foe)).w < w, `${(await s.op(id)).name} shoots at ${(await s.op(foe)).name} with four 6s: no damage`);
        return l;
      };
    await s.run('start', { mode: 'nvs', nv: 'amb2', teams: [AoD, PM] }, 'fire', {});
    const id = await s.run('arrive', 'ambull'),
      [a, b] = (await s.run('state')).ops.map(l => l[0].id);
    await s.run('stack', 2, [8]);
    await s.run('draw', 2);
    await s.run('byCard', id);
    await s.run('act', 'fgt', 1);
    s.is(await sides(), [0, 1], 'sides of the targets offered to the Ambull');
    for (const [me, l] of [[a, [1, 2]], [b, [0, 2]]]) {
      await s.run('end');
      await s.run('activate', me, 'Engage');
      s.is(await shoot(me, id), l, `sides of the targets offered to ${(await s.op(me)).name}`);
    }
    await s.run('start', { mode: 'nvs', nv: 'arc2', teams: [AoD, PM] }, 'fire', {});
    const arc = await s.run('arrive', 'archivist');
    for (const [who, l] of [[-1, [0, 1]], [0, [1]], [1, [0]]]) {
      await s.run('cp', [3, 3]);
      await s.run('outcome', { points: [1, 1] });
      await s.run('stack', 2, [13]);
      await s.run('draw', 2);
      await s.run('bid', who, 'Engage');
      const what = who < 0 ? 'the Archivist as an NPO' : `the Archivist controlled by player ${who + 1}`,
        foe = (await s.run('state')).ops[l[0]].find(o => !o.dead).id;
      s.is(await shoot(arc, foe), l, `sides of the targets offered to ${what}`);
      await s.run('aim', { mode: 'shoot', att: arc, def: foe, c: { cover: 'none' } });
      await s.run('shotNow', { a: [1, 1, 1, 1, 1, 1], d: [1, 1, 1] });
      s.is((await s.run('rerolls', 'a')).filter(x => /Command/.test(x)).length, who < 0 ? 0 : 1, `Command Re-roll for ${what}`);
      if (who >= 0) {
        s.is(await s.run('rerollSet', 'a', [0], 'Command Re-roll'), '', `Command Re-roll for ${what}`);
        s.is((await s.run('state')).cp, [0, 1].map(i => (i === who ? 2 : 3)), `CP after a Command Re-roll for ${what}`);
      }
      await s.run('clear');
      await s.run('end');
      await s.nextTP();
    }
  }],
  ['foe.declamation', 'Commanding Declamation also stops NPOs and Nemeses: D6 higher than the APL of the NPO, or than the Control stat of the Nemesis', async s => {
    const d = s.t.data;
    await s.run('start', { mode: 'njo', nm: 'jo1', nalg: 'CHAOS', teams: [SA, ''], nnpo: [{ k: 'legionary' }], nem: [null, nemesis(d, 'CHAOS', ['Violent Demise'])] }, 'fire', {});
    const roll = async (n, re, what) => {
      await s.run('dice', [n]);
      await s.run('tap', 'Roll Commanding Declamation');
      s.ok(re.test(await s.run('text', '#step')), what);
    };
    await s.run('stack', 1, [1, 12]);
    await s.run('byCard', (await s.run('draw', 1)).offers[0][0], 'Engage');
    await roll(3, /no effect/, 'a 3 against APL 3 works');
    await s.run('end');
    await s.run('byCard', (await s.run('draw', 1)).offers[0][0]);
    await roll(5, /no effect/, 'a 5 against Control 5 works');
    await roll(6, /cannot perform/, 'a 6 against Control 5 does not work');
  }],

  /* ---------- missions ---------- */
  ['mission.actions', 'Mission actions: 1AP, not in TP 1, not by a Nemesis; Fracture Defences: only the Advancing player', async s => {
    for (const m of s.t.data.nemMissions.filter(m => !['jo2', 'jo4', 'no2', 'arc2'].includes(m.k))) {
      const start = () => (m.mode === 'njo' ? against(s, { nm: m.k, mine: m.set === 'jo' }) : m.set === 'no' ? versus(s, { nm: m.k }) : s.run('start', { mode: 'nvs', nv: m.k, teams: [AoD, PM] }, 'fire', {}));
      await start();
      const mine = (await s.run('state')).ops[0].find(o => o.tpl).id,
        look = async id => (await s.run('activate', id), cost(await s.run('actions'), 'mis'));
      s.is(await look(mine), 'no', `${m.n}, TP 1`);
      await s.nextTP();
      s.is(await look(mine), 1, `${m.n}, TP 2`);
      if (m.set !== 'amb') s.is(await look(await s.run('nem', 0)), 'no button', `${m.n}, Nemesis`);
      if (m.k === 'no4') s.is(await look((await s.run('state')).ops[1].find(o => o.tpl).id), 'no button', `${m.n}, Holding player`);
    }
  }],
  ['mission.vp', 'Sabotage Nexus 1VP each, a Sabotage point for the third one; Siphon Power 1VP each, at most 2 per Turning Point; Eliminate Assets 1VP each', async s => {
    const go = async (id, n) => {
      for (const o of (await s.run('state')).ops[0].filter(o => o.tpl).slice(0, n)) {
        await s.run('activate', o.id);
        await s.run('act', 'mis');
        await s.run('end');
      }
      return s.run('mission');
    };
    await against(s, { nm: 'jo1' });
    await s.nextTP();
    let m = await go('jo1', 2);
    s.is([m.vp[0][1], m.sabotage], [2, 0], 'Erosion of Power, twice: VP and Sabotage points');
    await s.nextTP();
    m = await go('jo1', 3);
    s.is([m.vp[0][2], m.sabotage], [3, 1], 'Erosion of Power, three times: VP and Sabotage points');
    await s.run('start', { mode: 'nvs', nv: 'amb2', teams: [AoD, PM] }, 'fire', {});
    await s.nextTP();
    m = await go('amb2', 3);
    s.is(m.vp[0][1], 2, 'Decaying Generatorium, three times: VP');
    await against(s, { nm: 'amb1' });
    await s.nextTP();
    m = await go('amb1', 2);
    s.is(m.vp[0][1], 2, 'The Hidden Enemy, twice: VP');
  }],
  ['mission.long', 'The Hidden Enemy ends when nobody is left, not after a certain Turning Point: VP are counted in every one', async s => {
    await against(s, { nm: 'amb1' });
    await s.run('go', 'fire', 10, { skip: 1 });
    await s.run('activate', (await s.run('state')).ops[0].find(o => o.tpl).id);
    await s.run('act', 'mis');
    s.is((await s.run('state')).vp[0], 1, 'VP after the first objective marker was removed in Turning Point 10');
  }],
  ['mission.strategies', 'Nemesis Ops: the strategies of both players decide the mission and who is the Advancing, Holding or Manoeuvring player', async s => {
    const name = ['', 'Advancing', 'Holding', 'Manoeuvring'],
      mission = { 12: 'no4', 13: 'no3', 23: 'no2' }; // two equal strategies: Territorial Gains, without roles
    for (const a of [1, 2, 3])
      for (const b of [1, 2, 3]) {
        await versus(s, { nst: [a, b], to: 'pre-setup' });
        const x = await s.run('state');
        s.is([x.mission, x.roles || null], a === b ? ['no1', null] : [mission[[a, b].sort().join('')], [name[a], name[b]]], `strategies ${name[a]} and ${name[b]}: mission, roles`);
      }
    /* the mission selected directly: one player is the first of its two roles */
    for (const [nm, roles] of [['no2', ['Holding', 'Manoeuvring']], ['no3', ['Advancing', 'Manoeuvring']], ['no4', ['Advancing', 'Holding']]])
      for (const nra of [0, 1]) {
        await versus(s, { nm, nra, to: 'pre-setup' });
        s.is((await s.run('state')).roles, nra ? roles.slice().reverse() : roles, `${nm} selected directly, player ${nra + 1} is the ${roles[0]} player: roles`);
      }
  }],
  ['mission.first', 'Fracture Defences: the Advancing player has the initiative before the battle', async s => {
    for (const nra of [0, 1]) {
      await versus(s, { nm: 'no4', nra, to: 'pre-deploy' });
      s.is((await s.run('state')).first, nra, `player ${nra + 1} advances: initiative in the setup`);
    }
  }],
  ['mission.secure', 'Territorial Gains, Counterassault: Secure marks one objective marker; another choice moves it, a second tap takes it back', async s => {
    for (const nm of ['no1', 'no3']) {
      await versus(s, { nm });
      await s.nextTP();
      await s.run('activate', (await s.run('state')).ops[0].find(o => o.tpl).id);
      await s.run('act', 'mis');
      for (const [i, want] of [[0, [[0, 'sec', 0]]], [1, [[1, 'sec', 0]]], [1, []]]) {
        await s.run('press', `#step [data-a="n:sec"][data-i="${i}"]`);
        s.is((await s.run('state')).marks, want, `${nm}, after a tap on objective ${i + 1}: markers that are secured`);
      }
    }
  }],
  ['mission.besieged', 'Besieged: from Turning Point 4 the Advancing player rolls a D6, on a 3+ another Turning Point follows', async s => {
    for (const v of [2, 3]) {
      await versus(s, { nm: 'no4', to: 'endtp', opt: { skip: 1 } });
      s.is(await s.run('can', 'Roll D6'), null, 'button in Turning Point 1');
      await s.run('go', 'endtp', 4, { skip: 1 });
      await s.run('dice', [v]);
      await s.run('tap', 'Roll D6');
      s.ok((v < 3 ? /the battle ends/ : /another TP/).test(JSON.stringify((await s.run('state')).log[0])), `after a ${v}: the log says something else`);
      await s.run('press', '#step [data-a=next]');
      const x = await s.run('state');
      s.is([x.tp, x.step === 'end'], v < 3 ? [4, true] : [5, false], `after a ${v}: Turning Point, battle over`);
    }
  }],
  ['mission.sickening', 'Sickening Emissions: no re-rolls for an operative with an objective marker within its control range, only in Decaying Generatorium', async s => {
    const box = 'objective marker within its control range';
    for (const nm of ['amb1', 'amb2']) {
      if (nm === 'amb1') await against(s, { nm, npo: ['cadian'] });
      else await s.run('start', { mode: 'nvs', nv: nm, teams: [AoD, PM] }, 'fire', {});
      const [a, b] = (await s.run('state')).ops.map(l => l[0].id);
      await s.run('aim', { mode: 'shoot', att: a, def: b, c: { cover: 'none' } });
      s.is(!!(await s.run('controls', box)).length, nm === 'amb2', `${nm}: a control for it`);
      if (nm === 'amb1') continue;
      await s.run('cp', [3, 3]);
      const dice = { a: [1, 1, 1, 1, 1, 1], d: [1, 1, 1] },
        n = async () => [(await s.run('rerolls', 'a')).length > 0, (await s.run('rerolls', 'd')).length > 0];
      await s.run('shotNow', dice);
      s.is(await n(), [true, true], 'Command Re-roll offered for both players');
      await s.run('field', 'cond.sickA', true);
      await s.run('shotNow', dice);
      s.is(await n(), [false, true], 'offered when the attacker is near a marker');
      await s.run('field', 'cond.sickA', false);
      await s.run('field', 'cond.sickD', true);
      await s.run('shotNow', dice);
      s.is(await n(), [true, false], 'offered when the target is near a marker');
    }
  }],
  ['mission.place', 'Strongpoint Assault: NPO reinforcements arrive in the Base area when they defend, in the Offence drop zone when they attack', async s => {
    for (const [role, re] of [['off', /are the Defence.*Base area/], ['def', /are the Offence.*Offence drop zone/]]) {
      await against(s, { nm: 'jo4', role });
      await s.run('go', 'gambit', 2, { skip: 1 });
      if ((await s.run('gambit')).turn === 0) await s.run('tap', 'Pass');
      await s.run('d3', 3).catch(() => {});
      s.ok(re.test(await s.run('text', '#step', 1)), `role of the player "${role}": the text says something else`);
    }
  }],
  ['mission.sabotage', 'A Sabotage point discards a card: the NPO activation is skipped', async s => {
    await against(s, { nm: 'jo1' });
    await s.nextTP();
    for (const o of (await s.run('state')).ops[0].slice(0, 3)) {
      await s.run('activate', o.id);
      await s.run('act', 'mis');
      await s.run('end');
    }
    await s.run('stack', 1, [9]);
    const pool = (await s.run('mission')).pool;
    await s.run('draw', 1);
    s.is(await s.run('can', 'Spend sabotage point'), '', 'button for the Sabotage point');
    await s.run('tap', 'Spend sabotage point');
    const m = await s.run('mission');
    s.is([m.pool, m.sabotage], [pool, 0], 'pool unchanged, Sabotage points left');
  }],
  ['mission.extraction', 'Ambush: Coordinate Extraction once per battle, random escape edge, then 2 points per card and D3 per gambit', async s => {
    await against(s, { nm: 'jo3' });
    await s.nextTP();
    const l = (await s.run('state')).ops[0];
    await s.run('activate', l[0].id);
    await s.run('act', 'mis');
    s.ok(/edge/.test((await s.run('mission')).edge), 'no escape edge');
    await s.run('end');
    await s.run('activate', l[1].id);
    s.is(cost(await s.run('actions'), 'mis'), 'no', 'a second time');
    await s.run('end');
    await s.run('stack', 1, [8]);
    const pool = (await s.run('mission')).pool;
    await s.run('draw', 1);
    s.is((await s.run('mission')).pool, pool + 2, 'pool after card 8');
    await s.run('go', 'gambit', 3, { skip: 1 });
    await pass(s);
    s.ok((await s.run('asks')).length, 'no D3 in the next Gambit step');
  }],
  ['mission.demolish', 'Fracture Defences: Demolish for 1 to 3AP, one D6 per AP, a 3+ removes a marker', async s => {
    await versus(s, { nm: 'no4' });
    await s.nextTP();
    const o = (await s.run('state')).ops[0].find(x => x.tpl);
    await s.run('activate', o.id);
    await s.run('tap', '3AP');
    await s.run('act', 'mis');
    const x = await s.run('state'),
      roll = /Demolish rolled ([\d, ]+)/.exec(await s.run('text', '#step')),
      dice = roll ? roll[1].split(',').map(Number).filter(Boolean) : [];
    s.is([x.act.ap, dice.length], [3, 3], 'AP and dice');
    s.is((await s.run('mission')).markers, dice.some(v => v >= 3) ? 2 : 3, `markers left after ${dice.join(' ')}`);
  }],
  ['mission.reserve', 'Reserves: how many operatives, outflanking ones are expended in TP 1, set up with any order when activated; Fracture Defences: a Dash (1AP) or expended, in reserve at the end = incapacitated', async s => {
    const go = async nm => {
      if (nm[0] === 'j') await against(s, { nm, role: 'off', to: 'pre-deploy' });
      else await versus(s, { nm, to: 'pre-deploy' });
      return s.run('reserves');
    };
    for (const [nm, kind] of [['jo2', 'half'], ['no2', 'half'], ['no3', 'all'], ['no4', 'any'], ['jo4', 'any']]) {
      const l = await go(nm),
        side = l.length ? (await s.run('op', l[0])).side : 0,
        all = (await s.run('state')).ops[side].length,
        name = `${nm}: `,
        n = kind === 'half' ? Math.floor(all / 2) : kind === 'all' ? all : 1;
      l.sort((a, b) => (b === s.n || b === s.e) - (a === s.n || a === s.e)); // the last one is no Nemesis
      s.is(l.length, all, name + 'operatives that can be selected');
      await s.run('settle');
      s.is(!!(await s.run('why')), kind !== 'any' && !(await s.run('op', l[0])).reserve, name + 'going on without a selection is refused');
      for (const id of l.slice(-n)) if (!(await s.run('op', id)).reserve) await s.run('reserve', id);
      await s.run('settle');
      s.is(await s.run('why'), '', name + `the right number (${n}) is accepted`);
      const id = l[l.length - 1];
      await s.run('go', 'fire', 1, {});
      s.is((await s.run('op', id)).reserve, true, name + 'in reserve at the start of the Firefight phase');
      if (side === 0) s.is(/activated in the first Turning Point, it is expended/.test(await s.run('text', '#step', 1)), kind === 'half', name + 'the step says that outflanking operatives are expended in TP 1');
      let x = await s.run('activate', id);
      if (kind === 'half') {
        s.is([(await s.run('op', id)).ready, x.act], [false, null], name + 'activated in TP 1: ready, active operative');
        await s.run('go', 'gambit', 2, { skip: 1 });
        if (nm === 'jo2') await s.run('tap', 'Left edge');
        await s.run('go', 'fire', 2, {});
        x = await s.run('activate', id);
      }
      if (nm === 'no4') {
        s.is(Object.keys(await s.run('actions')).length, 0, name + 'actions before the choice');
        await s.run('tap', 'Set up');
        x = await s.run('state');
        s.is([x.act.ap, cost(await s.run('actions'), 'dash')], [1, 'no'], name + 'AP spent for the setup, Dash afterwards');
      } else s.is(x.act && x.act.ap, 0, name + 'AP spent for the setup');
      s.is([(await s.run('op', id)).reserve, await s.run('orderLocked')], [false, false], name + 'after the setup: in reserve, order fixed');
    }
    const l = await go('no4');
    await s.run('reserve', l[1]);
    await s.run('go', 'fire', 1, {});
    let x = await s.run('activate', l[1]);
    await s.run('tap', 'Expend');
    x = await s.run('op', l[1]);
    s.is([x.reserve, x.ready], [true, false], 'no4, expended instead: in reserve, ready');
    await s.run('go', 'end', 4, { skip: 1 });
    s.is((await s.run('op', l[1])).dead, true, 'no4: in reserve at the end of the battle counts as incapacitated');
  }],
  ['mission.end', 'Nemesis Ops: 2VP for an incapacitated, 1VP for an injured enemy Nemesis; Fracture Defences: 2VP per marker', async s => {
    for (const [nm, w, left, want] of [['no1', [50, 0], 3, [2, 0]], ['no1', [24, 50], 3, [0, 1]], ['no1', [25, 25], 3, [0, 0]], ['no4', [50, 50], 1, [4, 2]], ['no4', [0, 24], 3, [1, 8]]]) {
      await versus(s, { nm, to: 'endtp', opt: { skip: 1 } });
      await s.run('go', 'endtp', 4, { skip: 1 });
      await s.run('outcome', { nem: w, left });
      await s.run('go', 'end', 4, { skip: 1 });
      s.is((await s.run('result')).vp, want, `${nm}, wounds of the Nemesis operatives ${w.join(' and ')}, ${left} markers left: VP`);
    }
  }],
  ['mission.result', 'Joint Ops: result and next mission of the campaign', async s => {
    const go = async (nm, x, role) => {
      await against(s, { nm, role, to: 'endtp', opt: { skip: 1 } });
      const last = { jo1: 4, jo2: 4, jo3: 2, jo4: 5 }[nm];
      await s.run('go', 'endtp', last, { skip: 1 });
      await s.run('outcome', x);
      if (nm === 'jo2' || nm === 'jo3') await s.run('tap', 'End the battle');
      else await s.run('go', 'end', last, { skip: 1 });
      if (x.answer) await s.run('tap', x.answer);
      return (await s.run('result')).text;
    };
    for (const [vp, res, next] of [[9, 'Major victory', 'Strongpoint Assault (Offence)'], [7, 'Major victory', 'Strongpoint Assault (Offence)'], [6, 'Minor victory', 'Outmanoeuvre'], [5, 'Minor victory', 'Outmanoeuvre'], [4, 'Minor defeat', 'Ambush'], [3, 'Minor defeat', 'Ambush'], [2, 'Major defeat', 'Strongpoint Assault (Defence)'], [0, 'Major defeat', 'Strongpoint Assault (Defence)']]) {
      const x = await go('jo1', { vp: [vp] });
      s.ok(x.includes(res) && x.includes(next), `Erosion of Power with ${vp}VP: ${res}, then ${next}; shown: ${x.slice(0, 160)}`);
    }
    for (const [answer, res, next] of [['Two markers controlled, the third contested', 'Victory', 'Strongpoint Assault (Offence)'], ['Two markers controlled, the third not contested', 'Minor defeat', 'Erosion of Power'], ['No more than one marker controlled', 'Major defeat', 'Ambush']]) {
      const x = await go('jo2', { answer });
      s.ok(x.includes(res) && x.includes(next), `Outmanoeuvre, ${answer}: ${res}, then ${next}; shown: ${x.slice(0, 200)}`);
    }
    for (const [n, res, next] of [[6, 'Major victory', 'Outmanoeuvre'], [5, 'Major victory', 'Outmanoeuvre'], [4, 'Minor victory', 'Erosion of Power'], [3, 'Minor victory', 'Erosion of Power'], [2, 'Major defeat', 'Strongpoint Assault (Defence)']]) {
      const x = await go('jo3', { escaped: n });
      s.ok(x.includes(res) && x.includes(next), `Ambush, ${n} of 6 escaped: ${res}, then ${next}; shown: ${x.slice(0, 160)}`);
    }
    for (const [role, mk, res, next] of [['off', [3, 1], 'Major victory', 'Campaign won'], ['off', [2, 2], 'Minor defeat', 'Outmanoeuvre'], ['off', [2, 1], 'Major defeat', 'Erosion of Power'], ['def', [1, 3], 'Major defeat', 'Campaign lost'], ['def', [2, 2], 'Minor victory', 'Ambush'], ['def', [1, 1], 'Major victory', 'Erosion of Power']]) {
      const x = await go('jo4', { markers: mk }, role);
      s.ok(x.includes(res) && x.includes(next), `Strongpoint Assault (${role}), markers at ${mk.join(' and ')}: ${res}, then ${next}; shown: ${x.slice(0, 160)}`);
    }
  }],

  /* ---------- Joint Ops of the Core Book ---------- */
  ['core.twice', 'Heavy Brawler: two Fight actions, Heavy Marksman: two Shoot actions, others one of each', async s => {
    const l = s.t.data.core;
    await s.run('start', { mode: 'pve', teams: [AoD, ''], npo: l.map((c, i) => ({ id: 'n' + i, card: c.k, name: c.n })) }, 'fire', {});
    for (const [i, c] of l.entries()) {
      const want = actions(c.n, c.n.split(', ')[1]),
        got = [];
      for (const k of ['fgt', 'sht']) {
        await s.run('put', 'n' + i, { ready: 1 });
        await s.run('activate', 'n' + i, 'Engage');
        let n = 0;
        while (n < 4 && ['no', 'no button'].indexOf(cost(await s.run('actions'), k)) < 0) {
          await s.run('act', k);
          n++;
        }
        got.push(n);
        await s.run('end');
      }
      const has = c.wp.map(w => w[1]);
      s.is(got.map((n, j) => (has.includes('MR'[j]) ? n : '-')), want.map((n, j) => (has.includes('MR'[j]) ? n : '-')), `${c.n}: Fight, Shoot actions`);
    }
  }],
];
const rules = {
  name: 'nemesis rules',
  order: 1,
  what: 'Nemesis and NPO rules as short stories: activations, action points, activation cards, mission actions, victory points',
  async run(t) {
    const app = await t.app();
    await tell(t, app, STORIES, 'nemesis');
  },
};
module.exports = { parts: [npo, traits, rules].concat(Array.from({ length: FSHARES }, (_, i) => faction(i))), stories: STORIES, names: Object.keys(ON).concat(TRAITS.map(e => e.rule)) };

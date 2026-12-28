/* What the rules of the kill teams do to the dice, written from the official texts (not from the tracker).
   ALWAYS   rules that are on for the whole battle; they belong to every comparison with operatives of the team
   EFFECTS  rules that are switched on: how to switch them on with the buttons of the tracker, and what they change
   Modifiers (own, foe): see the list in rules.cjs. Adding a team: see README.md. */

/* x = {team, op, att, def, shoot, fight, w (weapon of the attacker or, in a fight, of this side), tactics, moved, foeTok, foeHurt (the enemy operative is wounded)} */
const tac = (x, n) => x.tactics.slice(0, 2).includes(n) || (/^(asg|isg)$/.test(x.op) && x.tactics[2] === n);
const ALWAYS = {
  'angel-of-death': {
    Aggressive: x => tac(x, 'Aggressive') && x.fight && { rules: { rending: 1 } },
    Dueller: x => tac(x, 'Dueller') && x.fight && { normalBlocksCrit: 1 },
    Resolute: x => tac(x, 'Resolute') && x.fight && { noShock: 1 },
    Hardy: x => tac(x, 'Hardy') && x.shoot && x.def && { crit5: 1 },
    Stealthy: x => tac(x, 'Stealthy') && x.op !== 'es' && x.shoot && x.def && { cover: 'one' },
    'Camo Cloak': x => x.op === 'es' && x.shoot && x.def && { noSaturate: 1, cover: tac(x, 'Stealthy') ? 'both' : 'one' },
    Sharpshooter: x => tac(x, 'Sharpshooter') && x.shoot && x.att && !x.moved && /bolt/i.test(x.w.n) && { rules: { accurate: 1, severe: 1 } },
    'Siege Specialist': x => tac(x, 'Siege Specialist') && (x.fight ? { noAssist: 1 } : x.att && { rules: { saturate: 1 } }),
  },
  'plague-marines': {
    'Disgustingly Resilient': x => (x.def || x.fight) && { resist: { min: 3, on: 4 } },
    'Repulsive Fortitude': x => x.op === 'war' && x.shoot && x.def && { crit5: 1 },
    Toxic: x => (x.att || x.fight) && x.w.x.includes('Toxic') && x.foeTok.poison && { dmg: 1 },
  },
  goremonger: {
    'Runes of Khorne': x => x.shoot && x.def && { cap: 8 },
    Brutish: x => x.op === 'sk' && (x.def || x.fight) && { critAsNormal: 1 },
  },
  raveners: {
    'Instinctive Behaviour': x => x.op === 'rvwa' && (x.att || x.fight) && x.foeHurt && { rules: { lethal: 5 } },
    'Reinforced Carapace': x => x.op === 'rvwr' && (x.def || x.fight) && { dmg4: 1 },
  },
  'death-korps': {
    Bionics: x => x.op === 'dkve' && (x.def || x.fight) && { nd3: 1 },
    Bruiser: x => x.op === 'dkbr' && x.fight && { lastStrike: 1 },
    'Uplifting Primer': x => x.op === 'dkze' && (x.att || x.fight) && { rules: { severe: 1 } },
  },
  'tempestus-aquilons': {
    'Vicious Knife Fighter': x => x.op === 'aqpr' && x.fight && x.att && { again: 1 },
    Machine: x => x.op === 'aqss' && x.fight && { atk: -9 },
    'Sniper’s Vantage': x => x.op === 'aqma' && x.shoot && x.att && /long-las/.test(x.w.n) && x.c && x.c.vantage && !x.c.conceal && { rules: { severe: 1 } },
  },
  'vespid-stingwings': {
    Camouflaged: x => x.op === 'vssh' && x.shoot && x.def && { coverCrit: 1, noPiercing: 1 },
    'Ghost Rig': x => x.op === 'vssh' && x.shoot && x.def && { unseen: 1 },
    'Evasive Drone': x => x.op === 'vsdr' && x.shoot && x.def && { hide: 1, noPiercing: 1 },
    'Warrior Instincts': x => x.op === 'vswa' && x.shoot && x.att && /blaster/.test(x.w.n) && { rules: { accurate: 1 } },
    'Neutron Charge': x => x.op !== 'vsdr' && x.shoot && x.att && /^Neutron/.test(x.w.n) && x.acts && x.acts.length && { rules: { piercing: 1 } },
  },
  deathwatch: {
    'Storm Shield': x => x.op === 'dwae' && x.shoot && x.def && { piercing: -1 },
    'Power maul & storm shield': x => x.op === 'dwae' && x.fight && { blockTwo: 1 },
    'Adaptive Swordsmanship': x => x.op === 'dwbl' && x.fight && { noInjury: 1, blockFirst: 1 },
    'Brutal Assault': x => x.op === 'dwde' && x.fight && x.att && { rules: { brutal: 1 } },
    'Aggressive Force': x => x.op === 'dwde' && x.fight && { dmg3: 1 },
  },
  'phobos-strike-team': {
    'Multi-spectrum Array': x => /^ph(cs|ma|mi|cw)$/.test(x.op) && x.shoot && x.att && { noObscured: 1 },
  },
  'scout-squad': {
    'Heavy Weapon Bipod': x => x.op === 'scgu' && x.shoot && x.att && /^(Bolt pistol|Heavy bolter|Missile launcher)/.test(x.w.n) && !x.moved && !(x.acts || []).length && { rules: { ceaseless: 1 } },
    'Camo Cloak': x => x.op === 'scsn' && x.shoot && x.def && { noSaturate: 1, cover: 'one' },
  },
  sanctifiers: {
    'Schola Progenium Disciplinarian': x => x.op === 'drill' && { noInjury: 1 }, // always within range of itself
    Cherub: x => x.op === 'cher' && x.shoot && x.def && { hide: 1 },
    'Fanatical Retribution': x => x.op === 'pers' && x.fight && { lastStrike: 1 },
    'Sanctification Orbs': x => x.shoot && x.att && x.w.x.includes('Blaze') && x.foeTok.doused && { rules: { seek: 1 } },
  },
};
const always = x => Object.values(ALWAYS[x.team] || {}).map(f => f(x)).filter(Boolean);

/* One entry = one situation. Player 1 has the rule.
     team, rule      names as printed; note = which part of the rule
     op, w           operative (key of the tracker's data) and its weapon
     mode, role      'shoot' or 'fight'; 'att' = the operative attacks, 'def' = it is attacked
     how to switch it on: strat [ploy, choice], fire (firefight ploy), equip, tactics, act (actions before), unique (unique action),
                     button (text of a button of the activation), gore (Gore Tank 0-2), foeTok / tok (tokens), foeWounds / wounds, foeOrder, foeInjured
     c               conditions that must hold (cover, obscured, conceal, vantage, near)
     own, foe        modifiers for the two sides; reroll = re-roll that must be offered: 'one', 'value' (all dice of one result), 'any', 'none'
     with            further operatives that the kill team needs
     control         words of the control in the dice helper, if it does not carry the name of the rule
     on, base        control that must be on for the rule to matter, and what that control does by itself
     field           setting by hand that the rule text asks for: [field, value]
     weapon          the rule gives a weapon: it must be offered with the right numbers (no other change)
     only            the rule only helps weapons with this name (for combinations with other rules)
     foeNot          not enemy weapons with one of these rules
     foeRule, foeDmg only enemy weapons with one of these rules / with at least this Critical Dmg can show the effect
     choice          depends on distances that the tracker cannot know, or the player may choose freely: a control to tap is the right answer */
const AoD = 'angel-of-death',
  PM = 'plague-marines',
  GM = 'goremonger',
  SA = 'sanctifiers',
  RV = 'raveners',
  DK = 'death-korps',
  TA = 'tempestus-aquilons',
  VS = 'vespid-stingwings',
  DW = 'deathwatch',
  LD = 'legion-of-the-damned',
  PH = 'phobos-strike-team',
  SC = 'scout-squad';
const both = x => [Object.assign({ mode: 'fight', role: 'att' }, x), Object.assign({ mode: 'fight', role: 'def' }, x)];
const EFFECTS = [
  /* ---------- Angels of Death ---------- */
  { team: AoD, rule: 'Combat Doctrine', note: 'Devastator', op: 'iw', w: 'Bolt rifle', mode: 'shoot', role: 'att', strat: ['Combat Doctrine', 'Devastator'], reroll: 'one' },
  { team: AoD, rule: 'Combat Doctrine', note: 'Tactical', op: 'iw', w: 'Auto bolt rifle', mode: 'shoot', role: 'att', strat: ['Combat Doctrine', 'Tactical'], reroll: 'one' },
  ...both({ team: AoD, rule: 'Combat Doctrine', note: 'Assault', op: 'aiw', w: 'Chainsword', strat: ['Combat Doctrine', 'Assault'], reroll: 'one' }),
  { team: AoD, rule: 'Combat Doctrine', note: 'Assault does nothing for shooting', op: 'iw', w: 'Bolt rifle', mode: 'shoot', role: 'att', strat: ['Combat Doctrine', 'Assault'], reroll: 'none' },
  { team: AoD, rule: 'And They Shall Know No Fear', op: 'iw', w: 'Bolt rifle', mode: 'shoot', role: 'att', strat: ['And They Shall Know No Fear'], wounds: 3, own: [{ noInjury: 1 }] },
  ...both({ team: AoD, rule: 'And They Shall Know No Fear', op: 'aiw', w: 'Chainsword', strat: ['And They Shall Know No Fear'], wounds: 3, own: [{ noInjury: 1 }] }),
  { team: AoD, rule: 'Adaptive Tactics', note: 'to Hardy', op: 'iw', mode: 'shoot', role: 'def', tactics: ['Mobile', 'Aggressive'], strat: ['Adaptive Tactics', 'Hardy'], own: [{ crit5: 1 }] },
  { team: AoD, rule: 'Adaptive Tactics', note: 'to Dueller', op: 'aiw', w: 'Chainsword', mode: 'fight', role: 'att', tactics: ['Mobile', 'Hardy'], strat: ['Adaptive Tactics', 'Dueller'], own: [{ normalBlocksCrit: 1 }] },
  { team: AoD, rule: 'Indomitus', op: 'iw', mode: 'shoot', role: 'def', strat: ['Indomitus'], own: [{ oneMore: 1 }] },
  { team: AoD, rule: 'Adjust Doctrine', op: 'iw', w: 'Bolt rifle', mode: 'shoot', role: 'att', strat: ['Combat Doctrine', 'Assault'], fire: ['Adjust Doctrine', 'Devastator'], reroll: 'one' },
  { team: AoD, rule: 'Transhuman Physiology', op: 'iw', mode: 'shoot', role: 'def', fire: ['Transhuman Physiology'], own: [{ saveCrit: 1 }] },
  { team: AoD, rule: 'Shock Assault', op: 'aiw', w: 'Chainsword', mode: 'fight', role: 'att', act: ['chg'], fire: ['Shock Assault'], own: [{ rules: { shock: 1 }, firstStrike: 1 }] },
  { team: AoD, rule: 'Purity Seals', note: 'shooting', op: 'iw', w: 'Bolt rifle', mode: 'shoot', role: 'att', equip: 'Purity Seals', own: [{ oneMore: 1 }], choice: 1 },
  ...both({ team: AoD, rule: 'Purity Seals', op: 'aiw', w: 'Chainsword', equip: 'Purity Seals', own: [{ oneMore: 1 }], choice: 1 }),
  ...both({ team: AoD, rule: 'Tilting Shields', op: 'aiw', w: 'Chainsword', equip: 'Tilting Shields', foeRule: ['lethal', 'rending', 'severe'], foe: [{ onlySix: 1 }], choice: 1 }),
  { team: AoD, rule: 'Auspex', op: 'iw', w: 'Bolt rifle', mode: 'shoot', role: 'att', equip: 'Auspex', c: { obscured: 1 }, own: [{ noObscured: 1 }], field: ['cond.obs', false], choice: 1 },
  { team: AoD, rule: 'Iron Halo', choice: 1, op: 'cap', mode: 'shoot', role: 'def', own: [{ ignoreNormal: 1 }] },
  ...both({ team: AoD, rule: 'Iron Halo', choice: 1, op: 'cap', w: 'Power fist', own: [{ ignoreNormal: 1 }] }),
  { team: AoD, rule: 'Chapter Veteran', op: 'asg', mode: 'shoot', role: 'def', tactics: ['Mobile', 'Aggressive', 'Hardy'], own: [{ crit5: 1 }], extra: 'ALWAYS' },
  { team: AoD, rule: 'Grenadier', note: 'frag grenade', op: 'aig', w: 'Frag grenade', grenade: 0, mode: 'shoot', role: 'att', own: [{ hit: -1 }] },
  { team: AoD, rule: 'Grenadier', note: 'krak grenade', op: 'aig', w: 'Krak grenade', grenade: 1, mode: 'shoot', role: 'att', own: [{ hit: -1 }] },
  { team: AoD, rule: 'Optics', op: 'es', w: 'Bolt pistol', mode: 'shoot', role: 'att', unique: 'Optics', c: { obscured: 1 }, own: [{ noObscured: 1 }] },
  /* ---------- Plague Marines ---------- */
  { team: PM, rule: 'Contagion', note: 'enemy with a Poison token shoots', op: 'icon', mode: 'shoot', role: 'def', strat: ['Contagion'], foeTok: { poison: 1 }, foe: [{ asInjured: 1 }], choice: 1 },
  ...both({ team: PM, rule: 'Contagion', note: 'enemy with a Poison token fights', op: 'icon', w: 'Plague knife', strat: ['Contagion'], foeTok: { poison: 1 }, foe: [{ asInjured: 1 }], choice: 1 }),
  { team: PM, rule: 'Contagion', note: 'not cumulative with injured', op: 'icon', mode: 'shoot', role: 'def', strat: ['Contagion'], foeTok: { poison: 1 }, foeInjured: 1, foe: [{ asInjured: 1 }], choice: 1, noChange: 1 },
  { team: PM, rule: 'Lumbering Death', note: 'shooting', op: 'bomb', w: 'Boltgun', mode: 'shoot', role: 'att', strat: ['Lumbering Death'], reroll: 'value', choice: 1 },
  ...both({ team: PM, rule: 'Lumbering Death', op: 'icon', w: 'Plague knife', strat: ['Lumbering Death'], reroll: 'value', choice: 1 }),
  { team: PM, rule: 'Cloud of Flies', op: 'icon', mode: 'shoot', role: 'def', strat: ['Cloud of Flies'], own: [{ obscured: 1 }], field: ['cond.obs', true], choice: 1 },
  { team: PM, rule: 'Sickening Resilience', op: 'icon', mode: 'shoot', role: 'def', fire: ['Sickening Resilience'], own: [{ resistAlways: { min: 3, floor: 2 } }] },
  ...both({ team: PM, rule: 'Sickening Resilience', op: 'icon', w: 'Plague knife', fire: ['Sickening Resilience'], own: [{ resistAlways: { min: 3, floor: 2 } }] }),
  { team: PM, rule: 'Curse of Rot', note: 'shooting', op: 'bomb', w: 'Boltgun', mode: 'shoot', role: 'att', fire: ['Curse of Rot'], own: [{ minusThree: 1 }] },
  { team: PM, rule: 'Curse of Rot', note: 'fighting', op: 'icon', w: 'Plague knife', mode: 'fight', role: 'att', fire: ['Curse of Rot'], own: [{ minusThree: 1 }] },
  { team: PM, rule: 'Plague Bells', op: 'bomb', w: 'Boltgun', mode: 'shoot', role: 'att', equip: 'Plague Bells', wounds: 3, own: [{ noInjury: 1 }] },
  ...both({ team: PM, rule: 'Plague Bells', op: 'icon', w: 'Plague knife', equip: 'Plague Bells', wounds: 3, own: [{ noInjury: 1 }] }),
  { team: PM, rule: 'Plague Rounds', note: 'boltgun', op: 'bomb', w: 'Boltgun', mode: 'shoot', role: 'att', equip: 'Plague Rounds', only: /^Bolt/, own: [{ rules: { severe: 1 }, x: ['Poison'] }] },
  { team: PM, rule: 'Plague Rounds', note: 'bolt pistol', op: 'fight', w: 'Bolt pistol', mode: 'shoot', role: 'att', equip: 'Plague Rounds', only: /^Bolt/, own: [{ rules: { severe: 1 }, x: ['Poison'] }] },
  { team: PM, rule: 'Blight Grenades', op: 'icon', w: 'Blight grenade', mode: 'shoot', role: 'att', equip: 'Blight Grenades', weapon: 1 },
  { team: PM, rule: 'Toxic', op: 'champ', w: 'Plague sword', mode: 'fight', role: 'att', foeTok: { poison: 1 }, own: [{ dmg: 1 }], extra: 'ALWAYS' },
  { team: PM, rule: 'Toxic', op: 'war', w: 'Boltgun', mode: 'shoot', role: 'att', foeTok: { poison: 1 }, own: [{ dmg: 1 }], extra: 'ALWAYS' },
  { team: PM, rule: 'Grenadier', note: 'blight grenade', op: 'bomb', w: 'Blight grenade', mode: 'shoot', role: 'att', own: [{ hit: -1 }] },
  { team: PM, rule: 'Grenadier', note: 'blight grenades have Toxic', op: 'bomb', w: 'Blight grenade', mode: 'shoot', role: 'att', foeTok: { poison: 1 }, own: [{ hit: -1, dmg: 1 }] },
  { team: PM, rule: 'Grenadier', note: 'krak grenade', op: 'bomb', w: 'Krak grenade', grenade: 1, mode: 'shoot', role: 'att', own: [{ hit: -1 }] },
  /* ---------- Goremongers ---------- */
  { team: GM, rule: 'Rage', op: 'asp', w: 'Chainglaive', mode: 'fight', role: 'att', button: 'Rage', own: [{ atk: 1 }] },
  ...both({ team: GM, rule: 'Enhanced Violence', note: 'half', op: 'sk', w: 'Great chainaxe', strat: ['Enhanced Violence'], gore: 1, reroll: 'one' }),
  ...both({ team: GM, rule: 'Enhanced Violence', note: 'full', op: 'sk', w: 'Great chainaxe', strat: ['Enhanced Violence'], gore: 2, reroll: 'any' }),
  ...both({ team: GM, rule: 'Enhanced Violence', note: 'empty', op: 'sk', w: 'Great chainaxe', strat: ['Enhanced Violence'], gore: 0, reroll: 'none' }),
  { team: GM, rule: 'Augmented Endurance', note: 'half', op: 'sk', mode: 'shoot', role: 'def', strat: ['Augmented Endurance'], gore: 1, reroll: 'one', dice: 'd' },
  { team: GM, rule: 'Augmented Endurance', note: 'full', op: 'sk', mode: 'shoot', role: 'def', strat: ['Augmented Endurance'], gore: 2, reroll: 'any', dice: 'd' },
  { team: GM, rule: 'Augmented Endurance', note: 'empty', op: 'sk', mode: 'shoot', role: 'def', strat: ['Augmented Endurance'], gore: 0, reroll: 'none', dice: 'd' },
  ...both({ team: GM, rule: 'Gory Tenacity', op: 'asp', w: 'Chainglaive', strat: ['Gory Tenacity'], own: [{ halfFirst: 1 }] }),
  { team: GM, rule: 'Unbridled Aggression', op: 'sk', w: 'Great chainaxe', mode: 'fight', role: 'att', act: ['chg'], fire: ['Unbridled Aggression'], own: [{ rules: { severe: 1 } }] },
  { team: GM, rule: 'Gory Totem', op: 'sk', mode: 'shoot', role: 'def', equip: 'Gory Totem', foeReroll: 'none', choice: 1 },
  { team: GM, rule: 'Chaos Sigil', op: 'asp', mode: 'shoot', role: 'def', equip: 'Chaos Sigil', foeRule: ['piercing'], own: [{ piercing: -1 }], choice: 1 },
  { team: GM, rule: 'Enhanced Violence', note: 'half, weapon thrown with Wrist Chains', op: 'sk', w: 'Great chainaxe', wAs: 'R', mode: 'shoot', role: 'att', strat: ['Enhanced Violence'], equip: 'Wrist Chains', gore: 1, reroll: 'one' },
  { team: GM, rule: 'Enhanced Violence', note: 'nothing for a ranged weapon', op: 'sk', w: 'Autopistol', mode: 'shoot', role: 'att', strat: ['Enhanced Violence'], gore: 1, reroll: 'none' },
  { team: GM, rule: 'Wrist Chains', op: 'asp', w: 'Chainglaive', wAs: 'R', mode: 'shoot', role: 'att', equip: 'Wrist Chains', weapon: 1 },
  { team: GM, rule: 'Impending Apotheosis', choice: 1, op: 'her', mode: 'shoot', role: 'def', own: [{ ignoreNormal: 1 }] },
  ...both({ team: GM, rule: 'Impending Apotheosis', choice: 1, op: 'her', w: 'Chainblade', own: [{ ignoreNormal: 1 }] }),
  { team: GM, rule: 'Gore-Fuel', op: 'imp', w: 'Fleshskewer (ranged)', mode: 'shoot', role: 'att', unique: 'Gore-Fuel', own: [{ rules: { severe: 1 } }] },
  { team: GM, rule: 'Gore-Fuel', note: 'stab', op: 'imp', w: 'Fleshskewer (stab)', mode: 'fight', role: 'att', unique: 'Gore-Fuel', own: [{ rules: { severe: 1 } }] },
  { team: GM, rule: 'Rooftop Stalker', op: 'st', w: 'Pickrippers', mode: 'fight', role: 'att', reroll: 'any', choice: 1 },
  /* ---------- Sanctifiers ---------- */
  { team: SA, rule: 'Ministorum Sermon', op: 'prea', mode: 'shoot', role: 'def', strat: ['ORATOR'], foeDmg: 5, own: [{ dmg4: 1 }], control: 'Sermon active', choice: 1 },
  ...both({ team: SA, rule: 'Ministorum Sermon', op: 'prea', w: 'Chainsword', strat: ['ORATOR'], foeDmg: 5, own: [{ dmg4: 1 }], control: 'Sermon active', choice: 1 }),
  { team: SA, rule: 'The Emperor Protects', op: 'prea', mode: 'shoot', role: 'def', strat: ['The Emperor Protects'], reroll: 'value', dice: 'd', choice: 1 },
  ...both({ team: SA, rule: 'Fervent Brawl', op: 'prea', w: 'Chainsword', strat: ['Fervent Brawl'], reroll: 'value', choice: 1 }),
  { team: SA, rule: 'Zealous Persecution', op: 'prea', w: 'Chainsword', mode: 'fight', role: 'att', strat: ['Zealous Persecution'], act: ['chg'], own: [{ rules: { lethal: 5 } }] },
  { team: SA, rule: 'Rosarius', op: 'prea', mode: 'shoot', role: 'def', fire: ['Rosarius'], own: [{ ignoreNormal: 1 }] },
  ...both({ team: SA, rule: 'Rosarius', op: 'conf', w: 'Mace of Censure', fire: ['Rosarius'], own: [{ ignoreNormal: 1 }] }),
  { team: SA, rule: 'Ardent Eradication', note: 'shooting', op: 'prea', w: 'Hand flamer', mode: 'shoot', role: 'att', strat: ['ORATOR'], reroll: 'any', choice: 1 },
  { team: SA, rule: 'Ardent Eradication', note: 'fighting', op: 'prea', w: 'Chainsword', mode: 'fight', role: 'att', strat: ['ORATOR'], reroll: 'any', choice: 1 },
  { team: SA, rule: 'Purity Seals', note: 'shooting', op: 'miss', w: 'Meltagun', mode: 'shoot', role: 'att', equip: 'Purity Seals', own: [{ oneMore: 1 }], choice: 1 },
  { team: SA, rule: 'Purity Seals', note: 'fighting', op: 'prea', w: 'Chainsword', mode: 'fight', role: 'att', equip: 'Purity Seals', own: [{ oneMore: 1 }], choice: 1 },
  { team: SA, rule: 'Imperial Cult Symbols', op: 'prea', mode: 'shoot', role: 'def', equip: 'Imperial Cult Symbols', strat: ['ORATOR'], on: 'Sermon active', base: [{ dmg4: 1 }], own: [{ lessCrit: 1 }], choice: 1 },
  { team: SA, rule: 'Sanctification Orbs', note: 'Blaze weapon against a Doused token', op: 'prea', w: 'Hand flamer', mode: 'shoot', role: 'att', foeTok: { doused: 1 }, c: { conceal: 1, cover: 'heavy', near: 0 }, own: [{ rules: { seek: 1 } }], extra: 'ALWAYS' },
  { team: SA, rule: 'Schola Progenium Disciplinarian', op: 'prea', w: 'Hand flamer', mode: 'shoot', role: 'att', wounds: 2, own: [{ noInjury: 1 }], control: 'Drill Abbot', choice: 1 },
  ...both({ team: SA, rule: 'Schola Progenium Disciplinarian', op: 'prea', w: 'Chainsword', wounds: 2, own: [{ noInjury: 1 }], control: 'Drill Abbot', choice: 1 }),
  { team: SA, rule: 'Spread the Word of the God-Emperor', note: 'shooting', op: 'miss', w: 'Plasma gun (standard)', mode: 'shoot', role: 'att', own: [{ rules: { severe: 1 } }], choice: 1 },
  ...both({ team: SA, rule: 'Spread the Word of the God-Emperor', op: 'miss', w: 'Chainsword', own: [{ rules: { severe: 1 } }], choice: 1 }),
  { team: SA, rule: 'Conversion Field', op: 'prea', mode: 'shoot', role: 'def', own: [{ save: -1 }], choice: 1 },
  /* ---------- Raveners ---------- */
  { team: RV, rule: 'Death From Below', note: 'after Burrow', op: 'rvpr', w: 'Scything talons & rending claws', mode: 'fight', role: 'att', strat: ['Death From Below'], under: 1, act: ['unique:Burrow'], reroll: 'one' },
  { team: RV, rule: 'Death From Below', note: 'on the Tunnel', op: 'rvpr', w: 'Scything talons & rending claws', mode: 'fight', role: 'att', strat: ['Death From Below'], reroll: 'value', control: 'on your Tunnel', choice: 1 },
  { team: RV, rule: 'Death From Below', note: 'not when retaliating', op: 'rvpr', w: 'Scything talons & rending claws', mode: 'fight', role: 'def', strat: ['Death From Below'], reroll: 'none' },
  { team: RV, rule: 'Whipcord Emergence', note: 'after Burrow', op: 'rvwr', mode: 'shoot', role: 'def', strat: ['Whipcord Emergence'], c: { cover: 'none' }, foeNot: ['piercing'], burrowed: 1, reroll: 'one', dice: 'd' },
  { team: RV, rule: 'Whipcord Emergence', note: 'on the Tunnel', op: 'rvwr', mode: 'shoot', role: 'def', strat: ['Whipcord Emergence'], c: { cover: 'none' }, foeNot: ['piercing'], reroll: 'value', dice: 'd', control: 'on your Tunnel', choice: 1 },
  { team: RV, rule: 'Tunnel Lurkers', op: 'rvfe', mode: 'shoot', role: 'def', strat: ['Tunnel Lurkers'], c: { cover: 'none' }, own: [{ lurk: 1 }], control: 'on your Tunnel', choice: 1 },
  { team: RV, rule: 'Chromatospore Camouflage', op: 'rvfe', mode: 'shoot', role: 'def', equip: 'Chromatospore Camouflage', c: { cover: 'heavy', near: 0 }, own: [{ moreCover: 1 }] },
  ...both({ team: RV, rule: 'Acid Blood', op: 'rvfe', w: 'Toxic scythes', equip: 'Acid Blood', own: [{ acid: 1 }] }),
  { team: RV, rule: 'Subterranean Horror', op: 'rvfe', w: 'Toxic scythes', mode: 'fight', role: 'def', fire: ['Subterranean Horror'], own: [{ firstResolve: 1 }] },
  ...both({ team: RV, rule: 'Neuropredatory Crest', op: 'rvpr', w: 'Scything talons & rending claws', foeReroll: 'none' }),
  { team: RV, rule: 'Neuropredatory Crest', op: 'rvpr', mode: 'shoot', role: 'def', foeReroll: 'none', choice: 1 },
  ...both({ team: RV, rule: 'Instinctive Behaviour', note: 'wounded enemy operative', op: 'rvwa', w: 'Scything talons', foeInjured: 1, own: [{ rules: { lethal: 5 } }], extra: 'ALWAYS' }),
  { team: RV, rule: 'Instinctive Behaviour', note: 'enemy operative fell back', op: 'rvwa', w: 'Pincer tail', mode: 'shoot', role: 'att', fellBack: 1, own: [{ rules: { lethal: 5 } }] },
  { team: RV, rule: 'Distend Dorsal Sac', op: 'rvve', w: 'Venom bolt (focused)', mode: 'shoot', role: 'att', unique: 'Distend Dorsal Sac', own: [{ rules: { lethal: 5 }, atk: 1 }] },
  { team: RV, rule: 'Distend Dorsal Sac', note: 'only the venom bolt', op: 'rvve', w: 'Pincer tail', mode: 'shoot', role: 'att', unique: 'Distend Dorsal Sac', own: [], noChange: 1 },
  /* ---------- Death Korps ---------- */
  { team: DK, rule: 'Guardsmen Orders', note: 'Take Aim!', op: 'dktr', w: 'Lasgun', mode: 'shoot', role: 'att', tok: { aim: 1 }, reroll: 'value', as: 'Take Aim' },
  { team: DK, rule: 'Guardsmen Orders', note: 'Take Aim!, not for the mortar barrage', op: 'dksp', w: 'Mortar barrage', mode: 'shoot', role: 'att', tok: { aim: 1 }, reroll: 'none', as: 'Take Aim' },
  ...both({ team: DK, rule: 'Guardsmen Orders', note: 'Fix Bayonets!', op: 'dktr', w: 'Bayonet', tok: { fix: 1 }, reroll: 'value', as: 'Fix Bayonets' }),
  { team: DK, rule: 'Guardsmen Orders', note: 'Dig In!', op: 'dktr', mode: 'shoot', role: 'def', tok: { dig: 1 }, c: { cover: 'heavy', near: 0 }, foeNot: ['saturate', 'piercing'], reroll: 'value', dice: 'd', as: 'Dig In' },
  { team: DK, rule: 'Guardsmen Orders', note: 'Dig In! without cover', op: 'dktr', mode: 'shoot', role: 'def', tok: { dig: 1 }, c: { cover: 'none' }, reroll: 'none', dice: 'd', as: 'Dig In' },
  { team: DK, rule: 'Siege Warfare', op: 'dktr', w: 'Lasgun', mode: 'shoot', role: 'att', strat: ['Siege Warfare'], own: [{ rules: { saturate: 1, accurate: 1 } }] },
  { team: DK, rule: 'Take Cover', op: 'dktr', mode: 'shoot', role: 'def', strat: ['Take Cover'], own: [{ coverSave: -1 }] },
  { team: DK, rule: 'Clear the Line', op: 'dktr', w: 'Bayonet', mode: 'fight', role: 'att', strat: ['Clear the Line'], own: [{ rules: { accurate: 1 } }] },
  { team: DK, rule: 'Clear the Line', note: 'in the own territory', op: 'dktr', w: 'Bayonet', mode: 'fight', role: 'att', strat: ['Clear the Line'], base: [{ rules: { accurate: 1 } }], own: [{ rules: { severe: 1 } }], choice: 1 },
  { team: DK, rule: 'Clear the Line', note: 'retaliating', op: 'dktr', w: 'Bayonet', mode: 'fight', role: 'def', strat: ['Clear the Line'], own: [{ rules: { accurate: 1, severe: 1 } }] },
  { team: DK, rule: 'Combined Arms', op: 'dktr', w: 'Lasgun', mode: 'shoot', role: 'att', shotBy: 1, reroll: 'any', choice: 1 },
  { team: DK, rule: 'Combined Arms', note: 'not shot by another one', op: 'dktr', w: 'Lasgun', mode: 'shoot', role: 'att', reroll: 'none' },
  { team: DK, rule: 'Uplifting Primer', note: 'the Zealot itself', op: 'dkze', w: 'Lasgun', mode: 'shoot', role: 'att', own: [{ rules: { severe: 1 } }], extra: 'ALWAYS' },
  ...both({ team: DK, rule: 'Uplifting Primer', op: 'dktr', w: 'Bayonet', with: ['dkze'], own: [{ rules: { severe: 1 } }], choice: 1 }),
  { team: DK, rule: 'The Emperor Protects', op: 'dkze', mode: 'shoot', role: 'def', reroll: 'any', dice: 'd' },
  { team: DK, rule: 'Bring it Down!', op: 'dktr', w: 'Lasgun', mode: 'shoot', role: 'att', bring: 1, own: [{ rules: { punishing: 1 } }] },
  ...both({ team: DK, rule: 'Bring it Down!', op: 'dktr', w: 'Bayonet', bring: 1, own: [{ rules: { punishing: 1 } }] }),
  { team: DK, rule: 'Spot', note: 'the Spotter itself', op: 'dksp', w: 'Lasgun', mode: 'shoot', role: 'att', foeTok: { spot: 1 }, c: { obscured: 1 }, own: [{ rules: { seekLight: 1 }, noObscured: 1 }] },
  { team: DK, rule: 'Spot', op: 'dktr', w: 'Lasgun', with: ['dksp'], mode: 'shoot', role: 'att', foeTok: { spot: 1 }, c: { obscured: 1 }, own: [{ rules: { seekLight: 1 }, noObscured: 1 }], choice: 1 },
  ...both({ team: DK, rule: 'Bruiser', op: 'dkbr', w: 'Trench club', own: [{ ignoreNormal: 1 }], choice: 1 }),
  { team: DK, rule: 'Hand Axes', op: 'dktr', w: 'Hand axe', mode: 'fight', role: 'att', equip: 'Hand Axes', weapon: 1 },
  /* ---------- Tempestus Aquilons ---------- */
  { team: TA, rule: 'Sudden Offensive', note: 'shooting', op: 'aqtr', w: 'Hot-shot lascarbine', mode: 'shoot', role: 'att', strat: ['Sudden Offensive'], reroll: 'one' },
  { team: TA, rule: 'Sudden Offensive', note: 'fighting', op: 'aqtr', w: 'Fists', mode: 'fight', role: 'att', strat: ['Sudden Offensive'], reroll: 'one' },
  { team: TA, rule: 'Maintain Momentum', note: 'shooting', op: 'aqtr', w: 'Hot-shot lascarbine', mode: 'shoot', role: 'att', strat: ['Maintain Momentum'], own: [{ rules: { severe: 1 } }] },
  { team: TA, rule: 'Maintain Momentum', note: 'fighting', op: 'aqtr', w: 'Fists', mode: 'fight', role: 'att', strat: ['Maintain Momentum'], own: [{ rules: { severe: 1 } }] },
  { team: TA, rule: 'Eye Above', note: 'shot by a Detected operative', op: 'aqtr', mode: 'shoot', role: 'def', foeTok: { eyed: 1 }, reroll: 'one', dice: 'd' },
  ...both({ team: TA, rule: 'Drop and Secure', op: 'aqtr', w: 'Fists', strat: ['Drop and Secure', 'Another marker'], own: [{ atk: 1 }], choice: 1 }),
  { team: TA, rule: 'Hot Drop', op: 'aqtr', w: 'Hot-shot lascarbine', mode: 'shoot', role: 'att', reroll: 'any', choice: 1 },
  { team: TA, rule: 'Tempestus Daggers', op: 'aqtr', w: 'Tempestus dagger', mode: 'fight', role: 'att', equip: 'Tempestus Daggers', weapon: 1 },
  { team: TA, rule: 'Grenadier', note: 'frag grenade', op: 'aqgr', w: 'Frag grenade', grenade: 0, mode: 'shoot', role: 'att', own: [{ hit: -1 }] },
  { team: TA, rule: 'Grenadier', note: 'krak grenade', op: 'aqgr', w: 'Krak grenade', grenade: 1, mode: 'shoot', role: 'att', own: [{ hit: -1 }] },
  { team: TA, rule: 'Sniper’s Vantage', op: 'aqma', w: 'Hot-shot long-las (mobile)', mode: 'shoot', role: 'att', c: { vantage: 1, conceal: 0 }, own: [{ rules: { severe: 1 } }], extra: 'ALWAYS' },
  /* ---------- Vespid Stingwings ---------- */
  ...both({ team: VS, rule: 'Hardened Exoskeleton', op: 'vswa', w: 'Claws', strat: ['Hardened Exoskeleton'], own: [{ hard4: 1 }] }),
  { team: VS, rule: 'Airborne Predators', note: 'shooting', op: 'vssh', w: 'Neutron sting', mode: 'shoot', role: 'att', strat: ['Airborne Predators'], act: ['rep'], reroll: 'one' },
  { team: VS, rule: 'Airborne Predators', note: 'has not moved', op: 'vssw', w: 'Claws', mode: 'fight', role: 'att', strat: ['Airborne Predators'], reroll: 'none' },
  { team: VS, rule: 'Airborne Predators', note: 'fighting', op: 'vswa', w: 'Claws', mode: 'fight', role: 'att', strat: ['Airborne Predators'], act: ['chg'], reroll: 'one' },
  ...both({ team: VS, rule: 'Sting', op: 'vswa', w: 'Claws', strat: ['Sting'], own: [{ hit: -1, rules: { lethal: 5, shock: 1 } }] }),
  { team: VS, rule: 'Aggression Stimulant', op: 'vswa', w: 'Claws', mode: 'fight', role: 'att', equip: 'Aggression Stimulant', reroll: 'value' },
  { team: VS, rule: 'Aggression Stimulant', note: 'not when it retaliates', op: 'vswa', w: 'Claws', mode: 'fight', role: 'def', equip: 'Aggression Stimulant', reroll: 'none' },
  /* ---------- Deathwatch ---------- */
  { team: DW, rule: 'Mission Tactics', note: 'shooting', op: 'dwgu', w: 'Bolt pistol', mode: 'shoot', role: 'att', strat: ['Mission Tactics', 'Engage'], reroll: 'one' },
  { team: DW, rule: 'Mission Tactics', note: 'another order', op: 'dwgu', w: 'Bolt pistol', mode: 'shoot', role: 'att', strat: ['Mission Tactics', 'Conceal'], reroll: 'none' },
  ...both({ team: DW, rule: 'Mission Tactics', op: 'dwgu', w: 'Fists', foeOrder: 'Engage', strat: ['Mission Tactics', 'Engage'], reroll: 'one' }),
  { team: DW, rule: 'The Long Vigil', op: 'dwgu', mode: 'shoot', role: 'def', strat: ['The Long Vigil'], c: { cover: 'none' }, reroll: 'one', dice: 'd', choice: 1 },
  { team: DW, rule: 'The Shield that Slays', op: 'dwgu', mode: 'shoot', role: 'def', strat: ['The Shield that Slays'], foeDmg: 5, own: [{ hard4: 1 }], choice: 1 },
  ...both({ team: DW, rule: 'The Shield that Slays', op: 'dwgu', w: 'Fists', strat: ['The Shield that Slays'], foeDmg: 5, own: [{ hard4: 1 }], choice: 1 }),
  { team: DW, rule: 'And They Shall Know No Fear', op: 'dwgu', w: 'Bolt pistol', mode: 'shoot', role: 'att', strat: ['And They Shall Know No Fear'], wounds: 3, own: [{ noInjury: 1 }] },
  { team: DW, rule: 'Transhuman Physiology', op: 'dwgu', mode: 'shoot', role: 'def', fire: ['Transhuman Physiology'], own: [{ saveCrit: 1 }] },
  { team: DW, rule: 'Advanced Auspex Scan', op: 'dwgu', w: 'Bolt pistol', mode: 'shoot', role: 'att', fire: ['Advanced Auspex Scan'], c: { obscured: 1 }, own: [{ rules: { saturate: 1 }, noObscured: 1 }] },
  { team: DW, rule: 'Brutal Assault', note: 'after a Charge', op: 'dwde', w: 'Heavy thunder hammer', mode: 'fight', role: 'att', act: ['chg'], reroll: 'value' },
  { team: DW, rule: 'Clandestine Headtaker', op: 'dwhe', w: 'Combat knives', mode: 'fight', role: 'att', own: [{ strikeTwice: 1 }], choice: 1 },
  /* ---------- Legion of the Damned ---------- */
  { team: LD, rule: 'Supernatural Might', op: 'ldan', w: 'Spectral weapons', mode: 'fight', role: 'att', strat: ['Supernatural Might'], own: [{ atk: 1 }] },
  { team: LD, rule: 'Seals of Execration', note: 'shooting', op: 'ldan', w: 'Boltgun', mode: 'shoot', role: 'att', equip: 'Seals of Execration', own: [{ oneMore: 1 }], choice: 1 },
  ...both({ team: LD, rule: 'Seals of Execration', op: 'ldan', w: 'Spectral weapons', equip: 'Seals of Execration', own: [{ oneMore: 1 }], choice: 1 }),
  { team: LD, rule: 'Gheist Shells', op: 'ldan', w: 'Boltgun', mode: 'shoot', role: 'att', equip: 'Gheist Shells', own: [{ rules: { saturate: 1, devastating: 1 } }], choice: 1 },
  /* ---------- Phobos Strike Team ---------- */
  { team: PH, rule: 'Deadly Shots', op: 'phhe', w: 'Marksman bolt carbine', mode: 'shoot', role: 'att', strat: ['Deadly Shots'], reroll: 'one' },
  { team: PH, rule: 'Deadly Shots', note: 'after a Reposition', op: 'phhe', w: 'Marksman bolt carbine', mode: 'shoot', role: 'att', strat: ['Deadly Shots'], act: ['rep'], c: { cover: 'light' }, reroll: 'none' },
  { team: PH, rule: 'Deadly Shots', note: 'after a Reposition, target far away', op: 'phhe', w: 'Marksman bolt carbine', mode: 'shoot', role: 'att', strat: ['Deadly Shots'], act: ['rep'], c: { cover: 'none' }, reroll: 'one', choice: 1 },
  { team: PH, rule: 'Lethal Assaults', op: 'phhe', w: 'Fists', mode: 'fight', role: 'att', strat: ['Lethal Assaults'], reroll: 'one' },
  { team: PH, rule: 'Lethal Assaults', note: 'after a Charge', op: 'phhe', w: 'Fists', mode: 'fight', role: 'att', strat: ['Lethal Assaults'], act: ['chg'], own: [{ rules: { lethal: 5 } }] },
  { team: PH, rule: 'Lethal Assaults', note: 'not when it retaliates', op: 'phhe', w: 'Fists', mode: 'fight', role: 'def', strat: ['Lethal Assaults'], reroll: 'none' },
  { team: PH, rule: 'And They Shall Know No Fear', op: 'phhe', w: 'Marksman bolt carbine', mode: 'shoot', role: 'att', strat: ['And They Shall Know No Fear'], wounds: 3, own: [{ noInjury: 1 }] },
  { team: PH, rule: 'Transhuman Physiology', op: 'phhe', mode: 'shoot', role: 'def', fire: ['Transhuman Physiology'], own: [{ saveCrit: 1 }] },
  { team: PH, rule: 'Special Issue Ammunition', op: 'phhe', w: 'Marksman bolt carbine', mode: 'shoot', role: 'att', equip: 'Special Issue Ammunition', own: [{ rules: { piercing: 1 } }], choice: 1 },
  { team: PH, rule: 'Purity Seals', note: 'shooting', op: 'phhe', w: 'Marksman bolt carbine', mode: 'shoot', role: 'att', equip: 'Purity Seals', own: [{ oneMore: 1 }], choice: 1 },
  ...both({ team: PH, rule: 'Purity Seals', op: 'phhe', w: 'Fists', equip: 'Purity Seals', own: [{ oneMore: 1 }], choice: 1 }),
  { team: PH, rule: 'Combat Blades', op: 'phhe', w: 'Combat blade', mode: 'fight', role: 'att', equip: 'Combat Blades', weapon: 1 },
  /* ---------- Scout Squad ---------- */
  { team: SC, rule: 'Heavy Weapon Bipod', op: 'scgu', w: 'Bolt pistol', mode: 'shoot', role: 'att', reroll: 'value' },
  { team: SC, rule: 'Heavy Weapon Bipod', note: 'after a move', op: 'scgu', w: 'Bolt pistol', mode: 'shoot', role: 'att', act: ['dash'], reroll: 'none' },
  { team: SC, rule: 'Ambush', op: 'schu', w: 'Bolt pistol', mode: 'shoot', role: 'att', strat: ['Ambush'], reroll: 'one', choice: 1 },
  { team: SC, rule: 'Ambush', op: 'schu', w: 'Combat blade', mode: 'fight', role: 'att', strat: ['Ambush'], reroll: 'one', choice: 1 },
  { team: SC, rule: 'Guerrilla Engagement', op: 'schu', mode: 'shoot', role: 'def', strat: ['Guerrilla Engagement'], c: { cover: 'light', near: 0, conceal: 0 }, reroll: 'one', dice: 'd', choice: 1 },
  { team: SC, rule: 'Grapnel Assault', op: 'schu', w: 'Combat blade', mode: 'fight', role: 'att', act: ['chg'], own: [{ rules: { lethal: 3 } }], choice: 1 },
  { team: SC, rule: 'Camo Cloak', op: 'schu', mode: 'shoot', role: 'def', equip: 'Camo Cloak', own: [{ cover: 'one' }], c: { cover: 'light', near: 0, conceal: 0, vantage: 0, stealthy: 'extra' } },
  { team: SC, rule: 'Targeting Oculars', op: 'schu', w: 'Bolt pistol', mode: 'shoot', role: 'att', equip: 'Targeting Oculars', own: [{ rules: { lethal: 5, saturate: 1 } }], choice: 1 },
  { team: SC, rule: 'Combat Blade', op: 'sctr', w: 'Combat blade', mode: 'fight', role: 'att', equip: 'Combat Blade', weapon: 1 },
  { team: SC, rule: 'Designate Target', op: 'schu', w: 'Bolt pistol', mode: 'shoot', role: 'att', foeTok: { dtgt: 1 }, reroll: 'one' },
  ...both({ team: SC, rule: 'Designate Target', op: 'schu', w: 'Combat blade', foeTok: { dtgt: 1 }, reroll: 'one' }),
];

module.exports = { ALWAYS, always, EFFECTS };

/* rules/keywords: Tappable keywords and their explanations */
/* ===== Schlüsselwörter: hervorheben und erklären (eigene Worte, nach Core Rules, Killzones und Team-Regeln) ===== */
const CR = 'the-rules/core-rules/',
  KZR = 'the-rules/killzones/',
  APX = 'the-rules/appendix/#WEAPON-RULES';
const KW = [
  // Waffenregeln (mehrwortige zuerst)
  [
    'pcrit',
    'Piercing Crits(?: \\d)?',
    'Piercing Crits x',
    'Weapon rule',
    'Like Piercing x, but only if the attacker retains at least one critical success. The defender then collects x fewer defence dice.',
    APX,
  ],
  [
    'seekl',
    'Seek Light',
    'Seek Light',
    'Weapon rule',
    'When selecting a valid target, operatives cannot use Light terrain for cover. A target with a Conceal order behind Light terrain can be selected this way, but keeps its cover save.',
    APX,
  ],
  [
    'heavyw',
    'Heavy \\([A-Za-z ]+ only\\)',
    'Heavy (x only)',
    'Weapon rule',
    "An operative cannot use this weapon in an activation or counteraction in which it moved, and cannot move in one in which it used this weapon. Only the named move is allowed, e.g. Dash with “Heavy (Dash only)”. The Guard action isn't prevented.",
    APX,
  ],
  [
    'twin',
    'Twin Torrent',
    'Twin Torrent',
    'Weapon rule · Sanctifiers',
    'Select up to two different valid targets that are not within control range of friendly operatives and shoot both in turn (separate roll each). Torrent 0" means: no secondary targets, but the weapon still has the Torrent rule.',
    '',
  ],
  [
    'acc',
    'Accurate(?: \\d)?',
    'Accurate x',
    'Weapon rule',
    'You can retain up to x attack dice as normal successes without rolling them. If a weapon has more than one instance of Accurate, you can treat them as one Accurate 2 instead.',
    APX,
  ],
  ['bal', 'Balanced', 'Balanced', 'Weapon rule', 'You can re-roll one of your attack dice.', APX],
  [
    'blast',
    'Blast(?: \\d")?',
    'Blast x',
    'Weapon rule',
    'The selected valid target is the primary target. Then shoot each secondary target separately: all other operatives visible to and within x of the primary target, including friendly ones and those with a Conceal order. Secondary targets are in cover and obscured if the primary target was.',
    APX,
  ],
  ['bru', 'Brutal', 'Brutal', 'Weapon rule', 'Your opponent can only block with critical successes.', APX],
  [
    'cea',
    'Ceaseless',
    'Ceaseless',
    'Weapon rule',
    'You can re-roll any of your attack dice results of one result, for example any of your results of 2.',
    APX,
  ],
  [
    'dev',
    '(?:\\d" )?Devastating(?: \\d)?',
    'Devastating x',
    'Weapon rule',
    'Each retained critical success immediately inflicts x damage on the target. The success remains and is resolved as normal later. If a distance precedes it (e.g. 1" Devastating 2), the damage also hits each other operative visible to and within that distance of the target.',
    APX,
  ],
  [
    'hot',
    'Hot',
    'Hot',
    'Weapon rule',
    "After an operative uses this weapon, roll one D6. If the result is less than the weapon's Hit stat, inflict damage on that operative equal to the result multiplied by two. If the weapon is used several times in one action (e.g. Blast), still only roll once.",
    APX,
  ],
  [
    'leth',
    'Lethal(?: \\d\\+)?',
    'Lethal x+',
    'Weapon rule',
    'Your successes equal to or greater than x are critical successes, for example results of 5 and 6 with Lethal 5+.',
    APX,
  ],
  [
    'lim',
    'Limited(?: \\d)?',
    'Limited x',
    'Weapon rule',
    'After x uses in the battle, the operative no longer has the weapon. Several uses in one action (e.g. Blast) count as one.',
    APX,
  ],
  ['prc', 'Piercing(?: \\d)?', 'Piercing x', 'Weapon rule', 'The defender collects x fewer defence dice.', APX],
  [
    'pun',
    'Punishing',
    'Punishing',
    'Weapon rule',
    'If you retain any critical successes, you can retain one of your fails as a normal success instead of discarding it.',
    APX,
  ],
  ['rng', 'Range \\d+"', 'Range x', 'Weapon rule', 'Only operatives within x of the active operative can be valid targets.', APX],
  ['rel', 'Relentless', 'Relentless', 'Weapon rule', 'You can re-roll any of your attack dice.', APX],
  [
    'ren',
    'Rending',
    'Rending',
    'Weapon rule',
    'If you retain any critical successes, you can retain one of your normal successes as a critical success instead.',
    APX,
  ],
  ['sat', 'Saturate', 'Saturate', 'Weapon rule', 'The defender cannot retain cover saves.', APX],
  [
    'seek',
    'Seek',
    'Seek',
    'Weapon rule',
    'When selecting a valid target, operatives cannot use terrain for cover. A target with a Conceal order in cover can be selected this way, but keeps its cover save.',
    APX,
  ],
  [
    'sev',
    'Severe',
    'Severe',
    'Weapon rule',
    "If you don't retain any critical successes, you can change one of your normal successes to a critical success. Devastating and Piercing Crits still take effect, but Punishing and Rending don't.",
    APX,
  ],
  [
    'sho',
    'Shock(?! Assault| Array)',
    'Shock',
    'Weapon rule',
    "The first time you strike with a critical success in each sequence, also discard one of your opponent's unresolved normal successes (or a critical success if there are none).",
    APX,
  ],
  ['sil', 'Silent', 'Silent', 'Weapon rule', 'The operative can shoot with this weapon even with a Conceal order.', APX],
  [
    'stun',
    'Stun(?! [Gg]renade| test)',
    'Stun',
    'Weapon rule',
    'If you retain any critical successes, subtract 1 from the APL stat of the operative this weapon is used against until the end of its next activation.',
    APX,
  ],
  [
    'tor',
    'Torrent(?: \\d")?',
    'Torrent x',
    'Weapon rule',
    'First select a valid target as the primary target, then any number of other valid targets within x of it that are not within control range of friendly operatives as secondary targets. Shoot each separately.',
    APX,
  ],
  // Ausrüstung (verweist auf die Ausrüstungs-Erklärung)
  ['=eq|breach', 'Breaching Charge'],
  ['=eq|smoke', 'Smoke Grenades?'],
  ['=eq|stun', 'Stun Grenades?'],
  ['=eq|frag', 'Frag [Gg]renades?'],
  ['=eq|krak', 'Krak [Gg]renades?'],
  // Aktionen
  [
    'doorf',
    'Door Fight',
    'Door Fight (1AP)',
    'Action · Volkus',
    'Fight against an enemy operative within 2" on the other side of a door the active operative is touching. For this action both count as within control range. Counts as a Fight action. Not while within control range of an enemy operative.',
    KZR,
  ],
  [
    'hatchf',
    'Hatchway Fight',
    'Hatchway Fight (1AP)',
    'Action · Close Quarters',
    'Fight against an enemy operative within 2" on the other side of an open hatchway whose access point the active operative is touching. For this action both count as within control range. Counts as a Fight action.',
    KZR,
  ],
  [
    'ophatch',
    'Operate Hatch',
    'Operate Hatch (1AP)',
    'Action · Close Quarters',
    'Open or close a hatchway whose access point is within control range. Can also be done during a Dash or Reposition action; the remaining move can be used afterwards. Not while within control range of an enemy operative and not if an open access point is within control range of an enemy operative.',
    KZR,
  ],
  [
    'pick',
    'Pick Up Marker',
    'Pick Up Marker (1AP)',
    'Action',
    'Remove a marker the active operative controls that can be picked up. The operative now carries, contests and controls it. Not while within control range of an enemy operative and not if it is already carrying a marker.',
    CR + '#Pick-Up-Marker',
  ],
  [
    'place',
    'Place Marker',
    'Place Marker (1AP)',
    'Action',
    "Place a marker the active operative is carrying within its control range. An operative carrying a marker that is incapacitated must do this for 0AP before it is removed. Otherwise not during the same activation as Pick Up Marker.",
    CR + '#Place-Marker',
  ],
  [
    'fb',
    'Fall Back',
    'Fall Back (2AP)',
    'Action',
    'Like Reposition, but the operative can move within enemy control range, though it cannot finish there. Only possible if an enemy operative is within its control range. Not during the same activation as Reposition or Charge.',
    CR + '#Fall-Back',
  ],
  [
    'rep',
    'Reposition',
    'Reposition (1AP)',
    'Action',
    'Move the operative up to its Move stat, in straight-line increments, each rounded up to the nearest inch. It cannot move within enemy control range unless a friendly operative is already there; then it can move through but not finish there. Not while within control range of an enemy operative and not during the same activation as Fall Back or Charge.',
    CR + '#Reposition',
  ],
  [
    'dash',
    'Dash',
    'Dash (1AP)',
    'Action',
    'Like Reposition, but no more than 3" and without climbing (dropping and jumping are allowed). Not while within control range of an enemy operative and not during the same activation as Charge.',
    CR + '#Dash',
  ],
  [
    'chg',
    'Charge',
    'Charge (1AP)',
    'Action',
    'Like Reposition, but the operative can move an additional 2". It can move, and must finish the move, within control range of an enemy operative. If it moves within control range of an enemy operative that no other friendly operative is within control range of, it cannot leave that control range. Not with a Conceal order, not if already within control range of an enemy operative, and not during the same activation as Reposition, Dash or Fall Back.',
    CR + '#Charge',
  ],
  [
    'sht',
    'Shoot',
    'Shoot (1AP)',
    'Action',
    'Select a ranged weapon and collect attack dice equal to its Atk stat. Select an enemy operative that is a valid target and has no friendly operatives within its control range. Roll the attack dice; the defender rolls three defence dice. Defence successes block attack successes: a normal one blocks a normal one, two normal ones block a critical one, a critical one blocks either. Each unblocked success inflicts damage. Not with a Conceal order (except with Silent) and not while within control range of an enemy operative.',
    CR + '#Shoot',
  ],
  [
    'fgt',
    'Fight',
    'Fight (1AP)',
    'Action',
    "Select an enemy operative within the active operative's control range; it retaliates. Both players select a melee weapon and roll their attack dice simultaneously. Then, starting with the attacker, they alternate resolving one success. Strike: inflict its damage. Block: discard one of the opponent's unresolved successes (a normal success only blocks a normal one, a critical success blocks either). Each friendly operative that assists improves the Hit stat by 1: it must be within control range of the enemy operative in that fight and not of another enemy operative.",
    CR + '#Fight',
  ],
  [
    'guard',
    'Guard',
    'Guard (1AP)',
    'Action · Close Quarters',
    'The operative goes on guard. Once during each enemy activation, after an enemy action, you can interrupt and perform Shoot or Fight with it. Guard ends when it acts, moves, changes its order, an enemy operative ends an action within its control range without being interrupted, or the next TP begins. Counts as a Shoot action; not with a Conceal order.',
    KZR + '#Guard',
  ],
  [
    'breach',
    'Breach',
    'Breach (2AP)',
    'Action · Close Quarters',
    'Open a closed breach point whose access point is within control range. Operatives with “breach marker”, “grenadier” or “mine” on their datacard, or with a weapon with Piercing 2 or Piercing Crits 2 (without Blast or Torrent), pay 1 less AP.',
    KZR,
  ],
  [
    'ca',
    '[Cc]ounteract(?:s|ed|ing|ions?)?',
    'Counteract',
    'Core rule',
    'When you would activate a ready friendly operative, if all your operatives are expended but your opponent still has ready operatives, you can select an expended friendly operative with an Engage order to perform a 1AP action (excluding Guard) for free. Each operative can only counteract once per Turning Point and cannot move more than 2" while doing so. Counteracting is optional. It is not an activation, so action restrictions do not apply.',
    CR + '#Counteract',
  ],
  // Orders und Grundbegriffe
  [
    'eng',
    'Engage',
    'Engage',
    'Order',
    'The operative can perform actions as normal and can counteract. It is a valid target whenever it is visible. If it is in cover, it has a cover save.',
    CR + '#Orders',
  ],
  [
    'con',
    'Conceal',
    'Conceal',
    'Order',
    'The operative cannot perform Shoot and Charge actions, and it cannot counteract. However, it is not a valid target while in cover. Operatives are set up before the battle with a Conceal order; you select the order whenever the operative is activated.',
    CR + '#Orders',
  ],
  [
    'ctrl',
    '[Cc]ontrol range',
    'Control range',
    'Core rule',
    'Something is within an operative\'s control range if it is visible to it and within 1". Between two operatives this always applies mutually.',
    CR + '#Control-Range',
  ],
  [
    'cov',
    '(?:in )?[Cc]over(?: saves?)?',
    'Cover',
    'Core rule',
    'An operative is in cover if there is intervening terrain within its control range. It cannot be in cover while within 2" of the other operative. In cover with a Conceal order, it is not a valid target. In cover with an Engage order, it is a valid target but has a cover save: the defender can retain one normal success without rolling it. An operative cannot be in cover from and obscured by the same terrain feature; the defender selects one of them.',
    CR + '#Cover',
  ],
  [
    'obs',
    '[Oo]bscured',
    'Obscured',
    'Core rule',
    'An operative is obscured if there is intervening Heavy terrain, but not by the parts of it that are within 1" of either operative. While the target is obscured, the attacker must discard one success of their choice, and all their critical successes are retained as normal successes and cannot be changed to critical successes.',
    CR + '#Obscured',
  ],
  [
    'vt',
    '[Vv]alid targets?',
    'Valid target',
    'Core rule',
    'An enemy operative with an Engage order is a valid target if it is visible. With a Conceal order it must be visible and not in cover. When shooting, there must also be no friendly operative within its control range.',
    CR + '#Valid-Target',
  ],
  [
    'vis',
    '[Vv]isible',
    'Visible',
    'Core rule',
    "Something is visible if the operative can see it: an unobstructed straight line 1mm thick must run from behind its head to any part of it. Bases don't count. An operative is always visible to itself.",
    CR + '#Visible',
  ],
  [
    'intv',
    '[Ii]ntervening',
    'Intervening',
    'Core rule',
    "Terrain is intervening if it is between the operatives. If in doubt, draw targeting lines from one point of your base to every facing part of the target's base; anything any of these lines crosses is intervening.",
    CR + '#Intervening',
  ],
  [
    'inj',
    '[Ii]njured',
    'Injured',
    'Core rule',
    'While an operative has fewer than half its starting wounds remaining, it is injured: subtract 2" from its Move stat and worsen the Hit stat of its weapons by 1. A Move stat can never be changed to less than 4".',
    CR + '#Damage',
  ],
  [
    'inc',
    '[Ii]ncapacitated',
    'Incapacitated',
    'Core rule',
    "When an operative's wounds are reduced to 0 or less, it is incapacitated, then removed from the killzone. If rules allow it to perform a free action before it is removed, it cannot perform more than one (excluding Place Marker).",
    CR + '#Damage',
  ],
  [
    'mk',
    '[Cc]ontest(?:s|ed|ing)?',
    'Contesting and controlling markers',
    'Core rule',
    "Operatives contest markers within their control range. Friendly operatives control a marker if the total APL stat of those contesting it is greater than that of the enemy operatives contesting it. Control cannot change during an action. While an operative is carrying a marker, it contests and controls that marker and is the only operative that can.",
    CR + '#Markers',
  ],
  [
    'apl',
    'APL',
    'APL',
    'Core rule',
    'Action Point Limit: how many action points (AP) an operative can spend on actions during its activation. It is also used to determine control of markers. However many changes affect it, the total can never be more than 1 above or 1 below the normal APL.',
    CR + '#Datacards',
  ],
  [
    'gam',
    '[Ss]trategic Gambits?|STRATEGIC GAMBIT',
    'Strategic Gambit',
    'Core rule',
    'In the Gambit step of the Strategy phase, starting with the player who has initiative, the players alternate either using a STRATEGIC GAMBIT or passing, until both have passed in succession. Every Strategy Ploy is a STRATEGIC GAMBIT. You cannot use the same STRATEGIC GAMBIT more than once per Turning Point.',
    CR + '#3.-Gambit',
  ],
  [
    'cr',
    'Command Re-roll',
    'Command Re-roll',
    'Firefight Ploy · 1CP',
    'Use this after rolling your attack or defence dice: re-roll one of those dice. A dice can never be re-rolled more than once.',
    CR + '#Ploys',
  ],
  [
    'roll',
    'Roll-offs?',
    'Roll-off',
    'Core rule',
    'Both players roll a D6; the higher roll wins. Re-roll ties unless a rule says otherwise (such as for the initiative).',
    CR + '#Roll-off',
  ],
  // Terrain
  [
    'heavyt',
    'Heavy(?! Intercessor| bolter| Gunner| Rubble| Barricade| Wreck| Debris| \\()',
    'Heavy (Terrain)',
    'Terrain',
    'Larger terrain. Intervening Heavy terrain makes an operative obscured, except the parts within 1" of either operative. It also provides cover if it is intervening and within the operative\'s control range.',
    KZR + '#Heavy',
  ],
  [
    'lightt',
    'Light(?! Rubble| Barricades?| Wreck| Debris)',
    'Light (Terrain)',
    'Terrain',
    'Smaller terrain without an additional rule of its own. Other rules treat it differently from Heavy, though, for example Vantage and Seek Light.',
    KZR + '#Light',
  ],
  [
    'van',
    'Vantage',
    'Vantage',
    'Terrain',
    'Upper levels that operatives can be placed on; also Light terrain. (1) Whenever an operative on Vantage terrain is shooting an operative with an Engage order, its weapon has Accurate 1 if the target is at least 2" lower, or Accurate 2 if at least 4" lower. (2) When it selects a valid target, operatives with a Conceal order at least 2" lower cannot use Light terrain for cover. They keep their cover save, and the defender can retain it as a critical success or retain one additional cover save. (3) For obscured, ignore Heavy terrain connected to the Vantage terrain that the active operative or the target is on.',
    KZR + '#Vantage',
  ],
  [
    'accs',
    'Accessible',
    'Accessible',
    'Terrain',
    'Operatives can move through this terrain, but it counts as an additional 1" to do so. Only the centre of the base needs to move through it, so the base size is irrelevant.',
    KZR + '#Accessible',
  ],
  [
    'insig',
    'Insignificant',
    'Insignificant',
    'Terrain',
    'Very small terrain. It is ignored when climbing and dropping; operatives move over it without going up and down.',
    KZR,
  ],
  [
    'expo',
    'Exposed',
    'Exposed',
    'Terrain',
    'Small or perforated terrain that operatives cannot take cover behind. It is never intervening for cover and obscuring.',
    KZR,
  ],
  [
    'block',
    'Blocking',
    'Blocking',
    'Terrain',
    'Gaps in or under a terrain feature. There is no visibility through them, and for cover and obscuring they count as intervening like the terrain around them.',
    KZR,
  ],
  [
    'ceil',
    'Ceiling',
    'Ceiling',
    'Terrain',
    'Operatives with a round base up to 50mm or an oval base of 60×35mm can move underneath regardless of their height, but must finish the action in a location where they can be placed.',
    KZR,
  ],
  [
    'wall',
    'Wall',
    'Wall',
    'Terrain · Close Quarters',
    "In Gallowdark and Tomb World: operatives can never move or see through walls, not even through rules such as other teams' breach markers.",
    KZR,
  ],
  [
    'obstr',
    'Obstructing',
    'Obstructing',
    'Terrain',
    'When an operative crosses this terrain within 1" of it, the distance counts as 1" more.',
    'the-rules/universal-equipment',
  ],
  // Team-Begriffe
  [
    'pois',
    'Poison',
    'Poison',
    'Weapon rule · Plague Marines',
    "In the Resolve Attack Dice step, if you inflict damage with any successes, the target (excluding friendly Plague Marines) gains one of your Poison tokens if it doesn't already have one. Whenever an operative that has one of your Poison tokens is activated, inflict 1 damage on it.",
    '',
  ],
  [
    'tox',
    'Toxic',
    'Toxic',
    'Weapon rule · Plague Marines',
    "Against an enemy operative that had one of your Poison tokens at the start of the action, both of the weapon's Dmg stats are increased by 1.",
    '',
  ],
  [
    'blaze',
    'Blaze',
    'Blaze',
    'Weapon rule · Sanctifiers',
    "If a critical success inflicts damage, the target gains one of your Blaze tokens if it doesn't already have one. When it is activated, it suffers D3 damage; then its controlling player chooses: roll a D6 and remove the token on a 3+, or APL −1 until the end of the activation to remove it.",
    '',
  ],
  [
    'dous',
    'Doused',
    'Doused',
    'Token · Sanctifiers',
    'Gained through a Sanctification Orb. Whenever a friendly Sanctifier shoots an operative that has one of your Doused tokens with a weapon that has Blaze, that weapon also has Seek. After it uses such a weapon against that operative, remove the token.',
    '',
  ],
  [
    'serm',
    'SERMON|Sermon',
    'Sermon',
    'Faction Rule · Sanctifiers',
    'A Sanctifier within 3" of a friendly ORATOR (within 6" if the ORATOR is a Confessor) benefits from the SERMON; if it is activated there, this lasts until the end of the activation. Normal and critical damage of 4 or more then inflicts 1 less damage on it.',
    '',
  ],
  [
    'orat',
    'ORATOR',
    'ORATOR',
    'Faction Rule · Sanctifiers',
    'As a Strategic Gambit, select one Sanctifier as the ORATOR; if the Confessor is alive, it must be the Confessor. It remains the ORATOR until you use the gambit again.',
    '',
  ],
  [
    'gore',
    'Gore Tanks?',
    'Gore Tank',
    'Faction Rule · Goremongers',
    'Each Goremonger has a Gore Tank with three levels: empty, half, full; it starts at half. If it incapacitates an operative within its control range or visible within 2", the tank can increase by one level. It decreases by one level for each Sanguavitae rule.',
    '',
  ],
  [
    'sang',
    'Sanguavitae|SANGUAVITAE',
    'Sanguavitae',
    'Faction Rule · Goremongers',
    'Rules for which the Gore Tank decreases by one level: Rejuvenate (regain D3+1 wounds), Mania (APL +1 until the next activation), Fury (two Fight actions, the second for free), Rake (after a Charge, D3 damage to an enemy operative within control range), Surge (+1" Move for Charge or Reposition), Rage (+1 Atk for melee weapons). Each no more than once, no more than two in total per activation; Mania and Fury not together.',
    '',
  ],
  [
    'bleed',
    'Bleeding',
    'Bleeding',
    'Token · Goremongers',
    'An enemy operative damaged but not incapacitated by the Inciter with its autopistols gains a Bleeding token. If a Goremonger is within 8" of it when activated or counteracting, it can remove the token and increase its Gore Tank.',
    '',
  ],
  [
    'drag',
    'Drag(?! to rotate)',
    'Drag',
    'Weapon rule · Goremongers',
    'At the start of the Resolve step, before damage: drag the target up to x" as close as possible to the Impaler, x = unblocked successes × 2, in straight increments. Then you can discard unblocked successes.',
    '',
  ],
  [
    'wrth',
    'Wreathed',
    'Wreathed',
    'Weapon rule · Sanctifiers',
    "The Miraculist can shoot with this weapon even within enemy control range. It doesn't select a target; it is the primary target itself and only shoots the secondary targets; these are neither in cover nor obscured, and it remains unaffected.",
    '',
  ],
  [
    'psy',
    'PSYCHIC',
    'PSYCHIC',
    'Keyword',
    'Marks psychic weapons and actions. Plague Marines can select the same PSYCHIC ranged weapon no more than once per activation.',
    '',
  ],
  ['=nr|xdef', 'Extra Defence', 'Extra Defence', '', '', ''],
  ['=ctx|Aggressive', 'Aggressive', 'Aggressive', '', '', ''],
  ['=ctx|Dueller', 'Dueller', 'Dueller', '', '', ''],
  ['=ctx|Resolute', 'Resolute', 'Resolute', '', '', ''],
  ['=ctx|Stealthy', 'Stealthy', 'Stealthy', '', '', ''],
  ['=ctx|Mobile', 'Mobile', 'Mobile', '', '', ''],
  ['=ctx|Hardy', 'Hardy', 'Hardy', '', '', ''],
  ['=ctx|Sharpshooter', 'Sharpshooter', 'Sharpshooter', '', '', ''],
  ['=ctx|Siege Specialist', 'Siege Specialist', 'Siege Specialist', '', '', ''],
  ['=nr|bulky', 'Bulky', 'Bulky', '', '', ''],
  ['=nr|tower', 'Towering Size', 'Towering Size', '', '', ''],
  ['=nr|threat', '[Tt]hreat [Pp]rinciple', 'Threat principle', '', '', ''],
];
const KWI = {};
KW.forEach(e => (KWI[e[0]] = e));
const KWRE = new RegExp(KW.map(e => '\\b(' + e[1] + ')(?![A-Za-zÄÖÜäöüß])').join('|'), 'g');
function kwify(root) {
  if (!root || !root.isConnected) return;
  const w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, {
    acceptNode(n) {
      const p = n.parentElement;
      if (
        !p ||
        p.closest(
          'button,a,label,select,option,textarea,input,summary,h1,h2,h3,.kw,.nokw,canvas,script,style,.chip,#info-t,#info-s,.legend',
        )
      )
        return NodeFilter.FILTER_REJECT;
      return /[A-Za-z]{3}/.test(n.nodeValue) ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_REJECT;
    },
  });
  const nodes = [];
  while (w.nextNode()) nodes.push(w.currentNode);
  nodes.forEach(n => {
    const s = n.nodeValue;
    KWRE.lastIndex = 0;
    let m,
      last = 0,
      frag = null;
    while ((m = KWRE.exec(s))) {
      let gi = 1;
      while (gi < m.length && m[gi] === undefined) gi++;
      const e = KW[gi - 1];
      if (!e) {
        continue;
      }
      if (!frag) frag = document.createDocumentFragment();
      if (m.index > last) frag.append(s.slice(last, m.index));
      const sp = document.createElement('span');
      sp.className = 'kw' + (e[0] === 'eng' ? ' kwE' : e[0] === 'con' ? ' kwC' : '');
      sp.dataset.a = 'info';
      sp.dataset.k = e[0][0] === '=' ? e[0].slice(1) : 'kw|' + e[0];
      sp.tabIndex = 0;
      sp.setAttribute('role', 'button');
      sp.title = (e[2] || m[0]) + ' reveal';
      sp.textContent = m[0];
      frag.append(sp);
      last = m.index + m[0].length;
    }
    if (frag) {
      if (last < s.length) frag.append(s.slice(last));
      n.replaceWith(frag);
    }
  });
}
let KWOBS = null,
  KWPEND = false;
const KWROOTS = ['step', 'tut', 'setup', 'kzinfo', 'p-ops', 'p-dice', 'p-vp', 'p-ploy', 'p-rules', 'info-b'];
function kwRun() {
  KWPEND = false;
  if (KWOBS) KWOBS.disconnect();
  KWROOTS.forEach(id => {
    try {
      kwify($(id));
    } catch (e) {}
  });
  kwObserve();
}
function kwObserve() {
  if (!KWOBS)
    KWOBS = new MutationObserver(() => {
      if (!KWPEND) {
        KWPEND = true;
        requestAnimationFrame(kwRun);
      }
    });
  KWROOTS.forEach(id => {
    const el = $(id);
    if (el) KWOBS.observe(el, { childList: true, subtree: true });
  });
}
function kwInfo(id) {
  const e = KWI[id];
  if (!e) return null;
  return {
    t: e[2],
    s: esc(e[3]),
    h: `<p>${esc(e[4])}</p><p class="hint isrc">${e[5] ? lnk(e[5], 'Full text on Wahapedia') + ' · ' : ''}${xlnk(GWDL, 'Official rules')}</p>`,
  };
}
document.addEventListener('keydown', e => {
  const t = e.target;
  if ((e.key === 'Enter' || e.key === ' ') && t && t.classList && t.classList.contains('kw')) {
    e.preventDefault();
    showInfo(t.dataset.k);
  }
});

window.KT_KW = kwify;
kwObserve();
requestAnimationFrame(kwRun);

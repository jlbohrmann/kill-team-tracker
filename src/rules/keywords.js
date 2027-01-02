/* rules/keywords: Tappable keywords and their explanations */
/* own words, after the Core Rules, the killzones and the team rules */
/* source of each text: key in data/sources and place on the page, or the kill teams that have the rule */
const CR = 'core:',
  KZR = 'core:killzones/',
  APX = 'core:appendix/#WEAPON-RULES';
const KW = [
  // weapon rules (names of several words first)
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
    "An operative cannot use this weapon in an activation or counteraction in which it moved, and cannot move in one in which it used this weapon. Only the named move is allowed, e.g. Dash with “Heavy (Dash only)”; plain “Heavy” allows no move at all. The Guard action is still possible.",
    APX,
  ],
  [
    'twin',
    'Twin Torrent',
    'Twin Torrent',
    'Weapon rule · Sanctifiers',
    'Select up to two different valid targets that are not within control range of friendly operatives and shoot both in turn (separate roll each). Torrent 0" means: no secondary targets, but the weapon still has the Torrent rule.',
    'sanctifiers',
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
    'The selected valid target is the primary target. Then shoot each secondary target separately: all other operatives visible to and within x of the primary target, including friendly ones and those with a Conceal order. Secondary targets are in cover and obscured if the primary target was, otherwise not.',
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
    "After an operative uses this weapon, roll one D6. If the result is less than the weapon's Hit stat, inflict damage on that operative equal to the result multiplied by two. If the weapon is used several times in one action (e.g. Blast), still only roll once. Changes to the Hit stat, e.g. from being injured, count for this roll.",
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
    'Seek(?! & Destroy)',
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
    'Shock(?! Assault| Array| Trooper)',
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
  // equipment (points to its own explanation)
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
    'Remove a marker the active operative controls that can be picked up. The operative now carries, contests and controls it. Which markers can be picked up is stated in the mission or team rules. Not while within control range of an enemy operative and not if it is already carrying a marker.',
    CR + '#Pick-Up-Marker',
  ],
  [
    'place',
    'Place Marker',
    'Place Marker (1AP)',
    'Action',
    "Place a marker the active operative is carrying within its control range. An operative carrying a marker that is incapacitated must do this for 0AP before it is removed, even if a rule would prevent it. Otherwise not during the same activation as Pick Up Marker.",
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
    'Move the operative up to its Move stat, in straight-line increments, each rounded up to the nearest inch, to a location where it can be placed. It can move through friendly operatives, but not through enemy operatives or terrain, and its base cannot stand on another base or over the edge of the killzone. It cannot move within enemy control range unless a friendly operative is already there; then it can move through but not finish there. Not while within control range of an enemy operative and not during the same activation as Fall Back or Charge.',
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
    "Select an enemy operative within the active operative's control range; it retaliates. Both players select a melee weapon and roll their attack dice simultaneously. Then, starting with the attacker, they alternate resolving one success; when one player has none left, the other resolves all the rest. Strike: inflict its damage. Block: discard one of the opponent's unresolved successes (a normal success only blocks a normal one, a critical success blocks either); blocking is possible even if there is nothing left to block. The action ends when all dice are resolved or one of the two is incapacitated. Each friendly operative that assists improves the Hit stat by 1: it must be within control range of the enemy operative in that fight and not of another enemy operative.",
    CR + '#Fight',
  ],
  [
    'guard',
    'Guard',
    'Guard (1AP)',
    'Action · Close Quarters',
    'The operative goes on guard. Once during each enemy activation, after an enemy action, you can interrupt and perform Shoot or Fight for free with one operative on guard, against any target that is possible as normal; it cannot counteract in this Turning Point afterwards. It can even shoot within control range of an enemy operative (point-blank): then only at that operative, with Hit worsened by 1, and it cannot retaliate until the end of the interrupted activation. Guard ends when the operative acts, moves, is set up, changes its order, an enemy operative ends an action within its control range without being interrupted, or the next TP begins. Counts as a Shoot action. Not with a Conceal order and not while within control range of an enemy operative.',
    KZR + '#Guard',
  ],
  [
    'breach',
    'Breach(?= action| \\()',
    'Breach (2AP)',
    'Action · Close Quarters',
    'Open a closed breach point whose access point is within control range. Operatives with “breach marker”, “grenadier” or “mine” on their datacard, or with a weapon with Piercing 2 or Piercing Crits 2 (without Blast or Torrent), pay 1 less AP (at least 1AP), but not in an activation or counteraction with Charge or Shoot. Roll one D6 for each operative on the other side that has the access point within its control range: on a 4+, it has APL −1 until the end of its next activation and suffers damage equal to half the result, rounding up. Not while within control range of an enemy operative.',
    KZR,
  ],
  [
    'ca',
    '[Cc]ounteract(?:s|ed|ing|ions?)?',
    'Counteract',
    'Core rule',
    'When you would activate a ready friendly operative, if all your operatives are expended but your opponent still has ready operatives, you can select an expended friendly operative with an Engage order to perform a 1AP action (excluding Guard) for free. Each operative can only counteract once per Turning Point. Counteracting is optional and is not an activation, so action restrictions do not apply. While counteracting, the operative cannot move more than 2", or be removed and set up more than 2" away; this overrides all other rules, and an additional 1" for Accessible terrain counts towards it. An action that a rule changes to 1AP is allowed, too. An operative on guard can counteract, but is then no longer on guard. Angels of Death, Plague Marines and Raveners can counteract with any order. Goremongers can use the Firefight Ploy Gorethirst for an operative with a Conceal order: it changes to Engage and can only Charge, Shoot or Fight.',
    CR + '#Counteract',
  ],
  // orders and basic terms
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
    "Terrain is intervening if it is between the operatives. If in doubt, draw targeting lines from one point of your base to every facing part of the target's base; anything any of these lines crosses is intervening, anything that all of them cross is wholly intervening. If the operatives stand at different heights, draw the lines in three dimensions.",
    CR + '#Intervening',
  ],
  [
    'inj',
    '[Ii]njured',
    'Injured',
    'Core rule',
    'An operative with fewer than its starting wounds is wounded. With fewer than half of them it is also injured: subtract 2" from its Move stat and worsen the Hit stat of its weapons by 1. A Move stat can never be changed to less than 4".',
    CR + '#Damage',
  ],
  [
    'inc',
    '[Ii]ncapacitated',
    'Incapacitated',
    'Core rule',
    "When an operative's wounds are reduced to 0 or less, it is incapacitated, then removed from the killzone. If rules allow it to perform a free action before it is removed, it cannot perform more than one (excluding Place Marker), and it is removed afterwards even if it has regained wounds. Its player decides the order of its rules that take effect before it is removed.",
    CR + '#Damage',
  ],
  [
    'mk',
    '[Cc]ontest(?:s|ed|ing)?|[Oo]bjective markers?|Objective Markers?',
    'Contesting and controlling markers',
    'Core rule',
    "Operatives contest markers within their control range. Friendly operatives control a marker if the total APL stat of those contesting it is greater than that of the enemy operatives contesting it. Control cannot change during an action. Objective markers are 40mm in diameter, all others 20mm; operatives can stand on them. While an operative is carrying a marker, it contests and controls that marker and is the only operative that can.",
    CR + '#Markers',
  ],
  [
    'apl',
    'APL',
    'APL',
    'Core rule',
    'Action Point Limit: how many action points (AP) an operative can spend on actions during its activation. It is also used to determine control of markers. However many changes affect it, the total can never be more than 1 above or 1 below the normal APL. If it drops during the activation, the new APL is the limit; AP already spent stay spent.',
    CR + '#Datacards',
  ],
  [
    'gam',
    '[Ss]trategic Gambits?|STRATEGIC GAMBITS?|Gambit step|NPO gambit',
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
    'Use this after rolling your attack or defence dice: re-roll one of those dice. A dice can never be re-rolled more than once. It is the only ploy that can be used more than once per Turning Point, and only in the Firefight phase.',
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
    'Heavy(?!”| Intercessor| bolt| flamer| stubber| rail| onslaught| phosphor| venom| mining| Gunner| Rubble| Barricade| Wreck| Debris| \\(|,? (?:Brawler|Marksman))',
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
    'Upper levels that operatives can be placed on; also Light terrain. Only here can operatives finish a move or be set up above the killzone floor. (1) Whenever an operative on Vantage terrain is shooting an operative with an Engage order, its ranged weapon has Accurate 1 if the target is at least 2" lower, or Accurate 2 if at least 4" lower. (2) When it selects a valid target, operatives with a Conceal order at least 2" lower cannot use Light terrain for cover. They keep their cover save, and the defender can retain it as a critical success or retain one additional cover save (secondary targets of Blast, too). (3) For obscured, ignore Heavy terrain of the same terrain feature as the Vantage terrain that the active operative or the target is on. (4) When an operative on Vantage terrain is targeted from below, a rampart above the targeting line is intervening if it is within the target\'s control range.',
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
    'Gaps in or under a terrain feature. There is no visibility through them, and for cover and obscuring they count as intervening like the terrain around them, but only if the targeting line crosses them before it reaches the base of the target.',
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
    'equip',
  ],
  // basic terms with a rule of their own (true at the end: only once per paragraph)
  ['=g|crit', 'Crit Ops?', 'Crit Op', '', '', '', true],
  ['=g|tac', 'Tac Ops?', 'Tac Op', '', '', '', true],
  ['=g|kill', 'Kill Ops?', 'Kill Op', '', '', '', true],
  ['=g|prim', 'Primary Ops?', 'Primary Op', '', '', '', true],
  ['=nr|nemesis', 'NEMESIS', 'NEMESIS', '', '', '', true],
  ['=nr|deck', 'NPO activation cards?', 'NPO activation cards', '', '', '', true],
  [
    'ini',
    '[Ii]nitiative(?! cards?)',
    'Initiative',
    'Core rule',
    'The player with initiative activates first in the Turning Point and decides the order of rules that would happen at the same time. From the second Turning Point, the players roll off and the winner decides who has initiative; on a tie, the player who did not have it in the previous Turning Point decides.',
    CR + '#1.Initiative',
    true,
  ],
  [
    'cp',
    'CP|Command [Pp]oints?',
    'Command points (CP)',
    'Core rule',
    'You spend CP to use ploys. In the Ready step each player gains 1CP; from the second Turning Point, the player without initiative gains 2CP instead. CP are kept until spent.',
    CR + '#2.-Ready',
    true,
  ],
  [
    'stp',
    'Strategy [Pp]loys?',
    'Strategy Ploys',
    'Core rule',
    'Used in the Gambit step of the Strategy phase, because every Strategy Ploy is a STRATEGIC GAMBIT. Unless they say otherwise, they last until the end of the Turning Point. Each one can be used once per Turning Point and costs the CP on its card.',
    CR + '#Ploys',
    true,
  ],
  [
    'ffp',
    'Firefight [Pp]loys?',
    'Firefight Ploys',
    'Core rule',
    'Used in the Firefight phase at the moment the ploy names. Each one can be used once per Turning Point; only Command Re-roll can be used more often. Outside of the Firefight phase they are only possible if the ploy says so.',
    CR + '#Ploys',
    true,
  ],
  [
    'sph',
    'Strategy phase',
    'Strategy phase',
    'Core rule',
    'First part of each Turning Point, in three steps. Initiative: determine who has it. Ready: gain CP and ready all operatives. Gambit: alternate using a STRATEGIC GAMBIT or passing until both players pass in succession.',
    CR + '#Strategy-Phase',
    true,
  ],
  [
    'fph',
    'Firefight phase',
    'Firefight phase',
    'Core rule',
    "Second part of each Turning Point. Starting with the player with initiative, the players alternate activating one ready friendly operative: select its order, perform actions, then it is expended. A player without ready operatives can counteract between the opponent's activations. The phase ends when all operatives are expended.",
    CR + '#Firefight-Phase',
    true,
  ],
  [
    'tpt',
    'Turning Points?',
    'Turning Point (TP)',
    'Core rule',
    'One round of the battle: a Strategy phase, then a Firefight phase. The mission pack says when the battle ends, usually after four Turning Points.',
    CR,
    true,
  ],
  [
    'rdy',
    '[Ee]xpended|[Rr]eady (?:step|operatives?|friendly|enemy|NPOs?)',
    'Ready and expended',
    'Core rule',
    'In the Ready step of each Strategy phase all operatives become ready. Only a ready operative can be activated. After its activation it is expended, which means it is no longer ready. An expended operative with an Engage order may be able to counteract.',
    CR + '#3.-Expended',
    true,
  ],
  [
    'ap',
    'AP|[Aa]ction points?',
    'Action points (AP)',
    'Core rule',
    'The cost of an action. During its activation an operative cannot spend more AP than its APL and cannot perform the same action more than once. The cost of an action can never drop below 0AP.',
    CR + '#2.-Perform-Actions',
    true,
  ],
  [
    'free',
    '[Ff]ree actions?',
    'Free action',
    'Core rule',
    "Only possible when a rule says so. The action costs no AP, but its conditions must be met and it counts as performed: a free action during the operative's activation cannot be performed again in that activation. One performed outside the activation does not count towards it.",
    CR + '#Actions',
    true,
  ],
  [
    'misa',
    '[Mm]ission actions?',
    'Mission action',
    'Core rule',
    'An action that comes from the mission, the killzone or selected equipment. The card or rule that gives it says what it costs, what it does and when it is not possible.',
    CR + '#Actions',
    true,
  ],
  [
    'uniq',
    '[Uu]nique actions?',
    'Unique action',
    'Core rule',
    "An action from the kill team's rules that only the named operatives can perform. It is described on their datacard.",
    CR + '#Actions',
    true,
  ],
  [
    'ret',
    '[Rr]etaliat(?:es?|ed|ing|ion)',
    'Retaliate',
    'Core rule',
    'In a Fight action, the selected enemy operative retaliates: it also selects a melee weapon and rolls attack dice, and both players alternate resolving their successes, the attacker first. The retaliating operative is not the active operative, so rules for an operative that “is fighting” do not apply to it.',
    CR + '#Fight',
    true,
  ],
  [
    'ass',
    '[Aa]ssist(?:s|ed|ing)?',
    'Assist',
    'Core rule',
    'In a fight, the Hit stat of an operative\'s melee weapons is improved by 1 for each other friendly operative that assists it. To assist, that operative must be within control range of the enemy operative in the fight and not within control range of another enemy operative.',
    CR + '#Fight',
    true,
  ],
  [
    'prec',
    '[Pp]recedence|take(?:s)? precedence',
    'Precedence',
    'Core rule',
    'When two rules contradict each other, the first of these decides: 1. the rule that says so itself, 2. the official online commentary, 3. a rule from outside the Core Book, 4. a rule that says “cannot”, 5. the player of the active operative, 6. the player with initiative.',
    CR + '#Precedence',
    true,
  ],
  [
    'crit',
    '[Cc]ritical success(?:es)?|[Nn]ormal success(?:es)?|[Cc]ritical saves?|[Nn]ormal saves?',
    'Normal and critical successes',
    'Core rule',
    "A dice that equals or beats the required stat (Hit for attack dice, Save for defence dice) is a success. A 6 is always a critical success, a 1 is always a fail; every other success is a normal success. A normal success inflicts the weapon's Normal Dmg, a critical success its Critical Dmg. When shooting, a normal save blocks a normal success, two normal saves or one critical save block a critical success.",
    CR + '#Shoot',
    true,
  ],
  [
    'rrl',
    '[Rr]e-roll(?:s|ed|ing)?',
    'Re-roll',
    'Core rule',
    'Only possible if a rule allows it. A dice can never be re-rolled more than once, and the new result counts even if it is worse. Attack and defence dice are re-rolled before they are retained or discarded. A dice that was retained without rolling (cover save, Accurate) cannot be re-rolled. If both players can re-roll, they alternate one dice each or pass, starting with the player with initiative.',
    CR + '#Dice-D6-D3-',
    true,
  ],
  [
    'd3',
    '\\d?D3(?:\\+\\d)?',
    'D3',
    'Core rule',
    'Roll one D6 and halve the result, rounding up: 1-2 is 1, 3-4 is 2, 5-6 is 3. With 2D3, roll two dice and add them; with D3+3, add 3 to the result.',
    CR + '#Dice-D6-D3-',
    true,
  ],
  [
    'mvs',
    'Move stat',
    'Move stat',
    'Core rule',
    'The distance an operative can move with the Reposition, Fall Back and Charge actions. It can never be changed to less than 4".',
    CR + '#Datacards',
    true,
  ],
  [
    'svs',
    'Save stat',
    'Save stat',
    'Core rule',
    'The result a defence dice needs to be a success when the operative is shot at.',
    CR + '#Datacards',
    true,
  ],
  [
    'hts',
    '(?:Hit|Atk|(?:Normal |Critical )?Dmg) stats?|(?:Normal|Critical)(?: and Critical)? Dmg',
    'Weapon stats: Atk, Hit, Dmg',
    'Core rule',
    'Atk is the number of attack dice. Hit is the result an attack dice needs to be a success. Dmg is the damage of one success: the first value for a normal success (Normal Dmg), the second for a critical success (Critical Dmg). If a stat changes during an action, the change applies after that action; changes to weapon rules apply at once.',
    CR + '#Datacards',
    true,
  ],
  [
    'whw',
    '[Ww]holly within',
    'Within and wholly within',
    'Core rule',
    'Something is within a distance if any part of it is that far away or less. It is wholly within if every part of it is. For an operative, its base is measured. To an area of the killzone only the horizontal distance counts. A marker that an operative carries is at the same distance as the operative.',
    CR + '#Distances',
    true,
  ],
  [
    'clm',
    '[Cc]limb(?:s|ed|ing)?',
    'Climbing',
    'Core rule',
    'To climb terrain, the operative must be within 1" horizontally and 3" vertically of it, and the terrain must be visible to it. Each climb counts as at least 2" of the move. Add up all vertical distances climbed in the action, then round up once; the climb can continue on the next terrain if that is within 1" horizontally and 3" vertically. A move cannot end midway through a climb. An operative cannot climb during a Dash.',
    CR + '#Reposition',
    true,
  ],
  [
    'jmp',
    '[Jj]ump(?:s|ed|ing)?(?! to)',
    'Jumping',
    'Core rule',
    'When an operative moves off Vantage terrain higher than 2" from the killzone floor, it can jump: up to 4" horizontally from the edge in one straight line. It must then drop or climb from there. A rampart at the edge must be climbed first. When jumping to a terrain feature, a height difference of 1" or less can be ignored.',
    CR + '#Reposition',
    true,
  ],
  [
    'drp',
    '[Dd]rop(?:s|ped|ping)?(?! zones?| down | below)',
    'Dropping',
    'Core rule',
    'Operatives drop when they move off terrain or after a jump. In each action, 2" of the vertical distance they drop is ignored in total, not 2" for each drop.',
    CR + '#Reposition',
    true,
  ],
  [
    'dz',
    '[Dd]rop zones?',
    'Drop zone',
    'Mission rule',
    "The area shown on the map in which a player sets up their operatives before the battle, wholly within it unless a rule says otherwise. It is part of that player's territory.",
    CR,
    true,
  ],
  [
    'terr',
    '[Tt]erritor(?:y|ies)',
    'Territory',
    'Mission rule',
    "The killzone is divided into two territories by the centreline shown on the map. The territory with your drop zone is yours, the other one is your opponent's. Something can be wholly within a territory while it is on the centreline; it is then not within the other territory.",
    CR + '#Distances',
    true,
  ],
  [
    'flo',
    '[Kk]illzone floor',
    'Killzone floor',
    'Core rule',
    'The lowest level of the killzone, the game board itself. Something on a marker that is on the killzone floor is also on the killzone floor.',
    CR + '#Killzone-Floor',
    true,
  ],
  [
    'supp',
    'SUPPORT',
    'SUPPORT',
    'Keyword',
    'Marks rules that help other operatives. It has no effect of its own, but other rules refer to it: a Comms Device, for example, extends the range of SUPPORT rules by 3".',
    CR + '#Keywords',
  ],
  ['=eq|pbar', 'Protective|Portable(?! Barricade)', 'Protective and Portable', '', '', ''],
  [
    'barr',
    'Barred',
    'Barred',
    'Terrain',
    'Visibility through this terrain is only possible if the shooter or the target is within 1" of it.',
    KZR,
  ],
  [
    'door',
    '[Dd]oors?',
    'Door',
    'Terrain · Volkus',
    'A door is Accessible and Heavy terrain. It is ignored for visibility within control range. In Volkus, the Door Fight action allows a fight through it.',
    KZR,
    true,
  ],
  // Team-Begriffe
  [
    'pois',
    'Poison',
    'Poison',
    'Weapon rule · Plague Marines, Raveners',
    "Plague Marines: In the Resolve Attack Dice step, if you inflict damage with any successes, the target (excluding friendly Plague Marines) gains one of your Poison tokens if it doesn't already have one. Whenever an operative that has one of your Poison tokens is activated, inflict 1 damage on it. Raveners: only a critical success that inflicts damage gives the token (of its own kind), and it inflicts D3 damage whenever that operative is activated.",
    ['plague-marines', 'raveners'],
  ],
  [
    'crush',
    'Crush',
    'Crush',
    'Weapon rule · Raveners',
    "Whenever you strike, both players roll a D6; you add 1 if the operative this weapon is used against has a Wounds stat of 9 or less. If your result is higher, inflict the difference as additional damage, no more than 3.",
    'raveners',
  ],
  [
    'storm',
    'STORM',
    'Storm marker, STORM',
    'Marker · Wolf Scouts',
    'Placed with the STRATEGIC GAMBIT Elemental Storm, and moved with it or with Call the Storm. An operative that is wholly within 6" horizontally of the Storm marker is wholly within the STORM. Many rules of the Wolf Scouts depend on it. The tracker does not measure: tap in the activation, or tick the box in an attack, when an operative is wholly within it.',
    'wolf-scouts',
  ],
  [
    'terrc',
    'Terrorchem(?! vial)',
    'Terrorchem',
    'Weapon rule · Nemesis Claw',
    'If you inflict damage with any critical success (also with Devastating), the operative the weapon is used against gains one of your Terrorchem tokens, if it does not have one. Whenever an operative with this token is activated, it suffers D3 damage. An objective marker can carry the token as well, see Poison Objective.',
    'nemesis-claw',
  ],
  [
    'presc',
    'Prescience points?',
    'Prescience points',
    'Operative ability · Nemesis Claw',
    'D3 points in the Ready step, discarded at the end of the Turning Point. Each of these uses costs 1 point and is possible once per Turning Point: Foreboding (skip an activation), Portent (ignore the damage of one Normal Dmg dice on the Visionary), Premonition (1AP: 1CP). Not while the Visionary is incapacitated.',
    'nemesis-claw',
  ],
  [
    'boost',
    'BOOST(?: ZONE| actions?)?',
    'BOOST',
    'Faction rule · Murderwing',
    'In Charge, Fall Back or Reposition during its activation, an operative that is not underneath Vantage terrain can be set up again horizontally within x" instead of moving a straight increment; x belongs to the move distance. BOOST actions come right after it, one per activation. BOOST ZONE: the area between the place where the BOOST began and the place where it was set up.',
    'murderwing',
  ],
  [
    'damn',
    'Damnation points?',
    'Damnation points',
    'Operative ability · Murderwing',
    'The Chaos Lord starts with 1. For a Boon of Damnation the D6 has to be higher than this number, then it gains 1 point. A Boon changes the damage of one attack dice by this number. With 6 points no roll is necessary.',
    'murderwing',
  ],
  [
    'wcb0',
    'Incorporeal Sight',
    'Incorporeal Sight',
    'Boon of Tzeentch · Warpcoven',
    'Its ranged weapons have Saturate. When it is shooting, enemy operatives cannot be obscured.',
    'warpcoven',
  ],
  [
    'wcb1',
    'Time-Walk',
    'Time-Walk',
    'Boon of Tzeentch · Warpcoven',
    '+1" to its Move stat.',
    'warpcoven',
  ],
  [
    'wcb2',
    'Immaterial Flight',
    'Immaterial Flight',
    'Boon of Tzeentch · Warpcoven',
    'Once per Turning Point, during a Charge or Reposition in its activation it can FLY: instead of moving, set it up again wholly within its Move stat, measured horizontally, in a place where it can stand. Only a Charge can end within control range of an enemy operative, and a Charge has no additional distance.',
    'warpcoven',
  ],
  [
    'wcb3',
    'Twist of Fate',
    'Twist of Fate',
    'Boon of Tzeentch · Warpcoven',
    'Its PSYCHIC ranged weapons have Piercing Crits 1.',
    'warpcoven',
  ],
  [
    'wcb4',
    'Echoes from the Warp',
    'Echoes from the Warp',
    'Boon of Tzeentch · Warpcoven',
    'When it counteracts, its order can be changed first.',
    'warpcoven',
  ],
  [
    'wcb5',
    'Warp Swell',
    'Warp Swell',
    'Boon of Tzeentch · Warpcoven',
    '+1 to the Normal Dmg of its melee weapons.',
    'warpcoven',
  ],
  [
    'wcb6',
    'Mutant Appendage',
    'Mutant Appendage',
    'Boon of Tzeentch · Warpcoven',
    'Pick Up Marker and mission actions are possible with an enemy operative within its control range. Once per activation, Pick Up Marker, Place Marker or a mission action costs 1 less AP.',
    'warpcoven',
  ],
  [
    'wcb7',
    'Astral Bombardment',
    'Astral Bombardment',
    'Boon of Tzeentch · Warpcoven',
    'One of its PSYCHIC ranged weapons has Devastating 1; doombolt has 2" Devastating 2 instead. With firestorm or mindburn, select Seek Light or Devastating 1 for each Shoot action.',
    'warpcoven',
  ],
  [
    'wcb8',
    'Master of the Immaterium',
    'Master of the Immaterium',
    'Boon of Tzeentch · Warpcoven',
    'The distances of its PSYCHIC actions are 3" longer. With Temporal Flux only the distance to the selected operative, not the one to the marker.',
    'warpcoven',
  ],
  [
    'wshield',
    'Shield\\*',
    'Shield*',
    'Weapon rule · Deathwatch, Warpcoven',
    'Whenever the operative blocks with this weapon, each block can cancel two unresolved successes instead of one. The tracker does this.',
    '',
  ],
  [
    'mindburn',
    'Mindburn',
    'Mindburn',
    'Weapon rule · Warpcoven',
    'If the weapon inflicts damage with a critical success, the enemy operative gains your Mindburn token until the end of its next activation, or until the weapon is used again: the Hit stat of its weapons is 1 worse, not cumulative with being injured. The tracker does this.',
    'warpcoven',
  ],
  [
    'beam',
    '(?<!Nanoscarab )Beam\\*?',
    'Beam',
    'Weapon rule · Hearthkyn Salvagers',
    'Each retained critical success immediately inflicts D3 damage on each other operative along one beam line, friendly ones too: a targeting line that crosses the base of the target, but no Heavy terrain. Roll separately for each operative; the target itself is not affected. The tracker asks who it is.',
    'hearthkyn-salvager',
  ],
  [
    'forceimpact',
    'Force Impact\\*?',
    'Force Impact',
    'Weapon rule · Hearthkyn Salvagers',
    'When the operative fights with this weapon after a Charge action in the same activation, the weapon has Brutal. The tracker does this.',
    'hearthkyn-salvager',
  ],
  [
    'bipod',
    '(?<!Weapon )Bipod\\*?',
    'Bipod',
    'Weapon rule · Hernkyn Yaegirs',
    'The weapon has Ceaseless if the operative has not moved in this activation, or when it counteracts. It can still move after shooting. The tracker does this.',
    'hernkyn-yaegir',
  ],
  [
    'hypersense',
    'Hypersense\\*?',
    'Hypersense',
    'Weapon rule · Wyrmblade',
    'When the operative shoots with this profile of its weapon, enemy operatives cannot be obscured. The tracker does this.',
    'wyrmblade',
  ],
  [
    'dimban',
    'Dimensional Banishment\\*?',
    'Dimensional Banishment',
    'Weapon rule · Canoptek Circle',
    'After this weapon was used, if it inflicted damage or retained a critical success: roll 2D6. A result above the remaining wounds of the target incapacitates it. Rules that keep operatives in play, such as Medic!, do not prevent this, and no Reanimation marker is placed. It has no effect on Nemesis operatives. The tracker asks for the roll.',
    'canoptek-circle',
  ],
  [
    'magnify',
    'Magnify\\*?',
    'Magnify',
    'Weapon rule · Hierotek Circle',
    'When the target is visible to this operative, another friendly Apprentek or Cryptek that is visible to it can be used: with an Engage order and not within control range of an enemy operative. Whether the target is valid, in cover or obscured is then determined from that other operative, and the weapon has Ceaseless. Distances such as the 8" of Relentless Onslaught are still measured from the operative that shoots. Tick the box in the dice helper.',
    'hierotek-circle',
  ],
  [
    'reanimated',
    'REANIMATED',
    'REANIMATED',
    'Faction term · Hierotek Circle',
    'The operative is set up again within 3" of its Reanimation marker, not within control range of an enemy operative, with 1 wound, an order of your choice and ready. The marker is removed. It no longer counts as incapacitated, so the kill grade of your opponent can go down. If there is no place for it, the roll counts as a 1 or 2.',
    'hierotek-circle',
  ],
  [
    'siphon',
    'Siphon Life',
    'Siphon Life',
    'Weapon rule · Legionaries',
    'Once per Turning Point, when you use this weapon, select one of your operatives visible to and within 6" of the Balefire Acolyte. Each attack dice that inflicts damage lets it regain 1 lost wound, a critical success D3 instead. The tracker asks after the attack who it is.',
    'legionary',
  ],
  [
    'grisly',
    'Grisly [Mm]arker',
    'Grisly marker',
    'Marker · Legionaries',
    'Placed by the Shrivetalon with Grisly Mark, once per battle. Within 3" of it, Pick Up Marker and mission actions cost enemy operatives 1 additional AP, and their total APL counts as 1 lower when control of a marker is determined.',
    'legionary',
  ],
  [
    'custom',
    'Custom(?! bolt)',
    'Custom',
    'Weapon rule · Phobos Strike Team',
    'At the end of the selection of operatives you select up to two of these weapon rules for this weapon, for the whole battle: Balanced, Lethal 5+, Piercing Crits 1, Rending, Saturate.',
    'phobos-strike-team',
  ],
  [
    'haywire',
    'Haywire Mine',
    'Haywire Mine',
    'Marker · Phobos Strike Team, Wolf Scouts',
    'Carried by one operative of the kill team, which can place it and pick it up. It cannot be placed within control range of an enemy operative. The first time another operative has it within its control range, the marker is removed, the APL stat of that operative is 1 lower until the end of its next activation, and it suffers 2D3+3 damage (Wolf Scouts: D3+6 if the marker is wholly within 6" horizontally of their Storm marker). If it is not incapacitated, its action ends, even if that action is not fulfilled.',
    ['phobos-strike-team', 'wolf-scouts'],
  ],
  [
    'btrap',
    'Booby Trap',
    'Booby Trap',
    'Marker · Scout Squad',
    'Forward Scouting: placed more than 6" from the drop zone of the opponent and more than 2" from other markers, access points and Accessible terrain. The first time an enemy operative has it within its control range, the marker is removed and that operative suffers 2D3 damage. If it is not incapacitated, its action ends, even if that action is not fulfilled.',
    'scout-squad',
  ],
  [
    'tripa',
    'Trip Alarm',
    'Trip Alarm',
    'Marker · Scout Squad',
    'Forward Scouting: placed more than 6" from the drop zone of the opponent. In the first and second Turning Point, ranged weapons of your Scouts have Seek when they shoot an enemy operative within 2" of the marker. It is removed in the Ready step of the third Turning Point.',
    'scout-squad',
  ],
  [
    'deto',
    'Detonate',
    'Detonate',
    'Weapon rule · Death Korps, Phobos Strike Team',
    'No valid target is selected. Instead, shoot each operative within 2" of your Mine marker (Explosives marker of the Phobos Strike Team), friendly ones too, unless Heavy terrain is wholly intervening between the two. They cannot be in cover or obscured; roll for each separately. The marker has to be in the killzone and is removed after the action.',
    ['death-korps', 'phobos-strike-team'],
  ],
  [
    'concp',
    'Concealed Position',
    'Concealed Position',
    'Weapon rule · Death Korps, Tempestus Aquilons',
    'The operative can only use this weapon the first time it performs the Shoot action during the battle.',
    ['death-korps', 'tempestus-aquilons'],
  ],
  [
    'salvo',
    'Salvo',
    'Salvo',
    'Weapon rule · Tempestus Aquilons',
    'Select up to two different valid targets that are not within control range of friendly operatives. Shoot each of them, one after the other, with separate attack and defence dice.',
    'tempestus-aquilons',
  ],
  [
    'nfrag',
    'Neutron Fragment',
    'Neutron Fragment',
    'Weapon rule · Vespid Stingwings',
    'If the target is not incapacitated, but at least one attack dice was resolved against it, it gains a Neutron Fragment token. Whenever an operative with such tokens is activated, it suffers D3 damage for each of them, rolled separately.',
    'vespid-stingwings',
  ],
  [
    'psweep',
    'Phase Sweep',
    'Phase Sweep',
    'Weapon rule · Deathwatch',
    'After a Fight action with this profile, if the operative is not incapacitated, it can immediately perform another free Fight action with it, against each enemy operative within its control range once per activation or counteraction.',
    'deathwatch',
  ],
  [
    'nbomb',
    'Neutron Bombardment',
    'Neutron Bombardment',
    'Weapon rule · Vespid Stingwings',
    'Place one of your Neutron Fallout markers within control range of the primary target.',
    'vespid-stingwings',
  ],
  [
    'nfall',
    'Neutron Fallout',
    'Neutron Fallout',
    'Marker · Vespid Stingwings',
    'Once during each enemy operative’s activation, as soon as that operative is within 2" of such a marker, it suffers D3 damage. Several markers are not cumulative.',
    'vespid-stingwings',
  ],
  [
    'skyt',
    'Skytorch',
    'Skytorch',
    'Weapon rule · Vespid Stingwings',
    'Only with Skytorch Assault. No target is selected: shoot each operative in the torch zone (the horizontal area between where it was and where it is now) that is not wholly underneath Vantage terrain, friendly ones too, the furthest one first and each with a roll of its own. Nobody is in cover or obscured.',
    'vespid-stingwings',
  ],
  [
    'tox',
    'Toxic',
    'Toxic',
    'Weapon rule · Plague Marines',
    "Against an enemy operative that had one of your Poison tokens at the start of the action, both of the weapon's Dmg stats are increased by 1.",
    'plague-marines',
  ],
  [
    'blaze',
    'Blaze',
    'Blaze',
    'Weapon rule · Sanctifiers',
    "If a critical success inflicts damage, the target gains one of your Blaze tokens if it doesn't already have one. When it is activated, it suffers D3 damage; then its controlling player chooses: roll a D6 and remove the token on a 3+, or APL −1 until the end of the activation to remove it.",
    'sanctifiers',
  ],
  [
    'dous',
    'Doused',
    'Doused',
    'Token · Sanctifiers',
    'Gained through a Sanctification Orb. Whenever a friendly Sanctifier shoots an operative that has one of your Doused tokens with a weapon that has Blaze, that weapon also has Seek. After it uses such a weapon against that operative, remove the token.',
    'sanctifiers',
  ],
  [
    'serm',
    'SERMON|Sermon',
    'Sermon',
    'Faction Rule · Sanctifiers',
    'A Sanctifier within 3" of a friendly ORATOR (within 6" if the ORATOR is a Confessor) benefits from the SERMON; if it is activated there, this lasts until the end of the activation. Normal and critical damage of 4 or more then inflicts 1 less damage on it.',
    'sanctifiers',
  ],
  [
    'orat',
    'ORATOR',
    'ORATOR',
    'Faction Rule · Sanctifiers',
    'As a Strategic Gambit, select one Sanctifier as the ORATOR; if the Confessor is alive, it must be the Confessor. It remains the ORATOR until you use the gambit again.',
    'sanctifiers',
  ],
  [
    'gore',
    'Gore Tanks?',
    'Gore Tank',
    'Faction Rule · Goremongers',
    'Each Goremonger has a Gore Tank with three levels: empty, half, full; it starts at half. If it incapacitates an operative within its control range or visible within 2", the tank can increase by one level. It decreases by one level for each Sanguavitae rule.',
    'goremonger',
  ],
  [
    'sang',
    'Sanguavitae|SANGUAVITAE',
    'Sanguavitae',
    'Faction Rule · Goremongers',
    'Rules for which the Gore Tank decreases by one level: Rejuvenate (regain D3+1 wounds), Mania (APL +1 until the next activation), Fury (two Fight actions, the second for free), Rake (after a Charge, D3 damage to an enemy operative within control range), Surge (+1" Move for Charge or Reposition), Rage (+1 Atk for melee weapons). Each no more than once, no more than two in total per activation; Mania and Fury not together.',
    'goremonger',
  ],
  [
    'bleed',
    'Bleeding',
    'Bleeding',
    'Token · Goremongers',
    'An enemy operative damaged but not incapacitated by the Inciter with its autopistols gains a Bleeding token. If a Goremonger is within 8" of it when activated or counteracting, it can remove the token and increase its Gore Tank.',
    'goremonger',
  ],
  [
    'drag',
    'Drag(?! to rotate)',
    'Drag',
    'Weapon rule · Goremongers',
    'At the start of the Resolve step, before damage: drag the target up to x" as close as possible to the Impaler, x = unblocked successes × 2, in straight increments. Then you can discard unblocked successes.',
    'goremonger',
  ],
  [
    'wrth',
    'Wreathed',
    'Wreathed',
    'Weapon rule · Sanctifiers',
    "The Miraculist can shoot with this weapon even within enemy control range. It doesn't select a target; it is the primary target itself and only shoots the secondary targets; these are neither in cover nor obscured, and it remains unaffected.",
    'sanctifiers',
  ],
  [
    'psy',
    'PSYCHIC|Psychic',
    'PSYCHIC',
    'Keyword',
    'Marks psychic weapons and actions. Plague Marines can select the same PSYCHIC ranged weapon no more than once per activation.',
    CR + '#Keywords',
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
/* a name that is exactly one of the keywords above keeps that explanation */
/* another language can have its own patterns */
if (LANG) KW.forEach(e => (e[1] = (LANGS[LANG].kw || {})[e[0]] || e[1]));
const KWEX = new RegExp('^(?:' + KW.map(e => e[1]).join('|') + ')$');
const kwKey = e => (e[0][0] === '=' ? e[0].slice(1) : 'kw|' + e[0]);
/* keys of the datacards: names of operatives have a colour of their own */
const KWOP = /^(dct|dcn|xdc|nd)\|/;
const KWNO = 'button,a,label,select,option,textarea,input,summary,h1,.kw,.nokw,canvas,script,style,#info-t,.legend';
/* all keywords in a text: [{ i position, t text, k key of the info pop-up, soft }]. c = context (glCtx) */
function kwFind(s, c, el, root) {
  const L = [];
  let m;
  GLRE.lastIndex = 0;
  while ((m = GLRE.exec(s))) {
    let t = m[0];
    if (!t) {
      GLRE.lastIndex++;
      continue;
    }
    let k,
      e = null;
    if (m[1] || m[m.length - 1]) k = glPick(t, c, el, root, s.slice(0, m.index), s.slice(m.index + t.length));
    else {
      let gi = 2;
      while (m[gi] === undefined) gi++;
      e = KW[gi - 2];
      if (e[0] === 'heavyt' && el.closest('table')) e = KWI.heavyw; /* plain "Heavy" in a list of weapon rules */
      k = kwKey(e);
      if (/^=ctx/.test(e[0])) k = glSame(t, c, el, root) || k;
    }
    if (k && c.g && /^dct\|/.test(k)) [k, t] = glInGame(k, t, s.slice(m.index + t.length), c.g, glTeam(el, root));
    if (!k || k === c.self || (c.title && t === c.title)) continue; /* not to the pop-up that is already open */
    L.push({ i: m.index, t, k, e, soft: !!(e && e[6]) });
  }
  return L;
}
/* marks the keywords below root. x: context of the example game */
function kwify(root, x) {
  if (!root || !root.isConnected) return;
  catify(root);
  if (!GLRE) glBuild();
  const c = glCtx(root, x),
    seen = new Map();
  const w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, {
    acceptNode(n) {
      const p = n.parentElement;
      if (!p || p.closest(KWNO)) return NodeFilter.FILTER_REJECT;
      return /[A-Z]{2}|D3|[A-Za-z]{3}/.test(n.nodeValue) ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_REJECT;
    },
  });
  const nodes = [];
  while (w.nextNode()) nodes.push(w.currentNode);
  nodes.forEach(n => {
    const s = n.nodeValue,
      p = n.parentElement,
      bl = p.closest('p,li,td,dd,dt,h2,h3,h4,div');
    let last = 0,
      frag = null;
    kwFind(s, c, p, root).forEach(({ i, t, k, e, soft }) => {
      if (soft) {
        /* general terms: once per paragraph, otherwise the text is hard to read */
        if (!seen.has(bl)) seen.set(bl, new Set([...bl.querySelectorAll(':scope .kw')].map(y => y.dataset.k)));
        if (seen.get(bl).has(k)) return;
        seen.get(bl).add(k);
      }
      if (!frag) frag = document.createDocumentFragment();
      if (i > last) frag.append(s.slice(last, i));
      const sp = document.createElement('span');
      sp.className = 'kw' + (k === 'kw|eng' ? ' kwE' : k === 'kw|con' ? ' kwC' : KWOP.test(k) ? ' kwO' : '');
      sp.dataset.a = 'info';
      sp.dataset.k = k;
      sp.tabIndex = 0;
      sp.setAttribute('role', 'button');
      sp.title = ((e && e[2]) || t) + ' reveal';
      sp.textContent = t;
      frag.append(sp);
      last = i + t.length;
    });
    if (frag) {
      if (last < s.length) frag.append(s.slice(last));
      if (LANG) [...frag.childNodes].forEach(x => LANGDONE.set(x.firstChild || x, x.textContent));
      n.replaceWith(frag);
    }
  });
  /* in a label the text belongs to its checkbox or field: an info button instead */
  root.querySelectorAll('label').forEach(l => {
    if (l.querySelector('.ib')) return;
    for (const n of [...l.querySelectorAll('*'), l].flatMap(e => [...e.childNodes])) {
      if (n.nodeType !== 3 || n.parentElement.closest('select,button,option')) continue;
      const f = kwFind(n.nodeValue, c, n.parentElement, root)[0];
      if (!f) continue;
      const b = document.createRange().createContextualFragment(ib(f.k, f.t + ' reveal'));
      if (n.parentElement === l && l.classList.contains('f')) {
        /* a field label is a column: keep text and button in one line */
        const sp = document.createElement('span');
        n.before(sp);
        sp.append(n, b);
      } else n.after(b);
      break;
    }
  });
}
let KWOBS = null,
  KWPEND = false;
const KWROOTS = ['score', 'step', 'tut', 'setup', 'kzplace', 'kzinfo', 'p-ops', 'p-dice', 'p-vp', 'p-ploy', 'p-rules', 'info-s', 'info-b'];
function kwRun() {
  KWPEND = false;
  mainAll();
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
    h: `<p>${esc(e[4])}</p>${srcLine(...[].concat(e[5]))}`,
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

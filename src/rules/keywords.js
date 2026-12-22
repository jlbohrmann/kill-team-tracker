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
    "The operative cannot shoot with this weapon if it has moved during this activation or counteraction, and cannot move after using it. Only the named move is allowed, e.g. a Dash with “Heavy (Dash only)”. The Guard action isn't prevented.",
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
    'You can retain up to x attack dice as normal successes without rolling them. Several Accurate rules together count as Accurate 2.',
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
  ['bru', 'Brutal', 'Brutal', 'Weapon rule', 'The enemy can only block with critical successes.', APX],
  [
    'cea',
    'Ceaseless',
    'Ceaseless',
    'Weapon rule',
    'You can re-roll all of your attack dice with one particular result, for example all 2s.',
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
    "After using it, roll a D6. If the result is less than the weapon's Hit stat, the operative suffers damage equal to double the result. With several uses in one action (e.g. Blast), only one roll.",
    APX,
  ],
  [
    'leth',
    'Lethal(?: \\d\\+)?',
    'Lethal x+',
    'Weapon rule',
    'Successes of x+ are critical successes, for example with Lethal 5+ all 5s and 6s.',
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
    'If you retain at least one critical success, you can retain one fail as a normal success.',
    APX,
  ],
  ['rng', 'Range \\d+"', 'Range x', 'Weapon rule', 'Only operatives within x of the active operative can be valid targets.', APX],
  ['rel', 'Relentless', 'Relentless', 'Weapon rule', 'You can re-roll any of your attack dice.', APX],
  [
    'ren',
    'Rending',
    'Rending',
    'Weapon rule',
    'If you retain at least one critical success, you can retain one normal success as a critical success.',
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
    "If you don't retain any critical successes, you can change one normal success to a critical success. Devastating and Piercing Crits then apply, Punishing and Rending don't.",
    APX,
  ],
  [
    'sho',
    'Shock(?! Assault| Array)',
    'Shock',
    'Weapon rule',
    "With the first strike with a critical success in each sequence, also discard one of the enemy's unresolved normal successes, or a critical success if it has none.",
    APX,
  ],
  ['sil', 'Silent', 'Silent', 'Weapon rule', 'The operative can shoot with this weapon even with a Conceal order.', APX],
  [
    'stun',
    'Stun(?! [Gg]renade| test)',
    'Stun',
    'Weapon rule',
    'If you retain at least one critical success, the target has APL −1 until the end of its next activation.',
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
    "Place a carried marker within the operative's control range. If a carrier is incapacitated, it must do this for 0AP before it is removed. Not during the same activation as Pick Up Marker.",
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
    'Like Reposition with an additional 2". The operative can move within enemy control range and must finish there. If it reaches an enemy operative that no friendly operative is within control range of, it cannot leave that operative\'s control range again. Not with a Conceal order, not if already within enemy control range, and not during the same activation as Fall Back or Reposition.',
    CR + '#Charge',
  ],
  [
    'sht',
    'Shoot',
    'Shoot (1AP)',
    'Action',
    'Select a ranged weapon, select a valid target with no friendly operatives within its control range, roll attack and defence dice, resolve damage. Not with a Conceal order (except Silent) and not while within control range of an enemy operative.',
    CR + '#Shoot',
  ],
  [
    'fgt',
    'Fight',
    'Fight (1AP)',
    'Action',
    "Select an enemy operative within control range; it retaliates. Both select a melee weapon and roll simultaneously. Alternating, starting with the attacker, each resolves one success: a strike inflicts damage, a block cancels one of the enemy's unresolved successes. Each assisting friendly operative improves the Hit stat by 1.",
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
    'If all your operatives are expended but your opponent still has ready ones, instead of an activation you can have one of your expended operatives with an Engage order perform a 1AP action for free (not Guard). Each operative only once per TP, moving no more than 2". Optional.',
    CR + '#Counteract',
  ],
  // Orders und Grundbegriffe
  [
    'eng',
    'Engage',
    'Engage',
    'Order',
    'The operative acts as normal and can counteract. It is a valid target as soon as it is visible; in cover, however, it gets a cover save.',
    CR + '#Orders',
  ],
  [
    'con',
    'Conceal',
    'Conceal',
    'Order',
    'The operative cannot perform Shoot or Charge and cannot counteract. In exchange, it is not a valid target while in cover. All operatives are set up with Conceal; the order is changed when activating.',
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
    'An operative is in cover if intervening terrain is within its control range, but not if the other operative is within 2". With a Conceal order it is not a valid target while in cover. With an Engage order it is a valid target but gets a cover save: one defence dice counts as a normal success without being rolled.',
    CR + '#Cover',
  ],
  [
    'obs',
    '[Oo]bscured',
    'Obscured',
    'Core rule',
    'An operative is obscured if intervening Heavy terrain is more than 1" from both operatives. When shooting it, the attacker discards one success of their choice, and all critical successes count as normal successes.',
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
    'If an operative has fewer than half its starting wounds, it is injured: Move −2" and its weapons\' Hit stat is worsened by 1.',
    CR + '#Damage',
  ],
  [
    'inc',
    '[Ii]ncapacitated',
    'Incapacitated',
    'Core rule',
    "When an operative's wounds are reduced to 0, it is incapacitated and removed from the killzone. If a rule allows it to act first, it can perform no more than one free action (except Place Marker).",
    CR + '#Damage',
  ],
  [
    'mk',
    '[Cc]ontest(?:s|ed|ing)?',
    'Contesting and controlling markers',
    'Core rule',
    "Operatives contest markers within their control range. A side controls a marker if the total APL of its operatives there is higher than the enemy's. Control doesn't change during an action. An operative carrying a marker contests and controls it alone.",
    CR + '#Markers',
  ],
  [
    'apl',
    'APL',
    'APL',
    'Core rule',
    'Action Point Limit: how many action points an operative can spend per activation. Each action only once per activation.',
    CR + '#Datacards',
  ],
  [
    'gam',
    '[Ss]trategic Gambits?|STRATEGIC GAMBIT',
    'Strategic Gambit',
    'Core rule',
    'In the Gambit step of the Strategy phase, players alternate, initiative first, using a Strategic Gambit or passing until both pass in succession. Most are Strategy Ploys. Each gambit only once per TP.',
    CR + '#3.-Gambit',
  ],
  [
    'cr',
    'Command Re-roll',
    'Command Re-roll',
    'Firefight Ploy · 1CP',
    'After an attack or defence roll, re-roll one of your dice. A dice can never be re-rolled more than once.',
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
    'Larger terrain. If it is intervening, it can make an operative obscured.',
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
    'Upper levels operatives can be placed on; also Light terrain. When an operative shoots from there at an Engage target at least 2" lower, its weapon has Accurate 1, Accurate 2 if 4" or more lower. Lower Conceal targets cannot use Light terrain for cover, but keep the cover save (or two, or one critical). Heavy terrain connected to the Vantage surface of the shooter or target doesn\'t make it obscured.',
    KZR + '#Vantage',
  ],
  [
    'accs',
    'Accessible',
    'Accessible',
    'Terrain',
    'Operatives can move through this terrain, but it costs an additional 1". Only the centre of the base needs to fit through.',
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
    "If the weapon inflicts damage when resolving, the target (not a friendly Plague Marine) gains one of your Poison tokens if it doesn't already have one. When an operative with your Poison token is activated, it suffers 1 damage.",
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
    'Gained through Sanctification Orbs. When a Sanctifier shoots an enemy operative with your Doused token with a Blaze weapon, the weapon has Seek. Then the token is removed.',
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

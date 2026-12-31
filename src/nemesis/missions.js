/* nemesis/missions: Missions of the Nemesis Dossier, the Ambull and the Archivist: NMIS (texts, points, map, actions) and which mode offers them */
const NPTS = (n, s, m, l) =>
  `Then set up the other NPOs wholly within NPO territory, each with a Conceal order: ${n} points without a NEMESIS NPO, ${s} with a small, ${m} with a medium, ${l} with a large one. Unused points go into the NPO reinforcement pool`;
const NREDGE = 'Each reinforcement must be set up ready, with a Conceal order and with its base touching the NPO killzone edge.';
const NGAMT = `NPO STRATEGIC GAMBIT in each Turning Point after the first: add D3 points to the NPO reinforcement pool, then set up NPO reinforcements from that pool. ${NREDGE}`;
const NNOT = 'An operative cannot perform this action during the first Turning Point, or while within control range of an enemy operative';
const NSECT = `One objective marker the active operative controls is secured by your kill team until the opponent's kill team secures that marker. ${NNOT}. A NEMESIS operative cannot perform it.`;
const NNEMVP = 'At the end of the battle: 2VP if the enemy NEMESIS operative is incapacitated, or 1VP if it is injured but not incapacitated.';
const NTHIRD = 'After the last player has activated and before the first player activates again';
const NMIS = {
  jo1: {
    /* goal, how it works, end: the first lines of its info box */
    br: ["Score at least 5VP, 7VP for a major victory.", "An operative that controls an objective marker performs Sabotage Nexus (1AP, from Turning Point 2, not within control range of an enemy operative) and scores 1VP. Each marker counts once per Turning Point. The third time in the same Turning Point also gives a Sabotage point, which cancels an activation card of the NPOs.", "After four Turning Points."],
    set: 'jo',
    pk: 'Joint Ops',
    nr: '01',
    n: 'Erosion of Power',
    a: 'Erosion-of-Power',
    tp: 4,
    pts: { N: 15, S: 11, M: 8, L: 5 },
    vp: true,
    sum: "Sabotage the NPOs' objective markers. Each sabotage scores 1VP; after four Turning Points the VP total decides.",
    setup: ['Set up the NEMESIS NPO (if any) wholly within the NPO drop zone', NPTS(15, 11, 8, 5)],
    gam: ['d3', NGAMT],
    act: [
      [
        'Sabotage Nexus',
        '1AP',
        `One objective marker the active operative controls is sabotaged until the end of the Turning Point. If this is the third time this action has been performed during this Turning Point, you gain 1 Sabotage point. Whenever an NPO activation card is drawn, you can spend 1 Sabotage point to discard that card without resolving its effects and skip that NPO activation. ${NNOT}, or if that marker has already been sabotaged during this Turning Point. Only player operatives (excluding NEMESIS) can perform it.`,
      ],
    ],
    rules: [],
    vic: 'The battle ends at the end of the fourth Turning Point. You score 1VP whenever a player operative performs the Sabotage Nexus action. Result by total VP: 7–9 major win, 5–6 minor win, 3–4 minor loss, 0–2 major loss.',
    res: [
      [7, 'Major victory', 'jo4o'],
      [5, 'Minor victory', 'jo2'],
      [3, 'Minor defeat', 'jo3'],
      [0, 'Major defeat', 'jo4d'],
    ],
  },
  jo2: {
    /* goal, how it works, end: the first lines of its info box */
    br: ["Control two objective markers and contest the third at the end.", "Half of your operatives stay beside the table. In Turning Point 2 you select the left or right killzone edge with your gambit; when these operatives are activated, they enter from there. The marker in your territory nearest to that edge is removed.", "From the end of Turning Point 4 you can end the battle after any Turning Point. The markers at that moment decide."],
    set: 'jo',
    pk: 'Joint Ops',
    nr: '02',
    n: 'Outmanoeuvre',
    a: 'Outmanoeuvre',
    tp: 0,
    minTP: 4,
    pts: { N: 14, S: 10, M: 8, L: 5 },
    sum: 'Half your kill team outflanks and arrives from Turning Point 2 at a neutral killzone edge. At the end, control two objective markers and contest the third.',
    setup: [
      'Set up the NEMESIS NPO (if any) wholly within the NPO drop zone',
      NPTS(14, 10, 8, 5),
      'Set up half of your operatives as normal. The remaining half must be set up outflanking: place them to one side instead of in the killzone',
    ],
    gam: ['d3', NGAMT],
    rules: [
      [
        'Reserve',
        'When you set up your operatives before the battle, half must be set up as normal. The remaining half must be set up outflanking: place them to one side instead of in the killzone. Whenever an outflanking operative is activated during the first Turning Point, it is immediately expended.',
      ],
      [
        'Outflank',
        'Your STRATEGIC GAMBIT in the second Turning Point: select a neutral killzone edge to also be the outflank edge. Remove the objective marker within player territory that is nearest to that edge from the killzone. Then, whenever an outflanking operative is activated, set it up with an order of your choice wholly within player territory with its base touching the outflank edge (it is no longer outflanking), and continue its activation as normal.',
      ],
    ],
    vic: 'At the end of any Turning Point after the third, you can choose to end the battle. The result depends on the objective markers at that moment. Win: player operatives control two markers and contest the third. Minor loss: they control two and do not contest the third. Major loss: they control one or none.',
    resSel: [
      ['Two markers controlled, the third contested', 'Victory', 'jo4o'],
      ['Two markers controlled, the third not contested', 'Minor defeat', 'jo1'],
      ['No more than one marker controlled', 'Major defeat', 'jo3'],
    ],
  },
  jo3: {
    /* goal, how it works, end: the first lines of its info box */
    br: ["Get at least half of your operatives over the escape edge, three quarters for a major victory.", "First an operative that controls the objective marker performs Coordinate Extraction (1AP, from Turning Point 2). The app then rolls which edge is the escape edge: left, right or the one of the NPOs. From now on an operative wholly within NPO territory can move over that edge. It has escaped as soon as any part of its base crosses it. Tap “has escaped” in its activation.", "When none of your operatives are left in the killzone."],
    set: 'jo',
    pk: 'Joint Ops',
    nr: '03',
    n: 'Ambush',
    a: 'Ambush',
    tp: 0,
    pts: { N: 13, S: 9, M: 7, L: 5 },
    sum: 'You are surrounded. Coordinate the extraction at the objective marker, then get as many operatives as possible over the escape edge.',
    setup: ['Set up the NEMESIS NPO (if any) with its base touching the NPO killzone edge', NPTS(13, 9, 7, 5)],
    gam: [
      'amb3',
      `NPO STRATEGIC GAMBIT in each Turning Point after the first: add 1 point to the NPO reinforcement pool, or D3 points if a player operative has performed the Coordinate Extraction action. Then set up NPO reinforcements from that pool. ${NREDGE}`,
    ],
    act: [
      [
        'Coordinate Extraction',
        '1AP',
        `Randomly determine one killzone edge (excluding the players' edge) to be the escape edge. ${NNOT}, if it does not control the objective marker, or if this action has already been performed during the battle. Only player operatives (excluding NEMESIS) can perform it.`,
      ],
    ],
    rules: [
      [
        'Ambush Advantage',
        'Whenever an NPO is shooting or fighting during the same Turning Point in which it was set up, its weapons have the Accurate 1 weapon rule.',
      ],
      [
        'Escape',
        'Once the escape edge has been determined, player operatives can move over that edge while wholly within NPO territory. If any part of their base does, they are removed from the killzone and have escaped.',
      ],
    ],
    vic: 'The battle ends when every player operative is either incapacitated or has escaped. Result by the number of player operatives that escaped: three quarters or more major win, half or more minor win, less than half major loss.',
    resEsc: [
      [0.75, 'Major victory', 'jo2'],
      [0.5, 'Minor victory', 'jo1'],
      [0, 'Major defeat', 'jo4d'],
    ],
  },
  jo4: {
    /* goal, how it works, end: the first lines of its info box */
    br: ["As the Offence, move an objective marker to location 3. As the Defence, prevent it.", "There is no mission action. At the end of each Turning Point, whoever controls a marker can move it by one location: the Offence from 1 to 2 to 3, the Defence back again. Both markers start at 1.", "After five Turning Points. One marker at 3 is a victory for the Offence, otherwise the Defence wins."],
    set: 'jo',
    pk: 'Joint Ops',
    nr: '04',
    n: 'Strongpoint Assault',
    a: 'Strongpoint-Assault',
    tp: 5,
    pts: { N: 13, S: 9, M: 7, L: 5 },
    roles: true,
    sum: 'The Offence moves two objective markers along the locations 1 → 2 → 3, the Defence moves them back. After five Turning Points their locations decide.',
    setup: [
      'Set up the NEMESIS NPO (if any) wholly within its assigned drop zone',
      'Then set up the other NPOs as described for their role (Offence/Defence), each with a Conceal order: 13 points without a NEMESIS NPO, 9 with a small, 7 with a medium, 5 with a large one. Unused points go into the NPO reinforcement pool',
      'Defence operatives must be set up wholly within the Defence drop zone. Any Offence operatives can be set up in reserve instead: place them to one side instead of in the killzone',
    ],
    gam: [
      'd3',
      'NPO STRATEGIC GAMBIT in each Turning Point after the first: add D3 points to the NPO reinforcement pool, then set up NPO reinforcements from that pool. Each must be set up ready with a Conceal order. If the NPOs are the Offence: wholly within the Offence drop zone. If they are the Defence: wholly within the Base area and with the Defence killzone edge within its control range.',
    ],
    rules: [
      [
        'Offence/Defence',
        'You take the role of Offence or Defence, the NPOs take the other one. The previous mission determines this; in a one-off game you choose or randomise. Defence operatives set up before the battle must be wholly within the Defence drop zone.',
      ],
      [
        'Reserve',
        'When Offence operatives are set up before the battle, any of them can be set up in reserve: place them to one side instead of in the killzone. They are activated as normal in the Firefight phase. Whenever one is activated, set it up with an order of your choice wholly within the Offence drop zone (it is no longer in reserve), then continue its activation as normal.',
      ],
      [
        'Safeguard Munition Routes',
        'There are two objective markers; each starts at a location marked 1 on the map. At the end of each Turning Point: if the Offence controls an objective marker, they can move it to the next location (1 to 2, or 2 to 3). If the Defence controls one, they can move it to the previous location (3 to 2, or 2 to 1).',
      ],
      [
        'Threat Principle',
        "Whenever an NPO performs an action in which it moves, contesting an objective marker that NPOs don't control is a high priority (if possible).",
      ],
    ],
    vic: 'The battle ends at the end of the fifth Turning Point. At least one marker at location 3: major win for the Offence, major loss for the Defence. None at 3, but both at 2: minor loss for the Offence, minor win for the Defence. None at 3 and no more than one at 2: major loss for the Offence, major win for the Defence.',
  },
  amb1: {
    /* goal, how it works, end: the first lines of its info box */
    br: ["Remove as many objective markers as you can, then escape.", "An operative that controls a marker performs Eliminate Assets (1AP, from Turning Point 2): the marker is removed, you score 1VP, and a card of the Intruder deck is drawn. Your operatives escape by moving over your own killzone edge; any part of the base is enough. Tap “has escaped” in the activation.", "When none of your operatives are left. The NPOs score 1VP for each marker left and for each third of your operatives that was incapacitated. More VP win."],
    set: 'amb',
    pk: 'Ambull',
    nr: '01',
    n: 'The Hidden Enemy',
    a: 'The-Hidden-Enemy',
    tp: 0,
    vp: true,
    src: 'ambull',
    three: true,
    sum: 'Three-way battle: you eliminate assets and escape, Sentry NPOs hunt you, and the Ambull bursts from the ground.',
    setup: [
      'Set up 1 Ambull and 2 Borewyrm Infestations in reserve: place them to one side. They arrive via the Intruder deck',
      'Set up D6+10 points of Sentry NPOs with a Conceal order, each wholly within alternating NPO drop zones, starting with a random one',
    ],
    gam: [
      'd3',
      `Sentry NPO STRATEGIC GAMBIT in each Turning Point after the first: add D3 points to the NPO reinforcement pool, then set up NPO reinforcements from that pool. ${NREDGE}`,
    ],
    act: [
      [
        'Eliminate Assets',
        '1AP',
        `One objective marker the active operative controls is removed from the killzone. Whenever an operative finishes performing this action, a card must be drawn from the Intruder deck unless it is empty. ${NNOT}. Only player operatives (excluding NEMESIS) can perform it.`,
      ],
    ],
    rules: [
      [
        'Player order',
        'Whenever you would determine initiative, establish an order instead: roll one D6 each for the player(s) and for each NPO side. The highest result is first, the second highest second, and so on; tied sides keep rolling between them. Sides activate in the Firefight phase in this order.',
      ],
      [
        'NPO activation',
        'The Ambull and the Borewyrms are activated with the Ambull activation deck (cards 1–8): a card is drawn if any of them is in the killzone. Sentry NPOs are activated according to the threat principle and cannot counteract.',
      ],
      [
        'Intruder deck',
        'Cards 9–13. At the end of each Turning Point after the first, and whenever an operative finishes performing a mission action (excluding Operate Hatch), draw a card unless the deck is empty, resolve it and remove it from the game.',
      ],
      [
        'Escape',
        'Player operatives can move over the player killzone edge. If any part of their base does, they are removed from the killzone and have escaped.',
      ],
    ],
    vic: 'The battle ends when all player operatives have escaped or been incapacitated. You score 1VP for each objective marker removed from the killzone. The NPOs together score 1VP for each that has not been removed, and 1VP for each third of your starting operatives that is incapacitated. More VP wins; a tie is a draw.',
  },
  arc1: {
    /* goal, how it works, end: the first lines of its info box */
    br: ["Bring the marker out of the Vault and back into your own territory.", "Pick it up in the Vault with the Pick Up Marker action. The Archivist walks to the Vault on your side, but from Turning Point 2 a roll decides whether he changes sides. A carrier cannot perform Dash.", "After five Turning Points. You win if one of your operatives carries the marker in your territory."],
    set: 'arc',
    pk: 'The Archivist',
    nr: '01',
    n: 'Betrayal',
    a: 'Betrayal',
    tp: 5,
    kz: 'tombworld',
    src: 'archivist',
    sum: 'With the Archivist as your ally, you retrieve an artefact from a vault. Sooner or later he betrays you.',
    setup: [
      'Set up 15 points of NPOs wholly within NPO territory but not within the Vault, each with a Conceal order',
      'Set up the Archivist wholly within your drop zone at the point marked “A” at the start of the Archivist’s Path. He starts the battle as a friendly player operative',
    ],
    gam: [
      'd3p2',
      'NPO STRATEGIC GAMBIT in each Turning Point after the first: set up D3+2 points of NPOs wholly within NPO territory but not within the Vault.',
    ],
    rules: [
      [
        'Archivist’s Path',
        'Whenever the Archivist is activated as a player operative, he must move along the Archivist’s Path towards the Vault; you make all other decisions. Once he is an NPO, he follows his behaviour and moves without following the path.',
      ],
      [
        'Xenotech Vault',
        'Operatives cannot be set up within the Vault while its hatchway is closed. Player operatives can perform the Pick Up Marker action on the objective marker within the Vault. While a player operative carries that marker, it cannot be removed from the killzone and set up again, and it cannot perform the Dash action.',
      ],
      [
        'Betrayal',
        'In the Ready step of each Strategy phase after the first, roll one D6 and add (cumulative): 1 if two or more player operatives are closer to the player killzone edge than the Archivist is; 1 in the third or fourth Turning Point; 2 if a player operative is carrying the objective marker. On a 7+, or if it is the fifth Turning Point, the Archivist becomes an NPO for the rest of the battle and is an enemy operative to all other operatives.',
      ],
      [
        'Threat Principle',
        'Whenever the Archivist NPO performs an action in which he moves, moving closer to the objective marker is a high priority (if possible).',
      ],
    ],
    vic: "The battle ends at the end of the fifth Turning Point. Win: a player operative is carrying the objective marker and is in player territory. Otherwise a draw if the Archivist NPO isn't contesting the marker. Loss: the Archivist NPO is contesting the marker, or the marker isn't within player territory.",
  },
  no1: {
    /* goal, how it works, end: the first lines of its info box */
    br: ["Secure more objective markers than the opponent.", "An operative that controls a marker performs Secure (1AP, from Turning Point 2). The marker stays yours until the opponent secures it.", "Four Turning Points. From the second on, each marker you have secured scores 1VP at the end of the Turning Point. The enemy Nemesis is worth 2VP incapacitated, 1VP injured."],
    set: 'no',
    pk: 'Nemesis Ops',
    nr: '01',
    n: 'Territorial Gains',
    a: 'Territorial-Gains',
    tp: 4,
    sum: 'Both players set up the terrain themselves and secure objective markers. From Turning Point 2, each secured marker scores 1VP every Turning Point.',
    rules: [
      [
        'Terrain Features',
        'Don\'t set up terrain as normal; the map is only an example. Pair up terrain features of similar size, ideally with the same Heavy or Light type; with an odd number, discard the additional one. Starting with the player with initiative, alternate selecting one feature from each pair for your own terrain pool; the opponent gets the other one. Then, starting with the player with initiative, alternate setting up one feature at a time: wholly within your own territory and more than 2" from killzone edges and other terrain features.',
      ],
      [
        'Objective Markers',
        'Set up after the terrain, all on the killzone floor. The player without initiative sets up one marker on the centreline, equally between each player\'s territory and more than 6" from the killzone edges. Then, starting with the player with initiative, each player sets up one wholly within their territory and more than 3" from their drop zone, the killzone edges and other objective markers.',
      ],
    ],
    act: [['Secure', '1AP', NSECT]],
    vic: `At the end of each Turning Point after the first: 1VP for each objective marker secured by your kill team. ${NNEMVP}`,
  },
  no2: {
    /* goal, how it works, end: the first lines of its info box */
    br: ["Hold the left and right half (flanks) of the Holding player's territory.", "There is no mission action. Your operatives contest a flank while wholly within it; the higher total APL controls it. Half of the Manoeuvring player's operatives enter from a side edge in Turning Point 2.", "Four Turning Points. At the end of the third and fourth: 2VP for each flank you control, 1VP for each you only contest. The enemy Nemesis is worth 2VP incapacitated, 1VP injured."],
    set: 'no',
    pk: 'Nemesis Ops',
    nr: '02',
    n: 'Flanking Strike',
    a: 'Flanking-Strike',
    tp: 4,
    sum: "The Manoeuvring player outflanks with half of their kill team. The two flanks in the Holding player's territory are scored.",
    rules: [
      [
        'Reserve',
        'When the Manoeuvring player sets up their operatives before the battle, half must be set up as normal. The remaining half must be set up outflanking: place them to one side instead of in the killzone. Whenever an outflanking operative is activated in the first Turning Point, expend it. In the second Turning Point, set it up with an order of your choice wholly within Manoeuvring player territory with its base touching a neutral killzone edge (it is no longer outflanking), then continue its activation as normal.',
      ],
      [
        'Flanks',
        'Holding player territory is divided into two flanks (left and right, see map). Friendly operatives contest a flank while wholly within it. They control it if the total APL stat of those contesting it is higher than that of enemy operatives; use the Control stat for NEMESIS operatives. An operative within Manoeuvring player territory is not contesting a flank.',
      ],
    ],
    vic: `At the end of the third and fourth Turning Point: 2VP for each flank friendly operatives control, 1VP for each flank they contest but don't control. ${NNEMVP}`,
  },
  no3: {
    /* goal, how it works, end: the first lines of its info box */
    br: ["Secure objective markers and control the killzone quarters in enemy territory.", "An operative that controls a marker performs Secure (1AP, from Turning Point 2). The operatives of the Manoeuvring player start in reserve and enter from the edges of their territory.", "Four Turning Points. At the end of the third and fourth: 2VP for each secured marker, 1VP for each quarter in enemy territory that you control. The enemy Nemesis is worth 2VP incapacitated, 1VP injured."],
    set: 'no',
    pk: 'Nemesis Ops',
    nr: '03',
    n: 'Counterassault',
    a: 'Counterassault',
    tp: 4,
    sum: 'The Advancing player pushes forward; the Manoeuvring player arrives entirely from reserve. Secured markers and killzone quarters in enemy territory are scored.',
    rules: [
      [
        'Objective Markers',
        'After the terrain has been set up, each player sets up one objective marker, starting with the Advancing player (the map is only an example): on the killzone floor, on the centre of the objective line, and more than 3" from the killzone edges and the opponent\'s territory.',
      ],
      [
        'Reserve',
        'Before the battle, the Manoeuvring player cannot set up any operatives in the killzone. They can set up any in reserve instead: place them to one side. Whenever one is activated, set it up with an order of your choice wholly within Manoeuvring player territory with its base touching a killzone edge (a NEMESIS operative: the Manoeuvring player killzone edge). It is no longer in reserve; continue its activation as normal.',
      ],
      [
        'Table Quarters',
        'The killzone is quartered by the centreline and the objective line. Friendly operatives contest a killzone quarter while wholly within it. They control it if the total APL stat of those contesting it is higher than that of enemy operatives; use the Control stat for NEMESIS operatives.',
      ],
    ],
    act: [['Secure', '1AP', NSECT]],
    vic: `At the end of the third and fourth Turning Point: 2VP for each objective marker secured by your kill team, and 1VP for each killzone quarter wholly within the opponent's territory that friendly operatives control. ${NNEMVP}`,
  },
  no4: {
    /* goal, how it works, end: the first lines of its info box */
    br: ["The Advancing player demolishes the three objective markers, the Holding player protects them.", "An Advancing operative that controls a marker performs Demolish (1 to 3AP, from Turning Point 2): one D6 for each AP, and a 3+ removes the marker.", "After Turning Point 4, sometimes later. Each marker left scores 2VP for the Holding player, each removed one 2VP for the Advancing player. The enemy Nemesis is worth 2VP incapacitated, 1VP injured."],
    set: 'no',
    pk: 'Nemesis Ops',
    nr: '04',
    n: 'Fracture Defences',
    a: 'Fracture-Defences',
    tp: 4,
    ext: true,
    sum: "The Advancing player must demolish the Holding player's three objective markers. At the end, each marker scores 2VP for one of the two sides.",
    rules: [
      [
        'Defensive Terrain',
        'The Advancing player has initiative before the battle. When setting up the killzone, the Holding player can change the position of terrain features wholly within their territory. Each one changed must be set up again wholly within their territory and more than 2" from other terrain features.',
      ],
      [
        'Objective Markers',
        'After the terrain, the Holding player sets up three objective markers (the map is only an example): one wholly within their drop zone, the other two wholly within their territory and more than 2" from their drop zone. Each on the killzone floor, more than 2" from the killzone edges and more than 4" from each other.',
      ],
      [
        'Reserve',
        'When the Advancing player sets up their operatives before the battle, they can set up any in reserve instead: place them to one side. Whenever one is activated, choose one. Either set it up with an order of your choice wholly within Advancing player territory with its base touching a killzone edge; it is treated as performing the Dash action (spend the AP), then continue its activation as normal. Or expend it. Operatives still in reserve at the end of the battle are incapacitated.',
      ],
      [
        'Besieged',
        'In the Initiative step of each Strategy phase, the Advancing player can re-roll their initiative roll. At the end of each Turning Point after the third, if they have friendly operatives within Holding player territory, they can roll one D6: on a 3+, the game continues for another Turning Point.',
      ],
    ],
    act: [
      [
        'Demolish',
        '1–3AP',
        `Roll a number of D6 equal to the AP you spend on this action. If any result is a 3+, remove one objective marker the active operative controls from the killzone. ${NNOT}. Only the Advancing player's operatives (excluding NEMESIS) can perform it.`,
      ],
    ],
    vic: `At the end of the battle, the Holding player scores 2VP for each objective marker in the killzone; the Advancing player scores 2VP for each that isn't. ${NNEMVP}`,
  },
  amb2: {
    /* goal, how it works, end: the first lines of its info box */
    br: ["Siphon power from the objective markers while the Ambull attacks both teams.", "An operative that controls a marker performs Siphon Power (1AP, from Turning Point 2) for 1VP, no more than 2VP per Turning Point and once per marker. Each time a card of the Intruder deck is drawn, which can bring the Ambull.", "After four Turning Points. Also 2VP for incapacitating the Ambull and 1VP for each Borewyrm marker your operatives carry at the end."],
    set: 'amb',
    pk: 'Ambull',
    nr: '02',
    n: 'Decaying Generatorium',
    a: 'Decaying-Generatorium',
    tp: 4,
    src: 'ambull',
    third: 'amb',
    sum: 'Two kill teams siphon power cells while the Ambull and its Borewyrms attack both as a third party.',
    rules: [
      [
        'NPOs',
        `The Ambull and two Borewyrm Infestations are third party operatives, set up in reserve. They arrive via the Intruder deck. ${NTHIRD}, a card is drawn from the Ambull activation deck if one of these NPOs is in the killzone.`,
      ],
      [
        'Intruder deck',
        'Cards 9–13. At the end of each Turning Point after the first, and whenever an operative finishes performing a mission action, draw a card unless the deck is empty, resolve it and remove it from the game.',
      ],
      [
        'Modified Threat Principle',
        'Whenever an NPO performs an action, its target is the closest visible player operative it could fight or move towards according to its behaviour (or simply the closest if none are visible). If operatives of both players are equally close, roll off: the winner decides which is the target. The opponent of the player who controls the target controls the NPO for that action. They must make every effort to charge or fight the target if the NPO can, and otherwise move it as specified in Drawn to Energy.',
      ],
      [
        'Drawn to Energy',
        'Whenever the Ambull or a Borewyrm performs the Reposition or Dash action, move it towards the closest objective marker instead (if possible). It still performs Fight and Charge ahead of those actions, as per its behaviour.',
      ],
      [
        'Sickening Emissions',
        'Whenever a friendly player operative has an objective marker within its control range, you cannot re-roll its attack or defence dice.',
      ],
    ],
    act: [
      [
        'Siphon Power',
        '1AP',
        `One objective marker the active operative controls is siphoned. Whenever an operative finishes performing this action, a card must be drawn from the Intruder deck unless it is empty. ${NNOT}, or if that marker has already been siphoned during this Turning Point.`,
      ],
    ],
    vic: 'The battle ends at the end of the fourth Turning Point; the most VP wins, a tie is a draw. 1VP whenever a friendly operative performs Siphon Power (max. 2VP per Turning Point). 2VP if a friendly operative incapacitates the Ambull. Whenever a Borewyrm is incapacitated, place a Borewyrm marker underneath the centre of its base; player operatives can pick it up. At the end of the battle: 1VP for each Borewyrm marker friendly operatives are carrying.',
  },
  arc2: {
    /* goal, how it works, end: the first lines of its info box */
    br: ["Control the most infocore markers at the end.", "Operatives pick up the markers with the Pick Up Marker action. You gain Negotiation points for markers that the enemy controls, and with them you bid for control of the Archivist's next activation.", "After four Turning Points. 1VP for each marker you control, 1VP for incapacitating the Archivist."],
    set: 'arc',
    pk: 'The Archivist',
    nr: '02',
    n: 'Negotiation',
    a: 'Negotiation',
    tp: 4,
    src: 'archivist',
    third: 'arc',
    sum: 'Both teams recover infocores. The Archivist plays both sides against each other and helps whoever offers the most.',
    rules: [
      [
        'NPOs',
        `The Archivist is a third party operative. In the Ready step of the second Strategy phase, set him up ready with a Conceal order, touching the centre of a random neutral killzone edge (or as close as possible). ${NTHIRD}, a card is drawn from his activation deck if he is in the killzone.`,
      ],
      [
        'Infocore Extraction',
        'Player operatives (excluding the Archivist) can perform the Pick Up Marker action on infocore markers. Operatives with an APL stat of 3 or more (ignoring all changes) can carry two at a time. At the end of each Turning Point, each player gains Negotiation points equal to the number of infocore markers enemy operatives control.',
      ],
      [
        'Negotiation',
        'Each time the Archivist would activate as a result of his deck, each player secretly bids any number of their own Negotiation points (0 is allowed); reveal simultaneously. The player with the higher bid spends the points they bid and controls the Archivist as a friendly player operative for that activation. If neither bid is higher, he remains an NPO, activates as normal and follows his behaviour.',
      ],
      [
        'Modified Threat Principle',
        'Whenever the Archivist NPO performs an action, his target is the closest player operative within his control range. If there is none, it is the closest visible player operative controlling an infocore marker that he could fight, shoot or move towards (or simply the closest if none are visible). If several are equally close, roll off: the winner decides. The opponent of the player who controls the target controls the Archivist for that action and must make every effort to fight, shoot or move towards that target. If no player operative controls an infocore marker and no player is controlling him, skip the activation and discard the card.',
      ],
    ],
    vic: 'The battle ends at the end of the fourth Turning Point; the most VP wins, a tie is a draw. 1VP if a friendly operative incapacitates the Archivist. At the end of the battle: 1VP for each infocore marker friendly operatives control.',
  },
};
/* missions whose killzone is not switched on (order.json) are not offered */
const NJOM = ['jo1', 'jo2', 'jo3', 'jo4', 'amb1', 'arc1'].filter(k => KZ[NMIS[k].kz || 'volkus']),
  NVSM = ['no1', 'no2', 'no3', 'no4', 'amb2', 'arc2'];
const NSTRAT = { 1: 'Advance', 2: 'Hold', 3: 'Manoeuvre' };

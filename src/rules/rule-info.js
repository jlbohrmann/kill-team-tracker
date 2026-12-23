/* rules/rule-info: Texts of the info pop-ups (own summaries) */
/* ================= RULE INFO (eigene Zusammenfassungen) ================= */
const OPN1 = 'Not in the first TP and not while within control range of an enemy operative.';
const OPC = {
  Secure: {
    act: [
      [
        'Secure',
        '1AP',
        'An objective marker the active operative controls is secured by your kill team until your opponent secures it.',
        OPN1,
      ],
    ],
    vp: [
      'At the end of each TP from TP2: 1VP if at least one marker is secured by you.',
      'Additionally 1VP if you have secured more markers than your opponent.',
    ],
  },
  Loot: {
    act: [['Loot', '1AP', 'An objective marker the active operative controls is looted.', OPN1 + ' Each marker only once per TP.']],
    vp: ['1VP per Loot action by your operatives, no more than 2VP per TP.'],
  },
  Transmission: {
    act: [
      [
        'Initiate Transmission',
        '1AP',
        'An objective marker the active operative controls is transmitting until the start of the next TP.',
        OPN1,
      ],
    ],
    vp: [
      'At the end of each TP from TP2: 1VP if you control at least one transmitting marker.',
      'Additionally 1VP if you control more transmitting markers than your opponent.',
    ],
  },
};
const OPX = {
  ao26: {
    Secure: OPC.Secure,
    Loot: OPC.Loot,
    Transmission: OPC.Transmission,
    'Align Data-Spirits': {
      add: ['In the Ready step of each TP from TP2, each objective marker your operatives control is aligned to your team for that TP.'],
      act: [
        [
          'Convert Data-Spirit',
          '1AP',
          'A controlled marker aligned to your opponent loses its alignment. Or: a controlled, unaligned marker is aligned to your team for this TP.',
          OPN1,
        ],
      ],
      vp: ['At the end of each TP from TP2: 1VP per marker aligned to your team, no more than 2VP per TP.'],
    },
    'Sacred Ground': {
      add: ["At the end of each TP from TP2, each objective marker you control that isn't consecrated yet is consecrated by you."],
      act: [
        [
          'Desecrate',
          '1AP',
          'A controlled marker your opponent consecrated loses its consecration.',
          'Not in the first TP, not if an enemy operative contests the marker, not while within control range of an enemy operative.',
        ],
      ],
      vp: [
        'At the end of each TP, after consecrating: 1VP per marker you control and consecrated yourself.',
        '1VP per Desecrate action by your operatives.',
      ],
    },
    'Key Extraction': {
      act: [
        [
          'Extract Key',
          '1AP',
          "If the active operative controls your opponent's objective, it then carries your key marker. For the rest of the battle your operatives can pick up the key with Pick Up Marker.",
          OPN1 + ' Only once per battle for your team.',
        ],
      ],
      add: ['The operative carrying the key cannot perform Dash and cannot be set up again more than 6" away.'],
      vp: [
        'At the end of each TP from TP2: 1VP if you control more objective markers than your opponent.',
        '1VP for the Extract Key action.',
        'At the end of the battle: 1VP if you contest your key (without Extract Key: the enemy objective), 2VP if you control it.',
      ],
    },
    'Signal Pulse': {
      act: [
        [
          'Direct Signal',
          '1AP',
          'A controlled objective marker is activated for this TP.',
          OPN1 + " Only once per TP for your team and not on a marker that's already activated.",
        ],
      ],
      vp: [
        'For each Direct Signal action: 1VP if you control 2 objective markers, 2VP with 3 markers.',
        'At the end of each TP from TP2: 1VP if you control an activated marker.',
      ],
    },
    'Unlock Archeotech': {
      add: ["Each player objective starts with that player's unlock token."],
      act: [
        [
          'Input Code',
          '1AP',
          "If you control your own objective, take your unlock token from it and place it on the centre objective or on your opponent's objective.",
          OPN1,
        ],
      ],
      vp: [
        'At the end of each TP from TP2: 1VP if you control more objective markers than your opponent.',
        'First Input Code action: 1VP (token on the centre) or 2VP (token on the enemy objective).',
        'At the end of the battle: if you control the marker with your token, 2VP in the centre, 3VP on the enemy objective.',
      ],
    },
    'Sequence Code': {
      add: [
        'In the Ready step of each TP from TP2, each player places a code number from 1 to 6 on their own objective (initiative first), then the player with the initiative places one on the centre objective. No number twice in the same TP.',
        'At the end of each TP, the numbers on markers you control are added to your code sequence. All other numbers are removed.',
      ],
      vp: [
        'At the end of the battle: remove duplicate numbers and sort the rest. You score VP equal to the length of the longest unbroken run.',
        'Example: 1, 4, 5, 5, 6 gives the run 4-5-6, so 3VP.',
      ],
    },
    Sabotage: {
      rev: 'First Sabotage action.',
      add: [
        'At the end of each TP, each of your sabotage markers controlled by enemy operatives is deactivated until you control it again.',
      ],
      act: [
        [
          'Sabotage',
          '1AP',
          'Place a sabotage marker within the operative\'s control range: wholly within enemy territory and within 1" of Heavy terrain. Not at the same terrain feature as another of your sabotage markers (in close quarters killzones, not in the same room).',
          OPN1 + ' No more than twice for your team.',
        ],
      ],
      vp: ["At the end of each TP from TP2: 1VP per sabotage marker that isn't deactivated."],
    },
    'Place Devices': {
      rev: 'First Place Device action.',
      add: ['All operatives can pick up your device markers with Pick Up Marker. The marker is then destroyed.'],
      act: [
        [
          'Place Device',
          '1AP',
          "Place a device marker within the operative's control range.",
          OPN1 + ' Not if two of your device markers are already placed or carried.',
        ],
      ],
      vp: [
        'At the end of each TP from TP2: 1VP per device marker in the killzone within 4" of an enemy operative contesting an objective marker. The same enemy operative doesn\'t count for both markers.',
      ],
    },
    'Intercept Enemy Plans': {
      rev: 'First Intercept Enemy Plans action.',
      act: [
        [
          'Intercept Enemy Plans',
          '1AP',
          'An enemy operative within 3" that is a valid target for the operative is intercepted until the end of the TP. The operative then carries a plan marker.',
          OPN1 +
            ' Not if it is already carrying a marker, no more than twice per TP for your team, and not on an enemy operative that is already intercepted.',
        ],
      ],
      vp: ['At the end of each TP, remove all plan markers, including carried ones: 1VP for each your operatives control at that time.'],
    },
    'Scout Ahead': {
      rev: 'First use of the Strategic Gambit.',
      add: [
        'As a Strategic Gambit from TP2: select three friendly operatives (none that are ignored for the Kill Op). Your opponent selects two of them as your scouts for this TP. If only one or two are left, they are automatically scouts.',
      ],
      vp: [
        'At the end of each TP from TP2: 1VP if both scouts are wholly within enemy territory, not within control range of enemy operatives and more than 6" from each other.',
        'Additionally 1VP per scout within 4" of the enemy drop zone (same conditions).',
        'No more than 2VP per TP.',
      ],
    },
    'Flare Signal': {
      rev: 'First use of the Strategic Gambit.',
      add: [
        'As a Strategic Gambit from TP2: place two flare site markers wholly within enemy territory, more than 2" from the centreline and from neutral killzone edges and more than 3" from your other flare markers.',
      ],
      act: [
        [
          'Flare',
          '1AP',
          'A flare site marker the operative contests is fired.',
          'Not while within control range of an enemy operative. Each marker only once per battle.',
        ],
      ],
      vp: ['1VP per fired flare marker, no more than 2VP per TP.'],
    },
    'Scan Enemy Position': {
      rev: 'First Scan Enemies action.',
      act: [
        [
          'Scan Enemies',
          '1AP',
          'Place a scanner marker within control range. It gains scan points equal to the unmodified APL of all enemy operatives within 4".',
          OPN1 + ' Not within 6" of another of your scanners, no more than twice per TP.',
        ],
      ],
      vp: ['At the end of each TP from TP2, you can remove any scanners you control. 6+ scan points in total: 1VP, 8+ points: 2VP.'],
    },
    Seekers: {
      rev: 'First use of the Strategic Gambit.',
      add: [
        'As a Strategic Gambit from TP2: select three friendly operatives (none that are ignored for the Kill Op). Your opponent selects two of them as your Seekers for this TP.',
      ],
      vp: [
        "At the end of each TP: 1VP per objective marker contested by a Seeker that isn't within control range of an enemy operative. For 2VP, the Seekers must contest different objectives.",
      ],
    },
    'Secure Perimeter': {
      rev: 'As a Strategic Gambit in TP2.',
      vp: [
        'At the end of each TP from TP2: 1VP if no enemy operatives are wholly within your territory.',
        '1VP if your operatives within 1" of the centreline have a higher total APL than your opponent\'s.',
      ],
    },
    Ritual: {
      rev: 'First use of the Strategic Gambit.',
      add: [
        'As a Strategic Gambit in TP2: place your ritual site marker wholly within enemy territory, more than 5" from neutral killzone edges.',
        "For your control of this marker, friendly operatives within enemy control range don't count (enemy operatives count as normal).",
      ],
      vp: ['At the end of each TP from TP2: 1VP if you control the ritual site marker, 1 more VP if no enemy operatives contest it.'],
    },
    'Targeted for Elimination': {
      rev: 'First use of the Strategic Gambit.',
      add: [
        'As a Strategic Gambit from TP2: select three enemy operatives (none that are ignored for the Kill Op). Your opponent selects two of them as your targets for this TP.',
      ],
      vp: ['1VP whenever a friendly operative incapacitates one of those targets.'],
    },
    'Blood Rites': {
      rev: 'First use of the Strategic Gambit.',
      add: [
        'As a Strategic Gambit in TP2: place three ceremony markers in the killzone, more than 4" from each other.',
        'When an enemy operative is incapacitated (not ignored for the Kill Op), select one of your ceremony markers within 3" of it that isn\'t blooded yet: it becomes “blooded”.',
      ],
      act: [
        [
          'Blood Ritual',
          '1AP',
          'A blooded ceremony marker the operative contests also becomes “anointed”.',
          'Not while within control range of an enemy operative.',
        ],
      ],
      vp: ['At the end of the battle: 1VP per blooded marker, 1 more VP for each that is also anointed.'],
    },
    Trophies: {
      rev: 'First trophy marker placed.',
      add: [
        'Up to six times per battle: when an enemy operative is incapacitated (not ignored for the Kill Op), place a trophy marker within its control range before it is removed.',
      ],
      act: [['Claim Trophy', '1AP', 'Remove a trophy marker the operative controls.', OPN1]],
      vp: ['1VP per Claim Trophy action, no more than 2VP per TP.'],
    },
  },
  ao25: {
    Secure: OPC.Secure,
    Loot: OPC.Loot,
    Transmission: OPC.Transmission,
    Orb: {
      add: ['At the start of the battle, the orb token is on the centre objective.'],
      act: [
        [
          'Move Orb',
          '1AP',
          'If the operative controls the objective with the orb: from the centre objective, place it on a player objective of your choice; from a player objective, back on the centre.',
          OPN1,
        ],
      ],
      vp: ['At the end of each TP from TP2: 1VP per controlled objective marker without the orb token.'],
    },
    'Stake Claim': {
      rev: 'At the start of the Gambit step of each Strategy phase from TP2.',
      add: [
        'At the start of the Gambit step from TP2, each player (initiative first) selects an objective marker and a claim: either your operatives control it at the end of the TP, or no enemy operatives contest it at the end of the TP.',
        'Each marker must be selected exactly once per battle.',
      ],
      vp: [
        'At the end of each TP from TP2: 1VP if you control more objective markers than your opponent.',
        '1VP if your claim is correct.',
      ],
      n: 'With the official errata from November 2026.',
    },
    'Energy Cells': {
      add: [
        'Objective markers can be picked up with Pick Up Marker: in TP2 for 2 additional AP, in TP3 for 1 additional AP (not free, not reduced), in TP4 as normal.',
        'An operative carrying an objective marker cannot be set up again more than 6" away.',
      ],
      vp: [
        'At the end of each TP from TP2: 1VP if you control more objective markers than your opponent.',
        'At the end of the battle: 1VP per objective marker your operatives are carrying.',
      ],
    },
    Download: {
      act: [
        [
          'Download',
          '1AP',
          'The centre objective or the enemy objective the operative controls is downloaded.',
          'Not in TP1 and TP2, not while within control range of an enemy operative. Each objective only once per battle.',
        ],
      ],
      vp: [
        "At the end of each TP from TP2: 1VP if you control more objective markers than your opponent. Downloaded markers don't count.",
        'Download in TP3: 1VP. Download in TP4: 2VP.',
      ],
    },
    Data: {
      act: [
        [
          'Compile Data',
          '1AP',
          'A controlled objective marker gains 1 data point (keep count with a dice).',
          OPN1 + ' Only once per TP per marker.',
        ],
        [
          'Send Data',
          '1AP',
          'Remove all data points from a controlled objective marker.',
          'Only in TP4, not while within control range of an enemy operative, and only if the marker has data points.',
        ],
      ],
      vp: [
        "At the end of TP2 and TP3: 1VP if your operatives performed more Compile Data actions this TP than your opponent's.",
        'Send Data: VP equal to the data points removed.',
      ],
    },
    Reboot: {
      add: [
        'During the battle setup, number the objective markers 1 to 3.',
        'At the start of each Gambit step, both players select a number in secret (dice in hand) and reveal simultaneously. Same choice: that marker is inert this TP. Different choices: the marker not selected is inert.',
      ],
      act: [['Reboot', '2AP', 'An inert objective marker the operative controls is no longer inert.', OPN1]],
      vp: ["At the end of each TP from TP2: 1VP per controlled objective marker. Inert markers don't count."],
    },
    'Plant Devices': {
      rev: 'First Plant Device action.',
      act: [
        [
          'Plant Device',
          '1AP',
          'A controlled objective marker gains one of your device tokens.',
          OPN1 + ' Not if the marker already has one of your tokens.',
        ],
      ],
      vp: [
        'At the end of each TP from TP2: 1VP if the enemy objective has your device token.',
        '1VP for each other objective marker with your token that enemy operatives contest.',
        'No more than 2VP per TP.',
      ],
    },
    'Steal Intelligence': {
      rev: 'First incapacitated enemy operative.',
      add: [
        'When an enemy operative is incapacitated, place an intelligence marker within its control range before it is removed.',
        'Your operatives can pick it up. Each can carry two intelligence markers, or one and one other marker.',
      ],
      vp: [
        'At the end of each TP from TP2: 1VP if your operatives are carrying at least one intelligence marker.',
        'At the end of the battle: 1VP per carried intelligence marker.',
      ],
    },
    'Track Enemy': {
      rev: 'First VP from this op.',
      add: [
        'An enemy operative is tracked if it is a valid target for a friendly operative within 6". That operative needs a Conceal order, must not be a valid target for that enemy operative itself and must not be within enemy control range.',
      ],
      vp: [
        'At the end of each TP from TP2: one tracked enemy operative 1VP (2VP in TP4), two or more tracked enemy operatives 2VP.',
        'No more than 2VP per TP.',
      ],
    },
    Flank: {
      rev: 'As a Strategic Gambit.',
      add: [
        "Divide the killzone into a left and a right flank: the line runs like the centreline, but from the centre of your killzone edge to the centre of your opponent's.",
        "An operative contests a flank if it is wholly within it and wholly within enemy territory. You control it if your operatives there have a higher total APL than your opponent's.",
      ],
      vp: [
        'After revealing, at the end of each TP from TP2: 1VP per controlled flank. In TP4, 2VP for a flank you also controlled at the end of TP3.',
        'No more than 2VP per TP.',
      ],
    },
    Retrieval: {
      rev: 'First VP from this op.',
      act: [
        [
          'Retrieve',
          '1AP',
          "If the operative controls an objective marker your team hasn't searched yet, it then carries a retrieval marker, and the objective marker counts as searched. Retrieval markers can be picked up.",
          OPN1 + ' Not if it is already carrying a marker.',
        ],
      ],
      vp: [
        '1VP when your team searches an objective marker for the first time.',
        'At the end of the battle: 1VP per carried retrieval marker.',
      ],
    },
    'Scout Enemy Movement': {
      rev: 'First Scout action.',
      act: [
        [
          'Scout',
          '1AP',
          'A ready enemy operative that is visible and more than 6" away is observed until the Ready step of the next Strategy phase.',
          'Not with an Engage order, not in the first TP, not while within control range of an enemy operative.',
        ],
      ],
      vp: [
        'At the end of each TP from TP2: 1VP per observed enemy operative visible to your operatives (no matter who scouted it).',
        'No more than 2VP per TP.',
      ],
    },
    'Plant Banner': {
      rev: 'On the Plant Banner action.',
      act: [
        [
          'Plant Banner',
          '1AP',
          'Place your banner marker within control range: wholly within enemy territory and more than 5" from neutral killzone edges. All operatives can pick it up.',
          OPN1 + ' Only once per battle.',
        ],
      ],
      vp: [
        "At the end of each TP from TP2: 1VP if the banner is wholly within enemy territory and you control it, 2VP if additionally no enemy operatives contest it. A carried banner doesn't count.",
      ],
    },
    Martyrs: {
      rev: 'First friendly operative incapacitated while contesting an objective marker.',
      add: ['That marker then gains a martyr token. This only applies the first time each operative is incapacitated.'],
      vp: [
        'At the end of each TP from TP2: if you contest a marker with martyr tokens, you can remove any of them. 1VP per token, 2VP if you also control the marker.',
        'No more than 2VP per TP.',
      ],
    },
    Envoy: {
      rev: 'First selection of an envoy.',
      add: [
        'As a Strategic Gambit from TP2: select a friendly operative as the envoy until the next Ready step. Never the same one twice and none that are ignored for the Kill Op.',
      ],
      vp: [
        "At the end of each TP from TP2: 1VP if the envoy is wholly within enemy territory and not within enemy control range. 2VP if it also hasn't lost any wounds this TP.",
      ],
    },
    Rout: {
      rev: 'First VP from this op.',
      vp: [
        'If a friendly operative within 6" of the enemy drop zone incapacitates an enemy operative: 1VP, 2VP if the enemy operative had a Wounds stat of 12 or more.',
        'No more than 2VP per TP.',
      ],
    },
    'Sweep & Clear': {
      rev: 'First enemy operative incapacitated while contesting an objective, or first Clear action.',
      add: ['When an enemy operative contesting an objective marker is incapacitated, that marker is “swept” until the next Ready step.'],
      act: [['Clear', '1AP', 'A controlled objective marker is “cleared” for this TP.', OPN1]],
      vp: [
        'At the end of each TP from TP2: if the centre or enemy objective is cleared and no enemy operatives contest it, 1VP, 2VP if it is also swept.',
        '1VP if you control a swept marker.',
        'No more than 2VP per TP.',
      ],
    },
    Dominate: {
      rev: 'First enemy operative incapacitated by a friendly operative.',
      add: ['Each kill gives the friendly operative a dominate token, two for enemy operatives with a Wounds stat of 13 or more.'],
      vp: [
        "At the end of TP3 and TP4, you can remove tokens from friendly operatives in the killzone that aren't incapacitated: 1VP per token, no more than 3VP per TP.",
      ],
      n: 'With the official errata from November 2026.',
    },
  },
};
const CDX = {
  Devastator: 'Whenever a friendly Angels of Death operative is shooting an operative more than 6" from it, its weapons have Balanced.',
  Tactical: 'Whenever a friendly Angels of Death operative is shooting an operative within 6" of it, its weapons have Balanced.',
  Assault: 'Whenever a friendly Angels of Death operative is fighting or retaliating, its weapons have Balanced.',
};
const CTX = {
  Aggressive:
    "This operative's melee weapons have Rending: if you retain any critical successes, you can retain one of your normal successes as a critical success instead.",
  Dueller:
    'Whenever this operative is fighting or retaliating, each of your normal successes can block one unresolved critical success (unless the enemy operative\'s weapon has Brutal).',
  Resolute: "You can ignore any changes to this operative's APL stat, and it isn't affected by the Shock weapon rule of enemy operatives.",
  Stealthy:
    'Whenever an operative is shooting this operative, if you can retain any cover saves, you can do one of these: retain one additional cover save, or retain one cover save as a critical success instead. Not cumulative with improved cover saves from Vantage terrain.',
  Mobile: 'This operative can perform the Fall Back action for 1 less AP. It can also perform the Charge action while within control range of an enemy operative, and can leave that control range to do so; the normal requirements for the move then apply.',
  Hardy: 'Whenever an operative is shooting this operative, defence dice results of 5+ are critical successes.',
  Sharpshooter:
    'Whenever this operative is shooting during an activation in which it hasn\'t performed the Charge, Fall Back or Reposition action, its bolt weapons have Accurate 1 and Severe. Not when counteracting: that is no activation.',
  'Siege Specialist': "This operative's ranged weapons have Saturate. Whenever it is fighting or retaliating, enemy operatives cannot assist.",
};
function ctDet(list) {
  list = (list && list.length ? list : Object.keys(CTX)).filter(k => CTX[k]);
  return `<div class="ctds">${list.map(k => `<details class="ctd"><summary>${esc(k)}</summary><p>${esc(CTX[k])}</p></details>`).join('')}</div>`;
}

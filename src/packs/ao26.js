/* packs/ao26: Approved Ops 2026: Crit Ops and Tac Ops, their full text and what the app does with them */
const opEnemyMk = s => (opOwnMk(1 - s) == null ? 'the objective marker of the opponent' : opMkName(opOwnMk(1 - s)));
/* aligned in the Ready step, changed by Convert Data-Spirit */
function opAlign(i, tp) {
  let w = ((g().rd || {})[tp] || {})['al' + i];
  if (w === 2) w = null;
  opEv('Convert Data-Spirit', null, tp)
    .filter(e => e.m === i)
    .forEach(e => (w = w == null ? e.s : w === e.s ? w : null));
  return w == null ? null : w;
}
function opHoly(i, tp) {
  let w = null;
  for (let t = 1; t <= tp; t++) {
    if (opEv('Desecrate', null, t).some(e => e.m === i)) w = null;
    if (w == null && t > 1 && opEnd(t) && opCtl(i, t) < 2) w = opCtl(i, t);
  }
  return w;
}
function opTokAt(s, tp) {
  const e = opEv('Input Code', s).find(x => x.tp <= tp),
    w = e ? (e.v === 'c' ? 2 : 1 - s) : s,
    i = opOwnMk(w);
  return i == null ? null : i;
}
const opCode = tp => opAll().map(i => ((g().rd || {})[tp] || {})['co' + i]);
function opSeq(s, tp) {
  const r = [];
  for (let t = 2; t <= tp; t++) opHas(s, t).forEach(i => opCode(t)[i] && r.push(opCode(t)[i]));
  return r.sort();
}
function opRun(l) {
  const S1 = new Set(l);
  let best = 0;
  S1.forEach(n => {
    let k = 0;
    while (S1.has(n + k)) k++;
    best = Math.max(best, k);
  });
  return best;
}
/* scanners that are still there after Turning Point tp */
const opScan = (s, tp) => {
  let l = [];
  for (let t = 1; t <= tp + 1; t++) {
    if (t <= tp) l = l.concat(opEv('Scan Enemies', s, t)).filter(e => !(opAns(t, 'scan' + s) || []).includes(e.e));
    else l = l.concat(opEv('Scan Enemies', s, t));
  }
  return l;
};
addPack('ao26', {
  sh: 'AO 2026',
  n: 'Approved Ops 2026',
  url: 'the-rules/approved-ops-2026',
  kill: KT_B,
  prim: true,
  cards: true,
  crit: [
    ['Secure', 'From TP2, at the end of each Turning Point: 1VP if you have secured any markers, +1VP if you have secured more than your opponent.'],
    ['Loot', '1VP per Loot action by your operatives, max. 2VP per Turning Point.'],
    ['Transmission', 'From TP2, at the end of each Turning Point: 1VP if you control any transmitting markers, +1VP if you control more of them than your opponent.'],
    ['Align Data-Spirits', '1VP per marker aligned to you this Turning Point, max. 2VP per Turning Point.'],
    ['Sacred Ground', 'At the end of each Turning Point: 1VP for each marker you control that you consecrated. 1VP per Desecrate action.'],
    ['Key Extraction', 'From TP2, at the end of each Turning Point: 1VP if you control more markers than your opponent. 1VP for Extract Key. At the end of the battle: 1VP if you contest your key marker, 2VP if you control it.'],
    ['Signal Pulse', '1–2VP per Direct Signal action (depending on controlled markers), +1VP per Turning Point for activated markers.'],
    [
      'Unlock Archeotech',
      '1VP per Turning Point for more markers, 1–2VP for the first Input Code, 2–3VP at the end for your unlock token.',
    ],
    ['Sequence Code', 'At the end, VP for the longest run of consecutive, different numbers in your code sequence.'],
  ],
  tac: {
    Infiltration: [
      [
        'Sabotage',
        'First Sabotage action',
        "From TP2, at the end of each Turning Point: 1VP for each of your sabotage markers (enemy territory, within 1\" of Heavy terrain) that isn't deactivated.",
      ],
      ['Place Devices', 'First Place Device action', 'From TP2, at the end of each Turning Point: 1VP per device marker within 4" of an enemy operative that contests an objective marker (a different one for each device).'],
      ['Intercept Enemy Plans', 'First Intercept action', 'At the end of each Turning Point: 1VP for each of your plan markers your operatives control. Then all are removed.'],
    ],
    Recon: [
      [
        'Scout Ahead',
        'First use of the gambit',
        'From TP2, at the end of each Turning Point: 1VP if both scouts are wholly within enemy territory, +1VP per scout within 4" of the enemy drop zone (not within enemy control range, more than 6" from each other). Max. 2VP per Turning Point.',
      ],
      ['Flare Signal', 'First use of the gambit', '1VP per fired flare marker, max. 2VP per Turning Point.'],
      ['Scan Enemy Position', 'First Scan Enemies action', 'From TP2, at the end of each Turning Point, remove scanner markers you control: 1VP for 6 or more scan points in total, 2VP for 8 or more.'],
    ],
    Security: [
      ['Seekers', 'First use of the gambit', 'At the end of each Turning Point: 1VP for each objective marker contested by a Seeker that isn\'t within enemy control range.'],
      ['Secure Perimeter', 'Reveal in TP2', 'From TP2, at the end of each Turning Point: 1VP if no enemy operatives are wholly within your territory, 1VP if your total APL within 1" of the centreline is greater than your opponent\'s.'],
      ['Ritual', 'First use of the gambit', 'From TP2, at the end of each Turning Point: 1VP if you control your ritual site marker, +1VP if no enemy operatives contest it.'],
    ],
    'Seek & Destroy': [
      ['Targeted for Elimination', 'First use of the gambit', '1VP per incapacitated marked target.'],
      ['Blood Rites', 'First use of the gambit', 'At the end of the battle: 1VP per blooded ceremony marker, +1VP for each that is also anointed.'],
      ['Trophies', 'First trophy placement', '1VP per Claim Trophy action, max. 2VP per Turning Point.'],
    ],
  },
  /* full text: rev = revealed when, add = additional rules, act = mission actions [name, AP, effect, conditions], vp */
  OPX: {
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
  OPSC: {
    'Align Data-Spirits': {
      max: 2,
      ready: 'align',
      act: [
        {
          k: 'Convert Data-Spirit',
          mk: (i, s) => (opAlign(i, g().tp) === s ? 'already aligned to your team' : ''),
        },
      ],
      mks: (i, tp) => (opAlign(i, tp) == null ? null : { t: 'aligned', o: opAlign(i, tp) }),
      vp: (s, tp, end) => (end && tp > 1 ? opAll().filter(i => opAlign(i, tp) === s).map(i => [1, opMkName(i) + ' aligned']) : []),
    },
    'Sacred Ground': {
      act: [
        {
          k: 'Desecrate',
          mk: (i, s) => (opHoly(i, g().tp) !== 1 - s ? 'not consecrated by the opponent' : ''),
          ask: e => ({ t: `Does an operative of ${pname(1 - e.s)} contest ${opMkName(e.m)}?`, o: [[0, 'No']], bad: 'Yes, so it is not possible' }),
        },
      ],
      ctl: tp => (tp > 1 ? opAll() : []),
      mks: (i, tp) => (opHoly(i, tp) == null ? null : { t: 'consecrated', o: opHoly(i, tp) }),
      vp: (s, tp, end) =>
        opEv('Desecrate', s, tp)
          .map(() => [1, 'Desecrate action'])
          .concat(end && tp > 1 ? opHas(s, tp).filter(i => opHoly(i, tp) === s).map(i => [1, opMkName(i) + ' controlled and consecrated']) : []),
    },
    'Key Extraction': {
      act: [{ k: 'Extract Key', no: s => (opEv('Extract Key', s).length ? 'already performed in this battle' : ''), t: s => `It has to control ${opEnemyMk(s)}. It then carries your key and can no longer Dash.`, car: 1 }],
      ctl: tp => (tp > 1 ? opAll() : []),
      q: (s, tp) =>
        opFinal(tp)
          ? [
              {
                k: 'key' + s,
                t: opEv('Extract Key', s).length ? `End of the battle: the key marker of ${pname(s)}` : `End of the battle, no key was extracted: ${opEnemyMk(s)}`,
                o: [
                  [2, `${pname(s)} controls it`],
                  [1, `${pname(s)} only contests it`],
                  [0, 'Neither'],
                ],
              },
            ]
          : [],
      vp: (s, tp, end) =>
        opEv('Extract Key', s, tp)
          .map(() => [1, 'Extract Key action'])
          .concat(end && tp > 1 ? opMore(s, tp) : [], end && opAns(tp, 'key' + s) ? [[opAns(tp, 'key' + s), opAns(tp, 'key' + s) === 2 ? 'key controlled at the end' : 'key contested at the end']] : []),
    },
    'Signal Pulse': {
      act: [
        {
          k: 'Direct Signal',
          no: s => (opEv('Direct Signal', s, g().tp).length ? 'already performed in this Turning Point' : ''),
          mk: i => (opEv('Direct Signal', null, g().tp).some(e => e.m === i) ? 'already activated' : ''),
          ask: e => ({ t: `How many objective markers does ${pname(e.s)} control now, this one included?`, o: opNum(1, opMkN()) }),
        },
      ],
      ctl: tp => opEv('Direct Signal', null, tp).map(e => e.m),
      mks: (i, tp) => {
        const e = opLast(opEv('Direct Signal', null, tp), x => x.m === i);
        return e && { t: 'activated' };
      },
      vp: (s, tp, end) =>
        opEv('Direct Signal', s, tp)
          .filter(e => e.v > 1)
          .map(e => [Math.min(2, e.v - 1), `Direct Signal with ${e.v} markers`])
          .concat(
            end &&
              opHas(
                s,
                tp,
                opEv('Direct Signal', null, tp).map(e => e.m),
              ).length
              ? [[1, 'an activated marker controlled']]
              : [],
          ),
    },
    'Unlock Archeotech': {
      act: [
        {
          k: 'Input Code',
          no: s => (opEv('Input Code', s).length ? 'the unlock token has already been moved' : ''),
          t: s => `It has to control ${opOwnMk(s) == null ? 'your own objective marker' : opMkName(opOwnMk(s))}.`,
          ask: e => ({
            t: 'Where does the unlock token go?',
            o: [
              ['c', 'To the centre objective, 1VP'],
              ['e', 'To the enemy objective, 2VP'],
            ],
          }),
        },
      ],
      ctl: tp => (tp > 1 ? opAll() : []),
      q: (s, tp) => (opFinal(tp) && opEv('Input Code', s).length && opOwnMk(s) == null ? [{ k: 'tok' + s, t: `Does ${pname(s)} control the marker with their unlock token?`, o: YN }] : []),
      mks: (i, tp) => {
        const l = [0, 1].filter(s => opTokAt(s, tp) === i);
        return l.length ? { t: 'unlock token of ' + l.map(pname).join(' and '), o: l.length === 1 ? l[0] : null } : null;
      },
      vp: (s, tp, end) => {
        const e = opEv('Input Code', s)[0],
          at = e && e.tp <= tp ? opTokAt(s, tp) : null,
          own = e && end && opFinal(tp) && (at == null ? opAns(tp, 'tok' + s) === 1 : opCtl(at, tp) === s);
        return (e && e.tp === tp ? [[e.v === 'c' ? 1 : 2, 'Input Code action']] : []).concat(
          end && tp > 1 ? opMore(s, tp) : [],
          own ? [[e.v === 'c' ? 2 : 3, 'marker with the unlock token controlled at the end']] : [],
        );
      },
    },
    'Sequence Code': {
      ready: 'code',
      ctl: tp => (tp > 1 ? opAll() : []),
      mks: (i, tp) => {
        const n = opEnd(tp) ? null : opCode(tp)[i];
        return n ? { t: 'code ' + n } : null;
      },
      vp: (s, tp, end) => {
        if (!end || !opFinal(tp)) return [];
        const n = opRun(opSeq(s, tp));
        return n ? [[n, `code sequence ${opSeq(s, tp).join(', ')}`]] : [];
      },
    },
  },
  OPST: {
    Sabotage: {
      act: [{ k: 'Sabotage', no: s => (opEv('Sabotage', s).length > 1 ? 'already performed twice' : ''), t: () => 'Place the marker within its control range, wholly within enemy territory, within 1" of Heavy terrain, not at the terrain feature of your other sabotage marker.' }],
      q: (s, tp) =>
        tp < 2
          ? []
          : opEv('Sabotage', s).map((e, i) => ({
              k: `sab${s}|${i}`,
              t: `Sabotage marker ${i + 1} of ${pname(s)}: does ${pname(1 - s)} control it, or did ${pname(1 - s)} control it earlier and ${pname(s)} has not controlled it since?`,
              o: [
                [0, 'Yes, it is disabled'],
                [1, 'No, it counts'],
              ],
            })),
      vp: (s, tp, end) => (end && tp > 1 ? opEv('Sabotage', s).flatMap((e, i) => (opAns(tp, `sab${s}|${i}`) ? [[1, `sabotage marker ${i + 1}`]] : [])) : []),
    },
    'Place Devices': {
      act: [{ k: 'Place Device', t: () => 'Place the marker within its control range. No more than two of your device markers can be in the killzone or carried.' }],
      q: (s, tp) =>
        tp > 1 && opEv('Place Device', s).length
          ? [{ k: 'dev' + s, t: `How many device markers of ${pname(s)} are within 4" of an operative of ${pname(1 - s)} that contests an objective marker? A different operative for each.`, o: opNum(0, Math.min(2, opEv('Place Device', s).length)) }]
          : [],
      vp: (s, tp, end) => (end && opAns(tp, 'dev' + s) ? [[opAns(tp, 'dev' + s), 'device markers near enemy operatives on objectives']] : []),
    },
    'Intercept Enemy Plans': {
      act: [
        {
          k: 'Intercept Enemy Plans',
          no: (s, a, o) => ((o.tok || {}).carry ? 'already carries a marker' : opEv('Intercept Enemy Plans', s, g().tp).length > 1 ? 'already performed twice in this Turning Point' : ''),
          ask: e => {
            const u = opEv('Intercept Enemy Plans', e.s, g().tp).map(x => x.v);
            return { t: 'Which enemy operative? It has to be a valid target within 3".', o: opOpts(opMe(1 - e.s).filter(o => !u.includes(o.id))) };
          },
          car: 1,
        },
      ],
      q: (s, tp) => {
        const n = opEv('Intercept Enemy Plans', s, tp).length;
        return n ? [{ k: 'plan' + s, t: `How many of their plan markers do operatives of ${pname(s)} control? Then remove them all.`, o: opNum(0, n) }] : [];
      },
      vp: (s, tp, end) => (end && opAns(tp, 'plan' + s) ? [[opAns(tp, 'plan' + s), 'plan markers controlled']] : []),
    },
    'Scout Ahead': {
      max: 2,
      gam: { no: noTp1, pick: 'own3', t: 'Two of these three operatives become scouts for this Turning Point.' },
      q: (s, tp) => {
        const e = opGam('Scout Ahead', s, tp)[0],
          l = e ? e.ids.filter(id => !opMan(s, id).inc) : [];
        if (!l.length) return [];
        const cond = 'not within control range of enemy operatives' + (l.length > 1 ? ' and more than 6" from each other' : '');
        return (
          l.length > 1 ? [{ k: 'sc' + s, t: `Are both scouts of ${pname(s)} (${opNames(s, l)}) wholly within enemy territory, ${cond}?`, o: YN }] : []
        ).concat({ k: 'sd' + s, t: `How many scouts of ${pname(s)} (${opNames(s, l)}) are within 4" of the enemy drop zone, ${cond}?`, o: opNum(0, l.length) });
      },
      vp: (s, tp, end) => (end ? (opAns(tp, 'sc' + s) ? [[1, 'both scouts in enemy territory']] : []).concat(opAns(tp, 'sd' + s) ? [[opAns(tp, 'sd' + s), 'scouts near the enemy drop zone']] : []) : []),
    },
    'Flare Signal': {
      max: 2,
      gam: { no: noTp1, t: 'Place two flare site markers wholly within enemy territory, more than 2" from the centreline and from neutral killzone edges and more than 3" from your other ones.' },
      act: [{ k: 'Flare', tp: 1, no: s => (opEv('Flare', s).length >= 2 * opGam('Flare Signal', s).length ? 'no flare marker left that is not fired' : ''), t: () => 'It has to contest one of your flare markers that is not fired yet.' }],
      vp: (s, tp) => opEv('Flare', s, tp).map(() => [1, 'flare marker fired']),
    },
    'Scan Enemy Position': {
      act: [
        {
          k: 'Scan Enemies',
          no: s => (opEv('Scan Enemies', s, g().tp).length > 1 ? 'already performed twice in this Turning Point' : ''),
          t: () => 'Place the scanner within its control range, not within 6" of another of your scanners.',
          ask: () => ({ t: 'Total unmodified APL of the enemy operatives within 4" of the marker:', o: opNum(0, 15) }),
        },
      ],
      q: (s, tp) => {
        const l = opScan(s, tp - 1);
        return tp > 1 && l.length ? [{ k: 'scan' + s, multi: 9, t: `Which scanner markers does ${pname(s)} control and remove now? 6 scan points in total give 1VP, 8 give 2VP.`, o: l.map(e => [e.e, opPl(e.v, 'point') + `, TP ${e.tp}`]) }] : [];
      },
      vp: (s, tp, end) => {
        const n = end ? sum(opScan(s, tp - 1).filter(e => (opAns(tp, 'scan' + s) || []).includes(e.e)).map(e => +e.v)) : 0;
        return n >= 6 ? [[n >= 8 ? 2 : 1, n + ' scan points removed']] : [];
      },
    },
    Seekers: {
      gam: { no: noTp1, pick: 'own3', t: 'Two of these three operatives become Seekers for this Turning Point.' },
      q: (s, tp) => {
        const e = opGam('Seekers', s, tp)[0],
          l = e ? e.ids.filter(id => !opMan(s, id).inc) : [];
        return l.length ? [{ k: 'seek' + s, t: `How many different objective markers do the Seekers of ${pname(s)} (${opNames(s, l)}) contest? Seekers within control range of an enemy operative do not count.`, o: opNum(0, l.length) }] : [];
      },
      vp: (s, tp, end) => (end && opAns(tp, 'seek' + s) ? [[opAns(tp, 'seek' + s), 'objective markers contested by Seekers']] : []),
    },
    'Secure Perimeter': {
      gam: { no: onlyTp2, t: 'This only reveals the Tac Op.' },
      q: (s, tp) =>
        tp > 1 && opGam('Secure Perimeter', s).length
          ? [
              { k: 'per' + s, t: `Is an operative of ${pname(1 - s)} wholly within the territory of ${pname(s)}?`, o: YN },
              { k: 'line' + s, t: `Who has the higher total APL within 1" of the centreline?`, o: [[1, pname(s)], [0, `${pname(1 - s)} or equal`]] },
            ]
          : [],
      vp: (s, tp, end) => (end ? (opAns(tp, 'per' + s) === 0 ? [[1, 'no enemy operative in the own territory']] : []).concat(opAns(tp, 'line' + s) ? [[1, 'more APL at the centreline']] : []) : []),
    },
    Ritual: {
      gam: { no: onlyTp2, t: 'Place the ritual site marker wholly within enemy territory, more than 5" from neutral killzone edges.' },
      q: (s, tp) =>
        opGam('Ritual', s).length
          ? [
              {
                k: 'rit' + s,
                t: `Does ${pname(s)} control the ritual site marker? Operatives of ${pname(s)} within control range of an enemy do not count.`,
                o: [
                  [2, 'Yes, and no enemy contests it'],
                  [1, 'Yes, but an enemy contests it'],
                  [0, 'No'],
                ],
              },
            ]
          : [],
      vp: (s, tp, end) => (end && opAns(tp, 'rit' + s) ? [[opAns(tp, 'rit' + s), opAns(tp, 'rit' + s) === 2 ? 'ritual site controlled, not contested' : 'ritual site controlled']] : []),
    },
    'Targeted for Elimination': {
      gam: { no: noTp1, pick: 'en3', t: 'Two of these three enemy operatives become your targets for this Turning Point.' },
      inc: {
        rev: 1,
        no: (s, o) => !opGam('Targeted for Elimination', s, g().tp).some(e => e.ids.includes(o.id)),
        ask: (o, s) => ({ t: `${o.name} was a target. Did an operative of ${pname(s)} incapacitate it?`, o: YN }),
      },
      vp: (s, tp) => opInc('Targeted for Elimination', s, tp).map(() => [1, 'target incapacitated']),
    },
    'Blood Rites': {
      gam: { no: onlyTp2, t: 'Place the three ceremony markers in the killzone, more than 4" from each other.' },
      inc: {
        rev: 1,
        no: s => !opGam('Blood Rites', s).length || opInc('Blood Rites', s).length > 2,
        ask: (o, s) => ({ t: `Is a ceremony marker of ${pname(s)} that is not blooded yet within 3" of ${o.name}?`, o: [[1, 'Yes, it becomes blooded'], [0, 'No']] }),
      },
      act: [{ k: 'Blood Ritual', tp: 1, no: s => (opEv('Blood Ritual', s).length >= opInc('Blood Rites', s).length ? 'no blooded marker that is not anointed yet' : ''), t: () => 'It has to contest a blooded ceremony marker that is not anointed yet.' }],
      vp: (s, tp, end) => {
        const b = opInc('Blood Rites', s).length,
          a = opEv('Blood Ritual', s).length;
        return end && opFinal(tp) ? (b ? [[b, 'blooded markers']] : []).concat(a ? [[a, 'anointed markers']] : []) : [];
      },
    },
    Trophies: {
      max: 2,
      inc: { no: s => opInc('Trophies', s).length > 5, ask: (o, s) => ({ t: `Does ${pname(s)} place a trophy marker within the control range of ${o.name}? Up to six times per battle.`, o: YN }) },
      act: [{ k: 'Claim Trophy', no: s => (opEv('Claim Trophy', s).length >= opInc('Trophies', s).length ? 'no trophy marker in the killzone' : ''), t: () => 'It has to control one of your trophy markers. Remove that marker.' }],
      vp: (s, tp) => opEv('Claim Trophy', s, tp).map(() => [1, 'Claim Trophy action']),
    },
  },
});

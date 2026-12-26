/* packs/ao25: Approved Ops 2025: Crit Ops and Tac Ops, their full text and what the app does with them */
function opOrb(tp) {
  const e = opLast(opEv('Move Orb'), x => x.tp <= tp),
    c = opOwnMk(2);
  return e ? e.v : c == null ? null : c;
}
const opData = i => {
  let n = 0;
  (g().ov || []).forEach(e => {
    if (e.m !== i) return;
    if (e.k === 'Compile Data') n++;
    if (e.k === 'Send Data') n = 0;
  });
  return n;
};
function opInert(tp) {
  const e = opEv('inert', null, tp)[0];
  return e && !opEv('Reboot', null, tp).some(x => x.m === e.m) ? e.m : null;
}
/* martyr tokens per marker after Turning Point tp, those of the next one included */
function opMart(s, tp) {
  const n = opAll().map(() => 0);
  for (let t = 1; t <= tp + 1; t++) {
    opInc('Martyrs', s, t).forEach(e => n[e.v - 1]++);
    if (t <= tp) opMartUse(s, t).forEach(([i, k]) => (n[i] -= k));
  }
  return n;
}
/* the fewest tokens that give the most VP: [marker, tokens, VP each] */
function opMartUse(s, tp) {
  if (tp < 2) return [];
  const n = opMart(s, tp - 1),
    c = opAll().filter(i => n[i] && opAns(tp, `mar${s}|${i}`) === 2),
    r = [];
  if (c.length) return [[c[0], 1, 2]];
  let left = 2;
  opAll().forEach(i => {
    const k = opAns(tp, `mar${s}|${i}`) === 1 ? Math.min(left, n[i]) : 0;
    if (k) r.push([i, k, 1]);
    left -= k;
  });
  return r;
}
const opSwept = (s, tp) => [...new Set(opInc('Sweep & Clear', s, tp).map(e => e.v - 1))];
/* dominate tokens on living operatives: [key, name] */
function opDom(s, tp) {
  const gone = tp > 3 ? opDomUse(s, tp - 1) : [];
  return opInc('Dominate', s)
    .filter(e => e.tp <= tp)
    .flatMap(e => {
      const o = opMan(s, e.v),
        n = (opMan(1 - s, e.id) || {}).mw >= 13 ? 2 : 1;
      return o && !o.inc ? Array.from({ length: n }, (_, i) => [e.e + '#' + i, o.name]) : [];
    })
    .filter(([k]) => !gone.includes(k));
}
function opDomUse(s, tp) {
  if (tp < 3 || !opEnd(tp)) return [];
  const G = g(),
    f = ((G.oq[tp] || {}).dom || {})[s];
  if (f && tp < G.tp) return f; // fixed when the Turning Point ended: later losses change nothing
  const l = opDom(s, tp).map(x => x[0]);
  return l.length > 3 ? opAns(tp, 'dom' + s) || [] : l;
}
addPack('ao25', {
  sh: 'AO 2025',
  n: 'Approved Ops 2025',
  url: 'the-rules/approved-ops-2025',
  kill: KT_A,
  prim: true,
  cards: true,
  crit: [
    ['Secure', 'From TP2: 1VP if you have secured markers, +1VP if you have secured more than your opponent.'],
    ['Loot', '1VP per Loot action, max. 2VP per Turning Point.'],
    ['Transmission', 'From TP2, at the end of each Turning Point: 1VP if you control any transmitting markers, +1VP if you control more of them than your opponent.'],
    ['Orb', 'From TP2: 1VP per controlled marker without an orb token.'],
    ['Stake Claim', 'From TP2, at the end of each Turning Point: 1VP if you control more markers than your opponent, 1VP if your claim is true.'],
    ['Energy Cells', 'From TP2, at the end of each Turning Point: 1VP if you control more markers than your opponent. At the end of the battle: 1VP per marker your operatives are carrying.'],
    ['Download', "From TP2, at the end of each Turning Point: 1VP if you control more markers than your opponent (downloaded ones don't count). Download action: 1VP in TP3, 2VP in TP4."],
    ['Data', 'End of TP2 and TP3: 1VP if you performed more Compile Data actions this Turning Point than your opponent. Send Data (TP4): VP equal to the data points removed.'],
    ['Reboot', "From TP2: 1VP per controlled marker; inert markers don't count."],
  ],
  tac: {
    Infiltration: [
      [
        'Track Enemy',
        'see card',
        'Enemy operatives within 6" of an operative with a Conceal order are tracked; from TP2, 1VP per tracked enemy operative, bonus in TP4.',
      ],
      [
        'Plant Devices',
        'First Plant Device action',
        'Devices on controlled objectives; VP for devices on enemy and contested objectives, max. 2VP per Turning Point.',
      ],
      [
        'Steal Intelligence',
        'First incapacitated enemy operative',
        'From TP2, 1VP if you are carrying intelligence markers; at the end, 1VP per carried marker.',
      ],
    ],
    Recon: [
      [
        'Flank',
        'see card',
        'Divide the killzone into two flanks; from TP2, 1VP per flank in enemy territory you control with more APL (TP4 up to 2VP).',
      ],
      [
        'Retrieval',
        'see card',
        'Retrieve action (1AP) once per objective creates carried markers; 1VP per Retrieve, 1VP per carried marker at the end.',
      ],
      [
        'Scout Enemy Movement',
        'see card',
        'Operatives with a Conceal order observe visible, ready enemy operatives more than 6" away; from TP2, VP for observed enemy operatives, max. 2VP.',
      ],
    ],
    Security: [
      ['Envoy', 'see card', 'From TP2, select an operative: 1VP if it ends wholly within enemy territory, +1VP if it is unwounded.'],
      [
        'Plant Banner',
        'see card',
        'Once, place a banner (1AP) in enemy territory; from TP2, 1VP if it is there, +1VP if it is not contested.',
      ],
      [
        'Martyrs',
        'First friendly operative incapacitated on an objective',
        'Martyr tokens on contested markers from TP2 for 1VP (2VP if you control the marker), max. 2VP per Turning Point.',
      ],
    ],
    'Seek & Destroy': [
      [
        'Dominate',
        'First enemy operative you incapacitate',
        'Redeem Dominate tokens at the end of TP3 and TP4 for 1VP each, max. 3VP per Turning Point (errata Nov. 2026: two tokens for enemy operatives with 13+ wounds).',
      ],
      [
        'Sweep & Clear',
        'First enemy operative incapacitated on an objective or first Clear action',
        'From TP2, VP for cleared and swept markers, max. 2VP per Turning Point.',
      ],
      [
        'Rout',
        'First VP from this op',
        '1VP if you incapacitate an enemy operative near its drop zone (2VP if it has 12+ wounds), max. 2VP per Turning Point.',
      ],
    ],
  },
  /* full text: rev = revealed when, add = additional rules, act = mission actions [name, AP, effect, conditions], vp */
  OPX: {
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
  OPSC: {
    Orb: {
      act: [
        {
          k: 'Move Orb',
          t: () => `It has to control ${opOrb(9) == null ? 'the objective marker with the orb' : opMkName(opOrb(9))}, where the orb is.`,
          no: () => '',
          ask: e => {
            const at = opOrb(9),
              c = opOwnMk(2);
            return { t: 'Where does the orb go?', o: opAll().filter(i => i !== at && (c == null || at === c || i === c)).map(i => [i, opMkName(i)]) };
          },
        },
      ],
      ctl: tp => (tp > 1 ? opAll() : []),
      q: (s, tp) => (tp > 1 && opOrb(tp) == null && s === 0 ? [{ k: 'orb', t: 'Which objective marker has the orb? It starts on the centre one.', o: opAll().map(i => [i, opMkName(i)]) }] : []),
      mks: (i, tp) => opOrb(tp) === i && { t: 'orb' },
      vp: (s, tp, end) => {
        const at = opOrb(tp) == null ? opAns(tp, 'orb') : opOrb(tp);
        return end && tp > 1 ? opHas(s, tp).filter(i => i !== at).map(i => [1, opMkName(i) + ' controlled, without the orb']) : [];
      },
    },
    'Stake Claim': {
      start: 'claim',
      ctl: tp => (tp > 1 ? opAll() : []),
      q: (s, tp) => {
        const e = opEv('claim', s, tp)[0];
        return e && e.v === 'free' ? opConQ(e.m, 1 - s, tp) : [];
      },
      mks: (i, tp) => {
        const l = opEv('claim', null, tp).filter(e => e.m === i);
        return l.length ? { t: 'claim of ' + l.map(e => pname(e.s)).join(' and '), o: l.length === 1 ? l[0].s : null } : null;
      },
      vp: (s, tp, end) => {
        if (!end || tp < 2) return [];
        const e = opEv('claim', s, tp)[0],
          ok = e && (e.v === 'ctl' ? opCtl(e.m, tp) === s : opAns(tp, `con${1 - s}|${e.m}`) === 0 && opCtl(e.m, tp) !== 1 - s);
        return opMore(s, tp).concat(ok ? [[1, 'the claim is true']] : []);
      },
    },
    'Energy Cells': {
      act: [
        {
          k: 'Pick up objective marker',
          ap: tp => (tp === 2 ? 3 : tp === 3 ? 2 : 1),
          no: (s, a, o) => ((o.tok || {}).carry ? 'already carries a marker' : didAct(a, 'pick') ? 'Pick Up Marker already performed' : ''),
          mk: i => (plMap() && mkNow()[i] && mkNow()[i].off ? mkNow()[i].off : ''),
          car: 1,
          mkc: 1,
        },
      ],
      ctl: tp => (tp > 1 ? opAll() : []),
      q: (s, tp) => (opFinal(tp) ? [{ k: 'cell' + s, t: `End of the battle: how many objective markers do operatives of ${pname(s)} carry?`, o: opNum(0, opMkN()) }] : []),
      mks: (i, tp) => {
        const e = opBy('Pick up objective marker', tp, i),
          o = e && opMan(e.s, e.id);
        return o && (o.tok || {}).carry && !o.inc ? { t: 'carried by ' + o.name, o: e.s } : null;
      },
      vp: (s, tp, end) => (end && tp > 1 ? opMore(s, tp).concat(opAns(tp, 'cell' + s) ? [[opAns(tp, 'cell' + s), 'markers carried at the end']] : []) : []),
    },
    Download: {
      act: [
        {
          k: 'Download',
          tp: 3,
          mk: (i, s) => (!opNotOwn(i, s) ? 'only the centre or the enemy objective' : opBy('Download', 9, i) ? 'already downloaded' : ''),
        },
      ],
      ctl: tp => (tp > 1 ? opAll().filter(i => !opBy('Download', tp, i)) : []),
      mks: (i, tp) => {
        const e = opBy('Download', tp, i);
        return e && { t: 'downloaded', o: e.s };
      },
      vp: (s, tp, end) =>
        opEv('Download', s, tp)
          .map(() => [tp > 3 ? 2 : 1, 'Download action'])
          .concat(
            end && tp > 1
              ? opMore(
                  s,
                  tp,
                  opAll().filter(i => !opBy('Download', tp, i)),
                )
              : [],
          ),
    },
    Data: {
      act: [
        { k: 'Compile Data', mk: i => (opEv('Compile Data', null, g().tp).some(e => e.m === i) ? 'already gained a data point in this Turning Point' : '') },
        { k: 'Send Data', tp: 4, mk: i => (opData(i) ? '' : 'no data points') },
      ],
      mks: i => (opData(i) ? { t: opPl(opData(i), 'data point') } : null),
      vp: (s, tp, end) =>
        opEv('Send Data', s, tp)
          .map(e => [e.n, opPl(e.n, 'data point') + ' sent'])
          .concat(end && (tp === 2 || tp === 3) && opEv('Compile Data', s, tp).length > opEv('Compile Data', 1 - s, tp).length ? [[1, 'more Compile Data actions than the opponent']] : []),
    },
    Reboot: {
      start: 'inert',
      act: [{ k: 'Reboot', ap: 2, mk: i => (opInert(g().tp) === i ? '' : 'not inert') }],
      ctl: tp => (tp > 1 ? opAll().filter(i => i !== opInert(tp)) : []),
      mks: (i, tp) => opInert(tp) === i && { t: 'inert' },
      vp: (s, tp, end) =>
        end && tp > 1
          ? opHas(
              s,
              tp,
              opAll().filter(i => i !== opInert(tp)),
            ).map(i => [1, opMkName(i) + ' controlled'])
          : [],
    },
  },
  OPST: {
    'Track Enemy': {
      late: 1,
      q: (s, tp) =>
        tp > 1
          ? [
              {
                k: 'trk' + s,
                t: `How many operatives of ${pname(1 - s)} are tracked? Each has to be a valid target within 6" of an operative of ${pname(s)} with a Conceal order, which is itself no valid target for it and not within enemy control range.`,
                o: [
                  [0, '0'],
                  [1, '1'],
                  [2, '2 or more'],
                ],
              },
            ]
          : [],
      vp: (s, tp, end) => {
        const n = end && opAns(tp, 'trk' + s);
        return n ? [[n > 1 || tp >= 4 ? 2 : 1, n > 1 ? 'two or more operatives tracked' : 'one operative tracked']] : [];
      },
    },
    'Plant Devices': {
      max: 2,
      act: [{ k: 'Plant Device', mk: (i, s) => (opEv('Plant Device', s).some(e => e.m === i) ? 'already has your device token' : '') }],
      ctl: (tp, s) => (tp > 1 ? opEv('Plant Device', s).map(e => e.m) : []),
      q: (s, tp) => (tp > 1 ? opEv('Plant Device', s).filter(e => opMkOwn(e.m) !== 1 - s).flatMap(e => opConQ(e.m, 1 - s, tp)) : []),
      mks: (i, tp, s) => opEv('Plant Device', s).some(e => e.m === i) && { t: 'device of ' + pname(s) },
      vp: (s, tp, end) =>
        end && tp > 1
          ? opEv('Plant Device', s).flatMap(e => (opMkOwn(e.m) === 1 - s ? [[1, 'device on the enemy objective']] : opCon(e.m, 1 - s, tp) ? [[1, `device on ${opMkName(e.m)}, contested by the enemy`]] : []))
          : [],
    },
    'Steal Intelligence': {
      inc: { auto: () => 1 },
      q: (s, tp) => (tp > 1 && opInc('Steal Intelligence', s).length ? [{ k: 'int' + s, t: `How many intelligence markers do operatives of ${pname(s)} carry?`, o: opNum(0, opInc('Steal Intelligence', s).length) }] : []),
      vp: (s, tp, end) => {
        const n = end && opAns(tp, 'int' + s);
        return n ? [[1, 'intelligence carried']].concat(opFinal(tp) ? [[n, 'intelligence markers at the end']] : []) : [];
      },
    },
    Flank: {
      max: 2,
      gam: { no: s => (opGam('Flank', s).length ? 'already revealed' : ''), t: 'This only reveals the Tac Op. The killzone is divided into a left and a right flank, from the centre of your killzone edge to the centre of the enemy edge.' },
      q: (s, tp) =>
        tp > 1 && opGam('Flank', s).length
          ? ['left', 'right'].map(f => ({ k: `fl${s}${f}`, t: `Does ${pname(s)} control the ${f} flank? Compare the total APL of the operatives there; those of ${pname(s)} have to be wholly within enemy territory.`, o: YN }))
          : [],
      vp: (s, tp, end) => (end ? ['left', 'right'].flatMap(f => (opAns(tp, `fl${s}${f}`) ? [[tp >= 4 && opAns(tp - 1, `fl${s}${f}`) ? 2 : 1, `${f} flank controlled`]] : [])) : []),
    },
    Retrieval: {
      act: [
        {
          k: 'Retrieve',
          no: (s, a, o) => ((o.tok || {}).carry ? 'already carries a marker' : ''),
          mk: (i, s) => (opEv('Retrieve', s).some(e => e.m === i) ? 'already searched' : ''),
          car: 1,
        },
      ],
      q: (s, tp) => (opFinal(tp) && opEv('Retrieve', s).length ? [{ k: 'ret' + s, t: `End of the battle: how many retrieval markers do operatives of ${pname(s)} carry?`, o: opNum(0, opEv('Retrieve', s).length) }] : []),
      mks: (i, tp, s) => opEv('Retrieve', s).some(e => e.m === i) && { t: 'searched by ' + pname(s) },
      vp: (s, tp, end) =>
        opEv('Retrieve', s, tp)
          .map(() => [1, 'Retrieve action'])
          .concat(end && opAns(tp, 'ret' + s) ? [[opAns(tp, 'ret' + s), 'retrieval markers carried at the end']] : []),
    },
    'Scout Enemy Movement': {
      max: 2,
      act: [
        {
          k: 'Scout',
          no: (s, a, o) => (o.order === 'E' ? 'Engage order' : ''),
          ask: e => {
            const u = opEv('Scout', null, g().tp).map(x => x.v);
            return { t: 'Which enemy operative? It has to be ready, visible and more than 6" away.', o: opOpts(ready(1 - e.s).filter(o => !u.includes(o.id))) };
          },
        },
      ],
      q: (s, tp) => {
        const l = opEv('Scout', s, tp).filter(e => !(opMan(1 - s, e.v) || {}).inc);
        return l.length ? [{ k: 'obs' + s, t: `How many observed operatives (${opNames(1 - s, l.map(e => e.v))}) are visible to operatives of ${pname(s)}?`, o: opNum(0, l.length) }] : [];
      },
      vp: (s, tp, end) => (end && opAns(tp, 'obs' + s) ? [[opAns(tp, 'obs' + s), 'observed operatives visible']] : []),
    },
    'Plant Banner': {
      act: [{ k: 'Plant Banner', no: s => (opEv('Plant Banner', s).length ? 'already performed in this battle' : ''), t: () => 'Place the banner within its control range, wholly within enemy territory and more than 5" from neutral killzone edges.' }],
      q: (s, tp) =>
        tp > 1 && opEv('Plant Banner', s).length
          ? [
              {
                k: 'ban' + s,
                t: `Is the banner of ${pname(s)} wholly within enemy territory, not carried, and does ${pname(s)} control it?`,
                o: [
                  [2, 'Yes, and no enemy contests it'],
                  [1, 'Yes, but an enemy contests it'],
                  [0, 'No'],
                ],
              },
            ]
          : [],
      vp: (s, tp, end) => (end && opAns(tp, 'ban' + s) ? [[opAns(tp, 'ban' + s), 'banner controlled' + (opAns(tp, 'ban' + s) > 1 ? ', not contested' : '')]] : []),
    },
    Martyrs: {
      max: 2,
      inc: {
        own: 1,
        no: (s, o) => opInc('Martyrs', s).some(e => e.id === o.id),
        ask: (o, s) => ({ t: `Which objective marker did ${o.name} contest when it was incapacitated? It gains a martyr token of ${pname(s)}.`, o: opMkOpts() }),
      },
      q: (s, tp) =>
        tp < 2
          ? []
          : opAll()
              .filter(i => opMart(s, tp - 1)[i])
              .map(i => ({
                k: `mar${s}|${i}`,
                t: `${opMkName(i)} has ${opPl(opMart(s, tp - 1)[i], 'martyr token')}. Does ${pname(s)} contest it now?`,
                o: [
                  [2, 'Yes, and controls it'],
                  [1, 'Only contests it'],
                  [0, 'No'],
                ],
              })),
      mks: (i, tp, s) => {
        const n = opMart(s, opEnd(tp) ? tp : tp - 1)[i];
        return n ? { t: opPl(n, 'martyr token') + ' of ' + pname(s) } : null;
      },
      vp: (s, tp, end) => (end && tp > 1 ? opMartUse(s, tp).map(([i, n, v]) => [n * v, opPl(n, 'martyr token') + ' removed from ' + opMkName(i)]) : []),
    },
    Envoy: {
      gam: { no: noTp1, pick: 'own1', not: s => opGam('Envoy', s).map(e => e.ids[0]), t: 'This operative is the envoy until the next Ready step.' },
      q: (s, tp) => {
        const e = opGam('Envoy', s, tp)[0],
          o = e && opMan(s, e.ids[0]);
        return o && !o.inc
          ? [
              {
                k: 'env' + s,
                t: `Is the envoy ${o.name} wholly within enemy territory and not within control range of an enemy operative?`,
                o: [
                  [2, 'Yes, and it lost no wounds in this Turning Point'],
                  [1, 'Yes, but it lost wounds in this Turning Point'],
                  [0, 'No'],
                ],
              },
            ]
          : [];
      },
      vp: (s, tp, end) => (end && opAns(tp, 'env' + s) ? [[opAns(tp, 'env' + s), 'envoy in enemy territory' + (opAns(tp, 'env' + s) > 1 ? ', no wounds lost' : '')]] : []),
    },
    Rout: {
      max: 2,
      inc: { ask: (o, s) => ({ t: `Did an operative of ${pname(s)} within 6" of the enemy drop zone incapacitate ${o.name}?`, o: YN }) },
      vp: (s, tp) => opInc('Rout', s, tp).map(e => ((opMan(1 - s, e.id) || {}).mw >= 12 ? [2, 'operative with 12 or more Wounds routed'] : [1, 'operative routed'])),
    },
    'Sweep & Clear': {
      max: 2,
      inc: { ask: o => ({ t: `Which objective marker did ${o.name} contest when it was incapacitated? It is now swept.`, o: opMkOpts() }) },
      act: [{ k: 'Clear', mk: (i, s) => (opEv('Clear', s, g().tp).some(e => e.m === i) ? 'already cleared' : '') }],
      ctl: (tp, s) => (tp > 1 ? opSwept(s, tp) : []),
      q: (s, tp) => (tp > 1 ? opEv('Clear', s, tp).filter(e => opNotOwn(e.m, s)).flatMap(e => opConQ(e.m, 1 - s, tp)) : []),
      mks: (i, tp, s) => {
        const l = [opSwept(s, tp).includes(i) && 'swept', opEv('Clear', s, tp).some(e => e.m === i) && 'cleared'].filter(Boolean);
        return l.length ? { t: l.join(' and '), o: s } : null;
      },
      vp: (s, tp, end) =>
        end && tp > 1
          ? opEv('Clear', s, tp)
              .filter(e => opNotOwn(e.m, s) && !opCon(e.m, 1 - s, tp))
              .map(e => (opSwept(s, tp).includes(e.m) ? [2, opMkName(e.m) + ' swept and cleared'] : [1, opMkName(e.m) + ' cleared']))
              .slice(0, 2)
              .concat(opHas(s, tp, opSwept(s, tp)).length ? [[1, 'a swept marker controlled']] : [])
          : [],
    },
    Dominate: {
      max: 3,
      inc: { ask: (o, s) => ({ t: `Which operative of ${pname(s)} incapacitated ${o.name}? It gains ${o.mw >= 13 ? 'two dominate tokens' : 'a dominate token'}.`, o: opOpts(opMe(s)).concat([[0, 'None of them']]) }) },
      q: (s, tp) => {
        const l = opDom(s, tp);
        return tp > 2 && l.length > 3 ? [{ k: 'dom' + s, multi: 3, t: `Which dominate tokens does ${pname(s)} remove? No more than three.`, o: l.map(([k, n]) => [k, n]) }] : [];
      },
      vp: (s, tp, end) => {
        const n = end ? opDomUse(s, tp).length : 0;
        return n ? [[n, 'dominate tokens removed']] : [];
      },
    },
  },
});

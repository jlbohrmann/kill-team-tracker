/* rules/ops: Crit Ops and Tac Ops as data: mission actions, gambits, required choices, questions at the end of the Turning Point, VP */
/* What happened is stored as a list of events, G.ov = [{e: id, k: kind or action, s: player, tp, m: marker, v: choice, id: operative, ids}].
   The state of the markers and the VP are always worked out from it, so taking back an action removes its event and everything fits again.
   G.oq[tp] = {a: answers of the end of that Turning Point, ok: who has confirmed}; G.rd[tp] = answers of its Ready step.
   An op without an entry here (Approved Ops 2024, own Tac Ops) keeps the general "Mission action" and VP entered by hand.

   entry: act    mission actions {k: name, ap: number or (tp) => number, tp: first Turning Point (2), cr: 0 = also within control range,
                 no(s, a, o) = reason against it, mk(i, s, a, o) = marker is selected, reason against marker i ('' = possible), ask(e, a, o) = {t, o: [[value, label]]}, car: carries a marker afterwards}
          gam    Strategic Gambit of a Tac Op {no(s, tp) = reason against it, pick: own3, en3 (the opponent selects two of three) or own1, not: operatives that are not possible, t: what to do}
          start  choices that are due at the start of the Gambit step (ui/ops)
          inc    an operative is incapacitated {own: 1 = own one, no(s) = does not apply, ask(o, s) = {t, o}, auto(o) = no question}
          ctl    (tp) => markers whose control is asked at the end of the Turning Point
          q      (s, tp) => further questions [{k, t, o, multi}]
          vp     (s, tp, end) => [[VP, reason]]; end = the questions of this Turning Point are open or answered;   max = most VP per Turning Point
          mks    (i, tp) => {t: text on the map, o: player} */
const opOn = () => !!g() && !pve() && !nem();
const opEv = (k, s, tp) => (g().ov || []).filter(e => e.k === k && (s == null || e.s === s) && (tp == null || e.tp === tp));
const opLast = (l, f) => l.filter(f || (() => 1)).slice(-1)[0];
const opAns = (tp, k) => ((((g().oq || {})[tp] || {}).a || {})[k]);
const opEnd = tp => !!(g().oq || {})[tp];
/* ---------- objective markers ---------- */
const opMkN = () => (curLay().mk || []).length || 3;
const opAll = () => Array.from({ length: opMkN() }, (_, i) => i);
/* whose objective marker it is: 0, 1, 2 = centre, null = the map does not tell */
function opMkOwn(i) {
  const L = curLay(),
    G = g(),
    D = L.dz;
  if (!L.mk || L.mk.length !== 3 || !D || L.zn || G.dzo == null) return null;
  const side = m => {
    const d = D.ax === 'y' ? m.y - (L.bh || 22) / 2 : m.x - (L.bw || 30) / 2,
      low = lowSide(L, G.dzo);
    return Math.abs(d) < 0.6 ? 2 : d < 0 ? low : 1 - low;
  };
  const l = L.mk.map(side);
  return new Set(l).size === 3 ? l[i] : null;
}
const opMkName = i => {
  const w = opMkOwn(i);
  return 'Objective ' + (i + 1) + (w == null ? '' : w === 2 ? ' (centre)' : ` (${poss(pname(w))})`);
};
const poss = n => n + (/s$/i.test(n) ? '’' : '’s');
const opOwnMk = s => opAll().find(i => opMkOwn(i) === s);
const opNotOwn = (i, s) => opMkOwn(i) !== s; // the centre or the marker of the opponent; unknown maps: every marker
/* control at the end of a Turning Point: 0, 1 or 2 = nobody */
const opCtl = (i, tp) => opAns(tp, 'ctl' + i);
const opHas = (s, tp, l) => (l || opAll()).filter(i => opCtl(i, tp) === s);
/* does player s contest marker i? The player that controls it does, otherwise it is asked */
const opCon = (i, s, tp) => opCtl(i, tp) === s || opAns(tp, `con${s}|${i}`) === 1;
const opConQ = (i, s, tp) => (opCtl(i, tp) === s ? [] : [{ k: `con${s}|${i}`, t: `Does an operative of ${pname(s)} contest ${opMkName(i)}?`, o: YN }]);
const YN = [
  [1, 'Yes'],
  [0, 'No'],
];
const opNum = (a, b) => Array.from({ length: b - a + 1 }, (_, i) => [a + i, String(a + i)]);
const opFinal = tp => tp >= Math.min(4, lastTP());
const opPl = (n, w) => n + ' ' + w + (n === 1 ? '' : 's');
const opMore = (s, tp, l, w) => (opHas(s, tp, l).length > opHas(1 - s, tp, l).length ? [[1, w || 'more objective markers controlled than the opponent']] : []);
const opMe = s => g().ops[s].filter(o => !o.inc);
const opMan = (s, id) => g().ops[s].find(o => o.id == id);
const opBy = (k, tp, i) => opLast(opEv(k), e => e.m === i && e.tp <= tp);

const OPSC = {
  Secure: {
    act: [{ k: 'Secure', mk: (i, s) => ((opBy('Secure', 9, i) || {}).s === s ? 'already secured' : '') }],
    mks: (i, tp) => {
      const e = opBy('Secure', tp, i);
      return e && { t: 'secured', o: e.s };
    },
    vp: (s, tp, end) => {
      if (!end || tp < 2) return [];
      const n = p => opAll().filter(i => (opBy('Secure', tp, i) || {}).s === p).length;
      return (n(s) ? [[1, opPl(n(s), 'marker') + ' secured']] : []).concat(n(s) > n(1 - s) ? [[1, 'more secured than the opponent']] : []);
    },
  },
  Loot: {
    max: 2,
    act: [{ k: 'Loot', mk: i => (opEv('Loot', null, g().tp).some(e => e.m === i) ? 'already looted in this Turning Point' : '') }],
    mks: (i, tp) => {
      const e = opLast(opEv('Loot', null, tp), x => x.m === i);
      return e && { t: 'looted', o: e.s };
    },
    vp: (s, tp) => opEv('Loot', s, tp).map(() => [1, 'Loot action']),
  },
  Transmission: {
    act: [{ k: 'Initiate Transmission', mk: i => (opTx(g().tp).includes(i) ? 'already transmitting' : '') }],
    ctl: tp => opTx(tp),
    mks: (i, tp) => opTx(tp).includes(i) && { t: 'transmitting' },
    vp: (s, tp, end) => {
      if (!end || tp < 2) return [];
      const n = opHas(s, tp, opTx(tp)).length;
      return (n ? [[1, opPl(n, 'transmitting marker') + ' controlled']] : []).concat(opMore(s, tp, opTx(tp), 'more of them than the opponent'));
    },
  },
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
};
/* ---------- state of the markers, worked out from the events ---------- */
const opEnemyMk = s => (opOwnMk(1 - s) == null ? 'the objective marker of the opponent' : opMkName(opOwnMk(1 - s)));
const opTx = tp => [...new Set(opEv('Initiate Transmission', null, tp).map(e => e.m))];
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

/* ---------- Tac Ops ---------- */
const opGam = (n, s, tp) => opEv('gam', s, tp).filter(e => e.n === n);
const opInc = (n, s, tp) => opEv('inc', s, tp).filter(e => e.n === n && e.v !== 0);
const noTp1 = (s, tp) => (tp < 2 ? 'from the second Turning Point' : '');
const onlyTp2 = (s, tp) => (tp !== 2 ? 'only in the second Turning Point' : '');
const opNames = (s, l) => l.map(id => (opMan(s, id) || {}).name).join(' and ');
const opMkOpts = () =>
  opAll()
    .map(i => [i + 1, opMkName(i)])
    .concat([[0, 'None']]);
/* everybody that can be an answer: living operatives */
const opOpts = l => l.map(o => [o.id, o.name]);
const OPST = {
  /* ----- 2026 ----- */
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
  /* ----- 2025 ----- */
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
};
/* scanners that are still there after Turning Point tp */
const opScan = (s, tp) => {
  let l = [];
  for (let t = 1; t <= tp + 1; t++) {
    if (t <= tp) l = l.concat(opEv('Scan Enemies', s, t)).filter(e => !(opAns(t, 'scan' + s) || []).includes(e.e));
    else l = l.concat(opEv('Scan Enemies', s, t));
  }
  return l;
};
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
/* ---------- the ops of this game ---------- */
const opCrit = () => (opOn() && (PK().crit || []).some(c => c[0] === S.cfg.crit) && OPSC[S.cfg.crit]) || null;
const opTac = s => (opOn() && PK().tac && S.cfg.p[s].tac !== '__c' && findTac(tacName(s)) && OPST[tacName(s)]) || null;
/* does the tracker know everything about the ops of this game? */
const opFull = () => !!opCrit() && (!PK().tac || (!!opTac(0) && !!opTac(1)));
/* text beside an objective marker: {t, o} */
function opMk(i) {
  const G = g(),
    D = opCrit();
  if (!opOn() || G.over) return null;
  const l = [];
  const c = D && D.mks && D.mks(i, G.tp);
  if (c) l.push(c);
  [0, 1].forEach(s => {
    const T = G.tacRev[s] && opTac(s),
      x = T && T.mks && T.mks(i, G.tp, s);
    if (x) l.push(x);
  });
  if (!l.length) return null;
  const o = l.find(x => x.o != null);
  return { t: l.map(x => x.t + (x.o != null && !x.t.includes(pname(x.o)) ? ' by ' + pname(x.o) : '')).join(', '), o: o ? o.o : null };
}
/* VP of one op in one Turning Point: [[VP, reason]], limited to its maximum */
function opVPs(k, s, tp) {
  const D = k === 'c' ? opCrit() : opTac(s),
    G = g();
  if (!D || tp > G.tp || (k === 't' && !G.tacRev[s] && !G.over)) return [];
  let left = D.max || 99;
  return D.vp(s, tp, opEnd(tp))
    .map(([n, t]) => {
      const v = Math.min(left, n);
      left -= v;
      return [v, t + (v < n ? ` (maximum of ${D.max}VP)` : '')];
    })
    .filter(x => x[1]);
}
/* writes the VP into the score; what the players corrected by hand stays */
function opSync() {
  const G = g();
  if (!opOn() || G.over) return;
  const z = () => [
    [0, 0, 0, 0],
    [0, 0, 0, 0],
  ];
  G.oz = G.oz || { c: z(), t: z() };
  ['c', 't'].forEach(k =>
    [0, 1].forEach(s => {
      for (let i = 0; i < 4; i++) {
        const n = sum(opVPs(k, s, i + 1).map(x => x[0])),
          d = n - G.oz[k][s][i];
        if (!d) continue;
        G.oz[k][s][i] = n;
        G.vp[k][s][i] = Math.max(0, G.vp[k][s][i] + d);
      }
    }),
  );
}
function opAdd(e) {
  const G = g();
  const x = Object.assign({ e: uid(), tp: G.tp }, e);
  (G.ov = G.ov || []).push(x);
  plAuto(x);
  return x.e;
}
const opDel = f => {
  const G = g();
  if (G.ov) G.ov = G.ov.filter(e => !f(e));
};
function opReveal(s) {
  const G = g();
  if (G.tacRev[s]) return;
  G.tacRev[s] = true;
  log(pname(s) + ' reveals Tac Op: ' + tacName(s));
}
/* what an action would be blocked by, '' = possible; d = entry of act */
function opActWhy(d, a, o) {
  const G = g();
  const f = d.tp || 2;
  if (G.tp < f) return f === 2 ? 'not during the first Turning Point' : 'from Turning Point ' + f;
  if (a.cr === 1 && d.cr !== 0) return CRWHY;
  const w = d.no && d.no(a.s, a, o);
  if (w) return w;
  if (d.mk) {
    const l = opAll().map(i => d.mk(i, a.s, a, o));
    if (l.every(Boolean)) return l[0];
  }
  if (d.ask && !d.mk && !d.ask({ s: a.s }, a, o).o.length) return 'no suitable enemy operative';
  return '';
}
/* all mission actions of a player: [{d, tac}] */
const opActs = s =>
  ((opCrit() || {}).act || []).map(d => ({ d })).concat(g().tacRev[s] || g().over ? ((opTac(s) || {}).act || []).map(d => ({ d, tac: 1 })) : []);
const opActAP = d => (typeof d.ap === 'function' ? d.ap(g().tp) : d.ap || 1);
const opActBy = k => {
  const G = g(),
    s = G.act.s;
  return ((opCrit() || {}).act || []).map(d => ({ d })).concat(((opTac(s) || {}).act || []).map(d => ({ d, tac: 1 }))).find(x => x.d.k === k);
};
/* carries the enemy key: no Dash */
const opKeyHold = (a, o) => opOn() && S.cfg.crit === 'Key Extraction' && !!(o.tok || {}).carry && opEv('Extract Key', a.s).some(e => e.id === o.id);
/* two intelligence markers can be carried */
const opTwo = s => opOn() && g().tacRev[s] && tacName(s) === 'Steal Intelligence' && !!opTac(s);

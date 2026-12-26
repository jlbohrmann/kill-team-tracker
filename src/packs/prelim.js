/* packs/prelim: Preliminary Ops of the Core Book, with Secure, Loot and Transmission that every pack uses; the pack behind the Joint Ops */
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
const opTx = tp => [...new Set(opEv('Initiate Transmission', null, tp).map(e => e.m))];
addPack('prelim', {
  n: 'Preliminary Ops (Core Book)',
  url: 'the-rules/the-missions',
  kill: KT_A,
  prim: false,
  cards: false,
  crit: [
    ['Secure', 'From TP2, at the end of each Turning Point: 1VP if you have secured any markers, +1VP if you have secured more than your opponent.'],
    ['Loot', '1VP per Loot action by your operatives, max. 2VP per Turning Point.'],
    ['Transmission', 'From TP2, at the end of each Turning Point: 1VP if you control any transmitting markers, +1VP if you control more of them than your opponent.'],
  ],
  tac: null,
  OPSC: {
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
  },
});
addPack('joint', { n: 'Joint Ops (co-op against NPOs)', url: 'the-rules/the-missions', kill: KT_A, prim: false, cards: false, crit: [], tac: null, hidden: true });

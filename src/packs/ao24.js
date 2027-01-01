/* packs/ao24: Approved Ops 2024: Crit Ops and Tac Ops, their full text and what the app does with them */
/* ---------- Crit Ops ---------- */
/* whose territory marker i is in: 0, 1, 2 = centreline. Without a map with both sides the players are asked once at the end of a Turning Point (ter0, ter1) */
function opTerr(i, tp) {
  const w = opMkOwn(i);
  if (w != null) return w;
  const a = [0, 1].map(s => Array.from({ length: tp }, (_, t) => opAns(t + 1, 'ter' + s)).find(x => x != null));
  return a[0] === i ? 0 : a[1] === i ? 1 : a[0] != null && a[1] != null ? 2 : null;
}
const opTerrQ = (s, tp) =>
  s || opMkOwn(0) != null || (tp > 1 && Array.from({ length: tp - 1 }, (_, t) => opAns(t + 1, 'ter1')).some(x => x != null))
    ? []
    : [0, 1].map(p => ({
        k: 'ter' + p,
        t: `Which objective marker is wholly within the territory of ${pname(p)}?`,
        o: opAll()
          .filter(i => !p || opAns(tp, 'ter0') !== i)
          .map(i => [i, 'Objective ' + (i + 1)]),
      }));
/* Upload points of player s up to Turning Point tp: n = points per marker, got = markers that gained one in tp, done = markers already scored from,
   vp = [[marker, points]] scored at the end of tp. At the end of the battle every marker is scored from */
function opUpl(s, tp, end) {
  const n = opAll().map(() => 0),
    done = [];
  let got = [],
    vp = [];
  for (let t = 1; t <= tp; t++) {
    got = [];
    vp = [];
    opEv('Upload', null, t).forEach(e => {
      if (e.s !== s) n[e.m] = 0;
      else if (!got.includes(e.m) && !done.includes(e.m)) {
        n[e.m]++;
        got.push(e.m);
      }
    });
    if (t === tp && !end) break;
    (t < 2 ? [] : opFinal(t) ? opAll() : opAns(t, 'upl' + s) || []).forEach(i => {
      if (!n[i]) return;
      vp.push([i, n[i]]);
      done.push(i);
      n[i] = 0;
    });
  }
  return { n, got, done, vp };
}
const opIntel = i => opEv('Compile Intel').filter(e => e.m === i).length;
/* the last marker that is searched is the extraction marker */
const opExtr = tp => {
  const l = opEv('Search').filter(e => e.tp <= tp);
  return l.length >= opMkN() ? l[opMkN() - 1].m : null;
};
/* Power Surge: the marker of this Turning Point, and who selects it: first the player without the initiative, then in turns */
const opSurge = tp => (opEv('surge', null, tp)[0] || { m: null }).m;
const opPoints = (i, s) => opEv('Input Coordinates', s).filter(e => e.m === i).length;
const opPicked = i => {
  const e = opLast(opEv('Pick up objective marker'), x => x.m === i),
    o = e && opMan(e.s, e.id);
  return o && (o.tok || {}).carry && !o.inc ? o : null;
};
/* Pick Up Marker for an objective marker; no(i) = reason against marker i */
const opPickAct = no => ({
  k: 'Pick up objective marker',
  no: (s, a, o) => ((o.tok || {}).carry ? 'already carries a marker' : didAct(a, 'pick') ? 'Pick Up Marker already performed' : ''),
  mk: i => no(i) || (opPicked(i) ? 'carried by ' + opPicked(i).name : '') || (plMap() && mkNow()[i] && mkNow()[i].off ? mkNow()[i].off : ''),
  car: 1,
  mkc: 1,
});
/* ---------- Tac Ops ---------- */
/* Confirm Kill markers that are still in the killzone when Turning Point tp ends */
const opCfk = (s, tp) => opInc('Confirm Kill', s).filter(e => e.tp <= tp && !Array.from({ length: tp - 1 }, (_, t) => opAns(t + 1, 'cfk' + s) || []).flat().includes(e.e));
const opMw = (s, id) => +(opMan(s, id) || {}).mw || 0;
/* a fallen operative with 12 or more Wounds counts double */
const opKillVP = (s, id, t) => (opMw(s, id) >= 12 ? [2, t + ', 12 or more Wounds'] : [1, t]);
const opOver = (s, tp) => [...new Set(opInc('Overrun', s, tp).map(e => e.v))].map(id => opMan(s, id)).filter(o => o && !o.inc);
const opChamp = (s, tp) => {
  const e = opGam('Champion', s, tp)[0];
  return e ? opMan(s, e.ids[0]) : null;
};
/* Take Ground: what counts in this killzone: [name, VP each] */
const opGround = s => {
  const at = `in the territory of ${pname(1 - s)}`,
    c = 'The side with the higher total APL of the operatives contesting it controls it.',
    near = 'An operative contests it within control range or underneath its Vantage terrain.';
  if (S.cfg.kz === 'volkus')
    return {
      t: `What does ${pname(s)} control ${at}? ${c} A stronghold is contested by operatives wholly within it, a ruin by those within control range or underneath its Vantage terrain.`,
      o: [
        [2, 'A stronghold, or two ruins or more'],
        [1, 'One ruin'],
        [0, 'None'],
      ],
    };
  const w = S.cfg.kz === 'gallowdark' ? `access points on the centreline or ${at}` : `terrain features with Heavy terrain ${at}`;
  return {
    t: `How many ${w} does ${pname(s)} control? ${c} ${near}`,
    o: [
      [0, '0'],
      [1, '1'],
      [2, '2 or more'],
    ],
  };
};
/* ---------- Implant: one attack dice implants the enemy operative instead of inflicting damage (dice/roller) ---------- */
/* may player s implant operative v now? o = the operative that shoots, for the distance. Revealed: only with this Tac Op; secret: every team that could
   have it gets the question, so that it gives nothing away */
function opImpOK(s, v, o) {
  if (FRM || !opOn() || !v || s > 1 || g().tp < 2 || sideOf(v) !== 1 - s || v.inc || opEv('imp', s).some(e => e.id === v.id)) return false;
  if (!Object.values(PK().tac || {}).flat().some(x => x[0] === 'Implant') || !opTac(s)) return false;
  if (!(g().tacRev[s] ? tacName(s) === 'Implant' : !TD[S.cfg.p[s].team] || archOf(s).includes('Infiltration'))) return false;
  const d = o ? mDist(o, v) : null;
  return d == null || d <= 6.005;
}
/* the operative is implanted; false = this player has another Tac Op */
function opImpDo(s, v) {
  if (tacName(s) !== 'Implant') {
    toast('Your Tac Op is not revealed by this.');
    return null;
  }
  opReveal(s);
  log(`${v.name} is implanted (${pname(s)})`);
  return opAdd({ k: 'imp', s, id: v.id });
}
const opImps = (s, tp) => opEv('imp', s).filter(e => e.tp <= tp);
/* real dice, resolved by hand: who was implanted? */
const opImpHand = () => {
  const a = g().act,
    l = a && a.s < 2 && opOn() ? g().ops.flat().filter(v => opImpOK(1 - sideOf(v), v)) : [];
  return l.length
    ? `<details class="sm fold" data-k="imph" ${OPEN.has('imph') ? 'open' : ''}><summary>Tac Op Implant: an operative was implanted</summary><div class="acts">${l.map(v => `<button data-a="o:imp" data-id="${esc(v.id)}">${esc(v.name)}<i>by ${esc(pname(1 - sideOf(v)))}</i></button>`).join('')}</div></details>`
    : '';
};
/* ---------- Recover Items: revealed before equipment is set up. G.rec[s] = 1 yes, 0 no ---------- */
const opRecFor = () =>
  opOn() && PK().tac && g().step === 'pre-deploy'
    ? [0, 1].filter(s => opTac(s) && (!TD[S.cfg.p[s].team] || archOf(s).includes('Recon')) && (PK().tac.Recon || []).some(x => x[0] === 'Recover Items'))
    : [];
const opRecDue = () => opRecFor().find(s => (g().rec || [])[s] == null);
function opRecHtml() {
  const s = opRecDue();
  return s == null
    ? ''
    : `<div class="box crq"><h3>Before equipment is set up</h3><h4 class="ask">${askBy(s)}: do you reveal the Tac Op Recover Items${ib(opKey('Recover Items'), 'Recover Items reveal')}?</h4><p class="hint">It can only be revealed now. Every team that could have it is asked.</p><div class="row"><button class="pri" data-a="o:rec" data-s="${s}" data-v="0">No</button><button data-a="o:rec" data-s="${s}" data-v="1">Yes, reveal it</button></div></div>`;
}
/* the Item markers that are not on the map yet */
const opRecPut = () => {
  const l = plMap() && !g().plOff ? plDue().filter(x => x.M.ev === 'Recover Items') : [];
  return l.length ? `<p class="sm">Place them on the map, before the equipment:</p><div class="plw">${l.map(x => plGo(x.s, x.M)).join('')}</div>` : '';
};
/* afterwards: who places the Item markers */
const opRecInfo = () =>
  opRecFor().length
    ? `<div class="box"><p class="sm asum"><span>Recover Items: <b>${
        opRecFor()
          .filter(s => g().rec[s])
          .map(s => esc(pname(s)))
          .join(' and ') || 'not revealed'
      }</b></span><button class="mini" data-a="o:recx">Change</button></p>${opRecFor()
        .filter(s => g().rec[s])
        .map(
          s =>
            `<p class="sm">${askBy(1 - s)} places the first Item marker on the centreline and the second within 2" of the territory of ${esc(pname(s))}. ${askBy(s)} then places the third one more than 6" from the own territory. Each more than 2" from other markers.</p>`,
        )
        .join('')}${opRecPut()}</div>`
    : '';
addPack('ao24', {
  sh: 'AO 2024',
  n: 'Approved Ops 2024',
  kill: KT_A,
  prim: true,
  cards: false,
  scout: true,
  crit: [
    ['Secure', 'From TP2: 1VP if you have secured markers, +1VP if you have secured more than your opponent.'],
    ['Loot', '1VP per Loot action, max. 2VP per Turning Point.'],
    ['Transmission', 'Initiate Transmission on markers; from TP2, 1VP for controlling any transmitting markers, +1VP for more than your opponent.'],
    ['Upload', 'Place your Upload points on markers and remove enemy ones. From TP2, score once from each marker: VP equal to your points there.'],
    ['Intel', 'Compile Intel adds Intel points to a marker, which can then be picked up. End of TP4: VP equal to the Intel points on controlled markers.'],
    ['Extraction', 'Search markers: 1VP, 2VP for the second one. The last one searched is the extraction marker: 1VP per Turning Point for controlling it, 2VP in TP4.'],
    ['Sabotage', '1VP per Sabotage of the marker in enemy territory. From TP2, 1VP each for controlling your own marker (unless sabotaged) and the centreline one. Max. 2VP per Turning Point.'],
    ['Power Surge', 'From TP2, one marker per Turning Point is surged. 1VP each for Reroute Power, for controlling the surged marker and for more markers than your opponent. Max. 2VP per Turning Point.'],
    ['Coordinates', 'Input Coordinates places your points. End of TP4, per marker: 1VP for having points there, 2VP in enemy territory, +1VP for more points than your opponent.'],
  ],
  tac: {
    Infiltration: [
      ['Surveillance', 'First Surveillance action', 'From TP2, 1VP for the Surveillance action in enemy territory, 1VP if an operative that performed it still has a Conceal order at the end of the Turning Point.'],
      ['Implant', 'First VP from this op', 'From TP2, use an attack dice to implant an enemy operative instead of harming it: 1VP. 1VP at the end of each Turning Point while an implanted enemy operative is in the killzone.'],
      ['Wiretap', 'First Wiretap action', 'From TP2, 1VP if an enemy operative starts or ends an action within 2" of your Wiretap marker, 1VP if one with an Engage order is there at the end of the Turning Point.'],
    ],
    Recon: [
      ['Confirm Kill', 'First incapacitated enemy operative', 'Confirm Kill markers where enemy operatives fall. From TP2, remove controlled ones for 1VP each, 2VP for an operative with 12 or more Wounds. Max. 2VP per Turning Point.'],
      ['Recover Items', 'Start of Set Up Operatives, before equipment', 'Your opponent places two of your Item markers, you place one. End of TP4: 2VP for each one that was picked up by your operatives and that you control.'],
      ['Plant Beacons', 'First Plant Beacon action', 'From TP2, per Turning Point: 1VP for a beacon placed in your own territory, 1VP for one placed in enemy territory.'],
    ],
    Security: [
      ['Contain', 'First VP from this op', 'From TP2, 1VP if no enemy operative is wholly within your territory, 1VP if none is wholly within 6" of your drop zone.'],
      ['Take Ground', 'First VP from this op', 'From TP2, VP for controlling terrain in enemy territory (on Volkus: 2VP for a stronghold, 1VP per ruin). Max. 2VP per Turning Point.'],
      ['Secure Centre', 'First VP from this op', 'From TP2, 1VP for more APL within 3" of the centre, 1VP for more APL on the centreline further away.'],
    ],
    'Seek & Destroy': [
      ['Overrun', 'First VP from this op', 'From TP2, 1VP if an operative wholly within enemy territory incapacitates an enemy operative, 1VP if 3 APL of such operatives are still there at the end of the Turning Point.'],
      ['Storm Objectives', 'First VP from this op', 'From TP2, 1VP for storming an objective marker, 1VP for controlling a stormed one at the end of the Turning Point.'],
      ['Champion', 'First champion selected', 'From TP2, select a champion as a Strategic Gambit: 1VP per enemy operative it incapacitates, 2VP with 12 or more Wounds. Max. 2VP per Turning Point.'],
    ],
  },
  OPX: {
    Secure: OPC.Secure,
    Loot: OPC.Loot,
    Transmission: OPC.Transmission,
    Upload: {
      act: [
        [
          'Upload',
          '1AP',
          'Your opponent loses all Upload points on an objective marker the active operative controls. The marker then gains one of yours, unless it already gained one of yours in this TP or you have already scored from it.',
          OPN1,
        ],
      ],
      vp: ['At the end of each TP from TP2, choose any markers with your Upload points: remove all of them and score as many VP.', 'Each marker only once per battle. You do not need to control it.'],
    },
    Intel: {
      act: [['Compile Intel', '1AP', 'An objective marker the active operative controls gains 1 Intel point. Both players use the same points.', OPN1 + ' Each marker only once per TP.']],
      add: ['From TP2, objective markers with at least 1 Intel point can be picked up with Pick Up Marker. A marker that was picked up gains no more Intel points.'],
      vp: ['At the end of TP4: VP equal to the Intel points (0 to 3) of each objective marker your operatives control.'],
    },
    Extraction: {
      act: [['Search', '1AP', 'An objective marker the active operative controls is searched. The last one to be searched becomes the extraction marker.', OPN1 + ' Each marker only once per battle.']],
      add: [
        'The extraction marker can be picked up with Pick Up Marker.',
        'While an operative carries it, the Hit stat of its weapons is worsened by 1, it cannot perform Charge or Dash, and it cannot be removed and set up again more than 6" away.',
      ],
      vp: ['Search: 1VP for the first and the third marker that is searched, 2VP for the second.', 'At the end of each TP from TP2: 1VP if you control the extraction marker, 2VP in TP4.'],
    },
    Sabotage: {
      act: [['Sabotage', '1AP', 'The objective marker wholly within enemy territory is sabotaged if the active operative controls it.', OPN1 + ' Only once per TP.']],
      vp: ['1VP per Sabotage action.', 'At the end of each TP from TP2: 1VP if you control the marker in your own territory (unless it was sabotaged in this TP), 1VP if you control the one on the centreline.', 'No more than 2VP per TP.'],
    },
    'Power Surge': {
      add: [
        'Strategic Gambit in each TP from TP2: one player selects an objective marker that is surged until the start of the next TP. Each marker only once per battle.',
        'The player without the initiative selects first, in the following TPs the players take turns.',
      ],
      act: [['Reroute Power', '1AP', 'The surged objective marker is rerouted if the active operative controls it.', OPN1 + ' Not if it is already rerouted.']],
      vp: ['1VP per Reroute Power action.', 'At the end of each TP from TP2: 1VP if you control the surged marker, 1VP if you control more objective markers than your opponent.', 'No more than 2VP per TP.'],
    },
    Coordinates: {
      act: [['Input Coordinates', '1AP', 'An objective marker the active operative controls gains one of your Objective points.', OPN1 + ' Each marker only once per TP for each player.']],
      vp: ['At the end of TP4: 1VP for each marker with at least one of your Objective points, 2VP if it is wholly within enemy territory.', 'Additionally 1VP for each marker with more of your points than of your opponent.'],
    },
    Surveillance: {
      rev: 'First Surveillance action.',
      act: [['Surveillance', '1AP', 'The active operative has gathered surveillance.', 'Not with an Engage order. It has to be wholly within enemy territory and there has to be a valid target for it. ' + OPN1]],
      vp: ['Once per TP from TP2: 1VP if your operative performs Surveillance.', 'At the end of each TP from TP2: 1VP if an operative that performed it in this TP is in the killzone with a Conceal order.'],
    },
    Implant: {
      rev: 'First VP from this op.',
      add: [
        'While your operative fights, one of your attack dice can implant the enemy operative instead of striking or blocking. The dice is discarded.',
        'While your operative shoots an enemy operative within 6", one of your attack dice can implant it instead of inflicting damage.',
        'Each operative can only be implanted once, and not in TP1.',
      ],
      vp: ['Once per TP from TP2: 1VP if you implant an enemy operative.', 'At the end of each TP from TP2: 1VP if any implanted enemy operative is in the killzone.'],
    },
    Wiretap: {
      rev: 'First Wiretap action.',
      act: [['Wiretap', '1AP', 'Place your Wiretap marker within control range of the active operative. It is removed in the next Ready step.', OPN1 + ' Not in an activation in which the operative was set up, and only once per TP.']],
      vp: ['Once per TP from TP2: 1VP if an enemy operative starts or ends an action within 2" of your Wiretap marker.', 'At the end of each TP from TP2: 1VP if an enemy operative with an Engage order is within 2" of it.'],
    },
    'Confirm Kill': {
      rev: 'First enemy operative incapacitated.',
      add: ['Each time an enemy operative is incapacitated, place one of your Confirm Kill markers within its control range before it is removed.'],
      vp: [
        'At the end of each TP from TP2, you can remove a Confirm Kill marker that your operative controls for 1VP, or 2VP if the fallen operative had a Wounds stat of 12 or more.',
        'The marker must not be contested by enemy operatives, and no enemy operative may be within control range of your operative.',
        'No more than 2VP per TP.',
      ],
    },
    'Recover Items': {
      rev: 'At the start of the Set Up Operatives step, before equipment is set up.',
      add: [
        'Your opponent places one of your Item markers on the centreline and one within 2" of your territory. You then place one more than 6" from your territory. Each has to be more than 2" from other markers.',
        'After TP1, your operatives can pick them up with Pick Up Marker.',
      ],
      vp: ['At the end of TP4: 2VP for each of your Item markers that your operatives picked up at some point and that they control now. They do not need to carry it.'],
    },
    'Plant Beacons': {
      rev: 'First Plant Beacon action.',
      act: [
        [
          'Plant Beacon',
          '1AP',
          'Place a Beacon marker within control range of the active operative, more than 4" from your drop zone, more than 6" from your other Beacon markers and with no part underneath Vantage terrain.',
          OPN1 + ' Not in an activation in which the operative was set up.',
        ],
      ],
      vp: ['Once per TP from TP2: 1VP if a beacon is placed wholly within your territory.', 'Once per TP from TP2: 1VP if a beacon is placed wholly within enemy territory.'],
    },
    Contain: {
      rev: 'First VP from this op.',
      vp: ['At the end of each TP from TP2: 1VP if no enemy operative is wholly within your territory.', '1VP if no enemy operative is wholly within 6" of your drop zone.'],
    },
    'Take Ground': {
      rev: 'First VP from this op.',
      add: [
        'An operative contests a stronghold if it is wholly within it. It contests any other terrain feature within its control range or while it is underneath its Vantage terrain.',
        'You control a terrain feature if your operatives contesting it have a higher total APL than those of your opponent.',
      ],
      vp: [
        'At the end of each TP from TP2, on Volkus: 2VP if you control any stronghold in enemy territory, 1VP for each large or small ruin you control there.',
        'Gallowdark: 1VP for each access point you control on the centreline or in enemy territory.',
        'Other killzones: 1VP for each terrain feature with Heavy terrain you control in enemy territory.',
        'No more than 2VP per TP.',
      ],
    },
    'Secure Centre': {
      rev: 'First VP from this op.',
      vp: [
        'At the end of each TP from TP2: 1VP if your operatives within 3" of the centre of the killzone have a higher total APL than those of your opponent.',
        '1VP if your operatives on the centreline, but more than 3" from the centre, have a higher total APL than those of your opponent.',
      ],
    },
    Overrun: {
      rev: 'First VP from this op.',
      vp: [
        'Once per TP from TP2: 1VP if your operative incapacitates an enemy operative while it is wholly within enemy territory.',
        'At the end of each TP from TP2: 1VP if the operatives that did so in this TP and are still wholly within enemy territory have a total APL of 3 or more.',
      ],
    },
    'Storm Objectives': {
      rev: 'First VP from this op.',
      add: [
        'At the end of the activation of each of your operatives: an objective marker that it controls and that no enemy operative contests is stormed in this TP if enemy operatives controlled it at the start of that activation, or if it is wholly within enemy territory.',
      ],
      vp: ['Once per TP from TP2: 1VP if your operatives stormed an objective marker.', 'At the end of each TP from TP2: 1VP if you control an objective marker that your operatives stormed in this TP.'],
    },
    Champion: {
      rev: 'First champion selected.',
      add: ['As a Strategic Gambit in each TP from TP2, you can select one of your operatives as the champion for this TP.'],
      vp: ['From TP2: 1VP each time your champion incapacitates an enemy operative, 2VP if that operative had a Wounds stat of 12 or more.', 'No more than 2VP per TP.'],
    },
  },
  OPSC: {
    Upload: {
      act: [
        {
          k: 'Upload',
          t: () => 'The Upload points of the opponent on this marker are removed, then it gains one of yours.',
          mk: (i, s) => {
            const U = opUpl(s, g().tp);
            return opUpl(1 - s, g().tp).n[i] ? '' : U.done.includes(i) ? 'already scored from it' : U.got.includes(i) ? 'already gained your Upload point in this Turning Point' : '';
          },
        },
      ],
      q: (s, tp) => {
        const n = tp > 1 && !opFinal(tp) ? opUpl(s, tp).n : [],
          l = n.map((x, i) => [i, `${opMkName(i)}: ${x}VP`]).filter(([i]) => n[i]);
        return l.length ? [{ k: 'upl' + s, multi: 9, t: `${pname(s)}: from which objective markers do you score now? Your Upload points there are removed, and each marker counts only once per battle.`, o: l }] : [];
      },
      mks: (i, tp) => {
        const s = [0, 1].find(p => opUpl(p, tp, opEnd(tp)).n[i]);
        return s == null ? null : { t: opPl(opUpl(s, tp, opEnd(tp)).n[i], 'Upload point') + ' of ' + pname(s), o: s };
      },
      vp: (s, tp, end) => (end ? opUpl(s, tp, 1).vp.map(([i, n]) => [n, opPl(n, 'Upload point') + ' on ' + opMkName(i)]) : []),
    },
    Intel: {
      act: [
        {
          k: 'Compile Intel',
          mk: i => (opBy('Pick up objective marker', 9, i) ? 'was picked up, gains no more Intel points' : opEv('Compile Intel', null, g().tp).some(e => e.m === i) ? 'already gained an Intel point in this Turning Point' : ''),
        },
        opPickAct(i => (opIntel(i) ? '' : 'no Intel point')),
      ],
      ctl: tp => (opFinal(tp) ? opAll().filter(opIntel) : []),
      mks: i => (opIntel(i) ? { t: opPl(opIntel(i), 'Intel point') + (opPicked(i) ? ', carried by ' + opPicked(i).name : '') } : null),
      vp: (s, tp, end) =>
        end && opFinal(tp)
          ? opHas(s, tp)
              .filter(opIntel)
              .map(i => [opIntel(i), `${opMkName(i)} controlled with ${opPl(opIntel(i), 'Intel point')}`])
          : [],
    },
    Extraction: {
      act: [{ k: 'Search', mk: i => (opBy('Search', 9, i) ? 'already searched' : '') }, opPickAct(i => (opExtr(9) === i ? '' : 'only the extraction marker'))],
      ctl: tp => (tp > 1 && opExtr(tp) != null ? [opExtr(tp)] : []),
      mks: (i, tp) =>
        opExtr(tp) === i ? { t: 'extraction marker' + (opPicked(i) ? ', carried by ' + opPicked(i).name : ''), o: opPicked(i) ? sideOf(opPicked(i)) : null } : opBy('Search', tp, i) ? { t: 'searched' } : null,
      vp: (s, tp, end) =>
        opEv('Search')
          .map((e, j) => [e, j])
          .filter(([e]) => e.s === s && e.tp === tp)
          .map(([, j]) => [j === 1 ? 2 : 1, `Search, marker ${j + 1} of ${opMkN()}`])
          .concat(end && tp > 1 && opExtr(tp) != null && opCtl(opExtr(tp), tp) === s ? [[tp >= 4 ? 2 : 1, 'extraction marker controlled']] : []),
    },
    Sabotage: {
      max: 2,
      act: [
        {
          k: 'Sabotage',
          mk: (i, s) => {
            const w = opTerr(i, g().tp);
            return w != null && w !== 1 - s ? 'only the marker in enemy territory' : opEv('Sabotage', null, g().tp).some(e => e.m === i) ? 'already sabotaged in this Turning Point' : '';
          },
        },
      ],
      ctl: tp => (tp > 1 ? opAll().filter(i => !opEv('Sabotage', null, tp).some(e => e.m === i)) : []),
      q: (s, tp) => (tp > 1 ? opTerrQ(s, tp) : []),
      mks: (i, tp) => {
        const e = opEv('Sabotage', null, tp).find(x => x.m === i);
        return e ? { t: 'sabotaged', o: e.s } : null;
      },
      vp: (s, tp, end) =>
        opEv('Sabotage', s, tp)
          .map(() => [1, 'Sabotage action'])
          .concat(
            end && tp > 1
              ? opHas(s, tp)
                  .filter(i => !opEv('Sabotage', null, tp).some(e => e.m === i))
                  .flatMap(i => (opTerr(i, tp) === s ? [[1, 'marker in the own territory controlled']] : opTerr(i, tp) === 2 ? [[1, 'marker on the centreline controlled']] : []))
              : [],
          ),
    },
    'Power Surge': {
      max: 2,
      surge: 1,
      act: [{ k: 'Reroute Power', mk: (i, s) => (opSurge(g().tp) !== i ? 'not surged' : opBy('Reroute Power', 9, i) ? 'already rerouted' : '') }],
      ctl: tp => (tp > 1 ? opAll() : []),
      mks: (i, tp) => {
        const e = opBy('Reroute Power', tp, i);
        return opSurge(tp) === i ? { t: 'surged' + (e ? ', rerouted' : ''), o: e ? e.s : null } : e ? { t: 'rerouted', o: e.s } : null;
      },
      vp: (s, tp, end) =>
        opEv('Reroute Power', s, tp)
          .map(() => [1, 'Reroute Power action'])
          .concat(end && tp > 1 ? (opSurge(tp) != null && opCtl(opSurge(tp), tp) === s ? [[1, 'surged marker controlled']] : []).concat(opMore(s, tp)) : []),
    },
    Coordinates: {
      act: [{ k: 'Input Coordinates', mk: (i, s) => (opEv('Input Coordinates', s, g().tp).some(e => e.m === i) ? 'already gained your Objective point in this Turning Point' : '') }],
      q: (s, tp) => (opFinal(tp) && opEv('Input Coordinates').length ? opTerrQ(s, tp) : []),
      mks: i => {
        const l = [0, 1].filter(s => opPoints(i, s));
        return l.length ? { t: 'Objective points: ' + l.map(s => `${pname(s)} ${opPoints(i, s)}`).join(', '), o: l.length === 1 ? l[0] : null } : null;
      },
      vp: (s, tp, end) =>
        end && opFinal(tp)
          ? opAll()
              .filter(i => opPoints(i, s))
              .flatMap(i =>
                [opTerr(i, tp) === 1 - s ? [2, `points on ${opMkName(i)}, enemy territory`] : [1, 'points on ' + opMkName(i)]].concat(opPoints(i, s) > opPoints(i, 1 - s) ? [[1, `more points than the opponent on ${opMkName(i)}`]] : []),
              )
          : [],
    },
  },
  OPST: {
    Surveillance: {
      act: [
        {
          k: 'Surveillance',
          no: (s, a, o) => (o.order === 'E' ? 'Engage order' : ''),
          t: s => `It has to be wholly within the territory of ${pname(1 - s)}, and an enemy operative has to be a valid target for it.`,
        },
      ],
      q: (s, tp) => {
        const l = opEv('Surveillance', s, tp).map(e => opMan(s, e.id)).filter(Boolean);
        return l.length
          ? [{ k: 'srv' + s, t: `Is an operative that performed Surveillance in this Turning Point (${opNames(s, l.map(o => o.id))}) in the killzone with a Conceal order?`, o: YN, auto: l.some(o => inKz(o) && o.order === 'C') ? 1 : 0 }]
          : [];
      },
      vp: (s, tp, end) => (opEv('Surveillance', s, tp).length ? [[1, 'Surveillance action']] : []).concat(end && opAns(tp, 'srv' + s) ? [[1, 'operative in the killzone with a Conceal order']] : []),
    },
    Implant: {
      q: (s, tp) => {
        const l = tp > 1 ? opImps(s, tp).map(e => opMan(1 - s, e.id)).filter(Boolean) : [];
        return l.length ? [{ k: 'imp' + s, t: `Is an implanted operative of ${pname(1 - s)} (${opNames(1 - s, l.map(o => o.id))}) in the killzone?`, o: YN, auto: l.some(inKz) ? 1 : 0 }] : [];
      },
      vp: (s, tp, end) => (opEv('imp', s, tp).length ? [[1, 'enemy operative implanted']] : []).concat(end && opAns(tp, 'imp' + s) ? [[1, 'implanted enemy operative in the killzone']] : []),
    },
    Wiretap: {
      act: [
        {
          k: 'Wiretap',
          no: s => (opEv('Wiretap', s, g().tp).length ? 'already performed in this Turning Point' : ''),
          t: () => 'Place the Wiretap marker within its control range. Not in an activation in which the operative was set up.',
        },
      ],
      q: (s, tp) =>
        opEv('Wiretap', s, tp).length
          ? [
              { k: 'wta' + s, t: `Did an operative of ${pname(1 - s)} start or end an action within 2" of the Wiretap marker of ${pname(s)} in this Turning Point?`, o: YN },
              { k: 'wtb' + s, t: `Is an operative of ${pname(1 - s)} with an Engage order within 2" of the Wiretap marker of ${pname(s)} now?`, o: YN },
            ]
          : [],
      vp: (s, tp, end) => (end && opAns(tp, 'wta' + s) ? [[1, 'enemy action near the Wiretap marker']] : []).concat(end && opAns(tp, 'wtb' + s) ? [[1, 'enemy operative with an Engage order near the Wiretap marker']] : []),
    },
    'Confirm Kill': {
      max: 2,
      inc: { auto: () => 1, log: 'Confirm Kill marker placed' },
      q: (s, tp) => {
        const l = tp > 1 ? opCfk(s, tp) : [];
        return l.length
          ? [
              {
                k: 'cfk' + s,
                multi: 2,
                t: `Which Confirm Kill markers does ${pname(s)} remove for VP? Each has to be controlled by an operative of ${pname(s)}, not contested by the enemy, and no enemy operative may be within control range of that operative.`,
                o: l.map(e => [e.e, `${(opMan(1 - s, e.id) || {}).name}: ${opMw(1 - s, e.id) >= 12 ? 2 : 1}VP`]),
              },
            ]
          : [];
      },
      vp: (s, tp, end) =>
        end
          ? opInc('Confirm Kill', s)
              .filter(e => (opAns(tp, 'cfk' + s) || []).includes(e.e))
              .map(e => opKillVP(1 - s, e.id, `Confirm Kill marker of ${(opMan(1 - s, e.id) || {}).name}`))
          : [],
    },
    'Recover Items': {
      q: (s, tp) => (opFinal(tp) ? [{ k: 'itm' + s, t: `How many Item markers does ${pname(s)} control that were picked up by own operatives at some point?`, o: opNum(0, 3) }] : []),
      vp: (s, tp, end) => (end && opAns(tp, 'itm' + s) ? [[2 * opAns(tp, 'itm' + s), opPl(opAns(tp, 'itm' + s), 'Item marker') + ' recovered']] : []),
    },
    'Plant Beacons': {
      act: [
        {
          k: 'Plant Beacon',
          t: () => 'Place it within control range, more than 4" from your drop zone, more than 6" from your other beacons and with no part underneath Vantage terrain. Not in an activation in which the operative was set up.',
          ask: e => ({
            t: 'Where is the beacon?',
            o: [
              ['foe', 'Wholly within the territory of ' + pname(1 - e.s)],
              ['own', 'Wholly within the territory of ' + pname(e.s)],
              ['mid', 'Neither of them'],
            ],
          }),
        },
      ],
      vp: (s, tp) =>
        [
          ['own', 'beacon in the own territory'],
          ['foe', 'beacon in enemy territory'],
        ]
          .filter(([k]) => opEv('Plant Beacon', s, tp).some(e => e.v === k))
          .map(([, t]) => [1, t]),
    },
    Contain: {
      late: 1,
      q: (s, tp) => {
        const o = [
          [1, 'No, nobody'],
          [0, 'Yes'],
        ];
        return tp > 1
          ? [
              { k: 'cta' + s, t: `Is any operative of ${pname(1 - s)} wholly within the territory of ${pname(s)}?`, o },
              { k: 'ctb' + s, t: `Is any operative of ${pname(1 - s)} wholly within 6" of the drop zone of ${pname(s)}?`, o },
            ]
          : [];
      },
      vp: (s, tp, end) => (end && opAns(tp, 'cta' + s) ? [[1, 'no enemy operative in the own territory']] : []).concat(end && opAns(tp, 'ctb' + s) ? [[1, 'no enemy operative within 6" of the own drop zone']] : []),
    },
    'Take Ground': {
      max: 2,
      late: 1,
      q: (s, tp) => (tp > 1 ? [Object.assign({ k: 'grd' + s }, opGround(s))] : []),
      vp: (s, tp, end) => (end && opAns(tp, 'grd' + s) ? [[opAns(tp, 'grd' + s), 'terrain controlled in enemy territory']] : []),
    },
    'Secure Centre': {
      late: 1,
      q: (s, tp) =>
        tp > 1
          ? [
              { k: 'cen' + s, t: `Is the total APL of the operatives of ${pname(s)} within 3" of the centre of the killzone higher than that of ${pname(1 - s)}?`, o: YN },
              { k: 'lin' + s, t: `Is the total APL of the operatives of ${pname(s)} on the centreline, but more than 3" from the centre, higher than that of ${pname(1 - s)}?`, o: YN },
            ]
          : [],
      vp: (s, tp, end) => (end && opAns(tp, 'cen' + s) ? [[1, 'more APL in the centre']] : []).concat(end && opAns(tp, 'lin' + s) ? [[1, 'more APL on the centreline']] : []),
    },
    Overrun: {
      inc: {
        tp: 2,
        ask: (o, s) => ({ t: `Which operative of ${pname(s)}, wholly within the territory of ${pname(1 - s)}, incapacitated ${o.name}?`, o: opOpts(opMe(s)).concat([[0, 'None of them']]) }),
      },
      q: (s, tp) => {
        const l = tp > 1 ? opOver(s, tp) : [];
        return l.length && sum(l.map(o => aplOf(s, o))) >= 3
          ? [{ k: 'ovr' + s, t: `Do the operatives of ${pname(s)} that did so and are still wholly within the territory of ${pname(1 - s)} have a total APL of 3 or more? (${l.map(o => `${o.name}, APL ${aplOf(s, o)}`).join('; ')})`, o: YN }]
          : [];
      },
      vp: (s, tp, end) => (tp > 1 && opInc('Overrun', s, tp).length ? [[1, 'enemy operative incapacitated from enemy territory']] : []).concat(end && opAns(tp, 'ovr' + s) ? [[1, '3 or more APL still in enemy territory']] : []),
    },
    'Storm Objectives': {
      late: 1,
      q: (s, tp) =>
        tp < 2
          ? []
          : [
              {
                k: 'stm' + s,
                multi: 9,
                t: `Which objective markers did operatives of ${pname(s)} storm in this Turning Point? At the end of its activation the operative controlled the marker and no enemy contested it; the marker is in enemy territory, or the enemy controlled it when that activation started.`,
                o: opAll().map(i => [i, opMkName(i)]),
              },
            ],
      ctl: (tp, s) => (tp > 1 && opAns(tp, 'stm' + s)) || [],
      vp: (s, tp, end) => {
        const l = (end && opAns(tp, 'stm' + s)) || [];
        return (l.length ? [[1, 'objective marker stormed']] : []).concat(l.length && opHas(s, tp, l).length ? [[1, 'stormed objective marker controlled']] : []);
      },
    },
    Champion: {
      max: 2,
      gam: { no: noTp1, pick: 'own1', t: 'This operative is the champion for this Turning Point.' },
      inc: {
        rev: 1,
        no: s => !opChamp(s, g().tp),
        ask: (o, s) => ({ t: `Did the champion ${(opChamp(s, g().tp) || {}).name} incapacitate ${o.name}?`, o: YN }),
      },
      vp: (s, tp) => opInc('Champion', s, tp).map(e => opKillVP(1 - s, e.id, 'operative incapacitated by the champion')),
    },
  },
});

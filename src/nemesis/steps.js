/* nemesis/steps: Nemesis step texts and results */
/* ---------- Schritte ---------- */
function nStep(st) {
  const G = g(),
    C = nC(),
    id = G.nm,
    M = NMIS[id],
    P = njo(),
    r = G.mv.roles;
  const lnkM = nLink(M.a, 'Mission and map on Wahapedia') + (M.pdf ? ' · ' + xlnk(M.pdf, 'Official mission pack (PDF)') : '');
  const rulesBox = () =>
    (M.rules && M.rules.length) || M.act
      ? `<details class="box"><summary><b>Mission rules</b></summary><ul class="rl sm">${(M.rules || []).map(x => `<li><b>${esc(x[0])}:</b> ${esc(x[1])}</li>`).join('')}${(M.act || []).map(x => `<li><b>${esc(x[0])} (${x[1]}):</b> ${esc(x[2])}</li>`).join('')}</ul><p class="sm">${esc(M.vic)}</p></details>`
      : '';
  switch (st) {
    case 'pre-setup': {
      let b = `<p><b>${esc(M.pk)} ${M.nr}: ${esc(M.n)}</b>${ib('nm|' + id, M.n + ' reveal')} · ${esc(M.sum)}</p>`;
      if (r)
        b += `<p class="sm">Roles: <b style="color:${col(0)}">${esc(pname(0))}</b> is the ${r[0]} player, <b style="color:${col(1)}">${esc(pname(1))}</b> the ${r[1]} player.</p>`;
      if (P)
        b += ck(
          [
            'Killzone ' +
              (M.kz === 'tombworld' ? 'Tomb World' : 'Volkus') +
              ' and objective markers according to the mission map (another killzone with similar terrain works too)',
            "Drop zones as per the map: yours and the NPOs'" + (id === 'amb1' ? ' (several NPO drop zones)' : ''),
          ]
            .concat(
              id === 'jo4'
                ? [
                    'Roles: you are ' +
                      (G.mv.role === 'off' ? 'Offence' : 'Defence') +
                      ', the NPOs ' +
                      (G.mv.role === 'off' ? 'Defence' : 'Offence'),
                  ]
                : [],
            )
            .concat(
              id === 'amb1'
                ? ['The tracker handles the Ambull deck (cards 1–8) and the intruder deck (9–13)']
                : [
                    'The tracker handles NPO activation cards 1–13 (alternatively one suit of playing cards: ace 1, jack 11, queen 12, king 13)',
                  ],
            ),
        );
      else {
        const pre =
          id === 'no4'
            ? ['The Advancing player (' + esc(pname(G.setupWin)) + ') has the initiative before the battle']
            : ['Roll-off: the winner decides who has the initiative'];
        b += ck(
          pre.concat(
            M.set === 'no'
              ? [
                  'Assign drop zones as per the mission map',
                  "Set up Killzone: Volkus and the objective markers according to the map, note the mission's special rules",
                ]
              : [
                  'Killzone: Volkus and ' + (id === 'arc2' ? 'infocore markers' : 'objective markers') + ' according to the mission map',
                  'The player with the initiative selects a drop zone, the other player gets the other one',
                ],
          ),
        );
        if (id !== 'no4')
          b += `<div class="box"><h3>Roll-off: who has the initiative?</h3>${rollOffHtml()}${sideBtns('setupwin', G.setupWin)}<p class="hint">Both roll a D6, re-roll ties. The winner decides.</p></div>`;
        b += nSideBox();
      }
      return { h: 'Set up the battle', b: b + rulesBox() + `<p class="sm">${lnkM}</p>` };
    }
    case 'pre-select': {
      let L;
      if (P) {
        const nn = G.ops[0].some(o => o.nem && !o.arc);
        L = (
          nn || nNemNPO()
            ? ['Create the NEMESIS operative of each side that uses one. Its size limits how many other operatives (or NPO points) that side has']
            : []
        ).concat([
          'Select the operatives for your kill team' +
            (nn ? ' (fewer with a Nemesis, see the table in the setup)' : '') +
            '; in co-op you split them',
          id === 'amb1'
            ? 'Select datacards for the sentry NPOs'
            : 'Select NPO datacards, all from the same faction' + (nNemNPO() ? ' as the NEMESIS NPO' : ''),
          "Up to 4 equipment options, each only once, in total (not per player). NPOs don't get equipment",
          'Together you gain 2CP, the NPOs none (already entered)',
        ]);
      } else
        L = (
          M.set === 'no'
            ? [
                'Each player creates a Nemesis from the same faction as their kill team',
                'Select the remaining operatives in secret (fewer as per the table), then reveal simultaneously',
              ]
            : ['Select operatives in secret according to the selection rules, then reveal simultaneously']
        ).concat(['Select up to 4 equipment options in secret, each only once, then reveal', 'Each player gains 2CP (already entered)']);
      return { h: 'Operatives & equipment', b: ck(L) };
    }
    case 'pre-deploy': {
      let L;
      if (P) {
        L = [plSetup() ? '' : 'Set up equipment that is set up before the battle']
          .concat(M.setup || [])
          .concat([
            'Set up your operatives wholly within your drop zone, all with a Conceal order',
            'If a NEMESIS is too big for its drop zone, it is set up with its base touching its killzone edge',
          ]);
      } else {
        const n = s => Math.ceil(G.ops[s].filter(o => !o.nem).length / (M.set === 'no' ? 2 : 3));
        L = [plSetup() ? '' : 'Alternate setting up equipment piece by piece, initiative first']
          .concat(
            M.set === 'no'
              ? [
                  'Each player sets up their Nemesis, initiative first',
                  'Then alternate setting up half of the remaining operatives each (rounding up: ' + n(0) + ' or ' + n(1) + ')',
                ]
              : ['Alternate setting up one third of your kill team each (rounding up: ' + n(0) + ' or ' + n(1) + ')'],
          )
          .concat(
            ['Wholly within your own drop zone, all with a Conceal order'],
            M.set === 'no' ? ['If a NEMESIS is too big, it is set up with its base touching its killzone edge'] : [],
            id === 'amb2'
              ? ['The Ambull and Borewyrms are in reserve; they arrive via the intruder deck']
              : id === 'arc2'
                ? ['The Archivist only enters play in the Ready step of TP 2']
                : [],
          );
      }
      let b = plSetup() + ck(L);
      if (P) b += `<p class="sm">NPO points: ${fpt(nPtsG())} set up, ${fpt(G.pool)} in the reinforcement pool.</p>`;
      b += nResBox();
      return { h: 'Set up', b };
    }
    case 'init': {
      if (!P) return null;
      if (id === 'amb1') {
        const perms = [
          [0, 1, 2],
          [0, 2, 1],
          [1, 0, 2],
          [1, 2, 0],
          [2, 0, 1],
          [2, 1, 0],
        ];
        const cur = G.mv.order ? G.mv.order.join('') : '';
        return {
          h: 'Activation order',
          b: `<p>Instead of the initiative, each side rolls a D6: you, the sentries and the Ambull side. The highest activates first, then the second and so on. Ties are re-rolled.</p><div class="row"><button class="pri" data-a="n:ord3r">🎲 Roll for everyone</button></div><div class="box"><h3>Enter the order</h3><div class="acts">${perms.map(p => `<button data-a="n:ord3" data-v="${p.join('')}" class="${cur === p.join('') ? 'on' : ''}">${p.map(x => esc(pname(x))).join(' → ')}</button>`).join('')}</div></div><p class="hint">Whoever activates first has the initiative for CP purposes: otherwise you gain 2CP from TP 2.</p>`,
        };
      }
      if (G.tp === 1)
        return {
          h: 'Initiative',
          b: `<p>In TP 1 <b>you</b> have the initiative. You activate first.</p><p class="hint">From TP 2 it is rolled: one D6 for you, one for the NPOs. If the NPOs win, they always take the initiative.</p>`,
        };
      return {
        h: 'Initiative',
        b: `<p>Roll-off: one D6 for you, one for the NPOs. If the NPOs win, they always take the initiative. If you win, you decide.</p><div class="box"><h3>Who won?</h3>${rollOffHtml()}${sideBtns('rollwin', G.rollWin)}</div>${pveInit()}<p class="hint">The side with the initiative activates first. Without the initiative you gain 2CP instead of 1CP from TP 2.</p>`,
      };
    }
    case 'gambit': {
      if (!P) return null;
      const gm = M.gam;
      let n = '';
      if (gm && G.tp >= 2) {
        const done = G.mv.gamTP === G.tp,
          p = gm[0] === 'd3p2' ? 'D3+2' : 'D3';
        n = `<p class="sm"><b>Reinforcements.</b> ${esc(gm[1])}</p>${
          done
            ? G.mv.rein
              ? `<p class="sm">Set up NPOs from the pool: tap each one.</p>${nReinHtml()}<div class="row"><button class="pri" data-a="n:reinok">Reinforcements are set up</button></div>`
              : '<p class="hint">Done this TP.</p>'
            : gm[0] === 'amb3' && !G.mv.extr
              ? '<div class="row"><button class="pri" data-a="n:gam">+1 point</button></div>'
              : d3Html(p + ' points into the pool', 'gam')
        }`;
      }
      let b = gambitHtml(n);
      if (gm && G.tp < 2) b += `<p class="hint">In TP 1 the NPOs have no gambit. From TP 2 they bring reinforcements.</p>`;
      b += nFlankHtml();
      return { h: 'Gambits', b };
    }
    case 'endtp': {
      let b = '';
      if (P) {
        if (id === 'jo4')
          b += nMqHtml();
        else if (id === 'amb1' && G.tp >= 2)
          b += nIntrEnd();
        else b += `<p>End of TP ${G.tp}. ${esc(M.vic)}</p>`;
        if (id === 'jo2' && G.tp >= 4)
          b += `<div class="box"><h3>End the battle?</h3><p class="sm">From the end of TP 4 you can end the battle. With Next, another Turning Point follows.</p><div class="row"><button data-a="n:end">End the battle now</button></div></div>`;
      } else {
        const sc = nScoreNow();
        b +=
          `<p>${esc(M.vic)}</p>` +
          (sc
            ? `<div class="box"><h3>VP in TP ${G.tp}</h3><div class="row">${[0, 1].map(s => `<span class="row" style="gap:4px"><b style="color:${col(s)}">${esc(pname(s))}</b><button data-a="n:vp" data-s="${s}" data-d="-1" aria-label="minus">−</button><b style="min-width:20px;text-align:center">${G.nvp[s][G.tp - 1]}</b><button data-a="n:vp" data-s="${s}" data-d="1" aria-label="plus">+</button></span>`).join('')}</div><p class="hint">${esc(sc)}</p>${
                M.act && M.act[0][0] === 'Secure'
                  ? `<p class="sm">Secured markers: ${[0, 1].map(s => esc(pname(s)) + ' <b>' + nSecN(s) + '</b>').join(', ')}. Their VP are already entered.${id === 'no3' ? ' <b>Add the VP for killzone quarters.</b>' : ''}</p>`
                  : ''
              }<div class="row"><button data-a="n:vpok" class="${G.mv.vpok === G.tp ? 'on' : 'pri'}">${G.mv.vpok === G.tp ? '✓ VP are correct' : 'VP are correct'}</button></div></div>`
            : '');
        if (id === 'amb2' && G.tp >= 2) b += nIntrEnd();
        if (id === 'arc2')
          b += `<div class="box"><h3>Negotiation points</h3><p class="sm">Each player gains points equal to the number of infocores enemy operatives control.</p>${[0, 1]
            .map(
              s =>
                `<h4 class="ask">How many infocores do operatives of ${esc(pname(1 - s))} control?</h4><div class="row">${Array.from({ length: nMkN() + 1 }, (_, i) => `<button data-a="n:nq" data-s="${s}" data-v="${i}" class="${nNq()[s] === i ? 'on' : ''}">${i}</button>`).join('')}</div><p class="hint">${esc(pname(s))} gains as many points, now ${G.mv.neg[s]}.</p>`,
            )
            .join('')}</div>`;
        if (M.ext && G.tp >= 4)
          b += `<div class="box"><h3>Besieged</h3><p class="sm">If the Advancing player has operatives in the Holding player's territory, they can roll a D6: on a 3+ another TP follows.</p>${
            nExtDue()
              ? `<div class="row"><button class="pri" data-a="n:ext">Roll D6</button><button data-a="n:ext" data-v="no">No roll: the battle ends</button></div><div class="row" style="margin-top:8px"><span class="sm mut">or real dice:</span>${[1, 2, 3, 4, 5, 6].map(v => `<button class="mini" data-a="n:ext" data-v="${v}">${v}</button>`).join('')}</div>`
              : `<p class="sm">${G.mv.extR ? 'Roll ' + G.mv.extR : 'No roll'}: ${G.mv.ext ? '<b>another Turning Point follows.</b>' : '<b>the battle ends.</b>'}</p>`
          }</div>`;
      }
      return { h: 'End of TP ' + G.tp, b: b + nMisBox() };
    }
    case 'end':
      return { h: 'End of the battle', b: nEndHtml() };
  }
  return null;
}
/* end of a Turning Point: the intruder card; the two markers of Strongpoint Assault */
const nIntrEnd = () => {
  const G = g(),
    i = G.mv.intr;
  return `<div class="box"><h3>Intruder deck</h3><p class="sm">Draw a card at the end of each TP after the first.</p>${nIntrDue() ? '<div class="row"><button class="pri" data-a="n:intr" data-v="end">Draw intruder card</button></div>' : `<p class="sm">${G.mv.intrTP === G.tp && i ? `Card ${i.c}: ${esc(i.t)}` : 'The deck is empty.'}</p>`}</div>`;
};
function nMqHtml() {
  const G = g(),
    q = nMq(),
    me = G.mv.role === 'off' ? 0 : 1;
  return `<div class="box"><h3>Safeguard Munition Routes</h3><p class="sm">The side that controls a marker can move it: ${esc(pname(me))} (Offence) forwards, ${esc(pname(1 - me))} (Defence) backwards.</p>${[0, 1]
    .map(i => {
      const p = G.mv.mk[i] - (q[i] || 0);
      return `<h4 class="ask">Marker ${'AB'[i]} was on position ${p}. Who controls it?</h4><div class="seg">${[
        [1, 'Offence: to ' + (p + 1)],
        [-1, 'Defence: back to ' + (p - 1)],
        [0, 'It stays on ' + p],
      ]
        .filter(([v]) => p + v >= 1 && p + v <= 3)
        .map(([v, l]) => `<button data-a="n:mq" data-i="${i}" data-v="${v}" class="${q[i] === v ? 'on' : ''}">${l}</button>`)
        .join('')}</div>`;
    })
    .join('')}</div>`;
}
const nPtsG = () =>
  sum(
    g()
      .ops[1].filter(o => o.dc)
      .map(o => NPOD[o.dc][6]),
  );
function nScoreNow() {
  const G = g(),
    id = G.nm;
  if (id === 'no1') return G.tp >= 2 ? '1VP per objective marker your team has secured.' : '';
  if (id === 'no2') return G.tp >= 3 ? "2VP per controlled flank, 1VP per flank you contest but don't control." : '';
  if (id === 'no3') return G.tp >= 3 ? '2VP per secured objective marker, 1VP per controlled quarter wholly within enemy territory.' : '';
  return '';
}
function nExtra(st) {
  const G = g(),
    id = G.nm;
  let h = '';
  if (st === 'init' && id === 'no4')
    h += `<p class="hint">Besieged: the Advancing player (${esc(pname(G.mv.roles[0] === 'Advancing' ? 0 : 1))}) can re-roll their initiative roll.</p>`;
  if (st === 'ready') {
    if (Object.keys(G.dk).some(k => k !== 'intr')) h += `<p class="hint">The NPO activation cards have been reshuffled.</p>`;
    if (id === 'arc1' && G.tp >= 2 && !G.mv.betr) {
      const md = (G.mv.bm1 ? 1 : 0) + (G.tp === 3 || G.tp === 4 ? 1 : 0) + (G.mv.carry ? 2 : 0);
      h += `<div class="box" style="border-color:var(--red)"><h3>Betrayal</h3><label class="ckl"><input type="checkbox" data-nf="bm1" ${G.mv.bm1 ? 'checked' : ''}> Two or more of your operatives are closer to your killzone edge than the Archivist (+1)</label><label class="ckl"><input type="checkbox" data-nf="carry" ${G.mv.carry ? 'checked' : ''}> A player operative is carrying the objective marker (+2)</label><p class="sm">${G.tp === 3 || G.tp === 4 ? 'TP ' + G.tp + ': +1. ' : ''}Total modifier: +${md}. On a 7+ the Archivist becomes an NPO.</p><div class="row"><button data-a="n:betr" ${G.mv.bet && G.mv.bet[0] === G.tp ? 'disabled' : ''}>Roll D6</button><button data-a="n:betrgo">Enter betrayal</button></div>${G.mv.bet && G.mv.bet[0] === G.tp ? `<p class="sm">Roll ${G.mv.bet[1]} +${G.mv.bet[2]} = ${G.mv.bet[1] + G.mv.bet[2]}: ${G.mv.bet[1] + G.mv.bet[2] >= 7 ? '<b>Betrayal!</b>' : 'he stays with you'}</p>` : ''}</div>`;
    }
    if (id === 'arc1' && G.mv.betr) h += `<p class="hint">The Archivist is an NPO and the enemy of all.</p>`;
    if (id === 'arc2' && G.tp === 2)
      h += `<p class="hint">The Archivist has now been set up at the centre of a random neutral killzone edge (ready, Conceal).</p>`;
    const nec = G.ops.flat().filter(o => o.nem && o.nem.alg === 'NECRON' && !o.inc);
    nec.forEach(o => {
      h += `${o.lm && o.lm[0] === G.tp ? `<p class="sm">${esc(o.name)}: Living Metal, ${o.lm[1]} wounds regained</p>` : d3Html(esc(o.name) + ': Living Metal, regain D3+1 wounds', 'heal|' + o.id)}`;
    });
  }
  return h;
}
/* ---------- Ergebnis ---------- */
function nBonus(s) {
  const G = g(),
    id = G.nm;
  let b = 0;
  if (NMIS[id].set === 'no') {
    const e = G.ops[1 - s].find(o => o.nem && !o.fix);
    if (e) b += e.inc ? 2 : e.w < e.mw / 2 ? 1 : 0;
  }
  if (id === 'no4') {
    const r = G.mv.roles;
    b += r[s] === 'Holding' ? 2 * G.mv.left : 2 * (3 - G.mv.left);
  }
  if (id === 'amb2') b += G.mv.bwm[s];
  if (id === 'arc2') b += G.mv.ic[s];
  if (id === 'amb1' && s === 1) {
    const inc = G.ops[0].filter(o => o.inc).length;
    b += Math.max(0, G.mv.objN - G.mv.elim) + Math.floor((inc * 3) / Math.max(1, G.start[0]));
  }
  return b;
}
function nTotal(s) {
  const G = g();
  if (!G || !G.nvp) return 0;
  return sum(G.nvp[s]) + (G.nve[s] || 0) + (G.over ? nBonus(s) : 0);
}
function nResult() {
  const G = g(),
    id = G.nm,
    M = NMIS[id],
    V = G.mv;
  if (id === 'jo1') {
    const v = sum(G.nvp[0]);
    const r = M.res.find(x => v >= x[0]);
    return { lab: r[1], nx: r[2], why: v + ' VP' };
  }
  if (id === 'jo2') return V.res == null ? null : { lab: M.resSel[V.res][1], nx: M.resSel[V.res][2], why: M.resSel[V.res][0] };
  if (id === 'jo3') {
    const e = G.ops[0].filter(o => o.esc).length,
      f = e / Math.max(1, G.start[0]);
    const r = M.resEsc.find(x => f >= x[0]);
    return { lab: r[1], nx: r[2], why: e + ' of ' + G.start[0] + ' escaped' };
  }
  if (id === 'jo4') {
    const a3 = V.mk.some(x => x >= 3),
      b2 = V.mk.every(x => x >= 2);
    const off = V.role === 'off';
    if (a3)
      return off
        ? { lab: 'Major victory', nx: 'win', why: 'One marker is on position 3' }
        : { lab: 'Major defeat', nx: 'loss', why: 'One marker is on position 3' };
    if (b2)
      return off
        ? { lab: 'Minor defeat', nx: 'jo2', why: 'Both markers on position 2' }
        : { lab: 'Minor victory', nx: 'jo3', why: 'Both markers on position 2' };
    return off
      ? { lab: 'Major defeat', nx: 'jo1', why: 'No more than one marker on position 2' }
      : { lab: 'Major victory', nx: 'jo1', why: 'No more than one marker on position 2' };
  }
  if (id === 'amb1') {
    const a = nTotal(0),
      b = nTotal(1);
    return { lab: a > b ? 'Victory' : a < b ? 'Defeat' : 'Draw', nx: null, why: a + ' : ' + b + ' VP' };
  }
  if (id === 'arc1') return V.res == null ? null : { lab: ['Victory', 'Draw', 'Defeat'][V.res], nx: null, why: '' };
  return null;
}
const NNX = { jo4o: ['jo4', 'off'], jo4d: ['jo4', 'def'] };
function nNextLab(nx) {
  if (!nx) return '';
  if (nx === 'win') return 'Campaign won';
  if (nx === 'loss') return 'Campaign lost';
  const q = NNX[nx] || [nx, ''];
  const M = NMIS[q[0]];
  return 'Next mission: ' + M.nr + ' ' + M.n + (q[1] ? ' (' + (q[1] === 'off' ? 'Offence' : 'Defence') + ')' : '');
}
function nEndHtml() {
  const G = g(),
    id = G.nm,
    M = NMIS[id],
    V = G.mv;
  let h = '';
  const btns = x =>
    `<div class="row">${x || ''}<button data-a="newgame">New game</button><button data-a="rematch">Same mission again</button><button class="warn" data-a="resetall">Reset everything</button></div>`;
  if (njo()) {
    if ((id === 'jo2' && V.res == null) || (id === 'arc1' && V.res == null)) {
      const opts =
        id === 'jo2'
          ? M.resSel.map(x => x[0])
          : [
              'Victory: a player operative carries the objective marker and is in your territory',
              "Draw: otherwise, as long as the Archivist NPO doesn't contest the marker",
              "Defeat: the Archivist NPO contests the marker or the marker isn't in your territory",
            ];
      h += `<p>How do things stand at the end?</p><div class="olist">${opts.map((o, i) => `<button data-a="n:res" data-v="${i}"><span>${esc(o)}</span></button>`).join('')}</div>`;
      return h + btns();
    }
    if (id === 'jo4') h += `<div class="row">${nStep3(0, 'mk0', 0, 'Marker A', V.mk[0])}${nStep3(0, 'mk1', 0, 'Marker B', V.mk[1])}</div>`;
    if (id === 'amb1')
      h += `<div class="row">${nStep3(0, 'objN', 0, 'Objective markers on the map', V.objN)}</div><p class="sm">You: ${nTotal(0)}VP (removed markers) · NPOs: ${nTotal(1)}VP (remaining markers and per third of incapacitated operatives)</p>`;
    const R = nResult();
    if (V.res != null) h += `<button class="mini" data-a="n:res" data-v="-1">Change the answer</button>`;
    h =
      `<h2 style="font-size:46px;color:${/Sieg|[Vv]ictory/.test(R.lab) ? 'var(--ok)' : /Niederlage|[Dd]efeat/.test(R.lab) ? 'var(--red)' : 'var(--ink)'}">${esc(R.lab)}</h2><p class="sm">${esc(R.why)}</p>` +
      h;
    if (R.nx)
      h += `<div class="box"><h3>Campaign</h3><p>${esc(nNextLab(R.nx))}</p>${R.nx !== 'win' && R.nx !== 'loss' ? `<div class="row"><button class="pri" data-a="n:camp" data-v="${R.nx}">Prepare next mission</button></div><p class="hint">Teams and NPOs stay entered. You can adjust them in the setup.</p>` : ''}</div>`;
    return (
      h +
      `<p class="sm">Incapacitated NPOs: ${G.ops[1].filter(o => o.inc).length} · own losses: ${G.ops[0].filter(o => o.inc).length} of ${G.start[0]}</p>` +
      btns()
    );
  }
  if (id === 'no4') h += `<div class="row">${nStep3(0, 'left', 0, 'Objective markers still in the killzone', V.left)}</div>`;
  if (id === 'amb2')
    h += `<div class="row">${[0, 1].map(s => nStep3(s, 'bwm', 0, esc(pname(s)) + ': carried Borewyrm markers', V.bwm[s])).join('')}</div>`;
  if (id === 'arc2')
    h += `<div class="row">${[0, 1].map(s => nStep3(s, 'ic', 0, esc(pname(s)) + ': controlled infocores', V.ic[s])).join('')}</div>`;
  const t0 = nTotal(0),
    t1 = nTotal(1),
    w = t0 === t1 ? 'Draw' : esc(pname(t0 > t1 ? 0 : 1)) + ' wins';
  let tb = `<table class="vp"><thead><tr><th></th>${G.nvp[0].map((_, i) => (i < Math.max(4, G.tp) ? `<th>TP${i + 1}</th>` : '')).join('')}<th>Bonus</th><th>Total</th></tr></thead><tbody>${[0, 1].map(s => `<tr><td><b style="color:${col(s)}">${esc(pname(s))}</b></td>${G.nvp[s].map((v, i) => (i < Math.max(4, G.tp) ? `<td>${v}</td>` : '')).join('')}<td>${(G.nve[s] || 0) + nBonus(s)}</td><td><b>${nTotal(s)}</b></td></tr>`).join('')}</tbody></table>`;
  if (M.set === 'no')
    tb += `<p class="hint">Bonuses include the enemy Nemesis: 2VP if it is incapacitated, 1VP if it is injured${id === 'no4' ? ', plus 2VP per objective marker' : ''}.</p>`;
  h =
    `<h2 style="font-size:52px;color:${t0 === t1 ? 'var(--ink)' : col(t0 > t1 ? 0 : 1)}">${w}</h2><p style="font-family:var(--hd);font-size:30px;margin:4px 0 12px">${t0} : ${t1}</p>` +
    h +
    tb;
  if (M.set === 'no') {
    const C = nC();
    const won = C.ncamp.no.reduce(
      (a, x) => {
        if (x.w >= 0) a[x.w]++;
        return a;
      },
      [0, 0],
    );
    h += `<div class="box"><h3>Campaign</h3><p class="sm">So far: ${esc(pname(0))} ${won[0]} wins, ${esc(pname(1))} ${won[1]} wins. Whoever wins three games first wins the campaign.</p><div class="row"><button class="pri" data-a="n:campno">Save result, prepare next game</button></div><p class="hint">The loser selects and reveals their strategy first. The winner cannot select a strategy that results in the same mission again.</p></div>`;
  }
  return h + btns();
}
function nVPHtml() {
  const G = g(),
    M = NMIS[G.nm];
  let h = `<div class="box"><h3>${esc(M.pk)} ${M.nr}: ${esc(M.n)}${ib('nm|' + G.nm, M.n + ' reveal')}</h3><p class="sm">${esc(M.vic)}</p></div>`;
  if (nvs() || G.nm === 'jo1' || G.nm === 'amb1')
    h += `<table class="vp"><thead><tr><th></th>${G.nvp[0].map((_, i) => (i < Math.max(4, G.tp) ? `<th>TP${i + 1}</th>` : '')).join('')}<th>Total</th></tr></thead><tbody>${[
      0, 1,
    ]
      .filter(s => nvs() || s === 0 || G.nm === 'amb1')
      .map(
        s =>
          `<tr><td><b style="color:${col(s)}">${esc(pname(s))}</b></td>${G.nvp[s].map((v, i) => (i < Math.max(4, G.tp) ? `<td>${v}</td>` : '')).join('')}<td><b>${nTotal(s)}</b></td></tr>`,
      )
      .join('')}</tbody></table>${vpAdjust()}`;
  return h + (G.over ? '' : nMisBox()) + (M.act && M.act[0][0] === 'Secure' ? mksBox() : '');
}

/* ui/steps: What each step of the game shows (strategy, firefight, scoring steps) */
/* ================= RENDER: STEP ================= */
function ck(items) {
  const G = g();
  return `<ol class="ck" role="group" aria-label="Checklist">${items.map((t, i) => t && `<li data-a="ck" data-i="${i}" role="checkbox" tabindex="0" aria-checked="${!!G.ck[i]}" class="${G.ck[i] ? 'on' : ''}"><span>${t}</span></li>`).join('')}</ol>`;
}
function sideBtns(act, cur, label) {
  return `<div class="seg" role="group">${[0, 1].map(s => `<button data-a="${act}" data-s="${s}" class="${cur === s ? 'on' : ''}">${esc(pname(s))}</button>`).join('')}</div>`;
}
/* the Crit Op of the Preliminary Ops: a D3, rolled in the app or tapped after a real dice */
const critRoll = () =>
  `<div class="box"><h3>Crit Op${S.cfg.crit ? ib(opKey(S.cfg.crit), S.cfg.crit + ' reveal') : ib('g|crit', 'Explain Crit Op')}</h3><div class="row"><button class="pri" data-a="d3" data-k="crit">🎲 Roll D3</button><span class="sm mut">or select the result of a real dice:</span></div><div class="seg" role="group" aria-label="Crit Op">${PK()
    .crit.map(([n], i) => `<button data-a="d3" data-k="crit" data-v="${i + 1}" class="${S.cfg.crit === n ? 'on' : ''}" aria-pressed="${S.cfg.crit === n}">${esc(n)}</button>`)
    .join('')}</div><p class="hint">The player with the initiative rolls: ${PK().crit.map(([n], i) => `${i + 1} ${esc(n)}`).join(', ')}.</p></div>`;
const NEXTTXT = {
  'pre-setup': ['Select operatives', 'Hidden selection, equipment, Tac Op'],
  'pre-select': ['Set up', 'Place equipment, set up operatives in the drop zone'],
  'pre-deploy': ['TP 1 · Initiative', 'Roll off for the initiative'],
  'pre-scout': ['TP 1 · Initiative', 'As per the scouting result'],
  init: ['Ready', 'Gain CP, ready all operatives'],
  ready: ['Gambits', 'Alternate using strategic gambits'],
  gambit: ['Firefight', 'Alternate activating operatives'],
  fire: ['End of the TP', 'Score VP'],
  endtp: ['Next Turning Point', 'Strategy phase again'],
  end: ['', ''],
};

function renderStep() {
  const G = g(),
    P = PK(),
    C = S.cfg;
  const el = $('step');
  let ph = PHN[G.step],
    h = '',
    b = '',
    extra = '';
  const ini = G.init;
  const NS = nem() ? nStep(G.step) : null;
  if (NS) {
    h = NS.h;
    b = NS.b;
  } else
    switch (G.step) {
      case 'pre-setup':
        h = 'Set up the battle';
        if (pve()) {
          b =
            `<p>Set up the killzone <b>${esc(KZ[C.kz].n)}</b>.</p>` +
            mapStep() +
            ck(['Set up the terrain' + (effLay() ? ' as shown on the map' : ''), 'Mission: ' + esc(MISSIONS[C.mission][0]) + ' – put the objective markers where the map shows them']);
          break;
        }
        {
          const iniBox = `<div class="box"><h3>Roll-off: who has the initiative?</h3>${rollOffHtml()}<h4 class="ask">${G.ro && G.ro.w != null ? askBy(G.ro.w) + ' decides: who has the initiative?' : 'Who has the initiative? The winner decides.'}</h4>${sideBtns('setupwin', G.setupWin)}<p class="hint">Both roll a D6, re-roll ties. ${P.cards ? 'The player without the initiative gains the “Re-roll” initiative card.' : P.scout ? 'The player with it selects the drop zone, sets up first and resolves scouting first.' : 'The player with it rolls for the map and Crit Op and selects the drop zone first.'}</p></div>`;
          if (!PACKS[C.pack].tac) {
            const cr = C.crit;
            b =
              `<p>Preliminary Ops from the Core Book: set up the killzone <b>${esc(KZ[C.kz].n)}</b>. First the initiative is determined; it sets the order of the following steps.</p>` +
              iniBox +
              mapStep() +
              critRoll() +
              ck([
                'Set up the terrain' + (effLay() ? ' as shown on the map' : ''),
                'Determine the Crit Op' + (cr ? ': <b>' + esc(cr) + '</b>' : ''),
                effLay() ? 'Put the objective markers where the map shows them' : 'Objective markers: the player without the initiative places one on the centreline, more than 2" from neutral killzone edges. Then one per player, the player with the initiative first: wholly within different territories, within 3" of the centreline, more than 5" from other markers and more than 2" from neutral killzone edges',
              ]);
          } else
            b =
              `<p>Set up the killzone <b>${esc(KZ[C.kz].n)}</b>.</p>` +
              mapStep() +
              ck(['Set up the terrain as shown on the map', 'Agree on the Crit Op. Put the objective markers where the map shows them']) +
              ssCritPick() +
              iniBox;
        }
        break;
      case 'pre-select':
        h = P.tac && !pve() ? 'Operatives, equipment and Tac Op' : 'Operatives & equipment';
        b =
          ck(
            pve()
              ? [
                  'Select the operatives for your kill team (split them in co-op)',
                  'Select up to 4 equipment options (CP and equipment are not doubled)',
                  'Have the NPO datacards ready (wounds cap ' + MISSIONS[C.mission][1] + ')',
                  'Optional: set up equipment for the NPOs from the equipment pack (e.g. barricades) where it makes sense',
                ]
              : [
                  'Select operatives according to the selection rules',
                  'Select up to 4 equipment options',
                ].concat(P.tac ? ['Select a Tac Op from your archetypes'] : []),
          );
        if (!pve() && P.scout) b += `<p class="hint">In ${esc(P.n)}, the Scouting step follows after setting up.</p>`;
        break;
      case 'pre-scout':
        h = 'Scouting';
        b = scHtml();
        break;
      case 'pre-deploy':
        h = 'Set up';
        b =
          `<p>Alternating, starting with ${pve() ? 'the player with the initiative' : '<b>' + esc(pname(G.setupWin != null ? G.setupWin : 0)) + '</b> (initiative from the battle setup)'}.</p>` +
          plSetup() +
          ck(
            pve()
              ? [
                  plSetup() ? '' : 'Place equipment in your territory',
                  'Set up your operatives in the drop zone, all with a Conceal order',
                  'NPOs with a Conceal order wholly within the NPO drop zone, spread out and in cover',
                ]
              : [
                  plSetup() ? '' : 'Equipment set up before the battle (ladders etc.): alternate placing it piece by piece',
                  'Alternate setting up one third of your kill team each (rounding up: ' +
                    Math.ceil(G.start[0] / 3) +
                    ' or ' +
                    Math.ceil(G.start[1] / 3) +
                    ') wholly within your drop zone',
                  'All operatives start with a Conceal order',
                ],
          );
        break;
      case 'init':
        h = 'Initiative';
        {
          const pv = G.prevInit != null ? G.prevInit : G.setupWin != null ? G.setupWin : 0;
          const sc1 = G.tp === 1 && P.scout && !pve();
          if (pve()) {
            b = `<p>Both sides roll a D6. If the NPOs win, they always take the initiative. If you win, you decide.</p><div class="box"><h3>Who won the roll-off?</h3>${rollOffHtml()}${sideBtns('rollwin', G.rollWin)}</div>` + pveInit();
          } else if (sc1) {
            b =
              `<p>In ${esc(P.n)} there is no roll-off in TP 1: the player who won the scouting decides the initiative.</p>` +
              (G.scoutWin != null
                ? `<p><b style="color:${col(G.scoutWin)}">${esc(pname(G.scoutWin))}</b> won the scouting and decides.</p>`
                : `<div class="box"><h3>Who won the scouting?</h3>${sideBtns('rollwin', G.rollWin)}</div>`);
          } else {
            const tie = P.cards
              ? `In a tie, the player who doesn't currently have the initiative wins: <b>${esc(pname(1 - pv))}</b>.`
              : G.tp === 1
                ? `In a tie, the player who did not have the initiative during the battle setup decides: <b>${esc(pname(1 - pv))}</b>.`
                : `In a tie, the player who did not have the initiative in the previous TP decides: <b>${esc(pname(1 - pv))}</b>.`;
            b = P.cards
              ? `<p>Roll off, without re-rolling ties. ${tie}</p>`
              : `<p>Roll off for the initiative. The winner decides who takes it. ${tie}</p>`;
            b += `<div class="box"><h3>Who won the roll-off?</h3>${rollOffHtml()}${roTurn() ? '' : `<div class="row">${sideBtns('rollwin', G.rollWin)}<button data-a="rolltie" class="${G.rollTie ? 'on' : ''}">Tie</button></div>${roUsedHtml()}`}</div>`;
          }
          if (!pve() && G.rollWin != null)
            b += `<div class="box"><h3>${esc(pname(G.rollWin))} decides: who takes the initiative?</h3>${sideBtns('setinit', G.init)}${P.cards && G.tp < 4 && !sc1 ? `<p class="hint">${esc(pname(1 - G.rollWin))} lost the roll-off and gains the ±${G.tp} card.</p>` : ''}</div>`;
          b += `<p class="hint">The player with the initiative activates first and determines the order of simultaneous rules. From TP 2, the player without the initiative gains 2CP instead of 1CP.</p>`;
        }
        break;
      case 'ready':
        h = 'Ready';
        b =
          `<p>Handled automatically by the tracker:</p><ul>${[0, 1]
            .filter(s => !(s == 1 && pve()))
            .map(s => `<li>${esc(pname(s))}: +${G.tp === 1 ? 1 : s === ini ? 1 : 2}CP (now ${G.cp[s]}CP)</li>`)
            .join('')}<li>All surviving operatives are ready again</li><li>Ploy uses and counteracts are reset</li></ul>` +
          rdHtml() +
          ck(['Remove “activated” markers on the table'].concat(grdAny() ? ['Guard ends for all operatives'] : []));
        break;
      case 'gambit':
        h = 'Gambits';
        b = gambitHtml(pve() ? reinfHtml() : '');
        if (opHand()) b += tacRevealHtml();
        break;
      case 'fire':
        h = 'Firefight';
        b = smkHtml() + (nem() ? nfireHtml() : fireHtml()) + jmHtml();
        break;
      case 'endtp':
        h = 'End of TP ' + G.tp;
        b =
          (opHand() ? `<p>Not every op of this game is stored in the tracker: enter its VP with − and +, then both players confirm.</p>` : '') +
          mcScore() +
          (opOn() ? opScoreHtml() : scoreEntry()) +
          (opHand() ? tacRevealHtml() : '') +
          anyPloys() +
          (pve() ? `<p>${esc(MISSIONS[C.mission][2])} Neither has happened yet, so another Turning Point follows.</p>` + jmHtml() : '');
        break;
      case 'end':
        h = 'End of the battle';
        ph = '';
        b = endHtml();
        break;
    }
  if (!G.act) b = plAsk() + b;
  if (G.step === 'pre-deploy') b = hookS('reveal') || opRecHtml() || opRecInfo() + b + depHtml();
  if (nem() && !NS) b += nExtra(G.step);
  const why = canAdvance(),
    due = battleDue();
  if (due) {
    h = dueName(due);
    b = dueHtml(due);
  }
  const nx = nem()
    ? nNext()
    : G.step === 'endtp' && G.tp >= lastTP()
      ? ['End of the battle', P.prim ? 'Reveal Primary Ops, result' : 'Result']
      : G.step === 'endtp'
        ? ['TP ' + (G.tp + 1) + ' · Initiative', P.cards ? 'Roll-off with initiative cards' : 'Roll off for the initiative']
        : G.step === 'pre-deploy' && P.scout && !pve()
          ? ['Scouting', 'Select Equip, Ploy or Reposition in secret']
          : G.step === 'pre-deploy' && P.cards
            ? ['TP 1 · Initiative', 'Roll-off, then initiative cards']
            : G.step === 'pre-scout'
              ? ['TP 1 · Initiative', 'The scouting winner decides']
              : G.step === 'pre-setup' && !P.tac
                ? ['Select operatives', 'Hidden selection and equipment']
                : NEXTTXT[G.step];
  el.style.setProperty('--c', G.step === 'fire' && curSide() != null ? col(curSide()) : 'var(--redt)');
  el.innerHTML = `${ph ? `<div class="ph">${esc(ph)}${G.step.startsWith('pre') || G.over ? '' : ' · TP ' + G.tp}</div>` : ''}<h2>${esc(h)}</h2>${tutBox(G.step)}<div class="txt">${b}</div>${extra}
 ${G.step === 'end' ? '' : `<div class="nav"><div class="nx">${why ? `<span>${esc(why)}</span>` : `Next up: <b>${esc(nx[0])}</b> · ${esc(nx[1])}`}</div><button class="pri" data-a="next" ${why ? 'disabled' : ''}>Next →</button></div>`}
 ${posBtn()}<details class="box"><summary>Log (${G.log.length})</summary><ol class="log">${G.log.map(l => `<li>${esc(l)}</li>`).join('')}</ol></details>`;
}

/* games against NPOs: the players won the roll-off and decide */
const pveInit = () =>
  g().rollWin === 0 ? `<div class="box"><h3>${esc(pname(0))} won and decides: who takes the initiative?</h3>${sideBtns('setinit', g().init)}</div>` : '';
const reinfDue = () => {
  const G = g(),
    dead = G.ops[1].filter(o => o.inc).length;
  return !!MISSIONS[S.cfg.mission][3] && dead > 0 && dead >= Math.ceil(G.start[1] / 2);
};
function reinfHtml() {
  const C = S.cfg;
  if (!MISSIONS[C.mission][3]) return '';
  const G = g();
  const dead = G.ops[1].filter(o => o.inc).length;
  const half = dead >= Math.ceil(G.start[1] / 2) && dead > 0;
  return `<div class="box"><h3>NPO reinforcements</h3><p>${half ? 'At least half of the NPOs are incapacitated: the NPOs call reinforcements (Strategic Gambit). Two random incapacitated NPOs (not Heavy) or one Heavy return.' : 'Not yet triggered: ' + dead + ' of ' + G.start[1] + ' NPOs incapacitated.'}</p>${half && G.reinfTP !== G.tp ? '<button data-a="reinf">Bring back at random</button>' : ''}</div>`;
}
const PRIMS = [
  ['c', 'Crit Op'],
  ['t', 'Tac Op'],
  ['k', 'Kill Op'],
];
function primPick(s) {
  const G = g();
  if (s == 1 && pve()) return '';
  const cur = G.prim[s];
  return `<div class="row" style="margin:6px 0"><b style="color:${col(s)};min-width:110px">${esc(pname(s))}</b>${
    G.peek[s]
      ? `<div class="seg">${PRIMS
          .map(([k, l]) => `<button data-a="prim" data-s="${s}" data-k="${k}" class="${cur === k ? 'on' : ''}">${l}</button>`)
          .join('')}</div><button data-a="peek" data-s="${s}">Hide</button>`
      : `<span class="chip">${cur ? 'selected (hidden)' : 'not yet decided'}</span><button data-a="peek" data-s="${s}">Select / view</button>`
  }</div>`;
}
function tacName(s) {
  const p = S.cfg.p[s];
  return p.tac === '__c' ? p.tacCustom : p.tac;
}
function tacRevealHtml() {
  if (pve() || !PK().tac) return '';
  const G = g();
  return `<div class="box"><h3>Reveal Tac Ops</h3><p class="hint">A Tac Op is revealed as soon as its condition is met.</p>${[0, 1]
    .map(s => {
      const t = tacName(s);
      const tc = findTac(t);
      return `<div class="row" style="margin:4px 0"><b style="color:${col(s)};min-width:110px">${esc(pname(s))}</b>${G.tacRev[s] ? `<span class="chip">${esc(t || '—')}</span>${t && tc ? ib(opKey(t), t + ' reveal') : ''}` : `<span class="chip">hidden</span>`}${tc && !G.tacRev[s] ? '' : ''}<button data-a="tacrev" data-s="${s}">${G.tacRev[s] ? 'Hide' : 'Reveal'}</button></div>`;
    })
    .join('')}</div>`;
}
function findTac(n) {
  const T = PK().tac;
  if (!T || !n) return null;
  for (const a of ARCH) for (const t of T[a] || []) if (t[0] === n) return [a].concat(t);
  return null;
}
/* What the app needs to know about the ploys of a team, on top of name, kind and text in src/teams:
   k    one short sentence for buttons and lists;   e = what it does, as a list;   x = an addition below it
   w    when it is allowed;   du = how long it lasts, if not until the end of the Turning Point;   no1 = not in Turning Point 1
   ch   choices [[value, text]];   pick = an operative is selected (key of PICK, ui/gambit)
   In the dice helper:   m = s shooting, f fighting;   r = a attacker, d defender;   dn = the hint
   ap   weapon rules that it gives [[m, r, rule, value]];   dnc, apc = hint and weapon rules for each choice
   act  helps the attacker only during an activation, not while counteracting (rules/ploy-dice) */
const PLOYX = {};

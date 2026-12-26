/* ui/steps: What each step of the game shows (strategy, firefight, scoring steps) */
/* ================= RENDER: STEP ================= */
function ck(items) {
  const G = g();
  return `<ol class="ck">${items.map((t, i) => t && `<li data-a="ck" data-i="${i}" class="${G.ck[i] ? 'on' : ''}"><span>${t}</span></li>`).join('')}</ol>`;
}
function sideBtns(act, cur, label) {
  return `<div class="seg" role="group">${[0, 1].map(s => `<button data-a="${act}" data-s="${s}" class="${cur === s ? 'on' : ''}">${esc(pname(s))}</button>`).join('')}</div>`;
}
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
          if (C.pack === 'prelim') {
            const cr = C.crit;
            b =
              `<p>Preliminary Ops from the Core Book: set up the killzone <b>${esc(KZ[C.kz].n)}</b>. First the initiative is determined; it sets the order of the following steps.</p>` +
              iniBox +
              mapStep() +
              ck([
                'Set up the terrain' + (effLay() ? ' as shown on the map' : ''),
                'Crit Op: the player with the initiative rolls a D3: 1 Secure, 2 Loot, 3 Transmission. Selected: <b>' +
                  esc(cr || 'not yet decided') +
                  '</b>',
                effLay() ? 'Put the objective markers where the map shows them' : 'Objective markers: the player without the initiative places one on the centreline, more than 2" from neutral killzone edges. Then one per player, the player with the initiative first: wholly within different territories, within 3" of the centreline, more than 5" from other markers and more than 2" from neutral killzone edges',
              ]) +
              d3Html('<b>Crit Op</b>', 'crit');
          } else
            b =
              `<p>Set up the killzone <b>${esc(KZ[C.kz].n)}</b>.</p>` +
              mapStep() +
              ck(['Set up the terrain as shown on the map', 'Agree on the Crit Op: <b>' + esc(C.crit || 'not yet decided') + '</b>. Put the objective markers where the map shows them']) +
              ssCritPick() +
              iniBox;
        }
        break;
      case 'pre-select':
        h = P.tac && !pve() ? 'Operatives, equipment and Tac Op' : 'Operatives & equipment';
        b =
          `<p>Both players start with <b>2CP</b> (already entered).</p>` +
          ck(
            pve()
              ? [
                  'Select the operatives for your kill team (split them in co-op)',
                  'Select up to 4 equipment options (CP and equipment are not doubled)',
                  'Have the NPO datacards ready (wounds cap ' + MISSIONS[C.mission][1] + ')',
                  'Optional: set up equipment for the NPOs from the equipment pack (e.g. barricades) where it makes sense',
                ]
              : [
                  "Select operatives in secret according to your team's selection rules, then reveal simultaneously",
                  'Select up to 4 equipment options in secret, each only once, then reveal simultaneously',
                ].concat(P.tac ? ["Select a Tac Op in secret from one of your team's archetypes"] : []),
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
          ck(['Remove “activated” markers on the table'].concat(KZ[C.kz].act.some(x => x[0] === 'guard') ? ['Guard ends for all operatives'] : []));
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
          (opOn() ? opScoreHtml() : scoreEntry()) +
          (opHand() ? tacRevealHtml() : '') +
          (pve() ? `<p>${esc(MISSIONS[C.mission][2])} Neither has happened yet, so another Turning Point follows.</p>` + jmHtml() : '');
        break;
      case 'end':
        h = 'End of the battle';
        ph = '';
        b = endHtml();
        break;
    }
  if (!(G.step === 'fire' && G.act)) b = plAsk() + b;
  if (G.step === 'pre-deploy') b += depHtml();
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
/* What the app needs to know about the ploys of a team, on top of name, kind and text in data/teams:
   k    one short sentence for buttons and lists;   e = what it does, as a list;   x = an addition below it
   w    when it is allowed;   du = how long it lasts, if not until the end of the Turning Point;   no1 = not in Turning Point 1
   ch   choices [[value, text]];   pick = an operative is selected (key of PICK, ui/gambit)
   In the dice helper:   m = s shooting, f fighting;   r = a attacker, d defender;   dn = the hint
   ap   weapon rules that it gives [[m, r, rule, value]];   dnc, apc = hint and weapon rules for each choice
   act  helps the attacker only during an activation, not while counteracting (rules/ploy-dice) */
const PLOYX = {
  raveners: {
    'Death From Below': {
      k: 'Fighting: Balanced if it performed Burrow in this activation or counteraction, Ceaseless on your Tunnel.',
      e: [
        'Until the end of the TP, whenever one of your Raveners is fighting (not retaliating), its melee weapons have:',
        'Balanced, if it has performed the Burrow action during that activation or counteraction,',
        'Ceaseless, if it is on your Tunnel.',
      ],
      m: 'f',
      r: 'a',
      dn: 'Burrow in this activation: Balanced. On your Tunnel: Ceaseless.',
    },
    'Whipcord Emergence': {
      k: 'When shot at: re-roll one defence dice after Burrow in this TP, any dice of one result on your Tunnel.',
      e: [
        'Until the end of the TP, whenever one of your Raveners is shot at:',
        'if it has performed the Burrow action during this Turning Point, you can re-roll one of your defence dice,',
        'if it is on your Tunnel, you can re-roll any of your defence dice results of one result, e.g. all 2s.',
      ],
      m: 's',
      r: 'd',
      dn: 'Burrow in this TP: re-roll one defence dice. On your Tunnel: re-roll any dice of one result.',
    },
    'Writhe Out of Sight': {
      pick: 'wri',
      k: 'One Ravener in the killzone performs a free Burrow, within 2" of your Tunnel after a free Fall Back or Reposition.',
      du: 'Immediately.',
      e: [
        'Select one of your Raveners in the killzone. If it is within 2" of your Tunnel, it can first perform a free Fall Back or Reposition action.',
        'Then it can perform a free Burrow action: it is removed from your Tunnel and is underground.',
      ],
    },
    'Tunnel Lurkers': {
      k: 'Raveners on your Tunnel are in cover, unless they are within 2" of the active operative.',
      e: [
        'Until the end of the TP, whenever an operative is shooting one of your Raveners that is on your Tunnel, that Ravener is in cover, as if Light terrain were intervening.',
        'It is not, while it is within 2" of the active operative. Rules about Light terrain, such as Seek Light and Vantage terrain, still work against it.',
      ],
      m: 's',
      r: 'd',
      dn: 'On your Tunnel: in cover (Light terrain).',
    },
    'Slithering Evasion': {
      k: 'Fall Back costs 1 less AP, and Charge is possible within enemy control range.',
      w: 'During the activation or counteraction of a Ravener, before or after an action.',
      e: ['Until the end of that activation or counteraction, Fall Back costs it 1 less AP, and it can perform the Charge action while within control range of an enemy operative.'],
    },
    'Subterranean Horror': {
      k: 'You resolve the first attack dice of this fight instead of the attacker.',
      w: 'An enemy operative fights one of your Raveners that is on your Tunnel, at the start of resolving the attack dice.',
      e: ['In this fight you resolve the first attack dice, instead of the attacker.'],
      m: 'f',
      r: 'd',
      dn: 'The defender resolves first.',
    },
    'Burrowing Strike': {
      k: 'D3+1 damage to each enemy operative within its control range.',
      w: 'A Ravener performs the Burrow action (not in the Strategy phase).',
      e: [
        'Each enemy operative within its control range suffers D3+1 damage, rolled separately for each.',
        'A Felltalon cannot use this ploy and Toxic Lunge during the same activation or counteraction.',
      ],
    },
    'Death Frenzy': {
      k: 'D3 damage to each enemy operative within its control range (2D3 for a Venomspitter with Distend Dorsal Sac).',
      w: 'When a Ravener is incapacitated, before it is removed.',
      e: ['Each enemy operative within its control range suffers D3 damage, rolled separately for each.', 'If it is a Venomspitter whose Distend Dorsal Sac is active, it is 2D3 instead.'],
    },
  },
  'death-korps': {
    'Siege Warfare': {
      k: 'Ranged weapons have Saturate and Accurate 1.',
      e: ["Until the end of the TP, your Death Korps operatives' ranged weapons have Saturate and Accurate 1."],
      m: 's',
      r: 'a',
      dn: 'Saturate and Accurate 1.',
    },
    'Take Cover': {
      k: 'When shot at and any cover save can be retained: Save improved by 1.',
      e: ['Until the end of the TP, whenever one of your Death Korps operatives is shot at and you can retain any cover saves, improve its Save stat by 1.'],
      m: 's',
      r: 'd',
      dn: 'With a cover save: Save improved by 1.',
    },
    'Clear the Line': {
      k: 'Melee weapons have Accurate 1, and Severe when fighting wholly within your territory or retaliating.',
      e: [
        "Until the end of the TP, your Death Korps operatives' melee weapons have Accurate 1.",
        'They also have Severe when the operative fights wholly within your territory, and whenever it retaliates.',
      ],
      m: 'f',
      r: 'ad',
      dn: 'Accurate 1. Severe when retaliating, or when fighting wholly within your territory.',
    },
    Regroup: {
      pick: 'regr',
      k: 'Operatives within 5" of a selected one perform a free Dash closer to it.',
      du: 'Immediately.',
      e: [
        'SUPPORT. Select one of your Death Korps operatives more than 3" from enemy operatives.',
        'Each other friendly Death Korps operative within 5" of it and not within control range of an enemy operative can perform a free Dash action, in an order of your choice. Each must end that move closer to the selected one.',
        'Not in the same Turning Point as the Chronometer.',
      ],
      x: 'A Comms Device only changes the 5" distance.',
    },
    'Inspirational Leadership': {
      k: 'It issues a Guardsman Order now.',
      w: 'During the activation of your Watchmaster or Confidant, before or after an action.',
      e: ['That operative issues a Guardsman Order, as described in the faction rule.', '0CP during the activation of the Watchmaster if it has not issued an order as a STRATEGIC GAMBIT in this TP (Adaptive Orders).'],
    },
    'Combined Arms': {
      k: 'Re-roll any attack dice against a target that another Death Korps operative has already shot.',
      w: 'After rolling your attack dice for a Death Korps operative, if another friendly Death Korps operative has shot the target during this Turning Point.',
      e: ['You can re-roll any of your attack dice.'],
      m: 's',
      r: 'a',
      dn: 'You can re-roll any attack dice.',
    },
    'In Life, Shame': {
      k: 'It receives every Guardsman Order at once.',
      w: 'When a Death Korps operative is activated and given an Engage order.',
      e: ['It receives every Guardsman Order. This takes precedence over the rule that only the most recent order counts.'],
    },
    'In Death, Atonement': {
      k: 'It performs one free action before it is removed.',
      w: 'When a ready Death Korps operative is incapacitated, if it is not within control range of an enemy operative.',
      e: ['Before it is removed, it can perform one free action, and you can change its order for it. It is injured during that action.'],
    },
  },
  'angel-of-death': {
    'Combat Doctrine': {
      k: 'Select a doctrine: matching weapons gain Balanced.',
      e: [
        "Select a doctrine. Until the end of the TP, your Angels of Death operatives' weapons have Balanced while the doctrine applies.",
        'Devastator: when shooting a target more than 6" away.',
        'Tactical: when shooting a target within 6".',
        'Assault: when fighting and retaliating.',
      ],
      x: 'With the Adjust Doctrine Firefight Ploy you change the doctrine during an activation, provided you used Combat Doctrine this TP.',
      ch: [
        ['Devastator', 'Shooting, target more than 6" away'],
        ['Tactical', 'Shooting, target within 6"'],
        ['Assault', 'Fighting and retaliating'],
      ],
      dnc: {
        Devastator: ['s', 'Target more than 6" away: the weapon has Balanced.', 'a'],
        Tactical: ['s', 'Target within 6": the weapon has Balanced.', 'a'],
        Assault: ['f', 'When fighting and retaliating, the weapon has Balanced.', 'ad'],
      },
      apc: { Devastator: [['s', 'a', 'bal']], Tactical: [['s', 'a', 'bal']], Assault: [['f', 'ad', 'bal']] },
    },
    'And They Shall Know No Fear': {
      k: 'Ignore stat changes from being injured.',
      e: [
        'Until the end of the TP, ignore all stat changes your Angels of Death operatives receive from being injured, including those of their weapons. Injured operatives move and hit like uninjured ones.',
      ],
      m: 'sf',
      r: 'ad',
      dn: "Injured Angels of Death operatives roll without the Hit penalty. “Injured” is set accordingly for operatives of this game.",
    },
    'Adaptive Tactics': {
      k: 'Change the secondary Chapter Tactic until the end of the TP.',
      e: [
        'Swap your secondary Chapter Tactic for another one.',
        'At the end of the TP, the original secondary Chapter Tactic applies again.',
      ],
      ch: [
        ['Aggressive', 'Melee weapons Rending'],
        ['Dueller', 'normal successes block crits'],
        ['Resolute', 'Ignore APL changes and Shock'],
        ['Stealthy', 'better cover save'],
        ['Mobile', 'Cheaper Fall Back, Charge from control range'],
        ['Hardy', 'saves of 5+ are critical'],
        ['Sharpshooter', 'Bolt weapons Accurate 1 and Severe'],
        ['Siege Specialist', 'Saturate, no enemy assists'],
      ],
      x: "The Chapter Tactics in brief: Aggressive gives melee weapons Rending. Dueller: when fighting or retaliating, each normal success can block an unresolved critical success (not against Brutal). Resolute: ignore APL changes, Shock has no effect. Stealthy: when being shot at, retain one additional cover save or one cover save as a critical success (not combined with the Vantage bonus). Mobile: Fall Back costs 1 less AP, Charge is possible even from within enemy control range. Hardy: when being shot at, defence dice results of 5+ are critical successes. Sharpshooter: bolt weapons have Accurate 1 and Severe if the operative hasn't performed a Charge, Fall Back or Reposition during this activation. Siege Specialist: ranged weapons have Saturate; when fighting or retaliating, enemy operatives cannot assist.",
      dnc: {
        Aggressive: ['f', 'Melee weapons have Rending.', 'ad'],
        Dueller: ['f', 'Normal successes can block unresolved critical successes (not against Brutal).', 'ad'],
        Stealthy: ['s', 'With a cover save: retain one additional cover save or one as a critical success.', 'd'],
        Hardy: ['s', 'Defence dice results of 5+ are critical successes: tick “Critical save on 5+”.', 'd'],
        Sharpshooter: ['s', 'Bolt weapon, no Charge, Fall Back or Reposition this activation, not when counteracting: Accurate 1 and Severe.', 'a'],
        'Siege Specialist': ['sf', 'Shooting: Saturate. Melee: enemy operatives cannot assist.', 'ad'],
      },
    },
    Indomitus: {
      k: 'With 2+ fails in defence: discard one, retain another as a normal save.',
      e: [
        'Until the end of the TP: when one of your Angels of Death operatives is shot at and you roll two or more fails, discard one of them and retain another as a normal success.',
      ],
      m: 's',
      r: 'd',
      dn: 'Two or more failed saves: set one of them to a normal success in the result.',
    },
    'Adjust Doctrine': {
      k: 'Change Combat Doctrine during an activation.',
      w: 'During the activation of an Angels of Death operative, before or after an action.',
      e: ['Only if you used Combat Doctrine this TP.', 'You change the selected doctrine. It applies to your team immediately.'],
      x: 'Select the new doctrine at Combat Doctrine (Gambit step or Ploys tab).',
    },
    'Transhuman Physiology': {
      k: 'When being shot at, retain one of your normal successes as a critical success.',
      w: 'When an Angels of Death operative is shot at, in the Roll Defence Dice step.',
      e: ['You retain one of your normal successes as a critical success.'],
      m: 's',
      r: 'd',
      dn: 'One normal save counts as critical.',
    },
    'Shock Assault': {
      k: 'After a Charge: Shock and +1 damage on the first strike.',
      w: 'An Angels of Death operative performs the Fight action during an activation in which it performed a Charge, at the start of resolving the attack dice.',
      e: ['Until the end of the action, its melee weapon has Shock.', 'The first strike in this sequence inflicts 1 more damage (max. 7).'],
      m: 'f',
      r: 'a',
      dn: 'Charged: Shock, first strike +1 damage.',
    },
    'Wrath of Vengeance': {
      k: 'When counteracting, a second, different 1AP action.',
      w: 'When an Angels of Death operative counteracts.',
      e: ['It can additionally perform another 1AP action for free.', 'Both actions must be different.'],
    },
  },
  'plague-marines': {
    Contagion: {
      k: 'Enemy operatives with a Poison token within 3" of a Plague Marine, or within 3" of the Icon Bearer: −2" Move, Hit worsened by 1 (not cumulative with injured).',
      e: [
        'Until the end of the TP, enemy operatives have −2" Move and their weapons\' Hit stat is worsened by 1 (not cumulative with being injured) while one of these conditions applies:',
        'It has one of your Poison tokens and is within 3" of one of your Plague Marines, visible to either.',
        'It is within 3" of your Icon Bearer, visible to either.',
      ],
      m: 'sf',
      r: 'ad',
      dn: "If an enemy operative within Contagion range rolls, its weapon's Hit stat is worsened by 1: tick “Injured” for the enemy operative unless it is already injured.",
    },
    'Lumbering Death': {
      k: 'Weapons have Ceaseless when shooting or fighting in an activation in which the operative hasn\'t moved more than 3", and whenever it retaliates.',
      e: [
        "Until the end of the TP, your Plague Marines' weapons have Ceaseless:",
        'when shooting or fighting during an activation in which they have moved no more than 3" (not when counteracting),',
        'always when retaliating.',
      ],
      m: 'sf',
      r: 'ad',
      act: 1,
      dn: 'Moved no more than 3" or retaliating: Ceaseless.',
      ap: [
        ['sf', 'a', 'cea'],
        ['f', 'd', 'cea'],
      ],
    },
    'Cloud of Flies': {
      k: 'A Plague Marine wholly within 1" of the marker is obscured when the shooter is more than 3" away.',
      du: 'The marker remains until the Ready step of the next Strategy phase.',
      e: [
        'Place a Cloud of Flies marker in the killzone.',
        'When one of your Plague Marines wholly within 1" of the marker is shot at and the shooter is more than 3" away, that Plague Marine is obscured.',
        'In the Ready step of the next Strategy phase, remove the marker.',
      ],
      m: 's',
      r: 'd',
      dn: 'Target wholly within 1" of the marker and the shooter is more than 3" away: tick “Target obscured”.',
    },
    Nurglings: {
      pick: 'nurg',
      k: "An enemy operative's APL −1 until the end of its next activation.",
      du: "Until the end of the selected enemy operative's next activation.",
      e: [
        'Select an enemy operative within 3" of one of your Plague Marines, or an enemy operative with one of your Poison tokens within 7" of one of your Plague Marines.',
        'It has APL −1 until the end of its next activation.',
      ],
    },
    'Virulent Poison': {
      k: 'One enemy operative within 3", or visible to and within 7", gains a Poison token.',
      w: "During a Plague Marine's activation or counteraction, before or after an action.",
      e: [
        'One enemy operative within 3" of it, or visible within 7" of it, gains one of your Poison tokens if it doesn\'t already have one.',
      ],
    },
    'Sickening Resilience': {
      k: 'Disgustingly Resilient without a roll: always 1 less damage (minimum 2).',
      w: 'When an attack dice inflicts damage on a Plague Marine.',
      e: [
        'Until the end of the activation or counteraction, Disgustingly Resilient always reduces damage by 1 for this operative, to a minimum of 2. No roll is made.',
      ],
      m: 'sf',
      r: 'd',
      dn: 'Disgustingly Resilient applies to every attack without a roll.',
    },
    'Poisonous Demise': {
      k: 'When incapacitated: each enemy operative visible to and within 3" gains a Poison token, or suffers 1 damage if it already has one.',
      w: 'When a Plague Marine is incapacitated, before it is removed.',
      e: [
        'Each enemy operative visible to and within 3" of it gains one of your Poison tokens (if it doesn\'t already have one).',
        'Each of those that already has one of your Poison tokens, including one gained during this action, suffers 1 damage instead.',
      ],
    },
    'Curse of Rot': {
      k: "Each of the enemy's 3s inflicts 1 damage on it and is discarded.",
      w: 'A Plague Marine shoots an enemy operative within 3" (within 7" if it has one of your Poison tokens) or fights it, after the enemy has rolled its attack or defence dice.',
      e: ['For each 3 the enemy rolled, it suffers 1 damage.', "Those dice don't count as successes and cannot be re-rolled."],
      m: 'sf',
      r: 'a',
      dn: "Each of the enemy's 3s: 1 damage to it, the dice is discarded.",
    },
  },
  goremonger: {
    'Enhanced Violence': {
      k: 'Melee weapons: Balanced with a half tank, Relentless with a full tank.',
      e: [
        "Until the end of the TP, your Goremongers' melee weapons have:",
        'Balanced with a half Gore Tank,',
        'Relentless with a full Gore Tank.',
      ],
      m: 'f',
      r: 'ad',
      dn: 'Gore Tank half: Balanced. Gore Tank full: Relentless.',
      ap: [
        ['f', 'ad', 'bal'],
        ['f', 'ad', 'rel'],
      ],
    },
    'Augmented Endurance': {
      k: 'Re-roll defence dice when being shot at: one with a half tank, any number with a full tank.',
      e: [
        'Until the end of the TP: when one of your Goremongers is shot at, you can re-roll one defence dice with a half Gore Tank, any number with a full tank.',
      ],
      m: 's',
      r: 'd',
      dn: 'Gore Tank half: re-roll one defence dice. Gore Tank full: any number (tap them in the result).',
    },
    'Gory Tenacity': {
      k: 'Halve the first enemy strike in melee (rounding up, minimum 2).',
      e: [
        'Until the end of the TP: when one of your Goremongers fights or retaliates, halve the damage of the first strike the enemy makes against it in that sequence. Round up, minimum 2.',
      ],
      m: 'f',
      r: 'ad',
      dn: 'Halve the damage of the first enemy strike (rounding up, minimum 2). Runes of Khorne additionally only apply when being shot at.',
    },
    'Hunt for Blood': {
      pick: 'hunt',
      k: 'A Goremonger changes to Engage and performs a free Charge (max. 3").',
      du: 'Immediately.',
      e: [
        'Select one of your Goremongers. If it has a Conceal order, change its order to Engage.',
        'It can then immediately perform a free Charge action, but moves no more than 3".',
      ],
    },
    'Unbridled Aggression': {
      k: 'After a Charge: melee weapons Severe.',
      w: 'A Goremonger fights during an activation in which it performed a Charge, at the end of the Roll Attack Dice step.',
      e: ['Until the end of the sequence, its melee weapons have Severe.'],
      m: 'f',
      r: 'a',
      dn: 'Charged: Severe.',
    },
    Gorethirst: {
      k: 'Counteract with a Goremonger that has a Conceal order: it changes to Engage and can only Charge, Shoot or Fight.',
      w: 'When you would counteract.',
      e: [
        'You can counteract with one friendly Goremonger that has a Conceal order.',
        'First its order changes to Engage, and it can only perform Charge, Shoot or Fight during this counteraction.',
      ],
    },
    'Destructive Demise': {
      k: 'When incapacitated: one enemy operative within its control range suffers D3 (tank empty), D3+1 (half) or D3+2 (full) damage.',
      w: 'When a Goremonger is incapacitated, before it is removed.',
      e: ['One enemy operative within its control range suffers damage based on its Gore Tank:', 'empty: D3', 'half: D3+1', 'full: D3+2'],
    },
    'Lacerate Flesh': {
      k: 'Empty tank: fill it, at the end empty it or suffer D3 damage.',
      w: 'When a Goremonger with an empty Gore Tank is activated or counteracts.',
      e: [
        'Increase its Gore Tank.',
        "At the end of the activation or counteraction, decrease it again. This doesn't count as Sanguavitae.",
        "If that isn't possible, it suffers D3 damage.",
      ],
    },
  },
  sanctifiers: {
    'The Emperor Protects': {
      k: 'Sermon operatives: re-roll any defence dice of one result.',
      e: [
        'Until the end of the TP: when one of your Sanctifiers benefiting from the SERMON is shot at, you can re-roll any of your defence dice results of one result (e.g. results of 2).',
      ],
      x: 'Your Sanctifiers within 3" of the ORATOR benefit from the SERMON (within 6" if the ORATOR is a Confessor).',
      m: 's',
      r: 'd',
      dn: 'Target benefits from the SERMON: re-roll any defence dice of one chosen result.',
    },
    'Fervent Brawl': {
      k: 'Sermon operatives: melee weapons Ceaseless.',
      e: [
        'Until the end of the TP: when one of your Sanctifiers benefiting from the SERMON fights or retaliates, its melee weapons have Ceaseless.',
      ],
      x: 'Your Sanctifiers within 3" of the ORATOR benefit from the SERMON (within 6" if the ORATOR is a Confessor).',
      m: 'f',
      r: 'ad',
      dn: 'Operative benefits from the SERMON: Ceaseless.',
      ap: [['f', 'ad', 'cea']],
    },
    'Zealous Persecution': {
      k: 'After a Charge: melee weapons Lethal 5+.',
      e: [
        'Until the end of the TP: when one of your Sanctifiers fights during an activation in which it performed a Charge action, its melee weapons have Lethal 5+.',
        "This doesn't apply when retaliating.",
      ],
      m: 'f',
      r: 'a',
      dn: 'Charged this activation: Lethal 5+.',
      ap: [['f', 'a', 'leth', 5]],
    },
    'Rally the Flock': {
      k: 'Sermon operatives: free Dash or Fall Back (max. 3") towards the ORATOR. Not in TP 1.',
      du: 'Immediately.',
      no1: 1,
      e: [
        'Each of your Sanctifiers benefiting from the SERMON, other than the ORATOR, can immediately perform a free Dash or Fall Back action. When falling back, it moves no more than 3". You choose the order, for each operative individually.',
        'Each one that moves must end closer to the ORATOR and visible to it (either way).',
        'Cannot be used in the first Turning Point.',
      ],
      x: 'Your Sanctifiers within 3" of the ORATOR benefit from the SERMON (within 6" if the ORATOR is a Confessor).',
    },
    Rosarius: {
      k: 'Ignore the damage of one normal success.',
      w: 'When an attack dice inflicts normal damage on a Sanctifier.',
      e: ['Ignore that damage.'],
      m: 'sf',
      r: 'd',
      dn: 'Ignore the damage of one normal success.',
    },
    'Ardent Eradication': {
      k: 'Re-roll any of your attack dice against an enemy operative within 3" of the ORATOR (6" if a Confessor).',
      w: 'After rolling the attack dice of a Sanctifier shooting or fighting an enemy operative within 3" of the ORATOR (within 6" if the ORATOR is a Confessor).',
      e: ['You can re-roll any of your attack dice.'],
      m: 'sf',
      r: 'a',
      dn: 'Target near the ORATOR: re-roll any attack dice.',
    },
    'Redeemed Through Fire': {
      k: 'When a Sanctifier with a Blaze weapon is incapacitated: each enemy operative visible to and within 2" gains a Blaze token.',
      w: 'When a Sanctifier with a Blaze weapon is incapacitated, before it is removed.',
      e: ['Each enemy operative visible to and within 2" of it gains one of your Blaze tokens if it doesn\'t already have one.'],
    },
    'Unwavering Devotion': {
      k: 'Another Sanctifier visible to and within 3" becomes the target instead of the ORATOR or Miraculist.',
      w: 'When the ORATOR or Miraculist is selected as the target of a shot or as the enemy operative in a fight.',
      e: [
        'Another Sanctifier (not Confessor, Miraculist or ORATOR) visible within 3" of the first becomes the target or enemy operative instead, even if it wouldn\'t otherwise be valid.',
        'In a fight, it counts as within control range for this action.',
        'When shooting, it is only in cover or obscured if the original target was.',
        'No effect against shots with Blast or Torrent weapons.',
      ],
      m: 'sf',
      r: 'd',
      dn: 'Another Sanctifier within 3" becomes the target instead.',
    },
  },
};

/* ui/steps: What each step of the game shows (strategy, firefight, scoring steps) */
/* ================= RENDER: STEP ================= */
function ck(items) {
  const G = g();
  return `<ol class="ck">${items.map((t, i) => `<li data-a="ck" data-i="${i}" class="${G.ck[i] ? 'on' : ''}"><span>${t}</span></li>`).join('')}</ol>`;
}
function sideBtns(act, cur, label) {
  return `<div class="seg" role="group">${[0, 1].map(s => `<button data-a="${act}" data-s="${s}" class="${cur === s ? 'on' : ''}">${esc(pname(s))}</button>`).join('')}</div>`;
}
const NEXTTXT = {
  'pre-setup': ['Operatoren wählen', 'Verdeckte Auswahl, Ausrüstung, Tac Op'],
  'pre-select': ['Aufstellen', 'Ausrüstung platzieren, Operatoren in der Drop Zone aufstellen'],
  'pre-deploy': ['TP 1 · Initiative', 'Roll-off um die Initiative'],
  'pre-scout': ['TP 1 · Initiative', 'Gemäss Scouting-Ergebnis'],
  init: ['Ready', 'CP erhalten, alle Operatoren bereit'],
  ready: ['Gambits', 'Strategic Ploys abwechselnd einsetzen'],
  gambit: ['Firefight', 'Abwechselnd Operatoren aktivieren'],
  fire: ['Ende des TP', 'VP werten'],
  endtp: ['Nächster Turning Point', 'Wieder Strategy Phase'],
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
        h = 'Schlachtfeld aufbauen';
        if (pve()) {
          b =
            `<p>Baut die Killzone <b>${esc(KZ[C.kz].n)}</b> auf. Layout: <b>${esc(layName(C.layout))}</b>${hasLay(C.layout) ? ' (im Killzone-Tab als 3D-Modell)' : ''}.</p>` +
            ck([
              'Killzone und Gelände nach der Missionskarte aufbauen',
              'Mission: ' + esc(MISSIONS[C.mission][0]) + ' – Ziel-Marker platzieren',
              'Spieler-Drop-Zone und NPO-Drop-Zone festlegen',
            ]);
          break;
        }
        {
          const iniBox = `<div class="box"><h3>Roll-off: Wer hat die Initiative?</h3>${sideBtns('setupwin', G.setupWin)}<p class="hint">Beide würfeln einen W6, bei Gleichstand neu würfeln. Der Gewinner entscheidet, wer die Initiative hat. ${P.cards ? 'Der Spieler ohne Initiative erhält die Initiativkarte „Re-roll“.' : P.scout ? 'Wer sie hat, wählt die Drop Zone, stellt zuerst auf und handelt das Scouting zuerst ab.' : 'Wer sie hat, würfelt Karte und Crit Op aus und wählt zuerst die Drop Zone.'}</p></div>`;
          if (C.pack === 'prelim') {
            const cr = C.crit;
            b =
              `<p>Preliminary Ops aus dem Core Book: Baut die Killzone <b>${esc(KZ[C.kz].n)}</b> auf. Zuerst wird die Initiative bestimmt, sie legt die Reihenfolge der weiteren Schritte fest.</p>` +
              iniBox +
              ck([
                'Karte: Der Spieler mit Initiative würfelt einen W6, 1–3 Karte 1, 4–6 Karte 2 (Gallowdark: W6 für die Karte, 5–6 neu würfeln)',
                'Crit Op: Der Spieler mit Initiative würfelt einen W3: 1 Secure, 2 Loot, 3 Transmission. Gewählt: <b>' +
                  esc(cr || 'noch offen') +
                  '</b>',
                'Ziel-Marker: Der Spieler ohne Initiative legt einen auf die Mittellinie, mehr als 2" von neutralen Kanten. Dann je einer pro Spieler, mit Initiative zuerst: ganz in verschiedenen Gebieten, bis 3" von der Mittellinie, mehr als 5" von anderen Markern und mehr als 2" von neutralen Kanten (Gallowdark: Marker stehen auf der Karte)',
                'Drop Zones wählen, der Spieler mit Initiative zuerst',
              ]) +
              `<div class="row"><button data-a="rollcrit">Crit Op auswürfeln (W3)</button></div>`;
          } else
            b =
              `<p>Baut die Killzone <b>${esc(KZ[C.kz].n)}</b> auf. Layout: <b>${esc(layName(C.layout))}</b>${hasLay(C.layout) ? ' (im Killzone-Tab als 3D-Modell)' : ''}.</p>` +
              ck([
                'Killzone-Gelände nach einer der 6 ' + esc(P.n) + '-Karten aufbauen, Geländetypen festlegen',
                'Crit Op gemeinsam festlegen: <b>' +
                  esc(C.crit || 'noch offen') +
                  '</b>. Ziel-Marker auf den Boden legen (außer in Bheta-Decima)',
                'Roll-off: Der Gewinner entscheidet, wer die Initiative hat',
                'Wer die Initiative hat, wählt eine Drop Zone, der andere bekommt die andere',
              ]) +
              iniBox +
              ssCritPick();
        }
        break;
      case 'pre-select':
        h = P.tac && !pve() ? 'Operatoren, Ausrüstung und Tac Op' : 'Operatoren & Ausrüstung';
        b =
          `<p>Beide Spieler starten mit <b>2CP</b> (schon eingetragen).</p>` +
          ck(
            pve()
              ? [
                  'Operatoren eures Kill Teams wählen (bei Koop aufteilen)',
                  'Bis zu 4 Ausrüstungsoptionen wählen (CP und Ausrüstung werden nicht verdoppelt)',
                  'NPO-Datenkarten bereitlegen (Wunden-Obergrenze ' + MISSIONS[C.mission][1] + ')',
                  'Wer mag: Ausrüstung für die NPOs aus dem Equipment Pack (etwa Barrikaden) sinnvoll aufstellen',
                ]
              : [
                  'Operatoren verdeckt nach den Auswahlregeln des Teams wählen, dann gleichzeitig aufdecken',
                  'Verdeckt bis zu 4 Ausrüstungsoptionen wählen, jede nur einmal, dann gleichzeitig aufdecken',
                ].concat(P.tac ? ['Verdeckt eine Tac Op aus einem Archetyp eures Teams wählen'] : []),
          );
        if (!pve() && P.scout) b += `<p class="hint">In ${esc(P.n)} folgt nach dem Aufstellen noch das Scouting.</p>`;
        break;
      case 'pre-scout': {
        h = 'Scouting';
        const SC = [
          ['e', 'Equip'],
          ['p', 'Ploy'],
          ['r', 'Reposition'],
        ];
        const sc = G.scout || [null, null];
        const fs = G.setupWin != null ? G.setupWin : 0;
        b = `<p>Jeder wählt verdeckt eine Scouting-Option, dann deckt ihr gleichzeitig auf. <b>${esc(pname(fs))}</b> hat die Initiative aus dem Aufbau und handelt zuerst ab.</p><ul><li><b>Equip:</b> eine zusätzliche Ausrüstungsoption, die du noch nicht gewählt hast.</li><li><b>Ploy:</b> in der ersten Strategy Phase einen Strategy Ploy für 0CP.</li><li><b>Reposition:</b> eine freie Reposition-Aktion für einen Operator, der ganz in deiner Drop Zone steht. Er muss ganz innerhalb 3" der Drop Zone enden.</li></ul><p class="hint">Die Wahl entscheidet auch, wer in TP 1 über die Initiative bestimmt: Equip schlägt Ploy, Ploy schlägt Reposition, Reposition schlägt Equip. Bei gleicher Wahl entscheidet, wer beim Aufbau <b>nicht</b> die Initiative hatte.</p>`;
        b += `<div class="box"><h3>Aufgedeckt</h3>${[0, 1].map(s => `<div class="row" style="margin:6px 0"><b style="color:${col(s)};min-width:110px">${esc(pname(s))}</b><div class="seg">${SC.map(([k, l]) => `<button data-a="scout" data-s="${s}" data-k="${k}" class="${sc[s] === k ? 'on' : ''}">${l}</button>`).join('')}</div></div>`).join('')}`;
        if (sc[0] && sc[1]) {
          const w = G.scoutWin;
          b += `<p><b style="color:${col(w)}">${esc(pname(w))}</b> gewinnt das Scouting${sc[0] === sc[1] ? ' (gleiche Wahl)' : ''} und entscheidet in TP 1, wer die Initiative hat.</p>`;
        }
        b += `</div>`;
        [fs, 1 - fs].forEach(s => {
          if (sc[s] === 'e') {
            const p = C.p[s],
              td = TD[p.team];
            const have = Object.keys(G.eq[s] || {});
            const opts = EQUIP.filter(e => !have.includes(e[0]))
              .map(e => [e[0], e[1]])
              .concat(td ? td.eq.filter(e => !have.includes('f:' + e[0])).map(e => ['f:' + e[0], e[0]]) : []);
            b += `<div class="box"><h3>${esc(pname(s))}: Equip</h3>${G.xeq && G.xeq[s] ? `<p class="sm">Zusätzlich gewählt: <b>${esc(eqName(G.xeq[s]))}</b></p>` : `<label class="f">Zusätzliche Ausrüstung<select data-g="xeq" data-s="${s}"><option value="">Option wählen…</option>${opts.map(o => `<option value="${esc(o[0])}">${esc(o[1])}</option>`).join('')}</select></label>`}<p class="hint">Muss sie vor der Schlacht aufgestellt werden, jetzt aufstellen.</p></div>`;
          }
        });
        b += ck(['Effekte abhandeln, ' + esc(pname(fs)) + ' zuerst']);
        break;
      }
      case 'pre-deploy':
        h = 'Aufstellen';
        b =
          `<p>Abwechselnd, beginnend mit ${pve() ? 'dem Spieler mit Initiative' : '<b>' + esc(pname(G.setupWin != null ? G.setupWin : 0)) + '</b> (Initiative aus dem Aufbau)'}.</p>` +
          ck(
            pve()
              ? [
                  'Ausrüstung im eigenen Gebiet platzieren',
                  'Eure Operatoren in der Drop Zone aufstellen, alle mit Conceal-Order',
                  'NPOs mit Conceal-Order ganz in der NPO-Drop-Zone, verteilt und in Deckung',
                ]
              : [
                  'Ausrüstung, die vor der Schlacht aufgestellt wird (Leitern usw.), abwechselnd Stück für Stück platzieren',
                  'Abwechselnd je ein Drittel des Teams (aufgerundet: ' +
                    Math.ceil(G.start[0] / 3) +
                    ' bzw. ' +
                    Math.ceil(G.start[1] / 3) +
                    ') ganz in der eigenen Drop Zone aufstellen',
                  'Alle Operatoren starten mit Conceal-Order',
                ],
          );
        break;
      case 'init':
        h = 'Initiative';
        {
          const pv = G.prevInit != null ? G.prevInit : G.setupWin != null ? G.setupWin : 0;
          const sc1 = G.tp === 1 && P.scout && !pve();
          if (pve()) {
            b = `<p>Beide Seiten würfeln einen W6. Gewinnen die NPOs, nehmen sie immer die Initiative.</p><div class="box"><h3>Wer hat die Initiative?</h3>${sideBtns('rollwin', G.rollWin)}</div>`;
          } else if (sc1) {
            b =
              `<p>In ${esc(P.n)} gibt es in TP 1 keinen Roll-off: Wer das Scouting gewonnen hat, entscheidet über die Initiative.</p>` +
              (G.scoutWin != null
                ? `<p><b style="color:${col(G.scoutWin)}">${esc(pname(G.scoutWin))}</b> hat das Scouting gewonnen und entscheidet.</p>`
                : `<div class="box"><h3>Wer hat das Scouting gewonnen?</h3>${sideBtns('rollwin', G.rollWin)}</div>`);
          } else {
            const tie = P.cards
              ? `Bei Gleichstand gewinnt, wer gerade nicht die Initiative hat: <b>${esc(pname(1 - pv))}</b>.`
              : G.tp === 1
                ? `Bei Gleichstand entscheidet, wer beim Aufbau nicht die Initiative hatte: <b>${esc(pname(1 - pv))}</b>.`
                : `Bei Gleichstand entscheidet, wer im letzten TP nicht die Initiative hatte: <b>${esc(pname(1 - pv))}</b>.`;
            b = P.cards
              ? `<p>Roll-off um die Initiative, in jedem TP und ohne Gleichstände neu zu würfeln. Danach spielen beide abwechselnd Initiativkarten oder passen, beginnend mit dem, der gerade verliert, bis beide nacheinander passen. Teamregeln für den Roll-off kommen vor den Karten.</p><p>${tie}</p>`
              : `<p>Roll-off um die Initiative. Der Gewinner entscheidet, wer sie nimmt. ${tie}</p>`;
            b += `<div class="box"><h3>Wer hat den Roll-off gewonnen?</h3><div class="row">${sideBtns('rollwin', G.rollWin)}<button data-a="rolltie" class="${G.rollTie ? 'on' : ''}">Gleichstand</button></div>${P.cards ? '<p class="hint">Erst das Endergebnis nach allen Initiativkarten eintragen.</p>' : ''}</div>`;
          }
          if (!pve() && G.rollWin != null)
            b += `<div class="box"><h3>${esc(pname(G.rollWin))} entscheidet: Wer nimmt die Initiative?</h3>${sideBtns('setinit', G.init)}${P.cards && G.tp < 4 && !sc1 ? `<p class="hint">${esc(pname(1 - G.rollWin))} hat den Roll-off verloren und erhält die Karte ±${G.tp}.</p>` : ''}</div>`;
          b += `<p class="hint">Mit Initiative aktiviert man zuerst und legt die Reihenfolge gleichzeitiger Regeln fest. Ab TP 2 erhält der Spieler ohne Initiative 2CP statt 1CP.</p>`;
        }
        break;
      case 'ready':
        h = 'Ready';
        b =
          `<p>Erledigt der Tracker automatisch:</p><ul>${[0, 1]
            .filter(s => !(s == 1 && pve()))
            .map(s => `<li>${esc(pname(s))}: +${G.tp === 1 ? 1 : s === ini ? 1 : 2}CP (jetzt ${G.cp[s]}CP)</li>`)
            .join(
              '',
            )}<li>Alle Operatoren, die noch leben, sind wieder bereit</li><li>Ploy-Nutzung und Counteracts sind zurückgesetzt</li></ul>` +
          ck(['Guard endet bei allen Operatoren (falls genutzt)', 'Markierungen für „aktiviert“ am Tisch entfernen']);
        break;
      case 'gambit':
        h = 'Gambits';
        b = `<p>Abwechselnd, beginnend mit <b>${esc(pname(ini))}</b>: einen STRATEGIC GAMBIT einsetzen (meist Strategy Ploys) oder passen. Endet, wenn beide nacheinander passen. Jeder Gambit nur einmal pro TP.</p>`;
        if (pve()) b += `<p>NPOs passen immer.</p>` + reinfHtml();
        if (G.tp === 1 && G.freeP && (G.freeP[0] || G.freeP[1]))
          b += `<p class="hint"><b>Scouting-Ploy:</b> ${[0, 1]
            .filter(x => G.freeP[x])
            .map(x => esc(pname(x)))
            .join(
              ' und ',
            )} darf in dieser Strategy Phase einen Strategy Ploy für 0CP einsetzen. Der Tracker rechnet den ersten eingesetzten mit 0CP ab.</p>`;
        b +=
          `<div class="box"><h3>Strategy Ploys</h3><p class="hint">Kosten stehen am Ploy, jeder Ploy einmal pro TP. Die Wirkung hält bis zum Ende des TP, sofern nicht anders angegeben.</p>${ployBtns(0, 'S')}${stratRules(0, 'g')}${pve() ? '' : ployBtns(1, 'S') + stratRules(1, 'g')}</div>` +
          frGambit();
        if (G.tp === 1 && P.prim)
          b += `<div class="box"><h3>Primary Op wählen (verdeckt)${ib('g|prim', 'Primary Op erklären')}</h3><p class="hint">Am Ende bringt die Primary Op zusätzlich die Hälfte ihrer VP (aufgerundet).</p>${[0, 1].map(s => primPick(s)).join('')}</div>`;
        b += tacRevealHtml();
        break;
      case 'fire':
        h = 'Firefight';
        b = nem() ? nfireHtml() : fireHtml();
        break;
      case 'endtp':
        h = 'Ende von TP ' + G.tp;
        b =
          `<p>Prüft jetzt die Wertung. Bei vielen Ops gibt es VP erst am Ende eines TP nach dem ersten.</p>` +
          scoreEntry() +
          tacRevealHtml() +
          (pve()
            ? `<div class="box"><h3>Mission ${esc(MISSIONS[C.mission][0])}</h3><p>${esc(MISSIONS[C.mission][2])}</p><div class="row"><button data-a="pveend" data-r="win">Mission gewonnen</button><button data-a="pveend" data-r="lose">Mission verloren</button></div></div>`
            : '');
        break;
      case 'end':
        h = 'Schlachtende';
        ph = 'Ergebnis';
        b = endHtml();
        break;
    }
  if (nem() && !NS) b += nExtra(G.step);
  const why = canAdvance();
  const nx = nem()
    ? nNext()
    : G.step === 'endtp' && G.tp >= 4 && !cpve()
      ? ['Schlachtende', P.prim ? 'Primary Ops aufdecken, Ergebnis' : 'Ergebnis']
      : G.step === 'endtp'
        ? ['TP ' + (G.tp + 1) + ' · Initiative', P.cards ? 'Roll-off mit Initiativkarten' : 'Roll-off um die Initiative']
        : G.step === 'pre-deploy' && P.scout && !pve()
          ? ['Scouting', 'Equip, Ploy oder Reposition verdeckt wählen']
          : G.step === 'pre-deploy' && P.cards
            ? ['TP 1 · Initiative', 'Roll-off, danach Initiativkarten']
            : G.step === 'pre-scout'
              ? ['TP 1 · Initiative', 'Der Scouting-Sieger entscheidet']
              : G.step === 'pre-setup' && !P.tac
                ? ['Operatoren wählen', 'Verdeckte Auswahl und Ausrüstung']
                : NEXTTXT[G.step];
  el.style.setProperty('--c', G.step === 'fire' && curSide() != null ? col(curSide()) : 'var(--red)');
  el.innerHTML = `<div class="ph">${esc(ph)}${G.step.startsWith('pre') || G.over ? '' : ' · TP ' + G.tp}</div><h2>${esc(h)}</h2>${tutBox(G.step)}<div class="txt">${b}</div>${extra}
 ${G.step === 'end' ? '' : `<div class="nav"><div class="nx">${why ? `<span>${esc(why)}</span>` : `Als Nächstes: <b>${esc(nx[0])}</b> · ${esc(nx[1])}`}</div><button class="pri" data-a="next" ${why ? 'disabled' : ''}>Weiter →</button></div>`}
 <details class="box"><summary>Protokoll (${G.log.length})</summary><ol class="log">${G.log.map(l => `<li>${esc(l)}</li>`).join('')}</ol></details>`;
}

function reinfHtml() {
  const C = S.cfg;
  if (!MISSIONS[C.mission][3]) return '';
  const G = g();
  const dead = G.ops[1].filter(o => o.inc).length;
  const half = dead >= Math.ceil(G.start[1] / 2) && dead > 0;
  return `<div class="box"><h3>Verstärkung der NPOs</h3><p>${half ? 'Mindestens die Hälfte der NPOs ist ausgeschaltet: Die NPOs rufen Verstärkung (Strategic Gambit). Zwei zufällige ausgeschaltete NPOs (nicht Heavy) oder ein Heavy kehren zurück.' : 'Noch nicht ausgelöst: ' + dead + ' von ' + G.start[1] + ' NPOs ausgeschaltet.'}</p>${half ? '<button data-a="reinf">Zufällig zurückholen</button>' : ''}</div>`;
}
function primPick(s) {
  const G = g();
  if (s == 1 && pve()) return '';
  const cur = G.prim[s];
  return `<div class="row" style="margin:6px 0"><b style="color:${col(s)};min-width:110px">${esc(pname(s))}</b>${
    G.peek[s]
      ? `<div class="seg">${[
          ['c', 'Crit Op'],
          ['t', 'Tac Op'],
          ['k', 'Kill Op'],
        ]
          .map(([k, l]) => `<button data-a="prim" data-s="${s}" data-k="${k}" class="${cur === k ? 'on' : ''}">${l}</button>`)
          .join('')}</div><button data-a="peek" data-s="${s}">Verbergen</button>`
      : `<span class="chip">${cur ? 'gewählt (verdeckt)' : 'noch offen'}</span><button data-a="peek" data-s="${s}">Wählen / ansehen</button>`
  }</div>`;
}
function tacName(s) {
  const p = S.cfg.p[s];
  return p.tac === '__c' ? p.tacCustom : p.tac;
}
function tacRevealHtml() {
  if (pve() || !PK().tac) return '';
  const G = g();
  return `<div class="box"><h3>Tac Ops aufdecken</h3><p class="hint">Eine Tac Op wird aufgedeckt, sobald ihre Bedingung eintritt.</p>${[
    0, 1,
  ]
    .map(s => {
      const t = tacName(s);
      const tc = findTac(t);
      return `<div class="row" style="margin:4px 0"><b style="color:${col(s)};min-width:110px">${esc(pname(s))}</b>${G.tacRev[s] ? `<span class="chip">${esc(t || '—')}</span>${t && tc ? ib(opKey(t), t + ' erklären') : ''}` : `<span class="chip">verdeckt</span>`}${tc && !G.tacRev[s] ? '' : ''}<button data-a="tacrev" data-s="${s}">${G.tacRev[s] ? 'Verdecken' : 'Aufdecken'}</button></div>`;
    })
    .join('')}</div>`;
}
function findTac(n) {
  const T = PK().tac;
  if (!T || !n) return null;
  for (const a of ARCH) for (const t of T[a] || []) if (t[0] === n) return [a].concat(t);
  return null;
}
const PLOYX = {
  'angel-of-death': {
    'Combat Doctrine': {
      k: 'Doktrin wählen: passende Waffen erhalten Balanced.',
      e: [
        'Wähle eine Doktrin. Bis zum Ende des TP haben die Waffen deiner Angels-of-Death-Operatoren Balanced, solange die Doktrin passt.',
        'Devastator: beim Schießen auf ein Ziel, das mehr als 6" entfernt ist.',
        'Tactical: beim Schießen auf ein Ziel bis 6".',
        'Assault: beim Kämpfen und beim Zurückschlagen.',
      ],
      x: 'Mit dem Firefight Ploy Adjust Doctrine wechselst du die Doktrin während einer Aktivierung, sofern du Combat Doctrine in diesem TP eingesetzt hast.',
      ch: [
        ['Devastator', 'Schießen, Ziel über 6"'],
        ['Tactical', 'Schießen, Ziel bis 6"'],
        ['Assault', 'Kämpfen und Zurückschlagen'],
      ],
      dnc: {
        Devastator: ['s', 'Ziel mehr als 6" entfernt: die Waffe hat Balanced.', 'a'],
        Tactical: ['s', 'Ziel bis 6" entfernt: die Waffe hat Balanced.', 'a'],
        Assault: ['f', 'Beim Kämpfen und Zurückschlagen hat die Waffe Balanced.', 'ad'],
      },
      apc: { Devastator: [['s', 'a', 'bal']], Tactical: [['s', 'a', 'bal']], Assault: [['f', 'ad', 'bal']] },
    },
    'And They Shall Know No Fear': {
      k: 'Werteänderungen durch Verletzung ignorieren.',
      e: [
        'Bis zum Ende des TP ignorierst du alle Werteänderungen, die deine Angels-of-Death-Operatoren durch Verletzung erhalten, auch die ihrer Waffen. Verletzte Operatoren bewegen sich und treffen also wie unverletzte.',
      ],
      m: 'sf',
      r: 'ad',
      dn: 'Verletzte Angels-of-Death-Operatoren würfeln ohne Hit-Malus: „Verletzt“ beim eigenen Operator nicht ankreuzen.',
    },
    'Adaptive Tactics': {
      k: 'Sekundäre Chapter Tactic bis Ende des TP wechseln.',
      e: [
        'Wechsle deine sekundäre Chapter Tactic gegen eine andere.',
        'Am Ende des TP gilt wieder die ursprüngliche sekundäre Chapter Tactic.',
      ],
      ch: [
        ['Aggressive', 'Nahkampfwaffen Rending'],
        ['Dueller', 'normale Erfolge blocken Krits'],
        ['Resolute', 'APL-Änderungen und Shock ignorieren'],
        ['Stealthy', 'besserer Cover-Save'],
        ['Mobile', 'Fall Back günstiger, Charge aus Kontrollreichweite'],
        ['Hardy', 'Saves ab 5+ kritisch'],
        ['Sharpshooter', 'Bolt-Waffen Accurate 1 und Severe'],
        ['Siege Specialist', 'Saturate, keine gegnerischen Unterstützer'],
      ],
      x: 'Die Chapter Tactics kurz: Aggressive gibt Nahkampfwaffen Rending. Dueller: Beim Kämpfen oder Zurückschlagen darf jeder normale Erfolg einen ungelösten Krit blocken (nicht gegen Brutal). Resolute: APL-Änderungen ignorieren, Shock wirkt nicht. Stealthy: Beim Beschuss einen zusätzlichen Cover-Save behalten oder einen Cover-Save als Krit (nicht zusammen mit dem Vantage-Bonus). Mobile: Fall Back kostet 1AP weniger, Charge ist auch aus gegnerischer Kontrollreichweite heraus möglich. Hardy: Beim Beschuss sind Verteidigungswürfel ab 5+ Krits. Sharpshooter: Bolt-Waffen haben Accurate 1 und Severe, wenn der Operator in dieser Aktivierung weder Charge noch Fall Back noch Reposition gemacht hat. Siege Specialist: Fernkampfwaffen haben Saturate, beim Kämpfen oder Zurückschlagen dürfen Gegner nicht unterstützen.',
      dnc: {
        Aggressive: ['f', 'Nahkampfwaffen haben Rending.', 'ad'],
        Dueller: ['f', 'Normale Erfolge dürfen ungelöste Krits blocken (nicht gegen Brutal).', 'ad'],
        Stealthy: ['s', 'Mit Cover-Save: einen zusätzlichen Cover-Save behalten oder einen als Krit.', 'd'],
        Hardy: ['s', 'Verteidigungswürfel ab 5+ sind Krits: „Krit-Save ab 5+“ ankreuzen.', 'd'],
        Sharpshooter: ['s', 'Bolt-Waffe, kein Charge, Fall Back oder Reposition in dieser Aktivierung: Accurate 1 und Severe.', 'a'],
        'Siege Specialist': ['sf', 'Schießen: Saturate. Nahkampf: Gegner dürfen nicht unterstützen.', 'ad'],
      },
      apc: {
        Aggressive: [['f', 'ad', 'ren']],
        Sharpshooter: [
          ['s', 'a', 'acc', 1],
          ['s', 'a', 'sev'],
        ],
        'Siege Specialist': [['s', 'a', 'sat']],
      },
    },
    Indomitus: {
      k: 'Bei 2+ Fehlwürfen in der Verteidigung: einen verwerfen, einen anderen als normalen Save behalten.',
      e: [
        'Bis zum Ende des TP: Wird auf einen deiner Angels-of-Death-Operatoren geschossen und würfelst du zwei oder mehr Fehlwürfe, verwirfst du einen davon und behältst einen anderen als normalen Erfolg.',
      ],
      m: 's',
      r: 'd',
      dn: 'Zwei oder mehr fehlgeschlagene Saves: einen davon im Ergebnis auf einen normalen Erfolg stellen.',
    },
    'Adjust Doctrine': {
      k: 'Combat Doctrine während einer Aktivierung wechseln.',
      w: 'Während der Aktivierung eines Angels-of-Death-Operators, vor oder nach einer Aktion.',
      e: [
        'Nur wenn du Combat Doctrine in diesem TP eingesetzt hast.',
        'Du wechselst die gewählte Doktrin. Sie gilt ab sofort für dein Team.',
      ],
      x: 'Die neue Doktrin wählst du bei Combat Doctrine aus (Gambit-Schritt oder Tab Ploys).',
    },
    'Transhuman Physiology': {
      k: 'Beim Beschuss einen normalen Save als Krit behalten.',
      w: 'Wenn auf einen Angels-of-Death-Operator geschossen wird, im Schritt Verteidigungswürfel.',
      e: ['Du behältst einen deiner normalen Erfolge als kritischen Erfolg.'],
      m: 's',
      r: 'd',
      dn: 'Einen normalen Save im Ergebnis auf 6 stellen.',
    },
    'Shock Assault': {
      k: 'Nach einem Charge: Shock und +1 Schaden beim ersten Strike.',
      w: 'Ein Angels-of-Death-Operator führt Fight aus, in einer Aktivierung, in der er gecharged ist, zu Beginn des Auflösens der Angriffswürfel.',
      e: [
        'Bis zum Ende der Aktion hat seine Nahkampfwaffe Shock.',
        'Der erste Strike in dieser Sequenz macht 1 Schaden mehr (höchstens 7).',
      ],
      m: 'f',
      r: 'a',
      dn: 'Gecharged: Shock, erster Strike +1 Schaden.',
      ap: [['f', 'a', 'sho']],
    },
    'Wrath of Vengeance': {
      k: 'Beim Counteract eine zweite, andere 1AP-Aktion.',
      w: 'Wenn ein Angels-of-Death-Operator counteractet.',
      e: ['Er darf zusätzlich eine weitere 1AP-Aktion kostenlos ausführen.', 'Beide Aktionen müssen verschieden sein.'],
    },
  },
  'plague-marines': {
    Contagion: {
      k: 'Gegner nahe Poison oder Icon Bearer: −2" Move, Hit 1 schlechter.',
      e: [
        'Bis zum Ende des TP haben gegnerische Operatoren −2" Move, und der Hit ihrer Waffen wird um 1 schlechter (nicht zusätzlich zur Verletzung), solange eine dieser Bedingungen gilt:',
        'Er hat einen deiner Poison-Tokens und ist bis 3" von einem deiner Plague Marines entfernt, mit Sicht in eine der beiden Richtungen.',
        'Er ist bis 3" von deinem Icon Bearer entfernt, mit Sicht in eine der beiden Richtungen.',
      ],
      m: 'sf',
      r: 'ad',
      dn: 'Würfelt ein Gegner in Contagion-Reichweite, ist der Hit seiner Waffe 1 schlechter: beim Gegner „Verletzt“ ankreuzen, sofern er nicht ohnehin verletzt ist.',
    },
    'Lumbering Death': {
      k: 'Ceaseless nach höchstens 3" Bewegung und beim Zurückschlagen.',
      e: [
        'Bis zum Ende des TP haben die Waffen deiner Plague Marines Ceaseless:',
        'beim Schießen oder Kämpfen in einer Aktivierung, in der sie sich höchstens 3" bewegt haben,',
        'immer beim Zurückschlagen.',
      ],
      m: 'sf',
      r: 'ad',
      dn: 'Höchstens 3" bewegt oder Zurückschlagen: Ceaseless.',
      ap: [
        ['sf', 'a', 'cea'],
        ['f', 'd', 'cea'],
      ],
    },
    'Cloud of Flies': {
      k: 'Marker: Plague Marines daran sind gegen Schüsse auf Distanz obscured.',
      du: 'Der Marker bleibt bis zum Ready-Schritt der nächsten Strategy Phase.',
      e: [
        'Setze einen Cloud-of-Flies-Marker in die Killzone.',
        'Wird auf einen deiner Plague Marines geschossen, der ganz innerhalb 1" des Markers steht, und ist der Schütze mehr als 3" entfernt, ist der Plague Marine obscured.',
        'Im Ready-Schritt der nächsten Strategy Phase nimmst du den Marker wieder weg.',
      ],
      m: 's',
      r: 'd',
      dn: 'Ziel steht ganz innerhalb 1" des Markers und der Schütze ist mehr als 3" entfernt: „Ziel obscured“ ankreuzen.',
    },
    Nurglings: {
      k: 'APL eines Gegners −1 bis zum Ende seiner nächsten Aktivierung.',
      du: 'Bis zum Ende der nächsten Aktivierung des gewählten Gegners.',
      e: [
        'Wähle einen Gegner bis 3" von einem deiner Plague Marines, oder einen Gegner mit einem deiner Poison-Tokens bis 7" von einem deiner Plague Marines.',
        'Er hat APL −1 bis zum Ende seiner nächsten Aktivierung.',
      ],
    },
    'Virulent Poison': {
      k: 'Ein Gegner in der Nähe erhält einen Poison-Token.',
      w: 'Während der Aktivierung oder des Counteracts eines Plague Marine, vor oder nach einer Aktion.',
      e: ['Ein Gegner bis 3" oder sichtbar bis 7" von ihm erhält einen deiner Poison-Tokens, falls er noch keinen hat.'],
    },
    'Sickening Resilience': {
      k: 'Disgustingly Resilient ohne Wurf: immer 1 Schaden weniger (mindestens 2).',
      w: 'Wenn ein Angriffswürfel einem Plague Marine Schaden zufügt.',
      e: [
        'Bis zum Ende der Aktivierung oder des Counteracts zieht Disgustingly Resilient für diesen Operator immer 1 Schaden ab, mindestens bleiben 2. Gewürfelt wird nicht.',
      ],
      m: 'sf',
      r: 'd',
      dn: 'Disgustingly Resilient wirkt ohne Wurf auf jeden Treffer.',
    },
    'Poisonous Demise': {
      k: 'Beim Ausschalten: Poison oder 1 Schaden für nahe Gegner.',
      w: 'Wenn ein Plague Marine ausgeschaltet wird, bevor er entfernt wird.',
      e: [
        'Jeder Gegner sichtbar bis 3" erhält einen deiner Poison-Tokens.',
        'Wer schon einen hat, auch einen gerade erhaltenen, nimmt stattdessen 1 Schaden.',
      ],
    },
    'Curse of Rot': {
      k: 'Jede 3 des Gegners macht ihm 1 Schaden und verfällt.',
      w: 'Ein Plague Marine schießt auf einen Gegner bis 3" (bis 7", wenn dieser einen deiner Poison-Tokens hat) oder kämpft gegen ihn, nachdem der Gegner seine Angriffs- oder Verteidigungswürfel gewürfelt hat.',
      e: [
        'Für jede 3, die der Gegner gewürfelt hat, nimmt er 1 Schaden.',
        'Diese Würfel zählen nicht als Erfolg und dürfen nicht neu gewürfelt werden.',
      ],
      m: 'sf',
      r: 'a',
      dn: 'Jede 3 des Gegners: 1 Schaden für ihn, der Würfel verfällt.',
    },
  },
  goremonger: {
    'Enhanced Violence': {
      k: 'Nahkampfwaffen: Balanced bei halbem Tank, Relentless bei vollem.',
      e: [
        'Bis zum Ende des TP haben die Nahkampfwaffen deiner Goremonger:',
        'bei halbem Gore Tank Balanced,',
        'bei vollem Gore Tank Relentless.',
      ],
      m: 'f',
      r: 'ad',
      dn: 'Gore Tank halb: Balanced. Gore Tank voll: Relentless.',
      ap: [
        ['f', 'ad', 'bal'],
        ['f', 'ad', 'rel'],
      ],
    },
    'Augmented Endurance': {
      k: 'Beim Beschuss Verteidigungswürfel neu würfeln: halber Tank einen, voller beliebig viele.',
      e: [
        'Bis zum Ende des TP: Wird auf einen deiner Goremonger geschossen, darfst du bei halbem Gore Tank einen Verteidigungswürfel neu würfeln, bei vollem Tank beliebig viele.',
      ],
      m: 's',
      r: 'd',
      dn: 'Gore Tank halb: einen Verteidigungswürfel neu würfeln. Gore Tank voll: beliebig viele (im Ergebnis antippen).',
    },
    'Gory Tenacity': {
      k: 'Ersten gegnerischen Strike im Nahkampf halbieren (aufrunden, mindestens 2).',
      e: [
        'Bis zum Ende des TP: Kämpft einer deiner Goremonger oder schlägt er zurück, halbierst du den Schaden des ersten Strikes, den der Gegner in dieser Sequenz gegen ihn führt. Aufrunden, mindestens 2.',
      ],
      m: 'f',
      r: 'ad',
      dn: 'Schaden des ersten gegnerischen Strikes halbieren (aufrunden, mindestens 2). Runes of Khorne gelten zusätzlich nur beim Beschuss.',
    },
    'Hunt for Blood': {
      k: 'Ein Goremonger wechselt auf Engage und macht einen freien Charge (max. 3").',
      du: 'Sofort.',
      e: [
        'Wähle einen deiner Goremonger. Hat er Conceal, wechselst du seinen Befehl auf Engage.',
        'Danach darf er sofort eine kostenlose Charge-Aktion machen, bewegt sich dabei aber höchstens 3".',
      ],
    },
    'Unbridled Aggression': {
      k: 'Nach einem Charge: Nahkampfwaffen Severe.',
      w: 'Ein Goremonger kämpft in einer Aktivierung, in der er gecharged ist, am Ende des Schritts Angriffswürfel.',
      e: ['Bis zum Ende der Sequenz haben seine Nahkampfwaffen Severe.'],
      m: 'f',
      r: 'a',
      dn: 'Gecharged: Severe.',
      ap: [['f', 'a', 'sev']],
    },
    Gorethirst: {
      k: 'Counteract mit einem Goremonger mit Conceal-Order.',
      w: 'Wenn du counteracten würdest.',
      e: [
        'Du darfst mit einem Goremonger counteracten, der die Order Conceal hat.',
        'Vorher wechselt seine Order auf Engage, und er darf in diesem Counteract nur Charge, Shoot oder Fight ausführen.',
      ],
    },
    'Destructive Demise': {
      k: 'Beim Ausschalten Schaden je nach Gore Tank an einem Gegner.',
      w: 'Wenn ein Goremonger ausgeschaltet wird, bevor er entfernt wird.',
      e: ['Ein Gegner in seiner Kontrollreichweite nimmt Schaden nach seinem Gore Tank:', 'leer: W3', 'halb: W3+1', 'voll: W3+2'],
    },
    'Lacerate Flesh': {
      k: 'Leerer Tank: auffüllen, am Ende leeren oder W3 Schaden.',
      w: 'Wenn ein Goremonger mit leerem Gore Tank aktiviert wird oder counteractet.',
      e: [
        'Erhöhe seinen Gore Tank.',
        'Am Ende der Aktivierung oder des Counteracts senkst du ihn wieder. Das zählt nicht als Sanguavitae.',
        'Geht das nicht, nimmt er W3 Schaden.',
      ],
    },
  },
  sanctifiers: {
    'The Emperor Protects': {
      k: 'Sermon-Operatoren: alle Verteidigungswürfel eines Ergebnisses neu würfeln.',
      e: [
        'Bis zum Ende des TP: Wird auf einen deiner Sanctifiers geschossen, der vom SERMON profitiert, darfst du alle Verteidigungswürfel mit einem bestimmten Ergebnis neu würfeln, zum Beispiel alle 2en.',
      ],
      x: 'Vom SERMON profitieren deine Sanctifiers bis 3" vom ORATOR (bis 6", wenn der ORATOR ein Confessor ist).',
      m: 's',
      r: 'd',
      dn: 'Ziel profitiert vom SERMON: alle Verteidigungswürfel mit einem gewählten Ergebnis neu würfeln.',
    },
    'Fervent Brawl': {
      k: 'Sermon-Operatoren: Nahkampfwaffen Ceaseless.',
      e: [
        'Bis zum Ende des TP: Kämpft einer deiner Sanctifiers, der vom SERMON profitiert, oder schlägt er zurück, haben seine Nahkampfwaffen Ceaseless.',
      ],
      x: 'Vom SERMON profitieren deine Sanctifiers bis 3" vom ORATOR (bis 6", wenn der ORATOR ein Confessor ist).',
      m: 'f',
      r: 'ad',
      dn: 'Operator profitiert vom SERMON: Ceaseless.',
      ap: [['f', 'ad', 'cea']],
    },
    'Zealous Persecution': {
      k: 'Nach einem Charge: Nahkampfwaffen Lethal 5+.',
      e: [
        'Bis zum Ende des TP: Kämpft einer deiner Sanctifiers in einer Aktivierung, in der er eine Charge-Aktion gemacht hat, haben seine Nahkampfwaffen Lethal 5+.',
        'Beim Zurückschlagen gilt das nicht.',
      ],
      m: 'f',
      r: 'a',
      dn: 'In dieser Aktivierung gecharged: Lethal 5+.',
      ap: [['f', 'a', 'leth', 5]],
    },
    'Rally the Flock': {
      k: 'Sermon-Operatoren: freier Dash oder Fall Back (max. 3") zum ORATOR. Nicht in TP 1.',
      du: 'Sofort.',
      no1: 1,
      e: [
        'Jeder deiner Sanctifiers außer dem ORATOR, der vom SERMON profitiert, darf sofort eine kostenlose Dash- oder Fall-Back-Aktion machen. Beim Fall Back bewegt er sich höchstens 3". Die Reihenfolge wählst du, für jeden Operator einzeln.',
        'Jeder, der sich bewegt, muss danach näher am ORATOR stehen und Sicht zu ihm haben (in eine der beiden Richtungen).',
        'Im ersten Turning Point nicht einsetzbar.',
      ],
      x: 'Vom SERMON profitieren deine Sanctifiers bis 3" vom ORATOR (bis 6", wenn der ORATOR ein Confessor ist).',
    },
    Rosarius: {
      k: 'Den Schaden eines normalen Treffers ignorieren.',
      w: 'Wenn ein Angriffswürfel einem Sanctifier normalen Schaden zufügt.',
      e: ['Ignoriere diesen Schaden.'],
      m: 'sf',
      r: 'd',
      dn: 'Schaden eines normalen Treffers ignorieren.',
    },
    'Ardent Eradication': {
      k: 'Angriffswürfel neu würfeln gegen Ziele nahe dem ORATOR.',
      w: 'Nachdem du die Angriffswürfel eines Sanctifiers gewürfelt hast, der auf einen Gegner schießt oder gegen ihn kämpft, der bis 3" vom ORATOR steht (bis 6", wenn der ORATOR ein Confessor ist).',
      e: ['Du darfst beliebige deiner Angriffswürfel neu würfeln.'],
      m: 'sf',
      r: 'a',
      dn: 'Ziel nahe dem ORATOR: beliebige Angriffswürfel neu würfeln.',
    },
    'Redeemed Through Fire': {
      k: 'Beim Ausschalten mit Blaze-Waffe: Blaze für nahe Gegner.',
      w: 'Wenn ein Sanctifier mit einer Blaze-Waffe ausgeschaltet wird, bevor er entfernt wird.',
      e: ['Jeder Gegner sichtbar bis 2" erhält einen deiner Blaze-Tokens, falls er noch keinen hat.'],
    },
    'Unwavering Devotion': {
      k: 'Ein anderer Sanctifier nimmt den Angriff für ORATOR oder Miraculist.',
      w: 'Wenn ORATOR oder Miraculist als Ziel eines Schusses oder als Gegner im Kampf gewählt wird.',
      e: [
        'Ein anderer Sanctifier (nicht Confessor, Miraculist oder ORATOR) sichtbar bis 3" vom ersten wird stattdessen Ziel bzw. Gegner, auch wenn er sonst nicht gültig wäre.',
        'Im Kampf gilt er für diese Aktion als in Kontrollreichweite.',
        'Beim Schießen ist er nur in Deckung oder obscured, wenn das ursprüngliche Ziel es war.',
        'Wirkungslos bei Schüssen mit Blast- oder Torrent-Waffen.',
      ],
      m: 'sf',
      r: 'd',
      dn: 'Ein anderer Sanctifier bis 3" wird stattdessen Ziel.',
    },
  },
};

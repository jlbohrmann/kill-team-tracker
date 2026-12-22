/* nemesis/steps: Nemesis step texts and results */
/* ---------- Schritte ---------- */
function nStep(st) {
  const G = g(),
    C = nC(),
    id = G.nm,
    M = NMIS[id],
    P = njo(),
    r = G.mv.roles;
  const lnkM = nLink(M.a, 'Mission und Karte auf Wahapedia') + (M.pdf ? ' · ' + xlnk(M.pdf, 'Offizielles Missionspaket (PDF)') : '');
  const rulesBox = () =>
    (M.rules && M.rules.length) || M.act
      ? `<details class="box"><summary><b>Missionsregeln</b></summary><ul class="rl sm">${(M.rules || []).map(x => `<li><b>${esc(x[0])}:</b> ${esc(x[1])}</li>`).join('')}${(M.act || []).map(x => `<li><b>${esc(x[0])} (${x[1]}):</b> ${esc(x[2])}</li>`).join('')}</ul><p class="sm">${esc(M.vic)}</p></details>`
      : '';
  switch (st) {
    case 'pre-setup': {
      let b = `<p><b>${esc(M.pk)} ${M.nr}: ${esc(M.n)}</b>${ib('nm|' + id, M.n + ' erklären')} · ${esc(M.sum)}</p>`;
      if (r)
        b += `<p class="sm">Rollen: <b style="color:${col(0)}">${esc(pname(0))}</b> ist ${r[0]}-, <b style="color:${col(1)}">${esc(pname(1))}</b> ${r[1]}-Spieler.</p>`;
      if (P)
        b += ck(
          [
            'Killzone ' +
              (M.kz === 'tombworld' ? 'Tomb World' : 'Volkus') +
              ' und Ziel-Marker nach der Missionskarte aufbauen (eine andere Killzone mit ähnlichem Gelände geht auch)',
            'Drop Zones laut Karte: eure und die der NPOs' + (id === 'amb1' ? ' (mehrere NPO-Drop-Zones)' : ''),
          ]
            .concat(
              id === 'jo4'
                ? [
                    'Rollen: Ihr seid ' +
                      (G.mv.role === 'off' ? 'Offence' : 'Defence') +
                      ', die NPOs ' +
                      (G.mv.role === 'off' ? 'Defence' : 'Offence'),
                  ]
                : [],
            )
            .concat(
              id === 'amb1'
                ? ['Ambull-Deck (Karten 1–8) und Intruder-Deck (9–13) führt der Tracker']
                : ['NPO-Aktivierungskarten 1–13 führt der Tracker (ersatzweise eine Farbe Spielkarten: Ass 1, Bube 11, Dame 12, König 13)'],
            ),
        );
      else {
        const pre =
          id === 'no4'
            ? ['Der Advancing-Spieler (' + esc(pname(G.setupWin)) + ') hat vor der Schlacht die Initiative']
            : ['Roll-off: Der Gewinner entscheidet, wer die Initiative hat'];
        b += ck(
          pre.concat(
            M.set === 'no'
              ? [
                  'Drop Zones laut Missionskarte zuweisen',
                  'Killzone Volkus und Ziel-Marker nach der Karte aufbauen, Sonderregeln der Mission beachten',
                ]
              : [
                  'Killzone Volkus und ' + (id === 'arc2' ? 'Infocore-Marker' : 'Ziel-Marker') + ' nach der Missionskarte aufbauen',
                  'Der Spieler mit Initiative wählt eine Drop Zone, der andere bekommt die andere',
                ],
          ),
        );
        if (id !== 'no4')
          b += `<div class="box"><h3>Roll-off: Wer hat die Initiative?</h3>${sideBtns('setupwin', G.setupWin)}<p class="hint">Beide würfeln einen W6, bei Gleichstand neu würfeln. Der Gewinner entscheidet.</p></div>`;
      }
      return { h: 'Schlachtfeld aufbauen', b: b + rulesBox() + `<p class="sm">${lnkM}</p>` };
    }
    case 'pre-select': {
      let L;
      if (P) {
        const nn = G.ops[0].some(o => o.nem && !o.arc);
        L = [
          'Operatoren eures Kill Teams wählen' +
            (nn ? ' (mit Nemesis weniger, siehe Tabelle in der Aufstellung)' : '') +
            '; im Koop teilt ihr sie auf',
          id === 'amb1'
            ? 'Datenkarten für die Wachposten-NPOs wählen'
            : 'NPO-Datenkarten wählen, alle mit derselben Fraktion' + (nNemNPO() ? ' wie der NEMESIS-NPO' : ''),
          'Bis zu 4 Ausrüstungsoptionen, jede nur einmal, insgesamt (nicht pro Spieler). NPOs bekommen keine Ausrüstung',
          'Ihr erhaltet zusammen 2CP, die NPOs keine (schon eingetragen)',
        ];
      } else
        L = (
          M.set === 'no'
            ? [
                'Jeder erstellt einen Nemesis mit derselben Fraktion wie sein Kill Team',
                'Übrige Operatoren verdeckt wählen (weniger laut Tabelle), dann gleichzeitig aufdecken',
              ]
            : ['Operatoren verdeckt nach den Auswahlregeln wählen, dann gleichzeitig aufdecken']
        ).concat(['Verdeckt bis zu 4 Ausrüstungsoptionen wählen, jede nur einmal, dann aufdecken', 'Jeder erhält 2CP (schon eingetragen)']);
      return { h: 'Operatoren & Ausrüstung', b: ck(L) };
    }
    case 'pre-deploy': {
      let L;
      if (P) {
        L = ['Ausrüstung aufstellen, die vor der Schlacht aufgestellt wird']
          .concat(M.setup || [])
          .concat([
            'Eure Operatoren ganz in eurer Drop Zone aufstellen, alle mit Conceal-Order',
            'Ist ein NEMESIS zu groß für seine Drop Zone, steht er mit der Base an seiner Killzone-Kante',
          ]);
      } else {
        const n = s => Math.ceil(G.ops[s].filter(o => !o.nem).length / (M.set === 'no' ? 2 : 3));
        L = ['Ausrüstung abwechselnd Stück für Stück aufstellen, mit Initiative zuerst']
          .concat(
            M.set === 'no'
              ? [
                  'Jeder stellt seinen Nemesis auf, mit Initiative zuerst',
                  'Dann abwechselnd je die Hälfte der übrigen Operatoren (aufgerundet: ' + n(0) + ' bzw. ' + n(1) + ')',
                ]
              : ['Abwechselnd je ein Drittel des Teams (aufgerundet: ' + n(0) + ' bzw. ' + n(1) + ')'],
          )
          .concat(
            ['Ganz in der eigenen Drop Zone, alle mit Conceal-Order'],
            M.set === 'no' ? ['Ist ein NEMESIS zu groß, steht er mit der Base an seiner Killzone-Kante'] : [],
            id === 'amb2'
              ? ['Ambull und Borewyrms liegen in Reserve, sie kommen über das Intruder-Deck']
              : id === 'arc2'
                ? ['Der Archivist kommt erst im Ready-Schritt von TP 2 ins Spiel']
                : [],
          );
      }
      let b = ck(L);
      if (P) b += `<p class="sm">NPO-Punkte: ${fpt(nPtsG())} aufgestellt, ${fpt(G.pool)} im Verstärkungspool.</p>`;
      if (M.rules && /Reserve/.test(JSON.stringify(M.rules)))
        b += `<p class="hint">${esc((M.rules.find(x => x[0] === 'Reserve') || ['', ''])[1])}</p>`;
      return { h: 'Aufstellen', b };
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
          h: 'Reihenfolge',
          b: `<p>Statt der Initiative würfelt jede Seite einen W6: ihr, die Wachposten und die Ambull-Seite. Die höchste aktiviert zuerst, dann die zweite und so weiter. Gleichstände werden nachgewürfelt.</p><div class="row"><button data-a="n:ord3r">Für alle würfeln</button></div><div class="box"><h3>Reihenfolge eintragen</h3><div class="acts">${perms.map(p => `<button data-a="n:ord3" data-v="${p.join('')}" class="${cur === p.join('') ? 'on' : ''}">${p.map(x => esc(pname(x))).join(' → ')}</button>`).join('')}</div></div><p class="hint">Wer zuerst aktiviert, hat für die CP die Initiative: Ab TP 2 erhaltet ihr sonst 2CP.</p>`,
        };
      }
      if (G.tp === 1)
        return {
          h: 'Initiative',
          b: `<p>In TP 1 habt <b>ihr</b> die Initiative. Ihr aktiviert zuerst.</p><p class="hint">Ab TP 2 wird gewürfelt: ein W6 für euch, einer für die NPOs. Gewinnen die NPOs, nehmen sie immer die Initiative.</p>`,
        };
      return {
        h: 'Initiative',
        b: `<p>Roll-off: ein W6 für euch, einer für die NPOs. Gewinnen die NPOs, nehmen sie immer die Initiative.</p><div class="box"><h3>Wer hat gewonnen?</h3>${sideBtns('rollwin', G.rollWin)}</div><p class="hint">Mit Initiative aktiviert man zuerst. Ohne Initiative erhaltet ihr ab TP 2 2CP statt 1CP.</p>`,
      };
    }
    case 'gambit': {
      if (!P) return null;
      const gm = M.gam;
      let b = `<p>Beginnend mit <b>${esc(pname(G.init != null ? G.init : 0))}</b>: abwechselnd STRATEGIC GAMBITS oder passen, bis beide nacheinander passen. NPOs setzen nur die Gambits ihrer Mission ein und passen danach.</p>`;
      if (gm && G.tp >= 2) {
        const done = G.mv.gamTP === G.tp;
        const lab = gm[0] === 'd3p2' ? 'W3+2 würfeln' : gm[0] === 'amb3' ? (G.mv.extr ? 'W3 würfeln' : '+1 Punkt') : 'W3 würfeln';
        b +=
          `<div class="box" style="border-color:var(--npo)"><h3 style="color:var(--npo)">NPO-Gambit: Verstärkung</h3><p class="sm">${esc(gm[1])}</p><div class="row"><button data-a="n:gam" ${done ? 'disabled' : ''}>${lab}</button>${done ? '<span class="sm mut">in diesem TP erledigt</span>' : ''}</div></div>` +
          nReinHtml();
      } else if (gm) b += `<p class="hint">In TP 1 haben die NPOs keinen Gambit. Ab TP 2 holen sie Verstärkung.</p>`;
      if (id === 'jo2' && G.tp === 2)
        b += `<div class="box"><h3>Euer Gambit: Outflank</h3>${ck(['Eine neutrale Kante als Flankenkante wählen', 'Den Ziel-Marker in eurem Gebiet entfernen, der ihr am nächsten ist', 'Flankierende Operatoren kommen bei ihrer Aktivierung ganz in eurem Gebiet an der Flankenkante herein'])}</div>`;
      b += `<div class="box"><h3>Strategy Ploys</h3>${ployBtns(0, 'S')}${stratRules(0, 'g')}</div>`;
      return { h: 'Gambits', b: b + frGambit() };
    }
    case 'endtp': {
      let b = '';
      if (P) {
        if (id === 'jo4')
          b += `<p>Ende von TP ${G.tp}: Marker umsetzen. Kontrolliert die Offence einen Marker, darf sie ihn weitersetzen, kontrolliert die Defence einen, darf sie ihn zurücksetzen.</p>`;
        else if (id === 'amb1' && G.tp >= 2)
          b += `<div class="box"><h3>Intruder-Deck</h3><p class="sm">Am Ende jedes TP nach dem ersten eine Karte ziehen.</p><div class="row"><button data-a="n:intr" data-v="end" ${G.mv.intrTP === G.tp || !G.dk.intr.pile.length ? 'disabled' : ''}>Intruder-Karte ziehen</button></div>${G.mv.intr ? `<p class="sm">Karte ${G.mv.intr.c}: ${esc(G.mv.intr.t)}</p>` : ''}</div>`;
        else b += `<p>Ende von TP ${G.tp}. ${esc(M.vic)}</p>`;
        if ((id === 'jo2' && G.tp >= 4) || ['jo3', 'amb1'].includes(id))
          b += `<div class="box"><h3>Schlacht beenden?</h3><p class="sm">${id === 'jo2' ? 'Ab dem Ende von TP 4 dürft ihr die Schlacht beenden.' : 'Die Schlacht endet, wenn alle eure Operatoren entkommen oder ausgeschaltet sind.'}</p><div class="row"><button data-a="n:end">Schlacht jetzt beenden</button></div></div>`;
      } else {
        const sc = nScoreNow();
        b +=
          `<p>${esc(M.vic)}</p>` +
          (sc
            ? `<div class="box"><h3>VP in TP ${G.tp}</h3><div class="row">${[0, 1].map(s => `<span class="row" style="gap:4px"><b style="color:${col(s)}">${esc(pname(s))}</b><button data-a="n:vp" data-s="${s}" data-d="-1" aria-label="minus">−</button><b style="min-width:20px;text-align:center">${G.nvp[s][G.tp - 1]}</b><button data-a="n:vp" data-s="${s}" data-d="1" aria-label="plus">+</button></span>`).join('')}</div><p class="hint">${esc(sc)}</p></div>`
            : '');
        if (id === 'arc2')
          b += `<div class="box"><h3>Verhandlungspunkte</h3><p class="sm">Jeder erhält so viele Punkte, wie gegnerische Operatoren Infocores kontrollieren.</p><div class="row">${[0, 1].map(s => nStep3(s, 'neg', 0, esc(pname(s)), G.mv.neg[s])).join('')}</div></div>`;
        if (M.ext && G.tp >= 4)
          b += `<div class="box"><h3>Besieged</h3><p class="sm">Hat der Advancing-Spieler Operatoren im Gebiet des Holding-Spielers, darf er einen W6 würfeln: Bei 3+ folgt ein weiterer TP.</p><div class="row"><button data-a="n:ext">W6 würfeln</button>${G.mv.extR ? `<span class="sm">Wurf ${G.mv.extR}: ${G.mv.ext ? '<b>es geht weiter</b>' : 'die Schlacht endet'}</span>` : ''}</div></div>`;
      }
      return { h: 'Ende von TP ' + G.tp, b: b + nMisBox() };
    }
    case 'end':
      return { h: 'Schlachtende', b: nEndHtml() };
  }
  return null;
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
  if (id === 'no1') return G.tp >= 2 ? '1VP je Ziel-Marker, den euer Team gesichert hat.' : '';
  if (id === 'no2') return G.tp >= 3 ? '2VP je kontrollierter Flanke, 1VP je Flanke, die ihr umkämpft, aber nicht kontrolliert.' : '';
  if (id === 'no3') return G.tp >= 3 ? '2VP je gesichertem Ziel-Marker, 1VP je kontrolliertem Viertel ganz im gegnerischen Gebiet.' : '';
  return '';
}
function nExtra(st) {
  const G = g(),
    id = G.nm;
  let h = '';
  if (st === 'init' && id === 'no4')
    h += `<p class="hint">Besieged: Der Advancing-Spieler (${esc(pname(G.mv.roles[0] === 'Advancing' ? 0 : 1))}) darf seinen Initiative-Wurf wiederholen.</p>`;
  if (st === 'ready') {
    if (Object.keys(G.dk).some(k => k !== 'intr')) h += `<p class="hint">Die NPO-Aktivierungskarten sind neu gemischt.</p>`;
    if (id === 'arc1' && G.tp >= 2 && !G.mv.betr) {
      const md = (G.mv.bm1 ? 1 : 0) + (G.tp === 3 || G.tp === 4 ? 1 : 0) + (G.mv.carry ? 2 : 0);
      h += `<div class="box" style="border-color:var(--red)"><h3>Betrayal</h3><label class="ckl"><input type="checkbox" data-nf="bm1" ${G.mv.bm1 ? 'checked' : ''}> Zwei oder mehr eurer Operatoren sind näher an eurer Killzone-Kante als der Archivist (+1)</label><label class="ckl"><input type="checkbox" data-nf="carry" ${G.mv.carry ? 'checked' : ''}> Ein Spieler-Operator trägt den Ziel-Marker (+2)</label><p class="sm">${G.tp === 3 || G.tp === 4 ? 'TP ' + G.tp + ': +1. ' : ''}Modifikator gesamt: +${md}. Bei 7+ wird der Archivist zum NPO.</p><div class="row"><button data-a="n:betr" ${G.mv.bet && G.mv.bet[0] === G.tp ? 'disabled' : ''}>W6 würfeln</button><button data-a="n:betrgo">Verrat eintragen</button></div>${G.mv.bet && G.mv.bet[0] === G.tp ? `<p class="sm">Wurf ${G.mv.bet[1]} +${G.mv.bet[2]} = ${G.mv.bet[1] + G.mv.bet[2]}: ${G.mv.bet[1] + G.mv.bet[2] >= 7 ? '<b>Verrat!</b>' : 'er bleibt bei euch'}</p>` : ''}</div>`;
    }
    if (id === 'arc1' && G.mv.betr) h += `<p class="hint">Der Archivist ist ein NPO und Feind aller.</p>`;
    if (id === 'arc2' && G.tp === 2)
      h += `<p class="hint">Der Archivist ist jetzt an der Mitte einer zufälligen neutralen Kante aufgestellt (bereit, Conceal).</p>`;
    const nec = G.ops.flat().filter(o => o.nem && o.nem.alg === 'NECRON' && !o.inc);
    nec.forEach(o => {
      h += `<div class="row"><span class="sm">${esc(o.name)}: Living Metal</span><button data-a="n:heal" data-id="${o.id}">W3+1 Wunden zurück</button></div>`;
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
    return { lab: r[1], nx: r[2], why: e + ' von ' + G.start[0] + ' entkommen' };
  }
  if (id === 'jo4') {
    const a3 = V.mk.some(x => x >= 3),
      b2 = V.mk.every(x => x >= 2);
    const off = V.role === 'off';
    if (a3)
      return off
        ? { lab: 'Großer Sieg', nx: 'win', why: 'Ein Marker steht auf Position 3' }
        : { lab: 'Große Niederlage', nx: 'loss', why: 'Ein Marker steht auf Position 3' };
    if (b2)
      return off
        ? { lab: 'Kleine Niederlage', nx: 'jo2', why: 'Beide Marker auf Position 2' }
        : { lab: 'Kleiner Sieg', nx: 'jo3', why: 'Beide Marker auf Position 2' };
    return off
      ? { lab: 'Große Niederlage', nx: 'jo1', why: 'Höchstens ein Marker auf Position 2' }
      : { lab: 'Großer Sieg', nx: 'jo1', why: 'Höchstens ein Marker auf Position 2' };
  }
  if (id === 'amb1') {
    const a = nTotal(0),
      b = nTotal(1);
    return { lab: a > b ? 'Sieg' : a < b ? 'Niederlage' : 'Unentschieden', nx: null, why: a + ' : ' + b + ' VP' };
  }
  if (id === 'arc1') return V.res == null ? null : { lab: ['Sieg', 'Unentschieden', 'Niederlage'][V.res], nx: null, why: '' };
  return null;
}
const NNX = { jo4o: ['jo4', 'off'], jo4d: ['jo4', 'def'] };
function nNextLab(nx) {
  if (!nx) return '';
  if (nx === 'win') return 'Kampagne gewonnen';
  if (nx === 'loss') return 'Kampagne verloren';
  const q = NNX[nx] || [nx, ''];
  const M = NMIS[q[0]];
  return 'Nächste Mission: ' + M.nr + ' ' + M.n + (q[1] ? ' (' + (q[1] === 'off' ? 'Offence' : 'Defence') + ')' : '');
}
function nEndHtml() {
  const G = g(),
    id = G.nm,
    M = NMIS[id],
    V = G.mv;
  let h = '';
  const btns = x =>
    `<div class="row">${x || ''}<button data-a="newgame">Neues Spiel</button><button data-a="rematch">Gleiche Mission noch einmal</button><button class="warn" data-a="resetall">Alles zurücksetzen</button></div>`;
  if (njo()) {
    if ((id === 'jo2' && V.res == null) || (id === 'arc1' && V.res == null)) {
      const opts =
        id === 'jo2'
          ? M.resSel.map(x => x[0])
          : [
              'Sieg: Ein Spieler-Operator trägt den Ziel-Marker und ist in eurem Gebiet',
              'Unentschieden: sonst, solange der Archivist-NPO den Marker nicht umkämpft',
              'Niederlage: Der Archivist-NPO umkämpft den Marker oder der Marker ist nicht in eurem Gebiet',
            ];
      h += `<p>Wie steht es am Ende?</p><div class="olist">${opts.map((o, i) => `<button data-a="n:res" data-v="${i}"><span>${esc(o)}</span></button>`).join('')}</div>`;
      return h + btns();
    }
    if (id === 'jo4') h += `<div class="row">${nStep3(0, 'mk0', 0, 'Marker A', V.mk[0])}${nStep3(0, 'mk1', 0, 'Marker B', V.mk[1])}</div>`;
    if (id === 'amb1')
      h += `<div class="row">${nStep3(0, 'objN', 0, 'Ziel-Marker auf der Karte', V.objN)}</div><p class="sm">Ihr: ${nTotal(0)} VP (entfernte Marker) · NPOs: ${nTotal(1)} VP (übrige Marker und je Drittel ausgeschalteter Operatoren)</p>`;
    const R = nResult();
    h =
      `<h2 style="font-size:46px;color:${/Sieg/.test(R.lab) ? 'var(--ok)' : /Niederlage/.test(R.lab) ? 'var(--red)' : 'var(--ink)'}">${esc(R.lab)}</h2><p class="sm">${esc(R.why)}</p>` +
      h;
    if (R.nx)
      h += `<div class="box"><h3>Kampagne</h3><p>${esc(nNextLab(R.nx))}</p>${R.nx !== 'win' && R.nx !== 'loss' ? `<div class="row"><button class="pri" data-a="n:camp" data-v="${R.nx}">Nächste Mission vorbereiten</button></div><p class="hint">Teams und NPOs bleiben eingetragen. In der Aufstellung könnt ihr sie anpassen.</p>` : ''}</div>`;
    return (
      h +
      `<p class="sm">Ausgeschaltete NPOs: ${G.ops[1].filter(o => o.inc).length} · Eigene Verluste: ${G.ops[0].filter(o => o.inc).length} von ${G.start[0]}</p>` +
      btns()
    );
  }
  if (id === 'no4') h += `<div class="row">${nStep3(0, 'left', 0, 'Ziel-Marker noch in der Killzone', V.left)}</div>`;
  if (id === 'amb2')
    h += `<div class="row">${[0, 1].map(s => nStep3(s, 'bwm', 0, esc(pname(s)) + ': getragene Borewyrm-Marker', V.bwm[s])).join('')}</div>`;
  if (id === 'arc2')
    h += `<div class="row">${[0, 1].map(s => nStep3(s, 'ic', 0, esc(pname(s)) + ': kontrollierte Infocores', V.ic[s])).join('')}</div>`;
  const t0 = nTotal(0),
    t1 = nTotal(1),
    w = t0 === t1 ? 'Unentschieden' : esc(pname(t0 > t1 ? 0 : 1)) + ' gewinnt';
  let tb = `<table class="vp"><thead><tr><th></th>${G.nvp[0].map((_, i) => (i < Math.max(4, G.tp) ? `<th>TP${i + 1}</th>` : '')).join('')}<th>Boni</th><th>Gesamt</th></tr></thead><tbody>${[0, 1].map(s => `<tr><td><b style="color:${col(s)}">${esc(pname(s))}</b></td>${G.nvp[s].map((v, i) => (i < Math.max(4, G.tp) ? `<td>${v}</td>` : '')).join('')}<td>${(G.nve[s] || 0) + nBonus(s)}</td><td><b>${nTotal(s)}</b></td></tr>`).join('')}</tbody></table>`;
  if (M.set === 'no')
    tb += `<p class="hint">Boni enthalten den gegnerischen Nemesis: 2VP, wenn er ausgeschaltet ist, 1VP, wenn er verletzt ist${id === 'no4' ? ', sowie 2VP je Ziel-Marker' : ''}.</p>`;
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
    h += `<div class="box"><h3>Kampagne</h3><p class="sm">Bisher: ${esc(pname(0))} ${won[0]} Siege, ${esc(pname(1))} ${won[1]} Siege. Wer zuerst drei Partien gewinnt, gewinnt die Kampagne.</p><div class="row"><button class="pri" data-a="n:campno">Ergebnis speichern, nächste Partie vorbereiten</button></div><p class="hint">Der Verlierer wählt und zeigt seine Strategie zuerst. Der Sieger darf keine Strategie wählen, die dieselbe Mission noch einmal ergibt.</p></div>`;
  }
  return h + btns();
}
function nVPHtml() {
  const G = g(),
    M = NMIS[G.nm];
  let h = `<div class="box"><h3>${esc(M.pk)} ${M.nr}: ${esc(M.n)}${ib('nm|' + G.nm, M.n + ' erklären')}</h3><p class="sm">${esc(M.vic)}</p></div>`;
  if (nvs() || G.nm === 'jo1' || G.nm === 'amb1')
    h += `<table class="vp"><thead><tr><th></th>${G.nvp[0].map((_, i) => (i < Math.max(4, G.tp) ? `<th>TP${i + 1}</th>` : '')).join('')}<th>Gesamt</th></tr></thead><tbody>${[
      0, 1,
    ]
      .filter(s => nvs() || s === 0 || G.nm === 'amb1')
      .map(
        s =>
          `<tr><td><b style="color:${col(s)}">${esc(pname(s))}</b></td>${G.nvp[s].map((v, i) => (i < Math.max(4, G.tp) ? `<td>${v}</td>` : '')).join('')}<td><b>${nTotal(s)}</b></td></tr>`,
      )
      .join('')}</tbody></table>`;
  return h + (G.over ? '' : nMisBox());
}

/* tutorial/pack-chapters: Tutorial chapters that depend on the mission pack, sequence chart */
/* ===== Tutorial: paketabhängige Kapitel und Ablaufgrafik ===== */
const TPK = ['ao26', 'ao25', 'ao24', 'prelim'];
function tpk() {
  const T = tutS();
  if (T.pk && TPK.includes(T.pk)) return T.pk;
  return ML(S.cfg.mode) === 'pvp' && TPK.includes(S.cfg.pack) ? S.cfg.pack : 'ao26';
}
const isAO = pk => pk !== 'prelim';
function flowHtml(pk) {
  const P = PACKS[pk],
    ao = isAO(pk);
  const box = (n, t, d, ch, cls) =>
    `<button class="fd-b ${cls || ''}" data-a="tut-go" data-v="${ch}"><span class="fd-n">${n}</span><span class="fd-t"><b>${t}</b><span>${d}</span></span></button>`;
  const dn = '<div class="fd-ar" aria-hidden="true">↓</div>';
  const pre = [
    box(
      '1',
      'Schlachtfeld aufbauen',
      pk === 'prelim'
        ? 'Roll-off um die Initiative · Karte per W6 · Crit Op per W3 · Ziel-Marker legen · Drop Zones'
        : 'Gelände nach einer der 6 Karten · Crit Op festlegen · Roll-off: der Gewinner bestimmt die Initiative · Drop Zones' +
            (P.cards ? ' · Re-roll-Karte für den Spieler ohne Initiative' : ''),
      8,
    ),
    box(
      '2',
      'Operatoren & Ausrüstung',
      'Verdeckt wählen · bis zu 4 Ausrüstungsoptionen · beide starten mit 2CP' + (ao ? ' · Tac Op verdeckt wählen' : ''),
      9,
    ),
    box('3', 'Aufstellen', 'Ausrüstung, dann je ein Drittel des Teams · alle mit Conceal', 10),
  ];
  if (P.scout) pre.push(box('4', 'Scouting', 'Equip, Ploy oder Reposition · der Sieger bestimmt die Initiative in TP 1', 10, 'fd-hl'));
  const ini = P.cards
    ? 'Roll-off in jedem TP, auch in TP 1 · Initiativkarten · bei Gleichstand gewinnt, wer gerade keine Initiative hat'
    : P.scout
      ? 'TP 1: der Scouting-Sieger entscheidet · ab TP 2 Roll-off'
      : 'Roll-off · bei Gleichstand entscheidet, wer zuletzt keine Initiative hatte';
  return `<div class="fd" role="img" aria-label="Spielablauf ${esc(P.n)}">
 <div class="fd-g fd-pre"><div class="fd-h">Vorbereitung</div>${pre.join(dn)}</div>${dn}
 <div class="fd-g fd-tp"><div class="fd-h">Turning Point <span class="fd-x">× 4</span></div>
  <div class="fd-ph fd-st"><div class="fd-phh">Strategy Phase</div>${box('A', 'Initiative', ini, 12, P.cards || P.scout ? 'fd-hl' : '')}${dn}${box('B', 'Ready', '+1CP für jeden, ab TP 2 erhält der Spieler ohne Initiative 2CP · alle Operatoren bereit', 13)}${dn}${box('C', 'Gambits', 'Abwechselnd Strategy Ploys oder passen' + (ao ? ' · TP 1: Primary Op verdeckt wählen' : '') + (P.scout ? ' · Scouting-Ploy für 0CP' : ''), 14, ao ? 'fd-hl' : '')}</div>${dn}
  <div class="fd-ph fd-ff"><div class="fd-phh">Firefight Phase</div>${box('D', 'Operatoren aktivieren', 'Abwechselnd je ein Operator: Order, Aktionen bis zur APL · ist man fertig, darf man counteracten', 15)}</div>${dn}
  ${box('E', 'Ende des TP', ao ? 'Crit Op, Tac Op und Kill Op werten · höchstens 6 VP je Op' : 'Crit Op und Kill Op werten', 21)}
  <div class="fd-loop">↺ zurück zur Strategy Phase, bis TP 4 gespielt ist</div></div>${dn}
 <div class="fd-g fd-end"><div class="fd-h">Schlachtende</div>${box('✓', 'Ergebnis', (ao ? 'Primary Op aufdecken: +½ ihrer VP, aufgerundet · ' : '') + 'Kill Op: +1 VP für den höheren Kill Grade · die meisten VP gewinnen', 22)}</div></div>
 <p class="hint">Farbig umrandet: Was in ${esc(P.n)} besonders ist. Antippen öffnet das passende Kapitel.</p>`;
}
const TUTF = {
  flow: pk => ({
    b: `<p>So läuft eine Partie mit <b>${esc(PACKS[pk].n)}</b> ab. Oben wählst du ein anderes Missionspaket, dann passt sich die Grafik an.</p>${flowHtml(pk)}`,
  }),
  mission: pk =>
    pk === 'prelim'
      ? {
          b: `<p>Die <b>Preliminary Ops</b> aus dem Core Book sind zum Einstieg gedacht. Es gibt nur zwei Ops:</p><ul><li><b>Crit Op</b>: Secure, Loot oder Transmission, der Spieler mit Initiative würfelt sie per W3 aus</li><li><b>Kill Op</b>: VP für ausgeschaltete Gegner, gestaffelt nach Kill Grade</li></ul><p>Tac Ops und Primary Op gibt es hier nicht. Im Turnier spielt ihr die <b>Approved Ops</b>.</p><p class="tt-tip">In der Aufstellung wählst du Missionspaket, Killzone und Karte.</p>`,
        }
      : {
          b: `<p>Im Turnier spielst du die <b>Approved Ops</b>, hier ${esc(PACKS[pk].n)}. Jede Partie hat drei Arten von Ops:</p><ul><li><b>Crit Op</b>: gemeinsam für beide, meist rund um Ziel-Marker</li><li><b>Tac Op</b>: jeder wählt geheim eine aus den Archetypen seines Teams</li><li><b>Kill Op</b>: VP für ausgeschaltete Gegner, gestaffelt nach Kill Grade</li></ul><p>Aus jeder Op erzielt man höchstens 6 VP. In TP 1 wählt jeder geheim eine davon als <b>Primary Op</b>. Am Ende bringt sie zusätzlich die Hälfte ihrer VP, aufgerundet.</p>${pk === 'ao24' ? '<p>Approved Ops 2024 hat zusätzlich einen <b>Scouting</b>-Schritt vor der Schlacht. Er bestimmt die Initiative in TP 1.</p>' : '<p>Ab Approved Ops 2025 gibt es kein Scouting mehr. Dafür würfelt ihr in jedem TP um die Initiative und könnt den Wurf mit <b>Initiativkarten</b> verändern.</p>'}<p class="tt-tip">In der Aufstellung wählst du Missionspaket, Crit Op, Killzone und Karte. Die Karte legt Gelände, Drop Zones und Ziel-Marker fest.</p>`,
        },
  setup: pk =>
    pk === 'prelim'
      ? {
          b: `<ol class="flow"><li>Gelände aufstellen und die Geländetypen festlegen</li><li><b>Roll-off</b>: Der Gewinner entscheidet, wer die Initiative hat</li><li>Der Spieler mit Initiative würfelt die Karte aus (W6: 1–3 Karte 1, 4–6 Karte 2) und die Crit Op (W3)</li><li>Ziel-Marker: Wer keine Initiative hat, legt einen auf die Mittellinie. Dann legt jeder einen in seine Hälfte, mit Initiative zuerst, bis 3" von der Mittellinie</li><li>Drop Zones wählen, mit Initiative zuerst</li></ol><p>Ein <b>Roll-off</b> heißt: Beide würfeln einen W6, der höhere Wurf gewinnt, bei Gleichstand wird neu gewürfelt.</p>`,
        }
      : {
          b: `<ol class="flow"><li>Gelände nach einer der 6 Karten aufstellen und die Geländetypen festlegen</li><li>Crit Op gemeinsam festlegen und ihre Ziel-Marker auf den Boden legen (außer in Bheta-Decima)</li><li><b>Roll-off</b>: Der Gewinner entscheidet, wer die Initiative hat. Wer sie hat, wählt eine Drop Zone, der andere bekommt die andere.</li></ol><p>Ein <b>Roll-off</b> heißt: Beide würfeln einen W6, der höhere Wurf gewinnt, bei Gleichstand wird neu gewürfelt.</p>${PACKS[pk].cards ? '<p>In ' + esc(PACKS[pk].n) + ' bekommt der Spieler ohne Initiative die Initiativkarte <b>Re-roll</b>. Mit Initiativkarten verändert man später die Würfe um die Initiative.</p>' : '<p>Wer hier die Initiative hat, stellt zuerst auf und handelt das Scouting zuerst ab. Initiativkarten gibt es in Approved Ops 2024 noch nicht.</p>'}<p>Liegt ein Ziel-Marker ganz im Gebiet eines Spielers, ist es dessen Marker. Der Marker auf der Mittellinie ist der zentrale.</p>`,
        },
  select: pk => ({
    h: isAO(pk) ? 'Operatoren, Ausrüstung und Tac Op' : 'Operatoren und Ausrüstung',
    b: `<ol class="flow"><li>Operatoren verdeckt nach den Auswahlregeln des Teams wählen, dann gleichzeitig aufdecken</li><li>Verdeckt bis zu 4 Ausrüstungsoptionen wählen, jede nur einmal, dann aufdecken</li>${isAO(pk) ? '<li>Verdeckt eine Tac Op aus einem Archetyp eures Teams wählen</li>' : ''}</ol><p>Jeder startet mit <b>2CP</b>.</p>${isAO(pk) ? '<p class="tt-tip">Der Tracker zeigt Tac Ops verdeckt an. Erst „Wählen / ansehen“ blendet sie für den jeweiligen Spieler ein.</p>' : ''}`,
  }),
  deploy: pk =>
    pk === 'ao24'
      ? {
          h: 'Aufstellen und Scouting',
          b: `<ol class="flow"><li>Ausrüstung, die vor der Schlacht aufgestellt wird, abwechselnd Stück für Stück platzieren</li><li>Abwechselnd je ein Drittel des Teams (aufgerundet) ganz in der eigenen Drop Zone aufstellen</li><li>Alle Operatoren beginnen mit der Order <b>Conceal</b></li></ol><p>Der Spieler mit Initiative beginnt jeweils.</p><h3>Scouting</h3><p>Danach wählt jeder verdeckt eine Option, beide decken gleichzeitig auf, und der Spieler mit Initiative handelt zuerst ab:</p><ul><li><b>Equip</b>: eine zusätzliche Ausrüstungsoption</li><li><b>Ploy</b>: in der ersten Strategy Phase einen Strategy Ploy für 0CP</li><li><b>Reposition</b>: freie Reposition für einen Operator ganz in der Drop Zone, er endet ganz innerhalb 3" davon</li></ul><p>Wer gewinnt, entscheidet in TP 1 über die Initiative: Equip schlägt Ploy, Ploy schlägt Reposition, Reposition schlägt Equip. Bei gleicher Wahl entscheidet, wer beim Aufbau nicht die Initiative hatte.</p><p class="tt-tip">Der Tracker ermittelt den Sieger und rechnet den Scouting-Ploy mit 0CP ab.</p>`,
        }
      : {
          b: `<ol class="flow"><li>Ausrüstung, die vor der Schlacht aufgestellt wird, abwechselnd Stück für Stück platzieren</li><li>Abwechselnd je ein Drittel des Teams (aufgerundet) ganz in der eigenen Drop Zone aufstellen</li><li>Alle Operatoren beginnen mit der Order <b>Conceal</b></li></ol><p>Der Spieler mit Initiative beginnt jeweils.${isAO(pk) ? ' Ein Scouting gibt es in ' + esc(PACKS[pk].n) + ' nicht mehr, danach beginnt direkt TP 1.' : ''}</p>`,
        },
  init: pk => {
    const P = PACKS[pk];
    let li;
    if (P.cards)
      li =
        '<li>In jedem TP, auch im ersten, gibt es einen Roll-off. Gleichstände werden nicht neu gewürfelt.</li><li>Danach spielen beide abwechselnd Initiativkarten oder passen, beginnend mit dem, der gerade verliert, bis beide nacheinander passen. <b>Re-roll</b> würfelt neu, <b>±1</b>, <b>±2</b> und <b>±3</b> verändern das Ergebnis.</li><li>Bei Gleichstand gewinnt, wer gerade nicht die Initiative hat. Der Gewinner entscheidet, wer sie nimmt.</li><li>Der Verlierer erhält eine Karte mit der Nummer des TP: in TP 1 ±1, in TP 2 ±2, in TP 3 ±3, in TP 4 keine.</li>';
    else if (P.scout)
      li =
        '<li>In TP 1 entscheidet der Sieger des Scoutings, wer die Initiative hat. Gewürfelt wird nicht.</li><li>Ab TP 2 gibt es einen Roll-off. Der Gewinner entscheidet, wer die Initiative nimmt.</li><li>Bei Gleichstand entscheidet, wer im letzten TP <b>nicht</b> die Initiative hatte.</li>';
    else
      li =
        '<li>In jedem TP gibt es einen Roll-off. Der Gewinner entscheidet, wer die Initiative nimmt.</li><li>Gleichstand in TP 1: Es entscheidet, wer beim Aufbau nicht die Initiative hatte.</li><li>Gleichstand ab TP 2: Es entscheidet, wer im letzten TP <b>nicht</b> die Initiative hatte.</li>';
    return {
      b: `<p>Wer die Initiative hat, aktiviert zuerst und entscheidet, in welcher Reihenfolge gleichzeitige Regeln abgehandelt werden. So läuft es in ${esc(P.n)}:</p><ul>${li}</ul><p class="tt-tip">Im Schritt „Initiative“ tippst du an, wer gewonnen hat, oder „Gleichstand“. Den Rest rechnet der Tracker.</p>`,
    };
  },
  gambit: pk => ({
    b: `<p>Beginnend mit dem Spieler mit Initiative setzt jeder abwechselnd einen <b>Strategic Gambit</b> ein oder passt. Die meisten Gambits sind Strategy Ploys. Der Schritt endet, wenn beide direkt nacheinander passen.</p><p>Jeder Gambit darf nur einmal pro TP eingesetzt werden. Die Wirkung eines Strategy Ploys hält normalerweise bis zum Ende des TP.</p>${isAO(pk) ? '<p>In TP 1 wählt jeder dabei verdeckt seine <b>Primary Op</b>: Crit Op, Kill Op oder Tac Op.</p>' : ''}${pk === 'ao24' ? '<p>Wer beim Scouting <b>Ploy</b> gewählt hat, setzt in der ersten Strategy Phase einen Strategy Ploy für 0CP ein.</p>' : ''}<p class="tt-tip">Im Gambit-Schritt und im Ploys-Tab kannst du die Regeln jedes Strategy Ploys aufklappen oder über ⓘ lesen. Aktive Ploys erscheinen beim Würfeln als Hinweis.</p>`,
  }),
  endtp: pk => ({
    b: `<p>Am Ende jedes TP prüft ihr die Wertung. Viele Ops bringen erst ab dem Ende von TP 2 Punkte. Was genau zählt, steht bei der Crit Op${isAO(pk) ? ' und bei jeder Tac Op' : ''}.</p><ul><li>Crit Op werten</li>${isAO(pk) ? '<li>Tac Op aufdecken, sobald ihre Bedingung erfüllt ist, und werten</li>' : ''}<li>Kill Grade prüfen: Jeder neue Grade bringt 1 VP</li></ul>${isAO(pk) ? '<p>Aus jeder Op erzielt man höchstens 6 VP.</p>' : ''}<p class="tt-tip">Im Schritt „Ende von TP“ trägst du die VP ein. Die Wertung zeigt alle Ops und die Kill-Grade-Tabelle.</p>`,
  }),
  end: pk => ({
    b: `<p>Nach dem vierten TP endet die Schlacht. Hat ein Spieler keine Operatoren mehr, spielt der andere die restlichen TPs allein zu Ende.</p><ol class="flow"><li>Letzte Wertung der Ops</li>${isAO(pk) ? '<li>Primary Ops gleichzeitig aufdecken: Sie bringen die Hälfte ihrer VP noch einmal, aufgerundet</li>' : ''}<li>Kill Op: Wer den höheren Kill Grade hat, erhält 1 VP zusätzlich</li><li>Wer die meisten VP hat, gewinnt. Gleichstand ist ein Unentschieden</li></ol><p class="tt-tip">Der Tracker rechnet ${isAO(pk) ? 'den Bonus der Primary Op und ' : ''}die Kill Op selbst aus und zeigt das Endergebnis.</p>`,
  }),
};
const TUTXF = {
  'pre-select': () =>
    PK().tac
      ? null
      : 'Jetzt wird geheim gewählt: welche Operatoren mitspielen und welche Ausrüstung. Erst danach wird gemeinsam aufgedeckt.',
  init: () =>
    PK().cards
      ? 'In jedem TP wird um die Initiative gewürfelt, danach dürfen Initiativkarten den Wurf verändern. Der Spieler ohne Initiative erhält ab TP 2 mehr CP.'
      : PK().scout && g() && g().tp === 1
        ? 'In TP 1 entscheidet der Sieger des Scoutings über die Initiative.'
        : null,
  end: () => (PK().prim ? null : 'Die Schlacht ist vorbei. Die Kill Op bringt dem höheren Kill Grade noch 1 VP, dann zählt die Summe.'),
};

function renderTut() {
  const T = tutS(),
    md = tutMd(),
    L = tutList(md),
    i = Math.max(0, Math.min(L.length - 1, T.i | 0)),
    c = L[i];
  const pk = tpk();
  const cF = x => (md === 'pvp' && x.f && TUTF[x.f] ? TUTF[x.f](pk) : null);
  const F = cF(c);
  const cH = (F && F.h) || c.h,
    cB = c.fb ? c.fb() : F ? F.b : c.b;
  const tH = x => {
    const f = cF(x);
    return (f && f.h) || x.h;
  };
  const secs = [...new Set(L.map(x => x.s))],
    si = secs.indexOf(c.s);
  const pct = Math.round(((i + 1) / L.length) * 100),
    sv = md === 'pvp' ? pk : md;
  $('tut').innerHTML =
    `<div class="tt-top"><span class="ph">Tutorial · Teil ${si + 1} von ${secs.length}: ${esc(c.s)}</span><span class="sm mut">${i + 1} / ${L.length}</span></div>
 <label class="f tt-pk">Spielart für das Tutorial<select data-tut="pk">${TUTSEL.map(([gl, o]) => `<optgroup label="${esc(gl)}">${o.map(([k, n]) => `<option value="${k}" ${k === sv ? 'selected' : ''}>${esc(n)}</option>`).join('')}</optgroup>`).join('')}</select></label>
 <div class="tt-bar" role="progressbar" aria-valuemin="1" aria-valuemax="${L.length}" aria-valuenow="${i + 1}"><i style="width:${pct}%"></i></div>
 <h2>${esc(cH)}</h2><div class="txt tt-body">${cB}</div>
 ${c.a && c.a.length ? `<div class="row" style="margin:12px 0">${c.a.map(([l, k, v]) => (k === 'tab' ? `<button data-tab="${v}">${esc(l)} →</button>` : `<button data-a="tut-${k}" data-v="${v}">${esc(l)} →</button>`)).join('')}</div>` : ''}
 ${i === L.length - 1 ? `<label class="ckl" style="margin:10px 0"><input type="checkbox" data-tut="ex" ${T.ex ? 'checked' : ''}> Erklärungen im Spiel einblenden</label>` : ''}
 <div class="row tt-nav"><button data-a="tut-go" data-v="${i - 1}" ${i ? '' : 'disabled'}>← Zurück</button>${i < L.length - 1 ? `<button class="pri" data-a="tut-go" data-v="${i + 1}">Weiter →</button>` : `<button class="pri" data-a="tut-setup">Zur Aufstellung</button>`}<span class="sp"></span>
 <label class="f" style="min-width:220px">Kapitel<select data-tut="ch">${secs.map(sx => `<optgroup label="${esc(sx)}">${L.map((x, j) => (x.s === sx ? `<option value="${j}" ${j === i ? 'selected' : ''}>${j + 1}. ${esc(tH(x))}</option>` : '')).join('')}</optgroup>`).join('')}</select></label></div>
 <p class="hint">Regeln in eigenen Worten, Stand Kill Team 2024 mit den Updates bis Dezember 2026. Verbindlich sind die offiziellen Regeln von Games Workshop: ${xlnk(GWDL, 'Downloads auf Warhammer Community')}. Schneller Volltext: ${lnk('the-rules/core-rules', 'Core Rules auf Wahapedia')}${md === 'pve' ? ' · ' + lnk('the-rules/the-missions', 'Joint Ops im Core Book') : ''}${md === 'njo' || md === 'nvs' ? ' · ' + nLink('', 'Nemesis Operatives auf Wahapedia') + ' · ' + xlnk(NAMBPDF, 'Ambull-Paket (PDF)') + ' · ' + xlnk(NARCPDF, 'Archivist-Paket (PDF)') : ''}. Bei Abweichungen gilt die offizielle Fassung.</p>
 <div class="row"><button data-a="tut-close">Tutorial schließen</button><button data-ex="open" class="pri">▶ Beispielspiel ansehen</button></div>`;
}
function tutBox(step) {
  const T = tutS();
  if (!T.ex) return '';
  const md = TUTM[S.cfg.mode] ? S.cfg.mode : 'pvp';
  let x, j, lab;
  if (md !== 'pvp') {
    const e = TUTXM[md][step];
    if (!e) return '';
    x = e[0];
    j = tutIdx(e[1], md);
    lab = tutList(md)[j].h;
  } else {
    if (!TUTX[step]) return '';
    const r = TUTX[step];
    x = (TUTXF[step] && TUTXF[step]()) || r[0];
    j = r[1];
    lab = (TUT[j].f && TUTF[TUT[j].f] && TUTF[TUT[j].f](TPK.includes(S.cfg.pack) ? S.cfg.pack : 'ao26').h) || TUT[j].h;
  }
  return `<div class="box tt-ex"><h3>Für Einsteiger</h3><p class="sm">${esc(x)}</p><div class="row"><button class="mini" data-a="tut-open" data-v="${j}">Kapitel „${esc(lab)}“ lesen</button><button class="mini" data-a="tut-exoff">Erklärungen ausblenden</button></div></div>`;
}
function tutDemo(k) {
  const d = D();
  d.as = 0;
  d.ds = 1;
  d.aop = '';
  d.dop = '';
  d.cond = Object.assign(defD().cond, {});
  if (k === 'shoot') {
    d.mode = 'shoot';
    d.aw = { n: 'Bolter (Beispiel)', atk: 4, hit: 3, nd: 3, cd: 4, r: {} };
    d.sv = 3;
    d.dW = 12;
    d.cond.cover = 'light';
  } else {
    d.mode = 'fight';
    d.aw = { n: 'Kettenschwert (Beispiel)', atk: 5, hit: 3, nd: 4, cd: 5, r: {} };
    d.dw = { n: 'Kampfmesser (Beispiel)', atk: 4, hit: 4, nd: 3, cd: 4, r: {} };
    d.aW = 12;
    d.dW = 10;
  }
  diceRoll();
  S.tab = 'dice';
}
function freeP(s, x) {
  const G = g();
  return abHL(s, x) || !!(G && x && x.t === 'S' && G.tp === 1 && G.step === 'gambit' && G.freeP && G.freeP[s]);
}
function ployBtns(s, type) {
  const G = g();
  if (s == 1 && pve()) return '';
  const p = S.cfg.p[s];
  const list = p.ploys.filter(x => x.t === type);
  const cr = type === 'F' ? [{ id: 'cr', n: 'Command Re-roll', c: 1, t: 'F' }] : [];
  const all = cr.concat(list);
  if (!all.length)
    return `<p class="hint">${esc(pname(s))}: keine ${type === 'S' ? 'Strategy' : 'Firefight'} Ploys eingetragen (in der Aufstellung ergänzen).</p>`;
  return `<div style="margin:6px 0"><b style="color:${col(s)}">${esc(pname(s))}</b> <span class="sm mut">${G.cp[s]}CP</span><div class="acts" style="margin-top:4px">${all
    .map(x => {
      const used = G.used[s][x.id] && x.id !== 'cr';
      const lk = type === 'S' && G.tp === 1 && (plx(s, x.n) || {}).no1;
      return `<span class="pw"><button data-a="ploy" data-s="${s}" data-id="${esc(x.id)}" title="${esc(lk ? 'In TP 1 nicht einsetzbar' : x.id === 'cr' ? 'Einen Angriffs- oder Verteidigungswürfel neu würfeln' : plk(s, x))}" class="${used ? 'done' : ''}" ${used || lk || G.cp[s] < (freeP(s, x) ? 0 : +x.c) ? 'disabled' : ''}>${esc(x.n)}<i>${freeP(s, x) ? '0CP' : +x.c + 'CP'}${x.id === 'cr' && G.used[s].cr ? ' ·' + G.used[s].cr + '×' : ''}</i></button>${ib(x.id === 'cr' ? 'cr' : 'p|' + s + '|' + x.n, x.n + ' erklären')}</span>`;
    })
    .join('')}</div></div>`;
}

function fireHtml() {
  const G = g();
  const m = fireMode();
  const t = curSide();
  let h = abPendHtml();
  if (m === 'done')
    return (
      `<p><b>Alle Operatoren sind aktiviert.</b> Der Firefight ist vorbei.</p>` +
      ck(['Laufende Guard-Effekte prüfen', 'Zum Ende des TP weitergehen und werten']) +
      hpQuick()
    );
  if (m === 'pick') {
    const npo = t == 1 && pve();
    h += `<p><b style="color:${col(t)}">${esc(pname(t))}</b> ist dran: einen bereiten Operator aktivieren.</p>`;
    if (npo)
      h += `<div class="box"><h3>Welcher NPO?</h3><ol class="flow"><li>Einer, der laut Verhalten kämpfen oder schießen kann und am bedrohlichsten ist</li><li>Einer, der nicht in Deckung vor einem Spieler-Operator ist</li><li>Einer, der näher an einem Spieler-Operator ist</li></ol><p class="hint">Im Zweifel: was für die Spieler am schlechtesten ist, sonst zufällig.</p></div>`;
    h += `<div class="olist">${ready(t)
      .map(
        o =>
          `<button style="--c:${col(t)}" data-a="act" data-s="${t}" data-id="${o.id}"><span>${esc(o.name)}</span><span class="sm mut">${o.w}/${o.mw} W · APL ${o.apl}${o.beh ? ' · ' + behOf(o.beh).n : ''}</span></button>`,
      )
      .join('')}</div>`;
    h += `<p class="hint">Noch bereit: ${esc(pname(0))} ${ready(0).length}, ${esc(pname(1))} ${ready(1).length}.</p>`;
    return h + hpQuick();
  }
  if (m === 'ca' && !G.act) {
    const ok = caOK(t);
    if (t == 1 && pve())
      h +=
        '<p class="hint">NPOs counteracten nach ihrem Verhalten: Ein abgehandeltes NPO mit Engage-Order führt die erste passende 1AP-Aktion aus. Geht keine, passt es.</p>';
    h += `<p><b style="color:${col(t)}">${esc(pname(t))}</b> hat keine bereiten Operatoren mehr, der Gegner schon. <b>Counteract:</b> ein abgehandelter Operator mit Engage-Order darf eine 1AP-Aktion gratis ausführen (nicht Guard, max. 2" Bewegung, einmal pro TP je Operator).</p>`;
    h += ok.length
      ? `<div class="olist">${ok.map(o => `<button style="--c:${col(t)}" data-a="ca" data-s="${t}" data-id="${o.id}"><span>${esc(o.name)}</span><span class="sm mut">Counteract</span></button>`).join('')}</div>`
      : `<p class="hint">Kein Operator kann counteracten.</p>`;
    if (astartes(t)) h += `<p class="hint"><b>Astartes:</b> Deine Operatoren dürfen unabhängig von ihrer Order counteracten.</p>`;
    return h + `<div class="row" style="margin-top:8px"><button data-a="passca">Passen</button></div>` + hpQuick();
  }
  // active
  const a = G.act,
    o = G.ops[a.s].find(x => x.id == a.id),
    npo = !!o.beh,
    ap = actAP(),
    apl = a.ca ? 1 : npo ? o.apl : frApl(a, o);
  const inj = o.w < o.mw / 2;
  h += `<div class="box" style="border-color:${col(a.s)}"><div class="row" style="justify-content:space-between"><h3 style="color:${col(a.s)}">${esc(o.name)}${a.ca ? ' · Counteract' : ''}</h3><span class="chip">${o.w}/${o.mw} W${inj ? ' · verletzt' : ''}</span></div>`;
  if (inj) h += `<p class="hint"><span class="wtag">Verletzt</span> −2" Move, Hit-Wert der Waffen um 1 schlechter.</p>`;
  if (!a.ca && frOn() && o.tok && o.tok.poison)
    h += `<p class="hint"><span class="wtag">Poison</span> 1 Schaden beim Aktivieren wurde automatisch abgezogen.</p>`;
  if (!a.ca && frOn() && o.tok && o.tok.blaze)
    h += `<div class="row" style="margin:6px 0"><span class="wtag">Blaze</span>${a.blz ? `<span class="sm">W3 = ${a.blz} Schaden abgezogen</span>` : `<span class="sm">W3 Schaden bei Aktivierung</span><button data-a="blaze" style="min-height:34px;padding:2px 10px">W3 würfeln</button>`}</div>`;
  if (!npo) h += frBlazeHtml(a, o);
  if (!a.ca)
    h += `<p class="sm" style="margin:8px 0 4px">1. Order wählen (gilt bis zur nächsten Aktivierung)</p><div class="seg"><button data-a="order" data-v="E" class="${o.order === 'E' ? 'on' : ''}">Engage</button><button data-a="order" data-v="C" class="${o.order === 'C' ? 'on' : ''}">Conceal</button></div><p class="hint">${o.order === 'E' ? 'Engage: alle Aktionen erlaubt, kann counteracten.' : 'Conceal: kein Shoot, kein Charge, kein Counteract. In Deckung kein gültiges Ziel.'}</p>`;
  if (npo && !a.ca) {
    const B = behOf(o.beh);
    h += `<p class="sm"><b>${B.n}:</b> ${esc(B.ord)}</p><p class="sm" style="margin:4px 0">Führe die erste Aktion aus, die möglich ist:</p><ol class="flow">${B.acts.map(x => `<li>${esc(x)}</li>`).join('')}</ol><p class="hint">${esc(B.tgt)} Kann es nichts tun, ist es abgehandelt.</p>`;
  }
  h += `<p class="sm" style="margin:10px 0 0">${a.ca ? 'Gratis-Aktion (1AP)' : '2. Aktionen (APL ' + apl + ')'}</p><div class="apbar">${Array.from({ length: apl }, (_, i) => `<span class="${i < ap ? 'u' : ''}"></span>`).join('')}</div>`;
  h += `<div class="acts">${actList()
    .map(([k, n, c0]) => {
      const c = npo ? c0 : frCost(a, o, k, c0);
      const done = a.acts.some(x => x[0] === k) && !(!npo && frTwice(a, k));
      const blocked = (o.order === 'C' && (k === 'sht' || k === 'chg')) || (a.ca && (k === 'guard' || c > 1));
      const dis = done || blocked || ap + c > apl;
      return `<button data-a="do" data-k="${k}" data-c="${c}" class="${done ? 'done' : ''}" ${dis ? 'disabled' : ''}>${esc(n)}<i>${c}AP</i></button>`;
    })
    .join('')}<button data-a="do" data-k="free" data-c="0">Gratis-Aktion<i>0AP</i></button></div>`;
  h += `<p class="hint">Keine Aktion zweimal pro Aktivierung. Reposition, Charge, Shoot und Pick Up gehen nicht in gegnerischer Kontrollreichweite (1"). Fall Back nur, wenn ein Gegner dort ist.</p>`;
  if (!npo) h += frActHtml(a, o);
  if (a.acts.length)
    h += `<p class="sm">Ausgeführt: ${a.acts.map(x => esc(x[2])).join(' → ')} <button data-a="undoact" style="min-height:32px;padding:0 8px;font-size:13px">letzte entfernen</button></p>`;
  h += `<div class="box" style="margin-bottom:0"><h3>Firefight Ploys</h3>${ployBtns(0, 'F') + stratRules(0, 'f', 'F') + (pve() ? '' : ployBtns(1, 'F') + stratRules(1, 'f', 'F'))}<p class="hint">Command Re-roll (1CP): nach dem Würfeln einen eigenen Angriffs- oder Verteidigungswürfel neu würfeln. Als einziger Ploy mehrmals pro TP erlaubt.</p></div>`;
  h += `<div class="row" style="margin-top:10px"><button class="pri" data-a="endact">${a.ca ? 'Counteract beenden' : 'Aktivierung beenden'}</button></div></div>`;
  return h + hpQuick();
}
function hpQuick() {
  const G = g();
  return `<details class="box" ${G.step === 'fire' ? 'open' : ''}><summary><b>Wunden eintragen</b></summary><div class="opgrid" style="margin-top:8px">${(G.ops[2] && G.ops[2].length ? [0, 1, 2] : [0, 1]).map(s => `<div>${s === 2 ? `<p class="sm" style="color:var(--tp);font-weight:600">${esc(pname(2))}</p>` : ''}${G.ops[s].map(o => opCard(s, o, true)).join('') || '<p class="hint">keine</p>'}</div>`).join('')}</div></details>`;
}
function opCard(s, o, mini) {
  const pct = Math.max(0, (o.w / o.mw) * 100);
  const inj = !o.inc && o.w < o.mw / 2;
  return `<div class="op ${o.inc ? 'dead' : o.st === 'X' ? 'x' : ''}" style="--c:${col(s)}"><div class="h"><b>${esc(o.name)}</b><span class="sm mut">${o.inc ? 'ausgeschaltet' : o.esc ? 'entkommen' : o.res ? 'in Reserve' : o.st === 'X' ? 'abgehandelt' : 'bereit'}${mini && o.tok && o.tok.poison ? ' · Poison' : ''}${mini && o.tok && o.tok.blaze ? ' · Blaze' : ''}</span></div><div class="wb"><i style="width:${pct}%"></i></div>
 <div class="ctl"><button data-a="w" data-s="${s}" data-id="${o.id}" data-d="-1" aria-label="1 Schaden">−1</button>${mini ? '' : `<button data-a="w" data-s="${s}" data-id="${o.id}" data-d="-3" aria-label="3 Schaden">−3</button>`}<span class="sm" style="min-width:52px;text-align:center"><b>${o.w}</b>/${o.mw} W</span><button data-a="w" data-s="${s}" data-id="${o.id}" data-d="1" aria-label="1 heilen">+1</button>${inj ? '<span class="wtag">verletzt</span>' : ''}${mini ? '' : `<span class="chip ord${o.order === 'E' ? 'E' : 'C'}">${o.order === 'E' ? 'Engage' : 'Conceal'}</span>${o.ca ? '<span class="chip">Counteract genutzt</span>' : ''}${o.beh ? `<span class="chip">${behOf(o.beh).n}</span>` : ''}<button data-a="ord" data-s="${s}" data-id="${o.id}">Order ↔</button><button data-a="st" data-s="${s}" data-id="${o.id}">${o.st === 'R' ? '→ abgehandelt' : '→ bereit'}</button><button data-a="kill" data-s="${s}" data-id="${o.id}">${o.inc ? 'Zurück' : 'Ausschalten'}</button>`}</div>${mini ? '' : opExtra(s, o)}</div>`;
}

function scoreEntry() {
  const G = g();
  const tp = G.tp - 1;
  const P = PK();
  if (pve()) return '';
  const row = s => `<tr><td><b style="color:${col(s)}">${esc(pname(s))}</b></td>
  <td>${vpCell(s, 'c', tp)}</td>${P.tac ? `<td>${vpCell(s, 't', tp)}${(G.tacRev[s] || G.over) && tacName(s) && findTac(tacName(s)) ? `<div>${ib(opKey(tacName(s)), tacName(s) + ' erklären')}</div>` : ''}</td>` : ''}<td>${grade(s)}<br><span class="sm mut">${kills(s)} Kills</span></td></tr>`;
  const cr = P.crit.find(c => c[0] === S.cfg.crit);
  return `<div class="box"><h3>VP in TP ${G.tp}</h3><table class="vp"><thead><tr><th></th><th>Crit Op${cr ? ib(opKey(cr[0]), cr[0] + ' erklären') : ''}</th>${P.tac ? '<th>Tac Op</th>' : ''}<th>Kill Grade${ib('g|kill', 'Kill Op erklären')}</th></tr></thead><tbody>${row(0)}${row(1)}</tbody></table>
 ${cr ? `<p class="hint"><b>${esc(cr[0])}</b>${ib(opKey(cr[0]), cr[0] + ' erklären')} ${esc(cr[1])}</p>` : ''}<p class="hint">Kill Op zählt automatisch über ausgeschaltete Operatoren.${P.prim ? ' Jede Op bringt höchstens 6 VP.' : ' Am Ende von TP 4 gibt es 1 VP für den höheren Kill Grade.'}</p></div>`;
}
function vpCell(s, k, tp) {
  const v = g().vp[k][s][tp];
  return `<span class="row" style="justify-content:center;gap:4px;flex-wrap:nowrap"><button data-a="vp" data-s="${s}" data-k="${k}" data-tp="${tp}" data-d="-1" aria-label="minus">−</button><b style="min-width:18px">${v}</b><button data-a="vp" data-s="${s}" data-k="${k}" data-tp="${tp}" data-d="1" aria-label="plus">+</button></span>`;
}
function endHtml() {
  const G = g();
  if (pve()) {
    const r = G.result;
    return `<p>${r === 'win' ? '<b>Mission erfüllt.</b>' : r === 'lose' ? '<b>Mission gescheitert.</b>' : 'Mission beendet.'} ${esc(MISSIONS[S.cfg.mission][2])}</p><p>Ausgeschaltete NPOs: ${kills(0)} von ${G.start[1]} · Eigene Verluste: ${kills(1)} von ${G.start[0]}</p>${vpTable()}<div class="row"><button data-a="newgame">Neues Spiel</button><button class="warn" data-a="resetall">Alles zurücksetzen</button></div>`;
  }
  const t0 = total(0),
    t1 = total(1);
  const w = t0 === t1 ? 'Unentschieden' : esc(pname(t0 > t1 ? 0 : 1)) + ' gewinnt';
  const pr = s => {
    const k = G.prim[s];
    const v = opVP(s);
    return k ? `${{ c: 'Crit Op', t: 'Tac Op', k: 'Kill Op' }[k]}: +${Math.ceil(v[k] / 2)} VP` : 'keine gewählt';
  };
  return `<h2 style="font-size:52px;color:${t0 === t1 ? 'var(--ink)' : col(t0 > t1 ? 0 : 1)}">${w}</h2><p style="font-family:var(--hd);font-size:30px;margin:4px 0 12px">${t0} : ${t1}</p>
 ${PK().prim ? `<div class="box"><h3>Primary Ops aufgedeckt</h3><p>${esc(pname(0))}: ${pr(0)}<br>${esc(pname(1))}: ${pr(1)}</p></div>` : ''}
 <p class="hint">Kill Op: +1 VP für den höheren Kill Grade ist eingerechnet.</p>${vpTable()}<div class="row"><button data-a="newgame">Neues Spiel</button><button data-a="rematch">Revanche (gleiche Aufstellung)</button><button class="warn" data-a="resetall">Alles zurücksetzen</button></div>`;
}
function vpTable() {
  const G = g();
  const P = PK();
  if (pve()) return '';
  const rows = s => {
    const v = opVP(s);
    return `<tr><td colspan="6"><b style="color:${col(s)}">${esc(pname(s))}</b></td></tr>
 <tr><td>Crit Op</td>${[0, 1, 2, 3].map(i => `<td>${G.vp.c[s][i]}</td>`).join('')}<td class="tot">${v.c}</td></tr>
 ${P.tac ? `<tr><td>Tac Op</td>${[0, 1, 2, 3].map(i => `<td>${G.vp.t[s][i]}</td>`).join('')}<td class="tot">${v.t}</td></tr>` : ''}
 <tr><td>Kill Op</td><td colspan="4" class="sm mut">Grade ${grade(s)} · ${kills(s)} von ${G.start[1 - s]} Gegnern</td><td class="tot">${v.k}</td></tr>
 ${G.over && P.prim && G.prim[s] ? `<tr><td>Primary-Bonus</td><td colspan="4"></td><td class="tot">+${Math.ceil(v[G.prim[s]] / 2)}</td></tr>` : ''}
 <tr><td><b>Gesamt</b></td><td colspan="4"></td><td class="tot" style="color:${col(s)}">${total(s)}</td></tr>`;
  };
  return `<table class="vp"><thead><tr><th>Op</th><th>TP1</th><th>TP2</th><th>TP3</th><th>TP4</th><th>Σ</th></tr></thead><tbody>${rows(0)}${rows(1)}</tbody></table>`;
}

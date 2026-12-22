/* nemesis/firefight: Nemesis firefight steps and mission box */
/* ---------- Firefight ---------- */
function nfireHtml() {
  const G = g();
  let h = nRotHtml();
  if (nAllGone())
    h += `<div class="box" style="border-color:var(--red)"><p><b>Keiner eurer Operatoren ist mehr in der Killzone.</b> Die Schlacht endet.</p><div class="row"><button class="pri" data-a="n:end">Schlacht beenden</button></div></div>`;
  if (G.act) return h + nActBox() + nMisBox() + hpQuick();
  if (G.cur && G.cur.w) return h + nDeckHtml(G.cur.w) + nMisBox() + hpQuick();
  const t = G.turn;
  if (t == null || nDone())
    return (
      h +
      `<p><b>Alle Operatoren sind aktiviert.</b> Der Firefight ist vorbei.</p>` +
      ck(['Laufende Guard-Effekte prüfen', 'Zum Ende des TP weitergehen und werten']) +
      nMisBox() +
      hpQuick()
    );
  const ty = nSlot(t);
  if (ty === 'deck') h += nDeckHtml('main');
  else if (ty === 'deck3') h += nDeckHtml('third');
  else if (ty === 'pick' && njo() && t === 1) {
    h +=
      `<p><b style="color:${col(1)}">Wachposten</b> sind dran: einen bereiten Wachposten-NPO aktivieren. Sie counteracten nicht.</p>` +
      nThreatBox() +
      `<div class="olist">${ready(1)
        .map(o => nOpBtn(1, o, 'act'))
        .join('')}</div>`;
  } else if (ty === 'pick') {
    const L = G.ops[t].filter(o => !gone(o) && (o.nem ? (o.na || 0) < 2 : o.st === 'R'));
    const oth = G.ops[t].some(o => !gone(o) && !o.nem && o.st === 'R');
    h += `<p><b style="color:${col(t)}">${esc(pname(t))}</b> ist dran: einen Operator aktivieren.</p><div class="olist">${L.map(o => {
      const lock = o.nem && (o.na || 0) >= 1 && oth;
      return lock
        ? `<button style="--c:${col(t)}" disabled><span>${esc(o.name)}</span><span class="sm mut">2. Aktivierung erst, wenn alle anderen abgehandelt sind</span></button>`
        : nOpBtn(t, o, 'act');
    }).join('')}</div>`;
    if (L.some(o => o.nem))
      h += `<p class="hint">${nvs() ? 'Der Nemesis muss zweimal pro TP aktivieren' : 'Euer Nemesis aktiviert zweimal pro TP'}, das zweite Mal erst, wenn alle anderen eigenen Operatoren abgehandelt sind. Zusammen höchstens 5AP und 12" Bewegung pro TP.</p>`;
    if (L.some(o => o.res)) h += `<p class="hint">Operatoren in Reserve aktivieren normal; ${esc(nResTxt())}</p>`;
  } else if (ty === 'ca') {
    const ok = caOK(t);
    h += `<p><b style="color:${col(t)}">${esc(pname(t))}</b> hat niemanden mehr bereit, die Gegenseite schon. <b>Counteract:</b> ein abgehandelter Operator mit Engage-Order führt eine 1AP-Aktion gratis aus (nicht Guard, max. 2" Bewegung, einmal pro TP).${njo() ? ' NPOs counteracten nicht.' : ''}</p><div class="olist">${ok.map(o => `<button style="--c:${col(t)}" data-a="ca" data-s="${t}" data-id="${o.id}"><span>${esc(o.name)}</span><span class="sm mut">Counteract</span></button>`).join('')}</div><div class="row" style="margin-top:8px"><button data-a="passca">Passen</button></div>`;
  }
  h += `<details class="sm" style="margin-top:8px"><summary>Sonderfall</summary><p class="hint">Hängt der Ablauf, könnt ihr den Firefight beenden. Alle verbleibenden Operatoren gelten dann als abgehandelt.</p><button class="warn" data-a="n:fend">Firefight beenden</button></details>`;
  return h + nMisBox() + hpQuick();
}
function nResTxt() {
  const id = g().nm;
  return (
    {
      jo2: 'flankierende Operatoren sind in TP 1 sofort abgehandelt, ab TP 2 kommen sie an der Flankenkante herein.',
      jo4: 'stellt sie ganz in der Offence-Drop-Zone auf.',
      no2: 'in TP 1 sind flankierende Operatoren abgehandelt, in TP 2 kommen sie an einer neutralen Kante herein.',
      no3: 'stellt sie ganz im eigenen Gebiet an einer Kante auf (NEMESIS an der eigenen Kante).',
      no4: 'an einer Kante im eigenen Gebiet aufstellen (zählt als Dash) oder abhandeln.',
    }[id] || 'stellt sie laut Mission auf.'
  );
}
function nRotHtml() {
  const G = g();
  if (!G.rot || G.step !== 'fire') return '';
  return `<p class="sm nrot">Reihenfolge: ${G.rot.map((sl, i) => `<span class="chip" style="${i === G.ri ? 'border-color:' + col(sl) + ';color:' + col(sl) + ';font-weight:600' : ''}">${esc(pname(sl))}</span>`).join(' → ')}</p>`;
}
const nAllGone = () => {
  const G = g();
  return ['jo3', 'amb1'].includes(G.nm) && G.ops[0].length && G.ops[0].every(gone);
};
function nActBox() {
  const G = g(),
    a = G.act,
    o = G.ops[a.s].find(x => x.id == a.id);
  if (!o) return '';
  const N = o.nem,
    npo = !!o.beh && a.ctrl == null && !(N && N.player),
    ap = actAP();
  const apl = a.ca ? 1 : a.apl != null ? a.apl : N && N.player ? Math.max(0, 5 - (o.apu || 0)) : o.beh || o.dc ? o.apl : frApl(a, o);
  const inj = o.w < o.mw / 2;
  const t = tplOf(a.s, o);
  let h = `<div class="box" style="border-color:${col(a.s)}"><div class="row" style="justify-content:space-between"><h3 style="color:${col(a.s)}">${esc(o.name)}${a.ca ? ' · Counteract' : ''}</h3><span class="chip">${o.w}/${o.mw} W${inj ? ' · verletzt' : ''}</span></div>`;
  if (a.ctrl != null)
    h += `<p class="sm"><b style="color:${col(a.ctrl)}">${esc(pname(a.ctrl))}</b> steuert ihn in dieser Aktivierung als eigenen Operator.</p>`;
  if (N)
    h += `<p class="sm"><span class="wtag">Nemesis</span> Control ${N.ctl} · Aktivierung ${(o.na || 0) + 1}/2${N.player ? ' · ' + (o.apu || 0) + ' von 5AP in diesem TP verbraucht' : ''} · ${N.core
      .map(k => {
        const c = NCORE.find(x => x[0] === k);
        return c ? c[1] + ib('nr|' + k, c[1] + ' erklären') : '';
      })
      .join(
        ' · ',
      )}</p><div class="row"><span class="sm">Bewegt in diesem TP:</span><button data-a="n:mv" data-d="-1" aria-label="weniger">−</button><b>${o.mv || 0}"</b><button data-a="n:mv" data-d="1" aria-label="mehr">+</button><span class="sm mut">von ${o.fix === 'archivist' && G.nm === 'arc1' && !N.player ? 9 : 12}"</span></div>`;
  if (inj)
    h += `<p class="hint"><span class="wtag">Verletzt</span> −2" Move, Hit der Waffen 1 schlechter${N && N.tr && (N.tr.includes('implacable') || N.alg === 'TYRANID') ? ' (Ausnahmen durch Eigenschaften beachten)' : ''}.</p>`;
  if (a.fx) h += `<p class="hint"><span class="wtag">Karte</span> ${esc(a.fx)}</p>`;
  if (G.nm === 'jo3' && a.s === 1 && o.setTP === G.tp)
    h += `<p class="hint"><span class="wtag">Ambush Advantage</span> In diesem TP aufgestellt: Accurate 1 beim Schießen und Kämpfen.</p>`;
  if (o.arc && N && N.player)
    h += `<p class="hint">Der Archivist muss sich entlang des Archivist-Pfads Richtung Tresor bewegen, alles andere entscheidet ihr.</p>`;
  if (!a.ca) {
    const noC = N && N.tower;
    h += `<p class="sm" style="margin:8px 0 4px">1. Order wählen</p><div class="seg"><button data-a="order" data-v="E" class="${o.order === 'E' ? 'on' : ''}">Engage</button><button data-a="order" data-v="C" class="${o.order === 'C' ? 'on' : ''}" ${noC ? 'disabled' : ''}>Conceal</button></div>${noC ? '<p class="hint">Towering Size: keine Conceal-Order.</p>' : ''}`;
  }
  if (npo && !a.ca) {
    const B = behOf(o.beh);
    h +=
      `<p class="sm"><b>${esc(B.n)}${ib('nr|beh-' + o.beh, B.n + ' erklären')}:</b> ${esc(B.ord)}</p><p class="sm" style="margin:4px 0">Führe die erste Aktion aus, die möglich ist:</p><ol class="flow">${B.acts.map(x => `<li>${esc(x)}</li>`).join('')}</ol><p class="hint">${esc(B.tgt)} Kann es nichts tun, ist es abgehandelt.${G.nm === 'jo4' ? ' Mission: Einen Ziel-Marker zu umkämpfen, den die NPOs nicht kontrollieren, hat hohe Priorität.' : G.nm === 'arc1' && o.fix === 'archivist' ? ' Mission: Näher an den Ziel-Marker zu kommen, hat hohe Priorität.' : ''}</p>` +
      nMTP();
  }
  if (t && ((t.ab && t.ab.length) || t.wp))
    h += `<details class="sm"><summary>Waffen und Regeln</summary>${wpTable(t)}${t.ab && t.ab.length ? `<ul class="rl">${t.ab.map(x => `<li><b>${esc(x[0])}:</b> ${esc(x[1])}</li>`).join('')}</ul>` : ''}</details>`;
  h += `<p class="sm" style="margin:10px 0 0">${a.ca ? 'Gratis-Aktion (1AP)' : '2. Aktionen (' + (N && N.player ? 'noch ' + apl + 'AP in diesem TP' : 'APL ' + apl) + ')'}</p><div class="apbar">${Array.from({ length: Math.max(1, apl) }, (_, i) => `<span class="${i < ap ? 'u' : ''}"></span>`).join('')}</div>`;
  h += `<div class="acts">${actList()
    .map(([k, n, c0]) => {
      const pl = !o.dc && !o.beh && !N,
        c = pl ? frCost(a, o, k, c0) : c0;
      const done =
        a.acts.some(x => x[0] === k) &&
        !(/^(sht|fgt)$/.test(k) && a.acts.filter(x => x[0] === k).length < nTwice(o, k)) &&
        !(pl && frTwice(a, k));
      const blocked = (o.order === 'C' && (k === 'sht' || k === 'chg')) || (a.ca && (k === 'guard' || c > 1)) || (k === 'mis' && N);
      const dis = done || blocked || ap + c > apl;
      return `<button data-a="do" data-k="${k}" data-c="${c}" class="${done ? 'done' : ''}" ${dis ? 'disabled' : ''}>${esc(n)}<i>${c}AP</i></button>`;
    })
    .join('')}<button data-a="do" data-k="free" data-c="0">Gratis-Aktion<i>0AP</i></button></div>`;
  const M = NMIS[G.nm];
  if (M.act && !N)
    h += `<p class="hint">Missionsaktion: ${M.act.map(x => `<b>${esc(x[0])}</b> (${x[1]})${ib('nm|' + G.nm, x[0] + ' erklären')}`).join(', ')}</p>`;
  h += `<p class="hint">Keine Aktion zweimal pro Aktivierung${o.dc && nTwice(o, 'sht') + nTwice(o, 'fgt') > 2 ? ' (Ausnahme laut Datenkarte)' : ''}. Reposition, Charge, Shoot und Pick Up gehen nicht in gegnerischer Kontrollreichweite.</p>`;
  if (!o.dc && !o.beh && !N) h += frActHtml(a, o);
  if (a.acts.length)
    h += `<p class="sm">Ausgeführt: ${a.acts.map(x => esc(x[2])).join(' → ')} <button data-a="undoact" style="min-height:32px;padding:0 8px;font-size:13px">letzte entfernen</button></p>`;
  const ps = [0, 1].filter(s => !(s === 1 && njo()));
  h += `<div class="box" style="margin-bottom:0"><h3>Firefight Ploys</h3>${ps.map(s => ployBtns(s, 'F') + stratRules(s, 'f', 'F')).join('')}<p class="hint">Command Re-roll (1CP): einen eigenen Angriffs- oder Verteidigungswürfel neu würfeln.</p></div>`;
  return (
    h +
    `<div class="row" style="margin-top:10px"><button class="pri" data-a="endact">${a.ca ? 'Counteract beenden' : 'Aktivierung beenden'}</button></div></div>`
  );
}
function nTwice(o, k) {
  if (!o.dc) {
    if (o.fix === 'ambull' && g().act && g().act.v3 && k === 'fgt') return 2;
    return 1;
  }
  const ab = (NPOD[o.dc][11] || []).map(x => x[0]);
  if (ab.some(x => /Astartes|Nobz/.test(x))) return 2;
  if (k === 'fgt' && ab.some(x => /Lychguard|Aberrant/.test(x))) return 2;
  if (k === 'sht' && ab.includes('Brôkhyr')) return 2;
  return 1;
}
/* ---------- Missionsbox ---------- */
function nStep3(s, k, d, lab, v) {
  return `<span class="row" style="gap:4px;flex-wrap:nowrap"><span class="sm">${lab}</span><button data-a="n:mvp" data-k="${k}" data-s="${s}" data-d="-1" aria-label="minus">−</button><b style="min-width:20px;text-align:center">${v}</b><button data-a="n:mvp" data-k="${k}" data-s="${s}" data-d="1" aria-label="plus">+</button></span>`;
}
function nMisBox() {
  const G = g(),
    id = G.nm,
    M = NMIS[id],
    V = G.mv;
  let h = `<div class="box"><h3>Mission: ${esc(M.n)}${ib('nm|' + id, M.n + ' erklären')}</h3>`;
  const vp0 = sum(G.nvp[0]);
  switch (id) {
    case 'jo1':
      h += `<p class="sm">Sabotage Nexus: <b>${vp0} VP</b> · in diesem TP ${V.sabTP}× · Sabotagepunkte: <b>${V.sabPts}</b></p><div class="row"><button data-a="n:sab1" ${G.tp === 1 ? 'disabled' : ''}>Sabotage Nexus ausgeführt (+1VP)</button><button data-a="n:sab0" aria-label="Sabotage zurücknehmen">−1</button></div><p class="hint">Nicht in TP 1. Beim dritten Mal pro TP gibt es automatisch einen Sabotagepunkt.</p>`;
      break;
    case 'jo2':
      h += `<p class="sm">${G.tp >= 4 ? 'Am Ende dieses TP dürft ihr die Schlacht beenden.' : 'Ab dem Ende von TP 4 dürft ihr die Schlacht beenden.'}${G.tp === 2 ? ' TP 2: Flankenkante wählen (Outflank).' : ''}</p>`;
      break;
    case 'jo3': {
      const e = G.ops[0].filter(o => o.esc).length;
      h += `<p class="sm">Fluchtkante: <b>${esc(V.edge || 'noch nicht bestimmt')}</b> · Entkommen: <b>${e}</b> von ${G.start[0]}</p>${V.extr ? '' : `<div class="row"><button data-a="n:extr" ${G.tp === 1 ? 'disabled' : ''}>Coordinate Extraction ausgeführt: Kante auswürfeln</button></div>`}<p class="hint">Entkommene Operatoren markiert ihr in der Operator-Karte.</p>`;
      break;
    }
    case 'jo4':
      h += `<p class="sm">Ihr seid <b>${V.role === 'off' ? 'Offence' : 'Defence'}</b>.</p><div class="row">${nStep3(0, 'mk0', 0, 'Marker A auf Position', V.mk[0])}${nStep3(0, 'mk1', 0, 'Marker B auf Position', V.mk[1])}</div><p class="hint">Am Ende jedes TP setzt die Offence einen Marker, den sie kontrolliert, eine Position weiter, die Defence einen zurück.</p>`;
      break;
    case 'amb1': {
      const e = G.ops[0].filter(o => o.esc).length;
      h +=
        `<p class="sm">Entfernte Ziel-Marker: <b>${V.elim}</b> von ${V.objN} · Entkommen: ${e} von ${G.start[0]}</p><div class="row"><button data-a="n:elim" ${G.tp === 1 ? 'disabled' : ''}>Eliminate Assets ausgeführt</button><button data-a="n:elim0" aria-label="zurücknehmen">−1</button></div>` +
        nIntrHtml();
      break;
    }
    case 'arc1':
      h += `<p class="sm">Der Archivist ist ${V.betr ? '<b>zum NPO geworden</b> und Feind aller.' : 'noch <b>euer Operator</b>.'}</p><label class="ckl"><input type="checkbox" data-nf="carry" ${V.carry ? 'checked' : ''}> Ein Spieler-Operator trägt den Ziel-Marker</label>`;
      break;
    case 'amb2':
      h +=
        `<div class="row">${[0, 1].map(s => `<button data-a="n:siph" data-s="${s}" ${G.tp === 1 || V.siph[s] >= 2 ? 'disabled' : ''}>${esc(pname(s))}: Siphon Power</button>`).join('')}</div><p class="sm">In diesem TP: ${esc(pname(0))} ${V.siph[0]}, ${esc(pname(1))} ${V.siph[1]} (höchstens 2VP pro TP).</p><div class="row">${[0, 1].map(s => `<button data-a="n:kill3" data-s="${s}" data-v="2">${esc(pname(s))} schaltet den Ambull aus (+2VP)</button>`).join('')}</div>` +
        nIntrHtml();
      break;
    case 'arc2':
      h += `<div class="row">${nStep3(0, 'neg', 0, esc(pname(0)) + ': Verhandlungspunkte', V.neg[0])}${nStep3(1, 'neg', 0, esc(pname(1)) + ': Verhandlungspunkte', V.neg[1])}</div><div class="row">${[0, 1].map(s => `<button data-a="n:kill3" data-s="${s}" data-v="1">${esc(pname(s))} schaltet den Archivist aus (+1VP)</button>`).join('')}</div>`;
      break;
    default:
      h += `<p class="sm">${esc(M.vic)}</p>`;
  }
  return h + '</div>';
}
function nIntrHtml() {
  const G = g(),
    D = G.dk.intr;
  if (!D) return '';
  const V = G.mv;
  return `<p class="sm">Intruder-Deck: noch ${D.pile.length} Karten${V.intr ? ` · zuletzt <b>${V.intr.c}</b>: ${esc(V.intr.t)}` : ''}</p><div class="row"><button data-a="n:intr" data-v="act" ${D.pile.length ? '' : 'disabled'}>Intruder-Karte nach Missionsaktion</button></div>`;
}
function nIntr(why, np) {
  const G = g(),
    D = G.dk.intr;
  if (!D || !D.pile.length) {
    if (!np) toast('Das Intruder-Deck ist leer.');
    return;
  }
  if (!np) push();
  const c = D.pile.shift();
  D.disc.push(c);
  const r = NINTR.find(x => c >= x[0] && c <= x[1]);
  let t = 'Keine Wirkung.';
  if (r[2] !== 'none') {
    const o = G.ops[2].find(x => x.res && (r[2] === 'ambup' ? x.fix === 'ambull' : x.fix === 'borewyrm'));
    if (o) {
      o.res = 0;
      o.st = 'R';
      o.order = 'C';
      t =
        o.name +
        ' erscheint, bereit mit Conceal-Order: ' +
        (why === 'act'
          ? 'in Kontrollreichweite des aktiven Operators.'
          : 'mit einem zufälligen Ziel-Marker in Kontrollreichweite, möglichst auch in Kontrollreichweite von Gegnern.');
    } else t = 'Niemand mehr in Reserve: keine Wirkung.';
  }
  G.mv.intr = { c, t };
  if (why === 'end') G.mv.intrTP = G.tp;
  log('Intruder-Karte ' + c + ': ' + t);
}

/* nemesis/ui: Nemesis operative card, ploys/rules tab, info pop-ups */
/* ---------- Operator-Karte ---------- */
function nOpExtra(s, o) {
  const G = g();
  if (!G || !G.nm) return '';
  let h = '';
  if (o.nem)
    h += `<div class="sm mut" style="margin-top:4px">Nemesis · Control ${o.nem.ctl} · Aktivierungen ${o.na || 0}/2${o.nem.player ? ' · ' + (o.apu || 0) + '/5AP' : ''}</div>`;
  const b = [];
  if (s === 0 && ['jo3', 'amb1'].includes(G.nm) && !o.inc)
    b.push(
      `<button data-a="n:esc" data-s="${s}" data-id="${o.id}" class="tk ${o.esc ? 'on' : ''}">${o.esc ? 'Entkommen ✓' : 'Entkommen'}</button>`,
    );
  if (s !== 2 && !o.inc && ['jo2', 'jo4', 'no2', 'no3', 'no4'].includes(G.nm))
    b.push(
      `<button data-a="n:res2" data-s="${s}" data-id="${o.id}" class="tk ${o.res ? 'on' : ''}">${o.res ? 'Reserve ✓' : 'Reserve'}</button>`,
    );
  if (s === 2 && o.res) b.push(`<button data-a="n:dep" data-s="2" data-id="${o.id}" class="tk">Aufstellen</button>`);
  if (b.length) h += `<div class="ctl" style="margin-top:4px">${b.join('')}</div>`;
  return h;
}
/* ---------- Ploys- und Regeln-Tab ---------- */
function nDCTable(keys) {
  return `<table class="vp"><thead><tr><th>NPO</th><th>APL</th><th>Move</th><th>Save</th><th>W</th><th>Punkte</th><th>Verhalten</th></tr></thead><tbody>${keys
    .map(k => {
      const d = NPOD[k];
      return `<tr><td>${esc(d[1])}${ib('nd|' + k, d[1] + ' erklären')}</td><td>${d[2]}</td><td>${d[3]}"</td><td>${d[4]}+</td><td>${d[5]}</td><td>${fpt(d[6])}</td><td>${esc(behOf(d[7]).n)}${d[8] ? ' / ' + esc(behOf(d[8][0]).n) : ''}</td></tr>`;
    })
    .join('')}</tbody></table>`;
}
function nPloyExtra() {
  const C = nC(),
    G = g();
  let h = '';
  if (njo())
    h += `<div class="pbox" style="--c:var(--npo)"><h3 style="font-size:24px">NPO-Datenkarten: ${esc(NALG[C.nalg][0])}</h3>${nDCTable(Object.keys(NPOD).filter(k => NPOD[k][0] === C.nalg))}<p class="hint">Waffen, Optionen und Regeln über ⓘ. Volltext: ${nLink('NPO-Datacards', 'NPO Datacards auf Wahapedia')}</p></div>`;
  const ns = G ? G.ops.flat().filter(o => o.nem) : [];
  if (ns.length)
    h += `<div class="pbox" style="--c:var(--tp)"><h3 style="font-size:24px">Nemesis-Datenkarten</h3>${ns
      .map(
        o =>
          `<h3 style="font-size:18px">${esc(o.name)}</h3><p class="sm">Control ${o.nem.ctl} · Move ${o.tpx.mv}" · Save ${o.tpx.sv}+ · ${o.mw} Wunden${o.beh ? ' · ' + esc(behOf(o.beh).n) : ''}</p>${wpTable(o.tpx)}<ul class="rl sm">${(o.tpx.ab || []).map(x => `<li><b>${esc(x[0])}:</b> ${esc(x[1])}</li>`).join('')}${o.nem.core
            .map(k => {
              const c = NCORE.find(x => x[0] === k);
              return `<li><b>${esc(c[1])}:</b> ${esc(c[2])}</li>`;
            })
            .join('')}</ul>`,
      )
      .join('')}</div>`;
  return h;
}
function nRulesHtml() {
  const id = nmId(),
    M = NMIS[id];
  return `<h3>Nemesis Dossier (Kill Team: Nemesis Operatives, Mai 2026)</h3><p class="sm">${nLink('', 'Nemesis Operatives auf Wahapedia')} · ${xlnk(NAMBPDF, 'Ambull-Missionspaket (PDF)')} · ${xlnk(NARCPDF, 'Archivist-Missionspaket (PDF)')}</p>
 <h3>NEMESIS-Operatoren</h3><ul>${NCORE.map(c => `<li><b>${esc(c[1])}:</b> ${esc(c[2])}</li>`).join('')}<li><b>Control:</b> Ersetzt die APL überall außer beim Ausgeben von AP, etwa beim Kontrollieren von Markern.</li><li><b>Aktivierung:</b> zweimal pro TP. Als Spieler-Operator erst das zweite Mal, wenn alle anderen eigenen Operatoren abgehandelt sind; zusammen höchstens 5AP und 12" Bewegung pro TP. Als NPO über die Aktivierungskarten.</li></ul>
 ${
   njo()
     ? `<h3>NPOs (Joint Ops)</h3><ul><li>Initiative: In TP 1 habt ihr sie, danach Roll-off; gewinnen die NPOs, nehmen sie sie immer.</li><li>NPOs erhalten keine CP und setzen nur die Gambits ihrer Mission ein.</li><li>Ist das NPO-Team dran, wird eine Aktivierungskarte gezogen, auch wenn alle NPOs abgehandelt sind. NPOs counteracten nicht.</li><li>Verhalten: Jedes NPO führt die erste mögliche Aktion seines Verhaltens aus; geht keine, ist es abgehandelt.</li>${Object.entries(
         BEHN,
       )
         .filter(([k]) => k !== 'ARC')
         .map(([k, B]) => `<li><b>${esc(B.n)}:</b> ${esc(B.ord)} ${esc(B.acts.join(' → '))}</li>`)
         .join(
           '',
         )}<li><b>Bedrohungsprinzip:</b> Entscheidungen für NPOs trefft ihr so, wie es für euch am schlechtesten ist, sonst zufällig.</li></ul>`
     : ''
 }
 <h3>Mission ${esc(M.nr)}: ${esc(M.n)}</h3><ul>${(M.rules || []).map(x => `<li><b>${esc(x[0])}:</b> ${esc(x[1])}</li>`).join('')}${(M.act || []).map(x => `<li><b>${esc(x[0])} (${x[1]}):</b> ${esc(x[2])}</li>`).join('')}<li><b>Sieg:</b> ${esc(M.vic)}</li></ul>`;
}
/* ---------- Info-Fenster ---------- */
function nInfo(r) {
  const ty = r[0],
    k = r[1];
  if (ty === 'nm') {
    const M = NMIS[k];
    if (!M) return null;
    return {
      t: M.n,
      s: esc(M.pk + ' · Mission ' + M.nr),
      h: `<p>${esc(M.sum)}</p>${(M.setup || []).length ? `<h3>Aufstellen</h3><ul>${M.setup.map(x => `<li>${esc(x)}</li>`).join('')}</ul>` : ''}${(M.rules || []).length ? `<h3>Missionsregeln</h3><ul>${M.rules.map(x => `<li><b>${esc(x[0])}:</b> ${esc(x[1])}</li>`).join('')}</ul>` : ''}${M.gam ? `<h3>NPO-Gambit</h3><p>${esc(M.gam[1])}</p>` : ''}${(M.act || []).length ? `<h3>Missionsaktion</h3>${M.act.map(x => `<p><b>${esc(x[0])} (${x[1]}):</b> ${esc(x[2])}</p>`).join('')}` : ''}${NDECK[k] ? `<h3>NPO-Aktivierungskarten</h3><ul>${NDECK[k].map(rw => `<li><b>${rw[0] === rw[1] ? rw[0] : rw[0] + '–' + rw[1]}:</b> ${esc(nCtxt({ ty: rw[2], v: rw[3] }))}</li>`).join('')}</ul>` : ''}<h3>Sieg</h3><p>${esc(M.vic)}</p><p class="hint isrc">${nLink(M.a, 'Volltext auf Wahapedia')}${M.pdf ? ' · ' + xlnk(M.pdf, 'Offizielles Missionspaket (PDF)') : ''}</p>`,
    };
  }
  if (ty === 'nd') {
    const d = NPOD[k] || null,
      f = NFIX[k];
    if (f)
      return {
        t: f.n,
        s: 'NPO-Datenkarte',
        h: wpTable({ wp: f.wp }) + `<ul>${f.ab.map(x => `<li><b>${esc(x[0])}:</b> ${esc(x[1])}</li>`).join('')}</ul>`,
      };
    if (!d) return null;
    return {
      t: d[1],
      s: esc(NALG[d[0]][0] + ' · NPO-Datenkarte'),
      h: `<p>APL ${d[2]} · Move ${d[3]}" · Save ${d[4]}+ · ${d[5]} Wunden · ${fpt(d[6])} Punkte · Base ${esc(d[12])}</p><p><b>Verhalten:</b> ${esc(behOf(d[7]).n)}${d[8] ? ', ' + esc(behOf(d[8][0]).n) + ' ' + esc(d[8][1]) : ''}</p>${wpTable({ wp: d[9] })}${d[10] ? `<p><b>Waffenoptionen:</b> ${esc(d[10])}</p>` : ''}${d[11].length ? `<ul>${d[11].map(x => `<li><b>${esc(x[0])}:</b> ${esc(x[1])}</li>`).join('')}</ul>` : ''}<p class="hint isrc">${nLink(d[1].replace(/[’ ]/g, '-'), 'Volltext auf Wahapedia')}</p>`,
    };
  }
  if (ty === 'nr') {
    if (k === 'nemesis')
      return {
        t: 'NEMESIS-Operatoren',
        s: 'Nemesis Dossier',
        h: `<p>Ein NEMESIS ist ein besonders großer, starker Operator, etwa ein Dreadnought oder ein Monster. Ihr baut ihn mit dem Nemesis Custom Builder: Fraktion, Größe, Verhalten (nur als NPO), Waffen, Eigenschaften, Name.</p><table class="vp"><thead><tr><th>Größe</th><th>Control</th><th>Move</th><th>Save</th><th>W</th><th>Waffen</th></tr></thead><tbody>${Object.values(
          NSZ,
        )
          .map(z => `<tr><td>${z.n}</td><td>${z.ctl}</td><td>${z.mv}"</td><td>${z.sv}+</td><td>${z.w}</td><td>${z.ws}</td></tr>`)
          .join(
            '',
          )}</tbody></table><p><b>Control</b> ersetzt die APL überall außer beim Ausgeben von AP. Jede ungenutzte Waffen-Auswahl bringt eine zusätzliche Nemesis-Eigenschaft.</p><ul>${NCORE.map(c => `<li><b>${esc(c[1])}:</b> ${esc(c[2])}</li>`).join('')}</ul><p class="hint isrc">${nLink('Nemesis-Custom-Builder', 'Volltext auf Wahapedia')}</p>`,
      };
    if (k === 'threat')
      return {
        t: 'Bedrohungsprinzip',
        s: 'NPO-Regel',
        h: `<p>Entscheidungen für NPOs trefft ihr so, wie es für euch am schlechtesten ist, besonders wenn es euren Sieg verhindert. Könnt ihr euch nicht entscheiden, zufällig.</p><h3>Welcher NPO aktiviert?</h3><ol><li>Einer, der laut Verhalten schießen oder kämpfen kann und dabei am bedrohlichsten ist</li><li>Einer, der nicht in Deckung vor einem Spieler-Operator ist</li><li>Einer, der näher an einem Spieler-Operator ist</li></ol><h3>NPOs aufstellen</h3><ol><li>So, dass sie euren Sieg eher verhindern</li><li>So, dass sie Charge, Shoot oder Fight besser ausführen können</li><li>In Deckung oder als ungültiges Ziel</li><li>Gleichmäßig verteilt, mehr als 2" von anderen Operatoren</li></ol><h3>Fight</h3><p>Den Gegner, den es eher ausschaltet, dann einen bereiten.</p><h3>Shoot</h3><p>Den Gegner, den es eher ausschaltet, dann: nicht obscured, nicht in Deckung, am nächsten, bereit.</p><p class="hint isrc">${nLink('Threat-Principle', 'Volltext auf Wahapedia')}</p>`,
      };
    if (k === 'deck')
      return {
        t: 'NPO-Aktivierungskarten',
        s: 'Joint Ops',
        h: `<p>Ein Deck mit den Karten 1–13 steuert die NPOs. Ist das NPO-Team dran, wird eine Karte gezogen und nach der Tabelle der Mission abgehandelt, danach abgeworfen. Lässt sich die Karte nicht ausführen, entfällt die NPO-Aktivierung und ihr seid wieder dran.</p><p>Gezogen wird auch, wenn alle NPOs abgehandelt sind, denn manche Karten bringen Verstärkung. NPOs counteracten nicht.</p><p>Das Deck bleibt verdeckt, der Ablagestapel darf jederzeit angesehen werden. Im Ready-Schritt jeder Strategy Phase und wenn das Deck leer ist, werden alle Karten neu gemischt.</p><p>Ohne die Karten aus dem Buch nehmt ihr eine Farbe normaler Spielkarten: Ass ist 1, Bube 11, Dame 12, König 13.</p><p class="hint isrc">${nLink('NPO-Activation-Cards', 'Volltext auf Wahapedia')}</p>`,
      };
    if (k.startsWith('beh-')) {
      const B = behOf(k.slice(4));
      return {
        t: B.n,
        s: 'NPO-Verhalten',
        h: `<p>${esc(B.ord)}</p><p>Führe die erste Aktion aus, die möglich ist:</p><ol>${B.acts.map(x => `<li>${esc(x)}</li>`).join('')}</ol><p>${esc(B.tgt)}</p><p class="hint isrc">${nLink('3.-Behaviour-NPO-Only-', 'Volltext auf Wahapedia')}</p>`,
      };
    }
    const c = NCORE.find(x => x[0] === k);
    if (c)
      return {
        t: c[1],
        s: 'NEMESIS-Grundregel',
        h: `<p>${esc(c[2])}</p><p class="hint isrc">${nLink('7.-Core-Rules', 'Volltext auf Wahapedia')}</p>`,
      };
    const tr = NTRI[k];
    if (tr)
      return {
        t: tr[1],
        s: 'Nemesis-Eigenschaft',
        h: `<p>${esc(tr[2])}</p><p class="hint isrc">${nLink('5.-Traits', 'Volltext auf Wahapedia')}</p>`,
      };
    const al = NALG[k];
    if (al)
      return {
        t: al[1],
        s: esc('Fraktions-Eigenschaft · ' + al[0]),
        h: `<p>${esc(al[2])}</p><p class="hint isrc">${nLink('5.-Traits', 'Volltext auf Wahapedia')}</p>`,
      };
  }
  return null;
}

/* nemesis/ui: Nemesis operative card, ploys/rules tab, info pop-ups */
/* ---------- Operator-Karte ---------- */
function nOpExtra(s, o) {
  const G = g();
  if (!G || !G.nm) return '';
  let h = '';
  if (o.nem)
    h += `<div class="sm mut" style="margin-top:4px">Nemesis · Control ${o.nem.ctl} · activations ${o.na || 0}/2${o.nem.player ? ' · ' + (o.apu || 0) + '/5AP' : ''}</div>`;
  const b = [];
  if (s === 0 && ['jo3', 'amb1'].includes(G.nm) && !o.inc)
    b.push(
      `<button data-a="n:esc" data-s="${s}" data-id="${o.id}" class="tk ${o.esc ? 'on' : ''}">${o.esc ? 'Escaped ✓' : 'Escaped'}</button>`,
    );
  if (s !== 2 && !o.inc && ['jo2', 'jo4', 'no2', 'no3', 'no4'].includes(G.nm))
    b.push(
      `<button data-a="n:res2" data-s="${s}" data-id="${o.id}" class="tk ${o.res ? 'on' : ''}">${o.res ? 'Reserve ✓' : 'Reserve'}</button>`,
    );
  if (s === 2 && !o.inc) b.push(`<button data-a="n:dep" data-s="2" data-id="${o.id}" class="tk">${o.res ? 'Set up' : 'Back to reserve'}</button>`);
  if (b.length) h += `<div class="ctl" style="margin-top:4px">${b.join('')}</div>`;
  return h;
}
/* ---------- Ploys- und Regeln-Tab ---------- */
function nDCTable(keys) {
  return `<table class="vp"><thead><tr><th>NPO</th><th>APL</th><th>Move</th><th>Save</th><th>W</th><th>Points</th><th>Behaviour</th></tr></thead><tbody>${keys
    .map(k => {
      const d = NPOD[k];
      return `<tr><td>${esc(d[1])}${ib('nd|' + k, d[1] + ' reveal')}</td><td>${d[2]}</td><td>${d[3]}"</td><td>${d[4]}+</td><td>${d[5]}</td><td>${fpt(d[6])}</td><td>${esc(behOf(d[7]).n)}${d[8] ? ' / ' + esc(behOf(d[8][0]).n) : ''}</td></tr>`;
    })
    .join('')}</tbody></table>`;
}
function nPloyExtra() {
  const C = nC(),
    G = g();
  let h = '';
  if (njo())
    h += `<div class="pbox" style="--c:var(--npo)"><h3 style="font-size:24px">NPO datacards: ${esc(NALG[C.nalg][0])}</h3>${nDCTable(Object.keys(NPOD).filter(k => NPOD[k][0] === C.nalg))}<p class="hint">Weapons, options and rules via ⓘ. Full text: ${nLink('NPO-Datacards', 'NPO datacards on Wahapedia')}</p></div>`;
  const ns = G ? G.ops.flat().filter(o => o.nem) : [];
  if (ns.length)
    h += `<div class="pbox" style="--c:var(--tp)"><h3 style="font-size:24px">Nemesis datacards</h3>${ns
      .map(
        o =>
          `<h3 style="font-size:18px">${esc(o.name)}</h3><p class="sm">Control ${o.nem.ctl} · Move ${o.tpx.mv}" · Save ${o.tpx.sv}+ · ${o.mw} wounds${o.beh ? ' · ' + esc(behOf(o.beh).n) : ''}</p>${wpTable(o.tpx)}<ul class="rl sm">${(o.tpx.ab || []).map(x => `<li><b>${esc(x[0])}:</b> ${esc(x[1])}</li>`).join('')}${o.nem.core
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
  return `<h3>Nemesis Dossier (Kill Team: Nemesis Operatives, May 2026)</h3><p class="sm">${nLink('', 'Nemesis Operatives on Wahapedia')} · ${xlnk(NAMBPDF, 'Ambull mission pack (PDF)')} · ${xlnk(NARCPDF, 'Archivist mission pack (PDF)')}</p>
 <h3>NEMESIS operatives</h3><ul>${NCORE.map(c => `<li><b>${esc(c[1])}:</b> ${esc(c[2])}</li>`).join('')}<li><b>Control:</b> replaces the APL everywhere except when spending AP, e.g. when controlling markers.</li><li><b>Activation:</b> twice per TP. As a player operative, the second time only once all other friendly operatives are expended; no more than 5AP and 12" of movement per TP in total. As an NPO via the activation cards.</li></ul>
 ${
   njo()
     ? `<h3>NPOs (Joint Ops)</h3><ul><li>Initiative: you have it in TP 1, then roll off; if the NPOs win, they always take it.</li><li>NPOs gain no CP and only use their mission's gambits.</li><li>When it is the NPO team's turn, an activation card is drawn, even if all NPOs are expended. NPOs don't counteract.</li><li>Behaviour: each NPO performs the first possible action of its behaviour; if none is possible, it is expended.</li>${Object.entries(
         BEHN,
       )
         .filter(([k]) => k !== 'ARC')
         .map(([k, B]) => `<li><b>${esc(B.n)}:</b> ${esc(B.ord)} ${esc(B.acts.join(' → '))}</li>`)
         .join('')}<li><b>Threat principle:</b> make decisions for NPOs in the way that is worst for you, otherwise randomly.</li></ul>`
     : ''
 }
 <h3>Mission ${esc(M.nr)}: ${esc(M.n)}</h3><ul>${(M.rules || []).map(x => `<li><b>${esc(x[0])}:</b> ${esc(x[1])}</li>`).join('')}${(M.act || []).map(x => `<li><b>${esc(x[0])} (${x[1]}):</b> ${esc(x[2])}</li>`).join('')}<li><b>Victory:</b> ${esc(M.vic)}</li></ul>`;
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
      s: esc(M.pk + ' · mission ' + M.nr),
      h: `<p>${esc(M.sum)}</p>${(M.setup || []).length ? `<h3>Set up</h3><ul>${M.setup.map(x => `<li>${esc(x)}</li>`).join('')}</ul>` : ''}${(M.rules || []).length ? `<h3>Mission rules</h3><ul>${M.rules.map(x => `<li><b>${esc(x[0])}:</b> ${esc(x[1])}</li>`).join('')}</ul>` : ''}${M.gam ? `<h3>NPO-Gambit</h3><p>${esc(M.gam[1])}</p>` : ''}${(M.act || []).length ? `<h3>Mission action</h3>${M.act.map(x => `<p><b>${esc(x[0])} (${x[1]}):</b> ${esc(x[2])}</p>`).join('')}` : ''}${NDECK[k] ? `<h3>NPO activation cards</h3><ul>${NDECK[k].map(rw => `<li><b>${rw[0] === rw[1] ? rw[0] : rw[0] + '–' + rw[1]}:</b> ${esc(nCtxt({ ty: rw[2], v: rw[3] }))}</li>`).join('')}</ul>` : ''}<h3>Victory</h3><p>${esc(M.vic)}</p><p class="hint isrc">${nLink(M.a, 'Full text on Wahapedia')}${M.pdf ? ' · ' + xlnk(M.pdf, 'Official mission pack (PDF)') : ''}</p>`,
    };
  }
  if (ty === 'nd') {
    const d = NPOD[k] || null,
      f = NFIX[k];
    if (f)
      return {
        t: f.n,
        s: 'NPO datacard',
        h: wpTable({ wp: f.wp }) + `<ul>${f.ab.map(x => `<li><b>${esc(x[0])}:</b> ${esc(x[1])}</li>`).join('')}</ul>`,
      };
    if (!d) return null;
    return {
      t: d[1],
      s: esc(NALG[d[0]][0] + ' · NPO datacard'),
      h: `<p>APL ${d[2]} · Move ${d[3]}" · Save ${d[4]}+ · ${d[5]} wounds · ${fpt(d[6])} points · base ${esc(d[12])}</p><p><b>Behaviour:</b> ${esc(behOf(d[7]).n)}${d[8] ? ', ' + esc(behOf(d[8][0]).n) + ' ' + esc(d[8][1]) : ''}</p>${wpTable({ wp: d[9] })}${d[10] ? `<p><b>Weapon options:</b> ${esc(d[10])}</p>` : ''}${d[11].length ? `<ul>${d[11].map(x => `<li><b>${esc(x[0])}:</b> ${esc(x[1])}</li>`).join('')}</ul>` : ''}<p class="hint isrc">${nLink(d[1].replace(/[’ ]/g, '-'), 'Full text on Wahapedia')}</p>`,
    };
  }
  if (ty === 'nr') {
    if (k === 'nemesis')
      return {
        t: 'NEMESIS operatives',
        s: 'Nemesis Dossier',
        h: `<p>A NEMESIS is a particularly large, powerful operative, such as a Dreadnought or a monster. You build it with the Nemesis custom builder: faction, size, behaviour (NPO only), weapons, traits, name.</p><table class="vp"><thead><tr><th>Size</th><th>Control</th><th>Move</th><th>Save</th><th>W</th><th>Weapons</th></tr></thead><tbody>${Object.values(
          NSZ,
        )
          .map(z => `<tr><td>${z.n}</td><td>${z.ctl}</td><td>${z.mv}"</td><td>${z.sv}+</td><td>${z.w}</td><td>${z.ws}</td></tr>`)
          .join(
            '',
          )}</tbody></table><p><b>Control</b> replaces the APL everywhere except when spending AP. Each unused weapon selection grants one additional Nemesis trait.</p><ul>${NCORE.map(c => `<li><b>${esc(c[1])}:</b> ${esc(c[2])}</li>`).join('')}</ul><p class="hint isrc">${nLink('Nemesis-Custom-Builder', 'Full text on Wahapedia')}</p>`,
      };
    if (k === 'threat')
      return {
        t: 'Threat principle',
        s: 'NPO rule',
        h: `<p>Make decisions for NPOs in the way that is worst for you, especially if it prevents your victory. If you can't decide, randomly.</p><h3>Which NPO activates?</h3><ol><li>One that can shoot or fight according to its behaviour and is the most threatening doing so</li><li>One that is not in cover from a player operative</li><li>One that is closer to a player operative</li></ol><h3>Setting up NPOs</h3><ol><li>So that they are more likely to prevent your victory</li><li>So that they can better perform Charge, Shoot or Fight</li><li>In cover or as an invalid target</li><li>Evenly spread, more than 2" from other operatives</li></ol><h3>Fight</h3><p>The enemy operative it is more likely to incapacitate, then a ready one.</p><h3>Shoot</h3><p>The enemy operative it is more likely to incapacitate, then: not obscured, not in cover, closest, ready.</p><p class="hint isrc">${nLink('Threat-Principle', 'Full text on Wahapedia')}</p>`,
      };
    if (k === 'deck')
      return {
        t: 'NPO activation cards',
        s: 'Joint Ops',
        h: `<p>A deck with cards 1–13 controls the NPOs. When it is the NPO team's turn, a card is drawn, resolved according to the mission's table and then discarded. If the card can't be carried out, the NPO activation is skipped and it is your turn again.</p><p>A card is drawn even if all NPOs are expended, because some cards bring reinforcements. NPOs don't counteract.</p><p>The deck stays face down; the discard pile can be viewed at any time. In the Ready step of each Strategy phase and when the deck is empty, all cards are reshuffled.</p><p>Without the cards from the book, use one suit of normal playing cards: ace is 1, jack 11, queen 12, king 13.</p><p class="hint isrc">${nLink('NPO-Activation-Cards', 'Full text on Wahapedia')}</p>`,
      };
    if (k.startsWith('beh-')) {
      const B = behOf(k.slice(4));
      return {
        t: B.n,
        s: 'NPO behaviour',
        h: `<p>${esc(B.ord)}</p><p>Perform the first action that is possible:</p><ol>${B.acts.map(x => `<li>${esc(x)}</li>`).join('')}</ol><p>${esc(B.tgt)}</p><p class="hint isrc">${nLink('3.-Behaviour-NPO-Only-', 'Full text on Wahapedia')}</p>`,
      };
    }
    const c = NCORE.find(x => x[0] === k);
    if (c)
      return {
        t: c[1],
        s: 'NEMESIS core rule',
        h: `<p>${esc(c[2])}</p><p class="hint isrc">${nLink('7.-Core-Rules', 'Full text on Wahapedia')}</p>`,
      };
    const tr = NTRI[k];
    if (tr)
      return {
        t: tr[1],
        s: 'Nemesis trait',
        h: `<p>${esc(tr[2])}</p><p class="hint isrc">${nLink('5.-Traits', 'Full text on Wahapedia')}</p>`,
      };
    const al = NALG[k];
    if (al)
      return {
        t: al[1],
        s: esc('Faction trait · ' + al[0]),
        h: `<p>${esc(al[2])}</p><p class="hint isrc">${nLink('5.-Traits', 'Full text on Wahapedia')}</p>`,
      };
  }
  return null;
}

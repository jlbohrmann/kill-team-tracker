/* dice/team-helpers: Team data in setup and dice roller */
/* ================= TEAM INTEGRATION ================= */
const TOKN = { poison: 'Poison', blaze: 'Blaze', bleed: 'Bleeding' };
const XR = {
  Poison: 'Gegner erhält bei Schaden einen Poison-Token (1 Schaden bei jeder Aktivierung).',
  Toxic: '+1 auf beide Dmg-Werte gegen Ziele mit eurem Poison-Token.',
  Blaze: 'Krit-Schaden gibt einen Blaze-Token (W3 Schaden bei jeder Aktivierung).',
  Psychic: 'Psychische Waffe.',
  Ritual: 'Schaden im Kampf kann den Gore Tank erhöhen.',
  Drag: 'Ziel kann zum Schützen gezogen werden.',
};
function tokTypes(side) {
  if (!frOn()) return [];
  const t = tdOf(1 - side);
  const r = t && t.tok ? t.tok.slice() : [];
  if (abOn() && isT(1 - side, 'goremonger')) r.push('bleed');
  return r;
}
function inPlay(k) {
  const a = S.cfg.p.map((p, i) => (i == 1 && pve() ? '' : p.team)).filter(x => TD[x]);
  return !a.length || a.includes(k);
}
function eqName(k) {
  if (k.startsWith('f:')) return k.slice(2);
  const e = EQUIP.find(x => x[0] == k);
  return e ? e[1] : k;
}
function setTeam(i, v) {
  const p = S.cfg.p[i];
  p.team = v;
  const td = TD[v];
  if (LIB[v] && ((LIB[v].roster || []).length || (LIB[v].ploys || []).length)) {
    p.roster = JSON.parse(JSON.stringify(LIB[v].roster || []));
    p.ploys = JSON.parse(JSON.stringify(LIB[v].ploys || []));
  } else if (td) {
    p.roster = [];
    p.ploys = td.ploys.map(([n, t, dd]) => ({ id: uid(), n, t, c: 1, d: dd }));
  }
  if (td && !p.ploys.length) p.ploys = td.ploys.map(([n, t, dd]) => ({ id: uid(), n, t, c: 1, d: dd }));
  Object.keys(p.equip).forEach(k => {
    if (k.startsWith('f:')) delete p.equip[k];
  });
  saveLib(i);
}
function tdRoster(i) {
  const p = S.cfg.p[i],
    td = TD[p.team];
  if (!td) return '';
  const lead = p.roster.filter(r => {
    const o = td.ops.find(x => x.k === r.tpl);
    return o && o.lead;
  }).length;
  const n = p.roster.length;
  return `<div class="tdbox"><p class="sm"><b>Auswahl:</b> ${esc(td.sel)}</p><p class="sm">Gewählt: <b style="color:${n === td.size ? 'var(--ok)' : 'var(--ink)'}">${n}/${td.size}</b>${lead > 1 ? ' · <span style="color:#ffb4ad">mehr als ein Anführer</span>' : ''}${lead === 0 && n ? ' · <span style="color:#ffb4ad">kein Anführer</span>' : ''}</p>
 <div class="acts">${td.ops
   .map(o => {
     const c = p.roster.filter(r => r.tpl === o.k).length;
     const max = o.multi ? (o.multi > 1 ? o.multi : 99) : o.slots || 1;
     return `<button data-a="radt" data-i="${i}" data-k="${o.k}" class="${o.lead ? 'lead' : ''}" ${c >= max ? 'disabled' : ''} title="APL ${o.apl} · Move ${o.mv}&quot; · Save ${o.sv}+ · ${o.w} W">${esc(o.n)}${o.lead ? ' ★' : ''}<i>${o.w}W${c ? ' · ' + c + '×' : ''}</i></button>`;
   })
   .join('')}</div>
 <p class="hint">★ = Anführer. Antippen fügt den Operator mit seinen Werten hinzu. Waffenoptionen wählst du später in der Würfelhilfe.</p></div>`;
}
function tdBadge(i) {
  const p = S.cfg.p[i],
    td = TD[p.team];
  if (!td) return '';
  return `<p class="tdbadge">✓ Werte hinterlegt · abgeglichen mit den offiziellen Team-Regeln (${esc(td.upd)}) · Archetypen: ${esc(td.arch.join(', '))}</p>`;
}
function tdChips(i) {
  const p = S.cfg.p[i];
  return `<div class="row tdrow"><span class="sm mut">Teams mit hinterlegten Werten:</span>${Object.keys(TD)
    .map(k => `<button class="tdchip ${p.team === k ? 'on' : ''}" data-a="pickteam" data-i="${i}" data-k="${k}">${esc(TEAM[k])}</button>`)
    .join('')}</div>`;
}
function tdEquip(i) {
  const p = S.cfg.p[i],
    td = TD[p.team];
  if (!td) return '';
  return `<h3>Fraktions-Ausrüstung</h3><div class="eq">${td.eq.map(e => `<label title="${esc(e[1])}"><input type="checkbox" data-f="eq" data-i="${i}" data-k="f:${esc(e[0])}" ${p.equip['f:' + e[0]] ? 'checked' : ''}><span class="eqn">${esc(e[0])}</span>${ib('fe|' + p.team + '|' + e[0], e[0] + ' erklären')}</label>`).join('')}</div>`;
}
function wpTable(t) {
  return `<table class="wt"><tbody>${t.wp.map(w => `<tr><td>${esc(w[0])}</td><td>${w[1] === 'R' ? 'F' : 'N'}</td><td>${w[2]}</td><td>${w[3]}+</td><td>${w[4]}/${w[5]}</td><td class="mut">${esc(w[6])}</td></tr>`).join('')}</tbody></table>`;
}
function opExtra(s, o) {
  const t = tplOf(s, o);
  let h = nem() ? nOpExtra(s, o) : '';
  const gt = frOn() && o.gore != null;
  const toks = tokTypes(s);
  if (toks.length || gt)
    h += `<div class="ctl" style="margin-top:4px">${toks.map(k => `<button data-a="tok" data-s="${s}" data-id="${o.id}" data-k="${k}" class="tk ${o.tok && o.tok[k] ? 'on' : ''}">${TOKN[k]}</button>`).join('')}${gt ? `<button data-a="gore" data-s="${s}" data-id="${o.id}" class="tk on">Gore Tank: ${['leer', 'halb', 'voll'][o.gore]}</button>` : ''}</div>`;
  if (t)
    h += `<div class="sm mut" style="margin-top:4px">APL ${t.apl} · Move ${t.mv}" · Save ${t.sv}+</div><details class="sm"><summary>Waffen und Fähigkeiten</summary>${wpTable(t)}${t.opt ? `<p class="hint">Optionen: ${esc(t.opt)}</p>` : ''}${t.ab.length ? `<ul class="rl">${t.ab.map(a => `<li><b>${esc(a[0])}:</b> ${esc(a[1])}</li>`).join('')}</ul>` : ''}</details>`;
  return h + ssDcRow(s, o, t);
}
function teamRulesHtml() {
  let h = `<p class="hint">${frOn() ? 'Fraktionsregeln sind eingeschaltet: Der Tracker wendet sie an.' : 'Fraktionsregeln sind ausgeschaltet (schnelles Spiel). Einschalten in der Aufstellung.'}</p>`;
  [0, 1].forEach(s => {
    const t = tdOf(s);
    if (!t) return;
    const p = S.cfg.p[s];
    h += `<h3>${esc(TEAM[p.team])}</h3><ul>${t.fac.map(f => `<li><b>${esc(f[0])}</b>${f[0] === 'Chapter Tactics' ? ib('cts|' + s, 'Chapter Tactics erklären') : ''}: ${esc(f[1])}${f[0] === 'Chapter Tactics' ? esc(frCtTxt(s)) + ctDet(ctAct(s)) : ''}</li>`).join('')}</ul><p class="sm">${GWPDF[p.team] ? xlnk(GWPDF[p.team], 'Offizielle Team-Regeln (PDF)') + ' · ' : ''}${lnk('kill-teams/' + p.team, 'Volltext auf Wahapedia')} · Stand ${esc(t.upd)}</p>`;
  });
  return h;
}
/* dice helpers for teams */
function dOptE(w) {
  const O = Object.assign({}, dOpt(w));
  if (!frOn()) ['pois', 'red4', 'dr', 'cap8'].forEach(k => delete O[k]);
  if (!abOn()) ['ih', 'stw', 'rts', 'cvf', 'sch'].forEach(k => delete O[k]);
  return O;
}
function dOpt(w) {
  const d = D();
  if (!d.opt) d.opt = [{}, {}];
  return d.opt[w];
}
function autoOpt(w) {
  const d = D();
  dOpt(w);
  const s = w ? d.ds : d.as,
    o = G_op(w ? 'd' : 'a'),
    td = tdOf(s),
    t = tplOf(s, o);
  d.opt[w] = Object.assign({}, (frOn() && td && td.def) || {}, (abOn() && t && t.def) || {});
  if (o && frOn()) d.opt[w].pois = !!(o.tok && o.tok.poison);
}
function loadTplWeapon(w) {
  const d = D(),
    s = w ? d.ds : d.as,
    o = G_op(w ? 'd' : 'a'),
    t = tplOf(s, o);
  if (!t) return;
  const ty = w ? 'M' : d.mode === 'shoot' ? 'R' : 'M';
  const x = t.wp.find(q => q[1] === ty);
  if (x) d[w ? 'dw' : 'aw'] = wpObj(x);
}
function wpPick(w) {
  const d = D(),
    s = w ? d.ds : d.as,
    o = G_op(w ? 'd' : 'a'),
    t = tplOf(s, o);
  if (!t) return '';
  const ty = w ? 'M' : d.mode === 'shoot' ? 'R' : 'M';
  const td = tdOf(s);
  const list = t.wp
    .concat(ty === 'R' && td && td.xw && (S.cfg.p[s].equip['f:Blight Grenades'] || t.k === 'bomb') ? td.xw : [])
    .filter(x => x[1] === ty);
  const cur = d[w ? 'dw' : 'aw'].n;
  return list.length
    ? `<div class="wpick"><span class="sm mut">Waffen von ${esc(t.n)}:</span><div class="acts">${list.map(x => `<button data-a="d-wp" data-w="${w ? 'dw' : 'aw'}" data-n="${esc(x[0])}" class="${cur === x[0] ? 'on' : ''}">${esc(x[0])}<i>${x[2]}× ${x[3]}+ ${x[4]}/${x[5]}</i></button>`).join('')}</div></div>`
    : `<p class="hint">${esc(t.n)} hat keine ${ty === 'R' ? 'Fernkampf' : 'Nahkampf'}waffe.</p>`;
}
function findWp(w, name) {
  const d = D(),
    s = w === 'dw' ? d.ds : d.as,
    o = G_op(w === 'dw' ? 'd' : 'a'),
    t = tplOf(s, o),
    td = tdOf(s);
  if (!t) return null;
  return t.wp.concat((td && td.xw) || []).find(x => x[0] === name);
}
function effDmg(p, tw) {
  const d = D(),
    w = d[p];
  let nd = +w.nd || 0,
    cd = +w.cd || 0;
  const L = [];
  const O = dOptE(tw);
  if (((w.x || []).includes('Toxic') || abBlight(p)) && O.pois) {
    nd++;
    cd++;
    L.push(['Toxic', 'Ziel hat Poison: Dmg +1 → ' + nd + '/' + cd]);
  }
  if (O.red4) {
    const a = nd,
      b = cd;
    if (nd >= 4) nd--;
    if (cd >= 4) cd--;
    if (a !== nd || b !== cd) L.push(['Sermon', 'Dmg ab 4 um 1 reduziert: ' + a + '/' + b + ' → ' + nd + '/' + cd]);
  }
  if (abBrut(tw) && cd > nd) {
    L.push(['Brutish', 'Krit-Schaden als normaler Schaden: ' + cd + ' → ' + nd]);
    cd = nd;
  }
  return { nd, cd, L };
}
function optHtml(w) {
  const O = dOpt(w),
    shoot = D().mode === 'shoot';
  const F = frOn(),
    sw = w ? D().ds : D().as,
    so = w ? D().as : D().ds;
  const it = [
    F && isT(so, 'plague-marines') ? ['pois', 'Hat Poison-Token (für Toxic)'] : null,
    shoot && w ? ['dcrit5', 'Krit-Save ab 5+ (z. B. Repulsive Fortitude, Hardy)'] : null,
    F && isT(sw, 'sanctifiers') ? ['red4', 'Sermon aktiv: Dmg ab 4 um 1 reduziert'] : null,
    F && isT(sw, 'plague-marines') ? ['dr', 'Disgustingly Resilient (W6 je Treffer ab 3 Schaden)'] : null,
    shoot && w && F && isT(sw, 'goremonger') ? ['cap8', 'Runes of Khorne: max. 8 Schaden pro Schuss'] : null,
  ].filter(Boolean);
  return (
    `<div class="row" style="margin-top:6px">${it.map(([k, l]) => `<label class="ckl"><input type="checkbox" data-df="opt.${w}.${k}" ${O[k] ? 'checked' : ''}> ${l}</label>`).join('')}</div>` +
    frOptHtml(w)
  );
}
function xRules(w) {
  return w.x && w.x.length
    ? `<ul class="sm rl">${w.x
        .map(x => {
          const k = x.split(' ')[0];
          const r = /^Range/.test(x) ? 'Nur Ziele bis ' + x.slice(6) + '.' : XR[k] || 'Teamregel, siehe Teamseite.';
          return `<li><b>${esc(x)}:</b> ${esc(r)}${!frOn() && /^(Poison|Toxic|Blaze)$/.test(k) ? ' <i class="mut">Fraktionsregeln aus: wird nicht angewendet.</i>' : ''}</li>`;
        })
        .join('')}</ul>`
    : '';
}

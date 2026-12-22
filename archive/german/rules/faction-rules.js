/* rules/faction-rules: Chapter Tactics and other faction rules that change the game */
/* ================= FACTION RULES & OPERATIVE ABILITIES (switchable in the setup) ================= */
function frOn() {
  return !!(S.cfg && S.cfg.fr);
}
function abOn() {
  return !!(S.cfg && S.cfg.abl);
}
function isT(s, team) {
  return !!(tdOf(s) && S.cfg.p[s].team === team);
}
function ctAct(s) {
  if (!frOn() || !isT(s, 'angel-of-death')) return [];
  const p = S.cfg.p[s],
    G = g();
  let sec = p.ct2;
  const tm = G && G.ctTmp && G.ctTmp[s];
  if (tm && tm.tp === G.tp && tm.v) sec = tm.v;
  return [p.ct1, sec].filter(Boolean);
}
function ctHas(s, k) {
  return ctAct(s).includes(k);
}
/* chapter tactic of one operative: team tactics, Camo Cloak (Stealthy), Chapter Veteran */
function ctO(s, o, k) {
  if (ctHas(s, k)) return true;
  if (!abOn() || !o || !isT(s, 'angel-of-death')) return false;
  if (o.tpl === 'es' && k === 'Stealthy') return true;
  return frOn() && /^(asg|isg)$/.test(o.tpl) && S.cfg.p[s].ctv === k;
}
function astartes(s) {
  return frOn() && (isT(s, 'angel-of-death') || isT(s, 'plague-marines'));
}
function dOp(side) {
  return G_op(side ? 'd' : 'a');
}
function abO(side, k) {
  const o = dOp(side);
  return abOn() && !!o && o.tpl === k;
}
function frActOf() {
  const d = D(),
    G = g(),
    a = G && G.act;
  return a && a.s === d.as && a.id == d.aop ? a : null;
}
function frMoved() {
  const a = frActOf();
  if (a) return a.acts.some(x => /^(chg|fb|rep)$/.test(x[0]));
  return !!D().cond.mvd;
}
function frSharp() {
  const d = D();
  return d.mode === 'shoot' && ctO(d.as, dOp(0), 'Sharpshooter') && /bolt/i.test(d.aw.n || '') && !frMoved();
}
function frRl(w, k) {
  const d = D(),
    s = frWSide(w);
  if (s == null) return 0;
  const side = w === d.aw ? 0 : 1,
    o = dOp(side);
  if (d.mode === 'fight') {
    if (k === 'ren' && ctO(s, o, 'Aggressive')) return 1;
  } else if (!side) {
    if (k === 'sat' && ctO(s, o, 'Siege Specialist')) return 1;
    if ((k === 'acc' || k === 'sev') && frSharp()) return 1;
  }
  if (!abOn() || !o) return 0;
  if (k === 'sev' && o.gf && /fleshskewer/i.test(w.n || '')) return 1;
  if (k === 'sev' && o.tpl === 'miss' && dOpt(side).stw) return 1;
  if (k === 'rel' && o.tpl === 'st' && d.mode === 'fight' && dOpt(side).rts) return 1;
  return 0;
}
function frWSide(w) {
  const d = D();
  return w === d.aw ? d.as : w === d.dw ? d.ds : null;
}
function frRage() {
  const d = D(),
    a = frActOf();
  return frOn() && d.mode === 'fight' && !!(a && a.rage);
}
function atkOf(p) {
  const w = D()[p];
  return (+w.atk || 0) + (p === 'aw' && frRage() ? 1 : 0);
}
function frNotes(side) {
  const d = D(),
    w = side ? d.dw : d.aw,
    s = side ? d.ds : d.as,
    o = dOp(side),
    L = [];
  if (d.mode === 'fight') {
    if (ctO(s, o, 'Aggressive') && !w.r.ren) L.push(['Aggressive (Chapter Tactic)', 'Nahkampfwaffen haben Rending']);
    if (!side && frRage()) L.push(['Rage (Sanguavitae)', '+1 Atk für diesen Fight']);
  } else if (!side) {
    if (ctO(s, o, 'Siege Specialist') && !w.r.sat) L.push(['Siege Specialist (Chapter Tactic)', 'Fernkampfwaffen haben Saturate']);
    if (frSharp()) L.push(['Sharpshooter (Chapter Tactic)', 'Bolt-Waffe ohne Charge, Fall Back oder Reposition: Accurate 1 und Severe']);
  }
  if (abOn() && o) {
    if (o.gf && /fleshskewer/i.test(w.n || '') && !w.r.sev) L.push(['Gore-Fuel', 'Fleshskewer hat Severe']);
    if (o.tpl === 'miss' && dOpt(side).stw && !w.r.sev) L.push(['Spread the Word of the God-Emperor', 'Waffen haben Severe']);
    if (o.tpl === 'st' && d.mode === 'fight' && dOpt(side).rts && !w.r.rel) L.push(['Rooftop Stalker', 'Nahkampfwaffen haben Relentless']);
    if (!side && d.mode === 'shoot' && o.optics && d.cond.obs) L.push(['Optics', 'Ziel ist nicht obscured']);
  }
  return L;
}
function abGren(side) {
  const d = D(),
    o = dOp(side);
  return abOn() && !side && d.mode === 'shoot' && !!o && /^(aig|bomb)$/.test(o.tpl) && /grenade/i.test(d.aw.n || '');
}
function abBlight(p) {
  const d = D();
  return p === 'aw' && abGren(0) && dOp(0).tpl === 'bomb' && /blight/i.test(d.aw.n || '');
}
function abOptics() {
  const o = dOp(0);
  return abOn() && D().mode === 'shoot' && !!o && !!o.optics;
}
function abCamo() {
  return abO(1, 'es') && D().mode === 'shoot';
}
function abNoInj(side) {
  return abOn() && !!dOpt(side).sch;
}
function abBrut(tw) {
  return abO(tw, 'sk');
}
function frStealth(cs, cc, n, vimp) {
  const d = D(),
    o = dOp(1);
  if (d.mode !== 'shoot' || !(cs + cc) || !ctO(d.ds, o, 'Stealthy')) return null;
  if (vimp) return { cs, cc, l: ['Stealthy (Chapter Tactic)', 'Nicht kumulativ mit dem Vantage-Bonus'] };
  if (abCamo() && ctHas(d.ds, 'Stealthy')) {
    let a = cs,
      b = cc;
    if (a + b < n) a++;
    if (a > 0) {
      a--;
      b++;
    }
    return { cs: a, cc: b, l: ['Camo Cloak + Stealthy', '1 zusätzlicher Cover-Save und 1 Cover-Save als Krit'] };
  }
  if (d.cond.stl === 'crit' && cs > 0) return { cs: cs - 1, cc: cc + 1, l: ['Stealthy (Chapter Tactic)', '1 Cover-Save zählt als Krit'] };
  if (cs + cc < n) return { cs: cs + 1, cc, l: ['Stealthy (Chapter Tactic)', '1 zusätzlicher Cover-Save'] };
  return null;
}
function abCherub() {
  const d = D(),
    c = d.cond;
  if (!abO(1, 'cher') || d.mode !== 'shoot' || c.tord !== 'C' || c.cover === 'none' || c.near2) return null;
  return ['Cherub', 'Mit Conceal-Order in Deckung kein gültiges Ziel (außer bis 2")'];
}
function abSv() {
  const d = D(),
    O = dOptE(1);
  return Math.max(2, (+d.sv || 4) - (O.cvf && isT(d.ds, 'sanctifiers') ? 1 : 0));
}
function frHardy() {
  const d = D();
  return d.mode === 'shoot' && ctO(d.ds, dOp(1), 'Hardy');
}
function frNoAss(side) {
  const d = D();
  return ctO(side ? d.as : d.ds, dOp(side ? 0 : 1), 'Siege Specialist');
}
function frDuel(s) {
  const d = D();
  return ctO(s ? d.ds : d.as, dOp(s), 'Dueller');
}
function frResol(s) {
  const d = D();
  return ctO(s ? d.ds : d.as, dOp(s), 'Resolute');
}
/* activation */
function frApl(a, o) {
  let v = o.apl;
  if (ctO(a.s, o, 'Resolute')) return v;
  if (frOn() && o.mania) v++;
  if (frOn() && a.blzA) v--;
  if (abOn() && o.incv) v++;
  return Math.max(0, v);
}
function frCost(a, o, k, c) {
  const nf = a.acts.filter(x => x[0] === 'fgt').length;
  if (k === 'fb' && ctO(a.s, o, 'Mobile')) return Math.max(0, c - 1);
  if (k === 'fgt' && nf === 1 && ((frOn() && a.fury) || (abOn() && o.tpl === 'pers'))) return 0;
  return c;
}
function frTwice(a, k) {
  if (!/^(sht|fgt)$/.test(k)) return false;
  const n = x => a.acts.filter(y => y[0] === x).length;
  if (n(k) !== 1) return false;
  const o = g().ops[a.s].find(x => x.id == a.id);
  if (k === 'fgt' && ((frOn() && a.fury) || (abOn() && o && o.tpl === 'pers'))) return true;
  return astartes(a.s) && n(k === 'sht' ? 'fgt' : 'sht') < 2;
}
const SGV = [
  ['rej', 'Rejuvenate', 'W3+1 verlorene Wunden zurück.', 1],
  ['man', 'Mania', 'APL +1 bis zum Beginn der nächsten Aktivierung.', 0],
  ['fur', 'Fury', 'Zwei Fight-Aktionen in dieser Aktivierung, die zweite gratis.', 0],
  ['rak', 'Rake', 'Am Ende des Charge W3 Schaden an einem Gegner in Kontrollreichweite.', 0],
  ['sur', 'Surge', '+1" Move für diesen Charge oder diese Reposition.', 1],
  ['rag', 'Rage', '+1 Atk der Nahkampfwaffen für diesen Fight.', 1],
];
function sgvWhy(a, o, k) {
  const u = a.sgv || [];
  if (!o.gore) return 'Gore Tank leer';
  if (u.includes(k)) return 'Schon in dieser Aktivierung genutzt';
  if (u.length >= 2) return 'Höchstens zwei pro Aktivierung';
  if (a.ca && !SGV.find(x => x[0] === k)[3]) return 'Nicht beim Counteract';
  if ((k === 'man' && u.includes('fur')) || (k === 'fur' && u.includes('man'))) return 'Mania und Fury nicht in derselben Aktivierung';
  if (k === 'rak' && !a.acts.some(x => x[0] === 'chg')) return 'Erst Charge ausführen';
  return '';
}
function frOrator(s) {
  const G = g();
  const id = G && G.orator && G.orator[s];
  return id ? G.ops[s].find(o => o.id == id && !o.inc) : null;
}
function frActHtml(a, o) {
  return (frOn() ? frActF(a, o) : '') + abActHtml(a, o);
}
function frActF(a, o) {
  let h = '';
  const s = a.s,
    n = [];
  if (astartes(s)) n.push('<b>Astartes:</b> zwei Shoot- oder zwei Fight-Aktionen erlaubt.');
  if (ctO(s, o, 'Mobile')) n.push('<b>Mobile:</b> Fall Back kostet 1AP weniger, Charge auch aus gegnerischer Kontrollreichweite.');
  if (ctO(s, o, 'Resolute')) n.push('<b>Resolute:</b> APL-Änderungen werden ignoriert.');
  if (isT(s, 'sanctifiers')) {
    const r = frOrator(s);
    n.push(
      '<b>Sermon:</b> Wird er bis 3" vom ORATOR aktiviert (6" beim Confessor), profitiert er bis zum Ende der Aktivierung.' +
        (r ? ' ORATOR: ' + esc(r.name) + '.' : ''),
    );
  }
  if (o.mania) n.push('<b>Mania:</b> APL +1.');
  if (n.length) h += `<p class="hint">${n.join(' ')}</p>`;
  if (isT(s, 'goremonger') && o.gore != null) {
    const G = g(),
      bl = abOn() ? G.ops[1 - s].filter(x => !x.inc && x.tok && x.tok.bleed) : [];
    const kf = abOn() && o.tpl === 'her';
    h += `<div class="box" style="margin-bottom:8px"><h3>Gore Tank: ${['leer', 'halb', 'voll'][o.gore]}</h3><p class="sm" style="margin:0 0 4px">Sanguavitae (senkt den Tank um eine Stufe):</p><div class="acts">${SGV.map(
      ([k, nm, tx]) => {
        const w = sgvWhy(a, o, k);
        return `<button data-a="f:sv" data-k="${k}" title="${esc(w || tx)}" ${w ? 'disabled' : ''}>${nm}</button>`;
      },
    ).join(
      '',
    )}<button data-a="f:gore" data-s="${s}" data-id="${o.id}" ${o.gore >= 2 ? 'disabled' : ''}>Gore Tank +1</button>${kf ? `<button data-a="f:kf" ${o.gore || a.kf ? 'disabled' : ''} title="Einmal pro Aktivierung, wenn der Tank leer ist">Khorne’s Favour</button>` : ''}${bl.map(x => `<button data-a="f:bleed" data-id="${x.id}" ${o.gore >= 2 ? 'disabled' : ''} title="Gegner bis 8&quot; mit Bleeding-Token">Bleeding: ${esc(x.name)}</button>`).join('')}</div>${a.sgvl ? `<p class="sm"><b>${esc(a.sgvl)}</b></p>` : ''}<details class="sm"><summary>Wirkungen</summary><ul class="rl">${SGV.map(x => `<li><b>${x[1]}:</b> ${esc(x[2])}</li>`).join('')}</ul></details><p class="hint">Jede Regel einmal pro Aktivierung, höchstens zwei, Mania und Fury nicht zusammen. Der Tank steigt, wenn der Operator einen Gegner in seiner Kontrollreichweite oder sichtbar bis 2" ausschaltet. Im Nahkampf zählt der Tracker das automatisch.</p></div>`;
  }
  return h;
}
function frBlazeHtml(a, o) {
  if (!frOn() || a.ca) return '';
  if (a.blzM) return `<p class="sm">${esc(a.blzM)}</p>`;
  if (!a.blz || !(o.tok && o.tok.blaze)) return '';
  return `<div class="row" style="margin:0 0 8px"><span class="sm">Blaze-Token entfernen:</span><button data-a="f:blz6" style="min-height:34px;padding:2px 10px">W6, ab 3+</button><button data-a="f:blzapl" style="min-height:34px;padding:2px 10px">APL −1 bis Ende der Aktivierung</button></div>`;
}
/* strategy phase */
function frGambit() {
  const G = g();
  let h = '';
  if (frOn())
    [0, 1].forEach(s => {
      if (!isT(s, 'sanctifiers')) return;
      const al = alive(s),
        conf = al.find(o => o.tpl === 'conf'),
        r = frOrator(s);
      const opts = conf ? [conf] : al;
      h += `<div class="box"><h3 style="color:${col(s)}">${esc(pname(s))}: Ministorum Sermon</h3><p class="sm">Strategic Gambit: einen Operator zum ORATOR bestimmen. Solange der Confessor lebt, muss er es sein. Gilt, bis der Gambit erneut eingesetzt wird.</p><div class="acts">${opts.map(o => `<button data-a="f:ora" data-s="${s}" data-id="${o.id}" class="${r && r.id == o.id ? 'done' : ''}">${esc(o.name)}</button>`).join('')}</div><p class="hint">${r ? 'ORATOR: ' + esc(r.name) : 'Noch kein ORATOR bestimmt.'}</p></div>`;
    });
  [0, 1].forEach(s => {
    if (!isT(s, 'angel-of-death')) return;
    const p = S.cfg.p[s];
    const cdp = (p.ploys || []).find(x => x.n === 'Combat Doctrine');
    const cdu = cdp && G.used[s][cdp.id];
    const sg = abOn() ? alive(s).filter(o => /^(asg|isg)$/.test(o.tpl)) : [];
    const dw = (G.dw && G.dw[s]) || {};
    const dwo = [...new Set(sg.flatMap(o => (o.tpl === 'asg' ? ['Assault', 'Tactical'] : ['Devastator', 'Tactical'])))].filter(x => !dw[x]);
    const dwh =
      cdu && dwo.length
        ? `<p class="sm"><b>Doctrine Warfare:</b> Combat Doctrine mit dieser Doktrin kostete 0CP (einmal pro Schlacht je Doktrin, Sergeant in der Killzone)</p><div class="acts">${dwo.map(x => `<button data-a="f:dw" data-s="${s}" data-v="${x}">${x}: 1CP zurück</button>`).join('')}</div>`
        : '';
    if (!frOn() || !p.ct1) {
      if (dwh) h += `<div class="box"><h3 style="color:${col(s)}">${esc(pname(s))}: Doctrine Warfare</h3>${dwh}</div>`;
      return;
    }
    const pl = (p.ploys || []).find(x => x.n === 'Adaptive Tactics');
    const used = pl && G.used[s][pl.id];
    const cur = ctAct(s);
    h += `<div class="box"><h3 style="color:${col(s)}">${esc(pname(s))}: Chapter Tactics</h3>${ctDet(cur)}<p class="sm">Primär <b>${esc(p.ct1)}</b>, sekundär <b>${esc(cur[1] || '–')}</b>${cur[1] !== p.ct2 ? ' (Adaptive Tactics, bis zum Ende des TP)' : ''}.</p>${
      used
        ? `<p class="sm">Adaptive Tactics: neue sekundäre Chapter Tactic bis zum Ende des TP</p><div class="acts">${Object.keys(CTX)
            .filter(k => k !== p.ct1)
            .map(k => `<button data-a="f:adapt" data-s="${s}" data-v="${esc(k)}" class="${cur[1] === k ? 'done' : ''}">${esc(k)}</button>`)
            .join('')}</div>`
        : '<p class="hint">Mit dem Strategy Ploy Adaptive Tactics tauschst du die sekundäre bis zum Ende des TP.</p>'
    }${dwh}</div>`;
  });
  return h;
}
/* dice section */
function frOptHtml(w) {
  return (frOn() ? frOptF(w) : '') + abOptHtml(w);
}
function frOptF(w) {
  const d = D(),
    shoot = d.mode === 'shoot',
    s = w ? d.ds : d.as;
  let h = '';
  const ct = ctAct(s);
  if (ct.length) h += `<p class="hint">Chapter Tactics: ${ct.map(esc).join(', ')}</p>`;
  if (!w && shoot && ctO(s, dOp(0), 'Sharpshooter') && /bolt/i.test(d.aw.n || '')) {
    if (frActOf())
      h += `<p class="hint">Sharpshooter: ${frMoved() ? 'nicht aktiv (Charge, Fall Back oder Reposition ausgeführt)' : 'aktiv'}</p>`;
    else
      h += `<label class="ckl"><input type="checkbox" data-df="cond.mvd" ${d.cond.mvd ? 'checked' : ''}> Charge, Fall Back oder Reposition in dieser Aktivierung (Sharpshooter)</label>`;
  }
  if (w && shoot && ctO(s, dOp(1), 'Stealthy') && !(abCamo() && ctHas(s, 'Stealthy')))
    h += `<label class="f" style="margin-top:6px">Stealthy (Chapter Tactic)<select data-df="cond.stl"><option value="extra" ${d.cond.stl !== 'crit' ? 'selected' : ''}>1 zusätzlicher Cover-Save</option><option value="crit" ${d.cond.stl === 'crit' ? 'selected' : ''}>Cover-Save als Krit</option></select></label>`;
  if (w && isT(s, 'sanctifiers')) {
    const r = frOrator(s);
    h += `<p class="hint">${r ? 'ORATOR: ' + esc(r.name) : 'Noch kein ORATOR bestimmt.'}</p>`;
  }
  if (!w && !shoot && isT(s, 'goremonger')) {
    const a = frActOf(),
      G = g();
    const o = a && G.ops[a.s].find(x => x.id == a.id);
    if (o && o.gore != null && !a.rage) {
      const why = sgvWhy(a, o, 'rag');
      h += `<div class="row" style="margin-top:6px"><button data-a="f:sv" data-k="rag" ${why ? 'disabled' : ''} title="${esc(why)}">Rage nutzen (Gore Tank −1): +1 Atk</button></div>`;
    }
  }
  return h;
}
/* setup */
function frSetup() {
  return `<div class="box" style="margin-top:10px"><label class="ckl"><input type="checkbox" data-fr="on" ${frOn() ? 'checked' : ''}> <b>Fraktionsregeln einbeziehen</b></label><p class="hint">${frOn() ? 'An: Der Tracker wendet die Fraktionsregeln der Teams im Spielablauf und beim Würfeln an, z. B. Chapter Tactics, Astartes, Poison, Gore Tanks, Sermon und Blaze.' : 'Aus: schnelles Spiel ohne Fraktionsregeln. Die Teamregeln bleiben zum Nachlesen sichtbar, werden aber nicht angewendet.'}</p><label class="ckl"><input type="checkbox" data-fr="ab" ${abOn() ? 'checked' : ''}> <b>Fähigkeiten der Operatoren einbeziehen</b></label><p class="hint" style="margin-bottom:0">${abOn() ? 'An: Fähigkeiten und einzigartige Aktionen auf den Datenkarten werden angewendet, z. B. Iron Halo, Camo Cloak, Brutish, Miracle oder Medikit.' : 'Aus: Die Fähigkeiten stehen nur zum Nachlesen auf den Datenkarten.'}</p></div>`;
}
function ctSel(i) {
  const p = S.cfg.p[i];
  if (!frOn() || !isT(i, 'angel-of-death')) return '';
  const o = v =>
    `<option value="">Wählen …</option>${Object.keys(CTX)
      .map(x => `<option ${v === x ? 'selected' : ''}>${esc(x)}</option>`)
      .join('')}`;
  const vet = abOn() && p.roster.some(r => /^(asg|isg)$/.test(r.tpl));
  return `<div class="fg" style="margin-top:8px"><label class="f">Chapter Tactic (primär)<span class="selib"><select data-fr="ct1" data-i="${i}">${o(p.ct1)}</select>${ib('cts|' + i, 'Chapter Tactics erklären')}</span></label><label class="f">Chapter Tactic (sekundär)<select data-fr="ct2" data-i="${i}">${o(p.ct2)}</select></label>${vet ? `<label class="f">Chapter Veteran (nur der Sergeant)<select data-fr="ctv" data-i="${i}">${o(p.ctv)}</select></label>` : ''}</div>${p.ct1 && p.ct1 === p.ct2 ? '<p class="hint">Primär und sekundär sollten verschieden sein, dieselbe Tactic zweimal bringt nichts.</p>' : ''}`;
}
function frProblem() {
  if (!frOn()) return '';
  for (const i of [0, 1]) {
    const p = S.cfg.p[i];
    if (isT(i, 'angel-of-death') && (!p.ct1 || !p.ct2)) return 'Wähle die Chapter Tactics für ' + pname(i) + '.';
  }
  return '';
}
function frCtTxt(s) {
  const c = ctAct(s);
  return c.length ? ' (gewählt: ' + c.join(', ') + ')' : '';
}
function onFrField(t) {
  const k = t.dataset.fr,
    C = S.cfg;
  if (k === 'on') C.fr = t.checked;
  else if (k === 'ab') C.abl = t.checked;
  else if (/^ct[12v]$/.test(k)) C.p[+t.dataset.i][k] = t.value;
  save();
  render();
}
function frGoreKill(k, v, s) {
  if (frOn() && k && v && v.inc && !k.inc && isT(s, 'goremonger') && k.gore != null && k.gore < 2) {
    k.gore++;
    log(k.name + ': Gore Tank steigt');
  }
}

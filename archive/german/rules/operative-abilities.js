/* rules/operative-abilities: Abilities of single operatives */
/* ---------- operative abilities ---------- */
const UACT = {
  es: [['opt', 'Optics']],
  fight: [['fla', 'Flail']],
  mp: [
    ['mia', 'Poisonous Miasma'],
    ['vit', 'Putrescent Vitality'],
  ],
  bt: [['tra', 'Transfusion Ritual']],
  imp: [['gfu', 'Gore-Fuel']],
  inc: [['das', 'Dash and Spray']],
  cher: [['ince', 'Incentivise']],
  dca: [['tas', 'Trained Assassin']],
  salv: [['med', 'Medikit']],
};
const UTX = {
  opt: 'Bis zum Beginn seiner nächsten Aktivierung sind Gegner, auf die er schießt, nicht obscured.',
  fla: 'W3+2 Schaden an jedem anderen Operator sichtbar bis 2". Gegner mit W3 = 3 erhalten einen Poison-Token. Zählt als Fight-Aktion.',
  mia: 'Ein Gegner sichtbar bis 7" (oder ein gültiges Ziel) erhält einen Poison-Token; hat er schon einen, nimmt er 3 Schaden.',
  vit: 'Ein Verbündeter sichtbar bis 3": 2W6, bei genau 7 erhält er 7 Wunden zurück, sonst so viele wie der höhere W6. Einmal pro TP.',
  tra: 'Eigenen Gore Tank senken, um den eines anderen Goremongers bis 8" zu erhöhen.',
  gfu: 'Gore Tank senken: Der Fleshskewer hat Severe, bis er ihn nutzt.',
  das: 'Freier Dash und freier Shoot mit Dual autopistols (focused), in beliebiger Reihenfolge.',
  ince: 'Ein anderer Sanctifier sichtbar bis 2" (nicht Confessor, Death Cult Assassin, Miraculist oder ORATOR) hat APL +1 bis zum Ende seiner nächsten Aktivierung.',
  tas: 'Wechselt seine Order.',
  med: 'Ein Sanctifier in seiner Kontrollreichweite erhält bis zu 2W3 Wunden zurück.',
};
function uaWhy(a, o, k) {
  if (a.acts.some(x => x[0] === 'ua:' + k || (k === 'fla' && x[2] === 'Flail'))) return 'Schon in dieser Aktivierung';
  if ((k === 'fla' || k === 'das') && o.order === 'C') return 'Nicht mit Conceal-Order';
  if (k === 'fla' && a.acts.filter(x => x[0] === 'fgt').length && !frTwice(a, 'fgt')) return 'Schon gekämpft';
  if (k === 'vit' && o.pvTP === g().tp) return 'Einmal pro TP';
  if ((k === 'tra' || k === 'gfu') && (!frOn() || !o.gore)) return frOn() ? 'Gore Tank leer' : 'Nur mit Fraktionsregeln';
  return '';
}
function uaTargets(a, o, k) {
  const G = g(),
    s = a.s;
  if (k === 'mia') return alive(1 - s);
  if (k === 'vit') return alive(s);
  if (k === 'tra') return alive(s).filter(x => x.id != o.id && x.gore != null && x.gore < 2);
  if (k === 'ince') {
    const r = frOrator(s);
    return alive(s).filter(x => x.id != o.id && !/^(conf|dca|mira)$/.test(x.tpl) && !(r && r.id == x.id));
  }
  if (k === 'med') return alive(s);
  return [];
}
function abActHtml(a, o) {
  if (!abOn()) return '';
  const t = tplOf(a.s, o);
  let h = '';
  const s = a.s,
    G = g();
  const U = UACT[o.tpl] || [],
    ap = actAP(),
    apl = a.ca ? 1 : frApl(a, o);
  if (U.length)
    h += `<div class="box" style="margin-bottom:8px"><h3>Einzigartige Aktionen</h3><div class="acts">${U.map(([k, n]) => {
      const w = uaWhy(a, o, k) || (ap + 1 > apl ? 'Nicht genug AP' : '');
      return `<button data-a="f:ua" data-k="${k}" title="${esc(w || UTX[k])}" ${w ? 'disabled' : ''}>${esc(n)}<i>1AP</i></button>`;
    }).join('')}</div>${
      a.uaPick
        ? `<p class="sm" style="margin:6px 0 2px">Ziel wählen:</p><div class="acts">${
            uaTargets(a, o, a.uaPick)
              .map(
                x =>
                  `<button data-a="f:tg" data-s="${G.ops[0].includes(x) ? 0 : 1}" data-id="${x.id}">${esc(x.name)} <i>${x.w}/${x.mw} W</i></button>`,
              )
              .join('') || '<span class="hint">Kein passendes Ziel.</span>'
          }</div>`
        : ''
    }${a.fla ? `<p class="sm">Flail: ${a.fla.map((r, i) => `${i + 1}. W3 = ${r} → ${r + 2} Schaden${r === 3 ? ' + Poison (Gegner)' : ''}`).join(' · ')}</p><div class="row"><button data-a="f:fla" style="min-height:34px;padding:2px 10px">Nächsten Operator würfeln</button></div><p class="hint">Den Schaden bei den Operatoren unter „Wunden eintragen“ abziehen.</p>` : ''}${a.uaM ? `<p class="sm"><b>${esc(a.uaM)}</b></p>` : ''}<ul class="sm rl">${U.map(([k, n]) => `<li><b>${esc(n)}:</b> ${esc(UTX[k])}</li>`).join('')}</ul></div>`;
  const B = [];
  if (o.tpl === 'cap' && !a.ca) {
    const used = G.hlTP && G.hlTP[s] === G.tp;
    B.push(`<button data-a="f:hl" ${used ? 'disabled' : ''}>Heroic Leader: nächster Firefight Ploy 0CP</button>`);
  }
  if (o.tpl === 'asp' && a.acts.some(x => x[0] === 'fgt')) {
    const used = o.obTP === G.tp;
    B.push(`<button data-a="f:ob" ${used ? 'disabled' : ''}>Obsessive Bloodlust: freier Charge (max. 2")</button>`);
  }
  const opp = 1 - s,
    cf = isT(opp, 'sanctifiers') && alive(opp).find(x => x.tpl === 'conf');
  if (cf && !(G.cdUsed && G.cdUsed[opp]))
    B.push(`<button data-a="f:cd" data-s="${opp}">Commanding Declamation würfeln (${esc(pname(opp))})</button>`);
  if (B.length || a.abM)
    h += `<div class="row" style="margin:0 0 8px">${B.join('')}</div>${a.abM ? `<p class="sm"><b>${esc(a.abM)}</b></p>` : ''}`;
  const nt = [];
  if (isT(opp, 'sanctifiers') && alive(opp).some(x => x.tpl === 'drill') && frApl(a, o) > o.apl)
    nt.push('<b>Null Skull:</b> Bis 4" vom Drill Abbot gibt es keine APL-Erhöhungen.');
  if (o.incv) nt.push('<b>Incentivise:</b> APL +1 bis zum Ende dieser Aktivierung.');
  if (o.optics) nt.push('<b>Optics:</b> aktiv.');
  if (o.gf) nt.push('<b>Gore-Fuel:</b> Fleshskewer hat Severe.');
  if (nt.length) h += `<p class="hint">${nt.join(' ')}</p>`;
  if (t && t.ab && t.ab.length)
    h += `<details class="sm" style="margin-bottom:8px"><summary>Fähigkeiten: ${t.ab.map(x => esc(x[0])).join(', ')}</summary><ul class="rl">${t.ab.map(x => `<li><b>${esc(x[0])}:</b> ${esc(x[1])}</li>`).join('')}</ul></details>`;
  return h;
}
function abOptHtml(w) {
  if (!abOn()) return '';
  const d = D(),
    shoot = d.mode === 'shoot',
    o = dOp(w),
    s = w ? d.ds : d.as,
    O = dOpt(w);
  if (!o && !isT(s, 'sanctifiers')) return '';
  const it = [];
  if (o && /^(cap|her)$/.test(o.tpl) && !o.ihU)
    it.push([
      'ih',
      (o.tpl === 'cap' ? 'Iron Halo' : 'Impending Apotheosis') + ': Schaden eines normalen Treffers ignorieren (einmal pro Schlacht)',
    ]);
  if (o && o.tpl === 'miss') it.push(['stw', 'Mehr als 6" von anderen Verbündeten (Spread the Word): Severe']);
  if (o && o.tpl === 'st' && !shoot) it.push(['rts', 'Rooftop Stalker: Vantage-Bedingung erfüllt (Relentless)']);
  if (w && shoot && isT(s, 'sanctifiers') && alive(s).some(x => x.tpl === 'salv'))
    it.push(['cvf', 'Conversion Field: Schütze über 6" entfernt, Ziel bis 6" vom Salvationist (Save +1)']);
  if (isT(s, 'sanctifiers') && alive(s).some(x => x.tpl === 'drill') && (w ? d.cond.injD : d.cond.injA))
    it.push(['sch', 'Bis 6" vom Drill Abbot: Verletzung ignorieren']);
  let h = it.length
    ? `<div class="row" style="margin-top:6px">${it.map(([k, l]) => `<label class="ckl"><input type="checkbox" data-df="opt.${w}.${k}" ${O[k] ? 'checked' : ''}> ${l}</label>`).join('')}</div>`
    : '';
  const n = [];
  if (o && o.tpl === 'sk') n.push('<b>Brutish:</b> Krit-Schaden gegen ihn zählt als normaler Schaden.');
  if (o && o.tpl === 'es' && w && shoot) n.push('<b>Camo Cloak:</b> Saturate wird ignoriert, er hat Stealthy.');
  if (o && o.tpl === 'mira' && !o.mir) n.push('<b>Miracle:</b> Die erste Ausschaltung überlebt er mit 1 Wunde.');
  if (o && o.tpl === 'miss') n.push('<b>Holy Relic:</b> Mit heiligem Relikt profitiert er immer von der Sermon.');
  if (o && o.tpl === 'prea') n.push('<b>Defend the Faith:</b> Kontrolliert er einen Marker, profitiert er von der Sermon.');
  if (o && o.tpl === 'cher' && w && shoot) n.push('<b>Cherub:</b> Mit Conceal-Order in Deckung kein gültiges Ziel (außer bis 2").');
  if (o && o.tpl === 'dca' && !shoot) n.push('<b>Bladed Stance:</b> Kann einen Erfolg zuerst zum Blocken nutzen.');
  if (o && o.tpl === 'pers' && !shoot) n.push('<b>Fanatical Retribution:</b> Wird er ausgeschaltet, schlägt er noch einmal zu.');
  if (n.length) h += `<p class="hint">${n.join(' ')}</p>`;
  return h;
}
function abShotNotes(A, X) {
  if (!abOn()) return '';
  const d = D(),
    o = dOp(0);
  if (!o) return '';
  let h = '';
  if (o.tpl === 'imp' && /fleshskewer/i.test(d.aw.n || '') && X.best.remC + X.best.remN)
    h += `<p class="hint"><b>Drag:</b> Ziel bis ${2 * (X.best.remC + X.best.remN)}" zum Impaler ziehen (2 × ungeblockte Erfolge, so nah wie möglich). Danach darfst du ungeblockte Erfolge verwerfen.</p>`;
  return h;
}
function abMir(o, nw) {
  if (nw > 0) return nw;
  if (abOn() && o.tpl === 'mira' && !o.mir) {
    o.mir = 1;
    log(o.name + ': Miracle, bleibt mit 1 Wunde im Spiel und darf einen freien Dash oder Fall Back (max. 3") ausführen');
    return 1;
  }
  return 0;
}
function abHL(s, x) {
  const G = g();
  return abOn() && !!(G && x && x.t === 'F' && x.id !== 'cr' && G.hlFree && G.hlFree[s]);
}
function abPend(k, s, n, txt) {
  const G = g();
  G.pend = G.pend || [];
  G.pend.push({ k, s, n, txt, id: uid() });
}
function abPendHtml() {
  const G = g();
  if (!G || !G.pend || !G.pend.length) return '';
  return G.pend
    .map((p, i) => {
      let b = '';
      if (p.k === 'ith')
        b = alive(p.s)
          .filter(x => x.gore != null && x.gore < 2)
          .map(x => `<button data-a="f:pend" data-i="${i}" data-id="${x.id}">${esc(x.name)}: Tank +1</button>`)
          .join('');
      else b = `<button class="pri" data-a="f:pend" data-i="${i}">Anwenden</button>`;
      return `<div class="box" style="border-color:${col(p.s)}"><p class="sm" style="margin:0 0 6px">${esc(p.txt)}</p><div class="row">${b}<button data-a="f:pendx" data-i="${i}">Verwerfen</button></div></div>`;
    })
    .join('');
}
/* after damage was applied in the dice section */
function abAfter(att, def, as, ds, wa, dmg, crit) {
  if (!def) return;
  const wasP = def._pois;
  delete def._pois;
  if (!abOn()) return;
  const G = g();

  if (frOn() && wasP && dmg > 0 && isT(1 - ds, 'plague-marines')) {
    const ch = alive(1 - ds).find(x => x.tpl === 'champ');
    if (ch)
      abPend(
        'gfb',
        1 - ds,
        dmg,
        'Grandfather’s Blessing: ' +
          def.name +
          ' (mit Poison-Token) verliert ' +
          dmg +
          ' Wunden. Ist ' +
          ch.name +
          ' bis 7" entfernt, erhält er bis zu ' +
          Math.min(dmg, 3) +
          ' Wunden zurück (max. 3 pro TP).',
      );
  }
  if (!att) return;
  if (def.inc && att.tpl === 'sk' && /chainaxe/i.test(wa.n || '') && att.csTP !== G.tp) {
    att.csTP = G.tp;
    G.cp[as]++;
    log(att.name + ': Claim Skull, +1CP');
  }
  if (frOn() && att.tpl === 'bt' && dmg > 0 && /ritual blade/i.test(wa.n || '') && att.gore != null && att.gore < 2) {
    att.gore++;
    log(att.name + ': Ritual, Gore Tank steigt');
  }
  if (frOn() && att.tpl === 'inc' && def.inc && D().mode === 'shoot')
    abPend(
      'ith',
      as,
      0,
      'Incite the Hunt: ' +
        att.name +
        ' hat ' +
        def.name +
        ' auf mehr als 2" ausgeschaltet? Dann den Gore Tank eines Goremongers bis 8" vom Ziel erhöhen.',
    );
  if (frOn() && att.tpl === 'inc' && dmg > 0 && !def.inc && /dual autopistols/i.test(wa.n || '')) {
    def.tok = def.tok || {};
    if (!def.tok.bleed) {
      def.tok.bleed = 1;
      log(def.name + ' erhält einen Bleeding-Token');
    }
  }
  if (att.gf && /fleshskewer/i.test(wa.n || '')) delete att.gf;
  if (def.inc && def.st === 'R' && isT(ds, 'sanctifiers')) {
    const r = alive(ds).find(x => x.tpl === 'reli');
    if (r && r.icdTP !== G.tp)
      abPend(
        'icd',
        ds,
        0,
        'Imperial Cult Devotion: ' +
          def.name +
          ' war bereit. Ist ' +
          r.name +
          ' bis 6" und sichtbar, darf er vor dem Entfernen eine freie Aktion (kein Fight) ausführen und dafür die Order wechseln.',
      );
  }
}
function onFrClick(k, t) {
  const G = g();
  if (!G) return false;
  const s = +t.dataset.s;
  const ao = () => G.act && G.ops[G.act.s].find(x => x.id == G.act.id);
  const fo = (ss, id) => G.ops[ss].find(x => x.id == id);
  switch (k) {
    case 'ora': {
      push();
      G.orator = G.orator || {};
      G.orator[s] = t.dataset.id;
      const o = fo(s, t.dataset.id);
      log(pname(s) + ': ORATOR ist ' + (o ? o.name : ''));
      return true;
    }
    case 'adapt': {
      push();
      G.ctTmp = G.ctTmp || {};
      G.ctTmp[s] = { tp: G.tp, v: t.dataset.v };
      log(pname(s) + ': Adaptive Tactics → ' + t.dataset.v);
      return true;
    }
    case 'dw': {
      push();
      G.dw = G.dw || {};
      G.dw[s] = G.dw[s] || {};
      G.dw[s][t.dataset.v] = 1;
      G.cp[s]++;
      log(pname(s) + ': Doctrine Warfare (' + t.dataset.v + '), 1CP zurück');
      return true;
    }
    case 'gore': {
      const o = fo(s, t.dataset.id);
      if (!o || o.gore >= 2) return false;
      push();
      o.gore++;
      log(o.name + ': Gore Tank steigt');
      return true;
    }
    case 'kf': {
      const a = G.act,
        o = ao();
      if (!o || o.gore || a.kf) return false;
      push();
      a.kf = 1;
      o.gore = 1;
      log(o.name + ': Khorne’s Favour, Gore Tank steigt');
      return true;
    }
    case 'bleed': {
      const o = ao(),
        e = fo(1 - G.act.s, t.dataset.id);
      if (!o || !e || o.gore >= 2) return false;
      push();
      e.tok.bleed = 0;
      o.gore++;
      log(o.name + ': Bleeding-Token von ' + e.name + ' genutzt, Gore Tank steigt');
      return true;
    }
    case 'sv': {
      const a = G.act,
        o = ao();
      const kk = t.dataset.k;
      if (!o || sgvWhy(a, o, kk)) return false;
      push();
      o.gore--;
      a.sgv = (a.sgv || []).concat(kk);
      let m = SGV.find(x => x[0] === kk)[1];
      if (kk === 'rej') {
        const r = Math.ceil(d6() / 2) + 1,
          w0 = o.w;
        o.w = Math.min(o.mw, o.w + r);
        m += ': W3+1 = ' + r + ', ' + (o.w - w0) + ' Wunden zurück';
      } else if (kk === 'man') {
        o.mania = 1;
        m += ': APL +1';
      } else if (kk === 'fur') {
        a.fury = 1;
        m += ': zweiter Fight gratis';
      } else if (kk === 'rak') m += ': W3 = ' + Math.ceil(d6() / 2) + ' Schaden an einem Gegner in Kontrollreichweite';
      else if (kk === 'sur') m += ': +1" Move';
      else if (kk === 'rag') {
        a.rage = 1;
        m += ': +1 Atk im nächsten Fight';
      }
      a.sgvl = m;
      log(o.name + ': ' + m);
      return true;
    }
    case 'blz6': {
      const a = G.act,
        o = ao();
      if (!o) return false;
      push();
      const r = d6();
      a.blzM = 'Blaze: W6 = ' + r + (r >= 3 ? ', Token entfernt' : ', Token bleibt');
      if (r >= 3) o.tok.blaze = 0;
      log(o.name + ': ' + a.blzM);
      return true;
    }
    case 'blzapl': {
      const a = G.act,
        o = ao();
      if (!o) return false;
      push();
      a.blzA = 1;
      o.tok.blaze = 0;
      a.blzM = 'Blaze: APL −1 bis zum Ende der Aktivierung, Token entfernt';
      log(o.name + ': ' + a.blzM);
      return true;
    }
    case 'ua': {
      const a = G.act,
        o = ao(),
        kk = t.dataset.k;
      if (!o || uaWhy(a, o, kk)) return false;
      const n = (UACT[o.tpl].find(x => x[0] === kk) || [0, kk])[1];
      push();
      a.acts.push([kk === 'fla' ? 'fgt' : 'ua:' + kk, 1, n]);
      a.uaM = '';
      a.uaPick = null;
      log(o.name + ': ' + n);
      if (kk === 'opt') {
        o.optics = 1;
        a.uaM = 'Optics aktiv bis zur nächsten Aktivierung';
      } else if (kk === 'fla') {
        a.fla = [Math.ceil(d6() / 2)];
      } else if (kk === 'gfu') {
        o.gore--;
        o.gf = 1;
        a.uaM = 'Gore Tank sinkt, Fleshskewer hat Severe';
      } else if (kk === 'tas') {
        o.order = o.order === 'E' ? 'C' : 'E';
        a.uaM = 'Order gewechselt: ' + (o.order === 'E' ? 'Engage' : 'Conceal');
      } else if (kk === 'das') {
        a.uaM = 'Freier Dash und freier Shoot (Dual autopistols, focused)';
        diceFromAct('sht');
      } else a.uaPick = kk;
      return true;
    }
    case 'fla': {
      const a = G.act;
      if (!a || !a.fla) return false;
      push();
      a.fla.push(Math.ceil(d6() / 2));
      return true;
    }
    case 'tg': {
      const a = G.act,
        o = ao(),
        kk = a && a.uaPick,
        x = fo(s, t.dataset.id);
      if (!o || !kk || !x) return false;
      push();
      a.uaPick = null;
      let m = '';
      if (kk === 'mia') {
        if (!frOn()) m = x.name + ' erhält einen Poison-Token (nur mit Fraktionsregeln verfolgt)';
        else if (x.tok && x.tok.poison) {
          x._pois = 1;
          const w0 = x.w;
          x.w = abMir(x, x.w - 3);
          if (!x.w) x.inc = true;
          m = x.name + ' hat schon Poison und nimmt 3 Schaden';
          abAfter(o, x, a.s, s, { n: '' }, w0 - x.w, 0);
        } else {
          x.tok = x.tok || {};
          x.tok.poison = 1;
          m = x.name + ' erhält einen Poison-Token';
        }
      } else if (kk === 'vit') {
        const r1 = d6(),
          r2 = d6(),
          hl = r1 + r2 === 7 ? 7 : Math.max(r1, r2),
          w0 = x.w;
        x.w = Math.min(x.mw, x.w + hl);
        o.pvTP = G.tp;
        m = `2W6 = ${r1} + ${r2}: ${x.name} erhält ${x.w - w0} Wunden zurück`;
      } else if (kk === 'tra') {
        o.gore--;
        x.gore++;
        m = x.name + ': Gore Tank steigt, ' + o.name + ': Gore Tank sinkt';
      } else if (kk === 'ince') {
        x.incv = 1;
        m = x.name + ': APL +1 bis zum Ende seiner nächsten Aktivierung';
      } else if (kk === 'med') {
        const r1 = Math.ceil(d6() / 2),
          r2 = Math.ceil(d6() / 2),
          w0 = x.w;
        x.w = Math.min(x.mw, x.w + r1 + r2);
        m = `2W3 = ${r1 + r2}: ${x.name} erhält ${x.w - w0} Wunden zurück`;
      }
      a.uaM = m;
      log(m);
      return true;
    }
    case 'hl': {
      push();
      G.hlTP = G.hlTP || {};
      G.hlFree = G.hlFree || {};
      G.hlTP[G.act.s] = G.tp;
      G.hlFree[G.act.s] = 1;
      G.act.abM =
        'Heroic Leader: Der nächste Firefight Ploy kostet 0CP (nicht Command Re-roll), wenn der Captain der betroffene Operator ist.';
      log(G.act.abM);
      return true;
    }
    case 'ob': {
      const o = ao();
      if (!o) return false;
      push();
      o.obTP = G.tp;
      G.act.abM = 'Obsessive Bloodlust: freier Charge, höchstens 2" (nur wenn kein Gegner mehr in Kontrollreichweite)';
      log(o.name + ': ' + G.act.abM);
      return true;
    }
    case 'cd': {
      const o = ao();
      if (!o) return false;
      push();
      const r = d6(),
        ap = frApl(G.act, o);
      const ok = r > ap;
      G.act.abM =
        'Commanding Declamation: W6 = ' +
        r +
        (ok
          ? ' > APL ' +
            ap +
            ': Diese Aktion ist nicht möglich (AP verfallen, ein Counteract endet). Die Regel ist für diese Schlacht verbraucht.'
          : ' ≤ APL ' + ap + ': kein Effekt');
      if (ok) {
        G.cdUsed = G.cdUsed || {};
        G.cdUsed[s] = 1;
      }
      log(G.act.abM);
      return true;
    }
    case 'pend': {
      const p = (G.pend || [])[+t.dataset.i];
      if (!p) return false;
      push();
      G.pend.splice(+t.dataset.i, 1);
      if (p.k === 'gfb') {
        const ch = alive(p.s).find(x => x.tpl === 'champ');
        if (ch) {
          G.gfb = G.gfb || {};
          const u = G.gfb.tp === G.tp ? G.gfb.n : 0;
          const hl = Math.min(p.n, 3 - u, ch.mw - ch.w);
          ch.w += Math.max(0, hl);
          G.gfb = { tp: G.tp, n: u + Math.max(0, hl) };
          log(ch.name + ': Grandfather’s Blessing, ' + Math.max(0, hl) + ' Wunden zurück');
        }
      } else if (p.k === 'ith') {
        const x = fo(p.s, t.dataset.id);
        if (x && x.gore < 2) {
          x.gore++;
          log(x.name + ': Incite the Hunt, Gore Tank steigt');
        }
      } else if (p.k === 'icd') {
        const r = alive(p.s).find(x => x.tpl === 'reli');
        if (r) r.icdTP = G.tp;
        log('Imperial Cult Devotion genutzt');
      }
      return true;
    }
    case 'pendx': {
      push();
      (G.pend || []).splice(+t.dataset.i, 1);
      return true;
    }
  }
  return false;
}
function abFanat(F, W, un) {
  if (!abOn() || F.fanatUsed) return null;
  for (const s of [0, 1]) {
    if (W[s] - F.dmg[s] <= 0 && un(s) && W[1 - s] - F.dmg[1 - s] > 0 && abO(s, 'pers')) return s;
  }
  return null;
}
function abFightHint(F, s) {
  if (!abOn()) return '';
  let h = '';
  if (F.fanat === s)
    h +=
      '<p class="hint"><b>Fanatical Retribution:</b> Der Persecutor schlägt vor dem Entfernen noch einmal mit einem offenen Erfolg zu.</p>';
  if (F.bs === s) h += '<p class="hint"><b>Bladed Stance:</b> Diesen Erfolg zum Blocken nutzen.</p>';
  if (!F.log.length && !F.bsUsed && F.turn === 0 && abO(1, 'dca') && F.tok[1].some(t => !t.u))
    h += '<div class="row" style="margin:4px 0"><button data-a="d-bs">Bladed Stance: Verteidiger blockt zuerst</button></div>';
  return h;
}
function abEndAct(o) {
  if (o && o.incvA) {
    delete o.incv;
    delete o.incvA;
  }
}

const WRX = { Balanced: 'Balanced: Du darfst einen Angriffswürfel neu würfeln.' };
const GENX = {
  crit: [
    'Crit Op',
    'Die gemeinsame Mission beider Spieler. Sie legt fest, wie Ziel-Marker gewertet werden und welche Missionsaktionen es gibt. Aus einer Op sind höchstens 6 VP möglich.',
  ],
  tac: [
    'Tac Op',
    'Jeder Spieler wählt verdeckt eine Tac Op aus den Archetypen seines Teams. Sie bleibt verdeckt, bis die Aufdecken-Bedingung auf ihrer Karte eintritt. Aus einer Op sind höchstens 6 VP möglich.',
  ],
  kill: [
    'Kill Op',
    'Du startest ohne Kill Grade. Mit jedem ausgeschalteten Gegner steigt er, bis Grade 5. Jeder neue Grade bringt 1 VP. Am Ende der Schlacht gibt es 1 VP mehr, wenn dein Grade höher ist als der des Gegners. Wie viele Kills ein Grade braucht, hängt von der Startzahl gegnerischer Operatoren ab (Tabelle im Tab Wertung). Aus einer Op sind höchstens 6 VP möglich.',
  ],
  prim: [
    'Primary Op',
    'Pflicht-Gambit im ersten Turning Point: Jeder wählt verdeckt Crit Op, Kill Op oder Tac Op als Primary Op. Am Ende der Schlacht decken beide gleichzeitig auf und erhalten zusätzlich die Hälfte der VP, die sie aus dieser Op erzielt haben, aufgerundet.',
  ],
  cr: [
    'Command Re-roll',
    'Firefight Ploy aus den Core Rules für 1CP, für jedes Team verfügbar. Nach einem Angriffs- oder Verteidigungswurf würfelst du einen deiner Würfel neu. Ein Würfel darf nie mehr als einmal neu gewürfelt werden.',
  ],
};
const ib = (k, lab) =>
  `<button type="button" class="ib" data-a="info" data-k="${esc(k)}" aria-label="${esc(lab || 'Regel erklären')}" title="${esc(lab || 'Regel erklären')}">i</button>`;
const opKey = n => 'o|' + (pve() ? 'joint' : S.cfg.pack) + '|' + n;
function srcLinks(team) {
  const t = team && team !== 'custom' ? team : '';
  return `<p class="hint isrc">${t && GWPDF[t] ? xlnk(GWPDF[t], 'Offizielle Team-Regeln (PDF)') + ' · ' : xlnk(GWDL, 'Offizielle Downloads') + ' · '}${lnk('kill-teams/' + t, 'Volltext auf Wahapedia')}</p>`;
}
function chText(pl, v, d) {
  if (pl === 'Combat Doctrine' && CDX[v]) return CDX[v] + ' ' + WRX.Balanced;
  if (pl === 'Adaptive Tactics' && CTX[v]) return CTX[v];
  return d || '';
}
function ployInfo(s, n) {
  const p = S.cfg.p[s] || {};
  const X = plx(s, n);
  const x = (p.ploys || []).find(y => y.n === n) || {};
  const td = TD[p.team];
  const tp = x.t || (td && (td.ploys.find(y => y[0] === n) || [])[1]) || 'S';
  const ul = a => `<ul class="rl">${a.map(z => `<li>${esc(z)}</li>`).join('')}</ul>`;
  let h = '';
  if (X) {
    if (X.w) h += `<p><b>Wann:</b> ${esc(X.w)}</p>`;
    h += `<p class="ih">Wirkung</p>${ul(X.e)}`;
    if (X.ch)
      h += `<p class="ih">${n === 'Combat Doctrine' ? 'Doktrinen' : n === 'Adaptive Tactics' ? 'Chapter Tactics' : 'Auswahl'}</p><dl class="idl">${X.ch.map(([v, d]) => `<dt>${esc(v)}</dt><dd>${esc(chText(n, v, d))}</dd>`).join('')}</dl>`;
    if (X.x && !(n === 'Adaptive Tactics')) h += `<p class="hint">${esc(X.x)}</p>`;
    if (X.dn) h += `<p><b>Beim Würfeln:</b> ${esc(X.dn)}</p>`;
    h += `<p class="hint">${tp === 'F' ? 'Einsatz einmal pro Turning Point.' : 'Dauer: ' + esc(X.du || 'bis zum Ende des Turning Points.')}${X.no1 ? ' Nicht im ersten Turning Point einsetzbar.' : ''}</p>`;
  } else
    h += `<p>${esc(x.d || (td && (td.ploys.find(y => y[0] === n) || [])[2]) || 'Für dieses Team sind keine ausführlichen Regeln hinterlegt. Den Text findest du auf deiner Ploy-Karte.')}</p>`;
  return {
    t: n,
    s: `${tp === 'F' ? 'Firefight Ploy' : 'Strategy Ploy'} · ${x.c != null ? +x.c : 1}CP · ${esc(p.team && TEAM[p.team] ? TEAM[p.team] : pname(s))}`,
    h: h + srcLinks(p.team),
  };
}
function findTacIn(P, n) {
  if (!P || !P.tac) return null;
  for (const a of ARCH) for (const t of P.tac[a] || []) if (t[0] === n) return [a].concat(t);
  return null;
}
function opInfo(pk, n) {
  const P = PACKS[pk];
  if (!P) return null;
  const c = (P.crit || []).find(x => x[0] === n);
  const tc = c ? null : findTacIn(P, n);
  if (!c && !tc) return null;
  const X = OPX[pk] && OPX[pk][n];
  const ul = a => `<ul class="rl">${a.map(z => `<li>${esc(z)}</li>`).join('')}</ul>`;
  let h = '';
  if (tc) h += `<p><b>Aufdecken:</b> ${esc((X && X.rev) || tc[2])}</p>`;
  if (X) {
    if (X.add) h += `<p class="ih">Zusatzregeln</p>${ul(X.add)}`;
    if (X.act)
      h +=
        `<p class="ih">Missionsaktion${X.act.length > 1 ? 'en' : ''}</p>` +
        X.act
          .map(
            ([an, ap, ef, re]) =>
              `<div class="iact"><p><b>${esc(an)}</b> <span class="chip">${esc(ap)}</span></p><p>${esc(ef)}</p>${re ? `<p class="hint">${esc(re)}</p>` : ''}</div>`,
          )
          .join('');
    h += `<p class="ih">Siegpunkte</p>${ul(X.vp)}`;
    if (X.n) h += `<p class="hint">${esc(X.n)}</p>`;
  } else {
    h += c ? `<p>${esc(c[1])}</p>` : `<p><b>Siegpunkte:</b> ${esc(tc[3])}</p>`;
    h += `<p class="hint">Kurzfassung. Den vollständigen Text findest du auf deiner Karte aus ${esc(P.n)}.</p>`;
  }
  h += `<p class="hint">Aus einer Op erzielt jeder Spieler höchstens 6 VP.</p><p class="hint isrc">${lnk(P.url, P.n + ' auf Wahapedia')} · ${xlnk(GWDL, 'Offizielle Downloads und Update-Logs')}</p>`;
  return { t: n, s: c ? `Crit Op · ${esc(P.n)}` : `Tac Op · ${esc(tc[0])} · ${esc(P.n)}`, h };
}

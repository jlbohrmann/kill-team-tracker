/* rules/equipment-info: Long equipment explanations */
/* ===== Ausrüstung: ausführliche Erklärungen (eigene Worte, nach den offiziellen Regeln) ===== */
const EQ_SET =
  'Vor der Schlacht ganz im eigenen Gebiet auf den Boden stellen, mehr als 2" von anderem Ausrüstungs-Gelände, Zugangspunkten und Accessible-Terrain.';
const EQX = {
  ammo: {
    t: 'Marker',
    e: [
      'Vor der Schlacht legst du einen Ammo-Cache-Marker ganz in dein Gebiet.',
      'Missionsaktion <b>Ammo Resupply (0AP)</b>: Ein Ammo-Cache-Marker, den der Operator kontrolliert, wird für dieses TP benutzt. Bis zum Beginn des nächsten TP darf dieser Operator beim Schießen mit einer Waffe seiner Datenkarte einen Angriffswürfel neu würfeln.',
      'Nicht in gegnerischer Kontrollreichweite, nur an deinem eigenen Marker und nur, wenn er in diesem TP noch nicht benutzt wurde.',
    ],
  },
  razor: {
    t: 'Gelände: Exposed, Obstructing',
    e: [EQ_SET, '<b>Obstructing:</b> Überquert ein Operator den Draht innerhalb 1" davon, zählt die Strecke 1" mehr.'],
  },
  comms: {
    t: 'Marker',
    e: [
      'Vor der Schlacht legst du einen Comms-Device-Marker ganz in dein Gebiet.',
      'Solange ein eigener Operator ihn kontrolliert, gelten die Distanzen seiner SUPPORT-Regeln für eigene Operatoren um 3" weiter (aus „bis 6"“ wird „bis 9"“).',
      'Die Comms-Device-Marker des Gegners nützen dir nichts.',
    ],
  },
  mines: {
    t: 'Marker',
    e: [
      'Vor der Schlacht legst du einen Mines-Marker ganz in dein Gebiet, mehr als 2" von anderen Markern, Zugangspunkten und Accessible-Terrain.',
      'Kommt der Marker zum ersten Mal in die Kontrollreichweite eines Operators, egal welcher Seite, wird er entfernt und dieser Operator nimmt W3+3 Schaden.',
    ],
  },
  lbar: { t: 'Gelände: Light, Füße Insignificant und Exposed', e: ['Zwei leichte Barrikaden.', EQ_SET] },
  hbar: {
    t: 'Gelände: Heavy',
    e: [
      'Eine schwere Barrikade.',
      'Vor der Schlacht ganz innerhalb 4" deiner Drop Zone auf den Boden stellen, mehr als 2" von anderem Ausrüstungs-Gelände, Zugangspunkten und Accessible-Terrain.',
    ],
  },
  ladder: {
    t: 'Gelände: Insignificant, Exposed',
    e: [
      'Zwei Leitern. Vor der Schlacht ganz in deinem Gebiet aufrecht an Gelände von mindestens 2" Höhe stellen, mehr als 2" von anderem Ausrüstungs-Gelände und mehr als 1" von Türen und Zugangspunkten.',
      'Operatoren dürfen durch Leitern hindurchgehen (aber nicht darauf enden) oder an ihnen klettern.',
      'Einmal pro Aktion: Klettert ein Operator an dem Geländeteil hoch, an dem die Leiter lehnt, und ist die Leiter die ganze Zeit in seiner Kontrollreichweite, zählt der Höhenunterschied als 1". Klettert er danach an etwas anderem weiter, zählt das normal.',
    ],
  },
  pbar: {
    t: 'Gelände: Light, Protective, Portable',
    e: [
      'Eine tragbare Barrikade, Füße Insignificant und Exposed. ' + EQ_SET,
      '<b>Protective:</b> Wer in Deckung durch die Barrikade ist, verbessert seinen Save um 1 (höchstens 2+).',
      '<b>Portable:</b> Sie gibt nur Deckung, solange ein Operator mit ihr verbunden ist und der Schild zwischen ihm und dem Schützen liegt (die Füße zählen nicht). Verbunden heißt: Er steht innen an der Barrikade (Rules Commentary Nov. 2026).',
      'Aktion <b>Move with Barricade (1AP)</b>: wie Reposition, aber höchstens Move −2", ohne Klettern, Fallen, Springen oder Versetzen durch Teamregeln. Danach wird die Barrikade wieder an ihn gestellt, nicht bis 2" von anderem Ausrüstungs-Gelände, Zugangspunkten oder Accessible-Terrain; geht das nicht, entfällt sie. Zählt als Reposition. Nicht in gegnerischer Kontrollreichweite und nicht in einer Aktivierung mit Fall Back oder Charge.',
    ],
  },
  smoke: {
    t: 'Utility Grenades',
    e: [
      'Bei dieser Option wählst du zwei Utility Grenades: 2 Smoke, 2 Stun oder je 1. So oft darf dein Team die jeweilige Aktion in der Schlacht ausführen.',
      'Aktion <b>Smoke Grenade (1AP)</b>: Lege einen Smoke-Marker bis 6" vom Operator, sichtbar für ihn oder auf der Vantage-Fläche eines sichtbaren Geländeteils. Der Rauch reicht 1" waagrecht und beliebig hoch, aber nicht nach unten.',
      'Wer ganz im Rauch steht, ist für Operatoren mehr als 2" entfernt obscured, und umgekehrt. Schießt man auf einen Gegner ganz im Rauch, wird Piercing 2 zu Piercing 1 und Piercing Crits 2 zu Piercing Crits 1, außer die beiden stehen bis 2" voneinander.',
      'Im Ready-Schritt der nächsten Strategy Phase W3 würfeln: Der Marker verschwindet nach so vielen Aktivierungen, spätestens am Ende des TP.',
      'Nicht in gegnerischer Kontrollreichweite.',
    ],
  },
  stun: {
    t: 'Utility Grenades',
    e: [
      'Bei dieser Option wählst du zwei Utility Grenades: 2 Smoke, 2 Stun oder je 1. So oft darf dein Team die jeweilige Aktion in der Schlacht ausführen.',
      'Aktion <b>Stun Grenade (1AP)</b>: Wähle einen Gegner sichtbar bis 6". Er und jeder andere Operator bis 1" von ihm macht einen Stun-Test: W6, ab 3+ (ab 2+, wenn er ein gültiges Ziel für den Werfer ist) hat er APL −1 bis zum Ende seiner nächsten Aktivierung.',
      'Nicht in gegnerischer Kontrollreichweite.',
    ],
    n: 'Mit offizieller Errata vom November 2026 (2+ gegen gültige Ziele).',
  },
  frag: {
    t: 'Explosive Grenades',
    e: [
      'Bei dieser Option wählst du zwei Explosive Grenades: 2 Frag, 2 Krak oder je 1. So oft darf dein Team die jeweilige Waffe in der Schlacht einsetzen.',
      '<b>Frag grenade</b>: Atk 4, Hit 4+, Dmg 2/4, Range 6", Blast 2", Saturate.',
    ],
  },
  krak: {
    t: 'Explosive Grenades',
    e: [
      'Bei dieser Option wählst du zwei Explosive Grenades: 2 Frag, 2 Krak oder je 1. So oft darf dein Team die jeweilige Waffe in der Schlacht einsetzen.',
      '<b>Krak grenade</b>: Atk 4, Hit 4+, Dmg 4/5, Range 6", Piercing 1, Saturate.',
    ],
  },
  breach: {
    t: 'Regel',
    e: [
      'Einmal pro Schlacht, wenn ein eigener Operator die Breach-Aktion ausführt: Sie kostet 1AP weniger (mindestens 1AP), und er darf sie ausführen, als stünde „Breach Marker“ auf seiner Datenkarte.',
      'Breach-Aktionen gibt es in Killzones mit Close-Quarters-Regeln, etwa Gallowdark und Tomb World.',
    ],
  },
};
const FEX = {
  'angel-of-death': {
    'Purity Seals': [
      'Einmal pro TP, wenn ein Angels-of-Death-Operator schießt, kämpft oder zurückschlägt und du zwei oder mehr Fehlwürfe hast: einen davon verwerfen und einen anderen als normalen Erfolg behalten.',
    ],
    'Chapter Reliquaries': ['Der Firefight Ploy Wrath of Vengeance kostet 0CP, wenn der betroffene Operator die Order Engage hat.'],
    'Tilting Shields': [
      'Einmal pro TP, wenn ein Angels-of-Death-Operator kämpft oder zurückschlägt, nachdem der Gegner seine Angriffswürfel gewürfelt hat und vor Re-rolls.',
      'Der Gegner darf in dieser Sequenz Ergebnisse unter 6 nicht als kritische Erfolge behalten, etwa durch Lethal, Rending oder Severe.',
    ],
    Auspex: [
      'Einmal pro TP, wenn ein Angels-of-Death-Operator die Shoot-Aktion ausführt und ein gültiges Ziel wählt.',
      'Bis zum Ende der Aktivierung oder des Counteracts sind Gegner bis 8" von ihm nicht obscured.',
    ],
  },
  'plague-marines': {
    'Plague Bells': ['Du ignorierst alle Werteänderungen, die deine Plague Marines durch Verletzung erhalten, auch die ihrer Waffen.'],
    'Blight Grenades': [
      'Deine Plague Marines haben diese Fernkampfwaffe, die das Team höchstens zweimal pro Schlacht einsetzen darf:',
      '<b>Blight grenade</b>: Atk 4, Hit 4+, Dmg 2/4, Range 6", Blast 2", Saturate, Severe, Poison.',
      'Der Bombardier nutzt sie mit Grenadier ohne Verbrauch, mit Hit 1 besser und mit Toxic.',
    ],
    'Plague Rounds': ['Boltguns und Bolt pistols deiner Plague Marines haben Poison und Severe.'],
    'Poison Vents': [
      'Wird ein Gegner bis 3" von einem deiner Plague Marines aktiviert:',
      'Hat er noch keinen deiner Poison-Tokens, würfelst du W3: Bei einer 3 erhält er einen.',
      'Hat er schon einen, nimmt er W3 Schaden statt 1.',
    ],
  },
  goremonger: {
    'Gory Totem': [
      'Vor der Schlacht legst du einen Gory-Totem-Marker ganz in dein Gebiet, mehr als 2" von anderen Markern (außer dem Bloody Cadaver).',
      'Schießt, kämpft oder schlägt ein Gegner bis 3" vom Totem zurück, darf er seine Angriffswürfel nicht neu würfeln.',
    ],
    'Bloody Cadaver': [
      'Vor der Schlacht legst du einen Bloody-Cadaver-Marker ganz in dein Gebiet, mehr als 2" von anderen Markern (außer dem Gory Totem). Deine Goremongers dürfen ihn mit Pick Up Marker aufnehmen.',
      'Im Ready-Schritt jeder Strategy Phase steigt der Gore Tank eines Goremongers, der den Marker kontrolliert, sofern er nicht in gegnerischer Kontrollreichweite ist.',
    ],
    'Chaos Sigil': [
      'Einmal pro TP, wenn auf einen deiner Goremongers geschossen wird, zu Beginn des Schritts Verteidigungswürfel.',
      'Bis zum Ende der Sequenz wird Piercing der Waffe um 1 schlechter. Piercing 1 fällt damit ganz weg.',
    ],
    'Wrist Chains': [
      'Einmal pro TP, wenn ein Goremonger die Shoot-Aktion ausführt und eine Fernkampfwaffe wählt.',
      'Bis zum Ende der Aktion zählen Chainblade, Chainglaive, Great chainaxe (ohne Brutal) und Pickrippers als Fernkampfwaffen mit Range 2".',
      'Haben sie durch Enhanced Violence Balanced oder Relentless, behalten sie das auch als Fernkampfwaffe.',
    ],
  },
  sanctifiers: {
    'Sanctification Orbs': [
      'Einmal pro TP darf ein Sanctifier (nicht Cherub, Death Cult Assassin oder Miraculist) die Aktion <b>Sanctification Orb (1AP)</b> ausführen: Wähle einen Gegner sichtbar bis 6". Er und jeder andere Gegner bis 1" von ihm macht einen Doused-Test: W6, ab 3+ erhält er einen deiner Doused-Tokens.',
      'Schießt ein Sanctifier mit einer Blaze-Waffe auf einen Gegner mit deinem Doused-Token, hat die Waffe Seek. Danach wird der Token entfernt, auch wenn Seek nicht gebraucht wurde.',
      'Nicht in gegnerischer Kontrollreichweite.',
    ],
    'Purity Seals': [
      'Einmal pro TP, wenn ein Sanctifier schießt oder kämpft und du zwei oder mehr Fehlwürfe hast: einen davon verwerfen und einen anderen als normalen Erfolg behalten.',
    ],
    'Ecclesiarchy Texts': [
      'Im Ready-Schritt jeder Strategy Phase würfelst du 3W6: Ist das Ergebnis kleiner als die verbleibenden Wunden deines ORATORs, erhältst du 1CP.',
      'Das passiert vor dem Gambit-Schritt. Ohne gültigen ORATOR, etwa im ersten TP, geht es nicht.',
    ],
    'Imperial Cult Symbols': [
      'Einmal pro TP, wenn auf einen Sanctifier geschossen wird, der vom SERMON profitiert, beim Sammeln der Verteidigungswürfel.',
      'Ein vom Angreifer behaltener kritischer Erfolg wird zu einem normalen. Schon abgehandelte Waffenregeln wie Piercing Crits bleiben bestehen.',
    ],
  },
};
const EQGEN =
  'Jeder Spieler wählt vor der Schlacht verdeckt bis zu vier Ausrüstungsoptionen, aus der Universal-Ausrüstung und der Fraktions-Ausrüstung seines Teams gemischt. Jede Option nur einmal. Utility Grenades und Explosive Grenades sind je eine Option mit zwei Granaten. Ausrüstung, die vor der Schlacht aufgestellt wird, stellen beide abwechselnd Stück für Stück auf, der Spieler mit Initiative zuerst.';
function eqInfo(k) {
  if (k === 'gen')
    return {
      t: 'Ausrüstung',
      s: 'Core Rules',
      h: `<p>${esc(EQGEN)}</p><p class="hint isrc">${xlnk('https://assets.warhammer-community.com/eng_02-12_kt_key_downloads_universal_equipment-nyrjml8iwn-h7nplz9nod.pdf', 'Offizielle Universal-Ausrüstung (PDF)')} · ${lnk('the-rules/universal-equipment', 'Volltext auf Wahapedia')}</p>`,
    };
  const e = EQUIP.find(x => x[0] === k);
  const X = EQX[k];
  if (!e) return null;
  return {
    t: e[1].replace(/^(Utility|Explosive): /, ''),
    s: 'Universal-Ausrüstung' + (X && X.t ? ' · ' + esc(X.t) : ''),
    h: `${X ? `<ul class="rl">${X.e.map(z => `<li>${z}</li>`).join('')}</ul>${X.n ? `<p class="hint">${esc(X.n)}</p>` : ''}` : `<p>${esc(e[3])}</p>`}<p class="hint isrc">${xlnk('https://assets.warhammer-community.com/eng_02-12_kt_key_downloads_universal_equipment-nyrjml8iwn-h7nplz9nod.pdf', 'Offizielle Universal-Ausrüstung (PDF)')} · ${lnk('the-rules/universal-equipment', 'Volltext auf Wahapedia')}</p>`,
  };
}
function feInfo(team, n) {
  const td = TD[team];
  if (!td) return null;
  const e = td.eq.find(x => x[0] === n);
  if (!e) return null;
  const X = FEX[team] && FEX[team][n];
  return {
    t: n,
    s: 'Fraktions-Ausrüstung · ' + esc(TEAM[team] || team),
    h: `${X ? `<ul class="rl">${X.map(z => `<li>${z}</li>`).join('')}</ul>` : `<p>${esc(e[1])}</p>`}${srcLinks(team)}`,
  };
}

function infoContent(k) {
  {
    const x0 = ssInfo(k);
    if (x0) return x0;
  }
  const r = String(k).split('|');
  const ty = r[0];
  if (ty === 'nm' || ty === 'nd' || ty === 'nr') return nInfo(r);
  if (ty === 'eq') return eqInfo(r[1]);
  if (ty === 'fe') return feInfo(r[1], r.slice(2).join('|'));
  if (ty === 'p') return ployInfo(+r[1], r.slice(2).join('|'));
  if (ty === 'o') return opInfo(r[1], r.slice(2).join('|'));
  if (ty === 'kw') return kwInfo(r[1]);
  if (ty === 'ctx') {
    const v = r.slice(1).join('|');
    if (!CTX[v]) return null;
    return {
      t: v,
      s: 'Chapter Tactic · Angels of Death',
      h: `<p>${esc(CTX[v])}</p><p class="hint">Jedes Angels-of-Death-Team wählt eine primäre und eine sekundäre Chapter Tactic; alle seine Operatoren haben beide. Ein Sergeant mit Chapter Veteran hat eine weitere.</p>${srcLinks('angel-of-death')}`,
    };
  }
  if (ty === 'g' || ty === 'cr') {
    const q = GENX[ty === 'cr' ? 'cr' : r[1]];
    if (!q) return null;
    return {
      t: q[0],
      s: ty === 'cr' ? 'Firefight Ploy · 1CP · Core Rules' : 'Approved Ops',
      h: `<p>${esc(q[1])}</p>${r[1] === 'kill' ? killTable(true) : ''}<p class="hint isrc">${xlnk(GWDL, 'Offizielle Downloads')} · ${lnk(ty === 'cr' ? 'the-rules/core-rules' : PK().url, 'Volltext auf Wahapedia')}</p>`,
    };
  }
  if (ty === 'ch') {
    const s = +r[1],
      pl = r[2],
      v = r.slice(3).join('|');
    const X = plx(s, pl);
    const d = X && X.ch ? (X.ch.find(z => z[0] === v) || [])[1] : '';
    const isCD = pl === 'Combat Doctrine',
      isCT = pl === 'Adaptive Tactics';
    const note = isCD
      ? 'Combat Doctrine ist ein Strategy Ploy und gilt bis zum Ende des Turning Points für alle deine Angels-of-Death-Operatoren. Mit dem Firefight Ploy Adjust Doctrine wechselst du die Doktrin während einer Aktivierung.'
      : isCT
        ? 'Primäre und sekundäre Chapter Tactic wählst du beim Zusammenstellen des Teams; im Turnier bleiben sie jede Schlacht gleich. Adaptive Tactics tauscht die sekundäre bis zum Ende des Turning Points.'
        : '';
    return {
      t: v,
      s: isCD ? 'Combat Doctrine' : isCT ? 'Chapter Tactic' : esc(pl),
      h: `<p>${esc(chText(pl, v, d))}</p>${note ? `<p class="hint">${esc(note)}</p>` : ''}${srcLinks(S.cfg.p[s] && S.cfg.p[s].team)}`,
    };
  }
  if (ty === 'cts')
    return {
      t: 'Chapter Tactics',
      s: 'Angels of Death · Faction Rule',
      h: `<p>Beim Zusammenstellen wählst du eine primäre und eine sekundäre Chapter Tactic, die alle deine Angels-of-Death-Operatoren für die Schlacht haben. Dieselbe Tactic zweimal bringt nichts. Im Turnier bleiben beide jede Schlacht gleich; Adaptive Tactics tauscht die sekundäre bis zum Ende des Turning Points.</p>${ctDet()}${srcLinks('angel-of-death')}`,
    };
  if (ty === 'reset')
    return {
      t: 'Alles zurücksetzen?',
      s: 'Neues Spiel von vorn',
      h: `<p>Damit löschst du auf diesem Gerät:</p><ul class="rl"><li>das laufende Spiel mit Verlauf und Wertung</li><li>Modus, Paket, Killzone, Karte und Crit Op</li><li>Namen, Teams, Tac Ops, Operatoren, Ploys und Ausrüstung beider Spieler</li><li>die pro Team gemerkten Roster und Ploys</li><li>den Stand des Tutorials</li></ul><p class="hint">Eigene Karten-Layouts aus dem Layout-Editor bleiben erhalten.</p><div class="row" style="margin-top:12px"><button class="pri warn" data-a="resetall-go">Ja, alles zurücksetzen</button><button data-a="info-x">Abbrechen</button></div>`,
    };
  return null;
}
let INFO_RET = null,
  INFO_CUR = null,
  INFO_ST = [];
function showInfo(k, back) {
  const c = infoContent(k);
  if (!c) return;
  const m0 = $('info');
  if (!back) {
    if (m0 && !m0.hidden && INFO_CUR && INFO_CUR !== k) INFO_ST.push(INFO_CUR);
    else if (m0 && m0.hidden) INFO_ST = [];
  }
  INFO_CUR = k;
  const bk = m0 && m0.querySelector('.iback');
  if (bk) bk.hidden = !INFO_ST.length;
  $('info-t').textContent = c.t;
  $('info-s').innerHTML = c.s || '';
  $('info-b').innerHTML = c.h;
  const m = $('info');
  if (m.hidden) INFO_RET = document.activeElement;
  m.hidden = false;
  m.querySelector('.icard').scrollTop = 0;
  setTimeout(() => {
    const x = m.querySelector('.ix');
    if (x) x.focus({ preventScroll: true });
  }, 0);
}
function hideInfo() {
  const m = $('info');
  if (!m || m.hidden) return;
  m.hidden = true;
  INFO_ST = [];
  INFO_CUR = null;
  if (INFO_RET && document.contains(INFO_RET) && INFO_RET.focus) INFO_RET.focus({ preventScroll: true });
  INFO_RET = null;
}
document.addEventListener('keydown', e => {
  if (e.key === 'Escape') hideInfo();
});

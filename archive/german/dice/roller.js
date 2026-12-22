/* dice/roller: Dice roller: attack, defence, damage */
/* ================= DICE ROLLER ================= */
const WR = [
  ['acc', 'Accurate', [1, 2], 'sf', 'Bis zu x Angriffswürfel ohne Wurf als normale Erfolge behalten.'],
  ['bal', 'Balanced', 0, 'sf', 'Einen Angriffswürfel neu würfeln.'],
  ['cea', 'Ceaseless', 0, 'sf', 'Alle Angriffswürfel mit einem gewählten Ergebnis neu würfeln.'],
  ['rel', 'Relentless', 0, 'sf', 'Beliebige Angriffswürfel neu würfeln.'],
  ['leth', 'Lethal', [5, 4, 3], 'sf', 'Erfolge ab x+ sind kritisch.'],
  [
    'dev',
    'Devastating',
    [1, 2, 3, 4],
    'sf',
    'Jeder behaltene Krit macht sofort x Schaden. Der Krit bleibt und wird später normal abgehandelt.',
  ],
  ['prc', 'Piercing', [1, 2], 's', 'Der Verteidiger sammelt x Verteidigungswürfel weniger.'],
  ['prcc', 'Piercing Crits', [1, 2], 's', 'Wie Piercing x, aber nur wenn ihr mindestens einen Krit behaltet.'],
  ['pun', 'Punishing', 0, 'sf', 'Mit mindestens einem Krit: einen Fehlwurf als normalen Erfolg behalten.'],
  ['ren', 'Rending', 0, 'sf', 'Mit mindestens einem Krit: einen normalen Erfolg zum Krit aufwerten.'],
  ['sev', 'Severe', 0, 'sf', 'Ohne Krit: einen normalen Erfolg zum Krit aufwerten. Punishing und Rending greifen dann nicht.'],
  ['sat', 'Saturate', 0, 's', 'Der Verteidiger darf keine Cover-Saves behalten.'],
  ['seek', 'Seek', 0, 's', 'Das Ziel darf bei der Zielauswahl kein Terrain als Deckung nutzen. Der Cover-Save bleibt erhalten.'],
  ['seekl', 'Seek Light', 0, 's', 'Wie Seek, aber nur für Light-Terrain.'],
  ['bru', 'Brutal', 0, 'f', 'Der Gegner kann nur mit Krits blocken.'],
  ['sho', 'Shock', 0, 'f', 'Beim ersten Krit-Strike einen unaufgelösten normalen Erfolg des Gegners verwerfen (sonst einen Krit).'],
  ['stun', 'Stun', 0, 'sf', 'Mit mindestens einem Krit: APL des Ziels −1 bis zum Ende seiner nächsten Aktivierung.'],
  ['hot', 'Hot', 0, 's', 'Nach dem Einsatz W6 würfeln: unter dem Hit-Wert nimmt der Schütze 2× das Ergebnis als Schaden.'],
  [
    'blast',
    'Blast',
    ['1"', '2"', '3"'],
    's',
    'Danach jedes andere sichtbare Ziel im Umkreis separat beschießen. Diese erben Deckung und Obscured des Hauptziels.',
  ],
  ['tor', 'Torrent', ['1"', '2"', '3"'], 's', 'Weitere gültige Ziele im Umkreis wählen, jedes separat beschießen.'],
  ['heavy', 'Heavy', 0, 's', 'Nicht in einer Aktivierung einsetzbar, in der sich der Operator bewegt hat (und umgekehrt).'],
  ['sil', 'Silent', 0, 's', 'Darf auch mit Conceal-Order schießen.'],
  ['lim', 'Limited', [1, 2], 'sf', 'Nach x Einsätzen pro Schlacht nicht mehr verfügbar.'],
];
const WRK = {};
WR.forEach(r => (WRK[r[0]] = r));
const defW = h => ({ n: '', atk: 4, hit: h || 3, nd: 3, cd: 4, r: {} });
const defD = () => ({
  mode: 'shoot',
  as: 0,
  aop: '',
  ds: 1,
  dop: '',
  aw: defW(3),
  dw: defW(4),
  sv: 3,
  dW: 10,
  aW: 10,
  cond: { cover: 'none', obs: false, van: 0, tord: 'E', near2: false, vimp: 'extra', assA: 0, assD: 0, injA: false, injD: false },
  res: null,
  tap: 'rr',
});
function D() {
  if (!S.dice || !S.dice.cond) S.dice = defD();
  return S.dice;
}
const d6 = () => {
  try {
    const a = new Uint8Array(1);
    do {
      crypto.getRandomValues(a);
    } while (a[0] > 251);
    return (a[0] % 6) + 1;
  } catch (e) {
    return 1 + Math.floor(Math.random() * 6);
  }
};
const tk = s => (s == 1 && pve() ? '_npo' : (S.cfg.p[s] || {}).team || '_');
const rl = (w, k) => w.r[k] || frRl(w, k);
const rname = (k, v) => {
  const r = WRK[k];
  return r[1] + (Array.isArray(r[2]) ? ' ' + (k === 'leth' ? v + '+' : typeof r[2][0] === 'string' ? v : v) : '');
};
function effHit(side) {
  const d = D(),
    w = side ? d.dw : d.aw,
    c = d.cond;
  let h = +w.hit || 4;
  const L = [];
  if ((side ? c.injD : c.injA) && abNoInj(side)) L.push(['Schola Progenium Disciplinarian', 'Verletzung ignoriert']);
  else if (side ? c.injD : c.injA) {
    h++;
    L.push(['Verletzt', 'Hit ' + +w.hit + '+ → ' + Math.min(6, h) + '+']);
  }
  if (abGren(side)) {
    h--;
    L.push(['Grenadier', 'Hit 1 besser']);
  }
  if (d.mode === 'fight') {
    const n = +(side ? c.assD : c.assA) || 0;
    if (n && frNoAss(side)) L.push(['Siege Specialist', 'Gegner darf nicht unterstützen']);
    else if (n) {
      h -= n;
      L.push(['Unterstützung', n + ' befreundete Operatoren: Hit ' + n + ' besser']);
    }
  }
  h = Math.max(2, Math.min(6, h));
  return { h, L };
}
function accOf(side) {
  const d = D(),
    w = side ? d.dw : d.aw,
    c = d.cond;
  const wa = rl(w, 'acc');
  const va = d.mode === 'shoot' && !side && c.van && c.tord === 'E' ? +c.van : 0;
  return { A: wa && va ? 2 : Math.max(wa, va), wa, va };
}
function cls(v, h, leth) {
  if (v === 1) return 'f';
  if (v === 6) return 'c';
  if (v >= h) return leth && v >= leth ? 'c' : 'n';
  return 'f';
}
function evalAtk(side, dice) {
  const d = D(),
    w = side ? d.dw : d.aw,
    r = w.r,
    c = d.cond;
  const E = effHit(side),
    h = E.h,
    L = E.L.slice();
  L.push(...frNotes(side));
  const ac = accOf(side);
  if (ac.A)
    L.push([
      'Accurate ' + ac.A,
      (ac.va
        ? 'Vantage ' + (ac.va == 2 ? '≥4"' : '≥2"') + ' höher' + (ac.wa ? ' + Waffe (zusammen max. Accurate 2)' : '')
        : 'Waffenregel') +
        ': ' +
        ac.A +
        ' Würfel automatisch normaler Erfolg',
    ]);
  if (rl(w, 'leth')) L.push(['Lethal ' + r.leth + '+', 'Erfolge ab ' + r.leth + ' sind Krits']);
  const k = dice.map(x => (x.auto ? 'n' : cls(x.v, h, rl(w, 'leth'))));
  let C = k.filter(x => x === 'c').length,
    N = k.filter(x => x === 'n').length,
    F = k.filter(x => x === 'f').length;
  const raw = { C, N, F };
  if (d.mode === 'shoot' && !side && c.obs && !abOptics()) {
    const t = C + N;
    if (t) {
      L.push(['Obscured', (C ? C + ' Krit' + (C > 1 ? 's' : '') + ' → normal, ' : '') + '1 Erfolg verworfen']);
    }
    C = 0;
    N = Math.max(0, t - 1);
  } else {
    if (rl(w, 'sev') && C === 0 && N > 0) {
      N--;
      C++;
      L.push(['Severe', '1 normaler Erfolg → Krit']);
    } else if (!rl(w, 'sev')) {
      if (rl(w, 'ren') && C > 0 && N > 0) {
        N--;
        C++;
        L.push(['Rending', '1 normaler Erfolg → Krit']);
      }
      if (rl(w, 'pun') && C > 0 && F > 0) {
        F--;
        N++;
        L.push(['Punishing', '1 Fehlwurf → normaler Erfolg']);
      }
    }
  }
  return { h, k, C, N, F, raw, L, crit: C > 0, dev: C * rl(w, 'dev') };
}
function defPlan(A) {
  const d = D(),
    c = d.cond,
    r = d.aw.r,
    L = [];
  let n = 3;
  const pr = rl(d.aw, 'prc') + (A.crit ? rl(d.aw, 'prcc') : 0);
  if (pr) {
    n = Math.max(0, 3 - pr);
    L.push([
      'Piercing' + (rl(d.aw, 'prcc') && A.crit && !rl(d.aw, 'prc') ? ' Crits' : '') + ' ' + pr,
      'Verteidiger sammelt ' + n + ' statt 3 Würfel',
    ]);
  }
  let covRaw = c.cover !== 'none',
    valid = true,
    cs = 0,
    cc = 0;
  if (covRaw && c.near2) {
    covRaw = false;
    L.push(['Keine Deckung', 'Schütze ist bis 2" entfernt']);
  }
  const vimp = c.van && c.tord === 'C' && c.cover === 'light' && !(r.seek || r.seekl);
  if (c.tord === 'C' && covRaw) {
    const ok = r.seek || (r.seekl && c.cover === 'light') || (c.van && c.cover === 'light');
    if (!ok) {
      valid = false;
      L.push(['Kein gültiges Ziel', 'Conceal-Order in Deckung darf nicht beschossen werden']);
    } else
      L.push([
        r.seek ? 'Seek' : r.seekl && c.cover === 'light' ? 'Seek Light' : 'Vantage',
        'Conceal-Ziel darf trotz Deckung gewählt werden, behält aber den Cover-Save',
      ]);
  }
  if (covRaw) {
    if (rl(d.aw, 'sat') && abCamo()) L.push(['Camo Cloak', 'Saturate wird ignoriert']);
    if (rl(d.aw, 'sat') && !abCamo()) L.push(['Saturate', 'Kein Cover-Save']);
    else {
      cs = 1;
      if (vimp) {
        if (c.vimp === 'crit') {
          cs = 0;
          cc = 1;
          L.push(['Vantage-Bonus', 'Cover-Save zählt als Krit']);
        } else {
          cs = 2;
          L.push(['Vantage-Bonus', '1 zusätzlicher Cover-Save']);
        }
      }
      const t = Math.min(n, cs + cc);
      if (cc && t < 1) cc = 0;
      cs = Math.min(cs, n - cc);
      if (cs + cc)
        L.push([
          'Deckung (' + (c.cover === 'light' ? 'Light' : 'Heavy') + ')',
          cs + cc + ' Verteidigungswürfel automatisch ' + (cc ? 'als Krit-Save' : 'als normaler Save') + ' behalten',
        ]);
    }
  }
  {
    const cb = abCherub();
    if (cb) {
      valid = false;
      L.push(cb);
    }
  }
  {
    const st = frStealth(cs, cc, n, vimp);
    if (st) {
      cs = st.cs;
      cc = st.cc;
      L.push(st.l);
    }
  }
  return { n, cs, cc, roll: Math.max(0, n - cs - cc), L, valid, vimp };
}
function clsSave(v, sv, c5) {
  if (v === 1) return 'f';
  if (v === 6) return 'c';
  if (v >= sv) return c5 && v >= 5 ? 'c' : 'n';
  return 'f';
}
function resolveShot(A, ds, P) {
  const d = D(),
    O = dOptE(1),
    E = effDmg('aw', 1);
  const nd = E.nd,
    cd = E.cd;
  const c5 = O.dcrit5 || frHardy();
  const sv = abSv();
  const k = ds.map(x => clsSave(x.v, sv, c5));
  let CS = k.filter(x => x === 'c').length + P.cc,
    NS = k.filter(x => x === 'n').length + P.cs;
  let best = null;
  for (let a = 0; a <= Math.min(CS, A.C); a++)
    for (let b = 0; b <= Math.floor(NS / 2) && a + b <= A.C; b++) {
      const remC = A.C - a - b;
      const blkN = CS - a + (NS - 2 * b);
      const remN = Math.max(0, A.N - blkN);
      const dm = remC * cd + remN * nd;
      if (!best || dm < best.dm) best = { a, b, remC, remN, dm };
    }
  const L = [];
  if (best.a) L.push(best.a + ' Krit-Save' + (best.a > 1 ? 's' : '') + ' blockt ' + best.a + ' Krit');
  if (CS - best.a > 0 && A.N) L.push(Math.min(CS - best.a, A.N) + ' Krit-Save blockt normale Treffer');
  if (best.b) L.push(2 * best.b + ' normale Saves blocken ' + best.b + ' Krit');
  const nn = Math.min(NS - 2 * best.b, Math.max(0, A.N - (CS - best.a)));
  if (nn > 0) L.push(nn > 1 ? nn + ' normale Saves blocken ' + nn + ' normale Treffer' : '1 normaler Save blockt 1 normalen Treffer');
  let inst = [...Array(A.dev ? A.C : 0)]
    .map(() => rl(d.aw, 'dev'))
    .concat(
      [...Array(best.remC)].map(() => cd),
      [...Array(best.remN)].map(() => nd),
    );
  const DR = [];
  if (O.dr) {
    const rr = (d.res && d.res.dr) || [];
    inst = inst.map((v, i) => {
      if (v < 3) return v;
      const r = rr[i] || 1;
      DR.push([v, r]);
      return r >= 4 ? v - 1 : v;
    });
  }
  let ih = 0;
  if (O.ih && !(dOp(1) || {}).ihU && best.remN > 0) {
    inst.pop();
    ih = 1;
    L.push('Iron Halo / Impending Apotheosis: 1 normaler Treffer ignoriert');
  }
  let dmg = sum(inst);
  const raw = dmg;
  if (O.cap8 && dmg > 8) dmg = 8;
  if (O.dcrit5) L.unshift('Verteidigung: Krit-Save ab 5+');
  else if (c5) L.unshift('Hardy (Chapter Tactic): Krit-Save ab 5+');
  if (sv < (+d.sv || 4)) L.unshift('Conversion Field: Save ' + sv + '+');
  return { k, CS, NS, best, L, dmg, E, DR, raw, ih, cap: O.cap8 && raw > 8 };
}
function opsOpt(s, cur) {
  const G = g();
  if (!G) return '';
  return `<select data-df="${s === 'd' ? 'dop' : 'aop'}" aria-label="Operator"><option value="">Kein Operator gewählt</option>${G.ops[
    s === 'd' ? D().ds : D().as
  ]
    .filter(o => !o.inc)
    .map(o => `<option value="${o.id}" ${cur == o.id ? 'selected' : ''}>${esc(o.name)} (${o.w}/${o.mw} W)</option>`)
    .join('')}</select>`;
}
function sideOpt(key, cur) {
  return `<select data-df="${key}" data-num="1" aria-label="Seite">${[0, 1].map(s => `<option value="${s}" ${cur == s ? 'selected' : ''}>${esc(pname(s))}</option>`).join('')}</select>`;
}
function weapHtml(p, side) {
  const d = D(),
    w = d[p],
    m = d.mode === 'shoot' ? 's' : 'f';
  const sv = (LIB[tk(side ? d.ds : d.as)] || {}).weapons || [];
  const rules = WR.filter(r => r[3].includes(m)).filter(r => !(side && m === 's'));
  return `<div class="fg4"><label class="f">Waffe<input data-dfi="${p}.n" value="${esc(w.n)}" placeholder="z. B. Bolter"></label>
 <label class="f">Atk<input type="number" min="1" max="12" data-df="${p}.atk" value="${w.atk}"></label><label class="f">Hit<select data-df="${p}.hit" data-num="1">${[2, 3, 4, 5, 6].map(v => `<option value="${v}" ${w.hit == v ? 'selected' : ''}>${v}+</option>`).join('')}</select></label>
 <label class="f">Dmg<input type="number" min="0" max="12" data-df="${p}.nd" value="${w.nd}"></label><label class="f">Krit<input type="number" min="0" max="12" data-df="${p}.cd" value="${w.cd}"></label></div>
 <div class="row" style="margin:6px 0">${sv.length ? `<select data-df="${p}.load" aria-label="Gespeicherte Waffe" style="width:auto;flex:1"><option value="">Gespeicherte Waffe laden…</option>${sv.map((x, i) => `<option value="${i}">${esc(x.n)}</option>`).join('')}</select>` : ''}<button data-a="d-save" data-w="${p}" data-s="${side ? d.ds : d.as}" ${w.n ? '' : 'disabled'} style="min-height:38px;padding:4px 10px;font-size:14px">Waffe merken</button></div>
 <div class="wr">${rules
   .map(r => {
     const v = w.r[r[0]];
     return `<button data-a="d-rule" data-w="${p}" data-k="${r[0]}" class="${v ? 'on' : ''}" title="${esc(r[4])}">${esc(v ? rname(r[0], v) : r[1] + (Array.isArray(r[2]) ? ' x' : ''))}</button>`;
   })
   .join('')}</div>`;
}
function activeRules(p) {
  const d = D(),
    w = d[p],
    m = d.mode === 'shoot' ? 's' : 'f';
  const a = Object.keys(w.r).filter(k => w.r[k] && WRK[k] && WRK[k][3].includes(m));
  return a.length ? `<ul class="sm rl">${a.map(k => `<li><b>${esc(rname(k, w.r[k]))}:</b> ${esc(WRK[k][4])}</li>`).join('')}</ul>` : '';
}
function dieHtml(x, k, grp, i) {
  const lab = x.auto ? 'A' : x.v;
  return `<button class="die ${k}${x.auto ? ' auto' : ''}${x.rr ? ' rr' : ''}${x.fresh ? ' roll' : ''}" data-a="d-die" data-g="${grp}" data-i="${i}" aria-label="Würfel ${lab}" ${x.auto ? 'disabled' : ''}>${lab}</button>`;
}
function effList(L) {
  return L.length
    ? `<ul class="eff">${L.map(([a, b]) => `<li><b>${esc(a)}</b> ${esc(b)}</li>`).join('')}</ul>`
    : '<p class="hint">Keine Modifikatoren.</p>';
}
function renderDice() {
  const el = $('p-dice');
  const d = D(),
    c = d.cond,
    G = g();
  const shoot = d.mode === 'shoot';
  let h = `<div class="row" style="justify-content:space-between"><div class="seg"><button data-a="d-mode" data-v="shoot" class="${shoot ? 'on' : ''}">Schießen</button><button data-a="d-mode" data-v="fight" class="${!shoot ? 'on' : ''}">Nahkampf</button></div><span class="hint">${G ? 'Operatoren aus dem laufenden Spiel wählbar' : 'Frei würfeln, auch ohne laufendes Spiel'}</span></div>`;
  h += `<div class="pbox" style="--c:${col(d.as)};margin-top:10px"><h3>Angreifer</h3><div class="fg">${sideOpt('as', d.as)}${G ? opsOpt('a', d.aop) : ''}</div>${wpPick(0)}${weapHtml('aw', 0)}${activeRules('aw')}${xRules(d.aw)}${!shoot ? optHtml(0) : frOptHtml(0)}
  <div class="row" style="margin-top:6px"><label class="ckl"><input type="checkbox" data-df="cond.injA" ${c.injA ? 'checked' : ''}> Verletzt (Hit 1 schlechter)</label>${!shoot ? `<label class="ckl">Unterstützer <input type="number" min="0" max="3" data-df="cond.assA" value="${c.assA}" style="width:64px"></label><label class="ckl">Wunden <input type="number" min="1" max="40" data-df="aW" value="${d.aW}" style="width:70px"></label>` : ''}</div></div>`;
  h += `<div class="pbox" style="--c:${col(d.ds)}"><h3>${shoot ? 'Ziel' : 'Verteidiger'}</h3><div class="fg">${sideOpt('ds', d.ds)}${G ? opsOpt('d', d.dop) : ''}</div>
  <div class="fg" style="margin-top:8px">${shoot ? `<label class="f">Save<select data-df="sv" data-num="1">${[2, 3, 4, 5, 6].map(v => `<option value="${v}" ${d.sv == v ? 'selected' : ''}>${v}+</option>`).join('')}</select></label>` : ''}<label class="f">Wunden<input type="number" min="1" max="40" data-df="dW" value="${d.dW}"></label>${shoot ? `<label class="f">Order<select data-df="cond.tord"><option value="E" ${c.tord === 'E' ? 'selected' : ''}>Engage</option><option value="C" ${c.tord === 'C' ? 'selected' : ''}>Conceal</option></select></label>` : ''}</div>
  ${optHtml(1)}${!shoot ? wpPick(1) + weapHtml('dw', 1) + activeRules('dw') + xRules(d.dw) + `<div class="row" style="margin-top:6px"><label class="ckl"><input type="checkbox" data-df="cond.injD" ${c.injD ? 'checked' : ''}> Verletzt</label><label class="ckl">Unterstützer <input type="number" min="0" max="3" data-df="cond.assD" value="${c.assD}" style="width:64px"></label></div>` : ''}</div>`;
  if (shoot)
    h += `<div class="pbox" style="--c:var(--mut)"><h3>Bedingungen</h3><div class="fg"><label class="f">Deckung des Ziels<select data-df="cond.cover"><option value="none" ${c.cover === 'none' ? 'selected' : ''}>Keine</option><option value="light" ${c.cover === 'light' ? 'selected' : ''}>Light-Terrain</option><option value="heavy" ${c.cover === 'heavy' ? 'selected' : ''}>Heavy-Terrain</option></select></label>
  <label class="f">Schütze auf Vantage<select data-df="cond.van" data-num="1"><option value="0" ${!c.van ? 'selected' : ''}>Nein</option><option value="1" ${c.van == 1 ? 'selected' : ''}>≥2" höher als Ziel</option><option value="2" ${c.van == 2 ? 'selected' : ''}>≥4" höher als Ziel</option></select></label></div>
  <div class="row" style="margin-top:8px"><label class="ckl"><input type="checkbox" data-df="cond.obs" ${c.obs ? 'checked' : ''}> Ziel obscured (Heavy-Terrain dazwischen, mehr als 1" von beiden)</label><label class="ckl"><input type="checkbox" data-df="cond.near2" ${c.near2 ? 'checked' : ''}> Schütze bis 2" vom Ziel (keine Deckung)</label></div>
  ${c.obs && c.cover && c.cover !== 'none' ? '<p class="hint">Deckung und obscured durch <b>dasselbe</b> Geländestück gehen nicht zusammen: Der Verteidiger wählt beim Bestimmen des Ziels eins von beiden. Stammen sie von verschiedenen Geländestücken, gilt beides.</p>' : ''}
  ${c.van && c.tord === 'C' && c.cover === 'light' && !(d.aw.r.seek || d.aw.r.seekl) ? `<label class="f" style="margin-top:8px">Vantage-Bonus des Verteidigers<select data-df="cond.vimp"><option value="extra" ${c.vimp === 'extra' ? 'selected' : ''}>1 zusätzlicher Cover-Save</option><option value="crit" ${c.vimp === 'crit' ? 'selected' : ''}>Cover-Save als Krit</option></select></label>` : ''}</div>`;
  h += stratDice(d, shoot);
  // preview
  const pa = effHit(0),
    acA = accOf(0);
  let pv = [
    `Hit ${pa.h}+`,
    acA.A ? `${acA.A} auto` : '',
    `${Math.max(0, atkOf('aw') - acA.A)} Würfel`,
    rl(d.aw, 'leth') ? `Krit ab ${d.aw.r.leth}+` : 'Krit auf 6',
  ];
  if (shoot) {
    const P = defPlan({ crit: true });
    const P0 = defPlan({ crit: false });
    pv.push(
      `Verteidigung ${P0.n === P.n ? P0.n : P.n + '–' + P0.n} Würfel`,
      `Save ${d.sv}+`,
      P0.cs + P0.cc ? `${P0.cs + P0.cc} Cover-Save` : 'kein Cover-Save',
    );
    if (!P0.valid) pv.unshift('⚠ kein gültiges Ziel');
  } else {
    const pd = effHit(1);
    pv.push(`Verteidiger Hit ${pd.h}+`, `${d.dw.atk} Würfel`);
  }
  h += `<div class="pv">${pv
    .filter(Boolean)
    .map(x => `<span class="chip${x.startsWith('⚠') ? ' warn' : ''}">${esc(x)}</span>`)
    .join('')}</div>`;
  h += `<div class="row" style="margin:10px 0"><button class="pri big" data-a="d-roll">🎲 Würfeln</button>${d.res ? '<button data-a="d-clear">Zurücksetzen</button>' : ''}</div>`;
  if (d.res) h += shoot ? shotRes() : fightRes();
  h += abPendHtml();
  el.innerHTML = h;
  d.res && ['a', 'd', 'b'].forEach(k => (d.res[k] || []).forEach(x => delete x.fresh));
}
function tapBar() {
  const d = D();
  return `<div class="row sm" style="margin:6px 0"><span class="mut">Würfel antippen:</span><div class="seg"><button data-a="d-tap" data-v="rr" class="${d.tap === 'rr' ? 'on' : ''}">neu würfeln</button><button data-a="d-tap" data-v="set" class="${d.tap === 'set' ? 'on' : ''}">Wert ändern</button></div><span class="hint">„Wert ändern“ für echte Würfel.</span></div>`;
}
function rrBtn(p, grp) {
  const d = D(),
    w = d[p],
    r = d.res;
  const has = rl(w, 'rel') || rl(w, 'cea') || rl(w, 'bal');
  if (!has || r['rr_' + grp]) return '';
  const lab = rl(w, 'rel') ? 'Relentless' : rl(w, 'cea') ? 'Ceaseless' : 'Balanced';
  return `<button data-a="d-auto" data-g="${grp}" data-w="${p}" style="min-height:36px;padding:2px 10px;font-size:14px">${lab}: Fehlwürfe neu würfeln</button>`;
}
function shotRes() {
  const d = D(),
    R = d.res;
  const A = evalAtk(0, R.a);
  const P = defPlan(A);
  const ds = R.d.slice(0, P.roll);
  const X = resolveShot(A, ds, P);
  const auto = [...Array(P.cs)].map(() => ({ auto: 1, v: 0 })).concat([...Array(P.cc)].map(() => ({ auto: 1, v: 0, c: 1 })));
  const after = +d.dW - X.dmg;
  let h =
    tapBar() +
    `<div class="res"><h4>Angriff <span class="mut sm">Hit ${A.h}+</span></h4><div class="dice">${R.a.map((x, i) => dieHtml(x, A.k[i], 'a', i)).join('')}</div><div class="row">${rrBtn('aw', 'a')}</div>
 <p class="tally"><b class="c">${A.C}</b> Krit · <b>${A.N}</b> normal · <span class="mut">${A.F} Fehlwurf</span>${A.dev ? ` · <b class="c">${A.dev}</b> Devastating-Schaden sofort` : ''}</p>${effList(A.L)}</div>`;
  h += `<div class="res"><h4>Verteidigung <span class="mut sm">Save ${d.sv}+ · ${P.n} Würfel</span></h4><div class="dice">${auto.map(x => `<span class="die ${x.c ? 'c' : 'n'} auto" title="Cover-Save">D</span>`).join('')}${ds.map((x, i) => dieHtml(x, X.k[i], 'd', i)).join('')}${P.n ? '' : '<span class="hint">Keine Verteidigungswürfel.</span>'}</div>
 <p class="tally"><b class="c">${X.CS}</b> Krit-Save · <b>${X.NS}</b> normal</p>${effList(P.L)}</div>`;
  h += `<div class="res out"><h4>Ergebnis</h4>${X.L.length ? `<ul class="sm" style="margin:0 0 6px;padding-left:18px">${X.L.map(x => `<li>${esc(x)}</li>`).join('')}</ul>` : ''}
 ${X.E.L.length ? effList(X.E.L) : ''}<p class="tally">Durch: <b class="c">${X.best.remC}</b> Krit × ${X.E.cd} + <b>${X.best.remN}</b> normal × ${X.E.nd}${A.dev ? ` + ${A.dev} Devastating` : ''}</p>
 ${X.DR.length ? `<p class="sm">Disgustingly Resilient: ${X.DR.map(([v, r]) => `${v} Schaden, W6 ${r}${r >= 4 ? ' → −1' : ''}`).join(' · ')}</p>` : ''}${X.cap ? `<p class="sm">Runes of Khorne: ${X.raw} auf 8 Schaden begrenzt.</p>` : ''}
 ${abShotNotes(A, X)}<div class="dmg"><b>${X.dmg}</b> Schaden <span>${after <= 0 ? '· Ziel ausgeschaltet' : `· Ziel hat noch ${after} W`}</span></div>
 ${A.crit && rl(d.aw, 'stun') ? '<p class="hint"><b>Stun:</b> APL des Ziels −1 bis zum Ende seiner nächsten Aktivierung.</p>' : ''}
 ${rl(d.aw, 'blast') || rl(d.aw, 'tor') ? '<p class="hint">Blast/Torrent: für jedes weitere Ziel erneut würfeln.</p>' : ''}
 <p class="hint">Die Saves sind so verteilt, dass möglichst wenig Schaden durchkommt.</p>
 <div class="row">${G_op('d') ? `<button class="pri" data-a="d-apply">Schaden auf ${esc(G_op('d').name)} übertragen</button>` : ''}${rl(d.aw, 'hot') ? `<button data-a="d-hot">Hot-Test würfeln</button>` : ''}</div>
 ${R.hot ? `<p class="sm">Hot-Test: <b>${R.hot}</b> ${R.hot < A.h ? `unter Hit ${A.h}+ → Schütze nimmt <b>${R.hot * 2}</b> Schaden` : '– kein Schaden'}</p>` : ''}</div>`;
  return h;
}
function G_op(w) {
  const d = D(),
    G = g();
  if (!G) return null;
  const s = w === 'd' ? d.ds : d.as,
    id = w === 'd' ? d.dop : d.aop;
  return id ? G.ops[s].find(o => o.id == id && !o.inc) : null;
}
function fightRes() {
  const d = D(),
    R = d.res;
  const A = evalAtk(0, R.a),
    B = evalAtk(1, R.b);
  let h = tapBar();
  const blk = (p, X, grp, dice, lab) =>
    `<div class="res"><h4>${lab} <span class="mut sm">Hit ${X.h}+</span></h4><div class="dice">${dice.map((x, i) => dieHtml(x, X.k[i], grp, i)).join('')}</div><div class="row">${R.f ? '' : rrBtn(p, grp)}</div><p class="tally"><b class="c">${X.C}</b> Krit · <b>${X.N}</b> normal${X.dev ? ` · <b class="c">${X.dev}</b> Devastating sofort` : ''}</p>${effList(X.L)}</div>`;
  h += blk('aw', A, 'a', R.a, 'Angreifer') + blk('dw', B, 'b', R.b, 'Verteidiger');
  if (!R.f)
    return (
      h +
      `<div class="row"><button class="pri" data-a="d-fstart">Kampf auflösen →</button></div><p class="hint">Re-rolls zuerst erledigen. Danach werden die Würfel festgelegt.</p>`
    );
  const F = R.f,
    W = [+d.aW, +d.dW];
  const lw = s => W[s] - F.dmg[s];
  const nm = ['Angreifer', 'Verteidiger'];
  const ws = [d.aw, d.dw];
  h += `<div class="res out"><h4>Auflösung</h4><div class="fstat">${[0, 1].map(s => `<div style="--c:${col(s ? d.ds : d.as)}"><b>${nm[s]}</b><span>${Math.max(0, lw(s))}/${W[s]} W</span></div>`).join('')}</div>`;
  if (F.done)
    h += `<div class="dmg"><b>${F.dmg[1]}</b> : <b>${F.dmg[0]}</b> <span>Schaden (Verteidiger : Angreifer)${lw(1) <= 0 ? ' · Verteidiger ausgeschaltet' : lw(0) <= 0 ? ' · Angreifer ausgeschaltet' : ''}</span></div>`;
  else {
    const s = F.turn,
      o = 1 - s;
    const mine = F.tok[s],
      opp = F.tok[o];
    h += abFightHint(F, s);
    h += `<p><b style="color:${col(s ? d.ds : d.as)}">${nm[s]}</b> ist dran: einen eigenen Erfolg wählen, dann Strike oder Block.</p><div class="dice">${mine.map((t, i) => (t.u ? '' : `<button class="die ${t.k}${F.pick === i ? ' sel' : ''}" data-a="d-fpick" data-i="${i}">${t.k === 'c' ? 'K' : 'N'}</button>`)).join('')}</div>`;
    if (F.pick != null && mine[F.pick] && !mine[F.pick].u) {
      const t = mine[F.pick];
      const dm = t.k === 'c' ? +ws[s].cd : +ws[s].nd;
      const bru = rl(ws[o], 'bru');
      const can = opp
        .map((x, j) => ({ x, j }))
        .filter(({ x }) => !x.u && (t.k === 'c' || x.k === 'n' || frDuel(s)) && !(bru && t.k !== 'c') && F.fanat !== s);
      h += `<div class="row" style="margin-top:6px"><button class="pri" data-a="d-strike">Strike: ${dm} Schaden</button>${can.map(({ x, j }) => `<button data-a="d-block" data-j="${j}">Block: ${x.k === 'c' ? 'Krit' : 'normalen'} Erfolg</button>`).join('')}</div>${bru && t.k !== 'c' ? '<p class="hint">Brutal: mit normalen Erfolgen kann nicht geblockt werden.</p>' : ''}`;
    }
  }
  h += `<ol class="log" style="margin-top:8px">${F.log.map(x => `<li>${esc(x)}</li>`).join('')}</ol>${F.done && (G_op('a') || G_op('d')) ? `<button class="pri" data-a="d-fapply">Schaden ins Spiel übertragen</button>` : ''}${!F.done ? '<button data-a="d-fend" style="margin-top:6px">Auflösung beenden</button>' : ''}</div>`;
  return h;
}
function fNext() {
  const F = D().res.f,
    W = [+D().aW, +D().dW];
  const un = s => F.tok[s].filter(t => !t.u).length;
  F.pick = null;
  {
    const fx = abFanat(F, W, un);
    if (fx != null) {
      F.turn = fx;
      F.fanat = fx;
      return;
    }
  }
  if (W[0] - F.dmg[0] <= 0 || W[1] - F.dmg[1] <= 0 || (!un(0) && !un(1))) {
    F.done = true;
    return;
  }
  let nx = 1 - F.turn;
  if (!un(nx)) nx = F.turn;
  F.turn = nx;
}
function diceRoll() {
  const d = D();
  const mk = (p, side) => {
    const w = d[p];
    const A = Math.min(atkOf(p), accOf(side).A);
    return [...Array(A)].map(() => ({ auto: 1, v: 0 })).concat([...Array(Math.max(0, atkOf(p) - A))].map(() => ({ v: d6(), fresh: 1 })));
  };
  d.res = {
    a: mk('aw', 0),
    d: [...Array(3)].map(() => ({ v: d6(), fresh: 1 })),
    b: d.mode === 'fight' ? mk('dw', 1) : [],
    f: null,
    hot: null,
    dr: [...Array(30)].map(() => d6()),
  };
}
function onDiceClick(a, t) {
  const d = D(),
    R = d.res;
  switch (a) {
    case 'd-mode':
      d.mode = t.dataset.v;
      d.res = null;
      loadTplWeapon(0);
      break;
    case 'd-wp': {
      const x = findWp(t.dataset.w, t.dataset.n);
      if (x) {
        d[t.dataset.w] = wpObj(x);
        d.res = null;
      }
      break;
    }
    case 'd-roll':
      diceRoll();
      break;
    case 'd-clear':
      d.res = null;
      break;
    case 'd-tap':
      d.tap = t.dataset.v;
      break;
    case 'd-srule': {
      const w = d[t.dataset.w];
      if (w) {
        w.r[t.dataset.k] = +t.dataset.v || 1;
        d.res = null;
      }
      break;
    }
    case 'd-rule': {
      const w = d[t.dataset.w],
        k = t.dataset.k,
        r = WRK[k];
      if (Array.isArray(r[2])) {
        const o = r[2],
          i = o.indexOf(w.r[k]);
        w.r[k] = i < 0 ? o[0] : i < o.length - 1 ? o[i + 1] : 0;
      } else w.r[k] = w.r[k] ? 0 : 1;
      if (!w.r[k]) delete w.r[k];
      break;
    }
    case 'd-die': {
      if (!R) return;
      const x = R[t.dataset.g][+t.dataset.i];
      if (!x || x.auto) return;
      if (R.f && t.dataset.g !== 'd') return;
      if (d.tap === 'set') {
        x.v = (x.v % 6) + 1;
      } else {
        if (x.rr) return;
        x.v = d6();
        x.rr = 1;
        x.fresh = 1;
      }
      break;
    }
    case 'd-auto': {
      const w = d[t.dataset.w],
        arr = R[t.dataset.g],
        side = t.dataset.g === 'b' ? 1 : 0;
      const h = effHit(side).h;
      const fail = arr.map((x, i) => ({ x, i })).filter(({ x }) => !x.auto && !x.rr && cls(x.v, h, rl(w, 'leth')) === 'f');
      let pick = [];
      if (rl(w, 'rel')) pick = fail;
      else if (rl(w, 'cea')) {
        const cnt = {};
        fail.forEach(({ x }) => (cnt[x.v] = (cnt[x.v] || 0) + 1));
        const best = Object.keys(cnt).sort((p, q) => cnt[q] - cnt[p] || p - q)[0];
        pick = fail.filter(({ x }) => x.v == best);
      } else pick = fail.slice(0, 1).sort((p, q) => p.x.v - q.x.v);
      pick.forEach(({ x }) => {
        x.v = d6();
        x.rr = 1;
        x.fresh = 1;
      });
      R['rr_' + t.dataset.g] = 1;
      break;
    }
    case 'd-save': {
      const s = +t.dataset.s,
        w = d[t.dataset.w];
      const key = tk(s);
      LIB[key] = LIB[key] || { roster: [], ploys: [] };
      const L = (LIB[key].weapons = LIB[key].weapons || []);
      const j = L.findIndex(x => x.n === w.n);
      const cp = JSON.parse(JSON.stringify(w));
      if (j >= 0) L[j] = cp;
      else L.push(cp);
      ls.set(LK, LIB);
      break;
    }
    case 'd-hot':
      R.hot = d6();
      break;
    case 'd-apply': {
      const o = G_op('d');
      if (!o) return;
      const A = evalAtk(0, R.a),
        P = defPlan(A),
        X = resolveShot(A, R.d.slice(0, P.roll), P);
      push();
      const att = G_op('a');
      o._pois = !!(o.tok && o.tok.poison);
      if (X.ih) o.ihU = 1;
      const w0 = o.w;
      o.w = abMir(o, o.w - X.dmg);
      o.tok = o.tok || {};
      const xs = d.aw.x || [];
      if (frOn() && X.dmg > 0 && xs.includes('Poison') && !o.tok.poison && !isT(d.ds, 'plague-marines')) {
        o.tok.poison = 1;
        log(o.name + ' erhält einen Poison-Token');
      }
      if (frOn() && X.best.remC > 0 && xs.includes('Blaze') && !o.tok.blaze) {
        o.tok.blaze = 1;
        log(o.name + ' erhält einen Blaze-Token');
      }
      if (o.w === 0) {
        o.inc = true;
        log(o.name + ' ausgeschaltet (' + X.dmg + ' Schaden)');
        if (frOn() && isT(d.as, 'goremonger'))
          toast('Gore Tank: War das Ziel sichtbar und bis 2" entfernt, den Tank des Schützen erhöhen.');
      } else log(o.name + ' nimmt ' + X.dmg + ' Schaden');
      abAfter(att, o, d.as, d.ds, d.aw, w0 - o.w, X.best.remC > 0);
      if (R.hot && R.hot < A.h) {
        const ao = G_op('a');
        if (ao) {
          ao.w = Math.max(0, ao.w - R.hot * 2);
          if (!ao.w) ao.inc = true;
          log(ao.name + ' nimmt ' + R.hot * 2 + ' Schaden durch Hot');
        }
      }
      d.dW = o.w;
      d.res = null;
      if (o.inc) d.dop = '';
      break;
    }
    case 'd-fstart': {
      const A = evalAtk(0, R.a),
        B = evalAtk(1, R.b);
      const tok = X => [...Array(X.C)].map(() => ({ k: 'c' })).concat([...Array(X.N)].map(() => ({ k: 'n' })));
      R.f = { tok: [tok(A), tok(B)], turn: 0, dmg: [B.dev, A.dev], shock: [0, 0], log: [], pick: null, done: false };
      if (A.dev) R.f.log.push('Devastating: Verteidiger nimmt ' + A.dev + ' Schaden');
      if (B.dev) R.f.log.push('Devastating: Angreifer nimmt ' + B.dev + ' Schaden');
      const F = R.f;
      if (!F.tok[0].length) F.turn = 1;
      if ((!F.tok[0].length && !F.tok[1].length) || +d.aW - F.dmg[0] <= 0 || +d.dW - F.dmg[1] <= 0) F.done = true;
      break;
    }
    case 'd-fpick':
      R.f.pick = +t.dataset.i;
      break;
    case 'd-strike': {
      if (R.f && R.f.bs === R.f.turn) return false;
      const F = R.f,
        s = F.turn,
        o = 1 - s,
        t0 = F.tok[s][F.pick],
        w = s ? d.dw : d.aw;
      const E = effDmg(s ? 'dw' : 'aw', o);
      let dm = t0.k === 'c' ? E.cd : E.nd;
      t0.u = 1;
      if (t0.k === 'n' && dm > 0 && dOptE(o).ih && !(dOp(o) || {}).ihU && !(F.ihs && F.ihs[o])) {
        F.ihs = F.ihs || [0, 0];
        F.ihs[o] = 1;
        F.log.push('Iron Halo / Impending Apotheosis: Schaden ignoriert');
        dm = 0;
      }
      const nm = ['Angreifer', 'Verteidiger'];
      let drs = '';
      if (dOptE(o).dr && dm >= 3) {
        const r = d6();
        drs = ' (Disgustingly Resilient W6 ' + r + (r >= 4 ? ' → −1' : '') + ')';
        if (r >= 4) dm--;
      }
      F.dmg[o] += dm;
      F.hit = F.hit || [0, 0];
      F.cr = F.cr || [0, 0];
      if (dm > 0) {
        F.hit[s] = 1;
        if (t0.k === 'c') F.cr[s] = 1;
      }
      F.log.push(nm[s] + ': Strike mit ' + (t0.k === 'c' ? 'Krit' : 'normal') + ' → ' + dm + ' Schaden' + drs);
      if (t0.k === 'c' && rl(w, 'sho') && !F.shock[s] && frResol(o)) {
        F.shock[s] = 1;
        F.log.push('Resolute: Shock wirkt nicht');
      }
      if (t0.k === 'c' && rl(w, 'sho') && !F.shock[s]) {
        F.shock[s] = 1;
        const op = F.tok[o];
        const j = op.findIndex(x => !x.u && x.k === 'n');
        const j2 = j >= 0 ? j : op.findIndex(x => !x.u);
        if (j2 >= 0) {
          op[j2].u = 1;
          F.log.push('Shock: ' + nm[o] + ' verliert einen ' + (op[j2].k === 'c' ? 'Krit' : 'normalen Erfolg'));
        }
      }
      if (F.fanat != null) {
        F.fanatUsed = 1;
        F.fanat = null;
        F.log.push('Fanatical Retribution');
      }
      fNext();
      break;
    }
    case 'd-bs': {
      const F = R.f;
      F.bs = 1;
      F.bsUsed = 1;
      F.turn = 1;
      F.pick = null;
      F.log.push('Bladed Stance');
      break;
    }
    case 'd-block': {
      const F = R.f,
        s = F.turn,
        o = 1 - s;
      F.bs = null;
      F.tok[s][F.pick].u = 1;
      const x = F.tok[o][+t.dataset.j];
      x.u = 1;
      F.log.push(['Angreifer', 'Verteidiger'][s] + ': Block gegen ' + (x.k === 'c' ? 'Krit' : 'normalen Erfolg'));
      fNext();
      break;
    }
    case 'd-fend':
      R.f.done = true;
      break;
    case 'd-fapply': {
      const F = R.f;
      push();
      const GG = g(),
        A0 = GG && GG.ops[d.as] && GG.ops[d.as].find(x => x.id == d.aop),
        D0 = GG && GG.ops[d.ds] && GG.ops[d.ds].find(x => x.id == d.dop);
      [
        ['a', 0],
        ['d', 1],
      ].forEach(([w, s]) => {
        const o = G_op(w);
        if (!o) return;
        o.tok = o.tok || {};
        o._pois = !!o.tok.poison;
        const xs = (s ? d.aw : d.dw).x || [];
        const st = 1 - s;
        if (frOn() && F.hit && F.hit[st] && xs.includes('Poison') && !o.tok.poison && !isT(s ? d.ds : d.as, 'plague-marines')) {
          o.tok.poison = 1;
          log(o.name + ' erhält einen Poison-Token');
        }
        if (frOn() && F.cr && F.cr[st] && xs.includes('Blaze') && !o.tok.blaze) {
          o.tok.blaze = 1;
          log(o.name + ' erhält einen Blaze-Token');
        }
        if (!F.dmg[s]) return;
        o.w = abMir(o, o.w - F.dmg[s]);
        if (!o.w) {
          o.inc = true;
          log(o.name + ' im Nahkampf ausgeschaltet');
        } else log(o.name + ' nimmt ' + F.dmg[s] + ' Schaden im Nahkampf');
      });
      frGoreKill(A0, D0, d.as);
      frGoreKill(D0, A0, d.ds);
      abAfter(A0, D0, d.as, d.ds, d.aw, F.dmg[1], 0);
      abAfter(D0, A0, d.ds, d.as, d.dw, F.dmg[0], 0);
      if (F.ihs) {
        if (F.ihs[0] && A0) A0.ihU = 1;
        if (F.ihs[1] && D0) D0.ihU = 1;
      }
      {
        const ga = frActOf();
        if (ga) ga.rage = 0;
      }
      const ao = G_op('a'),
        dop = G_op('d');
      d.aW = ao ? ao.w : d.aW;
      d.dW = dop ? dop.w : d.dW;
      d.res = null;
      break;
    }
    default:
      return false;
  }
  return true;
}
function onDiceField(t) {
  const d = D();
  const path = t.dataset.df || t.dataset.dfi;
  const parts = path.split('.');
  let o = d;
  for (let i = 0; i < parts.length - 1; i++) o = o[parts[i]];
  const k = parts[parts.length - 1];
  let v = t.type === 'checkbox' ? t.checked : t.value;
  if (k === 'load') {
    if (v === '') return;
    const w = parts[0];
    const s = w === 'aw' ? d.as : d.ds;
    const L = (LIB[tk(s)] || {}).weapons || [];
    if (L[+v]) d[w] = JSON.parse(JSON.stringify(L[+v]));
    d.res = null;
    return;
  }
  if (t.type === 'number' || t.dataset.num) v = +v;
  o[k] = v;
  if (path === 'as' || path === 'ds') {
    if (path === 'as') d.aop = '';
    else d.dop = '';
  }
  if (path === 'aop' || path === 'dop') {
    const op = G_op(path[0]);
    if (op) {
      if (path === 'aop') {
        d.cond.injA = op.w < op.mw / 2;
        d.aW = op.w;
      } else {
        d.dW = op.w;
        d.cond.injD = op.w < op.mw / 2;
        d.cond.tord = op.order;
      }
    }
    const w = path === 'dop' ? 1 : 0;
    autoOpt(w);
    const t = op && tplOf(w ? d.ds : d.as, op);
    if (t) {
      if (w) d.sv = t.sv;
      loadTplWeapon(w);
    }
    d.res = null;
  }
  if (path !== 'aw.n' && path !== 'dw.n' && d.res && !d.res.f && /^(aw|dw)\.(atk)$/.test(path)) d.res = null;
}
function diceFromAct(k) {
  const G = g(),
    a = G.act;
  if (!a) return;
  const d = D();
  const o = G.ops[a.s].find(x => x.id == a.id);
  d.mode = k === 'fgt' ? 'fight' : 'shoot';
  d.as = a.s;
  d.aop = a.id;
  d.ds = 1 - a.s;
  d.dop = '';
  d.cond.injA = o.w < o.mw / 2;
  d.aW = o.w;
  d.res = null;
  autoOpt(0);
  dOpt(1);
  d.opt[1] = {};
  loadTplWeapon(0);
  S.tab = 'dice';
}

/* dice/team-helpers: Team data in setup and dice roller */
/* ================= TEAM INTEGRATION ================= */
const TOKN = { poison: 'Poison', blaze: 'Blaze', bleed: 'Bleeding' };
const XR = {
  Poison: 'If you inflict damage with any successes, the target gains a Poison token (1 damage whenever it is activated).',
  Toxic: '+1 to both Dmg stats against an enemy operative that had one of your Poison tokens at the start of the action.',
  Blaze: 'If you inflict damage with any critical successes, the target gains a Blaze token (D3 damage whenever it is activated).',
  Psychic: 'Psychic weapon.',
  Ritual: 'The first time you inflict damage in the sequence, you can increase this operative\'s Gore Tank.',
  Drag: 'Before damage, move the target up to 2" per unblocked success towards this operative, as close as possible.',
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
/* A kill team always has all of its ploys (Core Rules, Ploys), so there is nothing to select. Teams with stored data get the full list;
   ids stay, so ploys used in a running game remain used. Also repairs saved games and rosters in which ploys were removed or changed. */
function ploySync(i) {
  const p = S.cfg.p[i],
    td = TD[p.team];
  if (!td) return;
  const old = p.ploys || [],
    used = (S.g && S.g.used && S.g.used[i]) || {},
    std = td.ploys.map(([n, t, d]) => ({ id: (old.find(x => x.n === n) || {}).id || uid(), n, t, c: 1, d }));
  p.ploys = std.concat(old.filter(x => used[x.id] && !std.some(y => y.id === x.id)));
}
/* Teams without stored data: the players enter the ploys of their team themselves, in the Ploys tab */
function ployEdit(i) {
  const p = S.cfg.p[i];
  if (!p.team || TD[p.team] || (i === 1 && pve())) return '';
  return `<details class="box" data-k="pe-${i}" ${OPEN.has('pe-' + i) ? 'open' : ''}><summary><b>Enter the ploys of ${esc(tname(i))}</b></summary><p class="hint">No ploys are stored for this team. Enter them once from your team rules.${p.team === 'custom' ? '' : ' They are remembered on this device.'} Command Re-roll is included automatically.</p><div class="ros">${p.ploys.map((r, j) => `<div class="r p"><div class="pin"><input data-f="pn" data-i="${i}" data-j="${j}" value="${esc(r.n)}" placeholder="Ploy name" aria-label="Ploy"></div><select data-f="pt" data-i="${i}" data-j="${j}" aria-label="Type"><option value="S" ${r.t === 'S' ? 'selected' : ''}>Strategy</option><option value="F" ${r.t === 'F' ? 'selected' : ''}>Firefight</option></select><input type="number" min="0" max="3" data-f="pc" data-i="${i}" data-j="${j}" value="${r.c}" aria-label="CP"><button data-a="pdel" data-i="${i}" data-j="${j}" aria-label="Remove">✕</button></div>`).join('')}</div>
 <div class="row"><button data-a="padd" data-i="${i}" data-t="S">+ Strategy Ploy</button><button data-a="padd" data-i="${i}" data-t="F">+ Firefight Ploy</button></div></details>`;
}
function setTeam(i, v) {
  const p = S.cfg.p[i];
  p.team = v;
  const td = TD[v];
  if (LIB[v] && ((LIB[v].roster || []).length || (LIB[v].ploys || []).length)) {
    p.roster = JSON.parse(JSON.stringify(LIB[v].roster || []));
    p.ploys = JSON.parse(JSON.stringify(LIB[v].ploys || []));
  } else {
    if (td || !v) p.roster = [];
    p.ploys = [];
  }
  ploySync(i);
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
  const n = p.roster.length,
    cap = nCap(i),
    full = nFull(i),
    nm = nem() && nemOn(i);
  return `<div class="tdbox"><p class="sm"><b>Selection:</b> ${esc(td.sel)}</p><p class="sm">Selected: <b style="color:${n === (cap || td.size) ? 'var(--ok)' : 'var(--ink)'}">${n}/${cap || td.size}</b>${nm ? ` alongside a ${NSZN[nemGet(i).sz]} Nemesis. The other selection rules still apply, but you choose who is left out (even the leader).` : ''}${lead > 1 ? ' · <span style="color:#ffb4ad">more than one leader</span>' : ''}${lead === 0 && n && !nm ? ' · <span style="color:#ffb4ad">no leader</span>' : ''}</p>
 <div class="acts">${td.ops
   .map(o => {
     const c = p.roster.filter(r => r.tpl === o.k).length;
     const max = o.multi ? (o.multi > 1 ? o.multi : 99) : o.slots || 1;
     const one = max === 1 && c;
     return `<span class="pm"><button data-a="radt" data-i="${i}" data-k="${o.k}" ${one ? 'data-d="1"' : ''} class="${o.lead ? 'lead' : ''}${c ? ' sel' : ''}" ${(c >= max || full) && !one ? 'disabled' : ''} title="APL ${o.apl} · Move ${o.mv}&quot; · Save ${o.sv}+ · ${o.w} W">${esc(o.n)}${o.lead ? ' ★' : ''}<i>${o.w}W${one ? ' ✓' : ''}</i></button>${one ? '' : minusBtn(c, `data-a="radt" data-i="${i}" data-k="${o.k}"`, o.n)}</span>`;
   })
   .join('')}</div>
 <p class="hint">★ = leader. Tapping adds the operative with its stats, tapping a selected one again (or −) removes it. You select weapon options later in the dice helper.</p></div>`;
}
function tdBadge(i) {
  const p = S.cfg.p[i],
    td = TD[p.team];
  if (!td) return '';
  return `<p class="tdbadge">✓ Stats stored · checked against the official team rules (${esc(td.upd)}) · archetypes: ${esc(td.arch.join(', '))}</p>`;
}
function tdChips(i) {
  const p = S.cfg.p[i];
  return `<div class="row tdrow"><span class="sm mut">Teams with stored stats:</span>${Object.keys(TD)
    .map(k => `<button class="tdchip ${p.team === k ? 'on' : ''}" data-a="pickteam" data-i="${i}" data-k="${k}">${esc(TEAM[k])}</button>`)
    .join('')}</div>`;
}
function tdEquip(i) {
  const p = S.cfg.p[i],
    td = TD[p.team];
  if (!td) return '';
  return `<h3>Faction equipment</h3><div class="eq">${td.eq.map(e => `<label title="${esc(e[1])}"><input type="checkbox" data-f="eq" data-i="${i}" data-k="f:${esc(e[0])}" ${p.equip['f:' + e[0]] ? 'checked' : ''}><span class="eqn">${esc(e[0])}</span>${ib('fe|' + p.team + '|' + e[0], e[0] + ' reveal')}</label>`).join('')}</div>`;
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
    h += `<div class="ctl" style="margin-top:4px">${toks.map(k => `<button data-a="tok" data-s="${s}" data-id="${o.id}" data-k="${k}" class="tk ${o.tok && o.tok[k] ? 'on' : ''}">${TOKN[k]}</button>`).join('')}${gt ? `<button data-a="gore" data-s="${s}" data-id="${o.id}" class="tk on">Gore Tank: ${['empty', 'half', 'full'][o.gore]}</button>` : ''}</div>`;
  if (t)
    h += `<div class="sm mut" style="margin-top:4px">APL ${t.apl} · Move ${t.mv}" · Save ${t.sv}+</div><details class="sm"><summary>Weapons and abilities</summary>${wpTable(t)}${t.opt ? `<p class="hint">Options: ${esc(t.opt)}</p>` : ''}${t.ab.length ? `<ul class="rl">${t.ab.map(a => `<li><b>${esc(a[0])}:</b> ${esc(a[1])}</li>`).join('')}</ul>` : ''}</details>`;
  return h + ssDcRow(s, o, t);
}
function teamRulesHtml() {
  let h = `<p class="hint">${frOn() ? 'Faction rules are on: the tracker applies them.' : 'Faction rules are off (quick game). Turn them on in the setup.'}</p>`;
  [0, 1].forEach(s => {
    const t = tdOf(s);
    if (!t) return;
    const p = S.cfg.p[s];
    h += `<h3>${esc(TEAM[p.team])}</h3><ul>${t.fac.map(f => `<li><b>${esc(f[0])}</b>${f[0] === 'Chapter Tactics' ? ib('cts|' + s, 'Explain Chapter Tactics') : ''}: ${esc(f[1])}${f[0] === 'Chapter Tactics' ? esc(frCtTxt(s)) + ctDet(ctAct(s)) : ''}</li>`).join('')}</ul><p class="sm">${GWPDF[p.team] ? xlnk(GWPDF[p.team], 'Official team rules (PDF)') + ' · ' : ''}${lnk('kill-teams/' + p.team, 'Full text on Wahapedia')} · Stand ${esc(t.upd)}</p>`;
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
  const a = w ? null : frActOf();
  const x = t.wp.find(q => q[1] === ty && !wpWhy(a, o, q)) || t.wp.find(q => q[1] === ty);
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
  const cur = d[w ? 'dw' : 'aw'].n,
    act = w ? null : frActOf(),
    no = list.map(x => [x[0], wpWhy(act, o, x)]).filter(x => x[1]);
  return list.length
    ? `<div class="wpick"><span class="sm mut">Weapons of ${esc(t.n || (o && o.n) || 'this operative')}:</span><div class="acts">${list.map(x => `<button data-a="d-wp" data-w="${w ? 'dw' : 'aw'}" data-n="${esc(x[0])}" class="${cur === x[0] ? 'on' : ''}" ${no.some(y => y[0] === x[0]) ? 'disabled' : ''}>${esc(x[0])}<i>${x[2]}× ${x[3]}+ ${x[4]}/${x[5]}</i></button>`).join('')}</div>${no.length ? `<p class="hint">Not possible now: ${no.map(y => esc(y[0] + ' (' + y[1] + ')')).join(' · ')}.</p>` : ''}</div>`
    : `<p class="hint">${esc(t.n)} has no ${ty === 'R' ? 'ranged' : 'Melee'} weapon.</p>`;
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
    L.push(['Toxic', 'Target has Poison: Dmg +1 → ' + nd + '/' + cd]);
  }
  if (O.red4) {
    const a = nd,
      b = cd;
    if (nd >= 4) nd--;
    if (cd >= 4) cd--;
    if (a !== nd || b !== cd) L.push(['Sermon', 'Dmg of 4+ reduced by 1: ' + a + '/' + b + ' → ' + nd + '/' + cd]);
  }
  if (tw && nXeno() && (nd >= 4 || cd >= 4)) {
    const a = nd,
      b = cd;
    if (nd >= 4) nd--;
    if (cd >= 4) cd--;
    L.push(['Xenotech Shielding', 'Dmg of 4+ inflicts 1 less: ' + a + '/' + b + ' → ' + nd + '/' + cd]);
  }
  if (abBrut(tw) && cd > nd) {
    L.push(['Brutish', 'Critical Dmg inflicted as Normal Dmg: ' + cd + ' → ' + nd]);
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
  const c5 = w && shoot ? autoCrit5() : '';
  const it = [
    F && isT(so, 'plague-marines') ? ['pois', 'Has a Poison token (for Toxic)'] : null,
    shoot && w ? ['dcrit5', 'Critical save on 5+' + (c5 ? ` <span class="mut">· set automatically: ${esc(c5)}</span>` : ''), c5] : null,
    F && isT(sw, 'sanctifiers') ? ['red4', 'Sermon active: Dmg of 4+ reduced by 1'] : null,
    F && isT(sw, 'plague-marines') ? ['dr', 'Disgustingly Resilient (D6 per attack dice with 3+ damage)'] : null,
    shoot && w && F && isT(sw, 'goremonger') ? ['cap8', 'Runes of Khorne: max. 8 damage per shot'] : null,
  ].filter(Boolean);
  return (
    `<div class="row" style="margin-top:6px">${it.map(([k, l, auto]) => `<label class="ckl"><input type="checkbox" data-df="opt.${w}.${k}" ${auto || O[k] ? 'checked' : ''} ${auto ? 'disabled' : ''}> ${l}</label>`).join('')}</div>` +
    frOptHtml(w)
  );
}
function xRules(w) {
  return w.x && w.x.length
    ? `<ul class="sm rl">${w.x
        .map(x => {
          const k = x.split(' ')[0];
          const r = /^Range/.test(x) ? 'Only targets within ' + x.slice(6) + '.' : XR[k] || 'Team rule, see team page.';
          return `<li><b>${esc(x)}:</b> ${esc(r)}${!frOn() && /^(Poison|Toxic|Blaze)$/.test(k) ? ' <i class="mut">Faction rules off: not applied.</i>' : ''}</li>`;
        })
        .join('')}</ul>`
    : '';
}

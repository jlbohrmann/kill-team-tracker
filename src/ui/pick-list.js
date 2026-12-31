/* ui/pick-list: Fold-out list that looks like a drop-down menu but has an i on every row (game mode, mission pack, mission, Crit Op, Tac Op, Nemesis, rules of a kill team ...), and the texts behind these i */
/* The iPhone's own menu cannot hold an i. The list writes into a hidden <select> with the usual data (data-f, data-nf, data-g) and sends its "change",
   so a field works like every other one and needs no second handler.
   pickSel(label, at, opts, cur, x): opts = [[value, name, key of its info box, small second line, not possible, headline above it]];
   x = {k: name of the list (which one is open), none: text while nothing is selected, info: info box while nothing is selected} */
const pkKeyOf = at => 'pk-' + at.replace(/data-/g, '').replace(/[^\w]+/g, '-');
function pickSel(label, at, opts, cur, x) {
  x = x || {};
  const k = x.k || pkKeyOf(at),
    c = opts.find(o => String(o[0]) === String(cur == null ? '' : cur)),
    sel = c && c[0] !== '';
  const row = o =>
    `${o[5] ? `<h4>${esc(o[5])}</h4>` : ''}<div class="tlw"><button type="button" class="tlr${o === c ? ' on' : ''}" data-a="pk" data-v="${esc(o[0])}" aria-pressed="${o === c}" ${o[4] ? 'disabled' : ''}><span class="tln">${esc(o[1])}${o[3] ? `<small>${esc(o[3])}</small>` : ''}</span></button>${o[2] ? ib(o[2], o[1] + ' reveal') : ''}</div>`;
  return `<div class="pkw"><details class="tl pks" data-k="${k}" ${OPEN.has(k) ? 'open' : ''}><summary><span class="tlh">${esc(label)}</span><b>${c ? esc(c[1]) : esc(x.none || 'Select')}${sel && c[2] ? ib(c[2], c[1] + ' reveal') : x.info ? ib(x.info, label + ' explain') : ''}</b><span class="tlx">${sel ? 'Change' : 'Select'}</span></summary><div class="tlg pkl">${opts.map(row).join('')}</div></details><select class="pkh" hidden aria-hidden="true" tabindex="-1" ${at}>${opts.map(o => `<option value="${esc(o[0])}" ${o === c ? 'selected' : ''} ${o[4] ? 'disabled' : ''}>${esc(o[1])}</option>`).join('')}</select></div>`;
}
function pkClose(t) {
  const d = t.closest('details');
  if (!d) return;
  OPEN.delete(d.dataset.k);
  d.open = false;
}
function pkTap(t) {
  const s = t.closest('.pkw').querySelector('select');
  pkClose(t);
  if (s.value === t.dataset.v) return;
  s.value = t.dataset.v;
  s.dispatchEvent(new Event('change', { bubbles: true }));
}
/* ---------- the lists ---------- */
const modeSel = () => pickSel('Game mode', 'data-f="mode"', Object.entries(MODES).map(([k, m]) => [k, m.n || k, 'su|mode|' + k]), S.cfg.mode);
const packSel = () => pickSel('Mission pack', 'data-f="pack"', PACKLIST.map(k => [k, PACKS[k].n, 'su|pack|' + k]), S.cfg.pack);
const misSel = () => pickSel('Mission', 'data-f="mission"', Object.entries(MISSIONS).map(([k, m]) => [k, m[0], 'ms|' + k, (m[4] || [])[0]]), S.cfg.mission);
/* ---------- texts ---------- */
const MODEX = {
  pvp: 'Two players, each with one kill team. You play a mission of the selected pack and score victory points (VP) for the Crit Op, the Kill Op and, in Approved Ops, a secret Tac Op. The most VP after four Turning Points wins. This is the normal game, also in tournaments.',
  pve: 'You play alone, or together as one side, against enemies without a player (NPOs). The app tells you what they do. There are no VP: each of the three missions is won or lost. Good for learning the rules.',
  njo: 'Alone or together against NPOs, with larger missions. Cards decide which NPO acts, reinforcements arrive, and each side can have a Nemesis: a huge operative that you build yourselves. The missions can be linked to a campaign.',
  nvs: 'Two players. In Nemesis Ops each has a Nemesis, a huge operative that you build yourselves, and fewer other operatives. In Adversary Ops both play with normal kill teams, and a third party attacks both.',
};
const PACKX = {
  prelim: 'The simple missions of the Core Book: a Crit Op (Secure, Loot or Transmission) and the Kill Op. No Tac Op and no Primary Op. Good for the first games.',
  ao24: 'Crit Op, Tac Op and Kill Op, one of them as your secret Primary Op with a bonus. After setting up there is a Scouting step: both choose in secret between additional equipment, a free move or a free ploy. No initiative cards.',
  ao25: 'Crit Op, Tac Op and Kill Op, one of them as your secret Primary Op with a bonus. Whoever loses the roll for the initiative gains a card that changes a later roll. No Scouting step.',
  ao26: 'The newest pack, used in tournaments. Crit Op, Tac Op and Kill Op, one of them as your secret Primary Op with a bonus. Initiative cards as in 2025, new maps and new ops.',
};
/* goal, how it works, how it ends: the first lines of every mission text */
const misHtml = l => (l ? `<p><b>Goal:</b> ${esc(l[0])}</p>${l[1] ? `<p><b>How:</b> ${esc(l[1])}</p>` : ''}${l[2] ? `<p><b>End:</b> ${esc(l[2])}</p>` : ''}` : '');
function pkInfo(r) {
  const k = r[2];
  if (r[1] === 'mode' && MODES[k]) return { t: MODES[k].n, s: 'Game mode', h: `<p>${esc(MODEX[k] || MODEX[ML(k)] || 'A game mode that was added to the app.')}</p>` };
  if (r[1] === 'pack' && PACKS[k]) return { t: PACKS[k].n, s: 'Mission pack', h: `<p>${esc(PACKX[k] || PACKS[k].about || 'A mission pack that was added to the app.')}</p>${PACKS[k].crit.length ? `<p><b>Crit Ops:</b> ${esc(PACKS[k].crit.map(c => c[0]).join(', '))}</p>` : ''}${PACKS[k].tac ? `<p><b>Tac Ops</b> by archetype:</p><ul class="rl">${Object.entries(PACKS[k].tac).map(([a, l]) => `<li><b>${esc(a)}:</b> ${esc(l.map(c => c[0]).join(', '))}</li>`).join('')}</ul>` : ''}` };
  if (r[1] === 'strat')
    return { t: 'Mission by strategies', s: 'Nemesis Ops', h: `<p>Both players choose a strategy in secret. The combination decides which mission is played:</p><ul class="rl"><li>Both the same: ${esc(NMIS.no1.n)}</li>${[[2, 3], [1, 3], [1, 2]].map(([a, b]) => `<li>${NSTRAT[a]} and ${NSTRAT[b]}: ${esc(NMIS[stratMis(a, b)].n)}</li>`).join('')}</ul>` };
  if (r[1] === 'nst' && NSTRAT[k])
    return { t: NSTRAT[k], s: 'Strategy · Nemesis Ops', h: `<p>The mission depends on what the opponent chooses:</p><ul class="rl">${[1, 2, 3].map(b => `<li><b>${NSTRAT[b]}:</b> ${esc(NMIS[stratMis(+k, b)].n)}. ${esc(NMIS[stratMis(+k, b)].br[0])}</li>`).join('')}</ul>` };
  if (r[1] === 'sz' && NSZ[k]) {
    const z = NSZ[k];
    return { t: z.n + ' Nemesis', s: 'Size', h: `<p>${z.w} wounds, Control ${z.ctl}, Move ${z.mv}", Save ${z.sv}+, ${z.ws} weapon selections.</p><p>The larger the Nemesis, the fewer other operatives you select. Control replaces the APL stat when a marker is contested.</p>` };
  }
  if (r[1] === 'pre' && NPRE[k]) {
    const p = NPRE[k],
      P = nemProf(Object.assign({ mod: {} }, p)),
      al = NALG[p.alg];
    return { t: p.name, s: 'Nemesis template · ' + esc(al[0]) + ' · ' + NSZ[p.sz].n, h: `${wpTable({ wp: P.wp })}<h3 style="font-size:20px;margin-top:10px">Traits</h3><ul class="rl">${[[al[1], al[2]]].concat(p.tr.map(x => [NTRI[x][1], NTRI[x][2]])).map(x => `<li><b>${esc(x[0])}:</b> ${esc(x[1])}</li>`).join('')}</ul><p class="hint">Intended for ${esc(p.team)}. You can change everything afterwards.</p>` };
  }
  if (r[1] === 'tm' && TD[k]) {
    const t = TD[k];
    return { t: TEAM[k], s: 'Kill Team', h: `${clsOf(k) ? `<div class="tla">${clsChip(k)}${ib('su|cls', 'Explain ' + clsOf(k))}</div>` : ''}${t.arch.length ? `<div class="tla"><span class="tlh">Archetypes</span>${archChips(t)}</div>` : ''}${t.about ? `<p>${esc(t.about)}</p>` : ''}${t.fac.length ? `<h3 style="font-size:20px;margin-top:10px">Faction rules</h3><ul class="rl">${t.fac.map(f => `<li><b>${esc(f[0])}:</b> ${esc(f[1])}</li>`).join('')}</ul>` : ''}` };
  }
  return null;
}

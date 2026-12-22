/* tutorial/pack-chapters: Tutorial chapters that depend on the mission pack, sequence chart */
/* ===== Tutorial: paketabhängige Kapitel und Ablaufgrafik ===== */
const TPK = ['ao26', 'ao25', 'ao24', 'prelim'];
function tpk() {
  const T = tutS();
  if (T.pk && TPK.includes(T.pk)) return T.pk;
  return ML(S.cfg.mode) === 'pvp' && TPK.includes(S.cfg.pack) ? S.cfg.pack : 'ao26';
}
const isAO = pk => pk !== 'prelim';
function flowHtml(pk) {
  const P = PACKS[pk],
    ao = isAO(pk);
  const box = (n, t, d, ch, cls) =>
    `<button class="fd-b ${cls || ''}" data-a="tut-go" data-v="${ch}"><span class="fd-n">${n}</span><span class="fd-t"><b>${t}</b><span>${d}</span></span></button>`;
  const dn = '<div class="fd-ar" aria-hidden="true">↓</div>';
  const pre = [
    box(
      '1',
      'Set up the battle',
      pk === 'prelim'
        ? 'Roll off for the initiative · map by D6 · Crit Op by D3 · place objective markers · drop zones'
        : 'Terrain according to one of the 6 maps · determine the Crit Op · roll-off: the winner determines the initiative · drop zones' +
            (P.cards ? ' · Re-roll card for the player without the initiative' : ''),
      8,
    ),
    box(
      '2',
      'Operatives & equipment',
      'Select in secret · up to 4 equipment options · both start with 2CP' + (ao ? ' · select a Tac Op in secret' : ''),
      9,
    ),
    box('3', 'Set up', 'Equipment, then one third of the kill team at a time · all with Conceal', 10),
  ];
  if (P.scout) pre.push(box('4', 'Scouting', 'Equip, Ploy or Reposition · the winner determines the initiative in TP 1', 10, 'fd-hl'));
  const ini = P.cards
    ? "Roll-off in every TP, including TP 1 · initiative cards · in a tie, the player who currently doesn't have the initiative wins"
    : P.scout
      ? 'TP 1: the scouting winner decides · from TP 2 roll-off'
      : "Roll-off · in a tie, the player who last didn't have the initiative decides";
  return `<div class="fd" role="img" aria-label="Game sequence ${esc(P.n)}">
 <div class="fd-g fd-pre"><div class="fd-h">Preparation</div>${pre.join(dn)}</div>${dn}
 <div class="fd-g fd-tp"><div class="fd-h">Turning Point <span class="fd-x">× 4</span></div>
  <div class="fd-ph fd-st"><div class="fd-phh">Strategy phase</div>${box('A', 'Initiative', ini, 12, P.cards || P.scout ? 'fd-hl' : '')}${dn}${box('B', 'Ready', '+1CP each; from TP 2 the player without the initiative gains 2CP · all operatives ready', 13)}${dn}${box('C', 'Gambits', 'Alternate Strategy Ploys or passing' + (ao ? ' · TP 1: select the Primary Op in secret' : '') + (P.scout ? ' · scouting ploy for 0CP' : ''), 14, ao ? 'fd-hl' : '')}</div>${dn}
  <div class="fd-ph fd-ff"><div class="fd-phh">Firefight phase</div>${box('D', 'Activate operatives', 'Alternate one operative each: order, actions up to the APL · once done, you can counteract', 15)}</div>${dn}
  ${box('E', 'End of the TP', ao ? 'Score Crit Op, Tac Op and Kill Op · no more than 6VP per op' : 'Score Crit Op and Kill Op', 21)}
  <div class="fd-loop">↺ back to the Strategy phase until TP 4 has been played</div></div>${dn}
 <div class="fd-g fd-end"><div class="fd-h">End of the battle</div>${box('✓', 'Result', (ao ? 'Reveal Primary Op: +½ of its VP, rounding up · ' : '') + 'Kill Op: +1VP for the higher kill grade · most VP wins', 22)}</div></div>
 <p class="hint">Coloured outline: what is special in ${esc(P.n)}. Tap to open the matching chapter.</p>`;
}
const TUTF = {
  flow: pk => ({
    b: `<p>This is how a game with <b>${esc(PACKS[pk].n)}</b> works. Select another mission pack above and the graphic adapts.</p>${flowHtml(pk)}`,
  }),
  mission: pk =>
    pk === 'prelim'
      ? {
          b: `<p>The <b>Preliminary Ops</b> from the Core Book are meant as an introduction. There are only two ops:</p><ul><li><b>Crit Op</b>: Secure, Loot or Transmission; the player with the initiative rolls for it with a D3</li><li><b>Kill Op</b>: VP for incapacitated enemy operatives, scaled by kill grade</li></ul><p>There are no Tac Ops or Primary Op here. In tournaments you play <b>Approved Ops</b>.</p><p class="tt-tip">In the setup you select the mission pack, killzone and map.</p>`,
        }
      : {
          b: `<p>In tournaments you play <b>Approved Ops</b>, here ${esc(PACKS[pk].n)}. Each game has three kinds of ops:</p><ul><li><b>Crit Op</b>: shared by both players, usually around objective markers</li><li><b>Tac Op</b>: each player secretly selects one from their team's archetypes</li><li><b>Kill Op</b>: VP for incapacitated enemy operatives, scaled by kill grade</li></ul><p>No more than 6VP can be scored from each op. In TP 1, each player secretly selects one of them as their <b>Primary Op</b>. At the end it additionally scores half its VP, rounding up.</p>${pk === 'ao24' ? '<p>Approved Ops 2024 additionally has a <b>Scouting</b> step before the battle. It determines the initiative in TP 1.</p>' : '<p>From Approved Ops 2025 there is no more scouting. Instead you roll for the initiative in every TP and can change the roll with <b>initiative cards</b>.</p>'}<p class="tt-tip">In the setup you select the mission pack, Crit Op, killzone and map. The map determines the terrain, drop zones and objective markers.</p>`,
        },
  setup: pk =>
    pk === 'prelim'
      ? {
          b: `<ol class="flow"><li>Set up the terrain and determine the terrain types</li><li><b>Roll-off</b>: the winner decides who has the initiative</li><li>The player with the initiative rolls for the map (D6: 1–3 map 1, 4–6 map 2) and the Crit Op (D3)</li><li>Objective markers: the player without the initiative places one on the centreline. Then each player places one in their half, initiative first, within 3" of the centreline</li><li>Select drop zones, initiative first</li></ol><p>A <b>roll-off</b> means: both roll a D6, the higher roll wins, ties are re-rolled.</p>`,
        }
      : {
          b: `<ol class="flow"><li>Set up the terrain according to one of the 6 maps and determine the terrain types</li><li>Agree on the Crit Op and place its objective markers on the killzone floor (except in Bheta-Decima)</li><li><b>Roll-off</b>: the winner decides who has the initiative. The player with it selects a drop zone, the other player gets the other one.</li></ol><p>A <b>roll-off</b> means: both roll a D6, the higher roll wins, ties are re-rolled.</p>${PACKS[pk].cards ? '<p>In ' + esc(PACKS[pk].n) + ' the player without the initiative gets the <b>Re-roll</b> initiative card. Initiative cards later change the initiative rolls.</p>' : "<p>The player with the initiative here sets up first and resolves scouting first. Initiative cards don't exist yet in Approved Ops 2024.</p>"}<p>An objective marker wholly within a player's territory is that player's marker. The marker on the centreline is the centre one.</p>`,
        },
  select: pk => ({
    h: isAO(pk) ? 'Operatives, equipment and Tac Op' : 'Operatives and equipment',
    b: `<ol class="flow"><li>Select operatives in secret according to your team's selection rules, then reveal simultaneously</li><li>Select up to 4 equipment options in secret, each only once, then reveal</li>${isAO(pk) ? "<li>Select a Tac Op in secret from one of your team's archetypes</li>" : ''}</ol><p>Each player starts with <b>2CP</b>.</p>${isAO(pk) ? '<p class="tt-tip">The tracker shows Tac Ops hidden. Only “Select / view” reveals them for the respective player.</p>' : ''}`,
  }),
  deploy: pk =>
    pk === 'ao24'
      ? {
          h: 'Setting up and scouting',
          b: `<ol class="flow"><li>Alternate placing equipment that is set up before the battle, piece by piece</li><li>Alternate setting up one third of your kill team each (rounding up) wholly within your own drop zone</li><li>All operatives start with a <b>Conceal</b> order</li></ol><p>The player with the initiative goes first each time.</p><h3>Scouting</h3><p>Then each player selects an option in secret, both reveal simultaneously, and the player with the initiative resolves first:</p><ul><li><b>Equip</b>: one additional equipment option</li><li><b>Ploy</b>: use a Strategy Ploy for 0CP in the first Strategy phase</li><li><b>Reposition</b>: free Reposition for one operative wholly within the drop zone; it ends wholly within 3" of it</li></ul><p>The winner decides the initiative in TP 1: Equip beats Ploy, Ploy beats Reposition, Reposition beats Equip. With the same choice, the player who didn't have the initiative during the battle setup decides.</p><p class="tt-tip">The tracker determines the winner and charges the scouting ploy at 0CP.</p>`,
        }
      : {
          b: `<ol class="flow"><li>Alternate placing equipment that is set up before the battle, piece by piece</li><li>Alternate setting up one third of your kill team each (rounding up) wholly within your own drop zone</li><li>All operatives start with a <b>Conceal</b> order</li></ol><p>The player with the initiative goes first each time.${isAO(pk) ? ' There is no more scouting in ' + esc(PACKS[pk].n) + '; TP 1 begins straight after.' : ''}</p>`,
        },
  init: pk => {
    const P = PACKS[pk];
    let li;
    if (P.cards)
      li =
        "<li>In every TP, including the first, there is a roll-off. Ties are not re-rolled.</li><li>Then both players alternate playing initiative cards or passing, starting with whoever is currently losing, until both pass in succession. <b>Re-roll</b> re-rolls, <b>±1</b>, <b>±2</b> and <b>±3</b> change the result.</li><li>In a tie, the player who currently doesn't have the initiative wins. The winner decides who takes it.</li><li>The loser gains a card with the number of the TP: ±1 in TP 1, ±2 in TP 2, ±3 in TP 3, none in TP 4.</li>";
    else if (P.scout)
      li =
        '<li>In TP 1, the scouting winner decides who has the initiative. There is no roll.</li><li>From TP 2 there is a roll-off. The winner decides who takes the initiative.</li><li>In a tie, the player who did <b>not</b> have the initiative in the previous TP decides.</li>';
    else
      li =
        "<li>In every TP there is a roll-off. The winner decides who takes the initiative.</li><li>A tie in TP 1: the player who didn't have the initiative during the battle setup decides.</li><li>A tie from TP 2: the player who did <b>not</b> have the initiative in the previous TP decides.</li>";
    return {
      b: `<p>The player with the initiative activates first and decides the order in which simultaneous rules are resolved. This is how it works in ${esc(P.n)}:</p><ul>${li}</ul><p class="tt-tip">In the “Initiative” step, tap who won, or “Tie”. The tracker calculates the rest.</p>`,
    };
  },
  gambit: pk => ({
    b: `<p>Starting with the player with the initiative, players alternate using a <b>Strategic Gambit</b> or passing. Most gambits are Strategy Ploys. The step ends when both pass in succession.</p><p>Each gambit can only be used once per TP. The effect of a Strategy Ploy normally lasts until the end of the TP.</p>${isAO(pk) ? '<p>In TP 1, each player also selects their <b>Primary Op</b> in secret: Crit Op, Kill Op or Tac Op.</p>' : ''}${pk === 'ao24' ? '<p>A player who selected <b>Ploy</b> during scouting uses a Strategy Ploy for 0CP in the first Strategy phase.</p>' : ''}<p class="tt-tip">In the Gambit step and in the Ploys tab you can expand the rules of each Strategy Ploy or read them via ⓘ. Active ploys appear as a hint when rolling dice.</p>`,
  }),
  endtp: pk => ({
    b: `<p>At the end of each TP you check the scoring. Many ops only score from the end of TP 2. Exactly what counts is shown on the Crit Op${isAO(pk) ? ' and on each Tac Op' : ''}.</p><ul><li>Score the Crit Op</li>${isAO(pk) ? '<li>Reveal a Tac Op as soon as its condition is met, and score it</li>' : ''}<li>Check the kill grade: each new grade scores 1VP</li></ul>${isAO(pk) ? '<p>No more than 6VP can be scored from each op.</p>' : ''}<p class="tt-tip">In the “End of TP” step you enter the VP. The Scoring tab shows all ops and the kill grade table.</p>`,
  }),
  end: pk => ({
    b: `<p>The battle ends after the fourth TP. If a player has no operatives left, the other plays the remaining TPs alone.</p><ol class="flow"><li>Final scoring of the ops</li>${isAO(pk) ? '<li>Reveal Primary Ops simultaneously: they score half their VP again, rounding up</li>' : ''}<li>Kill Op: the player with the higher kill grade scores 1 additional VP</li><li>The player with the most VP wins. A tie is a draw</li></ol><p class="tt-tip">The tracker calculates ${isAO(pk) ? 'the Primary Op bonus and ' : ''}the Kill Op itself and shows the final result.</p>`,
  }),
};
const TUTXF = {
  'pre-select': () =>
    PK().tac
      ? null
      : 'Now selections are made in secret: which operatives take part and which equipment. Only then is everything revealed together.',
  init: () =>
    PK().cards
      ? 'In every TP you roll for the initiative; then initiative cards can change the roll. The player without the initiative gains more CP from TP 2.'
      : PK().scout && g() && g().tp === 1
        ? 'In TP 1, the scouting winner decides the initiative.'
        : null,
  end: () => (PK().prim ? null : 'The battle is over. The Kill Op scores 1 more VP for the higher kill grade, then the total counts.'),
};

function renderTut() {
  const T = tutS(),
    md = tutMd(),
    L = tutList(md),
    i = Math.max(0, Math.min(L.length - 1, T.i | 0)),
    c = L[i];
  const pk = tpk();
  const cF = x => (md === 'pvp' && x.f && TUTF[x.f] ? TUTF[x.f](pk) : null);
  const F = cF(c);
  const cH = (F && F.h) || c.h,
    cB = c.fb ? c.fb() : F ? F.b : c.b;
  const tH = x => {
    const f = cF(x);
    return (f && f.h) || x.h;
  };
  const secs = [...new Set(L.map(x => x.s))],
    si = secs.indexOf(c.s);
  const pct = Math.round(((i + 1) / L.length) * 100),
    sv = md === 'pvp' ? pk : md;
  $('tut').innerHTML =
    `<div class="tt-top"><span class="ph">Tutorial · part ${si + 1} of ${secs.length}: ${esc(c.s)}</span><span class="sm mut">${i + 1} / ${L.length}</span></div>
 <label class="f tt-pk">Way to play for the tutorial<select data-tut="pk">${TUTSEL.map(([gl, o]) => `<optgroup label="${esc(gl)}">${o.map(([k, n]) => `<option value="${k}" ${k === sv ? 'selected' : ''}>${esc(n)}</option>`).join('')}</optgroup>`).join('')}</select></label>
 <div class="tt-bar" role="progressbar" aria-valuemin="1" aria-valuemax="${L.length}" aria-valuenow="${i + 1}"><i style="width:${pct}%"></i></div>
 <h2>${esc(cH)}</h2><div class="txt tt-body">${cB}</div>
 ${c.a && c.a.length ? `<div class="row" style="margin:12px 0">${c.a.map(([l, k, v]) => (k === 'tab' ? `<button data-tab="${v}">${esc(l)} →</button>` : `<button data-a="tut-${k}" data-v="${v}">${esc(l)} →</button>`)).join('')}</div>` : ''}
 ${i === L.length - 1 ? `<label class="ckl" style="margin:10px 0"><input type="checkbox" data-tut="ex" ${T.ex ? 'checked' : ''}> Show explanations in the game</label>` : ''}
 <div class="row tt-nav"><button data-a="tut-go" data-v="${i - 1}" ${i ? '' : 'disabled'}>← Back</button>${i < L.length - 1 ? `<button class="pri" data-a="tut-go" data-v="${i + 1}">Next →</button>` : `<button class="pri" data-a="tut-setup">Go to setup</button>`}<span class="sp"></span>
 <label class="f" style="min-width:220px">Chapter<select data-tut="ch">${secs.map(sx => `<optgroup label="${esc(sx)}">${L.map((x, j) => (x.s === sx ? `<option value="${j}" ${j === i ? 'selected' : ''}>${j + 1}. ${esc(tH(x))}</option>` : '')).join('')}</optgroup>`).join('')}</select></label></div>
 <p class="hint">Rules in our own words, based on Kill Team 2024 with the updates up to December 2026. The official Games Workshop rules are binding: ${xlnk(GWDL, 'Downloads on Warhammer Community')}. Quick full text: ${lnk('the-rules/core-rules', 'Core Rules on Wahapedia')}${md === 'pve' ? ' · ' + lnk('the-rules/the-missions', 'Joint Ops in the Core Book') : ''}${md === 'njo' || md === 'nvs' ? ' · ' + nLink('', 'Nemesis Operatives on Wahapedia') + ' · ' + xlnk(NAMBPDF, 'Ambull pack (PDF)') + ' · ' + xlnk(NARCPDF, 'Archivist pack (PDF)') : ''}. In case of differences, the official version applies.</p>
 <div class="row"><button data-a="tut-close">Close tutorial</button><button data-ex="open" class="pri">▶ Play example game</button></div>`;
}
function tutBox(step) {
  const T = tutS();
  if (!T.ex) return '';
  const md = TUTM[S.cfg.mode] ? S.cfg.mode : 'pvp';
  let x, j, lab;
  if (md !== 'pvp') {
    const e = TUTXM[md][step];
    if (!e) return '';
    x = e[0];
    j = tutIdx(e[1], md);
    lab = tutList(md)[j].h;
  } else {
    if (!TUTX[step]) return '';
    const r = TUTX[step];
    x = (TUTXF[step] && TUTXF[step]()) || r[0];
    j = r[1];
    lab = (TUT[j].f && TUTF[TUT[j].f] && TUTF[TUT[j].f](TPK.includes(S.cfg.pack) ? S.cfg.pack : 'ao26').h) || TUT[j].h;
  }
  return `<div class="box tt-ex"><h3>For beginners</h3><p class="sm">${esc(x)}</p><div class="row"><button class="mini" data-a="tut-open" data-v="${j}">Read chapter "${esc(lab)}"</button><button class="mini" data-a="tut-exoff">Hide explanations</button></div></div>`;
}
function tutDemo(k) {
  const d = D();
  d.as = 0;
  d.ds = 1;
  d.aop = '';
  d.dop = '';
  d.cond = Object.assign(defD().cond, {});
  if (k === 'shoot') {
    d.mode = 'shoot';
    d.aw = { n: 'Boltgun (example)', atk: 4, hit: 3, nd: 3, cd: 4, r: {} };
    d.sv = 3;
    d.dW = 12;
    d.cond.cover = 'light';
  } else {
    d.mode = 'fight';
    d.aw = { n: 'Chainsword (example)', atk: 5, hit: 3, nd: 4, cd: 5, r: {} };
    d.dw = { n: 'Combat knife (example)', atk: 4, hit: 4, nd: 3, cd: 4, r: {} };
    d.aW = 12;
    d.dW = 10;
  }
  diceRoll();
  S.tab = 'dice';
}
function freeP(s, x) {
  const G = g();
  return abHL(s, x) || !!(G && x && x.t === 'S' && G.tp === 1 && G.step === 'gambit' && G.freeP && G.freeP[s]);
}
function ployBtns(s, type) {
  const G = g();
  if (s == 1 && pve()) return '';
  const p = S.cfg.p[s];
  const list = p.ploys.filter(x => x.t === type);
  const cr = type === 'F' ? [{ id: 'cr', n: 'Command Re-roll', c: 1, t: 'F' }] : [];
  const all = cr.concat(list);
  if (!all.length)
    return `<p class="hint">${esc(pname(s))}: no ${type === 'S' ? 'Strategy' : 'Firefight'} ploys entered (add them in the setup).</p>`;
  return `<div style="margin:6px 0"><b style="color:${col(s)}">${esc(pname(s))}</b> <span class="sm mut">${G.cp[s]}CP</span><div class="acts" style="margin-top:4px">${all
    .map(x => {
      const used = G.used[s][x.id] && x.id !== 'cr';
      const lk = type === 'S' && G.tp === 1 && (plx(s, x.n) || {}).no1;
      return `<span class="pw"><button data-a="ploy" data-s="${s}" data-id="${esc(x.id)}" title="${esc(lk ? 'Cannot be used in TP 1' : x.id === 'cr' ? 'Re-roll one attack or defence dice' : plk(s, x))}" class="${used ? 'done' : ''}" ${used || lk || G.cp[s] < (freeP(s, x) ? 0 : +x.c) ? 'disabled' : ''}>${esc(x.n)}<i>${freeP(s, x) ? '0CP' : +x.c + 'CP'}${x.id === 'cr' && G.used[s].cr ? ' ·' + G.used[s].cr + '×' : ''}</i></button>${ib(x.id === 'cr' ? 'cr' : 'p|' + s + '|' + x.n, x.n + ' reveal')}</span>`;
    })
    .join('')}</div></div>`;
}

function fireHtml() {
  const G = g();
  const m = fireMode();
  const t = curSide();
  let h = abPendHtml();
  if (m === 'done')
    return (
      `<p><b>All operatives are activated.</b> The Firefight phase is over.</p>` +
      ck(['Check ongoing Guard effects', 'Continue to the end of the TP and score']) +
      hpQuick()
    );
  if (m === 'pick') {
    const npo = t == 1 && pve();
    h += `<p><b style="color:${col(t)}">${esc(pname(t))}</b> is up: activate a ready operative.</p>`;
    if (npo)
      h += `<div class="box"><h3>Which NPO?</h3><ol class="flow"><li>One that can fight or shoot according to its behaviour and is the most threatening</li><li>One that is not in cover from a player operative</li><li>One that is closer to a player operative</li></ol><p class="hint">If in doubt: whatever is worst for the players, otherwise random.</p></div>`;
    h += `<div class="olist">${ready(t)
      .map(
        o =>
          `<button style="--c:${col(t)}" data-a="act" data-s="${t}" data-id="${o.id}"><span>${esc(o.name)}</span><span class="sm mut">${o.w}/${o.mw} W · APL ${o.apl}${o.beh ? ' · ' + behOf(o.beh).n : ''}</span></button>`,
      )
      .join('')}</div>`;
    h += `<p class="hint">Still ready: ${esc(pname(0))} ${ready(0).length}, ${esc(pname(1))} ${ready(1).length}.</p>`;
    return h + hpQuick();
  }
  if (m === 'ca' && !G.act) {
    const ok = caOK(t);
    if (t == 1 && pve())
      h +=
        '<p class="hint">NPOs counteract according to their behaviour: an expended NPO with an Engage order performs the first suitable 1AP action. If none is possible, it passes.</p>';
    h += `<p><b style="color:${col(t)}">${esc(pname(t))}</b> has no ready operatives left, but the opponent does. <b>Counteract:</b> an expended operative with an Engage order can perform a 1AP action for free (not Guard, max. 2" of movement, once per TP per operative).</p>`;
    h += ok.length
      ? `<div class="olist">${ok.map(o => `<button style="--c:${col(t)}" data-a="ca" data-s="${t}" data-id="${o.id}"><span>${esc(o.name)}</span><span class="sm mut">Counteract</span></button>`).join('')}</div>`
      : `<p class="hint">No operative can counteract.</p>`;
    if (astartes(t)) h += `<p class="hint"><b>Astartes:</b> your operatives can counteract regardless of their order.</p>`;
    return h + `<div class="row" style="margin-top:8px"><button data-a="passca">Pass</button></div>` + hpQuick();
  }
  // active
  const a = G.act,
    o = G.ops[a.s].find(x => x.id == a.id),
    npo = !!o.beh,
    ap = actAP(),
    apl = a.ca ? 1 : npo ? o.apl : frApl(a, o);
  const inj = o.w < o.mw / 2;
  h += `<div class="box" style="border-color:${col(a.s)}"><div class="row" style="justify-content:space-between"><h3 style="color:${col(a.s)}">${esc(o.name)}${a.ca ? ' · Counteract' : ''}</h3><span class="chip">${o.w}/${o.mw} W${inj ? ' · injured' : ''}</span></div>`;
  if (inj) h += `<p class="hint"><span class="wtag">Injured</span> −2" Move, weapons' Hit stat worsened by 1.</p>`;
  if (!a.ca && frOn() && o.tok && o.tok.poison)
    h += `<p class="hint"><span class="wtag">Poison</span> 1 damage on activation was deducted automatically.</p>`;
  if (!a.ca && frOn() && o.tok && o.tok.blaze)
    h += `<div class="row" style="margin:6px 0"><span class="wtag">Blaze</span>${a.blz ? `<span class="sm">D3 = ${a.blz} damage deducted</span>` : `<span class="sm">D3 damage on activation</span><button data-a="blaze" style="min-height:34px;padding:2px 10px">Roll D3</button>`}</div>`;
  if (!npo) h += frBlazeHtml(a, o);
  if (!a.ca)
    h += `<p class="sm" style="margin:8px 0 4px">1. Select order (applies until the next activation)</p><div class="seg"><button data-a="order" data-v="E" class="${o.order === 'E' ? 'on' : ''}">Engage</button><button data-a="order" data-v="C" class="${o.order === 'C' ? 'on' : ''}">Conceal</button></div><p class="hint">${o.order === 'E' ? 'Engage: all actions allowed, can counteract.' : 'Conceal: no Shoot, no Charge, no counteract. Not a valid target while in cover.'}</p>`;
  if (npo && !a.ca) {
    const B = behOf(o.beh);
    h += `<p class="sm"><b>${B.n}:</b> ${esc(B.ord)}</p><p class="sm" style="margin:4px 0">Perform the first action that is possible:</p><ol class="flow">${B.acts.map(x => `<li>${esc(x)}</li>`).join('')}</ol><p class="hint">${esc(B.tgt)} If it can't do anything, it is expended.</p>`;
  }
  h += `<p class="sm" style="margin:10px 0 0">${a.ca ? 'Free action (1AP)' : '2. Actions (APL ' + apl + ')'}</p><div class="apbar">${Array.from({ length: apl }, (_, i) => `<span class="${i < ap ? 'u' : ''}"></span>`).join('')}</div>`;
  h += `<div class="acts">${actList()
    .map(([k, n, c0]) => {
      const c = npo ? c0 : frCost(a, o, k, c0);
      const done = a.acts.some(x => x[0] === k) && !(!npo && frTwice(a, k));
      const blocked = (o.order === 'C' && (k === 'sht' || k === 'chg')) || (a.ca && (k === 'guard' || c > 1));
      const dis = done || blocked || ap + c > apl;
      return `<button data-a="do" data-k="${k}" data-c="${c}" class="${done ? 'done' : ''}" ${dis ? 'disabled' : ''}>${esc(n)}<i>${c}AP</i></button>`;
    })
    .join('')}<button data-a="do" data-k="free" data-c="0">Free action<i>0AP</i></button></div>`;
  h += `<p class="hint">No action twice per activation. Reposition, Charge, Shoot and Pick Up aren't possible within enemy control range (1"). Fall Back only if an enemy operative is there.</p>`;
  if (!npo) h += frActHtml(a, o);
  if (a.acts.length)
    h += `<p class="sm">Performed: ${a.acts.map(x => esc(x[2])).join(' → ')} <button data-a="undoact" style="min-height:32px;padding:0 8px;font-size:13px">remove last</button></p>`;
  h += `<div class="box" style="margin-bottom:0"><h3>Firefight Ploys</h3>${ployBtns(0, 'F') + stratRules(0, 'f', 'F') + (pve() ? '' : ployBtns(1, 'F') + stratRules(1, 'f', 'F'))}<p class="hint">Command Re-roll (1CP): after rolling, re-roll one of your attack or defence dice. The only ploy allowed more than once per TP.</p></div>`;
  h += `<div class="row" style="margin-top:10px"><button class="pri" data-a="endact">${a.ca ? 'End counteraction' : 'End activation'}</button></div></div>`;
  return h + hpQuick();
}
function hpQuick() {
  const G = g();
  return `<details class="box" ${G.step === 'fire' ? 'open' : ''}><summary><b>Enter wounds</b></summary><div class="opgrid" style="margin-top:8px">${(G.ops[2] && G.ops[2].length ? [0, 1, 2] : [0, 1]).map(s => `<div>${s === 2 ? `<p class="sm" style="color:var(--tp);font-weight:600">${esc(pname(2))}</p>` : ''}${G.ops[s].map(o => opCard(s, o, true)).join('') || '<p class="hint">none</p>'}</div>`).join('')}</div></details>`;
}
function opCard(s, o, mini) {
  const pct = Math.max(0, (o.w / o.mw) * 100);
  const inj = !o.inc && o.w < o.mw / 2;
  return `<div class="op ${o.inc ? 'dead' : o.st === 'X' ? 'x' : ''}" style="--c:${col(s)}"><div class="h"><b>${esc(o.name)}</b><span class="sm mut">${o.inc ? 'incapacitated' : o.esc ? 'escaped' : o.res ? 'in reserve' : o.st === 'X' ? 'expended' : 'ready'}${mini && o.tok && o.tok.poison ? ' · Poison' : ''}${mini && o.tok && o.tok.blaze ? ' · Blaze' : ''}</span></div><div class="wb"><i style="width:${pct}%"></i></div>
 <div class="ctl"><button data-a="w" data-s="${s}" data-id="${o.id}" data-d="-1" aria-label="1 damage">−1</button>${mini ? '' : `<button data-a="w" data-s="${s}" data-id="${o.id}" data-d="-3" aria-label="3 damage">−3</button>`}<span class="sm" style="min-width:52px;text-align:center"><b>${o.w}</b>/${o.mw} W</span><button data-a="w" data-s="${s}" data-id="${o.id}" data-d="1" aria-label="Regain 1 wound">+1</button>${inj ? '<span class="wtag">injured</span>' : ''}${mini ? '' : `<span class="chip ord${o.order === 'E' ? 'E' : 'C'}">${o.order === 'E' ? 'Engage' : 'Conceal'}</span>${o.ca ? '<span class="chip">Counteract used</span>' : ''}${o.beh ? `<span class="chip">${behOf(o.beh).n}</span>` : ''}<button data-a="ord" data-s="${s}" data-id="${o.id}">Order ↔</button><button data-a="st" data-s="${s}" data-id="${o.id}">${o.st === 'R' ? '→ expended' : '→ ready'}</button><button data-a="kill" data-s="${s}" data-id="${o.id}">${o.inc ? 'Back' : 'Incapacitate'}</button>`}</div>${mini ? '' : opExtra(s, o)}</div>`;
}

function scoreEntry() {
  const G = g();
  const tp = G.tp - 1;
  const P = PK();
  if (pve()) return '';
  const row = s => `<tr><td><b style="color:${col(s)}">${esc(pname(s))}</b></td>
  <td>${vpCell(s, 'c', tp)}</td>${P.tac ? `<td>${vpCell(s, 't', tp)}${(G.tacRev[s] || G.over) && tacName(s) && findTac(tacName(s)) ? `<div>${ib(opKey(tacName(s)), tacName(s) + ' reveal')}</div>` : ''}</td>` : ''}<td>${grade(s)}<br><span class="sm mut">${kills(s)} Kills</span></td></tr>`;
  const cr = P.crit.find(c => c[0] === S.cfg.crit);
  return `<div class="box"><h3>VP in TP ${G.tp}</h3><table class="vp"><thead><tr><th></th><th>Crit Op${cr ? ib(opKey(cr[0]), cr[0] + ' reveal') : ''}</th>${P.tac ? '<th>Tac Op</th>' : ''}<th>Kill grade${ib('g|kill', 'Explain Kill Op')}</th></tr></thead><tbody>${row(0)}${row(1)}</tbody></table>
 ${cr ? `<p class="hint"><b>${esc(cr[0])}</b>${ib(opKey(cr[0]), cr[0] + ' reveal')} ${esc(cr[1])}</p>` : ''}<p class="hint">The Kill Op counts automatically via incapacitated operatives.${P.prim ? ' Each op scores no more than 6VP.' : ' At the end of TP 4 there is 1VP for the higher kill grade.'}</p></div>`;
}
function vpCell(s, k, tp) {
  const v = g().vp[k][s][tp];
  return `<span class="row" style="justify-content:center;gap:4px;flex-wrap:nowrap"><button data-a="vp" data-s="${s}" data-k="${k}" data-tp="${tp}" data-d="-1" aria-label="minus">−</button><b style="min-width:18px">${v}</b><button data-a="vp" data-s="${s}" data-k="${k}" data-tp="${tp}" data-d="1" aria-label="plus">+</button></span>`;
}
function endHtml() {
  const G = g();
  if (pve()) {
    const r = G.result;
    return `<p>${r === 'win' ? '<b>Mission accomplished.</b>' : r === 'lose' ? '<b>Mission failed.</b>' : 'Mission over.'} ${esc(MISSIONS[S.cfg.mission][2])}</p><p>Incapacitated NPOs: ${kills(0)} of ${G.start[1]} · own losses: ${kills(1)} of ${G.start[0]}</p>${vpTable()}<div class="row"><button data-a="newgame">New game</button><button class="warn" data-a="resetall">Reset everything</button></div>`;
  }
  const t0 = total(0),
    t1 = total(1);
  const w = t0 === t1 ? 'Draw' : esc(pname(t0 > t1 ? 0 : 1)) + ' wins';
  const pr = s => {
    const k = G.prim[s];
    const v = opVP(s);
    return k ? `${{ c: 'Crit Op', t: 'Tac Op', k: 'Kill Op' }[k]}: +${Math.ceil(v[k] / 2)} VP` : 'none selected';
  };
  return `<h2 style="font-size:52px;color:${t0 === t1 ? 'var(--ink)' : col(t0 > t1 ? 0 : 1)}">${w}</h2><p style="font-family:var(--hd);font-size:30px;margin:4px 0 12px">${t0} : ${t1}</p>
 ${PK().prim ? `<div class="box"><h3>Primary Ops revealed</h3><p>${esc(pname(0))}: ${pr(0)}<br>${esc(pname(1))}: ${pr(1)}</p></div>` : ''}
 <p class="hint">Kill Op: +1VP for the higher kill grade is included.</p>${vpTable()}<div class="row"><button data-a="newgame">New game</button><button data-a="rematch">Rematch (same setup)</button><button class="warn" data-a="resetall">Reset everything</button></div>`;
}
function vpTable() {
  const G = g();
  const P = PK();
  if (pve()) return '';
  const rows = s => {
    const v = opVP(s);
    return `<tr><td colspan="6"><b style="color:${col(s)}">${esc(pname(s))}</b></td></tr>
 <tr><td>Crit Op</td>${[0, 1, 2, 3].map(i => `<td>${G.vp.c[s][i]}</td>`).join('')}<td class="tot">${v.c}</td></tr>
 ${P.tac ? `<tr><td>Tac Op</td>${[0, 1, 2, 3].map(i => `<td>${G.vp.t[s][i]}</td>`).join('')}<td class="tot">${v.t}</td></tr>` : ''}
 <tr><td>Kill Op</td><td colspan="4" class="sm mut">Grade ${grade(s)} · ${kills(s)} of ${G.start[1 - s]} enemy operatives</td><td class="tot">${v.k}</td></tr>
 ${G.over && P.prim && G.prim[s] ? `<tr><td>Primary-Bonus</td><td colspan="4"></td><td class="tot">+${Math.ceil(v[G.prim[s]] / 2)}</td></tr>` : ''}
 <tr><td><b>Total</b></td><td colspan="4"></td><td class="tot" style="color:${col(s)}">${total(s)}</td></tr>`;
  };
  return `<table class="vp"><thead><tr><th>Op</th><th>TP1</th><th>TP2</th><th>TP3</th><th>TP4</th><th>Σ</th></tr></thead><tbody>${rows(0)}${rows(1)}</tbody></table>`;
}

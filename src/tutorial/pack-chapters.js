/* tutorial/pack-chapters: Tutorial chapters that depend on the mission pack, sequence chart */
function tpk() {
  const T = tutS();
  if (T.pk && PACKLIST.includes(T.pk)) return T.pk;
  return ML(S.cfg.mode) === 'pvp' && PACKLIST.includes(S.cfg.pack) ? S.cfg.pack : PACKLIST[0];
}
/* Approved Ops: every pack with Tac Ops */
const isAO = pk => !!PACKS[pk].tac;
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
      !isAO(pk)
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
    !isAO(pk)
      ? {
          b: `<p>The <b>Preliminary Ops</b> from the Core Book are meant as an introduction. There are only two ops:</p><ul><li><b>Crit Op</b>: Secure, Loot or Transmission; the player with the initiative rolls for it with a D3</li><li><b>Kill Op</b>: VP for incapacitated enemy operatives, scaled by kill grade</li></ul><p>There are no Tac Ops or Primary Op here. In tournaments you play <b>Approved Ops</b>.</p><p class="tt-tip">In the setup you select the mission pack, killzone and map.</p>`,
        }
      : {
          b: `<p>In tournaments you play <b>Approved Ops</b>, here ${esc(PACKS[pk].n)}. Each game has three kinds of ops:</p><ul><li><b>Crit Op</b>: shared by both players, usually around objective markers</li><li><b>Tac Op</b>: each player secretly selects one from their team's archetypes</li><li><b>Kill Op</b>: VP for incapacitated enemy operatives, scaled by kill grade</li></ul><p>No more than 6VP can be scored from each op. In TP 1, each player secretly selects one of them as their <b>Primary Op</b>. At the end it additionally scores half its VP, rounding up.</p>${pk === 'ao24' ? '<p>Approved Ops 2024 additionally has a <b>Scouting</b> step before the battle. It determines the initiative in TP 1.</p>' : '<p>From Approved Ops 2025 there is no more scouting. Instead you roll for the initiative in every TP and can change the roll with <b>initiative cards</b>.</p>'}<p class="tt-tip">In the setup you select the mission pack, Crit Op, killzone and map. The map determines the terrain, drop zones and objective markers.</p>`,
        },
  setup: pk =>
    !isAO(pk)
      ? {
          b: `<ol class="flow"><li>Set up the terrain and determine the terrain types</li><li><b>Roll-off</b>: the winner decides who has the initiative</li><li>The player with the initiative rolls for the map (D6: 1–3 map 1, 4–6 map 2) and the Crit Op (D3)</li><li>Objective markers: the player without the initiative places one on the centreline. Then each player places one in their half, initiative first, within 3" of the centreline</li><li>Select drop zones, initiative first</li></ol><p>A <b>roll-off</b> means: both roll a D6, the higher roll wins, ties are re-rolled.</p>`,
        }
      : {
          b: `<ol class="flow"><li>Set up the terrain according to one of the 6 maps and determine the terrain types</li><li>Agree on the Crit Op and place its objective markers on the killzone floor</li><li><b>Roll-off</b>: the winner decides who has the initiative. The player with it selects a drop zone, the other player gets the other one.</li></ol><p>A <b>roll-off</b> means: both roll a D6, the higher roll wins, ties are re-rolled.</p>${PACKS[pk].cards ? '<p>In ' + esc(PACKS[pk].n) + ' the player without the initiative gets the <b>Re-roll</b> initiative card. Initiative cards later change the initiative rolls.</p>' : "<p>The player with the initiative here sets up first and resolves scouting first. Initiative cards don't exist yet in Approved Ops 2024.</p>"}<p>An objective marker wholly within a player's territory is that player's marker. The marker on the centreline is the centre one.</p>`,
        },
  select: pk => ({
    h: isAO(pk) ? 'Operatives, equipment and Tac Op' : 'Operatives and equipment',
    b: `<ol class="flow"><li>Select operatives in secret according to your team's selection rules, then reveal simultaneously</li><li>Select up to 4 equipment options in secret, each only once, then reveal</li>${isAO(pk) ? "<li>Select a Tac Op in secret from one of your team's archetypes</li>" : ''}</ol><p>Each player starts with <b>2CP</b>.</p>${isAO(pk) ? '<p class="tt-tip">The tracker shows Tac Ops hidden. Only “Select / view” reveals them for the respective player.</p>' : ''}`,
  }),
  deploy: pk =>
    PACKS[pk].scout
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
      b: `<p>The player with the initiative activates first and decides the order in which simultaneous rules are resolved. This is how it works in ${esc(P.n)}:</p><ul>${li}</ul><p class="tt-tip">In the “Initiative” step, roll, or tap who won. The tracker asks one player at a time and then lets the winner decide.</p>`,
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

/* first screen of the tutorial: one card per way to play, [who plays, one or two short sentences]; order as in the example missions */
const TUTWAY = {
  prelim: ['2 players', 'The simple missions of the Core Book. The best place to start.'],
  ao24: ['2 players', 'Adds secret Tac Ops, and Scouting before the battle.'],
  ao25: ['2 players', 'Secret Tac Ops, no Scouting. Losing the initiative earns a card for a later roll.'],
  ao26: ['2 players', 'The newest pack, used in tournaments. Like 2025, with new maps and ops.'],
  pve: ['1 or more players', 'You against enemies that the app controls by fixed rules. You win or lose together.'],
  njo: ['1 or more players', 'Larger missions against such enemies, with a huge Nemesis that you build yourselves.'],
  nvs: ['2 players', 'Each player adds a huge Nemesis, or a hostile third party attacks you both.'],
};
function tutPick() {
  const names = Object.fromEntries(tutSel().flatMap(x => x[1])),
    own = ML(S.cfg.mode) === 'pvp' ? S.cfg.pack : S.cfg.mode,
    keys = [...new Set(Object.keys(TUTWAY).concat(Object.keys(names)))].filter(k => names[k]);
  return `<span class="ph">Tutorial</span><h2>Choose a game mode</h2><p>The tutorial then explains this mode from setup to scoring. You can change it at any time.</p>
 <div class="kx-cards">${keys
   .map(k => {
     const [who, ln] = TUTWAY[k] || ['', (PACKS[k] && PACKS[k].about) || ''];
     return `<button type="button" class="kx-card${k === own ? ' fit' : ''}" data-a="tut-way" data-v="${k}"><span class="md">${who}${k === own ? ' · <b>selected in the setup</b>' : ''}</span><span class="tt">${esc(names[k])}</span><span class="ln">${esc(ln)}</span></button>`;
   })
   .join('')}</div>
 <div class="row" style="margin-top:12px"><button data-a="tut-close">Close tutorial</button></div>`;
}
/* the example game of the game mode that the tutorial explains (not of the setup); which Nemesis mission only matters when the setup has that mode, too */
const tutScn = (md, pk) => (md === 'nvs' && ML(S.cfg.mode) !== 'nvs' ? 'nvs' : exScn(md, pk));

function renderTut() {
  if (tutS().pick) return void ($('tut').innerHTML = tutPick());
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
 <label class="f tt-pk">Way to play for the tutorial<select data-tut="pk">${tutSel().map(([gl, o]) => `<optgroup label="${esc(gl)}">${o.map(([k, n]) => `<option value="${k}" ${k === sv ? 'selected' : ''}>${esc(n)}</option>`).join('')}</optgroup>`).join('')}</select></label>
 <div class="tt-bar" role="progressbar" aria-valuemin="1" aria-valuemax="${L.length}" aria-valuenow="${i + 1}"><i style="width:${pct}%"></i></div>
 <h2>${esc(cH)}</h2><div class="txt tt-body">${cB}</div>
 ${c.a && c.a.length ? `<div class="row" style="margin:12px 0">${c.a.map(([l, k, v]) => (k === 'tab' ? `<button data-tab="${v}">${esc(l)} →</button>` : `<button data-a="tut-${k}" data-v="${v}">${esc(l)} →</button>`)).join('')}</div>` : ''}
 ${i === L.length - 1 ? `<label class="ckl" style="margin:10px 0"><input type="checkbox" data-tut="ex" ${T.ex ? 'checked' : ''}> Show explanations in the game</label>` : ''}
 <div class="row tt-nav"><button ${i ? `data-a="tut-go" data-v="${i - 1}"` : 'data-a="tut-pick"'}>← Back</button>${i < L.length - 1 ? `<button class="pri" data-a="tut-go" data-v="${i + 1}">Next →</button>` : `<button class="pri" data-a="tut-setup">Go to setup</button>`}<span class="sp"></span>
 <label class="f" style="min-width:220px">Chapter<select data-tut="ch">${secs.map(sx => `<optgroup label="${esc(sx)}">${L.map((x, j) => (x.s === sx ? `<option value="${j}" ${j === i ? 'selected' : ''}>${j + 1}. ${esc(tH(x))}</option>` : '')).join('')}</optgroup>`).join('')}</select></label></div>
 <p class="hint">Rules in our own words, based on Kill Team 2024. The official Games Workshop rules are binding.</p>
 <div class="row"><button data-a="tut-close">Close tutorial</button><button data-ex="play" data-scn="${tutScn(md, pk)}" class="pri">▶ Play example game</button></div>`;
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
    lab = (TUT[j].f && TUTF[TUT[j].f] && TUTF[TUT[j].f](PACKLIST.includes(S.cfg.pack) ? S.cfg.pack : PACKLIST[0]).h) || TUT[j].h;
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
function fireHtml() {
  const G = g();
  const m = fireMode();
  const t = curSide();
  let h = abPendHtml();
  if (h && !G.act) return h;
  h = '';
  if (m === 'done')
    return (
      `<p><b>All operatives are activated.</b> The Firefight phase is over.</p>` +
      ck([grdAny() && 'Check ongoing Guard effects', 'Continue to the end of the TP and score'].filter(Boolean))
    );
  if (m === 'pick') {
    const npo = t == 1 && pve();
    h += skipHtml(t) + `<p><b style="color:${col(t)}">${esc(pname(t))}</b> ${pname(t) === 'NPOs' ? 'are' : 'is'} up: activate a ready operative.</p>${forceHtml(t)}`;
    if (npo)
      h += `<div class="box"><h3>Which NPO?</h3><ol class="flow"><li>One that can fight or shoot according to its behaviour and is the most threatening</li><li>One that is not in cover from a player operative</li><li>One that is closer to a player operative</li></ol><p class="hint">If in doubt: whatever is worst for the players, otherwise random.</p></div>`;
    h += `<div class="fcg">${readyNow(t)
      .map((o, i, l) => ffLine(t, o, actBtn(t, o, 'act', 'Activate'), '', l.length < 2))
      .join('')}</div>`;
    h += pickPloys(t) + hookS('pickQ', t) + hookS('pickH', t) + anyPloys() + opNow();
    h += `<p class="hint">Still ready: ${esc(pname(0))} ${ready(0).length}, ${esc(pname(1))} ${ready(1).length}.</p>`;
    return h;
  }
  if (m === 'ca' && !G.act) {
    const ok = caOK(t);
    if (t == 1 && pve())
      h +=
        '<p class="hint">NPOs counteract according to their behaviour: an expended NPO with an Engage order performs the first suitable 1AP action. If none is possible, it passes.</p>';
    h += `<p><b style="color:${col(t)}">${esc(pname(t))}</b> has no ready operatives left, but the opponent does. <b>Counteract:</b> an expended operative with an Engage order can perform a 1AP action for free (${grdNot()}max. 2" of movement, once per TP per operative).</p>`;
    h += ok.length
      ? `<div class="fcg">${ok.map(o => ffLine(t, o, actBtn(t, o, 'ca', 'Counteract'), o.order === 'C' && gorethirst(t) ? 'Gorethirst: changes to Engage; only Charge, Shoot or Fight.' : caAny(t, o), ok.length < 2)).join('')}</div>`
      : `<p class="hint">No operative can counteract.</p>`;
    if (astartes(t) && ok.some(o => astAny(t, o))) h += `<p class="hint"><b>${esc(tdOf(t).ast.fgt ? 'Predatory Instincts' : tdOf(t).ast.n || 'Astartes')}:</b> ${tdOf(t).ast.op || tdOf(t).ast.if ? 'operatives with this rule' : 'your operatives'} can counteract regardless of their order.</p>`;
    if (!gbNpo(t) && S.cfg.p[t].ploys.some(x => caPloy(t, x))) h += `<div class="box"><h3>Firefight Ploys</h3>${ployBtns(t, 'F', x => caPloy(t, x))}</div>`;
    h += pickPloys(t, 1) + hookS('caH', t);
    return h + `<div class="row" style="margin-top:8px"><button data-a="passca">Pass</button></div>`;
  }
  return h + actBox();
}
/* the activation, or the free action of a STRATEGIC GAMBIT */
function actBox() {
  const G = g(),
    a = G.act,
    o = G.ops[a.s].find(x => x.id == a.id);
  let h = `<div class="box step" style="border-color:${col(a.s)}"><div class="row" style="justify-content:space-between"><h3 style="color:${col(a.s)}">${actTitle(a)}</h3>${cancelBtn(a)}</div>${ffCard(a.s, o, '')}${a.atk ? '' : fxBox(a.s, o)}`;
  h += actBody(
    a,
    o,
    '',
  );
  h += '</div>';
  return h;
}
function scoreEntry() {
  const G = g();
  const tp = G.tp - 1;
  const P = PK();
  if (pve()) return '';
  const row = s => `<tr><td><b style="color:${col(s)}">${esc(pname(s))}</b></td>
  <td>${vpCell(s, 'c', tp)}</td>${P.tac ? `<td>${vpCell(s, 't', tp)}${(G.tacRev[s] || G.over) && tacName(s) && findTac(tacName(s)) ? `<div>${ib(opKey(tacName(s)), tacName(s) + ' reveal')}</div>` : ''}</td>` : ''}<td>${grade(s)}<br><span class="sm mut">${kills(s)} Kills</span></td></tr>`;
  const cr = P.crit.find(c => c[0] === S.cfg.crit);
  return `<div class="box"><h3>VP in TP ${G.tp}</h3><table class="vp vpe"><thead><tr><th></th><th>Crit Op${cr ? ib(opKey(cr[0]), cr[0] + ' reveal') : ''}</th>${P.tac ? '<th>Tac Op</th>' : ''}<th>Kill grade${ib('g|kill', 'Explain Kill Op')}</th></tr></thead><tbody>${row(0)}${row(1)}</tbody></table>
 ${cr ? `<p class="hint"><b>${esc(cr[0])}</b>${ib(opKey(cr[0]), cr[0] + ' reveal')} ${esc(cr[1])}</p>` : ''}<p class="hint">The Kill Op counts automatically via incapacitated operatives.${P.prim ? ' Each op scores no more than 6VP.' : ' At the end of TP 4 there is 1VP for the higher kill grade.'}</p></div>`;
}
function vpCell(s, k, tp) {
  const v = g().vp[k][s][tp];
  return `<span class="row" style="justify-content:center;gap:4px;flex-wrap:nowrap"><button data-a="vp" data-s="${s}" data-k="${k}" data-tp="${tp}" data-d="-1" aria-label="minus">−</button><b style="min-width:18px">${v}</b><button data-a="vp" data-s="${s}" data-k="${k}" data-tp="${tp}" data-d="1" aria-label="plus">+</button></span>`;
}
/* Scoring tab: every score can be corrected by hand; what the app counts later is added to it */
function vpAdjust() {
  const G = g(),
    P = PK(),
    n = nem();
  if (cpve()) return '';
  const b = (a, s, k, i, d, off) => `<button data-a="${a}" data-s="${s}" data-k="${k}" data-tp="${i}" data-d="${d}" ${off ? 'disabled' : ''} aria-label="${d < 0 ? 'minus' : 'plus'}">${d < 0 ? '−' : '+'}</button>`,
    cell = (a, s, k, i, v, lo, hi) => `<span class="vpa">${b(a, s, k, i, -1, lo)}<b>${v}</b>${b(a, s, k, i, 1, hi)}</span>`,
    tps = Array.from({ length: Math.min(n ? 9 : 4, Math.max(1, G.tp)) }, (_, i) => i),
    tac = !n && P.tac,
    L = [0, 1].filter(s => !n || nvs() || s === 0 || G.nm === 'amb1'),
    row = (lab, f) => `<tr><td>${lab}</td>${L.map(s => `<td>${f(s, n ? null : opVP(s))}</td>`).join('')}</tr>`,
    head = t => `<tr class="vph"><td colspan="${L.length + 1}">${t}</td></tr>`,
    op = (k, i) => (s, v) => cell('vp', s, k, i, G.vp[k][s][i], !G.vp[k][s][i], v[k] >= 6),
    rows = n
      ? tps.map(i => row('TP' + (i + 1), s => cell('vpx', s, 'n', i, G.nvp[s][i], !G.nvp[s][i]))).join('') + row('Other VP', s => cell('vpx', s, 'b', 0, G.nve[s] || 0, nTotal(s) <= 0))
      : tps.map(i => head('Turning Point ' + (i + 1)) + row('Crit Op', op('c', i)) + (tac ? row('Tac Op', op('t', i)) : '')).join('') + head('Whole battle') + row('Kill Op', (s, v) => cell('vpx', s, 'k', 0, v.k, v.k <= 0, v.k >= 6));
  /* players as columns, ops as rows */
  return `<details class="box" data-k="vpa" ${OPEN.has('vpa') ? 'open' : ''}><summary><b>Adjust the score by hand</b></summary><p class="hint">Your corrections stay. VP that the app counts later are added to them.${n ? '' : ' Each op scores no more than 6VP.'}</p><table class="vp vpat"><thead><tr><th></th>${L.map(s => `<th style="color:${col(s)}">${esc(pname(s))}</th>`).join('')}</tr></thead><tbody>${rows}</tbody></table></details>`;
}
function endHtml() {
  const G = g();
  if (pve()) {
    const r = G.result;
    return `<p>${r === 'win' ? '<b>Mission accomplished.</b>' : r === 'lose' ? '<b>Mission failed.</b>' : 'Mission over.'} ${esc(MISSIONS[S.cfg.mission][2])}</p><p>Incapacitated NPOs: ${kills(0)} of ${G.start[1]} · own losses: ${kills(1)} of ${G.start[0]}${S.cfg.mission === 'escape' ? ` · escaped: ${escN()}` : ''}</p>${vpTable()}<div class="row"><button data-a="newgame">New game</button></div>`;
  }
  const t0 = total(0),
    t1 = total(1);
  const w = t0 === t1 ? 'Draw' : esc(pname(t0 > t1 ? 0 : 1)) + ' wins';
  const pr = s => {
    const k = G.prim[s];
    const v = opVP(s);
    return k ? `${{ c: 'Crit Op', t: 'Tac Op', k: 'Kill Op' }[k]}: +${Math.ceil(v[k] / 2)} VP` : 'none selected';
  };
  return `<h2 style="font-size:44px;color:${t0 === t1 ? 'var(--ink)' : col(t0 > t1 ? 0 : 1)}">${w}</h2><p style="font-family:var(--hd);font-size:30px;margin:4px 0 12px">${t0} : ${t1}</p>
 ${PK().prim ? `<div class="box"><h3>Primary Ops revealed</h3><p>${esc(pname(0))}: ${pr(0)}<br>${esc(pname(1))}: ${pr(1)}</p></div>` : ''}
 <p class="hint">Kill Op: +1VP for the higher kill grade is included.</p>${vpTable()}<div class="row"><button data-a="newgame">New game</button><button data-a="rematch">Rematch (same setup)</button></div>`;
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
 <tr><td>Kill Op</td><td colspan="4" class="sm mut">Grade ${grade(s)} · ${kills(s)} of ${G.start[1 - s]} enemy operatives${(G.ka || [])[s] ? ` · by hand ${G.ka[s] > 0 ? '+' : '−'}${Math.abs(G.ka[s])}` : ''}</td><td class="tot">${v.k}</td></tr>
 ${G.over && P.prim && G.prim[s] ? `<tr><td>Primary bonus</td><td colspan="4"></td><td class="tot">+${Math.ceil(v[G.prim[s]] / 2)}</td></tr>` : ''}
 <tr><td><b>Total</b></td><td colspan="4"></td><td class="tot" style="color:${col(s)}">${total(s)}</td></tr>`;
  };
  return `<table class="vp"><thead><tr><th>Op</th><th>TP1</th><th>TP2</th><th>TP3</th><th>TP4</th><th>Σ</th></tr></thead><tbody>${rows(0)}${rows(1)}</tbody></table>`;
}

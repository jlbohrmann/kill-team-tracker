/* example/20-compile: Builds the states from the steps; pop-ups */
/* order in the list: Preliminary Ops, Approved Ops by year, then the games against NPOs (the files are in the order they build on each other) */
const SCNO = ['prelim', 'ao24', 'pvp', 'ao26', 'pve', 'njo', 'nvs', 'nvsamb'];
/* one short line for each on the screen where the example is chosen (04-ui, home) */
const SCNT = {
  prelim: 'Hold the three markers and transmit from them. The shortest way into the game.',
  ao24: 'Fight over loot, with Scouting before the battle and secret Tac Ops.',
  pvp: 'Secure the markers. The most detailed example: every dice roll of a full match.',
  ao26: 'Hold the sacred ground with the current mission pack.',
  pve: 'No opponent needed: break through a garrison that is played by rules.',
  njo: 'A Dreadnought of your own against a monster, for one or more players. Cards activate the enemies.',
  nvs: 'Two players, each with a kill team, and huge Nemesis operatives: demolish the defences.',
  nvsamb: 'Two players and a third, hostile side that nobody plays, around a failing generator.',
};
SCNL.sort((a, b) => SCNO.indexOf(a) - SCNO.indexOf(b));
useScn(SCNL[0]);
/* ---------- compile all steps into states ---------- */
KX.compile = function () {
  WARN.length = 0;
  S = initState();
  const out = [];
  STEPS.forEach((s, i) => {
    SI = i + 1;
    S = JSON.parse(JSON.stringify(S));
    S.ov = [];
    ATQ = [];
    S.ops.forEach(o => (o.exp0 = o.exp));
    S.notes = {};
    S.f = null;
    (S.ply || []).forEach(a => a.forEach(p => (p.nw = 0)));
    if (s.ph) S.ph = s.ph;
    if (s.fn) s.fn();
    S.step = { who: s.who, h: typeof s.h === 'function' ? s.h() : s.h, b: typeof s.b === 'function' ? s.b() : s.b };
    if (ATQ.length) WARN.push(`step ${SI}: ${ATQ.length} attack(s) without their active effects in the text (AD)`);
    if (s.f) S.f = typeof s.f === 'function' ? s.f() : s.f;
    if (SC.sbf) S.sb = SC.sbf(S);
    out.push(S);
  });
  if (WARN.length && window.console) console.warn('KTEX: ' + WARN.join('\n'));
  KX.warn = WARN;
  KX.ground = ground;
  KX.lay = () => LAY;
  return out;
};
KX.chapters = () => CH.map(([i, n]) => [i, i + 1 + '. ' + n]);
/* ---------- popups ---------- */
const facHtml = s => `<ul class="rl">${FAC[s].map(([a, b]) => `<li><b>${a}:</b> ${b}</li>`).join('')}</ul>`;
KX.info = function (sel, S, i) {
  const nt = S.notes[sel.k + ':' + sel.id];
  if (sel.k === 'rl') {
    const e = KT_UI.rule(sel.id, exCtx());
    if (!e) return '';
    const own = [0, 1].map(s => ((S.ply && S.ply[s]) || []).filter(p => p.k === sel.id).map(p => `${SIDE[s].n}: ${esc(p.n)}`)).flat();
    return `<h4>${esc(e.t)}</h4><div class="st">${e.s}</div>${own.length ? `<div class="now">Used in this Turning Point: ${own.join(' · ')}</div>` : ''}${e.h}`;
  }
  if (sel.k === 'xw') {
    exwIndex();
    const e = EXWI[sel.id];
    return e ? `<h4>${esc(e[0].split('|')[0].replace(/\[(\w)\w\]/g, '$1').replace('?', ''))}</h4><div class="st">${e[2]}</div><p>${e[3]}</p>` : '';
  }
  if (sel.k === 'door') {
    const d = DOORS[+sel.id];
    if (!d) return '';
    return `<h4>Door</h4><div class="st">${d.p} · ${esc(TRD[PIECES.find(p => p.id === d.p).t][0].replace(/ B$/, ''))}</div>${vdoorHtml()}`;
  }
  if (sel.k === 'op') {
    const o = S.ops.find(x => x.id === sel.id);
    if (!o) return '';
    const dc = DC[o.id];
    const inj = o.w * 2 < o.mw,
      s = SIDE[o.s];
    const now = (o.tok || []).filter(t => TOKS[t]).map(t => [KT_UI.tokInfo(t) ? KT_UI.tokInfo(t).c : t === 'stun' ? 'W' : 'R', TOKS[t]]);
    if (inj && !o.inc) now.push(['C', 'Injured (below half wounds): −2" Move and its weapons hit 1 worse.']);
    if (!o.inc)
      now.push([
        'C',
        o.ord === 'E'
          ? `<span class="ordE">Engage order</span>: may shoot, charge and counteract.`
          : `<span class="ordC">Conceal order</span>: cannot be shot while in cover, but may not shoot (except Silent weapons) or charge.`,
      ]);
    return `<h4>${esc(dc.n)}</h4><div class="st">${s.n} · Datacard · ${o.w}/${o.mw} W · ${o.inc ? 'incapacitated' : o.exp ? 'expended' : 'ready'}</div>
  <div class="hpr">${o.inc ? '' : KT_UI.ordSym(o.ord)}${KT_UI.hpBar(o)}${o.inc ? '' : KT_UI.tokBar(o.tok || [], PKT)}</div>${nt ? `<div class="now">${nt}</div>` : ''}${o.inc ? '<p class="hint">In the rules it is removed at once. It stays greyed until the end of the Turning Point, with no effect on the game.</p>' : ''}
  <p class="sm">${dc.ctl ? `Control ${dc.ctl} (APL ${dc.apl} only when the card or rule says)` : `APL ${dc.apl}`} · Move ${dc.mv}" · Save ${dc.sv}+ · ${dc.w} W · Base ${dc.base}</p>${KT_UI.wpTable(dc.wp)}${dc.beh ? `<h5>Behaviour: ${esc(dc.beh[0])}</h5><p>${dc.beh[1]}</p>` : ''}
  ${dc.ab.length ? `<h5>Abilities</h5><ul class="rl">${dc.ab.map(([a, b]) => `<li><b>${esc(a)}:</b> ${b}</li>`).join('')}</ul>` : ''}${now.length ? `<h5>Active effects</h5><ul class="fxu">${now.map(([c, t]) => `<li class="fxl" style="--s:${KT_UI.col(c)}">${KT_UI.srcB(c)}<span>${t}</span></li>`).join('')}</ul>` : ''}
  ${FAC[o.s] && FAC[o.s].length ? `<details class="fold" style="margin-top:10px"><summary>${s.npo ? 'NPO rules' : 'Faction rules'}</summary>${facHtml(o.s)}</details>` : ''}`;
  }
  if (sel.k === 'fac') {
    const s = SIDE[+sel.id];
    return `<h4>${s.npo ? 'NPO rules' : 'Faction rules'}</h4><div class="st">${s.n}</div>${facHtml(+sel.id)}`;
  }
  if (sel.k === 'tok') {
    const T = KT_UI.tokInfo(sel.id),
      f = FXC[sel.id];
    if (!T && !f) return '';
    return `<h4>${esc(T ? T.n : f[1])}</h4><div class="st">${T ? 'Token' : 'Effect'}</div><p>${T ? `<span class="tkbn" style="--t:${T.col}">${T.svg}</span> ` : KT_UI.srcB(f[0])}${TOKS[sel.id]}</p>`;
  }
  if (sel.k === 'tr') {
    const p = PIECES.find(x => x.id === sel.id);
    if (!p) return '';
    const d = TRD[p.t];
    const [x0, y0, x1, y1] = p.bb;
    return `<h4>${p.id} · ${d[0]}</h4><div class="st">Terrain · ${fmt(x1 - x0)} × ${fmt(y1 - y0)} · height ${fmt(p.top)}</div>${nt ? `<div class="now">${nt}</div>` : ''}<p>${d[1]}</p>
  <p>Cover: an operative is in cover if this terrain is between it and the shooter and within 1" of it (not if the shooter is within 2"). Obscured: Heavy terrain more than 1" from both shooter and target hides the target; the shooter loses one success and crits count as normal.</p>${/^stronghold/.test(p.t) ? `<p class="hint">${VOLKUS}</p>` : ''}`;
  }
  if (sel.k === 'mk') {
    const m = S.mk.find(x => x.id === sel.id);
    if (!m) return '';
    const d = MKD[m.c];
    const s = S.mks[m.id] || {};
    const c = control(m, S),
      w = holds(c),
      ctl = c.map(x => x.t),
      who = w >= 0 ? SIDE[w].n : ctl.some(v => v > 0) ? 'nobody, it is contested' : 'nobody';
    return `<h4>${d[0]}</h4><div class="st">Objective marker · controlled by ${who} (total APL ${ctl.join(' : ')})${s.sec != null ? ' · ' + 'secured by' + ' ' + SIDE[s.sec].n : ''}${s.cl ? ' · ' + 'cleared' : ''}${s.sw ? ' · ' + 'swept' : ''}</div>${nt ? `<div class="now">${nt}</div>` : ''}${KT_UI.rangeTxt('obj')}<p>${d[1]}</p>${c.some(x => x.l.length) ? `<h5>Who contests it</h5>${ctlList(c)}` : ''}${SC.mkInfo ? SC.mkInfo(m, s) : ''}`;
  }
  if (sel.k === 'eq') {
    const e = S.eq.find(x => x.id === sel.id);
    if (!e) return '';
    const d = EQD[e.k || e.t];
    return `<h4>${d[0]}</h4><div class="st">${d[1]}</div>${nt ? `<div class="now">${nt}</div>` : ''}${KT_UI.rangeTxt(e.k || e.t)}<p>${d[2]}</p>`;
  }
  return '';
};

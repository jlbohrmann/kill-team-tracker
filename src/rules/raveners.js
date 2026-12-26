/* rules/raveners: Raveners: underground, Burrow, Tunnel, two Fight actions, Subterranean Ambush, poison and what else the tracker does for this kill team */
/* o.ug = 1 while it is underground (not in the killzone: inKz), o.burTP = Turning Point of its last Burrow action, a.bur = 'up' or 'down' in this activation,
   G.tun0[s] = 1 when Tunnel marker 0 is placed (end of the set-up), G.tun[s] = number of the last Tunnel marker (0-4), o.dds = Distend Dorsal Sac is active. Everything about the Tunnel itself is asked, the tracker knows no positions */
const isRv = s => frOn() && isT(s, 'raveners');
const UGWHY = 'underground: only Burrow';
/* Burrow is a unique action of the whole kill team; free while counteracting, as long as no mission action was performed */
const rvMis = a => a.acts.some(x => /^(mis|pick|place|op:)/.test(x[0]));
const rvBurCost = a => (a.ca && !a.int && !rvMis(a) ? 0 : 1);
function rvUaWhy(a, o, k) {
  if (k === 'bur') return !o.ug && (o.tok || {}).carry ? 'carries a marker' : '';
  if (k === 'lun') return a.bstr ? 'not together with Burrowing Strike' : '';
  return '';
}
/* the operative goes underground or comes up. Its place on the map is no longer true */
function rvBurrow(a, o) {
  const up = !!o.ug;
  o.ug = up ? 0 : 1;
  o.burTP = g().tp;
  delete o.dds;
  delete o.at;
  a.bur = up ? 'up' : 'down';
  a.cr = up ? null : 0;
  a.uaM = up
    ? `Set it up on your Tunnel${a.ca ? ', no more than 2" from the place where it went underground during this counteraction' : ''}, also within control range of enemy operatives. Its Move stat is 2" lower until the end of the ${a.ca ? 'counteraction' : 'activation'}.`
    : 'Remove it from the killzone: it is underground now.';
  log(`${o.name}: ${up ? 'comes up on the Tunnel' : 'is underground'}`);
}
/* Writhe Out of Sight in the Gambit step, off = taken back */
function rvWrithe(o, off) {
  if (off) {
    delete o.ug;
    delete o.burTP;
    return;
  }
  o.ug = 1;
  o.burTP = g().tp;
  delete o.at;
  delete o.dds;
}
/* ---------- set up: up to all but two of them start underground ---------- */
const rvMaxUg = s => Math.max(0, g().ops[s].filter(isTeamOp).length - 2);
const rvSetup = () =>
  [0, 1]
    .filter(s => isRv(s) && !gbNpo(s))
    .map(s => {
      const L = g().ops[s].filter(o => isTeamOp(o) && !o.inc),
        n = L.filter(o => o.ug).length;
      return `<div class="box" style="border-color:${col(s)}"><h3 style="color:${col(s)}">${esc(pname(s))}: who starts underground?${nib('Burrow', s)}</h3><p class="sm">The first two Raveners are set up as normal. Each further one can start underground: tap it (${n} of max. ${rvMaxUg(s)}).</p><div class="acts">${L.map(
        o => `<button data-a="f:ugs" data-s="${s}" data-id="${esc(o.id)}" class="${o.ug ? 'on' : ''}" aria-pressed="${!!o.ug}" ${!o.ug && n >= rvMaxUg(s) ? 'disabled' : ''}>${esc(o.name)}<i>${o.ug ? '✓ underground' : 'in the killzone'}</i></button>`,
      ).join('')}</div></div>${rvTun0(s)}`;
    })
    .join('');
/* the Tunnel begins with marker 0, at the end of the Set Up Operatives step; the place on the map is voluntary */
const rvIs0 = s => !!(g().tun0 || [])[s] || plStands(tmkGet(s, 'tun0'));
const rvWhy0 = () => [0, 1].filter(s => isRv(s) && !gbNpo(s) && !rvIs0(s)).map(s => pname(s) + ' still has to place Tunnel marker 0.')[0] || '';
function rvTun0(s) {
  const map = plMap() && !g().plOff && !plStands(tmkGet(s, 'tun0')) ? `<button data-a="pl-go" data-v="${s}|tun0">Show it on the map</button>` : '';
  return `<div class="box" style="border-color:${col(s)}"><h3 style="color:${col(s)}">${esc(pname(s))}: Tunnel marker 0${nib('Tunnel', s)}</h3><p class="sm">${
    rvIs0(s) ? '✓ Placed. Markers 1 to 4 follow as Strategic Gambits in Turning Points 1 to 4.' : 'When all operatives are set up, place Tunnel marker 0 on the killzone floor, wholly within your drop zone and touching your killzone edge.'
  }</p>${rvIs0(s) && !map ? '' : `<div class="row">${rvIs0(s) ? '' : `<button class="pri" data-a="f:tun0" data-s="${s}">Tunnel marker 0 placed</button>`}${map}</div>`}</div>`;
}
/* the end of the battle */
function rvLost() {
  g().ops.flat().forEach(o => {
    if (!o.ug || o.inc) return;
    Object.assign(o, { ug: 0, w: 0, inc: true, iq: 1 });
    log(o.name + ' is still underground: incapacitated');
  });
}
/* ---------- STRATEGIC GAMBITS: next Tunnel marker, Synaptic Link ---------- */
const gmUsed = (s, k) => (((g().gm || [])[s] || {})[k] || 0) === g().tp;
function gmUse(s, k) {
  const G = g();
  G.gm = G.gm || [{}, {}];
  G.gm[s][k] = G.tp;
  gbUsed(s);
}
function rvGambit(s) {
  const G = g(),
    n = ((G.tun || [])[s] || 0) + 1,
    P = abOn() && alive(s).find(o => o.tpl === 'rvpr');
  let h = '';
  if (G.tp <= 4 && n <= 4)
    h += `<div class="box"><h3>Tunnel${nib('Tunnel', s)}</h3>${gmUsed(s, 'tun') ? `<p class="sm">Tunnel marker ${n - 1} was placed in this Turning Point.</p>` : `<p class="sm">Your Tunnel so far: marker ${[0, 1, 2, 3].slice(0, n).join(', ')}. Place Tunnel marker ${n} on the killzone floor, wholly within 5" of marker ${n - 1}.</p><div class="row"><button data-a="f:tun" data-s="${s}">Tunnel marker ${n} placed</button></div>`}</div>`;
  if (P)
    h += `<div class="box"><h3>Synaptic Link${nib('Synaptic Link', s)}</h3>${gmUsed(s, 'syn') ? '<p class="sm">Used in this Turning Point.</p>' : `<p class="sm">D6: ${G.tp * 2 > 6 ? '' : `${G.tp * 2} or more gives 1CP. `}${G.tp > 1 ? `Less than ${G.tp}: ${esc(P.name)} suffers the result as damage.` : ''}</p>${d3Html('Synaptic Link', 'syn|' + s, { d: 6 })}`}</div>`;
  return h;
}
function rvSynapse(s, r) {
  const G = g(),
    P = alive(s).find(o => o.tpl === 'rvpr');
  if (!P || gmUsed(s, 'syn')) return;
  if (r >= 2 * G.tp) G.cp[s]++;
  else if (r < G.tp) hurt(P, r, 'Synaptic Link');
  const t = `Synaptic Link: D6 = ${r}, ${r >= 2 * G.tp ? '+1CP' : r < G.tp ? r + ' damage' : 'no effect'}`;
  log(pname(s) + ': ' + t);
  toast(t);
  gmUse(s, 'syn');
}
/* ---------- Heightened Senses: once per battle the own dice of the initiative roll-off again, before any initiative card ---------- */
function rvSenses() {
  const G = g(),
    d = (G.ro && G.ro.d) || [];
  if (G.step !== 'init' || d[0] == null || d[1] == null || G.ro.cd) return '';
  return [0, 1]
    .filter(s => isRv(s) && !gbNpo(s) && eqHas(s, 'Heightened Senses') && !(G.hs || [])[s] && G.ops[s].some(o => o.ug && !o.inc))
    .map(s => `<div class="row nwr" style="margin:8px 0"><button data-a="f:hs" data-s="${s}">${esc(pname(s))}: Heightened Senses, re-roll the ${d[s]}</button>${nib('Heightened Senses', s)}</div><p class="hint">Only if an enemy operative is within 5" of your Tunnel.</p>`)
    .join('');
}
/* ---------- an activation begins ---------- */
function rvStart(a, o) {
  if (a.ca || !frOn()) return;
  if (o.tok && o.tok.rpois) d3Add(a, { k: 'rpo', lab: 'Ravener Poison: D3 damage' });
  if (isRv(a.s) && isTeamOp(o) && eqHas(a.s, 'Metamorphic Flesh') && o.w < o.mw) d3Add(a, { k: 'mfl', lab: 'Metamorphic Flesh: regain D3 lost wounds' });
}
/* results of its D3 rolls; true = handled */
function rvD3(a, o, q, r) {
  const G = g();
  if (q.k === 'rpo') {
    const w0 = o.w;
    harmDmg(a.s, o, r, 'Ravener Poison');
    a.bk.hurt = (a.bk.hurt || 0) + w0 - o.w;
    a.rpM = `Ravener Poison: ${r} damage.`;
    /* no dice for an operative that is gone */
    if (o.inc) a.d3s = [];
  } else if (q.k === 'mfl') {
    const n = Math.min(r, o.mw - o.w);
    o.w += n;
    a.bk.heal = (a.bk.heal || 0) + n;
    a.rpM = [a.rpM, `Metamorphic Flesh: ${n} wounds regained.`].filter(Boolean).join(' ');
    log(o.name + ': Metamorphic Flesh, ' + n + ' wounds regained');
  } else if (q.k === 'lun') {
    const x = G.ops[q.s].find(y => y.id == q.id);
    harmDmg(q.s, x, r + 2, 'Toxic Lunge');
    if (!x.inc) harmTok(q.s, x, 'rpois');
    a.uaM = `Toxic Lunge: ${r + 2} damage to ${x.name}${x.inc ? ', incapacitated' : ' and a Poison token'}`;
    if (x.inc) a.cr = null;
  } else return false;
  return true;
}
/* ---------- texts and buttons of the active Ravener ---------- */
function rvActHtml(a, o) {
  const n = [];
  let h = '';
  if (a.rpM) h += `<p class="sm">${esc(a.rpM)}</p>`;
  if (!isRv(a.s) || !isTeamOp(o)) return h;
  if (!a.ca) n.push('<b>Predatory Instincts:</b> can perform two Fight actions.');
  else n.push('<b>Predatory Instincts:</b> one Burrow action is free, unless it performs a mission action.');
  if (o.ug) n.push('It is underground.');
  h += `<p class="hint">${n.join(' ')}</p>`;
  if (a.amb && !a.amb.ok) h += `<p class="sm"><b>Subterranean Ambush:</b> it must shoot or fight ${esc(opAt(a.amb.s, a.amb.id).name)} before any other operative. If it does not, its ${a.ca ? 'counteraction' : 'activation'} is cancelled and the rule was not used.</p>`;
  return h;
}
/* counteracting: the order can change first; that alone also counts as counteracting */
const rvOrder = (a, o) =>
  a.ca && !a.int && isRv(a.s) && isTeamOp(o)
    ? `<p class="sm asum"><span>Order: ${ordSym(o.order)} <b>${ORDN[o.order]}</b></span>${a.acts.length ? '' : `<button class="mini" data-a="f:pord">Change to ${ORDN[o.order === 'E' ? 'C' : 'E']}</button>`}</p>`
    : '';
/* ---------- Subterranean Ambush interrupts an enemy activation ----------
   a.amb = {act, dice, pend: what was interrupted, s, id: the enemy operative, bk: the Tremorscythe before it, ok: it has shot or fought that operative} */
function rvAmbush(a, o) {
  const G = g(),
    x = a.acts[a.acts.length - 1];
  if (!abOn() || a.ca || a.int || a.amb || !x || !/^(rep|dash|fb|chg|free|ua:das)$/.test(x[0]) || nem()) return '';
  return foeSides(a.s, a.ctrl)
    .filter(isRv)
    .map(s => {
      const t = G.ops[s].find(y => y.tpl === 'rvtr' && y.ug && !y.inc && !tokUsed(y, 'amb') && (y.st === 'R' || !y.ca));
      return t
        ? `<div class="row nwr" style="margin:8px 0"><button data-a="f:amb" data-s="${s}" data-id="${esc(t.id)}">Subterranean Ambush (${esc(pname(s))}): ${esc(t.name)} ${t.st === 'R' ? 'is activated' : 'counteracts'} now</button>${nib('Subterranean Ambush', s)}</div><p class="hint">Only if ${esc(o.name)} moved more than 2" with its last action and ended within 2" of the Tunnel.</p>`
        : '';
    })
    .join('');
}
function rvAmbStart(s, t) {
  const G = g(),
    a = G.act,
    bk = JSON.stringify(t),
    I = { act: a, dice: S.dice, pend: G.pend || [], s: a.s, id: a.id, bk };
  log(`${t.name}: Subterranean Ambush`);
  G.pend = [];
  G.act = null;
  S.dice = JSON.parse(JSON.stringify(S.dice || null));
  Object.assign(D(), { res: null, fx: {}, dop: '' });
  startAct(s, t.id, t.st !== 'R', 1);
  if (!G.act) return;
  G.act.amb = I;
  tokUse(t, 'amb');
}
/* its activation is over: what was interrupted goes on, and after that the opponent is up again */
function rvAmbEnd() {
  const G = g(),
    a = G.act,
    I = a.amb,
    t = opAt(a.s, a.id);
  if (!I.ok && t && !t.inc) {
    Object.keys(t).forEach(k => delete t[k]);
    Object.assign(t, JSON.parse(I.bk));
    log(`${t.name}: Subterranean Ambush is cancelled, the rule was not used`);
    toast('Subterranean Ambush cancelled: it did not shoot or fight that operative.');
  } else if (t) {
    if (a.ca) t.ca = true;
    else {
      t.st = 'X';
      abEndAct(t);
    }
    I.act.nx = I.act.s;
  }
  G.act = I.act;
  S.dice = I.dice;
  G.pend = I.pend.concat(G.pend || []);
  const x = actOp();
  if (x && x.inc) {
    log(x.name + ': the activation ends');
    actGone();
  }
}
/* the attack against the operative that it ambushes */
function rvAmbHit() {
  const a = g().act;
  if (a && a.amb && D().ds === a.amb.s && D().dop == a.amb.id) a.amb.ok = 1;
}
const rvAmbOnly = l => {
  const a = g().act;
  return a && a.amb && !a.amb.ok ? l.filter(([s, o]) => s === a.amb.s && o.id == a.amb.id) : l;
};
/* ---------- dice helper ---------- */
/* side (0 attacker, 1 defender) stands on its Tunnel: box in the dice helper */
const rvOn = side => !FRM && isRv(side ? D().ds : D().as) && !noFac(side);
const rvTun = side => rvOn(side) && !!dOpt(side).tun;
const rvVenom = w => /^venom bolt/i.test(w.n || '');
function rvRl(side, o, k, w) {
  const d = D(),
    a = frActOf();
  if (!rvOn(side)) return 0;
  if (d.mode === 'fight' && !side && ployDice(0, 'raveners', 'Death From Below')) {
    if (k === 'bal' && a && a.bur) return 1;
    if (k === 'cea' && rvTun(0)) return 1;
  }
  if (k !== 'leth' || !abOn() || !o) return 0;
  if (o.dds && !side && d.mode === 'shoot' && rvVenom(w)) return 5;
  const x = dOp(1 - side);
  return o.tpl === 'rvwa' && x && (x.w < x.mw || x.fbTP === g().tp) ? 5 : 0;
}
function rvNotes(side, o, w) {
  const L = [];
  if (!rvOn(side)) return L;
  if (D().mode === 'fight' && !side && ployDice(0, 'raveners', 'Death From Below')) {
    if (rvRl(0, o, 'bal', w)) L.push(['Death From Below', 'Burrow in this activation: Balanced']);
    if (rvTun(0)) L.push(['Death From Below', 'On the Tunnel: Ceaseless']);
  }
  if (abOn() && o && o.dds && !side && D().mode === 'shoot' && rvVenom(w)) L.push(['Distend Dorsal Sac', 'Venom bolt: Lethal 5+, +1 Atk, no Range limit']);
  else if (rvRl(side, o, 'leth', w)) L.push(['Instinctive Behaviour', 'Wounded enemy operative or Fall Back in this Turning Point: Lethal 5+']);
  return L;
}
const rvAtk = (side, w) => {
  const o = !side && D().mode === 'shoot' && abOn() && !FRM && dOp(0);
  return o && o.dds && rvVenom(w) ? 1 : 0;
};
function rvRr(grp, add, side, s, o) {
  if (grp !== 'd' || !isRv(s) || !ployOn(s, 'Whipcord Emergence')) return;
  if (rvTun(1)) add('whv', 'Whipcord Emergence (on the Tunnel)', 'val', 'Strategy Ploy. Any defence dice of one result.');
  if (o && o.burTP === g().tp) add('whi', 'Whipcord Emergence (Burrow)', 'one', 'Strategy Ploy. One defence dice.');
}
/* Tunnel Lurkers: in cover as if Light terrain were intervening */
const rvLurk = () => D().mode === 'shoot' && (FRM ? !!fm(1, 'lurk') : rvTun(1) && ployDice(1, 'raveners', 'Tunnel Lurkers'));
const rvCover = c => (c.cover === 'none' && !c.near2 && rvLurk() ? Object.assign({}, c, { cover: 'light' }) : c);
const rvChro = () => (FRM ? !!fm(1, 'chro') : rvOn(1) && eqHas(D().ds, 'Chromatospore Camouflage'));
/* the side that is hit in a fight: Acid Blood */
const rvAcid = side => (FRM ? !!fm(side, 'acid') : rvOn(side) && eqHas(side ? D().ds : D().as, 'Acid Blood'));
/* Crush: roll-off with each strike. Returns [additional damage, text] */
function rvCrush(w, o) {
  if (!(w.x || []).includes('Crush')) return null;
  const x = dOp(o),
    p = x && x.mw <= 9 ? 1 : 0,
    a = d6() + p,
    b = d6(),
    n = Math.max(0, Math.min(3, a - b));
  return [n, `Crush: ${a}${p ? ' (with +1)' : ''} against ${b}, ${n ? '+' + n + ' damage' : 'no additional damage'}.`];
}
/* Neuropredatory Crest: the enemy Prime is within 3" of the operative that rolls on this side */
const rvCrestAsk = side => {
  const e = side ? D().as : D().ds;
  return !FRM && abOn() && e !== (side ? D().ds : D().as) && isRv(e) && g() && g().ops[e].some(o => o.tpl === 'rvpr' && inKz(o));
};
const rvCrest = side => {
  const x = dOp(1 - side);
  return rvCrestAsk(side) && ((D().mode === 'fight' && !!x && x.tpl === 'rvpr') || !!dOpt(side).crest);
};
/* boxes below the weapon */
function rvOptHtml(w) {
  const d = D(),
    s = w ? d.ds : d.as,
    L = [],
    b = (k, n, t, x) => `<label class="ckl"><input type="checkbox" data-df="opt.${w}.${k}" ${dOpt(w)[k] ? 'checked' : ''}> ${n} ${t} ${nib(n, x)}</label>`;
  if (rvOn(w) && (w || d.mode === 'fight')) L.push(b('tun', 'Tunnel', `${esc((dOp(w) || {}).name || 'The operative')} is on your Tunnel`, s).replace('> Tunnel ', '> '));
  if (rvCrestAsk(w) && !(d.mode === 'fight' && (dOp(1 - w) || {}).tpl === 'rvpr')) L.push(b('crest', 'Neuropredatory Crest', 'the Ravener Prime is within 3": no re-rolls', w ? d.as : d.ds));
  return L.length ? `<div class="row" style="margin-top:6px">${L.join('')}</div>` : '';
}
/* the token comes only from critical successes that inflict damage. s = owner of the weapon */
function rvPoison(s, o, crit) {
  if (!crit || o.tok.rpois) return;
  o.tok.rpois = 1;
  log(o.name + ' gains a Ravener Poison token');
}

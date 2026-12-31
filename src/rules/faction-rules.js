/* rules/faction-rules: Chapter Tactics and other faction rules that change the game */
/* ================= FACTION RULES & OPERATIVE ABILITIES (always on: Herbert, 28 Dec 2026) ================= */
function isT(s, team) {
  return !!(tdOf(s) && S.cfg.p[s].team === team);
}
function ctAct(s) {
  if (!isT(s, 'angel-of-death')) return [];
  const p = S.cfg.p[s],
    G = g();
  let sec = p.ct2;
  const tm = G && G.ctTmp && G.ctTmp[s];
  if (tm && tm.tp === G.tp && tm.v) sec = tm.v;
  return [p.ct1, sec].filter(Boolean);
}
function ctHas(s, k) {
  if (FRM) return fmL(s, 'ct:' + k).length > 1;
  return ctAct(s).includes(k);
}
/* chapter tactic of one operative: team tactics, Camo Cloak (Stealthy), Chapter Veteran. A Nemesis has no faction keyword */
function ctO(s, o, k) {
  if (FRM) return !!fm(s, 'ct:' + k);
  if (o && !isTeamOp(o)) return false;
  if (ctHas(s, k)) return true;
  if (!o || !isT(s, 'angel-of-death')) return false;
  if (o.tpl === 'es' && k === 'Stealthy') return true;
  return /^(asg|isg)$/.test(o.tpl) && S.cfg.p[s].ctv === k;
}
/* the kill team has the Astartes rule: two Shoot or two Fight actions, counteracts regardless of its order.
   Raveners (Predatory Instincts, ast.fgt in the data): only two Fight actions, and the same when counteracting */
function astartes(s) {
  return !!(tdOf(s) || {}).ast;
}
function dOp(side) {
  return G_op(side ? 'd' : 'a');
}
/* the operative on this side of the attack is a Nemesis or an NPO: rules, ploys and equipment of the kill team are not for it */
const noFac = side => {
  const o = dOp(side);
  return !!o && !isTeamOp(o);
};
function abO(side, k) {
  if (FRM) return !!fm(side, 'op:' + k);
  const o = dOp(side);
  return !!o && o.tpl === k;
}
function frActOf() {
  const d = D(),
    G = g(),
    a = G && G.act;
  return a && a.s === d.as && a.id == d.aop ? a : null;
}
/* The operative that attacks counteracts. Counteracting is no activation (Core Rules): what only counts "during an activation" does not help it */
const caNow = () => {
  const a = frActOf();
  return !!(a && a.ca);
};
const NOCA = 'Only during an activation, not when counteracting';
/* why Sharpshooter does not apply to this shot, '' = it does */
function frMoved() {
  const a = frActOf();
  if (caNow()) return 'counteracting is no activation';
  return (a ? a.acts.some(x => /^(chg|fb|rep)$/.test(x[0])) : D().cond.mvd) ? 'Charge, Fall Back or Reposition performed' : '';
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
  if (FRM) return fmWr(side, k) || (rAll(1 - side, 'fwr').find(x => x[1][k]) || [0, {}])[1][k] || 0;
  {
    const v = tmRl(side, o, k, w);
    if (v) return v;
  }
  if (d.mode === 'fight') {
    if (!side && (k === 'sev' || k === 'sho') && dFx(k)) return 1;
    if (k === 'ren' && ctO(s, o, 'Aggressive')) return 1;
    if (k === 'leth' && !side && zealOn()) return 5;
  } else if (!side) {
    if (k === 'sat' && ctO(s, o, 'Siege Specialist')) return 1;
    if ((k === 'acc' || k === 'sev') && frSharp()) return 1;
  }
  if (!o) return 0;
  if (k === 'sev' && o.gf && /fleshskewer/i.test(w.n || '')) return 1;
  if (k === 'sev' && o.tpl === 'miss' && dOpt(side).stw) return 1;
  if (k === 'rel' && o.tpl === 'st' && d.mode === 'fight' && dOpt(side).rts) return 1;
  return 0;
}
/* a Sanctifier shoots an operative with a Doused token with a Blaze weapon */
function frDoused() {
  const d = D(),
    o = dOp(1);
  return !!(d.mode === 'shoot' && isT(d.as, 'sanctifiers') && (d.aw.x || []).includes('Blaze') && o && o.tok && o.tok.doused);
}
/* using a weapon with Blaze against an operative removes its Doused token, whether it hit or not */
function frDry(o, s, w) {
  if (!isT(s, 'sanctifiers') || !(w.x || []).includes('Blaze') || !o.tok.doused) return;
  o.tok.doused = 0;
  log(o.name + ' loses Doused');
}
function frWSide(w) {
  const d = D();
  return w === d.aw ? d.as : w === d.dw ? d.ds : null;
}
function frRage() {
  const d = D(),
    a = frActOf();
  return d.mode === 'fight' && !!(a && a.rage);
}
function atkOf(p) {
  const w = D()[p];
  return (+w.atk || 0) + fm(p === 'aw' ? 0 : 1, 'atk') + fm(p === 'aw' ? 1 : 0, 'fatk') + (p === 'aw' && frRage() ? 1 : 0) + rvAtk(p === 'aw' ? 0 : 1, w) + sum((FRM ? [] : hookL('atk', p === 'aw' ? 0 : 1, w, dOp(p === 'aw' ? 0 : 1))));
}
function frNotes(side) {
  if (FRM) return fmNotes(side);
  const d = D(),
    w = side ? d.dw : d.aw,
    s = side ? d.ds : d.as,
    o = dOp(side),
    L = tmNotes(side, o, w).concat(hookL('hit', side, o, w).map(x => x.slice(1)));
  if (d.mode === 'fight') {
    if (ctO(s, o, 'Aggressive') && !w.r.ren) L.push(['Aggressive (Chapter Tactic)', 'Melee weapons have Rending']);
    if (!side && frRage()) L.push(['Rage (Sanguavitae)', '+1 Atk for this Fight action']);
  } else if (!side) {
    if (ctO(s, o, 'Siege Specialist') && !w.r.sat) L.push(['Siege Specialist (Chapter Tactic)', 'Ranged weapons have Saturate']);
    if (frDoused() && !w.r.seek) L.push(['Doused token', 'Weapons with Blaze have Seek; the token is removed after this action']);
    if (frSharp()) L.push(['Sharpshooter (Chapter Tactic)', 'Bolt weapon, no Charge, Fall Back or Reposition: Accurate 1 and Severe']);
  }
  if (o) {
    if (o.gf && /fleshskewer/i.test(w.n || '') && !w.r.sev) L.push(['Gore-Fuel', 'Fleshskewer has Severe']);
    if (o.tpl === 'miss' && dOpt(side).stw && !w.r.sev) L.push(['Spread the Word of the God-Emperor', 'Weapons have Severe']);
    if (o.tpl === 'st' && d.mode === 'fight' && dOpt(side).rts && !w.r.rel) L.push(['Rooftop Stalker', 'Melee weapons have Relentless']);
    if (!side && d.mode === 'shoot' && o.optics && obsNow()) L.push(['Optics', 'Target cannot be obscured']);
  }
  return L;
}
function abGren(side) {
  const d = D(),
    o = dOp(side);
  return !side && d.mode === 'shoot' && !!o && !!GRENS[o.tpl] && (GRENS[o.tpl] === 1 ? /grenade/i : GRENS[o.tpl]).test(d.aw.n || '');
}
function abBlight(p) {
  const d = D();
  return p === 'aw' && abGren(0) && dOp(0).tpl === 'bomb' && /blight/i.test(d.aw.n || '');
}
function abOptics() {
  const o = dOp(0);
  return D().mode === 'shoot' && !!o && !!o.optics;
}
function abCamo() {
  return (abO(1, 'es') || !!rVal(1, 'nosat')) && D().mode === 'shoot';
}
function abNoInj(side) {
  return !!dOpt(side).sch;
}
function abBrut(tw) {
  return abO(tw, 'sk');
}
function frStealth(cs, cc, n, vimp) {
  const d = D(),
    o = dOp(1),
    tm = d.mode === 'shoot' && cs + cc && hook1('saves', cs, cc, n, vimp);
  if (tm) return tm;
  if (d.mode === 'shoot' && cs + cc && rvChro()) {
    if (vimp) return { cs, cc, l: ['Chromatospore Camouflage', 'Not cumulative with improved cover saves from Vantage terrain'] };
    return cs + cc < n ? { cs: cs + 1, cc, l: ['Chromatospore Camouflage', '1 additional cover save'] } : null;
  }
  if (d.mode !== 'shoot' || !(cs + cc) || !ctO(d.ds, o, 'Stealthy')) return null;
  if (vimp) return { cs, cc, l: ['Stealthy (Chapter Tactic)', 'Not cumulative with improved cover saves from Vantage terrain'] };
  if (abCamo() && ctHas(d.ds, 'Stealthy')) {
    let a = cs,
      b = cc;
    if (a + b < n) a++;
    if (a > 0) {
      a--;
      b++;
    }
    return { cs: a, cc: b, l: ['Camo Cloak + Stealthy', 'Two cover saves retained: one normal and one critical success'] };
  }
  if (d.cond.stl === 'crit' && cs > 0)
    return { cs: cs - 1, cc: cc + 1, l: ['Stealthy (Chapter Tactic)', '1 cover save retained as a critical success'] };
  if (cs + cc < n) return { cs: cs + 1, cc, l: ['Stealthy (Chapter Tactic)', '1 additional cover save'] };
  return null;
}
function abCherub() {
  const d = D(),
    c = condNow(),
    tm = d.mode === 'shoot' && hook1('hide', c);
  if (tm) return tm;
  if (!abO(1, 'cher') || d.mode !== 'shoot' || c.tord !== 'C' || c.cover === 'none' || c.near2) return null;
  return ['Cherub', 'With a Conceal order and in cover it cannot be selected as a valid target (except within 2")'];
}
function abSv() {
  const d = D(),
    O = dOpt(1);
  const L = rAll(1, 'sv').map(x => +x[1]);
  return Math.max(2, (+d.sv || 4) - Math.max(O.cvf && isT(d.ds, 'sanctifiers') ? 1 : 0, ...L) - Math.min(0, ...L) - (nArm() ? 1 : 0) - (dkTakeCover() ? 1 : 0));
}
function frHardy() {
  const d = D();
  return d.mode === 'shoot' && ctO(d.ds, dOp(1), 'Hardy');
}
function frNoAss(side) {
  const d = D();
  return ctO(side ? d.as : d.ds, dOp(side ? 0 : 1), 'Siege Specialist') || !!rVal(1 - side, 'noass');
}
function frDuel(s) {
  const d = D();
  return ctO(s ? d.ds : d.as, dOp(s), 'Dueller') || !!rVal(s, 'duel');
}
function frResol(s) {
  const d = D();
  return ctO(s ? d.ds : d.as, dOp(s), 'Resolute') || !!rVal(s, 'nosho');
}
/* activation */
function frApl(a, o) {
  const n = aplBase(a, o);
  if (ctO(a.s, o, 'Resolute')) return n;
  /* core rules: never more than 1 above or below the normal APL */
  const v = sum(aplFx(a, o).map(x => x[2]).filter(x => (x > 0 ? !hook1('noAplUp', a, o) : !hook1('noApl', a, o))));
  /* aplMax: a rule limits the AP of this activation (Alpha Predator) */
  const m = a.id == o.id && g().act === a && hook1('aplMax', a, o);
  return Math.max(0, Math.min(n + Math.max(-1, Math.min(1, v)), m ? m[0] : 99));
}
/* the APL stat before any changes; a rule can give it another one */
const aplBase = (a, o) => hook1('aplB', a.s, o) || o.apl;
/* the second Fight action is free: Fury, or Merciless Castigation right after the first one if nobody was incapacitated in it */
function frFgt2(a, o) {
  const l = a.acts.filter(x => sameAct(x[0], 'fgt'));
  if (l.length !== 1) return false;
  return (!!a.fury) || (!!o && o.tpl === 'pers' && !a.ca && !a.fgx && a.acts[a.acts.length - 1] === l[0]);
}
function frCost(a, o, k, c) {
  const tm = tmCost(a, o, k, c);
  if (tm !== c) return tm;
  if (k === 'fb' && a.sli) return Math.max(0, c - 1);
  if (k === 'fb' && ctO(a.s, o, 'Mobile')) return Math.max(0, c - 1);
  return k === 'fgt' && frFgt2(a, o) ? 0 : c;
}
function frTwice(a, k) {
  if (k === 'door') k = 'fgt';
  if (!/^(sht|fgt)$/.test(k)) return false;
  const n = x => a.acts.filter(y => sameAct(y[0], x)).length;
  if (n(k) > 1) return !!hook1('more', a, g().ops[a.s].find(x => x.id == a.id), k, n(k));
  if (!n(k)) return false;
  const o = g().ops[a.s].find(x => x.id == a.id);
  if (k === 'fgt' && frFgt2(a, o)) return true;
  if (hook1('twice', a, o, k)) return true;
  if (astartes(a.s) && (!isTeamOp(o) || !astTwo(a.s, o))) return false;
  if (astartes(a.s) && tdOf(a.s).ast.fgt) return k === 'fgt' && isTeamOp(o);
  return astartes(a.s) && n(k === 'sht' ? 'fgt' : 'sht') < 2;
}
const SGV = [
  ['rej', 'Rejuvenate', 'Regain up to D3+1 lost wounds.', 1],
  ['man', 'Mania', '+1 APL until the start of its next activation.', 0],
  ['fur', 'Fury', 'Two Fight actions this activation, the second one is free.', 0],
  ['rak', 'Rake', 'When it finishes the Charge move, inflict D3 damage on one enemy operative within its control range.', 0],
  ['sur', 'Surge', '+1" Move for this Charge or Reposition action.', 1],
  ['rag', 'Rage', '+1 Atk for its melee weapons for this Fight action.', 1],
];
function sgvWhy(a, o, k) {
  const u = a.sgv || [];
  if (!o.gore) return 'Gore Tank empty';
  if (u.includes(k)) return 'Already used this activation';
  if (u.length >= 2) return 'Max. two per activation';
  if (a.ca && !SGV.find(x => x[0] === k)[3]) return 'Not during a counteraction';
  if ((k === 'man' && u.includes('fur')) || (k === 'fur' && u.includes('man')))
    return 'Mania and Fury cannot be used in the same activation';
  /* they belong to the move that was just made; a.obl = number of actions when Obsessive Bloodlust allowed a free Charge */
  const last = (a.acts[a.acts.length - 1] || [])[0];
  if (k === 'rak' && last !== 'chg' && !(a.obl && a.obl === a.acts.length)) return 'Right after the Charge action';
  if (k === 'sur' && !/^(chg|rep)$/.test(last)) return 'With the Charge or Reposition action';
  return '';
}
function frOrator(s) {
  const G = g();
  const id = G && G.orator && G.orator[s];
  return id ? G.ops[s].find(o => o.id == id && !o.inc) : null;
}
/* benefits from the SERMON at any place: the ORATOR itself and the Missionary with a holy relic */
const sermSelf = (s, o) => !!o && ((frOrator(s) || {}).id == o.id || (o.tpl === 'miss' && /Holy relic/.test((o.lo || []).join())));
function frActHtml(a, o) {
  return frActF(a, o) + tmActHtml(a, o) + abActHtml(a, o);
}
function frActF(a, o) {
  let h = '';
  const s = a.s,
    n = [];
  /* with a Conceal order only what it can really do: no Charge, Shoot only with Silent weapons */
  const hid = o.order === 'C',
    sh = !hid || wpsOf(s, o).some(x => x[1] === 'R' && /\bSilent\b/.test(x[6] || ''));
  if (astartes(s) && !tdOf(s).ast.fgt && !a.ca && isTeamOp(o) && astTwo(s, o)) n.push(`<b>${esc(tdOf(s).ast.n || 'Astartes')}:</b> can perform ${sh ? 'two Shoot or ' : ''}two Fight actions.${sh && tdOf(s).ast.t ? ` One of two Shoot actions needs ${esc(tdOf(s).ast.t)}.` : ''}${sh && tdOf(s).ast.say ? ' ' + esc(tdOf(s).ast.say) : ''}`);
  if (ctO(s, o, 'Mobile')) n.push(`<b>Mobile:</b> Fall Back costs 1 less AP${hid ? '' : '; can Charge while within control range of an enemy operative'}.`);
  if (ctO(s, o, 'Resolute')) n.push('<b>Resolute:</b> changes to its APL stat are ignored.');
  if (isT(s, 'sanctifiers') && !a.ca) {
    const r = frOrator(s);
    n.push(
      '<b>Sermon:</b> if activated within 3" of the ORATOR (6" if it\'s the Confessor), it benefits from the SERMON until the end of the activation.' +
        (r ? ' ORATOR: ' + esc(r.name) + '.' : ''),
    );
  }
  if (n.length) h += `<p class="hint">${n.join(' ')}</p>`;
  if (isT(s, 'goremonger') && o.gore != null) {
    const G = g(),
      bl = foeSides(s).flatMap(f => G.ops[f].filter(x => inKz(x) && x.tok && x.tok.bleed));
    const kf = o.tpl === 'her' && !a.ca;
    h += `<div class="box" style="margin-bottom:8px"><h3>Sanguavitae${ib('kw|sang', 'Sanguavitae explain')}</h3><p class="sm" style="margin:0 0 4px">${o.gore ? 'Each one decreases the Gore Tank by one level.' : 'The Gore Tank is empty.'}</p><div class="acts">${SGV.filter(x => !sgvWhy(a, o, x[0]))
      .map(([k, nm, tx]) => `<button data-a="f:sv" data-k="${k}" title="${esc(tx)}">${nm}</button>`)
      .join('')}${kf && !o.gore && !a.kf ? `<span class="pw"><button data-a="f:kf" title="Once per activation, if its Gore Tank is empty">Khorne’s Favour<i>Gore Tank +1</i></button>${nib('Khorne’s Favour', s)}</span>` : ''}${o.gore < 2 ? bl.map(x => `<span class="pw"><button data-a="f:bleed" data-id="${x.id}" title="Enemy operative within 8&quot; with a Bleeding token">Bleeding: ${esc(x.name)}<i>Gore Tank +1</i></button>${ib('kw|bleed', 'Bleeding explain')}</span>`).join('') : ''}</div><details class="sm"><summary>Effects</summary><ul class="rl">${SGV.map(x => `<li><b>${x[1]}:</b> ${esc(x[2])}</li>`).join('')}</ul></details><p class="hint">Each rule once per activation or counteraction, max. two, not Mania and Fury together. The tank increases when the operative incapacitates an operative within its control range, or visible to and within 2" of it. In melee the tracker counts this automatically.</p></div>`;
  }
  return h;
}
/* Sanguavitae rules that are impossible now, for the "Why not?" list */
const frWhy = (a, o) =>
  !isT(a.s, 'goremonger') || o.gore == null || !isTeamOp(o)
    ? []
    : SGV.map(([k, n]) => ({ k, n, c: 0, p: 'sv:', w: sgvWhy(a, o, k) })).filter(x => x.w);
function frBlazeHtml(a, o) {
  if (a.ca) return '';
  if (a.blzM) return `<p class="sm">${esc(a.blzM)}</p>`;
  if (!a.blz || !(o.tok && o.tok.blaze)) return '';
  return `<div class="row" style="margin:0 0 8px"><span class="sm">Remove Blaze token:</span><button data-a="f:blz6" style="min-height:34px;padding:2px 10px">D6, on a 3+</button><button data-a="f:blzapl" style="min-height:34px;padding:2px 10px">−1 APL until the end of the activation</button></div>`;
}
/* strategy phase */
/* gambits and Chapter Tactics of one player in the Gambit step */
function frGambit(only) {
  let h = '';
  [only].forEach(s => {
    if (!isT(s, 'sanctifiers')) return;
    const al = alive(s).filter(isTeamOp),
      conf = al.find(o => o.tpl === 'conf'),
      r = frOrator(s);
    const opts = conf ? [conf] : al;
    h += `<div class="box"><h3 style="color:${col(s)}">${esc(pname(s))}: Ministorum Sermon</h3><p class="sm">STRATEGIC GAMBIT: select one friendly operative to be the ORATOR. If the Confessor hasn't been incapacitated, you must select it. Lasts until you use this gambit again.</p><div class="acts">${opts.map(o => `<button data-a="f:ora" data-s="${s}" data-id="${o.id}" class="${r && r.id == o.id ? 'done' : ''}">${esc(o.name)}</button>`).join('')}</div><p class="hint">${r ? 'ORATOR: ' + esc(r.name) : 'No ORATOR selected yet.'}</p></div>`;
  });
  h += tmGambit(only);
  if (isT(only, 'angel-of-death') && S.cfg.p[only].ct1)
    h += `<p class="sm">Chapter Tactics: <b>${esc(ctAct(only).join(', '))}</b>${ib('cts|' + only, 'Explain Chapter Tactics')}</p>`;
  return h;
}
/* dice section */
function frOptHtml(w) {
  return frOptF(w) + tmOptHtml(w) + rangeHtml(w) + abOptHtml(w) + nOptHtml(w);
}
function frOptF(w) {
  const d = D(),
    shoot = d.mode === 'shoot',
    s = w ? d.ds : d.as;
  let h = '';
  if (noFac(w)) return h;
  const ct = ctAct(s);
  if (ct.length) h += `<p class="hint">Chapter Tactics: ${ct.map(esc).join(', ')}</p>`;
  if (!w && shoot && ctO(s, dOp(0), 'Sharpshooter') && /bolt/i.test(d.aw.n || '')) {
    if (frActOf())
      h += `<p class="hint">Sharpshooter: ${frMoved() ? `not active (${frMoved()})` : 'active'}</p>`;
    else
      h += `<label class="ckl"><input type="checkbox" data-df="cond.mvd" ${d.cond.mvd ? 'checked' : ''}> Charge, Fall Back or Reposition performed this activation, or it counteracts (Sharpshooter)</label>`;
  }
  if (w && shoot && (rVal(1, 'cov') === 2 || (ctO(s, dOp(1), 'Stealthy') && !(abCamo() && ctHas(s, 'Stealthy')))))
    h += `<label class="f" style="margin-top:6px">${rVal(1, 'cov') === 2 ? esc(rName(1, 'cov')) : 'Stealthy (Chapter Tactic)'}<select data-df="cond.stl"><option value="extra" ${d.cond.stl !== 'crit' ? 'selected' : ''}>1 additional cover save</option><option value="crit" ${d.cond.stl === 'crit' ? 'selected' : ''}>Cover save as a critical success</option></select></label>`;
  if (w && isT(s, 'sanctifiers')) {
    const r = frOrator(s);
    h += `<p class="hint">${r ? 'ORATOR: ' + esc(r.name) : 'No ORATOR selected yet.'}</p>`;
  }
  if (!w && !shoot && isT(s, 'goremonger')) {
    const a = frActOf(),
      G = g();
    const o = a && G.ops[a.s].find(x => x.id == a.id);
    if (o && o.gore != null && !a.rage) {
      const why = sgvWhy(a, o, 'rag');
      h += `<div class="row" style="margin-top:6px"><button data-a="f:sv" data-k="rag" ${why ? 'disabled' : ''} title="${esc(why)}">Use Rage (Gore Tank −1): +1 Atk</button></div>`;
    }
  }
  return h;
}
/* setup */
function ctSel(i) {
  const p = S.cfg.p[i];
  if (!isT(i, 'angel-of-death')) return hookS('sel', i);
  const o = (k, n, info) =>
    ruleSel(Object.keys(CTX).map(x => [x, ib('ctx|' + x, x + ' explain')]), p[k] || '', `data-fr="${k}" data-i="${i}"`, n, info),
    all = ib('cts|' + i, 'Explain Chapter Tactics');
  const vet = ctVet(i),
    same = [p.ct1, p.ct2, vet && p.ctv].filter(Boolean);
  return `${o('ct1', 'Primary Chapter Tactic', all)}${o('ct2', 'Secondary Chapter Tactic', all)}${vet ? o('ctv', 'Chapter Veteran (Sergeant only)', nib('Chapter Veteran', i)) : ''}${new Set(same).size < same.length ? '<p class="hint">Select different Chapter Tactics: having the same one twice changes nothing.</p>' : ''}`;
}
/* Chapter Veteran: the kill team has a Sergeant, who gets one more Chapter Tactic */
const ctVet = i => isT(i, 'angel-of-death') && S.cfg.p[i].roster.some(r => /^(asg|isg)$/.test(r.tpl));
const ctVetWhy = i => (ctVet(i) && !S.cfg.p[i].ctv ? 'Select the additional Chapter Tactic of the Sergeant (Chapter Veteran) for ' + pname(i) + '.' : '');
/* choices of the kill team that are still missing */
function frSelWhy(i) {
  const p = S.cfg.p[i];
  if (isT(i, 'angel-of-death') && (!p.ct1 || !p.ct2)) return 'Select the Chapter Tactics for ' + pname(i) + '.';
  return ctVetWhy(i) || hook1('selWhy', i) || '';
}
function frCtTxt(s) {
  const c = ctAct(s);
  return c.length ? ' (selected: ' + c.join(', ') + ')' : '';
}
/* a rule selected with a button (ruleSel); the selected one again takes it back */
const frPick = t => frSet(t, t.classList.contains('on') || t.classList.contains('sel') ? '' : t.dataset.v);
const onFrField = t => frSet(t, t.value);
function frSet(t, v) {
  const k = t.dataset.fr,
    C = S.cfg;
  if (/^(ct[12v]|cmn|sx\w+)$/.test(k)) C.p[+t.dataset.i][k] = v;
  /* y: = a choice of the whole kill team */
  if (k.startsWith('y:')) C.p[+t.dataset.i].y = Object.assign({}, C.p[+t.dataset.i].y, { [k.slice(2)]: v });
  if (k.startsWith('x:')) {
    const r = C.p[+t.dataset.i].roster[+t.dataset.j];
    if (r) r.x = Object.assign({}, r.x, { [k.slice(2)]: v });
    saveLib(+t.dataset.i);
  }
  save();
  render();
}
function frGoreKill(k, v, s) {
  if (k && v && v.inc && !k.inc && isT(s, 'goremonger') && k.gore != null && k.gore < 2) {
    k.gore++;
    log(k.name + ': Gore Tank increases');
  }
}

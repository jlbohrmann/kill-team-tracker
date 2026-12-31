/* rules/operative-abilities: Abilities of single operatives */
/* ---------- operative abilities ---------- */
const UACT = {};
const UTX = {};
function uaInfo(k) {
  const n = Object.values(UACT).concat(Object.values(UACTT)).flat().find(x => x[0] === k);
  /* the kill teams that have it */
  const T = Object.keys(TD).filter(t => (UACTT[t] || []).concat(TD[t].ops.flatMap(o => UACT[o.k] || [])).some(x => x[0] === k));
  return n ? { t: n[1], s: `Unique action · ${k in UAC ? UAC[k] : 1}AP`, h: `<p>${esc(UTX[k])}</p>${T.length ? srcLine(...T) : ''}` } : null;
}
function uaWhy(a, o, k) {
  if (stopped(a, 'ua:' + k)) return STOP;
  if (lastWhy(a, 'ua:' + k)) return lastWhy(a, 'ua:' + k);
  if (a.ca && !a.int && UAC[k] === 0) return 'only a 1AP action'; /* counteracting: a 0AP action is none */
  if (o.ug && !/^(bur|lun)$/.test(k)) return UGWHY;
  if (rvUaWhy(a, o, k)) return rvUaWhy(a, o, k);
  const tm = tmActWhy(a, o, 'ua:' + k);
  if (tm) return tm;
  if (!(UAX[k] || {}).again && a.acts.some(x => x[0] === 'ua:' + k || (k === 'fla' && x[2] === 'Flail'))) return 'Already used this activation';
  if ((k === 'fla' || k === 'das') && o.order === 'C') return 'Not with a Conceal order';
  if (k === 'fla' && a.acts.filter(x => x[0] === 'fgt').length && !frTwice(a, 'fgt')) return 'Already fought';
  if (a.cr === 1 && !UACR.includes(k) && !(UAX[k] || {}).near) return CRWHY;
  if (k === 'vit' && o.pvTP === g().tp) return 'Once per turning point';
  if ((k === 'tra' || k === 'gfu') && !o.gore) return 'Gore Tank empty';
  if (k === 'tra' && !uaTargets(a, o, k).length) return 'All other Gore Tanks are full';
  if (k === 'das') {
    /* contains a Dash and a Shoot action, so their limits apply */
    const w = ['dash', 'sht'].map(x => [x, actWhy(a, o, x, 0, frApl(a, o))]).find(x => x[1]);
    if (w) return ACTN[w[0]] + ': ' + w[1];
  }
  return '';
}
function uaTargets(a, o, k) {
  const G = g(),
    s = a.s;
  if (k === 'mia' || k === 'vir') return foeSides(s).flatMap(f => G.ops[f].filter(inKz));
  if (k === 'vit') return alive(s).filter(isTeamOp);
  if (k === 'tra') return alive(s).filter(x => x.id != o.id && x.gore != null && x.gore < 2);
  if (k === 'ince') {
    const r = frOrator(s);
    return alive(s).filter(x => x.id != o.id && isTeamOp(x) && !/^(conf|dca|mira)$/.test(x.tpl) && !(r && r.id == x.id));
  }
  if (k === 'med') return alive(s).filter(isTeamOp);
  if (k === 'lun' || k === 'spo') return foeSides(s, a.ctrl).flatMap(f => G.ops[f].filter(inKz));
  if (k === 'dkm') return dkOps(s).filter(x => x.mdTP !== G.tp);
  if (k === 'sig') return dkOps(s).filter(x => x.id != o.id);
  return hookL('uaT', a, o, k);
}
/* Obsessive Bloodlust: it is a Charge action, so not with a Conceal order */
const obCan = (a, o) => o.tpl === 'asp' && o.order !== 'C' && !a.cr && a.acts.length && sameAct(a.acts[a.acts.length - 1][0], 'fgt') && (g().obTP || {})[a.s] !== g().tp;
function abActHtml(a, o) {
  const t = tplOf(a.s, o);
  let h = heroHtml(a.s);
  const s = a.s,
    G = g();
  const B = [];
  /* right after a Fight action, if no enemy operative is within control range any more */
  if (obCan(a, o))
    B.push(`<button data-a="f:ob">Obsessive Bloodlust: free Charge (max. 2")</button>`);
  if (B.length) h += `<div class="row" style="margin:0 0 8px">${B.join('')}</div>`;
  if (t && t.ab && t.ab.length)
    h += `<details class="sm" style="margin-bottom:8px"><summary>Abilities: ${t.ab.map(x => esc(x[0])).join(', ')}</summary><ul class="rl">${t.ab.map(x => `<li><b>${esc(x[0])}:</b> ${esc(x[1])}</li>`).join('')}</ul></details>`;
  return h;
}
/* abilities of enemy operatives that act on the active one, whoever it is: also NPOs and Nemeses */
function foeActHtml(a, o) {
  return foeSides(a.s, a.ctrl)
    .filter(s => isT(s, 'sanctifiers'))
    .map(s => {
      const has = k => alive(s).find(x => x.tpl === k),
        cf = has('conf');
      return (
        (cf && !tokUsed(cf, 'decl') ? `<div class="row nwr" style="margin:0 0 8px"><button data-a="f:cd" data-s="${s}">Roll Commanding Declamation (${esc(pname(s))})</button>${nib('Commanding Declamation', s)}</div>` : '') +
        (has('drill') && !o.nem && frApl(a, o) > o.apl ? '<p class="hint"><b>Null Skull:</b> within 4" of the Drill Abbot its APL cannot be added to.</p>' : '')
      );
    })
    .join('');
}
function abOptHtml(w) {
  const d = D(),
    shoot = d.mode === 'shoot',
    o = dOp(w),
    s = w ? d.ds : d.as,
    O = dOpt(w);
  if (noFac(w) || (!o && !isT(s, 'sanctifiers'))) return '';
  const it = [];
  /* the guided attack asks for it when the damage is known (ABRX in ui/activation) */
  if (o && IHN[o.tpl] && !o.ihU && !atkNow())
    it.push([
      'ih',
      IHN[o.tpl] + ': ignore the damage of one Normal Dmg attack dice (once per battle)',
    ]);
  if (o && o.tpl === 'miss') it.push(['stw', 'More than 6" from other friendly operatives (Spread the Word of the God-Emperor): Severe']);
  if (o && o.tpl === 'st' && !shoot) it.push(['rts', 'Rooftop Stalker: dropped from Vantage terrain (2"+ high) this activation, or the enemy operative is on it (Relentless)']);
  if (w && shoot && isT(s, 'sanctifiers') && alive(s).some(x => x.tpl === 'salv'))
    it.push(['cvf', `Conversion Field: shooter more than 6" away${o && o.tpl === 'salv' ? '' : ', target within 6" of the Salvationist'} (Save improved by 1)`]);
  if (isT(s, 'sanctifiers') && alive(s).some(x => x.tpl === 'drill') && (w ? d.cond.injD : d.cond.injA))
    it.push(['sch', 'Within 6" of the Drill Abbot: ignore injury']);
  let h = it.length
    ? `<div class="row" style="margin-top:6px">${it.map(([k, l]) => `<label class="ckl"><input type="checkbox" data-df="opt.${w}.${k}" ${O[k] ? 'checked' : ''}> ${l}</label>`).join('')}</div>`
    : '';
  const n = [];
  if (o && o.tpl === 'sk') n.push('<b>Brutish:</b> Critical Dmg on it can be inflicted as Normal Dmg instead.');
  if (o && o.tpl === 'es' && w && shoot) n.push('<b>Camo Cloak:</b> Saturate is ignored, it has the Stealthy Chapter Tactic.');
  if (o && MIRK[o.tpl] && !o.mir) n.push(`<b>${MIRK[o.tpl][0]}:</b> the first time it would be incapacitated it stays with 1 wound.`);
  if (o && o.tpl === 'miss') n.push('<b>Holy Relic:</b> if equipped with a holy relic, it always benefits from the SERMON.');
  if (o && o.tpl === 'prea') n.push('<b>Defend the Faith:</b> while it controls an objective marker it benefits from the SERMON.');
  if (o && o.tpl === 'cher' && w && shoot && !atkFar())
    n.push('<b>Cherub:</b> with a Conceal order and in cover it cannot be selected as a valid target (except within 2").');
  if (o && o.tpl === 'dca' && !shoot) n.push('<b>Bladed Stance:</b> can resolve one of its successes before the normal order; that success must block.');
  if (o && o.tpl === 'dkbr' && !shoot) n.push('<b>Bruiser:</b> if incapacitated during the Fight action, it can strike with one of its unresolved successes before it is removed.');
  if (o && o.tpl === 'pers' && !shoot)
    n.push('<b>Fanatical Retribution:</b> if incapacitated during the Fight action, it can strike with one of its unresolved successes before it is removed.');
  if (n.length) h += `<p class="hint">${n.join(' ')}</p>`;
  return h;
}
/* Drag of the Impaler: the target is moved, then unblocked successes can be discarded (D().res.dc) */
const dragOn = () => (FRM ? !!fm(0, 'drag') : (dOp(0) || {}).tpl === 'imp' && D().mode === 'shoot' && /fleshskewer/i.test(D().aw.n || ''));
function dragHtml(X) {
  const n = X.thr[0] + X.thr[1],
    left = [X.best.remC, X.best.remN];
  if (!n || !dragOn()) return '';
  return `<p class="sm"><b>Drag:</b> you can move the target up to ${2 * n}" towards the Impaler, as close as possible. Then you can discard any of the successes that got through:</p><div class="row" style="margin-bottom:8px">${['critical', 'normal'].map((k, i) => (left[i] ? `<button data-a="d-dc" data-i="${i}">Discard 1 ${k}</button>` : '')).join('')}${left[0] + left[1] < n ? '<button data-a="d-dc">Discard none</button>' : ''}</div>`;
}
/* the ability that ignores one Normal Dmg attack dice, by its operative */
const abIh = side => fmN(side, 'ih') || IHN[(dOp(side) || {}).tpl] || 'Iron Halo';
/* operatives that survive once per battle with 1 wound: [name of the rule, what else it does] */
const MIRK = { mira: ['Miracle', ' and can perform a free Dash or Fall Back (max. 3")'], wfpl: ['Grizzled Veteran', ''], hyth: ['Outright Conviction', ''] };
/* operatives that ignore one normal success in a fight once per Turning Point: [name, token that notes it] */
const BRUS = { dkbr: ['Bruiser', 'bruis'], bbag: ['Devoted', 'bbdev'] };
const bruName = i => (BRUS[(dOp(i) || {}).tpl] || ['Bruiser'])[0];
/* x = the result of the shot (resolveShot) or the fight (D().res.f) that inflicts the damage, nothing for other damage */
function abMir(o, nw, x) {
  if (nw > 0) return nw;
  const h = hook1('dead', o, nw, x);
  if (h) return h[0];
  if (MIRK[o.tpl] && !o.mir) {
    o.mir = 1;
    if (g().act) g().act.mirA = 1;
    log(`${o.name}: ${MIRK[o.tpl][0]}, stays in play with 1 wound${MIRK[o.tpl][1]}`);
    return 1;
  }
  return 0;
}
function abPend(k, s, n, txt, x) {
  const G = g();
  G.pend = G.pend || [];
  G.pend.push(Object.assign({ k, s, n, txt, id: uid() }, x));
}
function abPendHtml() {
  const G = g();
  if (!G || !G.pend || !G.pend.length) return '';
  /* one question at a time */
  const i = 0,
    p = G.pend[0],
    box = h => `<div class="box" style="border-color:${col(p.s)}">${h}</div>`,
    no = l => `<button data-a="f:pendx" data-i="${i}">${l}</button>`;
  if (p.k === 'carry') return box(`<p class="sm">${esc(p.txt)}</p><div class="row"><button class="pri" data-a="f:pendx" data-i="${i}">Marker placed</button></div>`);
  if (p.k === 'harm') return box(harmHtml(p, i));
  if (p.k === 'last') return box(lastAsk(p, i));
  if (p.k === 'tm') return box(hook1('pend', p, i));
  if (p.k === 'dkm') {
    const use = `<button class="pri" data-a="f:pend" data-i="${i}">Use ${esc(p.n)}${p.d3 ? ', roll D3' : ''}</button>`;
    return box(`<h3 style="color:${col(p.s)}">${esc(pname(p.s))}: use ${esc(p.n)}?${nib(p.n, p.s)}</h3><p class="sm">${esc(p.txt)}</p>${p.d3 ? `<div class="d3b">${use}<span class="sm mut">or real dice:</span>${[1, 2, 3].map(n => `<button class="mini" data-a="f:pend" data-i="${i}" data-v="${n}">${n}</button>`).join('')}</div><div class="row">${no('No')}</div>` : `<div class="row">${use}${no('No')}</div>`}`);
  }
  if (p.k === 'op' || p.k === 'opr') return box(opPendHtml(p));
  if (p.k === 'ploy') {
    const x = S.cfg.p[p.s].ploys.find(y => y.n === p.n);
    return box(
      `<h3 style="color:${col(p.s)}">${esc(pname(p.s))}: use ${esc(p.n)}?${ib('p|' + p.s + '|' + p.n, p.n + ' reveal')}</h3><p class="sm">${esc(p.txt)} ${esc((plx(p.s, p.n) || {}).k || '')}</p><div class="row"><button class="pri" data-a="ploy" data-s="${p.s}" data-id="${esc(x.id)}">Use for ${ployC(p.s, x)}CP</button>${no('Pass')}</div>`,
    );
  }
  const b =
    p.k === 'ith'
      ? alive(p.s)
          .filter(x => x.gore != null && x.gore < 2)
          .map(x => `<button data-a="f:pend" data-i="${i}" data-id="${x.id}">${esc(x.name)}: Tank +1</button>`)
          .join('')
      : `<button class="pri" data-a="f:pend" data-i="${i}">Apply</button>`;
  return box(`<p class="sm" style="margin:0 0 6px">${esc(p.txt)}</p><div class="row">${b}${no('Dismiss')}</div>`);
}
/* after damage was applied in the dice section */
function abAfter(att, def, as, ds, wa, dmg, crit) {
  if (!def) return;
  const wasP = def._pois;
  delete def._pois;
  const G = g();

  if (wasP && dmg > 0) {
    const fs = foeSides(ds).find(x => isT(x, 'plague-marines')),
      ch = fs != null && alive(fs).find(x => x.tpl === 'champ');
    if (ch)
      abPend(
        'gfb',
        fs,
        dmg,
        'Grandfather’s Blessing: ' +
          def.name +
          ' (with a Poison token) loses ' +
          dmg +
          ' wounds. If ' +
          ch.name +
          ' is within 7", it regains up to ' +
          Math.min(dmg, 3) +
          ' lost wounds (max. 3 per turning point).',
      );
  }
  if (!att) return;
  if (def.inc && att.tpl === 'sk' && /chainaxe/i.test(wa.n || '') && !tokUsed(att, 'skull')) {
    tokUse(att, 'skull');
    G.cp[as]++;
    log(att.name + ': Claim Skull, +1CP');
  }
  if (att.tpl === 'bt' && dmg > 0 && /ritual blade/i.test(wa.n || '') && att.gore != null && att.gore < 2) {
    att.gore++;
    log(att.name + ': Ritual, Gore Tank increases');
  }
  if (att.tpl === 'inc' && def.inc && D().mode === 'shoot')
    abPend(
      'ith',
      as,
      0,
      'Incite the Hunt: ' +
        att.name +
        ' incapacitated ' +
        def.name +
        ' from more than 2" away? Then increase the Gore Tank of one friendly Goremonger within 8" of that operative.',
    );
  if (att.tpl === 'inc' && dmg > 0 && !def.inc && /dual autopistols/i.test(wa.n || '')) {
    def.tok = def.tok || {};
    if (!def.tok.bleed) {
      def.tok.bleed = 1;
      log(def.name + ' gains a Bleeding token');
    }
  }
  if (att.gf && /fleshskewer/i.test(wa.n || '')) delete att.gf;
}
function onFrClick(k, t) {
  const G = g();
  if (!G) return false;
  const s = +t.dataset.s;
  const ao = () => G.act && G.ops[G.act.s].find(x => x.id == G.act.id);
  const fo = (ss, id) => G.ops[ss].find(x => x.id == id);
  switch (k) {
    case 'ape': {
      const o = fo(s, t.dataset.id),
        e = t.dataset.k;
      if (!o) return false;
      push();
      if (o.ape && o.ape[e]) {
        delete o.ape[e];
        if (!Object.keys(o.ape).length) delete o.ape;
        log(o.name + ': APL −1 (' + APE[e][0] + ') removed');
      } else {
        apeAdd(o, e);
        if (ao() === o) o.ape[e].a = G.act.acts.length ? 0 : 1;
      }
      if (/^fx\|/.test(INFO_CUR || '')) showInfo(INFO_CUR, true);
      return true;
    }
    case 'ora': {
      push();
      G.orator = G.orator || {};
      if (G.orator[s] == t.dataset.id && G.oraTP === G.tp) {
        G.orator[s] = null;
        gbBack(s);
        log(pname(s) + ': ORATOR selection taken back');
        return true;
      }
      G.orator[s] = t.dataset.id;
      const o = fo(s, t.dataset.id);
      log(pname(s) + ': ORATOR is ' + (o ? o.name : ''));
      G.oraTP = G.tp;
      gbUsed(s);
      return true;
    }
    case 'kf': {
      const a = G.act,
        o = ao();
      if (!o || o.gore || a.kf || a.ca) return false;
      push();
      a.kf = 1;
      o.gore = 1;
      log(o.name + ': Khorne’s Favour, Gore Tank increases');
      return true;
    }
    case 'bleed': {
      const o = ao(),
        e = G.ops.flat().find(x => x.id == t.dataset.id);
      if (!o || !e || o.gore >= 2) return false;
      push();
      e.tok.bleed = 0;
      o.gore++;
      log(o.name + ': Bleeding token of ' + e.name + ' used, Gore Tank increases');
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
      if (kk === 'rej') d3Add(a, { k: 'rej', lab: 'Rejuvenate: regain D3+1 lost wounds' }); else if (kk === 'man') {
        o.mania = 1;
        m += ': +1 APL';
      } else if (kk === 'fur') {
        a.fury = 1;
        m += ': second Fight action free';
      } else if (kk === 'rak') harmAsk('rake', a.s, o);
      else if (kk === 'sur') m += ': +1" Move';
      else if (kk === 'rag') {
        a.rage = 1;
        m += ': +1 Atk in the next Fight action';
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
      a.blzM = 'Blaze: D6 = ' + r + (r >= 3 ? ', token removed' : ', token stays');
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
      a.blzM = 'Blaze: −1 APL until the end of the activation, token removed';
      log(o.name + ': ' + a.blzM);
      return true;
    }
    case 'ua': {
      const a = G.act,
        o = ao(),
        kk = t.dataset.k;
      if (o && EQACT[kk]) return eaDo(a, o, kk);
      if (!o || uaWhy(a, o, kk)) return false;
      const n = (uaOf(a.s, o).find(x => x[0] === kk) || [0, kk])[1];
      push();
      actAdd(kk === 'fla' ? 'fgt' : 'ua:' + kk, apOf(a, uaCost(a, kk)), n);
      a.uaPick = null;
      log(o.name + ': ' + n);
      if (kk === 'opt') {
        o.optics = 1;
        a.uaM = 'Optics active until its next activation';
      } else if (kk === 'bur') rvBurrow(a, o);
      else if (kk === 'dds') {
        o.dds = 1;
        a.uaM = 'Venom bolt: Lethal 5+, +1 Atk, no Range limit';
      } else if (kk === 'fla') harmAsk('flail', a.s, o);
      else if (kk === 'gfu') {
        o.gore--;
        o.gf = 1;
        a.uaM = 'Gore Tank decreases, fleshskewer has Severe';
      } else if (kk === 'tas') {
        o.order = o.order === 'E' ? 'C' : 'E';
        a.uaM = 'Order changed: ' + (o.order === 'E' ? 'Engage' : 'Conceal');
      } else if (kk === 'das') {
        a.uaM = 'The free Dash can be before or after the shot';
        atkStart('sht', 'Dual autopistols (focused)');
      } else if (!hook1('ua', a, o, kk)) a.uaPick = kk;
      return true;
    }
    case 'tg': {
      const a = G.act,
        o = ao(),
        kk = a && a.uaPick,
        x = fo(s, t.dataset.id);
      if (a && a.tst) return onTst(k, t, a);
      if (!o || !kk || !x) return false;
      push();
      a.uaPick = null;
      let m = '';
      if (kk === 'vir') {
        x.tok = x.tok || {};
        x.tok.poison = 1;
        m = 'Virulent Poison: ' + x.name + ' gains a Poison token';
      } else if (kk === 'mia') {
        if (x.tok && x.tok.poison) {
          x._pois = 1;
          const w0 = x.w;
          x.w = abMir(x, x.w - 3);
          if (!x.w) x.inc = true;
          m = x.name + ' already has Poison and takes 3 damage';
          abAfter(o, x, a.s, s, { n: '' }, w0 - x.w, 0);
        } else {
          x.tok = x.tok || {};
          x.tok.poison = 1;
          m = x.name + ' gains a Poison token';
        }
      } else if (kk === 'vit') {
        const r1 = d6(),
          r2 = d6(),
          hl = r1 + r2 === 7 ? 7 : Math.max(r1, r2),
          w0 = x.w;
        x.w = Math.min(x.mw, x.w + hl);
        o.pvTP = G.tp;
        m = `2D6 = ${r1} + ${r2}: ${x.name} regains ${x.w - w0} lost wounds`;
      } else if (kk === 'tra') {
        o.gore--;
        x.gore++;
        m = x.name + ': Gore Tank increases, ' + o.name + ': Gore Tank decreases';
      } else if (kk === 'ince') {
        x.incv = 1;
        m = x.name + ': +1 APL until the end of its next activation';
      } else if (kk === 'sig') {
        x.incv = 1;
        x.incvN = 'Signal';
        m = x.name + ': Signal, +1 APL until the end of its next activation';
      } else if (kk === 'spo') {
        harmTok(s, x, 'spot');
        m = 'Spot: ' + x.name;
      } else if (kk === 'lun') {
        d3Add(a, { k: 'lun', s, id: x.id, lab: 'Toxic Lunge: ' + x.name + ' suffers D3+2 damage' });
        m = 'Toxic Lunge against ' + x.name;
      } else if (kk === 'med' || kk === 'dkm') {
        d3Add(a, { k: 'med', n: 2, s: a.s, id: x.id, lab: 'Medikit: ' + x.name + ' regains 2D3 lost wounds' });
        m = 'Medikit on ' + x.name;
      } else m = hook1('tg', a, o, kk, x);
      a.uaM = m;
      log(m);
      return true;
    }
    case 'tst':
    case 'tsv':
    case 'tsb':
    case 'tsx':
      return !!G.act && onTst(k, t, G.act);
    case 'ob': {
      const o = ao();
      if (!o || !obCan(G.act, o)) return false;
      push();
      (G.obTP = G.obTP || {})[G.act.s] = G.tp;
      G.act.obl = G.act.acts.length;
      G.act.cr = 1; // a Charge ends within control range
      posMove(o);
      G.act.abM = 'Obsessive Bloodlust: free Charge, max. 2". It does not count as its Charge, Dash or Reposition of this activation.';
      log(o.name + ': ' + G.act.abM);
      return true;
    }
    case 'cd': {
      const o = ao();
      if (!o) return false;
      push();
      /* a Nemesis uses its Control stat where dice are compared with the APL */
      const r = d6(),
        ap = o.nem ? o.nem.ctl : frApl(G.act, o);
      const ok = r > ap;
      G.act.abM = `Commanding Declamation: D6 = ${r} ${ok ? '>' : '≤'} ${o.nem ? 'Control' : 'APL'} ${ap}: ${
        ok ? `it cannot perform that action, the AP are spent${G.act.int ? ' and it is removed' : G.act.ca ? ' and the counteraction ends' : ''}. Used up for this battle.` : 'no effect'
      }`;
      const cf = alive(s).find(x => x.tpl === 'conf');
      if (ok && cf) tokUse(cf, 'decl');
      G.act.dcl = ok ? 1 : 0;
      log(G.act.abM);
      return true;
    }
    case 'stp': {
      const a = G.act,
        o = ao(),
        x = o && a.dcl && stopList(a, o).find(y => stopKey(y) === t.dataset.k);
      if (!x) return false;
      push();
      a.dcl = 0;
      actAdd('no:' + stopKey(x), x.c, x.n + ' (stopped)');
      a.abM = `Commanding Declamation: ${x.n} is not performed${a.int ? '' : `, ${x.c}AP are spent`}.`;
      log(o.name + ': ' + a.abM);
      if (a.ca) actEnd();
      return true;
    }
    case 'pend': {
      const p = (G.pend || [])[+t.dataset.i];
      if (!p) return false;
      push();
      if (p.k === 'harm') {
        harmTap(p, +t.dataset.i, s, t.dataset.id);
        return true;
      }
      G.pend.splice(+t.dataset.i, 1);
      if (p.k === 'gfb') {
        const ch = alive(p.s).find(x => x.tpl === 'champ');
        if (ch) {
          G.gfb = G.gfb || {};
          const u = G.gfb.tp === G.tp ? G.gfb.n : 0;
          const hl = Math.min(p.n, 3 - u, ch.mw - ch.w);
          ch.w += Math.max(0, hl);
          G.gfb = { tp: G.tp, n: u + Math.max(0, hl) };
          log(ch.name + ': Grandfather’s Blessing, ' + Math.max(0, hl) + ' wounds regained');
        }
      } else if (p.k === 'ith') {
        const x = fo(p.s, t.dataset.id);
        if (x && x.gore < 2) {
          x.gore++;
          log(x.name + ': Incite the Hunt, Gore Tank increases');
        }
      } else if (p.k === 'last') lastStart(p);
      else if (p.k === 'dkm') medDo(p, t.dataset.v);
      else if (p.k === 'tm') hook1('pendDo', p, t);
      return true;
    }
    case 'pendx': {
      push();
      {
        const p = (G.pend || []).splice(+t.dataset.i, 1)[0];
        if (p && p.k === 'carry') tokCarry(p.s, fo(p.s, p.n), 0);
        if (p && p.k === 'harm') harmOff(p);
        if (p && p.k === 'tm') tmRun('pendNo', p);
        /* no Medic!: now the other questions about its loss follow */
        if (p && p.k === 'dkm') {
          const x = fo(p.s, p.op);
          x.mdNo = 1;
          x.iq = 0;
        }
      }
      return true;
    }
    case 'pendb':
      push();
      G.pend[+t.dataset.i].c = null;
      return true;
    case 'mine':
      if (!mineOn(s)) return false;
      push();
      mineAsk(s, t.dataset.id);
      return true;
  }
  return tmClick(k, t);
}
const fanName = s => rName(s, 'fan') || rName(s, 'fan6') || (abO(s, 'dkbr') ? 'Bruiser' : 'Fanatical Retribution');
function abFanat(F, W, un) {
  if (F.fanatUsed) return null;
  for (const s of [0, 1]) {
    if (fGone(F, W, s) && un(s) && !fGone(F, W, 1 - s) && !hook1('fdead', F, s) && (abO(s, 'pers') || abO(s, 'dkbr') || rName(s, 'fan'))) return s;
    /* Cult Devotion: a D6 decides; with a normal success only a normal one can strike */
    if (fGone(F, W, s) && un(s) && !fGone(F, W, 1 - s) && !hook1('fdead', F, s) && rName(s, 'fan6')) {
      const r = d6(),
        k = cls(r, effHit(s).h, rl(s ? D().dw : D().aw, 'leth'));
      if (k === 'n') F.tok[s].forEach(t => t.k === 'c' && (t.u = 1));
      const ok = k !== 'f' && un(s) > 0;
      F.log.push(`${rName(s, 'fan6')}: ${fNames()[s]} rolls a ${r}, ${ok ? 'one more strike' + (k === 'n' ? ' with a normal success' : '') : 'no effect'}.`);
      if (ok) return s;
      F.fanatUsed = 1;
      return null;
    }
  }
  return null;
}
/* the rule that lets this side block with one success before the normal order: its name, or '' */
const bsName = side => rName(side, 'bs') || (abO(side, 'dca') ? 'Bladed Stance' : nemHas(dOp(side), 'duellist') ? 'Duellist' : '');
function abFightHint(F, s) {
  let h = hookS('fight', F, s);
  if (F.fanat === s)
    h +=
      `<p class="hint"><b>${fanName(s)}:</b> before it's removed, it strikes with one of its unresolved successes.</p>`;
  if (F.bs === s) h += `<p class="hint"><b>${bsName(s)}:</b> use this success to block.</p>`;
  /* before the normal order begins, and only if there is something to block */
  const B = F.go || F.bs != null ? [] : [0, 1].filter(i => bsName(i) && !(F.bsd || []).includes(i) && F.tok[i].some(t => !t.u && fBlocks(F, i, t).length));
  if (B.length)
    h += `${B.map(i => `<div class="row nwr" style="margin:4px 0"><button data-a="d-bs" data-s="${i}">${bsName(i)}: ${esc(fNames()[i])} blocks before the normal order</button>${nib(bsName(i), i ? D().ds : D().as)}</div>`).join('')}`;
  return h;
}
function abEndAct(o) {
  if (o && o.incvA) {
    delete o.incv;
    delete o.incvN;
    delete o.incvA;
  }
  /* APL −1 that was there when the activation started ends now */
  if (o && o.ape) {
    Object.keys(o.ape).forEach(k => o.ape[k].a && delete o.ape[k]);
    if (!Object.keys(o.ape).length) delete o.ape;
  }
}

const WRX = { Balanced: 'Balanced: you can re-roll one attack dice.' };
const GENX = {
  crit: [
    'Crit Op',
    'The mission shared by both players. It determines how objective markers are scored and which mission actions exist. No more than 6VP can be scored from one op.',
  ],
  tac: [
    'Tac Op',
    "Each player selects a Tac Op in secret from their team's archetypes. It stays hidden until the reveal condition on its card is met. No more than 6VP can be scored from one op.",
  ],
  kill: [
    'Kill Op',
    "You start without a kill grade. As enemy operatives are incapacitated, your kill grade goes up until it reaches 5. How many must be incapacitated for each grade depends on the starting number of enemy operatives: see the table. Whenever you move to a new kill grade, you score 1VP. At the end of the battle, if your kill grade is higher than your opponent's, you score 1VP. No more than 6VP can be scored from one op.",
  ],
  prim: [
    'Primary Op',
    'Mandatory gambit in the first Turning Point: each player selects Crit Op, Kill Op or Tac Op as their Primary Op in secret. At the end of the battle both reveal simultaneously and additionally score half the VP they scored from that op, rounding up.',
  ],
  cr: [
    'Command Re-roll',
    'Firefight Ploy from the Core Rules for 1CP, available to every team. Use it after rolling your attack or defence dice: re-roll one of those dice. It is the only ploy you can use more than once per Turning Point. A dice can never be re-rolled more than once, and the new result counts even if it is worse.',
  ],
};
const ib = (k, lab) => {
  const t = esc(lab || 'Explain rule');
  return `<button type="button" class="ib" data-a="info" data-k="${esc(k)}" aria-label="${t}" title="${t}">i</button>`;
};
const opKey = n => 'o|' + (pve() ? 'joint' : S.cfg.pack) + '|' + n;
/* the last line of an info box about a kill team */
const srcLinks = team => srcLine(team || '');
function chText(pl, v, d) {
  if (pl === 'Combat Doctrine' && CDX[v]) return CDX[v] + ' ' + WRX.Balanced;
  if (pl === 'Adaptive Tactics' && CTX[v]) return CTX[v];
  return d || '';
}
/* s = player, or -1 with a team key: the ploy as written, without the state of a game */
function ployInfo(s, n, team) {
  const p = team ? { team } : S.cfg.p[s] || {};
  const X = team ? (PLOYX[team] || {})[n] : plx(s, n);
  const x = (p.ploys || []).find(y => y.n === n) || {};
  const td = TD[p.team];
  const tp = x.t || (td && (td.ploys.find(y => y[0] === n) || [])[1]) || 'S';
  const ul = a => `<ul class="rl">${a.map(z => `<li>${esc(z)}</li>`).join('')}</ul>`;
  let h = '';
  if (X) {
    if (X.w) h += `<p><b>When:</b> ${esc(X.w)}</p>`;
    h += `<p class="ih">Effect</p>${ul(X.e)}`;
    if (X.ch)
      h += `<p class="ih">${n === 'Combat Doctrine' ? 'Doctrines' : n === 'Adaptive Tactics' ? 'Chapter Tactics' : 'Selection'}</p><dl class="idl">${X.ch.map(([v, d]) => `<dt>${esc(v)}</dt><dd>${esc(chText(n, v, d))}</dd>`).join('')}</dl>`;
    if (X.x && !(n === 'Adaptive Tactics')) h += `<p class="hint">${esc(X.x)}</p>`;
    if (X.dn) h += `<p><b>When rolling:</b> ${esc(X.dn)}</p>`;
    if (X.dnc) {
      const c = team ? '' : pch(s, n);
      h += `<p class="ih">When rolling</p><dl class="idl">${Object.entries(X.dnc)
        .filter(([v]) => !c || v === c)
        .map(([v, l]) => `<dt>${esc(v)}</dt><dd>${esc(l[1])}</dd>`)
        .join('')}</dl>`;
    }
    h += `<p class="hint">${tp === 'F' ? 'Use once per Turning Point.' : 'Duration: ' + esc(X.du || 'until the end of the Turning Point.')}${X.no1 ? ' Cannot be used in the first Turning Point.' : ''}</p>`;
  } else
    h += `<p>${esc(x.d || (td && (td.ploys.find(y => y[0] === n) || [])[2]) || "No detailed rules are stored for this team. You'll find the text on your ploy card.")}</p>`;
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
  if (tc) h += `<p><b>Reveal:</b> ${esc((X && X.rev) || tc[2])}</p>`;
  if (X) {
    if (X.add) h += `<p class="ih">Additional rules</p>${ul(X.add)}`;
    if (X.act)
      h +=
        `<p class="ih">Mission action${X.act.length > 1 ? 's' : ''}</p>` +
        X.act
          .map(
            ([an, ap, ef, re]) =>
              `<div class="iact"><p><b>${esc(an)}</b> <span class="chip">${esc(ap)}</span></p><p>${esc(ef)}</p>${re ? `<p class="hint">${esc(re)}</p>` : ''}</div>`,
          )
          .join('');
    h += `<p class="ih">Victory points</p>${ul(X.vp)}`;
    if (X.n) h += `<p class="hint">${esc(X.n)}</p>`;
  } else {
    h += c ? `<p>${esc(c[1])}</p>` : `<p><b>Victory points:</b> ${esc(tc[3])}</p>`;
  }
  h += `<p class="hint">Each player scores no more than 6VP from one op.</p>${srcLine(pk)}`;
  return { t: n, s: c ? `Crit Op · ${esc(P.n)}` : `Tac Op · ${esc(tc[0])} · ${esc(P.n)}`, h };
}

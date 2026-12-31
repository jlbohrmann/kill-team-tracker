/* teams/wrecka-krew: Wrecka Krew: datacards, ploys, equipment; Wrecka points, Tanked Up, Demolition marker, Detonate, Pulsa marker, Bomb Squigs */
const WKBK = ['wkbn', 'wkde', 'wkfi', 'wkkr'],
  WKBOOM = orkBoom(s => isWk(s), 'wrecka-krew', { wksq: { w: 'Explosives', n: 'Boom!' } }),
  WKDEMO = 'Tankhammer (detonate)';
addTeam('wrecka-krew', {
  brief: 1,
  data: {
    arch: ['Security', 'Seek & Destroy'],
    about: 'Orks who love explosions: rokkits with Blast and heavy hammers. Every 6 gives Wrecka points that turn fails into successes.',
    size: 8,
    sel: '1 Boss Nob, 2 Bomb Squigs and 5 others: any number of Breaka Boy Fighters and Tankbusta Gunners, Demolisha, Krusha and Rokkiteer once each.',
    ops: [
      {
        k: 'wkbn', n: 'Wrecka Boss Nob', apl: 2, mv: 6, sv: 4, w: 14, base: 40, lead: 1, must: 1, lo: [[['Rokkit pistol'], ['Smash hammer']], [['Two rokkit pistols'], ['Choppa']]], wp: [['Rokkit pistol', 'R', 6, 5, 4, 5, 'Range 8", Blast 1"'], ['Two rokkit pistols (focused)', 'R', 6, 4, 4, 5, 'Range 8", Blast 1", Ceaseless'], ['Two rokkit pistols (salvo)', 'R', 6, 5, 4, 5, 'Range 8", Blast 1", Salvo'], ['Choppa', 'M', 4, 3, 4, 5, ''], ['Smash hammer', 'M', 4, 3, 5, 6, 'Brutal']],
        ab: [['Wrecka Boss', 'Whenever it performs a Shoot or Fight action (not with Guard), you gain 1 Wrecka point.']],
      },
      { k: 'wksq', n: 'Wrecka Bomb Squig', apl: 2, mv: 6, sv: 5, w: 5, base: 25, must: 1, multi: 2, solo: 1, noKill: 1, wp: [['Explosives', 'R', 6, 4, 4, 5, 'Blast 1", Limited 1, Explosive'], ['Bite', 'M', 3, 4, 4, 5, '']], ab: ORK_SQUIG.ab },
      {
        k: 'wkde', n: 'Breaka Boy Demolisha', apl: 2, mv: 6, sv: 4, w: 12, base: 32, wp: [['Tankhammer (bash)', 'M', 4, 3, 4, 5, ''], ['Tankhammer (detonate)', 'M', 4, 3, 0, 0, 'Lethal 5+, Limited 1, Detonate']],
        ab: [
          ['Reckless Temperament', 'Each attack dice with a Normal Dmg of 4 or more inflicts 1 less damage on it. With an Engage order this also counts for a Critical Dmg of 4 or more.'],
          ['Detonate', 'The first time this profile would inflict damage: that enemy operative and each other operative within its control range suffer D6+6 damage with a normal success, 2D6+6 with a critical one. Nothing can reduce it. The action ends, and you gain 1 Wrecka point and 1 more for each operative incapacitated in this action.'],
        ],
      },
      {
        k: 'wkfi', n: 'Breaka Boy Fighter', apl: 2, mv: 6, sv: 4, w: 12, base: 32, multi: 1, wp: [['Smash hammer', 'M', 4, 3, 5, 6, 'Brutal']],
        ab: [['Break Stuff (1AP)', 'Select a terrain feature within its control range. Equipment is removed. Otherwise place a Breach marker as close as possible to it: within 1" of the marker, parts of that terrain feature that are no more than 1" thick are Accessible. Not within enemy control range.']],
      },
      {
        k: 'wkkr', n: 'Breaka Boy Krusha', apl: 2, mv: 6, sv: 4, w: 12, base: 32, wp: [['Knucklebustas', 'M', 4, 3, 5, 6, 'Brutal, Shock, Smash']],
        ab: [
          ['Smash', 'With each strike you can move the enemy operative up to 1" in a straight line, further away from the Krusha. The Krusha then moves up to 1" in a straight line and must end within its control range. Only if both are possible.'],
          ['Armoured Up', 'When it is shot at, fights or retaliates, only results of 6 are critical successes for the enemy.'],
        ],
      },
      {
        k: 'wkgu', n: 'Tankbusta Gunner', apl: 2, mv: 6, sv: 4, w: 12, base: 32, multi: 1, lo: [[['’Eavy rokkit launcha', 'Rokkit launcha']]], wp: [['’Eavy rokkit launcha', 'R', 6, 4, 4, 5, 'Blast 1", Heavy (Dash only)'], ['Rokkit launcha', 'R', 6, 5, 4, 5, 'Blast 1"'], ['Fists', 'M', 3, 3, 3, 4, '']],
        ab: [['Kompetitive Streak', 'Once per Shoot action: if it shoots an enemy operative that another of your operatives has already shot in this Turning Point, you gain 1 Wrecka point. Secondary targets count, too.']],
      },
      {
        k: 'wkro', n: 'Tankbusta Rokkiteer', apl: 2, mv: 6, sv: 4, w: 12, base: 32, lo: [[['Pulsa rokkit', 'Rokkit rack']]], wp: [['Pulsa rokkit', 'R', 6, 5, 0, 0, 'Heavy (Reposition only), Limited 1, Pulsa'], ['Rokkit launcha', 'R', 6, 5, 4, 5, 'Blast 1"'], ['Rokkit rack', 'R', 6, 5, 4, 5, 'Blast 2", Heavy (Reposition only), Limited 1, Relentless'], ['Fists', 'M', 3, 3, 3, 4, '']],
        ab: [
          ['Pulsa Rokkit', 'Counts as a Shoot action, but needs no target: place the Pulsa marker visible to it, or on Vantage terrain of a visible terrain feature. The marker has 1 point, and 1 more for each success of the attack dice (no more than 3). Each operative wholly within as many inches of it suffers D3 damage.'],
          ['Shokkwave', 'Operatives within as many inches of the Pulsa marker as it has points have −2" Move, and the Hit stat of their weapons is 1 worse, also in addition to being injured. In each Ready step it loses 1 point, without points it is removed.'],
        ],
      },
    ],
    fac: [
      ['Wrecka Rampage', 'Whenever one of your operatives shoots, fights or retaliates, each attack dice with a 6 gives you 1 Wrecka point, up to 6 in total. In the same step up to 2 points can be spent (not for a Bomb Squig): each one turns a fail into a normal success. If you began the action with 6 points, you can only spend.'],
      ['Tanked Up', 'The first time one of your operatives with an Engage order (no Bomb Squig) performs Charge, Shoot or Fight in an activation or counteraction, except with Guard: +1 APL until the start of its next activation.'],
    ],
    ploys: [
      ORK_PLOYS.waaagh,
      ['Destruction', 'S', 'Ranged weapons of your operatives have Saturate.'],
      ['Tuff Gitz', 'S', 'When your operative with an Engage order is shot at, one defence dice can be re-rolled.'],
      ['Amped Up', 'S', 'Each of your operatives with an Engage order regains up to D3+1 lost wounds, each with its own dice.'],
      ORK_PLOYS.scratch('not a Bomb Squig'),
      ['Proppa Scrap', 'F', 'It can perform two Fight actions in this activation.', 'In the activation of a Breaka Boy or the Boss Nob.'],
      ['Demolition Job', 'F', 'Place a Demolition marker within control range of the target (with Blast: of the primary target). When your operatives (no Bomb Squig) shoot at, fight or retaliate against an operative within 3" of it, 1 Wrecka point can be spent for free. It is removed in the next Ready step.', 'After one of your operatives has performed Shoot or Fight.'],
      ['Kaboom!', 'F', 'In this action its Blast is 1" larger, and it has Severe against the primary target. The success from Severe gives no Wrecka point.', 'When one of your operatives shoots with a Blast weapon. Not together with Drill Rokkits.'],
    ],
    eq: [
      ['Drill Rokkits', 'Once per Turning Point, for one Shoot action with a rokkit launcha or ’eavy rokkit launcha: it loses Blast and has Piercing 1.'],
      ['Engine Oil', 'Once per Turning Point, when your operative is activated (no Bomb Squig): being injured does not change its stats and those of its weapons in this activation.'],
      ['Extra Armour', 'Your operatives except the Bomb Squigs have −1" Move and a Save stat 1 better. Not cumulative with a portable barricade.'],
      ['Glyphs', 'Select Waaagh! or Destruction together with this equipment. That ploy costs 0CP the first time, and later whenever you have Wrecka points.'],
    ],
  },
  tokens: [
    { k: 'wkpt', n: 'Wrecka points', t: 'Points of the whole kill team, no more than 6. Each one turns a fail into a normal success.', sym: 'atom', col: '#ffd34d', on: 'own', c: 'R', lv: ['0', '1', '2', '3', '4', '5', '6'], get: (s, o) => (teamTok(s, o) ? wkN(s) : 0) },
    ORK_SQUIG.tok('wk'),
    { k: 'wkth', wp: WKDEMO, n: 'Tankhammer', t: 'Limited 1: it has detonated and cannot detonate again in this battle.', sym: 'T', col: '#ff9a4d', on: 'own', op: ['wkde'], used: 1, c: 'W' },
    { k: 'wkrr', wp: 'Rokkit rack', n: 'Rokkit Rack', t: 'Limited 1: it cannot be used again in this battle.', sym: 'R', col: '#ff9a4d', on: 'own', op: ['wkro'], used: 1, c: 'W' },
    { k: 'wkpr', wp: 'Pulsa rokkit', n: 'Pulsa Rokkit', t: 'Limited 1: it cannot be used again in this battle.', sym: 'P', col: '#ff9a4d', on: 'own', op: ['wkro'], used: 1, c: 'W' },
    { k: 'wkeo', n: 'Engine Oil', t: 'Used in this Turning Point.', sym: 'drop', col: '#c9b37a', on: 'own', used: 1, c: 'E', get: (s, o) => (onceTP(s, 'wkeo') === g().tp ? teamTok(s, o) : 0) },
    { k: 'wkdr', n: 'Drill Rokkits', t: 'Used in this Turning Point.', sym: 'dig', col: '#9fd0ff', on: 'own', used: 1, c: 'E', get: (s, o) => (onceTP(s, 'wkdr') === g().tp ? teamTok(s, o) : 0) },
  ],
  markers: [
    { k: 'wkpm', n: 'Pulsa Marker', sh: 'Pulsa', t: 'Operatives within as many inches as it has points: −2" Move, Hit 1 worse. It loses 1 point in each Ready step.', sym: 'splash', col: '#7fe0ff', r: 3, ask: 1, h: 'visible to the Rokkiteer, or on Vantage terrain of a terrain feature visible to it', on: s => wkP(s) > 0, info: 'ta|wrecka-krew|wkro|1' },
    { k: 'wkdm', n: 'Demolition Marker', sh: 'Demolition', t: 'Against operatives within 3" of it 1 Wrecka point can be spent for free. Removed in the next Ready step.', sym: 'mine', col: '#ff7d5c', r: 3, ask: 1, h: 'within control range of the target', on: s => !!((g() || {}).wkD || [])[s] },
    ...[1, 2, 3].map(i => ({ k: 'wkb' + i, brk: 1, n: 'Breach Marker ' + i, sh: 'Breach ' + i, t: 'Within 1" of it, parts of the terrain feature that are no more than 1" thick are Accessible (outlined in orange on the map).', sym: 'chute', col: '#e3c27a', r: 1, ask: 1, h: 'within control range of the Fighter, as close as possible to the terrain feature', on: s => (((g() || {}).wkB || [])[s] || 0) >= i, info: 'ta|wrecka-krew|wkfi|0' })),
  ],
  MOM: {
    'Just a Scratch': orkScratch(['wksq']),
    'Proppa Scrap': { at: 'act', keep: 1, if: (a, o) => (a.ca || a.int ? NOCA : WKBK.includes(o.tpl) ? '' : 'Only for a Breaka Boy or the Boss Nob') },
    'Demolition Job': { at: 'after' },
    'Kaboom!': { at: 'target', by: 'a', m: 's', if: () => (g().act.atk.more ? 'Only at the primary target' : rVal(0, 'noblast') ? 'Not together with Drill Rokkits' : rl(D().aw, 'blast') ? '' : 'Only with a Blast weapon') },
  },
  XR: {
    Detonate: 'The first time it would inflict damage, the target and each other operative within its control range suffer D6+6 damage, 2D6+6 with a critical success. Then the action ends.',
    Smash: 'With each strike you can push the enemy operative up to 1" away and follow it, if you end within its control range.',
    Pulsa: 'No target: place the Pulsa marker. Use the button “Pulsa Rokkit” in the activation.',
  },
  UACT: { wkfi: [['wkbs', 'Break Stuff']], wkro: [['wkpu', 'Pulsa Rokkit']] },
  UAX: {
    wkbs: { do: (a, o) => (tmAskQ(a.s, 'wkbs', 'Break Stuff', { op: o.id }), '') },
    wkpu: {
      on: (s, o) => loHas(o).includes('Pulsa rokkit') || !loHas(o).length,
      why: (a, o) => ((o.lim || {})['Pulsa rokkit'] ? 'used up, Limited 1' : o.order === 'C' ? 'not with a Conceal order' : a.ca && a.acts.length ? 'only one action' : didAct(a, 'sht') ? 'it has already performed Shoot' : ['chg', 'fb', 'dash'].some(k => didAct(a, k)) ? 'Heavy (Reposition only)' : ''),
      do: (a, o) => {
        freeAct(a, 'sht', 'Pulsa Rokkit');
        o.lim = Object.assign({}, o.lim, { 'Pulsa rokkit': 1 });
        wkTank(a, o);
        tmAskQ(a.s, 'wkpu', 'Pulsa Rokkit', { op: o.id, hit: 5 + (isInj(o) && !(a.wkOil || hook1('injIgn', a.s, o)) ? 1 : 0) + (a.wkPu ? 1 : 0) });
        return 'counts as a Shoot action';
      },
    },
  },
  LASTACT: WKBOOM.last,
  HARM: {
    wkdt: {
      n: 'Detonate',
      i: 'ta|wrecka-krew|wkde|1',
      t: 'The target and each other operative within its control range suffer the damage, friendly ones too.',
      who: 'all',
      many: 1,
      d: 6,
      dn: p => (p.cr ? 2 : 1),
      p: 6,
      hit: (p, s, o, r) => {
        hurt(o, r + 6, 'Detonate');
        if (o.inc) wkAdd(p.s, 1);
        return `${r + 6} damage${o.inc ? ', incapacitated, 1 Wrecka point' : ''}`;
      },
    },
    wkpu: { n: 'Pulsa Rokkit', i: 'ta|wrecka-krew|wkro|0', t: 'Each operative wholly within as many inches of the Pulsa marker as it has points suffers D3 damage.', who: 'all', many: 1, d: 3, act: 1 },
  },
  FREEFX: {
    'Wrecka Rampage': { '1 point': [['s', 'a', { f2m: 1 }], ['f', 'ad', { f2m: 1 }]], '2 points': [['s', 'a', { f2m: 2 }], ['f', 'ad', { f2m: 2 }]] },
    Shokkwave: { 'On your operative': [['sf', 'ad', { hit: -1 }]], 'On the enemy': [['sf', 'ad', { fhit: 1 }]] },
  },
  rules: [
    ORK_RULES.waaagh,
    { n: 'Wrecka Rampage', m: 'sf', r: 'ad', if: c => (!c.shoot || !c.side) && wkF(c.side) > 0, fx: c => ({ f2m: wkF(c.side) }) },
    { n: 'Destruction', m: 's', r: 'a', ploy: 1, fx: { wr: { sat: 1 } } },
    { n: 'Tuff Gitz', m: 's', r: 'd', ploy: 1, if: c => !!c.o && c.o.order === 'E', fx: { rr: ['wktg', 'one'] } },
    { n: 'Kaboom!', m: 's', r: 'a', fp: 'atk', fx: () => (((g() || {}).act || {}).atk || {}).more ? { blast1: 1 } : { blast1: 1, wr: { sev: 1 } } },
    { n: 'Drill Rokkits', k: 'wkdr', m: 's', r: 'a', eq: 1, per: 'tp', wp: 'rokkit launcha$', if: () => !dFx(rFpKey(0, 'Kaboom!')), ask: 'use it: the weapon loses Blast and has Piercing 1 (once per Turning Point)', fx: { noblast: 1, wr: { prc: 1 } } },
    { n: 'Extra Armour', m: 's', r: 'd', eq: 1, if: c => !!c.o && c.o.tpl !== 'wksq', fx: { sv: 1 } },
    { n: 'Reckless Temperament', m: 'sf', r: 'ad', op: ['wkde'], if: c => !c.shoot || !!c.side, fx: c => ({ less: [4, 1, c.o && c.o.order === 'E' ? 1 : 0] }) },
    { n: 'Armoured Up', m: 's', r: 'd', op: ['wkkr'], fx: { only6: 1 } },
    { n: 'Armoured Up', m: 'f', r: 'ad', op: ['wkkr'], fx: { only6: 1 } },
    { n: 'Shokkwave', key: 'wksf', m: 's', r: 'd', if: c => wkP(c.s) > 0, ask: c => wkAsk(c, 'the enemy operative'), fx: { fhit: 1 } },
    { n: 'Shokkwave', key: 'wksf', m: 'f', r: 'ad', if: c => wkP(c.s) > 0, ask: c => wkAsk(c, 'the enemy operative'), fx: { fhit: 1 } },
    { n: 'Shokkwave', key: 'wkso', m: 's', r: 'a', if: c => wkP(c.s) > 0, ask: c => wkAsk(c, 'your operative', 1), fx: { hit: -1 } },
    { n: 'Shokkwave', key: 'wkso', m: 'f', r: 'ad', if: c => wkP(c.s) > 0, ask: c => wkAsk(c, 'your operative', 1), fx: { hit: -1 } },
  ],
  btns: [
    { k: 'wkeo', n: 'Engine Oil', if: (a, o, s) => ownAct(a) && !a.acts.length && o.tpl !== 'wksq' && isInj(o) && eqHas(s, 'Engine Oil') && onceTP(s, 'wkeo') !== g().tp, lab: 'Engine Oil: ignore being injured in this activation (once per Turning Point)', do: (a, o, v, s) => { onceDo(s, 'wkeo'); a.wkOil = 1; return 'being injured does not change its stats'; } },
    { k: 'wkPu', n: 'Shokkwave', if: (a, o, s) => wkP(s) > 0, tog: 1, lab: (a, o, s) => `Shokkwave: it is within ${wkP(s)}" of the Pulsa marker` },
    { k: 'wkPu', n: 'Shokkwave', foe: 1, if: (a, o, s) => wkP(s) > 0, tog: 1, lab: (a, o, s) => `Shokkwave: it is within ${wkP(s)}" of the Pulsa marker` },
  ],
  hints: [
    ORK_SQUIG.hint('wk'),
    { n: 'Smash', op: ['wkkr'], if: a => a.cr === 1 || didAct(a, 'chg'), t: 'with each strike it can push the enemy operative up to 1" away and follow it.' },
  ],
  hooks: kits(WKBOOM.hooks, {
    sel: i => (isT(i, 'wrecka-krew') && eqHas(i, 'Glyphs') ? ruleSel(WKGL.map(x => [x, '']), wkGl(i), `data-fr="y:wkgl" data-i="${i}"`, 'Glyphs (ploy for 0CP)', nib('Glyphs', i)) : ''),
    freeP: (s, x) => isWk(s) && x.t === 'S' && x.n === wkGl(s) && eqHas(s, 'Glyphs') && (!onceTP(s, 'wkgl') || wkN(s) > 0 || (g().wkG || [])[s] === g().tp),
    deploy: () => [0, 1].filter(isWk).forEach(s => ((g().wk = (g().wk || [0, 0]).slice()), (g().wk[s] = 0))),
    ready: () =>
      [0, 1].filter(isWk).forEach(s => {
        const G = g();
        if ((G.wkD || [])[s]) {
          G.wkD[s] = 0;
          log(`${pname(s)}: the Demolition marker is removed`);
        }
        if (wkP(s)) {
          G.wkP[s]--;
          log(`${pname(s)}: Pulsa marker, ${G.wkP[s] ? G.wkP[s] + ' point' + (G.wkP[s] > 1 ? 's' : '') + ' left' : 'removed'}`);
        }
      }),
    start: (a, o) => {
      if (!isWk(a.s) || !ownAct(a)) return;
      delete o.wkTu;
      if (o.tpl === 'wksq') {
        o.order = 'E';
        a.ok = 1;
      }
    },
    ordFix: (a, o) => isWk(a.s) && o.tpl === 'wksq' && !a.int,
    apl: (a, o) => (o.wkTu ? [['R', 'Tanked Up', 1, 'until the start of its next activation']] : []),
    mvDn: (s, o) => (isWk(s) && isTeamOp(o) && o.tpl !== 'wksq' && eqHas(s, 'Extra Armour') ? [['Extra Armour', 1]] : []).concat(g() && g().act && g().act.wkPu && actOp() === o ? [['Shokkwave', 2]] : []),
    injIgn: (s, o) => (isWk(s) && g().act && g().act.id == o.id && g().act.s === s && g().act.wkOil ? 'Engine Oil' : ''),
    twice: (a, o, k) => isWk(a.s) && ownAct(a) && k === 'fgt' && fpOn(a, 'Proppa Scrap'),
    actWhy: (a, o, k) => (isWk(a.s) && o.tpl === 'wksq' && !/^(chg|dash|fgt|door|rep|sht)$/.test(k) ? 'Stoopid: it cannot perform this action' : isWk(a.s) && ownAct(a) && didAct(a, 'ua:wkpu') && /^(chg|dash|fb)$/.test(k) ? 'Pulsa Rokkit: Heavy (Reposition only)' : ''),
    wpWhy: (a, o, x) => (isWk(a.s) && x[0] === 'Pulsa rokkit' ? 'with the button “Pulsa Rokkit”' : ''),
    did: (a, o, k) => {
      if (!isWk(a.s) || !o || !/^(chg|sht|fgt)$/.test(k)) return;
      a.wk0 = (g().wk || [0, 0]).slice();
      if ((a.int || {}).n === 'Guard') return;
      wkTank(a, o);
      if (o.tpl === 'wkbn' && k !== 'chg') {
        a.wkBo = wkN(a.s) < 6 ? 1 : 0;
        wkAdd(a.s, 1, 'Wrecka Boss');
      }
    },
    undid: (a, o, x) => {
      if (!isWk(a.s) || !o || !/^(chg|sht|fgt)$/.test(x[0])) return;
      if (a.wkBo && x[0] !== 'chg') wkAdd(a.s, -1, 'taken back');
      a.wkBo = 0;
      if (a.wkT && !a.acts.some(y => /^(chg|sht|fgt)$/.test(y[0]))) {
        delete a.wkT;
        delete o.wkTu;
      }
    },
    aim: (a, t) => {
      const d = D(),
        x = dOp(1),
        o = dOp(0);
      if (!t.wk0) t.wk0 = (a.wk0 || g().wk || [0, 0]).slice();
      delete t.wkF;
      if (!isWk(d.as) || d.mode !== 'shoot' || !x || d.ds === d.as) return;
      if (o.tpl === 'wkgu' && !t.wkK && x.wkSh && x.wkSh[0] === g().tp && x.wkSh.slice(1).some(id => id != o.id)) {
        t.wkK = 1;
        wkAdd(d.as, 1, 'Kompetitive Streak');
      }
      x.wkSh = (x.wkSh && x.wkSh[0] === g().tp ? x.wkSh : [g().tp]).concat(o.id);
    },
    react: t => {
      const d = D(),
        fight = d.mode === 'fight';
      if (fight ? t.st !== 'roll2' : t.st !== 'atk') return [];
      return [[0, d.as], [1, d.ds]]
        .filter(([i, s]) => isWk(s) && (fight || !i) && isTeamOp(dOp(i)) && dOp(i).tpl !== 'wksq' && !((t.wkF || {})[i]))
        .flatMap(([i, s]) => {
          const n = Math.min(2, wkFails(i)),
            six = wkSix(i, s, t),
            have = wkN(s) + six,
            fr = !!(g().wkD || [])[s],
            L = [];
          if (!n || (!have && !fr)) return [];
          const b = (c, f, x) => `<button class="pri" data-a="f:wksp" data-s="${s}" data-v="${i}" data-k="${c}" data-r="${f}">${x}</button>`;
          for (let c = 1; c <= Math.min(n, have); c++) L.push(b(c, 0, `Spend ${c} point${c > 1 ? 's' : ''}`));
          if (fr) L.push(b(1, 1, '1 for free, within 3" of the Demolition marker'));
          if (fr && n > 1 && have) L.push(b(2, 1, '1 for free and 1 point'));
          return [{ s, n: 'Wrecka Rampage', h: `<h3>${esc(pname(s))}: Wrecka Rampage${nib('Wrecka Rampage', s)}</h3><p class="sm">${have} Wrecka point${have === 1 ? '' : 's'}${six ? `, ${six} of them from this roll` : ''}. Each one turns a fail into a normal success. Re-roll first, if you want to.</p><div class="row">${L.join('')}</div>` }];
        });
    },
    click: (k, b) => {
      const t = atkNow(),
        s = +b.dataset.s;
      if (k !== 'wksp' || !t || !isWk(s)) return false;
      push();
      t.wkF = Object.assign({}, t.wkF, { [b.dataset.v]: [+b.dataset.k, +b.dataset.r] });
      log(`${pname(s)}: Wrecka Rampage, ${b.dataset.k} fail${b.dataset.k > 1 ? 's' : ''} → normal success${b.dataset.r > 0 ? ' (1 for free)' : ''}`);
      return true;
    },
    shot: (att, o, as, ds, A, X, t) => {
      if (isWk(as) && t) wkPay(0, as, t);
    },
    struck: (F, i) => {
      const d = D(),
        s = i ? d.ds : d.as,
        l = F.log.filter(x => x && x.s === i && /^b?[cn]$/.test(x.k)).pop(),
        x = dOp(1 - i);
      if (!isWk(s) || ((i ? d.dw : d.aw) || {}).n !== WKDEMO || F.wkDt || !l || !/^[cn]$/.test(l.k) || !x) return;
      F.wkDt = [l.k === 'c' ? 1 : 0, i];
      F.log.push('Detonate: the action ends.');
      F.done = 1;
    },
    fought: (F, A0, D0) => {
      const d = D(),
        t = atkNow();
      [[0, d.as, A0, d.ds, D0], [1, d.ds, D0, d.as, A0]].forEach(([i, s, o, f, x]) => {
        if (!isWk(s) || !t) return;
        wkPay(i, s, t);
        if (F.wkDt && F.wkDt[1] === i && x) {
          wkAdd(s, 1, 'Detonate');
          harmAsk('wkdt', s, o, { cr: F.wkDt[0], c: [f, x.id] });
        }
      });
    },
    fired: (a, d, t) => {
      const o = a && opAt(a.s, a.id),
        p = o && isWk(a.s) && ployBy(a.s, 'Demolition Job'),
        x = t.wkX || [d.ds, d.dop];
      if (p && !t.hand && !g().used[a.s][p.id] && g().cp[a.s] >= ployC(a.s, p) && opAt(...x)) abPend('ploy', a.s, 'Demolition Job', `The marker is placed within control range of ${opAt(...x).name}, before it is removed if it is incapacitated.`, {});
    },
    ploy: (s, n, back) => {
      if (!isWk(s)) return;
      const G = g();
      orkScratchDo(n, back);
      if (n === wkGl(s) && eqHas(s, 'Glyphs')) {
        G.wkG = (G.wkG || [0, 0]).slice();
        if (!onceTP(s, 'wkgl') || G.wkG[s]) G.wkG[s] = back ? 0 : G.tp;
        onceDo(s, 'wkgl', back);
      }
      if (n === 'Amped Up' && !back)
        ownOps(s).filter(o => o.order === 'E' && o.w < o.mw).forEach(o => {
          const r = d3() + 1;
          log(`${o.name}: Amped Up, regains ${heal(o, r)} wounds (D3+1 = ${r})`);
        });
      if (n === 'Demolition Job') {
        G.wkD = (G.wkD || [0, 0]).slice();
        G.wkD[s] = back ? 0 : 1;
        mkNew(s, 'wkdm');
      }
    },
    ...pendH({
      wkbs: {
        h: (p, b) => `<h3 style="color:${col(p.s)}">Break Stuff${nib(p.n, p.s)}</h3><p class="sm">Which terrain feature within its control range?</p><div class="acts">${(((g().wkB || [])[p.s] || 0) < 3 ? b('m', 'Killzone terrain: place a Breach marker', 'pri') : '') + b('e', 'Equipment (barricade, ladder ...): remove it')}</div>`,
        do: (p, v) => {
          const G = g(),
            l = v === 'e' && plMap() ? tmkOn().filter(x => x.M.eq && x.M.b) : [];
          if (l.length) return tmAskQ(p.s, 'wkbe', 'Break Stuff', { op: p.op });
          if (v === 'm') {
            G.wkB = (G.wkB || [0, 0]).slice();
            G.wkB[p.s]++;
          }
          log(`Break Stuff: ${v === 'm' ? 'a Breach marker is placed' : 'the equipment is removed from the killzone'}`);
        },
      },
      /* which piece of equipment is broken: it leaves the map and no longer gives cover */
      wkbe: {
        h: (p, b) => {
          const o = opAt(p.s, p.op),
            P = o && mPl(o),
            l = tmkOn()
              .filter(x => x.M.eq && x.M.b)
              .map(x => ({ v: x.m.s + '|' + x.m.k, n: plName(x.m.s, x.M), d: P ? plGap(P.A, plFoot(x.M, x.m)) : null }))
              .sort((x, y) => x.d - y.d);
          return `<h3 style="color:${col(p.s)}">Break Stuff${nib(p.n, p.s)}</h3><p class="sm">Which equipment is removed from the killzone? It has to be within control range of ${esc(o ? o.name : 'the operative')}.</p><div class="acts">${l.map(x => b(x.v, esc(x.n) + (x.d == null ? '' : ` · ${mNum(x.d)}`), x.d != null && x.d <= 1.005 ? 'pri' : '')).join('')}${b('-', 'One that is not on the map')}</div>`;
        },
        do: (p, v) => {
          const [s, k] = v.split('|'),
            M = k && plDef(+s, k);
          if (M) plSet(+s, k, { gone: 1 });
          log(`Break Stuff: ${M ? plName(+s, M) : 'the equipment'} is removed from the killzone`);
        },
      },
      wkpu: {
        h: (p, b) => `<h3 style="color:${col(p.s)}">Pulsa Rokkit${nib(p.n, p.s)}</h3><p class="sm">6 attack dice, ${p.hit}+. The marker has 1 point and 1 more for each success, no more than 4 in total.</p><div class="acts">${b('r', '🎲 Roll 6 dice', 'pri')}${[1, 2, 3, 4].map(n => b(n, `Real dice: ${n} point${n > 1 ? 's' : ''}`)).join('')}</div>`,
        do: (p, v) => {
          const G = g(),
            R = v === 'r' ? Array.from({ length: 6 }, () => d6()) : [],
            x = R.filter(y => y === 6).length,
            n = v === 'r' ? 1 + Math.min(3, R.filter(y => y >= p.hit || y === 6).length) : +v;
          if (x) wkAdd(p.s, x, 'Wrecka Rampage');
          G.wkP = (G.wkP || [0, 0]).slice();
          G.wkP[p.s] = n;
          mkNew(p.s, 'wkpm');
          log(`Pulsa Rokkit: ${R.length ? R.join(', ') + ', ' : ''}${n} point${n > 1 ? 's' : ''}`);
          harmAsk('wkpu', p.s, opAt(p.s, p.op), { txt: `The Pulsa marker has ${n} point${n > 1 ? 's' : ''}: ${n}".` });
        },
      },
    }),
  }),
});
/* ================= CODE ================= */
/* G.wk[s] = Wrecka points;   G.wkP[s] = points of the Pulsa marker, 0 = not in the killzone;   G.wkD[s] = 1: the Demolition marker is in the killzone;   G.wkB[s] = number of Breach markers;   G.wkG[s] = Turning Point in which the first free ploy of Glyphs was used;
   o.wkTu = 1 Tanked Up;   o.wkSh = [Turning Point, ids of the operatives that have shot at it];   a.wkT = Tanked Up was gained in this activation, a.wkBo = point of the Boss Nob, a.wk0 = points at the start of the action, a.wkOil, a.wkPu = within the Pulsa marker;
   atk.wkF = { side: [fails that become successes, free ones] } */
const isWk = s => isT(s, 'wrecka-krew') && !gbNpo(s);
const WKGL = ['Waaagh!', 'Destruction'];
const wkGl = i => (((S.cfg.p[i] || {}).y || {}).wkgl) || WKGL[0];
const wkN = s => ((g() || {}).wk || [])[s] || 0;
const wkP = s => ((g() || {}).wkP || [])[s] || 0;
const wkF = i => (((atkNow() || {}).wkF || {})[i] || [0])[0];
function wkAdd(s, n, why) {
  const G = g(),
    v = wkN(s);
  G.wk = (G.wk || [0, 0]).slice();
  G.wk[s] = Math.max(0, Math.min(6, v + n));
  if (G.wk[s] !== v) log(`${pname(s)}: ${G.wk[s]} Wrecka point${G.wk[s] === 1 ? '' : 's'}${why ? ` (${why})` : ''}`);
}
/* fails and sixes among the attack dice of this side */
const wkDice = i => ((D().res || {})[i ? 'b' : 'a'] || []).filter(x => !x.auto && !x.off);
function wkFails(i) {
  const R = D().res;
  return R && R[i ? 'b' : 'a'] ? evalAtk(i, R[i ? 'b' : 'a']).F : 0;
}
const wkSix = (i, s, t) => (((t.wk0 || [])[s] || 0) > 5 ? 0 : wkDice(i).filter(x => x.v === 6).length);
/* the action of this side is over: points spent and gained */
function wkPay(i, s, t) {
  const [c, f] = (t.wkF || {})[i] || [0, 0],
    n = wkSix(i, s, t) - (c - f);
  if (n) wkAdd(s, n, 'Wrecka Rampage');
  t.wkF = Object.assign({}, t.wkF, { [i]: null });
}
function wkTank(a, o) {
  if (a.wkT || a.int || o.tpl === 'wksq' || !isTeamOp(o) || o.order !== 'E') return;
  a.wkT = o.wkTu = 1;
  log(`${o.name}: Tanked Up, +1 APL`);
}
/* box for the Pulsa marker, unless the player has already said it for the active operative */
const wkAsk = (c, w, own) => {
  const a = !FRM && (g() || {}).act;
  return a && a.wkPu && (own ? c.o : c.x) === actOp() ? '' : `${w} is within ${wkP(c.s) || 'x'}" of the Pulsa marker`;
};

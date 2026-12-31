/* teams/void-dancer-troupe: Void-dancer Troupe: datacards, ploys, equipment; Saedath (allegory, pivotal role, accolades), Cegorach's Jest, Domino Field, Luck of the Laughing God, Humbling Cruelty */
addTeam('void-dancer-troupe', {
  brief: 1,
  data: {
    arch: ['Infiltration', 'Recon'],
    about: 'Harlequins with 3 APL. They choose an allegory, and kills in the pivotal role give more and more of them better weapons.',
    size: 8,
    sel: '1 Lead Player and 7 others: Death Jester and Shadowseer once each, any number of Players. No more than one fusion pistol and one neuro disruptor.',
    loMax: [[['Fusion pistol'], 1, 'no more than one fusion pistol'], [['Neuro disruptor'], 1, 'no more than one neuro disruptor']],
    ops: [
      {
        k: 'vdle', n: 'Lead Player', apl: 3, mv: 7, sv: 4, w: 9, base: 25, lead: 1, must: 1, lo: [[['Shuriken pistol', 'Fusion pistol', 'Neuro disruptor'], ['Blade', 'Caress', 'Embrace', 'Kiss', 'Power weapon']]], wp: [['Fusion pistol', 'R', 4, 3, 5, 3, 'Range 3", Devastating 3, Piercing 2'], ['Neuro disruptor', 'R', 4, 3, 4, 5, 'Range 8", Piercing 1, Stun'], ['Shuriken pistol', 'R', 4, 3, 3, 4, 'Range 8", Rending'], ['Blade', 'M', 5, 3, 4, 6, ''], ['Caress', 'M', 5, 3, 4, 5, 'Rending'], ['Embrace', 'M', 5, 3, 4, 5, 'Brutal'], ['Kiss', 'M', 5, 3, 3, 7, ''], ['Power weapon', 'M', 5, 3, 4, 6, 'Lethal 5+']],
        ab: [['Lead the Performance', 'STRATEGIC GAMBIT, once per battle while it is in the killzone: change your allegory. The accolades of your operatives change with it.']],
      },
      { k: 'vddj', n: 'Death Jester', apl: 3, mv: 7, sv: 4, w: 9, base: 25, wp: [['Shrieker cannon (focused)', 'R', 5, 3, 4, 5, 'Rending, Heavy (Reposition only), Humbling Cruelty'], ['Shrieker cannon (sweeping)', 'R', 4, 3, 4, 5, 'Rending, Heavy (Dash only), Torrent 2", Humbling Cruelty'], ['Shrieker blade', 'M', 4, 3, 3, 4, 'Rending']] },
      {
        k: 'vdpl', n: 'Player', apl: 3, mv: 7, sv: 4, w: 8, base: 25, multi: 1, lo: [[['Shuriken pistol', 'Fusion pistol', 'Neuro disruptor'], ['Blade', 'Caress', 'Embrace', 'Kiss']]], wp: [['Fusion pistol', 'R', 4, 3, 5, 3, 'Range 3", Devastating 3, Piercing 2'], ['Neuro disruptor', 'R', 4, 3, 4, 5, 'Range 8", Piercing 1, Stun'], ['Shuriken pistol', 'R', 4, 3, 3, 4, 'Range 8", Rending'], ['Blade', 'M', 5, 3, 4, 6, ''], ['Caress', 'M', 5, 3, 4, 5, 'Rending'], ['Embrace', 'M', 5, 3, 4, 5, 'Brutal'], ['Kiss', 'M', 5, 3, 3, 7, '']],
        ab: [['Luck of the Laughing God', 'Once per Turning Point a Firefight Ploy that is used for a Player costs 0CP, also Command Re-roll for its dice. Each ploy only once per battle.']],
      },
      {
        k: 'vdsh', n: 'Shadowseer', apl: 3, mv: 7, sv: 4, w: 9, base: 25, lo: [[['Shuriken pistol', 'Neuro disruptor'], ['Miststave + Hallucinogen grenade']]], wp: [['Hallucinogen grenade', 'R', 4, 3, 1, 1, 'Range 6", Blast 2", Lethal 5+, Seek Light, Silent, Stun'], ['Neuro disruptor', 'R', 4, 3, 4, 5, 'Range 8", Piercing 1, Stun'], ['Shuriken pistol', 'R', 4, 3, 3, 4, 'Range 8", Rending'], ['Miststave', 'M', 4, 3, 4, 4, 'Shock']],
        ab: [
          ['Fog of Dreams (1AP)', 'PSYCHIC. A ready enemy operative visible to it: roll a D6. In this Turning Point it cannot be activated or perform actions before your opponent has completed so many other activations, or until it is the last one. Once per Turning Point, not within enemy control range.'],
          ['Mirror of Minds (1AP)', 'PSYCHIC. An enemy operative that is a valid target within 8": both players roll five D6 and pair equal results. It suffers D3 damage for each pair, no more than 8. Not within enemy control range.'],
        ],
      },
    ],
    fac: [
      ['Saedath', 'STRATEGIC GAMBIT. In the first Turning Point you have to select an allegory and the operative with the pivotal role, which has the accolade of the allegory for the battle. In each later Turning Point you can give another operative the accolade. Once per Turning Point, when an operative with the pivotal role completes the performance, another operative gains the accolade, too.'],
      ['Epic', 'Allegory. Performance: it incapacitates an enemy operative while fighting. Accolade: its melee weapons have Balanced when it fights.'],
      ['Melodrama', 'Allegory. Performance: it incapacitates an enemy operative while shooting. Accolade: its ranged weapons have Balanced.'],
      ['Harlequin’s Panoply', 'Piercing is 1 lower against your operatives if no attack dice is a critical success. Climbing up counts as 2" at most. They can move within enemy control range, but not end a move there against the normal rules.'],
    ],
    ploys: [
      ['Darting Salvo', 'S', 'In its activation an operative can perform Shoot in the middle of its Reposition, where it can be placed, and then use the rest of the move.'],
      ['Rising Crescendo', 'S', 'Your operatives can Dash in an activation in which they have performed the Charge action, but not Charge after a Dash.'],
      ['Prismatic Blur', 'S', 'When an operative of yours that has moved in an action in this Turning Point is shot at, you can re-roll one defence dice.'],
      ['Cegorach’s Jest', 'S', 'When the enemy strikes your operative with a normal success you can roll a D6. If the result is lower than the Hit stat of the enemy weapon, that success blocks one of your dice instead of striking. Then not again in this fight.'],
      ['Murderous Entrance', 'F', 'You strike with a second normal success at once, or with a critical one if there is no normal one.', 'When your operative strikes in a fight after it has charged in this activation.'],
      ['The Curtain Falls', 'F', 'The fight ends, and your operative performs a free Fall Back of up to 3".', 'When your operative fights and has struck with a critical success, and the enemy operative is not incapacitated.'],
      ['Elusive Target', 'F', 'Until its next activation it is never a valid target with a Conceal order in cover, except within 2".', 'In the activation of one of your operatives.'],
      ['Domino Field', 'F', 'One of your rolled saves blocks all attack dice with the same result.', 'When one of your operatives is shot at, after rolling the defence dice.'],
    ],
    eq: [
      ['Wraithbone Talisman', 'Once per Turning Point, when one of your operatives shoots, fights or retaliates and you have rolled two or more fails: one is discarded and another one becomes a normal success.', { tp: 1, seal: 1 }],
      ['Shrieker Toxin Rounds', 'Once per Turning Point, for one Shoot action with a shuriken pistol or shrieker cannon (focused): it has Devastating 1.'],
      ['Death Mask', 'When three of your operatives with an accolade have been incapacitated you gain 1CP, once per battle.'],
      ['Understudy’s Mask', 'Once per battle, when you activate an operative after the one with the pivotal role was incapacitated: it has the pivotal role for the battle.'],
    ],
  },
  tokens: [
    { k: 'vdpi', n: 'Pivotal Role', t: 'It has the accolade, and its performance gives another operative the accolade.', sym: 'star', col: '#ffd34d', on: 'own', c: 'R' },
    { k: 'vdac', n: 'Accolade', t: 'Epic: Balanced when fighting. Melodrama: Balanced when shooting.', sym: 'voice', col: '#ff8ad1', on: 'own', c: 'R' },
    { k: 'vdet', n: 'Elusive Target', t: 'With a Conceal order and in cover it is never a valid target, except within 2", until its next activation.', sym: 'eye', col: '#7fe0a0', on: 'own', act: 1, c: 'F' },
    { k: 'vdhc', n: 'Humbling Cruelty', t: 'Hit 1 worse, −2" Move, not cumulative with being injured, until the end of its next activation.', sym: 'skull', col: '#ff7d72', on: 'foe', bad: 1, c: 'W' },
    { k: 'scr', f: 'scr', n: 'Fog of Dreams', t: 'It cannot be activated until its player has completed this many other activations, or it is the last one.', sym: 'cloud', col: '#c79bff', on: 'foe', c: 'A', bad: 1, lv: ['0', '1', '2', '3', '4', '5', '6'] },
    { k: 'vddm', n: 'Tragedy tally', t: 'Death Mask: operatives with an accolade that were incapacitated, 3 = 1CP.', sym: 'T', col: '#c79bff', on: 'own', c: 'E', lv: ['0', '1', '2', '3'], get: (s, o) => (eqHas(s, 'Death Mask') && teamTok(s, o) ? Math.min(3, ((g().vdT || [])[s] || 0)) : 0) },
    { k: 'vdlu', n: 'Luck of the Laughing God', t: 'Used in this Turning Point.', sym: 'L', col: '#ffd34d', on: 'own', used: 1, c: 'A', ab: 1, get: (s, o) => (onceTP(s, 'vdlu') === g().tp && opTpl(s, 'vdpl') === o ? 1 : 0) },
  ],
  MOM: {
    'Murderous Entrance': { at: 'strike', by: 'a', m: 'f', out: 1, if: a => (!didAct(a, 'chg') || a.ca ? 'Only if it has charged in this activation' : (D().res.f.dbl || [])[0] ? 'Already used in this fight' : D().res.f.tok[0].filter(x => !x.u).length > 1 ? '' : 'No other success left') },
    'The Curtain Falls': { at: 'strike', by: 'a', m: 'f', out: 1, if: () => (!critNow() ? 'Only for a critical strike' : vdEnds() ? 'This strike incapacitates the enemy operative' : '') },
    'Elusive Target': { at: 'act', if: a => (a.ca || a.int ? NOCA : '') },
    'Domino Field': { at: 'def', by: 'd', m: 's' },
  },
  XR: { 'Humbling Cruelty': 'If it inflicts damage but does not incapacitate the target: Hit 1 worse and −2" Move for that operative until the end of its next activation, not cumulative with being injured.' },
  UACT: { vdsh: [['vdfd', 'Fog of Dreams'], ['vdmm', 'Mirror of Minds']] },
  UAX: {
    vdfd: { why: a => (onceTP(a.s, 'vdfd') === g().tp ? 'once per Turning Point' : ''), to: a => foeOps(a.s).filter(x => x.st === 'R'), do: (a, o, x) => (onceDo(a.s, 'vdfd'), d3Add(a, { k: 'vdfd', d: 6, n: 1, id: x.id, lab: `Fog of Dreams, D6 for ${x.name}` }), x.name) },
    vdmm: { to: a => foeOps(a.s), do: (a, o, x) => (tmAskQ(a.s, 'vdmm', 'Mirror of Minds', { f: [1 - a.s, x.id] }), x.name) },
  },
  HARM: { vdmm: { n: 'Mirror of Minds', i: 'ta|void-dancer-troupe|vdsh|1', t: 'It suffers D3 damage for each pair, no more than 8.', who: 'foe', d: 3, act: 1, dn: p => p.num || 1, hit: (p, s, o, r) => harmDo(p, s, o, Math.min(8, r)) } },
  OPSQ: {
    'Pivotal Role': { t: s => `Which operative has the pivotal role in the ${vdAl(s)}?`, max: 1, do: (s, o) => tokOn(o, 'vdpi', 'pivotal role') },
    Accolade: { t: 'Performance completed: which other operative gains the accolade?', max: 1, if: (s, o) => !vdHas(o), do: (s, o) => tokOn(o, 'vdac', 'accolade') },
  },
  rules: [
    { n: 'Epic', m: 'f', r: 'a', if: c => vdHas(c.o) && vdAl(c.s) === 'Epic', fx: { wr: { bal: 1 } } },
    { n: 'Melodrama', m: 's', r: 'a', if: c => vdHas(c.o) && vdAl(c.s) === 'Melodrama', fx: { wr: { bal: 1 } } },
    { n: 'Harlequin’s Panoply', m: 's', r: 'd', if: c => !!(c.xw.r.prc || c.xw.r.prcc) && noCrit(), fx: { prcm: 1 } },
    { n: 'Prismatic Blur', m: 's', r: 'd', ploy: 1, if: c => mvdTp(c.o), fx: { rr: ['vdpb', 'one'] } },
    { n: 'Murderous Entrance', m: 'f', r: 'a', fp: 'atk', fx: { dbl: 1 } },
    { n: 'Shrieker Toxin Rounds', k: 'vdtr', m: 's', r: 'a', eq: 1, per: 'tp', wp: '^(shuriken pistol|shrieker cannon \\(focused)', ask: 'use them for this action: Devastating 1 (once per Turning Point)', fx: { wr: { dev: 1 } } },
    { n: 'Humbling Cruelty', m: 's', r: 'd', if: c => vdHum(c), fx: { fhit: 1 } },
    { n: 'Humbling Cruelty', m: 'f', r: 'ad', if: c => vdHum(c), fx: { fhit: 1 } },
  ],
  gambits: [
    { k: 'vdal', n: 'Saedath', tp: [1], if: s => !vdAl(s), t: 'Required: select the allegory, then the operative with the pivotal role.', pick: () => [['Epic', 'Epic', 'kills while fighting; Balanced when fighting', 'tf|void-dancer-troupe|1'], ['Melodrama', 'Melodrama', 'kills while shooting; Balanced when shooting', 'tf|void-dancer-troupe|2']], do: (s, v) => { vdPut('vdA', s, v); opsAsk(s, 'Pivotal Role'); return v; } },
    { k: 'vdga', n: 'Saedath: Accolade', tp: [2, 3, 4], if: s => !!vdAl(s) && ownOps(s).some(o => !vdHas(o)), t: s => `One operative gains the accolade of the ${vdAl(s)} for the battle.`, pick: s => opPick(ownOps(s).filter(o => !vdHas(o))), do: (s, v) => { const o = opAt(s, v); tokGive(o, 'vdac'); return o.name; } },
    { k: 'vdlp', n: 'Lead the Performance', op: ['vdle'], per: 'battle', if: s => !!vdAl(s), t: s => `Change the allegory from ${vdAl(s)} to ${vdAl(s) === 'Epic' ? 'Melodrama' : 'Epic'}.`, do: s => { vdPut('vdA', s, vdAl(s) === 'Epic' ? 'Melodrama' : 'Epic'); return vdAl(s); } },
  ],
  btns: [
    { k: 'vdum', n: 'Understudy’s Mask', per: 'battle', if: (a, o, s) => ownAct(a) && isTeamOp(o) && !a.acts.length && eqHas(s, 'Understudy’s Mask') && !hasTok(o, 'vdpi') && g().ops[s].some(x => x.inc && hasTok(x, 'vdpi')), lab: 'Understudy’s Mask: it has the pivotal role from now on', do: (a, o) => tokOn(o, 'vdpi', 'pivotal role') },
  ],
  hints: [
    { n: 'Darting Salvo', if: a => ownAct(a) && ployOn(a.s, 'Darting Salvo') && !didAct(a, 'rep'), t: 'it can Shoot in the middle of its Reposition: enter Reposition, then Shoot, and finish the move afterwards.' },
    { n: 'Harlequin’s Panoply', if: a => ownAct(a) && !movedIn(a), t: 'climbing up counts as 2" at most, and it can move through enemy control range.' },
    { n: 'Rising Crescendo', if: a => ployOn(a.s, 'Rising Crescendo') && didAct(a, 'chg') && !didAct(a, 'dash'), t: 'it can still Dash.' },
  ],
  hooks: kits(
    { hide: smallHide(s => isVd(s), o => hasTok(o, 'vdet'), 'Elusive Target') },
    {
      did: (a, o, k) => {
        if (k === 'chg' && isVd(a.s) && ployOn(a.s, 'Rising Crescendo')) a.chgD = 1;
      },
      mvDn: (s, o) => (hasTok(o, 'vdhc') && !isInj(o) ? [['Humbling Cruelty', 2]] : []),
      acted: o => o.tok && delete o.tok.vdhc,
      react: t => {
        const F = (D().res || {}).f;
        if (t.st !== 'strike' || !F || F.pick == null || F.tok[F.turn][F.pick].k !== 'n') return [];
        const i = 1 - F.turn,
          s = i ? D().ds : D().as,
          h = effHit(F.turn).h;
        if (!isVd(s) || !dOp(i) || !isTeamOp(dOp(i)) || !ployOn(s, 'Cegorach’s Jest') || (F.vdJ || [])[i] || F.vdT === F.log.length || !F.tok[i].some(x => !x.u && x.k === 'n')) return [];
        return [{ s, n: 'Cegorach’s Jest', h: `<h3>${esc(pname(s))}: use Cegorach’s Jest?${nib('Cegorach’s Jest', s)}</h3><p class="sm">Below ${h} on a D6: this strike blocks one of your normal successes instead.</p><div class="d3b"><button class="pri" data-a="f:vdje" data-s="${s}" data-v="r">🎲 Roll D6</button><span class="sm mut">or real dice:</span>${[1, 2, 3, 4, 5, 6].map(n => `<button class="mini" data-a="f:vdje" data-s="${s}" data-v="${n}">${n}</button>`).join('')}</div>` }];
      },
      click: (k, b) => {
        const F = (D().res || {}).f,
          t = atkNow();
        if (k !== 'vdje' || !t || t.st !== 'strike' || !F || F.pick == null) return false;
        push();
        const i = 1 - F.turn,
          r = b.dataset.v === 'r' ? d6() : +b.dataset.v,
          h = effHit(F.turn).h,
          x = F.tok[i].find(y => !y.u && y.k === 'n');
        if (r >= h || !x) {
          F.log.push(`Cegorach’s Jest: ${r}, no effect.`);
          F.vdT = F.log.length;
          return true;
        }
        F.tok[F.turn][F.pick].u = 1;
        x.u = 1;
        (F.vdJ = F.vdJ || [0, 0])[i] = 1;
        F.log.push(`Cegorach’s Jest: ${r}, the strike blocks a normal success instead.`);
        t.st = 'fight';
        t.rx1 = {};
        fNext();
        return true;
      },
      struck: (F, sd) => {
        if (sd || F.done || !dFx('p:0:The Curtain Falls') || !isVd(D().as)) return;
        F.done = true;
        atkNow().vdCF = 1;
        F.log.push('The Curtain Falls: the fight ends.');
      },
      fought: (F, A0) => {
        if (!(atkNow() || {}).vdCF || !A0 || A0.inc) return;
        posMove(A0);
        if (g().act) g().act.cr = 0;
        log(`${A0.name}: free Fall Back of up to 3" (The Curtain Falls)`);
      },
      shot: (att, o, as, ds, A, X) => {
        if (isVd(as) && as !== ds && X && X.dmg > 0 && !o.inc && (D().aw.x || []).includes('Humbling Cruelty')) tokGive(o, 'vdhc');
      },
      ploy: (s, n, back, a) => {
        if (!isVd(s)) return;
        if (n === 'Elusive Target' && a) tokGive(actOp(), 'vdet', back ? 0 : 1);
        if (n === 'Domino Field') (D().fx = D().fx || {}).domi = back ? 0 : 1;
        if (n === 'The Curtain Falls') (D().fx = D().fx || {})[rFpKey(0, n)] = back ? 0 : 1;
      },
      inc: (s, o) => {
        const [f, x] = killer(s, o) || [],
          a = g().act;
        if (isVd(s) && vdHas(o) && eqHas(s, 'Death Mask') && ((g().vdT || [])[s] || 0) < 3) {
          vdPut('vdT', s, ((g().vdT || [])[s] || 0) + 1);
          if (g().vdT[s] === 3) {
            g().cp[s]++;
            log(`${pname(s)}: Death Mask, 1CP gained`);
          }
        }
        if (f == null || !isVd(f) || f === s || !x || !hasTok(x, 'vdpi') || onceTP(f, 'vdpe') === g().tp) return;
        if (vdAl(f) === 'Epic' ? D().mode !== 'fight' || a.id != x.id : D().mode !== 'shoot') return;
        if (!ownOps(f).some(y => !vdHas(y))) return;
        onceDo(f, 'vdpe');
        opsAsk(f, 'Accolade');
      },
      d3: d3Hook({ vdfd: (a, x, r) => scrSet(x, r, 'Fog of Dreams') }),
      ways: (s, x) => (g() && x.t === 'F' && vdLuck(s, x.n) && vdFor(s, x) ? [{ k: 'vdlu', n: `${x.n}: Luck of the Laughing God`, c: 0 }] : []),
      way: (s, x, w, on) => {
        if (w.k === 'vdlu') vdLuckDo(s, x.n, on);
      },
      reroll: (grp, add, side, s, o) => {
        if (FRM || !isVd(s) || !o || o.tpl !== 'vdpl') return;
        if (vdLuck(s, 'Command Re-roll')) add('vdcr', 'Command Re-roll: Luck of the Laughing God', 'one', '0CP, once per battle.');
      },
      rrDone: (k, grp, s) => k === 'vdcr' && vdLuck(s, 'Command Re-roll') && vdLuckDo(s, 'Command Re-roll', 1),
      ...pendH({
        vdmm: {
          h: (p, b) => `<h3 style="color:${col(p.s)}">Mirror of Minds${nib(p.n, p.s)}</h3><p class="sm">Both players roll five D6 and pair equal results.</p><h4 class="ask">How many pairs?</h4><div class="acts">${b('r', '🎲 Roll all ten dice', 'pri')}${[0, 1, 2, 3, 4, 5].map(n => b(n, `${n} pair${n === 1 ? '' : 's'}`)).join('')}</div>`,
          do: (p, v) => {
            let n = +v;
            if (v === 'r') {
              const [A, B] = [0, 1].map(() => Array.from({ length: 5 }, () => d6()).sort((x, y) => y - x));
              n = [1, 2, 3, 4, 5, 6].reduce((q, i) => q + Math.min(...[A, B].map(l => l.filter(x => x === i).length)), 0);
              log(`Mirror of Minds: ${A.join(', ')} against ${B.join(', ')}`);
            }
            log(`Mirror of Minds: ${n} pair${n === 1 ? '' : 's'}`);
            if (n) harmAsk('vdmm', p.s, opTpl(p.s, 'vdsh'), { c: p.f, fix: 1, num: n });
          },
        },
      }),
    },
  ),
});
/* ================= CODE ================= */
/* G.vdA[s] = allegory;   G.vdT[s] = Tragedy tally;   G.vdL[s] = { ploy: 1 } used with Luck of the Laughing God in this battle;   F.vdJ[i] = Cegorach's Jest has worked for side i, F.vdT = it was rolled for the strike that is resolved now;   atk.vdCF = The Curtain Falls */
const isVd = s => isT(s, 'void-dancer-troupe') && !gbNpo(s);
const vdPut = (k, s, v) => ((g()[k] = (g()[k] || [0, 0]).slice()), (g()[k][s] = v));
const vdAl = s => ((g() || {}).vdA || [])[s] || '';
const vdHas = o => hasTok(o, 'vdpi') || hasTok(o, 'vdac');
const vdHum = c => hasTok(c.x, 'vdhc') && !((c.side ? c.d.cond.injA : c.d.cond.injD) && !noInj(1 - c.side));
const vdLuck = (s, n) => !!g() && isVd(s) && onceTP(s, 'vdlu') !== g().tp && !((g().vdL || [])[s] || {})[n];
function vdLuckDo(s, n, on) {
  vdPut('vdL', s, Object.assign({}, (g().vdL || [])[s], { [n]: on ? 1 : 0 }));
  if (on) onceDo(s, 'vdlu');
  else delete g().once[s].vdlu;
}
/* the ploy is used for a Player: the active operative, or the one of this kill team in the attack */
const vdFor = (s, x) => {
  const a = g().act,
    o = a && (a.atk ? dOp(D().as === s ? 0 : 1) : a.s === s ? actOp() : null);
  return !!o && o.tpl === 'vdpl';
};
/* the strike that is resolved now incapacitates the enemy operative */
const vdEnds = () => {
  const F = D().res.f;
  return strikeDm(F, 0, F.tok[0][F.pick]).dm >= +D().dW - F.dmg[1];
};

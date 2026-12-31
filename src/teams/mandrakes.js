/* teams/mandrakes: Mandrakes: datacards, ploys, equipment; Within Shadow, Shadow Passage, Soulstrike, Balefire, Harrowing Whispers, Haunting Focus, Soul Harvest */
addTeam('mandrakes', {
  brief: 1,
  data: {
    arch: ['Infiltration', 'Recon'],
    about: 'Shadow creatures of the Drukhari. They are strong close to Heavy terrain or underneath Vantage terrain, and their balefire ignores armour.',
    size: 9,
    sel: '1 Nightfiend and 8 others: Abyssal, Chooser of the Flesh, Dirgemaw and Shadeweaver once each, any number of Warriors.',
    ops: [
      {
        k: 'mdnf', n: 'Mandrake Nightfiend', apl: 2, mv: 7, sv: 5, w: 9, base: 28, lead: 1, must: 1, wp: [['Baleblast', 'R', 4, 3, 3, 4, 'Soulstrike'], ['Huskblade', 'M', 5, 3, 4, 6, 'Lethal 5+, Shock']],
        ab: [
          ['Harrowing Whispers', 'When your opponent would activate an enemy operative within 6" of it, you can roll a D6. If the result is higher than the APL stat of that operative, it cannot be activated now. Not twice against the same operative in a Turning Point, and without effect if no other enemy operative can be activated.'],
          ['Oubliex', 'Active when it is readied and after it has incapacitated an enemy operative with its huskblade. While it is active, roll a D6 for each attack dice that would inflict damage on it: on a 5+ that damage is ignored and the oubliex is used up.'],
        ],
      },
      {
        k: 'mdab', n: 'Mandrake Abyssal', apl: 2, mv: 7, sv: 5, w: 8, base: 28, wp: [['Balesurge (blast)', 'R', 5, 3, 3, 4, 'Blast 2", Soulstrike'], ['Balesurge (burn)', 'R', 5, 3, 3, 4, 'Lethal 5+, Soulstrike'], ['Glimmersteel blade', 'M', 4, 3, 4, 5, 'Lethal 5+']],
        ab: [['Wreathe in Balefire (1AP)', 'An operative visible to it gains a Balefire token until its next activation, until it is incapacitated or performs this action again. Your ranged weapons have +1 to both Dmg stats and Saturate against an enemy operative with it. Ranged weapons have −1 to both Dmg stats (minimum 1) against your operative with it. Not within enemy control range.']],
      },
      {
        k: 'mdch', n: 'Mandrake Chooser of The Flesh', apl: 2, mv: 7, sv: 5, w: 8, base: 28, wp: [['Baleblast', 'R', 4, 3, 3, 4, 'Soulstrike'], ['Baleblade', 'M', 4, 3, 5, 6, 'Brutal, Lethal 5+']],
        ab: [
          ['Soul Harvest', 'You gain 1 point when its baleblade or Part Collector incapacitates an enemy operative (2 with an APL stat of 3 or more). When one of your operatives is activated you can spend 1 point: +1 APL for the battle, or up to 2D3 lost wounds regained. The points stay when the Chooser is incapacitated.'],
          ['Part Collector', 'When an enemy operative performs Fall Back within its control range, you can inflict 2D3 damage on it before it moves.'],
        ],
      },
      {
        k: 'mddi', n: 'Mandrake Dirgemaw', apl: 2, mv: 7, sv: 5, w: 8, base: 28, wp: [['Baleblast', 'R', 4, 3, 3, 4, 'Soulstrike'], ['Horrifying scream', 'R', 5, 2, 2, 2, 'Range 6", Devastating 2, Seek Light, Stun, Soulstrike'], ['Glimmersteel blade', 'M', 4, 3, 4, 5, 'Lethal 5+']],
        ab: [
          ['Haunting Focus', 'STRATEGIC GAMBIT. Select an enemy operative. The next time it would be activated in this Turning Point, the Dirgemaw can be activated first if it is ready. It has to shoot at or fight that operative before any other. Not together with Harrowing Whispers against the same operative.'],
          ['Pareidolic Projection (1AP)', 'An enemy operative that is a valid target or within shadow: Hit 1 worse and −2" Move (not cumulative with being injured) until its next activation, until it is incapacitated or performs this action again. Within enemy control range only against the one operative there.'],
        ],
      },
      {
        k: 'mdsh', n: 'Mandrake Shadeweaver', apl: 2, mv: 7, sv: 5, w: 8, base: 28, wp: [['Baleblast', 'R', 4, 3, 3, 4, 'Soulstrike'], ['Glimmersteel blade', 'M', 4, 3, 4, 5, 'Lethal 5+']],
        ab: [
          ['Shadow Portal', 'When it uses a Shadow Passage, you can place one Shadow Portal marker at its old and one at its new place (earlier ones are removed). Each of your operatives can then use a Shadow Passage from one marker to the other in each Turning Point, in addition to the normal one, even after the Shadeweaver is incapacitated.'],
          ['Weave Darkness (1AP)', 'Place the Weave Darkness marker visible to it, or on Vantage terrain of a visible terrain feature. It works like the area of a smoke grenade and stays until the action is performed again or the Shadeweaver is incapacitated. Not within enemy control range.'],
        ],
      },
      { k: 'mdwa', n: 'Mandrake Warrior', apl: 2, mv: 7, sv: 5, w: 8, base: 28, multi: 1, wp: [['Baleblast', 'R', 4, 3, 3, 4, 'Soulstrike'], ['Glimmersteel blade', 'M', 4, 3, 4, 5, 'Lethal 5+']], ab: [['Shadow Warrior', 'Within shadow its glimmersteel blade has +1 Critical Dmg.']] },
    ],
    fac: [
      ['Within Shadow', 'An operative is within shadow within 1" of Heavy terrain that is not lower than it, with any part of its base underneath Vantage terrain, or with a Shadow Portal marker within its control range.'],
      ['Soulstrike', 'Against these weapons the Save stat does not count. Defence dice results up to the APL stat of the target are successes, a 1 is always a critical one. Higher results fail, a 6 always fails.'],
      ['Shadow Passage', 'Once per Turning Point an operative within shadow can use its Reposition to be set up again elsewhere within shadow: not within enemy control range and not as a valid target. It cannot Shoot or Fight until the next Turning Point.'],
      ['Umbral Entities', 'Piercing is ignored when your operatives are shot at. Within shadow their Save stat is 1 better.'],
    ],
    ploys: [
      ['Creeping Horror', 'S', 'Not in the first Turning Point. After each activation of an enemy operative one of your operatives with a Conceal order can perform a free Dash that starts and ends within shadow. Each operative only once per Turning Point.'],
      ['Gloaming Shroud', 'S', 'When your operative within shadow is shot at, one defence dice is a normal success without rolling it, in addition to a cover save.'],
      ['Blade in the Dark', 'S', 'Your operatives can Charge with a Conceal order if they start or end that action within shadow.'],
      ['Inescapable Nightmare', 'S', 'When your operative shoots, fights or retaliates within shadow, you can re-roll one attack dice.'],
      ['Slither Out of Sight', 'F', 'One of your operatives with an Engage order that is within shadow gets a Conceal order.', 'At the end of the activation of any operative.'],
      ['Soul Feast', 'F', 'It regains wounds: the APL stat of the enemy operative multiplied by the number of your attack dice that have inflicted damage.', 'After your operative has shot at, fought or retaliated against an enemy operative within 6" and is still in play.'],
      ['Nowhere to Hide', 'F', 'In this activation it can move through terrain. Then a Charge is no longer than its Move stat, and it has to end the move where it can be placed.', 'In the activation of one of your operatives, when it moves.'],
      ['Shadow’s Bite', 'F', 'You resolve the first attack dice.', 'When an enemy operative that has charged in this activation fights one of your operatives within shadow.'],
    ],
    eq: [
      ['Chain Snare', 'When an enemy operative would perform Fall Back within control range of your operative, and no other enemy operative is there: roll 2D6 (one if it has the higher Wounds stat). With a 4+ it cannot do so in this activation, no AP are spent, and this rule is used up for the Turning Point.'],
      ['Shadow Glyph', 'Once per Turning Point, when one of your operatives is activated within shadow: until its next activation it is never a valid target with a Conceal order in cover, except within 2".'],
      ['Soul Gem', 'Once per Turning Point, for one Shoot action with a baleblast: it has Blast 1".'],
      ['Bone Darts', 'Once per Turning Point one of your operatives can shoot with a bone dart.', { tp: 1 }],
    ],
    xw: { 'f:Bone Darts': ['Bone dart', 'R', 4, 3, 2, 4, 'Range 6", Rending, Silent', { k: 'tp', n: 'Bone Darts' }] },
  },
  tokens: [
    { k: 'mdsp', n: 'Shadow Passage', t: 'It cannot Shoot or Fight until the next Turning Point.', sym: 'hole', col: '#a78bff', on: 'own', bad: 1, tp: 1, c: 'R' },
    { k: 'mdou', n: 'Oubliex', t: 'Active: a 5+ ignores the damage of one attack dice.', sym: 'eye', col: '#7fe0a0', on: 'own', op: ['mdnf'], c: 'A', ab: 1 },
    { k: 'mdbf', n: 'Balefire', t: 'Ranged weapons have −1 to both Dmg stats against it.', sym: 'flame', col: '#7fe0a0', on: 'own', c: 'A', ab: 1, get: (s, o) => (lstE(s, 'mdbf') === o.id ? 1 : 0) },
    { k: 'mdbe', n: 'Balefire', t: 'Ranged weapons of the Mandrakes have +1 to both Dmg stats and Saturate against it.', sym: 'flame', col: '#ff9a4d', on: 'foe', bad: 1, c: 'A', ab: 1, get: (s, o) => (lstE(1 - s, 'mdbf') === o.id ? 1 : 0) },
    { k: 'mdpp', n: 'Pareidolic Projection', t: 'Hit 1 worse, −2" Move, not cumulative with being injured.', sym: 'voice', col: '#c79bff', on: 'foe', bad: 1, c: 'A', ab: 1, get: (s, o) => (lstE(1 - s, 'mdpp') === o.id ? 1 : 0) },
    { k: 'mdhf', n: 'Haunting Focus', t: 'The Dirgemaw can be activated before it.', sym: 'aim', col: '#ff7d72', on: 'foe', bad: 1, tp: 1, c: 'A', ab: 1 },
    { k: 'mdsa', n: 'Soul Harvest', t: '+1 APL for the rest of the battle.', sym: 'star', col: '#ffd34d', on: 'own', c: 'A', ab: 1 },
    { k: 'mdgl', n: 'Shadow Glyph', t: 'With a Conceal order and in cover it is never a valid target, except within 2", until its next activation.', sym: 'eye', col: '#8fd0ff', on: 'own', act: 1, c: 'E' },
    { k: 'mdcr', n: 'Creeping Horror', t: 'It has performed its free Dash in this Turning Point.', sym: 'move', col: '#a78bff', on: 'own', used: 1, tp: 1, c: 'S' },
    { k: 'mdhp', n: 'Soul Harvest points', t: 'Spent when an operative is activated: +1 APL for the battle or 2D3 wounds.', sym: 'skull', col: '#ffd34d', on: 'own', c: 'A', ab: 1, lv: ['none', '1', '2', '3', '4', '5', '6', '7', '8'], get: (s, o) => (teamTok(s, o) ? Math.min(8, mdH(s)) : 0) },
  ],
  markers: [1, 2].map(i => ({ k: 'mdp' + i, n: 'Shadow Portal Marker ' + i, sh: 'Portal ' + i, t: 'An operative with this marker within its control range is within shadow, and it can use a Shadow Passage to the other marker.', sym: 'hole', col: '#a78bff', r: 1, ask: 1, h: i === 1 ? 'at the old place of the Shadeweaver' : 'at the new place of the Shadeweaver', on: s => !!((g() || {}).mdP || [])[s], info: 'ta|mandrakes|mdsh|0' })).concat([
    { k: 'mdwd', n: 'Weave Darkness Marker', sh: 'Darkness', t: 'Area of smoke like that of a smoke grenade.', sym: 'cloud', col: '#8b7fb0', r: 1, ask: 1, h: 'visible to the Shadeweaver, or on Vantage terrain of a visible terrain feature', on: s => !!((g() || {}).mdW || [])[s], info: 'ta|mandrakes|mdsh|1' },
  ]),
  MOM: {
    'Slither Out of Sight': { at: 'any', if: s => (g().act || !g().ops.flat().some(o => o.st === 'X') ? 'At the end of an activation' : ownOps(s).some(o => o.order === 'E') ? '' : 'None of your operatives has an Engage order') },
    'Soul Feast': { at: 'after' },
    'Nowhere to Hide': { at: 'act', keep: 1, if: a => (a.ca || a.int ? NOCA : '') },
    'Shadow’s Bite': { at: 'target', by: 'd', m: 'f', if: a => (didAct(a, 'chg') && !a.ca ? '' : 'Only if the enemy operative has charged in this activation') },
  },
  UACT: { mdab: [['mdwb', 'Wreathe in Balefire']], mddi: [['mdpp', 'Pareidolic Projection']], mdsh: [['mdwv', 'Weave Darkness']] },
  UAX: {
    mdwb: { to: a => foeOps(a.s).concat(ownOps(a.s)).filter(x => x.id !== lstE(a.s, 'mdbf')), do: (a, o, x) => lstCast(a, o, 'mdbf', x, 'Balefire token') },
    mdpp: { near: 1, to: a => foeOps(a.s), do: (a, o, x) => lstCast(a, o, 'mdpp', x, 'Hit 1 worse, −2" Move') },
    mdwv: { do: a => (mdPut('mdW', a.s, 1), mkNew(a.s, 'mdwd'), 'the marker is placed') },
  },
  HARM: {
    mdpc: { n: 'Part Collector', i: 'ta|mandrakes|mdch|1', t: 'It suffers 2D3 damage before it moves.', who: 'foe', d: 3, dn: () => 2, hit: (p, s, o, r) => { const n = mdApl(1 - p.s, o), t = harmDo(p, s, o, r); return t + (o.inc ? mdGain(p.s, n) : ''); } },
  },
  OPSQ: {
    'Slither Out of Sight': { t: 'Which operative within shadow gets a Conceal order?', max: 1, if: (s, o) => o.order === 'E', do: (s, o) => ((o.order = 'C'), 'Conceal order') },
  },
  rules: [
    { n: 'Umbral Entities', m: 's', r: 'd', fx: { noprc: 1 } },
    { n: 'Umbral Entities', key: 'mdwd', kn: 'Within Shadow', m: 's', r: 'd', ask: () => MDWS, fx: { sv: 1 } },
    { n: 'Gloaming Shroud', key: 'mdwd', kn: 'Within Shadow', m: 's', r: 'd', ploy: 1, ask: () => MDWS, fx: { as1: 1 } },
    { n: 'Inescapable Nightmare', key: 'mdwa', kn: 'Within Shadow', m: 's', r: 'a', ploy: 1, ask: () => MDWS, fx: { rr: ['mdin', 'one'] } },
    { n: 'Inescapable Nightmare', key: 'mdwf', kn: 'Within Shadow', m: 'f', r: 'ad', ploy: 1, ask: () => MDWS, fx: { rr: ['mdin', 'one'] } },
    { n: 'Shadow Warrior', key: 'mdwf', kn: 'Within Shadow', m: 'f', r: 'ad', op: ['mdwa'], wp: '^glimmersteel', ask: () => MDWS, fx: { dmg: [0, 1] } },
    { n: 'Shadow’s Bite', m: 'f', r: 'd', fp: 'atk', fx: { first: 1 } },
    { n: 'Soul Gem', k: 'mdsg', m: 's', r: 'a', eq: 1, per: 'tp', wp: '^baleblast', ask: 'use it: Blast 1" (once per Turning Point)', fx: { wr: { blast: 1 } } },
    { n: 'Oubliex', m: 's', r: 'd', op: ['mdnf'], if: c => hasTok(c.o, 'mdou'), fx: { ign6: 1, igT: 5 } },
    { n: 'Oubliex', m: 'f', r: 'ad', op: ['mdnf'], if: c => hasTok(c.o, 'mdou'), fx: { ign6: 1, igT: 5 } },
    { n: 'Balefire', m: 's', r: 'a', if: c => !!c.x && lstE(c.s, 'mdbf') === c.x.id, fx: { dmg: [1, 1], wr: { sat: 1 } } },
    { n: 'Pareidolic Projection', m: 's', r: 'd', if: c => mdPar(c), fx: { fhit: 1 } },
    { n: 'Pareidolic Projection', m: 'f', r: 'ad', if: c => mdPar(c), fx: { fhit: 1 } },
  ],
  gambits: [
    { k: 'mdhf', n: 'Haunting Focus', op: ['mddi'], t: 'An enemy operative: the next time it would be activated in this Turning Point, the Dirgemaw can go first.', pick: s => opPick(foeOps(s)), do: (s, v) => { const o = foeOps(s).find(x => x.id == v); tokGive(o, 'mdhf'); return o.name; } },
  ],
  btns: [
    {
      k: 'mdsp', n: 'Shadow Passage', if: (a, o, s) => isTeamOp(o) && !a.atk && (a.acts[a.acts.length - 1] || [])[0] === 'rep' && !hasTok(o, 'mdsp') && (onceTP(s, 'mdsp') !== g().tp || mdPor(s)),
      t: 'The Reposition was a Shadow Passage: set up again within shadow, no Shoot or Fight until the next Turning Point.',
      pick: (a, o, s) => [
        onceTP(s, 'mdsp') !== g().tp && ['n', 'Shadow Passage', 'once per Turning Point'],
        onceTP(s, 'mdsp') !== g().tp && o.tpl === 'mdsh' && ['m', 'Shadow Passage and Shadow Portal', 'place the two markers'],
        mdPor(s) && ['p', 'From one Shadow Portal marker to the other', 'each operative'],
      ].filter(Boolean),
      do: (a, o, v, s) => {
        tokGive(o, 'mdsp');
        if (v !== 'p') onceDo(s, 'mdsp');
        if (v === 'm') { mdPut('mdP', s, 1); mkNew(s, 'mdp1'); mkNew(s, 'mdp2'); }
        return v === 'p' ? 'between the Shadow Portal markers' : v === 'm' ? 'the Shadow Portal markers are placed' : '';
      },
    },
    { k: 'mdsv', n: 'Soul Harvest', per: 'act', if: (a, o, s) => ownAct(a) && isTeamOp(o) && !a.acts.length && mdH(s) > 0, t: (a) => `${mdH(a.s)} Soul Harvest point${mdH(a.s) > 1 ? 's' : ''}: spend one when it is activated.`, pick: (a, o) => [!hasTok(o, 'mdsa') && ['a', '+1 APL for the battle'], o.w < o.mw && ['w', '2D3 wounds']].filter(Boolean), do: (a, o, v, s) => { mdPut('mdN', s, mdH(s) - 1); if (v === 'a') return tokOn(o, 'mdsa', '+1 APL for the battle'); d3Add(a, { k: 'mdsv', d: 3, n: 2, id: o.id, lab: 'Soul Harvest: 2D3 wounds' }); return ''; } },
    { k: 'mdgl', n: 'Shadow Glyph', if: (a, o, s) => ownAct(a) && isTeamOp(o) && !a.acts.length && eqHas(s, 'Shadow Glyph') && onceTP(s, 'mdgl') !== g().tp, lab: 'Shadow Glyph: it is within shadow, no valid target in cover until its next activation', do: (a, o, v, s) => (onceDo(s, 'mdgl'), tokOn(o, 'mdgl', '')) },
    { k: 'mdpc', n: 'Part Collector', foe: 1, per: 'act', if: (a, o, s) => (a.acts[a.acts.length - 1] || [])[0] === 'fb' && !!opTpl(s, 'mdch'), lab: 'Part Collector: it fell back within control range of the Chooser of the Flesh, 2D3 damage', do: (a, o, v, s) => (harmAsk('mdpc', s, opTpl(s, 'mdch'), { c: [a.s, a.id], fix: 1 }), '') },
    fbStop('mdcs', 'Chain Snare', s => ownOps(s), (a, s) => { a.mdFb = 1; onceDo(s, 'mdcs'); }, { if: (a, s) => eqHas(s, 'Chain Snare') && onceTP(s, 'mdcs') !== g().tp && !a.mdFb }),
  ],
  hints: [
    { n: 'Blade in the Dark', if: (a, o) => ployOn(a.s, 'Blade in the Dark') && o.order === 'C' && !didAct(a, 'chg'), t: 'it can Charge if it starts or ends that action within shadow.' },
    { n: 'Haunting Focus', op: ['mddi'], if: a => !!a.mdHf, t: 'it has to shoot at or fight the selected enemy operative before any other. If that is impossible, end the activation without actions.' },
    { n: 'Weave Darkness', foe: 1, if: (a, o, s) => !!(g().mdW || [])[s], t: 'the area of the Weave Darkness marker works like smoke.' },
  ],
  hooks: kits(
    { hide: smallHide(s => isMd(s), o => hasTok(o, 'mdgl'), 'Shadow Glyph') },
    {
      ready: () => [0, 1].filter(isMd).forEach(s => ownOps(s).filter(o => o.tpl === 'mdnf').forEach(o => tokGive(o, 'mdou'))),
      chgC: a => (isMd(a.s) && ployOn(a.s, 'Blade in the Dark') ? 'Blade in the Dark' : ''),
      apl: (a, o) => (hasTok(o, 'mdsa') ? [['R', 'Soul Harvest', 1, 'for the rest of the battle']] : []),
      mvDn: (s, o) => (s < 2 && lstE(1 - s, 'mdpp') === o.id && !isInj(o) ? [['Pareidolic Projection', 2]] : []),
      dmg: (p, tw) => (!FRM && D().mode === 'shoot' && tw && isMd(D().ds) && dOp(1) && lstE(D().ds, 'mdbf') === dOp(1).id ? [['Balefire', 1, 1]] : []),
      actWhy: (a, o, k) => (k === 'fb' && a.mdFb ? 'Chain Snare' : /^(sht|fgt)$/.test(k) && hasTok(o, 'mdsp') ? 'Shadow Passage' : ''),
      start: (a, o) => {
        const G = g();
        if (G.mdC || G.mdF) a.mdU = [G.mdC, G.mdF];
        if (G.mdC) G.mdC = [0, 0];
        if (!ownAct(a) || !G.mdF) return;
        if (o.tpl === 'mddi' && G.mdF && G.mdF.s === a.s) a.mdHf = [1 - a.s, G.mdF.id];
        G.mdF = null;
      },
      unact: a => void (a.mdU && ([g().mdC, g().mdF] = a.mdU)),
      only: a => (a && a.mdHf && !a.acts.some((x, i) => /^(sht|fgt)$/.test(x[0]) && !(a.atk && a.atk.i === i)) ? a.mdHf : null),
      acted: () => {
        const G = g(),
          a = G.act;
        if (a && !a.ca && (isMd(0) || isMd(1))) G.mdC = [0, 1].map(s => (s !== a.s && isMd(s) && ployOn(s, 'Creeping Horror') && G.tp > 1 ? 1 : 0));
      },
      ployNo: (s, x) => (x.n === 'Creeping Horror' && isMd(s) && g().tp < 2 ? 'Not in the first Turning Point' : ''),
      ploy: (s, n, back) => {
        const G = g();
        if (!isMd(s)) return;
        if (n === 'Soul Feast' && G.mdS) {
          const o = opAt(s, G.mdS[0]);
          if (back) o.w = G.mdS[2];
          else {
            G.mdS[2] = o.w;
            log(`${o.name}: Soul Feast, ${heal(o, G.mdS[1])} wounds regained`);
          }
        }
      },
      shot: (att, o, as, ds, A, X, t, w0) => {
        if (X && X.ig6 && isMd(ds)) tokGive(o, 'mdou', 0);
        if (!att || !X || as === ds || !isMd(as) || !isTeamOp(att)) return;
        let w = w0, n = 0;
        for (let i = 0; i < (X.hitC || 0) + (X.hitN || 0) && w > 0; i++, n++) w -= i < X.hitC ? X.E.cd : X.E.nd;
        mdFeast(as, att, ds, o, n);
      },
      fought: (F, A0, D0) => {
        const d = D();
        [[A0, D0, 0, d.as, d.ds], [D0, A0, 1, d.ds, d.as]].forEach(([o, x, i, s, f]) => {
          if (!o || !x || !isMd(s) || !isTeamOp(o)) return;
          if ((F.ig6 || [])[i]) tokGive(o, 'mdou', 0);
          mdFeast(s, o, f, x, F.log.filter(l => l.s === i && /^[cn]$/.test(l.k)).length);
          if (!x.inc && x.w > 0) return;
          if (o.tpl === 'mdnf' && !o.inc) tokGive(o, 'mdou');
          if (o.tpl === 'mdch') log(`${o.name}: Soul Harvest${mdGain(s, mdApl(f, x))}`);
        });
      },
      inc: (s, o) => {
        if (o.tpl === 'mdsh' && isMd(s) && (g().mdW || [])[s]) mdPut('mdW', s, 0);
      },
      d3: d3Hook({ mdsv: (a, x, r) => `Soul Harvest: ${x.name} regains ${heal(x, r)} wounds` }),
      pickH: t => [0, 1].filter(isMd).map(s => mdCreepH(s) + (s !== t && t < 2 ? mdStopH(s, t) : '')).join(''),
      click: (k, t) => mdClick(k, t),
    },
  ),
});
/* ================= CODE ================= */
/* G.mdN[s] = Soul Harvest points;   G.mdP[s], G.mdW[s] = the Shadow Portal, Weave Darkness markers are in the killzone;   G.mdC[s] = 1: Creeping Horror can be used now, after an enemy activation;   G.mdV = {s, id, tp}: Harrowing Whispers against this operative, the dice is still open;
   o.mdW = Turning Point in which Harrowing Whispers was used against it;   G.mdF = {s, id}: the Dirgemaw is activated because of Haunting Focus, id = the enemy operative;   a.mdHf = [side, id] of that operative;   G.mdS = [id, wounds, wounds before] of Soul Feast */
const isMd = s => isT(s, 'mandrakes') && !gbNpo(s);
const MDWS = 'it is within shadow (within 1" of Heavy terrain not lower than it, base partly underneath Vantage terrain, or a Shadow Portal marker within control range)';
const mdPut = (k, s, v) => ((g()[k] = (g()[k] || [0, 0]).slice()), (g()[k][s] = v));
const mdH = s => ((g() || {}).mdN || [])[s] || 0;
const mdPor = s => !!((g() || {}).mdP || [])[s];
/* the APL stat now, with all changes; operatives without one count as 4 */
const mdApl = (s, o) => (o.nem || !o.apl ? 4 : aplOf(s, o));
function mdGain(s, apl) {
  const n = +apl >= 3 ? 2 : 1;
  mdPut('mdN', s, mdH(s) + n);
  return `, ${n} Soul Harvest point${n > 1 ? 's' : ''}`;
}
const mdPar = c => !!c.x && lstE(c.s, 'mdpp') === c.x.id && !((c.side ? c.d.cond.injA : c.d.cond.injD) && !noInj(1 - c.side));
/* n attack dice of the operative o have inflicted damage on x: Soul Feast is offered */
function mdFeast(s, o, f, x, n) {
  const G = g(),
    p = ployBy(s, 'Soul Feast'),
    v = n * mdApl(f, x);
  if (!p || !G.act || o.inc || o.w <= 0 || o.w >= o.mw || !v || G.used[s][p.id] || G.cp[s] < ployC(s, p)) return;
  G.mdS = [o.id, v];
  abPend('ploy', s, 'Soul Feast', `Only if the enemy operative was within 6": ${o.name} regains up to ${v} wounds.`, { op: o.id });
}
const mdBox = (s, n, t, b) => `<div class="box" style="border-color:${col(s)}"><h3 style="color:${col(s)}">${esc(pname(s))}: ${esc(n)}${nib(n, s)}</h3><p class="sm">${esc(t)}</p><div class="acts">${b}</div></div>`;
const mdCreep = s => ((g().mdC || [])[s] ? ownOps(s).filter(o => o.order === 'C' && !hasTok(o, 'mdcr')) : []);
const mdCreepH = s => (mdCreep(s).length ? mdBox(s, 'Creeping Horror', 'One of these operatives can perform a free Dash that starts and ends within shadow:', mdCreep(s).map(o => `<button data-a="f:mdcr" data-s="${s}" data-id="${esc(o.id)}">${esc(o.name)}</button>`).join('')) : '');
const mdWhis = (s, t) => (opTpl(s, 'mdnf') && readyNow(t).length > 1 ? readyNow(t).filter(o => o.mdW !== g().tp) : []);
/* the two rules that interrupt the activation of an enemy operative */
function mdStopH(s, t) {
  const G = g(),
    d = opTpl(s, 'mddi'),
    f = d && d.st === 'R' && readyNow(t).find(o => hasTok(o, 'mdhf') && o.mdW !== G.tp),
    L = mdWhis(s, t),
    v = G.mdV && G.mdV.s === s && G.mdV.tp === G.tp && L.find(o => o.id == G.mdV.id);
  return (
    (f ? mdBox(s, 'Haunting Focus', `If ${f.name} would be activated now, the Dirgemaw can be activated first:`, `<button data-a="f:mdhf" data-s="${s}" data-id="${esc(f.id)}">Activate the Dirgemaw first</button>`) : '') +
    (v
      ? mdBox(s, 'Harrowing Whispers', `${v.name}, APL ${aplOf(t, v)}: with a higher result it cannot be activated now.`, `<button class="pri" data-a="f:mdhr" data-s="${s}" data-v="r">🎲 Roll D6</button>${[1, 2, 3, 4, 5, 6].map(n => `<button class="mini" data-a="f:mdhr" data-s="${s}" data-v="${n}">${n}</button>`).join('')}<button data-a="f:mdho" data-s="${s}">Cancel</button>`)
      : L.length
        ? mdBox(s, 'Harrowing Whispers', `${pname(t)} would activate one of these operatives, and it is within 6" of the Nightfiend:`, L.map(o => `<button data-a="f:mdho" data-s="${s}" data-id="${esc(o.id)}">${esc(o.name)}<i>APL ${aplOf(t, o)}</i></button>`).join(''))
        : '')
  );
}
function mdClick(k, t) {
  if (!/^md(cr|hf|ho|hr)$/.test(k)) return false;
  const G = g(),
    s = +t.dataset.s,
    f = 1 - s;
  if (G.act || !isMd(s)) return false;
  if (k === 'mdcr') {
    const o = mdCreep(s).find(x => x.id == t.dataset.id);
    if (!o) return false;
    push();
    G.mdC = [0, 0];
    tokGive(o, 'mdcr');
    posMove(o);
    log(`${o.name}: Creeping Horror, free Dash action`);
    return true;
  }
  if (G.turn !== f || fireMode() !== 'pick') return false;
  if (k === 'mdho') {
    push();
    G.mdV = t.dataset.id ? { s, id: t.dataset.id, tp: G.tp } : null;
    return true;
  }
  if (k === 'mdhf') {
    const x = opAt(f, t.dataset.id),
      d = opTpl(s, 'mddi');
    if (!x || !d || d.st !== 'R' || !hasTok(x, 'mdhf')) return false;
    push();
    tokGive(x, 'mdhf', 0);
    G.mdF = { s, id: x.id };
    G.turn = s;
    G.force = { s, id: d.id, n: 'Haunting Focus' };
    x.mdW = G.tp;
    log(`${pname(s)}: Haunting Focus, ${d.name} is activated before ${x.name}`);
    return true;
  }
  const o = G.mdV && mdWhis(s, f).find(x => x.id == G.mdV.id);
  if (!o) return false;
  push();
  const r = t.dataset.v === 'r' ? d6() : +t.dataset.v,
    y = r > aplOf(f, o);
  G.mdV = null;
  o.mdW = G.tp;
  tokGive(o, 'mdhf', hasTok(o, 'mdhf') ? 1 : 0);
  log(`Harrowing Whispers: D6 = ${r}, ${o.name} ${y ? 'cannot be activated now' : 'can be activated'}`);
  if (y) scrSet(o, 1, 'Harrowing Whispers');
  return true;
}

/* teams/angel-of-death: Angels of Death: datacards, ploys, equipment and what the app does with them */
/* what the doctrines and the Chapter Tactics do */
const CDX = {
Devastator: 'Whenever a friendly Angels of Death operative is shooting an operative more than 6" from it, its weapons have Balanced.',
  Tactical: 'Whenever a friendly Angels of Death operative is shooting an operative within 6" of it, its weapons have Balanced.',
  Assault: 'Whenever a friendly Angels of Death operative is fighting or retaliating, its weapons have Balanced.',
};
const CTX = {
  Aggressive:
    "This operative's melee weapons have Rending: if you retain any critical successes, you can retain one of your normal successes as a critical success instead.",
  Dueller:
    'Whenever this operative is fighting or retaliating, each of your normal successes can block one unresolved critical success (unless the enemy operative\'s weapon has Brutal).',
  Resolute: "You can ignore any changes to this operative's APL stat, and it isn't affected by the Shock weapon rule of enemy operatives.",
  Stealthy:
    'Whenever an operative is shooting this operative, if you can retain any cover saves, you can do one of these: retain one additional cover save, or retain one cover save as a critical success instead. Not cumulative with improved cover saves from Vantage terrain.',
  Mobile: 'This operative can perform the Fall Back action for 1 less AP. It can also perform the Charge action while within control range of an enemy operative, and can leave that control range to do so; the normal requirements for the move then apply.',
  Hardy: 'Whenever an operative is shooting this operative, defence dice results of 5+ are critical successes.',
  Sharpshooter:
    'Whenever this operative is shooting during an activation in which it hasn\'t performed the Charge, Fall Back or Reposition action, its bolt weapons have Accurate 1 and Severe. Not when counteracting: that is no activation.',
  'Siege Specialist': "This operative's ranged weapons have Saturate. Whenever it is fighting or retaliating, enemy operatives cannot assist.",
};
function ctDet(list) {
  list = (list && list.length ? list : Object.keys(CTX)).filter(k => CTX[k]);
  return `<div class="ctds">${list.map(k => `<details class="ctd"><summary>${esc(k)}</summary><p>${esc(CTX[k])}</p></details>`).join('')}</div>`;
}
const HBP = ['Heavy bolt pistol', 'R', 4, 3, 3, 4, 'Range 8", Piercing Crits 1'],
  ABR = ['Auto bolt rifle', 'R', 4, 3, 3, 4, 'Torrent 1"'],
  BR = ['Bolt rifle', 'R', 4, 3, 3, 4, 'Piercing Crits 1'],
  SBH = ['Stalker bolt rifle (heavy)', 'R', 4, 3, 3, 5, 'Heavy (Dash only), Lethal 5+, Piercing Crits 1'],
  SBM = ['Stalker bolt rifle (mobile)', 'R', 4, 3, 3, 4, ''];
addTeam('angel-of-death', {
  data: {
    arch: ['Seek & Destroy', 'Security'],
    about: 'Space Marines of a loyal Chapter: few, tough and good at everything. Two Chapter Tactics adapt them to your style, and each operative can shoot twice or fight twice in an activation.',
    size: 6,
    sel: '1 leader (Assault Intercessor Sergeant, Intercessor Sergeant or Space Marine Captain) and 5 from Assault Intercessor Grenadier, Assault Intercessor Warrior, Eliminator Sniper, Heavy Intercessor Gunner, Intercessor Gunner, Intercessor Warrior. Other than Warriors, each only once.',
    ops: [
      {
        k: 'cap',
        n: 'Space Marine Captain',
        apl: 3,
        mv: 6,
        sv: 3,
        w: 15,
        base: 40,
        lead: 1,
        wp: [PP, PS, ['Power fist', 'M', 5, 3, 5, 7, 'Brutal']],
        ab: [
          [
            'Heroic Leader',
            'Once per Turning Point, do one of the following. (1) Use a Firefight Ploy for 0CP if this operative is the specified operative (excluding Command Re-roll). (2) Use the Combat Doctrine Strategy Ploy when you activate a friendly Angels of Death operative: pay its CP as normal, and not if you have already used it this Turning Point. (3) Use the Adjust Doctrine Firefight Ploy for 0CP. Options 2 and 3 require this operative to be in the killzone and not within control range of enemy operatives.',
          ],
          ['Iron Halo', 'Once per battle, when an attack dice inflicts Normal Dmg on this operative, you can ignore that damage.'],
        ],
      },
      {
        k: 'asg',
        n: 'Assault Intercessor Sergeant',
        apl: 3,
        mv: 6,
        sv: 3,
        w: 15,
        base: 32,
        lead: 1,
        lo: [[['Hand flamer', 'Heavy bolt pistol'], ['Chainsword', 'Power fist', 'Power weapon', 'Thunder hammer']], [['Plasma pistol'], ['Chainsword']]],
        wp: [
          ['Hand flamer', 'R', 4, 2, 3, 3, 'Range 6", Saturate, Torrent 1"'],
          HBP,
          PP,
          PS,
          ['Chainsword', 'M', 5, 3, 4, 5, ''],
          ['Power fist', 'M', 5, 4, 5, 7, 'Brutal'],
          ['Power weapon', 'M', 5, 3, 4, 6, 'Lethal 5+'],
          ['Thunder hammer', 'M', 5, 4, 5, 6, 'Shock, Stun'],
        ],
        ab: [
          [
            'Doctrine Warfare',
            'While this operative is in the killzone, you can do each of these once per battle: use Combat Doctrine and select Assault for 0CP; use Combat Doctrine and select Tactical for 0CP.',
          ],
          ['Chapter Veteran', 'Select one additional Chapter Tactic.'],
        ],
      },
      {
        k: 'isg',
        n: 'Intercessor Sergeant',
        apl: 3,
        mv: 6,
        sv: 3,
        w: 15,
        base: 32,
        lead: 1,
        lo: [[['Auto bolt rifle', 'Bolt rifle', 'Stalker bolt rifle'], ['Chainsword', 'Fists', 'Power fist', 'Power weapon', 'Thunder hammer']]],
        wp: [
          ABR,
          BR,
          SBH,
          SBM,
          ['Chainsword', 'M', 4, 3, 4, 5, ''],
          FI,
          ['Power fist', 'M', 4, 4, 5, 7, 'Brutal'],
          ['Power weapon', 'M', 4, 3, 4, 6, 'Lethal 5+'],
          ['Thunder hammer', 'M', 4, 4, 5, 6, 'Shock, Stun'],
        ],
        ab: [
          [
            'Doctrine Warfare',
            'While this operative is in the killzone, you can do each of these once per battle: use Combat Doctrine and select Devastator for 0CP; use Combat Doctrine and select Tactical for 0CP.',
          ],
          ['Chapter Veteran', 'Select one additional Chapter Tactic.'],
        ],
      },
      {
        k: 'aig',
        n: 'Assault Intercessor Grenadier',
        apl: 3,
        mv: 6,
        sv: 3,
        w: 14,
        base: 32,
        gren: ['frag', 'krak'],
        wp: [HBP, ['Chainsword', 'M', 5, 3, 4, 5, '']],
        ab: [['Grenadier', "This operative can use frag and krak grenades, even if you did not select them as equipment. Doing so doesn't count towards their limited uses. When it does, improve the Hit stat of that weapon by 1."]],
      },
      {
        k: 'aiw',
        n: 'Assault Intercessor Warrior',
        apl: 3,
        mv: 6,
        sv: 3,
        w: 14,
        base: 32,
        multi: 1,
        wp: [HBP, ['Chainsword', 'M', 5, 3, 4, 5, '']],
        ab: [],
      },
      {
        k: 'hig',
        n: 'Heavy Intercessor Gunner',
        apl: 3,
        mv: 5,
        sv: 3,
        w: 18,
        base: 40,
        wp: [
          BP,
          ['Heavy bolter (focused)', 'R', 5, 3, 4, 5, 'Piercing Crits 1'],
          ['Heavy bolter (sweeping)', 'R', 4, 3, 4, 5, 'Piercing Crits 1, Torrent 1"'],
          FI,
        ],
        ab: [],
      },
      {
        k: 'ig',
        n: 'Intercessor Gunner',
        apl: 3,
        mv: 6,
        sv: 3,
        w: 14,
        base: 32,
        lo: [[['Auto bolt rifle', 'Bolt rifle', 'Stalker bolt rifle']]],
        wp: [
          ABR,
          ['Aux. grenade launcher (frag)', 'R', 4, 3, 2, 4, 'Blast 2"'],
          ['Aux. grenade launcher (krak)', 'R', 4, 3, 4, 5, 'Piercing 1'],
          BR,
          SBH,
          SBM,
          FI,
        ],
        ab: [],
      },
      { k: 'iw', n: 'Intercessor Warrior', apl: 3, mv: 6, sv: 3, w: 14, base: 32, multi: 1, lo: [[['Auto bolt rifle', 'Bolt rifle', 'Stalker bolt rifle']]], wp: [ABR, BR, SBH, SBM, FI], ab: [] },
      {
        k: 'es',
        n: 'Eliminator Sniper',
        apl: 3,
        mv: 7,
        sv: 3,
        w: 12,
        base: 40,
        wp: [
          BP,
          ['Bolt sniper rifle (executioner)', 'R', 4, 2, 3, 4, 'Heavy (Dash only), Saturate, Seek Light, Silent'],
          ['Bolt sniper rifle (hyperfrag)', 'R', 4, 2, 2, 4, 'Blast 1", Heavy (Dash only), Silent'],
          ['Bolt sniper rifle (mortis)', 'R', 4, 2, 3, 3, 'Devastating 3, Heavy (Dash only), Piercing 1, Silent'],
          FI,
        ],
        ab: [
          [
            'Camo Cloak',
            "Whenever an operative is shooting this operative, ignore the Saturate weapon rule. This operative has the Stealthy Chapter Tactic. If you also selected Stealthy as a primary or secondary Chapter Tactic, it can use both options of that tactic: with a cover save, it retains two cover saves, one normal success and one critical success.",
          ],
          [
            'Optics (1AP)',
            'Until the start of this operative\'s next activation, whenever it is shooting, enemy operatives cannot be obscured. Not while within control range of an enemy operative.',
          ],
        ],
      },
    ],
    fac: [
      [
        'Chapter Tactics',
        'When selecting your kill team, select a primary and a secondary Chapter Tactic. All friendly Angels of Death operatives have both for the battle. Multiple instances of the same Chapter Tactic are not cumulative.',
      ],
      [
        'Astartes',
        'During its activation, each friendly Angels of Death operative can perform either two Shoot actions or two Fight actions. With two Shoot actions, a bolt weapon must be selected for at least one of them. If both use the bolt sniper rifle, or both use the heavy bolter, the second action costs 1 additional AP. Each friendly Angels of Death operative can counteract regardless of its order.',
      ],
    ],
    /* the team has the Astartes rule; what the weapons of two Shoot actions have to be: shot2 in rules/action-limits */
    ast: { one: 'bolt', t: 'a bolt weapon', more: '^(heavy bolter|bolt sniper rifle)' },
    ploys: [
      ['Combat Doctrine', 'S', 'Select Devastator, Tactical or Assault: matching weapons gain Balanced.'],
      ['And They Shall Know No Fear', 'S', 'Ignore stat changes from being injured.'],
      ['Adaptive Tactics', 'S', 'Change the secondary Chapter Tactic until the end of the Turning Point.'],
      ['Indomitus', 'S', 'With 2+ fails in defence, discard one and retain another as a normal success.'],
      ['Adjust Doctrine', 'F', 'Change Combat Doctrine during the activation.'],
      ['Transhuman Physiology', 'F', 'When being shot at, retain one normal save as a critical success.'],
      ['Shock Assault', 'F', 'After a Charge, the melee weapon gains Shock; the first critical success inflicts +1 damage (max. 7).'],
      ['Wrath of Vengeance', 'F', 'When counteracting, one additional, different 1AP action.'],
    ],
    eq: [
      [
        'Purity Seals',
        'Once per Turning Point when shooting, fighting or retaliating: with two or more fails, discard one and retain another as a normal success.',
        { tp: 1 },
      ],
      ['Chapter Reliquaries', 'Wrath of Vengeance costs 0CP with an Engage order.'],
      [
        'Tilting Shields',
        'Once per Turning Point, when he fights or retaliates, after the enemy rolls their attack dice (before re-rolls): the enemy can only retain unmodified 6s as critical successes in this sequence (no Lethal, Rending or Severe).',
        { tp: 1 },
      ],
      ['Auspex', 'Once per Turning Point when shooting: enemy operatives within 8" are not obscured.', { tp: 1 }],
    ],
  },
  tokens: [
    { k: 'halo', f: 'ihU', n: 'Iron Halo', t: 'No more damage can be ignored with it in this battle.', sym: 'shield', col: '#ffd34d', on: 'own', op: ['cap'], used: 1, c: 'A', ab: 1 },
  ],
  PLOYX: {
    'Combat Doctrine': {
      k: 'Select a doctrine: matching weapons gain Balanced.',
      e: [
        "Select a doctrine. Until the end of the TP, your Angels of Death operatives' weapons have Balanced while the doctrine applies.",
        'Devastator: when shooting a target more than 6" away.',
        'Tactical: when shooting a target within 6".',
        'Assault: when fighting and retaliating.',
      ],
      x: 'With the Adjust Doctrine Firefight Ploy you change the doctrine during an activation, provided you used Combat Doctrine this TP.',
      ch: [
        ['Devastator', 'Shooting, target more than 6" away'],
        ['Tactical', 'Shooting, target within 6"'],
        ['Assault', 'Fighting and retaliating'],
      ],
      dnc: {
        Devastator: ['s', 'Target more than 6" away: the weapon has Balanced.', 'a'],
        Tactical: ['s', 'Target within 6": the weapon has Balanced.', 'a'],
        Assault: ['f', 'When fighting and retaliating, the weapon has Balanced.', 'ad'],
      },
      apc: { Devastator: [['s', 'a', 'bal']], Tactical: [['s', 'a', 'bal']], Assault: [['f', 'ad', 'bal']] },
    },
    'And They Shall Know No Fear': {
      k: 'Ignore stat changes from being injured.',
      e: [
        'Until the end of the TP, ignore all stat changes your Angels of Death operatives receive from being injured, including those of their weapons. Injured operatives move and hit like uninjured ones.',
      ],
      m: 'sf',
      r: 'ad',
      dn: "Injured Angels of Death operatives roll without the Hit penalty. “Injured” is set accordingly for operatives of this game.",
    },
    'Adaptive Tactics': {
      k: 'Change the secondary Chapter Tactic until the end of the TP.',
      e: [
        'Swap your secondary Chapter Tactic for another one.',
        'At the end of the TP, the original secondary Chapter Tactic applies again.',
      ],
      ch: [
        ['Aggressive', 'Melee weapons Rending'],
        ['Dueller', 'normal successes block crits'],
        ['Resolute', 'Ignore APL changes and Shock'],
        ['Stealthy', 'better cover save'],
        ['Mobile', 'Cheaper Fall Back, Charge from control range'],
        ['Hardy', 'saves of 5+ are critical'],
        ['Sharpshooter', 'Bolt weapons Accurate 1 and Severe'],
        ['Siege Specialist', 'Saturate, no enemy assists'],
      ],
      x: "The Chapter Tactics in brief: Aggressive gives melee weapons Rending. Dueller: when fighting or retaliating, each normal success can block an unresolved critical success (not against Brutal). Resolute: ignore APL changes, Shock has no effect. Stealthy: when being shot at, retain one additional cover save or one cover save as a critical success (not combined with the Vantage bonus). Mobile: Fall Back costs 1 less AP, Charge is possible even from within enemy control range. Hardy: when being shot at, defence dice results of 5+ are critical successes. Sharpshooter: bolt weapons have Accurate 1 and Severe if the operative hasn't performed a Charge, Fall Back or Reposition during this activation. Siege Specialist: ranged weapons have Saturate; when fighting or retaliating, enemy operatives cannot assist.",
      dnc: {
        Aggressive: ['f', 'Melee weapons have Rending.', 'ad'],
        Dueller: ['f', 'Normal successes can block unresolved critical successes (not against Brutal).', 'ad'],
        Stealthy: ['s', 'With a cover save: retain one additional cover save or one as a critical success.', 'd'],
        Hardy: ['s', 'Defence dice results of 5+ are critical successes: tick “Critical save on 5+”.', 'd'],
        Sharpshooter: ['s', 'Bolt weapon, no Charge, Fall Back or Reposition this activation, not when counteracting: Accurate 1 and Severe.', 'a'],
        'Siege Specialist': ['sf', 'Shooting: Saturate. Melee: enemy operatives cannot assist.', 'ad'],
      },
    },
    Indomitus: {
      k: 'With 2+ fails in defence: discard one, retain another as a normal save.',
      e: [
        'Until the end of the TP: when one of your Angels of Death operatives is shot at and you roll two or more fails, discard one of them and retain another as a normal success.',
      ],
      m: 's',
      r: 'd',
      dn: 'Two or more failed saves: set one of them to a normal success in the result.',
    },
    'Adjust Doctrine': {
      k: 'Change Combat Doctrine during an activation.',
      w: 'During the activation of an Angels of Death operative, before or after an action.',
      e: ['Only if you used Combat Doctrine this TP.', 'You change the selected doctrine. It applies to your team immediately.'],
      x: 'Select the new doctrine at Combat Doctrine (Gambit step or Ploys tab).',
    },
    'Transhuman Physiology': {
      k: 'When being shot at, retain one of your normal successes as a critical success.',
      w: 'When an Angels of Death operative is shot at, in the Roll Defence Dice step.',
      e: ['You retain one of your normal successes as a critical success.'],
      m: 's',
      r: 'd',
      dn: 'One normal save counts as critical.',
    },
    'Shock Assault': {
      k: 'After a Charge: Shock and +1 damage on the first strike.',
      w: 'An Angels of Death operative performs the Fight action during an activation in which it performed a Charge, at the start of resolving the attack dice.',
      e: ['Until the end of the action, its melee weapon has Shock.', 'The first strike in this sequence inflicts 1 more damage (max. 7).'],
      m: 'f',
      r: 'a',
      dn: 'Charged: Shock, first strike +1 damage.',
    },
    'Wrath of Vengeance': {
      k: 'When counteracting, a second, different 1AP action.',
      w: 'When an Angels of Death operative counteracts.',
      e: ['It can additionally perform another 1AP action for free.', 'Both actions must be different.'],
    },
  },
  MOM: {
    'Adjust Doctrine': { at: 'act', if: a => (a.ca ? NOCA : S.cfg.p[a.s].ploys.some(x => x.n === 'Combat Doctrine' && g().used[a.s][x.id]) ? '' : 'Combat Doctrine was not used in this Turning Point') },
    'Transhuman Physiology': { at: 'def', by: 'd', m: 's', if: () => (atkNum('dn') ? '' : 'No normal success to change') },
    'Shock Assault': { at: 'roll2', by: 'a', m: 'f', if: a => (a.ca ? NOCA : didAct(a, 'chg') ? '' : 'Only after a Charge in this activation') },
    'Wrath of Vengeance': { at: 'act', ca: 1, if: a => (a.acts.length > 1 ? 'Already two actions' : '') },
  },
  SPCOND: {
    /* while it is injured the ploy is listed with the injury */
    'And They Shall Know No Fear': (s, o) => (isInj(o) ? null : 'it is injured'),
    'Combat Doctrine': (s, o, ps, ch) => ({ Devastator: 'shooting a target more than 6" away', Tactical: 'shooting a target within 6"', Assault: 'fighting or retaliating' })[ch] || null,
  },
  SPTXT: {
    'And They Shall Know No Fear': 'the changes to its stats are ignored',
    'Combat Doctrine': 'its weapons have Balanced',
  },
  FEX: {
    'Purity Seals': [
      'Once per TP, when an Angels of Death operative shoots, fights or retaliates and you have two or more fails: discard one of them and retain another as a normal success.',
    ],
    'Chapter Reliquaries': ['The Wrath of Vengeance Firefight Ploy costs 0CP if the specified operative has an Engage order.'],
    'Tilting Shields': [
      'Once per TP, when an Angels of Death operative fights or retaliates, after the enemy rolls its attack dice and before re-rolls.',
      'In this sequence, the enemy cannot retain results lower than 6 as critical successes, e.g. through Lethal, Rending or Severe.',
    ],
    Auspex: [
      'Once per TP, when an Angels of Death operative performs the Shoot action and selects a valid target.',
      'Until the end of the activation or counteraction, enemy operatives within 8" of it are not obscured.',
    ],
  },
  UACT: {
    es: [['opt', 'Optics']],
  },
  UTX: {
    opt: "Until the start of its next activation, whenever it's shooting, enemy operatives cannot be obscured. Not within enemy control range.",
  },
  FREEFX: {
    Aggressive: [['f', 'ad', { wr: { ren: 1 } }]],
    Dueller: [['f', 'ad', { 'ct:Dueller': 1 }]],
    Resolute: [['f', 'ad', { 'ct:Resolute': 1 }]],
    Stealthy: { 'additional cover save': [['s', 'd', { 'ct:Stealthy': 'extra' }]], 'critical cover save': [['s', 'd', { 'ct:Stealthy': 'crit' }]] },
    Hardy: [['s', 'd', { 'ct:Hardy': 1 }]],
    Sharpshooter: [['s', 'a', { wr: { acc: 1, sev: 1 } }]],
    'Siege Specialist': [['s', 'a', { wr: { sat: 1 } }], ['f', 'ad', { 'ct:Siege Specialist': 1 }]],
    'And They Shall Know No Fear': [['s', 'a', { noinj: 1 }], ['f', 'ad', { noinj: 1 }]],
    'Adaptive Tactics': 0,
    Indomitus: [['s', 'd', { 'ploy:Indomitus': 1 }]],
    'Transhuman Physiology': [['s', 'd', { fx: 'trans' }]],
    'Shock Assault': [['f', 'a', { fx: 'sho', wr: { sho: 1 } }]],
    'Purity Seals': [['s', 'a', { seal: 1 }], ['f', 'ad', { seal: 1 }]],
    'Tilting Shields': [['f', 'ad', { tilt: 1 }]],
    Auspex: [['s', 'a', { noobs: 1 }]],
    Optics: [['s', 'a', { noobs: 1 }]],
    'Iron Halo': [['s', 'd', { ih: 1 }], ['f', 'ad', { ih: 1 }]],
    Grenadier: [['s', 'a', { hit: -1 }]],
    'Camo Cloak': { 'additional cover save': [['s', 'd', { 'op:es': 1, 'ct:Stealthy': 'extra' }]], 'critical cover save': [['s', 'd', { 'op:es': 1, 'ct:Stealthy': 'crit' }]] },
  },
  hooks: {
    sel: i => ctSelH(i),
    selWhy: i => (isT(i, 'angel-of-death') && !(S.cfg.p[i].ct1 && S.cfg.p[i].ct2) ? 'Select the Chapter Tactics for ' + pname(i) + '.' : ctVetWhy(i)),
    ways: aodWays,
    gambit: s => (isT(s, 'angel-of-death') && S.cfg.p[s].ct1 ? `<p class="sm">Chapter Tactics: <b>${esc(ctAct(s).join(', '))}</b>${ib('cts|' + s, 'Explain Chapter Tactics')}</p>` : ''),
    say: (a, o) => [
      ctO(a.s, o, 'Mobile') && `<b>Mobile:</b> Fall Back costs 1 less AP${o.order === 'C' ? '' : '; can Charge while within control range of an enemy operative'}.`,
      ctO(a.s, o, 'Resolute') && '<b>Resolute:</b> changes to its APL stat are ignored.',
    ].filter(Boolean),
    less: (a, o, k, c) => (k === 'fb' && ctO(a.s, o, 'Mobile') ? [Math.max(0, c - 1)] : null),
    rule(side, o, k) {
      const d = D(),
        s = side ? d.ds : d.as;
      if (d.mode === 'fight') return k === 'ren' && ctO(s, o, 'Aggressive') ? 1 : 0;
      return !side && ((k === 'sat' && ctO(s, o, 'Siege Specialist')) || ((k === 'acc' || k === 'sev') && frSharp())) ? 1 : 0;
    },
    notes(side, o, w) {
      const d = D(),
        s = side ? d.ds : d.as,
        L = [];
      if (d.mode === 'fight') {
        if (ctO(s, o, 'Aggressive') && !w.r.ren) L.push(['Aggressive (Chapter Tactic)', 'Melee weapons have Rending']);
      } else if (!side) {
        if (ctO(s, o, 'Siege Specialist') && !w.r.sat) L.push(['Siege Specialist (Chapter Tactic)', 'Ranged weapons have Saturate']);
        if (frSharp()) L.push(['Sharpshooter (Chapter Tactic)', 'Bolt weapon, no Charge, Fall Back or Reposition: Accurate 1 and Severe']);
      }
      return L;
    },
    saves: ctStealth,
    optTop: ctOpt,
    boxSay: (w, o) => (o.tpl === 'es' && w && D().mode === 'shoot' ? ['<b>Camo Cloak:</b> Saturate is ignored, it has the Stealthy Chapter Tactic.'] : []),
  },
});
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
/* Chapter Veteran: the kill team has a Sergeant, who gets one more Chapter Tactic */
const ctVet = i => isT(i, 'angel-of-death') && S.cfg.p[i].roster.some(r => /^(asg|isg)$/.test(r.tpl));
const ctVetWhy = i => (ctVet(i) && !S.cfg.p[i].ctv ? 'Select the additional Chapter Tactic of the Sergeant (Chapter Veteran) for ' + pname(i) + '.' : '');
function frCtTxt(s) {
  const c = ctAct(s);
  return c.length ? ' (selected: ' + c.join(', ') + ')' : '';
}
/* the target: two or more fails, one of them becomes a normal success */
const indomOn = () => ployDice(1, 'angel-of-death', 'Indomitus');
function ctSelH(i) {
  const p = S.cfg.p[i];
  if (!isT(i, 'angel-of-death')) return '';
  const o = (k, n, info) =>
    ruleSel(Object.keys(CTX).map(x => [x, ib('ctx|' + x, x + ' explain')]), p[k] || '', `data-fr="${k}" data-i="${i}"`, n, info),
    all = ib('cts|' + i, 'Explain Chapter Tactics');
  const vet = ctVet(i),
    same = [p.ct1, p.ct2, vet && p.ctv].filter(Boolean);
  return `${o('ct1', 'Primary Chapter Tactic', all)}${o('ct2', 'Secondary Chapter Tactic', all)}${vet ? o('ctv', 'Chapter Veteran (Sergeant only)', nib('Chapter Veteran', i)) : ''}${new Set(same).size < same.length ? '<p class="hint">Select different Chapter Tactics: having the same one twice changes nothing.</p>' : ''}`;
}
/* Sharpshooter: applies to this shot, or a box for what it depends on */
function ctOpt(w) {
  const d = D(),
    shoot = d.mode === 'shoot',
    s = w ? d.ds : d.as,
    ct = ctAct(s);
  let h = ct.length ? `<p class="hint">Chapter Tactics: ${ct.map(esc).join(', ')}</p>` : '';
  if (!w && shoot && ctO(s, dOp(0), 'Sharpshooter') && /bolt/i.test(d.aw.n || '')) {
    if (frActOf())
      h += `<p class="hint">Sharpshooter: ${frMoved() ? `not active (${frMoved()})` : 'active'}</p>`;
    else
      h += `<label class="ckl"><input type="checkbox" data-df="cond.mvd" ${d.cond.mvd ? 'checked' : ''}> Charge, Fall Back or Reposition performed this activation, or it counteracts (Sharpshooter)</label>`;
  }
  return h;
}
/* Stealthy, with a Camo Cloak also a critical save */
function ctStealth(cs, cc, n, vimp) {
  const d = D(),
    o = dOp(1);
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
/* Doctrine Warfare and Heroic Leader: other ways to use a ploy */
function aodWays(s, x) {
  if (!isT(s, 'angel-of-death')) return [];
  const G = g(),
    a = G.act,
    L = [],
    has = k => alive(s).some(o => o.tpl === k),
    own = !!a && a.s === s;
  const hero = has('cap') && (G.hlTP || {})[s] !== G.tp;
  if (x.n === 'Combat Doctrine') {
    /* Doctrine Warfare: each of these doctrines once per battle for 0CP */
    const free = [...new Set((has('asg') ? ['Assault', 'Tactical'] : []).concat(has('isg') ? ['Devastator', 'Tactical'] : []))].filter(v => !((G.dw || [])[s] || {})[v]);
    if (G.step === 'gambit') free.forEach(v => L.push({ k: 'dw', v, n: 'Doctrine Warfare: ' + v, c: 0 }));
    /* Heroic Leader: when an operative is activated */
    if (G.step === 'fire' && hero && own && !a.ca && !a.acts.length)
      ['Devastator', 'Tactical', 'Assault'].forEach(v => L.push({ k: 'hl', v, n: v, c: free.includes(v) ? 0 : +x.c }));
  } else if (x.t === 'F' && hero && a && !freeP(s, x)) {
    const n = x.n + ': Heroic Leader';
    if (x.n === 'Adjust Doctrine') L.push({ k: 'hl', n: n + ' (Captain not within enemy control range)', c: 0 });
    else if (own ? G.ops[s].find(o => o.id == a.id).tpl === 'cap' : a.atk && !a.atk.hand && (dOp(1) || {}).tpl === 'cap') L.push({ k: 'hl', n, c: 0 });
    else if (!own && a.atk && a.atk.hand) L.push({ k: 'hl', n: n + ' (for the Captain)', c: 0 });
  }
  return L;
}

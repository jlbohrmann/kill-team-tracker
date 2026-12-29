/* teams/vespid-stingwings: Vespid Stingwings: datacards, ploys, equipment; Communion points, FLY and Neutron Charge, Skytorch Assault, Neutron Fragment and Fallout */
const VSC = ['Claws', 'M', 3, 4, 3, 4, ''];
addTeam('vespid-stingwings', {
  data: {
    arch: ['Recon', 'Seek & Destroy'],
    about: 'Winged insect warriors who fight for the T’au. Very mobile thanks to FLY, with neutron weapons that pierce armour; Communion points keep them under control.',
    size: 11,
    sel: '1 Strain Leader, 1 Oversight Drone and 9 from Longsting, Shadestrain, Skyblast, Swarmguard, Warrior. Other than Warriors, each only once.',
    ops: [
      {
        k: 'vssl',
        n: 'Strain Leader',
        apl: 2,
        mv: 6,
        sv: 5,
        w: 10,
        base: 28,
        lead: 1,
        must: 1,
        wp: [['Neutron blaster', 'R', 4, 3, 3, 3, 'Devastating 2'], VSC],
        ab: [
          [
            'Communion Helm',
            'Once during each of its activations, one of these: spend 1 Communion point for free; or spend 1 Communion point and select one other friendly Vespid Stingwing within 3" of it, which can immediately perform a free 1AP mission action. That action still costs its own Communion point, and the Convergence Stimulant cannot avoid that.',
          ],
          [
            'Commune',
            'When you select your operatives, also select one Vespid Stingwing Strategy Ploy. While this operative is in the killzone and not within control range of an enemy operative, that ploy costs you 0CP.',
          ],
        ],
      },
      {
        k: 'vsdr',
        n: 'Oversight Drone',
        apl: 2,
        mv: 8,
        sv: 2,
        w: 5,
        base: 25,
        must: 1,
        solo: 1,
        wp: [['Ram', 'M', 3, 5, 1, 2, '']],
        ab: [
          [
            'Evasive Drone',
            'It can only perform the Aerial Guidance, Charge, Dash, Fall Back, Fight and Reposition actions. For control of markers its APL stat counts 1 lower. For visibility its disc counts as its head. With a Conceal order and in cover it cannot be selected as a valid target, except by an operative within 2". Piercing is ignored when it is shot at.',
          ],
          [
            'Aerial Guidance (1AP)',
            'SUPPORT. Until the start of its next activation, other friendly Vespid Stingwings within 6" of it have Lethal 5+ and Saturate when they shoot an enemy operative visible to it. No effect while it is within control range of an enemy operative, and it cannot perform the action there.',
          ],
        ],
      },
      {
        k: 'vslo',
        n: 'Longsting',
        apl: 2,
        mv: 6,
        sv: 5,
        w: 9,
        base: 28,
        wp: [
          ['Neutron rail rifle (standard)', 'R', 4, 4, 4, 4, 'Devastating 2, Neutron Fragment'],
          ['Neutron rail rifle (aimed)', 'R', 4, 3, 4, 4, 'Devastating 2, Heavy (Dash only), Lethal 5+, Neutron Fragment'],
          VSC,
        ],
        ab: [
          [
            'Neutron Fragment',
            'Weapon rule of the neutron rail rifle. If the target is not incapacitated, but at least one attack dice was resolved against it, it gains a Neutron Fragment token. Whenever an operative with such tokens is activated, it suffers D3 damage for each of them, rolled separately.',
          ],
        ],
      },
      {
        k: 'vssh',
        n: 'Shadestrain',
        apl: 2,
        mv: 6,
        sv: 3,
        w: 9,
        base: 28,
        wp: [
          ['Neutron sting', 'R', 4, 4, 3, 3, 'Range 8", Devastating 2'],
          ['Neutron grenade', 'R', 4, 4, 3, 3, 'Range 6", Blast 2", Devastating 2, Limited 1, Saturate'],
          VSC,
        ],
        ab: [
          [
            'Ghost Rig',
            'While it has a Conceal order, it cannot be selected as a valid target by an operative more than 6" away. It can still be hit when it is not the selected target, for example as a secondary target of Blast.',
          ],
          [
            'Camouflaged',
            'When it is shot at, Piercing is ignored and all its cover saves are retained as critical successes. No effect when it is not the selected target, for example as a secondary target of Blast.',
          ],
        ],
      },
      {
        k: 'vssk',
        n: 'Skyblast',
        apl: 2,
        mv: 6,
        sv: 5,
        w: 9,
        base: 28,
        wp: [['Neutron grenade launcher', 'R', 4, 4, 3, 3, 'Blast 2", Devastating 2, Neutron Bombardment'], VSC],
        ab: [
          [
            'Neutron Fallout',
            'Its neutron grenade launcher places a Neutron Fallout marker within control range of the primary target (Neutron Bombardment). Once during each enemy operative’s activation, as soon as that operative is within 2" of such a marker, it suffers D3 damage. Several markers are not cumulative.',
          ],
        ],
      },
      {
        k: 'vssw',
        n: 'Swarmguard',
        apl: 2,
        mv: 6,
        sv: 5,
        w: 9,
        base: 28,
        wp: [['Flamer (standard)', 'R', 4, 2, 3, 3, 'Range 8", Saturate, Torrent 2"'], ['Flamer (skytorch)', 'R', 4, 2, 3, 3, 'Saturate, Torrent 0", Skytorch'], VSC],
        ab: [
          [
            'Skytorch Assault (2AP)',
            'It performs a free Reposition, in which it has to FLY and can be set up 2" further away, and then a free Shoot action with the skytorch profile only. Not with a Conceal order or within control range of an enemy operative.',
          ],
        ],
      },
      {
        k: 'vswa',
        n: 'Warrior',
        apl: 2,
        mv: 6,
        sv: 5,
        w: 9,
        base: 28,
        multi: 1,
        wp: [['Neutron blaster', 'R', 4, 4, 3, 3, 'Devastating 2'], VSC],
        ab: [['Warrior Instincts', 'Its neutron blaster has Accurate 1 if you spend no Communion points while it shoots the target.']],
      },
    ],
    fac: [
      [
        'Communion',
        'In the Ready step you lose your Communion points and gain D3 new ones, plus 1 if your Oversight Drone is in the killzone. They are used by all your operatives except the Oversight Drone. Shoot: only the closest enemy operative within 8" can be the target (not counting those within control range of friendly Vespid Stingwings), unless you spend 1 point; with Blast and Torrent this applies to the first target only. Charge: it has to end within control range of the closest enemy operative it can reach, unless you spend 1 point. Pick Up Marker and mission actions (not Breach and Operate Hatch) cost 1 point each. When it shoots, you can spend 1 point, no more, to re-roll one attack dice.',
      ],
      [
        'Neutron Charge',
        'After one of your operatives has moved or used FLY, its weapons with “neutron” in their name have Piercing 1 until the end of the Turning Point.',
      ],
      [
        'FLY',
        'When one of your operatives performs an action in which it moves, it can FLY instead: take it off and set it up again within its Move stat horizontally (3" for a Dash) of where it was, not within control range of an enemy operative unless it is a Charge. A Charge with FLY has no additional distance.',
      ],
    ],
    ploys: [
      ['Hardened Exoskeleton', 'S', 'In melee, Normal Dmg of 4 or more inflicts 1 less on your operatives.'],
      ['Aerial Agility', 'S', 'Against operatives that moved or counteract, ignore one Normal Dmg attack dice on a 5+.'],
      ['Airborne Predators', 'S', 'Balanced after moving during the activation.'],
      ['Sting', 'S', 'Claws: Hit stat 1 better, Lethal 5+ and Shock.'],
      ['Ocelli', 'F', 'After FLY: benefits of Vantage terrain when shooting.'],
      ['Darting Flight', 'F', 'Reposition D3" further, but no Shoot or Fight this Turning Point.'],
      ['Neutron Overload', 'F', 'Critical success of a neutron weapon within 4": D3 additional damage.'],
      ['Vicious Venom', 'F', 'Strike with a critical success: D3 additional damage.'],
    ],
    eq: [
      ['Neurostimulant', 'When you gain Communion points, roll two D3 and select one of them.'],
      ['Convergence Stimulant', 'Once per Turning Point, one operative performs Pick Up Marker or a mission action without a Communion point.', { tp: 1 }],
      ['Accelerant Stimulant', 'Your operatives except the Oversight Drone move 1" further with Charge and Dash, also with FLY.'],
      ['Aggression Stimulant', 'Melee weapons of your operatives except the Oversight Drone have Ceaseless when they fight.'],
    ],
  },
  tokens: [
    { k: 'comp', n: 'Communion Points', t: 'Points of the whole kill team until the next Ready step', sym: 'wing', col: '#ffd34d', on: 'own', op: ['vssl'], c: 'R', lv: ['0', '1', '2', '3', '4'], get: s => vsPt(s) },
    { k: 'nch', n: 'Neutron Charge', t: 'It has moved: its neutron weapons have Piercing 1 until the end of the Turning Point', sym: 'atom', col: '#8fe08a', on: 'own', op: ['vssl', 'vslo', 'vssh', 'vssk', 'vssw', 'vswa'], tp: 1, c: 'R' },
    { k: 'aeg', f: 'aeg', n: 'Aerial Guidance', t: 'Until the start of its next activation, friendly Vespid Stingwings visible to it and within 6" have Lethal 5+ and Saturate when they shoot an enemy operative visible to it.', sym: 'aim', col: '#9fd0ff', on: 'own', op: ['vsdr'], c: 'A', ab: 1 },
    { k: 'ngren', wp: 'Neutron grenade', n: 'Neutron Grenade', t: 'Limited 1: this weapon cannot be used again in this battle.', sym: 'NG', col: '#8fe08a', on: 'own', op: ['vssh'], used: 1, c: 'W', ab: 1 },
    { k: 'nfr', n: 'Neutron Fragment', t: 'D3 damage for each token whenever it is activated', sym: 'atom', col: '#8fe08a', on: 'foe', c: 'W', bad: 1, lv: ['0', '1', '2', '3', '4', '5', '6'], kw: 'kw|nfrag' },
  ],
  markers: [1, 2, 3, 4, 5, 6, 7, 8].map(i => ({
    k: 'fal' + i,
    n: 'Neutron Fallout Marker ' + i,
    sh: 'Fallout ' + i,
    t: 'Once during each enemy operative’s activation, as soon as it is within 2" of it: D3 damage.',
    sym: 'atom',
    col: '#8fe08a',
    r: 2,
    ask: 1,
    h: 'within control range of the primary target of the Skyblast',
    on: s => vsFal(s) >= i,
    info: 'kw|nfall',
  })),
  PLOYX: {
    'Hardened Exoskeleton': {
      k: 'When fighting or retaliating, attack dice that inflict Normal Dmg of 4 or more inflict 1 less.',
      e: ['Until the end of the TP, when an attack dice inflicts Normal Dmg of 4 or more on one of your operatives that is fighting or retaliating, it inflicts 1 less.', 'Not for the Oversight Drone.'],
      m: 'f',
      r: 'd',
      dn: 'Normal Dmg of 4+ inflicts 1 less on it.',
    },
    'Aerial Agility': {
      k: 'Shot at by an operative that counteracts, interrupts or has moved in this activation: D6 per Normal Dmg attack dice, on a 5+ it is ignored, no more than one.',
      e: [
        'It applies when the shooter is counteracting or interrupting an activation, or has moved or was set up during this activation.',
        'Then roll one D6 for each attack dice that would inflict Normal Dmg on your operative: on a 5+ ignore that dice.',
        'No more than one attack dice is ignored per shot at an operative.',
      ],
      m: 's',
      r: 'd',
      dn: 'D6 per Normal Dmg attack dice: 5+ ignores one of them.',
    },
    'Airborne Predators': {
      k: 'An operative that has moved during its activation has Balanced until the end of that activation.',
      e: ['Until the end of the TP, after one of your operatives has moved or used FLY during its activation, its weapons have Balanced until the end of that activation.'],
      act: 1,
      m: 'sf',
      r: 'a',
      dn: 'Balanced after moving in this activation.',
    },
    Sting: {
      k: 'Claws have a Hit stat 1 better, Lethal 5+ and Shock.',
      e: ['Until the end of the TP, the claws of your operatives have a Hit stat improved by 1 and the Lethal 5+ and Shock weapon rules.'],
      m: 'f',
      r: 'ad',
      dn: 'Claws: Hit 1 better, Lethal 5+, Shock.',
    },
    Ocelli: {
      k: 'It shoots as if it were on Vantage terrain and 3" higher.',
      w: 'When one of your operatives performs the Shoot action in an activation in which it used FLY.',
      e: [
        'Until the end of that action it has the benefits of Vantage terrain: Accurate against targets with an Engage order, and light cover does not protect targets with a Conceal order from being selected.',
        'For the difference in height it counts as 3" higher.',
        'Targeting lines do not change, nor the distances for Communion.',
      ],
      m: 's',
      r: 'a',
      dn: 'Counts as on Vantage terrain and 3" higher.',
    },
    'Darting Flight': {
      k: 'It moves up to D3" further, but cannot Shoot or Fight for the rest of the Turning Point.',
      w: 'When one of your operatives performs the Reposition action.',
      e: ['Until the end of that action it can move D3" further, or be set up D3" further away if it uses FLY.', 'It cannot perform the Shoot and Fight actions for the rest of the Turning Point.'],
    },
    'Neutron Overload': {
      k: 'The target suffers D3 additional damage if it is within 4".',
      w: 'When one of your operatives shoots with a neutron weapon in an activation in which it has moved or used FLY, and you resolve a critical success.',
      e: ['If the target is within 4" of it, that critical success inflicts D3 additional damage.'],
      m: 's',
      r: 'a',
      dn: 'D3 additional damage from a critical success, target within 4".',
    },
    'Vicious Venom': {
      k: 'This strike inflicts D3 additional damage.',
      w: 'When one of your operatives (not the Oversight Drone) is fighting and strikes with a critical success.',
      e: ['That strike inflicts D3 additional damage.'],
      m: 'f',
      r: 'a',
      dn: 'D3 additional damage from this critical strike.',
    },
  },
  MOM: {
    Ocelli: { at: 'aim', by: 'a', m: 's', if: a => (!vsMoved(a) ? 'Only after FLY in this activation' : skyOn() ? 'No target is selected' : '') },
    'Darting Flight': { at: 'act', if: a => ((a.acts[a.acts.length - 1] || [])[0] === 'rep' ? '' : 'With the Reposition action') },
    'Neutron Overload': {
      at: 'res',
      by: 'a',
      m: 's',
      out: 1,
      if: a => (!VSN.test(D().aw.n || '') ? 'Only with a neutron weapon' : !vsMoved(a) ? 'Only after moving in this activation' : atkNum('crit') ? '' : 'No critical success gets through'),
    },
    'Vicious Venom': { at: 'strike', by: 'a', m: 'f', out: 1, if: (a, o) => (o.tpl === 'vsdr' ? 'Not for the Oversight Drone' : atkNum('crit') ? '' : 'Only for a critical strike') },
  },
  SPCOND: {
    'Hardened Exoskeleton': (s, o) => (o.tpl === 'vsdr' ? null : 'it fights or retaliates'),
    'Aerial Agility': () => 'the operative that shoots it has moved in this activation, counteracts or interrupts',
    'Airborne Predators': (s, o) => {
      const a = g().act;
      if (a && a.s === s && a.id == o.id && !a.ca) return vsMoved(a) ? '' : 'it has moved in this activation';
      return o.st === 'R' ? 'it has moved in its activation' : null;
    },
    Sting: (s, o) => (o.tpl === 'vsdr' ? null : ''),
  },
  SPTXT: {
    'Hardened Exoskeleton': 'Normal Dmg of 4 or more inflicts 1 less on it',
    'Aerial Agility': 'one Normal Dmg attack dice is ignored on a 5+',
    'Airborne Predators': 'its weapons have Balanced until the end of the activation',
    Sting: 'its claws have a Hit stat 1 better, Lethal 5+ and Shock',
  },
  FEX: {
    Neurostimulant: ['Whenever you roll for your Communion points in the Ready step, roll two D3 and select one of them.'],
    'Convergence Stimulant': ['Once per Turning Point, one of your operatives can perform the Pick Up Marker action or a mission action without spending a Communion point for it.'],
    'Accelerant Stimulant': ['Add 1" to the distance that your operatives (not the Oversight Drone) can move with the Charge and Dash actions, also when they use FLY.'],
    'Aggression Stimulant': ['Whenever one of your operatives (not the Oversight Drone) is fighting, its melee weapons have Ceaseless.', 'Not when it retaliates.'],
  },
  UACT: { vsdr: [['aeg', 'Aerial Guidance']], vssw: [['sky', 'Skytorch Assault']] },
  UTX: {
    aeg: 'Until the start of its next activation, other friendly Vespid Stingwings within 6" of it have Lethal 5+ and Saturate when they shoot an enemy operative visible to it.',
    sky: '2AP: a free Reposition with FLY, 2" further than its Move stat, then a free Shoot action with the skytorch against everybody in the torch zone. Not with a Conceal order or within control range of an enemy operative.',
  },
  LASTACT: { 'Communion Helm': { team: 'vespid-stingwings', ploy: 1, live: 1, only: ['op'], no: [], t: () => 'one free 1AP mission action. It still costs a Communion point.' } },
  HARM: {
    fallout: { n: 'Neutron Fallout', i: 'kw|nfall', t: 'It is within 2" of a Neutron Fallout marker: D3 damage, once in its activation.', who: 'foe', d: 3, no: 'Cancel', off: () => delete g().act.fal },
  },
  FREEFX: {
    'Hardened Exoskeleton': [['f', 'ad', { hard: 1 }]],
    'Aerial Agility': [['s', 'd', { agil: 1 }]],
    'Airborne Predators': [['s', 'a', { wr: { bal: 1 } }], ['f', 'a', { wr: { bal: 1 } }]],
    Sting: [['f', 'ad', { hit: -1, wr: { leth: 5, sho: 1 } }]],
    'Neutron Charge': [['s', 'a', { wr: { prc: 1 } }]],
    'vespid-stingwings:Communion': [['s', 'a', { rr: ['com', 'one'] }]],
    'Aggression Stimulant': [['f', 'a', { wr: { cea: 1 } }]],
    'Aerial Guidance': [['s', 'a', { wr: { leth: 5, sat: 1 } }]],
    'Warrior Instincts': [['s', 'a', { wr: { acc: 1 } }]],
    Camouflaged: [['s', 'd', { camou: 1 }]],
    'Evasive Drone': [['s', 'd', { noprc: 1 }]],
  },
  hooks: {
    sel: i => (isVs(i) ? vsSel(i) : ''),
    selWhy: i => (isVs(i) && !S.cfg.p[i].cmn ? `Select the Strategy Ploy of the Strain Leader (Commune) for ${pname(i)}.` : ''),
    ways: (s, x) => vsWays(s, x),
    ready: () => [0, 1].forEach(s => isVs(s) && !gbNpo(s) && vsSet(s, 0)),
    rd: s => vsRd(s),
    start: (a, o) => vsStart(a, o),
    unact: (a, o) => {
      if (a.aegW) o.aeg = 1;
      vsBack(a, a.hlmP);
    },
    d3: (a, o, q, r) => vsD3(a, o, q, r),
    ask: (a, o) => vsAsk(a, o),
    active: (a, o) => (isVs(a.s) && isTeamOp(o) ? vsActHtml(a, o) : ''),
    foe: (a, o) => vsFoeHtml(a, o),
    cost: (a, k) => k === 'sky' && [2],
    actWhy: (a, o, k) => vsWhy(a, o, k),
    did: (a, o, k, x) => vsDid(a, o, k, x),
    undid: (a, o, x) => vsUndid(a, o, x),
    freed: a => {
      /* nothing was done with the free action of Communion Helm: the point comes back */
      const G = g();
      if (a.int.n !== 'Communion Helm' || a.acts.length || !a.int.act) return;
      vsBack(a, a.int.act.hlmP);
      delete a.int.act.hlmP;
      a.int.act.helm = 0;
      log(`${pname(a.s)}: Communion Helm not used`);
    },
    ua: (a, o, k) => vsUa(a, o, k),
    ploy: (s, n, back, a, o) => vsPloy(s, n, back, a, o),
    aim: (a, t) => vsAim(a, t),
    aimWhy: () => (vsAimQ() && atkNow().com == null ? 'Communion: say whether it is the closest enemy operative.' : ''),
    wpWhy: (a, o, x) => {
      const t = a.atk && (a.acts[a.atk.i] || [])[0] === 'ua:sky';
      return /\bSkytorch\b/.test(x[6] || '') ? (t ? '' : 'only with Skytorch Assault') : t ? 'only the skytorch' : '';
    },
    rule: (side, o, k, w) => (vsRl(side, o, k, w) ? (k === 'leth' ? 5 : 1) : 0),
    ruleWhy: (side, o, k, w) => vsRl(side, o, k, w),
    notes: (side, o, w) => vsNotes(side, o, w),
    hit: (side, o, w) => (vsSting(side, o, w) ? [[-1, 'Sting', 'Hit stat improved by 1']] : []),
    options: w => vsOpt(w),
    reroll: (grp, add, side, s, o) => {
      const a = g().act;
      if (grp !== 'a' || !vsMan(s, o) || D().mode !== 'shoot' || vsAcc(side, o, D().aw) || (a ? !vsPays(a, 'rr').length : !vsPt(s))) return;
      add('com', 'Communion', 'one', `Costs 1 Communion point (${vsPt(s)} left).`);
    },
    rrDone: (k, grp, s) => {
      if (k !== 'com' || !isVs(s)) return;
      const a = g().act,
        t = a && a.atk;
      if (t) vsPay(a, a.acts[t.i], 'rr');
      else vsSet(s, vsPt(s) - 1);
    },
    dmg: (p, tw, nd) => (D().mode === 'fight' && nd >= 4 && (FRM ? fm(tw, 'hard') : vsMan(tw ? D().ds : D().as, dOp(tw)) && !noFac(tw) && ployOn(tw ? D().ds : D().as, 'Hardened Exoskeleton')) ? [['Hardened Exoskeleton', 1, 0]] : []),
    cond: c => {
      if (D().mode !== 'shoot' || !(D().fx || {}).oce) return null;
      return Object.assign({}, c, { van: Math.max(+c.van || 0, +c.van || dOpt(0).oc1 ? 2 : 1) });
    },
    hide: c => vsHide(c),
    noPrc: () => {
      if (FRM) return fmN(1, 'camou') || fmN(1, 'noprc');
      return abO(1, 'vsdr') ? 'Evasive Drone' : vsCam() ? 'Camouflaged' : '';
    },
    saves: (cs, cc) => (vsCam() && cs ? { cs: 0, cc: cs + cc, l: ['Camouflaged', 'Cover saves are retained as critical successes'] } : null),
    dodge: () => (vsAgile() ? 'Aerial Agility' : ''),
    shot: (att, o, as, ds, A, X) => vsShot(o, as, ds, X),
    fired: (a, d, t) => vsFired(a, d, t),
    click: (k, t) => vsClick(k, t),
  },
});
/* ================= CODE ================= */
/* G.com[s] = Communion points;   G.falN[s] = Neutron Fallout markers in the killzone;   o.aeg = Aerial Guidance works;
   a.helm = Communion Helm is used in this activation, a.hlmP = how its second use was paid, a.hlq = its operative is being chosen;   a.chq = the Charge waits for the answer about its target;
   a.nch = the token Neutron Charge came with this activation;   a.fal = Neutron Fallout has inflicted damage in this activation;   a.atk.com = 0 closest enemy operative, 1 another one;
   field 10 of an entry of G.act.acts = how its Communion points were paid: ['pt' point, 'helm' Communion Helm, 'conv' Convergence Stimulant] */
const isVs = s => isT(s, 'vespid-stingwings');
/* neutron weapons: Piercing 1 after moving */
const VSN = /^neutron/i;
const vsPt = s => ((g() || {}).com || [])[s] || 0;
function vsSet(s, n) {
  const G = g();
  G.com = G.com || [0, 0];
  G.com[s] = Math.max(0, n);
}
const vsFal = s => ((g() || {}).falN || [])[s] || 0;
/* one of the operatives that use Communion points: not the Oversight Drone */
const vsMan = (s, o) => !!o && isVs(s) && isTeamOp(o) && o.tpl !== 'vsdr';
const VSMV = /^(rep|dash|fb|chg|ua:sky)$/;
const vsMoved = a => !!a && a.acts.some(x => VSMV.test(x[0]));
/* ---------- selection: Commune ---------- */
const vsSel = i =>
  `<label class="f" style="margin-top:8px"><span>Commune of the Strain Leader: Strategy Ploy for 0CP ${ib('ta|vespid-stingwings|0|1', 'Commune explain')}</span><select data-fr="cmn" data-i="${i}"><option value="">Select …</option>${TD['vespid-stingwings'].ploys
    .filter(x => x[1] === 'S')
    .map(x => `<option ${S.cfg.p[i].cmn === x[0] ? 'selected' : ''}>${esc(x[0])}</option>`)
    .join('')}</select></label>`;
const vsWays = (s, x) => (isVs(s) && x.t === 'S' && S.cfg.p[s].cmn === x.n && !freeP(s, x) && alive(s).some(o => o.tpl === 'vssl' && inKz(o)) ? [{ k: 'cmn', n: x.n + ': Commune (Strain Leader not within enemy control range)', c: 0 }] : []);
/* ---------- Ready step: D3 points, +1 with the Oversight Drone ---------- */
function vsRd(s) {
  if (!isVs(s) || gbNpo(s)) return [];
  const dr = alive(s).some(o => o.tpl === 'vsdr') ? 1 : 0,
    two = eqHas(s, 'Neurostimulant');
  return [
    {
      k: 'com' + s,
      s,
      n: 'Communion',
      info: 'tf|vespid-stingwings|0',
      h: B =>
        `<h4 class="ask">${askBy(s)}: how many Communion points?</h4><p class="sm">D3${two ? ', the higher one of two (Neurostimulant)' : ''}${dr ? ', plus 1 for the Oversight Drone' : ''}. Points from before are lost.</p><div class="acts">${B('r', `🎲 Roll ${two ? 'two D3' : 'D3'}`)}${[1, 2, 3].map(n => B(n, `D3 = ${n}`)).join('')}</div>`,
      val: v => `D3 = ${v[0]}${v[1] ? ' + 1' : ''}: ${v[0] + v[1]} points`,
      do: v => {
        const r = v === 'r' ? Math.max(d3(), two ? d3() : 0) : +v;
        vsSet(s, r + dr);
        log(`${pname(s)}: ${r + dr} Communion points`);
        return [r, dr];
      },
    },
  ];
}
/* ---------- paying: what = sht target, chg, mis (Pick Up Marker, mission action), rr re-roll ---------- */
const VSP = { pt: '1 Communion point', helm: 'Free with the Helm of the Strain Leader', conv: 'Convergence Stimulant' };
/* possible ways, the one that costs least first */
function vsPays(a, what) {
  const o = actOp(),
    free = a.int && a.int.n === 'Communion Helm',
    L = [];
  if (what === 'mis' && !free && onceLeft(a.s, 'Convergence Stimulant')) L.push('conv');
  if (o && o.tpl === 'vssl' && !a.ca && !a.helm) L.push('helm');
  if (vsPt(a.s) > 0) L.push('pt');
  return L;
}
function vsUse(a, w, q) {
  if (w === 'pt') vsSet(a.s, vsPt(a.s) - q);
  if (w === 'helm') a.helm = q > 0 ? 1 : 0;
  if (w === 'conv') onceSet(a.s, 'Convergence Stimulant', q > 0);
}
function vsPay(a, x, what) {
  const w = vsPays(a, what)[0];
  if (!w || !x) return false;
  vsUse(a, w, 1);
  while (x.length < 10) x.push(0);
  x[10] = (x[10] || []).concat(w);
  a.payW = what;
  log(`${pname(a.s)}: ${VSP[w]}${w === 'pt' ? `, ${vsPt(a.s)} left` : ''}`);
  return true;
}
/* the point of the second use of Communion Helm */
const vsBack = (a, w) => w && vsSet(a.s, vsPt(a.s) + 1);
/* the last payment, with a button for another way */
function vsPaid(a) {
  const i = a.acts.length - 1,
    p = (a.acts[i] || [])[10];
  if (!p) return '';
  const w = p[p.length - 1],
    L = vsPays(a, a.payW).filter(y => y !== w);
  return `<p class="sm">${esc(a.acts[i][2])} was paid with: <b>${p.map(y => VSP[y]).join(', ')}</b>. ${L.map(y => `<button class="mini" data-a="f:cpw" data-v="${y}">Use ${esc(VSP[y])} instead</button>`).join(' ')}</p>`;
}
/* ---------- activation ---------- */
function vsStart(a, o) {
  if (a.ca) return;
  const n = +(o.tok || {}).nfr || 0;
  if (n) d3Add(a, { k: 'nfr', n, lab: `Neutron Fragment: ${n > 1 ? n : ''}D3 damage` });
  if (o.aeg) {
    a.aegW = 1;
    delete o.aeg;
  }
}
function vsD3(a, o, q, r) {
  if (q.k === 'nfr') {
    const w0 = o.w;
    harmDmg(a.s, o, r, 'Neutron Fragment');
    a.bk.hurt = (a.bk.hurt || 0) + w0 - o.w;
    a.rpM = [a.rpM, `Neutron Fragment: ${r} damage.`].filter(Boolean).join(' ');
    /* no dice for an operative that is gone */
    if (o.inc) a.d3s = [];
  } else if (q.k === 'drt') {
    a.uaM = `Darting Flight: the Reposition is up to ${r}" further. No Shoot and no Fight for the rest of the Turning Point.`;
    log(o.name + ': Darting Flight, +' + r + '"');
  } else return false;
  return true;
}
/* questions before the next action: Communion after a Charge, the operative for Communion Helm */
function vsAsk(a, o) {
  if (a.chq) {
    const L = vsPays(a, 'chg');
    return {
      w: 'First answer the question about the Charge.',
      h: `<div class="box"><h3>Communion${nib('Communion', a.s)}</h3><h4 class="ask">Which enemy operative does ${esc(o.name)} charge?</h4><div class="fch2"><button data-a="f:cch" data-v="0"><b>The closest one</b><span>The closest it can reach. No Communion point.</span></button><button data-a="f:cch" data-v="1" ${L.length ? '' : 'disabled'}><b>Another one</b><span>${L.length ? VSP[L[0]] + (L[0] === 'pt' ? `, ${vsPt(a.s)} left` : '') : 'No Communion point left.'}</span></button></div></div>`,
    };
  }
  if (a.hlq)
    return {
      w: 'First select the operative for Communion Helm.',
      h: `<div class="box"><h3>Communion Helm${nib('Communion Helm', a.s)}</h3><h4 class="ask">Who within 3" performs a free 1AP mission action?</h4><div class="acts">${vsHelp(a)
        .map(x => `<button data-a="f:hlg" data-id="${esc(x.id)}">${esc(x.name)}<i>${x.w}/${x.mw} W</i></button>`)
        .join('')}</div><div class="row"><button data-a="f:hlx">Cancel</button></div></div>`,
    };
  return null;
}
const vsHelp = a => alive(a.s).filter(x => x.id != a.id && vsMan(a.s, x) && inKz(x));
/* mission actions exist that can be performed now: from the second Turning Point, or a general one */
const vsMis = a => opGen(a) || opActs(a.s).some(({ d }) => g().tp >= (d.tp || 2) && opActAP(d) === 1);
function vsActHtml(a, o) {
  const s = a.s,
    n = [];
  let h = a.rpM && !isT(s, 'raveners') ? `<p class="sm">${esc(a.rpM)}</p>` : '';
  h += `<p class="sm asum"><span>Communion points: <b>${vsPt(s)}</b>${nib('Communion', s)}</span><span><button class="mini" data-a="f:cmx" data-v="-1" ${vsPt(s) ? '' : 'disabled'} aria-label="One Communion point less">−</button> <button class="mini" data-a="f:cmx" data-v="1" ${vsPt(s) < 4 ? '' : 'disabled'} aria-label="One Communion point more">+</button></span></p>${vsPaid(a)}`;
  if (o.tpl === 'vssl' && !a.ca && !a.helm && vsPt(s) > 1 && vsMis(a) && vsHelp(a).length)
    h += `<div class="row nwr" style="margin:8px 0"><button data-a="f:hlm">Communion Helm: another operative performs a free mission action (2 points)</button>${nib('Communion Helm', s)}</div>`;
  if (o.tpl === 'vssl' && !a.ca) n.push(`<b>Communion Helm:</b> ${a.helm ? 'used in this activation' : 'the first Communion point is free in this activation'}.`);
  if (o.tpl === 'vsdr') n.push('<b>Evasive Drone:</b> counts 1 APL less for control of markers. It uses no Communion points.');
  else if (!vsMoved(a)) n.push(`<b>FLY:</b> with every move it can be set up within its Move stat (3" with Dash) horizontally instead.${(o.tok || {}).nch ? '' : ' After any move its neutron weapons have Piercing 1.'}`);
  if (o.tpl !== 'vsdr' && eqHas(s, 'Accelerant Stimulant')) n.push('<b>Accelerant Stimulant:</b> Charge and Dash 1" further.');
  return h + (n.length ? `<p class="hint">${n.join(' ')}</p>` : '');
}
/* for the active operative of anybody: is it near a Neutron Fallout marker of the enemy? */
const vsFoeHtml = (a, o) =>
  a.ca || a.fal
    ? ''
    : foeSides(a.s)
        .filter(s => isVs(s) && vsFal(s))
        .slice(0, 1)
        .map(s => `<div class="row nwr" style="margin:8px 0"><button data-a="f:fal" data-s="${s}">Neutron Fallout: ${esc(o.name)} is within 2" of a marker</button>${ib('kw|nfall', 'Neutron Fallout explain')}</div>`)
        .join('');
function vsWhy(a, o, k) {
  if (!isVs(a.s) || !isTeamOp(o)) return '';
  if (o.tpl === 'vsdr') return /^(rep|dash|fb|chg|fgt|door|ua:aeg)$/.test(k) ? '' : 'Evasive Drone: it cannot perform this action';
  if (k === 'ua:sky') {
    if (o.order === 'C') return 'Not with a Conceal order';
    const x = ['rep', 'sht', 'fb', 'chg'].find(y => didAct(a, y));
    if (x) return 'not after ' + ACTN[x];
  }
  if (!/^(pick|mis|op:)/.test(k)) return '';
  if (a.int && a.int.n === 'Communion Helm' && /^op:/.test(k)) {
    const d = opActBy(k.slice(3));
    if (d && opActAP(d.d) > 1) return 'only a 1AP mission action';
  }
  return vsPays(a, 'mis').length ? '' : 'no Communion point left';
}
function vsDid(a, o, k, x) {
  if (!vsMan(a.s, o)) return;
  if (VSMV.test(k) && !(o.tok || {}).nch) {
    o.tok = o.tok || {};
    o.tok.nch = 1;
    a.nch = 1;
  }
  if (/^(pick|mis|op:)/.test(k)) vsPay(a, x, 'mis');
  if (k === 'chg' && vsPays(a, 'chg').length) a.chq = 1;
}
function vsUndid(a, o, x) {
  if (!isVs(a.s)) return;
  (x[10] || []).forEach(w => vsUse(a, w, -1));
  if (x[0] === 'chg') a.chq = 0;
  if (x[0] === 'ua:aeg') delete o.aeg;
  if (x[0] === 'sht' && x[11]) vsFalAdd(a.s, -1);
  if (a.nch && !vsMoved(a)) {
    delete o.tok.nch;
    a.nch = 0;
  }
}
function vsUa(a, o, k) {
  if (k === 'aeg') {
    o.aeg = 1;
    a.uaM = 'Aerial Guidance: until the start of its next activation, friendly Vespid Stingwings within 6" have Lethal 5+ and Saturate against enemies visible to it';
    return true;
  }
  if (k !== 'sky') return false;
  atkStart('sht', 'Flamer (skytorch)');
  return true;
}
function vsPloy(s, n, back, a, o) {
  const f = D().fx || (D().fx = {}),
    put = (k, v) => (back ? delete f[k] : (f[k] = v));
  if (!isVs(s) || !o) return;
  if (n === 'Ocelli') put('oce', 1);
  if (n === 'Neutron Overload') put('over', d3());
  if (n === 'Vicious Venom') put('ven', d3());
  if (n !== 'Darting Flight') return;
  a.d3s = (a.d3s || []).filter(q => q.k !== 'drt');
  if (back) {
    delete o.noAtk;
    a.uaM = '';
  } else {
    o.noAtk = { tp: g().tp, n };
    d3Add(a, { k: 'drt', lab: 'Darting Flight: up to D3" further' });
  }
}
/* ---------- shooting ---------- */
/* the first target of a Shoot action needs an answer about Communion */
function vsAimQ() {
  const t = atkNow(),
    d = D();
  return !!t && t.k === 'sht' && t.st === 'aim' && !t.more && !skyOn() && vsMan(d.as, dOp(0)) && vsPays(g().act, 'sht').length > 0;
}
function vsAim(a, t) {
  if (vsAimQ() && t.com) vsPay(a, a.acts[t.i], 'sht');
}
/* Warrior Instincts: no Communion point for this target; the player can give Accurate up to keep the re-roll */
function vsAcc(side, o, w) {
  if (side || FRM || !o || o.tpl !== 'vswa' || D().mode !== 'shoot' || !/^neutron blaster/i.test(w.n || '')) return false;
  const t = atkNow();
  return !(t && t.com) && !dOpt(0).nowi;
}
const vsSting = (side, o, w) => D().mode === 'fight' && !noFac(side) && vsMan(side ? D().ds : D().as, o) && /^claws/i.test((w || {}).n || '') && ployOn(side ? D().ds : D().as, 'Sting');
/* name of the rule that gives the weapon rule k, '' = none */
function vsRl(side, o, k, w) {
  const d = D(),
    s = side ? d.ds : d.as,
    a = frActOf(),
    shoot = d.mode === 'shoot';
  if (!vsMan(s, o) || noFac(side) || (shoot && side)) return '';
  if (/^(leth|sho)$/.test(k) && vsSting(side, o, w)) return 'Sting';
  if (side) return '';
  if (k === 'prc' && shoot && VSN.test(w.n || '') && (o.tok || {}).nch) return 'Neutron Charge';
  if (k === 'bal' && a && !a.ca && a.id == o.id && vsMoved(a) && ployOn(s, 'Airborne Predators')) return 'Airborne Predators';
  if (/^(leth|sat)$/.test(k) && shoot && dOpt(0).aeg && vsGuide(s)) return 'Aerial Guidance';
  if (k === 'acc' && vsAcc(side, o, w)) return 'Warrior Instincts';
  if (k === 'cea' && !shoot && eqHas(s, 'Aggression Stimulant')) return 'Aggression Stimulant';
  return '';
}
const vsGuide = s => alive(s).some(x => x.tpl === 'vsdr' && x.aeg);
const VSR = [
  ['prc', 'Moved in this Turning Point: Piercing 1'],
  ['bal', 'Moved in this activation: Balanced'],
  ['sat', 'Lethal 5+ and Saturate'],
  ['sho', 'Lethal 5+ and Shock'],
  ['acc', 'No Communion point spent: Accurate 1'],
  ['cea', 'Ceaseless when fighting'],
];
const vsNotes = (side, o, w) => VSR.map(([k, t]) => [vsRl(side, o, k, w), t]).filter(x => x[0]);
function vsOpt(w) {
  const d = D(),
    s = w ? d.ds : d.as,
    o = dOp(w),
    shoot = d.mode === 'shoot',
    t = atkNow(),
    L = [],
    b = (k, l, n) => L.push(`<label class="ckl"><input type="checkbox" data-df="opt.${w}.${k}" ${dOpt(w)[k] ? 'checked' : ''}> ${l} ${nib(n, s)}</label>`);
  if (!shoot || !isVs(s) || noFac(w) || !o || !isTeamOp(o)) return '';
  let h = '';
  if (!w) {
    if (vsAimQ()) {
      const p = vsPays(g().act, 'sht')[0],
        q = (v, n, x) => `<button data-a="f:csh" data-v="${v}" class="${t.com === v ? 'on' : ''}" aria-pressed="${t.com === v}"><b>${n}</b><span>${x}</span></button>`;
      h = `<h4 class="ask">Communion: is this the closest enemy operative within 8"?${nib('Communion', s)}</h4><p class="hint">Enemy operatives within control range of other friendly Vespid Stingwings do not count.</p><div class="fch2">${q(0, 'Yes', 'No Communion point.')}${q(1, 'No', VSP[p] + (p === 'pt' ? `, ${vsPt(s)} left` : ''))}</div>`;
    } else if (t && t.st === 'aim' && !t.more && !skyOn() && vsMan(s, o)) h = `<p class="hint"><b>Communion:</b> no point left, so only the closest enemy operative within 8" can be the target.</p>`;
    if (o.tpl !== 'vsdr' && vsGuide(s)) b('aeg', 'Visible to and within 6" of the Oversight Drone, target visible to the Drone, Drone not within enemy control range: Lethal 5+ and Saturate', 'Aerial Guidance');
    if (o.tpl === 'vswa' && /^neutron blaster/i.test(d.aw.n || '') && !(t && t.com) && vsPt(s)) b('nowi', 'No Accurate 1, keep the re-roll for a Communion point', 'Warrior Instincts');
    if ((d.fx || {}).oce && !+d.cond.van) b('oc1', 'It is at least 1" higher than the target (4" with Ocelli)', 'Ocelli');
  } else {
    if (o.tpl === 'vssh' && d.cond.tord === 'C' && !atkFar() && !skyOn()) b('gr6', 'The operative that shoots is within 6"', 'Ghost Rig');
    if (!frActOf() && ployOn(s, 'Aerial Agility')) b('agl', 'The operative that shoots has moved in this activation, counteracts or interrupts', 'Aerial Agility');
  }
  return h + (L.length ? `<div class="row" style="margin-top:6px">${L.join('')}</div>` : '');
}
function vsHide(c) {
  if (c.tord !== 'C' || atkFar() || areaOn()) return null;
  if (abO(1, 'vsdr') && c.cover !== 'none' && !c.near2) return ['Evasive Drone', 'With a Conceal order and in cover it cannot be selected as a valid target (except within 2")'];
  return abO(1, 'vssh') && !dOpt(1).gr6 && !c.near2 ? ['Ghost Rig', 'With a Conceal order it cannot be selected as a valid target from more than 6" away'] : null;
}
const vsCam = () => (FRM ? !!fm(1, 'camou') : D().mode === 'shoot' && abO(1, 'vssh') && !atkFar());
function vsAgile() {
  const d = D();
  if (FRM) return !!fm(1, 'agil');
  if (d.mode !== 'shoot' || !isVs(d.ds) || !isTeamOp(dOp(1) || {}) || noFac(1) || !ployOn(d.ds, 'Aerial Agility')) return false;
  const a = frActOf();
  return a ? !!(a.ca || a.int || a.land || a.bur || a.acts.some(x => /^(rep|dash|fb|chg|ua:(das|sky|bur))$/.test(x[0]))) : !!dOpt(1).agl;
}
/* Neutron Fragment: one more token for the target */
function vsShot(o, as, ds, X) {
  if (!isVs(as) || o.inc || !(D().aw.x || []).includes('Neutron Fragment') || !(X.best.remC + X.best.remN)) return;
  o.tok = o.tok || {};
  o.tok.nfr = Math.min(6, (+o.tok.nfr || 0) + 1);
  log(o.name + ' gains a Neutron Fragment token (' + o.tok.nfr + ')');
}
function vsFalAdd(s, n) {
  const G = g();
  G.falN = G.falN || [0, 0];
  if (n < 0 && G.tmk) G.tmk = G.tmk.filter(m => !(m.s === s && m.k === 'fal' + G.falN[s]));
  G.falN[s] = Math.max(0, Math.min(8, G.falN[s] + n));
}
/* the shot is over: Neutron Bombardment places its marker */
function vsFired(a, d, t) {
  if (!a || t.k !== 'sht' || !isVs(a.s) || !(t.hit.length || t.done || t.hand) || !(d.aw.x || []).includes('Neutron Bombardment')) return;
  vsFalAdd(a.s, 1);
  const x = a.acts[t.i];
  if (x) {
    while (x.length < 11) x.push(0);
    x[11] = 1;
  }
  a.uaM = 'Neutron Bombardment: place a Neutron Fallout marker within control range of the primary target.';
  log(`${pname(a.s)}: Neutron Fallout marker ${vsFal(a.s)}`);
}
/* its buttons f:... ; true = handled */
function vsClick(k, t) {
  const a = g().act,
    o = a && actOp(),
    v = t.dataset.v;
  if (!o) return false;
  switch (k) {
    case 'cmx':
      push();
      vsSet(a.s, vsPt(a.s) + +v);
      log(`${pname(a.s)}: ${vsPt(a.s)} Communion points (by hand)`);
      return true;
    case 'cch':
      if (!a.chq) return false;
      push();
      a.chq = 0;
      if (+v) vsPay(a, a.acts[a.acts.length - 1], 'chg');
      return true;
    case 'csh':
      if (!a.atk) return false;
      push();
      a.atk.com = +v;
      return true;
    case 'cpw': {
      const x = a.acts[a.acts.length - 1];
      if (!x || !x[10] || !vsPays(a, a.payW).includes(v)) return false;
      push();
      vsUse(a, x[10].pop(), -1);
      vsUse(a, v, 1);
      x[10].push(v);
      return true;
    }
    case 'hlm':
    case 'hlx':
      push();
      a.hlq = k === 'hlm' ? 1 : 0;
      return true;
    case 'hlg': {
      const x = a.hlq && vsHelp(a).find(y => y.id == t.dataset.id);
      if (!x) return false;
      push();
      a.hlq = 0;
      a.helm = 1;
      a.hlmP = 'pt';
      vsSet(a.s, vsPt(a.s) - 1);
      tmFree(a.s, x, 'Communion Helm', {});
      return true;
    }
    case 'skn':
      if (!a.atk || !skyOn()) return false;
      push();
      a.uaM = 'Skytorch Assault: nobody in the torch zone';
      atkEnd();
      return true;
    case 'fxd':
      if (!(D().fx || {})[t.dataset.k]) return false;
      push();
      D().fx[t.dataset.k] = +v;
      return true;
    case 'fal':
      if (a.fal) return false;
      push();
      a.fal = 1;
      harmAsk('fallout', +t.dataset.s, null, { c: [a.s, a.id], fix: 1 });
      return true;
  }
  return false;
}

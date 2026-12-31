/* teams/kasrkin: Kasrkin: datacards, ploys, equipment; Skill at Arms, Tactical Command, Rapid Fire, Clearance Sweep marker, Seize the Initiative, Cover Retreat, Proximity Mine */
/* the four skills: key, name, text */
const KRSK = [
  ['l', 'Light ’Em Up', 'Ranged weapons of your operatives have Severe.'],
  ['s', 'Strike Fast', 'Your operatives move 1" further with the Reposition action.'],
  ['i', 'Ice In Your Veins', 'In each attack against one of your operatives, the first attack dice that inflicts Normal Dmg of 3 or more inflicts 1 less.'],
  ['c', 'For Cadia!', 'Melee weapons of your operatives have +1 Atk (max. 4). When one of them fights, its first strike inflicts 1 more damage.'],
];
OPTX.kasrkin = Object.fromEntries(KRSK.map(([, n, t]) => [n, ['Skill at Arms', t]]));
/* weapons for two Shoot actions (Rapid Fire) */
const KRRF = '^(bolt pistol|hot-shot lasgun|hot-shot laspistol)$';
addTeam('kasrkin', {
  brief: 1,
  data: {
    arch: ['Seek & Destroy', 'Security'],
    about: 'Elite infantry of Cadia with strong hot-shot weapons. Each Turning Point they select a skill for the whole team, and they shoot twice if they stand still.',
    size: 10,
    sel: '1 Sergeant and 9 other operatives. Only Troopers can be taken more than once, Gunners up to four times, each with another weapon. No more than four Gunners and Sharpshooters together.',
    grp: [[['krgu', 'krsh'], 4, 'No more than four Gunners and Sharpshooters together.']],
    ops: [
      {
        k: 'krse', n: 'Kasrkin Sergeant', apl: 3, mv: 6, sv: 4, w: 9, base: 28, lead: 1, must: 1,
        lo: [[['Bolt pistol'], ['Power weapon']], [['Hot-shot lasgun'], ['Gun butt']], [['Hot-shot laspistol'], ['Power weapon']], [['Plasma pistol'], ['Chainsword']]],
        wp: [['Bolt pistol', 'R', 4, 3, 3, 4, 'Range 8"'], ['Hot-shot lasgun', 'R', 4, 3, 3, 4, ''], ['Hot-shot laspistol', 'R', 4, 3, 3, 4, 'Range 8"'], ['Plasma pistol (standard)', 'R', 4, 3, 3, 5, 'Range 8", Piercing 1'], ['Plasma pistol (supercharge)', 'R', 4, 3, 4, 5, 'Range 8", Hot, Lethal 5+, Piercing 1'], ['Chainsword', 'M', 4, 3, 4, 5, ''], ['Gun butt', 'M', 3, 3, 2, 3, ''], ['Power weapon', 'M', 4, 3, 4, 6, 'Lethal 5+']],
        ab: [
          ['Tactical Command (0AP)', 'Select one of your operatives and one Skill at Arms that it does not have yet: it has that skill, too, until the next Ready step. Or, instead of this, remove your Clearance Sweep marker and place it again. Not within enemy control range.'],
          ['Veteran Leadership', 'While it is in the killzone, you select two different skills with Skill at Arms instead of one.'],
        ],
      },
      {
        k: 'krmd', n: 'Kasrkin Combat Medic', apl: 2, mv: 6, sv: 4, w: 8, base: 28,
        wp: [['Hot-shot lasgun', 'R', 4, 3, 3, 4, ''], ['Gun butt', 'M', 3, 4, 2, 3, '']],
        ab: [
          ['Medic!', 'Once per Turning Point, when another of your operatives visible to and within 3" of it would be incapacitated and neither of them is within enemy control range: it stays in play with 1 wound and performs a free Dash into the control range of the Medic. Both have −1 APL until the end of their next activation; if it was the active operative, its activation ends. Not if the Medic is a target of that attack, too.'],
          ['Medikit (0AP)', 'One of your operatives within its control range regains up to 2D3 lost wounds, but not one that was saved by Medic! in this Turning Point. Not within enemy control range.'],
        ],
      },
      {
        k: 'krde', n: 'Kasrkin Demo-Trooper', apl: 2, mv: 6, sv: 4, w: 8, base: 28,
        wp: [['Hot-shot laspistol', 'R', 4, 3, 3, 4, 'Range 8"'], ['Gun butt', 'M', 3, 4, 2, 3, '']],
        ab: [
          ['Melta Mine', 'It carries your Melta Mine marker and can pick it up again. After it has placed it with Place Marker it can perform a free Dash. The marker cannot be placed within control range of an enemy operative.'],
          ['Proximity Mine', 'The first time the marker is within control range of another operative, it is removed and that operative suffers 2D6+3 damage. If it is not incapacitated, its action ends.'],
          ['Blast Padding', 'Shot at with Blast or Torrent (not with a sweeping profile): re-roll one defence dice. Devastating with a distance only affects it if it is the target.'],
        ],
      },
      {
        k: 'krgu', n: 'Kasrkin Gunner', apl: 2, mv: 6, sv: 4, w: 8, base: 28, slots: 4,
        lo: [[['Flamer', 'Grenade launcher', 'Hot-shot volley gun', 'Meltagun', 'Plasma gun']]],
        loMax: ['Flamer', 'Grenade launcher', 'Hot-shot volley gun', 'Meltagun', 'Plasma gun'].map(n => [[n], 1, `only one Gunner with the ${n.toLowerCase()}`]),
        wp: [['Flamer', 'R', 4, 2, 3, 3, 'Range 8", Saturate, Torrent 2"'], ['Grenade launcher (frag)', 'R', 4, 3, 2, 4, 'Blast 2"'], ['Grenade launcher (krak)', 'R', 4, 3, 4, 5, 'Piercing 1'], ['Hot-shot volley gun (focused)', 'R', 5, 3, 3, 4, 'Piercing Crits 1'], ['Hot-shot volley gun (sweeping)', 'R', 4, 3, 3, 4, 'Piercing Crits 1, Torrent 1"'], ['Meltagun', 'R', 4, 3, 6, 3, 'Range 6", Devastating 4, Piercing 2'], ['Plasma gun (standard)', 'R', 4, 3, 4, 6, 'Piercing 1'], ['Plasma gun (supercharge)', 'R', 4, 3, 5, 6, 'Hot, Lethal 5+, Piercing 1'], ['Gun butt', 'M', 3, 4, 2, 3, '']],
      },
      {
        k: 'krre', n: 'Kasrkin Recon-Trooper', apl: 2, mv: 6, sv: 4, w: 8, base: 28,
        wp: [['Hot-shot lasgun', 'R', 4, 3, 3, 4, ''], ['Gun butt', 'M', 3, 4, 2, 3, '']],
        ab: [
          ['Reconnoitre Killzone', 'The Strategy Ploy Relocate costs 0CP if this operative is the one that you select for it.'],
          ['Auspex Scan (1AP)', 'Until its next activation, or until it is incapacitated, enemy operatives within 8" of it are scanned: they cannot be obscured when your operatives shoot them. Not within enemy control range.'],
        ],
      },
      {
        k: 'krsh', n: 'Kasrkin Sharpshooter', apl: 2, mv: 6, sv: 4, w: 8, base: 28,
        wp: [['Hot-shot marksman rifle (concealed)', 'R', 4, 2, 3, 3, 'Devastating 3, Heavy, Silent, Concealed Position'], ['Hot-shot marksman rifle (mobile)', 'R', 4, 3, 3, 4, ''], ['Hot-shot marksman rifle (stationary)', 'R', 4, 2, 3, 3, 'Devastating 3, Heavy'], ['Gun butt', 'M', 3, 4, 2, 3, '']],
        ab: [
          ['Camo Cloak', 'When it is shot at, Saturate is ignored. If it can retain cover saves, it retains one additional one, or one of them as a critical success. Not cumulative with improved cover saves from Vantage terrain.'],
          ['Concealed Position', 'The concealed profile can only be used for its first Shoot action of the battle.'],
        ],
      },
      {
        k: 'krtr', n: 'Kasrkin Trooper', apl: 2, mv: 6, sv: 4, w: 8, base: 28, multi: 1,
        wp: [['Hot-shot lasgun', 'R', 4, 3, 3, 4, ''], ['Gun butt', 'M', 3, 4, 2, 3, '']],
        ab: [['Adaptive Equipment', 'Once per Turning Point one of your Troopers can perform the Smoke Grenade action, and one the Stun Grenade action. This does not count for the limits of the equipment.']],
      },
      {
        k: 'krvo', n: 'Kasrkin Vox-Trooper', apl: 2, mv: 6, sv: 4, w: 8, base: 28,
        wp: [['Hot-shot lasgun', 'R', 4, 3, 3, 4, ''], ['Gun butt', 'M', 3, 4, 2, 3, '']],
        ab: [['Battle Comms (1AP)', 'One other of your operatives has +1 APL (no more than 3) until the end of its next activation. It can perform this action twice in one activation. Not within enemy control range.']],
      },
    ],
    fac: [
      ['Skill at Arms', `STRATEGIC GAMBIT. Select a skill that your operatives have until the next Ready step. ${KRSK.map(x => `${x[1]}: ${x[2]}`).join(' ')}`],
      ['Rapid Fire', 'An operative that does not move in its activation can perform two Shoot actions (no Guard) in it, both with a bolt pistol, hot-shot lasgun or hot-shot laspistol.'],
    ],
    ploys: [
      ['Elimination Pattern', 'S', 'Hot-shot weapons against an enemy that cannot retain cover saves or is scanned by the Recon-Trooper: Piercing Crits 1, the hot-shot volley gun Piercing 1.'],
      ['Engage from Cover', 'S', 'When one of your operatives in cover is shot at, you can re-roll one defence dice.'],
      ['Clearance Sweep', 'S', 'Place your Clearance Sweep marker. Shooting has Ceaseless while your operative and its target are both within 5" horizontally of it.'],
      ['Relocate', 'S', 'One of your operatives more than 3" from enemy operatives, and each other one within 3" of it that is also more than 3" from them, performs a free Dash. Not in the first Turning Point.'],
      ['Seize the Initiative', 'F', 'One of your operatives performs a free 1AP action in which it does not move.', 'At the start of the Firefight phase, if you do not have the initiative.'],
      ['Neutralise Target', 'F', 'You can re-roll any of your attack dice.', 'After rolling attack dice for one of your operatives that shoots an enemy which cannot retain cover saves or is scanned by the Recon-Trooper.'],
      ['Cover Retreat', 'F', 'Another of your operatives, visible to and within 6" of it and not within enemy control range, performs a free Shoot action before the Fall Back ends. Its order can change to Engage for it.', 'When one of your operatives performs Fall Back.'],
      ['Give No Ground', 'F', 'Select a mission or objective marker. If the operatives of both players that contest it have a total APL of 2 each, you control it, until the end of the activation or the start of the next Turning Point.', 'In the activation of one of your operatives, or at the end of the Firefight phase.'],
    ],
    eq: [
      ['Foregrip', 'Shooting an operative within 3": ranged weapons of the datacard have Accurate 1, except pistols.'],
      ['Relics of Cadia', 'Once per Turning Point, when one of your operatives shoots, fights or retaliates and you have two or more fails: discard one of them and retain another as a normal success.', { tp: 1, seal: 1 }],
      ['Long-Range Scope', 'Hot-shot weapons have Saturate against an operative more than 6" away.'],
      ['Combat Daggers', 'Your operatives have a combat dagger: Atk 3, Hit 4+, Dmg 3/4.'],
    ],
    xw: { 'f:Combat Daggers': ['Combat dagger', 'M', 3, 4, 3, 4, '', {}] },
  },
  tokens: [
    { k: 'medic', n: 'Medic!', t: 'Not again before the next Turning Point.', sym: 'cross', col: '#ff7d72', on: 'own', op: ['krmd'], used: 1, tp: 1, c: 'A', ab: 1 },
    { k: 'krx', f: 'krX', n: 'Tactical Command', t: 'It has one more Skill at Arms than the others until the next Ready step.', sym: 'star', col: '#ffd34d', on: 'own', c: 'A', get: (s, o) => !!o.krX },
    { k: 'krau', n: 'Auspex Scan', t: 'Until its next activation: enemy operatives within 8" of it are scanned and cannot be obscured.', sym: 'radio', col: '#7fd6c2', on: 'own', op: ['krre'], c: 'A', ab: 1, act: 1 },
    { k: 'krsm', n: 'Smoke Grenade', t: 'Adaptive Equipment: used in this Turning Point.', sym: 'SM', col: '#b9c3cf', on: 'own', used: 1, c: 'A', get: (s, o) => eaTok(s, o, 'krtr', 'smoke') },
    { k: 'krst', n: 'Stun Grenade', t: 'Adaptive Equipment: used in this Turning Point.', sym: 'ST', col: '#ffe27a', on: 'own', used: 1, c: 'A', get: (s, o) => eaTok(s, o, 'krtr', 'stun') },
    eqTok('krrc', 'Relics of Cadia', 'RC', '#ffd9a0'),
  ],
  markers: [
    { k: 'krmm', n: 'Melta Mine Marker', sh: 'Melta Mine', t: 'The Demo-Trooper carries it and can place it. The first other operative within control range of it suffers 2D6+3 damage, then it is removed.', sym: 'mine', col: '#ff9a4d', r: 1, pick: 1, by: 'krde', h: 'within control range of the Demo-Trooper, not within that of an enemy operative', info: 'ta|kasrkin|krde|1' },
    { k: 'krcs', n: 'Clearance Sweep Marker', sh: 'Sweep', t: 'Your operatives within 5" horizontally of it have Ceaseless when they shoot a target that is also within 5" of it.', sym: 'aim', col: '#ffd34d', r: 5, ploy: 'Clearance Sweep', tp: 1, info: 'tp|kasrkin|Clearance Sweep' },
  ],
  PLOYX: { Relocate: { no1: 1 } },
  MOM: {
    'Seize the Initiative': { at: 'any', if: s => (g().init === s ? 'Not for the player with the initiative' : g().act || g().ops.flat().some(o => o.st === 'X') ? 'Only at the start of the Firefight phase' : '') },
    'Neutralise Target': { at: 'atk', by: 'a', m: 's', bar: 1 },
    'Cover Retreat': { at: 'act', if: a => (a.ca || a.int ? NOCA : (a.acts[a.acts.length - 1] || [])[0] === 'fb' ? '' : 'Right after a Fall Back action') },
    'Give No Ground': { at: 'any', if: s => (g().step === 'endtp' || !g().act || (g().act.s === s && !g().act.ca) ? '' : 'In the activation of your own operative') },
  },
  RRPLOY: { 'Neutralise Target': ['krnt', 'kasrkin', m => m === 's'] },
  LASTACT: {
    'Seize the Initiative': { team: 'kasrkin', ploy: 1, live: 1, ord: 1, no: ['rep', 'dash', 'fb', 'chg'], t: () => 'a 1AP action in which it does not move.' },
    'Cover Retreat': { team: 'kasrkin', ploy: 1, live: 1, ord: 1, only: ['sht'], no: [], t: () => 'one free Shoot action. You can change its order to Engage for it.' },
  },
  OPSQ: {
    Relocate: { t: 'Which operatives perform a free Dash? The first one is more than 3" from enemy operatives, the others are within 3" of it and also more than 3" from them.', all: 1, do: (s, o) => (posMove(o), 'free Dash action') },
    'Seize the Initiative': { t: 'Which operative performs a free 1AP action without moving?', max: 1, do: (s, o) => (tmFree(s, o, 'Seize the Initiative', {}), 'free action') },
    'Cover Retreat': {
      t: 'Which operative shoots? It is visible to and within 6" of the one that falls back, and not within enemy control range.',
      max: 1,
      if: (s, o) => !g().act || g().act.id != o.id,
      do: (s, o) => (tmFree(s, o, 'Cover Retreat', {}), (g().act.cr = 0), 'free Shoot action'),
    },
    'Tactical Command': {
      t: 'Which skill does it have in addition until the next Ready step?',
      max: 1,
      opts: (s, o) => KRSK.filter(x => !krHas(s, o, x[0])).map(x => [x[0], x[1]]).concat(ployOn(s, 'Clearance Sweep') ? [['m', 'Instead: place the Clearance Sweep marker again']] : []),
      do: (s, o, p, v) => {
        if (v === 'm') return mkNew(s, 'krcs'), 'the Clearance Sweep marker is placed again';
        o.krX = v;
        return krName(v);
      },
    },
  },
  UACT: { krse: [['krtc', 'Tactical Command']], krmd: [['krmk', 'Medikit']], krre: [['krau', 'Auspex Scan']], krvo: [['krbc', 'Battle Comms']] },
  UAX: {
    krtc: { to: a => ownOps(a.s), do: (a, o, x) => (opsAsk(a.s, 'Tactical Command', { cur: x.id }), x.name) },
    krmk: UAX.mdk,
    krau: { do: (a, o) => tokOn(o, 'krau', 'active until its next activation') },
    krbc: commsUa(2, null, '', 3),
  },
  MEDK: { krmd: { w: 1 } },
  HARM: { krpm: { n: 'Proximity Mine', i: 'ta|kasrkin|krde|1', t: 'It suffers 2D6+3 damage. If it is not incapacitated, its action ends. The marker is removed.', who: 'all', d: 6, p: 3, dn: () => 2, no: 'Cancel', off: p => (g().hwm[p.s] = 0), hit: (p, s, o, r) => (mineGone(p), harmDo(p, s, o, r + 3)) } },
  FREEFX: {
    'Skill at Arms': { 'Light ’Em Up': [['s', 'a', { wr: { sev: 1 } }]], 'Ice In Your Veins': [['s', 'd', { l1: 3 }], ['f', 'ad', { l1: 3 }]], 'For Cadia!': [['f', 'a', { atk: 1, fs: 1 }], ['f', 'd', { atk: 1 }]] },
    'Neutralise Target': [['s', 'a', { rr: ['krnt', 'any'] }]],
    'Elimination Pattern': { 'Piercing Crits 1': [['s', 'a', { wr: { prcc: 1 } }]], 'volley gun: Piercing 1': [['s', 'a', { wr: { prc: 1 } }]] },
  },
  rules: [
    { n: 'Skill at Arms', m: 's', r: 'a', if: c => krHas(c.s, c.o, 'l'), fx: { wr: { sev: 1 } } },
    { n: 'Skill at Arms', m: 'sf', r: 'ad', if: c => krHas(c.s, c.o, 'i') && (!c.shoot || !!c.side), fx: { l1: 3 } },
    { n: 'Skill at Arms', m: 'f', r: 'a', if: c => krHas(c.s, c.o, 'c'), fx: { atk: 1, max: 4, fs: 1 } },
    { n: 'Skill at Arms', m: 'f', r: 'd', if: c => krHas(c.s, c.o, 'c'), fx: { atk: 1, max: 4 } },
    { n: 'Elimination Pattern', m: 's', r: 'a', ploy: 1, wp: '^hot-shot', if: krOpen, fx: krPierce },
    { n: 'Elimination Pattern', m: 's', r: 'a', ploy: 1, wp: '^hot-shot', if: c => !krOpen(c), ask: 'the target cannot retain cover saves, or is within 8" of the Recon-Trooper that scans', fx: krPierce },
    { n: 'Engage from Cover', m: 's', r: 'd', ploy: 1, if: inCover, fx: { rr: ['kreg', 'one'] } },
    { n: 'Clearance Sweep', m: 's', r: 'a', ploy: 1, ask: 'it and the target are both within 5" of the marker', fx: { wr: { cea: 1 } } },
    { n: 'Auspex Scan', m: 's', r: 'a', if: c => ownOps(c.s).some(o => (o.tok || {}).krau), ask: 'the target is within 8" of the Recon-Trooper', fx: { noobs: 1 } },
    { n: 'Blast Padding', m: 's', r: 'd', op: ['krde'], if: isBlast, fx: { rr: ['krbp', 'one'] } },
    { n: 'Camo Cloak', m: 's', r: 'd', op: ['krsh'], fx: { nosat: 1, cov: 2 } },
    { n: 'Foregrip', m: 's', r: 'a', eq: 1, if: c => !/pistol/i.test(c.w.n) && onCard(c), ask: 'the target is within 3"', fx: { wr: { acc: 1 } } },
    { n: 'Long-Range Scope', m: 's', r: 'a', eq: 1, wp: '^hot-shot', ask: 'the target is more than 6" away', fx: { wr: { sat: 1 } } },
  ],
  gambits: [
    {
      k: 'krsk', n: 'Skill at Arms',
      t: s => (opTpl(s, 'krse') ? 'Select two skills for your operatives until the next Ready step (Veteran Leadership).' : 'Select a skill for your operatives until the next Ready step.'),
      did: s => krNow(s).map(krName).join(', '),
      pick: s => (opTpl(s, 'krse') ? KRSK.flatMap((x, i) => KRSK.slice(i + 1).map(y => [x[0] + y[0], `${x[1]} + ${y[1]}`])) : KRSK.map(x => [x[0], x[1], '', `opt|kasrkin|${x[1]}`])),
      do: (s, v) => {
        (g().krS = g().krS || ['', ''])[s] = v;
        return krNow(s).map(krName).join(', ');
      },
    },
  ],
  hints: [
    { n: 'Strike Fast', if: (a, o) => krHas(a.s, o, 's') && !a.int, t: 'the Reposition action goes 1" further than its Move stat.' },
    { n: 'Melta Mine', op: ['krde'], if: a => hwState(a.s) === 'c', t: 'Place Marker puts it down, not within enemy control range. Then it can perform a free Dash.' },
    { n: 'Melta Mine', op: ['krde'], if: a => freeAfter(a, 'place', 'dash'), t: 'a free Dash is possible now.' },
    { n: 'Rapid Fire', if: (a, o) => !a.ca && !a.int && o.order === 'E' && !movedIn(a), t: 'two Shoot actions are possible if it does not move: bolt pistol, hot-shot lasgun or hot-shot laspistol for both.' },
  ],
  hooks: {
    ready: () => {
      delete g().krS;
      g().ops.flat().forEach(o => delete o.krX);
    },
    fx: (s, o) => (isKr(s) && isTeamOp(o) ? KRSK.filter(x => krHas(s, o, x[0])).map(x => ({ c: 'R', n: x[1], t: x[2], sh: '', k: `opt|kasrkin|${x[1]}` })) : []),
    ...twoShots(s => isKr(s), KRRF, 'Rapid Fire', 'a bolt pistol, hot-shot lasgun or hot-shot laspistol'),
    less: (a, o, k) => (k === 'dash' && o.tpl === 'krde' && freeAfter(a, 'place', 'dash') ? [0] : null),
    ways: (s, x) => (isKr(s) && x.n === 'Relocate' && opTpl(s, 'krre') ? [{ k: 'krrl', n: 'Relocate: Recon-Trooper selected', c: 0 }] : []),
    way: (s, x, w) => w.k === 'krrl',
  },
});
/* ================= CODE ================= */
/* G.krS[s] = keys of the skills of the kill team until the next Ready step;   o.krX = additional skill of one operative */
const isKr = s => isT(s, 'kasrkin');
function krNow(s) {
  return [...(((g() || {}).krS || [])[s] || '')];
}
const krName = v => (KRSK.find(x => x[0] === v) || [0, ''])[1];
function krHas(s, o, v) {
  return isKr(s) && (krNow(s).includes(v) || (!!o && o.krX === v));
}
/* the tracker knows that the target cannot retain cover saves */
function krOpen(c) {
  return !inCover(c) || !!c.w.r.sat;
}
function krPierce(c) {
  return { wr: /volley gun/i.test(c.w.n) ? { prc: 1 } : { prcc: 1 } };
}

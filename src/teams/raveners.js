/* teams/raveners: Raveners: datacards, ploys, equipment; underground, Burrow, Tunnel, two Fight actions, Subterranean Ambush, poison */
const PT = ['Pincer tail', 'R', 4, 3, 3, 4, 'Range 3", Silent'],
  ST = ['Scything talons', 'M', 5, 3, 4, 5, ''];
addTeam('raveners', {
  data: {
    upd: 'Oct. 2026',
    arch: ['Infiltration', 'Seek & Destroy'],
    size: 5,
    ast: { fgt: 1 },
    sel: '1 Ravener Prime and 4 from Felltalon, Tremorscythe, Venomspitter, Warrior, Wrecker. Other than Warriors, each only once.',
    ops: [
      {
        k: 'rvpr',
        n: 'Ravener Prime',
        apl: 3,
        mv: 7,
        sv: 5,
        w: 19,
        base: 40,
        lead: 1,
        wp: [
          ['Tail blade', 'R', 4, 3, 3, 4, 'Range 3", Rending, Silent'],
          ['Scything talons & rending claws', 'M', 5, 3, 4, 5, 'Rending'],
        ],
        ab: [
          [
            'Neuropredatory Crest',
            'When control of a marker is determined, the enemy operatives that contest it count as 1 APL less in total if at least one of them is within 3" of this operative (this is not a change to the APL stat). While an enemy operative is within 3" of this operative, Pick Up Marker and mission actions cost it 1 additional AP, and its attack and defence dice cannot be re-rolled by its player.',
          ],
          [
            'Synaptic Link',
            'STRATEGIC GAMBIT while this operative is not incapacitated. Roll a D6: with at least twice the number of the current Turning Point you gain 1CP; with less than that number this operative suffers damage equal to the result; otherwise nothing happens.',
          ],
        ],
      },
      {
        k: 'rvfe',
        n: 'Felltalon',
        apl: 3,
        mv: 7,
        sv: 5,
        w: 18,
        base: 40,
        wp: [
          PT,
          ['Toxic glands', 'R', 4, 3, 3, 4, 'Range 6", Silent, Poison'],
          ['Toxic scythes', 'M', 5, 3, 4, 5, 'Lethal 5+, Shock, Poison'],
        ],
        ab: [
          [
            'Toxic Lunge (1AP)',
            'One enemy operative visible to and within 2" of this operative suffers D3+2 damage and gains one of your Poison tokens. If enemy operatives are within its control range, it must be one of those. While this operative is underground it can perform this action too, against one enemy operative on your Tunnel.',
          ],
        ],
      },
      {
        k: 'rvtr',
        n: 'Tremorscythe',
        apl: 3,
        mv: 7,
        sv: 5,
        w: 18,
        base: 40,
        wp: [PT, ['Scything talons & rending claws', 'M', 5, 3, 4, 5, 'Rending']],
        ab: [
          [
            'Subterranean Ambush',
            'Once per Turning Point in the Firefight phase, after an enemy operative has performed an action in which it moved more than 2" and ended within 2" of your Tunnel: if this operative is underground and is ready or has not counteracted yet, it interrupts and is activated or counteracts. It must shoot or fight that enemy operative before any other one; if that is not possible, its activation is cancelled and this rule was not used. Afterwards the enemy operative continues.',
          ],
          ['Hypersensory Hunter', 'This operative can Charge with a Conceal order if it has performed the Burrow action during the same activation or counteraction.'],
        ],
      },
      {
        k: 'rvve',
        n: 'Venomspitter',
        apl: 3,
        mv: 7,
        sv: 5,
        w: 18,
        base: 40,
        wp: [
          PT,
          ['Venom bolt (blast)', 'R', 4, 3, 3, 5, 'Range 8", Blast 2", Poison'],
          ['Venom bolt (focused)', 'R', 4, 3, 4, 5, 'Range 8", Piercing 1, Poison'],
          ST,
        ],
        ab: [
          [
            'Distend Dorsal Sac (1AP)',
            'All profiles of its venom bolt have Lethal 5+, 1 more Atk and no Range limit, until it has shot with the venom bolt, performs this action again or performs the Burrow action.',
          ],
        ],
      },
      {
        k: 'rvwa',
        n: 'Ravener Warrior',
        apl: 3,
        mv: 7,
        sv: 5,
        w: 18,
        base: 40,
        multi: 1,
        wp: [PT, ST],
        ab: [
          [
            'Instinctive Behaviour',
            'When this operative shoots, fights or retaliates against a wounded enemy operative, or one that has performed the Fall Back action during this Turning Point, its weapons have Lethal 5+.',
          ],
        ],
      },
      {
        k: 'rvwr',
        n: 'Wrecker',
        apl: 3,
        mv: 7,
        sv: 4,
        w: 18,
        base: 40,
        wp: [
          ['Bone mace', 'R', 4, 3, 3, 4, 'Range 3", Piercing 1, Silent'],
          ['Scything talons & crushing claws', 'M', 5, 3, 4, 5, 'Crush'],
        ],
        ab: [['Reinforced Carapace', 'Normal and Critical Dmg of 4 or more inflicts 1 less damage on this operative.']],
      },
    ],
    fac: [
      [
        'Burrow',
        'The first two operatives of a Ravener kill team are set up as normal, each further one can be set up underground instead: place it beside the killzone. An underground operative is activated and can counteract as normal, but Burrow is its only action. At the end of the battle underground operatives are incapacitated. BURROW (1AP): set the underground operative up on your Tunnel, also within control range of enemy operatives; its Move stat is 2" lower until the end of the activation or counteraction. Or, if it stands on your Tunnel, remove it: it is underground now. Not while it carries a marker.',
      ],
      [
        'Tunnel',
        'At the end of the Set Up Operatives step, place your Tunnel marker 0 on the killzone floor, wholly within your drop zone and touching your killzone edge. STRATEGIC GAMBIT in the first four Turning Points: place the next numbered Tunnel marker on the killzone floor, wholly within 5" of the preceding one. Your Tunnel is made up of the markers and the area between two consecutive ones (0 and 1, 1 and 2 ...).',
      ],
      [
        'Predatory Instincts',
        'Each Ravener can perform two Fight actions during its activation and can counteract regardless of its order. When it counteracts, it can change its order first, or do that instead of an action (it still has counteracted). If it performs no mission action during that counteraction, it can perform a free Burrow action.',
      ],
    ],
    ploys: [
      ['Death From Below', 'S', 'Fighting: Balanced after Burrow in the same activation, Ceaseless on your Tunnel.'],
      ['Whipcord Emergence', 'S', 'When shot at: re-roll one defence dice after Burrow in this Turning Point, any dice of one result on your Tunnel.'],
      ['Writhe Out of Sight', 'S', 'One Ravener in the killzone performs a free Burrow, within 2" of your Tunnel after a free Fall Back or Reposition.'],
      ['Tunnel Lurkers', 'S', 'Raveners on your Tunnel are in cover (Light terrain), unless within 2" of the active operative.'],
      ['Slithering Evasion', 'F', 'Fall Back costs 1 less AP, and Charge is possible from within enemy control range.'],
      ['Subterranean Horror', 'F', 'Attacked in a fight on your Tunnel: you resolve the first attack dice.'],
      ['Burrowing Strike', 'F', 'With the Burrow action: D3+1 damage to each enemy operative within its control range.'],
      ['Death Frenzy', 'F', 'When a Ravener is incapacitated: D3 damage to each enemy operative within its control range.'],
    ],
    eq: [
      ['Chromatospore Camouflage', 'When a Ravener that can retain a cover save is shot at, it retains one additional cover save.'],
      ['Acid Blood', 'For each attack dice that inflicts damage on a Ravener in a fight, roll a D6: on a 5+ the enemy operative suffers 1 damage.'],
      ['Metamorphic Flesh', 'Whenever a Ravener is activated, it regains up to D3 lost wounds.'],
      ['Heightened Senses', 'Once per battle, re-roll your initiative dice if a Ravener is underground and an enemy operative is within 5" of your Tunnel.'],
    ],
  },
  tokens: [
    { k: 'ug', f: 'ug', n: 'Underground', t: 'It is not in the killzone. Burrow is its only action (the Felltalon can also perform Toxic Lunge). At the end of the battle it would be incapacitated.', sym: 'burrow', col: '#d8a15f', on: 'own', c: 'R' },
    { k: 'dds', f: 'dds', n: 'Distend Dorsal Sac', t: 'Its venom bolt has Lethal 5+, 1 more Atk and no Range limit until it has shot with it, performs this action again or burrows.', sym: 'DS', col: '#8fe08a', on: 'own', op: ['rvve'], c: 'A', ab: 1 },
    { k: 'amb', n: 'Subterranean Ambush', t: 'Not again before the next Turning Point.', sym: 'SA', col: '#d8a15f', on: 'own', op: ['rvtr'], used: 1, tp: 1, c: 'A', ab: 1 },
    { k: 'hsens', n: 'Heightened Senses', t: 'Once per battle: used.', sym: 'HS', col: '#d8a15f', on: 'own', op: ['rvpr'], used: 1, c: 'E', get: s => !!((g() && g().hs) || [])[s] },
    { k: 'rpois', n: 'Ravener Poison', t: 'D3 damage whenever it is activated', sym: 'fang', col: '#8fe08a', on: 'foe', c: 'W', bad: 1, kw: 'kw|pois' },
  ],
  markers: [0, 1, 2, 3, 4].map(i => ({
    k: 'tun' + i,
    n: 'Tunnel Marker ' + i,
    sh: 'Tunnel ' + i,
    t: i ? 'Together with the marker before it and the area between the two it belongs to your Tunnel.' : 'The first marker of your Tunnel.',
    sym: 'hole',
    col: '#d8a15f',
    ask: 1,
    c: i ? 'floor tun5' : 'dz floor brim',
    on: s => i <= ((g().tun || [])[s] || 0),
    info: 'tf|raveners|1',
  })),
  PLOYX: {
    'Death From Below': {
      k: 'Fighting: Balanced if it performed Burrow in this activation or counteraction, Ceaseless on your Tunnel.',
      e: [
        'Until the end of the TP, whenever one of your Raveners is fighting (not retaliating), its melee weapons have:',
        'Balanced, if it has performed the Burrow action during that activation or counteraction,',
        'Ceaseless, if it is on your Tunnel.',
      ],
      m: 'f',
      r: 'a',
      dn: 'Burrow in this activation: Balanced. On your Tunnel: Ceaseless.',
    },
    'Whipcord Emergence': {
      k: 'When shot at: re-roll one defence dice after Burrow in this TP, any dice of one result on your Tunnel.',
      e: [
        'Until the end of the TP, whenever one of your Raveners is shot at:',
        'if it has performed the Burrow action during this Turning Point, you can re-roll one of your defence dice,',
        'if it is on your Tunnel, you can re-roll any of your defence dice results of one result, e.g. all 2s.',
      ],
      m: 's',
      r: 'd',
      dn: 'Burrow in this TP: re-roll one defence dice. On your Tunnel: re-roll any dice of one result.',
    },
    'Writhe Out of Sight': {
      pick: 'wri',
      k: 'One Ravener in the killzone performs a free Burrow, within 2" of your Tunnel after a free Fall Back or Reposition.',
      du: 'Immediately.',
      e: [
        'Select one of your Raveners in the killzone. If it is within 2" of your Tunnel, it can first perform a free Fall Back or Reposition action.',
        'Then it can perform a free Burrow action: it is removed from your Tunnel and is underground.',
      ],
    },
    'Tunnel Lurkers': {
      k: 'Raveners on your Tunnel are in cover, unless they are within 2" of the active operative.',
      e: [
        'Until the end of the TP, whenever an operative is shooting one of your Raveners that is on your Tunnel, that Ravener is in cover, as if Light terrain were intervening.',
        'It is not, while it is within 2" of the active operative. Rules about Light terrain, such as Seek Light and Vantage terrain, still work against it.',
      ],
      m: 's',
      r: 'd',
      dn: 'On your Tunnel: in cover (Light terrain).',
    },
    'Slithering Evasion': {
      k: 'Fall Back costs 1 less AP, and Charge is possible within enemy control range.',
      w: 'During the activation or counteraction of a Ravener, before or after an action.',
      e: ['Until the end of that activation or counteraction, Fall Back costs it 1 less AP, and it can perform the Charge action while within control range of an enemy operative.'],
    },
    'Subterranean Horror': {
      k: 'You resolve the first attack dice of this fight instead of the attacker.',
      w: 'An enemy operative fights one of your Raveners that is on your Tunnel, at the start of resolving the attack dice.',
      e: ['In this fight you resolve the first attack dice, instead of the attacker.'],
      m: 'f',
      r: 'd',
      dn: 'The defender resolves first.',
    },
    'Burrowing Strike': {
      k: 'D3+1 damage to each enemy operative within its control range.',
      w: 'A Ravener performs the Burrow action (not in the Strategy phase).',
      e: [
        'Each enemy operative within its control range suffers D3+1 damage, rolled separately for each.',
        'A Felltalon cannot use this ploy and Toxic Lunge during the same activation or counteraction.',
      ],
    },
    'Death Frenzy': {
      k: 'D3 damage to each enemy operative within its control range (2D3 for a Venomspitter with Distend Dorsal Sac).',
      w: 'When a Ravener is incapacitated, before it is removed.',
      e: ['Each enemy operative within its control range suffers D3 damage, rolled separately for each.', 'If it is a Venomspitter whose Distend Dorsal Sac is active, it is 2D3 instead.'],
    },
  },
  MOM: {
    'Slithering Evasion': { at: 'act' },
    'Subterranean Horror': { at: 'roll2', by: 'd', m: 'f' },
    'Burrowing Strike': { at: 'act', if: a => (!a.acts.length || a.acts[a.acts.length - 1][0] !== 'ua:bur' ? 'Right after the Burrow action' : didAct(a, 'ua:lun') ? 'Not together with Toxic Lunge' : '') },
    'Death Frenzy': { at: 'inc' },
  },
  PICK: {
    /* Writhe Out of Sight: it is underground from now on */
    wri: { fx: (o, off) => rvWrithe(o, off) },
  },
  SPCOND: {
    /* Raveners: nothing works on an operative that is underground */
    'Death From Below': (s, o) => {
      const a = g().act;
      return o.ug ? null : a && a.s === s && a.id == o.id && a.bur ? '' : 'it fights on your Tunnel, or after Burrow in the same activation';
    },
    'Whipcord Emergence': (s, o) => (o.ug ? null : o.burTP === g().tp ? '' : 'it is on your Tunnel'),
    'Tunnel Lurkers': (s, o) => (o.ug ? null : 'it is on your Tunnel and more than 2" away from the active operative'),
  },
  SPTXT: {
    'Death From Below': 'its melee weapons have Ceaseless on your Tunnel and Balanced after Burrow',
    'Whipcord Emergence': 're-roll one defence dice after Burrow in this Turning Point, any dice of one result on your Tunnel',
    'Tunnel Lurkers': 'it is in cover (Light terrain)',
  },
  FEX: {
    'Chromatospore Camouflage': ['Whenever one of your Raveners is shot at and you can retain any cover saves, you can retain one additional cover save.', 'Not cumulative with improved cover saves from Vantage terrain.'],
    'Acid Blood': ['Whenever one of your Raveners is fighting or retaliating, roll a D6 for each attack dice that inflicts damage on it: on a 5+ the enemy operative in that fight suffers 1 damage.'],
    'Metamorphic Flesh': ['Whenever one of your Raveners is activated, it regains up to D3 lost wounds.'],
    'Heightened Senses': ['Once per battle, after the initiative roll-off, you can re-roll your dice.', 'Only if one of your Raveners is underground and an enemy operative is within 5" of your Tunnel.'],
  },
  UACTT: [['bur', 'Burrow']],
  UACT: {
    rvfe: [['lun', 'Toxic Lunge']],
    rvve: [['dds', 'Distend Dorsal Sac']],
  },
  UTX: {
    bur: 'Underground: set it up on your Tunnel, also within control range of enemy operatives; its Move stat is 2" lower until the end of the activation or counteraction. In the killzone and on your Tunnel: remove it, it is underground now. Not while it carries a marker.',
    lun: 'One enemy operative visible to and within 2" (one within its control range, if there is any) suffers D3+2 damage and gains a Poison token. Underground: one enemy operative on your Tunnel.',
    dds: 'Its venom bolt has Lethal 5+, 1 more Atk and no Range limit, until it has shot with it, performs this action again or burrows.',
  },
  HARM: {
    bstr: { n: 'Burrowing Strike', t: 'Each enemy operative within its control range suffers D3+1 damage.', who: 'foe', many: 1, d: 3, p: 1, act: 1 },
    frenzy: { n: 'Death Frenzy', t: 'Each enemy operative within its control range suffers D3 damage, 2D3 from a Venomspitter with Distend Dorsal Sac.', who: 'foe', many: 1, d: 3, dn: p => ((opAt(p.s, p.op) || {}).dds ? 2 : 1) },
  },
  FREEFX: {
    'Death From Below': { 'after Burrow': [['f', 'a', { wr: { bal: 1 } }]], 'on your Tunnel': [['f', 'a', { wr: { cea: 1 } }]] },
    'Whipcord Emergence': { 'after Burrow': [['s', 'd', { rr: ['whi', 'one'] }]], 'on your Tunnel': [['s', 'd', { rr: ['whv', 'val'] }]] },
    'Tunnel Lurkers': [['s', 'd', { lurk: 1 }]],
    'Subterranean Horror': [['f', 'd', { fx: 'subh' }]],
    'Chromatospore Camouflage': [['s', 'd', { chro: 1 }]],
    'Acid Blood': [['f', 'ad', { acid: 1 }]],
    'Neuropredatory Crest': [['s', 'ad', { norr: 1 }], ['f', 'ad', { norr: 1 }]],
    'Instinctive Behaviour': [['s', 'a', { wr: { leth: 5 } }], ['f', 'ad', { wr: { leth: 5 } }]],
    'Distend Dorsal Sac': [['s', 'a', { wr: { leth: 5 }, atk: 1 }]],
    'Reinforced Carapace': [['s', 'd', { 'op:rvwr': 1 }], ['f', 'ad', { 'op:rvwr': 1 }]],
  },
  hooks: {
    cost: (a, k) => (k === 'bur' ? [rvBurCost(a)] : 0),
    rule: rvRl,
    ruleWhy: (side, o, k, w) => (/^(bal|cea)$/.test(k) && rvRl(side, o, k, w) ? 'Death From Below' : ''),
    notes: rvNotes,
    reroll: rvRr,
    options: rvOptHtml,
    d3: rvD3,
    gambit: s => (isRv(s) ? rvGambit(s) : ''),
    active: rvActHtml,
    start: rvStart,
    click: rvClick,
  },
});
/* ================= CODE ================= */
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
/* its buttons f:... ; true = handled */
function rvClick(k, t) {
  const G = g(),
    a = G.act,
    o = a && actOp(),
    s = +t.dataset.s,
    id = t.dataset.id;
  switch (k) {
    case 'ugs': {
      const x = opAt(s, id);
      if (!x || G.step !== 'pre-deploy' || (!x.ug && G.ops[s].filter(y => y.ug).length >= rvMaxUg(s))) return false;
      push();
      x.ug = x.ug ? 0 : 1;
      delete x.at;
      return true;
    }
    case 'tun0':
      if (G.step !== 'pre-deploy' || !isRv(s) || rvIs0(s)) return false;
      push();
      (G.tun0 = G.tun0 || [0, 0])[s] = 1;
      log(`${pname(s)}: Tunnel marker 0`);
      return true;
    case 'tun':
      if (gmUsed(s, 'tun') || G.step !== 'gambit') return false;
      push();
      G.tun = G.tun || [0, 0];
      G.tun[s]++;
      log(`${pname(s)}: Tunnel marker ${G.tun[s]}`);
      gmUse(s, 'tun');
      return true;
    case 'hs': {
      if (!rvSenses()) return false;
      push();
      const v = G.ro.d[s];
      G.hs = G.hs || [0, 0];
      G.hs[s] = 1;
      G.ro.d[s] = d6();
      log(`${pname(s)}: Heightened Senses, ${v} re-rolled → ${G.ro.d[s]}`);
      if (G.rollWin != null) setRollWin(null);
      G.ro.c = null;
      roApply();
      return true;
    }
    case 'pord':
      if (!o || !a.ca || a.acts.length) return false;
      push();
      o.order = o.order === 'E' ? 'C' : 'E';
      a.pord = o.order === a.bk.order ? 0 : 1;
      return true;
    case 'amb': {
      const x = opAt(s, id);
      if (!x || !a || a.amb) return false;
      push();
      rvAmbStart(s, x);
      return true;
    }
  }
  return false;
}

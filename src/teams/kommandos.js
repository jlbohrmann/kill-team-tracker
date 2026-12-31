/* teams/kommandos: Kommandos: datacards, ploys, equipment; Throat Slittas, Dakka Dash, Bomb Squig, Grot, Kunnin' but Brutal, Krump 'Em! */
const KOMI = ['kosq', 'kogr'],
  KOALL = ['kobn', 'kobo', 'kobr', 'kobu', 'koco', 'koda', 'koro', 'kosl', 'kosn'],
  KOBOOM = orkBoom(s => isKo(s), 'kommandos', { kosq: { w: 'Explosives', n: 'Boom!' } });
addTeam('kommandos', {
  brief: 1,
  data: {
    arch: ['Infiltration', 'Seek & Destroy'],
    about: 'Sneaky Orks. They charge out of a Conceal order, bring a specialist for everything, and a Bomb Squig that explodes.',
    size: 10,
    sel: '1 Boss Nob and 9 others: each one of the list once, any number of Boys. Bomb Squig and Grot count as half a selection each.',
    half: KOMI,
    ops: [
      {
        k: 'kobn', n: 'Kommando Boss Nob', apl: 3, mv: 6, sv: 5, w: 14, base: 32, lead: 1, must: 1, lo: [[['Slugga'], ['Big choppa', 'Power klaw']]], wp: [['Slugga', 'R', 4, 4, 3, 4, 'Range 8"'], ['Big choppa', 'M', 5, 3, 5, 6, ''], ['Power klaw', 'M', 4, 3, 5, 7, 'Brutal, Shock']],
        ab: [
          ['Get It Dun! (1AP)', 'SUPPORT. One other of your operatives (no Bomb Squig) visible to and within 6" of it has +1 APL until the end of its next activation. Not within enemy control range, not when counteracting.'],
          ['Krumpin’ Time', 'It can perform two Fight actions in its activation.'],
        ],
      },
      { k: 'kosq', n: 'Kommando Bomb Squig', apl: 2, mv: 6, sv: 5, w: 5, base: 25, solo: 1, noKill: 1, wp: [['Explosives', 'R', 6, 4, 4, 5, 'Blast 1", Limited 1, Explosive'], ['Bite', 'M', 3, 4, 4, 5, '']], ab: ORK_SQUIG.ab },
      { k: 'kobo', n: 'Kommando Boy', apl: 2, mv: 6, sv: 5, w: 10, base: 32, multi: 1, wp: [['Slugga', 'R', 4, 4, 3, 4, 'Range 8"'], ['Choppa', 'M', 4, 3, 4, 5, '']], ab: [['Taktical Wot-notz', 'Once per Turning Point one of your Boys can perform the Smoke Grenade action, and one the Stun Grenade action. This does not count for the limits of the equipment.']] },
      {
        k: 'kobr', n: 'Kommando Breacha Boy', apl: 2, mv: 6, sv: 5, w: 10, base: 32, wp: [['Slugga', 'R', 4, 4, 3, 4, 'Range 8"'], ['Breacha ram', 'M', 4, 4, 5, 5, 'Brutal, Severe, Shock']],
        ab: [['Breach (1AP)', 'Place a Breach marker within its control range, as close as possible to a terrain feature there. Within 1" of it, parts of that terrain feature that are no more than 1" thick are Accessible. During a Charge or Reposition it costs 1 less AP. Not within enemy control range.']],
      },
      { k: 'kobu', n: 'Kommando Burna Boy', apl: 2, mv: 6, sv: 5, w: 10, base: 32, wp: [['Burna (standard)', 'R', 4, 2, 3, 3, 'Range 8", Saturate, Torrent 2"'], ['Burna (deluge)', 'R', 4, 2, 3, 3, 'Range 4", Saturate, Seek, Torrent 0"'], ['Fists', 'M', 3, 3, 3, 4, '']] },
      {
        k: 'koco', n: 'Kommando Comms Boy', apl: 2, mv: 6, sv: 5, w: 10, base: 32, wp: [['Shokka pistol', 'R', 6, 4, 1, 0, 'Range 8", Devastating 2, Severe, Stun'], ['Fists', 'M', 3, 3, 3, 4, '']],
        ab: [
          ['I Got a Plan, Ladz', 'Once in each of its activations Pick Up Marker, Place Marker or a mission action costs it 1 less AP.'],
          ['Listen In (1AP)', 'SUPPORT. One other of your operatives (no Bomb Squig) visible to and within 6" of it has +1 APL until the end of its next activation. Not within enemy control range.'],
        ],
      },
      {
        k: 'koda', n: 'Kommando Dakka Boy', apl: 2, mv: 6, sv: 5, w: 10, base: 32, wp: [['Dakka shoota (short range)', 'R', 5, 4, 3, 4, 'Range 9", Ceaseless'], ['Dakka shoota (long range)', 'R', 5, 4, 3, 4, ''], ['Fists', 'M', 3, 3, 3, 4, '']],
        ab: [['Dakka Dash (1AP)', 'A free Dash and a free Shoot action with the dakka shoota, in any order. Not with a Conceal order or within enemy control range.']],
      },
      {
        k: 'kogr', n: 'Kommando Grot', apl: 2, mv: 6, sv: 5, w: 5, base: 25, wp: [['Grot choppa', 'M', 3, 5, 1, 4, '']],
        ab: [
          ['Sneaky Zogger', 'It always has a Conceal order. In cover it is never a valid target, except within 2".'],
          ['Grappling Hook (1AP)', 'It is set up again within 1" horizontally of a visible point of a terrain feature, which is still visible to it, and not within enemy control range. Counts as a Reposition. Not together with Charge or Fall Back, and not within enemy control range.'],
        ],
      },
      { k: 'koro', n: 'Kommando Rokkit Boy', apl: 2, mv: 6, sv: 5, w: 10, base: 32, wp: [['Rokkit launcha (aimed)', 'R', 6, 4, 4, 5, 'Blast 1", Ceaseless, Heavy (Dash only)'], ['Rokkit launcha (mobile)', 'R', 6, 4, 4, 5, 'Blast 1"'], ['Fists', 'M', 3, 3, 3, 4, '']] },
      { k: 'kosl', n: 'Kommando Slasha Boy', apl: 2, mv: 6, sv: 5, w: 10, base: 32, wp: [['Throwing knives', 'R', 4, 3, 2, 5, 'Range 6", Silent'], ['Twin choppas', 'M', 4, 3, 4, 5, 'Ceaseless, Lethal 5+']], ab: [['Dat All You Got?', 'After it has fought or retaliated and is still in play, you can inflict D3 damage on the enemy operative of that fight.']] },
      { k: 'kosn', n: 'Kommando Snipa Boy', apl: 2, mv: 6, sv: 5, w: 10, base: 32, wp: [['Scoped big shoota (concealed)', 'R', 5, 3, 3, 3, 'Devastating 2, Heavy, Silent, Concealed Position'], ['Scoped big shoota (stationary)', 'R', 5, 3, 3, 3, 'Devastating 2, Heavy'], ['Scoped big shoota (sweeping)', 'R', 5, 3, 3, 4, 'Heavy (Dash only), Torrent 1"'], ['Fists', 'M', 3, 3, 3, 4, '']] },
    ],
    fac: [['Throat Slittas', 'Your operatives can Charge with a Conceal order, except the Bomb Squig.']],
    ploys: [
      ORK_PLOYS.dakka,
      ORK_PLOYS.waaagh,
      ['Skulk About', 'S', 'When your operative with a Conceal order is shot at, one defence dice is a normal success without rolling it, in addition to a cover save.'],
      ['Sssshhhh!', 'S', 'Not in the first Turning Point. Each of your operatives that is no valid target for the enemy, or has a Conceal order and is more than 6" away from enemy operatives, can perform a free Dash.'],
      ORK_PLOYS.scratch('not the Bomb Squig or the Grot'),
      ['Krump ’Em!', 'F', 'One of your operatives performs a free Fight action.', 'At the end of the Firefight phase.'],
      ['Kunnin’ but Brutal', 'F', 'That normal success counts as a critical one.', 'When your operative with a Conceal order fights after a Charge in this activation, and your first attack dice is a strike with a normal success.'],
      ['Shake It Off', 'F', 'Changes to its APL stat can be ignored until the next Turning Point.', 'When one of your operatives is activated or its APL stat was changed.'],
    ],
    eq: [
      ['Choppas', 'All your operatives except the Bomb Squig and the Grot have a choppa.'],
      ['Dynamite', 'Once per battle one of your operatives (not the Bomb Squig or the Grot) can throw dynamite.'],
      ['Harpoon', 'Once per Turning Point one of your operatives (not the Bomb Squig or the Grot) can shoot with the harpoon.', { tp: 1 }],
      ['Collapsible Stocks', 'Sluggas and the shokka pistol have no Range any more.'],
    ],
    xw: {
      'f:Choppas': ['Choppa', 'M', 3, 3, 4, 5, '', { ops: ['kobr', 'kobu', 'koco', 'koda', 'koro', 'kosn'] }],
      'f:Dynamite': ['Dynamite', 'R', 5, 4, 4, 5, 'Range 4", Blast 1", Heavy (Reposition only), Saturate', { k: 'bat', n: 'Dynamite', ops: KOALL }],
      'f:Harpoon': ['Harpoon', 'R', 4, 4, 4, 5, 'Range 8", Lethal 5+, Stun', { k: 'tp', n: 'Harpoon', ops: KOALL }],
    },
  },
  tokens: [
    ORK_SQUIG.tok('ko'),
    { k: 'kosh', n: 'Shake It Off', t: 'Changes to its APL stat are ignored until the next Turning Point.', sym: 'shield', col: '#8fd36b', on: 'own', tp: 1, c: 'F' },
    { k: 'kody', n: 'Dynamite', t: 'Used in this battle.', sym: 'mine', col: '#ff7d5c', on: 'own', used: 1, c: 'E', get: (s, o) => (onceTP(s, 'Dynamite') ? teamTok(s, o) : 0) },
    { k: 'kosm', n: 'Smoke Grenade', t: 'Taktical Wot-notz: used in this Turning Point.', sym: 'SM', col: '#b9c3cf', on: 'own', used: 1, c: 'A', get: (s, o) => eaTok(s, o, 'kobo', 'smoke') },
    { k: 'kost', n: 'Stun Grenade', t: 'Taktical Wot-notz: used in this Turning Point.', sym: 'ST', col: '#ffe27a', on: 'own', used: 1, c: 'A', get: (s, o) => eaTok(s, o, 'kobo', 'stun') },
  ],
  markers: [1, 2, 3].map(i => ({ k: 'kob' + i, n: 'Breach Marker ' + i, sh: 'Breach ' + i, t: 'Within 1" of it, parts of the terrain feature that are no more than 1" thick are Accessible.', sym: 'chute', col: '#e3c27a', r: 1, ask: 1, h: 'within control range of the Breacha Boy, as close as possible to the terrain feature', on: s => (((g() || {}).koB || [])[s] || 0) >= i, info: 'ta|kommandos|kobr|0' })),
  PLOYX: { 'Sssshhhh!': { no1: 1 } },
  MOM: {
    'Just a Scratch': orkScratch(KOMI),
    'Krump ’Em!': { at: 'any', if: s => (g().act || (g().step !== 'endtp' && fireMode() !== 'done') ? 'At the end of the Firefight phase' : ownOps(s).length ? '' : 'Nobody in the killzone') },
    'Kunnin’ but Brutal': { at: 'strike', by: 'a', m: 'f', out: 1, if: (a, o) => { const F = (D().res || {}).f; return !F || !didAct(a, 'chg') || a.ca || (actOp() || {}).order !== 'C' ? 'Only with a Conceal order and after a Charge' : F.log.some(l => l.s === 0 && /^(c|n|bc|bn)$/.test(l.k)) ? 'Only for your first attack dice' : F.tok[0][F.pick].k === 'n' ? '' : 'Only for a normal success'; } },
    'Shake It Off': { at: 'act', if: (a, o) => (hasTok(o, 'kosh') ? 'Already used for this operative' : a.acts.length && !Object.keys(o.ape || {}).length ? 'When it is activated or its APL stat was changed' : '') },
  },
  XR: { 'Concealed Position': 'Only for the first Shoot action of this operative in the battle.', Explosive: 'It is always the primary target itself, never in cover or obscured, and can shoot within enemy control range.' },
  UACT: { kobn: [['kogd', 'Get It Dun!']], koco: [['koli', 'Listen In']], kobr: [['kobr', 'Breach']], koda: [['kodd', 'Dakka Dash']], kogr: [['kogh', 'Grappling Hook']] },
  UAX: {
    kogd: Object.assign(commsUa(1, x => x.tpl !== 'kosq', 'Get It Dun!'), { why: a => (a.ca ? NOCA : '') }),
    koli: commsUa(1, x => x.tpl !== 'kosq', 'Listen In'),
    kobr: { again: 1, why: a => (((g().koB || [])[a.s] || 0) > 2 ? 'three Breach markers are placed' : ''), do: a => { const G = g(); G.koB = (G.koB || [0, 0]).slice(); G.koB[a.s]++; return 'place a Breach marker'; } },
    kodd: { why: (a, o) => (o.order === 'C' ? 'not with a Conceal order' : didAct(a, 'sht') && didAct(a, 'dash') ? 'it has already performed Shoot and Dash' : ''), do: a => ((a.koD = 1), 'now a free Dash and a free Shoot action with the dakka shoota, in any order') },
    kogh: { why: a => (['rep', 'chg', 'fb'].some(k => didAct(a, k)) ? 'not together with Reposition, Charge or Fall Back' : ''), do: (a, o) => (freeAct(a, 'rep', 'Grappling Hook'), 'set up again, it counts as a Reposition') },
  },
  LASTACT: Object.assign(KOBOOM.last, { 'Krump ’Em!': { team: 'kommandos', ploy: 1, live: 1, only: ['fgt'], no: [], t: () => 'one free Fight action.' } }),
  HARM: { koda: { n: 'Dat All You Got?', i: 'ta|kommandos|kosl|0', t: 'The enemy operative of that fight suffers D3 damage.', who: 'foe', d: 3, no: 'Do not use it' } },
  OPSQ: {
    'Sssshhhh!': { t: 'Operatives that are no valid target for the enemy, or have a Conceal order and are more than 6" away from enemy operatives, can perform a free Dash:', all: 1, do: (s, o) => (posMove(o), 'free Dash action') },
    'Krump ’Em!': { t: 'Which operative performs a free Fight action?', max: 1, do: (s, o) => (tmFree(s, o, 'Krump ’Em!', {}), 'free Fight action') },
  },
  rules: [
    ORK_RULES.dakka,
    ORK_RULES.waaagh,
    { n: 'Skulk About', m: 's', r: 'd', ploy: 1, if: c => c.o.order === 'C', fx: { as1: 1 } },
  ],
  hints: [
    ORK_SQUIG.hint('ko'),
    { n: 'Collapsible Stocks', op: ['kobn', 'kobo', 'kobr', 'koco'], if: a => eqHas(a.s, 'Collapsible Stocks'), t: 'its slugga or shokka pistol has no Range.' },
    { n: 'I Got a Plan, Ladz', op: ['koco'], if: a => ownAct(a) && !koPlan(a), t: 'its first marker or mission action costs 1 less AP.' },
    { n: 'Throat Slittas', if: (a, o) => o.order === 'C' && o.tpl !== 'kosq' && !didAct(a, 'chg'), t: 'it can Charge with a Conceal order.' },
    { n: 'Dakka Dash', op: ['koda'], if: a => a.koD && !(koDd(a, 'dash') && koDd(a, 'sht')), t: 'the free Dash and the free Shoot action.' },
  ],
  hooks: kits(KOBOOM.hooks, {
    hide: smallHide(s => isKo(s), o => o.tpl === 'kogr', 'Sneaky Zogger'),
    deploy: () => [0, 1].filter(isKo).forEach(s => g().ops[s].filter(o => o.tpl === 'kogr').forEach(o => (o.order = 'C'))),
    start: (a, o) => {
      if (!isKo(a.s) || !ownAct(a)) return;
      if (o.tpl === 'kogr') o.order = 'C';
      if (o.tpl === 'kosq') o.order = 'E';
      if (KOMI.includes(o.tpl)) a.ok = 1;
    },
    ordFix: (a, o) => isKo(a.s) && KOMI.includes(o.tpl) && !a.int,
    chgC: (a, o) => (isKo(a.s) && isTeamOp(o) && o.tpl !== 'kosq' ? 'Throat Slittas' : ''),
    cost: (a, k) => (k === 'kobr' && /^(rep|chg)$/.test((a.acts[a.acts.length - 1] || [])[0]) ? [0] : null),
    less: (a, o, k, c) => {
      if (!isKo(a.s) || !ownAct(a)) return null;
      if (o.tpl === 'koda' && a.koD && /^(dash|sht)$/.test(k) && !koDd(a, k)) return [0];
      return o.tpl === 'koco' && MISK.test(k) && !koPlan(a) ? [Math.max(0, c - 1)] : null;
    },
    twice: (a, o, k) => isKo(a.s) && ownAct(a) && k === 'fgt' && o.tpl === 'kobn',
    actWhy: (a, o, k) => (isKo(a.s) && o.tpl === 'kosq' && !/^(chg|dash|fgt|rep|sht)$/.test(k) ? 'Stoopid: it cannot perform this action' : ''),
    wpWhy: (a, o, x) => (o.tpl === 'kosn' && o.koS && /concealed/.test(x[0]) ? 'only for its first Shoot action in the battle' : ''),
    noApl: (a, o) => hasTok(o, 'kosh'),
    fired: (a, d, t) => {
      const o = a && opAt(a.s, a.id);
      if (o && o.tpl === 'kosn' && t.k === 'sht') o.koS = 1;
    },
    fought: (F, A0, D0) => {
      const d = D();
      [[A0, D0, d.as, d.ds], [D0, A0, d.ds, d.as]].forEach(([o, x, s, f]) => o && x && isKo(s) && o.tpl === 'kosl' && !o.inc && !x.inc && x.w > 0 && harmAsk('koda', s, o, { c: [f, x.id], fix: 1 }));
    },
    ploy: (s, n, back, a, o) => {
      if (!isKo(s)) return;
      orkScratchDo(n, back);
      if (n === 'Sssshhhh!' && !back) opsAsk(s, n);
      if (n === 'Krump ’Em!' && !back) opsAsk(s, n);
      if (n === 'Shake It Off' && o) tokGive(o, 'kosh', back ? 0 : 1);
      if (n === 'Kunnin’ but Brutal') D().res.f.tok[0][D().res.f.pick].k = back ? 'n' : 'c';
    },
  }),
});
/* ================= CODE ================= */
/* G.koB[s] = number of Breach markers;   a.koD = 1: Dakka Dash, its two free actions can be performed;   o.koS = the Snipa Boy has shot in this battle */
const isKo = s => isT(s, 'kommandos') && !gbNpo(s);
/* the marker or mission action with 1 less AP was performed */
const koPlan = a => a.acts.some(x => MISK.test(x[0]));
/* this free action of Dakka Dash was performed: it came after Dakka Dash */
const koDd = (a, k) => a.acts.some((x, i) => x[0] === k && i > a.acts.findIndex(y => y[0] === 'ua:kodd'));
